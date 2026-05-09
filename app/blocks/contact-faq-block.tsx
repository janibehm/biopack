'use client'

import {useState} from 'react'

import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ContactFaqBlockType = ExtractPageBuilderType<'contactFaqBlock'>

export default function ContactFaqBlock({block}: {block: ContactFaqBlockType}) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
      <div className="mb-14 grid items-end gap-[clamp(16px,2vw,32px)] md:grid-cols-[1fr_2fr]">
        {block.eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}
        <h2 className="max-w-[12ch] font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text-strong whitespace-pre-line">
          {block.heading}
        </h2>
      </div>

      <div className="border-t border-biopack-line">
        {block.items?.map((item, index) => {
          const isOpen = index === openIndex

          return (
            <div key={item._key ?? `${item.question}-${index}`} className="border-b border-biopack-line">
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="grid w-full grid-cols-[50px_1fr_24px] items-center gap-6 py-5 text-left font-serif text-[clamp(17px,1.5vw,22px)] leading-[1.2] tracking-[-0.01em] text-biopack-text-strong transition-colors hover:text-biopack-forest"
              >
                <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-biopack-text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{item.question}</span>
                <span className="relative h-6 w-6">
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                  <span
                    className={[
                      'absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform',
                      isOpen ? 'rotate-90' : '',
                    ].join(' ')}
                  />
                </span>
              </button>
              <div className={isOpen ? 'grid grid-rows-[1fr]' : 'grid grid-rows-[0fr]'}>
                <div className="overflow-hidden grid grid-cols-[50px_1fr_24px] gap-6">
                  <p className="col-start-2 pb-5 text-[15px] leading-[1.6] text-biopack-text-body max-w-[60ch]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}