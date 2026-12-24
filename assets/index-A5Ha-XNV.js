import{$ as e,A as t,Bt as n,E as r,H as i,Jt as a,N as o,O as s,Q as c,Qt as l,R as u,S as d,Ut as f,V as p,Vt as m,X as h,Yt as g,Z as _,Zt as v,_ as y,_n as b,a as x,en as S,et as C,f as w,fn as T,k as E,m as D,pn as O,q as k,tt as A,u as j,v as M,z as ee,zt as te}from"./three-core-CGvIUUjv.js";import{t as ne}from"./three-webgl-Ca14JJm1.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var N={type:`change`},P={type:`start`},re={type:`end`},ie=new te,ae=new c,oe=Math.cos(70*ee.DEG2RAD),F=new O,I=2*Math.PI,L={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},R=1e-6,se=class extends j{constructor(e,t=null){super(e,t),this.state=L.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:u.ROTATE,MIDDLE:u.DOLLY,RIGHT:u.PAN},this.touches={ONE:l.ROTATE,TWO:l.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new A,this._lastTargetPosition=new O,this._quat=new A().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new v,this._sphericalDelta=new v,this._scale=1,this._panOffset=new O,this._rotateStart=new T,this._rotateEnd=new T,this._rotateDelta=new T,this._panStart=new T,this._panEnd=new T,this._panDelta=new T,this._dollyStart=new T,this._dollyEnd=new T,this._dollyDelta=new T,this._dollyDirection=new O,this._mouse=new T,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=le.bind(this),this._onPointerDown=ce.bind(this),this._onPointerUp=ue.bind(this),this._onContextMenu=it.bind(this),this._onMouseWheel=tt.bind(this),this._onKeyDown=nt.bind(this),this._onTouchStart=rt.bind(this),this._onTouchMove=z.bind(this),this._onMouseDown=de.bind(this),this._onMouseMove=et.bind(this),this._interceptControlDown=B.bind(this),this._interceptControlUp=at.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(N),this.update(),this.state=L.NONE}update(e=null){let t=this.object.position;F.copy(t).sub(this.target),F.applyQuaternion(this._quat),this._spherical.setFromVector3(F),this.autoRotate&&this.state===L.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=I:n>Math.PI&&(n-=I),r<-Math.PI?r+=I:r>Math.PI&&(r-=I),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(F.setFromSpherical(this._spherical),F.applyQuaternion(this._quatInverse),t.copy(this.target).add(F),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=F.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new O(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new O(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=F.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(ie.origin.copy(this.object.position),ie.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ie.direction))<oe?this.object.lookAt(this.target):(ae.setFromNormalAndCoplanarPoint(this.object.up,this.target),ie.intersectPlane(ae,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>R||8*(1-this._lastQuaternion.dot(this.object.quaternion))>R||this._lastTargetPosition.distanceToSquared(this.target)>R?(this.dispatchEvent(N),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?I/60/60*this.autoRotateSpeed:I/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){F.setFromMatrixColumn(t,0),F.multiplyScalar(-e),this._panOffset.add(F)}_panUp(e,t){this.screenSpacePanning===!0?F.setFromMatrixColumn(t,1):(F.setFromMatrixColumn(t,0),F.crossVectors(this.object.up,F)),F.multiplyScalar(e),this._panOffset.add(F)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;F.copy(r).sub(this.target);let i=F.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(I*this._rotateDelta.x/t.clientHeight),this._rotateUp(I*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(I*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-I*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(I*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-I*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(I*this._rotateDelta.x/t.clientHeight),this._rotateUp(I*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new T,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function ce(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.addEventListener(`pointermove`,this._onPointerMove),this.domElement.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e)))}function le(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function ue(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(re),this.state=L.NONE;break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function de(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case u.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=L.DOLLY;break;case u.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=L.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=L.ROTATE}break;case u.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=L.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=L.PAN}break;default:this.state=L.NONE}this.state!==L.NONE&&this.dispatchEvent(P)}function et(e){switch(this.state){case L.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case L.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case L.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function tt(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===L.NONE&&(e.preventDefault(),this.dispatchEvent(P),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(re))}function nt(e){this.enabled!==!1&&this._handleKeyDown(e)}function rt(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case l.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=L.TOUCH_ROTATE;break;case l.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=L.TOUCH_PAN;break;default:this.state=L.NONE}break;case 2:switch(this.touches.TWO){case l.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=L.TOUCH_DOLLY_PAN;break;case l.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=L.TOUCH_DOLLY_ROTATE;break;default:this.state=L.NONE}break;default:this.state=L.NONE}this.state!==L.NONE&&this.dispatchEvent(P)}function z(e){switch(this._trackPointer(e),this.state){case L.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case L.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case L.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case L.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=L.NONE}}function it(e){this.enabled!==!1&&e.preventDefault()}function B(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function at(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var ot=-5.4,V=.3125,st=1.66,ct={x:0,z:17.5},lt=[[-1.26,12.08,-1.62,15.7],[3.7,2.7,4.9,2.5],[-4.63,-2,-5.6,-2.8],[-13,9,-14.4,10.5],[12,-6,13.65,-5.3],[-12,-12,-10.22,-11.62]],H=2*Math.PI,U=(e,t=0,n=1)=>Math.max(t,Math.min(n,e));function W(e){return(t=0,n=1)=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0,t+(n-t)*e/4294967296)}var G=e=>e*e,ut=(e,t)=>Math.abs(e-1.95*Math.sin((t-5)*.24));function dt(e,t){let{sin:n,cos:r,exp:i}=Math;return .31*n(.19*e+.09*t)+.34*r(.22*t-.105*e)+.2*n(.4*e-.28*t)*r(.13*e+.29*t)+.1*r(.51*e+.59*t)+.06*n(.86*e-.41*t)+1.65*i(-G((e+10)/6)-G((t-4)/7.3))+1.4*i(-G((e-12)/7)-G((t+4)/5))+1.55*i(-G((e+3)/13)-G((t+19)/6.5))+.83*i(-G((e-14)/6)-G((t-18)/8))-.82*i(-G(ut(e,t)/4.6)-G((t-3)/12))+.04*n(1.7*e+.9*t)*r(.87*t-.54*e)}function K(e,t){let n=Math.floor(e/V)*V,r=Math.floor(t/V)*V,i=(e-n)/V,a=(t-r)/V,o=dt(n+V,r),s=dt(n,r+V);return i+a<=1?(1-i-a)*dt(n,r)+i*o+a*s:(i+a-1)*dt(n+V,r+V)+(1-a)*o+(1-i)*s}function en(){let e=W(861),t=[];function n(e,n,r,i,a=`mature`){t.push({x:e,z:n,h:r,r:i,kind:a})}n(-3.95,12.1,22,.83),n(5.7,9.8,24.6,.91),n(-7.1,2.1,19.5,.71),n(-3.9,-6.8,20.5,.69),n(2.5,-9.8,23,.86),n(10.3,.4,18.4,.68),n(-5.3,6.5,12.5,.44,`snag`),n(8.7,5.9,9.4,.41,`snag`),n(3.95,4.9,5.9,.17,`young`),n(-2.8,3,3.35,.12,`young`),n(-3.9,3.8,1.9,.06,`young`),n(3.35,12.7,1.85,.06,`young`);for(let r of[!1,!0])for(let i=0,a=0;i<800&&a<(r?32:45);i++){let i=e(-23.6,23.6),o=e(-23.6,23.6);if(o>-12&&o<20&&ut(i,o)<(r?2.9:4.4)||o>3&&Math.abs(i)<5&&o<20||t.some(e=>Math.hypot(i-e.x,o-e.z)<(r?1.65:e.kind===`young`?2:4.55)))continue;let s=!r&&e()<.13,c=r?e(1.35,5.8):s?e(7,17):e(14,24.8);n(i,o,c,c*e(.026,.042),r?`young`:s?`snag`:`mature`),a++}return t}var tn=.24;function nn(e,t,n,r,i=-1/0){let a=24.76,o=Math.max(1,Math.ceil(Math.hypot(t,n)/.12)),s=-1/0;for(let c=0;c<o;c++){s=-1/0,e.x+=t/o,e.z+=n/o;for(let t of r){let n=e.x-t.x,r=e.z-t.z,a=Math.hypot(n,r),o=t.r+tn;if(!(a>=o)){if(t.top!==void 0){let e=Math.max(0,a-tn),n=t.top-e*e/(2*t.r);if(n<=i){s=Math.max(s,n);continue}}e.x=t.x+(a?n/a:1)*o,e.z=t.z+(a?r/a:0)*o}}e.x=U(e.x,-24.76,a),e.z=U(e.z,-24.76,a)}return s}var rn={...ct,yaw:-.025,pitch:.012},an=4.5,on=12.5,sn=.12,cn=class{x=rn.x;z=rn.z;yaw=rn.yaw;pitch=rn.pitch;feet=K(this.x,this.z);obstacles;vx=0;vz=0;vy=null;impact=0;recovery=1;constructor(e){this.obstacles=e}get grounded(){return this.vy===null}settle(){let e=nn(this,0,0,this.obstacles,1/0);this.feet=Math.max(K(this.x,this.z),e),this.vx=this.vz=this.impact=0,this.vy=null,this.recovery=1}eyeHeight(e=!1){let t=this.recovery,n=e?0:this.impact*t*(1-t)**2;return this.feet+st-n}step(e,t,n,r=!1){let i=Math.max(1,Math.ceil(e*60)),a=e/i;for(let e=0;e<i;e++){if(this.recovery=Math.min(1,this.recovery+a/.22),this.grounded){if(this.vx=t,this.vz=n,r&&e===0)this.vy=an;else if(!t&&!n)continue}else if(t||n){let e=1-Math.exp(-2.4*a);this.vx+=(t-this.vx)*e,this.vz+=(n-this.vz)*e}let i=this.feet+((this.vy??0)-.5*on*a)*a,o=this.grounded?this.feet+sn:Math.max(this.feet,i),s=nn(this,this.vx*a,this.vz*a,this.obstacles,o),c=Math.max(K(this.x,this.z),s);this.grounded&&this.feet-c<=sn?this.feet=c:(this.vy=(this.vy??0)-on*a,i>c?this.feet=i:(this.feet=c,this.impact=Math.min(6,Math.max(0,-this.vy))*.08,this.recovery=0,this.vy=null))}}},q=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],J=(e,t,n=0)=>new O(Math.cos(e)*t,n,Math.sin(e)*t),Y=class{pos=[];uv=[];tint=[];indices=[];vertex(e,t,n=0,r=0,i=0){let a=this.pos.length/3;return this.pos.push(e.x,e.y,e.z),this.uv.push(n,r),this.tint.push(...t,i),a}quad(e,t,n,r){this.indices.push(e,t,r,t,n,r)}tube(e,t,n,r=6,i=1,a=0,o=0,s){let c=new O(1,0,0),l=a,u=this.pos.length/3;for(let u=0;u<e.length;u++){let d=e[u];u&&(l+=d.distanceTo(e[u-1]));let f=e[Math.min(u+1,e.length-1)].clone().sub(e[Math.max(u-1,0)]).normalize();Math.abs(f.dot(c))>.99&&(c=new O(0,1,0));let p=f.clone().cross(c).normalize();c=p.clone().cross(f);for(let e=0;e<=r;e++){let f=H*e/r,m=Math.sin(5*f+a+u*.29)+.4*Math.cos(3*f-u*.4),h=t[u]*(1+m*o),g=d.clone().addScaledVector(c,h*Math.cos(f)).addScaledVector(p,h*Math.sin(f)),_=this.vertex(g,q(n,1+.6*o*m),e/r+a,l/i,s?.[u]);u&&e&&this.quad(_-r-2,_-r-1,_,_-1)}}let d=this.pos.length/3-r-1;for(let e=1;e<r-1;e++)this.indices.push(u,u+e+1,u+e,d,d+e,d+e+1)}finish(){let e=new x;return e.setAttribute(`position`,new d(this.pos,3)),e.setAttribute(`uv`,new d(this.uv,2)),e.setAttribute(`tint`,new d(this.tint,4)),e.setIndex(this.indices),e.computeVertexNormals(),e.computeBoundingSphere(),this.pos=[],this.uv=[],this.tint=[],this.indices=[],e}},{sin:ln,cos:un}=Math;function dn(e,t,n,r,i,a,o,s,c,l=0){let u=c===`fern`,d=c===`distant`?2:5,f=r*s(-.16,.16),p=s(-.35,.35),m=u?-.18:s(.31,.81),h=r*(u?s(.39,.67):s(-.14,.24)),g=un(n),_=ln(n);for(let n=0;n<=d;n++){let s=n/d,c=ln(s*Math.PI),v=t.x+g*s*r-_*c*f,y=t.y+s*i+h*c,b=t.z+_*s*r+g*c*f,x=a*(u?1:.45+.55*U(s*3));for(let t=-1;t<=1;t++){let a=t*x,d=y+a*p-Math.abs(a)*m*(u?1:.27+s),f=(.55+.68*s+.08*c)*(t?.89:1),h=l+(u?.32*Math.hypot(r,i):.135*r)*s*s*(t?1.18:1),S=e.vertex(new O(v-_*a,d,b+g*a),q(o,f),(t+1)/2,s,h);n&&t>-1&&e.quad(S-4,S-3,S,S-1)}}}function er(e,t,n,r,i,a,o,s){let c=o(-1.15,.45),l=[t];for(let e=1;e<=4;e++){let i=e/4;l.push(t.clone().add(J(n+o(-.15,.15),i*r,(c*i+.19*ln(i*4.7)+o(-.072,.072))*r)))}let u=l.map((e,t)=>s+r*.047*(t/4)**2);e.tube(l,[i,i*.81,i*.53,i*.28,.006],a,5,2,0,0,u);for(let t=1;t<=3;t++){let s=n+(t%2?1:-1)*o(.52,1.4),c=r*o(.18,.46),d=l[t].clone().add(J(s,c*.56,o(-.4,.22)*c)),f=d.clone().add(J(s+o(-.75,.75),c*.55,-c*o(.18,1.2))),p=[u[t],u[t]+c*.027,u[t]+c*.09];if(e.tube([l[t],d,f],[i*.47,i*.22,.003],a,4,1,0,0,p),r>1.65){let t=d.clone().add(J(s+1.45,c*.31,-.41*c));e.tube([d,t],[i*.16,.002],a,3,1,0,0,[p[1],p[1]+c*.04])}}}function tr(e,t,n,r,i,a){let o=K(t,n);for(let s=0;s<7;s++){let c=H*s/7+i(-.37,.37),l=i(2.5,4.6)*r,u=i(-.52,.52),d=[new O(t,o+i(.8,1.5)*r,n)];for(let e=1;e<=6;e++){let a=e/6,o=J(c+u*a+i(-.09,.09),l*a).add(new O(t,0,n));o.x=U(o.x,-24.64,24.64),o.z=U(o.z,-24.64,24.64),o.y=K(o.x,o.z)+r*(.66*(1-a)**2-.08+.095*ln(a*10)),d.push(o)}e.tube(d,[.71,.56,.37,.24,.15,.085,.013].map(e=>e*r),q(a,.75),7,1.7,i(0,3),.08);let f=d[3].clone().add(J(c+1.1,l*.21));if(f.y=K(f.x,f.z),Math.max(Math.abs(f.x),Math.abs(f.z))<24.25){let t=f.clone().add(J(c+.5,l*.17,-.16));t.y=K(t.x,t.z)-.12,e.tube([d[3],f,t],[.15*r,.07*r,.002],q(a,.62),5)}}}function nr(e,t,n,r,i,a){let{x:o,z:s,r:c,h:l,kind:u}=n,d=K(o,s),f=u===`snag`,p=u===`young`,m=r(0,H),h=r(.01,f?.21:.069),g=r(.009,.027)*l,_=e=>{let t=ln(e*5.6)*g;return new O(o+h*l*e*ln(m)+un(m)*t,d+l*e,s+h*l*e*un(m)-ln(m)*t)},v=q(f?[1.12,1.31,1.48]:[1.17,1.25,1.3],r(.82,1.12)),y=e=>c*((1-e)**.81+.58*Math.exp(-e*29)),b=[0,.038,.12,.22,.31,.44,.58,.71,.84,.94,1],x=b.map(_);x[0].y-=.17;let S=b.map(y);S[S.length-1]=f?c*.2:.009,a?.set(n,e=>{let t=U(x.findIndex(t=>t.y>=d+e),1,x.length-1),n=U((d+e-x[t-1].y)/(x[t].y-x[t-1].y));return{center:x[t-1].clone().lerp(x[t],n),radius:S[t-1]*(1-n)+S[t]*n}});let C=l*(f?.009:p?.097:.037),w=e=>C*U((e-.12)/.88)**2;e.tube(x,S,v,i?6:p?7:14,p?2.1:4.3,m,.077,b.map(w)),!i&&!p&&tr(e,o,s,c,r,v);let T=r()<.2,E=p?r(.21,.33):T?r(.59,.71):r(.37,.53);if(!p&&!i){let t=f?21:T?14:8;for(let n=0;n<t;n++){let t=r(.14,f?.98:E+.08),i=(.28+.72*t)*r(.14,.31)*l;er(e,_(t),m+n*2.34,i,c*r(.08,.185),v,r,w(t))}}if(f)return;let D=l*(p?r(.24,.34):r(.15,.215)),k=q(T?[1.32,.92,.69]:[.81,.99,1.04],r(.84,1.13)),A=i?7:p?9:14;for(let n=0;n<A;n++){let a=n/(A-1),o=E+(1-E)*a,s=m+2.43*n,u=i?5:T?6:p?8:10;for(let d=0;d<u;d++){if(T&&r()<.22&&a<.8)continue;let f=s+H*d/u+r(-.21,.21),m=U(o+r(-.29,.29)*(1-E)/A),h=D*(.115+.9*(1-a)**.86)*r(.71,1.14),g=_(m),y=h*r(.48,1.06)+(a>.93?.036*l:0),b=q(k,r(.72,1.1)*(.84+a*.36)),x=w(m);if(dn(t,g,f,h,-y,h*r(.5,.87),b,r,i?`distant`:`bough`,x),!p&&!i&&n<5&&d%2==0){let n=g.clone().add(J(f,h*.44,-y*.4)),i=[0,.44,.79].map(e=>x+.135*h*e*e);e.tube([g,n,g.clone().add(J(f,h*.79,-y*.76))],[c*.17,c*.089,.014],v,5,2,0,0,i),dn(t,n,f+r(-.63,.63),h*.52,-y*.9,h*.29,b,r,`bough`,i[1])}}}}function rr(e){let t=new Y,n=new Y,r=W(5144),i=new Map;for(let a of e)nr(t,n,a,r,!1,i);return{bark:t.finish(),bough:n.finish(),stems:i}}function ir(){let e=new Y,t=new Y,n=W(2464);for(let r=0;r<370;r++){let r=n(-67,67),i=n(-67,67);Math.max(Math.abs(r),Math.abs(i))<26||nr(e,t,{x:r,z:i,h:n(13,29),r:n(.39,.89),kind:n()<.09?`snag`:`mature`},n,!0)}return{bark:e.finish(),bough:t.finish()}}var{sin:ar,cos:or,abs:sr}=Math;function cr(e,t){let n=W(45352),r=new Y,i=new Y,a=e.map(({x:e,z:t,r:n})=>({x:e,z:t,r:1.15*n})),o=[],c=new s(1,1),l=c.getAttribute(`position`);function u(e,t,r){let s=K(e,t)-r*.13,c=n(0,H),u=n(.6,1.32),d=n(.45,1.06),f=q([.36,.34,.39],n(.7,1.25));r*d>.46?a.push({x:e,z:t,r:r*.94}):r>.14&&o.push({x:e,z:t,r:r*.61});for(let n=0;n<l.count;n++){let a=new O().fromBufferAttribute(l,n),o=ar(a.x*7+c)*or(a.z*4+a.y),p=q(a.y+o*.32>.57?[.36,.43,.24]:f,(.68+.4*a.y)*(1+.14*o));a.y=Math.min(.78,a.y+.07*ar(a.x*11))*d,a.z*=u,a.x+=a.y*.33,a.multiplyScalar(r*(1+.095*o)).applyAxisAngle(new O(0,1,0),c),i.indices.push(i.vertex(a.add(new O(e,s,t)),p))}}function d(e,t,r){u(e,t,r);for(let i=0;i<n(5,12);i++){let i=J(n(0,H),n(.57,1.57)*r);u(e+i.x,t+i.z,n(.12,.53)*r)}}d(-3.5,10.4,1.06),d(5.3,11.2,.91),d(7.6,-1.3,1.85),d(-7.6,-3.5,1.68);for(let e=0;e<37;e++){let e=n(-21,21),t=n(-21,21);(ut(e,t)>3.2||t<-13)&&d(e,t,n(.35,1.41))}for(let e=0;e<390;e++)u(n(-24.6,24.6),n(-24.6,24.6),n(.035,.17));c.dispose();function f(e,t,r,a,s=!1){let c=new O(e+n(-.35,.35)*a,t+(s?0:n(1.03,2.23)*a),r);if(s)c.set(e,t,r);else{let n=ar(e*42+r*32);c.y=t+(c.y-t)*(.89+.14*n);let s=new O(e,t,r).lerp(c,.47).add(J(n*8,a*.22));i.tube([new O(e,t-.04,r),s,c],[a*.34,a*.23,a*.17],[.66,.61,.48],7),o.push({x:e,z:r,r:a*.43})}let l=n()<.28?[.67,.24,.105]:[.8,.48,.17],u=[[0,0,[.32,.17,.11]],[.94,.11,[.74,.57,.33]],[1,.2,[.98,.79,.47]],[.89,.36,l],[.62,.66,q(l,.83)],[0,.82,q(l,.61)]];for(let t=0;t<u.length;t++){let[n,r,o]=u[t];for(let l=0;l<=10;l++){let u=l/10*H,d=J(u,a*n*(1+.09*ar(u*3)),a*(r+.19*or(u+e*4)*n)*(s?.56:1)),f=i.vertex(d.add(c),o);t&&l&&i.quad(f-12,f-1,f,f-11)}}}function p(e,t){let r=n(.095,.205);for(let i=0;i<9;i++){let i=J(n(0,H),n(.05,.69)),a=e+i.x,o=t+i.z;f(a,K(a,o),o,r*n(.34,1.14))}}for(let r of e){let{x:a,z:o,r:s}=r;if(r.kind===`young`||r!==e[0]&&n()>.37)continue;let c=r===e[0]?.78:n(0,H);for(let e=0;e<6;e++){let{center:a,radius:o}=t.get(r)(.45+e*.18),s=c+n(-.54,.54),l=n(.12,.33),u=J(s,o*.965).add(a);i.tube([a,u],[l*.32,l*.19],[.37,.26,.14],6),f(u.x,u.y,u.z,l,!0)}Math.max(sr(a),sr(o))<22&&p(a+or(c)*1.77*s,o+ar(c)*1.77*s)}p(-1.9,14.65),p(1.96,12.68),p(-2.4,6);let m=[.96,1.01,1.15];function h(e,t,i){let o=K(e,t),s=n(1.15,2.18)*i,c=Array.from({length:16},()=>s+i*n(-.22,.61));for(let n=0;n<5;n++)for(let a=0;a<=16;a++){let l=H*a/16,u=[1.52,1.02,.94,.73,.32][n],d=[-.15,i*.58,c[a%16],c[a%16]*.93,s*.41][n],f=J(l,i*u*(1+.09*ar(l*5)),d).add(new O(e,o,t)),p=r.vertex(f,n===4?[.13,.1,.08]:n===3?[2.1,1.63,1.08]:m,a/16,d/3);n&&a&&r.quad(p-18,p-1,p,p-17)}tr(r,e,t,i,n,m),a.push({x:e,z:t,r:i})}function g(e,t,i,o,s){let c=[],l=[];for(let u=0;u<=9;u++){let d=J(i,o*u/9).add(new O(e,0,t));d.y=K(d.x,d.z)+s*(.62+.24*ar(u*.55)),c.push(d);let f=s*(1-.061*u);if(l.push(f),s>.3&&a.push({x:d.x,z:d.z,r:f,top:d.y+f}),u%2){let e=d.clone().add(J(i+1.42,n(-.73,.65),n(.38,.79)));r.tube([d,e],[s*.24,.032],m,5)}}r.tube(c,l,m,11,3,.23,.1),p(e,t+.42)}h(-2.75,9.4,.51),h(3.49,-4.8,.66),g(2.36,8.45,-.56,4.1,.33),g(-2.6,-3.4,-2.62,4.7,.39);for(let e=0;e<17;e++){let t=n(-18.5,18.5),r=n(-18.5,18.5);sr(t)<7&&r>-12||(h(t,r,n(.32,.69)),e%2==0&&g(t+.93,r,n(0,H),n(2.8,4.4),n(.22,.41)))}return{bark:r.finish(),solid:i.finish(),obstacles:a,shadows:o}}function lr(){let e=new Y,t=new Y,n=W(4985);function r(t,r,i){let a=new O(t,K(t,r)-.035,r);for(let t=0;t<9;t++){let r=t/9,o=i*n(.73,1.11),s=n()<.15?[1.18,.72,.43]:[.72,.97,.93];dn(e,a,2.4*t+n(-.21,.21),o*(1-.71*r),o*(.06+.86*r),o*.28,s,n,`fern`)}}for(let e=0;e<245;e++){let e=n(-24.1,24.1),t=n(-24.1,24.1);ut(e,t)>1.65&&r(e,t,n(.24,.91))}r(lt[0][2],lt[0][3],.96),r(1.65,14.48,.87),r(-2.69,11.35,.66),r(3.33,7.18,.86);for(let e=0;e<24900;e++){let e=n(-24.96,24.96),r=n(-24.96,24.96),i=.59+.27*ar(e*.84+ar(r))*or(r*.57)+.24*or(e*2-r*1.03),a=U(.21+ut(e,r)*.32)*i;if(n()>a)continue;let o=K(e,r)-.028,s=n(.15,.53)*U(a*1.51,.44,1.1),c=ar(e*.65+r*.82)+n(-.8,.75)>.36?[.84,.69,.34]:[.57,.63,.31];for(let i=0;i<7;i++){let i=n(0,H),a=s*n(.41,1.31),l=q(c,n(.74,1.32)),u=new O(e+n(-.14,.14),o,r+n(-.14,.14)),d=J(i+1.57,n(.009,.029)),f=J(i,a*n(.27,.94)),p=u.clone().addScaledVector(f,.29);p.y+=a*.64;let m=q(l,.24),h=t.vertex(u.clone().sub(d),m);t.vertex(u.clone().add(d),m),d.multiplyScalar(.65),t.vertex(p.clone().sub(d),q(l,.73),f.x*.29,f.z*.29,a*.64),t.vertex(p.clone().add(d),q(l,.8),f.x*.29,f.z*.29,a*.64),t.vertex(u.add(f).add(new O(0,a,0)),l,f.x,f.z,a),t.indices.push(h,h+1,h+2,h+1,h+3,h+2,h+2,h+3,h+4)}}for(let[,,e,t]of lt.slice(1))r(e,t,.85);return{fern:e.finish(),grass:t.finish()}}var{sin:ur,cos:dr}=Math;function ei(e,t=!1){let n=new Y,r=t?52:0,i=160+r,a=e=>e*V-25+(e-U(e,0,160))*.8,o=161+r*2;for(let s=-r;s<=i;s++){let c=a(s);for(let l=-r;l<=i;l++){let i=a(l),u=dt(i,c),d=1;if(!t)for(let t of e){let e=t.r*2.2+.45,n=((i-t.x)**2+(c-t.z)**2)/(e*e);n<1&&(d*=1-(1-n)**2*.68)}let f=.46*ur(i*.57+c*.33)+.27*dr(c*.91-i*.07)+.21*ur(u*4+i*1.7),p=[1.12+f*.16,1.11+f*.29,.94-f*.13],m=(i+.24*ur(c*.68)+.18*dr(i*.72))/3.95,h=(c+.31*dr(i*.49)+.09*dr(c*.73))/3.95,g=n.vertex(new O(i,u,c),q(p,d),m,h);s!==-r&&l!==-r&&(t&&s>0&&s<=160&&l>0&&l<=160||n.quad(g-o-1,g-1,g,g-o))}}return n.finish()}function ti(){let e=new Y,t=new Y,n=W(3825);for(let r=0;r<4;r++){let i=[0,1,0,-1][r],a=[1,0,-1,0][r],o=(e,t,n=0)=>new O(i*(25+n)+e*a,t,a*(25+n)-e*i);for(let t=0;t<=160;t++){let n=V*t-25,i=o(n,0),a=dt(i.x,i.z);for(let i=0;i<=22;i++){let s=i/22,c=ur(s*Math.PI)*(.042*ur(n*.49+r)+.02*ur(n*1.14+s*2)),l=1-s+c,u=(.76+.23*ur(n*.63+s*3)**2)*(1-.42*s**5),d=i===0?[.49,.65,.41]:[1.02,1.09,1.04],f=e.vertex(o(n,a+(ot-a)*s),q(d,u),t/160*7+.17*r,l);i&&t&&e.quad(f-22-2,f-22-1,f,f-1)}}for(let e=0;e<30;e++){let e=n(-23.5,23.5),r=o(e,0),i=K(r.x,r.z),a=n(.43,1.8),s=n(-.57,.57),c=n(.025,.085),l=[o(e,i-.04,-.035)];for(let t=1;t<=5;t++)l.push(o(e+s*t/5+n(-.13,.13),i-a*t/5,.006));t.tube(l,[c,c*.83,c*.56,c*.33,c*.19,.003],[1.39,1.05,.76],5),t.tube([l[2],o(e-s*.3,i-a*.57),o(e-s*.84,i-a*.71)],[c*.47,c*.23,.002],[1.42,1.17,.84],4)}}let r=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([t,n])=>e.vertex(new O(t*25,ot,n*25),[.32,.3,.31],3*t,3*n));return e.quad(r[0],r[1],r[2],r[3]),{soil:e.finish(),roots:t.finish()}}function ni(e){let t=W(18773),n=[];for(let e=0;e<1350;e++){let e=t(-25,25),r=t(-25,25);n.push(e,K(e,r)+.35+t()**1.58*6.5,r)}let r=new x;r.setAttribute(`position`,new d(n,3));let i=new g({transparent:!0,depthWrite:!1,blending:2,uniforms:e,vertexShader:`
      uniform float time;
      uniform float daylight;
      uniform float rainfall,snowfall,groundSnow;
      uniform float cloudCover;
      uniform vec2 windTravel;
      uniform mat4 sunVP;
      uniform sampler2D lightDepth;
      uniform vec2 resolution;
      varying float brightness;
      void main() {
        float phase = dot(position,vec3(.34,1.89,.72));
        vec3 p = position + vec3(.41*sin(time*.47+phase),.22*sin(time*.53+phase*3.),.24*cos(time*.27+phase));
        p.xz=mod(p.xz+windTravel*.84+25.,50.)-25.;
        vec3 q = (sunVP*vec4(p,1.)).xyz*.5+.5;
        float lit = smoothstep(-.03,.06,texture2D(lightDepth,q.xy).r-q.z);
        vec4 mv = viewMatrix*vec4(p,1.);
        float d = -mv.z;
        brightness = daylight*(.14+lit*.76)*(.64+.36*sin(time*1.37+phase*73.))*smoothstep(.38,1.3,d)*(1.-smoothstep(7.,19.,d));
        brightness*=(1.-cloudCover*.76)*(1.-smoothstep(0.,.22,max(rainfall,max(snowfall,groundSnow))));
        brightness*=1.-smoothstep(23.,25.,max(abs(p.x),abs(p.z)));
        gl_PointSize = clamp(resolution.y*.094/max(1.,d),2.,25.);
        gl_Position = projectionMatrix*mv;
      }`,fragmentShader:`
      varying float brightness;
      void main() {
        vec2 p=gl_PointCoord-.5;
        float r=dot(p,p);
        float edge=.92*exp(-r*125.)+.15*exp(-r*19.);
        gl_FragColor=vec4(1.,.89,.52,edge*brightness);
      }`});return new C(r,i)}function ri(e){let t=U((e-.7)/.3);return t*t*(3-2*t)}function ii(e){return U(.52+(.54*Math.sin(e*1.34)+.31*Math.sin(e*2.11+.5)+.15*Math.cos(e*3.86))*.76)}function ai(e){return{clip:e.distance<690?`thunder-close`:`thunder-distant`,rate:.88+.15*(e.seed%1),gain:.22+.78*e.strength}}var oi=.32,si=class{random;charge=0;threshold=oi;active=null;constructor(e=Math.random()*2**32){this.random=W(e)}tick(e,t){let n=U((t-.36)/.64);if(n>0?this.charge+=e*(.028+.13*n**1.45):(this.charge=0,this.threshold=oi),this.charge>=this.threshold&&!this.active){let e=this.random,t=this.threshold===oi;this.charge=0,this.threshold=e(.9,1.48),this.active={azimuth:t?e(-.24,.24):e(-H/2,H/2),distance:240+935*(1-n)+e(0,350),strength:(.22+.78*n)*e(.86,1),seed:e(1,83),age:0,flash:0,thunder:!1}}let r=this.active;if(!r)return null;let i=r.age+e,a=r.distance/343,o=r.age<a&&i>=a,s=r.strength*Math.min(1,i/.07)*Math.exp(-Math.max(0,i-.07)*5.6);return this.active=i>a&&!o?null:{...r,age:i,flash:s,thunder:o},this.active}},ci={clear:{cloud:0,fog:0,rain:0,snow:0},overcast:{cloud:1,fog:0,rain:0,snow:0},fog:{cloud:0,fog:.68,rain:0,snow:0},rain:{cloud:0,fog:0,rain:.65,snow:0},snow:{cloud:0,fog:0,rain:0,snow:.68}},li={...ci.clear,wet:0,pooling:0,lens:0,strike:null,groundSnow:0,branchSnow:0};function ui(e){let t=(t,n)=>{let r=U((e-t)/(n-t));return r*r*(3-2*r)};return{fog:.72*t(3,5.6)*(1-t(6.2,9.8))+.2*t(15,18)*(1-t(18,22)),cloud:t(11.5,14.2)*(1-t(17.4,20)),rain:.82*t(14.3,15.8)*(1-t(16.1,18.3)),snow:0}}function di(e,t,n,r){let i=t+(e-t)*Math.exp(-n/r);return Math.abs(i-t)<5e-4?t:i}var ea=class{target={...ci.clear};automatic=!1;lensEnabled=!0;current={...li};storm=new si;select(e){this.automatic=!1,this.target={...ci[e]}}set(e,t){this.automatic=!1,this.target[e]=U(t),e===`snow`&&t>0&&(this.target.rain=0),e===`rain`&&t>0&&(this.target.snow=0)}tick(e,t){this.automatic&&(this.target=ui(t));let{fog:n,rain:r,cloud:i,snow:a}=this.target,o=this.current,s=Math.max(i,.54*n,Math.min(1,1.26*Math.sqrt(r)),.94*Math.sqrt(a)),c=Math.sqrt(r),l=di(o.rain,r,e,.25),u=di(o.snow,a,e,.48),d=a>0?Math.max(0,a*e+.48*(o.snow-u)):0,f=Math.max(0,-Math.cos(t*Math.PI/12)),p=a>0?0:e*(.52+.48*f+3.8*r),m=U((l-.2)/.8);return this.current={cloud:di(o.cloud,s,e,.6),fog:di(o.fog,n,e,.3),rain:l,snow:u,groundSnow:U(o.groundSnow+d/24-p/30),branchSnow:U(o.branchSnow+d/15-p/17),lens:this.lensEnabled?di(o.lens,l,e,l>o.lens?.5:1.45):0,wet:di(o.wet,c,e,c>o.wet?1.75:8),pooling:di(o.pooling,m,e,m>o.pooling?3.2:11),strike:this.storm.tick(e,l)},this.current}},ta=[`北`,`东北`,`东`,`东南`,`南`,`西南`,`西`,`西北`],na=e=>ta[Math.round(e/45)%8];function ra(e){let t=e*(.38-.12*e);return{low:e-t,high:Math.min(1,e+t)}}function ia(e,t){if(e===0)return{x:0,z:0};let n=t*H/360;return{x:e*Math.sin(n),z:-e*Math.cos(n)}}var aa=(e,t)=>.6+.22*e+.29*t,oa=(e,t)=>1+.28*e+.19*t,sa=(e,t)=>2.2+1.1*e+2.4*t;function ca(e,t,n=0){let r=U(e),i=ia(r,t),{x:a,z:o}=i,s=r===0?0:-aa(r,n);return{x:a,z:o,flow:i,driftX:0,driftZ:0,tiltX:a*s,tiltZ:o*s}}var la=.22,ua=ca(la,90),da=class{setting=la;followsRain=!0;direction=90;force=this.setting;heading=this.direction;current=ua;lastRate=sa(0,0);elapsed=0;gust=0;get strength(){return this.setting}get speed(){return Math.hypot(this.current.flow.x,this.current.flow.z)}set strength(e){this.followsRain=!1,this.setting=U(e)}tick(e,t=0,n=0){let r=Math.max(ri(t),.85*ri(n));this.elapsed+=e,this.gust=r*ii(this.elapsed),this.followsRain&&(this.setting=la+.72*r);let i=(this.direction-this.heading+540)%360-180,a=U(i*(1-Math.exp(-e/.21)),-165*e,165*e);this.heading=(this.heading+(Math.abs(i)<.08?i:a)+360)%360;let o=this.setting;this.force=o+(this.force-o)*Math.exp(-e/.29),Math.abs(this.force-o)<5e-4&&(this.force=o);let s=this.current,c=ca(this.force,this.heading,r),l=this.elapsed,u=(.5+.5*(.52*Math.sin(.67*l+.8)+.31*Math.sin(1.43*l-1.1)+.17*Math.sin(2.73*l)))*(1-.53*r)+.53*this.gust,{low:d,high:f}=ra(this.force),p=(6+4*r)*(.68*Math.sin(.82*l)+.32*Math.sin(1.87*l+1.2));c.flow=ia(d+(f-d)*u,this.heading+p);let m=sa(r,this.gust);return c.driftX=s.driftX+(s.flow.x*this.lastRate+c.flow.x*m)*e*.5,c.driftZ=s.driftZ+(s.flow.z*this.lastRate+c.flow.z*m)*e*.5,this.lastRate=m,this.current=c,c}},eo={x:1,z:9.5,yaw:.095,pitch:.9},to=e=>(e%24+24)%24,no=(e,t,n)=>to(e+t*n*24/480);function ro(e,t,n){let r=U((n-e)/(t-e));return r*r*(3-2*r)}function io(e,t,n=li,r=ua,i=0){let a=(to(e)-6)*H/24,o=Math.sin(a),s=Math.cos(a),c=ro(-.24,.27,o),l=1-ro(.045,.49,Math.abs(o)),u=t?1-ro(-.34,-.025,o):0;return{hour:e,daylight:c,twilight:l,blood:u,sun:[s,o*.746,-o*.666],moon:[-s+.146*o,-.8*o,.586*o],child:[-s+.055*-o,-.852*o+.042*s,.519*o+.048*s],beam:ro(0,.34,Math.abs(o)),phase:u>.1?`血月`:l>.26?s>0?`晨曦`:`暮色`:o>0?`白昼`:`月夜`,night:o<0,weather:n,wind:r,gust:i}}var ao=class{weather=new ea;wind=new da;hour=10.6;speed=1;paused=!1;redMoon=!1;set(e){this.hour=to(e),this.hour>=6&&this.hour<18&&(this.redMoon=!1)}toggleBlood(){!this.redMoon&&this.hour>4.5&&this.hour<19.5&&this.set(0),this.redMoon=!this.redMoon}tick(e){this.paused||this.set(no(this.hour,e,this.speed));let t=this.weather.tick(e,this.hour),n=this.wind.tick(e,t.rain,t.snow);return io(this.hour,this.redMoon,t,n,this.wind.gust)}},{sin:X,cos:Z}=Math;function Q(e,t,n,r,i,a,o,s,c=0,l=0){let u=o>.08||s>.08?18:o>.024||s>.05?12:8,d=u-2;for(let f=0;f<=d;f++){let p=Math.PI*(f/d-.5),m=X(p),h=Z(p)*(1+m*l),g=e.pos.length/3;for(let l=0;l<u;l++){let d=H*l/u,p=.97-.08*m+.045*X(13*d+4*f),_=new O(a*h*X(d),o*m,s*h*Z(d));_.applyAxisAngle(oo,c),_.set(_.x+n,_.y+r,_.z+i);let v=e.vertex(_,q(t,p)),y=g+(l+1)%u;f&&e.quad(v-u,y-u,y,v)}}}var oo=new O(1,0,0);function so(e,t,n,r=0,a=0,o=0){let s=new i(t.finish(),n);return e.add(s),s.position.set(r,a,o),s}function co(t,n,a){let o=new r;o.name=`Hare`,t.add(o);let s=[.86,.79,.67],c=[.135,.092,.075],l=new Y,u=new Y,d=new Y,f=new Y;Q(l,a,0,.014,-.031,.147,.142,.214,.105,-.085),Q(l,q(a,1.1),0,.031,.079,.121,.139,.127,-.24),Q(l,s,0,.016,.133,.101,.103,.084,.22),Q(l,s,0,.036,-.231,.057,.063,.061,-.4);let p=so(o,l,n,0,.142);Q(u,q(a,1.12),0,.056,.053,.124,.114,.112,-.13,-.18),Q(u,s,0,.008,.099,.085,.058,.076,.13);for(let e of[-1,1]){Q(u,q(a,1.24),e*.069,.028,.082,.061,.059,.067,-.16,-.16),Q(f,s,e*.031,0,.001,.043,.037,.043),Q(d,q(a,.8),e*.077,0,.119,.033,.036,.032),Q(d,c,e*.079,0,.122,.03,.032,.031),Q(d,[.048,.033,.043],e*.082,.003,.127,.028,.028,.029),Q(d,[1.82,1.83,1.73],e*.089,.014,.151,.008,.009,.008),Q(d,[.96,.81,.68],e*.101,-.008,.144,.0035,.0035,.0035);for(let t=-1;t<=1;t++){let n=new O(e*.041,.002+t*.005,.029);f.tube([n,new O(e*.092,t*.016,.026),new O(e*(.14-.011*Math.abs(t)),t*.028-.008,.014)],[.0016,.001,25e-5],q(s,.86),4)}}Q(f,[.58,.308,.296],0,.013,.044,.017,.012,.011,0,.39),f.tube([new O(0,.006,.043),new O(0,-.009,.036)],[.0025,.0018],c,5);let m=so(p,u,n,0,.064,.122);m.name=`HareHead`;let h=so(m,d,n,0,.068),_=so(m,f,n,0,.022,.144),v=[-1,1].map(e=>{let t=new Y,r=new Y,i=new Y;return Q(t,q(a,.94),0,.078,0,.043,.112,.027,0,-.07),Q(t,[.733,.461,.423],0,.075,.018,.028,.09,.014,0,-.14),Q(r,q(a,1.06),0,-.021,.008,.075,.111,.114,.16),Q(r,q(a,1.25),0,-.112,.063,.048,.035,.098,-.02),Q(i,q(a,1.12),0,-.042,.012,.039,.073,.046,-.12),Q(i,s,0,-.102,.036,.038,.032,.056),{s:e,ear:so(m,t,n,e*.056,.137,.026),hind:so(p,r,n,e*.087,0,-.085),front:so(p,i,n,e*.056,-.008,.11)}}),y=new i(new e(.72,.91),new g({transparent:!0,depthWrite:!1,uniforms:{weight:{value:.68}},vertexShader:`varying vec2 v; void main(){
      v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 v;uniform float weight;void main(){
      gl_FragColor=vec4(.031,.019,.037,weight*(1.-smoothstep(.05,.5,length(v))));
    }`}));return y.rotation.x=-Math.PI/2,y.position.y=.013,o.add(y),{root:o,body:p,head:m,gaze:h,nose:_,sides:v,shade:y}}var lo=[`browse`,`listen`,`wash`,`sniff`,`rest`];function uo(e){let t=lo[Math.floor(e(0,lo.length))],n=e(1.6,4.6),r=e(-.24,.23),i=0,a=e(1,5),o=e(.8,4),s=1,c=1,l=0,u=0,d=0,f=0,p=0;return(m,h,g,_)=>{if(i+=m,n-=m,a-=m,o-=m,a<-.16&&(a=e(1.8,7.1)),o<-.33&&(o=e(1.3,6.7),s=e()<.5?-1:1),n<=0){let a=lo.filter(e=>e!==t);t=a[Math.floor(e(0,a.length))],c=e(.78,1.24),n=t===`wash`?e(1.45,2.7):t===`browse`?e(2.6,5.7):e(1.22,4.6),i=0,r=e(-.68,.68)}let v=1-Math.exp(-m*(h?16:6.8)),y=g!==null,b=!h&&!y,x=(e,t)=>e+(t-e)*v;l=x(l,_||Number(b&&t===`browse`)),d=x(d,Number(b&&t===`wash`)),f=x(f,Number(b&&t===`sniff`)),u=x(u,Number(!h&&(y||t===`listen`))),p=x(p,h?0:g??r*(1-.83*d));let S=i*c,C=o>=0?0:X(-o*19)*X(-o*9.5);return{nibble:l,alert:u,groom:d,sniff:f,yaw:p,twitch:C,earSide:s,blink:a>=0?1:1-.97*X(-a*19.635)**2,chew:X(S*15)*(.5+.5*X(S*4)),paw:X(S*10.7)}}}function es(e,t,n,r,i){let[a,o,s,c]=lt[r],l=W(4141+r*287),{root:u,body:d,head:f,gaze:p,nose:m,shade:h,sides:g}=co(e,t,r%2?[.565,.526,.469]:[.656,.532,.414]),_=u.position.set(a,0,o);u.scale.setScalar(r%2?.81:.91);let v=r%2?-1.18:.9,y=a,b=o,x=0,S=0,C=0,w=0,T=l(5.4,11),E=v,D=!1,O=!1,k=l(0,H),A=W(i+r*7489),j=uo(A),M=1/0,ee=1/0,te=0,ne=.32+r*.035,N=!1;function P(e,t,r=e?1.28:l(.36,.69)){for(let i of[0,.61,-.61,1.2,-1.2,1.58,-1.58]){let a=t+i,o=X(a)*r,s=Z(a)*r;if(!(Math.max(Math.abs(_.x+o),Math.abs(_.z+s))>24.38)&&!n.some(e=>{let t=U(((e.x-_.x)*o+(e.z-_.z)*s)/(r*r));return(e.x-_.x-t*o)**2+(e.z-_.z-t*s)**2<(e.r+.29)**2})){y=_.x,b=_.z,x=o,S=s,E=a,w=e?l(.33,.4):.19+.136*r,C=0,D=e,T=l()<.2?l(.16,.67):l(4,14.2);return}}T=.42}return(e,t,n,i,re)=>{let{daylight:ie,weather:ae}=re,oe=Math.max(ae.rain,ae.snow??0);oe>.28+.045*r&&(N=!0),oe<.17+.045*r&&(N=!1);let F=ie<ne||N,I=Math.hypot(_.x-s,_.z-c),L=i?1/0:Math.hypot(_.x-n.x,_.z-n.z);if(F||L>=2.75?(M=1/0,te=0):Math.hypot(n.x-M,n.z-ee)>.16?(M=n.x,ee=n.z,te=A(1.25,2.45)):te-=t,F&&(ie<=.1||!w&&I<.13)){u.visible=!1,_.set(s,K(s,c),c),O=!0,w=0,D=!1;return}if(u.visible=!0,!w){T-=t;let e=Math.hypot(_.x-a,_.z-o);O&&e<.22&&(O=!1,T=l(6,12)),F?P(!1,Math.atan2(s-_.x,c-_.z),Math.min(I,.88)):L<1.65||D&&L<2.85?(O=!1,P(!0,Math.atan2(_.x-n.x,_.z-n.z))):O?P(!1,Math.atan2(a-_.x,o-_.z),Math.min(e,.82)):T<=0&&P(!1,(e>.6?Math.atan2(a-_.x,o-_.z):v+l(-1.82,1.82))+l(-.55,.55))}let R=0,se=0;if(w){let e=Math.atan2(X(E-v),Z(E-v)),n=t*(D?14:6.7);if(v+=U(e,-n,n),Math.abs(e)<.44){C+=t;let e=U(C/w);R=4*e*(1-e),se=X(H*e),_.x=y+x*e,_.z=b+S*e,e>=1&&(w=0)}}_.y=K(_.x,_.z);let ce=(e,t)=>Math.atan((K(_.x+e,_.z+t)-K(_.x-e,_.z-t))/.36),le=X(v)*.18,ue=Z(v)*.18;u.rotation.set(-ce(le,ue),v,ce(ue,-le),`YXZ`);let de=F?1-ro(.05,.59,I):0,et=Math.atan2(n.x-_.x,n.z-_.z)-v,tt=te>0?U(Math.atan2(X(et),Z(et)),-.79,.79):null,nt=j(t,w>0,tt,de),{nibble:rt,alert:z,sniff:it,groom:B,paw:at,twitch:ot,earSide:V,chew:st}=nt,ct=X(3.1*e+k+.24*Z(2.1*e));d.position.y=.142+R*9.81*w*w/8+.0025*ct,d.rotation.x=-.21*se+.088*rt-.18*z-.075*B,f.position.y=.066-.045*rt+.019*z-.026*B,f.rotation.set(-.11+rt*(.987+.05*st)+B*(.43+.07*at)-.055*z+.03*it*st,nt.yaw+.082*it*X(e*3+k),.092*z*X(k+.76*e)+B*.139*at),p.scale.y=nt.blink,m.position.y=.022+.0038*(it+rt)*st;for(let{s:e,ear:t,hind:n,front:r}of g){let i=e===V?ot:0;t.rotation.set(-.4-.115*e-.76*R-.68*rt+.21*z+.23*i-.38*B,e*.27+.37*z*nt.yaw,-e*(.285+.11*e+.17*i-.15*z+.052*ct+.13*B)),n.rotation.x=.52*se+.33*R,r.position.set(e*(.056+.008*B),-.008+.039*B,.11+.041*B),r.rotation.x=-.58*R-.29*se-.19*rt-.34*z-B*(1.72+.35*at)}h.material.uniforms.weight.value=.72-.39*R}}function ts(e,t,n,r=0){let i=new Y,a=[1.26,.74,.21],o=[.21,.088,.043],s=[.116,.092,.139],c=[.222,.155,.206];for(let[l,[u,d,f]]of e.entries())for(let[p,m]of[0,.15,.47,.78,.91,1].entries()){let h=X(m*Math.PI),g=new O(t*(u-r),h*(n?.013:.003),d+(f-d)*m),_=n?l%2==0:l===2,v=l===e.length-1||p===0||p===5,y=!n&&l===4&&p===2?[1.2,1,.68]:q(n?v?s:c:v?o:a,_?.7:1),b=i.vertex(g,y);l&&p&&i.quad(b-7,b-1,b,b-6)}return i}var ns=[[.27,9.58,2.18,4.89],[.16,3.14,1.93,5.11],[-1.04,-4.68,1.7,4.49]],rs=[[1.29,13.12,.76,1.23],[-1.25,10.82,.82,1.43],[.93,5.7,1.04,1.61],[-1.25,1,.84,1.34],[-1.58,-6,.9,1.26]];function is(e,t,n,[i,a,o,s],c){let l=new r;l.name=n?`Bat`:`Butterfly`,e.add(l);let u=new Y,d=n?[.13,.086,.115]:[.27,.149,.048];if(n){Q(u,d,0,0,-.006,.036,.034,.087),Q(u,d,0,0,.062,.032,.033,.034);for(let e of[-1,1])Q(u,d,e*.018,.027,.058,.014,.026,.014,-.31,-.6)}else{Q(u,d,0,0,0,.006,.006,.036);for(let e of[-1,1])u.tube([new O(0,0,.029),new O(e*.014,.013,.046)],[.0014,5e-4],d,4)}so(l,u,t);let f=[-1,1].map(e=>{let r=so(l,ts(n?[[0,.038,-.098],[.044,.044,-.052],[.084,.067,-.069],[.114,.081,-.027],[.141,.096,-.045]]:[[0,.025,-.018],[.02,.039,-.04],[.035,.045,-.048],[.049,.052,-.04],[.063,.057,-.008],[.075,.054,.004],[.079,.045,.032]],e,n),t);return{s:e,inner:r,outer:n?so(r,ts([[.141,.096,-.045],[.168,.088,-.007],[.197,.073,-.02],[.22,.047,-.009],[.25,.005,-.025]],e,!0,.141),t,e*.141):null}}),p=c*2.32,m=n?1.34-c*.116:.72+.065*c;return(e,t)=>{let r=n?1-ro(.34,.69,t):ro(.38,.77,t);if(l.visible=r>0,!l.visible)return;let c=e*m+p,u=i+o*X(c),d=a+s*Z(c),h=n?3.05+.91*X(c*2+p)+.53*X(c*1.47)+11*(1-r):K(u,d)+.06+r*(.97+.36*X(c*2.37)+.13*Z(c*7));l.position.set(u,h,d);let g=n?1.82*Z(c*2+p)+.78*Z(c*1.47):.41*Z(c*2.37),_=Math.hypot(o*Z(c),s*X(c)),v=n?Math.atan2(m*m*o*s,9.81*_):.43*X(c*3.32);l.rotation.set(-Math.atan2(g,_),Math.atan2(o*Z(c),-s*X(c)),-v,`YXZ`);let y=e*(n?37:52)+p+X(c*4)*1.31,b=n?1-.88*ro(.58,.87,Z(c*1.17+p)):1;for(let{s:e,inner:t,outer:i}of f)t.rotation.z=e*(n?.1+.84*X(y)*b:1.46+r*(-.89+.78*X(y))),i&&(i.rotation.z=-e*(.14+.61*b*Z(y)))}}function as(e){let t=W(98522),n=[];for(let e=0;e<250;e++){let r=e<36?t(-4,4):t(-23.8,23.8),i=e<36?t(.5,15.8):t(-23.8,23.8);n.push(r,K(r,i)+t(.54,2.33),i)}let r=new x;r.setAttribute(`position`,new d(n,3));let i=new g({uniforms:e,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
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
      }`});return new C(r,i)}function os(e,t,n=4141){let i=new r,a=new r,o=new r;a.name=`Diurnal`,o.name=`Nocturnal`;let s=function(e){return new g({uniforms:e,side:2,vertexShader:`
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
      }`})}(e),c=lt.map((e,r)=>es(a,s,t,r,n)),l=rs.map((e,t)=>is(a,s,!1,e,t)),u=ns.map((e,t)=>is(o,s,!0,e,t)),d=as(e);d.name=`Fireflies`,i.add(a,o,d);let f=0;return{group:i,update:function(e,t,n,r){let i=U(e-f,0,.066);f=e;let s=a.visible;a.visible=t.daylight>.1,o.visible=t.daylight<.69;let p=Math.max(t.weather.snow??0,t.weather.groundSnow??0);if(d.visible=t.daylight<.85&&!r&&p<.1,a.visible||s)for(let a of c)a(e,i,n,r,t);let m=Math.max(t.weather.rain,p);if(a.visible)for(let n of l)n(e,t.daylight*(1-ro(0,.29,m)));if(o.visible)for(let n of u)n(e,Math.max(t.daylight,ro(.17,.71,m)))}}}function ss(){let e=W(95736),t=new Uint8Array(65536);function n(t){let n=Float32Array.from({length:t**2},()=>e(-1,1)),r=Array.from({length:128},(e,n)=>{let r=(n+.5)*t/128,i=Math.floor(r),a=r-i;return{a:i,b:(i+1)%t,t:a*a*(3-2*a)}});return(e,i)=>{let a=r[e],o=r[i],s=e=>n[e*t+a.a]*(1-a.t)+n[e*t+a.b]*a.t;return s(o.a)*(1-o.t)+s(o.b)*o.t}}let r=n(5),i=n(7),a=n(13),s=n(9),c=n(6),l=e=>Math.round(255*U(.5+.61*e));for(let e=0;e<128;e++)for(let n=0;n<128;n++){let o=(e*128+n)*4,u=r(n,e),d=a(n,e);t[o]=l(.82*u+.32*d),t[o+1]=l(i(n,e)),t[o+2]=l(.51*u+.67*s(n,e)+.19*d),t[o+3]=l(c(n,e))}let u=new D(t,128,128);return u.minFilter=u.magFilter=o,u.wrapS=u.wrapT=f,u.needsUpdate=!0,u}function cs(){let e=new Float32Array(64**3),t=W(34627);for(let[n,r]of[[4,.56],[8,.26],[16,.12],[32,.06]]){let i=Float32Array.from({length:n**3},()=>t()),a=Array.from({length:64},(e,t)=>{let r=t*n/64,i=Math.floor(r),a=r-i;return{a:i,b:(i+1)%n,w:a*a*(3-2*a)}}),o=0;for(let t of a)for(let s of a){let c=(t.a*n+s.a)*n,l=(t.b*n+s.a)*n,u=(t.a*n+s.b)*n,d=(t.b*n+s.b)*n;for(let n of a){let a=e=>i[e+n.a]*(1-n.w)+i[e+n.b]*n.w,f=a(c)*(1-s.w)+a(u)*s.w,p=a(l)*(1-s.w)+a(d)*s.w;e[o++]+=r*(f+(p-f)*t.w)}}}let n=Uint8Array.from(e,e=>Math.round(U(e)*255)),r=new w(n,64,64,64);return r.format=m,r.minFilter=r.magFilter=o,r.wrapS=r.wrapT=r.wrapR=f,r.needsUpdate=!0,r}function ls(e,t=160){let n=t+1,r=Float32Array.from({length:n**2},(t,n)=>e.getY(n)),i=r.slice();for(let e=1;e<t;e++)for(let r=1;r<t;r++)i[e*n+r]+=.08;let a=!0;for(;a;){a=!1;for(let e of[1,-1])for(let o=1;o<t;o++){let s=e===1?o:t-o;for(let o=1;o<t;o++){let c=e===1?o:t-o,l=s*n+c,u=Math.min(i[l-e],i[l-e*n],i[l-e*(n-1)]),d=Math.max(r[l],u);d<i[l]&&(i[l]=d,a=!0)}}}return i.map((e,t)=>e-r[t])}var us=`attribute vec4 landing;
uniform sampler2D roofDepth;
uniform mat4 roofVP;
uniform float rainTime, depthScale, rainfall, mistStrength, downpour, gust;
uniform vec2 resolution;
uniform vec3 tilt;
uniform bool section;
varying vec2 vUv;
varying float alpha;
varying float splash;
varying float phase;
varying vec2 curve;

// Integrate the horizontal wind per metre of fall. Above the crowns the
// prevailing wind dominates. Between trunks a whole swath bends together,
// then the sheltered lower layer slows it again. At h=0 the offset is zero.
vec2 flightPath(float h,vec2 shear,vec2 shelter,float depth) {
  return h*(tilt.xz+shear*(9./(9.+h))+shelter*(depth/(depth+h)));
}

void main() {
  vec3 foot=landing.xyz;
  bool inside=max(abs(foot.x),abs(foot.z))<=25.;
  vec4 terrain=groundAt(foot.xz);
  if(inside)foot.y=groundHeight(terrain);
  float seed=landing.w;
  float size=fract(seed*157.93);
  float speed=mix(6.3,10.6,size);
  vec3 map=(roofVP*vec4(foot,1.)).xyz*.5+.5;
  float blocked=max(0.,(map.z-texture2D(roofDepth,map.xy).r)*depthScale);
  // Keep the phase fixed when the wind moves the rain shadow. A branch
  // clips the path, it never resets the entire column of falling droplets.
  bool drip=blocked>1.2 && fract(seed*67.)<.19+.17*downpour;
  float top=drip ? blocked : 27.;
  if(drip)blocked=0.;
  float flight=max(0.,27.-blocked)/speed;
  float hang=.19+.106*size;
  float cycle=27./speed+hang;
  float t=fract(rainTime/cycle+seed)*cycle;
  float above=max(0.,flight-t)*speed;
  if(t>flight+hang || above+blocked>top+.001){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  // The rising pool moves only the contact point. Changing the duration of
  // the flight mid-cycle would make the falling drops jump between frames.
  if(above<.3 && blocked<.1 && inside)
    blocked=max(blocked,waterDepth(terrain)*(1.-smoothstep(.0,.3,above)));
  vec3 contact=foot+tilt*blocked;
  // Look upstream by the remaining fall time. Use a common descent speed
  // here so a whole swath bends together regardless of individual drop size.
  vec4 parcel=rainParcel(contact.xz,above);
  float pulse=rainBand(parcel);
  vec2 across=vec2(-rainLean.y,rainLean.x);
  vec2 spread=rainLean*(.19+1.63*parcel.r)+across*(1.14*parcel.g-.57);
  float floorLayer=1.-smoothstep(.4,4.,blocked);
  vec2 low=spread*(.16+.39*parcel.r+.17*terrain.b);
  vec2 shear=spread-tilt.xz;
  vec2 shelter=(low-spread)*floorLayer;
  float depth=.9+2.3*parcel.a;
  vec2 path=flightPath(above,shear,shelter,depth);
  vec3 p=contact+vec3(path.x,above,path.y);
  if(t>=flight)p.xz-=low*(t-flight)*(.64+.66*downpour+.60*gust);
  vec4 view=viewMatrix*vec4(p,1.);
  float d=-view.z;
  float reach=section ? 330. : 32.;
  if(d<.24 || d>reach || (section && max(abs(p.x), abs(p.z))>25.)){
    gl_Position=vec4(2.,2.,2.,1.);
    return;
  }
  vec4 clip=projectionMatrix*view;
  float strength=mix(.38,.78,rainfall)*mix(.53,1.,size);
  float nearFade=smoothstep(.38,1.38,d);
  float farFade=1.-smoothstep(reach*.42,reach,d);
  alpha=nearFade*farFade*strength;
  float surge=downpour*(.54+.55*pulse)+.32*gust;
  alpha*=(1.+.17*surge)*(.34+1.28*pulse)*(.96+.12*sin(.86*rainTime+parcel.g*5.));
  if(!section)alpha*=1.-.33*downpour*smoothstep(6.,24.,d);
  if(section)alpha*=.38*(1.-smoothstep(20.,27.,p.y));
  else alpha*=exp(-mistStrength*.12*d);
  vUv=vec2(position.x,position.y*2.-1.);
  phase=seed;
  splash=-1.;
  curve=vec2(1.,0.);
  if(t<flight){
    float len=mix(.079,.207,size)*mix(.74,1.27,rainfall)*(1.+.46*surge);
    len*=1.-.35*downpour*(1.-smoothstep(1.,4.,d));
    if(section)len*=1.85;
    // Sample the very same path at the head, midpoint and tail. Fit a
    // quadratic in screen space so long close streaks can arc in one quad.
    vec2 delta=flightPath(above+len,shear,shelter,depth)-path;
    vec2 bend=flightPath(above+.5*len,shear,shelter,depth)-path-.5*delta;
    vec4 trail=projectionMatrix*vec4(mat3(viewMatrix)*vec3(delta.x,len,delta.y),0.);
    vec2 tangent=(trail.xy*clip.w-clip.xy*trail.w)*resolution;
    vec2 side=vec2(-tangent.y,tangent.x)/max(length(tangent),.0001);
    float width=clamp(resolution.y*.0052/d,.80,2.35)*(.84+.26*size)*(1.+.13*surge);
    vec4 sag=projectionMatrix*vec4(mat3(viewMatrix)*vec3(bend.x,0.,bend.y),0.);
    float offset=.5*dot(side,(sag.xy-clip.xy*sag.w/clip.w)*resolution)/max(.15,clip.w+.5*trail.w+sag.w);
    float extent=width+abs(offset);
    curve=vec2(extent,offset)/width;
    clip+=trail*position.y;
    clip.xy+=side*position.x*extent*2.*clip.w/resolution;
    gl_Position=clip;
  } else {
    // Normalised age and a world-sized patch for the ballistic spray.
    splash=(t-flight)/hang;
    float radius=9.81*hang*hang/8.*(1.+.28*surge);
    vUv.y=vUv.y*.78+.48;
    view.xy+=vUv*radius;
    alpha*=min(1.,.38+rainfall)*(1.-smoothstep(.34,1.,splash))*(1.-.23*downpour);
    alpha*=1.-smoothstep(9.,17.,d);
    if(blocked>.25)alpha*=.42;
    gl_Position=projectionMatrix*view;
  }
}
`,ds=`// Shared by the floor, drop impacts and ground spray. The atlas stores
// terrain height (RG), overhead sky (B) and spill depth up to 8 cm (A).
uniform sampler2D impactMap;
uniform sampler2D exposureMap;
uniform float pooling;
float exposureAt(vec2 p){
  return texture2D(exposureMap,p/50.+.5).b;
}
vec4 groundAt(vec2 p){
  return texture2D(impactMap,p/50.+.5);
}
float groundHeight(vec4 groundSample){
  return (groundSample.r+groundSample.g/255.-.5)*8.;
}
float waterDepth(vec4 groundSample){
  float fill=pooling*mix(.89,1.,groundSample.b);
  float deficit=1.-fill;
  return .08*(groundSample.a-.018-deficit*deficit*deficit);
}
`,ec=`uniform sampler2D windMap;
uniform vec2 windVector, windTravel;
uniform vec2 rainLean, parcelMotion;

// All passes look up the same parcel of air in world coordinates. R controls
// the strength, G the crosswind, B the rain load and A the shelter depth.
vec4 parcelAt(vec2 xz) {
  return texture2D(windMap,(xz-windTravel)/64.);
}
vec4 rainParcel(vec2 contact,float height) {
  return parcelAt(contact-parcelMotion*min(height/8.5,.85));
}
float rainBand(vec4 parcel){
  return smoothstep(.05,.96,parcel.b);
}
`,tc=`uniform sampler2D eyeDepth;
uniform vec2 resolution;
uniform float blood, twilight, daylight, flash;
varying vec2 vUv;
varying float alpha;
varying float splash;
varying float phase;
varying vec2 curve;
float crown(){
  float t=splash;
  float result=0.;
  float pixel=min(.17,fwidth(vUv.x));
  for(int i=0;i<5;i++){
    float s=phase+float(i)*.618034;
    float x=(fract(s)-.5)*1.92;
    float velocity=.48+.52*fract(12.73*s);
    vec2 drop=vec2(x*t,4.*t*(velocity-t));
    vec2 diff=vUv-drop;
    diff.y*=.62;
    result+=1.-smoothstep(.012,.057+pixel,length(diff));
  }
  float puff=max(0.,1.-length(vUv*vec2(1.1,1.85)))*(.56-.44*t);
  return min(1.,result+puff);
}
void main(){
  // The forest already contains fog. Keep the drop in front of that colour
  // only where it is closer than the bark, ground, leaves or animal.
  if(gl_FragCoord.z>texture2D(eyeDepth,gl_FragCoord.xy/resolution).r) discard;
  float lateral=vUv.x*curve.x-curve.y*(1.-vUv.y*vUv.y);
  float shape=max(0.,1.-abs(lateral))*(.64-.36*vUv.y)*(1.-smoothstep(.62,1.,vUv.y));
  if(splash>=0.)shape=crown();
  vec3 night=mix(vec3(.44,.61,.84),vec3(.89,.38,.25),blood);
  vec3 color=mix(night,vec3(.75,.864,.934),daylight);
  color=mix(color,vec3(.99,.714,.53),.63*twilight);
  color+=vec3(.56,.71,.92)*flash;
  gl_FragColor=vec4(color,shape*alpha);
}
`,nc=`uniform sampler2D roofDepth;
uniform mat4 roofVP;
uniform float depthScale;
uniform float roofSpan;
varying vec3 ground;
varying float depth;

void main(){
  vec3 q=(roofVP*vec4(ground,1.)).xyz*.5+.5;
  float openSky=0.;
  // Ignore grass and small stones. A little rain still drips off the canopy.
  for(int i=0;i<21;i++){
    float theta=float(i)*2.399963;
    vec2 delta=vec2(cos(theta),sin(theta))*sqrt(float(i))*.125;
    float top=texture2D(roofDepth,q.xy+delta/roofSpan).r;
    openSky+=1.-smoothstep(.25,1.3,(q.z-top)*depthScale);
  }
  // Two channels for height so bilinear filtering preserves sub-centimetre slopes.
  float h=clamp(.5+ground.y/8.,0.,1.)*255.;
  gl_FragColor=vec4(floor(h)/255.,fract(h),.15+.85*openSky/21.,depth/.08);
}
`;function rc(e,n){let r=new O(0,1,0),s=new O(0,1,0),c=new h(-42,42,42,-42,.1,136);c.up.set(0,0,-1);let l=1024,u=new b(l,l,{depthTexture:new y(l,l),minFilter:k,magFilter:k}),f=284e3,m=W(68143),_={roofVP:{value:new p},roofDepth:{value:u.depthTexture},depthScale:{value:0},roofSpan:{value:c.right-c.left}},v=-1/0;function x(){c.position.copy(s).normalize().multiplyScalar(65),c.lookAt(0,0,0),c.updateMatrixWorld(),_.roofVP.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse),_.depthScale.value=(c.far-c.near)/s.length()}let S={minFilter:o,magFilter:o,depthBuffer:!1},C=new b(512,512,S),w=new b(256,256,S),T=new a,D=new g({uniforms:_,vertexShader:`
        attribute float basin;
        varying vec3 ground;
        varying float depth;
        void main(){
          ground=position;
          depth=basin;
          gl_Position=vec4(position.xz/25.,0.,1.);
        }`,fragmentShader:nc,side:2,depthTest:!1,depthWrite:!1}),A=new t;A.setAttribute(`position`,new d([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),A.setIndex([0,1,2,0,2,3]);let j=new g({uniforms:{...e,eyeDepth:{value:n},..._,tilt:{value:r},rainTime:{value:0}},vertexShader:ds+ec+us,fragmentShader:tc,transparent:!0,depthWrite:!1,depthTest:!1,side:2});j.forceSinglePass=!0;let M=new i(A,j);M.frustumCulled=!1;let ee=new a;ee.add(M);function te(){let e=new Float32Array(f*4);for(let t=0;t<f;t++){let n=m(-32,32),r=m(-32,32);e[t*4]=n,e[t*4+1]=Math.max(Math.abs(n),Math.abs(r))>25?K(n,r):0,e[t*4+2]=r,e[t*4+3]=m()}A.setAttribute(`landing`,new E(e,4))}return{prepare:function(t,n,a,o,l){let f=e.downpour.value,p=e.gust.value,m=e.windVector.value;if(e.parcelMotion.value.copy(m).multiplyScalar(sa(f,p)/oa(f,p)),e.rainLean.value.copy(m).multiplyScalar(-aa(m.length(),f)),!T.children.length){let e=n.geometry;e.setAttribute(`basin`,new d(ls(e.getAttribute(`position`)),1));let t=new i(e,D);t.frustumCulled=!1,T.add(t)}function h(e){x(),l(c,u),t.setRenderTarget(e),t.render(T,c),t.setRenderTarget(null)}if(e.impactMap.value||(s.set(0,1,0),h(C),e.impactMap.value=C.texture,e.exposureMap.value=C.texture,v=-1/0),e.rainfall.value<=0)return;r.set(a.tiltX,1,a.tiltZ);let g=r.distanceToSquared(s);g<1e-9||o-v<(g>.0025?.09:.22)||(v=o,s.copy(r),h(w),e.exposureMap.value=w.texture)},draw:function(t,n,r,i){A.hasAttribute(`landing`)||te();let a=e.section.value&&n.position.length()>55,o=e.downpour.value,s=142e3+142e3*o;A.instanceCount=Math.ceil(r*s*(a?.2:.62+.38*r)),j.uniforms.rainTime.value+=i*oa(o,e.gust.value);let c=t.autoClear;t.autoClear=!1,t.render(ee,n),t.autoClear=c}}}var ic=`attribute vec2 seed;
uniform vec2 resolution;
uniform float flight, snowfall, mistStrength, gust;
uniform bool section;
varying vec4 flake;
varying vec2 axis;

void main() {
  float size=seed.x*seed.x;
  float phase=6.283185*seed.y;
  float speed=.63+size*.66+.28*fract(39.83*seed.y);
  float response=1.45+.87*fract(16.33*seed.x)-.31*size;
  float force=length(windVector);
  // Integrate advection with the stand's windTravel. Changing the bearing
  // changes future travel without rotating an existing column of flakes.
  vec2 center=section ? vec2(0.) : cameraPosition.xz;
  vec2 xz=position.xz+windTravel*response;
  xz=mod(xz-center+32.,64.)-32.+center;
  float y=mod(position.y-flight*speed,31.)-2.;
  vec4 air=parcelAt(xz+vec2(.27,-.19)*y);
  float spin=phase+flight*(1.04+1.55*seed.x);
  // Nearby flakes ride one eddy, while individual tumbling adds a much
  // smaller side-to-side motion. Higher, exposed air carries larger waves.
  float eddy=(.27+.72*force)*(.65+.35*smoothstep(.1,6.,y));
  xz+=eddy*(air.rg-.5)*1.9;
  xz+=vec2(sin(spin),cos(spin*.73+phase))*(.07+.12*seed.y);
  y+=.055*sin(spin*1.42)+eddy*(air.a-.5)*.58;
  vec3 p=vec3(xz.x,y,xz.y);
  vec4 view=viewMatrix*vec4(p,1.);
  float d=-view.z;
  float border=max(abs(xz.x),abs(xz.y));
  float reach=section ? 325. : 31.;
  if(d<.18 || d>reach || (section && border>25.)){
    gl_Position=vec4(2.,2.,2.,1.);
    gl_PointSize=1.;
    return;
  }
  vec4 terrain=groundAt(xz);
  float floorY=groundHeight(terrain)+snowHeight(xz,terrain.b)+max(0.,waterDepth(terrain));
  float above=y-floorY;
  float open=snowOpenness(xz,terrain.b);
  float shelter=mix(.43+.57*open,1.,smoothstep(1.,14.,above));
  float fade=smoothstep(0.,.13,above)*(1.-smoothstep(25.,28.7,y));
  fade*=smoothstep(.25,1.05,d)*(1.-smoothstep(.37*reach,reach,d));
  if(section) fade*=.56*(1.-smoothstep(20.,25.,border))*(1.-smoothstep(19.,27.,y));
  else fade*=exp(-d*(.015+.11*mistStrength));
  float sheet=.58+.70*air.b+.22*gust;
  float tumble=.77+.23*sin(2.7*spin+.9*air.a);
  float alpha=fade*shelter*sheet*tumble*(.95+.34*snowfall);
  // Project wind and fall into this camera's tangent plane. Only fast
  // flakes pick up a short, soft directional blur.
  vec2 drift=windVector*response*(2.2+2.4*gust);
  vec3 vel=mat3(viewMatrix)*vec3(drift.x,-speed,drift.y);
  vec2 travel=vel.xy+view.xy*vel.z/d;
  float blur=smoothstep(.85,7.,length(travel));
  axis=travel/max(.001,length(travel));
  if(length(travel)<.001)axis=vec2(1.,0.);
  float diameter=(.025+.064*size)*resolution.y*projectionMatrix[1][1]*.5/d;
  if(section) diameter*=1.45;
  float nearBlur=1.-smoothstep(.48,2.1,d);
  float width=clamp(diameter,2.45,23.)*(1.+.44*nearBlur);
  alpha*=mix(.55,1.,smoothstep(.35,2.4,diameter))*(1.-.52*nearBlur);
  gl_PointSize=width*(1.+.96*blur);
  flake=vec4(alpha,blur,spin,nearBlur);
  gl_Position=projectionMatrix*view;
}
`,ac=`uniform sampler2D eyeDepth;
uniform vec2 resolution;
uniform float daylight, twilight, blood;
varying vec4 flake;
varying vec2 axis;

void main() {
  if(flake.x<.005 || gl_FragCoord.z>texture2D(eyeDepth,gl_FragCoord.xy/resolution).r) discard;
  vec2 q=(gl_PointCoord-.5)*vec2(2.,-2.);
  vec2 p=vec2(dot(q,axis),dot(q,vec2(-axis.y,axis.x)));
  p.y*=1.+.96*flake.y;
  float a=flake.z;
  // A soft, tumbling cluster with an uneven rim rather than a bright disc.
  vec2 v=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
  v.y*=1.+(.22+.18*cos(a))*(1.-flake.y);
  float r=length(v);
  float angle=atan(v.y,v.x+.0001);
  float edge=.80+.056*cos(6.*angle)+.086*sin(3.*angle+a)+.09*v.x;
  float shape=1.-smoothstep(.23-.22*flake.w,edge+.19*flake.w,r);
  shape+=.11*(1.-smoothstep(.25,1.,r));
  vec3 night=mix(vec3(.55,.72,.98),vec3(.97,.53,.49),blood);
  vec3 light=mix(night,vec3(.92,.97,1.),daylight);
  light=mix(light,vec3(1.,.8,.69),twilight*.64);
  gl_FragColor=vec4(light,min(.94,shape*flake.x));
}
`,oc=`uniform float groundSnow, branchSnow;

// The vertical canopy atlas is independent of the current wind bearing.
// Use the same relief for the ground, the rim of the plot and flake contact.
float snowOpenness(vec2 xz, float gap) {
  float outside = smoothstep(25.,29.,max(abs(xz.x),abs(xz.y)));
  return mix(smoothstep(.1,.92,gap),.65,outside);
}
float snowHeight(vec2 xz, float gap) {
  float openness=snowOpenness(xz,gap);
  float drift=texture2D(windMap,xz/11.).r;
  return .105*groundSnow*groundSnow*(.34+.66*openness)*(.68+.57*drift);
}
`;function sc(e,t){let n=122e3,r=new a,i=new x,o={value:0},s=new g({uniforms:{...e,eyeDepth:{value:t},flight:o},vertexShader:ds+ec+oc+ic,fragmentShader:ac,transparent:!0,depthTest:!1,depthWrite:!1}),c=new C(i,s);c.frustumCulled=!1,r.add(c);function l(){let e=W(77537),t=new Float32Array(n*3),r=new Float32Array(n*2);for(let i=0;i<n;i++)t[3*i]=e(-32,32),t[3*i+1]=e(0,31),t[3*i+2]=e(-32,32),r[2*i]=e(),r[2*i+1]=e();i.setAttribute(`position`,new d(t,3)),i.setAttribute(`seed`,new d(r,2))}return(t,a,s,c)=>{i.hasAttribute(`position`)||l();let u=e.section.value&&a.position.length()>55;i.setDrawRange(0,Math.ceil(n*s*(u?.32:.64+.36*s))),o.value+=c;let d=t.autoClear;t.autoClear=!1,t.render(r,a),t.autoClear=d}}function cc(e,t){let n=t.elements,{x:r,z:i}=e.flow;return{side:r*n[0]+i*n[2],up:r*n[4]+i*n[6],head:r*n[8]+i*n[10]}}var lc=4096,uc=32;function dc(e,t){return new E(new Float32Array(e*t),t).setUsage(M)}function el(){let e=new t;return e.setAttribute(`position`,new d([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),e.setIndex([0,1,2,0,2,3]),e.instanceCount=0,e}var tl=class{geometry=el();segment=dc(lc,4);trace=dc(lc,4);born=new Float64Array(lc);drying=new Float32Array(lc);time=0;next=0;used=0;constructor(){this.geometry.setAttribute(`segment`,this.segment),this.geometry.setAttribute(`trace`,this.trace)}add(e){let t=this.next;this.segment.setXYZW(t,e.fromX,e.fromY,e.x,e.y),this.born[t]=this.time,this.drying[t]=.78+2.6*Math.hypot(e.vx,e.vy);let n=Math.min(.00185,e.radius*(.214+.082*Math.sin(84*e.run+e.seed)+.056*Math.sin(197*e.run-e.seed*2.6))),r=e.opacity*U((e.radius-.0036)/.003);this.trace.setXYZ(t,e.lastWidth||n,n,r),e.lastWidth=n,this.next=(t+1)%lc,this.used=Math.min(this.used+1,lc),e.fromX=e.x,e.fromY=e.y}clear(){this.next=this.used=this.geometry.instanceCount=0}update(e,t,n){if(this.time+=e,n||t<=.005)return this.clear();let r=Math.sqrt(t),i=0;for(let e=0;e<this.used;e++){let t=1-(this.time-this.born[e])*this.drying[e];this.trace.setW(e,Math.max(0,t)*r),t>0&&(i=e+1)}this.geometry.instanceCount=i,this.segment.needsUpdate=this.trace.needsUpdate=!0}};function nl(e,t){let n=e.radius**3,r=t.radius**3,i=r/(n+r);e.x+=(t.x-e.x)*i,e.y+=(t.y-e.y)*i,e.vx+=(t.vx-e.vx)*i,e.vy+=(t.vy-e.vy)*i,e.leanX+=(t.leanX-e.leanX)*i,e.leanY+=(t.leanY-e.leanY)*i,e.stretch+=(t.stretch-e.stretch)*i,e.grip+=(t.grip-e.grip)*i,e.radius=Math.cbrt(n+r),e.opacity=Math.max(e.opacity,t.opacity),e.threshold=Math.min(e.threshold,t.threshold),e.life=Math.max(e.life-e.age,t.life-t.age,.8)+.25,e.age=.25,e.sliding||=t.sliding,r>n&&(e.seed=t.seed,e.run=t.run,e.lastWidth=t.lastWidth),e.fromX=e.x,e.fromY=e.y,t.opacity=0,t.age=t.life}var rl=class{geometry=el();tracks=new tl;bead=dc(460,4);motion=dc(460,4);profile=dc(460,3);random=W(7205);drops=Array.from({length:460},()=>this.spawn(!0));buckets=new Int16Array(1024);links=new Int16Array(460);exposure=.87;lastDensity=-1;lastAspect=0;fastest=0;constructor(){this.geometry.setAttribute(`bead`,this.bead),this.geometry.setAttribute(`motion`,this.motion),this.geometry.setAttribute(`profile`,this.profile)}spawn(e=!1){let t=this.random,n=t()<.43,r=n?t():t()<.5?t(0,.206):t(.794,1),i=n?t(0,.154):t(.125,.62),a=t()**2.45,o=t(3.5,8.5)*(1-.42*a);return{x:r,y:i,fromX:r,fromY:i,vx:0,vy:0,leanX:0,leanY:0,stretch:0,radius:.00115+.0074*a,seed:t(0,H),run:0,lastWidth:0,life:o,age:e?t(.18,o):-t(.12,.52),threshold:t()+a*.12,grip:t(.55,1.35),opacity:0,sliding:!1}}coalesce(e,t){this.buckets.fill(-1);let n=0;for(let r=0;r<this.drops.length;r++){let i=this.drops[r];if(i.opacity<=0)continue;e:for(;;){let r=i.radius*(1+i.stretch)+n,a=il(i.x-r*e),o=il(i.x+r*e),s=il(i.y-r*t),c=il(i.y+r*t);for(let n=s;n<=c;n++)for(let r=a;r<=o;r++)for(let a=this.buckets[n*uc+r];a!==-1;a=this.links[a]){let n=this.drops[a];if(n.opacity<=0)continue;let r=(i.x-n.x)/e,o=(i.y-n.y)/t,s=r*r+o*o,c=i.radius*(1+i.stretch)+n.radius*(1+n.stretch);if(!(s>c*c)&&!(s>(i.radius+n.radius)**2&&Math.sqrt(s)>al(i,r,o,s)+al(n,-r,-o,s))){nl(i,n);continue e}}break}let a=il(i.y)*uc+il(i.x);this.links[r]=this.buckets[a],this.buckets[a]=r,n=Math.max(n,i.radius*(1+i.stretch))}}tick(e,t,n,r,i,a,o){let{side:s,up:c,head:l}=cc(r,i),u=o?0:e,d=.87+.28*l+.16*a;this.exposure+=(d-this.exposure)*(1-Math.exp(-u/.65));let f=n**.74*this.exposure,p=Math.min(1,1/t),m=Math.min(1,t),h=Math.max(0,l)**2,g=Math.hypot(s,c,.87*h),_=U((g*(1+.1*a)-.44)/.56),v=_*_*(3-2*_),y=(1.14+.95*v)*g*(1+.29*a),b=Math.max(1,Math.ceil(u*Math.max(60+210*v,this.fastest*170))),x=u/b,S=u>0||f!==this.lastDensity||t!==this.lastAspect;this.lastDensity=f,this.lastAspect=t;for(let e=0;S&&e<b;e++){for(let e=0;e<this.drops.length;e++){let t=this.drops[e];if(t.age+=x,(t.age>=t.life||t.y<-.025||t.x<-.025||t.x>1.025||t.y>.64||t.y>.19&&t.x>.25&&t.x<.75)&&(t=this.drops[e]=this.spawn()),t.opacity=U(t.age*(7+25*v))*U((t.life-t.age)*2.7)*U((f-t.threshold)*6),t.opacity<=0||x===0)continue;let r=t.radius/.0073,a=y*r,o=a*(s+1.15*h*(t.x-.5)),l=a*(c+1.23*h*(t.y-.52))-.82*r*r*Math.max(.12,i.elements[5]),u=Math.hypot(o,l),d=u/(t.grip*(1.08-.16*n-.23*t.age/t.life)),g=U(.21*d+.17*a),_=1-Math.exp(-x*(1+2.2*v)/(.045+.035*r)),b=1/Math.max(u,1e-6);t.leanX+=(g*o*b-t.leanX)*_,t.leanY+=(g*l*b-t.leanY)*_,t.sliding=d>(t.sliding?.58:1)&&t.age>.035*t.grip;let S=t.sliding?U((d-.52)*.61):0,C=v*(.45+.8*Math.min(1.1,r))*(1.2-.22*t.grip),w=S*(.038+.146*Math.min(r,1.65)+C)*(.6+.4*n),T=1-Math.exp(-x*(1+1.85*v)/(.058+.07*r));t.vx+=(w*o*b-t.vx)*T,t.vy+=(w*l*b-t.vy)*T;let E=Math.hypot(t.vx,t.vy),D=.54*g+v*(.7+.75*g)+.72*Math.max(0,E-.16);t.stretch+=(D-t.stretch)*_;let O=(1-.64*v)*(.125*Math.sin(t.seed+54*t.run)+.085*Math.sin(163*t.run-t.seed*2.1));t.x+=(t.vx-O*t.vy)*x*p,t.y+=(t.vy+O*t.vx)*x*m,t.run+=x*E;let k=(t.x-t.fromX)/p,A=(t.y-t.fromY)/m;t.radius>.0036&&k*k+A*A>(t.radius*(.6+.45*v))**2&&this.tracks.add(t)}this.coalesce(p,m)}this.tracks.update(u,n,o);let C=0,w=0;for(let e of this.drops)e.opacity<=0||(w=Math.max(w,e.vx*e.vx+e.vy*e.vy),this.bead.setXYZW(C,e.x,e.y,e.radius,e.opacity),this.motion.setXYZW(C,o?0:e.vx,o?0:e.vy,e.leanX,e.leanY),this.profile.setXYZ(C,e.seed,e.run,e.stretch),C++);this.fastest=Math.sqrt(w),this.geometry.instanceCount=C,this.bead.needsUpdate=this.motion.needsUpdate=this.profile.needsUpdate=!0}},il=e=>U(Math.floor(e*uc),0,31);function al(e,t,n,r){let i=t*e.leanX+n*e.leanY,a=i*i/Math.max(1e-16,r*(e.leanX*e.leanX+e.leanY*e.leanY)),o=1+e.stretch*(i>0?1:.18);return e.radius*Math.sqrt(1+(o*o-1)*a)}var ol=`attribute vec4 tint;
uniform float time, gust;
uniform bool baking;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vTint;
varying vec3 vRest;

void main() {
  vec3 p = position;
  vRest = position;
  vNormal = normal;
  #ifdef FLOOR
    if(!baking && pooling>.001 && max(abs(p.x),abs(p.z))<=25.)
      p.y+=max(0.,waterDepth(groundAt(p.xz)));
  #endif

  if(!baking){
    #if defined(FLOOR) || defined(SECTION)
      if(groundSnow>.001){
        float lift=snowHeight(p.xz,groundAt(p.xz).b);
        #ifdef SECTION
          lift*=smoothstep(.77,1.,uv.y);
        #endif
        p.y+=lift;
      }
    #elif defined(TRUNK) || defined(DETAIL)
      p.y+=.032*branchSnow*smoothstep(.28,.84,normal.y);
    #elif defined(BOUGH)
      // Tips droop more than the rigid branch socket under the added weight.
      p.y-=branchSnow*uv.y*uv.y*min(.16,.22*tint.w);
    #endif
  }

  float force=length(windVector);
  if (tint.w>0. && force>.0001) {
    vec4 parcel=parcelAt(p.xz);
    vec2 along=windVector/force;
    along=normalize(along+vec2(-along.y,along.x)*(.62*parcel.g-.31));
    vec2 across=vec2(-along.y,along.x);
    // Move a common field of gusts through the entire stand. The broad gust
    // bends neighbouring trees together, while shorter eddies move the tips.
    vec2 q=p.xz-windTravel;
    float wave=1.55*(parcel.r-.5)+.24*sin(dot(q,vec2(-.15,.78))+.15*p.y);
    float sway=sin(1.47*time+dot(p.xz,vec2(.23,-.17))-.19*p.y);
    float load=force*(.67+.47*wave+.21*sway+gust*(.39+.09*wave));
    float twist=force*(.14+.12*gust)*sin(.93*time+p.y*.31+dot(q,vec2(.37,-.31)));
    #ifdef GRASS
      float ripple=sin(4.8*time+dot(q,vec2(2.7,1.4)));
      float bend=clamp(load+.135*force*ripple,-.12,1.18+.08*gust)*(.39+.25*smoothstep(.01,.36,tint.w));
      float c=cos(bend),s=sin(bend);
      float lean=dot(uv,along);
      p.xz+=along*(lean*(c-1.)+tint.w*s)+across*(tint.w*twist);
      p.y+=tint.w*(c-1.)-lean*s;
      float nx=dot(normal.xz,along);
      vNormal.xz+=along*(nx*(c-1.)+normal.y*s);
      vNormal.y=normal.y*c-nx*s;
    #else
      p.xz+=tint.w*(along*load+across*twist);
      p.y-=.14*tint.w*load*load;
      #ifdef NEEDLES
        float flutter=sin(dot(q,vec2(1.73,2.29))+time*3.32+p.y*1.44);
        float tip=tint.w*uv.y*force;
        p.xz+=tip*along*.092*flutter;
        p.y+=tip*(.142*flutter-.075*wave);
        vNormal.xz+=along*tip*.16*flutter;
      #endif
    #endif
  }
  vWorld = p;
  vUv = uv;
  vTint = tint.rgb;
  gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
}
`,sl=`uniform sampler2D albedo;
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
uniform float time, rainfall, flash;
uniform vec3 strikeDir;
uniform vec3 sunDir;
uniform bool baking;
uniform bool section;
uniform float texel;
varying vec2 vUv;
varying vec3 vWorld;
varying vec3 vNormal;
varying vec3 vTint;
varying vec3 vRest;

// Sample in the undeformed frame of the branch, so the cap moves with
// the needles. Different patch sizes form broken edges as the snowline grows.
vec3 settledSnow(vec3 base, vec3 n, vec3 fill, vec3 direct, float key, float lit, float detail){
  vec2 q=vRest.xz+vRest.y*vec2(.38,-.51);
  vec4 bank=texture2D(windMap,q/10.4);
  vec4 tuft=texture2D(windMap,q/1.51);
  float grain=texture2D(detailMap,q*1.17).g;
  float patchiness=.48*bank.r+.32*tuft.g+.20*tuft.b;
  float layer=branchSnow;
  float edge=.93-.85*patchiness+.45*(.24-grain);
  float shade=.88+.13*tuft.a;
  #ifdef FLOOR
    float exposure=snowOpenness(vRest.xz,groundAt(vRest.xz).b);
    float openness=.47+.63*exposure;
    float contact=clamp(vTint.r/.98,.27,1.);
    layer=groundSnow*openness*smoothstep(.58,.95,n.y)*(.75+.25*contact);
    edge-=.10;
    shade*=mix(.54,1.,contact)*(.79+.21*exposure)*(.86+.14*lit);
  #elif defined(NEEDLES)
    // The upturned tufts catch snow first. Keep seams and dark lower needles
    // visible on the folded, two-sided sprays, even at maximum load.
    float upper=smoothstep(.03,.82,n.y);
    float ridge=1.-abs(vUv.x*2.-1.);
    float tips=smoothstep(.135,.40,detail);
    float socket=smoothstep(.03,.64,vUv.y);
    // A full bough still has dark gaps between the individual sprays.
    layer*=1.-.28*branchSnow;
    layer*=.50+.14*upper+.06*ridge+.18*socket+.09*tips;
    edge=1.13-.60*patchiness-.51*tips+.10*(1.-ridge)+.42*(.25-grain);
    shade*=(.43+.19*upper+.28*tips+.12*socket)*(.74+.26*lit)*clamp(.56+.48*vTint.g,.58,1.12);
    #ifndef BOUGH
      layer*=.77;
    #endif
  #elif defined(GRASS)
    layer=groundSnow*(.23+.52*smoothstep(.18,.91,abs(n.y)));
    shade*=.83;
  #else
    layer*=smoothstep(.21,.88,n.y);
    edge+=.07;
    shade*=(.58+.42*max(n.y,0.))*(.78+.22*lit);
  #endif
  float mask=smoothstep(edge-.14,edge+.14,layer)*smoothstep(.012,.21,layer);
  float crystal=.86+.48*grain+.18*(tuft.r-.5)+.19*(bank.g-.5);
  vec3 diffuse=vec3(.81,.84,.90)*fill;
  diffuse+=direct*key*(.085+.38*lit)*(.51+.49*max(0.,dot(n,sunlight)));
  diffuse+=vec3(.44,.55,.68)*flash;
  return mix(base,shade*crystal*diffuse,mask*.94);
}

#ifdef FLOOR
// Each patch of water has a different impact time and centre. Stop the
// waves inside the cell so rings never get cut off along a grid seam.
vec2 wave(vec2 p, float t) {
  vec2 id=floor(p);
  vec3 h=fract(id.xyx*vec3(.1031,.11369,.13787));
  h+=dot(h,h.yzx+19.19);
  h=fract((h.xxy+h.yzz)*h.zyx);
  vec2 d=fract(p)-(.32+.36*h.xy);
  float r=length(d);
  float age=fract(t*(.91+.46*h.y)+h.z);
  float front=r-age*.34;
  float ripple=sin(102.*front)*exp(-abs(front)*28.);
  return d/max(r,.001)*ripple*(1.-smoothstep(.5,1.,age));
}
vec3 standingWater(vec3 under,vec3 eye,vec3 light,vec3 grain){
  if(max(abs(vWorld.x),abs(vWorld.z))>25. || pooling<.001)return under;
  vec4 basin=groundAt(vWorld.xz);
  if(basin.a<.001)return under;
  float depth=waterDepth(basin)+.006*(grain.g-.26);
  float edge=smoothstep(-.0005,.0025,depth);
  if(edge<.001)return under;
  vec2 waves=vec2(0.);
  if(rainfall>.02 && distance(cameraPosition,vWorld)<17.){
    float t=time*1.54;
    waves=wave(vWorld.xz*1.59,t)+wave(vec2(vWorld.z,-vWorld.x)*2.03+3.4,t*1.17).yx*vec2(-1.,1.);
    waves*=rainfall*exposureAt(vWorld.xz);
  }
  vec3 waterNormal=normalize(vec3(waves.x*.13,1.,waves.y*.13));
  vec3 ray=reflect(-eye,waterNormal);
  float fresnel=pow(1.-clamp(dot(eye,waterNormal),0.,1.),3.);
  // A broad, blurred return from gaps between the trees. The ground spray
  // is lit separately in the volume pass and disappears as soon as rain stops.
  vec2 canopy=vWorld.xz+ray.xz*(5./max(.42,ray.y));
  float gap=groundAt(clamp(canopy,vec2(-24.),vec2(24.))).b;
  vec3 reflected=light*(.27+.32*gap+.09*ray.y);
  float sparkle=pow(max(dot(ray,sunlight),0.),65.)*beam;
  float edgeLight=1.-smoothstep(.0,.004,depth);
  vec3 water=mix(under*vec3(.59,.74,.9),reflected,.5+.38*fresnel);
  water+=light*(.52*sparkle+.10*edgeLight+.24*length(waves));
  water+=vec3(.64,.79,1.)*flash*(.13+.44*pow(max(dot(ray,strikeDir),0.),6.));
  return mix(under,water,edge);
}
#endif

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
  float needleLight=0.;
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
      needleLight=paint.g;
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
  float stormLight=.25+.97*max(0.,dot(n,strikeDir))+.19*up;
  diffuse+=vec3(.68,.81,1.)*stormLight*flash;
  vec3 c = pigment * diffuse + vec3(.051,.083,.108)*rim*(.24+sunMask*beam)*fill;
  #ifdef FLOOR
    if(wetness>.001 || pooling>.001){
      // Rough moss breaks up the sky reflection, with more sheen on shallow slopes.
      vec3 grain=texture2D(albedo,vUv*1.73).rgb;
      float film=smoothstep(.095,.40,grain.g+.08*sin(vWorld.z*1.64))*smoothstep(.90,.99,n.y);
      float fresnel=pow(1.-clamp(dot(n,eye),0.,1.),3.);
      float glint=pow(max(0.,dot(reflect(-eye,n),sunlight)),14.);
      vec3 reflection=mix(moonLight*.6,vec3(.62,.77,.84),daylight);
      c+=reflection*wetness*film*(.034+.18*fresnel+.14*glint);
      c=standingWater(c,eye,reflection,grain);
    }
  #else
    c+=wetness*vec3(.065,.092,.118)*fill*rim*up;
  #endif
  if(max(groundSnow,branchSnow)>.001)
    c=settledSnow(c,n,fill,direct,key,sunMask,needleLight);
  c += mix(vec3(.006,.014,.031),vec3(.026,.005,.012),blood);
  gl_FragColor = vec4(c,1.);
}
`,cl=`uniform sampler2D imageMap;
uniform highp sampler3D vaporMap;
uniform float flash, strikeSeed;
uniform vec3 strikeDir;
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
uniform float snowfall;
uniform float blood;
uniform vec3 eye;
uniform bool section;
uniform float time;
uniform vec2 resolution;
uniform float downpour, gust;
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
  vec2 p=ray.xz/(high+.18)*2.1-windTravel*.023;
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
  c=cloudySky(c,cloud,high);
  float facing=max(0.,dot(ray,strikeDir));
  return c+flash*vec3(.65,.79,1.)*(.19+.84*pow(facing,6.))*(.58+.68*cloud);
}

vec3 discharge(vec2 p);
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
  float cloud=fbm(p*vec2(3.,12.)-windTravel*.012);
  vec3 sunset=vec3(.115,.083,.159)+warmSky()*(.72+cloud*.64)*exp(-radius*3.6);
  vec3 c=mix(mix(night,day,daylight),sunset,twilight);
  vec3 tint=mix(vec3(1.,.95,.79),vec3(1.,.75,.34),twilight);
  c+=tint*((.35+.31*twilight)*exp(-radius*15.)+1.-smoothstep(.046,.048,radius))*smoothstep(-.12,.065,sunDir.y);
  c=cloudySky(c,cloud,vUv.y);
  c+=flash*vec3(.62,.79,1.)*(.22+.47*cloud);
  if(flash>.01)c+=discharge(vec2((uv.x-strikeDir.x*.4)*aspect,.95*uv.y+.08));
  return c*smoothstep(-.23,.48,vUv.y);
}

// A fork follows a fixed azimuth in the storm, behind the canopy. The
// discharge lasts less than the diffuse light travelling through the clouds.
float channel(float y, float seed){
  vec2 p=vec2(y,seed);
  return .17*(noise(p*5.)-.5)+.070*(noise(p*17.)-.5)
       + .034*(noise(p*50.)-.5)+.012*(noise(p*164.)-.5);
}
vec3 discharge(vec2 p){
  float y=p.y;
  float x=p.x-.083*(y-.4);
  float line=abs(x-channel(y,strikeSeed));
  float forkY=.48+.12*fract(strikeSeed);
  float limb=x-channel(forkY,strikeSeed)+.55*(forkY-y);
  float fork=abs(limb-.56*(channel(y,strikeSeed+7.)-channel(forkY,strikeSeed+7.)));
  float width=.0016+.0016*y;
  float branch=(1.-smoothstep(forkY-.012,forkY,y))*smoothstep(forkY-.26,forkY-.1,y);
  float core=1.-smoothstep(width*.3,width,line)+branch*.71*(1.-smoothstep(.0003,.0018,fork));
  float halo=exp(-line*43.)+.55*branch*exp(-fork*86.);
  float edge=smoothstep(.025,.18,y)*(1.-smoothstep(.67,.86,y));
  return vec3(.76,.87,1.)*edge*(1.65*core+.53*halo)*flash*smoothstep(.015,.27,flash);
}

// A world-space field at two different speeds. A finer layer curls and
// lifts the larger lobes, leaving gaps between banks as they drift past.
vec2 cloudSample(vec3 p){
  vec3 drift=vec3(windTravel.x,.0,windTravel.y);
  vec3 scale=vec3(.042,.103,.043);
  vec3 uv=(p-drift)*scale;
  float curl=texture(vaporMap,uv.zxy*3.27+vec3(.0,.0,-.014)*time).r-.5;
  uv+=vec3(.12,.17,-.10)*curl;
  float cloud=texture(vaporMap,uv).r;
  float altitude=p.y-.48*sin(time*.36+p.x*.51+p.z*.62)-curl*1.75;
  float low=1.-smoothstep(.58,5.4,altitude);
  float wisps=smoothstep(.43,.645,cloud+.60*curl);
  // Sample toward the light to shade the underside of each moving lobe.
  float facing=texture(vaporMap,uv+scale*(sunlight+vec3(0.,.42,0.))*.93).r;
  float shade=.73+.27*smoothstep(-.18,.15,cloud-facing)+.15*(1.-low);
  return vec2(mistStrength*(.19+.54*mistStrength)*low*wisps*wisps,shade);
}

// Suspended spray hugs the *actual* floor. Its source is the fraction of
// falling water reaching this patch, independent of stored water or fog.
float impactSpray(vec3 p){
  if(rainfall<.015 || p.y>2.65 || max(abs(p.x),abs(p.z))>25.)return 0.;
  vec4 terrain=groundAt(p.xz);
  float above=max(0.,p.y-groundHeight(terrain)-max(0.,waterDepth(terrain)));
  if(above>.65+.3*downpour)return 0.;
  vec3 drift=p*vec3(.24,.85,.24)-vec3(windTravel.x*.31,time*.32,windTravel.y*.31);
  float churning=texture(vaporMap,drift).r;
  float band=rainBand(parcelAt(p.xz));
  float strength=rainfall*rainfall*exposureAt(p.xz-windVector*above*(1.+gust))*(.55+.90*band);
  float scale=.035+(.052+.12*churning)*rainfall+.054*downpour+.082*gust*churning;
  return strength*(1.76+.61*downpour)*exp(-above/scale)*(.33+1.27*churning)
         *(1.-smoothstep(.42,.65+.3*downpour,above));
}

vec3 haze(vec3 color,vec3 ray,float distanceToEye,float jitter) {
  float nearDist=0., farDist=min(68.,distanceToEye);
  if(section){
    // In the overview only march through the visible portion of the plot.
    vec3 safeRay=mix(vec3(-1.),vec3(1.),step(vec3(0.),ray))*max(abs(ray),vec3(1.e-6));
    vec3 a=(vec3(-25.,-2.,-25.)-eye)/safeRay;
    vec3 b=(vec3( 25., 9., 25.)-eye)/safeRay;
    vec3 lo=min(a,b), hi=max(a,b);
    nearDist=max(0.,max(lo.x,max(lo.y,lo.z)));
    farDist=min(distanceToEye,min(hi.x,min(hi.y,hi.z)));
    if(nearDist>=farDist)return color;
  }
  const int N=28;
  float ds=(farDist-nearDist)/float(N);
  vec3 origin=eye+ray*nearDist;
  vec3 start=(sunVP*vec4(origin,1.)).xyz*.5+.5;
  vec3 dUV=(sunVP*vec4(ray*ds,0.)).xyz*.5;
  float through=1., scatter=0., lowHaze=0., banks=0., bankLight=0., spray=0.;
  for(int i=0;i<N;++i){
    float k=float(i)+jitter;
    vec3 q=start+dUV*k;
    float lit=step(q.z-.0002,texture2D(lightDepth,q.xy).r);
    if(min(q.x,q.y)<=0.||max(q.x,q.y)>=1.)lit=.38;
    vec3 p=origin+ray*(k*ds);
    float vapor=(1.-smoothstep(.0,3.4,p.y))*(.55+.45*sin(dot(p.xz-windTravel,vec2(.46,.27))));
    float base=(.024+.031*vapor+.012*blood*vapor)*(1.-.66*smoothstep(4.,19.,p.y));
    float depth=smoothstep(.65,3.55,nearDist+k*ds);
    vec2 cloud=mistStrength>.001 && p.y<7. ? cloudSample(p) : vec2(0.);
    float bank=cloud.x*depth;
    float droplets=impactSpray(p);
    base+=(.018*mistStrength+.013*rainfall)*depth;
    if(snowfall>.001 && !section){
      float flurry=smoothstep(.16,.86,parcelAt(p.xz+p.y*vec2(.27,-.19)).b);
      base+=depth*snowfall*(.009+.046*snowfall*flurry*(.65+gust));
    }
    // Bands of fine airborne spray briefly swallow the more distant pines.
    // Shear the noise in the rain direction and carry it through the plot.
    if(downpour>.001 && !section){
      float height=max(0.,p.y);
      vec2 intercept=p.xz-rainLean*height;
      float curtain=rainBand(rainParcel(intercept,height));
      base+=depth*(.012*downpour+(.080*downpour+.044*gust)*curtain*curtain);
    }
    if(section){
      float border=1.-smoothstep(21.,25.,max(abs(p.x),abs(p.z)));
      base=0.;
      bank*=.63*border;
      droplets*=.38*border;
    }
    float density=base+bank+droplets;
    float absorbed=1.-exp(-density*ds);
    float w=through*absorbed/max(.00001,density);
    scatter+=w*lit*(base+.35*bank);
    lowHaze+=w*vapor*base;
    banks+=w*bank;
    bankLight+=w*bank*(cloud.y+.085*lit);
    spray+=w*droplets;
    through*=1.-absorbed;
    if(through<.009)break;
  }
  float sun=clamp(dot(ray,sunlight),0.,1.);
  vec3 day=mix(vec3(.207,.316,.399),vec3(.39,.54,.581),smoothstep(-.3,.88,sun));
  vec3 night=mix(vec3(.091,.17,.299),vec3(.365,.065,.093),blood);
  vec3 fog=mix(night,day,daylight);
  float warmth=.32+.47*max(0.,dot(ray,sunDir));
  fog=mix(fog,mix(vec3(.315,.20,.288),warmSky(),warmth),twilight);
  vec3 hazeTint=mix(mix(vec3(.135,.205,.338),vec3(.39,.12,.15),blood),vec3(.57,.655,.69),daylight);
  hazeTint=mix(hazeTint,mix(vec3(.39,.304,.361),warmSky(),warmth*.63),twilight);
  fog=mix(fog,hazeTint,mistStrength*.37);
  fog*=mix(vec3(1.),vec3(.73,.84,.93),cloudCover)*(1.-rainfall*.16);
  fog=mix(fog,vec3(.68,.77,.85),.71*snowfall*daylight*(1.-twilight));
  vec3 light=mix(mix(vec3(.232,.459,.89),vec3(1.,.154,.064),blood),vec3(1.,.9,.62),daylight);
  light=mix(light,warmSky()*1.23,twilight);
  vec3 bloom=light*scatter*(.69+2.08*pow(sun,5.))*beam;
  bloom*=mix(1.,mix(.83,.255,smoothstep(.05,.57,ray.y)),daylight);
  bloom/=1.+max(bloom.r,max(bloom.g,bloom.b))*daylight*.85;
  bloom*=1.-.66*(1.-daylight)*smoothstep(.28,.76,ray.y);
  vec3 pool=mix(vec3(.09,.14,.13),vec3(.33,.033,.016),blood)*lowHaze;
  vec3 silver=mix(mix(vec3(.31,.41,.56),vec3(.49,.22,.25),blood),vec3(.80,.875,.91),daylight);
  vec3 air=fog*max(0.,1.-through-banks-spray)+hazeTint*bankLight*(1.-.2*rainfall)+silver*spray;
  float cloudLight=.19+.42*pow(max(0.,dot(ray,strikeDir)),4.);
  air+=vec3(.68,.81,1.)*(1.-through)*flash*cloudLight;
  return color*through+air+bloom+pool;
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
      float weight=aerial+mistStrength*(.08+.2*bank)+.07*rainfall+.08*snowfall;
      c=mix(c,mist,min(.90,weight)*smoothstep(-1.3,.2,h));
    }
    if(mistStrength>.001 || rainfall>.025) c=haze(c,ray,dist,jitter);
  } else {
    bool empty=z>=.999999;
    if(empty)c=sky(ray);
    vec3 volume=haze(c,ray,dist,jitter);
    c=empty ? mix(volume,c,smoothstep(.04,.69,ray.y)*.98*(1.-.66*mistStrength)) : volume;
    if(empty && flash>.01 && dot(ray,strikeDir)>.54){
      vec3 right=normalize(cross(strikeDir,vec3(0.,1.,0.)));
      c+=discharge(vec2(dot(ray,right),ray.y))*(1.-.76*mistStrength);
    }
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
`,ll=`uniform sampler2D viewMap, filmMap;
uniform highp sampler3D vaporMap;
uniform vec2 resolution;
uniform float film, flowTime, daylight, flash, blood;
varying vec2 vUv;

// Fade the lower rim smoothly into the two side banks.
float wetEdge(vec2 uv){
  float x=abs(uv.x*2.-1.);
  float edge=smoothstep(.53,.93,x)*(1.-smoothstep(.38,.64,uv.y));
  float lower=1.-smoothstep(.023,.15+.14*x*x,uv.y);
  return edge+lower*(1.-edge);
}

void main(){
  vec3 base=texture2D(viewMap,vUv).rgb;
  float edge=wetEdge(vUv);
  if(edge<.001){
    gl_FragColor=vec4(base,1.);
    return;
  }
  float side=min(resolution.x,resolution.y);
  vec2 scale=side/resolution;
  vec3 silver=mix(mix(vec3(.32,.47,.69),vec3(.57,.28,.30),blood),vec3(.76,.87,.93),daylight);
  silver+=flash*vec3(.22,.29,.36);
  vec2 p=(vUv-.5)/scale;
  float mist=texture(vaporMap,vec3(p*.94,flowTime*.015)).r;
  float grain=texture(vaporMap,vec3(p*4.4,1.7)).r;
  float wet=film*edge*(.5+.71*mist+.29*grain);
  vec2 blur=scale*(.001+.005*wet);
  vec2 a=vec2(.94,.34)*blur, b=vec2(-.34,.94)*blur;
  vec3 soft=(texture2D(viewMap,vUv+a).rgb+texture2D(viewMap,vUv-a).rgb
            +texture2D(viewMap,vUv+b).rgb+texture2D(viewMap,vUv-b).rgb)*.25;
  vec3 color=mix(base,soft,min(.73,.61*wet));
  color=mix(color,silver,wet*(.048+.14*mist*mist));

  vec3 water=texture2D(filmMap,vUv).rgb;
  float cover=max(water.g,water.b);
  if(cover>.005){
    // Wet trails and beads refract through the same surface. Sample its
    // gradient so a trail can taper into an existing bead without an outline.
    vec2 texel=1./resolution;
    vec2 slope=vec2(
      texture2D(filmMap,vUv+vec2(texel.x,0.)).r-texture2D(filmMap,vUv-vec2(texel.x,0.)).r,
      texture2D(filmMap,vUv+vec2(0.,texel.y)).r-texture2D(filmMap,vUv-vec2(0.,texel.y)).r
    )*(.008*side);
    vec3 n=normalize(vec3(slope,1.));
    // Invert a small view of the canopy and ground inside each meniscus.
    vec2 skyUV=.5+(vUv-.5)*.56+n.xy*vec2(.48,.72);
    vec3 through=texture2D(viewMap,clamp(skyUV,.002,.998)).rgb;
    vec3 local=texture2D(viewMap,vUv+scale*n.xy*.092).rgb;
    float light=dot(through,vec3(.22,.67,.11));
    float sky=smoothstep(.44,.80,skyUV.y)*smoothstep(.09,.49,light);
    vec3 glass=mix(local,through,.54)*(.88+.34*n.y)+silver*sky*.68;
    float spec=pow(max(0.,dot(n,normalize(vec3(.27,-.56,1.)))),88.);
    glass+=silver*spec*(.32+.6*light);
    float bead=smoothstep(.05,.9,water.g);
    float ridge=smoothstep(.025,.38,n.y+.53*n.x);
    vec3 trace=mix(base,local,.80)*(.68+.42*n.y)+through*.19+silver*(.13+light)*ridge;
    color=mix(color,mix(trace,glass,bead),edge*cover*.83);
  }
  gl_FragColor=vec4(color,1.);
}
`,ul=`uniform vec2 resolution;
varying float opacity;
#ifdef TRACE
  attribute vec4 segment, trace;
  varying vec2 stroke;
#else
  attribute vec4 bead, motion;
  attribute vec3 profile;
  varying vec2 local, variation;
  varying float radius, stretch;
#endif

void main(){
  float side=min(resolution.x,resolution.y);
  vec2 uvScreen;
  #ifdef TRACE
    vec2 delta=(segment.zw-segment.xy)*resolution;
    vec2 normal=vec2(delta.y,-delta.x)/max(.0001,length(delta));
    float t=position.y*.5+.5;
    float width=mix(trace.x,trace.y,t)*side*sqrt(trace.w);
    // Thin patches evaporate earliest, leaving intermittent highlights.
    opacity=trace.z*trace.w*smoothstep(.06,.7,width);
    stroke=vec2(position.x*(width+1.),width);
    uvScreen=mix(segment.xy,segment.zw,t)+normal*stroke.x/resolution;
  #else
    radius=bead.z;
    opacity=bead.w;
    stretch=profile.z;
    float strain=length(motion.zw);
    vec2 axis=strain>.00001 ? motion.zw/strain : vec2(0.,-1.);
    vec2 across=vec2(axis.y,-axis.x);
    variation=vec2(sin(profile.x+profile.y*49.),cos(profile.x*2.51-profile.y*22.));
    local=position.xy*1.48;
    local.y*=1.+stretch*(position.y<0. ? 1. : .18);
    uvScreen=bead.xy+(across*local.x+axis*local.y)*radius*side/resolution;
  #endif
  gl_Position=vec4(uvScreen*2.-1.,0.,1.);
}
`,dl=`// Accumulate a single water surface. R stores physical thickness in units
// of .016 short sides, G and B are antialiased bead and rivulet coverage.
uniform vec2 resolution;
varying float opacity;
#ifdef TRACE
  varying vec2 stroke;
#else
  varying vec2 local, variation;
  varying float radius, stretch;
#endif

void main(){
  float side=min(resolution.x,resolution.y);
  #ifdef TRACE
    float width=stroke.y;
    float mask=1.-smoothstep(width-.6,width+.6,abs(stroke.x));
    float h=max(0.,1.-pow(abs(stroke.x)/max(.76,width),2.));
    gl_FragColor=vec4(h*opacity*.6*width/(.016*side),0.,mask*opacity,1.);
  #else
    // Spread the water along the flow while narrowing and flattening the
    // cross section. Most of the elongation occurs at the trailing edge.
    vec2 p=local;
    float breadth=inversesqrt(1.+.59*stretch);
    p.y/=1.+stretch*(p.y<0. ? 1. : .18);
    p.x=p.x/breadth+variation.x*.072*p.y*p.y;
    p.x*=1.+.21*min(1.,stretch)*smoothstep(.0,1.,-p.y);
    p*=vec2(1.+.056*variation.y,1.-.052*variation.y);
    float d2=dot(p,p)+.102*variation.x*p.x*p.y+.096*variation.y*p.y*(p.y*p.y-3.*p.x*p.x);
    float aa=clamp(fwidth(d2)*.55,.036,.96);
    float mask=1.-smoothstep(1.-aa,1.+aa,d2);
    float cap=sqrt(max(0.,1.25-d2))-.5;
    float h=max(0.,cap)*breadth*(1.+.16*min(1.,stretch)*p.y+.064*variation.x*p.x);
    gl_FragColor=vec4(h*radius*opacity/.016,mask*opacity,0.,1.);
  #endif
}
`,eu=[`bark`,`silver`,`floor`,`loam`,`bough`,`fern`];async function tu(t,n){let r=new ne({canvas:t,powerPreference:`high-performance`});r.debug.onShaderError=(e,t,n,r)=>{throw Error([e.getProgramInfoLog(t),e.getShaderInfoLog(n),e.getShaderInfoLog(r)].join(`
`))};let o=new S,s=new Map;await Promise.all(eu.map(async e=>{let t=await o.loadAsync(`./art/`+e+`.webp`);e!==`fern`&&e!==`bough`&&(t.wrapS=t.wrapT=f,t.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy())),s.set(e,t),n(s.size,eu.length)}));let c=new a,l=new _(64,1,.065,195),u=new O(.55,1.12,-1).normalize(),d=new h(-38,38,38,-38,.1,146);d.position.copy(u).multiplyScalar(72),d.lookAt(0,0,0),d.updateMatrixWorld();let m=new p().multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),v=Math.min(3072,r.capabilities.maxTextureSize),x=new b(v,v,{depthTexture:new y(v,v),minFilter:k,magFilter:k}),C=new b(1,1,{depthTexture:new y(1,1),samples:2}),w=window.matchMedia(`(prefers-reduced-motion: reduce)`),E={sunlight:{value:u},sunDir:{value:new O},moonDir:{value:new O},childDir:{value:new O},daylight:{value:1},twilight:{value:0},blood:{value:0},beam:{value:1},cloudCover:{value:0},mistStrength:{value:0},rainfall:{value:0},snowfall:{value:0},groundSnow:{value:0},branchSnow:{value:0},downpour:{value:0},gust:{value:0},windVector:{value:new T},windTravel:{value:new T},windMap:{value:ss()},rainLean:{value:new T},parcelMotion:{value:new T},wetness:{value:0},pooling:{value:0},impactMap:{value:null},exposureMap:{value:null},flash:{value:0},strikeDir:{value:new O},strikeSeed:{value:0},sunVP:{value:m},time:{value:0},lightDepth:{value:null},texel:{value:1/v},section:{value:!1},baking:{value:!1}},D=new Map,A=[],j=[];function M(e,t,n){let r=D.get(e);if(!r){let t={};s.has(e)&&(t.TEXTURED=1),e===`floor`&&(t.FLOOR=1),e===`loam`&&(t.SECTION=1),e===`bark`&&(t.TRUNK=1),e===`solid`&&(t.DETAIL=1),e===`grass`&&(t.GRASS=1),e===`bough`&&(t.BOUGH=1),(e===`bough`||e===`fern`)&&(t.NEEDLES=1),(e===`grass`||t.NEEDLES)&&(t.FOLIAGE=1),r=new g({vertexShader:ds+ec+oc+ol,fragmentShader:ds+ec+oc+sl,side:2,defines:t,uniforms:{...E,albedo:{value:s.get(e)??null},silverMap:{value:s.get(`silver`)},detailMap:{value:s.get(`floor`)}}}),D.set(e,r)}let a=new i(t,r);return a.name=e,a.matrixAutoUpdate=!1,c.add(a),n?.push(a),a}let ee=en(),te=rr(ee),N=cr(ee,te.stems),P=M(`floor`,ei([...N.obstacles,...N.shadows]));M(`bark`,N.bark),M(`solid`,N.solid);let re=ti();M(`loam`,re.soil,A),M(`bark`,re.roots,A),M(`bark`,te.bark),M(`bough`,te.bough);let ie=lr();M(`fern`,ie.fern),M(`grass`,ie.grass);let ae=ir();M(`floor`,ei([],!0),j),M(`bark`,ae.bark,j),M(`bough`,ae.bough,j);let oe=new p,F=new T,I={...E,resolution:{value:F}},L=ni(I),R=os(I,N.obstacles,Math.floor(Math.random()*2**32)),se=rc(I,C.depthTexture),ce=sc(I,C.depthTexture);c.add(L,R.group);function le(e){E.section.value=e,L.visible=!e;for(let t of A)t.visible=e;for(let t of j)t.visible=!e}function ue(e,t){le(!0),R.group.visible=!1,E.baking.value=!0,E.lightDepth.value=null,r.setRenderTarget(t),r.render(c,e),r.setRenderTarget(null),E.lightDepth.value=x.depthTexture,E.baking.value=!1,R.group.visible=!0}function de(){d.position.copy(u).multiplyScalar(72),d.lookAt(0,0,0),d.updateMatrixWorld(),m.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse),ue(d,x)}let et=new O,tt=new T,nt=-1/0;function rt(e){E.daylight.value=e.daylight,E.twilight.value=e.twilight;let{cloud:t,fog:n,rain:r,wet:i,pooling:a,strike:o}=e.weather;E.cloudCover.value=t,E.mistStrength.value=n,E.rainfall.value=r,E.snowfall.value=e.weather.snow,E.groundSnow.value=e.weather.groundSnow,E.branchSnow.value=e.weather.branchSnow,E.downpour.value=ri(r),E.gust.value=e.gust,E.wetness.value=i,E.pooling.value=a,E.flash.value=w.matches?0:o?.flash??0,o&&(E.strikeDir.value.set(Math.sin(o.azimuth),.68,-Math.cos(o.azimuth)).normalize(),E.strikeSeed.value=o.seed),E.beam.value=e.beam*(1-.91*t)*(1-.57*n),E.blood.value=e.blood,E.sunDir.value.set(...e.sun).normalize(),E.moonDir.value.set(...e.moon).normalize(),E.childDir.value.set(...e.child).normalize(),u.copy(e.night?E.moonDir.value:E.sunDir.value);let s=tt.distanceToSquared(E.windVector.value);(et.distanceToSquared(u)>.0011**2||s>.001&&E.time.value-nt>.23)&&(de(),et.copy(u),tt.copy(E.windVector.value),nt=E.time.value)}let z=new h(-1,1,1,-1,0,1),it=new e(2,2),B={value:cs()};function at(e,t){let n=new a,r=new g({uniforms:{...I,vaporMap:B,...t},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,fragmentShader:e,depthTest:!1,depthWrite:!1});return n.add(new i(it,r)),n}let ot=at(ds+ec+cl,{imageMap:{value:C.texture},eyeDepth:{value:C.depthTexture},invViewProjection:{value:oe},eye:{value:l.position}}),V=new b(1,1,{depthBuffer:!1}),st={value:0},ct={value:0},lt=new b(1,1,{depthBuffer:!1}),H=at(ll,{viewMap:{value:V.texture},filmMap:{value:lt.texture},film:st,flowTime:ct}),U=new a,W=new rl;function G(e,t){let n=new g({defines:{[t]:1},uniforms:{resolution:I.resolution},vertexShader:ul,fragmentShader:dl,blending:5,blendEquation:104,transparent:!0,depthTest:!1,depthWrite:!1}),r=new i(e,n);r.frustumCulled=!1,U.add(r)}G(W.tracks.geometry,`TRACE`),G(W.geometry,`DROPS`);function ut(){let e=t.clientWidth,n=t.clientHeight,i=Math.min(window.devicePixelRatio,1.7,Math.sqrt(245e4/(e*n)));r.setSize(Math.round(e*i),Math.round(n*i),!1),r.getDrawingBufferSize(F),C.setSize(F.x,F.y),V.setSize(F.x,F.y),lt.setSize(F.x,F.y),l.aspect=e/n,l.updateProjectionMatrix()}return t.addEventListener(`webglcontextrestored`,()=>{E.impactMap.value=E.exposureMap.value=null,de()}),ut(),{camera:l,draw:function(e,t,n,i){E.time.value=e;let{flow:a,driftX:o,driftZ:s}=i.wind;E.windVector.value.set(a.x,a.z),E.windTravel.value.set(o,s),rt(i);let{rain:u,snow:d,pooling:f,groundSnow:p}=i.weather;(u>0||!E.impactMap.value&&(f>0||d>0||p>0))&&se.prepare(r,P,i.wind,e,ue),le(n),R.update(e,i,l.position,n),r.setRenderTarget(C),r.render(c,l),oe.multiplyMatrices(l.matrixWorld,l.projectionMatrixInverse),st.value>.005&&(n||i.weather.lens<=.005)&&W.tracks.clear(),st.value=n?0:i.weather.lens;let m=st.value>.005;r.setRenderTarget(m?V:null),r.render(ot,z),u>0&&se.draw(r,l,u,t),d>0&&ce(r,l,d,t),m&&(W.tick(t,l.aspect,st.value,i.wind,l.matrixWorld,i.gust,w.matches),ct.value=w.matches?0:e,r.setRenderTarget(lt),r.render(U,z),r.setRenderTarget(null),r.render(H,z))},resize:ut,ground:P,obstacles:N.obstacles}}var nu=[`canopy`,`crickets`,`day`,`night`,`rain`,`wind`];function ru({daylight:e,blood:t,weather:n,wind:r,gust:i},a,o){let s=Math.sin(e*Math.PI/2),c=Math.cos(e*Math.PI/2),l=Math.sqrt(n.rain),u=Math.hypot(r.flow.x,r.flow.z)**1.55;return{canopy:o*(.09+.55*s)*(1-.79*l-.1*n.fog),crickets:o*c*(.82-.59*t)*(1-.93*l),rain:o*l,wind:o*u*(.51+.45*i),day:a*.7*s,night:a*(.69+.27*t)*c}}var iu=class{context;master;tracks=new Map;thunderBus;thunderClips;lastThunder;pending;enabled=!1;last=new Map;music=.51;nature=.76;current;button;constructor(e){this.button=e,e.addEventListener(`click`,()=>this.toggle()),document.addEventListener(`visibilitychange`,()=>this.muteOffScreen());for(let e of[`music`,`nature`]){let t=document.querySelector(`#`+e);t.value=String(this[e]*100),t.addEventListener(`input`,()=>{this[e]=t.valueAsNumber/100,e===`nature`&&this.thunderBus&&this.context&&this.thunderBus.gain.setTargetAtTime(this.nature,this.context.currentTime,.045)})}}async load(e){let t=await Promise.all([...nu,`thunder-close`,`thunder-distant`].map(async t=>{let n=await fetch(`./audio/`+t+`.mp3`);if(!n.ok)throw Error(`Cannot load `+t);return e.decodeAudioData(await n.arrayBuffer())}));this.thunderClips={"thunder-close":t[nu.length],"thunder-distant":t[nu.length+1]},this.thunderBus=e.createGain(),this.thunderBus.gain.value=this.nature,this.thunderBus.connect(this.master);let n=e.currentTime+.035;for(let[r,i]of nu.entries()){let a=e.createBufferSource(),o=e.createGain();o.gain.value=0,a.buffer=t[r],a.loop=!0,a.connect(o).connect(this.master),a.start(n),this.tracks.set(i,o)}this.last.clear()}thunder(e,t){if(t===this.lastThunder||!this.thunderBus||!this.thunderClips||(this.lastThunder=t,!this.enabled||document.hidden||!this.nature))return;let n=e.createBufferSource(),r=ai(t);n.buffer=this.thunderClips[r.clip],n.playbackRate.value=r.rate;let i=e.createGain();i.gain.value=r.gain,n.connect(i).connect(this.thunderBus),n.onended=()=>i.disconnect(),n.start()}muteOffScreen(){this.context&&this.master&&this.master.gain.setTargetAtTime(this.enabled&&!document.hidden?1:0,this.context.currentTime,.07)}async toggle(){if(!this.pending){this.button.textContent=`载入中`;try{this.context||(this.context=new AudioContext,this.master=this.context.createGain(),this.master.gain.value=0,this.master.connect(this.context.destination));let e=this.context;this.pending=e.resume(),await this.pending,this.tracks.size||(this.pending=this.load(e),await this.pending),this.enabled=!this.enabled,this.button.textContent=this.enabled?`声音开`:`声音关`,this.button.setAttribute(`aria-pressed`,String(this.enabled)),this.current&&this.update(this.current),this.muteOffScreen()}catch(e){this.button.textContent=`重试声音`,console.warn(`无法载入森林声音`,e)}finally{this.pending=void 0}}}update(e){if(this.current=e,!this.context||!this.tracks.size)return;e.weather.strike?.thunder&&this.thunder(this.context,e.weather.strike);let t=ru(e,this.music,this.nature);for(let[e,n]of this.tracks){let r=Math.round(t[e]*1e3)/1e3;this.last.get(e)!==r&&(this.last.set(e,r),n.gain.setTargetAtTime(r,this.context.currentTime,e===`wind`?.16:.51))}}};function au(e){let t=document.querySelector(`#wind-strength`),n=document.querySelector(`#wind-auto`),r=document.querySelector(`#wind-direction`),i=document.querySelector(`#wind-value`),a=document.querySelector(`#wind-range`),o=document.querySelector(`#wind-now`),s=document.querySelector(`#wind-heading`),c=document.querySelector(`#wind-rose`),l=document.querySelector(`#wind-arrow`);r.valueAsNumber=e.direction;let u=-1,d=-1;function f(){let n=Math.round(e.speed*100);n!==d&&(o.textContent=`当前 `+n+`%`,d=n);let r=Math.round(e.strength*100);if(r===u)return;u=r,t.valueAsNumber=r,i.textContent=r?r+`%`:`无风 0%`;let{low:s,high:c}=ra(e.strength);a.textContent=r?`范围 `+Math.round(s*100)+`–`+Math.round(c*100)+`%`:`静风`,t.setAttribute(`aria-valuetext`,i.textContent)}t.oninput=()=>{e.strength=t.valueAsNumber/100,n.setAttribute(`aria-pressed`,`false`),f()},n.onclick=()=>{e.followsRain=!e.followsRain,n.setAttribute(`aria-pressed`,String(e.followsRain))};function p(){e.direction=r.valueAsNumber,s.textContent=`向`+na(e.direction)+` `+e.direction+`°`,r.setAttribute(`aria-valuetext`,s.textContent),l.setAttribute(`transform`,`rotate(`+e.direction+` 40 40)`)}function m(e){let t=c.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,i=e.clientY-t.top-t.height/2;if(Math.hypot(n,i)<6)return;let a=function(e,t){return(Math.round(Math.atan2(e,-t)*360/H)+360)%360}(n,i),o=Math.round(a/45)*45;r.valueAsNumber=Math.abs(a-o)<=4?o%360:a,p()}return c.onpointerdown=e=>{e.button===0&&e.isPrimary&&(c.setPointerCapture(e.pointerId),m(e))},c.onpointermove=e=>{c.hasPointerCapture(e.pointerId)&&m(e)},r.oninput=p,p(),f(),f}function ou(e){let t=document.querySelector(`#weather-status`),n=document.querySelector(`#weather-auto`),r=document.querySelector(`#lens`);r.onclick=()=>{e.lensEnabled=!e.lensEnabled,r.setAttribute(`aria-pressed`,String(e.lensEnabled))};let i=[...document.querySelectorAll(`[data-weather]`)];for(let t of i)t.onclick=()=>e.select(t.dataset.weather);n.onclick=()=>{e.automatic=!e.automatic};let a=document.querySelector(`#snow-cover`),o=document.querySelector(`#snow-ground`),s=document.querySelector(`#snow-branches`),c=document.querySelector(`#wind-auto`),l=[`fog`,`rain`,`snow`].map(t=>{let n=document.querySelector(`#`+t),r=document.querySelector(`#`+t+`-value`);return n.oninput=()=>e.set(t,n.valueAsNumber/100),{name:t,slider:n,value:r}}),u=``,d=-1,f=-1,p={snow:`雪天`,rain:`雨天`,fog:`雾天`,overcast:`阴天`,clear:`晴天`};return r=>{let{cloud:m,fog:h,rain:g,snow:_}=e.target,v=g>=.005,y=_>=.005,b=h>=.005,x=y?`snow`:v?`rain`:b?`fog`:m>.5?`overcast`:`clear`,S=Math.round(r.groundSnow*100),C=Math.round(r.branchSnow*100),w=!y&&S===0&&C===0;a.hidden!==w&&(a.hidden=w),(S!==d||C!==f)&&(d=S,f=C,o.textContent=`地面 `+S+`%`,s.textContent=`松枝 `+C+`%`);let T=[x,e.automatic,Math.round(h*100),Math.round(g*100),Math.round(_*100)].join(`/`);if(T===u)return;u=T;let E=(v||y)&&b;t.textContent=E?y?`雪雾`:`雨雾`:p[x],c.textContent=y?`随雪势`:`随雨势`,c.title=`大`+(y?`雪`:`雨`)+`时自动增强风力，拖动风力滑杆切换到手动`,n.setAttribute(`aria-pressed`,String(e.automatic));for(let e of i){let t=e.dataset.weather===x||E&&e.dataset.weather===`fog`;e.setAttribute(`aria-pressed`,String(t))}for(let{name:t,slider:n,value:r}of l){let i=Math.round(e.target[t]*100);n.value=String(i),n.setAttribute(`aria-valuetext`,i+`%`),r.textContent=i+`%`}}}function su(e){let t=new ao,n=ou(t.weather),r=au(t.wind),i=new iu(document.querySelector(`#sound`)),a=document.querySelector(`#sky-panel`),o=document.querySelector(`#time-toggle`),s=document.querySelector(`#pause`),c=document.querySelector(`#blood`),l=document.querySelector(`#hour`),u=document.querySelector(`#clock`),d=document.querySelector(`#phase`),f=document.querySelector(`#rate`),p=[...document.querySelectorAll(`[data-rate]`)];function m(e){a.hidden=!e,o.setAttribute(`aria-expanded`,String(e))}function h(){s.textContent=t.paused?`继续`:`暂停`,s.title=t.paused?`继续时间流逝`:`暂停时间`,f.textContent=t.paused?`Ⅱ`:t.speed===1?``:t.speed+`×`,f.setAttribute(`aria-label`,t.paused?`时间已暂停`:t.speed+`倍速`),s.setAttribute(`aria-pressed`,String(t.paused));for(let e of p)e.setAttribute(`aria-pressed`,String(e.dataset.rate===String(t.speed)));c.setAttribute(`aria-pressed`,String(t.redMoon))}function g(){t.set(0),t.paused=!0,e(),m(!1),h()}o.onclick=()=>m(a.hidden),s.onclick=()=>{t.paused=!t.paused,h()},c.onclick=()=>{t.toggleBlood(),h()};for(let e of p)e.onclick=()=>{t.speed=Number(e.dataset.rate),t.paused=!1,h()};for(let e of document.querySelectorAll(`[data-hour]`))e.onclick=()=>{t.set(Number(e.dataset.hour)),t.redMoon=!1,h()};return document.querySelector(`#gaze`).onclick=g,l.oninput=()=>{t.set(l.valueAsNumber/60),t.paused=!0,h()},window.addEventListener(`pointerdown`,e=>{e.target instanceof Element&&!e.target.closest(`#sky-panel,.toggles`)&&m(!1)}),window.addEventListener(`keydown`,e=>{e.altKey||e.ctrlKey||e.metaKey||e.repeat||((e.code===`Escape`||e.code===`KeyH`)&&m(!1),e.code===`KeyT`&&(document.querySelector(`#hud`).hidden=!1,m(a.hidden)),e.code===`KeyM`&&i.toggle(),e.code===`KeyB`&&c.click(),e.code===`KeyG`&&g())}),h(),e=>{let a=t.tick(e);r(),n(a.weather);let o=function(e){let t=Math.floor(to(e)*60+1e-7)%1440;return String(Math.floor(t/60)).padStart(2,`0`)+`:`+String(t%60).padStart(2,`0`)}(t.hour);return u.textContent!==o&&(u.textContent=o,l.value=String(Math.floor(t.hour*60+1e-7)),l.setAttribute(`aria-valuetext`,o)),d.textContent!==a.phase&&(d.textContent=a.phase,d.classList.toggle(`red`,a.phase===`血月`)),!t.redMoon&&c.getAttribute(`aria-pressed`)===`true`&&h(),i.update(a),a}}var $=document.querySelector(`#scene`),cu=document.querySelector(`#hud`),lu=document.querySelector(`#guide`),uu=document.querySelector(`#stats`),du=document.querySelector(`#loading`),ed=[...document.querySelectorAll(`button[data-view]`)],td=document.querySelector(`#stick`),nd=document.querySelector(`#stick i`);(async function(){let{camera:e,draw:t,resize:r,ground:i,obstacles:a}=await tu($,(e,t)=>{du.textContent=e===t?`正在生成松林`:`正在载入林地  ${e} / ${t}`}),o=new cn(a),s=matchMedia(`(prefers-reduced-motion: reduce)`),c=!1,l=new Set,u=matchMedia(`(pointer:coarse)`).matches,d=new se(e,$);d.enableDamping=!0,d.dampingFactor=.12,d.minDistance=3,d.maxDistance=300,d.minPolarAngle=.02,d.maxPolarAngle=Math.PI*.5,d.maxTargetRadius=34;let f=performance.now(),p=-1,m=-1,h=0,g=0,_=0,v=0,y=new T,b=u?[`左手行走`,`右手环顾`,`轻点跳跃`]:[`WASD|行走`,`拖动环顾`,`空格|跳跃`,`Shift|快走`,`V|全景`,`T|昼夜与天气`,`M|声音`,`P|性能`,`R|复位`,`H|隐藏`],x=u?[`轻点时间调整昼夜`,`右手环顾`]:[`B|切换血月`,`T|昼夜与天气`,`M|声音`,`R|回到入口`,`H|隐藏`],S=u?[`拖动旋转`,`双指缩放与平移`]:[`拖动旋转`,`滚轮缩放`,`右键平移`,`双击地面进入`,`V|林中`,`R|复位`,`H|隐藏`];function C(){f=performance.now(),lu.classList.remove(`quiet`)}function w(){y.set(0,0),m=-1,nd.style.transform=``}function E(){l.clear(),c=!1,p=-1,w()}function D(t,n=!1){E(),o.settle(),d.enabled=t,cu.classList.toggle(`walk`,!t);let r=t?`overview`:`walk`;for(let e of ed)e.setAttribute(`aria-pressed`,String(e.dataset.view===r));if(e.fov=t?38:65,e.far=t?400:195,e.near=t?.25:.065,t){d.enableDamping=!1,d.update(),d.target.set(0,4.75,0);let t=Math.max(105,122/e.aspect);e.position.copy(d.target).addScaledVector(new O(.54,.415,.84).normalize(),t),d.update(),d.enableDamping=!0}e.updateProjectionMatrix();let i=t?S:n?x:b;lu.replaceChildren(...i.map(e=>{let[t,n]=e.split(`|`),r=document.createElement(`span`);if(n){let e=document.createElement(`kbd`);e.textContent=t,r.append(e,n)}else r.textContent=t;return r})),document.title=(t?`全景`:`林中`)+` · 银松森林`,C()}ed.forEach(e=>e.addEventListener(`click`,()=>{D(e.dataset.view===`overview`),$.focus()})),window.addEventListener(`keydown`,e=>{if(!(e.ctrlKey||e.metaKey||e.altKey)){if(e.code===`Space`){if(d.enabled||e.target!==$&&e.target!==document.body)return;e.preventDefault(),e.repeat||(c=!0)}else e.target instanceof HTMLInputElement&&e.code.startsWith(`Arrow`)||(e.code.startsWith(`Arrow`)&&e.preventDefault(),e.repeat||(l.add(e.code),e.code===`KeyV`&&D(!d.enabled),e.code===`Digit1`&&D(!1),e.code===`Digit2`&&D(!0),e.code===`KeyH`&&(cu.hidden=!cu.hidden,C()),e.code===`KeyP`&&(uu.hidden=!uu.hidden,cu.hidden=!1),e.code===`KeyR`&&(d.enabled||Object.assign(o,rn),D(d.enabled))))}}),window.addEventListener(`keyup`,e=>l.delete(e.code)),window.addEventListener(`blur`,E);let k=document.querySelector(`#jump`);k.addEventListener(`pointerdown`,e=>{e.button===0&&(e.preventDefault(),c=!0)}),k.addEventListener(`click`,e=>{e.detail===0&&(c=!0)}),$.addEventListener(`pointerdown`,e=>{if(!(d.enabled||e.button!==0)){if($.setPointerCapture(e.pointerId),u&&e.clientX<$.clientWidth*.4&&e.clientY>$.clientHeight*.53){m=e.pointerId;let t=td.getBoundingClientRect();_=t.left+t.width/2,v=t.top+t.height/2,A(e)}else p=e.pointerId,h=e.clientX,g=e.clientY}});function A(e){y.set((e.clientX-_)/32,(e.clientY-v)/32).clampLength(0,1),nd.style.transform=`translate(`+y.x*32+`px,`+y.y*32+`px)`}$.addEventListener(`pointermove`,e=>{d.enabled||(e.pointerId===m&&A(e),e.pointerId===p&&(o.yaw-=(e.clientX-h)*.004,o.pitch=U(o.pitch-(e.clientY-g)*.0034,-1.49,1.48),h=e.clientX,g=e.clientY))}),$.addEventListener(`lostpointercapture`,e=>{e.pointerId===m&&w(),e.pointerId===p&&(p=-1)}),$.addEventListener(`dblclick`,t=>{if(!d.enabled)return;let r=new n;r.setFromCamera(new T(t.clientX/$.clientWidth*2-1,1-2*t.clientY/$.clientHeight),e);let a=r.intersectObject(i)[0];a&&(o.x=a.point.x,o.z=a.point.z,o.yaw=Math.atan2(o.x,o.z),o.pitch=-.04,D(!1))}),window.addEventListener(`resize`,()=>{r(),d.enabled&&D(!0)});let j=new O;function M(){d.update();let t=e.position;if(Math.max(Math.abs(t.x),Math.abs(t.z))<26&&t.y<2.2){j.copy(t).sub(d.target).normalize();let e=(e,t)=>Math.abs(t)<1e-6?1/0:(Math.sign(t)*26-e)/t,n=Math.min(e(t.x,j.x),e(t.z,j.z),j.y>0?(2.2-t.y)/j.y:1/0);t.addScaledVector(j,n)}}let ee=(e,t)=>Number(l.has(e))-Number(l.has(t));function te(t){o.yaw+=ee(`ArrowLeft`,`ArrowRight`)*t*1.6,o.pitch=U(o.pitch+ee(`ArrowUp`,`ArrowDown`)*t*1.34,-1.49,1.48);let n=ee(`KeyW`,`KeyS`)-y.y,r=ee(`KeyD`,`KeyA`)+y.x,i=(l.has(`ShiftLeft`)||l.has(`ShiftRight`)?5.3:2.65)/Math.max(1,Math.hypot(n,r)),a=Math.cos(o.yaw),u=Math.sin(o.yaw);o.step(t,(r*a-n*u)*i,(-n*a-r*u)*i,c),c=!1,e.position.set(o.x,o.eyeHeight(s.matches),o.z),e.rotation.set(o.pitch,o.yaw,0,`YXZ`)}let ne=su(()=>{Object.assign(o,eo),D(!1,!0),$.focus()});D(!1);let N=performance.now(),P=N,re=0;function ie(n){let r=Math.max(0,Math.min(.066,(n-N)/1e3));if(N=n,d.enabled?M():te(r),t(n*.001,r,d.enabled,ne(r)),re++,n-P>=1e3){if(!uu.hidden){let t=Math.round(1e3*re/(n-P)),r=e.position.toArray().map(e=>e.toFixed(1)).join(`  `);uu.value=t+` FPS    `+$.width+` × `+$.height+`
XYZ   `+r+` m`}P=n,re=0}n-f>8500&&lu.classList.add(`quiet`),requestAnimationFrame(ie)}ie(N),du.hidden=!0,cu.hidden=!1})().catch(e=>{console.error(e),du.textContent=`请检查网络和浏览器的 WebGL 2 支持，然后刷新重试。`});