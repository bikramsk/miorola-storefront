import { client } from "./sanity-client"

export const announcementQuery = `*[_type == "announcement"][0]`

export const getHeroSection = async () => {
  const query = `
    *[_type == "homepage"][0]{
      hero[] {
        desktopImage,
        mobileImage,
        title,
        subtitle,
        description,
        buttons[] {
          text,
          slug,
          variant
        },
        contentAlignment,
        textColor
      },
      categoryGrid[] {
        image,
        title,
        slug
      },
      consultation {
        title,
        description,
        subDescription,
        contactText,
        buttons[] {
          text,
          slug,
          variant
        }
      },
      labGrownSection {
        image,
        title,
        description,
        button {
          text,
          slug
        }
      },
      videoSection {
        title,
        description,
        button {
          text,
          slug,
          variant
        },
        "videoUrl": videoFile.asset->url
      },
      newsletterSection {
        title,
        disclaimer,
        followText,
        socialLinks {
          platform,
          url,
          icon
        }
      }
    }
  `
  return await client.fetch(query)
}
export const getEngagementRingsPage = async () => {
  const query = `
    *[_type == "engagementRingsPage"][0]{
      hero {
        desktopImage,
        mobileImage,
        title,
        subtitle,
        description,
        buttons[] {
          text,
          slug,
          variant
        },
        contentAlignment,
        textColor
      },
      chooseYourEngagementRings {
        heading,
        items[] {
          image,
          title,
          description,
          slug
        },
        button {
          text,
          slug
        }
      },
      bespokeSection {
        image,
        mobileImage,
        topHeading,
        title,
        description,
        button {
          text,
          slug
        }
      },
      shopByMetal {
        heading,
        items[] {
          image,
          name,
          slug
        }
      },
      shopByPrice {
        heading,
        items[] {
          label,
          slug
        }
      },
      designExplained {
        heading,
        items[] {
          title,
          description
        }
      },
      bottomDescription,
      faq {
        heading,
        items[] {
          question,
          answer
        }
      }
    }
  `
  return await client.fetch(query)
}

export const getWeddingRingsPage = async () => {
  const query = `
    *[_type == "weddingRingsPage"][0]{
      hero {
        desktopImage,
        mobileImage,
        title,
        subtitle,
        description,
        buttons[] {
          text,
          slug,
          variant
        },
        contentAlignment,
        textColor
      },
      chooseYourWeddingRings {
        heading,
        items[] {
          image,
          title,
          description,
          slug
        },
        button {
          text,
          slug
        }
      },
      bespokeSection {
        image,
        mobileImage,
        topHeading,
        title,
        description,
        button {
          text,
          slug
        }
      },
      shopByMetal {
        heading,
        items[] {
          image,
          name,
          slug
        }
      },
      shopByPrice {
        heading,
        items[] {
          label,
          slug
        }
      },
      designExplained {
        heading,
        items[] {
          title,
          description
        }
      },
      bottomDescription,
      faq {
        heading,
        items[] {
          question,
          answer
        }
      }
    }
  `
  return await client.fetch(query)
}

export const getGemstonesPage = async () => {
  const query = `
    *[_type == "gemstonesPage"][0]{
      hero {
        desktopImage,
        mobileImage,
        title,
        subtitle,
        description,
        buttons[] {
          text,
          slug,
          variant
        },
        contentAlignment,
        textColor
      },
      chooseYourGemstones {
        heading,
        items[] {
          image,
          title,
          description,
          slug
        },
        button {
          text,
          slug
        }
      },
      bespokeSection {
        image,
        mobileImage,
        topHeading,
        title,
        description,
        button {
          text,
          slug
        }
      },
      shopByMetal {
        heading,
        items[] {
          image,
          name,
          slug
        }
      },
      shopByPrice {
        heading,
        items[] {
          label,
          slug
        }
      },
      designExplained {
        heading,
        items[] {
          title,
          description
        }
      },
      bottomDescription,
      faq {
        heading,
        items[] {
          question,
          answer
        }
      }
    }
  `
  return await client.fetch(query)
}
