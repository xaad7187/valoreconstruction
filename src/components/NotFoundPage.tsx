import { Link } from '@tanstack/react-router'
import { LogoMark } from './Chrome'

export function NotFoundPage() {
  return (
    <main className="blueprint flex min-h-screen flex-col items-start justify-center bg-ink px-6 text-stone sm:px-16">
      <LogoMark className="h-12 w-12 text-brick" />
      <p className="eyebrow mt-10 text-brass">Error 404</p>
      <h1 className="display mt-4 max-w-3xl text-[clamp(3rem,8vw,6.5rem)]">
        Nothing has been built here <em className="text-clay">yet.</em>
      </h1>
      <p className="mt-6 max-w-md text-stone/65">
        The page or project you were looking for doesn’t exist or has moved.
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link to="/" className="btn-brick">
          Back to home
        </Link>
        <Link to="/" hash="work" className="btn-ghost-light">
          See our design concepts
        </Link>
      </div>
    </main>
  )
}
