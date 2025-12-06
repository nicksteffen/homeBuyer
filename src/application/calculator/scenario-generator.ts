import { UserProfile } from "@/domain/user-repository";
import { ScenarioResult } from "@/domain/calculator";
import {
    calculateMonthlyPI,
    calculateMonthlyPMI,
    calculateDTIs,
    calculateTotalInterest
} from "./affordability-calculator";

export interface PropertyInput {
    purchasePrice: number;
    interestRate: number; // Annual %
    loanTermYears: number;
    propertyTaxAnnual: number;
    insuranceAnnual: number;
    closingCostsPercent: number; // e.g. 3 for 3%
    targetCushionMonths: number;
}

const DOWN_PAYMENT_SCENARIOS = [20, 15, 10, 5];

export function generateScenarios(
    profile: UserProfile,
    property: PropertyInput
): ScenarioResult[] {
    const {
        grossAnnualIncome,
        otherMonthlyDebt,
        otherFixedMonthlyExpenses,
        estimatedUtilities,
        currentLiquidSavings,
        netPercentOfGross,
    } = profile;

    const grossMonthlyIncome = grossAnnualIncome / 12;
    const netMonthlyIncome = (grossAnnualIncome * netPercentOfGross) / 12;

    // Property Monthly Costs
    const monthlyPropertyTax = property.propertyTaxAnnual / 12;
    const monthlyInsurance = property.insuranceAnnual / 12;

    return DOWN_PAYMENT_SCENARIOS.map((downInfo) => {
        const downPaymentPercent = downInfo;
        const downPaymentAmount = property.purchasePrice * (downPaymentPercent / 100);
        const loanAmount = property.purchasePrice - downPaymentAmount;

        // 1. Monthly Housing Payment
        const monthlyPI = calculateMonthlyPI(
            loanAmount,
            property.interestRate,
            property.loanTermYears
        );
        const monthlyPMI = calculateMonthlyPMI(loanAmount, downPaymentPercent);
        const totalHousingPayment = monthlyPI + monthlyPMI + monthlyPropertyTax + monthlyInsurance;

        // 2. Affordability Ratios
        const { frontEnd, backEnd } = calculateDTIs(
            totalHousingPayment,
            otherMonthlyDebt,
            grossMonthlyIncome
        );

        // 3. Budget Impact
        // Total Fixed = Housing + Other Debt + Other Fixed + Utilities
        const totalFixedMonthlyCosts =
            totalHousingPayment +
            otherMonthlyDebt +
            otherFixedMonthlyExpenses +
            estimatedUtilities;

        const freeCashFlow = netMonthlyIncome - totalFixedMonthlyCosts;

        // 4. Cash Needed at Close
        // Closing Costs is % of Purchase Price usually
        const closingCostsAmount = property.purchasePrice * (property.closingCostsPercent / 100);
        const cashToClose = downPaymentAmount + closingCostsAmount;
        const savingsAfterClose = currentLiquidSavings - cashToClose;

        // 5. Total Loan Costs
        const numberOfPayments = property.loanTermYears * 12;
        const totalInterestPaid = calculateTotalInterest(monthlyPI, numberOfPayments, loanAmount);

        return {
            scenarioName: `${downPaymentPercent}% Down`,
            downPaymentAmount,
            loanAmount,
            monthlyPrincipalAndInterest: monthlyPI,
            monthlyPMI,
            monthlyTaxesAndInsurance: monthlyPropertyTax + monthlyInsurance,
            totalMonthlyPayment: totalHousingPayment,
            frontEndDTI: frontEnd,
            backEndDTI: backEnd,
            totalFixedMonthlyCosts,
            freeCashFlow,
            cashToClose,
            savingsAfterClose,
            totalInterestPaid,
        };
    });
}
