import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { ArrowRightIcon, ArrowUpRightIcon, SparklesIcon } from 'lucide-react'
import profileImg from '../assets/IMG_123.jpeg'
import { useLanguage } from '../LanguageContext'

function HeroStarsBackdrop() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000)
    camera.position.set(0, 0.9, 7.6)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    container.appendChild(renderer.domElement)

    // سيت أب مصغّر بتفاصيل أنعم بدون إطار
    const miniSetup = new THREE.Group()
    miniSetup.scale.setScalar(0.5)
    miniSetup.position.set(2.65, 1.25, -0.3)
    scene.add(miniSetup)

    const desk = new THREE.Mesh(
      new THREE.BoxGeometry(4.4, 0.16, 2.2),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.65 })
    )
    desk.position.y = -0.52
    miniSetup.add(desk)

    // حافة مضيئة خفيفة للمكتب
    const deskTrim = new THREE.Mesh(
      new THREE.BoxGeometry(4.44, 0.03, 2.24),
      new THREE.MeshStandardMaterial({
        color: 0x6366f1,
        emissive: 0x4338ca,
        emissiveIntensity: 0.6,
        roughness: 0.3,
      })
    )
    deskTrim.position.y = -0.52
    miniSetup.add(deskTrim)

    // شاشة بإطار نحيف وشاشة كود واضحة
    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 1.32, 0.07),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.25, metalness: 0.8 })
    )
    bezel.position.set(0, 0.45, -0.45)
    miniSetup.add(bezel)

    const screenCanvas = document.createElement('canvas')
    screenCanvas.width = 512
    screenCanvas.height = 300
    const ctx = screenCanvas.getContext('2d')
    ctx.fillStyle = '#090d16'
    ctx.fillRect(0, 0, 512, 300)
    ctx.fillStyle = '#1e293b'
    ctx.fillRect(0, 0, 512, 30)
    ctx.font = 'bold 17px monospace'
    ctx.fillStyle = '#818cf8'
    ctx.fillText('// Full-Stack Workspace', 24, 72)
    ctx.fillStyle = '#22d3ee'
    ctx.fillText('const stack = ["React", "Next.js", "PHP"];', 24, 110)
    ctx.fillStyle = '#e2e8f0'
    ctx.fillText('return <Studio ready />;', 24, 148)

    const screenTex = new THREE.CanvasTexture(screenCanvas)
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.08, 1.15),
      new THREE.MeshBasicMaterial({ map: screenTex })
    )
    screen.position.set(0, 0.45, -0.41)
    miniSetup.add(screen)

    const standNeck = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.36, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.75 })
    )
    standNeck.position.set(0, -0.32, -0.44)
    miniSetup.add(standNeck)

    const standBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.04, 0.5),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.3, metalness: 0.75 })
    )
    standBase.position.set(0, -0.43, -0.32)
    miniSetup.add(standBase)

    // كيبورد وماوس
    const kb = new THREE.Mesh(
      new THREE.BoxGeometry(1.36, 0.055, 0.48),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.7 })
    )
    kb.position.set(-0.22, -0.41, 0.32)
    miniSetup.add(kb)

    const kbGlow = new THREE.Mesh(
      new THREE.BoxGeometry(1.24, 0.02, 0.36),
      new THREE.MeshStandardMaterial({
        color: 0x6366f1,
        emissive: 0x4f46e5,
        emissiveIntensity: 0.5,
      })
    )
    kbGlow.position.set(-0.22, -0.375, 0.32)
    miniSetup.add(kbGlow)

    const mouse = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.09, 0.13, 10, 18),
      new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.25, metalness: 0.6 })
    )
    mouse.rotation.x = Math.PI / 2
    mouse.position.set(0.82, -0.4, 0.35)
    miniSetup.add(mouse)

    // نجوم المجرة
    const count = 340
    const positions = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2
    }
    const starsGeo = new THREE.BufferGeometry()
    starsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    const starsMat = new THREE.PointsMaterial({
      color: 0xc7d2fe,
      size: 0.05,
      transparent: true,
      opacity: 0.78,
    })
    const stars = new THREE.Points(starsGeo, starsMat)
    scene.add(stars)

    scene.add(new THREE.AmbientLight(0xffffff, 1.05))
    const dir = new THREE.DirectionalLight(0xffffff, 2.2)
    dir.position.set(4, 6, 5)
    scene.add(dir)
    const rimLight = new THREE.PointLight(0x22d3ee, 2.0, 12)
    rimLight.position.set(1.5, 1.8, 2.5)
    scene.add(rimLight)

    let mouseX = 0
    let mouseY = 0
    let scrollY = window.scrollY || 0

    const onMove = (e) => {
      mouseX = (e.clientX / (window.innerWidth || 1200) - 0.5) * 0.55
      mouseY = (e.clientY / (window.innerHeight || 800) - 0.5) * 0.35
    }
    const onScroll = () => {
      scrollY = window.scrollY || 0
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || window.innerWidth
      const h = container.clientHeight || window.innerHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let frameId
    let t = 0
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      t += 0.015
      const s = Math.min(scrollY / 600, 2)

      miniSetup.position.x = 2.65 + Math.cos(t * 0.8) * 0.32 + mouseX * 0.6
      miniSetup.position.y = 1.25 + Math.sin(t * 1.1) * 0.2 - s * 0.55
      miniSetup.rotation.y = 0.28 + Math.sin(t * 0.6) * 0.14 + mouseX * 0.5 + s * 0.4
      miniSetup.rotation.x = -0.14 + mouseY * 0.3

      stars.rotation.y += 0.0008 + s * 0.0008
      stars.position.y = -s * 0.4

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      screenTex.dispose()
      starsGeo.dispose()
      starsMat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        opacity: 0.78,
      }}
    />
  )
}

function Hero() {
  const { t, lang } = useLanguage()
  const [typedRole, setTypedRole] = useState('')

  const roleText = t?.hero_role || 'Full-Stack Web Developer (React.js & Next.js)'
  const nameText = t?.hero_name || (lang === 'ar' ? 'محمد عبد السلام غصن' : 'Mohammad Abdulsalam Ghusen')
  const imText = t?.hero_im || (lang === 'ar' ? 'أنا' : "I'm")
  const btnText = t?.hero_btn || (lang === 'ar' ? 'استكشف أعمالي' : 'Explore My Work')
  const cvText = t?.download_cv || (lang === 'ar' ? 'تحميل السيرة الذاتية' : 'Download CV')

  useEffect(() => {
    setTypedRole('')
    let i = 0
    const timer = window.setInterval(() => {
      i += 1
      setTypedRole(roleText.slice(0, i))
      if (i >= roleText.length) window.clearInterval(timer)
    }, 50)
    return () => window.clearInterval(timer)
  }, [lang, roleText])

  const cvLink = `/${lang === 'ar' ? 'CV-AR.pdf' : 'CV-EN.pdf'}`
  const cvDownloadName = `Mohammad_Ghusen_CV_${lang.toUpperCase()}.pdf`

  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '90vh',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(330px, 1fr))',
        alignItems: 'center',
        gap: '44px',
        paddingTop: '115px',
        paddingBottom: '60px',
        overflow: 'hidden',
      }}
    >
      <HeroStarsBackdrop />

      <div style={{ zIndex: 2 }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '6px 14px',
            borderRadius: '999px',
            background: 'rgba(99, 102, 241, 0.16)',
            border: '1px solid var(--border)',
            color: 'var(--secondary)',
            fontSize: '0.84rem',
            fontWeight: 700,
            marginBottom: '18px',
          }}
        >
          <SparklesIcon size={14} />
          <span>
            {lang === 'ar'
              ? 'بكالوريوس علوم الحاسوب (BCS) • جامعة الشعب الأمريكية'
              : 'B.S. in Computer Science (BCS) • University of the People'}
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.3rem, 4.5vw, 4.1rem)',
            fontWeight: 900,
            lineHeight: 1.15,
            marginBottom: '16px',
          }}
        >
          <span style={{ color: 'var(--gray)', fontSize: '0.62em', marginInlineEnd: '10px' }}>
            {imText}
          </span>
          <span>{nameText}</span>
          <br />
          <span
            style={{
              display: 'inline-block',
              marginTop: '8px',
              fontSize: '0.54em',
              background: 'linear-gradient(90deg, var(--primary), var(--secondary))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {typedRole || roleText}
            <span style={{ WebkitTextFillColor: 'var(--secondary)' }}>|</span>
          </span>
        </h1>

        <p
          style={{
            fontSize: '1.05rem',
            color: 'var(--gray)',
            maxWidth: '475px',
            lineHeight: 1.75,
            marginBottom: '30px',
          }}
        >
          {lang === 'ar'
            ? 'أبني تطبيقات ويب متكاملة بـ React و Next.js و PHP وقواعد البيانات، وأتابع دراسة بكالوريوس العلوم في علوم الحاسوب (BCS) في جامعة الشعب الأمريكية.'
            : 'Building full-stack web apps with React, Next.js, PHP & databases while pursuing a B.S. in Computer Science (BCS) at University of the People.'}
        </p>

        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <a
            href="#projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              padding: '14px 28px',
              background: 'var(--primary)',
              color: '#fff',
              borderRadius: '14px',
              fontWeight: 700,
              boxShadow: '0 10px 25px rgba(99, 102, 241, 0.35)',
            }}
          >
            <span>{btnText}</span>
            <ArrowRightIcon size={18} />
          </a>

          <a
            href={cvLink}
            download={cvDownloadName}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '14px 24px',
              background: 'var(--bg-card)',
              color: 'var(--text)',
              borderRadius: '14px',
              fontWeight: 700,
              border: '1px solid var(--border)',
            }}
          >
            <span>{cvText}</span>
            <ArrowUpRightIcon size={17} />
          </a>
        </div>
      </div>

      {/* صورتك الشخصية بدون إطار مربع ثقيل */}
      <div style={{ zIndex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <img
          src={profileImg}
          alt={nameText}
          style={{
            width: '100%',
            maxWidth: '360px',
            height: 'auto',
            maxHeight: '420px',
            objectFit: 'contain',
            borderRadius: '24px',
            boxShadow: '0 22px 55px rgba(0, 0, 0, 0.55)',
            display: 'block',
          }}
        />
      </div>
    </section>
  )
}

export default Hero