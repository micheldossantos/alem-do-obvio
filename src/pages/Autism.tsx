import AutismHero from '../components/AutismHero'
import AutismOverview from '../components/AutismOverview'
import AutismCharacteristics from '../components/AutismCharacteristics'
import AutismMyths from '../components/AutismMyths'
import AutismGuidance from '../components/AutismGuidance'
import AutismSources from '../components/AutismSources'

function Autism() {
  return (
    <main className="min-h-screen bg-white">
      <AutismHero />
      <AutismOverview />
      <AutismCharacteristics />
      <AutismMyths />
      <AutismGuidance />
      <AutismSources />

    </main>
  )
}

export default Autism