import { useState, type ChangeEvent, type FocusEvent } from 'react'

export type FormErrors<T> = Partial<Record<keyof T, string>>
export type FormTouched<T> = Partial<Record<keyof T, boolean>>

interface UseFormOptions<T> {
  initialValues: T
  validate: (values: T) => FormErrors<T>
}

export function useForm<T extends object>({
  initialValues,
  validate,
}: UseFormOptions<T>) {
  const [values, setValues] = useState<T>(initialValues)
  const [errors, setErrors] = useState<FormErrors<T>>({})
  const [touched, setTouched] = useState<FormTouched<T>>({})

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ): void {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }) as T)
  }

  function handleBlur(
    event: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ): void {
    const name = event.target.name as keyof T
    setTouched((prev) => ({ ...prev, [name]: true }))
    const nextErrors = validate(values)
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }))
  }

  function validateAll(): boolean {
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched(
      Object.keys(values).reduce<FormTouched<T>>((acc, key) => {
        acc[key as keyof T] = true
        return acc
      }, {}),
    )
    return Object.keys(nextErrors).length === 0
  }

  function reset(): void {
    setValues(initialValues)
    setErrors({})
    setTouched({})
  }

  return { values, errors, touched, handleChange, handleBlur, validateAll, reset }
}
