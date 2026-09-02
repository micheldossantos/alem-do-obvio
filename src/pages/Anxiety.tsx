import AnxietyHero from '../components/Anxiety/AnxietyHero'
import AnxietyOverview from '../components/Anxiety/AnxietyOverview'
import AnxietyThreshold from '../components/Anxiety/AnxietyThreshold'
import AnxietyOverlap from '../components/Anxiety/AnxietyOverlap'

function Anxiety() {
  return (
    <main>
      <AnxietyHero />
      <AnxietyOverview />
      <AnxietyThreshold />
      <AnxietyOverlap />
    </main>
  )
}

export default Anxiety