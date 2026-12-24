import { expect, type Page, test } from '@playwright/test'

// Needs a running database filled with `pnpm seed`.

const pageLinks = [
  '/rekrutacja',
  '/adaptacja',
  '/cennik',
  '/zajecia',
  '/oferta-dodatkowa',
  '/zdjecia',
  '/zdjecia-placowki',
  '/plan-dnia',
  '/do-pobrania',
  '/kontakt',
  '/opinie',
]

const horizontalOverflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)

/** Visible links and buttons smaller than the 44px touch target. */
const smallTargets = (page: Page) =>
  page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>('header a, header button, main a, footer a'))
      .filter((element) => element.offsetParent !== null)
      .filter((element) => {
        const { width, height } = element.getBoundingClientRect()
        return width < 44 || height < 43.5
      })
      .map((element) => element.textContent?.trim()),
  )

test.describe('home page', () => {
  test('shows every section and loads all images', async ({ page }) => {
    await page.goto('/')

    await expect(page).toHaveTitle(/Stacja Marzeń/)
    await expect(page.locator('html')).toHaveAttribute('lang', 'pl')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Stacja Marzeń')

    for (const heading of [
      'O nas',
      'Dlaczego warto nas wybrać?',
      'Zajrzyj do środka',
      'Co mówią rodzice',
      'Zapisy trwają na bieżąco',
    ]) {
      await expect(
        page.getByRole('heading', { level: 2, name: heading, exact: true }),
      ).toBeVisible()
    }

    await expect(page.getByRole('link', { name: 'Zadzwoń: 735 66 41 41' })).toHaveAttribute(
      'href',
      'tel:+48735664141',
    )

    for (const image of await page.locator('img').all()) {
      await image.scrollIntoViewIfNeeded()
      await expect
        .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
        .toBeGreaterThan(0)
    }
  })

  test('opens and closes a submenu on a wide screen', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('button', { name: 'Menu', exact: true })).toBeHidden()

    const toggle = page.getByRole('button', { name: 'Oferta' })
    const link = page.getByRole('link', { name: 'Cennik' })

    await expect(link).toBeHidden()
    await toggle.click()
    await expect(link).toBeVisible()
    await page.keyboard.press('Escape')
    await expect(link).toBeHidden()
    await expect(toggle).toBeFocused()

    await toggle.click()
    await link.click()
    await expect(page).toHaveURL('/cennik')
    await expect(page.getByRole('heading', { level: 2, name: 'Cennik', exact: true })).toBeVisible()
    await expect(page.getByRole('link', { name: 'Cennik' })).toBeHidden()
  })

  for (const width of [360, 760, 761, 1280]) {
    test(`does not scroll sideways at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      await page.goto('/')
      expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0)
    })
  }

  test('works through the mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 800 })
    await page.goto('/')

    const about = page.getByRole('navigation').getByRole('link', { name: 'O nas' })
    await expect(about).toBeHidden()

    await page.getByRole('button', { name: 'Menu', exact: true }).click()
    await expect(about).toBeVisible()
    await page.getByRole('button', { name: 'Strefa rodzica' }).click()
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0)
    expect(await smallTargets(page)).toEqual([])

    await page.getByRole('link', { name: 'Plan dnia' }).click()
    await expect(page).toHaveURL('/plan-dnia')
    await expect(about).toBeHidden()
  })
})

test.describe('kontakt page', () => {
  test('shows contact details and a map', async ({ page }) => {
    await page.goto('/kontakt')
    // The footer repeats the same phone/address/email on every page, so every
    // locator here is scoped to <main> to avoid matching both copies.
    const main = page.getByRole('main')

    await expect(
      main.getByRole('heading', { level: 2, name: 'Odwiedź nas', exact: true }),
    ).toBeVisible()
    await expect(main.getByRole('link', { name: '735 66 41 41' })).toHaveAttribute(
      'href',
      'tel:+48735664141',
    )
    await expect(main.getByText('Różana 4/6')).toBeVisible()
    await expect(
      main.getByRole('link', { name: 'zlobek.stacjamarzen@gmail.com' }),
    ).toHaveAttribute('href', 'mailto:zlobek.stacjamarzen@gmail.com')
    await expect(main.locator('iframe[src*="google.com/maps"]')).toBeVisible()
  })
})

test.describe('adaptacja page', () => {
  test('shows the adaptation guide and links to do-pobrania', async ({ page }) => {
    await page.goto('/adaptacja')
    const main = page.getByRole('main')

    await expect(
      main.getByRole('heading', { level: 2, name: 'Adaptacja', exact: true }),
    ).toBeVisible()
    await expect(
      main.getByText('Przede wszystkim pozytywne nastawienie', { exact: false }),
    ).toBeVisible()
    await expect(main.getByText('Pierwszy dzień', { exact: true })).toBeVisible()

    const wyprawkaLink = main.getByRole('link', { name: 'Wyprawka znajduje się tutaj.' })
    await expect(wyprawkaLink).toHaveAttribute('href', '/do-pobrania')

    await expect(main.getByText('najlepiej zapisz sobie wszelkie pytania', { exact: false })).toBeVisible()
  })
})

test.describe('cennik page', () => {
  test('shows the price list, diets, subsidies and a CTA to rekrutacja', async ({ page }) => {
    await page.goto('/cennik')
    const main = page.getByRole('main')

    await expect(main.getByRole('heading', { level: 2, name: 'Cennik', exact: true })).toBeVisible()
    await expect(main.getByText('Czesne z dofinansowaniem')).toBeVisible()
    await expect(main.getByText('300 zł/miesięcznie')).toBeVisible()
    await expect(main.getByText('Podstawowa')).toBeVisible()
    await expect(main.getByText('Świadczenie „Aktywnie w żłobku” z ZUS')).toBeVisible()

    const cta = main.getByRole('link', { name: 'Zapisz dziecko' })
    await expect(cta).toHaveAttribute('href', '/rekrutacja')
  })
})

test.describe('zajecia page', () => {
  test('shows the list of activities', async ({ page }) => {
    await page.goto('/zajecia')
    const main = page.getByRole('main')

    await expect(main.getByRole('heading', { level: 2, name: 'Zajęcia', exact: true })).toBeVisible()
    await expect(main.getByRole('heading', { name: 'Alpakoterapia', exact: true })).toBeVisible()
    await expect(main.getByText('Terapia logopedyczna', { exact: false })).toBeVisible()
  })
})

test.describe('plan-dnia page', () => {
  test('shows the daily schedule', async ({ page }) => {
    await page.goto('/plan-dnia')
    const main = page.getByRole('main')

    await expect(
      main.getByRole('heading', { level: 2, name: 'Plan dnia', exact: true }),
    ).toBeVisible()
    await expect(main.getByText('7:00 – 8:20', { exact: true })).toBeVisible()
    await expect(main.getByText('Śniadanie.', { exact: true })).toBeVisible()
  })
})

test.describe('oferta-dodatkowa page', () => {
  test('shows the birthday package, booking steps and a contact CTA', async ({ page }) => {
    await page.goto('/oferta-dodatkowa')
    const main = page.getByRole('main')

    await expect(
      main.getByRole('heading', { level: 2, name: 'Oferta dodatkowa', exact: true }),
    ).toBeVisible()
    await expect(main.getByText('Urodziny w Stacji Marzeń', { exact: true })).toBeVisible()
    await expect(main.getByText('Tymczasowe tatuaże', { exact: true })).toBeVisible()
    await expect(
      main.getByText('Baw się na najlepszej imprezie urodzinowej w okolicy!', { exact: true }),
    ).toBeVisible()

    const cta = main.getByRole('link', { name: 'Skontaktuj się, aby zarezerwować' })
    await expect(cta).toHaveAttribute('href', '/#kontakt')
  })
})

test.describe('opinie page', () => {
  test('shows the reviews as a train you can scroll along', async ({ page }) => {
    await page.goto('/opinie')
    const main = page.getByRole('main')

    await expect(
      main.getByRole('heading', { level: 2, name: 'Opinie rodziców', exact: true }),
    ).toBeVisible()
    await expect(main.getByText('Katarzyna')).toBeVisible()

    const track = main.getByRole('list', { name: 'Opinie rodziców' })
    await expect(track.getByRole('listitem')).toHaveCount(10)

    await main.getByRole('button', { name: 'Następna opinia' }).click()
    await expect.poll(() => track.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0)
  })
})

test.describe('rekrutacja page', () => {
  test('shows the recruitment form and can submit it', async ({ page }) => {
    await page.goto('/rekrutacja')
    const main = page.getByRole('main')

    await expect(
      main.getByRole('heading', { level: 2, name: 'Zapisz dziecko do żłobka', exact: true }),
    ).toBeVisible()

    await main.getByLabel('Imię i nazwisko zgłaszającego').fill('Jan Kowalski')
    await main.getByLabel('E-mail').fill('jan@example.com')
    await main.getByLabel('Telefon').fill('123456789')
    await main.getByLabel('Imię dziecka').fill('Zosia')
    await main.getByLabel('Data urodzenia dziecka').fill('2024-05-01')
    await main.getByLabel('Przewidywany termin rozpoczęcia opieki').fill('2027-09-01')
    await main.getByLabel(/Wyrażam zgodę/).check()

    await main.getByRole('button', { name: 'Wyślij' }).click()

    await expect(main.getByText('Dziękujemy za zgłoszenie!')).toBeVisible()
  })

  test('does not send without consent, and explains why in Polish', async ({ page }) => {
    await page.goto('/rekrutacja')
    const main = page.getByRole('main')

    let submissionRequests = 0
    await page.route('**/api/form-submissions', (route) => {
      submissionRequests += 1
      return route.abort()
    })

    await main.getByLabel('Imię i nazwisko zgłaszającego').fill('Jan Kowalski')
    await main.getByLabel('E-mail').fill('to-nie-email')
    await main.getByLabel('Telefon').fill('123456789')
    await main.getByLabel('Imię dziecka').fill('Zosia')
    await main.getByLabel('Data urodzenia dziecka').fill('2024-05-01')
    await main.getByLabel('Przewidywany termin rozpoczęcia opieki').fill('2027-09-01')

    await main.getByRole('button', { name: 'Wyślij' }).click()

    await expect(main.getByText('Wpisz poprawny adres e-mail.')).toBeVisible()
    await expect(main.getByText('Zaznacz to pole, aby wysłać formularz.')).toBeVisible()
    expect(submissionRequests).toBe(0)
  })

  test('a filled-in honeypot field skips the real submission', async ({ page }) => {
    await page.goto('/rekrutacja')
    const main = page.getByRole('main')

    let submissionRequests = 0
    await page.route('**/api/form-submissions', (route) => {
      submissionRequests += 1
      return route.continue()
    })

    await main.getByLabel('Imię i nazwisko zgłaszającego').fill('Spam Bot')
    await main.getByLabel('E-mail').fill('bot@example.com')
    await main.getByLabel('Telefon').fill('000000000')
    await main.getByLabel('Imię dziecka').fill('Test')
    await main.getByLabel('Data urodzenia dziecka').fill('2024-05-01')
    await main.getByLabel('Przewidywany termin rozpoczęcia opieki').fill('2027-09-01')
    await main.getByLabel(/Wyrażam zgodę/).check()
    await page.locator('input[name="website"]').fill('http://spam.example')

    await main.getByRole('button', { name: 'Wyślij' }).click()

    // The bot still sees a success screen, but no submission was ever sent.
    await expect(main.getByText('Dziękujemy za zgłoszenie!')).toBeVisible()
    expect(submissionRequests).toBe(0)
  })
})

test.describe('links', () => {
  for (const path of pageLinks) {
    test(`${path} exists`, async ({ page }) => {
      const response = await page.goto(path)
      expect(response?.status()).toBe(200)
    })
  }

  test('every internal link on the home page points to an existing page', async ({
    page,
    request,
  }) => {
    await page.goto('/')
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')!))

    expect(hrefs.length).toBeGreaterThan(0)
    for (const href of new Set(hrefs)) {
      expect((await request.get(href)).status(), href).toBe(200)
    }
  })

  test('an unknown address answers 404 in Polish', async ({ page }) => {
    const response = await page.goto('/nie-ma-takiej-strony')
    expect(response?.status()).toBe(404)
    await expect(page.getByRole('heading', { name: 'Nie ma takiej strony' })).toBeVisible()
  })
})
