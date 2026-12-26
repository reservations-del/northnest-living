import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "../components/InfoPage";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Northnest | Northnest" },
    { name: "description", content: "Slow, comfortable, community-led journeys in Northeast India." },
  ] }),
  component: Page,
});

function Page() {
  return (
    <InfoPage
      eyebrow="Who we are"
      title="About Northnest"
      intro="Northnest plans journeys across the seven states of Northeast India — permits, safety and logistics handled, local hosts at the centre, and small groups by design."
      sections={[
        { heading: "Our story", body: "Northeast India is stunning, and hard to plan from afar. Northnest exists so you arrive knowing exactly what you are walking into: the permits sorted, the drives realistic, the stays comfortable, and the people of the place at the centre of the journey." },
        { heading: "How we travel", body: "Slow by design. We pin day experiences to exact places, work with local hosts and guides, quote transparently, and keep groups small so the journey stays personal." },
        { heading: "Where we are", body: "Northnest is based in Jorhat, Assam, India. Talk to us on WhatsApp at +91 99540 65459 or write to info@northnest.in." }
      ]}
    />
  );
}
