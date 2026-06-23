'use client'

import dynamic from 'next/dynamic'

// Dynamic imports (client-only)
const CustomCursor = dynamic(() => import('@/components/ui/CustomCursor'), { ssr: false })
const ScrollProgress = dynamic(() => import('@/components/ui/ScrollProgress'), { ssr: false })
const LoadingScreen = dynamic(() => import('@/components/ui/LoadingScreen'), { ssr: false })
const Particles = dynamic(() => import('@/components/ui/Particles'), { ssr: false })

// Sections
import IntroSection from '@/components/sections/IntroSection'
import BeginningSection from '@/components/sections/BeginningSection'
import SearchSection from '@/components/sections/SearchSection'
import FirstCodeSection from '@/components/sections/FirstCodeSection'
import JourneySection from '@/components/sections/JourneySection'
import GrowthSection from '@/components/sections/GrowthSection'
import PortfolioSection from '@/components/sections/PortfolioSection'
import CharacterSection from '@/components/sections/CharacterSection'
import EndingSection from '@/components/sections/EndingSection'

export default function Home() {
  return (
    <>
      {/* Global overlays */}
      <LoadingScreen />
      <CustomCursor />
      <ScrollProgress />
      <Particles count={35} />

      {/* Film grain */}
      <div className="grain-overlay" aria-hidden />

      {/* Story sections */}
      <main>
        <IntroSection />
        <BeginningSection />
        <SearchSection />
        <FirstCodeSection />
        <JourneySection />
        <GrowthSection />
        <PortfolioSection />
        <CharacterSection />
        <EndingSection />
      </main>
    </>
  )
}
