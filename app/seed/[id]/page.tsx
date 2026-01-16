"use client"

import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { useState, useEffect } from "react"
import { ChevronLeft, Droplets, Sun, Cloud, Zap, Sprout } from "lucide-react"
import { seedData } from "@/src/data/seedsData"
import { seedTranslations } from "@/src/data/translations"
import { seedContentTranslations } from "@/src/data/seedContentTranslations"

const detailTranslations = {
  en: {
    scientificName: "Scientific Name",
    description: "Description",
    family: "Seed Family",
    origin: "Origin",
    soilType: "Suitable Soil Type",
    waterNeeds: "Water Needs",
    sunlight: "Sunlight Required",
    plantingSeason: "Planting Season",
    harvestTime: "Harvest Time",
    seedDepth: "Seed Depth",
    spacing: "Spacing",
    germination: "Germination",
    storageLife: "Storage Life",
    floralbiology: "Floral Biology",
    pollination: "Pollination Behaviour",
    seedStructure: "Seed Structure",
    dormancy: "Seed Dormancy",
    preSowing: "Pre-sowing Treatments",
    fertilizer: "Fertilizer Requirements",
    irrigation: "Irrigation Requirements",
    maturityIndex: "Maturity Index",
    harvest: "Harvest Method",
    storage: "Storage Conditions",
    benefits: "Benefits & Tips",
    plantImage: "Plant/Fruit Image",
    seedImage: "Seed Appearance",
    backToSeeds: "Back to Seeds",
  },
  ta: {
    scientificName: "அறிவியல் பெயர்",
    description: "விளக்கம்",
    family: "விதை குடும்பம்",
    origin: "தோற்றம்",
    soilType: "பொருத்தமான மண் வகை",
    waterNeeds: "நீர் தேவை",
    sunlight: "தேவையான சூரியவெளிச்சம்",
    plantingSeason: "நடவு பருவம்",
    harvestTime: "அறுவடை நேரம்",
    seedDepth: "விதை ஆழம்",
    spacing: "இடைவெளி",
    germination: "முளைப்பு",
    storageLife: "சேமிப்பு காலம்",
    floralbiology: "பூ உயிரியல்",
    pollination: "மகரந்த சேர்க்கை",
    seedStructure: "விதை கட்டமைப்பு",
    dormancy: "விதை உறங்கும் நிலை",
    preSowing: "விதைப்பதற்கு முந்தைய சிகிச்சை",
    fertilizer: "உரம் தேவை",
    irrigation: "பாசன தேவை",
    maturityIndex: "முதிர்ச்சி குறியீடு",
    harvest: "அறுவடை முறை",
    storage: "சேமிப்பு நிலைமைகள்",
    benefits: "நன்மைகள் & குறிப்புகள்",
    plantImage: "தாவரம்/பழ படம்",
    seedImage: "விதை தோற்றம்",
    backToSeeds: "விதைகளுக்கு திரும்பவும்",
  },
}

export default function SeedDetailPage() {
  const params = useParams()
  const router = useRouter()
  const seedId = params.id as string
  const [language, setLanguage] = useState("en")

  const t = detailTranslations[language as keyof typeof detailTranslations]

  // Find the seed in all categories
  let seed = null
  for (const category in seedData) {
    const found = (seedData as any)[category].find((s: any) => s.id === seedId)
    if (found) {
      seed = found
      break
    }
  }

  if (!seed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-emerald-900 mb-4">Seed Not Found</h1>
          <button
            onClick={() => router.back()}
            className="text-emerald-600 hover:text-emerald-800 font-semibold flex items-center gap-2 mx-auto"
          >
            <ChevronLeft size={20} />
            Go Back
          </button>
        </div>
      </div>
    )
  }

  const translatedName = seedTranslations[language as keyof typeof seedTranslations][seedId as keyof typeof seedTranslations["en"]] || seed.name

  const getContent = (field: string) => {
    if (language === "ta" && seedContentTranslations[seedId as keyof typeof seedContentTranslations]) {
      return (seedContentTranslations[seedId as keyof typeof seedContentTranslations] as any)[field] || (seed as any)[field]
    }
    return (seed as any)[field]
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-emerald-600 via-teal-500 to-cyan-600 text-white">
        <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
          >
            <ChevronLeft size={20} />
            {t.backToSeeds}
          </button>

          <div className="flex items-start justify-between gap-6">
            <div className="flex-1">
              <h1 className="text-5xl font-bold mb-2 font-playfair">{translatedName}</h1>
              <p className="text-emerald-100 text-lg italic">{seed.scientificName}</p>
            </div>

            <button
              onClick={() => setLanguage(language === "en" ? "ta" : "en")}
              className="bg-white/20 backdrop-blur-lg hover:bg-white/30 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 border border-white/20 hover:border-white/40 whitespace-nowrap"
            >
              {language === "en" ? "Tamil" : "English"}
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Plant/Fruit Image */}
          <div className="h-80 bg-gradient-to-br from-emerald-100 via-teal-100 to-cyan-100 flex items-center justify-center rounded-2xl border-4 border-dashed border-emerald-300 relative overflow-hidden shadow-lg">
            {(seed as any).plantImage ? (
              <Image
                src={(seed as any).plantImage}
                alt={`${seed.name} plant`}
                fill
                className="object-cover"
              />
            ) : (
              <>
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-3 left-3 w-32 h-32 bg-emerald-400 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-3 right-3 w-40 h-40 bg-cyan-400 rounded-full blur-3xl"></div>
                </div>
                <div className="text-center relative z-10">
                  <Sprout size={60} className="mx-auto text-emerald-500 mb-4" />
                  <p className="text-emerald-700 text-lg font-medium">{t.plantImage}</p>
                </div>
              </>
            )}
          </div>

          {/* Seed Appearance Image */}
          <div className="h-80 bg-gradient-to-br from-amber-100 via-yellow-100 to-orange-100 flex items-center justify-center rounded-2xl border-4 border-dashed border-amber-300 relative overflow-hidden shadow-lg">
            {(seed as any).seedImage ? (
              <Image
                src={(seed as any).seedImage}
                alt={`${seed.name} seed`}
                fill
                className="object-cover"
              />
            ) : (
              <>
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-3 left-3 w-32 h-32 bg-amber-400 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-3 right-3 w-40 h-40 bg-orange-400 rounded-full blur-3xl"></div>
                </div>
                <div className="text-center relative z-10">
                  <Zap size={60} className="mx-auto text-amber-600 mb-4" />
                  <p className="text-amber-700 text-lg font-medium">{t.seedImage}</p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl border-2 border-blue-200 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <Droplets size={24} className="text-blue-600" />
              <span className="font-bold text-blue-900 uppercase tracking-wide text-sm">{t.waterNeeds}</span>
            </div>
            <p className="text-lg font-semibold text-blue-900">{getContent("waterNeeds")}</p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 p-6 rounded-xl border-2 border-amber-200 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <Sun size={24} className="text-amber-600" />
              <span className="font-bold text-amber-900 uppercase tracking-wide text-sm">{t.sunlight}</span>
            </div>
            <p className="text-lg font-semibold text-amber-900">{getContent("sunlight")}</p>
          </div>

          <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl border-2 border-orange-200 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <Cloud size={24} className="text-orange-600" />
              <span className="font-bold text-orange-900 uppercase tracking-wide text-sm">{t.plantingSeason}</span>
            </div>
            <p className="text-lg font-semibold text-orange-900">{getContent("plantingSeason")}</p>
          </div>

          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 p-6 rounded-xl border-2 border-emerald-200 shadow-lg">
            <div className="flex items-center gap-3 mb-3">
              <Zap size={24} className="text-emerald-600" />
              <span className="font-bold text-emerald-900 uppercase tracking-wide text-sm">{t.harvestTime}</span>
            </div>
            <p className="text-lg font-semibold text-emerald-900">{getContent("harvestTime")}</p>
          </div>
        </div>

        {/* Description */}
        <div className="bg-white rounded-xl p-8 shadow-lg mb-12 border-l-4 border-emerald-500">
          <h2 className="text-2xl font-bold text-emerald-900 mb-4">{t.description}</h2>
          <p className="text-gray-700 leading-relaxed text-lg">{getContent("description")}</p>
        </div>

        {/* Detailed Information */}
        <div>
          <h2 className="text-3xl font-bold text-emerald-900 mb-8">Detailed Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { label: t.family, value: seed.family },
              { label: t.origin, value: seed.origin },
              { label: t.soilType, value: seed.soilType },
              { label: t.seedDepth, value: seed.seedDepth },
              { label: t.spacing, value: seed.spacing },
              { label: t.germination, value: seed.germination },
              { label: t.storageLife, value: seed.storageLife },
              { label: t.floralbiology, value: seed.floralbiology },
              { label: t.pollination, value: seed.pollination },
              { label: t.seedStructure, value: seed.seedStructure },
              { label: t.dormancy, value: seed.dormancy },
              { label: t.preSowing, value: seed.preSowing },
              { label: t.fertilizer, value: seed.fertilizer },
              { label: t.irrigation, value: seed.irrigation },
              { label: t.maturityIndex, value: seed.maturityIndex },
              { label: t.harvest, value: seed.harvest },
              { label: t.storage, value: seed.storage },
              { label: t.benefits, value: seed.benefits },
            ].map(
              (detail, idx) =>
                detail.value && (
                  <div key={idx} className="bg-white p-6 rounded-xl border-2 border-gray-200 hover:border-emerald-300 shadow-lg transition-all hover:shadow-xl">
                    <p className="text-sm font-bold text-emerald-700 mb-2 uppercase tracking-wide">{detail.label}</p>
                    <p className="text-gray-800 text-base leading-relaxed">{detail.value}</p>
                  </div>
                ),
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
