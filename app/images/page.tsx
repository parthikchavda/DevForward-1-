import { Layout } from "@/components/kokonutui/layout"
import ResourceCard from "@/components/resource-card"

const imagesData = [
  {
    id: "1",
    title: "Unsplash",
    description: "Beautiful free photos and images from talented photographers worldwide",
    image: "/unsplash-photography-website.png",
    category: "Photos",
    rating: 4.9,
    downloads: 50000,
    url: "https://unsplash.com",
    tags: ["Photography", "Free", "High-res"],
  },
  {
    id: "2",
    title: "Pexels",
    description: "Free stock photos, royalty free images & videos shared by creators",
    image: "/pexels-stock-photos-website.png",
    category: "Stock Photos",
    rating: 4.8,
    downloads: 45000,
    url: "https://pexels.com",
    tags: ["Stock", "Videos", "Free"],
  },
  {
    id: "3",
    title: "Pixabay",
    description: "Stunning free images & royalty free stock photos, vectors and videos",
    image: "/pixabay-free-images-website.png",
    category: "Mixed Media",
    rating: 4.7,
    downloads: 38000,
    url: "https://pixabay.com",
    tags: ["Vectors", "Illustrations", "Photos"],
  },
  {
    id: "4",
    title: "Freepik",
    description: "Free vectors, stock photos, PSD and icons for your designs",
    image: "/freepik-design-resources-website.png",
    category: "Design Assets",
    rating: 4.6,
    downloads: 42000,
    url: "https://freepik.com",
    tags: ["Vectors", "PSD", "Icons"],
  },
  {
    id: "5",
    title: "Burst by Shopify",
    description: "Free stock photos for websites, presentations, and commercial use",
    image: "/burst-shopify-stock-photos.png",
    category: "Commercial",
    rating: 4.5,
    downloads: 25000,
    url: "https://burst.shopify.com",
    tags: ["Commercial", "Business", "Free"],
  },
  {
    id: "6",
    title: "StockVault",
    description: "Free graphics, photos, fonts, templates and more design resources",
    image: "/stockvault-free-graphics-website.png",
    category: "Graphics",
    rating: 4.4,
    downloads: 18000,
    url: "https://stockvault.net",
    tags: ["Graphics", "Templates", "Fonts"],
  },
]

export default function ImagesPage() {
  return (
    <Layout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Images & Graphics</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Find the perfect images, photos, and graphics for your web projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {imagesData.map((image) => (
            <ResourceCard key={image.id} {...image} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
