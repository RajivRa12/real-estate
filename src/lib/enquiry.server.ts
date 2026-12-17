import { notifyOwner } from "./notify.server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import type { EnquiryInput } from "./enquiry";

export async function saveEnquiry(data: EnquiryInput): Promise<{ ok: boolean }> {
  const id = crypto.randomUUID();
  const { error } = await supabaseAdmin.from("enquiries").insert({
    id,
    full_name: data.fullName,
    phone: data.phone,
    email: data.email,
    interest: data.interest,
    property_type: data.propertyType,
    preferred_location: data.preferredLocation,
    budget_range: data.budgetRange,
    message: data.message,
    source_page: data.sourcePage,
  });
  if (error) {
    console.error("enquiry insert failed", error.message);
    return { ok: false };
  }
  if (data.company) return { ok: true }; // a bot: stored, not emailed

  const result = await notifyOwner(
    {
      subject: "New property enquiry from the website",
      text: [
        `Name: ${data.fullName}`,
        `Phone: ${data.phone}`,
        `Email: ${data.email}`,
        `Interested in: ${data.interest}`,
        `Property type: ${data.propertyType}`,
        `Preferred location: ${data.preferredLocation}`,
        `Budget: ${data.budgetRange}`,
        `Sent from: ${data.sourcePage || "website"}`,
        "",
        data.message || "(no message)",
      ].join("\n"),
      replyTo: data.email,
    },
    { idempotencyKey: `enquiry-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
  return { ok: true };
}
