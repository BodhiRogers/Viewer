import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls';
//import * as bootstrap from 'bootstrap';

THREE.Cache.enabled = false;

const FRAMERATE = 24;       // fps
const FRAMETIME = 1e3 / FRAMERATE;
let last = 0;

const basePath = window.location.pathname.split("/")[1];

const map_geom_list = {
    // a list of filenames to locate all the models for the "dollhouse-map"
    // alongside the associated anchor they navigate to in the viewer
    'setower1st': {
        filename: '/assets/map_models/SE-TOWER-1ST-FLOOR-LOW.glb',
        anchor: '#setower-1',
        selectable: true,
        xyz: [1, 1, 1], // easting, altitude, northing
        zoomto: [0, 0, 0],
        title: "South-East Tower Ground-Level entrance",
        desc: "The entry level has three embrasures with arrow loops. The spiral stairs, lit by \
               arrow loops, leads upwards to the circular chapel on the first floor.",
        avail: ['model']
    },
    'setower2nd': {
        filename: '/assets/map_models/SE-TOWER-2ND-FLOOR-LOW.glb',
        anchor: '#setower-2',
        selectable: true,
        xyz: [1,1,1], // easting, altitude, northing
        title: "South-East Tower 1st Floor Chapel",
        desc: "This fine chapel is the most remarkable feature of the tower and, probably, of the \
               whole castle. It has a vaulted roof with eight moulded ribs springing from corbels, \
               in the form of capitals with truncated shaft underneath. Six carved heads and two floral \
               carvings can be seen close to each of the eight ribs. The vault is further supported by \
               four ribbed arches, which have carved rosettes where they cross the main ribs. The vault has \
               a large carved central boss where the ribs meet. <br> <br> \
               The altar recess or embrasure, which faces east, contains and aumbry or stone cupboard, \
               a piscina for washing the sacred vessels and a sedalia or stone seat used by the celebrants \
               during the Mass. These are finely carved in Dundry stone. The aumbry shows a rebate where the \
               wooden door closed against it. This recess is the only one with a decorative arch over it. \
               The arch ends in carved heads which are now very eroded. The other two embrausres have trefoil \
               headed windows.<br><br> \
               The architectural detais of the chapel and the traceried windows elsewhere in the castle \
               have led people to date the castle to the mid-13th century. However, the castle had at least two \
               phases of building and it is most likely that Ferns castle is contemporary with the three \
               other castles of the same type. ",
        avail: ['model']
    },
    'setower3rd': {
        filename: '/assets/map_models/SE-TOWER-3RD-FLOOR-LOW.glb',
        anchor: '#setower-3',
        selectable: true,
        xyz: [1,1,1], // easting, altitude, northing
        title: "South-East Tower 2nd Floor Lookout",
        desc: "Steps from the spiral stairs lead down into the second floor chamber. This has a groin vault \
        and, like the ground floor, has three embrasures with arrow loops. The simple fireplace, recently repaired, \
        has a stone hood carried by a stepped lintel which rested on two corbels. Support stones on either side \
        of the fireplace probably carried candles or rush lights. A door from this floor led to the wallwalk. ",
        avail: ['pc', 'model']
    },
    'setower0th': {
        filename: '/assets/map_models/SE-TOWER-BASEMENT-LOW.glb',
        anchor: '#setower-0',
        selectable: true,
        xyz: [1, 1, 1], // easting, altitude, northing
        title: "South-East Tower Beehive-Vaulted Cellar",
        desc: "The basement is reached by a spiral stairs from the entry level and has a shallow 'beehive' vaulted roof.",
        avail: ['model']
    },
    'setowerstairs': {
        filename: '/assets/map_models/SE-TOWER-STAIRS-LOW.glb',
        anchor: '',
        selectable: false,
        xyz: [1, 1, 1], // easting, altitude, northing
        title: "",
        desc: "",
    },
    'setowertop': {
        filename: '/assets/map_models/SE-TOWER-ROOF-MODEL-LOW.glb',
        anchor: '#setower-4',
        selectable: false,
        xyz: [1, 1, 1], // easting, altitude, northing
        title: "South-East Tower Top Floor",
        desc: "The roof and part of the top floor is missing so that the top-floor walls do not reach full height. \
               Three embrasures can be seen, and a mural passageway leads to a garderobe.",
    },
    'setowerwhole': {
        filename: '/assets/map_models/SE-TOWER-WALLS-LOW.glb',
        anchor: '',
        selectable: false,
        xyz: [-1, 1, -1], // easting, altitude, northing
        title: "",
        desc: "",
    },
    'swtower': {
        filename: '/assets/map_models/SW-TOWER-LOW.glb',
        anchor: '',
        selectable: false,
        xyz: [-1, 1, -1],
        title: "",
        desc: ""
    },
    'courtyard': {
        filename: '/assets/map_models/YARD-COURT-LOW.glb',
        anchor: '',
        selectable: false,
        xyz: [-1, 1, -1],
        title: "",
        desc: ""
    },
    'frontyard': {
        filename: '/assets/map_models/YARD-FRONT-LOW.glb',
        anchor: '',
        selectable: false,
        xyz: [-1, 1, -1],
        title: "",
        desc: ""
    },
    'courtyard-selector': {
        filename: 'selector',
        anchor: '#courtyard',
        selectable: true,
        xyz: [990, 505, -5027],
        title: "Inner Keep Courtyard",
        desc: "A view from the ground level of the interior of the Castle.",
        avail: ['skybox']
    },
    'frontyard-selector': {
        filename: 'selector',
        anchor: '#frontyard',
        selectable: true,
        xyz: [970, 505, -4995],
        title: "Exterior Castle",
        desc: "A view from the ground level of the southern exterior of the Castle, \
        including the Visitor's Center",
        avail: ['skybox']
    },
    'moat-selector': {
        filename: 'selector',
        anchor: '#moat',
        selectable: true,
        xyz: [981, 505, -5013],
        title: "Entryway",
        desc: "A view from the bridge over the moat to the original ground level entryway to the Castle.",
        avail: ['skybox']
    },
};

const TRANSPARENCY = 0.15;
const OPAQUE = 1.0;

const mainWindow = document.getElementById('mainWindow');
const container = document.getElementById('viewContainer');
let camera, scene, renderer, raycaster;
let INTERSECTED = null;

const CAM_FACTOR = 1.0;

let map_group = new THREE.Group();

//await init();
init();
animate();
showIntro();

window.addEventListener('beforeunload', (e) => {
    localStorage.setItem('timestamp', Date.now());
});

function init() {
    const WIDTH = container.offsetWidth;
    const HEIGHT = container.offsetHeight;

    camera = new THREE.OrthographicCamera(
        -WIDTH / CAM_FACTOR, WIDTH / CAM_FACTOR,
        HEIGHT / CAM_FACTOR, -HEIGHT / CAM_FACTOR,
        1, 1000 
    );
    // TODO :> calculate camera zoom such that extents fit within width of screen space
    camera.zoom = 30.0;
    camera.position.set( 1020.0, 512.0, -5000.0 );

    scene = new THREE.Scene();
    const BACKGROUND_COLOR = 0xF8F0E3; // off-white beige
    scene.background = new THREE.Color( BACKGROUND_COLOR ); 

    //const LIGHT_COLOR = 0xffd5b0;
    const LIGHT_COLOR = 0xffffff;
    const ambient_light = new THREE.AmbientLight( LIGHT_COLOR, 0.75 );
    scene.add( ambient_light );

    const canvas = document.createElement('canvas');
    canvas.id = "canvas";
    canvas.width = WIDTH;
    canvas.height = HEIGHT;
    canvas.style.position = "fixed";
    canvas.style.border = "1px solid";

    const gl = canvas.getContext("webgl2");
    renderer = new THREE.WebGLRenderer( 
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

    //const canvas = renderer.domElement;
    container.appendChild( canvas );

    raycaster = new THREE.Raycaster();

    const controls = new OrbitControls( camera, canvas );
    //controls.addEventListener( 'change', render ); // use if there is no animation loop
    //controls.minDistance = 0.2;
    //controls.maxDistance = 100;
    controls.target.set( 981, 500, -5013 );
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.update();
    camera.updateProjectionMatrix();

    let loaded = 0;
    const total = Object.keys(map_geom_list).length;

    scene.add( map_group );
    
    for (const room in map_geom_list) {
        const filename = map_geom_list[room]['filename'];
        if (filename === 'selector') {
            const geom = new THREE.SphereGeometry( 1, 32, 16 );
            //const material = new THREE.MeshBasicMaterial( { color: 0x000000 } );
            // from https://github.com/mrdoob/three.js/blob/master/examples/webgl_materials_cubemap.html
            const name = room.replace('-selector', '');
            const fmt = '.PNG';
            const sides = ["ft", "bk", "up", "dn", "rt", "lf"];
            const urls = sides.map(side => {
                const path = `./assets/skyboxes/${name}-skybox/${side}${fmt}`;
                return path
            });
            const refractionCube = new THREE.CubeTextureLoader().load(urls);
            refractionCube.mapping = THREE.CubeRefractionMapping;

            const material = new THREE.MeshLambertMaterial(
                {
                    color: 0xffffff,
                    envMap: refractionCube, 
                    refractionRatio: 0.95
                }
            );

            const sphere = new THREE.Mesh( geom, material ); 

            const [x,y,z] = map_geom_list[room]["xyz"]

            sphere.position.set(x, y, z);

            const grp = new THREE.Group();
            grp.add(sphere);
            grp.name = room;
            grp.userData.isContainer = true;
            map_group.add(grp);

        } else {
            const m = (name, f) => {
                const loader = new GLTFLoader(); // create separate loader per file
                const _name = name;
                loader.loadAsync( f )
                    .then(
                        (gltf) => {
                            const model = gltf.scene;
                            model.name = _name;
                            model.userData.isContainer = true;
                            
                            ++loaded;

                            model.traverse( (node) => {
                                node.name = _name;
                            });

                            map_group.add( model );
                            render();
                        },
                        (reject) => {
                            console.log(`gltf load failure: ${name}`);
                        }
                    );
            };
            m(room, `./${filename}`);
        }
    }

    {// geometry that blocks "through-the-window" activation of highlight models.
        let cylgeom = new THREE.CylinderGeometry(
            4.84,  // radiusTop
            4.84,  // radiusBot
            19,    // height
            32,    // radial_segments
            32,    // height_segments
            false, // open-ended?
            Math.PI * (0.45), // theta-start
            Math.PI * (1.63) // theta-length
        );
        let cylmat = new THREE.MeshBasicMaterial( {color: 0x000000} );
        cylmat.transparent = true;
        cylmat.opacity = 0.0;
        let cyl = new THREE.Mesh( cylgeom, cylmat );
        cyl.position.set(1004.932, 508.5, -5009.223);
        
        scene.add(cyl);
    }


    window.addEventListener( 'resize', onWindowResize );

    container.touchAction = 'none';
    container.addEventListener( 'pointermove', onMouseMove );
    container.addEventListener( 'pointerdown', (evt) => {
        evt.preventDefault();

        container.addEventListener( 'pointerup', onClick );
    });
}

function showIntro() {
    let showModal = false; 
    let counter = localStorage.getItem('counter');
    let last_ts = localStorage.getItem('timestamp');
    const showNextLoad = localStorage.getItem('showIntroOnNextLoad');

    if (showNextLoad != null) {
        showModal = (showNextLoad.toLowerCase() == 'true');
    }

    if (last_ts == null) {
        counter = 0;
        showModal = true;
    } else {
        last_ts = Number(localStorage.getItem('timestamp'));
        if ( (Date.now() - last_ts) > (1.0*6e5) ) {
            // if last page close/load was greater than 10 minutes ago (in milliseconds); 
            // go ahead and show 
            counter = 0;
            showModal = true;
        } else {
            counter = Number(counter);
            if (counter <= 0) {
                showModal = true;
            }
        }
    }

    // increment reference
    localStorage.setItem('counter', Number(counter) + 1);
    // update timestamp
    localStorage.setItem('timestamp', Date.now());
    // set variable for next load
    localStorage.setItem('showIntroOnNextLoad', false);

    if (showModal) {
        // create and attach the div to body here
        const modal_div = document.getElementById('howtoModal');
        const bs_modal = new bootstrap.Modal(modal_div, {});
        bs_modal.show();
    }
}


function onMouseMove( event ) {
    const pointer = new THREE.Vector2();

    // calculate pointer position in normalized device coordinates
	// (-1 to +1) for both components
	pointer.x = ( event.offsetX / container.clientWidth ) * 2 - 1;
	pointer.y = -( event.offsetY / container.clientHeight ) * 2 + 1;

    raycast_highlight(pointer);
}

function onClick( evt ) {
    evt.preventDefault();

    const pointer = new THREE.Vector2();
    pointer.x = ( evt.offsetX / container.clientWidth ) * 2 - 1;
	pointer.y = -( evt.offsetY / container.clientHeight ) * 2 + 1;

    raycast_target(pointer);
}

function onWindowResize() {
    const mainWindow = document.getElementById("mainWindow");

    mainWindow.style.width = window.innerWidth;
    mainWindow.style.height = window.innerHeight;

    const container = document.getElementById("viewContainer");

    const WIDTH = container.offsetWidth;
    const WINDOW_HEIGHT = window.innerHeight;
    const NAVBAR_HEIGHT = document.getElementById("navbar").clientHeight;
    const HEIGHT = WINDOW_HEIGHT - NAVBAR_HEIGHT - 16; 

    const canvas = renderer.domElement;

    canvas.width = WIDTH;
    canvas.height = HEIGHT;

    camera.left = -1.0 * WIDTH / CAM_FACTOR;
    camera.right = WIDTH / CAM_FACTOR;
    camera.top = HEIGHT / CAM_FACTOR;
    camera.bottom = -1.0 * HEIGHT / CAM_FACTOR;
    camera.updateProjectionMatrix();

    renderer.setPixelRatio( window.devicePixelRatio );
    renderer.setSize( WIDTH, HEIGHT );

    render();

}

//
function raycast_highlight(pointer) {
    raycaster.setFromCamera(pointer, camera);

    const intersects = raycaster.intersectObjects( map_group.children );

    if ( (intersects.length > 0) ) {
        let parent = intersects[0].object.parent;

        if (parent.name && map_geom_list[parent.name].selectable) {

            // make every model in the scene transparent 
            map_group.traverse((node) => {
                if (node.material && (node.parent != parent)) {
                    node.material.opacity = TRANSPARENCY;
                    node.material.transparent = true;
                }
            });

            if ( (INTERSECTED != parent) && (map_geom_list[parent.name].selectable) ) {

                INTERSECTED = parent; 
                for (let i=0; i < INTERSECTED.children.length; ++i) {
                    let child = INTERSECTED.children[i];
                    child.material.opacity = OPAQUE;
                    child.material.transparent = false;
                }

            }
        } else {
            map_group.traverse((node) => {
                if (node.material) {
                    node.material.opacity = OPAQUE;
                    node.material.transparent = false;
                }
            });
        }
    } else {

        if ( INTERSECTED ) {
            map_group.traverse((node) => {
                if (node.material) {
                    node.material.opacity = OPAQUE;
                    node.material.transparent = false;
                }
            });
        }

        INTERSECTED = null;

    }
}

function raycast_target(pointer) {
    raycaster.setFromCamera(pointer, camera);
    const intersects = raycaster.intersectObjects( map_group.children );

    if (intersects.length > 0) {
        let parent = intersects[0].object.parent;

        if (parent.name) {
            let anchor = `./${map_geom_list[parent.name].anchor}`;

            if (map_geom_list[parent.name].selectable) {

                let offcanvas = document.getElementById('offcanvasPointCloudSelect');
                let bsOffCanvas = new bootstrap.Offcanvas(offcanvas);
                bsOffCanvas.show();

                let desctitle = document.getElementById('desc-title');
                let descbox = document.getElementById('desc-text');
                let buttonbox = document.getElementById('navgogroup');
                buttonbox.innerHTML = '';

                // buttons

                let avail = map_geom_list[parent.name].avail;

                if (avail.includes('model')) {
                    let modelnav = document.createElement('a');
                    modelnav.href = anchor + "-model";
                    modelnav.innerText = "Navigate to High-Res View";
                    modelnav.classList.add('btn', 'btn-success', 'mb-4');

                    buttonbox.appendChild(modelnav);
                }

                if (avail.includes('skybox')) {
                    let sbnav = document.createElement('a');
                    sbnav.href = anchor + "-skybox";
                    sbnav.innerText = "Navigate to Skybox View";
                    sbnav.classList.add('btn', 'btn-success', 'mb-4');

                    buttonbox.appendChild(sbnav)
                }

                if (avail.includes('pc')) {
                    let pcnav = document.createElement('a');
                    pcnav.href = anchor;
                    pcnav.innerText = "Navigate to Point Cloud View";
                    pcnav.classList.add('btn', 'btn-success', "mb-4");

                    buttonbox.appendChild(pcnav);
                }

                // HTML info box

                desctitle.innerHTML = map_geom_list[parent.name].title;
                descbox.innerHTML = map_geom_list[parent.name].desc;

                // window.location = anchor;

            }
        }
    }
}

function render() {

    renderer.render( scene, camera );

}

function animate() {
    requestAnimationFrame(animate);
    
    const dt = Date.now() - last;
    if (dt > FRAMETIME) {
        render();
        last = Date.now();
    }
}
