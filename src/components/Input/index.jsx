import React, { useState } from "react";

export default function Input({
  icon,
  actionIcon,
  placeholder,
  value,
  small = false,
  large = false,
  full = false,
  onChange,
  type = "text",
  otherClass = "",
  onActionIconClick,
  className = "",
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(value !== "");

  const hasValue = value !== undefined && value !== "";
  const isActive = isFocused || hasValue || type === "date";

  const height = small ? "h-10" : large ? "h-13" : "h-11";
  const textSize = small ? "text-xs" : large ? "text-base" : "text-sm";
  const widthClass = full ? "w-full" : "";
  const focusRing = isFocused
    ? "border-blue-500 ring-3 ring-blue-500/15"
    : "border-slate-200 hover:border-slate-300";

  return (
    <div
      className={`relative flex items-center gap-2.5 bg-white rounded-xl px-3.5 border transition-all duration-200 shadow-xs ${height} ${focusRing} ${textSize} ${widthClass} ${otherClass} ${className}`}
    >
      {icon && (
        <span className="text-slate-400 text-sm flex-shrink-0 w-4 text-center">
          {icon}
        </span>
      )}

      <div className="relative flex-1 h-full flex items-center">
        <input
          className={`w-full bg-transparent text-slate-900 outline-none border-none p-0 placeholder-transparent peer ${textSize}`}
          type={type}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onChange={onChange}
          value={value}
          placeholder={placeholder}
          {...props}
        />
        <label
          className={`absolute left-0 transition-all duration-200 pointer-events-none origin-left
            ${isActive
              ? "-top-2.5 bg-white px-1 text-[11px] text-blue-600 font-semibold rounded"
              : "top-1/2 -translate-y-1/2 text-sm text-slate-400"
            }`}
        >
          {placeholder}
        </label>
      </div>

      {actionIcon && (
        <span
          className="text-slate-400 hover:text-blue-600 cursor-pointer transition-colors flex-shrink-0"
          onClick={onActionIconClick}
        >
          {actionIcon}
        </span>
      )}
    </div>
  );
}
