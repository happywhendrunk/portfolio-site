import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="space-y-8">
      <h1 className="font-ndot text-paper leading-none" style={{ fontSize: 'clamp(4rem, 15vw, 10rem)' }}>
        404.
      </h1>
      <div className="border-t border-paper pt-6">
        <p className="text-sm mb-6 opacity-70">
          This page doesn&apos;t exist. Might&apos;ve been moved, deleted, or
          never deployed.
        </p>
        <Link
          href="/"
          className="font-ndot text-xs tracking-widest px-4 py-2 border border-paper text-paper hover:bg-paper hover:text-ink inline-block"
        >
          ← HOME
        </Link>
      </div>
    </div>
  )
}
