import CTASection from "../CTASection/CTASection"
import FAQSection from "../FAQSection/FAQSection"
import HeroSection from "../HeroSection/HeroSection"
import Navbar from "../Navbar/Navbar"
import TestimonialSection from "../TestimonialSection/TestimonialSection"
import WhyChoosePage from "../WhyChoosePage/WhyChoosePage"
const HomeRender=()=>{
    return(
        <>
        <Navbar/>
        <section id="heroSection"><HeroSection/></section>        
        <section id="whyChooseUs"><WhyChoosePage/></section>        
        <section id="testimonialSections"><TestimonialSection/></section>
        <section id="faqSection"><FAQSection/></section>
        <CTASection/>
        </>
    )
}
export default HomeRender