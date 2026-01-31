"use client"

import { useState, useEffect } from "react"
import { createPortal } from "react-dom"
import { Menu, X, Plus, Minus, ChevronLeft, ChevronRight } from "lucide-react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"
import { useRouter, useParams } from "next/navigation"
import Image from "next/image"

type MenuItem = { name: string; href: string; submenuKey?: string }

const MENU_ITEMS: MenuItem[] = [
  { name: "ENGAGEMENT RINGS", href: "/collections/engagement-rings", submenuKey: "rings" },
  { name: "WEDDING RINGS", href: "/collections/wedding-rings", submenuKey: "rings" }, 
  { name: "JEWELLERY", href: "/collections/jewellery", submenuKey: "earrings" }, 
  { name: "GEMSTONES", href: "/collections/gemstones", submenuKey: "pendants" }, 
  { name: "NEW ARRIVAL", href: "/collections/new-arrival", submenuKey: "bracelets" }, 
  { name: "EDUCATION", href: "/education", submenuKey: "gifts" }, 
]

const SideMenu = ({ regions }: { regions: HttpTypes.StoreRegion[] | null }) => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()
  const params = useParams()
  const countryCode = params.countryCode as string

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset"
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const openMenu = () => setIsOpen(true)
  const closeMenu = () => {
    setIsOpen(false)
    setActiveSubmenu(null)
  }

  const toggleSubmenu = (key: string) => {
    setActiveSubmenu(activeSubmenu === key ? null : key)
  }

  const handleSearch = () => {
    if (searchQuery.trim()) {
      router.push(`/${countryCode}/store?q=${encodeURIComponent(searchQuery)}`)
      closeMenu()
      setSearchQuery("")
    }
  }

  const SectionTitle = ({ children }: { children: string }) => (
    <h4 className="font-semibold mb-3 text-gray-900 text-sm uppercase tracking-wider">
      {children}
    </h4>
  )

  const LinkItem = ({ href, children }: { href: string; children: string }) => (
    <LocalizedClientLink
      href={href}
      className="block py-2 px-3 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-all duration-200 text-sm"
      onClick={closeMenu}
    >
      {children}
    </LocalizedClientLink>
  )

  const renderRings = () => (
    <div className="space-y-6 pl-4">
      {/* Style */}
      <div>
        <SectionTitle>Style</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/rings/solitaire-rings">Solitaire Ring</LinkItem>
          <LinkItem href="/rings/side-stone-rings">Side Stone Ring</LinkItem>
          <LinkItem href="/rings/halo-diamond-rings">Halo Ring</LinkItem>
          <LinkItem href="/rings/delicate-rings">Delicate Ring</LinkItem>
          <LinkItem href="/rings/statement-rings">Statement Ring</LinkItem>
          <LinkItem href="/rings/plain-bands">Plain Band</LinkItem>
        </div>
      </div>

      {/* Shop By Occasion */}
      <div>
        <SectionTitle>Shop By Occasion</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/rings/daily-wear-rings">Daily Wear</LinkItem>
          <LinkItem href="/rings/office-wear-rings">Office Wear</LinkItem>
          <LinkItem href="/rings/party-wear">Party Wear</LinkItem>
          <LinkItem href="/rings/traditional-wear">Traditional Wear</LinkItem>
        </div>
      </div>

      {/* Shop By Price */}
      <div>
        <SectionTitle>Shop By Price</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/rings/all-products?priceMin=0&priceMax=999">
            Under price ₹ 999
          </LinkItem>
          <LinkItem href="/rings/all-products?priceMin=0&priceMax=1999">
            Under price ₹ 1999
          </LinkItem>
          <LinkItem href="/rings/all-products?priceMin=0&priceMax=2999">
            Under price ₹ 2999
          </LinkItem>
          <LinkItem href="/rings/all-products?priceMin=0&priceMax=3999">
            Under price ₹ 3999
          </LinkItem>
        </div>
      </div>

      {/* Shop By Metal Color */}
      <div>
        <SectionTitle>Shop By Metal Color</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/rings/all-products?metal=white-pd-coating">
            White PD Coating
          </LinkItem>
          <LinkItem href="/rings/all-products?metal=yellow-gold-coating">
            Yellow Gold Coating
          </LinkItem>
          <LinkItem href="/rings/all-products?metal=rose-gold-coating">
            Rose Gold Coating
          </LinkItem>
        </div>
      </div>

      {/* Shop By Gender */}
      <div>
        <SectionTitle>Shop By Gender</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/rings/men-rings">Men</LinkItem>
          <LinkItem href="/rings/women-rings">Women</LinkItem>
        </div>
      </div>

      {/* Shop By Recipient */}
      <div>
        <SectionTitle>Shop By Recipient</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/gifts/gift-for-him">For Him</LinkItem>
          <LinkItem href="/gifts/gift-for-her">For Her</LinkItem>
        </div>
      </div>
    </div>
  )

  const renderEarrings = () => (
    <div className="space-y-6 pl-4">
      {/* EARRINGS Style */}
      <div>
        <SectionTitle>Style</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/earrings/stud-earrings">Stud Earrings</LinkItem>
          <LinkItem href="/earrings/hoop">Hoop Earrings</LinkItem>
          <LinkItem href="/earrings/drop-dangle">Drop/Dangle Earrings</LinkItem>
        </div>
      </div>

      {/*  By Occasion */}
      <div>
        <SectionTitle>By Occasion</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/earrings/daily-wear">Daily Wear</LinkItem>
          <LinkItem href="/earrings/party-wear">Party Wear</LinkItem>
          <LinkItem href="/earrings/office-wear">Office Wear</LinkItem>
          <LinkItem href="/earrings/traditional-wear">Traditional Wear</LinkItem>
        </div>
      </div>

      {/* Shop By Price */}
      <div>
        <SectionTitle>Shop By Price</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/earrings/all-products?priceMin=0&priceMax=999">
            Under Price ₹ 999
          </LinkItem>
          <LinkItem href="/earrings/all-products?priceMin=0&priceMax=1999">
            Under Price ₹ 1999
          </LinkItem>
          <LinkItem href="/earrings/all-products?priceMin=0&priceMax=2999">
            Under Price ₹ 2999
          </LinkItem>
          <LinkItem href="/earrings/all-products?priceMin=0&priceMax=4999">
            Under Price ₹ 4999
          </LinkItem>
          <LinkItem href="/earrings/all-products?priceMin=0&priceMax=3999">
            Above Price ₹ 4999
          </LinkItem>
        </div>
      </div>

      {/* Shop By Metal Color */}
      <div>
        <SectionTitle>Shop By Metal Color</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/earrings/all-products?metal=white-pd-coating">
            White PD Coating
          </LinkItem>
          <LinkItem href="/earrings/all-products?metal=yellow-gold-coating">
            Yellow Gold Coating
          </LinkItem>
          <LinkItem href="/earrings/all-products?metal=rose-gold-coating">
            Rose Gold Coating
          </LinkItem>
        </div>
      </div>

      {/* Shop By Gender */}
      <div>
        <SectionTitle>Shop By Gender</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/earrings/men-earrings">Men</LinkItem>
          <LinkItem href="/earring/women-earrings">Women</LinkItem>
        </div>
      </div>

      {/* Shop By Recipient */}
      <div>
        <SectionTitle>Shop By Recipient</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/gifts/gift-for-him">For Him</LinkItem>
          <LinkItem href="/gifts/gift-for-her">For Her</LinkItem>
        </div>
      </div>
    </div>
  )

  const renderPendants = () => (
    <div className="space-y-6 pl-4">
      {/* PENDANTSStyle */}
      <div>
        <SectionTitle>Style</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/pendants/solitaire-pendants">
            Solitaire Pendants
          </LinkItem>
          <LinkItem href="/pendants/heart-pendants">Heart Pendants</LinkItem>
          <LinkItem href="/pendants/halo">Halo Pendants</LinkItem>
          <LinkItem href="/pendants/initial">Initial Pendants</LinkItem>
        </div>
      </div>

      {/* By Occasion */}
      <div>
        <SectionTitle>By Occasion</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/pendants/daily-wear">Daily Wear</LinkItem>
          <LinkItem href="/pendants/party-wear">Party Wear</LinkItem>
          <LinkItem href="/pendants/office-wear">Office Wear</LinkItem>
          <LinkItem href="/pendants/traditional-wear">Traditional Wear</LinkItem>
        </div>
      </div>

      {/* Shop By Price */}
      <div>
        <SectionTitle>Shop By Price</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/pendants/all-products?priceMin=0&priceMax=999">
            Under Price ₹ 999
          </LinkItem>
          <LinkItem href="/pendants/all-products?priceMin=0&priceMax=1999">
            Under Price ₹ 1999
          </LinkItem>
          <LinkItem href="/pendants/all-products?priceMin=0&priceMax=2999">
            Under Price ₹ 2999
          </LinkItem>
          <LinkItem href="/pendants/all-products?priceMin=0&priceMax=4999">
            Under Price ₹ 4999
          </LinkItem>
        </div>
      </div>

      {/* Shop By Metal Color */}
      <div>
        <SectionTitle>Shop By Metal Color</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/pendants/all-products?metal=white-pd-coating">
            White PD Coating
          </LinkItem>
          <LinkItem href="/pendants/all-products?metal=yellow-gold-coating">
            Yellow Gold Coating
          </LinkItem>
          <LinkItem href="/pendants/all-products?metal=rose-gold-coating">
            Rose Gold Coating
          </LinkItem>
        </div>
      </div>

      {/* Shop By Gender */}
      <div>
        <SectionTitle>Shop By Gender</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/pendants/men-pendants">Men</LinkItem>
          <LinkItem href="/pendants/women-pendants">Women</LinkItem>
        </div>
      </div>

      {/* Shop By Recipient */}
      <div>
        <SectionTitle>Shop By Recipient</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/gifts/gift-for-him">For Him</LinkItem>
          <LinkItem href="/gifts/gift-for-her">For Her</LinkItem>
        </div>
      </div>
    </div>
  )

  const renderBracelets = () => (
    <div className="space-y-6 pl-4">
      {/* BRACELETS Style */}
      <div>
        <SectionTitle>Style</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/bracelets/chain-bracelet">Chain Bracelet</LinkItem>
          <LinkItem href="/bracelets/bangle-bracelet">Bangle Bracelet</LinkItem>
          <LinkItem href="/bracelets/everyday-bracelet">
            Everyday Bracelet
          </LinkItem>
        </div>
      </div>

      {/* By Occasion */}
      <div>
        <SectionTitle>By Occasion</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/bracelets/daily-wear">Daily Wear</LinkItem>
          <LinkItem href="/bracelets/party-wear">Party Wear</LinkItem>
          <LinkItem href="/bracelets/office-wear">Office Wear</LinkItem>
          <LinkItem href="/bracelets/traditional-wear">
            Traditional Wear
          </LinkItem>
        </div>
      </div>

      {/* Shop By Price */}
      <div>
        <SectionTitle>Shop By Price</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/bracelets/all-products?priceMin=0&priceMax=999">
            Under Price ₹ 999
          </LinkItem>
          <LinkItem href="/bracelets/all-products?priceMin=0&priceMax=1999">
            Under Price ₹ 1999
          </LinkItem>
          <LinkItem href="/bracelets/all-products?priceMin=0&priceMax=2999">
            Under Price ₹ 2999
          </LinkItem>
          <LinkItem href="/bracelets/all-products?priceMin=0&priceMax=4999">
            Under Price ₹ 4999
          </LinkItem>
        </div>
      </div>

      {/* Shop By Metal Color */}
      <div>
        <SectionTitle>Shop By Metal Color</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/bracelets/all-products?metal=white-pd-coating">
            White PD Coating
          </LinkItem>
          <LinkItem href="/bracelets/all-products?metal=yellow-gold-coating">
            Yellow Gold Coating
          </LinkItem>
          <LinkItem href="/bracelets/all-products?metal=rose-gold-coating">
            Rose Gold Coating
          </LinkItem>
        </div>
      </div>

      {/* Shop By Gender */}
      <div>
        <SectionTitle>Shop By Gender</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/bracelets/women-bracelets">Women</LinkItem>
        </div>
      </div>

      {/* Shop By Recipient */}
      <div>
        <SectionTitle>Shop By Recipient</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/gifts/gift-for-her">For Her</LinkItem>
        </div>
      </div>
    </div>
  )

  const renderGifts = () => (
    <div className="space-y-6 pl-4">
      <div>
        <SectionTitle>Gifts by Recipient</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/gifts/for-him">Gift for Him</LinkItem>
          <LinkItem href="/gifts/for-her">Gift for Her</LinkItem>
          <LinkItem href="/gifts/for-mother">Gift for Mother</LinkItem>
          <LinkItem href="/gifts/for-father">Gift for Father</LinkItem>
          <LinkItem href="/gifts/for-sister">Gift for Sister</LinkItem>
          <LinkItem href="/gifts/for-husband">Gift for Husband</LinkItem>
          <LinkItem href="/gifts/for-wife">Gift for Wife</LinkItem>
          <LinkItem href="/gifts/for-valentine">Gift for Valentine</LinkItem>
          <LinkItem href="/gifts/for-boyfriend">Gift for Boyfriend</LinkItem>
          <LinkItem href="/gifts/for-girlfriend">Gift for Girlfriend</LinkItem>
          <LinkItem href="/gifts/for-friend">Gift for Friend</LinkItem>
        </div>
      </div>
      <div>
        <SectionTitle>Festive Vibes</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/gifts/diwali">Diwali Gift</LinkItem>
          <LinkItem href="/gifts/christmas">Christmas Gift</LinkItem>
          <LinkItem href="/gifts/new-year">New Year Gift</LinkItem>
          <LinkItem href="/gifts/karwa-chauth">Karwa Chauth Gift</LinkItem>
          <LinkItem href="/gifts/dhanteras">Dhanteras Gift</LinkItem>
          <LinkItem href="/gifts/bhai-dooj">Bhai Dooj Gift</LinkItem>
          <LinkItem href="/gifts/eid">Eid Gift</LinkItem>
        </div>
      </div>
      <div>
        <SectionTitle>Moments of Joy</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/gifts/mothers-day">Mother's Day Gift</LinkItem>
          <LinkItem href="/gifts/fathers-day">Father's Day Gift</LinkItem>
          <LinkItem href="/gifts/thanksgiving">Thanks Giving Day Gift</LinkItem>
          <LinkItem href="/gifts/graduation">Graduation Gift</LinkItem>
        </div>
      </div>
      <div>
        <SectionTitle>Milestone Moments</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/gifts/wedding-anniversary">
            Wedding Anniversary Gifts
          </LinkItem>
          <LinkItem href="/gifts/engagement-anniversary">
            Engagement Anniversary Gift
          </LinkItem>
          <LinkItem href="/gifts/birthday">Birthday Gift</LinkItem>
          <LinkItem href="/gifts/wedding">Wedding Gift</LinkItem>
        </div>
      </div>
      <div>
        <SectionTitle>Shop by Price</SectionTitle>
        <div className="space-y-2">
          <LinkItem href="/gifts?price=under-999">Under Price ₹ 999</LinkItem>
          <LinkItem href="/gifts?price=under-1999">Under Price ₹ 1999</LinkItem>
          <LinkItem href="/gifts?price=under-2999">Under Price ₹ 2999</LinkItem>
          <LinkItem href="/gifts?price=under-4999">Under Price ₹ 4999</LinkItem>
        </div>
      </div>
      <div>
        <SectionTitle>By Gender</SectionTitle>
        <div className="grid grid-cols-2 gap-2">
          <LinkItem href="/gifts/men">Men</LinkItem>
          <LinkItem href="/gifts/women">Women</LinkItem>
          <LinkItem href="/gifts/kids">Kids</LinkItem>
          <LinkItem href="/gifts/girls">Girls</LinkItem>
          <LinkItem href="/gifts/boy">Boy</LinkItem>
        </div>
      </div>
    </div>
  )

  const renderActive = (key: string) => {
    switch (key) {
      case "rings":
        return renderRings()
      case "earrings":
        return renderEarrings()
      case "pendants":
        return renderPendants()
      case "bracelets":
        return renderBracelets()
      case "gifts":
        return renderGifts()

      default:
        return null
    }
  }

  return (
    <>
      <div className="md:hidden">
        <button
          onClick={openMenu}
          className="flex items-center justify-center p-2 text-black"
          data-testid="nav-menu-button"
          aria-label="Open menu"
        >
          <Menu size={32} />
        </button>
      </div>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={closeMenu}
          />
          <div className="fixed top-0 left-0 h-full w-[85%] max-w-sm bg-white z-50 transform transition-transform duration-300 ease-in-out md:hidden shadow-2xl">
            <div className="flex flex-col h-full overflow-hidden">
              
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <button onClick={closeMenu} className="p-1">
                  <X size={24} />
                </button>
                <div className="flex-1 flex justify-center">
                   <Image
                    src="/logo.svg"
                    alt="Miorola"
                    width={120}
                    height={32}
                    className="h-8 w-auto"
                  />
                </div>
                <div className="w-8"></div> {/* Spacer for centering */}
              </div>

              <div className="flex-1 overflow-y-auto">
                <div className="p-4">
                  <div className="relative mb-6">
                    <input
                      type="search"
                      placeholder="Search"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          handleSearch()
                        }
                      }}
                      className="w-full px-4 py-2 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 rounded-md"
                    />
                    <button
                      onClick={handleSearch}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                      </svg>
                    </button>
                  </div>

                  <nav className="space-y-1">
                    {MENU_ITEMS.map((item) => (
                      <div key={item.name} className="border-b border-gray-50 last:border-0">
                        {item.submenuKey ? (
                          <>
                            <button
                              onClick={() => toggleSubmenu(item.submenuKey!)}
                              className="flex items-center justify-between py-4 px-2 text-gray-900 hover:text-black transition-all duration-200 font-medium text-sm tracking-wide w-full text-left uppercase"
                            >
                              <span>{item.name}</span>
                              {activeSubmenu === item.submenuKey ? (
                                <Minus className="w-4 h-4 text-gray-500" />
                              ) : (
                                <Plus className="w-4 h-4 text-gray-500" />
                              )}
                            </button>
                            {activeSubmenu === item.submenuKey && (
                              <div className="pb-4 animate-accordion-open">
                                {renderActive(item.submenuKey)}
                              </div>
                            )}
                          </>
                        ) : (
                          <LocalizedClientLink
                            href={item.href}
                            className="flex items-center justify-between py-4 px-2 text-gray-900 hover:text-black transition-all duration-200 font-medium text-sm tracking-wide uppercase"
                            onClick={closeMenu}
                          >
                            <span>{item.name}</span>
                          </LocalizedClientLink>
                        )}
                      </div>
                    ))}
                  </nav>

                  <div className="mt-8 pt-6 border-t border-gray-100 space-y-4">
                     <LocalizedClientLink
                        href="/account"
                        className="flex items-center gap-2 text-gray-900 font-medium text-sm uppercase px-2"
                        onClick={closeMenu}
                      >
                        <span>MY ACCOUNT</span>
                      </LocalizedClientLink>
                      <div className="flex items-center gap-2 text-gray-900 font-medium text-sm px-2">
                         <span>+91 8810 302 406</span>
                      </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default SideMenu
