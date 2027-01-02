/** Savings calculator defaults. Update the wage figure when the source is updated. */
export const roi = {
  vaRate: 7,
  weeksPerMonth: 52 / 12,
  /** US median wage for secretaries and administrative assistants, May 2025 (US Bureau of Labor Statistics). */
  usWage: 23.23,
  /** Benefits are 29.8% of private-industry employer costs, June 2025 (BLS), so wage / 0.702 = full hourly cost. */
  wageShare: 0.702,
  wageSource: "https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm",
  costSource: "https://www.bls.gov/news.release/archives/ecec_09122025.pdf",
};
export const localHourlyCost = Math.round(roi.usWage / roi.wageShare);
