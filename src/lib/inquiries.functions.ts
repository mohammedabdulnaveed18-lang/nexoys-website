import { createServerFn } from "@tanstack/react-start";
import {
  careerInquirySchema,
  digitalInquirySchema,
  inquiryReference,
  type InquiryResult,
} from "@/lib/inquiries";

const FAIL = "We couldn't send your request right now. Please try again, or email us directly.";

async function sendEmailNotification(subject: string, payload: Record<string, unknown>) {
  const accessKey = process.env["WEB3FORMS_ACCESS_KEY"];
  if (!accessKey) return;

  try {
    await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        subject,
        from_name: "Nexoys Website",
        ...payload,
      }),
    });
  } catch (err) {
    console.error("Web3Forms email notification failed:", err);
  }
}

export const submitDigitalInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => digitalInquirySchema.parse(input))
  .handler(async ({ data }): Promise<InquiryResult> => {
    // Silently accept bot submissions without storing them.
    if (data.website) return { ok: true, reference: "CS-D-RECEIVED" };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("digital_inquiries")
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        company: data.company || null,
        service: data.service,
        budget: data.budget,
        timeline: data.timeline || null,
        details: data.details,
      })
      .select("id")
      .single();
    if (error || !row) {
      console.error("digital inquiry insert failed", error?.message);
      return { ok: false, error: FAIL };
    }

    const ref = inquiryReference("D", row.id);
    await sendEmailNotification(`New Digital Solutions Inquiry (${ref}) - ${data.name}`, {
      Reference: ref,
      Name: data.name,
      Email: data.email,
      Phone: data.phone,
      Company: data.company || "N/A",
      Service: data.service,
      Budget: data.budget,
      Timeline: data.timeline || "N/A",
      Details: data.details,
    });

    return { ok: true, reference: ref };
  });

export const submitCareerInquiry = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => careerInquirySchema.parse(input))
  .handler(async ({ data }): Promise<InquiryResult> => {
    if (data.website) return { ok: true, reference: "CS-C-RECEIVED" };
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin
      .from("career_inquiries")
      .insert({
        name: data.name,
        email: data.email,
        phone: data.phone,
        current_job_role: data.currentRole,
        target_job_role: data.targetRole,
        experience: data.experience,
        service: data.service,
        target_country: data.targetCountry,
        details: data.details || null,
      })
      .select("id")
      .single();
    if (error || !row) {
      console.error("career inquiry insert failed", error?.message);
      return { ok: false, error: FAIL };
    }

    const ref = inquiryReference("C", row.id);
    await sendEmailNotification(`New Career Solutions Inquiry (${ref}) - ${data.name}`, {
      Reference: ref,
      Name: data.name,
      Email: data.email,
      Phone: data.phone,
      Current_Role: data.currentRole,
      Target_Role: data.targetRole,
      Experience: data.experience,
      Service: data.service,
      Target_Country: data.targetCountry,
      Details: data.details || "N/A",
    });

    return { ok: true, reference: ref };
  });