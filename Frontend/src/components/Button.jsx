import React from "react";

export default function Button({
  children,
  type = "button",
  bgColor = "bg-blue-600",
  textColor = "text-white",
  className = "",
  ...props
}) {
  return (
    <button
      type={type}
      className={`
        inline-flex items-center justify-center
        px-5 py-2.5 rounded-lg font-medium
        ${bgColor} ${textColor} ${className}
        shadow-sm hover:shadow-md 
        hover:brightness-110
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
        active:scale-95
        transition-all duration-200 ease-in-out
      `}
      {...props}
    >
      {children}
    </button>
  );
}
