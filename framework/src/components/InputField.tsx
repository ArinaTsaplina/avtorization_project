interface InputFieldProps {
  id: string;
  type: string;
  className: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
}

export function InputField({
  id,
  type,
  className,
  placeholder,
  value,
  onChange,
  onBlur,
}: InputFieldProps) {
  return (
    <input
      id={id}
      type={type}
      className={className}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onBlur={onBlur}
    />
  );
}