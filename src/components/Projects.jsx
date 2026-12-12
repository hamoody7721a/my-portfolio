import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { useLanguage } from '../LanguageContext'

function Laptop3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 350
    const height = container.clientHeight || 220

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 1.15, 4.1)
    camera.lookAt(0, 0.25, 0)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    container.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    const silverMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.24,
      metalness: 0.82,
    })
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.5,
      metalness: 0.35,
    })

    const base = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.075, 1.28), silverMat)
    base.position.set(0, -0.1, 0.05)
    group.add(base)

    const keysArea = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.018, 0.66), darkMat)
    keysArea.position.set(0, -0.058, -0.05)
    group.add(keysArea)

    const trackpad = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 0.012, 0.34),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.6 })
    )
    trackpad.position.set(0, -0.058, 0.4)
    group.add(trackpad)

    // شاشة تعرض كوداً أنيقاً
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 320
    const ctx = canvas.getContext('2d')
    ctx.fillStyle = '#090d16'
    ctx.fillRect(0, 0, 512, 320)
    ctx.fillStyle = '#1e293b'
    ctx.fillRect(0, 0, 512, 30)
    ctx.font = 'bold 17px monospace'
    ctx.fillStyle = '#818cf8'
    ctx.fillText('// Selected Projects', 22, 74)
    ctx.fillStyle = '#22d3ee'
    ctx.fillText('const apps = ["Jupiter", "Crunchy", "SyriaTIC"];', 22, 114)
    ctx.fillStyle = '#e2e8f0'
    ctx.fillText('apps.map((app) => deploy(app));', 22, 154)

    const tex = new THREE.CanvasTexture(canvas)
    const lidGroup = new THREE.Group()
    lidGroup.position.set(0, -0.06, -0.56)
    lidGroup.rotation.x = THREE.MathUtils.degToRad(-18)

    const lid = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.2, 0.045), silverMat)
    lid.position.y = 0.6
    lidGroup.add(lid)

    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.74, 1.06),
      new THREE.MeshBasicMaterial({ map: tex })
    )
    screen.position.set(0, 0.6, 0.025)
    lidGroup.add(screen)

    group.add(lidGroup)

    scene.add(new THREE.AmbientLight(0xffffff, 1.05))
    const light = new THREE.DirectionalLight(0xffffff, 2.3)
    light.position.set(3, 5, 4)
    scene.add(light)

    let mouseX = 0
    let mouseY = 0
    let scrollY = window.scrollY || 0

    const onMove = (e) => {
      mouseX = (e.clientX / (window.innerWidth || 1200) - 0.5) * 0.65
      mouseY = (e.clientY / (window.innerHeight || 800) - 0.5) * 0.4
    }
    const onScroll = () => {
      scrollY = window.scrollY || 0
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    let frameId
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      const s = scrollY * 0.002
      group.rotation.y += (mouseX + s - group.rotation.y) * 0.07
      group.rotation.x += (-mouseY + s * 0.25 - group.rotation.x) * 0.07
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
      tex.dispose()
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ width: '100%', height: '215px' }} />
}

function Projects() {
  const { t } = useLanguage()

  return (
    <section id="projects">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '20px',
          marginBottom: '28px',
        }}
      >
        <h2 style={{ margin: 0 }}>{t.projects_title}</h2>
        {/* لابتوب عائم بدون أي إطار */}
        <div style={{ width: '100%', maxWidth: '370px' }}>
          <Laptop3D />
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
        }}
      >
        {t.projects.map((proj) => (
          <div key={proj.title} className="glass-card" style={{ padding: '25px' }}>
            <h3 style={{ marginTop: 0, marginBottom: '10px' }}>{proj.title}</h3>
            <p style={{ color: 'var(--gray)', lineHeight: 1.7, marginBottom: '16px' }}>{proj.desc}</p>
            <div style={{ color: 'var(--secondary)', fontSize: '0.88rem', fontWeight: 700, marginBottom: '16px' }}>
              {proj.tech}
            </div>
            <a
              href={proj.link}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--primary)', fontWeight: 800 }}
            >
              {t.view_project}
            </a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects