import{$ as e,B as t,D as n,E as r,G as i,I as a,J as o,Kt as s,L as c,Lt as l,O as u,Q as d,Qt as f,Rt as p,Vt as m,X as h,Xt as g,Y as _,Yt as v,Z as y,a as b,b as x,dn as S,g as C,hn as w,qt as T,u as ee,un as E,w as D,z as te}from"./three-core-Bm6PGcOG.js";import{t as ne}from"./three-webgl-D63VlTHN.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var re={type:`change`},O={type:`start`},k={type:`end`},A=new l,j=new h,ie=Math.cos(70*c.DEG2RAD),M=new S,N=2*Math.PI,P={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ae=1e-6,F=class extends ee{constructor(t,n=null){super(t,n),this.state=P.NONE,this.target=new S,this.cursor=new S,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:a.ROTATE,MIDDLE:a.DOLLY,RIGHT:a.PAN},this.touches={ONE:g.ROTATE,TWO:g.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new S,this._lastQuaternion=new e,this._lastTargetPosition=new S,this._quat=new e().setFromUnitVectors(t.up,new S(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new v,this._sphericalDelta=new v,this._scale=1,this._panOffset=new S,this._rotateStart=new E,this._rotateEnd=new E,this._rotateDelta=new E,this._panStart=new E,this._panEnd=new E,this._panDelta=new E,this._dollyStart=new E,this._dollyEnd=new E,this._dollyDelta=new E,this._dollyDirection=new S,this._mouse=new E,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=se.bind(this),this._onPointerDown=oe.bind(this),this._onPointerUp=I.bind(this),this._onContextMenu=nt.bind(this),this._onMouseWheel=ue.bind(this),this._onKeyDown=de.bind(this),this._onTouchStart=et.bind(this),this._onTouchMove=tt.bind(this),this._onMouseDown=ce.bind(this),this._onMouseMove=le.bind(this),this._interceptControlDown=rt.bind(this),this._interceptControlUp=it.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(re),this.update(),this.state=P.NONE}update(e=null){let t=this.object.position;M.copy(t).sub(this.target),M.applyQuaternion(this._quat),this._spherical.setFromVector3(M),this.autoRotate&&this.state===P.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=N:n>Math.PI&&(n-=N),r<-Math.PI?r+=N:r>Math.PI&&(r-=N),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(M.setFromSpherical(this._spherical),M.applyQuaternion(this._quatInverse),t.copy(this.target).add(M),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=M.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new S(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new S(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=M.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(A.origin.copy(this.object.position),A.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(A.direction))<ie?this.object.lookAt(this.target):(j.setFromNormalAndCoplanarPoint(this.object.up,this.target),A.intersectPlane(j,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>ae||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ae||this._lastTargetPosition.distanceToSquared(this.target)>ae?(this.dispatchEvent(re),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?N/60/60*this.autoRotateSpeed:N/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){M.setFromMatrixColumn(t,0),M.multiplyScalar(-e),this._panOffset.add(M)}_panUp(e,t){this.screenSpacePanning===!0?M.setFromMatrixColumn(t,1):(M.setFromMatrixColumn(t,0),M.crossVectors(this.object.up,M)),M.multiplyScalar(e),this._panOffset.add(M)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;M.copy(r).sub(this.target);let i=M.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(N*this._rotateDelta.x/t.clientHeight),this._rotateUp(N*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(N*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-N*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(N*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-N*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(N*this._rotateDelta.x/t.clientHeight),this._rotateUp(N*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new E,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function oe(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener(`pointermove`,this._onPointerMove),this.domElement.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e)))}function se(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function I(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(k),this.state=P.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function ce(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case a.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=P.DOLLY;break;case a.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=P.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=P.ROTATE}break;case a.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=P.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=P.PAN}break;default:this.state=P.NONE}this.state!==P.NONE&&this.dispatchEvent(O)}function le(e){switch(this.state){case P.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case P.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case P.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function ue(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===P.NONE&&(e.preventDefault(),this.dispatchEvent(O),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(k))}function de(e){this.enabled!==!1&&this._handleKeyDown(e)}function et(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case g.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=P.TOUCH_ROTATE;break;case g.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=P.TOUCH_PAN;break;default:this.state=P.NONE}break;case 2:switch(this.touches.TWO){case g.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=P.TOUCH_DOLLY_PAN;break;case g.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=P.TOUCH_DOLLY_ROTATE;break;default:this.state=P.NONE}break;default:this.state=P.NONE}this.state!==P.NONE&&this.dispatchEvent(O)}function tt(e){switch(this._trackPointer(e),this.state){case P.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case P.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case P.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case P.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=P.NONE}}function nt(e){this.enabled!==!1&&e.preventDefault()}function rt(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function it(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var L=-5.4,R=.3125,z=1.66,at={x:0,z:17.5},ot=[[-1.26,12.08,-1.62,15.7],[3.7,2.7,4.9,2.5],[-4.63,-2,-5.6,-2.8],[-13,9,-14.4,10.5],[12,-6,13.65,-5.3],[-12,-12,-10.22,-11.62]],B=2*Math.PI,V=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function H(e){return(t=0,n=1)=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,t+(n-t)*e/4294967296)}var U=e=>e*e,st=(e,t)=>Math.abs(e-1.95*Math.sin((t-5)*.24));function ct(e,t){let{sin:n,cos:r,exp:i}=Math;return .31*n(.19*e+.09*t)+.34*r(.22*t-.105*e)+.2*n(.4*e-.28*t)*r(.13*e+.29*t)+.1*r(.51*e+.59*t)+.06*n(.86*e-.41*t)+1.65*i(-U((e+10)/6)-U((t-4)/7.3))+1.4*i(-U((e-12)/7)-U((t+4)/5))+1.55*i(-U((e+3)/13)-U((t+19)/6.5))+.83*i(-U((e-14)/6)-U((t-18)/8))-.82*i(-U(st(e,t)/4.6)-U((t-3)/12))+.04*n(1.7*e+.9*t)*r(.87*t-.54*e)}function W(e,t){let n=Math.floor(e/R)*R,r=Math.floor(t/R)*R,i=(e-n)/R,a=(t-r)/R,o=ct(n+R,r),s=ct(n,r+R);return i+a<=1?(1-i-a)*ct(n,r)+i*o+a*s:(i+a-1)*ct(n+R,r+R)+(1-a)*o+(1-i)*s}function lt(){let e=H(861),t=[];function n(e,n,r,i,a=`mature`){t.push({x:e,z:n,h:r,r:i,kind:a})}n(-3.95,12.1,22,.83),n(5.7,9.8,24.6,.91),n(-7.1,2.1,19.5,.71),n(-3.9,-6.8,20.5,.69),n(2.5,-9.8,23,.86),n(10.3,.4,18.4,.68),n(-5.3,6.5,12.5,.44,`snag`),n(8.7,5.9,9.4,.41,`snag`),n(3.95,4.9,5.9,.17,`young`),n(-2.8,3,3.35,.12,`young`),n(-3.9,3.8,1.9,.06,`young`),n(3.35,12.7,1.85,.06,`young`);for(let r of[!1,!0])for(let i=0,a=0;i<800&&a<(r?32:45);i++){let i=e(-23.6,23.6),o=e(-23.6,23.6);if(o>-12&&o<20&&st(i,o)<(r?2.9:4.4)||o>3&&Math.abs(i)<5&&o<20||t.some(e=>Math.hypot(i-e.x,o-e.z)<(r?1.65:e.kind===`young`?2:4.55)))continue;let s=!r&&e()<.13,c=r?e(1.35,5.8):s?e(7,17):e(14,24.8);n(i,o,c,c*e(.026,.042),r?`young`:s?`snag`:`mature`),a++}return t}function ut(e,t,n,r){let i=24.76,a=Math.max(1,Math.ceil(Math.hypot(t,n)/.12));for(let o=0;o<a;o++){e.x+=t/a,e.z+=n/a;for(let t of r){let n=e.x-t.x,r=e.z-t.z,i=Math.hypot(n,r),a=t.r+.24;i>=a||(e.x=t.x+(i?n/i:1)*a,e.z=t.z+(i?r/i:0)*a)}e.x=V(e.x,-24.76,i),e.z=V(e.z,-24.76,i)}}var G=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],K=(e,t,n=0)=>new S(Math.cos(e)*t,n,Math.sin(e)*t),q=class{pos=[];uv=[];tint=[];indices=[];vertex(e,t,n=0,r=0,i=0){let a=this.pos.length/3;return this.pos.push(e.x,e.y,e.z),this.uv.push(n,r),this.tint.push(...t,i),a}quad(e,t,n,r){this.indices.push(e,t,r,t,n,r)}tube(e,t,n,r=6,i=1,a=0,o=0){let s=new S(1,0,0),c=a,l=this.pos.length/3;for(let l=0;l<e.length;l++){let u=e[l];l&&(c+=u.distanceTo(e[l-1]));let d=e[Math.min(l+1,e.length-1)].clone().sub(e[Math.max(l-1,0)]).normalize();Math.abs(d.dot(s))>.99&&(s=new S(0,1,0));let f=d.clone().cross(s).normalize();s=f.clone().cross(d);for(let e=0;e<=r;e++){let d=B*e/r,p=Math.sin(5*d+a+l*.29)+.4*Math.cos(3*d-l*.4),m=t[l]*(1+p*o),h=u.clone().addScaledVector(s,m*Math.cos(d)).addScaledVector(f,m*Math.sin(d)),g=this.vertex(h,G(n,1+.6*o*p),e/r+a,c/i);l&&e&&this.quad(g-r-2,g-r-1,g,g-1)}}let u=this.pos.length/3-r-1;for(let e=1;e<r-1;e++)this.indices.push(l,l+e+1,l+e,u,u+e,u+e+1)}finish(){let e=new b;return e.setAttribute(`position`,new x(this.pos,3)),e.setAttribute(`uv`,new x(this.uv,2)),e.setAttribute(`tint`,new x(this.tint,4)),e.setIndex(this.indices),e.computeVertexNormals(),e.computeBoundingSphere(),this.pos=[],this.uv=[],this.tint=[],this.indices=[],e}},{sin:dt,cos:en}=Math;function tn(e,t,n,r,i,a,o,s,c){let l=c===`fern`,u=c===`distant`?2:5,d=r*s(-.16,.16),f=s(-.35,.35),p=l?-.18:s(.31,.81),m=r*(l?s(.39,.67):s(-.14,.24)),h=en(n),g=dt(n);for(let n=0;n<=u;n++){let s=n/u,c=dt(s*Math.PI),_=t.x+h*s*r-g*c*d,v=t.y+s*i+m*c,y=t.z+g*s*r+h*c*d,b=a*(l?1:.45+.55*V(s*3));for(let t=-1;t<=1;t++){let i=t*b,a=v+i*f-Math.abs(i)*p*(l?1:.27+s),u=(.55+.68*s+.08*c)*(t?.89:1),d=(l?.048:.036*r)*s*(t?1:.67),m=e.vertex(new S(_-g*i,a,y+h*i),G(o,u),(t+1)/2,s,d);n&&t>-1&&e.quad(m-4,m-3,m,m-1)}}}function nn(e,t,n,r,i,a,o){let s=o(-1.15,.45),c=[t];for(let e=1;e<=4;e++){let i=e/4;c.push(t.clone().add(K(n+o(-.15,.15),i*r,(s*i+.19*dt(i*4.7)+o(-.072,.072))*r)))}e.tube(c,[i,i*.81,i*.53,i*.28,.006],a,5,2);for(let t=1;t<=3;t++){let s=n+(t%2?1:-1)*o(.52,1.4),l=r*o(.18,.46),u=c[t].clone().add(K(s,l*.56,o(-.4,.22)*l)),d=u.clone().add(K(s+o(-.75,.75),l*.55,-l*o(.18,1.2)));if(e.tube([c[t],u,d],[i*.47,i*.22,.003],a,4),r>1.65){let t=u.clone().add(K(s+1.45,l*.31,-.41*l));e.tube([u,t],[i*.16,.002],a,3)}}}function rn(e,t,n,r,i,a){let o=W(t,n);for(let s=0;s<7;s++){let c=B*s/7+i(-.37,.37),l=i(2.5,4.6)*r,u=i(-.52,.52),d=[new S(t,o+i(.8,1.5)*r,n)];for(let e=1;e<=6;e++){let a=e/6,o=K(c+u*a+i(-.09,.09),l*a).add(new S(t,0,n));o.x=V(o.x,-24.64,24.64),o.z=V(o.z,-24.64,24.64),o.y=W(o.x,o.z)+r*(.66*(1-a)**2-.08+.095*dt(a*10)),d.push(o)}e.tube(d,[.71,.56,.37,.24,.15,.085,.013].map(e=>e*r),G(a,.75),7,1.7,i(0,3),.08);let f=d[3].clone().add(K(c+1.1,l*.21));if(f.y=W(f.x,f.z),Math.max(Math.abs(f.x),Math.abs(f.z))<24.25){let t=f.clone().add(K(c+.5,l*.17,-.16));t.y=W(t.x,t.z)-.12,e.tube([d[3],f,t],[.15*r,.07*r,.002],G(a,.62),5)}}}function an(e,t,n,r,i,a){let{x:o,z:s,r:c,h:l,kind:u}=n,d=W(o,s),f=u===`snag`,p=u===`young`,m=r(0,B),h=r(.01,f?.21:.069),g=r(.009,.027)*l,_=e=>{let t=dt(e*5.6)*g;return new S(o+h*l*e*dt(m)+en(m)*t,d+l*e,s+h*l*e*en(m)-dt(m)*t)},v=G(f?[1.12,1.31,1.48]:[1.17,1.25,1.3],r(.82,1.12)),y=e=>c*((1-e)**.81+.58*Math.exp(-e*29)),b=[0,.038,.12,.22,.31,.44,.58,.71,.84,.94,1],x=b.map(_);x[0].y-=.17;let C=b.map(y);C[C.length-1]=f?c*.2:.009,a?.set(n,e=>{let t=V(x.findIndex(t=>t.y>=d+e),1,x.length-1),n=V((d+e-x[t-1].y)/(x[t].y-x[t-1].y));return{center:x[t-1].clone().lerp(x[t],n),radius:C[t-1]*(1-n)+C[t]*n}}),e.tube(x,C,v,i?6:p?7:14,p?2.1:4.3,m,.077),!i&&!p&&rn(e,o,s,c,r,v);let w=r()<.2,T=p?r(.21,.33):w?r(.59,.71):r(.37,.53);if(!p&&!i){let t=f?21:w?14:8;for(let n=0;n<t;n++){let t=r(.14,f?.98:T+.08),i=(.28+.72*t)*r(.14,.31)*l;nn(e,_(t),m+n*2.34,i,c*r(.08,.185),v,r)}}if(f)return;let ee=l*(p?r(.24,.34):r(.15,.215)),E=G(w?[1.32,.92,.69]:[.81,.99,1.04],r(.84,1.13)),D=i?7:p?9:14;for(let n=0;n<D;n++){let a=n/(D-1),o=T+(1-T)*a,s=m+2.43*n,u=i?5:w?6:p?8:10;for(let d=0;d<u;d++){if(w&&r()<.22&&a<.8)continue;let f=s+B*d/u+r(-.21,.21),m=V(o+r(-.29,.29)*(1-T)/D),h=ee*(.115+.9*(1-a)**.86)*r(.71,1.14),g=_(m),y=h*r(.48,1.06)+(a>.93?.036*l:0),b=G(E,r(.72,1.1)*(.84+a*.36));if(tn(t,g,f,h,-y,h*r(.5,.87),b,r,i?`distant`:`bough`),!p&&!i&&n<5&&d%2==0){let n=g.clone().add(K(f,h*.44,-y*.4));e.tube([g,n,g.clone().add(K(f,h*.79,-y*.76))],[c*.17,c*.089,.014],v,5,2),tn(t,n,f+r(-.63,.63),h*.52,-y*.9,h*.29,b,r,`bough`)}}}}function on(e){let t=new q,n=new q,r=H(5144),i=new Map;for(let a of e)an(t,n,a,r,!1,i);return{bark:t.finish(),bough:n.finish(),stems:i}}function sn(){let e=new q,t=new q,n=H(2464);for(let r=0;r<370;r++){let r=n(-67,67),i=n(-67,67);Math.max(Math.abs(r),Math.abs(i))<26||an(e,t,{x:r,z:i,h:n(13,29),r:n(.39,.89),kind:n()<.09?`snag`:`mature`},n,!0)}return{bark:e.finish(),bough:t.finish()}}var{sin:J,cos:cn,abs:ln}=Math;function un(e,t){let n=H(45352),i=new q,a=new q,o=e.map(({x:e,z:t,r:n})=>({x:e,z:t,r:1.15*n})),s=[],c=new r(1,1),l=c.getAttribute(`position`);function u(e,t,r){let i=W(e,t)-r*.13,c=n(0,B),u=n(.6,1.32),d=n(.45,1.06),f=G([.36,.34,.39],n(.7,1.25));r*d>.46?o.push({x:e,z:t,r:r*.94}):r>.14&&s.push({x:e,z:t,r:r*.61});for(let n=0;n<l.count;n++){let o=new S().fromBufferAttribute(l,n),s=J(o.x*7+c)*cn(o.z*4+o.y),p=G(o.y+s*.32>.57?[.36,.43,.24]:f,(.68+.4*o.y)*(1+.14*s));o.y=Math.min(.78,o.y+.07*J(o.x*11))*d,o.z*=u,o.x+=o.y*.33,o.multiplyScalar(r*(1+.095*s)).applyAxisAngle(new S(0,1,0),c),a.indices.push(a.vertex(o.add(new S(e,i,t)),p))}}function d(e,t,r){u(e,t,r);for(let i=0;i<n(5,12);i++){let i=K(n(0,B),n(.57,1.57)*r);u(e+i.x,t+i.z,n(.12,.53)*r)}}d(-3.5,10.4,1.06),d(5.3,11.2,.91),d(7.6,-1.3,1.85),d(-7.6,-3.5,1.68);for(let e=0;e<37;e++){let e=n(-21,21),t=n(-21,21);(st(e,t)>3.2||t<-13)&&d(e,t,n(.35,1.41))}for(let e=0;e<390;e++)u(n(-24.6,24.6),n(-24.6,24.6),n(.035,.17));c.dispose();function f(e,t,r,i,o=!1){let c=new S(e+n(-.35,.35)*i,t+(o?0:n(1.03,2.23)*i),r);if(o)c.set(e,t,r);else{let n=J(e*42+r*32);c.y=t+(c.y-t)*(.89+.14*n);let o=new S(e,t,r).lerp(c,.47).add(K(n*8,i*.22));a.tube([new S(e,t-.04,r),o,c],[i*.34,i*.23,i*.17],[.66,.61,.48],7),s.push({x:e,z:r,r:i*.43})}let l=n()<.28?[.67,.24,.105]:[.8,.48,.17],u=[[0,0,[.32,.17,.11]],[.94,.11,[.74,.57,.33]],[1,.2,[.98,.79,.47]],[.89,.36,l],[.62,.66,G(l,.83)],[0,.82,G(l,.61)]];for(let t=0;t<u.length;t++){let[n,r,s]=u[t];for(let l=0;l<=10;l++){let u=l/10*B,d=K(u,i*n*(1+.09*J(u*3)),i*(r+.19*cn(u+e*4)*n)*(o?.56:1)),f=a.vertex(d.add(c),s);t&&l&&a.quad(f-12,f-1,f,f-11)}}}function p(e,t){let r=n(.095,.205);for(let i=0;i<9;i++){let i=K(n(0,B),n(.05,.69)),a=e+i.x,o=t+i.z;f(a,W(a,o),o,r*n(.34,1.14))}}for(let r of e){let{x:i,z:o,r:s}=r;if(r.kind===`young`||r!==e[0]&&n()>.37)continue;let c=r===e[0]?.78:n(0,B);for(let e=0;e<6;e++){let{center:i,radius:o}=t.get(r)(.45+e*.18),s=c+n(-.54,.54),l=n(.12,.33),u=K(s,o*.965).add(i);a.tube([i,u],[l*.32,l*.19],[.37,.26,.14],6),f(u.x,u.y,u.z,l,!0)}Math.max(ln(i),ln(o))<22&&p(i+cn(c)*1.77*s,o+J(c)*1.77*s)}p(-1.9,14.65),p(1.96,12.68),p(-2.4,6);let m=[.96,1.01,1.15];function h(e,t,r){let a=W(e,t),s=n(1.15,2.18)*r,c=Array.from({length:16},()=>s+r*n(-.22,.61));for(let n=0;n<5;n++)for(let o=0;o<=16;o++){let l=B*o/16,u=[1.52,1.02,.94,.73,.32][n],d=[-.15,r*.58,c[o%16],c[o%16]*.93,s*.41][n],f=K(l,r*u*(1+.09*J(l*5)),d).add(new S(e,a,t)),p=i.vertex(f,n===4?[.13,.1,.08]:n===3?[2.1,1.63,1.08]:m,o/16,d/3);n&&o&&i.quad(p-18,p-1,p,p-17)}rn(i,e,t,r,n,m),o.push({x:e,z:t,r})}function g(e,t,r,a,s){let c=[];for(let l=0;l<=9;l++){let u=K(r,a*l/9).add(new S(e,0,t));if(u.y=W(u.x,u.z)+s*(.62+.24*J(l*.55)),c.push(u),s>.3&&o.push({x:u.x,z:u.z,r:s*.91}),l%2){let e=u.clone().add(K(r+1.42,n(-.73,.65),n(.38,.79)));i.tube([u,e],[s*.24,.032],m,5)}}i.tube(c,c.map((e,t)=>s*(1-.061*t)),m,11,3,.23,.1),p(e,t+.42)}h(-2.75,9.4,.51),h(3.49,-4.8,.66),g(2.36,8.45,-.56,4.1,.33),g(-2.6,-3.4,-2.62,4.7,.39);for(let e=0;e<17;e++){let t=n(-18.5,18.5),r=n(-18.5,18.5);ln(t)<7&&r>-12||(h(t,r,n(.32,.69)),e%2==0&&g(t+.93,r,n(0,B),n(2.8,4.4),n(.22,.41)))}return{bark:i.finish(),solid:a.finish(),obstacles:o,shadows:s}}function dn(){let e=new q,t=new q,n=H(4985);function r(t,r,i){let a=new S(t,W(t,r)-.035,r);for(let t=0;t<9;t++){let r=t/9,o=i*n(.73,1.11),s=n()<.15?[1.18,.72,.43]:[.72,.97,.93];tn(e,a,2.4*t+n(-.21,.21),o*(1-.71*r),o*(.06+.86*r),o*.28,s,n,`fern`)}}for(let e=0;e<245;e++){let e=n(-24.1,24.1),t=n(-24.1,24.1);st(e,t)>1.65&&r(e,t,n(.24,.91))}r(ot[0][2],ot[0][3],.96),r(1.65,14.48,.87),r(-2.69,11.35,.66),r(3.33,7.18,.86);for(let e=0;e<24900;e++){let e=n(-24.96,24.96),r=n(-24.96,24.96),i=.59+.27*J(e*.84+J(r))*cn(r*.57)+.24*cn(e*2-r*1.03),a=V(.21+st(e,r)*.32)*i;if(n()>a)continue;let o=W(e,r)-.028,s=n(.15,.53)*V(a*1.51,.44,1.1),c=J(e*.65+r*.82)+n(-.8,.75)>.36?[.84,.69,.34]:[.57,.63,.31];for(let i=0;i<7;i++){let i=n(0,B),a=s*n(.41,1.31),l=G(c,n(.74,1.32)),u=new S(e+n(-.14,.14),o,r+n(-.14,.14)),d=K(i+1.57,n(.009,.029)),f=K(i,a*n(.27,.94)),p=u.clone().addScaledVector(f,.29);p.y+=a*.64;let m=G(l,.24),h=t.vertex(u.clone().sub(d),m);t.vertex(u.clone().add(d),m),d.multiplyScalar(.65),t.vertex(p.clone().sub(d),G(l,.73),0,0,.014),t.vertex(p.clone().add(d),G(l,.8),0,0,.014),t.vertex(u.add(f).add(new S(0,a,0)),l,0,0,.057),t.indices.push(h,h+1,h+2,h+1,h+3,h+2,h+2,h+3,h+4)}}for(let[,,e,t]of ot.slice(1))r(e,t,.85);return{fern:e.finish(),grass:t.finish()}}var{sin:er,cos:tr}=Math;function nr(e,t=!1){let n=new q,r=t?52:0,i=160+r,a=e=>e*R-25+(e-V(e,0,160))*.8,o=161+r*2;for(let s=-r;s<=i;s++){let c=a(s);for(let l=-r;l<=i;l++){let i=a(l),u=ct(i,c),d=1;if(!t)for(let t of e){let e=t.r*2.2+.45,n=((i-t.x)**2+(c-t.z)**2)/(e*e);n<1&&(d*=1-(1-n)**2*.68)}let f=.46*er(i*.57+c*.33)+.27*tr(c*.91-i*.07)+.21*er(u*4+i*1.7),p=[1.12+f*.16,1.11+f*.29,.94-f*.13],m=(i+.24*er(c*.68)+.18*tr(i*.72))/3.95,h=(c+.31*tr(i*.49)+.09*tr(c*.73))/3.95,g=n.vertex(new S(i,u,c),G(p,d),m,h);s!==-r&&l!==-r&&(t&&s>0&&s<=160&&l>0&&l<=160||n.quad(g-o-1,g-1,g,g-o))}}return n.finish()}function rr(){let e=new q,t=new q,n=H(3825);for(let r=0;r<4;r++){let i=[0,1,0,-1][r],a=[1,0,-1,0][r],o=(e,t,n=0)=>new S(i*(25+n)+e*a,t,a*(25+n)-e*i);for(let t=0;t<=160;t++){let n=R*t-25,i=o(n,0),a=ct(i.x,i.z);for(let i=0;i<=22;i++){let s=i/22,c=er(s*Math.PI)*(.042*er(n*.49+r)+.02*er(n*1.14+s*2)),l=1-s+c,u=(.76+.23*er(n*.63+s*3)**2)*(1-.42*s**5),d=i===0?[.49,.65,.41]:[1.02,1.09,1.04],f=e.vertex(o(n,a+(L-a)*s),G(d,u),t/160*7+.17*r,l);i&&t&&e.quad(f-22-2,f-22-1,f,f-1)}}for(let e=0;e<30;e++){let e=n(-23.5,23.5),r=o(e,0),i=W(r.x,r.z),a=n(.43,1.8),s=n(-.57,.57),c=n(.025,.085),l=[o(e,i-.04,-.035)];for(let t=1;t<=5;t++)l.push(o(e+s*t/5+n(-.13,.13),i-a*t/5,.006));t.tube(l,[c,c*.83,c*.56,c*.33,c*.19,.003],[1.39,1.05,.76],5),t.tube([l[2],o(e-s*.3,i-a*.57),o(e-s*.84,i-a*.71)],[c*.47,c*.23,.002],[1.42,1.17,.84],4)}}let r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,n])=>e.vertex(new S(t*25,L,n*25),[.32,.3,.31],3*t,3*n));return e.quad(r[0],r[1],r[2],r[3]),{soil:e.finish(),roots:t.finish()}}function ir(e){let t=H(18773),n=[];for(let e=0;e<1350;e++){let e=t(-25,25),r=t(-25,25);n.push(e,W(e,r)+.35+t()**1.58*6.5,r)}let r=new b;r.setAttribute(`position`,new x(n,3));let i=new T({transparent:!0,depthWrite:!1,blending:2,uniforms:e,vertexShader:`
      uniform float time;
      uniform float daylight;
      uniform float rainfall;
      uniform float cloudCover;
      uniform mat4 sunVP;
      uniform sampler2D lightDepth;
      uniform vec2 resolution;
      varying float brightness;
      void main() {
        float phase = dot(position,vec3(.34,1.89,.72));
        vec3 p = position + vec3(.41*sin(time*.47+phase),.22*sin(time*.53+phase*3.),.24*cos(time*.27+phase));
        vec3 q = (sunVP*vec4(p,1.)).xyz*.5+.5;
        float lit = smoothstep(-.03,.06,texture2D(lightDepth,q.xy).r-q.z);
        vec4 mv = viewMatrix*vec4(p,1.);
        float d = -mv.z;
        brightness = daylight*(.14+lit*.76)*(.64+.36*sin(time*1.37+phase*73.))*smoothstep(.38,1.3,d)*(1.-smoothstep(7.,19.,d));
        brightness*=(1.-cloudCover*.76)*(1.-smoothstep(0.,.22,rainfall));
        gl_PointSize = clamp(resolution.y*.094/max(1.,d),2.,25.);
        gl_Position = projectionMatrix*mv;
      }`,fragmentShader:`
      varying float brightness;
      void main() {
        vec2 p=gl_PointCoord-.5;
        float r=dot(p,p);
        float edge=.92*exp(-r*125.)+.15*exp(-r*19.);
        gl_FragColor=vec4(1.,.89,.52,edge*brightness);
      }`});return new d(r,i)}var ar={clear:{cloud:0,fog:0,rain:0},overcast:{cloud:1,fog:0,rain:0},fog:{cloud:0,fog:.68,rain:0},rain:{cloud:0,fog:0,rain:.65}},or={...ar.clear,wet:0};function sr(e){let t=(t,n)=>{let r=V((e-t)/(n-t));return r*r*(3-2*r)};return{fog:.72*t(3,5.6)*(1-t(6.2,9.8))+.2*t(15,18)*(1-t(18,22)),cloud:t(11.5,14.2)*(1-t(17.4,20)),rain:.82*t(14.3,15.8)*(1-t(16.1,18.3))}}function cr(e,t,n,r){let i=t+(e-t)*Math.exp(-n/r);return Math.abs(i-t)<5e-4?t:i}var lr=class{target={...ar.clear};automatic=!1;current={...or};select(e){this.automatic=!1,this.target={...ar[e]}}set(e,t){this.automatic=!1,this.target[e]=V(t)}tick(e,t){this.automatic&&(this.target=sr(t));let{fog:n,rain:r,cloud:i}=this.target,a=this.current,o=Math.max(i,.54*n,Math.min(1,1.26*Math.sqrt(r))),s=Math.sqrt(r);return this.current={cloud:cr(a.cloud,o,e,.6),fog:cr(a.fog,n,e,.3),rain:cr(a.rain,r,e,.25),wet:cr(a.wet,s,e,s>a.wet?1.75:8)},this.current}},ur={x:1,z:9.5,yaw:.095,pitch:.9},dr=e=>(e%24+24)%24,ei=(e,t,n)=>dr(e+t*n*24/480);function ti(e,t,n){let r=V((n-e)/(t-e));return r*r*(3-2*r)}function ni(e,t,n=or){let r=(dr(e)-6)*B/24,i=Math.sin(r),a=Math.cos(r),o=ti(-.24,.27,i),s=1-ti(.045,.49,Math.abs(i)),c=t?1-ti(-.34,-.025,i):0;return{hour:e,daylight:o,twilight:s,blood:c,sun:[a,i*.746,-i*.666],moon:[-a+.146*i,-.8*i,.586*i],child:[-a+.055*-i,-.852*i+.042*a,.519*i+.048*a],beam:ti(0,.34,Math.abs(i)),phase:c>.1?`血月`:s>.26?a>0?`晨曦`:`暮色`:i>0?`白昼`:`月夜`,night:i<0,weather:n}}var ri=class{weather=new lr;hour=10.6;speed=1;paused=!1;redMoon=!1;set(e){this.hour=dr(e),this.hour>=6&&this.hour<18&&(this.redMoon=!1)}toggleBlood(){!this.redMoon&&this.hour>4.5&&this.hour<19.5&&this.set(0),this.redMoon=!this.redMoon}tick(e){return this.paused||this.set(ei(this.hour,e,this.speed)),ni(this.hour,this.redMoon,this.weather.tick(e,this.hour))}},{sin:Y,cos:X}=Math;function Z(e,t,n,r,i,a,o,s,c=0,l=0){let u=o>.08||s>.08?18:o>.024||s>.05?12:8,d=u-2;for(let f=0;f<=d;f++){let p=Math.PI*(f/d-.5),m=Y(p),h=X(p)*(1+m*l),g=e.pos.length/3;for(let l=0;l<u;l++){let d=B*l/u,p=.97-.08*m+.045*Y(13*d+4*f),_=new S(a*h*Y(d),o*m,s*h*X(d));_.applyAxisAngle(ii,c),_.set(_.x+n,_.y+r,_.z+i);let v=e.vertex(_,G(t,p)),y=g+(l+1)%u;f&&e.quad(v-u,y-u,y,v)}}}var ii=new S(1,0,0);function Q(e,n,r,i=0,a=0,o=0){let s=new t(n.finish(),r);return e.add(s),s.position.set(i,a,o),s}function ai(e,n,r){let i=new D;i.name=`Hare`,e.add(i);let a=[.86,.79,.67],o=[.135,.092,.075],s=new q,c=new q,l=new q,u=new q;Z(s,r,0,.014,-.031,.147,.142,.214,.105,-.085),Z(s,G(r,1.1),0,.031,.079,.121,.139,.127,-.24),Z(s,a,0,.016,.133,.101,.103,.084,.22),Z(s,a,0,.036,-.231,.057,.063,.061,-.4);let d=Q(i,s,n,0,.142);Z(c,G(r,1.12),0,.056,.053,.124,.114,.112,-.13,-.18),Z(c,a,0,.008,.099,.085,.058,.076,.13);for(let e of[-1,1]){Z(c,G(r,1.24),e*.069,.028,.082,.061,.059,.067,-.16,-.16),Z(u,a,e*.031,0,.001,.043,.037,.043),Z(l,G(r,.8),e*.077,0,.119,.033,.036,.032),Z(l,o,e*.079,0,.122,.03,.032,.031),Z(l,[.048,.033,.043],e*.082,.003,.127,.028,.028,.029),Z(l,[1.82,1.83,1.73],e*.089,.014,.151,.008,.009,.008),Z(l,[.96,.81,.68],e*.101,-.008,.144,.0035,.0035,.0035);for(let t=-1;t<=1;t++){let n=new S(e*.041,.002+t*.005,.029);u.tube([n,new S(e*.092,t*.016,.026),new S(e*(.14-.011*Math.abs(t)),t*.028-.008,.014)],[.0016,.001,25e-5],G(a,.86),4)}}Z(u,[.58,.308,.296],0,.013,.044,.017,.012,.011,0,.39),u.tube([new S(0,.006,.043),new S(0,-.009,.036)],[.0025,.0018],o,5);let f=Q(d,c,n,0,.064,.122);f.name=`HareHead`;let p=Q(f,l,n,0,.068),m=Q(f,u,n,0,.022,.144),h=[-1,1].map(e=>{let t=new q,i=new q,o=new q;return Z(t,G(r,.94),0,.078,0,.043,.112,.027,0,-.07),Z(t,[.733,.461,.423],0,.075,.018,.028,.09,.014,0,-.14),Z(i,G(r,1.06),0,-.021,.008,.075,.111,.114,.16),Z(i,G(r,1.25),0,-.112,.063,.048,.035,.098,-.02),Z(o,G(r,1.12),0,-.042,.012,.039,.073,.046,-.12),Z(o,a,0,-.102,.036,.038,.032,.056),{s:e,ear:Q(f,t,n,e*.056,.137,.026),hind:Q(d,i,n,e*.087,0,-.085),front:Q(d,o,n,e*.056,-.008,.11)}}),g=new t(new y(.72,.91),new T({transparent:!0,depthWrite:!1,uniforms:{weight:{value:.68}},vertexShader:`varying vec2 v; void main(){
      v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 v;uniform float weight;void main(){
      gl_FragColor=vec4(.031,.019,.037,weight*(1.-smoothstep(.05,.5,length(v))));
    }`}));return g.rotation.x=-Math.PI/2,g.position.y=.013,i.add(g),{root:i,body:d,head:f,gaze:p,nose:m,sides:h,shade:g}}var oi=[`browse`,`listen`,`wash`,`sniff`,`rest`];function si(e){let t=oi[Math.floor(e(0,oi.length))],n=e(1.6,4.6),r=e(-.24,.23),i=0,a=e(1,5),o=e(.8,4),s=1,c=1,l=0,u=0,d=0,f=0,p=0;return(m,h,g,_)=>{if(i+=m,n-=m,a-=m,o-=m,a<-.16&&(a=e(1.8,7.1)),o<-.33&&(o=e(1.3,6.7),s=e()<.5?-1:1),n<=0){let a=oi.filter(e=>e!==t);t=a[Math.floor(e(0,a.length))],c=e(.78,1.24),n=t===`wash`?e(1.45,2.7):t===`browse`?e(2.6,5.7):e(1.22,4.6),i=0,r=e(-.68,.68)}let v=1-Math.exp(-m*(h?16:6.8)),y=g!==null,b=!h&&!y,x=(e,t)=>e+(t-e)*v;l=x(l,_||Number(b&&t===`browse`)),d=x(d,Number(b&&t===`wash`)),f=x(f,Number(b&&t===`sniff`)),u=x(u,Number(!h&&(y||t===`listen`))),p=x(p,h?0:g??r*(1-.83*d));let S=i*c,C=o>=0?0:Y(-o*19)*Y(-o*9.5);return{nibble:l,alert:u,groom:d,sniff:f,yaw:p,twitch:C,earSide:s,blink:a>=0?1:1-.97*Y(-a*19.635)**2,chew:Y(S*15)*(.5+.5*Y(S*4)),paw:Y(S*10.7)}}}function ci(e,t,n,r,i){let[a,o,s,c]=ot[r],l=H(4141+r*287),{root:u,body:d,head:f,gaze:p,nose:m,shade:h,sides:g}=ai(e,t,r%2?[.565,.526,.469]:[.656,.532,.414]),_=u.position.set(a,0,o);u.scale.setScalar(r%2?.81:.91);let v=r%2?-1.18:.9,y=a,b=o,x=0,S=0,C=0,w=0,T=l(5.4,11),ee=v,E=!1,D=!1,te=l(0,B),ne=H(i+r*7489),re=si(ne),O=1/0,k=1/0,A=0,j=.32+r*.035,ie=!1;function M(e,t,r=e?1.28:l(.36,.69)){for(let i of[0,.61,-.61,1.2,-1.2,1.58,-1.58]){let a=t+i,o=Y(a)*r,s=X(a)*r;if(!(Math.max(Math.abs(_.x+o),Math.abs(_.z+s))>24.38)&&!n.some(e=>{let t=V(((e.x-_.x)*o+(e.z-_.z)*s)/(r*r));return(e.x-_.x-t*o)**2+(e.z-_.z-t*s)**2<(e.r+.29)**2})){y=_.x,b=_.z,x=o,S=s,ee=a,w=e?l(.33,.4):.19+.136*r,C=0,E=e,T=l()<.2?l(.16,.67):l(4,14.2);return}}T=.42}return(e,t,n,i,N)=>{let{daylight:P,weather:ae}=N;ae.rain>.28+.045*r&&(ie=!0),ae.rain<.17+.045*r&&(ie=!1);let F=P<j||ie,oe=Math.hypot(_.x-s,_.z-c),se=i?1/0:Math.hypot(_.x-n.x,_.z-n.z);if(F||se>=2.75?(O=1/0,A=0):Math.hypot(n.x-O,n.z-k)>.16?(O=n.x,k=n.z,A=ne(1.25,2.45)):A-=t,F&&(P<=.1||!w&&oe<.13)){u.visible=!1,_.set(s,W(s,c),c),D=!0,w=0,E=!1;return}if(u.visible=!0,!w){T-=t;let e=Math.hypot(_.x-a,_.z-o);D&&e<.22&&(D=!1,T=l(6,12)),F?M(!1,Math.atan2(s-_.x,c-_.z),Math.min(oe,.88)):se<1.65||E&&se<2.85?(D=!1,M(!0,Math.atan2(_.x-n.x,_.z-n.z))):D?M(!1,Math.atan2(a-_.x,o-_.z),Math.min(e,.82)):T<=0&&M(!1,(e>.6?Math.atan2(a-_.x,o-_.z):v+l(-1.82,1.82))+l(-.55,.55))}let I=0,ce=0;if(w){let e=Math.atan2(Y(ee-v),X(ee-v)),n=t*(E?14:6.7);if(v+=V(e,-n,n),Math.abs(e)<.44){C+=t;let e=V(C/w);I=4*e*(1-e),ce=Y(B*e),_.x=y+x*e,_.z=b+S*e,e>=1&&(w=0)}}_.y=W(_.x,_.z);let le=(e,t)=>Math.atan((W(_.x+e,_.z+t)-W(_.x-e,_.z-t))/.36),ue=Y(v)*.18,de=X(v)*.18;u.rotation.set(-le(ue,de),v,le(de,-ue),`YXZ`);let et=F?1-ti(.05,.59,oe):0,tt=Math.atan2(n.x-_.x,n.z-_.z)-v,nt=A>0?V(Math.atan2(Y(tt),X(tt)),-.79,.79):null,rt=re(t,w>0,nt,et),{nibble:it,alert:L,sniff:R,groom:z,paw:at,twitch:ot,earSide:H,chew:U}=rt,st=Y(3.1*e+te+.24*X(2.1*e));d.position.y=.142+I*9.81*w*w/8+.0025*st,d.rotation.x=-.21*ce+.088*it-.18*L-.075*z,f.position.y=.066-.045*it+.019*L-.026*z,f.rotation.set(-.11+it*(.987+.05*U)+z*(.43+.07*at)-.055*L+.03*R*U,rt.yaw+.082*R*Y(e*3+te),.092*L*Y(te+.76*e)+z*.139*at),p.scale.y=rt.blink,m.position.y=.022+.0038*(R+it)*U;for(let{s:e,ear:t,hind:n,front:r}of g){let i=e===H?ot:0;t.rotation.set(-.4-.115*e-.76*I-.68*it+.21*L+.23*i-.38*z,e*.27+.37*L*rt.yaw,-e*(.285+.11*e+.17*i-.15*L+.052*st+.13*z)),n.rotation.x=.52*ce+.33*I,r.position.set(e*(.056+.008*z),-.008+.039*z,.11+.041*z),r.rotation.x=-.58*I-.29*ce-.19*it-.34*L-z*(1.72+.35*at)}h.material.uniforms.weight.value=.72-.39*I}}function li(e,t,n,r=0){let i=new q,a=[1.26,.74,.21],o=[.21,.088,.043],s=[.116,.092,.139],c=[.222,.155,.206];for(let[l,[u,d,f]]of e.entries())for(let[p,m]of[0,.15,.47,.78,.91,1].entries()){let h=Y(m*Math.PI),g=new S(t*(u-r),h*(n?.013:.003),d+(f-d)*m),_=n?l%2==0:l===2,v=l===e.length-1||p===0||p===5,y=!n&&l===4&&p===2?[1.2,1,.68]:G(n?v?s:c:v?o:a,_?.7:1),b=i.vertex(g,y);l&&p&&i.quad(b-7,b-1,b,b-6)}return i}var ui=[[.27,9.58,2.18,4.89],[.16,3.14,1.93,5.11],[-1.04,-4.68,1.7,4.49]],di=[[1.29,13.12,.76,1.23],[-1.25,10.82,.82,1.43],[.93,5.7,1.04,1.61],[-1.25,1,.84,1.34],[-1.58,-6,.9,1.26]];function ea(e,t,n,[r,i,a,o],s){let c=new D;c.name=n?`Bat`:`Butterfly`,e.add(c);let l=new q,u=n?[.13,.086,.115]:[.27,.149,.048];if(n){Z(l,u,0,0,-.006,.036,.034,.087),Z(l,u,0,0,.062,.032,.033,.034);for(let e of[-1,1])Z(l,u,e*.018,.027,.058,.014,.026,.014,-.31,-.6)}else{Z(l,u,0,0,0,.006,.006,.036);for(let e of[-1,1])l.tube([new S(0,0,.029),new S(e*.014,.013,.046)],[.0014,5e-4],u,4)}Q(c,l,t);let d=[-1,1].map(e=>{let r=Q(c,li(n?[[0,.038,-.098],[.044,.044,-.052],[.084,.067,-.069],[.114,.081,-.027],[.141,.096,-.045]]:[[0,.025,-.018],[.02,.039,-.04],[.035,.045,-.048],[.049,.052,-.04],[.063,.057,-.008],[.075,.054,.004],[.079,.045,.032]],e,n),t);return{s:e,inner:r,outer:n?Q(r,li([[.141,.096,-.045],[.168,.088,-.007],[.197,.073,-.02],[.22,.047,-.009],[.25,.005,-.025]],e,!0,.141),t,e*.141):null}}),f=s*2.32,p=n?1.34-s*.116:.72+.065*s;return(e,t)=>{let s=n?1-ti(.34,.69,t):ti(.38,.77,t);if(c.visible=s>0,!c.visible)return;let l=e*p+f,u=r+a*Y(l),m=i+o*X(l),h=n?3.05+.91*Y(l*2+f)+.53*Y(l*1.47)+11*(1-s):W(u,m)+.06+s*(.97+.36*Y(l*2.37)+.13*X(l*7));c.position.set(u,h,m);let g=n?1.82*X(l*2+f)+.78*X(l*1.47):.41*X(l*2.37),_=Math.hypot(a*X(l),o*Y(l)),v=n?Math.atan2(p*p*a*o,9.81*_):.43*Y(l*3.32);c.rotation.set(-Math.atan2(g,_),Math.atan2(a*X(l),-o*Y(l)),-v,`YXZ`);let y=e*(n?37:52)+f+Y(l*4)*1.31,b=n?1-.88*ti(.58,.87,X(l*1.17+f)):1;for(let{s:e,inner:t,outer:r}of d)t.rotation.z=e*(n?.1+.84*Y(y)*b:1.46+s*(-.89+.78*Y(y))),r&&(r.rotation.z=-e*(.14+.61*b*X(y)))}}function ta(e){let t=H(98522),n=[];for(let e=0;e<250;e++){let r=e<36?t(-4,4):t(-23.8,23.8),i=e<36?t(.5,15.8):t(-23.8,23.8);n.push(r,W(r,i)+t(.54,2.33),i)}let r=new b;r.setAttribute(`position`,new x(n,3));let i=new T({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float time,daylight,rainfall;
      uniform vec2 resolution;
      varying float power,seed;
      void main() {
        float s=dot(position,vec3(14.27,1.45,2.23));
        seed=fract(s*7.346);
        float t=time*(.62+seed*.39);
        vec3 p=position+vec3(.57*sin(t+s)+.23*cos(t*2.31),.32*sin(t*1.67+s),.55*cos(t*.89+s));
        vec4 mv=viewMatrix*vec4(p,1.);
        float d=-mv.z;
        float flash=smoothstep(-.52,.86,sin(t*2.11+s)+.32*cos(3.6*t));
        power=(1.-smoothstep(.21,.85,daylight))*(.075+.92*flash)*smoothstep(.35,1.4,d)*(1.-smoothstep(12.,26.,d))*(1.-smoothstep(.08,.69,rainfall));
        gl_PointSize=clamp(.32*resolution.y/max(1.,d),4.,82.);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform float blood;
      varying float power,seed;
      void main() {
        vec2 v=gl_PointCoord-.5;
        float r=dot(v,v);
        vec3 glow=mix(mix(vec3(.34,.93,.61),vec3(1.,.81,.16),seed),vec3(1.,.26,.055),blood);
        vec3 c=glow*(.38*exp(-r*43.)+.12*exp(-r*19.))+mix(glow,vec3(1.),.53)*1.8*exp(-r*640.);
        gl_FragColor=vec4(c,power);
      }`});return new d(r,i)}function na(e,t,n=4141){let r=new D,i=new D,a=new D;i.name=`Diurnal`,a.name=`Nocturnal`;let o=function(e){return new T({uniforms:e,side:2,vertexShader:`
      attribute vec4 tint;
      varying vec3 pigment, world, n, local;
      void main(){
        local=position;
        pigment=tint.rgb;
        world=(modelMatrix*vec4(position,1.)).xyz;
        n=(vec4(normalMatrix*normal,0.)*viewMatrix).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,fragmentShader:`
      varying vec3 pigment, world, n, local;
      uniform sampler2D lightDepth;
      uniform mat4 sunVP;
      uniform vec3 sunlight;
      uniform float beam, daylight, blood, twilight, cloudCover, wetness;
      void main() {
        vec3 q=(sunVP*vec4(world,1.)).xyz*.5+.5;
        float light=beam*step(q.z-.00022,texture2D(lightDepth,q.xy).r);
        vec3 normal=normalize(n)*(gl_FrontFacing?1.:-1.);
        float sun=max(0.,dot(sunlight,normal));
        float rim=pow(max(0.,1.-abs(dot(normalize(cameraPosition-world),normal))),3.);
        vec3 night=mix(vec3(.45,.60,.92),vec3(.94,.34,.33),blood);
        vec3 tint=mix(mix(night,vec3(1.),daylight),vec3(1.,.73,.51),twilight*.82);
        vec3 fill=tint*(.62+.265*normal.y)*mix(vec3(1.),vec3(.72,.84,.96),cloudCover)*(1.-wetness*.11);
        vec3 direct=light*(.095+.52*sun)*mix(night,vec3(1.,.92,.76),daylight);
        vec3 p=local*vec3(382.,311.,138.);
        float grain=sin(p.x+p.y+sin(p.z*3.))*sin(p.y-p.z)+.36*sin(2.7*p.x+sin(p.y*3.3)+p.z);
        float detail=1.-smoothstep(2.,7.,length(cameraPosition-world));
        gl_FragColor=vec4(pigment*(fill+direct)*(1.+grain*.115*detail)+rim*.072*tint,1.);
      }`})}(e),s=ot.map((e,r)=>ci(i,o,t,r,n)),c=di.map((e,t)=>ea(i,o,!1,e,t)),l=ui.map((e,t)=>ea(a,o,!0,e,t)),u=ta(e);u.name=`Fireflies`,r.add(i,a,u);let d=0;return{group:r,update:function(e,t,n,r){let o=V(e-d,0,.066);d=e;let f=i.visible;if(i.visible=t.daylight>.1,a.visible=t.daylight<.69,u.visible=t.daylight<.85&&!r,i.visible||f)for(let i of s)i(e,o,n,r,t);let p=t.weather.rain;if(i.visible)for(let n of c)n(e,t.daylight*(1-ti(0,.29,p)));if(a.visible)for(let n of l)n(e,Math.max(t.daylight,ti(.17,.71,p)))}}}var ra=`attribute vec4 landing;
uniform sampler2D roofDepth;
uniform mat4 roofVP;
uniform float time, depthScale, rainfall, mistStrength;
uniform vec2 resolution;
uniform vec3 tilt;
uniform bool section;
varying vec2 vUv;
varying float alpha;
varying float splash;

void main() {
  vec3 foot=landing.xyz;
  float seed=landing.w;
  float size=fract(seed*157.93);
  float speed=mix(5.8,9.45,size);
  vec3 map=(roofVP*vec4(foot,1.)).xyz*.5+.5;
  float blocked=max(0.,(map.z-texture2D(roofDepth,map.xy).r)*depthScale);
  float top=27.;
  // A small fraction of water falls again as shorter drips below a branch.
  if(blocked>1.2 && fract(seed*67.)<.19) {
    top=blocked;
    blocked=0.;
  }
  float flight=(top-blocked)/speed;
  float t=fract(time/(flight+.135)+seed)*(flight+.135);
  float above=max(0.,flight-t)*speed;
  vec3 p=foot+tilt*(blocked+above);
  vec4 view=viewMatrix*vec4(p,1.);
  float d=-view.z;
  float reach=section ? 330. : 32.;
  if(d<.24 || d>reach || (section && max(abs(p.x), abs(p.z))>25.)){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec4 clip=projectionMatrix*view;
  float strength=mix(.32,.67,rainfall)*mix(.57,1.,size);
  float nearFade=smoothstep(.38,1.38,d);
  float farFade=1.-smoothstep(reach*.42,reach,d);
  alpha=nearFade*farFade*strength;
  if(section)alpha*=.38*(1.-smoothstep(20.,27.,p.y));
  else alpha*=exp(-mistStrength*.12*d);
  vUv=vec2(position.x,position.y*2.-1.);
  splash=0.;
  if(t<flight){
    float len=mix(.068,.185,size)*mix(.69,1.2,rainfall);
    if(section)len*=1.85;
    vec4 trail=projectionMatrix*vec4(mat3(viewMatrix)*tilt*len,0.);
    vec2 tangent=(trail.xy*clip.w-clip.xy*trail.w)*resolution;
    vec2 side=vec2(-tangent.y,tangent.x)/max(length(tangent),.0001);
    clip+=trail*position.y;
    float width=clamp(resolution.y*.0052/d,.80,2.35);
    clip.xy+=side*position.x*width*2.*clip.w/resolution;
    gl_Position=clip;
  } else {
    // A small expanding corona at the same world point as the impact.
    float age=(t-flight)/.135;
    float radius=(.014+age*.072)*(.58+.42*size);
    p.xz+=vUv*radius;
    p.y+=.009+.042*(4.*age*(1.-age));
    splash=1.;
    alpha*=.87*(1.-age)*rainfall;
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
  }
}
`,ia=`uniform sampler2D eyeDepth;
uniform vec2 resolution;
uniform float blood, twilight, daylight;
varying vec2 vUv;
varying float alpha;
varying float splash;
void main(){
  // The forest already contains fog. Keep the drop in front of that colour
  // only where it is closer than the bark, ground, leaves or animal.
  if(gl_FragCoord.z>texture2D(eyeDepth,gl_FragCoord.xy/resolution).r) discard;
  float shape=(1.-abs(vUv.x))*(.64-.36*vUv.y);
  if(splash>.5)shape=1.-smoothstep(.04,.26,abs(length(vUv)-.75));
  vec3 night=mix(vec3(.44,.61,.84),vec3(.89,.38,.25),blood);
  vec3 color=mix(night,vec3(.75,.864,.934),daylight);
  gl_FragColor=vec4(mix(color,vec3(.99,.714,.53),.63*twilight),shape*alpha);
}
`;function aa(e,r){let a=new S(-.126,1,.049),c=new o(-35,35,35,-35,.1,80);c.position.copy(a).multiplyScalar(42),c.up.set(0,0,-1),c.lookAt(0,0,0),c.updateMatrixWorld();let l=1024,d=new w(l,l,{depthTexture:new C(l,l),minFilter:i,magFilter:i}),f=94e3,p=H(68143),m=new u;m.setAttribute(`position`,new x([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),m.setIndex([0,1,2,0,2,3]);let h=new T({uniforms:{...e,eyeDepth:{value:r},roofVP:{value:new te().multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)},roofDepth:{value:d.depthTexture},depthScale:{value:(c.far-c.near)/a.length()},tilt:{value:a}},vertexShader:ra,fragmentShader:ia,transparent:!0,depthWrite:!1,depthTest:!1,side:2});h.forceSinglePass=!0;let g=new t(m,h);g.frustumCulled=!1;let _=new s;_.add(g);function v(){let e=new Float32Array(f*4);for(let t=0;t<f;t++){let n=p(-32,32),r=p(-32,32);e.set([n,W(n,r),r,p()],t*4)}m.setAttribute(`landing`,new n(e,4))}return{roof:c,map:d,draw:function(t,n,r){m.hasAttribute(`landing`)||v();let i=e.section.value&&n.position.length()>55;m.instanceCount=Math.ceil(r*f*(i?.24:1));let a=t.autoClear;t.autoClear=!1,t.render(_,n),t.autoClear=a}}}var oa=`attribute vec4 tint;
uniform float time;
uniform float rainfall;
uniform float cloudCover;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vTint;

void main() {
  vec3 p = position;
  if (tint.w > 0.) {
    float gust = sin(time*1.35 + dot(p.xz,vec2(.66,.3))) + .46*sin(time*2.56 + p.z*1.24);
    float wind = 1.+.32*cloudCover+.77*rainfall;
    p += tint.w * wind * vec3(gust+.58*rainfall, -.21 * gust, .42*cos(gust + p.y*.87));
  }
  vWorld = p;
  vNormal = normal;
  vUv = uv;
  vTint = tint.rgb;
  gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
}
`,sa=`uniform sampler2D albedo;
uniform sampler2D silverMap;
uniform sampler2D detailMap;
uniform sampler2D lightDepth;
uniform mat4 sunVP;
uniform vec3 sunlight;
uniform float daylight;
uniform float twilight;
uniform float blood;
uniform float beam;
uniform float cloudCover;
uniform float wetness;
uniform vec3 sunDir;
uniform bool baking;
uniform bool section;
uniform float texel;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vTint;

float shadow(vec3 n){
  vec3 p = (sunVP*vec4(vWorld,1.)).xyz*.5+.5;
  if (min(p.x,p.y)<.001 || max(p.x,p.y)>.999) return .3;
  float bias = .00016 + .00033*(1.-abs(dot(n,sunlight)));
  float z = p.z-bias;
  vec2 a = vec2(.48,1.18)*texel;
  vec2 b = vec2(-1.18,.48)*texel;
  float value = step(z,texture2D(lightDepth,p.xy+a).r) + step(z,texture2D(lightDepth,p.xy-a).r)
      + step(z,texture2D(lightDepth,p.xy+b).r) + step(z,texture2D(lightDepth,p.xy-b).r);
  return value*.25;
}

// These painterly maps and tint swatches are authored in display space.
// All surfaces are batched in world coordinates.
void main(){
  vec3 pigment = vTint;
  #ifdef TEXTURED
    vec4 paint = texture2D(albedo,vUv);
    #ifdef TRUNK
      vec2 uv = vec2(vUv.x+.019*sin(vUv.y*9.),vUv.y*1.33);
      vec3 ridges = texture2D(silverMap,uv).rgb;
      float ridgePhase = dot(vWorld.xz,vec2(.76,1.79)) + vWorld.y*.42;
      float blend = .56+.26*sin(ridgePhase)+.15*sin(ridgePhase*2.9+vWorld.y*.88);
      paint.rgb = mix(paint.rgb,ridges*.84,blend)+.26*(ridges-vec3(.43,.35,.29));
    #endif
    #ifdef SECTION
      float s = vUv.x+.083*sin(vUv.x*2.73)+.034*sin(vUv.y*10.+vUv.x*1.5);
      vec2 uv = vec2(s, vUv.y);
      vec3 a = texture2D(albedo,uv).rgb;
      vec3 b = texture2D(albedo,vec2(-s*.73,vUv.y)).rgb;
      paint.rgb = mix(a,b,smoothstep(-.48,.56,sin(s*2.2+vUv.y*2.53)));
    #endif
    #ifdef NEEDLES
      if(paint.a < .39) discard;
    #endif
    #ifdef FLOOR
      // Break up the repeated litter without losing close-up details.
      vec3 coarse = texture2D(albedo,vec2(vUv.y,-vUv.x)*.43).rgb;
      paint.rgb = mix(paint.rgb,coarse,.21) * vec3(.96,1.05,.89);
    #endif
    pigment *= paint.rgb;
  #endif
  if (baking) { gl_FragColor=vec4(1.); return; }

  vec3 n = normalize(vNormal);
  if (!gl_FrontFacing) n = -n;
  vec3 eye = normalize(cameraPosition-vWorld);
  float up = n.y*.5+.5;
  float lambert = max(0.,dot(n,sunlight));
  float rim = pow(max(0.,1.-abs(dot(eye,n))),3.);
  vec3 ambience = mix(vec3(.30,.29,.38),vec3(.66,.77,.85),up);
  float sunMask = shadow(n);
  #ifdef DETAIL
    vec2 grainUV = vWorld.xz*.82+vWorld.y*vec2(.49,.67);
    vec3 grain = texture2D(detailMap,grainUV).rgb;
    bool amber = pigment.r > 1.14*pigment.b && pigment.r > pigment.g;
    pigment *= (amber ? .83 : .57) + (amber ? .69 : 1.37)*grain.g;
    if(amber) {
      pigment *= vec3(1.14,.94,.81);
      ambience += vec3(.27,.11,.04)*smoothstep(.12,.82,pigment.r);
    }
  #endif
  #ifdef FOLIAGE
    // Translucent needles transmit less light than the sun-facing branches.
    float facing = dot(n,sunlight);
    lambert = .38 + .46*max(0.,facing) + .16*max(0.,-facing);
    ambience = vec3(.46,.57,.63) * (.82 + .32*up);
    rim *= .24;
  #endif
  #ifdef TRUNK
    float silver = dot(pigment,vec3(.27,.57,.16));
    pigment = mix(pigment, vec3(silver)*vec3(1.,1.07,1.11),.31);
    pigment *= .68+.32*smoothstep(-.17,1.42,vWorld.y);
    float moss = .5+.5*sin(4.*vWorld.x+2.1*vWorld.y+3.*vWorld.z);
    pigment *= mix(vec3(1.),vec3(.70,.88,.52),moss*(1.-smoothstep(.2,3.0,vWorld.y)));
  #endif
  #ifdef SECTION
    gl_FragColor = vec4(pigment * vec3(.93,.94,1.04)*(.93+.17*n.x),1.);
    return;
  #endif
  if (section) {
    ambience *= 1.18;
    ambience += vec3(.12,.14,.16)*max(0.,dot(n,normalize(vec3(.44,.54,.68))));
  }
  vec3 nightFill = mix(vec3(.29,.47,.71),vec3(.7,.28,.39),blood);
  vec3 warm = mix(vec3(1.05,.58,.39),vec3(1.07,.80,.63),smoothstep(-.75,.75,sunDir.x));
  vec3 fill = mix(mix(nightFill,vec3(1.),daylight),warm,twilight*.83);
  fill *= mix(vec3(1.), vec3(.78,.90,1.01),cloudCover);
  fill *= 1.-wetness*mix(.05,.17,daylight);
  fill += .09*cloudCover*(1.-daylight)*nightFill;
  vec3 moonLight = mix(vec3(.44,.68,1.),vec3(1.36,.24,.14),blood);
  vec3 direct = mix(moonLight,vec3(1.13,1.02,.77),daylight);
  direct = mix(direct,vec3(1.61,.76,.28),twilight);
  float key = mix(.78,1.,daylight)*beam;
  if(section) fill += .14*(1.-daylight);
  vec3 diffuse = ambience*fill + sunMask * (.12+.94*lambert)*direct*key;
  vec3 c = pigment * diffuse + vec3(.051,.083,.108)*rim*(.24+sunMask*beam)*fill;
  #ifdef FLOOR
    if(wetness>.001){
      // Rough moss breaks up the sky reflection, with more sheen on shallow slopes.
      vec3 grain=texture2D(albedo,vUv*1.73).rgb;
      float film=smoothstep(.095,.40,grain.g+.08*sin(vWorld.z*1.64))*smoothstep(.90,.99,n.y);
      float fresnel=pow(1.-clamp(dot(n,eye),0.,1.),3.);
      float glint=pow(max(0.,dot(reflect(-eye,n),sunlight)),14.);
      vec3 reflection=mix(moonLight,vec3(.62,.77,.84),daylight);
      c+=reflection*wetness*film*(.056+.25*fresnel+.14*glint);
    }
  #else
    c+=wetness*vec3(.065,.092,.118)*fill*rim*up;
  #endif
  c += mix(vec3(.006,.014,.031),vec3(.026,.005,.012),blood);
  gl_FragColor = vec4(c,1.);
}
`,ca=`uniform sampler2D imageMap;
uniform sampler2D eyeDepth;
uniform sampler2D lightDepth;
uniform mat4 invViewProjection;
uniform mat4 sunVP;
uniform vec3 sunlight;
uniform vec3 sunDir;
uniform vec3 moonDir;
uniform vec3 childDir;
uniform float daylight;
uniform float twilight;
uniform float beam;
uniform float cloudCover;
uniform float mistStrength;
uniform float rainfall;
uniform float blood;
uniform vec3 eye;
uniform bool section;
uniform float time;
uniform vec2 resolution;
varying vec2 vUv;

float hash(vec2 p) {
  vec3 p3 = fract(p.xyx*.1031);
  p3 += dot(p3, p3.yzx+33.33);
  return fract((p3.x + p3.y)*p3.z);
}
float noise(vec2 p) {
  vec2 a=floor(p),b=fract(p);
  b=b*b*(3.-2.*b);
  return mix(mix(hash(a),hash(a+vec2(1.,0.)),b.x),
             mix(hash(a+vec2(0.,1.)),hash(a+1.),b.x),b.y);
}
float fbm(vec2 p) {
  return .51*noise(p)+.27*noise(p*2.08)+.14*noise(p*4.19)+.08*noise(p*9.57);
}
vec3 warmSky(){
  return mix(vec3(.99,.343,.155),vec3(1.,.65,.29),smoothstep(-.6,.6,sunDir.x));
}
float stars(vec2 p) {
  vec2 cell=floor(p);
  float star=hash(cell);
  vec2 uv=fract(p)-.22-.56*vec2(hash(cell+3.),hash(cell-7.));
  float r=length(uv);
  return smoothstep(.92,1.,star)*(.8+.2*sin(time*1.25+star*830.))*
    (exp(-r*r*290.)+.10*exp(-r*r*26.));
}

// Noise at several scales gives the silver highlands and darker low basins.
vec3 satellite(vec3 sky, vec2 uv, vec3 tint, float alpha, float eclipse) {
  float r=length(uv);
  float glow=.24*exp(-r*r*.27)+.32*exp(-abs(r-1.)*6.);
  sky+=glow*tint*alpha;
  if(r>1.035) return sky;
  float h=sqrt(max(0.,1.-r*r));
  vec2 p=uv*(1.-h*.28)+.12*h;
  float basin=fbm(p*5.+32.);
  float marks=fbm(uv*14.+3.)-.49;
  float mineral=.66+.33*smoothstep(.32,.66,basin+.2*marks)+.36*marks+.13*noise(p*91.);
  vec3 normal=normalize(vec3(uv,h));
  float diffuse=clamp(dot(normal,normalize(vec3(-.46,.26,.94))),0.,1.);
  vec3 lit=tint*(mineral*(.77+.35*diffuse)+.35*pow(1.-h,3.));
  lit=mix(lit,lit*(.22+.70*r+.28*diffuse)+vec3(.49,.12,.016)*pow(r,9.),eclipse);
  return mix(sky,lit,(1.-smoothstep(.985,1.01,r))*alpha);
}
vec2 disc(vec3 ray,vec3 dir,float radius) {
  vec3 right=normalize(cross(dir,vec3(0.,1.,0.)));
  vec3 up=cross(right,dir);
  return vec2(dot(ray,right),dot(ray,up))/radius;
}
vec3 moonColor() { return mix(vec3(1.11,1.14,1.03),vec3(1.42,.245,.105),blood); }
vec3 childColor(){ return vec3(.45,.83,1.37)*(1.-blood*.28); }
vec3 nightSky(float high) {
  vec3 bottom=mix(vec3(.13,.22,.365),vec3(.47,.097,.12),blood);
  vec3 top=mix(vec3(.013,.022,.091),vec3(.082,.014,.068),blood);
  return mix(bottom,top,smoothstep(.0,.87,high));
}

vec3 cloudySky(vec3 clear,float cloud,float high){
  vec3 cool=mix(vec3(.50,.58,.64),vec3(.235,.305,.38),high);
  vec3 dark=mix(vec3(.059,.088,.15),vec3(.19,.052,.079),blood);
  vec3 overcast=mix(dark,cool,daylight);
  overcast=mix(overcast,vec3(.39,.31,.34),twilight*.6);
  overcast*=(.68+.64*cloud)*(1.-.29*rainfall);
  float opacity=cloudCover*(.76+.24*smoothstep(.19,.59,cloud));
  return mix(clear,overcast,opacity);
}

vec3 sky(vec3 ray) {
  float high=max(0.,ray.y);
  vec2 dome=ray.xz/(.38+high);
  vec2 p=ray.xz/(high+.18)*2.1+vec2(.012*time,0.);
  float cloud=fbm(p);
  vec3 day=mix(vec3(.56,.69,.69),vec3(.14,.22,.32),smoothstep(.01,.88,high));
  float sun=clamp(dot(ray,sunDir),0.,1.);
  vec3 amber=mix(warmSky()*(.71+.48*sun),vec3(.102,.096,.208),smoothstep(0.,.7,high));
  amber+=vec3(.53,.23,.10)*pow(sun,8.);
  float dark=1.-daylight;
  vec3 c=mix(mix(nightSky(high),day,daylight),amber,twilight*.97);
  c+=dark*smoothstep(.06,.35,high)*(1.-twilight)*vec3(.86,.91,1.)*
    (stars(dome*125.)+.36*stars(dome*219.+93.));
  float sunUp=smoothstep(-.075,.04,sunDir.y);
  c+=mix(vec3(1.,.89,.6),vec3(1.,.52,.17),twilight)*sunUp*
    (.10*pow(sun,8.)+.23*pow(sun,92.)+.32*pow(sun,670.)+1.05*smoothstep(.9989,.99904,sun));
  if(dot(ray,moonDir)>.58) c=satellite(c,disc(ray,moonDir,.067),moonColor(),dark,blood);
  if(dot(ray,childDir)>.65) c=satellite(c,disc(ray,childDir,.029),childColor(),dark,0.);
  float haze=smoothstep(.49,.85,cloud);
  c=mix(c,mix(nightSky(high)*1.53,mix(vec3(.68,.73,.77),vec3(.54,.27,.29),twilight),daylight),haze*.54);
  return cloudySky(c,cloud,high);
}

// The overview uses a compressed arc so the horizon and sky fit around the miniature.
vec3 backdrop(vec2 uv){
  float aspect=resolution.x/resolution.y;
  vec2 p=uv*vec2(aspect,1.);
  float glow=exp(-2.7*dot(p,p));
  vec3 day=mix(vec3(.035,.053,.077),vec3(.175,.247,.283),glow);
  day+=smoothstep(.04,1.,vUv.y)*vec3(.028,.054,.067);
  vec3 night=nightSky(max(0.,vUv.y))*.83+vec3(.05,.09,.15)*glow;
  night+=stars(p*92.)*smoothstep(.27,.91,vUv.y)*.66;
  float nightArc=clamp(moonDir.y/.8,0.,1.);
  float size=min(1.,aspect);
  vec2 moonPos=vec2(-.25+.20*moonDir.x,.045+.34*nightArc);
  vec2 offset=(uv-moonPos)*vec2(aspect,1.)/size;
  float visible=smoothstep(.0,.3,nightArc);
  night=satellite(night,offset/.050,moonColor(),visible,blood);
  night=satellite(night,(offset-vec2(.101,.042))/.021,childColor(),visible,0.);
  vec2 sunOff=(uv-vec2(.33*sunDir.x,.06+.45*sunDir.y))*vec2(aspect,1.)/size;
  float radius=length(sunOff);
  float cloud=fbm(p*vec2(3.,12.)+time*.004);
  vec3 sunset=vec3(.115,.083,.159)+warmSky()*(.72+cloud*.64)*exp(-radius*3.6);
  vec3 c=mix(mix(night,day,daylight),sunset,twilight);
  vec3 tint=mix(vec3(1.,.95,.79),vec3(1.,.75,.34),twilight);
  c+=tint*((.35+.31*twilight)*exp(-radius*15.)+1.-smoothstep(.046,.048,radius))*smoothstep(-.12,.065,sunDir.y);
  c=cloudySky(c,cloud,vUv.y);
  return c*smoothstep(-.23,.48,vUv.y);
}

vec3 haze(vec3 color,vec3 ray,float distanceToEye,float jitter) {
  const int N=28;
  float ds=min(68.,distanceToEye)/float(N);
  vec3 start=(sunVP*vec4(eye,1.)).xyz*.5+.5;
  vec3 dUV=(sunVP*vec4(ray*ds,0.)).xyz*.5;
  float through=1.,scatter=0.,lowHaze=0.;
  for(int i=0;i<N;++i){
    float k=float(i)+jitter;
    vec3 q=start+dUV*k;
    float lit=step(q.z-.0002,texture2D(lightDepth,q.xy).r);
    if(min(q.x,q.y)<=0.||max(q.x,q.y)>=1.)lit=.38;
    vec3 p=eye+ray*(k*ds);
    float vapor=(1.-smoothstep(.0,3.4,p.y))*(.55+.45*sin(p.x*.46+p.z*.27-time*.20));
    float density=(.024+.031*vapor+.012*blood*vapor)*(1.-.66*smoothstep(4.,19.,p.y));
    // Low fog drifts in bands, leaving the immediate foreground readable.
    float bank=.5+.5*sin(p.z*.53-p.x*.26+time*.19+sin(p.x*.73+time*.09));
    float low=1.-smoothstep(1.,8.+bank*3.,p.y);
    float thick=mistStrength*(.046+.16*mistStrength)*(.27+low*(.56+.54*bank));
    density+=(thick+.012*rainfall)*smoothstep(.6,3.8,k*ds);
    float absorbed=1.-exp(-density*ds);
    scatter+=through*lit*absorbed;
    lowHaze+=through*vapor*absorbed;
    through*=1.-absorbed;
  }
  float sun=clamp(dot(ray,sunlight),0.,1.);
  vec3 day=mix(vec3(.207,.316,.399),vec3(.39,.54,.581),smoothstep(-.3,.88,sun));
  vec3 night=mix(vec3(.091,.17,.299),vec3(.365,.065,.093),blood);
  vec3 fog=mix(night,day,daylight);
  float warmth=.32+.47*max(0.,dot(ray,sunDir));
  fog=mix(fog,mix(vec3(.315,.20,.288),warmSky(),warmth),twilight);
  vec3 hazeTint=mix(mix(vec3(.135,.205,.338),vec3(.39,.12,.15),blood),vec3(.57,.655,.69),daylight);
  hazeTint=mix(hazeTint,mix(vec3(.39,.304,.361),warmSky(),warmth*.63),twilight);
  fog=mix(fog,hazeTint,mistStrength*.92);
  fog*=mix(vec3(1.),vec3(.73,.84,.93),cloudCover)*(1.-rainfall*.16);
  vec3 light=mix(mix(vec3(.232,.459,.89),vec3(1.,.154,.064),blood),vec3(1.,.9,.62),daylight);
  light=mix(light,warmSky()*1.23,twilight);
  vec3 bloom=light*scatter*(.69+2.08*pow(sun,5.))*beam;
  // The forward scatter was blowing out backlit treetops. Limit its energy
  // at steep viewing angles while keeping light shafts near the forest floor.
  bloom*=mix(1.,mix(.83,.255,smoothstep(.05,.57,ray.y)),daylight);
  bloom/=1.+max(bloom.r,max(bloom.g,bloom.b))*daylight*.85;
  bloom*=1.-.66*(1.-daylight)*smoothstep(.28,.76,ray.y);
  vec3 pool=mix(vec3(.09,.14,.13),vec3(.33,.033,.016),blood)*lowHaze;
  return color*through+fog*(1.-through)+bloom+pool;
}

void main(){
  float z=texture2D(eyeDepth,vUv).r;
  vec4 world=invViewProjection*vec4(vUv*2.-1.,z*2.-1.,1.);
  vec3 offset=world.xyz/world.w-eye;
  vec3 ray=normalize(offset);
  float dist=length(offset);
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec3 c=texture2D(imageMap,vUv).rgb;
  vec2 uv=vUv-.5;
  if(section){
    if(z>=.999999) c=backdrop(uv);
    else {
      float aerial=smoothstep(45.,142.,dist)*.21;
      vec3 mist=mix(mix(vec3(.14,.22,.42),vec3(.46,.12,.16),blood),vec3(.37,.55,.59),daylight);
      float h=eye.y+offset.y;
      float bank=1.-smoothstep(2.,24.,h);
      float weight=aerial+mistStrength*(.15+.58*bank)+.08*rainfall;
      c=mix(c,mist,min(.90,weight)*smoothstep(-1.3,.2,h));
    }
  } else {
    bool empty=z>=.999999;
    if(empty)c=sky(ray);
    vec3 volume=haze(c,ray,dist,jitter);
    c=empty ? mix(volume,c,smoothstep(.04,.69,ray.y)*.98*(1.-.66*mistStrength)) : volume;
  }
  // Soft highlight roll-off in display space. Keep the visible solar and lunar discs.
  if(z<.999999) {
    float peak=max(c.r,max(c.g,c.b));
    float hot=max(0.,peak-.55);
    c*=1.-(hot-hot/(1.+2.8*hot))/max(peak,.001);
  }
  c=(c-.32)*1.106+.32;
  c*=1.-.43*dot(uv,uv);
  c+=(jitter-.5)*.006;
  gl_FragColor=vec4(c,1.);
}
`,la=[`bark`,`silver`,`floor`,`loam`,`bough`,`fern`];async function ua(e,n){let r=new ne({canvas:e,powerPreference:`high-performance`});r.debug.onShaderError=(e,t,n,r)=>{throw Error([e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(r)].join(`
`))};let a=new f,c=new Map;await Promise.all(la.map(async e=>{let t=await a.loadAsync(`./art/`+e+`.webp`);e!==`fern`&&e!==`bough`&&(t.wrapS=t.wrapT=m,t.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy())),c.set(e,t),n(c.size,la.length)}));let l=new s,u=new _(64,1,.065,195),d=new S(.55,1.12,-1).normalize(),p=new o(-38,38,38,-38,.1,146);p.position.copy(d).multiplyScalar(72),p.lookAt(0,0,0),p.updateMatrixWorld();let h=new te().multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),g=Math.min(3072,r.capabilities.maxTextureSize),v=new w(g,g,{depthTexture:new C(g,g),minFilter:i,magFilter:i}),b=new w(1,1,{depthTexture:new C(1,1),samples:2}),x={sunlight:{value:d},sunDir:{value:new S},moonDir:{value:new S},childDir:{value:new S},daylight:{value:1},twilight:{value:0},blood:{value:0},beam:{value:1},cloudCover:{value:0},mistStrength:{value:0},rainfall:{value:0},wetness:{value:0},sunVP:{value:h},time:{value:0},lightDepth:{value:null},texel:{value:1/g},section:{value:!1},baking:{value:!1}},ee=new Map,D=[],re=[];function O(e,n,r){let i=ee.get(e);if(!i){let t={};c.has(e)&&(t.TEXTURED=1),e===`floor`&&(t.FLOOR=1),e===`loam`&&(t.SECTION=1),e===`bark`&&(t.TRUNK=1),e===`solid`&&(t.DETAIL=1),(e===`bough`||e===`fern`)&&(t.NEEDLES=1),(e===`grass`||t.NEEDLES)&&(t.FOLIAGE=1),i=new T({vertexShader:oa,fragmentShader:sa,side:2,defines:t,uniforms:{...x,albedo:{value:c.get(e)??null},silverMap:{value:c.get(`silver`)},detailMap:{value:c.get(`floor`)}}}),ee.set(e,i)}let a=new t(n,i);return a.name=e,a.matrixAutoUpdate=!1,l.add(a),r?.push(a),a}let k=lt(),A=on(k),j=un(k,A.stems),ie=O(`floor`,nr([...j.obstacles,...j.shadows]));O(`bark`,j.bark),O(`solid`,j.solid);let M=rr();O(`loam`,M.soil,D),O(`bark`,M.roots,D),O(`bark`,A.bark),O(`bough`,A.bough);let N=dn();O(`fern`,N.fern),O(`grass`,N.grass);let P=sn();O(`floor`,nr([],!0),re),O(`bark`,P.bark,re),O(`bough`,P.bough,re);let ae=new te,F=new E,oe={...x,resolution:{value:F}},se=ir(oe),I=na(oe,j.obstacles,Math.floor(Math.random()*2**32)),ce=aa(oe,b.depthTexture),le=!1;l.add(se,I.group);function ue(e){x.section.value=e,se.visible=!e;for(let t of D)t.visible=e;for(let t of re)t.visible=!e}function de(e,t){ue(!0),I.group.visible=!1,x.baking.value=!0,x.lightDepth.value=null,r.setRenderTarget(t),r.render(l,e),r.setRenderTarget(null),x.lightDepth.value=v.depthTexture,x.baking.value=!1,I.group.visible=!0}function et(){p.position.copy(d).multiplyScalar(72),p.lookAt(0,0,0),p.updateMatrixWorld(),h.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse),de(p,v)}let tt=new S;function nt(e){x.daylight.value=e.daylight,x.twilight.value=e.twilight;let{cloud:t,fog:n,rain:r,wet:i}=e.weather;x.cloudCover.value=t,x.mistStrength.value=n,x.rainfall.value=r,x.wetness.value=i,x.beam.value=e.beam*(1-.91*t)*(1-.57*n),x.blood.value=e.blood,x.sunDir.value.set(...e.sun).normalize(),x.moonDir.value.set(...e.moon).normalize(),x.childDir.value.set(...e.child).normalize(),d.copy(e.night?x.moonDir.value:x.sunDir.value),tt.distanceToSquared(d)>.0011**2&&(et(),tt.copy(d))}let rt=new s,it=new o(-1,1,1,-1,0,1);rt.add(new t(new y(2,2),new T({uniforms:{...x,imageMap:{value:b.texture},eyeDepth:{value:b.depthTexture},invViewProjection:{value:ae},eye:{value:u.position},resolution:{value:F}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:ca,depthTest:!1,depthWrite:!1})));function L(){let t=e.clientWidth,n=e.clientHeight,i=Math.min(window.devicePixelRatio,1.7,Math.sqrt(245e4/(t*n)));r.setSize(Math.round(t*i),Math.round(n*i),!1),r.getDrawingBufferSize(F),b.setSize(F.x,F.y),u.aspect=t/n,u.updateProjectionMatrix()}return e.addEventListener(`webglcontextrestored`,()=>{le=!1,et()}),L(),{camera:u,draw:function(e,t,n){x.time.value=e,nt(n),n.weather.rain>0&&!le&&(de(ce.roof,ce.map),le=!0),ue(t),I.update(e,n,u.position,t),r.setRenderTarget(b),r.render(l,u),ae.multiplyMatrices(u.matrixWorld,u.projectionMatrixInverse),r.setRenderTarget(null),r.render(rt,it),n.weather.rain>0&&ce.draw(r,u,n.weather.rain)},resize:L,ground:ie,obstacles:j.obstacles}}var da=[`canopy`,`crickets`,`day`,`night`,`rain`];function eo({daylight:e,blood:t,weather:n},r,i){let a=Math.sin(e*Math.PI/2),o=Math.cos(e*Math.PI/2),s=Math.sqrt(n.rain);return{canopy:i*(.09+.55*a)*(1-.79*s-.1*n.fog),crickets:i*o*(.82-.59*t)*(1-.93*s),rain:i*s,day:r*.7*a,night:r*(.69+.27*t)*o}}var to=class{context;master;tracks=new Map;pending;enabled=!1;last=``;music=.51;nature=.76;current;button;constructor(e){this.button=e,e.addEventListener(`click`,()=>this.toggle()),document.addEventListener(`visibilitychange`,()=>this.muteOffScreen());for(let e of[`music`,`nature`]){let t=document.querySelector(`#`+e);t.value=String(this[e]*100),t.addEventListener(`input`,()=>{this[e]=t.valueAsNumber/100,this.last=``})}}async load(e){let t=await Promise.all(da.map(async t=>{let n=await fetch(`./audio/`+t+`.mp3`);if(!n.ok)throw Error(`Cannot load `+t);return e.decodeAudioData(await n.arrayBuffer())})),n=e.currentTime+.035;for(let[r,i]of da.entries()){let a=e.createBufferSource(),o=e.createGain();o.gain.value=0,a.buffer=t[r],a.loop=!0,a.connect(o).connect(this.master),a.start(n),this.tracks.set(i,o)}this.last=``}muteOffScreen(){this.context&&this.master&&this.master.gain.setTargetAtTime(this.enabled&&!document.hidden?1:0,this.context.currentTime,.07)}async toggle(){if(!this.pending){this.button.textContent=`载入中`;try{this.context||(this.context=new AudioContext,this.master=this.context.createGain(),this.master.gain.value=0,this.master.connect(this.context.destination));let e=this.context;this.pending=e.resume(),await this.pending,this.tracks.size||(this.pending=this.load(e),await this.pending),this.enabled=!this.enabled,this.button.textContent=this.enabled?`声音开`:`声音关`,this.button.setAttribute(`aria-pressed`,String(this.enabled)),this.current&&this.update(this.current),this.muteOffScreen()}catch(e){this.button.textContent=`重试声音`,console.warn(`无法载入森林声音`,e)}finally{this.pending=void 0}}}update(e){if(this.current=e,!this.context||!this.tracks.size)return;let{daylight:t,blood:n}=e,r=[t,n,e.weather.rain,e.weather.fog].map(e=>e.toFixed(3)).join(`/`);if(r===this.last)return;this.last=r;let i=eo(e,this.music,this.nature);for(let[e,t]of this.tracks)t.gain.setTargetAtTime(i[e],this.context.currentTime,.51)}};function no(e){let t=document.querySelector(`#weather-status`),n=document.querySelector(`#weather-auto`),r=[...document.querySelectorAll(`[data-weather]`)];for(let t of r)t.onclick=()=>e.select(t.dataset.weather);n.onclick=()=>{e.automatic=!e.automatic};let i=[`fog`,`rain`].map(t=>{let n=document.querySelector(`#`+t),r=document.querySelector(`#`+t+`-value`);return n.oninput=()=>e.set(t,n.valueAsNumber/100),{name:t,slider:n,value:r}}),a=``;return()=>{let{cloud:o,fog:s,rain:c}=e.target,l=c>=.005,u=s>=.005,d=l?`rain`:u?`fog`:o>.5?`overcast`:`clear`,f=[d,e.automatic,Math.round(s*100),Math.round(c*100)].join(`/`);if(f===a)return;a=f;let p=l&&u;t.textContent=p?`雨雾`:{rain:`雨天`,fog:`雾天`,overcast:`阴天`,clear:`晴天`}[d],n.setAttribute(`aria-pressed`,String(e.automatic));for(let e of r){let t=p?[`rain`,`fog`].includes(e.dataset.weather):e.dataset.weather===d;e.setAttribute(`aria-pressed`,String(t))}for(let{name:t,slider:n,value:r}of i){let i=Math.round(e.target[t]*100);n.value=String(i),n.setAttribute(`aria-valuetext`,i+`%`),r.textContent=i+`%`}}}function ro(e){let t=new ri,n=no(t.weather),r=new to(document.querySelector(`#sound`)),i=document.querySelector(`#sky-panel`),a=document.querySelector(`#time-toggle`),o=document.querySelector(`#pause`),s=document.querySelector(`#blood`),c=document.querySelector(`#hour`),l=document.querySelector(`#clock`),u=document.querySelector(`#phase`),d=document.querySelector(`#rate`),f=[...document.querySelectorAll(`[data-rate]`)];function p(e){i.hidden=!e,a.setAttribute(`aria-expanded`,String(e))}function m(){o.textContent=t.paused?`继续`:`暂停`,o.title=t.paused?`继续时间流逝`:`暂停时间`,d.textContent=t.paused?`Ⅱ`:t.speed===1?``:t.speed+`×`,d.setAttribute(`aria-label`,t.paused?`时间已暂停`:t.speed+`倍速`),o.setAttribute(`aria-pressed`,String(t.paused));for(let e of f)e.setAttribute(`aria-pressed`,String(e.dataset.rate===String(t.speed)));s.setAttribute(`aria-pressed`,String(t.redMoon))}function h(){t.set(0),t.paused=!0,e(),p(!1),m()}a.onclick=()=>p(i.hidden),o.onclick=()=>{t.paused=!t.paused,m()},s.onclick=()=>{t.toggleBlood(),m()};for(let e of f)e.onclick=()=>{t.speed=Number(e.dataset.rate),t.paused=!1,m()};for(let e of document.querySelectorAll(`[data-hour]`))e.onclick=()=>{t.set(Number(e.dataset.hour)),t.redMoon=!1,m()};return document.querySelector(`#gaze`).onclick=h,c.oninput=()=>{t.set(c.valueAsNumber/60),t.paused=!0,m()},window.addEventListener(`pointerdown`,e=>{e.target instanceof Element&&!e.target.closest(`#sky-panel,.toggles`)&&p(!1)}),window.addEventListener(`keydown`,e=>{e.altKey||e.ctrlKey||e.metaKey||e.repeat||((e.code===`Escape`||e.code===`KeyH`)&&p(!1),e.code===`KeyT`&&(document.querySelector(`#hud`).hidden=!1,p(i.hidden)),e.code===`KeyM`&&r.toggle(),e.code===`KeyB`&&s.click(),e.code===`KeyG`&&h())}),m(),e=>{let i=t.tick(e);n();let a=function(e){let t=Math.floor(dr(e)*60+1e-7)%1440;return String(Math.floor(t/60)).padStart(2,`0`)+`:`+String(t%60).padStart(2,`0`)}(t.hour);return l.textContent!==a&&(l.textContent=a,c.value=String(Math.floor(t.hour*60+1e-7)),c.setAttribute(`aria-valuetext`,a)),u.textContent!==i.phase&&(u.textContent=i.phase,u.classList.toggle(`red`,i.phase===`血月`)),!t.redMoon&&s.getAttribute(`aria-pressed`)===`true`&&m(),r.update(i),i}}var $=document.querySelector(`#scene`),io=document.querySelector(`#hud`),ao=document.querySelector(`#guide`),oo=document.querySelector(`#stats`),so=document.querySelector(`#loading`),co=[...document.querySelectorAll(`button[data-view]`)],lo=document.querySelector(`#stick`),uo=document.querySelector(`#stick i`);(async function(){let{camera:e,draw:t,resize:n,ground:r,obstacles:i}=await ua($,(e,t)=>{so.textContent=e===t?`正在生成松林`:`正在载入林地  ${e} / ${t}`}),a={...at,yaw:-.025,pitch:.012},o=new Set,s=matchMedia(`(pointer:coarse)`).matches,c=new F(e,$);c.enableDamping=!0,c.dampingFactor=.12,c.minDistance=3,c.maxDistance=300,c.minPolarAngle=.02,c.maxPolarAngle=Math.PI*.5,c.maxTargetRadius=34;let l=performance.now(),u=-1,d=-1,f=0,m=0,h=0,g=0,_=new E,v=s?[`左手行走`,`右手环顾`]:[`WASD|行走`,`拖动环顾`,`Shift|快走`,`V|全景`,`T|昼夜与天气`,`M|声音`,`P|性能`,`R|复位`,`H|隐藏`],y=s?[`轻点时间调整昼夜`,`右手环顾`]:[`B|切换血月`,`T|昼夜与天气`,`M|声音`,`R|回到入口`,`H|隐藏`],b=s?[`拖动旋转`,`双指缩放与平移`]:[`拖动旋转`,`滚轮缩放`,`右键平移`,`双击地面进入`,`V|林中`,`R|复位`,`H|隐藏`];function x(){l=performance.now(),ao.classList.remove(`quiet`)}function C(){_.set(0,0),d=-1,uo.style.transform=``}function w(){o.clear(),u=-1,C()}function T(t,n=!1){w(),c.enabled=t,io.classList.toggle(`walk`,!t);let r=t?`overview`:`walk`;for(let e of co)e.setAttribute(`aria-pressed`,String(e.dataset.view===r));if(e.fov=t?38:65,e.far=t?400:195,e.near=t?.25:.065,t){c.enableDamping=!1,c.update(),c.target.set(0,4.75,0);let t=Math.max(105,122/e.aspect);e.position.copy(c.target).addScaledVector(new S(.54,.415,.84).normalize(),t),c.update(),c.enableDamping=!0}e.updateProjectionMatrix();let i=t?b:n?y:v;ao.replaceChildren(...i.map(e=>{let[t,n]=e.split(`|`),r=document.createElement(`span`);if(n){let e=document.createElement(`kbd`);e.textContent=t,r.append(e,n)}else r.textContent=t;return r})),document.title=(t?`全景`:`林中`)+` · 银松森林`,x()}co.forEach(e=>e.addEventListener(`click`,()=>{T(e.dataset.view===`overview`),$.focus()})),window.addEventListener(`keydown`,e=>{e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement&&e.code.startsWith(`Arrow`)||(e.code.startsWith(`Arrow`)&&e.preventDefault(),e.repeat||(o.add(e.code),e.code===`KeyV`&&T(!c.enabled),e.code===`Digit1`&&T(!1),e.code===`Digit2`&&T(!0),e.code===`KeyH`&&(io.hidden=!io.hidden,x()),e.code===`KeyP`&&(oo.hidden=!oo.hidden,io.hidden=!1),e.code===`KeyR`&&(c.enabled||Object.assign(a,at,{yaw:-.025,pitch:.012}),T(c.enabled))))}),window.addEventListener(`keyup`,e=>o.delete(e.code)),window.addEventListener(`blur`,w),$.addEventListener(`pointerdown`,e=>{if(!(c.enabled||e.button!==0)){if($.setPointerCapture(e.pointerId),s&&e.clientX<$.clientWidth*.4&&e.clientY>$.clientHeight*.53){d=e.pointerId;let t=lo.getBoundingClientRect();h=t.left+t.width/2,g=t.top+t.height/2,ee(e)}else u=e.pointerId,f=e.clientX,m=e.clientY}});function ee(e){_.set((e.clientX-h)/32,(e.clientY-g)/32).clampLength(0,1),uo.style.transform=`translate(`+_.x*32+`px,`+_.y*32+`px)`}$.addEventListener(`pointermove`,e=>{c.enabled||(e.pointerId===d&&ee(e),e.pointerId===u&&(a.yaw-=(e.clientX-f)*.004,a.pitch=V(a.pitch-(e.clientY-m)*.0034,-1.49,1.48),f=e.clientX,m=e.clientY))}),$.addEventListener(`lostpointercapture`,e=>{e.pointerId===d&&C(),e.pointerId===u&&(u=-1)}),$.addEventListener(`dblclick`,t=>{if(!c.enabled)return;let n=new p;n.setFromCamera(new E(t.clientX/$.clientWidth*2-1,1-2*t.clientY/$.clientHeight),e);let o=n.intersectObject(r)[0];o&&(a.x=o.point.x,a.z=o.point.z,a.yaw=Math.atan2(a.x,a.z),a.pitch=-.04,ut(a,0,0,i),T(!1))}),window.addEventListener(`resize`,()=>{n(),c.enabled&&T(!0)});let D=new S;function te(){c.update();let t=e.position;if(Math.max(Math.abs(t.x),Math.abs(t.z))<26&&t.y<2.2){D.copy(t).sub(c.target).normalize();let e=(e,t)=>Math.abs(t)<1e-6?1/0:(Math.sign(t)*26-e)/t,n=Math.min(e(t.x,D.x),e(t.z,D.z),D.y>0?(2.2-t.y)/D.y:1/0);t.addScaledVector(D,n)}}let ne=(e,t)=>Number(o.has(e))-Number(o.has(t));function re(t){a.yaw+=ne(`ArrowLeft`,`ArrowRight`)*t*1.6,a.pitch=V(a.pitch+ne(`ArrowUp`,`ArrowDown`)*t*1.34,-1.49,1.48);let n=ne(`KeyW`,`KeyS`)-_.y,r=ne(`KeyD`,`KeyA`)+_.x,s=(o.has(`ShiftLeft`)||o.has(`ShiftRight`)?5.3:2.65)*t/Math.max(1,Math.hypot(n,r)),c=Math.cos(a.yaw),l=Math.sin(a.yaw);(n||r)&&ut(a,(r*c-n*l)*s,(-n*c-r*l)*s,i),e.position.set(a.x,W(a.x,a.z)+z,a.z),e.rotation.set(a.pitch,a.yaw,0,`YXZ`)}let O=ro(()=>{Object.assign(a,ur),T(!1,!0),$.focus()});T(!1);let k=performance.now(),A=k,j=0;function ie(n){let r=Math.max(0,Math.min(.066,(n-k)/1e3));if(k=n,c.enabled?te():re(r),t(n*.001,c.enabled,O(r)),j++,n-A>=1e3){if(!oo.hidden){let t=Math.round(1e3*j/(n-A)),r=e.position.toArray().map(e=>e.toFixed(1)).join(`  `);oo.value=t+` FPS    `+$.width+` × `+$.height+`
XYZ   `+r+` m`}A=n,j=0}n-l>8500&&ao.classList.add(`quiet`),requestAnimationFrame(ie)}ie(k),so.hidden=!0,io.hidden=!1})().catch(e=>{console.error(e),so.textContent=`请检查网络和浏览器的 WebGL 2 支持，然后刷新重试。`});