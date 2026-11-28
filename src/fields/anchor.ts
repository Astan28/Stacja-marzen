import type { Field } from 'payload'

export const anchorField: Field = {
  name: 'anchor',
  type: 'text',
  label: 'Kotwica (opcjonalnie)',
  admin: {
    description: 'Pozwala linkować do sekcji, np. „o-nas” działa jako /#o-nas.',
  },
  validate: (value: string | null | undefined) =>
    !value ||
    /^[a-z0-9-]+$/.test(value) ||
    'Tylko małe litery bez polskich znaków, cyfry i myślniki.',
}
