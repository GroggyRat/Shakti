import { Breakfast } from "@/components/home/Breakfast";
import { FindUs } from "@/components/home/FindUs";
import { Hero } from "@/components/home/Hero";
import { Specials } from "@/components/home/Specials";
import { SteppedArches } from "@/components/home/SteppedArches";

export default function Home() {
  return (
    <>
      <Hero />
      <SteppedArches />
      <Breakfast />
      <Specials />
      <FindUs />
    </>
  );
}
