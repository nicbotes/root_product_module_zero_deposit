/* global expect */

describe('getQuote – fence repair benefit', function () {
  const quoteData = {
    cover_amount: 200000 * 100,
    age: 30,
    cardio_fitness_level: 'couch potato',
    smoker: false,
    early_warning_network_benefit: true,
    extraction_benefit: false,
    fence_repair_benefit: true,
  };

  it('should pass quote data validation for correct data', function () {
    const validation = validateQuoteRequest(quoteData);
    expect(validation.error).to.equal(null);
  });

  it('should return a suggested premium of £83.00 (in pence)', function () {
    const [quotePackage] = getQuote(quoteData);
    expect(quotePackage.suggested_premium).to.equal(8300);
  });
});
