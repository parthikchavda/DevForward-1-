import { Layout } from "@/components/kokonutui/layout"
import ResourceCard from "@/components/resource-card"

const iconsData = [
  {
    id: "1",
    title: "Lucide Icons",
    description: "Beautiful & consistent icon toolkit made by the community",
    image: "/placeholder.svg?height=200&width=300",
    category: "Icon Library",
    rating: 4.9,
    downloads: 1500000,
    url: "https://lucide.dev",
    tags: ["React", "Vue", "SVG"],
  },
  {
    id: "2",
    title: "Heroicons",
    description: "Beautiful hand-crafted SVG icons by the makers of Tailwind CSS",
    image: "/placeholder.svg?height=200&width=300",
    category: "SVG Icons",
    rating: 4.8,
    downloads: 2200000,
    url: "https://heroicons.com",
    tags: ["SVG", "Tailwind", "React"],
  },
  {
    id: "3",
    title: "Feather Icons",
    description: "Simply beautiful open source icons designed with care",
    image: "/placeholder.svg?height=200&width=300",
    category: "Minimalist",
    rating: 4.7,
    downloads: 1800000,
    url: "https://feathericons.com",
    tags: ["Minimalist", "Open Source", "SVG"],
  },
  {
    id: "4",
    title: "Font Awesome",
    description: "The web's most popular icon set and toolkit",
    image: "/placeholder.svg?height=200&width=300",
    category: "Icon Font",
    rating: 4.9,
    downloads: 8500000,
    url: "https://fontawesome.com",
    tags: ["Icon Font", "Popular", "Comprehensive"],
  },
  {
    id: "5",
    title: "Tabler Icons",
    description: "Over 4000 free SVG icons for web design",
    image: "/placeholder.svg?height=200&width=300",
    category: "Large Collection",
    rating: 4.6,
    downloads: 950000,
    url: "https://tabler-icons.io",
    tags: ["Large Set", "SVG", "Free"],
  },
  {
    id: "6",
    title: "Phosphor Icons",
    description: "Flexible icon family for interfaces, diagrams, presentations",
    image: "/placeholder.svg?height=200&width=300",
    category: "Flexible",
    rating: 4.5,
    downloads: 720000,
    url: "https://phosphoricons.com",
    tags: ["Flexible", "Multiple Weights", "Modern"],
  },
]

export default function IconsPage() {
  return (
    <Layout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Icon Collections</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Find the perfect icons for your user interfaces and designs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {iconsData.map((icon) => (
            <ResourceCard key={icon.id} {...icon} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
