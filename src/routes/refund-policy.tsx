import { createFileRoute } from "@tanstack/react-router";
import { InfoPage } from "../components/InfoPage";

export const Route = createFileRoute("/refund-policy")({
  head: () => ({ meta: [
    { title: "Refund Policy | Northnest" },
    { name: "description", content: "Clear deposit and refund schedule, agreed before you pay." },
  ] }),
  component: Page,
});

function Page() {
  return (
    <InfoPage
      eyebrow="Good to know"
      title="Refund Policy"
      intro="Every Northnest quote states its deposit and refund schedule in writing before you confirm, so there are no surprises."
      sections={[
        { heading: "Deposits", body: "You reserve with a deposit, not a full prepayment. The deposit amount and what it covers are stated in your quote." },
        { heading: "Cancellations", body: "If you need to cancel or move dates, tell us as early as you can on WhatsApp or email. Refunds follow the schedule in your confirmed quote, minus any non-recoverable costs already paid to hosts, hotels or permit authorities, which we will itemise for you." },
        { heading: "Changes by us", body: "If weather, road conditions or permissions force a change, we will offer the closest alternative or refund the affected part as per your quote schedule." }
      ]}
    />
  );
}
