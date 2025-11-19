import { InputSize, InputVariant } from "@/types/enums";
import { InputProps } from "@/types/interface";
import clsx from "clsx";

const Input = ({
  label,
  value,
  setValue,
  id,
  type,
  placeholder,
  variant,
  size,
  required,
  iconLeft,
  iconRight,
  maxLength,
}: InputProps) => {
  const baseStyles =
    "appearance-none block w-full border rounded-lg focus:outline-none transition duration-200";

  const variantStyles: Record<InputVariant, string> = {
    [InputVariant.DEFAULT]:
      "bg-[#0b140b] border-[var(--bg-primary)] text-[var(--text-white)] placeholder-gray-400 focus:border-transparent focus:ring-2 focus:ring-[var(--bg-primary)]",
    [InputVariant.SUCCESS]:
      "bg-[#0b140b] border-green-600 text-green-400 placeholder-gray-400 focus:border-transparent focus:ring-2 focus:ring-[var(--bg-primary)]",
    [InputVariant.ERROR]:
      "bg-[#0b140b] border-red-600 text-red-400 placeholder-gray-400 focus:border-transparent focus:ring-2 focus:ring-red-500",
    [InputVariant.OUTLINE]:
      "bg-transparent text-[var(--text-white)] border border-gray-400 focus:border-transparent focus:ring-2 focus:ring-[var(--bg-primary)]",
  };

  const sizeStyles: Record<InputSize, string> = {
    [InputSize.SMALL]: "px-3 py-1.5 text-sm",
    [InputSize.MEDIUM]: "px-4 py-3 text-base",
    [InputSize.LARGE]: "px-5 py-4 text-lg",
  };
  return (
    <div>
      {label && (
        <label
          htmlFor={id}
          className="block text-sm text-[var(--text-white)] mb-1"
        >
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {iconLeft && (
          <span className="absolute left-3 text-[var(--text-primary)]">
            {iconLeft}
          </span>
        )}
        <input
          id={id}
          type={type}
          required={required}
          value={value ?? ""}
          maxLength={maxLength}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          className={clsx(
            baseStyles,
            variantStyles[variant],
            sizeStyles[size],
            iconLeft ? "pl-10" : "",
            iconRight ? "pr-10" : ""
          )}
        />
        {iconRight && (
          <span className="absolute right-3 text-[var(--text-primary)] cursor-pointer">
            {iconRight}
          </span>
        )}
      </div>
    </div>
  );
};

export default Input;
