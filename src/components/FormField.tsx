import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

export function FormField({ label, error, ...inputProps }: Props) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <p>
      <label htmlFor={id}>{label}</label>
      <br />
      <input
        {...inputProps}
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
      />
      {error && (
        <>
          <br />
          <small id={errorId} role="alert">
            {error}
          </small>
        </>
      )}
    </p>
  )
}
