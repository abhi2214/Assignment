import React from "react";

interface InputFieldProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  variant?: "outlined" | "filled" | "ghost";
  invalid?: boolean;
  errorMessage?: string;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  placeholder,
  value,
  onChange,
  variant = "outlined",
  invalid = false,
  errorMessage,
}) => {
  let variantClasses = "";
  if (variant === "outlined") variantClasses = "border border-gray-300 bg-white/80";
  if (variant === "filled") variantClasses = "bg-gray-100";
  if (variant === "ghost") variantClasses = "border-b border-gray-400 bg-transparent";

  return (
    <div className="flex flex-col space-y-2">
      <label className="text-sm font-medium text-gray-800">{label}</label>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all ${variantClasses} ${
          invalid ? "border-red-500 ring-red-400" : ""
        }`}
      />
      {invalid && errorMessage && (
        <span className="text-xs text-red-500">{errorMessage}</span>
      )}
    </div>
  );
};

export default InputField;
