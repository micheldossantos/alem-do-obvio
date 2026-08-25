import ADHDHero from '../components/ADHDHero'
import ADHDOverview from '../components/ADHDOverview'
import ADHDCharacteristics from '../components/ADHDCharacteristics'
import ADHDMyths from '../components/ADHDMyths'
import ADHDGuidance from '../components/ADHDGuidance'
import ADHDSources from '../components/ADHDSources'

function ADHD() {
  return (
    <main className="min-h-screen bg-white">
      <ADHDHero />
      <ADHDOverview />
      <ADHDCharacteristics />
      <ADHDMyths />
      <ADHDGuidance />
      <ADHDSources />
    </main>
  )
}

export default ADHD