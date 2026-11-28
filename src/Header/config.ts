import type { Condition, GlobalConfig } from 'payload'

import { linkField } from '../fields/link'
import { revalidateGlobal } from '../hooks/revalidateSite'

// In admin form state an array can arrive as its rows or as a row count.
const hasNoSubItems: Condition = (_, siblingData) => {
  const subItems = (siblingData as { subItems?: unknown } | undefined)?.subItems
  return Array.isArray(subItems) ? subItems.length === 0 : !subItems
}

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Menu',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'navItems',
      type: 'array',
      label: 'Pozycje menu',
      labels: { singular: 'pozycję', plural: 'Pozycje' },
      maxRows: 8,
      fields: [
        { name: 'label', type: 'text', label: 'Napis', required: true },
        linkField({
          label: 'Dokąd prowadzi',
          withText: false,
          admin: { condition: hasNoSubItems },
        }),
        {
          name: 'subItems',
          type: 'array',
          label: 'Podmenu',
          labels: { singular: 'Pozycja podmenu', plural: 'Pozycje podmenu' },
          admin: {
            description: 'Pozycja z podmenu tylko je rozwija i nie ma własnego linku.',
            initCollapsed: true,
          },
          fields: [linkField()],
        },
      ],
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
    linkField({ name: 'cta', label: 'Wyróżniony przycisk', required: false }),
  ],
  hooks: {
    afterChange: [revalidateGlobal],
  },
}
