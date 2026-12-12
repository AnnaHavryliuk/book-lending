import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Without `globals: true`, Testing Library can't register its own cleanup,
// so unmount rendered components after each test here.
afterEach(cleanup);
