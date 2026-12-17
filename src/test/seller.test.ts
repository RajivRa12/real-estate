import { describe, expect, it } from "vitest";
import { sellerSchema } from "@/lib/seller";

const valid = {
  fullName: "Ramesh Gowda",
  phone: "+91 98450 12345",
  email: "",
  propertyType: "Independent House",
  location: "Jayanagar",
  area: "2,400 sq ft",
  expectedPrice: "₹3.5 Cr",
  message: "",
  sourcePage: "/sell",
  company: "",
};

describe("seller form rules", () => {
  it("accepts a complete request without an email address", () => {
    expect(sellerSchema.safeParse(valid).success).toBe(true);
  });

  it("requires name, phone, property type, location, size and expected price", () => {
    for (const key of [
      "fullName",
      "phone",
      "propertyType",
      "location",
      "area",
      "expectedPrice",
    ] as const) {
      expect(sellerSchema.safeParse({ ...valid, [key]: "" }).success, key).toBe(false);
    }
  });

  it("rejects an email address that is given but malformed", () => {
    expect(sellerSchema.safeParse({ ...valid, email: "ramesh@" }).success).toBe(false);
    expect(sellerSchema.safeParse({ ...valid, email: "ramesh@example.com" }).success).toBe(true);
  });
});
