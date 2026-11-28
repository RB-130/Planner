import { connection } from "next/server";
import { DayView } from "@/components/DayView";
import { getDaySchedule } from "@/lib/getDaySchedule";
import { clampToPlannerRange, todayDateKey } from "@/lib/date";

// Toont vandaag direct op "/" (geen doorverwijzing naar /day/<datum>), zodat een
// beginschermtegel die vanaf hier is aangemaakt niet aan één datum vastzit.
export default async function Home() {
  // Zonder dit wordt de pagina tijdens de build voorberekend en is "vandaag" voor
  // altijd de builddatum.
  await connection();
  const schedule = await getDaySchedule(clampToPlannerRange(todayDateKey()));
  return <DayView initial={schedule} />;
}
