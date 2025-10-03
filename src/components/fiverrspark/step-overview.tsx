"use client";

import { useFormContext } from "react-hook-form";
import { type GigFormData } from "@/lib/schema";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Loader2, Wand2, X } from "lucide-react";
import { generateTitleAction, suggestTagsAction } from "./actions";
import React, { useState, useTransition } from "react";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function StepOverview() {
    const form = useFormContext<GigFormData>();
    const { toast } = useToast();

    const [isTitleLoading, startTitleTransition] = useTransition();
    const [isTagsLoading, startTagsTransition] = useTransition();
    const [currentTag, setCurrentTag] = useState("");

    const handleGenerateTitle = () => {
        const serviceDescription = form.getValues("serviceDescription");
        const currentTags = form.getValues("tags") || [];
        if (!serviceDescription) {
            form.setError("serviceDescription", { type: "manual", message: "Please describe your service first to generate a title." });
            return;
        }
        form.clearErrors("serviceDescription");

        startTitleTransition(async () => {
            const result = await generateTitleAction({ serviceDescription, keywords: currentTags.join(', ') });
            if (result.success && result.title) {
                form.setValue("gigTitle", result.title);
                toast({ title: "Title generated successfully!" });
            } else {
                toast({ title: "Error", description: result.error, variant: "destructive" });
            }
        });
    };
    
    const handleSuggestTags = () => {
        const serviceDescription = form.getValues("serviceDescription");
        const gigTitle = form.getValues("gigTitle");
        if (!serviceDescription && !gigTitle) {
            form.setError("serviceDescription", { type: "manual", message: "Please describe your service or provide a title to suggest tags." });
            return;
        }
        form.clearErrors("serviceDescription");

        startTagsTransition(async () => {
            const result = await suggestTagsAction({ serviceDescription, userInput: gigTitle || '' });
            if (result.success && result.tags) {
                form.setValue("tags", [...new Set([...(form.getValues("tags") || []), ...result.tags])].slice(0, 5));
                toast({ title: "Tags suggested successfully!" });
            } else {
                toast({ title: "Error", description: result.error, variant: "destructive" });
            }
        });
    }

    const handleAddTag = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter' && currentTag) {
            e.preventDefault();
            const currentTags = form.getValues("tags") || [];
            if (currentTags.length < 5 && !currentTags.includes(currentTag.trim())) {
                form.setValue("tags", [...currentTags, currentTag.trim()]);
                setCurrentTag("");
            }
        }
    }

    const handleRemoveTag = (tagToRemove: string) => {
        const currentTags = form.getValues("tags") || [];
        form.setValue("tags", currentTags.filter(tag => tag !== tagToRemove));
    }

    const tags = form.watch("tags") || [];

    return (
        <Card>
            <CardHeader>
                <CardTitle>Gig Overview</CardTitle>
                <CardDescription>Start by telling us about the service you're offering.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
                <FormField
                    control={form.control}
                    name="serviceDescription"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Your Service</FormLabel>
                            <FormControl>
                                <Textarea
                                    {...field}
                                    placeholder="e.g., I design minimalist logos for startups and tech companies..."
                                    rows={5}
                                />
                            </FormControl>
                            <FormDescription>
                                This is the most important field. Be descriptive as it will be used by AI to generate content for you.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="gigTitle"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-lg">Gig Title</FormLabel>
                            <div className="flex gap-2">
                                <FormControl>
                                    <Input {...field} placeholder="I will design a professional minimalist logo" />
                                </FormControl>
                                <Button type="button" onClick={handleGenerateTitle} disabled={isTitleLoading}>
                                    {isTitleLoading ? <Loader2 className="animate-spin" /> : <Wand2 />}
                                    <span className="ml-2 hidden sm:inline">Generate</span>
                                </Button>
                            </div>
                            <FormDescription>An optimized title under 80 characters. Generate one with AI!</FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-lg">Category</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger><SelectValue placeholder="Select a category" /></SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="graphics-design">Graphics & Design</SelectItem>
                                        <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                                        <SelectItem value="writing-translation">Writing & Translation</SelectItem>
                                        <SelectItem value="video-animation">Video & Animation</SelectItem>
                                        <SelectItem value="programming-tech">Programming & Tech</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="subCategory"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-lg">Subcategory</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger><SelectValue placeholder="Select a subcategory" /></SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="logo-design">Logo Design</SelectItem>
                                        <SelectItem value="branding">Brand Style Guides</SelectItem>
                                        <SelectItem value="website-design">Website Design</SelectItem>
                                        <SelectItem value="social-media-design">Social Media Design</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                </div>

                <FormItem>
                    <FormLabel className="text-lg">Keyword Tags</FormLabel>
                    <div className="flex gap-2">
                        <FormControl>
                            <Input 
                                value={currentTag}
                                onChange={(e) => setCurrentTag(e.target.value)}
                                onKeyDown={handleAddTag}
                                placeholder={tags.length < 5 ? "Add a tag and press Enter" : "Maximum 5 tags"}
                                disabled={tags.length >= 5}
                            />
                        </FormControl>
                        <Button type="button" onClick={handleSuggestTags} disabled={isTagsLoading}>
                            {isTagsLoading ? <Loader2 className="animate-spin" /> : <Wand2 />}
                            <span className="ml-2 hidden sm:inline">Suggest</span>
                        </Button>
                    </div>
                    <FormDescription>Tags help buyers find your gig. Add up to 5.</FormDescription>
                    <div className="flex flex-wrap gap-2 pt-2">
                        {tags.map((tag) => (
                            <Badge key={tag} variant="secondary" className="font-code text-sm">
                                {tag}
                                <button type="button" onClick={() => handleRemoveTag(tag)} className="ml-2 rounded-full p-0.5 hover:bg-destructive/20">
                                    <X className="h-3 w-3" />
                                </button>
                            </Badge>
                        ))}
                    </div>
                </FormItem>
            </CardContent>
        </Card>
    );
}
