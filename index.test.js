const { getRandomInt } = require('./index');

describe('getRandomInt', () => {
  
  test('should return an integer between 0 and 50', () => {
    const result = getRandomInt();
    expect(result).toBeGreaterThanOrEqual(0);
    expect(result).toBeLessThanOrEqual(50);
    expect(Number.isInteger(result)).toBe(true);
  });

});