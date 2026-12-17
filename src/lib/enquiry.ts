import { z } from "zod";

export const interestOptions = ["Buying", "Selling", "Renting", "Investment"] as const;

export const propertyTypeOptions = [
  "Luxury Villa",
  "Residential Apartment",
  "Commercial Property",
  "Independent House",
  "Residential Plot",
  "Investment Property",
] as const;

export const budgetOptions = [
  "Under ₹1 Cr",
  "₹1 Cr – ₹3 Cr",
  "₹3 Cr – ₹7 Cr",
  "₹7 Cr – ₹15 Cr",
  "Above ₹15 Cr",
] as const;

/** A phone number is valid with 10 to 15 digits; spaces, dashes, brackets and a leading + are allowed. */
export function isValidPhone(value: string) {
  if (!/^\+?[\d\s\-()]+$/.test(value.trim())) return false;
  const digits = value.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name")
    .max(100, "Name is too long"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .max(25, "Phone number is too long")
    .refine(isValidPhone, "Enter a valid phone number with 10 to 15 digits"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .max(200, "Email is too long")
    .email("Enter a valid email address"),
  interest: z.string().refine((v) => interestOptions.some((o) => o === v), {
    message: "Please choose what you are interested in",
  }),
  propertyType: z.string().refine((v) => propertyTypeOptions.some((o) => o === v), {
    message: "Please choose a property type",
  }),
  preferredLocation: z
    .string()
    .trim()
    .min(2, "Please enter a preferred location")
    .max(120, "Location is too long"),
  budgetRange: z.string().refine((v) => budgetOptions.some((o) => o === v), {
    message: "Please choose a budget range",
  }),
  message: z.string().trim().max(2000, "Message is too long"),
  sourcePage: z.string().max(200),
  // Hidden field a person leaves empty.
  company: z.string().max(200),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
