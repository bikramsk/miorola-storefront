"use client"


import {
  Facebook,
  Instagram,
  Youtube,
  Twitter,
  PinIcon as Pinterest,
} from "lucide-react"

const socials = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/miorolajewellery",
    icon: Facebook,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/miorolajewellery",
    icon: Instagram,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/channel/UCb2EbJojWzE2dwUUpSksXtg",
    icon: Youtube,
  },
  {
    name: "Twitter",
    href: "https://www.twitter.com/miorolajewelry",
    icon: Twitter,
  },
  {
    name: "Pinterest",
    href: "https://in.pinterest.com/miorolajewellery",
    icon: Pinterest,
  },
]

const SocialFollow = () => {
  return (
    <div className="bg-[#F1F1F1] py-10">
      <div className="content-container flex flex-col items-center text-center max-w-4xl mx-auto px-4">
        
        <div className="flex gap-6 mb-8">
          {socials.map((social, index) => {
            const Icon = social.icon

            return (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  w-14 h-14
                  flex items-center justify-center
                  rounded-full
                  bg-white
                  border border-gray-200
                  shadow-sm
                  text-gray-800
                  hover:text-black
                  transition-all
                "
                aria-label={social.name}
              >
               
                <Icon size={20} strokeWidth={2.5}  />
              </a>
            )
          })}
        </div>

     
        <p className="italic text-lg md:text-xl text-gray-800 font-serif tracking-wide font-medium">
          Follow us on social media
        </p>
      </div>
    </div>
  )
}

export default SocialFollow
