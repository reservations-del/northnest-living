import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "../components/InfoPage";

export const Route = createFileRoute("/terms")({
  head: () => ({ meta: [
    { title: "Terms of Travel | Northnest" },
    { name: "description", content: "The basics of travelling with Northnest." },
  ] }),
  component: Page,
});

function Page() {
  return (
    <InfoPage
      eyebrow="Good to know"
      title="Terms of Travel"
      intro="These terms summarise how a Northnest journey is planned and confirmed. Your final itinerary and quote will always state the exact inclusions for your trip."
      sections={[
        { heading: "Planning and confirmation", body: "We design your route and quote transparently. Your journey is confirmed once you accept the itinerary and pay the deposit stated in your quote — never a full prepayment to a stranger." },
        { heading: "Permits and safety", body: "We arrange the permits your route needs and plan drives and activities with safety in mind. Some areas and activities depend on weather, road conditions and official permissions, and we may adjust the plan with you if conditions change." },
        { heading: "Pricing", body: "We quote in your currency and accept international cards and bank transfers, with a clear deposit and refund schedule and a named person you can reach." }
      ]}
    />
  );
}
