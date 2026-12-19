// Any setup scripts you might need go here

// Load .env files
import 'dotenv/config'

// Unmounts each component test's render so the next test's queries don't also
// match the previous test's leftover DOM.
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(cleanup)
