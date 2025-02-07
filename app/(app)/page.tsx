import Hero from "../components/header/Hero";
import ComponentsNavigation from "../components/header/ComponentsNavigation";
import { Chart } from "../components/Chart";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <Hero />
      <ComponentsNavigation />
      <div className="container-wrapper md:flex-1 flex flex-col items-center justify-center">
        <div className="container py-6">
          <section className="overflow-hidden rounded-lg border bg-background shadow-md md:hidden md:shadow-xl">
            <Image
              alt="Cards"
              loading="lazy"
              width="1280"
              height="1214"
              decoding="async"
              data-nimg="1"
              src="https://ui.shadcn.com/_next/image?url=%2Fexamples%2Fcards-dark.png&w=1920&q=75"
              style={{ color: "transparent" }}
            />
          </section>
          <section className="hidden md:flex [&>div]:p-0 flex-col items-center justify-center h-full">
            <Chart />
          </section>
        </div>
      </div>
    </>
  );
}
