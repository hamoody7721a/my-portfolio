import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useLanguage } from '../LanguageContext'

function Planet3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 340
    const height = container.clientHeight || 270

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 0.35, 4.6)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    container.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    // الكوكب الرئيسي مع تدرج لوني ناعم
    const planetCanvas = document.createElement('canvas')
    planetCanvas.width = 256
    planetCanvas.height = 256
    const pctx = planetCanvas.getContext('2d')
    const grad = pctx.createLinearGradient(0, 0, 256, 256)
    grad.addColorStop(0, '#818cf8')
    grad.addColorStop(0.55, '#4f46e5')
    grad.addColorStop(1, '#0891b2')
    pctx.fillStyle = grad
    pctx.fillRect(0, 0, 256, 256)

    const planetTex = new THREE.CanvasTexture(planetCanvas)
    const planet = new THREE.Mesh(
      new THREE.SphereGeometry(1.12, 48, 48),
      new THREE.MeshStandardMaterial({
        map: planetTex,
        roughness: 0.32,
        metalness: 0.35,
      })
    )
    group.add(planet)

    // حلقة مزدوجة ناعمة
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.75, 0.038, 20, 120),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        roughness: 0.25,
        metalness: 0.65,
      })
    )
    ring.rotation.x = Math.PI / 2.55
    ring.rotation.y = 0.22
    group.add(ring)

    const outerRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.02, 0.015, 16, 120),
      new THREE.MeshBasicMaterial({
        color: 0xa5b4fc,
        transparent: true,
        opacity: 0.55,
      })
    )
    outerRing.rotation.x = Math.PI / 2.55
    outerRing.rotation.y = 0.22
    group.add(outerRing)

    // قمر صغير يدور حول الكوكب
    const moon = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 24, 24),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.4 })
    )
    group.add(moon)

    scene.add(new THREE.AmbientLight(0xffffff, 1.0))
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.3)
    keyLight.position.set(4, 5, 5)
    scene.add(keyLight)
    const fillLight = new THREE.PointLight(0x22d3ee, 1.8, 12)
    fillLight.position.set(-3, -1, 3)
    scene.add(fillLight)

    let mouseX = 0
    let mouseY = 0
    let scrollY = window.scrollY || 0

    const onMove = (e) => {
      mouseX = (e.clientX / (window.innerWidth || 1200) - 0.5) * 0.7
      mouseY = (e.clientY / (window.innerHeight || 800) - 0.5) * 0.5
    }
    const onScroll = () => {
      scrollY = window.scrollY || 0
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    let frameId
    let angle = 0
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      angle += 0.015
      const s = scrollY * 0.0025

      planet.rotation.y += 0.006
      moon.position.set(Math.cos(angle) * 2.25, Math.sin(angle * 0.5) * 0.35, Math.sin(angle) * 1.1)

      group.rotation.y += (mouseX + s - group.rotation.y) * 0.06
      group.rotation.x += (-mouseY + s * 0.4 - group.rotation.x) * 0.06

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      planetTex.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ width: '100%', height: '260px' }} />
}

function About() {
  const { t, lang } = useLanguage()

  return (
    <section id="about">
      <h2>{t.about_title}</h2>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '32px',
          alignItems: 'center',
        }}
      >
        <div className="glass-card" style={{ padding: '28px' }}>
          <p style={{ fontSize: '1.08rem', color: 'var(--gray)', lineHeight: 1.85, margin: 0 }}>
            {t.about_text}
          </p>
          <p
            style={{
              fontSize: '0.98rem',
              color: 'var(--secondary)',
              fontWeight: 700,
              marginTop: '14px',
              marginBottom: 0,
            }}
          >
            {lang === 'ar'
              ? 'أدرس حالياً بكالوريوس العلوم في علوم الحاسوب (BCS) في جامعة الشعب الأمريكية.'
              : 'Currently pursuing a B.S. in Computer Science (BCS) at University of the People.'}
          </p>
        </div>

        {/* كوكب عائم بدون أي إطار أو صندوق */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <Planet3D />
        </div>
      </div>
    </section>
  )
}

export default About