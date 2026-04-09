export function validateContactForm(values) {
  const errors = {}

  if (!values.name?.trim()) errors.name = 'Name is required.'
  if (!values.email?.trim()) errors.email = 'Email is required.'
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!values.phone?.trim()) errors.phone = 'Phone is required.'
  if (values.phone && !/^\d{10,15}$/.test(values.phone)) {
    errors.phone = 'Enter a valid phone number.'
  }
  if (!values.loanType) errors.loanType = 'Please select a loan type.'
  if (!values.message?.trim()) errors.message = 'Message is required.'

  return errors
}

export function validateApplyForm(values) {
  const errors = {}

  if (!values.name?.trim()) errors.name = 'Name is required.'
  if (!values.phone?.trim()) errors.phone = 'Phone is required.'
  if (values.phone && !/^\d{10,15}$/.test(values.phone)) errors.phone = 'Enter a valid phone number.'
  if (!values.email?.trim()) errors.email = 'Email is required.'
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email.'
  if (!values.amount?.trim()) errors.amount = 'Loan amount is required.'
  if (values.amount && Number(values.amount) <= 0) errors.amount = 'Enter a valid amount.'
  if (!values.loanType) errors.loanType = 'Please select a loan type.'
  if (!values.income?.trim()) errors.income = 'Monthly income is required.'
  if (values.income && Number(values.income) <= 0) errors.income = 'Enter a valid income.'

  return errors
}
