import { createRoot } from 'react-dom/client'
import ParticleRays from './ParticleRays'
import './scene.css'

const target = document.getElementById('halo-light')
const phone = matchMedia('(max-width: 760px)')
const root = createRoot(target)

function illuminate() {
  const compact = phone.matches
  root.render(
    <ParticleRays
      color="#88bdff"
      particleColor="#f2fbff"
      intensity={compact ? 0.82 : 0.94}
      spread={compact ? 1.55 : 1.85}
      length={0.90}
      particleCount={compact ? 3900 : 9600}
      particleSize={1.18}
      speed={0.62}
      sparkle={0.9}
      rippleStrength={0.6}
      intro
    />
  )
}
function startHero() {
  illuminate()
  phone.addEventListener('change', illuminate)
}
if (document.documentElement.matches('.opening:not(.revealing)')) {
  window.addEventListener('jani:reveal', startHero, {once:true})
} else {
  startHero()
}
