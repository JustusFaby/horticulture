"use client"

import { useState, useEffect } from "react"
import SeedCard from "./SeedCard"
import { seedData } from "../data/seedsData"
import { ChevronLeft } from "lucide-react"

const categoryTranslations = {
  en: {
    flowers: "Flowers",
    vegetables: "Vegetables",
    fruits: "Fruits",
    spices: "Spices & Plantation",
    viewSeeds: "View Seeds",
    backToCategories: "Back to Categories",
  },
  ta: {
    flowers: "மலர்கள்",
    vegetables: "காய்கறிகள்",
    fruits: "பழங்கள்",
    spices: "மசாலா மற்றும் நடவு",
    viewSeeds: "விதைகளைக் காண்க",
    backToCategories: "வகைகளுக்கு திரும்ப",
  },
}

export default function SeedCatalog({ language }) {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const t = categoryTranslations[language]

  useEffect(() => {
    setSelectedCategory(null)
  }, [language])

  const categories = [
    { key: "flowers", label: t.flowers },
    { key: "vegetables", label: t.vegetables },
    { key: "fruits", label: t.fruits },
    { key: "spices", label: t.spices },
  ]

  // View 1: Category List
  if (!selectedCategory) {
    return (
      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-4xl font-bold text-fuchsia-900 mb-4 font-playfair">Horticulture Seed Categories</h2>
          <p className="text-gray-600">Select a category to explore our premium horticulture seeds</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const seedCount = seedData[category.key].length
            return (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className="group relative overflow-hidden rounded-2xl bg-white border-2 border-fuchsia-200 hover:border-fuchsia-500 transition-all duration-300 shadow-lg hover:shadow-2xl p-8 text-left"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-fuchsia-900 mb-2 group-hover:text-fuchsia-700 transition-colors">
                    {category.label}
                  </h3>
                  <p className="text-fuchsia-700 font-semibold">{seedCount} seeds</p>
                  <p className="text-fuchsia-600 mt-4 text-sm group-hover:text-fuchsia-700 transition-colors">{t.viewSeeds} →</p>
                </div>
              </button>
            )
          })}
        </div>
      </main>
    )
  }

  // View 2: Seed Cards for Selected Category
  const currentCategory = categories.find((c) => c.key === selectedCategory)
  const seeds = seedData[selectedCategory]

  return (
    <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
      {/* Back Button */}
      <button
        onClick={() => setSelectedCategory(null)}
        className="flex items-center gap-2 text-fuchsia-700 hover:text-fuchsia-900 font-semibold mb-8 transition-colors"
      >
        <ChevronLeft size={20} />
        {t.backToCategories}
      </button>

      {/* Category Title */}
      <div className="mb-8">
        <h2 className="text-4xl font-bold text-fuchsia-900 mb-2 font-playfair">{currentCategory.label}</h2>
        <p className="text-gray-600">{seeds.length} seeds available in this category</p>
      </div>

      {/* Seed Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {seeds.map((seed) => (
          <SeedCard
            key={seed.id}
            seed={seed}
            language={language}
          />
        ))}
      </div>
    </main>
  )
}
