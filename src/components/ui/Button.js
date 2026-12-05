const variants = {
  primary:
    "bg-zinc-900 text-white hover:bg-zinc-800 focus-visible:outline-zinc-900",
  secondary:
    "border border-zinc-300 bg-white text-zinc-900 hover:bg-zinc-50 focus-visible:outline-zinc-900",
  ghost:
    "bg-transparent text-zinc-900 hover:bg-zinc-100 focus-visible:outline-zinc-900",
  glass:
    "border border-white/15 bg-white/20 text-white hover:bg-white/30 focus-visible:outline-white",
};

const sizes = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({
  as: Component = "button",
  children,
  className = "",
  variant = "primary",
  size = "md",
  type = "button",
  ...props
}) {
  const elementProps = Component === "button" ? { type } : {};

  return (
    <Component
      {...elementProps}
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-md font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50 ${variants[variant] ?? variants.primary} ${sizes[size] ?? sizes.md} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

export default Button;
