import Hero from "@components/layout/Hero";
import EventList from "@components/layout/EventList/FetchEvent";
import Footer from "@components/layout/Footer";
import Header from "@components/layout/Header";

type PageProps = {
   searchParams: Promise<{ category?: string }>;
};

export default async function HomePage({ searchParams }: PageProps) {
   const { category } = await searchParams;

   return (
      <>
         <Header />
         <Hero />
         <EventList category={category} />
         <Footer />
      </>
   );
}
