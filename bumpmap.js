import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/Addons.js'
import GUI from 'three/examples/jsm/libs/lil-gui.module.min.js'

// Part 2: normal map. A smooth sphere that looks bumpy (mountains) because of the lighting

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, 0.1, 100)
camera.position.set(0,0,5)

const renderer = new THREE.WebGLRenderer({antialias:true})
renderer.setSize(innerWidth,innerHeight)
document.body.appendChild(renderer.domElement)

const control = new OrbitControls(camera, renderer.domElement)
control.enableDamping = true

const ambientLight = new THREE.AmbientLight(0xFFFFFF, 1.5)
scene.add(ambientLight)

// Light from the side, so the bumps get a bright side and a dark side
const directionalLight = new THREE.DirectionalLight(0xFFFFFF, 3)
directionalLight.position.set(5, 0, 5)
scene.add(directionalLight)

const textureLoader = new THREE.TextureLoader()

const earthTexture = textureLoader.load('textures/earth.jpg')
earthTexture.colorSpace = THREE.SRGBColorSpace // colour map -> sRGB

const earthNormal = textureLoader.load('textures/EarthNormal.png')
earthNormal.colorSpace = THREE.NoColorSpace // normal map stores directions (x, y, z), not colours

const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1.5, 64, 64), // SphereGeometry already has UVs
    new THREE.MeshStandardMaterial({
        map: earthTexture,
        normalMap: earthNormal,
        normalScale: new THREE.Vector2(3, 3), // how strong the bumps look
        roughness: 1,
        metalness: 0.1
    })
)
scene.add(earth)

// Slider to see the difference with and without the normal map (0 = flat)
const gui = new GUI()
gui.add(earth.material.normalScale, 'x', 0, 5, 0.1).name('normalScale').onChange(v => earth.material.normalScale.set(v, v))

addEventListener('resize', () => {
    camera.aspect = innerWidth/innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(innerWidth,innerHeight)
})

function animate() {
    requestAnimationFrame(animate)
    control.update()
    earth.rotation.y += 0.0005
    renderer.render(scene, camera)
}
animate()
