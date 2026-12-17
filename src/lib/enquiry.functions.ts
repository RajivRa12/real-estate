import { createServerFn } from "@tanstack/react-start";
import { enquirySchema } from "./enquiry";
import { saveEnquiry } from "./enquiry.server";

export const submitEnquiry = createServerFn({ method: "POST" })
  .inputValidator((d) => enquirySchema.parse(d))
  .handler(async ({ data }) => saveEnquiry(data));
