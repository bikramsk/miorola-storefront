"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import MainNavLinks from "@modules/layout/components/main-nav-links"
import SearchBar from "@modules/layout/components/search-bar"
import SideMenu from "@modules/layout/components/side-menu"
import { User, Heart } from "lucide-react"
import { StoreRegion } from "@medusajs/types"
import { clx } from "@medusajs/ui"

interface NavClientProps {
  regions: StoreRegion[]
  announcement: any
  cartButton: React.ReactNode
}

export default function NavClient({ regions, announcement, cartButton }: NavClientProps) {
  const [isSticky, setIsSticky] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 120) {
        setIsSticky(true)
      } else {
        setIsSticky(false)
      }
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="relative top-0 inset-x-0 z-50 group">
      {announcement && announcement.text && (
        <div className="bg-black text-white text-center text-xs py-2 tracking-wider uppercase">
          {announcement.text}{" "}
          {announcement.slug?.current && (
            <a href={`/${announcement.slug.current}`} className="underline font-medium">
              {announcement.linkText || "KNOW MORE"}
            </a>
          )}
        </div>
      )}

      <header className="relative h-24 mx-auto border-b duration-200 bg-white border-ui-border-base">
        <nav className="content-container txt-xsmall-plus text-ui-fg-subtle flex items-center justify-between w-full h-full text-small-regular">
          <div className="flex-1 basis-0 h-full flex items-center gap-2">
            <div className="hidden small:flex items-center gap-2 text-black">
              <span className="text-lg font-sans tracking-wide">+91 8810 302 406</span>
            </div>
            <div className="flex items-center small:hidden">
              <SideMenu regions={regions} />
            </div>
          </div>

          <div className="flex items-center h-full">
            <LocalizedClientLink
              href="/"
              className="txt-compact-xlarge-plus hover:text-ui-fg-base uppercase"
              data-testid="nav-store-link"
            >
              <Image
                src="/logo.svg"
                alt="Miorola"
                width={180}
                height={48}
                className="h-8 small:h-12 w-auto"
              />
              {/* <span className="text-3xl md:text-5xl font-serif font-bold tracking-[0.2em] text-[#FFB6C1]">
  MIOROLA
</span> */}
            </LocalizedClientLink>
          </div>

          <div className="flex items-center gap-x-6 h-full flex-1 basis-0 justify-end">
            <div className="hidden small:flex items-center gap-x-4 h-full">
              <LocalizedClientLink
                className="hover:text-ui-fg-base"
                href="/account"
                data-testid="nav-account-link"
              >
                <User size={24} strokeWidth={1.5} />
              </LocalizedClientLink>
              <LocalizedClientLink
                className="hover:text-ui-fg-base"
                href="/wishlist"
              >
                <Heart size={24} strokeWidth={1.5} />
              </LocalizedClientLink>
            </div>
            {cartButton}
          </div>
        </nav>
      </header>

      <div
        className={clx(
          "border-b border-ui-border-base bg-white hidden small:block transition-all duration-300",
          isSticky ? "fixed top-0 inset-x-0 shadow-md z-[999]" : "relative"
        )}
      >
        <div className="content-container flex items-center justify-between py-3 text-sm text-gray-700 relative">
          
          <div className="flex items-center">
            {isSticky ? (
              <LocalizedClientLink href="/" className="mr-6">
                <Image
                  src="/logo.svg"
                  alt="Miorola"
                  width={100}
                  height={28}
                  className="h-8 w-auto"
                />
                {/* <span className="text-xl font-serif font-bold tracking-widest text-[#FFB6C1]">
  MIOROLA
</span> */}
              </LocalizedClientLink>
            ) : (
              <MainNavLinks />
            )}
          </div>

         
          {isSticky && (
            <div className="absolute left-[45%] -translate-x-1/2 hidden md:block">
              <MainNavLinks className="!gap-6 whitespace-nowrap" />
            </div>
          )}

          
          <div className="flex items-center gap-4">
            <SearchBar />
          </div>
        </div>
      </div>
    </div>
  )
}
