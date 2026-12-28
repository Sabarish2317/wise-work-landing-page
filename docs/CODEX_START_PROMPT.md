# Codex prompt — Build the Wise Work website chatbot

Copy everything under the heading **Prompt to paste into Codex**. Place the two companion Markdown files in your website project's private working directory before starting. Keep the master knowledge file out of publicly served assets and public Git; supply keys through environment variables, not the prompt.

## Prompt to paste into Codex

You are a senior full-stack engineer working inside my existing Wise Work company website repository. Implement a complete, production-ready AI chatbot integrated into this website, using these two specifications as authoritative inputs:

- `WISEWORK_KNOWLEDGE_BASE.md` — full company knowledge from six product/service decks, 163 slides and 88 speaker notes, with source references, tables, client cases, pricing and qualifications.
- `WISEWORK_CHATBOT_FUNCTIONALITY.md` — required behavior, architecture, Gemini integration, Supabase storage and retrieval, Web3Forms booking, security, acceptance tests and rollout.

**Start working now.** Read both files fully, inspect AGENTS.md and the existing codebase, package manager/framework, existing UI/design system, layout, routes, contact form, Web3Forms integration, environment, hosting and Supabase setup. Identify the smallest appropriate modifications. Briefly explain the plan and then actually implement the changes; do not stop at a plan, scaffolding or pseudocode.

### Build these requirements

1. **Site-wide chatbot:** Floating, responsive Wise Work branded chat widget, accessible desktop/mobile layout, quick suggestions, multi-turn answers, streaming, inline loading, helpful error states, retry/stop, minimize/close, and new chat. Reuse current website design tokens, components and routing. No unrelated redesign or framework migration.
2. **Gemini API:** Use supported official Google Gen AI SDK and a currently supported low-latency Gemini generation model with tool calling (configuration-based ID); Gemini embeddings with a configured compatible dimension. Keep keys server-side. Use a secure existing API route/serverless backend. Follow provider docs for installed SDK and runtime.
3. **Supabase knowledge:** Store the entire source Markdown privately in a versioned Supabase Storage bucket. Implement repeatable ingestion, parsing, semantic chunks with source IDs, SHA-256/version, approval filtering and Gemini embeddings. Use pgvector in Supabase Postgres for retrieval; use keyword/hybrid matching if helpful. The master and unapproved notes stay private; index for public answers only owner-approved chunks, with explicit publication and atomic versioning/rollback. Dry-run dev fixtures only until approval. Preserve quote/metric/pricing dates, limitations, and contradictions; never hallucinate company facts. Do not send the whole file to Gemini per request.
4. **Chat behavior:** Ground answers in approved retrieved context, answer product/company/service questions accurately, handle missing information, unsupported prices/claims and language-specific inquiries, recommend relevant solutions, and use exact approved source titles/page links when available. Add system prompt and tool allowlist; Gemini may only trigger a booking UI action, never send an email or submit personal data.
5. **Booking:** Detect explicit callback/demo/meeting/consultation intent semantically; offer an inline form collecting only full name, email, phone number (international), subject, and explicit consent. Let visitor edit details and click “Request a call”. Quick action works even if AI is unavailable. Validate input, show field errors/pending/success/failure, prevent double submits, preserve on failure and clear PII after successful submission. Do not send field values to Gemini. Do not claim a calendar slot is booked.
6. **Email:** Reuse our existing verified Web3Forms contact setup where possible. Send actual callback requests to our company-approved inbox (intended info@wisework.in) using Web3Forms' documented browser-side submit endpoint. Set fixed email subject, from_name, contact fields and enquiry subject, source, request ID and consent. Only show submitted after actual provider success; mock in tests. No server proxy unless paid Web3Forms account with safelisted server IP and explicit approval. No real test email without permission.
7. **Security/performance:** Server-only Gemini and Supabase privileged keys, private Storage, RLS and restricted RPC/grants, approval/status filtering, rate limiting, prompt injection defenses, redaction, safe Markdown rendering, no secrets or PII logs, CAPTCHA/honeypot as appropriate, lazy-loaded UI, bounded tokens/context and streaming. Avoid duplicate services or tables and unnecessary persistent chat/lead storage, new user auth, admin dashboard, or external calendar service.
8. **Tests/setup:** Add migrations, ingestion/approval/rollback scripts, mocked unit and integration tests, relevant E2E tests, .env.example and setup/deployment docs. Test coverage, chatbot, mobile/desktop, stream, booking success/failure, unsafe requests, private content access and existing page regressions. Do not deploy or touch live database/production credentials without approval.

### Execution and final report

- Use current repository patterns and official API documentation linked in the functionality spec. Inspect before adding dependencies. If React/Vite static deployment, add minimal compatible server/serverless API without exposing secret keys; do not migrate to Next.js just because examples use it.
- Work in incremental, testable changes. Keep production env untouched; provide placeholders. Ask me only for blocking information; continue other tasks with local mocks. No real emails or production changes until authorized.
- Run the real existing build, typecheck, lint and relevant tests; fix regressions. Validate that source IDs for all 163 slides are accounted for in the archived master. Do not publish unreviewed content.
- Give me the implemented files/architecture, exactly what works, test outcomes, any skipped checks/limitations, commands for Supabase migrations/knowledge ingestion and required env names, and explicit remaining steps for API keys, verified Web3Forms form, content approval and staging/production launch.
- Complete the implementation, not just suggestions.

Begin now by auditing the repository and both Markdown documents, then implement and verify the chatbot.
