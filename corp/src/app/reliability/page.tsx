import reliabilityImg from "public/reliability.jpg";
import Hero from "@/components/hero";

export default function ReliabilityPage() {
  return (
    <Hero 
      ImageData={reliabilityImg}
      imgAlt="welding"
      title="Super high reliability hosting"
    />
  );
}
