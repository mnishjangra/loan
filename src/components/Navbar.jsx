import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FaBars, FaTimes } from 'react-icons/fa'
import { navLinks } from '../utils/constants'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/75 backdrop-blur-xl">
      <nav className="container-app flex items-center justify-between py-3">
        <Link to="/" className="flex items-center gap-2 font-extrabold tracking-tight text-slate-900">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-emerald-500 text-white shadow-soft">
            TL
          </span>
          <span className="text-lg">TrustLoan</span>
        </Link>

        <button
          className="rounded-xl border border-slate-200 bg-white/70 p-2 text-slate-700 shadow-sm md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-semibold transition hover:text-brand-700 ${
                    isActive ? 'text-brand-700' : 'text-slate-700'
                  }`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
          <li>
            <Link
              to="/apply-now"
              className="rounded-full bg-gradient-to-r from-emerald-600 to-brand-700 px-5 py-2 text-sm font-semibold text-white shadow-soft transition hover:brightness-110"
            >
              Apply Now
            </Link>
          </li>
        </ul>
      </nav>

      {isOpen && (
        <>
          <button
            className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] md:hidden"
            aria-label="Close menu overlay"
            onClick={() => setIsOpen(false)}
          />

          <div className="fixed right-0 top-0 z-50 h-[100dvh] w-[88vw] max-w-sm overflow-hidden border-l border-slate-200 bg-white shadow-2xl md:hidden">
            <div className="flex items-center justify-between border-b border-slate-100 px-4 py-4">
              <div className="flex items-center gap-2 font-extrabold tracking-tight text-slate-900">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-emerald-500 text-white shadow-soft">
                  TL
                </span>
                <span className="text-lg">TrustLoan</span>
              </div>
              <button
                className="rounded-xl border border-slate-200 bg-white p-2 text-slate-700"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
              >
                <FaTimes />
              </button>
            </div>

            <div className="h-[calc(100dvh-72px)] overflow-y-auto overscroll-contain px-4 py-4">
              <ul className="space-y-3 pb-6">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={({ isActive }) =>
                        `block rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                          isActive
                            ? 'bg-gradient-to-r from-brand-50 to-emerald-50 text-brand-800'
                            : 'bg-slate-50 text-slate-800 hover:bg-slate-100'
                        }`
                      }
                    >
                      {link.label}
                    </NavLink>
                  </li>
                ))}
                <li className="pt-2">
                  <Link
                    to="/apply-now"
                    onClick={() => setIsOpen(false)}
                    className="block rounded-2xl bg-gradient-to-r from-emerald-600 to-brand-700 px-4 py-3 text-center text-sm font-semibold text-white shadow-soft"
                  >
                    Apply Now
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </>
      )}
    </header>
  )
}

export default Navbar
