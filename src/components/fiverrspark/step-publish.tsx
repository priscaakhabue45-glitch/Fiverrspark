"use client";

import { useFormContext } from "react-hook-form";
import { type GigFormData } from "@/lib/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Rocket, Save } from "lucide-react";

export default function StepPublish() {
    const form = useFormContext<GigFormData>();
    const { toast } = useToast();

    const handleSave = () => {
        const data = form.getValues();
        console.log("Saving Gig Data:", data);
        toast({
            title: "Gig Saved!",
            description: "Your gig configuration has been saved locally.",
        });
    };

    const gigTitle = form.watch("gigTitle");
    const price = form.watch("standardTier.price");

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
                <Rocket className="mx-auto h-12 w-12 text-primary" />
                <CardTitle className="text-2xl mt-4">You're Almost There!</CardTitle>
                <CardDescription>Review your gig details below. When you're ready, save your configuration.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="border rounded-lg p-4 space-y-2">
                    <h3 className="font-semibold">Gig Summary</h3>
                    <p><span className="font-medium text-muted-foreground">Title:</span> {gigTitle || "Not generated yet"}</p>
                    <p><span className="font-medium text-muted-foreground">Standard Price:</span> ${price || "Not set"}</p>
                </div>
                <div className="text-sm text-center text-muted-foreground p-4 bg-secondary rounded-lg">
                    <strong>Please Note:</strong> This tool generates a gig configuration. You will need to manually copy and paste this information into the gig creation form on Fiverr.
                </div>
                <Button type="button" size="lg" className="w-full" onClick={handleSave}>
                    <Save className="mr-2" />
                    Save Gig Configuration
                </Button>
            </CardContent>
        </Card>
    );
}
