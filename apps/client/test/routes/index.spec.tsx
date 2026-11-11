import { render, screen } from '@testing-library/react'
import {
  RouterProvider,
  createMemoryHistory,
  createRouter,
} from '@tanstack/react-router'
import { describe, expect, it } from 'vitest'
import { routeTree } from '@/routeTree.gen'

function renderLanding() {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })

  render(<RouterProvider router={router} />)

  return router
}

describe('LandingPage', () => {
  it('renders the headline and the mock-data notice', async () => {
    renderLanding()

    expect(
      await screen.findByRole('heading', {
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

  it('renders the sample game table and methodology', async () => {
    renderLanding()

    expect(await screen.findByText('European Roulette')).toBeTruthy()
    expect(screen.getByText('3,240,118')).toBeTruthy()
    expect(
      screen.getByRole('heading', { name: /how the numbers are built/i }),
    ).toBeTruthy()
  })

  it('links to the game catalog from the landing CTAs', async () => {
    renderLanding()

    expect(
      (await screen.findByRole('link', { name: /view sample data/i })).getAttribute(
        'href',
      ),
    ).toBe('/games')
    expect(
      screen
        .getByRole('link', { name: /explore sample data/i })
        .getAttribute('href'),
    ).toBe('/games')
  })
})
