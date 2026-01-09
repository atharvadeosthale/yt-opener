import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Copy, Check, ArrowRight } from 'lucide-react'

export const Route = createFileRoute('/')({ component: HomePage })

function extractVideoId(input: string): string | null {
  const trimmed = input.trim()

  // youtube.com/watch?v=ID
  const watchMatch = trimmed.match(
    /(?:youtube\.com\/watch\?v=|youtube\.com\/watch\?.+&v=)([a-zA-Z0-9_-]{11})/
  )
  if (watchMatch) return watchMatch[1]

  // youtu.be/ID
  const shortMatch = trimmed.match(/youtu\.be\/([a-zA-Z0-9_-]{11})/)
  if (shortMatch) return shortMatch[1]

  // youtube.com/shorts/ID
  const shortsMatch = trimmed.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/)
  if (shortsMatch) return shortsMatch[1]

  // youtube.com/embed/ID
  const embedMatch = trimmed.match(/youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/)
  if (embedMatch) return embedMatch[1]

  // Raw 11-character ID
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed
  }

  return null
}

function HomePage() {
  const [input, setInput] = useState('')
  const [generatedLink, setGeneratedLink] = useState('')
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  const handleGenerate = () => {
    setError('')
    setCopied(false)

    const videoId = extractVideoId(input)
    if (videoId) {
      setGeneratedLink(`https://yt-opener.atharva.tools/video/${videoId}`)
    } else {
      setError('Could not extract video ID. Check your link.')
      setGeneratedLink('')
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleGenerate()
    }
  }

  return (
    <div className="flex-1 flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-zinc-100 mb-4 tracking-tight">
            YT Opener
          </h1>
          <p className="text-zinc-400 text-lg leading-relaxed">
            Open YouTube videos in the app, not the browser.
          </p>
        </div>

        {/* Input Section */}
        <div className="space-y-4">
          <div>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Paste YouTube link or video ID"
              className="w-full px-4 py-3.5 bg-zinc-900 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 focus:ring-1 focus:ring-zinc-600 transition-all duration-200"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={!input.trim()}
            className="w-full py-3.5 bg-zinc-100 text-zinc-900 font-medium rounded-lg flex items-center justify-center gap-2 hover:bg-white transition-colors duration-200 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Generate Link
            <ArrowRight className="w-4 h-4" />
          </button>

          {error && (
            <p className="text-red-400 text-sm text-center">{error}</p>
          )}
        </div>

        {/* Result Section */}
        {generatedLink && (
          <div className="mt-8 p-4 bg-zinc-900/50 border border-zinc-800 rounded-lg animate-in fade-in slide-in-from-bottom-2 duration-300">
            <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">
              Your shareable link
            </p>
            <div className="flex items-center gap-3">
              <code className="flex-1 text-sm text-zinc-300 bg-zinc-900 px-3 py-2 rounded border border-zinc-800 overflow-x-auto">
                {generatedLink}
              </code>
              <button
                onClick={handleCopy}
                className="shrink-0 p-2.5 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors duration-200"
                aria-label="Copy link"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Copy className="w-4 h-4 text-zinc-400" />
                )}
              </button>
            </div>
          </div>
        )}

        {/* How it works */}
        <div className="mt-16 pt-8 border-t border-zinc-900">
          <p className="text-zinc-600 text-sm text-center">
            Share the generated link on Instagram or anywhere. When opened on mobile, it will attempt to open the video directly in the YouTube app.
          </p>
        </div>
      </div>
    </div>
  )
}
