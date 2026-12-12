"use client";

import { CalendarDays, MapPin, Users } from "lucide-react";
import { FiGrid } from "react-icons/fi";
import { useGetExhibitionMapQuery } from "@/src/redux/api/exhibition/exhibitionApi";
import {
  EXPO_DATE_LABEL,
  formatExhibitionDateRange,
} from "@/lib/exhibition-dates";

export default function EventDetails() {
  const { data } = useGetExhibitionMapQuery(null);
  const exhibition = data?.data;

  const eventDateTitle =
    formatExhibitionDateRange(exhibition?.startedAt, exhibition?.endedAt) ??
    EXPO_DATE_LABEL;

  const eventCards = [
    {
      icon: CalendarDays,
      title: eventDateTitle,
      subtitle: "Event Date",
    },
    {
      icon: MapPin,
      title: exhibition?.location || "Goffs, Kildare",
      subtitle: "Venue",
    },
    {
      // icon: Squares,
      icon: FiGrid,
      title: "90+",
      subtitle: "Exhibition Stands",
      description: "Across 4 halls",
    },
    {
      icon: Users,
      title: "The Irish Field",
      subtitle: "Supported By",
      description: "2027",
    },
  ];
  return (
    <section className="bg-background padding-default">
      <div className="container">
        {/* Badge */}
        <div className="flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#C25B29] px-4 py-1.5 font-medium text-[#C25B29] mb-4">
            ✦ Event Details
          </div>
        </div>

        {/* Heading */}
        <div className="flex flex-col items-center mx-auto text-center justify-center max-w-145">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-text-primary">
            ITBA Expo 2027
          </h2>

          <p className="mx-auto mt-2 lg:mt-4 text-sm md:text-base lg:text-lg text-accent font-normal">
            Where the thoroughbred and equine industry connects, interacts and
            innovates
          </p>
        </div>

        {/* Cards */}
        <div className="mt-8 lg:mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {eventCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="relative rounded-xl border border-primary bg-white py-5 text-center shadow-sm flex flex-col justify-center items-center"
              >
                {/* Icon */}
                <div className=" top-0 flex h-12 w-12 items-center justify-center rounded-xl bg-primary mb-4">
                  <Icon className="h-5.5 w-5.5 text-white" />
                </div>

                <h3 className="text-[28px] font-bold text-[#1C1F23]">
                  {item.title}
                </h3>

                <p className="mt-1 text-accent">{item.subtitle}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
