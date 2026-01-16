"use client"

import { useState } from "react"
import Header from "./components/Header"
import SeedCatalog from "./components/SeedCatalog"

export default function App() {
  const [language, setLanguage] = useState("en")

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ta" : "en")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      <Header language={language} onLanguageToggle={toggleLanguage} />
      <SeedCatalog language={language} />
    </div>
  )
}
