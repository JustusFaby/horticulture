"use client"

import { useRouter } from "next/navigation"
import Image from "next/image"
import { ChevronRight, Sprout, Zap } from "lucide-react"
import { seedTranslations } from "../data/translations"

export default function SeedCard({ seed, language }) {
  const router = useRouter()
  const seedNameKey = seed.id.toLowerCase()
  const translatedName = seedTranslations[language][seedNameKey] || seed.name

  const handleClick = () => {
    router.push(`/seed/${seed.id}`)
  }

  return (
    <div
      onClick={handleClick}
      className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-fuchsia-200 hover:border-fuchsia-500 bg-white cursor-pointer"
    >
      <div className="p-6 bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50 border-b border-fuchsia-100 group-hover:from-rose-100 group-hover:to-fuchsia-100 transition-colors duration-300">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Sprout size={20} className="text-fuchsia-600" />
              <h3 className="text-2xl font-bold text-fuchsia-900 font-playfair">{translatedName}</h3>
            </div>
            <p className="text-sm text-fuchsia-700 italic font-light">{seed.scientificName}</p>
          </div>
          <ChevronRight
            size={24}
            className="text-fuchsia-600 transition-transform flex-shrink-0 duration-500 group-hover:translate-x-1"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 p-4 bg-white border-b border-fuchsia-100">
        <div className="h-48 bg-gradient-to-br from-rose-100 via-pink-100 to-fuchsia-100 flex items-center justify-center rounded-lg border-2 border-dashed border-fuchsia-300 relative overflow-hidden">
          {seed.plantImage ? (
            <Image
              src={seed.plantImage}
              alt={`${seed.name} plant`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100px, 150px"
            />
          ) : (
            <>
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-3 left-3 w-24 h-24 bg-rose-400 rounded-full blur-2xl"></div>
                <div className="absolute bottom-3 right-3 w-28 h-28 bg-fuchsia-400 rounded-full blur-2xl"></div>
              </div>
              <div className="text-center relative z-10">
                <Sprout size={40} className="mx-auto text-rose-500 mb-2" />
                <p className="text-rose-700 text-xs font-medium">Plant Image</p>
              </div>
            </>
          )}
        </div>

        <div className="h-48 bg-gradient-to-br from-amber-100 via-yellow-100 to-orange-100 flex items-center justify-center rounded-lg border-2 border-dashed border-amber-300 relative overflow-hidden">
          {seed.seedImage ? (
            <Image
              src={seed.seedImage}
              alt={`${seed.name} seed`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100px, 150px"
            />
          ) : (
            <>
              <div className="absolute inset-0 opacity-10">
                <div className="absolute top-3 left-3 w-24 h-24 bg-amber-400 rounded-full blur-2xl"></div>
                <div className="absolute bottom-3 right-3 w-28 h-28 bg-orange-400 rounded-full blur-2xl"></div>
              </div>
              <div className="text-center relative z-10">
                <Zap size={40} className="mx-auto text-amber-600 mb-2" />
                <p className="text-amber-700 text-xs font-medium">Seed Image</p>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="p-4 bg-gradient-to-r from-rose-50 to-fuchsia-50 text-center border-t border-fuchsia-100 group-hover:bg-gradient-to-r group-hover:from-rose-100 group-hover:to-fuchsia-100 transition-colors">
        <p className="text-fuchsia-700 font-semibold text-sm group-hover:text-fuchsia-900 transition-colors">View Details →</p>
      </div>
    </div>
  )
}
