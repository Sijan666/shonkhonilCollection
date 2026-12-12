# Project Rules

- Every Next.js `<Image>` must preserve aspect ratio (`style={{ width: "auto", height: "auto" }}` or exact matching dimensions when CSS resizes one axis), every `<Image fill>` must have a `relative` direct parent and accurate `sizes` prop, and zero browser `<Image>` warnings are allowed.
- Always write clean, well-structured, multi-line, properly indented React/Next.js code following industry best practices. Never minify, inline-compress, or collapse JSX tags, helper functions, schemas, or SVG paths onto dense single lines. Keep UI components modular, readable, and cleanly separated.
- Use `Poppins` (`--font-poppins`) as the global font across all viewports (mobile and desktop) for all text, headings, inputs, buttons, and utility classes.
- Never run `npm run build` or `npm run lint` automatically after edits unless explicitly requested by the user.
