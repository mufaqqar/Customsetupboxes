
'use client'

import { useState } from 'react'
import { FaPlus, FaMinus } from 'react-icons/fa6'

const faqsData = [
  {
    question: 'Can I get suitable design recommendations for my custom boxes?',
    answer:
      "Yes. Tell us what you are packaging and where it will be sold, and our design team can suggest a structure, board grade and print approach that fits. We can also prepare a dieline so your artwork is set up correctly before production.",
  },
  {
    question: 'Can I customize my box design?',
    answer:
      'Absolutely. Size, structure, material, printing and finishing can all be adjusted to suit your product and brand. If you already have artwork, we will check it against the dieline before printing.',
  },
  {
    question: 'What is your minimum order quantity?',
    answer:
      'Minimum order quantities depend on the box style, size and finishing you choose. Share a few details and we will confirm the smallest run available for your project.',
  },
  {
    question: 'How long does production take?',
    answer:
      'Most orders move into production within 7 to 12 working days after artwork approval. Transit time then depends on your location and the delivery method.',
  },
  {
    question: 'What materials are used in your packaging?',
    answer:
      'We work with corrugated board, kraft paper, folding carton board and rigid greyboard, plus recycled-content options. Your product weight and sales channel usually determine the best choice.',
  },
  {
    question: 'Can I get a sample before placing a bulk order?',
    answer:
      'Samples and prototypes can often be arranged before a bulk run. Availability depends on the structure and printing method, so contact us with your specifications.',
  },
  {
    question: 'Can I print my logo on custom boxes?',
    answer:
      'Yes. We can print logos, brand colours, product details and other artwork directly onto the box using digital, litho or flexographic printing.',
  },
  {
    question: 'Do you offer shipping across the USA?',
    answer:
      'We help arrange delivery for packaging orders across the USA. Contact our team with your address and order size for timing and cost.',
  },
]

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setActiveIndex((current) => (current === index ? null : index))
  }

  return (
    <section className="w-full py-12 md:py-16">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        {/* Heading */}
        <h2 className="mb-4 text-center text-2xl font-extrabold leading-tight text-primary md:text-[32px]">
          Frequently Asked Questions (FAQs)
        </h2>

        <p className="mx-auto mb-8 max-w-3xl text-center text-base leading-7 text-desc md:mb-10 md:text-lg">
          Trusted by 1,000+ USA brands, Custom Setup Boxes provides clear answers
          to your most common questions about custom packaging, printing,
          pricing, and fast delivery.
        </p>

        {/* FAQ Grid */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-0 md:grid-cols-2 md:px-[18px]">
          {faqsData.map((faq, index) => {
            const isOpen = activeIndex === index
            const answerId = `faq-answer-${index}`

            return (
              <div
                key={`${faq.question}-${index}`}
                className="flex items-start gap-3 border-b border-black/15 py-5 md:gap-4"
              >
                {/* Toggle Icon */}
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  aria-label={`${isOpen ? 'Close' : 'Open'}: ${faq.question}`}
                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 ${
                    isOpen
                      ? 'bg-secondary'
                      : 'bg-primary hover:bg-secondary'
                  }`}
                >
                  {isOpen ? (
                    <FaMinus size={13} />
                  ) : (
                    <FaPlus size={13} />
                  )}
                </button>

                {/* Question + Answer */}
                <div className="min-w-0 flex-1">
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    className="flex w-full items-start justify-between gap-3 text-left focus-visible:outline-none"
                  >
                    <span className="text-sm font-semibold leading-6 text-primary md:text-base">
                      {faq.question}
                    </span>
                  </button>

                  {/* Animated Answer */}
                  <div
                    id={answerId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
                      isOpen
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-3 text-sm leading-7 text-desc md:text-base">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Faqs
