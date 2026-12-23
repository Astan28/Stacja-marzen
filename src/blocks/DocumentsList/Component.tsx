import React from 'react'

import type { DocumentsListBlock as Props } from '@/payload-types'

export const DocumentsListBlock: React.FC<Props> = ({ heading, intro, items }) => {
  const documents = items ?? []

  return (
    <section className="section flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="heading">{heading}</h1>
        {intro && <p className="max-w-[34em]">{intro}</p>}
      </div>

      <ul className="content-width flex flex-col rounded-card bg-white px-6 sm:px-9">
        {documents.map((item, index) => {
          const file = typeof item.file === 'object' ? item.file : null
          const isLast = index === documents.length - 1

          const row = (
            <>
              <span
                aria-hidden="true"
                className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#E7F6FF]"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-brand"
                  aria-hidden="true"
                >
                  <path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
                  <path d="M14 3v5h5" />
                </svg>
              </span>
              <span className="min-w-0 flex-1 font-extrabold">{item.title}</span>
              {file?.url ? (
                <span className="shrink-0 rounded-full bg-[#CFE9FF] px-2.5 py-1 text-[13px] font-extrabold text-brand">
                  PDF
                </span>
              ) : (
                <span className="shrink-0 text-[13px] font-semibold text-[#4A5A6A]">
                  Wkrótce
                </span>
              )}
            </>
          )

          return (
            <li
              key={item.id ?? index}
              className={isLast ? '' : 'border-b border-[#D5E3F0]'}
            >
              {file?.url ? (
                <a
                  href={file.url}
                  download={file.filename ?? item.title}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 py-[18px] hover:opacity-80"
                >
                  {row}
                </a>
              ) : (
                <span className="flex items-center gap-4 py-[18px]">{row}</span>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}
