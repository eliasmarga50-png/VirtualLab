import { useEffect, useState } from 'react';

export interface NumericParameterInputProps {
  id: string;
  label: string;
  unit: string;
  value: number;
  min: number;
  max: number;
  step: number;
  disabled?: boolean;
  onChange: (value: number) => void;
  onValidationError?: (message: string | null) => void;
}

export function NumericParameterInput({
  id,
  label,
  unit,
  value,
  min,
  max,
  step,
  disabled = false,
  onChange,
  onValidationError,
}: NumericParameterInputProps) {
  const [draft, setDraft] = useState(String(value));

  useEffect(() => {
    setDraft(String(value));
  }, [value]);

  function handleChange(raw: string) {
    setDraft(raw);
    if (raw.trim() === '') {
      onValidationError?.(`${label} cannot be empty.`);
      return;
    }

    const parsed = Number(raw);
    if (!Number.isFinite(parsed)) {
      onValidationError?.(`${label} must be a valid number.`);
      return;
    }

    if (parsed < min || parsed > max) {
      onValidationError?.(`${label} must be between ${min} ${unit} and ${max} ${unit}.`);
      return;
    }

    onValidationError?.(null);
    onChange(parsed);
  }

  return (
    <div className="numeric-input-row">
      <label htmlFor={id} className="sr-only">
        {label} exact value ({unit})
      </label>
      <input
        id={id}
        type="number"
        className="numeric-input"
        min={min}
        max={max}
        step={step}
        value={draft}
        disabled={disabled}
        onChange={(e) => handleChange(e.target.value)}
      />
      <span className="numeric-unit">{unit}</span>
    </div>
  );
}
