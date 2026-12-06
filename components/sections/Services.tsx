import { Footprints } from "lucide-react";
import PlanButton from "../PlanButton";
import Pic from "../ui/Pic";
import DesignedTile from "../ui/DesignedTile";
import Carousel from "../ui/Carousel";
import SectionHeading from "../ui/SectionHeading";
import { PHOTOS, type Photo } from "@/lib/photos";
import type { ServiceName } from "../VisitPlanner/types";

// Each service's own booking link is a "Needs from owner" item. Until then each card opens the planner with it picked.
const SERVICES: { name: ServiceName; copy: string; photo?: Photo }[] = [
  { name: "Olde Towne Barbershop", copy: "Private one-on-one appointments. Men's and kids' cuts.", photo: PHOTOS.barber },
  { name: "Ribshot Tattoo", copy: "Tattoos, right inside the market.", photo: PHOTOS.tattoo },
  { name: "Leonardtown Music Service", copy: "Lessons for all ages: guitar, piano, drums and more. Piano tuning and moving.", photo: PHOTOS.guitar },
  { name: "Reflexology with Ruth", copy: "Reflexology, right inside the market." },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y cv">
      <Carousel
        id="services-row"
        label="services"
        header={<SectionHeading id="services-title" eyebrow="Services" title="Book a service while you shop." />}
      >
        {SERVICES.map((s) => (
          <li
            key={s.name}
            className="board lift group flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col overflow-hidden rounded-[8px] sm:w-[340px] xl:w-auto xl:max-w-none"
          >
            <div className="aspect-[4/3]">
              {s.photo ? (
                <Pic photo={s.photo} zoom sizes="(min-width: 1280px) 290px, 340px" className="h-full rounded-none" />
              ) : (
                <DesignedTile name={s.name} icon={Footprints} tone="board" className="rounded-none" />
              )}
            </div>
            <div className="flex flex-1 flex-col border-t border-line p-5">
              <h3 className="t-h3">{s.name}</h3>
              <p className="mt-1.5 flex-1 text-ink/85">{s.copy}</p>
              <PlanButton prefill={{ reasons: ["service"], service: s.name }} className="btn btn-ghost mt-5 self-start">
                Plan a visit<span className="sr-only"> with {s.name}</span>
              </PlanButton>
            </div>
          </li>
        ))}
      </Carousel>
    </section>
  );
}
