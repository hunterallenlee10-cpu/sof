import { cacheLife } from "next/cache";
import JsonLd from "./JsonLd";
import { eventsSchema, graph } from "@/lib/schema";

/** The next trivia, karaoke and First Friday dates as Event JSON-LD, refreshed daily so they never go stale. */
export default async function EventsJsonLd() {
  "use cache";
  cacheLife("days");
  return <JsonLd data={graph(...eventsSchema(new Date()))} />;
}
