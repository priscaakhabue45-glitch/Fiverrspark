"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { type GigFormData } from "@/lib/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

type Tier = 'basicTier' | 'standardTier' | 'premiumTier';

interface StepPricingProps {
    allFeatures: { id: string; name: string }[];
}

const tierNames = {
    basicTier: 'Basic',
    standardTier: 'Standard',
    premiumTier: 'Premium',
};

const PricingTierCard = ({ tier, allFeatures }: { tier: Tier; allFeatures: { id: string; name: string }[] }) => {
    const { control } = useFormContext<GigFormData>();
    const { fields } = useFieldArray({
        control,
        name: `${tier}.features`,
    });

    return (
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle>{tierNames[tier]}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-grow">
                <FormField
                    control={control}
                    name={`${tier}.description`}
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Textarea {...field} placeholder={`e.g., 1 initial concept included`} rows={3} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <div className="grid grid-cols-2 gap-4">
                     <FormField
                        control={control}
                        name={`${tier}.deliveryTime`}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Delivery Time</FormLabel>
                                <FormControl><Input type="number" {...field} placeholder="e.g., 3" /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={control}
                        name={`${tier}.revisions`}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Revisions</FormLabel>
                                <FormControl><Input type="number" {...field} placeholder="e.g., 1" /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>
                <div className="space-y-2">
                    <FormLabel>Features</FormLabel>
                    {fields.map((field, index) => (
                        <FormField
                            key={field.id}
                            control={control}
                            name={`${tier}.features.${index}.included`}
                            render={({ field: checkboxField }) => (
                                <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-3">
                                    <FormControl>
                                        <Checkbox
                                            checked={checkboxField.value}
                                            onCheckedChange={checkboxField.onChange}
                                        />
                                    </FormControl>
                                    <FormLabel className="font-normal text-sm">{allFeatures.find(f => f.id === fields[index].id)?.name}</FormLabel>
                                </FormItem>
                            )}
                        />
                    ))}
                </div>
            </CardContent>
            <CardHeader>
                 <FormField
                    control={control}
                    name={`${tier}.price`}
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Price</FormLabel>
                             <div className="relative">
                                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted-foreground">$</span>
                                <FormControl><Input className="pl-6" type="number" {...field} placeholder="50" /></FormControl>
                            </div>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </CardHeader>
        </Card>
    );
};

export default function StepPricing({ allFeatures }: StepPricingProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Scope & Pricing</CardTitle>
                <CardDescription>Set up your service packages.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-3 gap-6">
                <PricingTierCard tier="basicTier" allFeatures={allFeatures} />
                <PricingTierCard tier="standardTier" allFeatures={allFeatures} />
                <PricingTierCard tier="premiumTier" allFeatures={allFeatures} />
            </CardContent>
        </Card>
    );
}
