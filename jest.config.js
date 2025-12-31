export default {
  testEnvironment: 'jsdom',
  transform: {},
  moduleFileExtensions: ['js'],
  testMatch: ['**/tests/unit/**/*.test.js'],
  collectCoverageFrom: [
    'js/**/*.js',
    '!js/main.js'
  ],
  coverageThreshold: {
    global: {
      branches: 75,
      functions: 75,
      lines: 75,
      statements: 75
    }
  },
  coverageReporters: ['text', 'text-summary', 'html'],
  verbose: true,
  injectGlobals: true
};
