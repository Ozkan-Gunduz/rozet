import { vi } from "vitest";

// Global mocks for Nuxt runtime functions
global.defineEventHandler = vi.fn((handler) => handler);
global.getRouterParam = vi.fn();
global.readBody = vi.fn();
global.getQuery = vi.fn();
global.getHeader = vi.fn();
global.readRawBody = vi.fn().mockResolvedValue("mock-raw-body");

// Mock process.env for consistent testing
process.env.NODE_ENV = "test";

// Mock crypto.getRandomValues for consistent testing
Object.defineProperty(global, 'crypto', {
    value: {
        ...require('crypto'),
        getRandomValues: vi.fn((array) => {
            // Fill with predictable values for testing
            for (let i = 0; i < array.length; i++) {
                array[i] = i % 256;
            }
            return array;
        }),
        randomUUID: vi.fn(() => "test-uuid-1234-5678-9012-123456789012")
    }
});

// Setup console mocks to reduce noise in tests
global.console = {
    ...console,
    log: vi.fn(),
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn()
};