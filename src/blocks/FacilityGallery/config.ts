import type { Block } from 'payload'

/**
 * A fixed set, like `eventCategories` in `Events.ts`: the filter pills above the grid
 * only read well with a handful of options, so this is a developer choice, not an
 * editable list. The client picks one of these for each photo instead.
 */
export const facilityCategories = [
  { label: 'Sale zabaw', value: 'sale' },
  { label: 'Korytarze', value: 'korytarz' },
  { label: 'Szatnia i zaplecze', value: 'zaplecze' },
] as const

export type FacilityCategory = (typeof facilityCategories)[number]['value']

/**
 * "Nasza placówka": a filterable photo mosaic with a lightbox, matching
 * `design/zdjecia-placowka.html`. Unlike the events gallery, these photos are not dated
 * or titled, so they live directly on the page instead of their own collection.
 */
export const FacilityGallery: Block = {
  slug: 'facilityGallery',
  interfaceName: 'FacilityGalleryBlock',
  labels: { singular: 'Galeria placówki', plural: 'Galerie placówki' },
  fields: [
    { name: 'heading', type: 'text', label: 'Nagłówek', required: true },
    {
      name: 'intro',
      type: 'textarea',
      label: 'Tekst pod nagłówkiem',
      defaultValue: 'Wybierz miejsce, a potem kliknij zdjęcie, aby je powiększyć.',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Zdjęcia',
      labels: { singular: 'Zdjęcie', plural: 'Zdjęcia' },
      minRows: 1,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Zdjęcie',
          required: true,
        },
        {
          name: 'category',
          type: 'select',
          label: 'Miejsce',
          required: true,
          defaultValue: 'sale',
          options: [...facilityCategories],
        },
        {
          name: 'large',
          type: 'checkbox',
          label: 'Większy kafelek',
          defaultValue: false,
          admin: {
            description: 'Zajmuje dwa razy więcej miejsca w siatce.',
          },
        },
      ],
    },
  ],
}
