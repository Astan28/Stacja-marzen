import type { GlobalConfig } from 'payload'

import { revalidateGlobal } from '../hooks/revalidateSite'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Ustawienia strony',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteName',
      type: 'textarea',
      label: 'Nazwa przy logo',
      defaultValue: 'Żłobek\nStacja Marzeń',
      admin: { description: 'Nowa linia łamie tekst obok logo.' },
    },
    { name: 'logo', type: 'upload', relationTo: 'media', label: 'Logo' },
    {
      type: 'collapsible',
      label: 'Kontakt',
      fields: [
        { name: 'phone', type: 'text', label: 'Telefon' },
        { name: 'address', type: 'text', label: 'Adres' },
        { name: 'email', type: 'email', label: 'E-mail' },
      ],
    },
    {
      type: 'collapsible',
      label: 'Media społecznościowe',
      fields: [
        { name: 'facebookName', type: 'text', label: 'Facebook: wyświetlana nazwa' },
        { name: 'facebookUrl', type: 'text', label: 'Facebook: adres profilu' },
        { name: 'instagramName', type: 'text', label: 'Instagram: wyświetlana nazwa' },
        { name: 'instagramUrl', type: 'text', label: 'Instagram: adres profilu' },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidateGlobal],
  },
}
