export function FieldError({ id, children }) {
  if (!children) {
    return null;
  }

  return (
    <p className="mt-1.5 text-[12px] leading-5 text-[#b42318]" id={id}>
      {children}
    </p>
  );
}

export function PasswordVisibilityButton({ onClick, visible }) {
  return (
    <button
      aria-label={visible ? "Hide password" : "Show password"}
      className="absolute inset-y-0 right-3 flex items-center text-[#64748b] hover:text-[#091b36] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2796b4]"
      onClick={onClick}
      type="button"
    >
      {visible ? (
        <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
          <path
            d="M3 3 21 21M10.6 10.7a2 2 0 0 0 2.7 2.7"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.7"
          />
          <path
            d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5.1 0 8.4 4.2 9.5 6.3a1.5 1.5 0 0 1 0 1.4 15 15 0 0 1-3.3 4.1M6.2 6.3a15 15 0 0 0-3.7 5 1.5 1.5 0 0 0 0 1.4C3.6 14.8 6.9 19 12 19c.8 0 1.6-.1 2.3-.4"
            stroke="currentColor"
            strokeLinecap="round"
            strokeWidth="1.7"
          />
        </svg>
      ) : (
        <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
          <path
            d="M2.5 12s3.3-6 9.5-6 9.5 6 9.5 6-3.3 6-9.5 6-9.5-6-9.5-6Z"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle
            cx="12"
            cy="12"
            r="2.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />
        </svg>
      )}
    </button>
  );
}

export function GoogleMark() {
  return (
    <svg aria-hidden="true" className="size-5" viewBox="0 0 48 48">
      <path
        fill="#EA4335"
        d="M24 9.5c3.5 0 6.6 1.2 9 3.5l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.3l7.8 6.1C12.3 13.6 17.6 9.5 24 9.5Z"
      />
      <path
        fill="#4285F4"
        d="M46.1 24.5c0-1.6-.2-3.1-.5-4.5H24v9h12.4a10.6 10.6 0 0 1-4.6 7l7.5 5.8c4.4-4.1 6.8-10.1 6.8-17.3Z"
      />
      <path
        fill="#FBBC05"
        d="M10.4 28.6a14.5 14.5 0 0 1 0-9.2l-7.8-6.1a24 24 0 0 0 0 21.4l7.8-6.1Z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.5 0 12-2.1 16-6.2l-7.5-5.8c-2.1 1.4-4.8 2.2-8.5 2.2-6.4 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.5 42.6 14.6 48 24 48Z"
      />
    </svg>
  );
}

export const inputClassName = [
  "h-12 w-full min-w-0 rounded-xl border border-[#d9e1ea] bg-white px-4",
  "text-[14px] text-[#091b36] outline-none transition-colors",
  "placeholder:text-[#94a3b8] focus:border-[#2796b4] focus:ring-2",
  "focus:ring-[#2796b4]/15",
].join(" ");
