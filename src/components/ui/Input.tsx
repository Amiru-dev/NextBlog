import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = "", ...props }: InputProps) {
  return (
    <div>
      {label && <label htmlFor={props.id || props.name} className="field-label">{label}</label>}
      <input className={`field ${className}`.trim()} {...props} />
    </div>
  );
}

