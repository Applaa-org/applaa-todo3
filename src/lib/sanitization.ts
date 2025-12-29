// Sanitization utility to prevent XSS attacks
// This ensures user input is safe to render in the DOM

export function sanitizeInput(input: string): string {
  // Basic HTML entity encoding to prevent XSS
  const div = document.createElement('div');
  div.textContent = input;
  return div.innerHTML;
}

export function validateTodoTitle(title: string): { valid: boolean; sanitized: string } {
  // Remove any potential script tags and dangerous characters
  let sanitized = title
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '') // Remove script tags
    .replace(/javascript:/gi, '') // Remove javascript: protocol
    .replace(/on\w+\s*=/gi, '') // Remove event handlers (onclick, onload, etc.)
    .replace(/data:text\/html/gi, '') // Remove data URLs
    .trim();
  
  // Additional check for remaining HTML tags
  const hasHtmlTags = /<[^>]+>/g.test(sanitized);
  if (hasHtmlTags) {
    // If HTML tags remain, encode them
    sanitized = sanitized
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }
  
  return {
    valid: sanitized.length > 0 && sanitized.length <= 200, // Reasonable length limit
    sanitized
  };
}

export function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  
  return text.replace(/[&<>"']/g, (m) => map[m]);
}