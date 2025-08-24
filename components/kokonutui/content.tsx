import { Download, Star, Chrome, Type, Shapes, ImageIcon } from "lucide-react"
import List01 from "./list-01"
import List02 from "./list-02"
import List03 from "./list-03"

export default function () {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23]">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2 ">
            <Download className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50" />
            Popular Downloads
          </h2>
          <div className="flex-1">
            <List01 className="h-full" />
          </div>
        </div>
        <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23]">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2">
            <Star className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50" />
            Top Rated Resources
          </h2>
          <div className="flex-1">
            <List02 className="h-full" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23]">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2">
            <Chrome className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50" />
            Chrome Extensions
          </h2>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 dark:bg-[#1F1F23] rounded-lg">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white">Web Developer Tools</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Essential dev tools collection</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-[#1F1F23] rounded-lg">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white">Color Picker Pro</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Advanced color selection</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-[#1F1F23] rounded-lg">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white">Responsive Viewer</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Test responsive designs</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23]">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2">
            <Type className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50" />
            Font Resources
          </h2>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 dark:bg-[#1F1F23] rounded-lg">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white">Google Fonts</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Free web fonts library</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-[#1F1F23] rounded-lg">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white">Font Squirrel</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Commercial-use fonts</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-[#1F1F23] rounded-lg">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white">DaFont</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Creative font collection</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col border border-gray-200 dark:border-[#1F1F23]">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2">
            <Shapes className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50" />
            Icon Libraries
          </h2>
          <div className="space-y-3">
            <div className="p-3 bg-gray-50 dark:bg-[#1F1F23] rounded-lg">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white">Lucide Icons</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Beautiful & consistent icons</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-[#1F1F23] rounded-lg">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white">Heroicons</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Tailwind CSS icons</p>
            </div>
            <div className="p-3 bg-gray-50 dark:bg-[#1F1F23] rounded-lg">
              <h3 className="font-medium text-sm text-gray-900 dark:text-white">Feather Icons</h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">Simply beautiful icons</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-[#0F0F12] rounded-xl p-6 flex flex-col items-start justify-start border border-gray-200 dark:border-[#1F1F23]">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left flex items-center gap-2">
          <ImageIcon className="w-3.5 h-3.5 text-zinc-900 dark:text-zinc-50" />
          Recently Added Resources
        </h2>
        <List03 />
      </div>
    </div>
  )
}
