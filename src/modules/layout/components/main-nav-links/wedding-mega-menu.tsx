import React from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@medusajs/ui"


interface WeddingMegaMenuProps {
  isOpen: boolean
}

const designs = [
  { name: "Plain Bands", slug: "woman-plain-bands" },
  { name: "Diamond Rings", slug: "woman-diamond-rings" },
  { name: "Eternity Rings", slug: "eternity-diamond-rings" },
  { name: "Statement Rings", slug: "staement-rings" },
];

const WeddingMegaMenu: React.FC<WeddingMegaMenuProps> = ({ isOpen }) => {
  return (
    <div 
      className={clx(
        "absolute top-full left-0 w-full bg-white border-b border-ui-border-base shadow-2xl z-[1000] transition-all duration-300 ease-in-out font-sans",
        isOpen ? "opacity-100 translate-y-0 visible pointer-events-auto" : "opacity-0 -translate-y-4 invisible pointer-events-none"
      )}
    >
      <div className="absolute -top-4 left-0 w-full h-4 bg-transparent" />
      
      <div className="content-container py-8 flex items-start gap-10 justify-start">
      
        <div className="w-56 space-y-8 shrink-0">
          <div>
            <h3 className="text-sm mb-2 text-gray-900 font-bold tracking-tight">Shop By Designs</h3>
            <div className="flex items-start gap-4">
               <div className="w-16 h-16 shrink-0 rounded-sm overflow-hidden border border-gray-100">
                  <img 
                    src="/menu/wedding-design-gold.jpg" 
                    alt="Designs" 
                    className="w-full h-full object-contain"
                  />
               </div>
               <ul className="space-y-2">
                 {designs.map((item) => (
                   <li key={item.name}>
                     <LocalizedClientLink 
                       href={`/wedding-rings/${item.slug}`} 
                       className="text-[13px] font-medium text-gray-600 hover:text-black transition-colors"
                     >
                       {item.name}
                     </LocalizedClientLink>
                   </li>
                 ))}
               </ul>
            </div>
          </div>

          {/* <div className="pt-6 border-t border-gray-100">
            <h3 className="text-sm mb-2 text-gray-900 font-bold tracking-tight">Shop By Metal</h3>
            <ul className="space-y-2.5">
              {[
                { name: "Yellow Gold", color: "#E5C16C" },
                { name: "White Gold", color: "#E5E5E5" },
                { name: "Rose Gold", color: "#D4A38E" },
                { name: "Platinum", color: "#A8A8A8" },
              ].map((metal) => (
                <li key={metal.name}>
                  <LocalizedClientLink href={`/wedding-rings?metal=${metal.name.toLowerCase()}`} className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
                    <div className="w-4 h-4 rounded-full border border-gray-300 shadow-sm" style={{ backgroundColor: metal.color }} />
                    <span className="text-[13px] font-medium">{metal.name}</span>
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div> */}
             <div>
            <h3 className="text-sm mb-2 text-gray-900 font-bold tracking-tight">Shop By Designs</h3>
            <div className="flex items-start gap-4">
               <div className="w-16 h-16 shrink-0 rounded-sm overflow-hidden border border-gray-100">
                  <img 
                    src="/menu/wedding-design-gold.jpg" 
                    alt="Designs" 
                    className="w-full h-full object-contain"
                  />
               </div>
               <ul className="space-y-2">
                 {designs.map((item) => (
                   <li key={item.name}>
                     <LocalizedClientLink 
                       href={`/wedding-rings/${item.slug}`} 
                       className="text-[13px] font-medium text-gray-600 hover:text-black transition-colors"
                     >
                       {item.name}
                     </LocalizedClientLink>
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>

      
        <div className="w-80 flex flex-col items-center justify-center text-center px-10 border-x border-gray-100 shrink-0">
          <div className="relative w-full max-w-[150px] aspect-square mb-3">
            <img 
              src="/menu/wedding-main-ring.jpg" 
              alt="Wedding Rings" 
              className="w-full h-full object-contain"
            />
          </div>
          <h3 className="text-sm mb-2 text-gray-900 font-bold tracking-tight">All Wedding Rings</h3>
          <p className="text-[12px] text-gray-500 max-w-[240px] mb-4 leading-normal font-medium">
            Seal your love with a symbol of eternity. Explore our handcrafted wedding bands.
          </p>
          <LocalizedClientLink 
            href="/wedding-rings/all-products" 
            className="border border-black px-8 py-2 text-[10px] uppercase font-bold tracking-[0.1em] hover:bg-black hover:text-white transition-all duration-300"
          >
            Shop Now
          </LocalizedClientLink>
        </div>

       
        <div className="flex gap-10 items-start justify-start flex-1 min-w-0">
          <div className="w-56 space-y-6 shrink-0">
             <div className="space-y-4">
               <div>
                  <h3 className="text-sm mb-2 text-gray-900 font-bold tracking-tight">Wedding Rings</h3>
                  <p className="text-[11px] text-gray-500 mb-3 leading-tight font-medium">
                    Designed for your special day.
                  </p>
                  <LocalizedClientLink 
                    href="/wedding-rings" 
                    className="border border-gray-200 px-4 py-1.5 text-[9px] font-bold uppercase tracking-widest hover:border-black transition-all inline-block"
                  >
                    View All
                  </LocalizedClientLink>
               </div>
             </div>

             <div className="pt-6 border-t border-gray-100">
               <div className="w-full max-w-[150px] shrink-0 bg-gray-50 rounded-sm overflow-hidden">
                  <img src="/menu/wedding-side-ring.jpg" alt="Featured Wedding" className="w-full h-full object-contain" />
               </div>
             </div>
          </div>

          <div className="w-64 space-y-8 shrink-0">
            <div>
              <h3 className="text-sm mb-2 text-gray-900 font-bold tracking-tight">Miorola Collections</h3>
              <div className="flex items-start gap-4">
                 <div className="w-16 h-16 shrink-0 rounded-sm overflow-hidden border border-gray-100">
                    <img src="/menu/wedding-collection.jpg" alt="Collections" className="w-full h-full object-contain" />
                 </div>
                 <ul className="space-y-2">
                   {["Round", "Princess", "Cushion", "Baguette"].map((item) => (
                     <li key={item}>
                       <LocalizedClientLink 
                         href={`/collections/${item.toLowerCase().replace(/ /g, '-')}`} 
                         className="text-[13px] font-medium text-gray-600 hover:text-black transition-colors"
                       >
                         {item}
                       </LocalizedClientLink>
                     </li>
                   ))}
                 </ul>
              </div>
            </div>

            {/* <div className="pt-6 border-t border-gray-100">
              <h3 className="text-sm mb-2 text-gray-900 font-bold tracking-tight">Wedding Guide</h3>
              <ul className="space-y-3">
                {[
                  { name: "Metal Guide", icon: <Hammer size={14} strokeWidth={1.5} /> },
                  { name: "Ring Size Guide", icon: <Ruler size={14} strokeWidth={1.5} /> },
                ].map((item) => (
                  <li key={item.name}>
                    <LocalizedClientLink href={`/education/${item.name.toLowerCase().replace(/ /g, '-')}`} className="flex items-center gap-3 group">
                      <div className="w-7 h-7 flex items-center justify-center bg-gray-50 rounded-sm group-hover:bg-gray-100 transition-colors">
                        {item.icon}
                      </div>
                      <span className="text-[13px] font-medium text-gray-600 group-hover:text-black transition-colors">{item.name}</span>
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div> */}
               <div className="pt-6 border-t border-gray-100">
            <h3 className="text-sm mb-2 text-gray-900 font-bold tracking-tight">Shop By Metal</h3>
            <ul className="space-y-2.5">
              {[
                { name: "Yellow Gold", color: "#E5C16C" },
                { name: "White Gold", color: "#E5E5E5" },
                { name: "Rose Gold", color: "#D4A38E" },
                { name: "Platinum", color: "#A8A8A8" },
              ].map((metal) => (
                <li key={metal.name}>
                  <LocalizedClientLink href={`/wedding-rings?metal=${metal.name.toLowerCase()}`} className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors">
                    <div className="w-4 h-4 rounded-full border border-gray-300 shadow-sm" style={{ backgroundColor: metal.color }} />
                    <span className="text-[13px] font-medium">{metal.name}</span>
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div> 
          </div>
        </div>
      </div>
    </div>
  )
}

export default WeddingMegaMenu
