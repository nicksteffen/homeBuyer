"use client";

import { ScenarioResult } from "@/domain/calculator";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ResultsTableProps {
    scenarios: ScenarioResult[];
}

export function ResultsTable({ scenarios }: ResultsTableProps) {
    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

    const formatPercent = (val: number) =>
        new Intl.NumberFormat('en-US', { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(val); // DTI is ratio, so 0.43 = 43%

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Affordability Analysis</CardTitle>
                </CardHeader>
                <CardContent className="overflow-x-auto">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-[200px]">Metric</TableHead>
                                {scenarios.map((s) => (
                                    <TableHead key={s.scenarioName} className="text-right min-w-[120px] font-bold">
                                        {s.scenarioName}
                                    </TableHead>
                                ))}
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {/* Cash Section */}
                            <TableRow className="bg-muted/50">
                                <TableCell colSpan={scenarios.length + 1} className="font-semibold text-xs uppercase text-muted-foreground">
                                    Cash Required
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Down Payment</TableCell>
                                {scenarios.map((s) => <TableCell key={s.scenarioName} className="text-right">{formatCurrency(s.downPaymentAmount)}</TableCell>)}
                            </TableRow>
                            <TableRow>
                                <TableCell>Cash To Close</TableCell>
                                {scenarios.map((s) => <TableCell key={s.scenarioName} className="text-right font-medium">{formatCurrency(s.cashToClose)}</TableCell>)}
                            </TableRow>
                            <TableRow>
                                <TableCell>Savings Remaining</TableCell>
                                {scenarios.map((s) => (
                                    <TableCell key={s.scenarioName} className={`text-right ${s.savingsAfterClose < 0 ? 'text-red-600 font-bold' : 'text-green-600'}`}>
                                        {formatCurrency(s.savingsAfterClose)}
                                    </TableCell>
                                ))}
                            </TableRow>

                            {/* Monthly Cost Section */}
                            <TableRow className="bg-muted/50">
                                <TableCell colSpan={scenarios.length + 1} className="font-semibold text-xs uppercase text-muted-foreground">
                                    Monthly Payment
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Principal & Interest</TableCell>
                                {scenarios.map((s) => <TableCell key={s.scenarioName} className="text-right">{formatCurrency(s.monthlyPrincipalAndInterest)}</TableCell>)}
                            </TableRow>
                            <TableRow>
                                <TableCell>PMI</TableCell>
                                {scenarios.map((s) => <TableCell key={s.scenarioName} className="text-right">{formatCurrency(s.monthlyPMI)}</TableCell>)}
                            </TableRow>
                            <TableRow>
                                <TableCell>Taxes & Ins.</TableCell>
                                {scenarios.map((s) => <TableCell key={s.scenarioName} className="text-right">{formatCurrency(s.monthlyTaxesAndInsurance)}</TableCell>)}
                            </TableRow>
                            <TableRow>
                                <TableCell className="font-bold">Total Housing Pmt</TableCell>
                                {scenarios.map((s) => <TableCell key={s.scenarioName} className="text-right font-bold">{formatCurrency(s.totalMonthlyPayment)}</TableCell>)}
                            </TableRow>

                            {/* Ratios Section */}
                            <TableRow className="bg-muted/50">
                                <TableCell colSpan={scenarios.length + 1} className="font-semibold text-xs uppercase text-muted-foreground">
                                    Ratios & Impact
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Front-End DTI</TableCell>
                                {scenarios.map((s) => <TableCell key={s.scenarioName} className="text-right">{formatPercent(s.frontEndDTI)}</TableCell>)}
                            </TableRow>
                            <TableRow>
                                <TableCell>Back-End DTI (Limit 43%)</TableCell>
                                {scenarios.map((s) => (
                                    <TableCell key={s.scenarioName} className={`text-right ${s.backEndDTI > 0.43 ? 'text-red-600 font-bold' : ''}`}>
                                        {formatPercent(s.backEndDTI)}
                                    </TableCell>
                                ))}
                            </TableRow>
                            <TableRow>
                                <TableCell>Free Cash Flow</TableCell>
                                {scenarios.map((s) => <TableCell key={s.scenarioName} className="text-right">{formatCurrency(s.freeCashFlow)}</TableCell>)}
                            </TableRow>

                            {/* Long Term */}
                            <TableRow className="bg-muted/50">
                                <TableCell colSpan={scenarios.length + 1} className="font-semibold text-xs uppercase text-muted-foreground">
                                    Long Term
                                </TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>Total Interest</TableCell>
                                {scenarios.map((s) => <TableCell key={s.scenarioName} className="text-right text-muted-foreground">{formatCurrency(s.totalInterestPaid)}</TableCell>)}
                            </TableRow>

                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            {/* Warnings Summary */}
            <div className="grid grid-cols-1 gap-4">
                {scenarios.some(s => s.savingsAfterClose < 0) && (
                    <div className="bg-red-50 border-l-4 border-red-500 p-4 text-red-700">
                        <p className="font-bold">Warning: Insufficient Cash</p>
                        <p>Some scenarios require more cash to close than you have in liquid savings.</p>
                    </div>
                )}
                {scenarios.some(s => s.backEndDTI > 0.43) && (
                    <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 text-yellow-700">
                        <p className="font-bold">Caution: High Debt-to-Income</p>
                        <p>Back-end DTI exceeds 43% in some scenarios, which may make qualifying difficult.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
