import { useEffect, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { ArrowLeft, ExternalLink, Play } from 'lucide-react'

export const Route = createFileRoute('/video/$id')({ component: VideoPage })

function VideoPage() {
  const { id } = Route.useParams()
  const [attempted, setAttempted] = useState(false)

  const youtubeBrowserUrl = `https://www.youtube.com/watch?v=${id}`
  const thumbnailUrl = `https://img.youtube.com/vi/${id}/maxresdefault.jpg`

  const openInApp = () => {
    // vnd.youtube scheme opens the YouTube app directly
    // Format: vnd.youtube://VIDEO_ID (just the ID, no query params)
    window.location.href = `vnd.youtube://${id}`
  }

  const openInBrowser = () => {
    window.location.href = youtubeBrowserUrl
  }

  useEffect(() => {
    // Attempt to open deeplink on mount
    const timer = setTimeout(() => {
      openInApp()
      setAttempted(true)
    }, 300)

    return () => clearTimeout(timer)
  }, [id])

  return (
    <div className="flex-1 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-300 text-sm mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        {/* Title */}
        <h1 className="font-display text-4xl md:text-5xl text-zinc-100 mb-3 tracking-tight">
          Opening video
        </h1>
        <p className="text-zinc-400 mb-8">
          {attempted
            ? "If the YouTube app didn't open, use the buttons below."
            : 'Attempting to open in YouTube app...'}
        </p>

        {/* Thumbnail */}
        <div className="relative aspect-video mb-8 rounded-lg overflow-hidden bg-zinc-900 border border-zinc-800">
          <img
            src={thumbnailUrl}
            alt="Video thumbnail"
            className="w-full h-full object-cover"
            onError={(e) => {
              // Fallback to medium quality if maxres doesn't exist
              e.currentTarget.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`
            }}
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Video ID */}
        <p className="text-zinc-600 text-xs uppercase tracking-wider mb-4">
          Video ID: <span className="text-zinc-400 font-mono">{id}</span>
        </p>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={openInApp}
            className="w-full py-3.5 bg-zinc-100 text-zinc-900 font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-colors duration-200"
          >
            <Play className="w-4 h-4" />
            Open in YouTube App
          </button>

          <button
            onClick={openInBrowser}
            className="w-full py-3.5 bg-zinc-800 text-zinc-100 font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-zinc-700 transition-colors duration-200 border border-zinc-700"
          >
            <ExternalLink className="w-4 h-4" />
            Open in Browser
          </button>
        </div>

        {/* Help text */}
        <div className="mt-12 pt-6 border-t border-zinc-900">
          <p className="text-zinc-600 text-sm text-center">
            The YouTube app must be installed for the deeplink to work. On desktop, use the browser option.
          </p>
        </div>
      </div>
    </div>
  )
}
