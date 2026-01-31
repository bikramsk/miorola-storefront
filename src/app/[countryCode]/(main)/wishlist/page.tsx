import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your wishlist",
}

export default function WishlistPage() {
  return (
    <div className="py-12">
      <div className="content-container text-center">
        <h1 className="text-2xl-semi">Wishlist</h1>
        <p className="text-small-regular text-ui-fg-base">
          Your wishlist is currently empty.
        </p>
      </div>
    </div>
  )
}
