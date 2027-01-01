import * as THREE from 'three'
import { FBXLoader, OrbitControls } from 'three/examples/jsm/Addons.js'

const scene = new THREE.Scene()

const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, 0.1, 1000)
camera.position.set(0, 5, 10)

const renderer = new THREE.WebGLRenderer({ antialias: true })
renderer.setSize(innerWidth, innerHeight)
document.body.appendChild(renderer.domElement)

const control = new OrbitControls(camera, renderer.domElement)
control.enableDamping = true
control.target.set(0, 5, 0)

scene.add( new THREE.AmbientLight(0xffffff,0.3))

const directionalLight = new THREE.DirectionalLight(0xffffff,1)
directionalLight.position.set(10,10,5)
scene.add(directionalLight)

let mixer;
let model;

const loader = new FBXLoader()
loader.load('/FBX/Jumping Down.fbx', (fbx) => {
    model = fbx
    model.scale.setScalar(0.02)
    model.position.set(0, 2, 0)
    scene.add(model)

    mixer = new THREE.AnimationMixer(model)

    if (model.animations && model.animations.length > 0) {
        const action = mixer.clipAction(model.animations[0]);
        action.play()
    }
})

const timer = new THREE.Timer()

function animate() {
    requestAnimationFrame(animate)
    control.update()
    timer.update()
    const delta = timer.getDelta()
    if (mixer) {
        mixer.update(delta)
    }
    renderer.render(scene, camera)
}
animate()
