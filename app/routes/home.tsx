import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "UnoCSS Production Build Bug Reproduction" },
    { name: "description", content: "Demonstrates UnoCSS + React Router 7 + Vite Environment API issue" },
  ];
}

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="max-w-2xl mx-auto p-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 space-y-4">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            UnoCSS Production Build Bug
          </h1>

          <div className="border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 p-4">
            <p className="text-sm text-blue-700 dark:text-blue-300">
              <strong>Expected:</strong> All utility classes should be generated in production build
            </p>
          </div>

          <div className="border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20 p-4">
            <p className="text-sm text-red-700 dark:text-red-300">
              <strong>Actual:</strong> CSS classes are missing in production build (global mode)
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
              Classes Used in This Component:
            </h2>
            <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 space-y-1">
              <li>Layout: <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">flex, items-center, justify-center</code></li>
              <li>Spacing: <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">p-8, p-6, p-4, space-y-4</code></li>
              <li>Colors: <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">bg-white, bg-gray-100, text-gray-900</code></li>
              <li>Borders: <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">border-l-4, border-blue-500, rounded-lg</code></li>
              <li>Typography: <code className="bg-gray-200 dark:bg-gray-700 px-2 py-1 rounded">text-3xl, font-bold, text-sm</code></li>
            </ul>
          </div>

          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Check the production build CSS file - if these classes are missing, the bug is reproduced.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
