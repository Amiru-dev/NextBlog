import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const baseStyles = "rounded-lg px-4 py-2 font-medium transition-all duration-200 focus-visible:ring-2 focus-visible:ring-violet-400 disabled:cursor-not-allowed disabled:opacity-50";
  const variantStyles = {
    primary: "border border-violet-300/25 bg-gradient-to-r from-violet-600 via-violet-700 to-teal-800 text-white shadow-lg shadow-violet-950/30 hover:brightness-110",
    secondary: "border border-white/10 bg-white/[0.04] text-gray-200 hover:bg-white/[0.08]",
    danger: "border border-red-400/20 bg-red-600/90 text-white hover:bg-red-500",
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    />
  );
}
