import { z } from "zod";

const featureSchema = z.object({
  id: z.string(),
  name: z.string(),
  included: z.boolean(),
});

export const gigFormSchema = z.object({
  serviceDescription: z.string().min(10, "Please describe your service in more detail."),
  gigTitle: z.string().max(80, "Title must be 80 characters or less.").optional().default(""),
  category: z.string().optional().default(""),
  subCategory: z.string().optional().default(""),
  tags: z.array(z.string()).max(5, "You can add up to 5 tags.").optional(),
  
  basicTier: z.object({
    title: z.string().default("Basic"),
    description: z.string().optional().default(""),
    deliveryTime: z.coerce.number().positive().optional(),
    revisions: z.coerce.number().nonnegative().optional(),
    price: z.coerce.number().min(5, "Price must be at least $5.").optional(),
    features: z.array(featureSchema).optional(),
  }).default({ title: "Basic", price: 5, features: [] }),
  standardTier: z.object({
    title: z.string().default("Standard"),
    description: z.string().optional().default(""),
    deliveryTime: z.coerce.number().positive().optional(),
    revisions: z.coerce.number().nonnegative().optional(),
    price: z.coerce.number().min(5).optional(),
    features: z.array(featureSchema).optional(),
  }).default({ title: "Standard", price: 25, features: [] }),
  premiumTier: z.object({
    title: z.string().default("Premium"),
    description: z.string().optional().default(""),
    deliveryTime: z.coerce.number().positive().optional(),
    revisions: z.coerce.number().nonnegative().optional(),
    price: z.coerce.number().min(5).optional(),
    features: z.array(featureSchema).optional(),
  }).default({ title: "Premium", price: 50, features: [] }),

  gigDescription: z.string().optional().default(""),
  
  thumbnailStyle: z.string().optional().default(""),
  thumbnailPrompt: z.string().optional().default(""),
  thumbnailUrl: z.string().url().optional(),
});

export type GigFormData = z.infer<typeof gigFormSchema>;
