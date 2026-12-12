import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function GalaxyStars() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const scene = new THREE.Scene()
    const width = window.innerWidth || 1200
    const height = window.innerHeight || 800

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000)
    camera.position.set(0, 0, 12)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    container.appendChild(renderer.domElement)

    // نجوم موزعة في فضاء ثلاثي الأبعاد يغطي كامل الصفحة
    const starCount = 900
    const positions = new Float32Array(starCount * 3)
    const colors = new Float32Array(starCount * 3)

    const cWhite = new THREE.Color(0xe2e8f0)
    const cIndigo = new THREE.Color(0x818cf8)
    const cCyan = new THREE.Color(0x22d3ee)

    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32
      positions[i * 3 + 1] = (Math.random() - 0.5) * 28
      positions[i * 3 + 2] = (Math.random() - 0.5) * 22

      const pick = i % 5 === 0 ? cCyan : i % 3 === 0 ? cIndigo : cWhite
      colors[i * 3] = pick.r
      colors[i * 3 + 1] = pick.g
      colors[i * 3 + 2] = pick.b
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const mat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
    })

    const stars = new THREE.Points(geo, mat)
    scene.add(stars)

    let mouseX = 0
    let mouseY = 0
    let scrollY = window.scrollY || 0

    const onMove = (e) => {
      mouseX = (e.clientX / (window.innerWidth || 1200) - 0.5) * 0.45
      mouseY = (e.clientY / (window.innerHeight || 800) - 0.5) * 0.35
    }

    const onScroll = () => {
      scrollY = window.scrollY || 0
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })

    const onResize = () => {
      const w = window.innerWidth || 1200
      const h = window.innerHeight || 800
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let frameId
    const animate = () => {
      frameId = requestAnimationFrame(animate)

      const scrollFactor = scrollY * 0.0022
      stars.rotation.y += 0.00055
      stars.rotation.y += (mouseX * 0.35 + scrollFactor * 0.25 - stars.rotation.y) * 0.04
      stars.rotation.x += (-mouseY * 0.25 + scrollFactor * 0.12 - stars.rotation.x) * 0.04
      stars.position.y = -scrollFactor * 1.4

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
      geo.dispose()
      mat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  )
}

export default GalaxyStars