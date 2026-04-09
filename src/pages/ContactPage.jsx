import { useState } from 'react'
import { toast } from 'react-toastify'
import SectionTitle from '../components/SectionTitle'
import SeoMeta from '../components/SeoMeta'
import Spinner from '../components/Spinner'
import Card from '../components/Card'
import { loanTypes } from '../utils/constants'
import { sendEmail } from '../utils/email'
import { validateContactForm } from '../utils/validation'

const initialState = { name: '', email: '', phone: '', loanType: '', message: '' }

function ContactPage() {
  const [formData, setFormData] = useState(initialState)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formErrors = validateContactForm(formData)
    setErrors(formErrors)
    if (Object.keys(formErrors).length) return

    try {
      setLoading(true)
      await sendEmail({ ...formData, form_type: 'Contact Request' })
      toast.success('Message sent successfully!')
      setFormData(initialState)
    } catch {
      toast.error('Failed to send. Check EmailJS setup.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="container-app py-16">
      <SeoMeta
        title="Contact TrustLoan | Loan Assistance and Support"
        description="Send your loan enquiry with our secure contact form and receive a quick response."
      />
      <SectionTitle
        subtitle="Contact"
        title="Get in Touch for Loan Assistance"
        description="Fill in your details and I will contact you shortly."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <Card>
          <form onSubmit={handleSubmit} className="p-6">
          <div className="grid gap-4">
            <InputField label="Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} />
            <InputField label="Email" name="email" value={formData.email} onChange={handleChange} error={errors.email} />
            <InputField label="Phone" name="phone" value={formData.phone} onChange={handleChange} error={errors.phone} />
            <SelectField name="loanType" value={formData.loanType} onChange={handleChange} error={errors.loanType} options={loanTypes} />
            <div>
              <label className="label">Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} rows={4} className="input" />
              {errors.message && <p className="helper-error">{errors.message}</p>}
            </div>
          </div>
          <button type="submit" className="btn-dark mt-6 w-full md:w-auto" disabled={loading}>
            {loading ? 'Sending...' : 'Send Message'}
          </button>
          </form>
        </Card>

        <Card className="p-6">
          <h3 className="text-xl font-semibold text-slate-900">Contact Details</h3>
          <p className="mt-3 text-slate-600">Phone: +1 (555) 410-9201</p>
          <p className="text-slate-600">Email: support@trustloan.com</p>
          <p className="mt-5 text-sm text-slate-500">
            Office hours: Monday - Saturday, 9:00 AM - 7:00 PM
          </p>
          {loading && <Spinner />}
        </Card>
      </div>
    </section>
  )
}

function InputField({ label, name, value, onChange, error }) {
  return (
    <div>
      <label className="label">{label}</label>
      <input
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

export default ContactPage
