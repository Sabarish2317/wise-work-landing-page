# Wise Work website chatbot: implementation and operations

Last updated: 18 December 2026

This document explains how the chatbot was built, how a visitor's message becomes an answer, how callback requests are sent, and how to maintain the knowledge base. For the original requirements, see `WISEWORK_CHATBOT_FUNCTIONALITY.md`; for setup details, see `chatbot-setup.md`. The private knowledge master is `WISEWORK_KNOWLEDGE_BASE.md`. Keep the master and review files out of public repositories and website assets.

## What was built

The existing Next.js App Router website now has a floating Wise Work Assistant on every page. It uses the site's existing fonts and colors. Visitors can open or close the panel, start a new chat, ask questions, stop or retry a response, and request a call. The chat panel is loaded when opened. The existing website pages and separate book-a-call form remain in place.

The assistant answers using approved company information retrieved from Supabase, with Google Gemini generating the response. It can open an inline callback form, but it cannot submit the form for the visitor or book a calendar slot. The visitor must enter their details, consent, and submit the form themselves.

## Main parts and files

| Part | Location | Purpose |
| --- | --- | --- |
| Site-wide mounting | `src/app/layout.tsx` | Adds the launcher once to the site. |
| Chat launcher | `src/components/chatbot/ChatLauncher.tsx` | Opens the lazily loaded panel. |
| Chat panel | `src/components/chatbot/ChatPanel.tsx` | Holds the conversation in the browser, sends messages and displays streamed results. |
| Callback form | `src/components/chatbot/BookingCard.tsx` | Collects and submits a callback request. |
| Form validation | `src/components/chatbot/booking-validation.ts` | Checks the callback fields and consent. |
| Chat API | `src/app/api/chat/route.ts` | Validates messages, limits usage, retrieves approved knowledge, calls Gemini and streams events. |
| Knowledge tools | `scripts/knowledge/manage.mjs` | Inventories, ingests, approves, publishes and rolls back knowledge. |
| Database migration | `supabase/migrations/202612180001_chatbot.sql` | Defines the private bucket, knowledge tables, vector search, approval rules and rate limiter. |
| Setup instructions | `docs/chatbot-setup.md` | Environment, staging and rollout instructions. |
| Tests | `tests/chatbot/` | Checks knowledge inventory and callback validation. |

## How a chat message works

1. The visitor types a question in the browser. The browser sends it and a limited recent conversation history to `POST /api/chat`; callback form values are kept separate.
2. The server checks the request, limits message and history sizes, and attempts to redact obvious email addresses, phone numbers and secrets. Redaction is best effort, not a guarantee. The interface asks visitors not to share passwords, IDs or sensitive company information.
3. The server checks the chatbot configuration and applies a shared Supabase rate limit using a salted hash of the client IP. The current limit is 15 requests per five minutes per IP. A trusted proxy that overwrites `X-Forwarded-For` is required when `CHAT_TRUST_PROXY=true`.
4. Gemini converts the question and recent context into a 768-dimensional embedding, a numerical representation used to find related content.
5. Supabase pgvector searches the **active** knowledge version and returns matching **approved** chunks only. Drafts, unapproved notes and inactive versions are excluded by the retrieval function. The matching embedding model and dimension must agree with the published version.
6. The server sends the retrieved excerpts and the question to Gemini with instructions to use the approved knowledge, preserve qualifications and avoid inventing facts. The complete knowledge file is not sent with each question.
7. The server streams text and events to the panel as newline-delimited JSON. The panel displays the answer and titles of retrieved sources. These source titles represent retrieved context, not independently verified citations for each statement. When no suitable excerpts are found, the assistant provides a fallback instead of treating unapproved material as knowledge.

Gemini may request the `open_booking_form` UI action for an explicit call or demo request. The action only opens the form; it cannot send an email or schedule a meeting. The dedicated **Request a call** button works even if the AI service is unavailable.

Conversation state is kept in the open browser session and is not saved to the knowledge database. Messages are processed by Google Gemini; Supabase processes retrieval, and Web3Forms processes submitted callbacks. This public website assistant is not a private Wise Maestro deployment and does not inherit its privacy guarantees.

## Knowledge base and current publication

The master archive contains 163 slides from six company decks and 88 separately identified speaker-note sections. The ingestion script verifies slide coverage, calculates a SHA-256 checksum and stores the master in a private Supabase Storage bucket. It creates draft database chunks with source IDs and content hashes. Notes and identified visual observations are separate chunks that do not inherit a slide's approval.

On 18 December 2026, the owner authorized publication of seven prepared excerpts. They cover three service areas and introductory information about the four products. The version activated at that time was `d98546ee-9ce5-434c-a12b-29f482335ac8`; its approved source IDs were:

- `SERVICES-07` — AI services
- `SERVICES-08` — Product and software engineering
- `SERVICES-09` — Cloud and DevOps services
- `ULTIMA-04` — Wise Ultima
- `MIGRATE-04` — Wise Migrate
- `ISTRUCT-07` — iStruct
- `MAESTRO-07` — Wise Maestro

These details describe the state at publication and may change after a later update. All other archive chunks were left as drafts. The assistant may therefore lack verified information for questions outside the seven excerpts. In particular, do not assume it can answer every detailed question from the master archive. Pricing, client claims, metrics, notes and other sensitive or dated material need individual review before approval.

## Updating company information

Use a staging project and review changes before production. Publishing changes the active knowledge for visitors to the configured project.

1. Update the private master file and run `node scripts/knowledge/manage.mjs inventory`. This checks all slide IDs and creates the private, Git-ignored `knowledge-inventory.json`, containing full chunks and hashes. Do not share it publicly.
2. Run `node scripts/knowledge/manage.mjs ingest` with the intended project's server credentials. The command uploads the master to private Storage and inserts draft chunks. It returns a version UUID; it does not approve or publish content.
3. Review the exact chunks to be made public. Create a private JSON manifest with the version UUID and each approved `source_id` and `content_hash`, as shown in `chatbot-setup.md`. Approval applies to a complete exact chunk, so edit and re-ingest a mixed or sensitive slide before approving it. Approval of a slide does not approve its notes.
4. Run `node scripts/knowledge/manage.mjs approve path/to/manifest.json REVIEWER`. This creates Gemini embeddings for the selected chunks and records their approval. It does not activate the version.
5. Run `node scripts/knowledge/manage.mjs publish VERSION_UUID` to activate that version atomically. It must contain at least one approved chunk. Test representative questions and inspect the answers and source titles.
6. If an earlier version needs to be restored, run `node scripts/knowledge/manage.mjs rollback PREVIOUS_VERSION_UUID`. The earlier version must still have approved chunks.

**Current tooling limitation:** approval is refused for an already active version, and ingestion identifies versions by the master file's checksum. Adding more approved chunks therefore requires a new draft version with a changed master checksum or an explicitly planned rollback to an existing inactive version. Do not alter an active version or make a meaningless source edit solely to bypass review. The tooling should be improved before frequent knowledge updates. The current parser creates chunks by slide, not by independently reviewed claims within a slide.

Changing the embedding model or dimension also requires compatible new embeddings and a matching database schema. The current migration and scripts use 768 dimensions.

## How callback requests work

The inline form asks for full name, email, phone number, subject and explicit consent. The client checks these fields and submits them directly to the Web3Forms browser endpoint with the existing `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. The access key's Web3Forms configuration determines the destination inbox; the application does not dynamically choose a recipient. The owner must confirm the key is associated with the intended inbox.

A success message appears only when Web3Forms responds successfully and reports `success: true`. This means the provider accepted the request; it does not prove inbox delivery or that a calendar appointment is booked. On failure or timeout, the form retains its values and warns that retrying may send a duplicate. A request ID helps correlate attempts but does not guarantee provider deduplication. No automatic retries are performed. The form includes a honeypot, but client-side checks alone do not prevent spam; configure the provider's domain and spam protection as appropriate.

The existing separate booking page continues to use its own form implementation. Test both forms when changing the Web3Forms key or settings. A live email smoke test and mailbox confirmation require authorization.

## Configuration and security

Keep `GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY` and `CHAT_RATE_LIMIT_SALT` on the server only. Never place them in browser code, public files, logs or a committed environment file. The Web3Forms access key is intentionally public for browser-side form submission. The example environment file lists configuration names; use untracked environment files locally and hosting secrets for deployment.

The configured chat model was changed to `gemini-3.5-flash-lite` after `gemini-2.5-flash` returned a 404 for the configured account. The embedding model is `gemini-embedding-001`. Model availability, quotas and provider terms can change; verify them for the account in use. Restart or redeploy when the environment or built public Web3Forms key changes.

The database migration makes the knowledge tables private to privileged access and restricts the retrieval and management functions. Confirm RLS, grants and the bucket's private status in the actual Supabase project. A service-role key bypasses RLS, so server-side queries and functions must continue enforcing active-version and approval filters. Set spend limits and monitor provider usage. Periodically remove expired rate-limit records under an appropriate retention policy; the migration does not provide automatic cleanup.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Chat returns HTTP 503 | Check server logs, enabled flag, server environment variables, trusted proxy/client IP, Supabase limiter, Gemini model availability, permissions and quota. Restart after configuration changes. |
| “I don’t have verified information” | Confirm a knowledge version is active, relevant chunks are approved, embedding model/dimension match, and similarity threshold is appropriate. The currently approved set is limited. |
| Gemini model returns 404 | The model may not be available to the account. Select and test a supported model, update `GEMINI_CHAT_MODEL`, and restart or redeploy. |
| Callback form fails | Confirm the public key is built into the app, the Web3Forms form and domain settings are correct, and the provider endpoint is accessible. Do not bypass a provider 403 by proxying the request. Check before retrying an uncertain submission. |
| Knowledge publish fails | Confirm the intended version exists, has approved chunks, and the service role can execute the restricted activation function. |

## Verification and remaining work

The production build and TypeScript check passed after implementation. Lint passed with an existing unrelated warning. Local tests covered knowledge inventory and callback validation. After the seven excerpts were activated, live local chat requests about Wise Work and iStruct returned HTTP 200 and retrieved approved sources.

Before a production launch or major update, complete staging tests for database permissions and rollback, prompt injection, model errors and quotas, streaming cancellation, mobile and desktop accessibility, and Web3Forms success/failure using mocks. Confirm the privacy notice, provider terms, monitoring, spam controls, proxy configuration and deployment secrets. A real callback email and mailbox receipt have not been verified as part of the chatbot implementation.
