import { Link } from 'react-router-dom'
import SectionTitle from '../components/SectionTitle'
import SeoMeta from '../components/SeoMeta'
import Card from '../components/Card'
import {
  loanCategories,
  testimonials,
  trustIndicators,
  whyChooseUs,
} from '../utils/constants'

function HomePage() {
  return (
    <>
      <SeoMeta
        title="TrustLoan | Personal and Business Loan Services"
        description="Modern and reliable loan services including personal, business, instant, and low-interest loans."
      />
      <section className="relative overflow-hidden bg-hero-gradient">
        <div className="pointer-events-none absolute inset-0 opacity-70">
          <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-white/15 blur-2xl" />
          <div className="absolute -right-24 top-24 h-72 w-72 rounded-full bg-emerald-300/20 blur-2xl" />
        </div>

        <div className="container-app relative grid items-center gap-10 py-16 text-white md:grid-cols-2 md:py-20">
          <div className="flex flex-col items-start">
            <p className="rounded-full bg-white/15 px-4 py-1 text-xs font-semibold uppercase tracking-widest">
              Trusted Individual Loan Provider
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
              Fast, Transparent and Affordable Loan Solutions
            </h1>
            <p className="mt-5 max-w-xl text-blue-100/90">
              A modern, secure loan experience designed for personal and business needs—without
              hidden fees or confusing terms.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/apply-now" className="btn-primary shadow-soft">
                Apply Now
              </Link>
              <Link to="/services" className="btn-secondary">
                Explore Services
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-xs text-blue-50/90">
              <span className="rounded-full bg-white/10 px-3 py-1">No hidden charges</span>
              <span className="rounded-full bg-white/10 px-3 py-1">Secure documentation</span>
              <span className="rounded-full bg-white/10 px-3 py-1">Quick response</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {trustIndicators.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-white/20 bg-white/10 p-5 shadow-glass backdrop-blur-lg transition hover:-translate-y-1"
              >
                <item.icon className="text-2xl text-white" />
                <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm text-blue-50/85">{item.description}</p>
              </div>
            ))}
            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 shadow-glass backdrop-blur-lg">
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-50/85">
                Typical timeline
              </p>
              <p className="mt-2 text-2xl font-extrabold">Same-day</p>
              <p className="mt-1 text-sm text-blue-50/85">Decisions for eligible applications.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container-app py-14">
        <SectionTitle
          subtitle="Loan Categories"
          title="Choose the Right Loan for Your Needs"
          description="Flexible plans for every stage of your personal and professional journey."
        />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {loanCategories.map((loan) => (
            <Card key={loan.title} className="p-6 transition hover:-translate-y-1">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-emerald-50 text-emerald-700">
                  <loan.icon className="text-xl" />
                </span>
                <h3 className="font-semibold text-slate-900">{loan.title}</h3>
              </div>
              <p className="mt-3 text-sm text-slate-600">{loan.description}</p>
              <Link to="/apply-now" className="mt-4 inline-flex text-sm font-semibold text-brand-700 hover:text-brand-800">
                Apply →
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-app py-14">
        <SectionTitle subtitle="Why Us" title="Why Choose TrustLoan" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {whyChooseUs.map((item) => (
            <Card key={item.title} className="p-6">
              <div className="flex items-start gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                  <item.icon className="text-lg" />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-app py-14">
        <SectionTitle subtitle="Testimonials" title="What Clients Say" />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <Card key={item.name} className="p-6">
              <p className="text-slate-700">“{item.quote}”</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-200 to-emerald-200" />
                <div>
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <p className="text-sm text-slate-500">{item.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-app py-16">
        <div className="rounded-3xl bg-gradient-to-r from-brand-700 to-emerald-600 px-6 py-12 text-center text-white">
          <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
          <p className="mt-3 text-blue-100">
            Apply in minutes and get expert guidance through every step.
          </p>
          <Link
            to="/apply-now"
            className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-brand-800 shadow-soft transition hover:-translate-y-0.5"
          >
            Start Application
          </Link>
        </div>
      </section>
    </>
  )
}

export default HomePage
