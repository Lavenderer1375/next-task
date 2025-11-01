import Faq from "@/components/FAQ/Faq";
import ConsultForm from "@/components/form/From";
import Hero from "@/components/hero/Hero";
import ObstaclesCarousel from "@/components/obstacles/Obstacles";

export default function Home() {
  return (
    <div className=" text-[#A0A0A0] bg-white">
      <Hero />
      <ObstaclesCarousel />
      <ConsultForm />
      <Faq />
    </div>
  );
}
