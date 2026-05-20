'use client'

import {useState} from 'react'

import {ExtractPageBuilderType} from '@/sanity/lib/types'

type ContactInquiryFormBlockType = ExtractPageBuilderType<'contactInquiryFormBlock'>

type FormState = {
  challenge: string
  company: string
  email: string
  industry: string
  name: string
  role: string
  samples: boolean
  timing: string
  volume: string
}

function renderHighlightedLine(text: string, emphasis?: string | null) {
  if (!emphasis) {
    return text
  }

  const index = text.toLowerCase().indexOf(emphasis.toLowerCase())

  if (index === -1) {
    return text
  }

  return (
    <>
      {text.slice(0, index)}
      <span className="font-serif italic">{text.slice(index, index + emphasis.length)}</span>
      {text.slice(index + emphasis.length)}
    </>
  )
}

export default function ContactInquiryFormBlock({block}: {block: ContactInquiryFormBlockType}) {
  const steps = block.steps || []
  const industries = block.industries || []
  const volumes = block.volumes || []
  const timingOptions = block.timingOptions || []

  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [ticket, setTicket] = useState('')
  const [data, setData] = useState<FormState>({
    challenge: '',
    company: '',
    email: '',
    industry: '',
    name: '',
    role: '',
    samples: false,
    timing: '',
    volume: '',
  })

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setData((current) => ({...current, [key]: value}))
  }

  const canProceed = () => {
    if (step === 0) {
      return Boolean(data.name && data.email)
    }

    if (step === 1) {
      return Boolean(data.industry && data.volume)
    }

    if (step === 2) {
      return data.challenge.trim().length > 10
    }

    return true
  }

  const submit = () => {
    setTicket(`MR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`)
    setSubmitted(true)
  }

  const stepMeta = [
    {heading: block.whoHeading, description: block.whoDescription},
    {heading: block.whatHeading, description: block.whatDescription},
    {heading: block.challengeHeading, description: block.challengeDescription},
    {heading: block.reviewHeading, description: block.reviewDescription},
  ]

  return (
    <section id="form" className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(64px,11vh,144px)] text-biopack-text">
      <div className="mb-14 grid items-end gap-[clamp(16px,2vw,32px)] min-[801px]:grid-cols-[1fr_2fr]">
        {block.eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}
        <h2 className="font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text">
          {(block.heading || '').split('\n').map((line, index) => (
            <span key={`${line}-${index}`} className="block">
              {renderHighlightedLine(line, block.emphasis)}
            </span>
          ))}
        </h2>
      </div>

      <div className="grid min-h-[420px] gap-6 rounded-[8px] border border-biopack-line bg-biopack-bg p-6 min-[901px]:grid-cols-[260px_1fr] min-[901px]:gap-9 min-[901px]:p-7">
        <nav className="flex flex-row gap-1 overflow-x-auto border-b border-biopack-line pb-5 min-[901px]:flex-col min-[901px]:overflow-visible min-[901px]:border-b-0 min-[901px]:border-r min-[901px]:pb-0 min-[901px]:pr-8">
          {steps.map((item, index) => {
            const isActive = index === step
            const isDone = index < step || submitted

            return (
              <button
                key={item._key ?? `${item.label}-${index}`}
                type="button"
                className={[
                  'grid min-w-fit grid-cols-[28px_1fr_16px] items-center gap-3 rounded-[4px] bg-transparent px-3 py-4 text-left text-xs transition-colors',
                  isActive
                    ? 'bg-biopack-bg-muted text-biopack-text'
                    : isDone
                      ? 'text-biopack-text-body hover:bg-biopack-bg-muted hover:text-biopack-text'
                      : 'text-biopack-text-muted hover:bg-biopack-bg-muted hover:text-biopack-text',
                ].join(' ')}
                onClick={() => index < step && setStep(index)}
              >
                <span
                  className={[
                    'inline-flex h-7 w-7 items-center justify-center rounded-full border font-mono text-xs uppercase tracking-[0.15em]',
                    isDone || isActive
                      ? 'border-transparent bg-biopack-forest text-biopack-bg'
                      : 'border-biopack-line-strong text-biopack-text-muted',
                  ].join(' ')}
                >
                  {index + 1}
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
                <span className={isDone ? 'opacity-100 text-biopack-sage' : 'opacity-0'}>✓</span>
              </button>
            )
          })}
        </nav>

        <div className="flex flex-col gap-5">
          {submitted ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-6 p-10 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-biopack-forest text-[28px] text-biopack-bg">✓</div>
              <h3 className="font-serif text-[clamp(28px,3vw,40px)] leading-[1.1] tracking-[-0.01em] text-biopack-text">
                Thanks,
                <br />
                <em>{data.name.split(' ')[0] || 'friend'}.</em>
              </h3>
              <p className="max-w-[40ch] text-base leading-[1.6] text-biopack-text-body">
                {block.successBody}
              </p>
              <div className="rounded-[4px] border border-dashed border-biopack-line-strong px-4 py-3 font-mono text-xs uppercase tracking-[0.18em] text-biopack-text-muted">
                Order #{ticket}
              </div>
            </div>
          ) : (
            <>
              <div>
                <h3 className="mb-1 font-serif text-[clamp(24px,2.4vw,32px)] leading-[1.15] tracking-[-0.01em] text-biopack-text">
                  {stepMeta[step]?.heading}
                </h3>
                <p className="mb-4 max-w-[60ch] text-base text-biopack-text-body">{stepMeta[step]?.description}</p>
              </div>

              {step === 0 ? (
                <>
                  <div className="grid gap-6 min-[601px]:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Full name</label>
                      <input
                        type="text"
                        value={data.name}
                        onChange={(event) => update('name', event.target.value)}
                        placeholder="Aino Virtanen"
                        className="border-b border-biopack-line-strong bg-transparent py-4 text-base text-biopack-text outline-none transition-colors focus:border-biopack-forest"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Email</label>
                      <input
                        type="email"
                        value={data.email}
                        onChange={(event) => update('email', event.target.value)}
                        placeholder="you@email.com"
                        className="border-b border-biopack-line-strong bg-transparent py-4 text-base text-biopack-text outline-none transition-colors focus:border-biopack-forest"
                      />
                    </div>
                  </div>
                  <div className="grid gap-6 min-[601px]:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Company / cafe</label>
                      <input
                        type="text"
                        value={data.company}
                        onChange={(event) => update('company', event.target.value)}
                        placeholder="If wholesale"
                        className="border-b border-biopack-line-strong bg-transparent py-4 text-base text-biopack-text outline-none transition-colors focus:border-biopack-forest"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Role</label>
                      <input
                        type="text"
                        value={data.role}
                        onChange={(event) => update('role', event.target.value)}
                        placeholder="Head barista, home brewer..."
                        className="border-b border-biopack-line-strong bg-transparent py-4 text-base text-biopack-text outline-none transition-colors focus:border-biopack-forest"
                      />
                    </div>
                  </div>
                </>
              ) : null}

              {step === 1 ? (
                <>
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Brew method</label>
                    <div className="flex flex-wrap gap-2">
                      {industries.map((industry, index) => (
                        <button
                          key={`${industry}-${index}`}
                          type="button"
                          onClick={() => update('industry', industry || '')}
                          className={[
                            'rounded-full border px-4 py-3 text-xs transition-colors',
                            data.industry === industry
                              ? 'border-transparent bg-biopack-forest text-biopack-bg'
                              : 'border-biopack-line-strong text-biopack-text-body hover:border-biopack-text hover:text-biopack-text',
                          ].join(' ')}
                        >
                          {industry}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Cadence</label>
                    <div className="flex flex-wrap gap-2">
                      {volumes.map((volume, index) => (
                        <button
                          key={`${volume}-${index}`}
                          type="button"
                          onClick={() => update('volume', volume || '')}
                          className={[
                            'rounded-full border px-4 py-3 text-xs transition-colors',
                            data.volume === volume
                              ? 'border-transparent bg-biopack-forest text-biopack-bg'
                              : 'border-biopack-line-strong text-biopack-text-body hover:border-biopack-text hover:text-biopack-text',
                          ].join(' ')}
                        >
                          {volume}
                        </button>
                      ))}
                    </div>
                    <span className="font-mono text-xs tracking-[0.05em] text-biopack-text-muted">
                      Subscriptions are pause-anytime. Wholesale starts at 2 kg / week.
                    </span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Roast preference</label>
                    <select
                      value={data.timing}
                      onChange={(event) => update('timing', event.target.value)}
                      className="border-b border-biopack-line-strong bg-transparent py-4 text-base text-biopack-text outline-none transition-colors focus:border-biopack-forest"
                    >
                      <option value="">Surprise me</option>
                      {timingOptions.map((option, index) => (
                        <option key={`${option}-${index}`}>{option}</option>
                      ))}
                    </select>
                  </div>
                </>
              ) : null}

              {step === 2 ? (
                <>
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Cup preferences</label>
                    <textarea
                      rows={6}
                      value={data.challenge}
                      onChange={(event) => update('challenge', event.target.value)}
                      placeholder={block.challengePlaceholder || ''}
                      className="min-h-[100px] resize-y border-b border-biopack-line-strong bg-transparent pt-2 text-base text-biopack-text outline-none transition-colors focus:border-biopack-forest"
                    />
                    <span className="font-mono text-xs tracking-[0.05em] text-biopack-text-muted">
                      {data.challenge.length} chars · minimum 10
                    </span>
                  </div>
                  <label className="flex cursor-pointer items-center gap-3 text-[14px] leading-[1.5] text-biopack-text-body">
                    <input
                      type="checkbox"
                      checked={data.samples}
                      onChange={(event) => update('samples', event.target.checked)}
                      className="h-[18px] w-[18px] accent-[var(--biopack-forest)]"
                    />
                    <span>{block.sampleLabel}</span>
                  </label>
                </>
              ) : null}

              {step === 3 ? (
                <>
                  <ul className="mt-2 flex flex-col border-t border-biopack-line">
                    {[
                      ['Name', data.name || '—'],
                      ['Email', data.email || '—'],
                      ['Company', `${data.company || '—'}${data.role ? ` · ${data.role}` : ''}`],
                      ['Brew method', data.industry || '—'],
                      ['Cadence', data.volume || '—'],
                      ['Roast', data.timing || "roaster's choice"],
                      ['Sample bag', data.samples ? 'yes — include it' : 'no'],
                    ].map(([label, value]) => (
                      <li key={label} className="flex items-center justify-between gap-4 border-b border-biopack-line py-3 text-xs">
                        <span className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">{label}</span>
                        <span className="font-mono text-xs tracking-[0.05em] text-biopack-text">{value}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col gap-2">
                    <label className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Cup notes</label>
                    <p className="pt-2 text-[14px] leading-[1.5] text-biopack-text-body">{data.challenge || '—'}</p>
                  </div>
                </>
              ) : null}

              <div className="mt-auto flex items-center gap-4 border-t border-biopack-line pt-6">
                <button
                  type="button"
                  className="inline-flex items-center gap-3 rounded-full border border-biopack-line-strong px-7 py-4 text-base text-biopack-text-body transition-colors hover:border-biopack-text hover:text-biopack-text disabled:pointer-events-none disabled:opacity-40"
                  onClick={() => setStep((current) => Math.max(current - 1, 0))}
                  disabled={step === 0}
                >
                  ← Back
                </button>
                <div className="relative h-[2px] flex-1 overflow-hidden bg-biopack-line">
                  <i
                    className="absolute inset-y-0 left-0 block bg-biopack-forest"
                    style={{width: `${((step + 1) / Math.max(steps.length, 1)) * 100}%`}}
                  />
                </div>
                {step < steps.length - 1 ? (
                  <button
                    type="button"
                    className="inline-flex items-center gap-3 rounded-full border border-transparent bg-biopack-text px-7 py-4 text-base text-biopack-bg transition-colors hover:bg-biopack-forest disabled:pointer-events-none disabled:opacity-50"
                    onClick={() => canProceed() && setStep((current) => current + 1)}
                    disabled={!canProceed()}
                  >
                    Next ↗
                  </button>
                ) : (
                  <button
                    type="button"
                    className="inline-flex items-center gap-3 rounded-full border border-transparent bg-biopack-text px-7 py-4 text-base text-biopack-bg transition-colors hover:bg-biopack-forest"
                    onClick={submit}
                  >
                    Send order ↗
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}