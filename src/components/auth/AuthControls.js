import { FiEye, FiEyeOff } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";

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
        <FiEyeOff
          aria-hidden="true"
          className="size-5"
        />
      ) : (
        <FiEye
          aria-hidden="true"
          className="size-5"
        />
      )}
    </button>
  );
}

export function GoogleMark() {
  return (
    <FcGoogle
      aria-hidden="true"
      className="size-5"
    />
  );
}

export const inputClassName = [
  "h-12 w-full min-w-0 rounded-xl border border-[#d9e1ea] bg-white px-4",
  "text-[14px] text-[#091b36] outline-none transition-colors",
  "placeholder:text-[#94a3b8] focus:border-[#2796b4] focus:ring-2",
  "focus:ring-[#2796b4]/15",
].join(" ");
