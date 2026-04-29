import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Inbox from './Inbox'

describe('Inbox', () => {
  it('renderiza título', () => {
    render(<Inbox />)

    expect(screen.getByText('Inbox')).toBeInTheDocument()
  })
})