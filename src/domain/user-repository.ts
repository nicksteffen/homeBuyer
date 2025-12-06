export interface UserProfile {
    userId: string;
    grossAnnualIncome: number;
    netPercentOfGross: number;
    otherMonthlyDebt: number;
    otherFixedMonthlyExpenses: number;
    estimatedUtilities: number;
    currentLiquidSavings: number;
}

export interface UserRepository {
    getUserProfile(userId: string): Promise<UserProfile | null>;
    saveUserProfile(profile: UserProfile): Promise<void>;
}
