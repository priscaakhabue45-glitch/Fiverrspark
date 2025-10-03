"use client";

import { useFormContext } from "react-hook-form";
import { type GigFormData } from "@/lib/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Wand2 } from "lucide-react";
import React, { useState, useTransition } from "react";
import { useToast } from "@/hooks/use-toast";
import { createDescriptionAction } from "./actions";

export default function StepDescription() {
    const form = useFormContext<GigFormData>();
    const { toast } = useToast();
    const [isGenerating, startTransition] = useTransition();
    const [open, setOpen] = useState(false);

    const [usp, setUsp] = useState("");
    const [audience, setAudience] = useState("");
    const [cta, setCta] = useState("Contact me today!");

    const handleGenerateDescription = () => {
        const serviceDescription = form.getValues("serviceDescription");
        if (!serviceDescription) {
            toast({ title: "Service Description Needed", description: "Please go back to the 'Overview' step and describe your service first.", variant: "destructive" });
            return;
        }

        startTransition(async () => {
            const result = await createDescriptionAction({
                serviceDescription,
                targetAudience: audience,
                uniqueSellingPoints: usp,
                callToAction: cta,
            });

            if (result.success && result.description) {
                form.setValue("gigDescription", result.description);
                toast({ title: "Description generated successfully!" });
                setOpen(false);
            } else {
                toast({ title: "Error", description: result.error, variant: "destructive" });
            }
        });
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Description</CardTitle>
                <CardDescription>Tell your potential buyers about your service in detail.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button variant="outline" className="w-full sm:w-auto">
                            <Wand2 className="mr-2" />
                            Generate with AI
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Generate Description</DialogTitle>
                            <DialogDescription>
                                Provide some details and let AI write a compelling description for you.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="audience" className="text-right">Target Audience</Label>
                                <Input id="audience" value={audience} onChange={e => setAudience(e.target.value)} className="col-span-3" placeholder="e.g., startups, authors" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="usp" className="text-right">Unique Selling Points</Label>
                                <Input id="usp" value={usp} onChange={e => setUsp(e.target.value)} className="col-span-3" placeholder="e.g., fast delivery, unlimited revisions" />
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <Label htmlFor="cta" className="text-right">Call to Action</Label>
                                <Input id="cta" value={cta} onChange={e => setCta(e.target.value)} className="col-span-3" />
                            </div>
                        </div>
                        <DialogFooter>
                            <DialogClose asChild><Button variant="ghost">Cancel</Button></DialogClose>
                            <Button type="button" onClick={handleGenerateDescription} disabled={isGenerating}>
                                {isGenerating ? <Loader2 className="animate-spin mr-2" /> : <Wand2 className="mr-2" />}
                                Generate
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>

                <FormField
                    control={form.control}
                    name="gigDescription"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <Textarea
                                    {...field}
                                    placeholder="Welcome to my gig! I specialize in..."
                                    rows={20}
                                    className="text-base"
                                />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
            </CardContent>
        </Card>
    );
}
