import Hero from "@/components/layout/Hero";
import EventList from "@/components/layout/EventList/FetchEvent";
import CategoryFilter from "@/components/layout/CategoryFilter";
import { NuqsAdapter } from "nuqs/adapters/next";
import Footer from "@/components/layout/Footer";

type PageProps = {
  searchParams: Promise<{ category?: string }>;
};

export default async function HomePage({ searchParams }: PageProps) {
   const { category } = await searchParams;

   return (
      <>
         <Hero />
         <NuqsAdapter>
            <CategoryFilter />
         </NuqsAdapter>
         <EventList category={category}/>
         <Footer />
      </>
   );
}
