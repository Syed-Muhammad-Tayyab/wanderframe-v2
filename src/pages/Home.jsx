import Seo from '../components/Seo'
import Hero from '../sections/home/Hero'
import LandscapeIndex from '../sections/home/LandscapeIndex'
import FilmSection from '../sections/home/FilmSection'
import ExperienceRail from '../sections/home/ExperienceRail'
import ContactSheet from '../sections/home/ContactSheet'
import AboutTeaser from '../sections/home/AboutTeaser'
import Newsletter from '../components/Newsletter'

export default function Home() {
  return (
    <>
      <Seo description="A photography-led travel guide organised by landscape: high peaks, still waters, open coast, autumn forests and wild meadows." />
      <Hero />
      <LandscapeIndex />
      <FilmSection />
      <ExperienceRail />
      <ContactSheet />
      <AboutTeaser />
      <Newsletter />
    </>
  )
}
