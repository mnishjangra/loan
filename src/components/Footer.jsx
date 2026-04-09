import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-900 text-slate-300">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <h3 className="text-lg font-semibold text-white">TrustLoan</h3>
          <p className="mt-3 text-sm text-slate-400">
            Reliable and transparent loan services designed around your needs.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <div className="mt-3 flex flex-col gap-2 text-sm">
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <Link to="/about" className="hover:text-white">
              About
            </Link>
            <Link to="/faq" className="hover:text-white">
              FAQ
            </Link>
          </div>
        </div>
        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <p className="mt-3 text-sm">Phone: +1 (555) 410-9201</p>
          <p className="text-sm">Email: support@trustloan.com</p>
        </div>
      </div>
      <p className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        {new Date().getFullYear()} TrustLoan. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
