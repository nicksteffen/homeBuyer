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
import { PropertyInput } from "@/application/calculator/scenario-generator";

const propertySchema = z.object({
    purchasePrice: z.coerce.number().min(1, "Price is required"),
    interestRate: z.coerce.number().min(0.1).max(20).default(6.5),
    loanTermYears: z.coerce.number().min(5).max(40).default(30),
    propertyTaxAnnual: z.coerce.number().min(0),
    insuranceAnnual: z.coerce.number().min(0),
    closingCostsPercent: z.coerce.number().min(0).max(10).default(3),
    targetCushionMonths: z.coerce.number().min(0).default(3),
});

type PropertyFormValues = z.infer<typeof propertySchema>;

interface PropertyFormProps {
    initialData?: Partial<PropertyInput>;
    onCalculate: (data: PropertyInput) => void;
    onBack: () => void;
}

export function PropertyForm({ initialData, onCalculate, onBack }: PropertyFormProps) {
    const form = useForm<PropertyFormValues>({
        resolver: zodResolver(propertySchema) as any,
        defaultValues: {
            purchasePrice: initialData?.purchasePrice || 500000,
            interestRate: initialData?.interestRate || 6.5,
            loanTermYears: initialData?.loanTermYears || 30,
            propertyTaxAnnual: initialData?.propertyTaxAnnual || 6000,
            insuranceAnnual: initialData?.insuranceAnnual || 1200,
            closingCostsPercent: initialData?.closingCostsPercent || 3,
            targetCushionMonths: initialData?.targetCushionMonths || 3,
        },
    });

    function onSubmit(data: PropertyFormValues) {
        onCalculate(data);
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <FormField
                        control={form.control}
                        name="purchasePrice"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Purchase Price ($)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="interestRate"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Interest Rate (% Annual)</FormLabel>
                                <FormControl>
                                    <Input type="number" step="0.125" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <FormField
                        control={form.control}
                        name="propertyTaxAnnual"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Annual Property Tax ($)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="insuranceAnnual"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Annual Home Insurance ($)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="loanTermYears"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Loan Term (Years)</FormLabel>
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
                        name="closingCostsPercent"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Closing Costs (% of Price)</FormLabel>
                                <FormControl>
                                    <Input type="number" step="0.1" {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="targetCushionMonths"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Target Buffer (Months of Expenses)</FormLabel>
                                <FormControl>
                                    <Input type="number" {...field} />
                                </FormControl>
                                <FormDescription>How much liquid cash you want to keep.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="flex justify-between">
                    <Button type="button" variant="outline" onClick={onBack}>
                        Back to Profile
                    </Button>
                    <Button type="submit">
                        Calculate Affordability
                    </Button>
                </div>
            </form>
        </Form>
    );
}
