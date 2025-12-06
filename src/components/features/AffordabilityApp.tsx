"use client";

import { useState } from "react";
import { UserProfile } from "@/domain/user-repository";
import { PropertyInput, generateScenarios } from "@/application/calculator/scenario-generator";
import { ScenarioResult } from "@/domain/calculator";
import { ProfileForm } from "./ProfileForm";
import { PropertyForm } from "./PropertyForm";
import { ResultsTable } from "./ResultsTable";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface AffordabilityAppProps {
    initialProfile: UserProfile | null;
}

export function AffordabilityApp({ initialProfile }: AffordabilityAppProps) {
    const [activeTab, setActiveTab] = useState<"profile" | "property" | "results">("profile");
    const [userProfile, setUserProfile] = useState<UserProfile | null>(initialProfile);
    const [scenarios, setScenarios] = useState<ScenarioResult[] | null>(null);
    // Property state is kept in the form, but if we wanted to persist it between tab switches we'd lift it here.
    // For now, PropertyForm handles its own defaults or we could pass them back up.
    // Let's store it to re-populate the form if they go back.
    const [propertyInput, setPropertyInput] = useState<Partial<PropertyInput>>({});

    const handleProfileSuccess = (profile: UserProfile) => {
        setUserProfile(profile);
        // Auto advance to property
        setActiveTab("property");
    };

    const handleCalculate = (input: PropertyInput) => {
        setPropertyInput(input);
        if (!userProfile) {
            alert("Please save your profile first.");
            setActiveTab("profile");
            return;
        }
        const results = generateScenarios(userProfile, input);
        setScenarios(results);
        setActiveTab("results");
    };

    const handleReset = () => {
        setActiveTab("property");
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex flex-col space-y-2 text-center md:text-left">
                <h1 className="text-3xl font-bold tracking-tight">Home Affordability Calculator</h1>
                <p className="text-muted-foreground">
                    Compare 4 down payment scenarios instantly based on your financial profile.
                </p>
            </div>

            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="space-y-4">
                <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="profile">1. Financial Profile</TabsTrigger>
                    <TabsTrigger value="property" disabled={!userProfile}>2. Property Details</TabsTrigger>
                    <TabsTrigger value="results" disabled={!scenarios}>3. Analysis</TabsTrigger>
                </TabsList>

                <TabsContent value="profile">
                    <Card>
                        <CardHeader>
                            <CardTitle>Your Financial Profile</CardTitle>
                            <CardDescription>
                                We use this to calculate your DTI ratios and free cash flow. Saved securely to your account.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ProfileForm initialData={initialProfile} onSuccess={handleProfileSuccess} />
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="property">
                    <Card>
                        <CardHeader>
                            <CardTitle>Target Property</CardTitle>
                            <CardDescription>
                                Enter the details of the home you are looking to buy.
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            <PropertyForm
                                initialData={propertyInput}
                                onCalculate={handleCalculate}
                                onBack={() => setActiveTab("profile")}
                            />
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="results">
                    <div className="flex justify-end mb-4">
                        <Button variant="outline" onClick={handleReset}>Calculate Another Property</Button>
                    </div>
                    {scenarios && <ResultsTable scenarios={scenarios} />}
                </TabsContent>
            </Tabs>
        </div>
    );
}
