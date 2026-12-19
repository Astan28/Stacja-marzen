import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { ReviewsCarouselClient } from '@/blocks/ReviewsCarousel/ReviewsCarouselClient'

const reviews = [
  { name: 'Katarzyna', rating: 5, text: 'Polecam z całego serca!' },
  { name: 'Donata', rating: 5, text: 'Cudowne miejsce.' },
]

describe('ReviewsCarouselClient', () => {
  it('shows the first review, quoted, and a counter', () => {
    render(<ReviewsCarouselClient reviews={reviews} />)

    expect(screen.getByText('„Polecam z całego serca!”')).toBeTruthy()
    expect(screen.getByText('Katarzyna')).toBeTruthy()
    expect(screen.getByText('1 z 2')).toBeTruthy()
  })

  it('advances to the next review on "Następna opinia", replacing the first', () => {
    render(<ReviewsCarouselClient reviews={reviews} />)

    fireEvent.click(screen.getByRole('button', { name: 'Następna opinia' }))

    expect(screen.getByText('„Cudowne miejsce.”')).toBeTruthy()
    expect(screen.getByText('Donata')).toBeTruthy()
    expect(screen.getByText('2 z 2')).toBeTruthy()
    expect(screen.queryByText('Katarzyna')).toBeNull()
  })

  it('wraps to the last review when going back from the first', () => {
    render(<ReviewsCarouselClient reviews={reviews} />)

    fireEvent.click(screen.getByRole('button', { name: 'Poprzednia opinia' }))

    expect(screen.getByText('„Cudowne miejsce.”')).toBeTruthy()
    expect(screen.getByText('2 z 2')).toBeTruthy()
  })

  it('wraps to the first review when going forward from the last', () => {
    render(<ReviewsCarouselClient reviews={reviews} />)

    fireEvent.click(screen.getByRole('button', { name: 'Następna opinia' }))
    fireEvent.click(screen.getByRole('button', { name: 'Następna opinia' }))

    expect(screen.getByText('„Polecam z całego serca!”')).toBeTruthy()
    expect(screen.getByText('1 z 2')).toBeTruthy()
  })

  it('marks the review region as aria-live so screen readers hear it change', () => {
    render(<ReviewsCarouselClient reviews={reviews} />)

    const live = screen.getByText('„Polecam z całego serca!”').closest('[aria-live]')
    expect(live).not.toBeNull()
    expect(live?.getAttribute('aria-live')).toBe('polite')
  })

  describe('autoplay', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('advances to the next review on its own after a few seconds', () => {
      render(<ReviewsCarouselClient reviews={reviews} />)

      act(() => {
        vi.advanceTimersByTime(6000)
      })

      expect(screen.getByText('„Cudowne miejsce.”')).toBeTruthy()
    })

    it('stops advancing once the visitor clicks a navigation button', () => {
      render(<ReviewsCarouselClient reviews={reviews} />)

      fireEvent.click(screen.getByRole('button', { name: 'Poprzednia opinia' }))
      act(() => {
        vi.advanceTimersByTime(12000)
      })

      expect(screen.getByText('„Cudowne miejsce.”')).toBeTruthy()
    })
  })
})
