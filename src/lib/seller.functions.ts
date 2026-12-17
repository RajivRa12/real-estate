import { createServerFn } from "@tanstack/react-start";
import { sellerSchema } from "./seller";
import { saveSellerRequest } from "./seller.server";

export const submitSellerRequest = createServerFn({ method: "POST" })
  .inputValidator((d) => sellerSchema.parse(d))
  .handler(async ({ data }) => saveSellerRequest(data));
