const CardSkeleton = () => (
  <li className="min-w-0">
    <div className="bg-white p-3.5 pb-0 shadow-[0_12px_28px_rgba(20,54,93,0.18)]">
      <div className="aspect-square animate-pulse bg-black/5" />
      <div className="flex flex-col items-center gap-2 px-2 pt-4 pb-5">
        <div className="h-[22px] w-3/4 animate-pulse rounded bg-black/5" />
        <div className="h-[15px] w-1/3 animate-pulse rounded bg-black/5" />
      </div>
    </div>
  </li>
)

export default function Loading() {
  return (
    <>
      <section className="section flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="h-10 w-2/3 max-w-[22em] animate-pulse rounded bg-black/5" />
          <div className="h-5 w-full max-w-[30em] animate-pulse rounded bg-black/5" />
        </div>

        <div className="flex flex-wrap gap-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              className="h-9 w-28 animate-pulse rounded-full bg-black/5"
              key={index}
            />
          ))}
        </div>

        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-x-9 gap-y-11 py-2">
          {Array.from({ length: 12 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </ul>
      </section>

      <div className="content-width pb-20">
        <div className="h-10 w-48 animate-pulse rounded-full bg-black/5" />
      </div>
    </>
  )
}
