import { Truck, Banknote, RefreshCcw, Undo2, Award } from "lucide-react"

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "Get your jewellery at your doorstep",
  },
  {
    icon: Banknote,
    title: "30 Days Money-back Guaranteed",
    description: "We promise 100% money back on the product returned.",
  },
  {
    icon: RefreshCcw,
    title: "Lifetime exchange",
    description: "We promise an upgrade your old jewellery anytime you want",
  },
  {
    icon: Undo2,
    title: "Easy Return",
    description: "We are committed to a no-questions-asked, 30-day return policy",
  },
  {
    icon: Award,
    title: "One-year Warranty",
    description: "We promise to repair your damaged piece within one year of purchase free of cost.",
  },
]

const Features = () => {
  return (
    <div className="py-12 bg-white">
      <div className="content-container">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col items-center text-center">
              <div className="mb-4 p-2">
                <feature.icon strokeWidth={1} className="text-black w-16 h-16 md:w-12 md:h-12" />
              </div>
              <h3 className="text-base font-medium mb-2 text-black">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed max-w-[200px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Features
