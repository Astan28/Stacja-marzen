import type { Field, GroupField } from 'payload'

type LinkFieldOptions = {
  name?: string
  label?: string
  /** Show a text field for the link caption. */
  withText?: boolean
  required?: boolean
  admin?: GroupField['admin']
}

export const linkField = ({
  name = 'link',
  label = 'Link',
  withText = true,
  required = true,
  admin = {},
}: LinkFieldOptions = {}): Field => {
  const fields: Field[] = []

  if (withText) {
    fields.push({ name: 'label', type: 'text', label: 'Napis', required })
  }

  fields.push(
    {
      type: 'row',
      fields: [
        {
          name: 'type',
          type: 'radio',
          label: 'Rodzaj linku',
          defaultValue: 'reference',
          options: [
            { label: 'Strona z tej witryny', value: 'reference' },
            { label: 'Własny adres', value: 'custom' },
          ],
          admin: { layout: 'horizontal', width: '60%' },
        },
        {
          name: 'newTab',
          type: 'checkbox',
          label: 'Otwórz w nowej karcie',
          admin: { width: '40%', style: { alignSelf: 'flex-end' } },
        },
      ],
    },
    {
      name: 'reference',
      type: 'relationship',
      relationTo: 'pages',
      label: 'Strona',
      required,
      admin: { condition: (_, siblingData) => siblingData?.type !== 'custom' },
    },
    {
      name: 'url',
      type: 'text',
      label: 'Adres',
      required,
      admin: {
        condition: (_, siblingData) => siblingData?.type === 'custom',
        description: 'Na przykład /#o-nas albo https://example.com',
      },
    },
  )

  return { name, type: 'group', label, fields, admin }
}
