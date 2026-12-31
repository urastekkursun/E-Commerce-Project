import AboutHero from '../components/about/AboutHero'
import AboutIntro from '../components/about/AboutIntro'
import AboutStats from '../components/about/AboutStats'
import AboutVideo from '../components/about/AboutVideo'
import AboutTeam from '../components/about/AboutTeam'
import AboutClients from '../components/about/AboutClients'
import AboutCta from '../components/about/AboutCta'

function AboutPage() {
  return (
    <div className="flex flex-col">
      <AboutHero />
      <AboutIntro />
      <AboutStats />
      <AboutVideo />
      <AboutTeam />
      <AboutClients />
      <AboutCta />
    </div>
  )
}

export default AboutPage
