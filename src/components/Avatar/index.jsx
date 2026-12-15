import React, { useState } from "react";

const AVATAR_COLORS = [
  "bg-blue-100 text-blue-700",
  "bg-emerald-100 text-emerald-700",
  "bg-amber-100 text-amber-700",
  "bg-indigo-100 text-indigo-700",
  "bg-rose-100 text-rose-700",
  "bg-teal-100 text-teal-700",
];

function getInitials(name = "") {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getColorClass(name = "") {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

export default function Avatar({ src, name = "", sizeClass = "w-8 h-8", textSizeClass = "text-xs", className = "" }) {
  const [imgFailed, setImgFailed] = useState(false);
  const showFallback = !src || imgFailed;

  if (showFallback) {
    return (
      <span
        aria-label={name}
        className={`inline-flex items-center justify-center rounded-full font-bold select-none flex-shrink-0 ring-1 ring-slate-200 ${sizeClass} ${textSizeClass} ${getColorClass(name)} ${className}`}
      >
        {getInitials(name)}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setImgFailed(true)}
      className={`rounded-full object-cover flex-shrink-0 ring-1 ring-slate-200 ${sizeClass} ${className}`}
    />
  );
}
