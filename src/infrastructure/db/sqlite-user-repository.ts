import { db } from "./client";
import { userProfiles } from "./drizzle/schema";
import { eq } from "drizzle-orm";
import { UserProfile, UserRepository } from "@/domain/user-repository";

export class SqliteUserRepository implements UserRepository {
    async getUserProfile(userId: string): Promise<UserProfile | null> {
        const result = await db.select().from(userProfiles).where(eq(userProfiles.userId, userId)).get();

        if (!result) return null;

        return {
            userId: result.userId,
            grossAnnualIncome: result.grossAnnualIncome,
            netPercentOfGross: result.netPercentOfGross,
            otherMonthlyDebt: result.otherMonthlyDebt,
            otherFixedMonthlyExpenses: result.otherFixedMonthlyExpenses,
            estimatedUtilities: result.estimatedUtilities,
            currentLiquidSavings: result.currentLiquidSavings,
        };
    }

    async saveUserProfile(profile: UserProfile): Promise<void> {
        await db.insert(userProfiles).values({
            userId: profile.userId,
            grossAnnualIncome: profile.grossAnnualIncome,
            netPercentOfGross: profile.netPercentOfGross,
            otherMonthlyDebt: profile.otherMonthlyDebt,
            otherFixedMonthlyExpenses: profile.otherFixedMonthlyExpenses,
            estimatedUtilities: profile.estimatedUtilities,
            currentLiquidSavings: profile.currentLiquidSavings,
        }).onConflictDoUpdate({
            target: userProfiles.userId,
            set: {
                grossAnnualIncome: profile.grossAnnualIncome,
                netPercentOfGross: profile.netPercentOfGross,
                otherMonthlyDebt: profile.otherMonthlyDebt,
                otherFixedMonthlyExpenses: profile.otherFixedMonthlyExpenses,
                estimatedUtilities: profile.estimatedUtilities,
                currentLiquidSavings: profile.currentLiquidSavings,
                updatedAt: new Date(), // Manually update timestamp just in case
            },
        });
    }
}

export const userRepository = new SqliteUserRepository();
