'use client'

import {useState} from 'react'

import {HighlightOnScroll} from '@/app/components/ViewportMotion'
import {ExtractPageBuilderType} from '@/sanity/lib/types'

type RoastingComparisonToolBlockType = ExtractPageBuilderType<'roastingComparisonToolBlock'>

type Material = NonNullable<RoastingComparisonToolBlockType['bioMaterials']>[number]

function MetricRow({label, value, pct, tone = 'bio'}: {label: string; value: string; pct: number; tone?: 'bio' | 'pet'}) {
  return (
    <div className="grid grid-cols-[1fr_auto] gap-2 text-xs">
      <span className="font-mono text-xs uppercase tracking-[0.1em] text-biopack-text-muted">{label}</span>
      <span className="font-mono text-xs text-biopack-text">{value}</span>
      <div className="col-span-full mt-1 h-1 overflow-hidden rounded-[2px] bg-biopack-line">
        <i
          className={[
            'block h-full rounded-[2px]',
            tone === 'bio' ? 'bg-biopack-forest' : 'bg-biopack-text-muted',
          ].join(' ')}
          style={{width: `${pct}%`}}
        />
      </div>
    </div>
  )
}

function MaterialCard({material, tone}: {material: Material; tone: 'bio' | 'pet'}) {
  const tensileMax = material.tensileMax || 100
  const thermalMax = material.thermalMax || 25

  return (
    <div
      className={[
        'relative flex flex-col gap-4 overflow-hidden rounded-[8px] border p-6',
        tone === 'bio'
          ? 'border-[color:color-mix(in_oklch,var(--biopack-sage)_30%,var(--biopack-line))] bg-[color:color-mix(in_oklch,var(--biopack-sage)_8%,var(--biopack-bg))]'
          : 'border-biopack-line bg-biopack-bg-muted',
      ].join(' ')}
    >
      <div className="flex items-baseline justify-between gap-4 border-b border-biopack-line pb-4">
        <div className="font-serif text-2xl leading-[1.1] tracking-[-0.01em] text-biopack-text">
          {material.name}
          <small className="mt-1 block font-mono text-xs uppercase tracking-[0.18em] text-biopack-text-muted">
            {material.sub}
          </small>
        </div>
        <span
          className={[
            'rounded-full px-2 py-1 font-mono text-xs uppercase tracking-[0.15em]',
            tone === 'bio' ? 'bg-biopack-forest text-biopack-bg' : 'bg-biopack-text-muted text-biopack-bg',
          ].join(' ')}
        >
          {tone === 'bio' ? 'Direct-trade' : 'Commodity'}
        </span>
      </div>

      <div className="flex flex-col gap-[14px]">
        <MetricRow label="Origin" value={material.feedstock || ''} pct={material.biocontent || 0} tone={tone} />
        <MetricRow label="Cup score" value={`${material.tensile} SCA`} pct={((material.tensile || 0) / tensileMax) * 100} tone={tone} />
        <MetricRow label="Development time" value={`${material.thermal}%`} pct={((material.thermal || 0) / thermalMax) * 100} tone={tone} />
        <MetricRow label="Roast freshness" value={`${material.barrier}/100`} pct={material.barrier || 0} tone={tone} />
      </div>

      <div className="mt-auto flex flex-col gap-2 border-t border-biopack-line pt-4">
        <span className="font-mono text-xs uppercase tracking-[0.15em] text-biopack-text-muted">Cupping notes</span>
        <span className="font-serif text-[32px] leading-none tracking-[-0.015em] text-biopack-text">{material.eol}</span>
        <span className="text-xs tracking-[0.02em] text-biopack-text-body">{material.eolLabel}</span>
      </div>
    </div>
  )
}

export default function RoastingComparisonToolBlock({block}: {block: RoastingComparisonToolBlockType}) {
  const bioMaterials = block.bioMaterials || []
  const petroleumMaterials = block.petroleumMaterials || []
  const getId = (material: Material, index: number) =>
    (material as {code?: string}).code || material._key || String(index)
  const [bioId, setBioId] = useState(bioMaterials[0] ? getId(bioMaterials[0], 0) : '')
  const [petroleumId, setPetroleumId] = useState(
    petroleumMaterials[0] ? getId(petroleumMaterials[0], 0) : '',
  )

  const bio = bioMaterials.find((material, index) => getId(material, index) === bioId) || bioMaterials[0]
  const petroleum =
    petroleumMaterials.find((material, index) => getId(material, index) === petroleumId) ||
    petroleumMaterials[0]

  const producerDelta = petroleum && bio ? Number(bio.co2 || 0) - Number(petroleum.co2 || 0) : 0

  return (
    <section className="w-full overflow-hidden bg-biopack-bg-muted px-[clamp(20px,4vw,64px)] py-[clamp(24px,5.5vw,88px)] text-biopack-text">
      <div className="mb-10 grid items-end gap-[clamp(16px,2vw,32px)] md:grid-cols-[1fr_2fr]">
        {block.eyebrow ? (
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">{block.eyebrow}</p>
        ) : null}
        <h2 className="font-serif text-[clamp(34px,4.6vw,64px)] font-normal leading-[1.02] tracking-[-0.018em] text-biopack-text">
          {(block.heading || '').split('\n').map((line, index) => (
            <HighlightOnScroll
              key={`${line}-${index}`}
              as="span"
              className="block"
              fromClassName="opacity-30 text-biopack-text-muted"
              toClassName="opacity-100 text-biopack-text"
              delayMs={index * 180}
            >
              {line}
            </HighlightOnScroll>
          ))}
        </h2>
      </div>

      <div className="grid gap-8 rounded-[8px] border border-biopack-line bg-biopack-bg p-8 min-[901px]:grid-cols-[280px_1fr]">
        <div className="flex flex-col gap-3">
          <h4 className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">Meridian micro-lot</h4>
          <div className="overflow-hidden rounded-[6px] border border-biopack-line">
            {bioMaterials.map((material, index) => {
              const id = getId(material, index)
              const isActive = getId(bio, bioMaterials.indexOf(bio)) === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBioId(id)}
                  className={[
                    'grid w-full grid-cols-[44px_1fr_auto] items-center gap-3 border-b border-biopack-line px-4 py-4 text-left text-xs transition-colors last:border-b-0',
                    isActive
                      ? 'bg-biopack-forest text-biopack-bg'
                      : 'bg-transparent text-biopack-text-body hover:bg-biopack-bg-muted hover:text-biopack-text',
                  ].join(' ')}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.15em] opacity-70">{(material as {code?: string}).code || ''}</span>
                  <span>{material.name}</span>
                  <span className={isActive ? 'opacity-100' : 'opacity-0'} aria-hidden="true">→</span>
                </button>
              )
            })}
          </div>

          <h4 className="mb-2 mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-biopack-text-muted">Commodity benchmark</h4>
          <div className="overflow-hidden rounded-[6px] border border-biopack-line">
            {petroleumMaterials.map((material, index) => {
              const id = getId(material, index)
              const isActive = getId(petroleum, petroleumMaterials.indexOf(petroleum)) === id
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPetroleumId(id)}
                  className={[
                    'grid w-full grid-cols-[44px_1fr_auto] items-center gap-3 border-b border-biopack-line px-4 py-4 text-left text-xs transition-colors last:border-b-0',
                    isActive
                      ? 'bg-biopack-forest text-biopack-bg'
                      : 'bg-transparent text-biopack-text-body hover:bg-biopack-bg-muted hover:text-biopack-text',
                  ].join(' ')}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.15em] opacity-70">{(material as {code?: string}).code || ''}</span>
                  <span>{material.name}</span>
                  <span className={isActive ? 'opacity-100' : 'opacity-0'} aria-hidden="true">→</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid gap-6 min-[701px]:grid-cols-2">
          {bio ? <MaterialCard material={bio} tone="bio" /> : null}
          {petroleum ? <MaterialCard material={petroleum} tone="pet" /> : null}
          <div className="flex flex-col gap-2 border-t border-biopack-line pt-6 font-mono text-[11px] uppercase tracking-[0.1em] text-biopack-text-muted min-[701px]:col-span-2 sm:flex-row sm:items-center sm:justify-between">
            <span>Delta producer / ${producerDelta.toFixed(2)} / lb more, paid direct</span>
            <span>{block.footerRight}</span>
          </div>
        </div>
      </div>
    </section>
  )
}