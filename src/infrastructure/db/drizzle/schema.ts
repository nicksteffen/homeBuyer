import { int, sqliteTable, text, real } from "drizzle-orm/sqlite-core";

export const userProfiles = sqliteTable("user_profiles", {
    userId: text("user_id").primaryKey(), // Linked to Auth Provider ID
    grossAnnualIncome: real("gross_annual_income").notNull(),
    netPercentOfGross: real("net_percent_of_gross").notNull(), // 0-1
    otherMonthlyDebt: real("other_monthly_debt").notNull().default(0),
    otherFixedMonthlyExpenses: real("other_fixed_monthly_expenses").notNull().default(0),
    estimatedUtilities: real("estimated_utilities").notNull().default(0),
    currentLiquidSavings: real("current_liquid_savings").notNull().default(0),
    updatedAt: int("updated_at", { mode: "timestamp" }).$onUpdate(() => new Date()),
});
