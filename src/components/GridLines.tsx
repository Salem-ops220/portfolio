export function GridLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 mx-auto max-w-[1440px] px-5 sm:px-10"
    >
      <div className="grid h-full w-full grid-cols-2 md:grid-cols-4">
        <div className="border-l border-black/[0.055]" />
        <div className="border-l border-black/[0.055]" />
        <div className="hidden border-l border-black/[0.055] md:block" />
        <div className="hidden border-x border-black/[0.055] md:block" />
      </div>
    </div>
  )
}
