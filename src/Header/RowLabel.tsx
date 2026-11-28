'use client'
import type { Header } from '@/payload-types'
import { RowLabelProps, useRowLabel } from '@payloadcms/ui'

export const RowLabel: React.FC<RowLabelProps> = () => {
  const { data, rowNumber } = useRowLabel<NonNullable<Header['navItems']>[number]>()

  return <div>{data?.label || `Pozycja ${(rowNumber ?? 0) + 1}`}</div>
}
