// Uncomment the code below and write your tests
import { Action, simpleCalculator } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 3, b: 2, action: Action.Subtract, expected: 1 },
  { a: 3, b: 2, action: Action.Multiply, expected: 6 },
  { a: 8, b: 2, action: Action.Divide, expected: 4 },
  { a: 2, b: 4, action: Action.Exponentiate, expected: 16 },
  { a: 2, b: 4, action: 'invalid', expected: null },
  { a: '1', b: true, action: 'invalid arguments', expected: null },
];

describe('simpleCalculator', () => {
  // This test case is just to run this test suite, remove it when you write your own tests
  test.each(testCases)('$action', ({ expected, ...raw }) => {
    expect(simpleCalculator(raw)).toBe(expected);
  });
  // Consider to use Jest table tests API to test all cases above
});
