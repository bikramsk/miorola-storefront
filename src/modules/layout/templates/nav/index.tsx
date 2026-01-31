import { Suspense } from "react"
import { listRegions } from "@lib/data/regions"
import { listLocales } from "@lib/data/locales"
import { getLocale } from "@lib/data/locale-actions"
import { getAnnouncement } from "@lib/data/announcement"
import { StoreRegion } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import NavClient from "./nav-client"

export default async function Nav() {
  const [regions, locales, currentLocale, announcement] = await Promise.all([
    listRegions().then((regions: StoreRegion[]) => regions),
    listLocales(),
    getLocale(),
    getAnnouncement().catch(() => null),
  ])

  const cartButton = (
    <Suspense
      fallback={
        <LocalizedClientLink
          className="hover:text-ui-fg-base flex gap-2"
          href="/cart"
          data-testid="nav-cart-link"
        >
          Cart (0)
        </LocalizedClientLink>
      }
    >
      <CartButton />
    </Suspense>
  )

  return (
    <NavClient 
      regions={regions} 
      announcement={announcement} 
      cartButton={cartButton} 
    />
  )
}
