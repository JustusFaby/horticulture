"use client"

import { useState, useEffect } from "react"
import { Leaf, Sprout, Droplets, Sun } from "lucide-react"
import { useRouter } from "next/navigation"

const translations = {
  en: {
    title: "Horticulture Seeds",
    subtitle: "Premium Quality Seeds for Modern Gardening & Farming",
    language: "Tamil",
  },
  ta: {
    title: "தோட்ட விளைபொருள் விதைகள்",
    subtitle: "நவீன தோட்ட விளைபொருள் நடவுத்திற்கான உயர்ந்த தரத்தின் விதைகள்",
    language: "English",
  },
}

export default function Header({ language, onLanguageToggle }) {
  const t = translations[language]
  const [isScrolled, setIsScrolled] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-rose-500 via-pink-500 to-fuchsia-600 pb-12">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }}></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-fuchsia-300 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        </div>

        {/* Navigation Bar in Hero */}
        <div className="relative py-4 transition-all duration-300">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Logo Section */}
              <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group" onClick={() => router.push("/")}>
                <div className="bg-white/20 backdrop-blur-lg p-1.5 sm:p-2 rounded-lg transition-all duration-300 group-hover:scale-110">
                  <Leaf size={24} className="text-white sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-white font-['Poppins',sans-serif]">
                    {language === "en" ? "HortiSeeds" : "தோட்ட விளை"}
                  </h1>
                  <p className="text-[10px] sm:text-xs font-medium text-rose-100 tracking-wide">
                    {language === "en" ? "Garden & Grow" : "தோட்ட மற்றும் வளர்"}
                  </p>
                </div>
              </div>

              {/* Language Toggle */}
              <div className="flex items-center gap-4">
                <button
                  onClick={onLanguageToggle}
                  className="px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 hover:scale-105 bg-white/20 backdrop-blur-lg text-white hover:bg-white/30 border border-white/20"
                >
                  {t.language === "Tamil" ? "தமிழ்" : "EN"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 py-8 sm:py-12 md:py-16 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-4 sm:space-y-6">
              <div className="inline-block">
                <span className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/20 backdrop-blur-lg text-white rounded-full text-xs sm:text-sm font-semibold border border-white/30">
                  ✨ Premium Quality Seeds
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight animate-in fade-in slide-in-from-left-8 duration-700 font-['Poppins',sans-serif]">
                {t.title}
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-rose-100 leading-relaxed font-normal animate-in fade-in slide-in-from-left-8 duration-700 delay-100 font-['Inter',sans-serif]">
                {t.subtitle}
              </p>
              <button
                onClick={() => {
                  document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" })
                }}
                className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-4 bg-white text-rose-600 rounded-xl text-sm sm:text-base font-bold hover:bg-rose-50 transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 animate-in fade-in slide-in-from-left-8 duration-700 delay-200 font-['Poppins',sans-serif] tracking-wide"
              >
                <Sprout size={18} className="sm:w-5 sm:h-5" />
                Explore Seeds
              </button>
            </div>

            {/* Right Content - Feature Cards */}
            <div className="space-y-3 sm:space-y-4">
              <div className="group bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-right-8 duration-700">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="bg-emerald-400/30 p-2 sm:p-3 rounded-lg flex-shrink-0">
                    <Droplets className="text-white w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base sm:text-lg font-['Poppins',sans-serif] tracking-wide">{language === "en" ? "Water Efficient" : "நீர் திறனுள்ள"}</h3>
                    <p className="text-emerald-100 text-xs sm:text-sm mt-1 font-['Inter',sans-serif]">{language === "en" ? "Low water requirement seeds" : "குறைந்த நீர் தேவையான விதைகள்"}</p>
                  </div>
                </div>
              </div>

              <div className="group bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-right-8 duration-700 delay-100">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="bg-amber-400/30 p-2 sm:p-3 rounded-lg flex-shrink-0">
                    <Sun className="text-white w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base sm:text-lg font-['Poppins',sans-serif] tracking-wide">{language === "en" ? "High Yield" : "அதிக விளைச்சல்"}</h3>
                    <p className="text-emerald-100 text-xs sm:text-sm mt-1 font-['Inter',sans-serif]">{language === "en" ? "Maximum production guaranteed" : "அதிகதம் உத்பாதன உத்தரவாதம்"}</p>
                  </div>
                </div>
              </div>

              <div className="group bg-white/10 backdrop-blur-lg border border-white/20 rounded-xl sm:rounded-2xl p-4 sm:p-6 hover:bg-white/20 transition-all duration-300 hover:scale-105 animate-in fade-in slide-in-from-right-8 duration-700 delay-200">
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="bg-green-400/30 p-2 sm:p-3 rounded-lg flex-shrink-0">
                    <Leaf className="text-white w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base sm:text-lg font-['Poppins',sans-serif] tracking-wide">{language === "en" ? "Organic" : "இயற்கையான"}</h3>
                    <p className="text-emerald-100 text-xs sm:text-sm mt-1 font-['Inter',sans-serif]">{language === "en" ? "100% natural & chemical-free" : "100% இயற்கையான மற்றும் ரசாயன-விளக்கமாக"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Header - Appears when scrolling */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white shadow-lg" : "hidden"}`}>
        <div className="py-3 transition-all duration-300">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">
              {/* Logo Section */}
              <div className="flex items-center gap-2 sm:gap-3 cursor-pointer group" onClick={() => router.push("/")}>
                <div className="bg-emerald-100 backdrop-blur-lg p-1.5 sm:p-2 rounded-lg transition-all duration-300 group-hover:scale-110">
                  <Leaf size={24} className="text-emerald-600 sm:w-7 sm:h-7" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-emerald-900 font-['Poppins',sans-serif]">
                    {language === "en" ? "HortiSeeds" : "தோட்ட விளை"}
                  </h1>
                  <p className="text-[10px] sm:text-xs font-medium text-emerald-600 tracking-wide">
                    {language === "en" ? "Garden & Grow" : "தோட்ட மற்றும் வளர்"}
                  </p>
                </div>
              </div>

              {/* Language Toggle */}
              <div className="flex items-center gap-4">
                <button
                  onClick={onLanguageToggle}
                  className="px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 hover:scale-105 bg-emerald-100 text-emerald-700 hover:bg-emerald-200"
                >
                  {t.language === "Tamil" ? "தமிழ்" : "EN"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
