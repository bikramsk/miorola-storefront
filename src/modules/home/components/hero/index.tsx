import { getHeroSection } from "@lib/sanity-queries"
import HeroCarousel from "./hero-carousel"

const Hero = async () => {
  const homepageData = await getHeroSection()

  if (!homepageData?.hero) {
    return null
  }

  return <HeroCarousel slides={homepageData.hero} />
}

export default Hero
