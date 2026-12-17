
//import * as THREE from 'https://cdn.skypack.dev/three@v0.132.2/build/three.module.js';
//import Stats from 'https://cdn.skypack.dev/three/examples/jsm/libs/stats.module.js';
//import * as BufferGeometryUtils from 'https://cdn.skypack.dev/three@v0.132.2/examples/jsm/utils/BufferGeometryUtils.js';

import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
//import { VRButton } from 'three/examples/jsm/webxr/VRButton.js';
import { VRButton } from './VRButton.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const basePath = window.location.pathname.split("/")[1];

THREE.Cache.enabled = true;

/** 
 *  Keep various settings for each of the javascript objects
 */
const geometrySettings = {
    'current-view': null,
    'setower-1': {
        filename: 'FERNS/ROOM1-GROUND-CLOUD-0.0055m-ORIGIN-RESET.pts',
        'camera_pos': [0.0, 1.78, 0.0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1005.043, 5009, 503.05],
        'midpoints': [0, 0, 0],
        'pointsize': 0.02,
        'pointcloud_or_obj': true,
        'desc': "The interior keep of the freestanding remains of the castle."//filename: '/assets/map_models/Flower.glb',
    },
    'setower-1-model': {
        filename: 'FERNS/SE-TOWER-1ST-FLOOR-MODEL.glb',
        'camera_pos': [0.0, 1.78, 0.0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1005.043, 5009, 503.05],
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'pointcloud_or_obj': false,
        'desc': "The interior keep of the freestanding remains of the castle."//filename: '/assets/map_models/Flower.glb',
    },
    'setower-2': {
        filename: 'FERNS/ROOM2-CHAPEL-CLOUD-0.0085m-ORIGIN-RESET.pts',
        'camera_pos': [0.0, 1.78, 0.0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1004.98, 5009, 506],
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'pointcloud_or_obj': true,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'setower-2-model': {
        filename: 'FERNS/ROOM2-CHAPEL-HIGHRES-MESH.glb',
        'camera_pos': [0.0, 1.958, 0.0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1004.98, 5009, 506],
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'pointcloud_or_obj': false,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'setower-3': {
        filename: 'FERNS/ROOM3-FIREPLACE-CLOUD-0.0095m-ORIGIN-RESET.pts',
        'camera_pos': [0.0, 1.78, 0.0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1004.79, 5009.53, 512.12],
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'pointcloud_or_obj': true,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'setower-3-model': {
        filename: 'FERNS/ROOM3-FIREPLACE-HIGHRES-MESH.glb',
        'camera_pos': [0.0, 2.021, 0.0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1004.79, 5009.53, 512.12],
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'pointcloud_or_obj': false,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'setower-0': {
        filename: 'FERNS/ROOM0-BASEMENT-CLOUD-0.007m-ORIGIN-RESET.pts',
        'camera_pos': [0, 1.78, 0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1004.37, 5010.412, 499, ],
        'midpoints': [0, 0, 0],
        'pointsize': 0.017,
        'pointcloud_or_obj': true,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'setower-0-model': {
        filename: 'FERNS/SE-TOWER-BASEMENT-MODEL.glb',
        'camera_pos': [0, 1.831, 0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1004.37, 5010.412, 499, ],
        'midpoints': [0, 0, 0],
        'pointsize': 0.017,
        'pointcloud_or_obj': false,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'setower-4': {
        filename: 'FERNS/ROOM4-ROOF-CLOUD-0.006m-ORIGIN-RESET.pts',
        'camera_pos': [0, 1.78, 0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1005.09, 5009.9, 517.1, ],
        'midpoints': [0, 0, 0],
        'pointsize': 0.01,
        'pointcloud_or_obj': true,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'setower-4-model': {
        filename: 'FERNS/SE-TOWER-ROOF-MODEL.glb',
        'camera_pos': [0, 1.78, 0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1005.09, 5009.9, 517.1, ],
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'pointcloud_or_obj': false,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'courtyard-skybox': {
        filename: '',
        'camera_pos': [1,0,0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'skybox': true,
        'pointcloud_or_obj': false,
        'desc': ""
    },
    'frontyard-skybox': {
        filename: '',
        'camera_pos': [1, 0, 0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'skybox': true,
        'pointcloud_or_obj': false,
        'desc': ""
    },
    'moat-skybox': {
        filename: '',
        'camera_pos': [1,0,0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'skybox': true,
        'pointcloud_or_obj': false,
        'desc': ""
    },
    'courtyard': {
        filename: 'FERNS/COURTYARD-VIEW-0.005m-CLOUD.pts',
        'camera_pos': [0, 1.78, 0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        //'midpoints': [1005.09, 5009.9, 517.1, ],
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'pointcloud_or_obj': true,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'frontyard': {
        filename: 'FERNS/FRONTYARD-VIEW-0.005m-CLOUD.pts',
        'camera_pos': [0, 1.78, 0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        'midpoints': [0, 0, 0],
        'pointsize': 0.03,
        'pointcloud_or_obj': true,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
    'moat': {
        filename: 'FERNS/MOAT-VIEW-0.005m-CLOUD.pts',
        'camera_pos': [0, 1.78, 0], // <: NOTE: `y` is altitude in (x, y, z);
        'lookAt': [-3.0, 2, -3.0],
        'scaleFactor': 1,
        'midpoints': [0,0,0],
        'pointsize': 0.03,
        'pointcloud_or_obj': true,
        'desc': "The interior keep of the freestanding remains of the castle."
    },
}

/**
 *  Canvas
 */

// get styled canvas element where rendering occurs
let canvas = document.getElementById( '3js-canvas' );
let container = document.getElementById( 'viewContainer' );
let gl = canvas.getContext( "webgl2", { 
    alpha: true,
    preserveDrawingBuffer: true,
    FramebufferScaleFactor: 1.0,
    //antialias: true,
    xrCompatible: true 
});
let mainWindow = document.getElementById( 'mainWindow' );

let desc_box = document.getElementById( 'desc-text' );

// set height and width based on flexbox of container <div>
let WIDTH = container.clientWidth;
let HEIGHT = container.clientHeight;

/**
 *  Renderer
 */

// create renderer with canvas/container
let renderer = new THREE.WebGLRenderer( 
    {
        alpha: true,
        preserveDrawingBuffer: true,
        antialias: true,
        canvas: canvas,
        context: gl,
        powerPreference: "high-performance",
        failIfMajorPerformanceCaveat: true,
        logarithmicDepthBuffer: true
    } 
);
renderer.setPixelRatio( window.devicePixelRatio );
renderer.setSize( WIDTH, HEIGHT );
renderer.autoClear = false;
renderer.shadowMap.enabled = true;
renderer.xr.enabled = true;
//renderer.outputEncoding = THREE.sRGBEncoding;

window.addEventListener( 'resize', onWindowResize );

// needed for camera controls update + rendering loop

/**
 *  Scene
 */

let scene = new THREE.Scene();

//const BACKGROUND_COLOR = 0x000000;
const BACKGROUND_COLOR = 0xF8F0E3; // off-white beige

scene.background = new THREE.Color( 0x000000 ); // init with black background
//scene.add( new THREE.AxesHelper( 100 ) );

// Loading Progress Bar text helper
const elProgress = document.getElementById('progress');

/**
 *  Geometry Logic
 */

let geometry, material;
var points;

/**
 *  Camera
 */

const fovMAX = 90;
const fovMIN = 10;

let user = new THREE.Group();

let camera = new THREE.PerspectiveCamera( 55, (WIDTH / HEIGHT), 0.1, 1000 );  
//camera.position.y = 1.78;

user.add(camera);
scene.add(user);

/**
 *  Light
 */

 //const ambient_light = new THREE.AmbientLight( 0xF8F0E3 ); // off-white beige light
 //const ambient_light = new THREE.AmbientLight( 0xF4E99B ); // full-on white light
 //const ambient_light = new THREE.AmbientLight( 0x404040 ); // soft white light
 //const ambient_light = new THREE.AmbientLight( 0xffd5b0, 0.7 );
 const ambient_light = new THREE.AmbientLight( 0xffffff, 0.7 );
 user.add( ambient_light );

 const scene_light = new THREE.AmbientLight( 0xffffff, 0.9 );
 scene.add(scene_light);

/**
 *  VR
 */

 //renderer.xr.enabled = true;
 //renderer.xr.setReferenceSpaceType( 'local' );
 //renderer.xr.setFramebufferScaleFactor( 2.0 );
 
 let vr_button = document.getElementById( 'button_placer' );
 
 vr_button.appendChild( VRButton.createButton( renderer, camera, user, canvas, geometrySettings ) );
 //vr_button.appendChild( XRButton.createButton( renderer ));


/**
 *  UI Logic
 */

let success;

// Choose Point-Cloud to view (radio buttons in menu)
//var radioButtons = document.querySelectorAll('[name*="btnradio"]');
//for (var i = 0; i < radioButtons.length; i++) {
    //radioButtons[i].onchange = function () {
        //window.location.hash = this.value;
        //success = loadPointCloud(this.value);
    //}
//}

// look for URI hash fragment, check corresponding radio button,
// then load corresponding pointcloud
let anchor = window.location.hash;
// check if anchor hash exists and whether it's in the 'pre-approved' objects
if (anchor && ( Object.keys(geometrySettings).indexOf(anchor.substr(1)) > -1 )) {
    {
        anchor = anchor.substr(1);

        // update counters for map help info
        const last_ts = localStorage.getItem('timestamp');
        if (last_ts != null) {
            const cntr = localStorage.getItem('counter');
            const val = Number(cntr) + 1;
            localStorage.setItem('counter', val)
            localStorage.setItem('timestamp', Date.now());
        } else {
            localStorage.setItem('showIntroOnNextLoad', true);
        }

        window.addEventListener('beforeunload', (e) => {
            const last_ts = localStorage.getItem('timestamp');
            if (last_ts != null) {
                const last_cntr = Number(localStorage.getItem('counter'));
                localStorage.setItem('counter', Number(last_cntr) - 1);
                localStorage.setItem('timestamp', Date.now());
            }
        });
    }
}
else {
    //anchor = 'ferns-castle';
    //window.location.hash = anchor;
    window.location = './map';
}


// radio button check
//let checkButton = document.querySelector(`[value="${anchor}"]`);
//checkButton.setAttribute('checked', true);

// load model
success = loadPointCloud(anchor);

/**
window.addEventListener('load', (event) => {
    console.log("page loaded");

    var modal = new bootstrap.Modal(document.getElementById('aboutUsModal'), {
        keyboard: false
    });
    modal.show();
});
 */

/**
 *  Controls Logic
 */

//
// Controls for rotating camera
//
const Y_AXIS = new THREE.Vector3(0.0, 1.0, 0.0);
const X_AXIS = new THREE.Vector3(1.0, 0.0, 0.0);
const Z_AXIS = new THREE.Vector3(0.0, 0.0, 1.0);

// xy-canvas plane, controls offsets
let ctrls_x, ctrls_y = 0;
let isDraggable = false;
let camera_vec = new THREE.Vector3();

// calculate rotation vectors from xy-canvas plane movements
function calcRotate (x1, y1, x2, y2) {
    // calc rotation in world space from camera perspective
    let dx = (x2 - x1) * (Math.PI / 180); 
    let dy = (y2 - y1) * (Math.PI / 180);

    // acquire angle from world Y-axis to camera look-direction
    camera.getWorldDirection( camera_vec );
    let y_angle = Y_AXIS.angleTo( camera_vec );

    // apply scale factor based on FOV/Zoom? 
    let FOV_scaling = Math.tan(camera.fov/2 * (Math.PI / 180)) / 3.5;
    dx = dx * FOV_scaling;
    dy = dy * FOV_scaling;

    // apply rotation
    camera.rotateOnWorldAxis( Y_AXIS, dx ); // rotate Azimuth

    if ((camera_vec.y > 0) && (dy > 0) && (y_angle < 0.35)) // if looking up and attempting rotate up, disable within limit
    {
        dy = 0;
    } else if ((camera_vec.y < 0) && (dy < 0) && Math.abs( (y_angle % Math.PI) - (Math.PI) ) < 0.35)    // otw if we're looking down, disable within 5 degrees
    {
        dy = 0;
    } else {
        camera.rotateX( dy );       // rotate Altitude
    }  
}

//
// mouse-event listeners for drag controls
//
container.addEventListener('mousedown', e => {
    ctrls_x = e.offsetX;
    ctrls_y = e.offsetY;
    isDraggable = true;

    container.addEventListener('mousemove', e => {
        if (isDraggable) {
            calcRotate(ctrls_x, ctrls_y, e.offsetX, e.offsetY);
            ctrls_x = e.offsetX;
            ctrls_y = e.offsetY;
        }
    });

    container.addEventListener('mouseup', e => {
        if (isDraggable) {
            calcRotate(ctrls_x, ctrls_y, e.offsetX, e.offsetY);
            ctrls_x = e.offsetX;
            ctrls_y = e.offsetY;
            isDraggable = false;
        }
    });
});

container.addEventListener('wheel', e => {

    let speed = 0.5;

    camera.fov -= Math.sign(e.deltaY) * speed;
    camera.fov = Math.max( Math.min( camera.fov, fovMAX ), fovMIN );
    camera.updateProjectionMatrix();
});

//
// touch event listeners for drag controls
// 

let touch_ident;
let touch_cache = new Array();

container.addEventListener('touchstart', e => {
    e.preventDefault();
    switch (e.touches.length) {
        case 1: 
            var touch = e.touches[0];
            touch_ident = touch.identifier;

            var was_zooming_touch = -1;

            for (var i=0; i < touch_cache.length; i++) {
                if (touch_cache[i].identifier == touch_ident) was_zooming_touch = i;
            }

            if (was_zooming_touch < 0) {
                ctrls_x = touch.clientX;
                ctrls_y = touch.clientY;
                isDraggable = true;
            }
        break;
        case 2: 
            // Cache the touch points for later processing of 2-touch pinch/zoom
            if (e.targetTouches.length == 2) {
                for (var i=0; i < e.targetTouches.length; i++) {
                    touch_cache.push(e.targetTouches[i]);
                }
            }
        break;
    };

    container.addEventListener('touchmove', e => {
        e.preventDefault();
        switch (e.touches.length) {
            case 1: 
                var touch = e.changedTouches[0];
                if (isDraggable && (touch.identifier == touch_ident)) {
                    calcRotate(ctrls_x, ctrls_y, touch.clientX, touch.clientY);
                    ctrls_x = touch.clientX;
                    ctrls_y = touch.clientY;
                }
            break;
            case 2:
                if (e.targetTouches.length == 2) { //&& e.changedTouches.length >= 2) {
                    // check if the two target touches are the same ones that started the 2-touch
                    var point1=-1, point2=-1;

                    var dist = 0;
                    var sign = 0;

                    for (var i=0; i < touch_cache.length; i++) {
                        if (touch_cache[i].identifier == e.targetTouches[0].identifier) point1 = i;
                        if (touch_cache[i].identifier == e.targetTouches[1].identifier) point2 = i;
                    }

                    if (point1 >= 0 && point2 >= 0) {
                        // calculate difference in distance from both fingers
                        var orig_dist = Math.sqrt(
                            Math.pow((touch_cache[point1].clientX - touch_cache[point2].clientX), 2) +
                            Math.pow((touch_cache[point1].clientY - touch_cache[point2].clientY), 2)
                        );
                        var new_dist = Math.sqrt(
                            Math.pow((e.targetTouches[0].clientX - e.targetTouches[1].clientX), 2) +
                            Math.pow((e.targetTouches[0].clientY - e.targetTouches[1].clientY), 2)
                        );
    
                        dist = new_dist - orig_dist;
                        sign = Math.sign(dist);
                        dist = Math.abs(dist);

                    }
    
                    var PINCH_THRESHOLD = (e.target.clientWidth / 100);
                    if (dist >= PINCH_THRESHOLD) {
                        let speed = 0.07;
    
                        camera.fov -= sign * speed;
                        camera.fov = Math.max( Math.min( camera.fov, fovMAX ), fovMIN );
                        camera.updateProjectionMatrix();
                    }
                }
            break;
        }
        
    });

    container.addEventListener('touchend', e => {
        e.preventDefault();

        touch_cache = new Array();

        var touch = e.changedTouches[0];
        if (isDraggable && touch.identifier == touch_ident) {
            calcRotate(ctrls_x, ctrls_y, touch.clientX, touch.clientY);
            ctrls_x = touch.clientX;
            ctrls_y = touch.clientY;
            isDraggable = false;
        }
    });

    container.addEventListener('touchcancel', e => {
        isDraggable = false;
    });
});   


/**
 *  Point Cloud Loading Utilities
 */

var LOADING_STATE_FLAG;

// use an async generator function to spawn out lines from chunks
async function* makeTextFileLineIterator(fileURL, namekey) {
    const utf8Decoder = new TextDecoder("utf-8");
    let response = await fetch(fileURL,
        {
            method: 'GET',
            mode: 'cors'
        }
    );

    let loaded = 0;
    const contentType = response.headers.get('content-type');
    const contentEncoding = response.headers.get('content-encoding');

    const contentLength = response.headers.get(contentEncoding ? 'x-file-size' : 'x-content-length');
    if (contentLength === null) {
        throw Error('Response size header unavailable');
    }

    const total = parseInt(contentLength, 10);

    let reader = response.body.getReader();
    let {value: chunk, done: readerDone} = await reader.read();

    chunk = chunk ? utf8Decoder.decode(chunk, {stream: true}) : "";

    let re = /\r\n|\n|\r/gm;
    let startIndex = 0;

    // While loading state for corresponding pointcloud, 
    // stream chunks from Fetch API reader and yield lines.
    // If state change, immediately return.  
    for ( ;LOADING_STATE_FLAG == namekey; ) {
        let result = re.exec(chunk);
        if (!result) {
            if (readerDone) {
                break;
            }
            let remainder = chunk.substr(startIndex);
            ({value: chunk, done: readerDone} = await reader.read());

            // progress bar updates
            if (chunk) {
                loaded += chunk.byteLength;
                elProgress.innerHTML = 'Loaded: ' + Math.round((loaded/total)*100) + '%';
            }

            chunk = remainder + (chunk ? utf8Decoder.decode(chunk, {stream: true}) : "");
            startIndex = re.lastIndex = 0;
            continue;
        }
        
        yield chunk.substring(startIndex, result.index);
        startIndex = re.lastIndex;
    }

    if (LOADING_STATE_FLAG == 'waiting') {
        return;
    }

    if (startIndex < chunk.length) {
        // last line didn't end in a newline char
        yield chunk.substr(startIndex);
    }
}

async function loadPointCloud(namekey) {
    // spin-lock gate until other pointcloud loading is complete
    if (LOADING_STATE_FLAG && (LOADING_STATE_FLAG !== 'done')) {
        LOADING_STATE_FLAG = 'waiting';             // signal request 
        while (LOADING_STATE_FLAG !== 'done') {
            // spin-lock
            await new Promise(r => setTimeout(r, 500));
        }
    }

    LOADING_STATE_FLAG = namekey;
    geometrySettings['current-view'] = namekey;
    
    // read vars from settings constant
    let fileURL = `./assets/pointclouds/${geometrySettings[namekey]['filename']}`;
    let midpoints = geometrySettings[namekey]['midpoints'];
    let scale_factor = geometrySettings[namekey]['scaleFactor'];
    let camPos = geometrySettings[namekey]['camera_pos'];
    let lookAt = geometrySettings[namekey]['lookAt'];
    let pointsize = geometrySettings[namekey]['pointsize'];
    let pointcloud_or_obj = geometrySettings[namekey]['pointcloud_or_obj'];
    let desc_text = geometrySettings[namekey]['desc'];

    //desc_box.innerHTML = desc_text;

    // cleanup on existing WebGL Scene
    if (points) {
        scene.background = new THREE.Color( 0x000000 ); // init with black background
        scene.remove(points);
        
        elProgress.style.display = 'block';

        geometry.dispose();
        material.dispose();
    }
    
    // setup on new pointcloud pieces
    let colorObj = new THREE.Color();
    let colors = [];
    let positions = [];

    geometry = new THREE.BufferGeometry();
    material = new THREE.PointsMaterial( 
        { 
            size: pointsize, 
            vertexColors: true,
            sizeAttenuation: true
        } 
    );

    // Set camera position

    user.position.x = camPos[0];
    user.position.y = camPos[1] - (camPos[1] - 1.78);
    user.position.z = camPos[2];

    camera.lookAt( lookAt[0], lookAt[1], lookAt[2] );
    //controls.update( delta );

    if (geometrySettings[namekey]['skybox']) {
        const basepath = `./assets/skyboxes/`;
        const filetype = ".PNG";
        const sides = ["ft", "bk", "up", "dn", "rt", "lf"];
        const materials = sides.map(side => {
            const filename = `${basepath}/${namekey}/${side}${filetype}`;
            let texture = new THREE.TextureLoader().load(filename);
            return new THREE.MeshBasicMaterial({ map: texture, side: THREE.BackSide });
        });

        const geometry = new THREE.BoxGeometry(10, 10, 10);
        const skybox = new THREE.Mesh(geometry, materials);

        scene.add(skybox);
    } else {
        if (pointcloud_or_obj) {
            //renderer.outputEncoding = THREE.LinearEncoding;
            // read lines from async generator streaming, process into points
            for await (let line of makeTextFileLineIterator(fileURL, namekey)) {
                let linetext = line.split(/\s+/);

                // skip first line with number of points
                if (linetext.length < 7) {
                    continue;
                }

                // positions
                let northing = ( (parseFloat(linetext[0]) / scale_factor) - (midpoints[0] / scale_factor) ).toFixed(3);
                let easting = ( (parseFloat(linetext[1]) / scale_factor) - (midpoints[1] / scale_factor) ).toFixed(3);
                let altitude = ( (parseFloat(linetext[2]) / scale_factor) - (midpoints[2] / scale_factor) ).toFixed(3);
            
                // if there were any NaN values for position, just skip adding the point
                if (isNaN(northing) || isNaN(easting) || isNaN(altitude)) {
                    continue;
                }

                // swtich from canonical to Cartesian grid
                positions.push( (easting), altitude, (northing) );

                // Answer for reflectance to intensity value found in bottom post here: 
                // https://laserscanningforum.com/forum/viewtopic.php?p=47823#p47823
                //const intensity_scaled = ((parseInt(linetext[3])) + 2048) / 4096;

                // colors
                let vx = (parseInt(linetext[4]) / 255);
                let vy = (parseInt(linetext[5]) / 255);
                let vz = (parseInt(linetext[6]) / 255);

                colorObj.setRGB( vx, vy, vz );

                colors.push( colorObj.r, colorObj.g, colorObj.b );                   
            }
        } else {
            renderer.outputColorSpace = THREE.SRGBColorSpace;
            let loader = new GLTFLoader();

            let x_content_length, x_file_size = 0;

            let resp = await fetch(fileURL, {
                method: 'HEAD',
                mode: 'no-cors'
            });

            x_content_length = resp.headers.get('x-content-length');
            x_file_size = resp.headers.get('x-file-size');

            var gltf = await loader.loadAsync(
                fileURL,
                function ( xhr ) {
                    elProgress.innerHTML = 'Loaded: ' + Math.round((xhr.loaded/x_file_size)*100) + '%';
            });
            points = gltf.scene;

            points.position.y = points.position.y - (camPos[1] - 1.78)
        }
    }

    // ensure we drop out of processing lines and change Loading flag state
    // on request from another async function
    if (LOADING_STATE_FLAG == 'waiting') {
        LOADING_STATE_FLAG = 'done';
        return;
    }

    // finish processing, reveal scene
    if (pointcloud_or_obj) {
        geometry.setAttribute( 'position', new THREE.Float32BufferAttribute( positions, 3 ) );
        geometry.setAttribute( 'color', new THREE.Float32BufferAttribute( colors, 3 ) );
    
        points = new THREE.Points( geometry, material );
    }
    
    elProgress.style.display = 'none';

    scene.background = new THREE.Color( BACKGROUND_COLOR ); // reset to default background color. 
    scene.add(points); 

    LOADING_STATE_FLAG = 'done';
}

/**
 *  Rendering Utilities
 */

function onWindowResize() {
    mainWindow.width = window.innerWidth;
    mainWindow.height = window.innerHeight;

    let displayWidth = container.clientWidth;
    let displayHeight = container.clientHeight;

    canvas.width = displayWidth;
    canvas.height = displayHeight;

    WIDTH = container.clientWidth;
    HEIGHT = container.clientHeight;

    // renderer update

    renderer.setPixelRatio( window.devicePixelRatio );
    renderer.setSize( displayWidth, displayHeight );

    // scene camera update

    camera.aspect = canvas.width / canvas.height;
    camera.updateProjectionMatrix();
};

function render() {

    //controls.update( delta );

    renderer.clear();
    renderer.render( scene, camera );
};

function animate () {
    //requestAnimationFrame(animate);
    //
    //render();

    renderer.setAnimationLoop( render );
};


animate();
