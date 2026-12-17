import * as THREE from 'three'
import {OrbitControls} from 'three/examples/jsm/Addons.js'

// Part 1: UV map. One image with all 6 sides of a dice, glued onto a cube

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(55, innerWidth/innerHeight, 0.1, 100)
camera.position.set(3,3,5)

const renderer = new THREE.WebGLRenderer({antialias:true})
renderer.setSize(innerWidth,innerHeight)
document.body.appendChild(renderer.domElement)

const control = new OrbitControls(camera, renderer.domElement)
control.enableDamping = true

const ambientLight = new THREE.AmbientLight(0xFFFFFF, 1.5)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight(0xFFFFFF, 3)
directionalLight.position.set(5, 5, 5)
scene.add(directionalLight)

// Texture: the image is a grid of 4 columns x 3 rows (cross shaped unwrap of the dice)
const textureLoader = new THREE.TextureLoader()
const diceTexture = textureLoader.load('textures/dice_unwrap.png')
diceTexture.colorSpace = THREE.SRGBColorSpace // colour map -> sRGB

const geometry = new THREE.BoxGeometry(2, 2, 2)
const uv = geometry.attributes.uv // 6 faces x 4 vertices = 24 (u, v) pairs

// Gives one face of the box one square of the image
// column 0..3 (left -> right), row 0..2 (row 0 = bottom of the image, because v goes up)
function setFaceUV(face, column, row) {
    const uMin = column / 4
    const uMax = (column + 1) / 4
    const vMin = row / 3
    const vMax = (row + 1) / 3

    const i = face * 4 // first vertex of this face
    uv.setXY(i,     uMin, vMax) // top left
    uv.setXY(i + 1, uMax, vMax) // top right
    uv.setXY(i + 2, uMin, vMin) // bottom left
    uv.setXY(i + 3, uMax, vMin) // bottom right
}

// BoxGeometry face order: 0 = +x, 1 = -x, 2 = +y, 3 = -y, 4 = +z, 5 = -z
setFaceUV(0, 2, 1) // right  -> 2
setFaceUV(1, 0, 1) // left   -> 4
setFaceUV(2, 1, 2) // top    -> 6
setFaceUV(3, 1, 0) // bottom -> 5
setFaceUV(4, 1, 1) // front  -> 3
setFaceUV(5, 3, 1) // back   -> 1
uv.needsUpdate = true // tell three.js the UVs changed

const dice = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({map: diceTexture, roughness: 0.8, metalness: 0})
)
scene.add(dice)

addEventListener('resize', () => {
    camera.aspect = innerWidth/innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(innerWidth,innerHeight)
})

function animate() {
    requestAnimationFrame(animate)
    control.update()
    renderer.render(scene, camera)
}
animate()
