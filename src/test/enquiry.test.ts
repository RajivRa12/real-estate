import { describe, expect, it } from "vitest";
import { enquirySchema, isValidPhone } from "@/lib/enquiry";

const valid = {
  fullName: "Ananya Rao",
  phone: "+91 98450 12345",
  email: "ananya@example.com",
  interest: "Buying",
  propertyType: "Luxury Villa",
  preferredLocation: "Whitefield",
  budgetRange: "₹7 Cr – ₹15 Cr",
  message: "",
  sourcePage: "/contact",
  company: "",
};

describe("enquiry form rules", () => {
  it("accepts a complete enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("requires name, phone, email, interest, property type, location and budget", () => {
    for (const key of [
      "fullName",
      "phone",
      "email",
      "interest",
      "propertyType",
      "preferredLocation",
      "budgetRange",
    ] as const) {
      expect(enquirySchema.safeParse({ ...valid, [key]: "" }).success, key).toBe(false);
    }
  });

  it("rejects phone numbers that are too short or contain letters", () => {
    expect(isValidPhone("+91 98450 12345")).toBe(true);
    expect(isValidPhone("080-4567-8900")).toBe(true);
    expect(isValidPhone("12345")).toBe(false);
    expect(isValidPhone("98450abcde")).toBe(false);
  });

  it("rejects a malformed email address", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "ananya@" }).success).toBe(false);
  });

  it("only accepts Buying, Selling, Renting or Investment as the interest", () => {
    expect(enquirySchema.safeParse({ ...valid, interest: "Leasing" }).success).toBe(false);
  });
});
