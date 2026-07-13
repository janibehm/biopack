import './globals.css'

import {SpeedInsights} from '@vercel/speed-insights/next'
import type {Metadata} from 'next'
import {Geist, Instrument_Serif, JetBrains_Mono, Playfair_Display} from 'next/font/google'
import {draftMode} from 'next/headers'
import {toPlainText} from 'next-sanity'
import {VisualEditing} from 'next-sanity/visual-editing'
import {Toaster} from 'sonner'

import DraftModeToast from '@/app/components/DraftModeToast'
import Footer from '@/app/components/Footer'
import Header from '@/app/components/Header'
import * as demo from '@/sanity/lib/demo'
import {SanityLive} from '@/sanity/lib/live'
import {client} from '@/sanity/lib/client'
import {settingsQuery} from '@/sanity/lib/queries'
import {resolveOpenGraphImage, resolveOpenGraphVideo} from '@/sanity/lib/utils'
import {handleError} from '@/app/client-utils'

/**
 * Generate metadata for the page.
 * Learn more: https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function
 */
export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(settingsQuery)
  const title = settings?.title || demo.title
  const description = settings?.description || demo.description
  const resolvedDescription =
    typeof description === 'string' ? description : toPlainText(description)

  const ogImage = resolveOpenGraphImage(settings?.ogImage)
  const ogVideo = resolveOpenGraphVideo(settings?.ogVideo)
  let metadataBase: URL | undefined = undefined
  try {
    metadataBase = settings?.ogImage?.metadataBase
      ? new URL(settings.ogImage.metadataBase)
      : undefined
  } catch {
    // ignore
  }
  return {
    metadataBase,
    title: {
      template: `%s | ${title}`,
      default: title,
    },
    description: resolvedDescription,
    openGraph: {
      images: ogImage ? [ogImage] : [],
      videos: ogVideo ? [ogVideo] : [],
    },
  }
}

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  weight: ['400'],
  subsets: ['latin'],
  display: 'swap',
})

const jetBrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  weight: ['400', '500'],
  subsets: ['latin'],
  display: 'swap',
})

const playfairDisplay = Playfair_Display({
  variable: '--font-playfair-display',
  weight: ['500'],
  subsets: ['latin'],
  display: 'swap',
})

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const {isEnabled: isDraftMode} = await draftMode()

  return (
    <html
      lang="en"
      className={`${geist.variable} ${instrumentSerif.variable} ${jetBrainsMono.variable} ${playfairDisplay.variable}`}
    >
      <body className="bg-bg font-sans text-neutral">
        {/* The <Toaster> component is responsible for rendering toast notifications used in /app/client-utils.ts and /app/components/DraftModeToast.tsx */}
        <Toaster />
        <section className="min-h-screen">
          {isDraftMode && (
            <>
              <DraftModeToast />
              {/*  Enable Visual Editing, only to be rendered when Draft Mode is enabled */}
              <VisualEditing />
              {/* The <SanityLive> component makes sanityFetch calls live. We only render it in
                  Draft Mode so anonymous production visitors don't open a browser connection to
                  Sanity's Live Content API. Published content still updates via ISR revalidation. */}
              <SanityLive onError={handleError} />
            </>
          )}
          <Header />
          <main className="relative z-0">{children}</main>
          <Footer />
        </section>
        <SpeedInsights />
      </body>
    </html>
  )
}
