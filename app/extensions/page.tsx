import { Layout } from "@/components/kokonutui/layout"
import ResourceCard from "@/components/resource-card"

const extensionsData = [
  {
    id: "1",
    title: "React Developer Tools",
    description: "Debug React component hierarchies in Chrome Developer Tools",
    image: "/react-developer-tools-chrome-extension.png",
    category: "Development",
    rating: 4.9,
    downloads: 2500000,
    url: "https://chrome.google.com/webstore/detail/react-developer-tools",
    tags: ["React", "Debug", "Development"],
  },
  {
    id: "2",
    title: "Vue.js devtools",
    description: "Browser devtools extension for debugging Vue.js applications",
    image: "/vue-devtools-chrome-extension.png",
    category: "Development",
    rating: 4.8,
    downloads: 1800000,
    url: "https://chrome.google.com/webstore/detail/vuejs-devtools",
    tags: ["Vue", "Debug", "Development"],
  },
  {
    id: "3",
    title: "ColorZilla",
    description: "Advanced eyedropper, color picker, gradient generator and more",
    image: "/colorzilla-color-picker-extension.png",
    category: "Design",
    rating: 4.7,
    downloads: 3200000,
    url: "https://chrome.google.com/webstore/detail/colorzilla",
    tags: ["Color", "Design", "Eyedropper"],
  },
  {
    id: "4",
    title: "Web Developer",
    description: "Adds various web developer tools to the browser",
    image: "/web-developer-tools-chrome-extension.png",
    category: "Development",
    rating: 4.6,
    downloads: 1500000,
    url: "https://chrome.google.com/webstore/detail/web-developer",
    tags: ["Tools", "Development", "Debug"],
  },
  {
    id: "5",
    title: "Lighthouse",
    description: "Generate reports on performance, accessibility, and more",
    image: "/lighthouse-chrome-extension.png",
    category: "Performance",
    rating: 4.8,
    downloads: 2100000,
    url: "https://chrome.google.com/webstore/detail/lighthouse",
    tags: ["Performance", "SEO", "Accessibility"],
  },
  {
    id: "6",
    title: "JSON Viewer",
    description: "Beautiful JSON viewer and formatter for Chrome",
    image: "/json-viewer-chrome-extension.png",
    category: "Utility",
    rating: 4.5,
    downloads: 890000,
    url: "https://chrome.google.com/webstore/detail/json-viewer",
    tags: ["JSON", "Formatter", "Utility"],
  },
]

export default function ExtensionsPage() {
  return (
    <Layout>
      <div className="p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Chrome Extensions</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Essential Chrome extensions to boost your web development productivity
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {extensionsData.map((extension) => (
            <ResourceCard key={extension.id} {...extension} />
          ))}
        </div>
      </div>
    </Layout>
  )
}
