import { createServerFn } from "@tanstack/react-start";
import { travelEnquirySchema } from "./travel-enquiry";

export const submitTravelEnquiry = createServerFn({ method: "POST" })
  .inputValidator((data) => travelEnquirySchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const isSpam = data.website.trim().length > 0;
    const answers =
      data.requestType === "trip_planning"
        ? {
            ...data.answers,
            country: data.answers.country,
            message: data.answers.message,
            contactConsent: data.contactConsent,
          }
        : data.answers;

    const { data: saved, error } = await supabaseAdmin
      .from("travel_enquiries")
      .insert({
        request_type: data.requestType,
        name: data.name || null,
        email: data.email,
        phone: data.phone || null,
        answers,
        selected_journeys: data.selectedJourneys,
        is_spam: isSpam,
      })
      .select("id")
      .single();

    if (error || !saved) {
      console.error("[travel-enquiry] Could not save the submission.");
      return { ok: false as const, message: "We couldn't save that request. Please try again." };
    }

    if (isSpam) return { ok: true as const };

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const subject =
      data.requestType === "trip_planning"
        ? "New Northnest trip-planning enquiry"
        : "New Northnest planning-guide request";
    const details = [
      `Request: ${data.requestType === "trip_planning" ? "Trip planning" : "Planning guide"}`,
      `Name: ${data.name || "Not provided"}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone || "Not provided"}`,
      `Selected journeys: ${data.selectedJourneys.join(", ") || "None"}`,
      `Trip details: ${JSON.stringify(answers, null, 2)}`,
    ].join("\n");

    // Enquiry is already saved; an email failure must not fail the submission
    // (otherwise the visitor retries and creates duplicate enquiries).
    try {
      await notifyOwner(
        { subject, text: details, replyTo: data.email },
        { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `travel-enquiry-${saved.id}` },
      );
    } catch (error) {
      console.error("Enquiry saved but owner email failed", error);
    }

    return { ok: true as const };
  });
