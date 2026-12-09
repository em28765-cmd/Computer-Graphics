import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/Addons.js'
import GUI from 'three/examples/jsm/libs/lil-gui.module.min.js' // TODO 3

const scene = new THREE.Scene()

const width = innerWidth / 2
const camera = new THREE.PerspectiveCamera(55, width/innerHeight, 0.1, 100)
camera.position.set(7,6,10)
// THREE.ColorManagement.enabled = false

document.body.style.margin = '0'
document.body.style.display = 'flex'

const renderersRGB = new THREE.WebGLRenderer({antialias:true})
renderersRGB.setSize(width,innerHeight)
renderersRGB.shadowMap.enabled = true
renderersRGB.outputColorSpace = THREE.SRGBColorSpace
document.body.appendChild(renderersRGB.domElement)

const LinearRenderer = new THREE.WebGLRenderer({antialias:true})
LinearRenderer.setSize(width,innerHeight)
LinearRenderer.shadowMap.enabled = true
LinearRenderer.outputColorSpace = THREE.LinearSRGBColorSpace
document.body.appendChild(LinearRenderer.domElement)

// TODO 2
renderersRGB.toneMapping = THREE.NoToneMapping
renderersRGB.toneMappingExposure = 1
LinearRenderer.toneMapping = THREE.NoToneMapping
LinearRenderer.toneMappingExposure = 1

const control = new OrbitControls(camera, renderersRGB.domElement)

const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(40,40),
    new THREE.MeshStandardMaterial({color:0x453e3e, side:THREE.DoubleSide})
)
ground.receiveShadow = true
ground.rotation.x = -Math.PI / 2
scene.add(ground)

// TODO 1
const whitePanel = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 4),
    new THREE.MeshStandardMaterial({color: 0xFFFFFF, roughness:0.8})
)
whitePanel.receiveShadow = true
whitePanel.rotation.x = -Math.PI / 2
whitePanel.position.set(0, 0.01, 4)
scene.add(whitePanel)

const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 48, 32),
    new THREE.MeshStandardMaterial({color: 0xFF0000, roughness:0.35})
)
sphere.castShadow = true
sphere.position.set(-3, 1.3, 0)

const cube = new THREE.Mesh(
    new THREE.BoxGeometry(2, 2, 2),
    new THREE.MeshStandardMaterial({color: 0x60382f, roughness:0.5})
)
cube.castShadow = true
cube.position.set(0, 1.3, 1)

const torus = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.8, 0.3, 120, 16),
    new THREE.MeshStandardMaterial({color: 0xe9e14b, roughness:0.4})
)
torus.castShadow = true
torus.position.set(3, 1.45, 0)
scene.add(sphere, cube, torus)

// const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.5)
// scene.add(ambientLight)

// const directionalLight = new THREE.DirectionalLight(0xFFFFFF, 2)
// directionalLight.castShadow = true
// directionalLight.position.set(6, 9, 5)
// scene.add(directionalLight)

// const pointLight = new THREE.PointLight(0xFF0000, 7)
// pointLight.position.set(-4, 2, 2)
// scene.add(pointLight)

// const pointHelper = new THREE.Mesh(
//     new THREE.SphereGeometry(0.15, 16, 8),
//     new THREE.MeshStandardMaterial({color: 0xff8844})
// )
// scene.add(pointHelper)

// const spotLight = new THREE.SpotLight(0x0000FF, 100)
// spotLight.position.set(-6, 8, -4)
// spotLight.castShadow = true
// scene.add(spotLight)

// const spotHelper = new THREE.CameraHelper(spotLight.shadow.camera)
// scene.add(spotHelper)

const light1 = new THREE.PointLight(0xffffff, 30)
light1.position.set(-2, 4, 2)

const light2 = new THREE.PointLight(0xffffff, 30)
light2.position.set(2, 4, 2)

scene.add(light1, light2)

function hsvToRGB (h, s, v) {
    const c = v * s;
    const hp = h / 60
    const x = c * (1 - Math.abs((hp % 2) - 1))
    let r = 0, g = 0, b = 0 // TODO 3
    if (hp < 1) {r = c; g = x} // Red -> Yellow
    else if (hp < 2) {r = x; g = c} // Yellow -> Green
    else if (hp < 3) {g = c; b = x} // Green -> Cyan
    else if (hp < 4) {g = x; b = c} // Cyan -> Blue
    else if (hp < 5) {r = x; b = c} // Blue -> Magenta
    else {r = c; b = x} // Magenta -> Red
    const m = v - c // brightness
    return {r:r+m, g:g+m, b:b+m}
}

const gui = new GUI()

// TODO 1, TODO 2
const lightsFolder = gui.addFolder('Lights (TODO 1 + 2)')
lightsFolder.add(light1, 'visible').name('light1 on')
lightsFolder.add(light1, 'intensity', 0, 300, 1).name('light1 intensity')
lightsFolder.add(light2, 'visible').name('light2 on')
lightsFolder.add(light2, 'intensity', 0, 300, 1).name('light2 intensity')

// TODO 2
const toneMappings = {
    None: THREE.NoToneMapping,
    Reinhard: THREE.ReinhardToneMapping,
    ACESFilmic: THREE.ACESFilmicToneMapping
}

const sRGBFolder = gui.addFolder('Left: SRGBColorSpace (TODO 2)')
sRGBFolder.add(renderersRGB, 'toneMapping', toneMappings)
sRGBFolder.add(renderersRGB, 'toneMappingExposure', 0, 10, 0.1).name('exposure')

const linearFolder = gui.addFolder('Right: LinearSRGBColorSpace (TODO 2)')
linearFolder.add(LinearRenderer, 'toneMapping', toneMappings)
linearFolder.add(LinearRenderer, 'toneMappingExposure', 0, 10, 0.1).name('exposure')

// TODO 3
const hsv = {h: 0, s: 1, v: 1}

const hsvFolder = gui.addFolder('HSV Color Picker (TODO 3)')
hsvFolder.add(hsv, 'h', 0, 360, 1).name('H (Hue)').onChange(updateSphereColor)
hsvFolder.add(hsv, 's', 0, 1, 0.01).name('S (Saturation)').onChange(updateSphereColor)
hsvFolder.add(hsv, 'v', 0, 1, 0.01).name('V (Value)').onChange(updateSphereColor)

function updateSphereColor() {
    const rgb = hsvToRGB(hsv.h, hsv.s, hsv.v)
    sphere.material.color.setRGB(rgb.r, rgb.g, rgb.b, THREE.SRGBColorSpace)
}
updateSphereColor()

function animate() {
    requestAnimationFrame(animate)
    control.update()
    // pointHelper.position.copy(pointLight.position)
    renderersRGB.render(scene, camera)
    LinearRenderer.render(scene, camera)

}
animate()