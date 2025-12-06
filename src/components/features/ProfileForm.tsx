"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { saveUserProfileAction } from "@/application/user-profile-actions";
import { UserProfile } from "@/domain/user-repository";
import { useState } from "react";

const profileSchema = z.object({
    grossAnnualIncome: z.coerce.number().min(1, "Income is required"),
    netPercentOfGross: z.coerce.number().min(0.1).max(1.0).default(0.7),
    otherMonthlyDebt: z.coerce.number().min(0),
    otherFixedMonthlyExpenses: z.coerce.number().min(0),
    estimatedUtilities: z.coerce.number().min(0),
    currentLiquidSavings: z.coerce.number().min(0),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

interface ProfileFormProps {
    initialData?: UserProfile | null;
    onSuccess: (data: UserProfile) => void;
}

export function ProfileForm({ initialData, onSuccess }: ProfileFormProps) {
    const [loading, setLoading] = useState(false);

    const form = useForm<ProfileFormValues>({
        resolver: zodResolver(profileSchema) as any,
        defaultValues: {
            grossAnnualIncome: initialData?.grossAnnualIncome || 0,
            netPercentOfGross: initialData?.netPercentOfGross || 0.7,
            otherMonthlyDebt: initialData?.otherMonthlyDebt || 0,
            otherFixedMonthlyExpenses: initialData?.otherFixedMonthlyExpenses || 0,
            estimatedUtilities: initialData?.estimatedUtilities || 0,
            currentLiquidSavings: initialData?.currentLiquidSavings || 0,
        },
    });

    async function onSubmit(data: ProfileFormValues) {
        setLoading(true);
        try {
            await saveUserProfileAction(data);
            // We need to return the full profile including userId (which the server knows, but we can just mock or refetch)
            // For the immediate parent state, we merge what we know.
            onSuccess({
                ...data,
                userId: initialData?.userId || "loaded_on_refresh", // Parent will refresh or handle this
            });
        } catch (error) {
            console.error(error);
            alert("Failed to save profile");
        } finally {
            setLoading(false);
        }
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="grossAnnualIncome"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Gross Annual Income ($)</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="100000" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="netPercentOfGross"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Net Income % (0.1 - 1.0)</FormLabel>
                                <FormControl>
                                    <Input type="number" step="0.01" placeholder="0.7" {...field} />
                                </FormControl>
                                <FormDescription>Estimated take-home pay ratio.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="otherMonthlyDebt"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Monthly Debt (Loans, Car, etc) ($)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="otherFixedMonthlyExpenses"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Other Fixed Expenses (Childcare, etc) ($)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="estimatedUtilities"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Estimated Monthly Utilities ($)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="currentLiquidSavings"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Current Liquid Savings ($)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormDescription>Cash available for down payment & closing.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <Button type="submit" disabled={loading}>
                    {loading ? "Saving..." : "Save Profile & Next"}
                </Button>
            </form>
        </Form>
    );
}
