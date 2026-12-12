import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { useLanguage } from '../LanguageContext'

const skills = [
  { name: 'HTML5, CSS3 & Responsive UI/UX', level: 95 },
  { name: 'JavaScript (ES6+)', level: 90 },
  { name: 'React.js, Next.js & Vite', level: 90 },
  { name: 'PHP, REST & WhatsApp APIs', level: 78 },
  { name: 'MySQL & SQL Server', level: 75 },
  { name: 'Git, GitHub & Cloudflare Pages', level: 88 },
  { name: 'WordPress & Web Hosting', level: 82 },
  { name: 'Windows, Windows Server & Kali Linux', level: 75 },
  { name: 'Networking & Cybersecurity', level: 75 },
]

function MouseKeyboard3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 350
    const height = container.clientHeight || 220

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 1.45, 4.1)
    camera.lookAt(0, 0, 0)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    container.appendChild(renderer.domElement)

    const group = new THREE.Group()
    scene.add(group)

    // قاعدة الكيبورد بتفاصيل ناعمة
    const kbBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 0.11, 0.88),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.7 })
    )
    kbBase.position.set(-0.34, 0, 0)
    group.add(kbBase)

    const kbStrip = new THREE.Mesh(
      new THREE.BoxGeometry(2.27, 0.02, 0.9),
      new THREE.MeshStandardMaterial({
        color: 0x6366f1,
        emissive: 0x4338ca,
        emissiveIntensity: 0.45,
      })
    )
    kbStrip.position.set(-0.34, -0.02, 0)
    group.add(kbStrip)

    const keyGeo = new THREE.BoxGeometry(0.125, 0.04, 0.125)
    const keyMat = new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.3, metalness: 0.3 })
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 12; c++) {
        const key = new THREE.Mesh(keyGeo, keyMat)
        key.position.set(-1.19 + c * 0.152, 0.072, -0.25 + r * 0.165)
        group.add(key)
      }
    }

    // ماوس بتصميم أنيق مع عجلة التمرير
    const mouseGroup = new THREE.Group()
    mouseGroup.position.set(1.26, 0.03, 0.04)

    const mouseBody = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.16, 0.25, 12, 20),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.25, metalness: 0.55 })
    )
    mouseBody.rotation.x = Math.PI / 2
    mouseGroup.add(mouseBody)

    const wheel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.05, 14),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.6 })
    )
    wheel.rotation.z = Math.PI / 2
    wheel.position.set(0, 0.15, -0.08)
    mouseGroup.add(wheel)

    group.add(mouseGroup)

    scene.add(new THREE.AmbientLight(0xffffff, 1.05))
    const light = new THREE.DirectionalLight(0xffffff, 2.2)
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
    let t = 0
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      t += 0.02
      const s = scrollY * 0.002

      mouseGroup.position.x = 1.26 + Math.sin(t) * 0.07 + mouseX * 0.24
      mouseGroup.position.z = 0.04 + Math.cos(t * 0.8) * 0.05

      group.rotation.y += (mouseX + s - group.rotation.y) * 0.07
      group.rotation.x += (-mouseY + s * 0.3 - group.rotation.x) * 0.07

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
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} style={{ width: '100%', height: '215px' }} />
}

function Skills() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  const { t } = useLanguage()

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.unobserve(node)
        }
      },
      { threshold: 0.2 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={ref}>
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
        <h2 style={{ margin: 0 }}>{t.skills_title}</h2>
        {/* ماوس وكيبورد بدون إطار */}
        <div style={{ width: '100%', maxWidth: '370px' }}>
          <MouseKeyboard3D />
        </div>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px',
        }}
      >
        {skills.map((skill, i) => (
          <div key={skill.name} className="glass-card" style={{ padding: '25px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '10px',
                fontWeight: 700,
              }}
            >
              <span>{skill.name}</span>
              <span style={{ color: 'var(--secondary)' }}>{skill.level}%</span>
            </div>
            <div
              style={{
                width: '100%',
                height: '10px',
                background: 'var(--bg)',
                borderRadius: '10px',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: inView ? `${skill.level}%` : '0%',
                  height: '100%',
                  background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
                  borderRadius: '10px',
                  transition: `width 1.5s cubic-bezier(0.5, 0, 0, 1) ${i * 0.1}s`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills