import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { Databuddy } from '@databuddy/sdk/react'

import Footer from '../components/Footer'

import appCss from '../styles.css?url'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'YT Opener - Open YouTube Links in App',
      },
      {
        name: 'description',
        content:
          'Open YouTube videos directly in the YouTube app instead of your browser',
      },
      {
        name: 'theme-color',
        content: '#09090b',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
      {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&family=Instrument+Serif:ital@0;1&display=swap',
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
        <Databuddy
          clientId="73fe0e1b-e8a7-4be5-91f2-86297f3506e0"
          trackOutgoingLinks={true}
          trackInteractions={true}
        />
        <Scripts />
      </body>
    </html>
  )
}
