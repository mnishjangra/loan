import { useState } from 'react'
import { toast } from 'react-toastify'
import SectionTitle from '../components/SectionTitle'
import SeoMeta from '../components/SeoMeta'
import Card from '../components/Card'
import { loanTypes } from '../utils/constants'
import { sendEmail } from '../utils/email'
import { validateApplyForm } from '../utils/validation'

const initialState = {
  name: '',
  phone: '',
  email: '',
  amount: '',
  loanType: '',
  income: '',
}

function ApplyNowPage() {
  const [formData, setFormData] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formErrors = validateApplyForm(formData)
    setErrors(formErrors)
    if (Object.keys(formErrors).length) return

    try {
      setLoading(true)
      await sendEmail({ ...formData, form_type: 'Loan Application' })
      toast.success('Application submitted successfully!')
      setFormData(initialState)
    } catch {
      toast.error('Submission failed. Verify EmailJS keys.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="container-app py-16">
      <SeoMeta
        title="Apply Now | Quick Loan Application"
        description="Submit your loan application online with secure form validation and fast response."
      />
      <SectionTitle
        subtitle="Apply Now"
        title="Loan Application Form"
        description="Submit your details and receive a quick response."
      />

      <Card className="mx-auto mt-10 max-w-3xl">
        <form onSubmit={handleSubmit} className="p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <InputField label="Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} />
            <InputField label="Phone" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} />
            <InputField label="Email" name="email" value={formData.email} onChange={handleChange} error={errors.email} />
            <InputField label="Loan Amount" name="amount" value={formData.amount} onChange={handleChange} error={errors.amount} type="number" />
            <SelectField name="loanType" value={formData.loanType} onChange={handleChange} error={errors.loanType} options={loanTypes} />
            <InputField label="Monthly Income" name="income" value={formData.income} onChange={handleChange} error={errors.income} type="number" />
          </div>

          <button type="submit" disabled={loading} className="btn-primary mt-6 w-full md:w-auto">
            {loading ? 'Submitting...' : 'Submit Application'}
          </button>
        </form>
      </Card>
    </section>
  )
}

function InputField({ label, name, value, onChange, error, type = 'text' }) {
  return (
    <div>
      <label className="label">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="input"
      />
      {error && <p className="helper-error">{error}</p>}
    </div>
  )
}

function SelectField({ name, value, onChange, error, options }) {
  return (
    <div>
      <label className="label">Loan Type</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="input"
      >
        <option value="">Select Loan Type</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      {error && <p className="helper-error">{error}</p>}
    </div>
  )
}

export default ApplyNowPage
