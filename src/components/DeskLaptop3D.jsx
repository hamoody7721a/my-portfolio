import { useEffect, useRef } from 'react'
import * as THREE from 'three'

function DeskLaptop3D() {
  const mountRef = useRef(null)

  useEffect(() => {
    const container = mountRef.current
    if (!container) return

    const width = container.clientWidth || 380
    const height = container.clientHeight || 290

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000)
    camera.position.set(0, 1.55, 4.7)
    camera.lookAt(0, 0.35, 0)

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    container.appendChild(renderer.domElement)

    const deskGroup = new THREE.Group()
    scene.add(deskGroup)

    const deskGeo = new THREE.BoxGeometry(4.2, 0.16, 2.3)
    const deskMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.45,
      metalness: 0.35,
    })
    const desk = new THREE.Mesh(deskGeo, deskMat)
    desk.position.y = -0.25
    deskGroup.add(desk)

    const baseGeo = new THREE.BoxGeometry(1.75, 0.08, 1.2)
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.3,
      metalness: 0.75,
    })
    const base = new THREE.Mesh(baseGeo, metalMat)
    base.position.set(0, -0.13, 0.05)
    deskGroup.add(base)

    const keysGeo = new THREE.BoxGeometry(1.45, 0.02, 0.65)
    const darkMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.6,
      metalness: 0.2,
    })
    const keys = new THREE.Mesh(keysGeo, darkMat)
    keys.position.set(0, -0.08, -0.05)
    deskGroup.add(keys)

    const screenCanvas = document.createElement('canvas')
    screenCanvas.width = 512
    screenCanvas.height = 320
    const ctx = screenCanvas.getContext('2d')

    ctx.fillStyle = '#090d16'
    ctx.fillRect(0, 0, 512, 320)

    ctx.fillStyle = '#1e293b'
    ctx.fillRect(0, 0, 512, 34)
    ctx.fillStyle = '#6366f1'
    ctx.beginPath()
    ctx.arc(22, 17, 6, 0, Math.PI * 2)
    ctx.fill()
    ctx.fillStyle = '#06b6d4'
    ctx.beginPath()
    ctx.arc(42, 17, 6, 0, Math.PI * 2)
    ctx.fill()

    ctx.font = 'bold 18px monospace'
    ctx.fillStyle = '#a5b4fc'
    ctx.fillText('// Full-Stack • React & Next.js', 24, 72)

    ctx.fillStyle = '#22d3ee'
    ctx.fillText('export default function App() {', 24, 112)

    ctx.fillStyle = '#f8fafc'
    ctx.fillText('  return <FullStackWorkspace />', 24, 150)

    ctx.fillStyle = '#22d3ee'
    ctx.fillText('}', 24, 188)

    ctx.fillStyle = 'rgba(99, 102, 241, 0.25)'
    ctx.fillRect(24, 218, 290, 12)
    ctx.fillStyle = 'rgba(6, 182, 212, 0.35)'
    ctx.fillRect(24, 244, 210, 12)

    const screenTexture = new THREE.CanvasTexture(screenCanvas)
    const lidGroup = new THREE.Group()
    lidGroup.position.set(0, -0.09, -0.53)
    lidGroup.rotation.x = THREE.MathUtils.degToRad(-16)

    const lidGeo = new THREE.BoxGeometry(1.75, 1.12, 0.05)
    const lid = new THREE.Mesh(lidGeo, metalMat)
    lid.position.y = 0.56
    lidGroup.add(lid)

    const displayGeo = new THREE.PlaneGeometry(1.62, 0.98)
    const displayMat = new THREE.MeshBasicMaterial({ map: screenTexture })
    const display = new THREE.Mesh(displayGeo, displayMat)
    display.position.set(0, 0.56, 0.03)
    lidGroup.add(display)

    deskGroup.add(lidGroup)

    const mugGeo = new THREE.CylinderGeometry(0.14, 0.12, 0.24, 24)
    const mugMat = new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.35 })
    const mug = new THREE.Mesh(mugGeo, mugMat)
    mug.position.set(1.35, -0.05, 0.45)
    deskGroup.add(mug)

    const noteGeo = new THREE.BoxGeometry(0.68, 0.04, 0.9)
    const noteMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.5 })
    const note = new THREE.Mesh(noteGeo, noteMat)
    note.position.set(-1.32, -0.15, 0.32)
    note.rotation.y = 0.18
    deskGroup.add(note)

    scene.add(new THREE.AmbientLight(0xffffff, 0.9))
    const mainLight = new THREE.DirectionalLight(0xffffff, 2.1)
    mainLight.position.set(3, 5, 4)
    scene.add(mainLight)
    const cyanLight = new THREE.PointLight(0x06b6d4, 2, 10)
    cyanLight.position.set(-2.5, 1.2, 2)
    scene.add(cyanLight)

    let mouseX = 0
    let mouseY = 0
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.55
      mouseY = (e.clientY / window.innerHeight - 0.5) * 0.25
    }
    window.addEventListener('mousemove', onMouseMove)

    const onResize = () => {
      if (!container) return
      const w = container.clientWidth || 380
      const h = container.clientHeight || 290
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }
    window.addEventListener('resize', onResize)

    let frameId
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      deskGroup.rotation.y += (mouseX - deskGroup.rotation.y) * 0.06
      deskGroup.rotation.x += (-mouseY - deskGroup.rotation.x) * 0.06
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement)
      }
      screenTexture.dispose()
      deskGeo.dispose()
      deskMat.dispose()
      baseGeo.dispose()
      metalMat.dispose()
      keysGeo.dispose()
      darkMat.dispose()
      lidGeo.dispose()
      displayGeo.dispose()
      displayMat.dispose()
      mugGeo.dispose()
      mugMat.dispose()
      noteGeo.dispose()
      noteMat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    />
  )
}

export default DeskLaptop3D