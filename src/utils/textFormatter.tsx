import React from 'react';

/**
 * Formats a string to support italics in React components.
 * It handles both:
 * 1. Markdown style: *word* -> <em className="italic">word</em>
 * 2. HTML style: <i>word</i> or <strong><i>word</i></strong> -> <em className="italic font-serif">word</em>
 */
export function formatItalics(text: string | undefined | null): React.ReactNode {
  if (!text) return '';

  // Normalize HTML <i> tags and close tags to markdown *
  const normalized = text
    .replace(/<\/i>/gi, '*')
    .replace(/<i>/gi, '*');

  if (!normalized.includes('*')) {
    return normalized;
  }

  const parts = normalized.split('*');
  return (
    <>
      {parts.map((part, index) => {
        if (index % 2 === 1) {
          return (
            <em key={index} className="italic font-serif not-italic-ancestor font-semibold">
              {part}
            </em>
          );
        }
        return part;
      })}
    </>
  );
}
