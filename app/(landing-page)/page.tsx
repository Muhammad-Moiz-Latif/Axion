import Hero from "@/components/Hero"
import LogoSlider from "@/components/LogoSlider"
import ProofStrip from "@/components/ProofStrip"
import ImageBreak from "@/components/ImageBreak"
import Plan from "@/components/Plan"
import Services from "@/components/Services"
import Testimonials from "@/components/Testimonials"
import WhyChooseUs from "@/components/WhyChooseUs"

export default function Home() {
  return (
    <>
      <Hero />

      <LogoSlider />

      <ProofStrip />

      <Services />

      <ImageBreak />

      <WhyChooseUs />

      <Testimonials />

      <Plan />
    </>
  )
}