import { z } from "zod";

const emailSchema = z.string().trim().email("Enter a valid email address.").max(254);
const phoneSchema = z
  .string()
  .trim()
  .max(40, "Phone numbers must be 40 characters or fewer.")
  .regex(/^[0-9+(). -]*$/, "Use numbers and standard phone punctuation only.")
  .optional()
  .default("");
const selectedJourneysSchema = z.array(z.string().trim().min(1).max(120)).max(42).default([]);
const websiteSchema = z.string().max(200).default("");

const isoDateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a valid date.")
  .refine((value) => {
    const parsed = new Date(`${value}T00:00:00.000Z`);
    return Number.isFinite(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
  }, "Choose a valid date.");

const dateRangeSchema = z
  .object({
    startDate: isoDateSchema.optional(),
    endDate: isoDateSchema.optional(),
    flexible: z.boolean().default(false),
  })
  .superRefine((value, context) => {
    if (value.flexible && (value.startDate || value.endDate)) {
      context.addIssue({ code: "custom", path: ["flexible"], message: "Choose dates or mark them flexible, not both." });
      return;
    }
    if (Boolean(value.startDate) !== Boolean(value.endDate)) {
      context.addIssue({ code: "custom", path: ["endDate"], message: "Choose both a first and last day." });
    }
    if (value.startDate && value.endDate && value.endDate < value.startDate) {
      context.addIssue({ code: "custom", path: ["endDate"], message: "The last day must be on or after the first day." });
    }
  });

const tripAnswersSchema = z.object({
  tripType: z
    .enum([
      "Custom private journey",
      "Join a small-group set departure",
      "Destination day trip (a day or two)",
      "B2B / travel-agent partnership",
      "I'm not sure yet",
    ])
    .optional(),
  states: z
    .array(z.enum(["Assam", "Meghalaya", "Nagaland", "Arunachal", "Not sure, guide me"]))
    .max(5)
    .default([]),
  partySize: z.number().int().min(1).max(100).optional(),
  dates: dateRangeSchema.optional(),
  interests: z
    .array(
      z.enum([
        "Wildlife & birding",
        "Culture & heritage",
        "Trekking & outdoors",
        "Food",
        "Slow & restorative",
        "Festivals",
      ]),
    )
    .max(6)
    .default([]),
  budget: z
    .enum([
      "Under $1,500 / ₹1.25L",
      "$1,500–2,500 / ₹1.25–2L",
      "$2,500–4,000 / ₹2–3.3L",
      "$4,000+ / ₹3.3L+",
      "Prefer not to say",
    ])
    .optional(),
  country: z.string().trim().max(100).default(""),
  message: z.string().trim().max(2000).default(""),
});

export const travelEnquirySchema = z.discriminatedUnion("requestType", [
  z.object({
    requestType: z.literal("trip_planning"),
    name: z.string().trim().min(1, "Enter your name.").max(100),
    email: emailSchema,
    phone: phoneSchema,
    answers: tripAnswersSchema.default(() => ({ states: [], interests: [], country: "", message: "" })),
    selectedJourneys: selectedJourneysSchema,
    contactConsent: z.literal(true, "Please confirm you would like Northnest to contact you."),
    website: websiteSchema,
  }),
  z.object({
    requestType: z.literal("planning_guide"),
    name: z.string().trim().max(100).default(""),
    email: emailSchema,
    phone: phoneSchema,
    answers: z.object({}).default({}),
    selectedJourneys: selectedJourneysSchema,
    website: websiteSchema,
  }),
]);

export type TravelEnquiryInput = z.input<typeof travelEnquirySchema>;
export type TravelEnquiry = z.output<typeof travelEnquirySchema>;
export type TripAnswers = z.output<typeof tripAnswersSchema>;
