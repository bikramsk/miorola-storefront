import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { clx } from "@medusajs/ui"

type BreadcrumbProps = {
  items: {
    label: string
    href?: string
  }[]
  className?: string
}

const Breadcrumb = ({ items, className }: BreadcrumbProps) => {
  return (
    <nav className={clx("flex py-4 text-sm text-gray-500", className)}>
      <ol className="flex items-center space-x-2">
        {items.map((item, index) => (
          <li key={index} className="flex items-center">
            {index > 0 && <span className="mx-2 text-gray-300">/</span>}
            {item.href ? (
              <LocalizedClientLink
                href={item.href}
                className="hover:text-black transition-colors"
              >
                {item.label}
              </LocalizedClientLink>
            ) : (
              <span className="text-black font-medium">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default Breadcrumb
