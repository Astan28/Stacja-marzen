# Stacja Marzeń

Strona żłobka Stacja Marzeń: Next.js i Payload CMS w jednej aplikacji, baza PostgreSQL.
Założenia projektu są w `design/HANDOFF.md`. Foldery `design/` i `docs/` nie są w gicie
(zdjęcia dzieci i notatki dla klienta), więc po sklonowaniu trzeba je skopiować osobno.

## Wymagania

- Node.js 24.15.0 lub nowszy (patrz uwaga niżej)
- pnpm
- Docker Desktop (lokalna baza)

## Pierwsze uruchomienie

```bash
pnpm install
cp .env.example .env      # uzupełnij PAYLOAD_SECRET, PREVIEW_SECRET i CRON_SECRET
docker compose up -d      # PostgreSQL na porcie 5433, żeby nie kolidować z natywnym
pnpm seed                 # treść i zdjęcia z makiet (potrzebny folder design/img)
pnpm dev
```

- strona: http://localhost:3000
- panel: http://localhost:3000/admin (przy pierwszym wejściu zakładasz konto administratora)

`pnpm seed` dodaje tylko to, czego brakuje, i nie nadpisuje zmian z panelu.

## Polecenia

| Polecenie | Działanie |
|---|---|
| `pnpm dev` | serwer deweloperski |
| `pnpm build` / `pnpm start` | wersja produkcyjna (build potrzebuje działającej bazy) |
| `pnpm lint` / `pnpm typecheck` | sprawdzenie kodu |
| `pnpm test:e2e` | testy w przeglądarce (baza po `pnpm seed`; wcześniej raz `pnpm exec playwright install chromium`) |
| `pnpm generate:types` | typy po zmianie kolekcji lub bloków |
| `pnpm generate:importmap` | po zmianie komponentów panelu admina |
| `pnpm payload migrate:create` | migracja bazy po zmianie modelu treści |

## Struktura

| Miejsce | Zawartość |
|---|---|
| `src/blocks/` | sekcje stron: `config.ts` (pola w panelu) i `Component.tsx` (wygląd) |
| `src/Header/`, `src/components/SiteFooter.tsx` | nagłówek z menu i stopka |
| `src/collections/`, `src/globals/` | model treści |
| `src/app/(frontend)/globals.css` | kolory, promienie, szerokość treści |
| `src/scripts/seed/` | dane startowe |
| `design/` | makiety (wzorzec wyglądu), tylko lokalnie |

Kolor przycisków i biletu nie jest jeszcze zatwierdzony przez klienta. Zmienia się go w
`--color-action` i `--color-ticket` w `globals.css`.

## Uwaga o wersji Node

Payload 3.93.0 deklaruje wymaganie Node `^22.23.4 || >=24.22.1`. Projekt świadomie działa lokalnie
na 24.15.0, więc ostrzeżenia o wersji przy instalacji są spodziewane. Na serwerze należy użyć
najnowszego Node 24. Nie cofaj Payload poniżej 3.93.0: ta wersja zawiera poprawki bezpieczeństwa.
