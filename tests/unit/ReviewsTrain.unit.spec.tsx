import { fireEvent, render, screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

import { ReviewsTrain } from '@/blocks/ReviewsCarousel/ReviewsTrain'

const reviews = [
  { name: 'Katarzyna', rating: 5, text: 'Polecam z całego serca!' },
  { name: 'Donata', rating: 5, text: 'Cudowne miejsce.' },
]

describe('ReviewsTrain', () => {
  beforeEach(() => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: false }) as never
    Element.prototype.scrollBy = vi.fn()
  })

  it('shows every review at once, each as a numbered car', () => {
    render(<ReviewsTrain reviews={reviews} />)

    expect(screen.getByText('„Polecam z całego serca!”')).toBeTruthy()
    expect(screen.getByText('„Cudowne miejsce.”')).toBeTruthy()
    expect(screen.getByText('Wagon 1')).toBeTruthy()
    expect(screen.getByText('Wagon 2')).toBeTruthy()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('scrolls the track by one car in either direction', () => {
    render(<ReviewsTrain reviews={reviews} />)
    const track = screen.getByRole('list', { name: 'Opinie rodziców' })

    fireEvent.click(screen.getByRole('button', { name: 'Następna opinia' }))
    fireEvent.click(screen.getByRole('button', { name: 'Poprzednia opinia' }))

    expect(track.scrollBy).toHaveBeenCalledTimes(2)
  })

  it('has no arrows for a single review', () => {
    render(<ReviewsTrain reviews={reviews.slice(0, 1)} />)

    expect(screen.queryByRole('button', { name: 'Następna opinia' })).toBeNull()
  })
})
