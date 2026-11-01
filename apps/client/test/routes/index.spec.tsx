import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LandingPage } from '@/components/organisms/landing'

describe('LandingPage', () => {
  it('renders the headline and the mock-data notice', () => {
    render(<LandingPage />)

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /see what the math actually says/i,
      }),
    ).toBeTruthy()
    expect(
      screen.getByText(
        'Mock numbers. No live feed, accounts, or wagers are connected yet.',
      ),
    ).toBeTruthy()
  })

  it('renders the sample game table and methodology', () => {
    render(<LandingPage />)

    expect(screen.getByText('European Roulette')).toBeTruthy()
    expect(screen.getByText('3,240,118')).toBeTruthy()
    expect(
      screen.getByRole('heading', { name: /how the numbers are built/i }),
    ).toBeTruthy()
  })
})
