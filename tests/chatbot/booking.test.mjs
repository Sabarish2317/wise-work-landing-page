import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateBooking } from '../../src/components/chatbot/booking-validation.ts';
test('validates international callback details and explicit consent', () => {
 assert.equal(validateBooking('அருண் Kumar','visitor@example.com','+91 98765 43210','Product demo',true),'');
 assert.match(validateBooking('A','visitor@example.com','+91 98765 43210','Product demo',true),/name/);
 assert.match(validateBooking('Visitor','bad email','+91 98765 43210','Product demo',true),/email/);
 assert.match(validateBooking('Visitor','visitor@example.com','123','Product demo',true),/phone/);
 assert.match(validateBooking('Visitor','visitor@example.com','+91 98765 43210','ok',true),/subject/);
 assert.match(validateBooking('Visitor','visitor@example.com','+91 98765 43210','Product demo',false),/consent/);
});
