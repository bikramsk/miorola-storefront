import { client } from "@lib/sanity-client"
import { announcementQuery } from "@lib/sanity-queries"

export async function getAnnouncement() {
  const announcement = await client.fetch(announcementQuery)
  return announcement
}
