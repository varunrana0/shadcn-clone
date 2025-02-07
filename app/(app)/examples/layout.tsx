import ComponentsNavigation from "@/app/components/header/ComponentsNavigation";
import Hero from "@/app/components/header/Hero";

export default function ExamplesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Hero />
      <ComponentsNavigation />
      <div className="container-wrapper md:flex-1 flex flex-col items-center justify-center">
        <div className="container py-6">
          <section className="overflow-hidden bg-background shadow ">
            {children}
          </section>
        </div>
      </div>
    </>
  );
}
