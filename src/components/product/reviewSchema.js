import { z } from "zod";

export const reviewSchema = z.object({
  rating: z.coerce.number().int().min(1, "Choose a star rating.").max(5),
  name: z.string().trim().min(2, "Please enter your name."),
  comment: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about your experience.")
    .max(1000, "Your review must be 1,000 characters or fewer."),
});
