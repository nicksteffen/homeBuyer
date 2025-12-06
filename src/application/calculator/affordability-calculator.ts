
// Constants for PMI Lookup (Annual Rate) based on Down Payment %
// These are estimated industry averages for good credit logic
export const PMI_RATES: Record<number, number> = {
    5: 0.0075,  // 0.75% for 5% down
    10: 0.0050, // 0.50% for 10% down
    15: 0.0030, // 0.30% for 15% down
    20: 0.0,    // 0.00% for 20% down
};

/**
 * Calculates the monthly principal and interest payment using the standard amortization formula.
 * M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1 ]
 * @param principal Loan amount
 * @param annualInterestRate Annual interest rate in percent (e.g. 6.5)
 * @param loanTermYears Loan term in years (e.g. 30)
 */
export function calculateMonthlyPI(principal: number, annualInterestRate: number, loanTermYears: number): number {
    if (principal <= 0) return 0;
    if (annualInterestRate <= 0) return principal / (loanTermYears * 12);

    const monthlyRate = annualInterestRate / 100 / 12;
    const numberOfPayments = loanTermYears * 12;

    const numerator = principal * monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments);
    const denominator = Math.pow(1 + monthlyRate, numberOfPayments) - 1;

    return numerator / denominator;
}

/**
 * Calculates monthly PMI amount.
 * @param loanAmount The loan amount
 * @param downPaymentPercent The down payment percentage (e.g. 5, 10, 20)
 */
export function calculateMonthlyPMI(loanAmount: number, downPaymentPercent: number): number {
    // Find the closest bucket or exact match. In this requirement, we have fixed scenarios (5, 10, 15, 20).
    // If it's 20 or more, PMI is 0.
    if (downPaymentPercent >= 20) return 0;

    const rate = PMI_RATES[downPaymentPercent] || 0.01; // Default to 1% if unknown low down payment
    return (loanAmount * rate) / 12;
}

/**
 * Calculates the total interest paid over the life of the loan.
 * @param monthlyPI Monthly Principal & Interest payment
 * @param numberOfPayments Total number of payments
 * @param principal Original loan amount
 */
export function calculateTotalInterest(monthlyPI: number, numberOfPayments: number, principal: number): number {
    const totalPaid = monthlyPI * numberOfPayments;
    return totalPaid - principal;
}

/**
 * Calculates Debt-to-Income ratios.
 */
export function calculateDTIs(
    monthlyHousingCost: number,
    monthlyDeborah: number, // "otherMonthlyDebt" typo fix: debt
    grossMonthlyIncome: number
) {
    if (grossMonthlyIncome <= 0) return { frontEnd: 0, backEnd: 0 };

    const frontEnd = monthlyHousingCost / grossMonthlyIncome;
    const backEnd = (monthlyHousingCost + monthlyDeborah) / grossMonthlyIncome;

    return { frontEnd, backEnd };
}
