import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger";
}

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const variantClass =
    variant === "danger" ? "btn--danger" : variant === "secondary" ? "btn--quiet" : "";
  return <button className={`btn ${variantClass} ${className}`.trim()} {...props} />;
}

