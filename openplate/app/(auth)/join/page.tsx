import { getSeason1CohortStatus } from "@/lib/cohort/get-season1-cohort-status";
import { JoinPageClient } from "./join-page-client";

export default async function JoinPage() {
  const cohort = await getSeason1CohortStatus();
  return <JoinPageClient cohort={cohort} />;
}
