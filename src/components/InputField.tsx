import React from 'react'

export type InputVariant = 'filled' | 'outlined' | 'ghost'
export type InputSize = 'sm' | 'md' | 'lg'

export interface InputFieldProps {
  value?: string
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
  label?: string
  placeholder?: string
  helperText?: string
  errorMessage?: string
  disabled?: boolean
  invalid?: boolean
  variant?: InputVariant
  size?: InputSize
  type?: string
  loading?: boolean
  clearable?: boolean
  passwordToggle?: boolean
  id?: string
  className?: string
}

const sizeClasses: Record<InputSize, string> = {
  sm: 'px-3 py-2 text-sm rounded-lg',
  md: 'px-3.5 py-2.5 text-base rounded-xl',
  lg: 'px-4 py-3 text-lg rounded-2xl',
}

const variantClasses: Record<InputVariant, string> = {
  filled: 'bg-gray-100 border-transparent focus:bg-white focus:border-primary-600',
  outlined: 'bg-transparent border-gray-300 focus:border-primary-600',
  ghost: 'bg-transparent border-transparent focus:border-primary-600',
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(function InputField(
  {
    value,
    onChange,
    label,
    placeholder,
    helperText,
    errorMessage,
    disabled = false,
    invalid = false,
    variant = 'outlined',
    size = 'md',
    type = 'text',
    loading = false,
    clearable = false,
    passwordToggle = false,
    id,
    className = '',
  },
  ref
) {
  const inputId = id || React.useId()
  const [showPassword, setShowPassword] = React.useState(false)
  const isPassword = type === 'password'
  const effectiveType = isPassword && passwordToggle && !showPassword ? 'password' : isPassword && passwordToggle && showPassword ? 'text' : type

  const hasError = invalid || Boolean(errorMessage)
  const describedByIds: string[] = []
  if (helperText) describedByIds.push(`${inputId}-help`)
  if (hasError) describedByIds.push(`${inputId}-error`)

  return (
    <div className={"w-full " + className}>
      {label && (
        <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">
          {label}
        </label>
      )}
      <div className={`relative flex items-center`}>
        <input
          id={inputId}
          ref={ref}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          aria-disabled={disabled || loading}
          aria-invalid={hasError}
          aria-describedby={describedByIds.join(' ') || undefined}
          type={effectiveType}
          className={`w-full border outline-none transition-colors
            ${sizeClasses[size]} ${variantClasses[variant]}
            ${disabled || loading ? 'opacity-60 cursor-not-allowed' : 'focus:ring-2 focus:ring-primary-100'} 
            ${hasError ? 'border-red-500 focus:border-red-600 focus:ring-red-100' : ''}
            dark:text-gray-100 dark:bg-gray-900`}
        />
        {loading && (
          <span className="absolute right-2 animate-spin inline-block w-5 h-5 rounded-full border-2 border-gray-300 border-t-transparent" aria-hidden />
        )}
        {clearable && value && !disabled && !loading && (
          <button
            type="button"
            className="absolute right-2 text-gray-500 hover:text-gray-700 text-sm"
            onClick={() => onChange?.({ target: { value: '' } } as React.ChangeEvent<HTMLInputElement>)}
            aria-label="Clear input"
          >
            ✕
          </button>
        )}
        {isPassword && passwordToggle && (
          <button
            type="button"
            className="absolute right-2 mr-6 text-gray-500 hover:text-gray-700 text-sm"
            onClick={() => setShowPassword(s => !s)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? '🙈' : '👁️'}
          </button>
        )}
      </div>
      {helperText && !hasError && (
        <p id={`${inputId}-help`} className="mt-1 text-xs text-gray-500">
          {helperText}
        </p>
      )}
      {hasError && (
        <p id={`${inputId}-error`} className="mt-1 text-xs text-red-600" role="alert" aria-live="polite">
          {errorMessage || 'Invalid input'}
        </p>
      )}
    </div>
  )
})
