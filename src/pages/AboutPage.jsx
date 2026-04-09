import SectionTitle from '../components/SectionTitle'
import SeoMeta from '../components/SeoMeta'

const timeline = [
  { year: '2016', text: 'Started as an independent financial advisor.' },
  { year: '2019', text: 'Expanded into personal and emergency lending support.' },
  { year: '2022', text: 'Introduced low-interest and business loan programs.' },
  { year: '2026', text: 'Serving clients with fully digital, secure loan assistance.' },
]

function AboutPage() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6">
      <SeoMeta
        title="About TrustLoan | Individual Loan Provider"
        description="Learn about mission, vision, experience, and journey of TrustLoan."
      />
      <SectionTitle
        subtitle="About Us"
        title="A Personal Loan Service Built on Trust"
        description="I help individuals and businesses access fair, transparent financing without unnecessary complexity."
      />

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-slate-900">Mission</h3>
          <p className="mt-3 text-slate-600">
            To provide quick and responsible financial solutions with clear communication and
            client-first service.
          </p>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <h3 className="text-xl font-semibold text-slate-900">Vision</h3>
          <p className="mt-3 text-slate-600">
            To become the most trusted independent loan partner for families and small businesses.
          </p>
        </div>
      </div>

      <div className="mt-6 glass-card rounded-2xl p-6">
        <h3 className="text-xl font-semibold text-slate-900">Experience and Credibility</h3>
        <p className="mt-3 text-slate-600">
          With years of hands-on experience in lending support, I focus on ethical guidance,
          secure documentation, and tailored repayment planning for each client.
        </p>
      </div>

      <div className="mt-10">
        <h3 className="text-2xl font-bold text-slate-900">My Journey</h3>
        <div className="mt-6 space-y-4">
          {timeline.map((item) => (
            <div key={item.year} className="glass-card rounded-2xl p-5">
              <p className="text-sm font-semibold text-emerald-600">{item.year}</p>
              <p className="mt-1 text-slate-700">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutPage
