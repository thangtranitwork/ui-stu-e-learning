import React from "react";
import { sanitizeHtml } from "../../utils/sanitize";

export default function RichContent({ html, className = "" }) {
  return (
    <div
      className={`rich-content ${className}`}
      dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }}
    />
  );
}
