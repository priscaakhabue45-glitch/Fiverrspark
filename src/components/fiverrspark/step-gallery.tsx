"use client";

import React, { useState, useTransition } from "react";
import Image from "next/image";
import { useFormContext } from "react-hook-form";
import { type GigFormData } from "@/lib/schema";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { generateThumbnailPromptAction } from "./actions";
import { Image as ImageIcon, Loader2, Wand2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function StepGallery() {
    const form = useFormContext<GigFormData>();
    const { toast } = useToast();
    const [isPromptLoading, startPromptTransition] = useTransition();
    const [isImageLoading, setIsImageLoading] = useState(false);

    const gigThumbnail = PlaceHolderImages.find(p => p.id === 'gig-thumbnail');
    const [imageSrc, setImageSrc] = useState<string | null>(null);

    const handleGeneratePrompt = () => {
        const serviceDescription = form.getValues("serviceDescription");
        const stylePreferences = form.getValues("thumbnailStyle") || '';
        if (!serviceDescription) {
            toast({ title: "Service Description Needed", description: "Please describe your service in the 'Overview' step first.", variant: "destructive" });
            return;
        }

        startPromptTransition(async () => {
            const result = await generateThumbnailPromptAction({ serviceDescription, stylePreferences });
            if (result.success && result.prompt) {
                form.setValue("thumbnailPrompt", result.prompt);
                toast({ title: "Thumbnail prompt generated!" });
            } else {
                toast({ title: "Error", description: result.error, variant: "destructive" });
            }
        });
    };

    const handleGenerateImage = () => {
        if (!form.getValues("thumbnailPrompt")) {
            toast({ title: "Prompt Needed", description: "Please generate a prompt first.", variant: "destructive" });
            return;
        }
        setIsImageLoading(true);
        // Simulate image generation
        setTimeout(() => {
            if (gigThumbnail) {
                const newImageSrc = `${gigThumbnail.imageUrl}&t=${new Date().getTime()}`;
                setImageSrc(newImageSrc);
                form.setValue("thumbnailUrl", newImageSrc);
            }
            setIsImageLoading(false);
            toast({ title: "Image generated successfully!" });
        }, 2000);
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle>Gig Gallery</CardTitle>
                <CardDescription>Create a stunning thumbnail to attract buyers.</CardDescription>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-8">
                <div className="space-y-6">
                    <FormField
                        control={form.control}
                        name="thumbnailStyle"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-lg">Style Preferences</FormLabel>
                                <FormControl>
                                    <Textarea {...field} placeholder="e.g., minimalist, vibrant, professional, abstract, include a human character" rows={3} />
                                </FormControl>
                                <FormDescription>Describe the visual style you want for your thumbnail.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="thumbnailPrompt"
                        render={({ field }) => (
                            <FormItem>
                                <div className="flex justify-between items-center">
                                    <FormLabel className="text-lg">Image Prompt</FormLabel>
                                    <Button type="button" size="sm" variant="outline" onClick={handleGeneratePrompt} disabled={isPromptLoading}>
                                        {isPromptLoading ? <Loader2 className="animate-spin mr-2" /> : <Wand2 className="mr-2 h-4 w-4" />}
                                        Generate Prompt
                                    </Button>
                                </div>
                                <FormControl>
                                    <Textarea {...field} placeholder="Your generated prompt will appear here..." rows={5} className="font-code" />
                                </FormControl>
                                <FormDescription>This prompt will be used to generate your image.</FormDescription>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <Button type="button" size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleGenerateImage} disabled={isImageLoading}>
                        {isImageLoading ? <Loader2 className="animate-spin mr-2" /> : <ImageIcon className="mr-2" />}
                        Generate Thumbnail Image
                    </Button>
                </div>
                <div className="flex items-center justify-center border-2 border-dashed rounded-lg p-4 aspect-video">
                    {isImageLoading ? (
                        <Skeleton className="w-full h-full" />
                    ) : imageSrc ? (
                        <Image
                            src={imageSrc}
                            alt="Generated gig thumbnail"
                            width={1280}
                            height={769}
                            className="rounded-md object-cover"
                            data-ai-hint={gigThumbnail?.imageHint}
                        />
                    ) : (
                        <div className="text-center text-muted-foreground">
                            <ImageIcon className="mx-auto h-12 w-12" />
                            <p>Your generated image will appear here</p>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
