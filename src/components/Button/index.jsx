import { Link } from "react-router-dom";

export default function Button({
  to,
  href,
  primary = false,
  secondary = false,
  outline = false,
  disable = false,
  rounded = false,
  small = false,
  large = false,
  danger = false,
  noBackground = false,
  noHoverAnimation = false,
  scaleHoverAnimation = false,
  children,
  leftIcon,
  rightIcon,
  onClick,
  className = "",
  ...other
}) {
  let Component = "button";
  const props = { ...other };

  if (!disable) {
    if (onClick) props.onClick = onClick;
    if (to) {
      Component = Link;
      props.to = to;
    } else if (href) {
      Component = "a";
      props.href = href;
    }
  }

  const base =
    "inline-flex items-center justify-center gap-2 font-semibold cursor-pointer select-none transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 no-underline whitespace-nowrap";
  const sizes = small
    ? "px-3.5 py-1.5 text-xs rounded-lg"
    : large
    ? "px-6 py-3 text-sm rounded-xl"
    : "px-4 py-2.5 text-sm rounded-xl";
  const roundedCls = rounded ? "!rounded-full" : "";
  const disableCls = disable ? "opacity-45 pointer-events-none" : "";

  let variant =
    "bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200/80 hover:text-slate-900";
  if (primary)
    variant =
      "bg-blue-600 text-white border border-blue-600 hover:bg-blue-700 shadow-sm hover:shadow";
  if (secondary)
    variant =
      "bg-orange-600 text-white border border-orange-600 hover:bg-orange-700 shadow-sm";
  if (outline)
    variant =
      "bg-white text-slate-700 border border-slate-200 hover:border-blue-300 hover:bg-blue-50/60 hover:text-blue-700";
  if (danger)
    variant =
      "bg-red-50 text-red-600 border border-red-200 hover:bg-red-600 hover:text-white hover:border-red-600";
  if (noBackground)
    variant = "bg-transparent text-slate-600 border-0 hover:text-slate-900 hover:bg-slate-100";

  const hoverAnim = noHoverAnimation
    ? ""
    : scaleHoverAnimation
    ? "hover:scale-105 active:scale-95"
    : "active:scale-[0.98]";

  const classes =
    `${base} ${sizes} ${variant} ${roundedCls} ${disableCls} ${hoverAnim} ${className}`.trim();

  return (
    <Component className={classes} {...props}>
      {leftIcon && <span className="flex items-center">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="flex items-center">{rightIcon}</span>}
    </Component>
  );
}
