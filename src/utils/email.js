import emailjs from '@emailjs/browser'

export async function sendEmail(templateParams) {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

  if (!serviceId || !templateId || !publicKey) {
    throw new Error('Missing EmailJS environment variables.')
  }

  return emailjs.send(serviceId, templateId, templateParams, publicKey)
}
