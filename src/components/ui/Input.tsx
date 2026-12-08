import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = "", ...props }: InputProps) {
  return (
    <div className="space-y-2">
      {label && <label htmlFor={props.id || props.name} className="block font-semibold">{label}</label>}
      <input
        className={`field-input ${className}`}
        {...props}
      />
    </div>
  );
}
