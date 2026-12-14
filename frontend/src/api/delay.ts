const MOCK_LATENCY_MS = 300;

// Simulates network latency for the mocked API. Remove together with the mocks.
export function delay(ms = MOCK_LATENCY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
