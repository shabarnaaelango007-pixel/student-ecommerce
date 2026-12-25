export interface CheckoutValues {
  fullName: string
  email: string
  phone: string
  address: string
  city: string
  postalCode: string
}

export type CheckoutField = keyof CheckoutValues
export type CheckoutErrors = Partial<Record<CheckoutField, string>>

export function validateCheckoutField(
  field: CheckoutField,
  value: string,
): string | undefined {
  const trimmedValue = value.trim()

  if (!trimmedValue) {
    return 'This field is required.'
  }

  if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
    return 'Enter a valid email address.'
  }

  if (field === 'phone') {
    if (!/^\d+$/.test(trimmedValue)) {
      return 'Phone number must contain digits only.'
    }
    if (trimmedValue.length < 10 || trimmedValue.length > 15) {
      return 'Phone number must be 10 to 15 digits.'
    }
  }

  if (
    field === 'postalCode' &&
    (!/^[A-Za-z0-9 -]{3,10}$/.test(trimmedValue) ||
      !/[A-Za-z0-9]/.test(trimmedValue))
  ) {
    return 'Enter a valid postal code (3 to 10 letters, digits, spaces or hyphens).'
  }

  return undefined
}

export function validateCheckout(values: CheckoutValues): CheckoutErrors {
  const errors: CheckoutErrors = {}

  for (const field of Object.keys(values) as CheckoutField[]) {
    const error = validateCheckoutField(field, values[field])
    if (error) {
      errors[field] = error
    }
  }

  return errors
}
