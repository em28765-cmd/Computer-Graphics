import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js'

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000)
camera.position.set(0, 5, 8)
camera.lookAt(0, 0, 0)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(innerWidth, innerHeight)
renderer.shadowMap.enabled = true
document.body.appendChild(renderer.domElement)

const control = new OrbitControls(camera, renderer.domElement)
control.enableDamping = true

scene.add( new THREE.AmbientLight(0xffffff,0.3))

const directionalLight = new THREE.DirectionalLight(0xffffff,1)
directionalLight.position.set(10,10,5)
directionalLight.castShadow = true
scene.add(directionalLight)

const sun = new THREE.Mesh(
    new THREE.SphereGeometry(1),
    new THREE.MeshStandardMaterial({ color: 0xffcc00 })
)
scene.add(sun)

function createPlanet(size, distance, speed, color) {
    const mesh = new THREE.Mesh(
        new THREE.SphereGeometry(size),
        new THREE.MeshLambertMaterial({ color })
    )
    scene.add(mesh)

    const orbit = new THREE.Mesh(
        new THREE.RingGeometry(distance - 0.02, distance + 0.02, 64),
        new THREE.MeshBasicMaterial({ color: 0x444444, side: THREE.DoubleSide })
    )
    orbit.rotation.x = -Math.PI / 2
    scene.add(orbit)

    return { mesh, distance, speed, angle: 0 }
}

const planets = [
    createPlanet(0.3, 3, 2, 0xff4444),
    createPlanet(0.4, 5, 1.2, 0x44ff44)
]

const timer = new THREE.Timer()

function animate(){
    requestAnimationFrame(animate)
    timer.update()

    const delta = timer.getDelta()

    planets.forEach(planet => {
        planet.angle += delta * planet.speed
        planet.mesh.position.x = Math.cos(planet.angle) * planet.distance
        planet.mesh.position.z = Math.sin(planet.angle) * planet.distance

    })

    control.update()
    renderer.render(scene,camera)
}
animate()
