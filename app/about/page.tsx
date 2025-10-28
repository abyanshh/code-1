import IntroSection from "@/components/about/IntroSection"
import VisionSection from "@/components/about/VisionSection"
import CertifSection from "@/components/about/CertifSection"

const page = () => {
  const certifications = [
    { id: 1, image: "/assets/certif-1.png", title: "ISO 9001:2015" },
    { id: 2, image: "/assets/certif-1.png", title: "ISO 27001:2022" },
    { id: 3, image: "/assets/certif-1.png", title: "Official Partner" },
    { id: 4, image: "/assets/certif-1.png", title: "Cyber Security Certified" },
    { id: 5, image: "/assets/certif-1.png", title: "Data Integrity Award" },
    { id: 6, image: "/assets/certif-1.png", title: "Innovation Excellence" },
  ]

  return (
    <section className="min-h-screen py-20 px-6 sm:px-12">
      <IntroSection />  
      <VisionSection />
      <CertifSection data={certifications} />
    </section>
  )
}

export default page
