import emailjs from "@emailjs/browser"

// EmailJS public key - intentionally exposed for client-side email sending
// This is NOT a security vulnerability - EmailJS public keys are meant to be public
// Security is handled by EmailJS through rate limiting and domain restrictions
emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!)
