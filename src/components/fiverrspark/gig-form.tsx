"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { gigFormSchema, type GigFormData } from "@/lib/schema";
import { Form } from "@/components/ui/form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import StepOverview from "./step-overview";
import StepPricing from "./step-pricing";
import StepDescription from "./step-description";
import StepGallery from "./step-gallery";
import StepPublish from "./step-publish";

const allFeatures = [
    { id: "source-file", name: "Source file" },
    { id: "logo-transparency", name: "Logo transparency" },
    { id: "high-resolution", name: "High-resolution file" },
    { id: "3d-mockup", name: "3D mockup" },
    { id: "stationary-designs", name: "Stationary designs" },
    { id: "social-media-kit", name: "Social media kit" },
    { id: "vector-file", name: "Vector file" },
];

export default function GigForm() {
  const form = useForm<GigFormData>({
    resolver: zodResolver(gigFormSchema),
    defaultValues: {
      serviceDescription: "",
      gigTitle: "",
      category: "",
      subCategory: "",
      tags: [],
      basicTier: { 
        title: "Basic", 
        description: "",
        price: 25, 
        deliveryTime: 3,
        revisions: 1,
        features: allFeatures.map(f => ({...f, included: false})) 
      },
      standardTier: { 
        title: "Standard", 
        description: "",
        price: 75,
        deliveryTime: 2,
        revisions: 3,
        features: allFeatures.map(f => ({...f, included: f.id === 'high-resolution'}))
      },
      premiumTier: { 
        title: "Premium", 
        description: "",
        price: 150,
        deliveryTime: 1,
        revisions: 5,
        features: allFeatures.map(f => ({...f, included: true}))
      },
      gigDescription: "",
      thumbnailStyle: "",
      thumbnailPrompt: "",
      thumbnailUrl: undefined,
    },
    mode: "onBlur",
  });

  const onSubmit = (data: GigFormData) => {
    // This will be handled in the publish step
    console.log("Form Submitted", data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5 mb-8 sticky top-[65px] z-10 bg-background/90 backdrop-blur-sm">
            <TabsTrigger value="overview">1. Overview</TabsTrigger>
            <TabsTrigger value="pricing">2. Pricing</TabsTrigger>
            <TabsTrigger value="description">3. Description</TabsTrigger>
            <TabsTrigger value="gallery">4. Gallery</TabsTrigger>
            <TabsTrigger value="publish">5. Publish</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview">
            <StepOverview />
          </TabsContent>
          <TabsContent value="pricing">
            <StepPricing allFeatures={allFeatures} />
          </TabsContent>
          <TabsContent value="description">
            <StepDescription />
          </TabsContent>
          <TabsContent value="gallery">
            <StepGallery />
          </TabsContent>
          <TabsContent value="publish">
            <StepPublish />
          </TabsContent>
        </Tabs>
      </form>
    </Form>
  );
}
