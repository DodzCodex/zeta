import DOMPurify from "dompurify";

export function sanitizeText(text: string): string {
  if (!text) return "";
  return DOMPurify.sanitize(text, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
}

export function sanitizeEmail(email: string): string {
  if (!email) return "";
  // Remove all HTML tags and validate basic email format
  const sanitized = DOMPurify.sanitize(email, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
  // Basic email validation (not full RFC compliant but good enough)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(sanitized) ? sanitized : "";
}

export function sanitizePhone(phone: string): string {
  if (!phone) return "";
  return DOMPurify.sanitize(phone, { ALLOWED_TAGS: [], ALLOWED_ATTR: [] });
}
