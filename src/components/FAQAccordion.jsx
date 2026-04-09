import { useState } from 'react'
import { FaChevronDown } from 'react-icons/fa'

function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <div className="mx-auto mt-10 max-w-3xl space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndex === index
        return (
          <div key={item.question} className="glass-card overflow-hidden rounded-2xl">
            <button
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              className="flex w-full items-center justify-between px-5 py-4 text-left"
            >
              <span className="font-semibold text-slate-800">{item.question}</span>
              <FaChevronDown
                className={`transition ${isOpen ? 'rotate-180 text-brand-700' : 'text-slate-500'}`}
              />
            </button>
            {isOpen && (
              <div className="animate-[fadeIn_0.3s_ease-in-out] border-t border-slate-200 px-5 py-4 text-slate-600">
                {item.answer}
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}

export default FAQAccordion
