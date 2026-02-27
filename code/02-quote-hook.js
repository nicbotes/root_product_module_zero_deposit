const CARDIO_LEVELS = ['couch potato', 'marathon runner'];

/**
 * Validates the quote request data for Dinosure.
 */
const validateQuoteRequest = (data) => {
  const schema = Joi.object()
    .keys({
      cover_amount: Joi.number()
        .integer()
        .min(100000 * 100)
        .max(5000000 * 100)
        .required(),
      age: Joi.number().integer().min(18).max(63).required(),
      cardio_fitness_level: Joi.string()
        .valid(CARDIO_LEVELS)
        .required(),
      smoker: Joi.boolean().required(),
      early_warning_network_benefit: Joi.boolean().required(),
      extraction_benefit: Joi.boolean().required(),
      fence_repair_benefit: Joi.boolean().required(),
    })
    .required();

  return Joi.validate(data, schema, { abortEarly: false });
};

/**
 * Generates an array of quote packages from the quote request data.
 */
const getQuote = (data) => {
  const riskPremium = Math.round(calculateRiskPremium(data));
  const earlyWarningPremium = Math.round(
    calculateEarlyWarningNetworkBenefitPremium(data),
  );
  const extractionPremium = Math.round(
    calculateExtractionBenefitPremium(data),
  );
  const fenceRepairPremium = Math.round(
    calculateFenceRepairBenefitPremium(data),
  );

  const totalPremium =
    riskPremium + earlyWarningPremium + extractionPremium + fenceRepairPremium;

  const quotePackage = new QuotePackage({
    package_name: 'Dino protection',
    sum_assured: data.cover_amount,
    base_premium: totalPremium,
    suggested_premium: totalPremium,
    billing_frequency: 'monthly',
    module: {
      ...data,
      premium_breakdown: {
        risk_premium: riskPremium,
        early_warning_network_benefit_premium: earlyWarningPremium,
        extraction_benefit_premium: extractionPremium,
        fence_repair_benefit_premium: fenceRepairPremium,
      },
    },
    input_data: { ...data },
  });

  return [quotePackage];
};
