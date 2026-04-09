import FAQAccordion from '../components/FAQAccordion'
import SectionTitle from '../components/SectionTitle'
import SeoMeta from '../components/SeoMeta'
import { faqData } from '../utils/constants'

function FaqPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6">
      <SeoMeta
        title="Loan FAQ | Common Questions Answered"
        description="Find answers to common loan approval, charges, prepayment, and process questions."
      />
      <SectionTitle
        subtitle="FAQ"
        title="Frequently Asked Questions"
        description="Get quick answers to common loan service questions."
      />
      <FAQAccordion items={faqData} />
    </section>
  )
}

export default FaqPage
