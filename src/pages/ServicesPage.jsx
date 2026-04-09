import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import SeoMeta from '../components/SeoMeta'
import Card from '../components/Card'
import { serviceDetails } from '../utils/constants'

function ServicesPage() {
  return (
    <section className="container-app py-16">
      <SeoMeta
        title="Loan Services | Personal, Business, Emergency Loans"
        description="Explore detailed features, eligibility, and benefits for available loan types."
      />
      <SectionTitle
        subtitle="Services"
        title="Loan Services Designed for Real Needs"
        description="Compare features, eligibility, and benefits to select the best financing option."
      />

      <div className="mt-10 space-y-6">
        {serviceDetails.map((service) => (
          <Card key={service.title} className="p-6">
            <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
            <p className="mt-2 text-slate-600">{service.description}</p>

            <div className="mt-5 grid gap-5 md:grid-cols-3">
              <div>
                <h4 className="font-semibold text-brand-700">Features</h4>
                <ul className="mt-2 space-y-1 text-sm text-slate-600">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-brand-700">Eligibility</h4>
                <ul className="mt-2 space-y-1 text-sm text-slate-600">
                  {service.eligibility.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-brand-700">Benefits</h4>
                <ul className="mt-2 space-y-1 text-sm text-slate-600">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex gap-2">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-slate-400" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Link
              to="/apply-now"
              className="btn-primary mt-6"
            >
              Apply for {service.title}
            </Link>
          </Card>
        ))}
      </div>
    </section>
  )
}

export default ServicesPage
