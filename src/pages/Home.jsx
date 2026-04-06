import HeroSection from '../components/sections/HeroSection'
import AdvantagesSection from '../components/sections/AdvantagesSection'
import CategoriesSection from '../components/sections/CategoriesSection'
import HowWeWorkSection from '../components/sections/HowWeWorkSection'
import PopularSolutionsSection from '../components/sections/PopularSolutionsSection'
import PortfolioGallerySection from '../components/sections/PortfolioGallerySection'
import GeneralConstructionSection from '../components/sections/GeneralConstructionSection'
import WhySezamSection from '../components/sections/WhySezamSection'
import ReviewsSection from '../components/sections/ReviewsSection'
import FaqSection from '../components/sections/FaqSection'
import CtaSection from '../components/sections/CtaSection'

export default function Home() {
  return (
    <>
      <HeroSection />
      <AdvantagesSection />
      <CategoriesSection />
      <GeneralConstructionSection />
      <HowWeWorkSection />
      <PopularSolutionsSection />
      <PortfolioGallerySection />
      <WhySezamSection />
      <ReviewsSection />
      <FaqSection />
      <CtaSection />
    </>
  )
}
