import DOMPurify from "dompurify";

/**
 * Sanitizes untrusted HTML from the rich-text editor before rendering.
 * Allows safe formatting tags, Quill alignment/code classes, and data:image URIs while blocking XSS.
 */
export function sanitizeHtml(html) {
  return DOMPurify.sanitize(html || "", {
    ALLOWED_TAGS: [
      "h1", "h2", "h3", "h4", "h5", "h6",
      "p", "br", "hr", "span", "div",
      "strong", "b", "em", "i", "u", "s", "sub", "sup",
      "blockquote", "pre", "code",
      "ul", "ol", "li",
      "a", "img", "iframe",
    ],
    ALLOWED_ATTR: [
      "href", "target", "rel",
      "src", "alt", "title", "width", "height",
      "class", "allowfullscreen", "frameborder",
    ],
    ALLOWED_URI_REGEXP: /^(?:(?:https?|mailto|tel):|data:image\/(?:png|jpeg|jpg|gif|webp);base64,)/i,
  });
}
