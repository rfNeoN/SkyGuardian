import Hero from "@/components/layout/Hero";
import EventsList from "@/components/layout/EventList/EventsList";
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
         <EventsList category={category}/>
         <Footer />
      </>
   );
}
