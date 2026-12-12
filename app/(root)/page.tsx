import type { Metadata } from "next";
import Banner from "@/components/home/Banner";
import ContactCTA from "@/components/home/ContactCTA";
import EventDetails from "@/components/home/EventDetails";
import FAQ from "@/components/home/FAQ";
import HowItWorks from "@/components/home/HowItWorks";
import InteractiveFloorPlan from "@/components/home/InteractiveFloorPlan";
import PlatformFeatures from "@/components/home/PlatformFeatures";
import { EXPO_DATE_LABEL } from "@/lib/exhibition-dates";

export const metadata: Metadata = {
  description: `ITBA Expo 2027 takes place on ${EXPO_DATE_LABEL} at Goffs, Co. Kildare. Explore the programme, register to attend or book an exhibition stand.`,
};

const Home = () => {
  return (
    <div>
      <Banner />
      <EventDetails />
      <HowItWorks />
      <InteractiveFloorPlan />
      <PlatformFeatures />
      <FAQ />
      <ContactCTA />
    </div>
  );
};

export default Home;
