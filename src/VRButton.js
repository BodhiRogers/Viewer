class VRButton {

	static createButton( renderer, camera, user, canvas, geometrySettings ) {

		const button = document.createElement( 'button' );
		const camera_ref = camera;

		var session_type;

		async function shutdownXR(session) {
			if (session) {
				await session.end();
			}
		}

		function showEnterVR( /*device*/ ) {

			let currentSession = null;

			async function onSessionStarted( session ) {

				//session.addEventListener( 'end', onSessionEnded );

				session.onend = ( /*event*/ ) => {

					let currentView = geometrySettings['current-view'];
					let camPos = geometrySettings[currentView]['camera_pos'];
					let lookAt = geometrySettings[currentView]['lookAt'];

					user.position.x = camPos[0];
					user.position.y = camPos[1];
					user.position.z = camPos[2];

					camera_ref.position.x = 0.0;
					camera_ref.position.y = 0.0;
					camera_ref.position.z = 0.0;

					camera_ref.lookAt( lookAt[0], lookAt[1], lookAt[2] );

					if(navigator.userAgent.indexOf('WebXRViewer') !== -1) {
						window.location.reload();
					}

					//button.textContent = 'ENTER VR';
					onSessionEnded();
				}

				await renderer.xr.setSession( session );
				button.textContent = 'EXIT VR';

				currentSession = session;

			}

			function onSessionEnded( /*event*/ ) {

				currentSession.removeEventListener( 'end', onSessionEnded );

				button.textContent = 'ENTER VR';

				currentSession = null;

			}

			//

			button.style.display = '';

			button.style.cursor = 'pointer';
			button.style.left = 'calc(50% - 50px)';
			button.style.width = '100px';

			button.textContent = 'ENTER VR';

			button.onmouseenter = function () {

				button.style.opacity = '1.0';

			};

			button.onmouseleave = function () {

				button.style.opacity = '0.5';

			};

			button.onclick = function () {

				if ( currentSession === null ) {
					const currentView = geometrySettings['current-view'];
					const camPos = geometrySettings[currentView]['camera_pos'];
					user.position.y = 0.0;
					camera_ref.position.y = (camPos[1] - 1.78);

					// WebXR's requestReferenceSpace only works if the corresponding feature
					// was requested at session creation time. For simplicity, just ask for
					// the interesting ones as optional features, but be aware that the
					// requestReferenceSpace call will fail if it turns out to be unavailable.
					// ('local' is always available for immersive sessions and doesn't need to
					// be requested separately.)

					const sessionInit = { optionalFeatures: [ 'local-floor' ] };
					navigator.xr.requestSession( 'immersive-vr', sessionInit ).then( onSessionStarted );

				} else {

					currentSession.end();

				}

			};

		}

		function showEnterAR( /*device*/ ) {

			let currentSession = null;

			async function onSessionStarted( session ) {

				//session.addEventListener( 'end', onSessionEnded );	 
				
				session.onend = ( /*event*/ ) => {

					let currentView = geometrySettings['current-view'];
					let camPos = geometrySettings[currentView]['camera_pos'];
					let lookAt = geometrySettings[currentView]['lookAt'];

					user.position.x = camPos[0];
					user.position.y = camPos[1];
					user.position.z = camPos[2];
					
					camera_ref.position.x = 0.0;
					camera_ref.position.y = 0.0;
					camera_ref.position.z = 0.0;

					camera_ref.lookAt( lookAt[0], lookAt[1], lookAt[2] );

					if(navigator.userAgent.indexOf('WebXRViewer') !== -1) {
						window.location.reload();
					}

					//button.textContent = 'ENTER AR';
					onSessionEnded();
				}

				await renderer.xr.setSession( session );
				button.textContent = 'EXIT AR';

				currentSession = session;

				return currentSession;

			}

			function onSessionEnded( /*event*/ ) {

				//currentSession.removeEventListener( 'end', onSessionEnded );

				// Use the view's transform matrix and projection matrix to configure the THREE.camera.
				camera_ref.matrixAutoUpdate = true;
				camera_ref.updateMatrixWorld(true);
			
				// Render the scene with THREE.WebGLRenderer.
				//renderer.render(scene, camera);

				button.textContent = 'ENTER AR';

				currentSession = null;

			}

			//

			button.style.display = '';

			button.style.cursor = 'pointer';
			button.style.left = 'calc(50% - 50px)';
			button.style.width = '100px';

			button.textContent = 'ENTER AR';

			button.onmouseenter = function () {

				button.style.opacity = '1.0';

			};

			button.onmouseleave = function () {

				button.style.opacity = '0.5';

			};

			button.onclick = async function () {

				if ( currentSession === null ) {
					const currentView = geometrySettings['current-view'];
					const camPos = geometrySettings[currentView]['camera_pos'];
					user.position.y = 0.0;
					camera_ref.position.y = (camPos[1] - 1.78);

					// WebXR's requestReferenceSpace only works if the corresponding feature
					// was requested at session creation time. For simplicity, just ask for
					// the interesting ones as optional features, but be aware that the
					// requestReferenceSpace call will fail if it turns out to be unavailable.
					// ('local' is always available for immersive sessions and doesn't need to
					// be requested separately.)

					camera_ref.matrixAutoUpdate = false;

					const sessionInit = { optionalFeatures: [ 'local-floor', ] };
					const session = await navigator.xr.requestSession( 'immersive-ar', sessionInit ).then( onSessionStarted );

					console.log(session);

					/**
					const gl = canvas.getContext("webgl2", {xrCompatible: true});

					session.updateRenderState({
						baseLayer: new XRWebGLLayer(session, gl, {
								alpha: false,
								antialias: true,
								depth: false,
								framebufferScaleFactor: 1.0,
								ignoreDepthValues: true,
								stencil: false
						})
					});

					const referenceSpace = await session.requestReferenceSpace('local');
					
					// Create a render loop that allows us to draw on the AR view.
					const onXRFrame = (time, frame) => {
						// Queue up the next draw request.
						session.requestAnimationFrame(onXRFrame);
					
						// Bind the graphics framebuffer to the baseLayer's framebuffer
						gl.bindFramebuffer(gl.FRAMEBUFFER, session.renderState.baseLayer.framebuffer)
					
						// Retrieve the pose of the device.
						// XRFrame.getViewerPose can return null while the session attempts to establish tracking.
						const pose = frame.getViewerPose(referenceSpace);
						if (pose) {
						// In mobile AR, we only have one view.
						const view = pose.views[0];
					
						//const viewport = session.renderState.baseLayer.getViewport(view);
						//renderer.setSize(viewport.width, viewport.height)
					
						// Use the view's transform matrix and projection matrix to configure the THREE.camera.
						camera_ref.matrix.fromArray(view.transform.matrix)
						camera_ref.projectionMatrix.fromArray(view.projectionMatrix);
						camera_ref.updateMatrixWorld(true);
					
						// Render the scene with THREE.WebGLRenderer.
						//renderer.render(scene, camera)
						}
					}
					session.requestAnimationFrame(onXRFrame);
					*/
  
				} else {

					currentSession.end();

				}

			};

		}

		function disableButton() {

			button.style.display = '';

			button.style.cursor = 'auto';
			button.style.left = 'calc(50% - 75px)';
			button.style.width = '150px';

			button.onmouseenter = null;
			button.onmouseleave = null;

			button.onclick = null;

		}

		function showWebXRNotFound() {

			disableButton();

			button.textContent = 'VR NOT SUPPORTED';

		}

		function stylizeElement( element ) {

			element.style.position = 'absolute';
			element.style.bottom = '20px';
			element.style.padding = '12px 6px';
			element.style.border = '1px solid #fff';
			element.style.borderRadius = '4px';
			element.style.background = 'rgba(0,0,0,0.1)';
			element.style.color = '#fff';
			element.style.font = 'normal 13px sans-serif';
			element.style.textAlign = 'center';
			element.style.opacity = '0.5';
			element.style.outline = 'none';
			element.style.zIndex = '999';

		}

		if ( 'xr' in navigator ) {

			button.id = 'VRButton';
			button.style.display = 'none';

			stylizeElement( button );

			if (navigator.xr) {
				navigator.xr.isSessionSupported('immersive-ar').then((supported_ar) => {
					if (supported_ar) {
						//session_type = 'immersive-ar';
						showEnterAR();
					}
					else {
						navigator.xr.isSessionSupported('immersive-vr').then((supported_vr) => {
							if (supported_vr) {
								//session_type = 'immersive-vr';
								showEnterVR();
							} else {
								//session_type = 'inline';
								showWebXRNotFound();
							}
						});
					}
				});
			}

			return button;

		} else {

			const message = document.createElement( 'a' );

			if ( window.isSecureContext === false ) {

				message.href = document.location.href.replace( /^http:/, 'https:' );
				message.innerHTML = 'WEBXR NEEDS HTTPS'; // TODO Improve message

			} else {

				message.href = 'https://immersiveweb.dev/';
				message.innerHTML = 'WEBXR NOT AVAILABLE';

			}

			message.style.left = 'calc(50% - 90px)';
			message.style.width = '180px';
			message.style.textDecoration = 'none';

			stylizeElement( message );

			return message;

		}

	}

}

export { VRButton };
