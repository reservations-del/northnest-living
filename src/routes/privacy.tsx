import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "../components/InfoPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy | Northnest" },
    { name: "description", content: "How Northnest handles the details you share with us." },
  ] }),
  component: Page,
});

function Page() {
  return (
    <InfoPage
      eyebrow="Good to know"
      title="Privacy Policy"
      intro="When you send an enquiry or request our planning guide, we use your details only to plan and reply to your trip."
      sections={[
        { heading: "What we collect", body: "Your name, email, phone/WhatsApp number if you share it, and the trip details you submit — dates, group size, states, interests and budget range." },
        { heading: "How we use it", body: "To reply to your enquiry, design your journey, and arrange permits, stays and local hosts for a trip you book with us. We do not sell your personal details." },
        { heading: "Your choices", body: "Ask us any time on WhatsApp or at info@northnest.in to see, correct or delete the details you shared, and we will do it." }
      ]}
    />
  );
}
