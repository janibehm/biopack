import {ExtractPageBuilderType} from '@/sanity/lib/types'

type AboutTeamBlockType = ExtractPageBuilderType<'aboutTeamBlock'>

const toneClasses: Record<string, string> = {
  atmos: 'bg-[radial-gradient(circle_at_30%_20%,rgba(154,170,124,0.95),transparent_50%),radial-gradient(circle_at_80%_70%,rgba(201,168,118,0.9),transparent_60%),radial-gradient(circle_at_50%_50%,rgba(31,58,46,1),rgba(45,82,64,1)_80%)]',
  fiber: 'bg-[repeating-linear-gradient(72deg,rgba(201,168,118,0.5)_0_1px,transparent_1px_4px),repeating-linear-gradient(108deg,rgba(201,168,118,0.4)_0_1px,transparent_1px_6px),linear-gradient(160deg,rgba(217,188,142,1),rgba(201,168,118,1))]',
  leaf: 'bg-[radial-gradient(ellipse_at_60%_30%,rgba(154,170,124,0.95)_0%,transparent_50%),linear-gradient(180deg,rgba(122,138,92,1)_0%,rgba(31,58,46,1)_100%)]',
  pulp: 'bg-[radial-gradient(ellipse_at_30%_40%,rgba(244,240,232,0.6)_0_20%,transparent_60%),radial-gradient(ellipse_at_70%_60%,rgba(217,188,142,0.65)_0_25%,transparent_70%),linear-gradient(140deg,rgba(224,217,202,1),rgba(201,168,118,1))]',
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

export default function AboutTeamBlock({block}: {block: AboutTeamBlockType}) {
  return (
    <section className="w-full overflow-hidden bg-biopack-bg px-[clamp(20px,4vw,64px)] py-[clamp(64px,9vh,110px)] text-biopack-text-strong">
      <div className="mb-14 grid items-end gap-[clamp(16px,2vw,32px)] md:grid-cols-[1fr_2fr]">
        {block.eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}
        <h2 className="max-w-[12ch] font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text-strong">
          {(block.heading || '').split('\n').map((line, index) => (
            <span key={`${line}-${index}`} className="block">
              {renderHighlightedLine(line, block.emphasis)}
            </span>
          ))}
        </h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {block.members?.map((member, index) => (
          <article key={member._key ?? `${member.name}-${index}`} className="flex flex-col gap-[14px]">
            <div className={['relative aspect-[4/5] w-full overflow-hidden', toneClasses[member.tone || 'leaf'] || toneClasses.leaf].join(' ')}>
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.06)_0_1px,transparent_1px),radial-gradient(circle_at_70%_80%,rgba(0,0,0,0.04)_0_1px,transparent_1px),radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.03)_0_1px,transparent_1px)] bg-[length:4px_4px,6px_6px,3px_3px]" />
              <span className="absolute left-[14px] top-[14px] bg-biopack-bg/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-biopack-text-muted backdrop-blur-sm">
                {member.label}
              </span>
            </div>
            <h4 className="font-serif text-[19px] leading-[1.15] tracking-[-0.008em] text-biopack-text-strong">{member.name}</h4>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-biopack-text-muted">{member.role}</p>
          </article>
        ))}
      </div>
    </section>
  )
}