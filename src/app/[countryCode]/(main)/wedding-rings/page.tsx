import { Metadata } from "next"
import Breadcrumb from "@modules/common/components/breadcrumb"
import Hero from "./components/Hero"
import ChooseYourWeddingRings from "./components/ChooseYourWeddingRings"
import BespokeSection from "./components/BespokeSection"
import ShopByMetal from "./components/ShopByMetal"
import ShopByPrice from "./components/ShopByPrice"
import DesignExplained from "./components/DesignExplained"
import BottomDescription from "./components/BottomDescription"
import FAQSection from "./components/FAQSection"
import Features from "@modules/home/components/features"
import { getWeddingRingsPage } from "@lib/sanity-queries"

export const metadata: Metadata = {
  title: "Wedding Rings | Miorola",
  description: "Explore our stunning collection of wedding rings.",
  keywords: ["wedding rings", "diamond wedding rings", "Miorola rings"]
}

export default async function WeddingRingsPage() {
  const data = await getWeddingRingsPage()

  return (
    <main>
      <div className="content-container">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: "Wedding Rings" },
          ]}
          className="pl-0"
        />
      </div>
      <Hero data={data} />
      <ChooseYourWeddingRings data={data?.chooseYourWeddingRings} />
      <BespokeSection data={data?.bespokeSection} />
      <ShopByMetal />
      <ShopByPrice data={data?.shopByPrice} />
      <DesignExplained data={data?.designExplained} />
       <Features />
      <BottomDescription data={data?.bottomDescription} />
      <FAQSection data={data?.faq} />
     
    </main>
  )
}
