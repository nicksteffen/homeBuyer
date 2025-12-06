// Domain entities for Calculation
export interface LoanScenario {
    downPaymentPercent: number; // e.g. 0.20
    interestRate: number; // annual % e.g. 6.5
    loanTermYears: number; // e.g. 30
    purchasePrice: number;
    propertyTaxAnnual: number;
    insuranceAnnual: number;
    closingCostsPercent: number; // e.g. 0.03
    targetCushionMonths: number; // e.g. 6
}

export interface ScenarioResult {
    scenarioName: string; // "20% Down"
    downPaymentAmount: number;
    loanAmount: number;
    monthlyPrincipalAndInterest: number;
    monthlyPMI: number;
    monthlyTaxesAndInsurance: number;
    totalMonthlyPayment: number;
    frontEndDTI: number;
    backEndDTI: number;
    totalFixedMonthlyCosts: number; // Housing + Debt + Utilities + Other Fixed
    freeCashFlow: number; // Net Monthly Income - Total Fixed
    cashToClose: number;
    savingsAfterClose: number;
    totalInterestPaid: number;
}
