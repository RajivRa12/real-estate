import { notifyOwner } from "./notify.server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { SellerInput } from "./seller";

export async function saveSellerRequest(data: SellerInput): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("seller_requests").insert({
    id,
    full_name: data.fullName,
    phone: data.phone,
    email: data.email,
    property_type: data.propertyType,
    location: data.location,
    area: data.area,
    expected_price: data.expectedPrice,
    message: data.message,
    source_page: data.sourcePage,
  });
  if (error) {
    console.error("seller request insert failed", error.message);
    return { ok: false };
  }
  if (data.company) return { ok: true }; // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "New property to sell, sent from the website",
      text: [
        `Owner: ${data.fullName}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email || "(not given)"}`,
        `Property type: ${data.propertyType}`,
        `Location: ${data.location}`,
        `Size: ${data.area}`,
        `Expected price: ${data.expectedPrice}`,
        `Sent from: ${data.sourcePage || "website"}`,
        "",
        data.message || "(no further details)",
      ].join("\n"),
      ...(data.email ? { replyTo: data.email } : {}),
    },
    { idempotencyKey: `seller-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
