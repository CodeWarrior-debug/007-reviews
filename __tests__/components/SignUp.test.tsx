import React from 'react'
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'

vi.mock('firebase/auth', () => ({
  createUserWithEmailAndPassword: vi.fn(),
}))

vi.mock('firebase/app', () => ({
  initializeApp: vi.fn(),
}))

vi.mock('firebase/firestore', () => ({
  doc: vi.fn(),
  setDoc: vi.fn(),
  getFirestore: vi.fn(),
  Timestamp: { fromDate: vi.fn() },
}))

vi.mock('../../lib/db', () => ({
  auth: {},
  firebaseConfig: {},
}))

vi.mock('next/router', () => ({
  useRouter: () => ({ push: vi.fn() }),
}))

import SignUp from '../../components/SignUp'

describe('SignUp', () => {
  it('should label the email and password fields for screen readers', () => {
    render(<SignUp />)

    expect(screen.getByLabelText('Email')).toBe(screen.getByPlaceholderText('Enter your email'))
    expect(screen.getByLabelText('Password')).toBe(screen.getByPlaceholderText('Enter your password'))
  })

  it('should let the fields fill the width of the card', () => {
    render(<SignUp />)

    expect(screen.getByPlaceholderText('Enter your email')).toHaveClass('w-full')
    expect(screen.getByPlaceholderText('Enter your password')).toHaveClass('w-full')
  })
})
