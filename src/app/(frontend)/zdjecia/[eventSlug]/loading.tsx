export default function Loading() {
  return (
    <>
      <div className="content-width pt-8">
        <div className="h-6 w-56 animate-pulse rounded bg-black/5" />
      </div>

      <article className="content-width flex flex-wrap items-start gap-10 py-14">
        <div className="min-w-0 flex-[1.5_1_460px]">
          <div className="rounded-card aspect-[4/3] animate-pulse border-8 border-white bg-black/5" />
        </div>

        <div className="flex min-w-0 flex-[1_1_300px] flex-col gap-3.5">
          <div className="h-7 w-32 animate-pulse rounded-full bg-black/5" />
          <div className="h-10 w-full max-w-[20em] animate-pulse rounded bg-black/5" />
          <div className="flex flex-col gap-2 pt-2">
            <div className="h-4 w-full animate-pulse rounded bg-black/5" />
            <div className="h-4 w-full animate-pulse rounded bg-black/5" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-black/5" />
          </div>
        </div>
      </article>

      <section className="bg-white py-14">
        <div className="content-width">
          <div className="mb-6 h-9 w-56 animate-pulse rounded bg-black/5" />

          <ul className="flex flex-wrap gap-5">
            {Array.from({ length: 6 }).map((_, index) => (
              <li className="min-w-0 flex-[1_1_280px]" key={index}>
                <div className="rounded-photo aspect-square w-full animate-pulse bg-black/5" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="content-width flex flex-wrap items-center justify-between gap-4 py-10 pb-[72px]">
        <div className="h-[52px] w-40 animate-pulse rounded-full bg-black/5" />
        <div className="h-[52px] w-40 animate-pulse rounded-full bg-black/5" />
      </div>
    </>
  )
}
