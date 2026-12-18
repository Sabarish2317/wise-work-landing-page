export function validateBooking(name: string, email: string, phone: string, subject: string, consent: boolean): string {
 if (name.length < 2 || name.length > 100) return "Enter your full name (2–100 characters).";
 if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Enter a valid email address.";
 const digits=phone.replace(/\D/g, "").length;
 if (!/^[+\d\s().-]+$/.test(phone) || digits < 7 || digits > 15) return "Enter a valid international phone number (7–15 digits).";
 if (subject.length < 3 || subject.length > 200) return "Enter a subject between 3 and 200 characters.";
 if (!consent) return "Please consent to being contacted about your request.";
 return "";
}
