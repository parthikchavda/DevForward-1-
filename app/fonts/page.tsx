import { Layout } from "@/components/kokonutui/layout"
import ResourceCard from "@/components/resource-card"

const fontsData = [
  {
    id: "1",
    title: "Google Fonts",
    description: "Free and open source font families optimized for the web",
    image: "/placeholder.svg?height=200&width=300",
    category: "Web Fonts",
    rating: 4.9,
    downloads: 10000000,
    url: "https://fonts.google.com",
    tags: ["Free", "Web Safe", "Open Source"],
  },
  {
    id: "2",
    title: "Font Squirrel",
    description: "Free fonts for commercial use with @font-face kits",
    image: "/placeholder.svg?height=200&width=300",
    category: "Commercial",
    rating: 4.8,
    downloads: 2500000,
    url: "https://fontsquirrel.com",
    tags: ["Commercial", "Font-face", "Free"],
  },
  {
    id: "3",
    title: "DaFont",
    description: "Archive of freely downloadable fonts for Windows and Mac",
    image: "/placeholder.svg?height=200&width=300",
    category: "Display Fonts",
    rating: 4.6,
    downloads: 5000000,
    url: "https://dafont.com",
    tags: ["Display", "Decorative", "Free"],
  },
  {
    id: "4",
    title: "Adobe Fonts",
    description: "Thousands of fonts from Adobe and partners for Creative Cloud",
    image: "/placeholder.svg?height=200&width=300",
    category: "Premium",
    rating: 4.9,
    downloads: 1800000,
    url: "https://fonts.adobe.com",
    tags: ["Premium", "Professional", "Adobe"],
  },
  {
    id: "5",
    title: "1001 Fonts",
    description: "Free fonts for download with commercial use licenses",
    image: "/placeholder.svg?height=200&width=300",
    category: "Free Fonts",
    rating: 4.5,
    downloads: 3200000,
    url: "https://1001fonts.com",
    tags: ["Free", "Commercial", "Variety"],
  },
  {
    id: "6",
    title: "Font Library",
    description: "Open source font library with web font hosting",
    image: "/placeholder.svg?height=200&width=300",
    category: "Open Source",
    rating: 4.4,
    downloads: 890000,
    url: "https://fontlibrary.org",
    tags: ["Open Source", "Web Fonts", "Hosting"],
  },
]

export default function FontsPage() {
  return (
    <Layout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Font Libraries</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover beautiful typography resources for your web projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fontsData.map((font) => (
            <ResourceCard key={font.id} {...font} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
