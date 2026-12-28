import { Link } from 'react-router-dom'
import Icon from '../components/atoms/Icon.jsx'
import ParticipationSteps from '../components/organisms/ParticipationSteps.jsx'
import PrizeSection from '../components/organisms/PrizeSection.jsx'
import PublicHero from '../components/organisms/PublicHero.jsx'

function PublicHomePage() {
  return (
    <main>
      <PublicHero />
      <PrizeSection />
      <ParticipationSteps />
      <section className="home-participate-cta">
        <div><p className="section-kicker">Tu siguiente paso</p><h2>¿Listo para elegir?</h2><p>Consulta tus números y arma tu selección de ejemplo.</p></div>
        <Link className="button button--coral" to="/participar">Elegir números <Icon name="arrow" size={17} /></Link>
      </section>
    </main>
  )
}

export default PublicHomePage
