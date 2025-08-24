import { Layout } from "@/components/kokonutui/layout"
import ResourceCard from "@/components/resource-card"

const themesData = [
  {
    id: "1",
    title: "Modern Portfolio Template",
    description: "Clean and responsive portfolio template with dark mode support",
    image: "/modern-portfolio-template.png",
    category: "Portfolio",
    rating: 4.8,
    downloads: 12500,
    url: "https://example.com/theme1",
    tags: ["React", "Tailwind", "Dark Mode"],
  },
  {
    id: "2",
    title: "E-commerce Dashboard",
    description: "Complete admin dashboard for e-commerce applications",
    image: "/ecommerce-dashboard-template.png",
    category: "Dashboard",
    rating: 4.9,
    downloads: 8900,
    url: "https://example.com/theme2",
    tags: ["Vue", "Bootstrap", "Charts"],
  },
  {
    id: "3",
    title: "Landing Page Kit",
    description: "Collection of modern landing page components and templates",
    image: "/landing-page-template-kit.png",
    category: "Landing",
    rating: 4.7,
    downloads: 15600,
    url: "https://example.com/theme3",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: "4",
    title: "Blog Theme Minimal",
    description: "Minimalist blog theme with typography focus",
    image: "/minimal-blog-theme-template.png",
    category: "Blog",
    rating: 4.6,
    downloads: 7200,
    url: "https://example.com/theme4",
    tags: ["WordPress", "PHP", "Minimal"],
  },
  {
    id: "5",
    title: "SaaS Application UI",
    description: "Complete UI kit for SaaS applications with components",
    image: "/saas-application-ui-template.png",
    category: "SaaS",
    rating: 4.9,
    downloads: 11300,
    url: "https://example.com/theme5",
    tags: ["React", "TypeScript", "Figma"],
  },
  {
    id: "6",
    title: "Restaurant Website",
    description: "Beautiful restaurant website template with menu showcase",
    image: "/restaurant-website-template.png",
    category: "Business",
    rating: 4.5,
    downloads: 5800,
    url: "https://example.com/theme6",
    tags: ["HTML", "CSS", "jQuery"],
  },
]

export default function ThemesPage() {
  return (
    <Layout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Free Themes & Templates</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Discover and download high-quality website themes and templates for your projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {themesData.map((theme) => (
            <ResourceCard key={theme.id} {...theme} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
