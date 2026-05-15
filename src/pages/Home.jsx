import SeoHead from '../components/SeoHead'
import HeroSection from '../components/sections/HeroSection'
import AdvantagesSection from '../components/sections/AdvantagesSection'
import CategoriesSection from '../components/sections/CategoriesSection'
import HowWeWorkSection from '../components/sections/HowWeWorkSection'
import PopularSolutionsSection from '../components/sections/PopularSolutionsSection'
import PortfolioGallerySection from '../components/sections/PortfolioGallerySection'
import GeneralConstructionSection from '../components/sections/GeneralConstructionSection'
import WhySvitartSection from '../components/sections/WhySvitartSection'
import ReviewsSection from '../components/sections/ReviewsSection'
import FaqSection from '../components/sections/FaqSection'
import CtaSection from '../components/sections/CtaSection'

export default function Home() {
  return (
    <>
      <SeoHead
        title="Svitart Deko — Металеві двері та ворота в Харкові"
        description="Svitart Deko — надійні металеві двері, ворота та конструкції у Харкові. Виробництво, замір, монтаж."
        canonicalPath="/"
      />
      <HeroSection />
      <AdvantagesSection />
      <CategoriesSection />
      <GeneralConstructionSection />
      <HowWeWorkSection />
      <PopularSolutionsSection />
      <PortfolioGallerySection />
      <WhySvitartSection />
      <ReviewsSection />
      <FaqSection />
      <CtaSection />
    </>
  )
}
