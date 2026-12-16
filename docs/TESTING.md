# ATOMICA Testing Standards

## Scientific Unit Tests

All mathematical and physical computations must be tested.

Tests should include:

- Known analytical solutions
- Boundary conditions
- Invalid input handling
- Numerical precision
- Physical invariants
- Regression tests

## Scientific Accuracy

Visualizations must distinguish between:

- Classical approximations
- Quantum mechanical models
- Numerical approximations
- Illustrative animations

## Code Coverage

The scientific engine must maintain at least 90% coverage.

Coverage does not replace scientific verification.

## Browser Testing

Playwright verifies application behaviour within Chromium.

## Continuous Integration

Every push and pull request targeting main must undergo:

1. Formatting validation
2. Static analysis
3. Type checking
4. Scientific unit tests
5. Coverage validation
6. Production compilation
7. Browser integration testing
8. Container validation
