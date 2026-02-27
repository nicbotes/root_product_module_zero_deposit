// 01-ratings.js
// Shared pricing helpers for the Dinosure tutorials.
// These helpers are intentionally simple – the goal is to make it easy to
// reason about changes while you work through the docs.

const CARDIO_LOADINGS = {
  'couch potato': 1.15,
  'marathon runner': 0.9,
};

/**
 * Core risk premium – scales off the selected cover amount with small loads.
 *
 * @param {Record<string, any>} data
 * @returns {number} premium in pence
 */
const calculateRiskPremium = (data) => {
  const base = (data.cover_amount / 100_000) * 35; // £0.35 per £1k of cover
  const cardioFactor = CARDIO_LOADINGS[data.cardio_fitness_level] ?? 1;
  const smokerFactor = data.smoker ? 1.1 : 1;
  return Math.round(base * cardioFactor * smokerFactor);
};

/**
 * Optional early warning network benefit (£3.00 / month when selected).
 */
const calculateEarlyWarningNetworkBenefitPremium = (data) =>
  data.early_warning_network_benefit ? 300 : 0;

/**
 * Optional extraction benefit (£5.00 / month when selected).
 */
const calculateExtractionBenefitPremium = (data) =>
  data.extraction_benefit ? 500 : 0;

/**
 * Optional fence repair benefit (£10.00 / month when selected).
 */
const calculateFenceRepairBenefitPremium = (data) =>
  data.fence_repair_benefit ? 10 * 100 : 0;

