import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const registrationUrl =
  "https://www.eventbrite.com/e/itba-expo-the-next-100-tickets-2005639350287";

export default function ExpoRegistrationButton() {
  return (
    <Button asChild className="gap-2 px-6">
      <a href={registrationUrl}>
        Register to Attend
        <ArrowUpRight aria-hidden="true" className="size-5" />
      </a>
    </Button>
  );
}
