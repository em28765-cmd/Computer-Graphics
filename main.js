import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/Addons.js'
import GUI from 'three/examples/jsm/libs/lil-gui.module.min.js' // TODO 1.2

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, 0.1, 100)
camera.position.set(7,6,10)

const renderer = new THREE.WebGLRenderer({antialias:true})
renderer.setSize(innerWidth,innerHeight)
renderer.shadowMap.enabled = true
document.body.appendChild(renderer.domElement)

const control = new OrbitControls(camera, renderer.domElement)

const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40,40),
    new THREE.MeshStandardMaterial({color:0x453e3e, side:THREE.DoubleSide})
)
ground.receiveShadow = true
ground.rotation.x = -Math.PI / 2
scene.add(ground)

const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 48, 32),
    new THREE.MeshStandardMaterial({color: 0xFF0000, roughness:0.35, shadowSide: THREE.FrontSide}) // TODO 2.1
)
sphere.castShadow = true
sphere.receiveShadow = true // TODO 2.1
sphere.position.set(-3, 1.3, 0)

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshStandardMaterial({color: 0x60382f, roughness:0.5, shadowSide: THREE.FrontSide}) // TODO 2.1
)
cube.castShadow = true
cube.receiveShadow = true // TODO 2.1
cube.position.set(0, 1.3, 1)

const torus = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.8, 0.3, 120, 16),
    new THREE.MeshStandardMaterial({color: 0xe9e14b, roughness:0.4, shadowSide: THREE.FrontSide}) // TODO 2.1
)
torus.castShadow = true
torus.receiveShadow = true // TODO 2.1
torus.position.set(3, 1.45, 0)
scene.add(sphere, cube, torus)

const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.5)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xFFFFFF, 2)
directionalLight.castShadow = true
directionalLight.position.set(6, 9, 5)
directionalLight.shadow.bias = -0.0001 // TODO 2.1
scene.add(directionalLight)

const pointLight = new THREE.PointLight(0xFF0000, 7)
pointLight.position.set(-4, 2, 2)
scene.add(pointLight)

const pointHelper = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 8),
    new THREE.MeshStandardMaterial({color: 0xff8844})
)
scene.add(pointHelper)

const spotLight = new THREE.SpotLight(0x0000FF, 100)
spotLight.position.set(-6, 8, -4)
spotLight.angle = Math.PI / 6 // TODO 2.3
spotLight.castShadow = true
spotLight.shadow.bias = -0.0001 // TODO 2.3
scene.add(spotLight)

const spotHelper = new THREE.CameraHelper(spotLight.shadow.camera)
scene.add(spotHelper)

const geo = new THREE.SphereGeometry(1, 24, 16)

const flatSphere = new THREE.Mesh(
    geo,
    new THREE.MeshPhongMaterial({color: 0x3ecf83, specular: 0xffffff, shininess: 60, flatShading: true}) // TODO 2.2
)
flatSphere.castShadow = true
flatSphere.position.set(-3, 1, 4)

const lambertSphere = new THREE.Mesh(
    geo,
    new THREE.MeshLambertMaterial({color: 0x3ecf83})
)
lambertSphere.castShadow = true
lambertSphere.position.set(0, 1, 4)

const phongSphere = new THREE.Mesh(
    geo,
    new THREE.MeshPhongMaterial({color: 0x3ecf83, specular: 0xffffff, shininess: 60}) // TODO 2.2
)
phongSphere.castShadow = true
phongSphere.position.set(3, 1, 4)

scene.add(flatSphere, lambertSphere, phongSphere)

// TODO 1.2
const gui = new GUI()

const ambientFolder = gui.addFolder('Ambient Light')
ambientFolder.add(ambientLight, 'intensity', 0, 2, 0.01)

const directionalFolder = gui.addFolder('Directional Light')
directionalFolder.add(directionalLight, 'intensity', 0, 10, 0.1)
directionalFolder.add(directionalLight.position, 'x', -15, 15, 0.1)
directionalFolder.add(directionalLight.position, 'y', 1, 20, 0.1)
directionalFolder.add(directionalLight.position, 'z', -15, 15, 0.1)
directionalFolder.add(directionalLight.shadow, 'bias', -0.002, 0.002, 0.0001).name('shadow bias') // TODO 2.1

const pointFolder = gui.addFolder('Point Light')
pointFolder.add(pointLight, 'intensity', 0, 50, 0.1)
pointFolder.add(pointLight.position, 'x', -10, 10, 0.1)
pointFolder.add(pointLight.position, 'y', 0.2, 10, 0.1)
pointFolder.add(pointLight.position, 'z', -10, 10, 0.1)

// TODO 2.3
const spotFolder = gui.addFolder('Spot Light')
spotFolder.add(spotLight, 'intensity', 0, 300, 1)
spotFolder.add(spotLight, 'angle', 0.05, Math.PI / 2, 0.01).name('cone angle (rad)')
spotFolder.add(spotLight, 'penumbra', 0, 1, 0.01)
spotFolder.add(spotLight.position, 'x', -15, 15, 0.1)
spotFolder.add(spotLight.position, 'y', 1, 20, 0.1)
spotFolder.add(spotLight.position, 'z', -15, 15, 0.1)
spotFolder.add(spotLight.shadow, 'bias', -0.002, 0.002, 0.0001).name('shadow bias')
spotFolder.add(spotHelper, 'visible').name('show CameraHelper')

function animate() {
    requestAnimationFrame(animate)
    control.update()
    pointHelper.position.copy(pointLight.position)
    spotHelper.update() // TODO 2.3
    renderer.render(scene, camera)
}
animate()