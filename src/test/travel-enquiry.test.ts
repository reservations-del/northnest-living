import { describe, expect, it } from "vitest";
import { travelEnquirySchema } from "@/lib/travel-enquiry";

describe("travel enquiry validation", () => {
  it("trims and accepts a complete trip enquiry", () => {
    const result = travelEnquirySchema.safeParse({
      requestType: "trip_planning",
      name: "  A Traveler  ",
      email: "  traveler@example.com  ",
      answers: { tripType: "Custom private journey", partySize: 2, dates: { flexible: true } },
      contactConsent: true,
    });

    expect(result.success).toBe(true);
    if (!result.success) throw result.error;
    expect(result.data.name).toBe("A Traveler");
    expect(result.data.email).toBe("traveler@example.com");
  });

  it("rejects malformed email, overlong notes, and missing trip contact consent", () => {
    const invalidEmail = travelEnquirySchema.safeParse({
      requestType: "planning_guide",
      email: "not-an-email",
    });
    const longNotes = travelEnquirySchema.safeParse({
      requestType: "trip_planning",
      name: "A Traveler",
      email: "traveler@example.com",
      answers: { message: "x".repeat(2001) },
      contactConsent: true,
    });
    const missingConsent = travelEnquirySchema.safeParse({
      requestType: "trip_planning",
      name: "A Traveler",
      email: "traveler@example.com",
    });

    expect(invalidEmail.success).toBe(false);
    expect(longNotes.success).toBe(false);
    expect(missingConsent.success).toBe(false);
  });

  it("accepts guide requests without a name but still requires a valid email", () => {
    const result = travelEnquirySchema.safeParse({
      requestType: "planning_guide",
      email: "reader@example.com",
    });

    expect(result.success).toBe(true);
    if (!result.success) throw result.error;
    expect(result.data.name).toBe("");
    expect(result.data.selectedJourneys).toEqual([]);
  });

  it("rejects incomplete or reversed date ranges", () => {
    const base = {
      requestType: "trip_planning" as const,
      name: "A Traveler",
      email: "traveler@example.com",
      contactConsent: true as const,
    };

    expect(travelEnquirySchema.safeParse({
      ...base,
      answers: { dates: { startDate: "2027-01-15" } },
    }).success).toBe(false);
    expect(travelEnquirySchema.safeParse({
      ...base,
      answers: { dates: { startDate: "2027-01-20", endDate: "2027-01-15" } },
    }).success).toBe(false);
  });
});