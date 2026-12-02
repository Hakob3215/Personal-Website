(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const h of u.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();var qf={exports:{}},Ao={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vg;function Ey(){if(vg)return Ao;vg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var h=null;if(u!==void 0&&(h=""+u),l.key!==void 0&&(h=""+l.key),"key"in l){u={};for(var d in l)d!=="key"&&(u[d]=l[d])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:u}}return Ao.Fragment=t,Ao.jsx=i,Ao.jsxs=i,Ao}var xg;function Ty(){return xg||(xg=1,qf.exports=Ey()),qf.exports}var Ht=Ty(),Yf={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yg;function by(){if(yg)return oe;yg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),m=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),x=Symbol.iterator;function M(P){return P===null||typeof P!="object"?null:(P=x&&P[x]||P["@@iterator"],typeof P=="function"?P:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,y={};function g(P,K,_t){this.props=P,this.context=K,this.refs=y,this.updater=_t||E}g.prototype.isReactComponent={},g.prototype.setState=function(P,K){if(typeof P!="object"&&typeof P!="function"&&P!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,P,K,"setState")},g.prototype.forceUpdate=function(P){this.updater.enqueueForceUpdate(this,P,"forceUpdate")};function O(){}O.prototype=g.prototype;function U(P,K,_t){this.props=P,this.context=K,this.refs=y,this.updater=_t||E}var R=U.prototype=new O;R.constructor=U,A(R,g.prototype),R.isPureReactComponent=!0;var q=Array.isArray;function B(){}var I={H:null,A:null,T:null,S:null},H=Object.prototype.hasOwnProperty;function C(P,K,_t){var k=_t.ref;return{$$typeof:o,type:P,key:K,ref:k!==void 0?k:null,props:_t}}function b(P,K){return C(P.type,K,P.props)}function z(P){return typeof P=="object"&&P!==null&&P.$$typeof===o}function F(P){var K={"=":"=0",":":"=2"};return"$"+P.replace(/[=:]/g,function(_t){return K[_t]})}var W=/\/+/g;function Z(P,K){return typeof P=="object"&&P!==null&&P.key!=null?F(""+P.key):K.toString(36)}function nt(P){switch(P.status){case"fulfilled":return P.value;case"rejected":throw P.reason;default:switch(typeof P.status=="string"?P.then(B,B):(P.status="pending",P.then(function(K){P.status==="pending"&&(P.status="fulfilled",P.value=K)},function(K){P.status==="pending"&&(P.status="rejected",P.reason=K)})),P.status){case"fulfilled":return P.value;case"rejected":throw P.reason}}throw P}function D(P,K,_t,k,ot){var pt=typeof P;(pt==="undefined"||pt==="boolean")&&(P=null);var ft=!1;if(P===null)ft=!0;else switch(pt){case"bigint":case"string":case"number":ft=!0;break;case"object":switch(P.$$typeof){case o:case t:ft=!0;break;case v:return ft=P._init,D(ft(P._payload),K,_t,k,ot)}}if(ft)return ot=ot(P),ft=k===""?"."+Z(P,0):k,q(ot)?(_t="",ft!=null&&(_t=ft.replace(W,"$&/")+"/"),D(ot,K,_t,"",function(Bt){return Bt})):ot!=null&&(z(ot)&&(ot=b(ot,_t+(ot.key==null||P&&P.key===ot.key?"":(""+ot.key).replace(W,"$&/")+"/")+ft)),K.push(ot)),1;ft=0;var At=k===""?".":k+":";if(q(P))for(var Rt=0;Rt<P.length;Rt++)k=P[Rt],pt=At+Z(k,Rt),ft+=D(k,K,_t,pt,ot);else if(Rt=M(P),typeof Rt=="function")for(P=Rt.call(P),Rt=0;!(k=P.next()).done;)k=k.value,pt=At+Z(k,Rt++),ft+=D(k,K,_t,pt,ot);else if(pt==="object"){if(typeof P.then=="function")return D(nt(P),K,_t,k,ot);throw K=String(P),Error("Objects are not valid as a React child (found: "+(K==="[object Object]"?"object with keys {"+Object.keys(P).join(", ")+"}":K)+"). If you meant to render a collection of children, use an array instead.")}return ft}function V(P,K,_t){if(P==null)return P;var k=[],ot=0;return D(P,k,"","",function(pt){return K.call(_t,pt,ot++)}),k}function X(P){if(P._status===-1){var K=P._result;K=K(),K.then(function(_t){(P._status===0||P._status===-1)&&(P._status=1,P._result=_t)},function(_t){(P._status===0||P._status===-1)&&(P._status=2,P._result=_t)}),P._status===-1&&(P._status=0,P._result=K)}if(P._status===1)return P._result.default;throw P._result}var gt=typeof reportError=="function"?reportError:function(P){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var K=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof P=="object"&&P!==null&&typeof P.message=="string"?String(P.message):String(P),error:P});if(!window.dispatchEvent(K))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",P);return}console.error(P)},mt={map:V,forEach:function(P,K,_t){V(P,function(){K.apply(this,arguments)},_t)},count:function(P){var K=0;return V(P,function(){K++}),K},toArray:function(P){return V(P,function(K){return K})||[]},only:function(P){if(!z(P))throw Error("React.Children.only expected to receive a single React element child.");return P}};return oe.Activity=_,oe.Children=mt,oe.Component=g,oe.Fragment=i,oe.Profiler=l,oe.PureComponent=U,oe.StrictMode=s,oe.Suspense=m,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,oe.__COMPILER_RUNTIME={__proto__:null,c:function(P){return I.H.useMemoCache(P)}},oe.cache=function(P){return function(){return P.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(P,K,_t){if(P==null)throw Error("The argument must be a React element, but you passed "+P+".");var k=A({},P.props),ot=P.key;if(K!=null)for(pt in K.key!==void 0&&(ot=""+K.key),K)!H.call(K,pt)||pt==="key"||pt==="__self"||pt==="__source"||pt==="ref"&&K.ref===void 0||(k[pt]=K[pt]);var pt=arguments.length-2;if(pt===1)k.children=_t;else if(1<pt){for(var ft=Array(pt),At=0;At<pt;At++)ft[At]=arguments[At+2];k.children=ft}return C(P.type,ot,k)},oe.createContext=function(P){return P={$$typeof:h,_currentValue:P,_currentValue2:P,_threadCount:0,Provider:null,Consumer:null},P.Provider=P,P.Consumer={$$typeof:u,_context:P},P},oe.createElement=function(P,K,_t){var k,ot={},pt=null;if(K!=null)for(k in K.key!==void 0&&(pt=""+K.key),K)H.call(K,k)&&k!=="key"&&k!=="__self"&&k!=="__source"&&(ot[k]=K[k]);var ft=arguments.length-2;if(ft===1)ot.children=_t;else if(1<ft){for(var At=Array(ft),Rt=0;Rt<ft;Rt++)At[Rt]=arguments[Rt+2];ot.children=At}if(P&&P.defaultProps)for(k in ft=P.defaultProps,ft)ot[k]===void 0&&(ot[k]=ft[k]);return C(P,pt,ot)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(P){return{$$typeof:d,render:P}},oe.isValidElement=z,oe.lazy=function(P){return{$$typeof:v,_payload:{_status:-1,_result:P},_init:X}},oe.memo=function(P,K){return{$$typeof:p,type:P,compare:K===void 0?null:K}},oe.startTransition=function(P){var K=I.T,_t={};I.T=_t;try{var k=P(),ot=I.S;ot!==null&&ot(_t,k),typeof k=="object"&&k!==null&&typeof k.then=="function"&&k.then(B,gt)}catch(pt){gt(pt)}finally{K!==null&&_t.types!==null&&(K.types=_t.types),I.T=K}},oe.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},oe.use=function(P){return I.H.use(P)},oe.useActionState=function(P,K,_t){return I.H.useActionState(P,K,_t)},oe.useCallback=function(P,K){return I.H.useCallback(P,K)},oe.useContext=function(P){return I.H.useContext(P)},oe.useDebugValue=function(){},oe.useDeferredValue=function(P,K){return I.H.useDeferredValue(P,K)},oe.useEffect=function(P,K){return I.H.useEffect(P,K)},oe.useEffectEvent=function(P){return I.H.useEffectEvent(P)},oe.useId=function(){return I.H.useId()},oe.useImperativeHandle=function(P,K,_t){return I.H.useImperativeHandle(P,K,_t)},oe.useInsertionEffect=function(P,K){return I.H.useInsertionEffect(P,K)},oe.useLayoutEffect=function(P,K){return I.H.useLayoutEffect(P,K)},oe.useMemo=function(P,K){return I.H.useMemo(P,K)},oe.useOptimistic=function(P,K){return I.H.useOptimistic(P,K)},oe.useReducer=function(P,K,_t){return I.H.useReducer(P,K,_t)},oe.useRef=function(P){return I.H.useRef(P)},oe.useState=function(P){return I.H.useState(P)},oe.useSyncExternalStore=function(P,K,_t){return I.H.useSyncExternalStore(P,K,_t)},oe.useTransition=function(){return I.H.useTransition()},oe.version="19.2.0",oe}var Sg;function _d(){return Sg||(Sg=1,Yf.exports=by()),Yf.exports}var Tn=_d(),jf={exports:{}},Ro={},Zf={exports:{}},Kf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mg;function Ay(){return Mg||(Mg=1,(function(o){function t(D,V){var X=D.length;D.push(V);t:for(;0<X;){var gt=X-1>>>1,mt=D[gt];if(0<l(mt,V))D[gt]=V,D[X]=mt,X=gt;else break t}}function i(D){return D.length===0?null:D[0]}function s(D){if(D.length===0)return null;var V=D[0],X=D.pop();if(X!==V){D[0]=X;t:for(var gt=0,mt=D.length,P=mt>>>1;gt<P;){var K=2*(gt+1)-1,_t=D[K],k=K+1,ot=D[k];if(0>l(_t,X))k<mt&&0>l(ot,_t)?(D[gt]=ot,D[k]=X,gt=k):(D[gt]=_t,D[K]=X,gt=K);else if(k<mt&&0>l(ot,X))D[gt]=ot,D[k]=X,gt=k;else break t}}return V}function l(D,V){var X=D.sortIndex-V.sortIndex;return X!==0?X:D.id-V.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var m=[],p=[],v=1,_=null,x=3,M=!1,E=!1,A=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,O=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function R(D){for(var V=i(p);V!==null;){if(V.callback===null)s(p);else if(V.startTime<=D)s(p),V.sortIndex=V.expirationTime,t(m,V);else break;V=i(p)}}function q(D){if(A=!1,R(D),!E)if(i(m)!==null)E=!0,B||(B=!0,F());else{var V=i(p);V!==null&&nt(q,V.startTime-D)}}var B=!1,I=-1,H=5,C=-1;function b(){return y?!0:!(o.unstable_now()-C<H)}function z(){if(y=!1,B){var D=o.unstable_now();C=D;var V=!0;try{t:{E=!1,A&&(A=!1,O(I),I=-1),M=!0;var X=x;try{e:{for(R(D),_=i(m);_!==null&&!(_.expirationTime>D&&b());){var gt=_.callback;if(typeof gt=="function"){_.callback=null,x=_.priorityLevel;var mt=gt(_.expirationTime<=D);if(D=o.unstable_now(),typeof mt=="function"){_.callback=mt,R(D),V=!0;break e}_===i(m)&&s(m),R(D)}else s(m);_=i(m)}if(_!==null)V=!0;else{var P=i(p);P!==null&&nt(q,P.startTime-D),V=!1}}break t}finally{_=null,x=X,M=!1}V=void 0}}finally{V?F():B=!1}}}var F;if(typeof U=="function")F=function(){U(z)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,Z=W.port2;W.port1.onmessage=z,F=function(){Z.postMessage(null)}}else F=function(){g(z,0)};function nt(D,V){I=g(function(){D(o.unstable_now())},V)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(D){D.callback=null},o.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<D?Math.floor(1e3/D):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(D){switch(x){case 1:case 2:case 3:var V=3;break;default:V=x}var X=x;x=V;try{return D()}finally{x=X}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(D,V){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var X=x;x=D;try{return V()}finally{x=X}},o.unstable_scheduleCallback=function(D,V,X){var gt=o.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?gt+X:gt):X=gt,D){case 1:var mt=-1;break;case 2:mt=250;break;case 5:mt=1073741823;break;case 4:mt=1e4;break;default:mt=5e3}return mt=X+mt,D={id:v++,callback:V,priorityLevel:D,startTime:X,expirationTime:mt,sortIndex:-1},X>gt?(D.sortIndex=X,t(p,D),i(m)===null&&D===i(p)&&(A?(O(I),I=-1):A=!0,nt(q,X-gt))):(D.sortIndex=mt,t(m,D),E||M||(E=!0,B||(B=!0,F()))),D},o.unstable_shouldYield=b,o.unstable_wrapCallback=function(D){var V=x;return function(){var X=x;x=V;try{return D.apply(this,arguments)}finally{x=X}}}})(Kf)),Kf}var Eg;function Ry(){return Eg||(Eg=1,Zf.exports=Ay()),Zf.exports}var Qf={exports:{}},Rn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tg;function wy(){if(Tg)return Rn;Tg=1;var o=_d();function t(m){var p="https://react.dev/errors/"+m;if(1<arguments.length){p+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)p+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+m+"; visit "+p+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function u(m,p,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:m,containerInfo:p,implementation:v}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(m,p){if(m==="font")return"";if(typeof p=="string")return p==="use-credentials"?p:""}return Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Rn.createPortal=function(m,p){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!p||p.nodeType!==1&&p.nodeType!==9&&p.nodeType!==11)throw Error(t(299));return u(m,p,null,v)},Rn.flushSync=function(m){var p=h.T,v=s.p;try{if(h.T=null,s.p=2,m)return m()}finally{h.T=p,s.p=v,s.d.f()}},Rn.preconnect=function(m,p){typeof m=="string"&&(p?(p=p.crossOrigin,p=typeof p=="string"?p==="use-credentials"?p:"":void 0):p=null,s.d.C(m,p))},Rn.prefetchDNS=function(m){typeof m=="string"&&s.d.D(m)},Rn.preinit=function(m,p){if(typeof m=="string"&&p&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin),x=typeof p.integrity=="string"?p.integrity:void 0,M=typeof p.fetchPriority=="string"?p.fetchPriority:void 0;v==="style"?s.d.S(m,typeof p.precedence=="string"?p.precedence:void 0,{crossOrigin:_,integrity:x,fetchPriority:M}):v==="script"&&s.d.X(m,{crossOrigin:_,integrity:x,fetchPriority:M,nonce:typeof p.nonce=="string"?p.nonce:void 0})}},Rn.preinitModule=function(m,p){if(typeof m=="string")if(typeof p=="object"&&p!==null){if(p.as==null||p.as==="script"){var v=d(p.as,p.crossOrigin);s.d.M(m,{crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0})}}else p==null&&s.d.M(m)},Rn.preload=function(m,p){if(typeof m=="string"&&typeof p=="object"&&p!==null&&typeof p.as=="string"){var v=p.as,_=d(v,p.crossOrigin);s.d.L(m,v,{crossOrigin:_,integrity:typeof p.integrity=="string"?p.integrity:void 0,nonce:typeof p.nonce=="string"?p.nonce:void 0,type:typeof p.type=="string"?p.type:void 0,fetchPriority:typeof p.fetchPriority=="string"?p.fetchPriority:void 0,referrerPolicy:typeof p.referrerPolicy=="string"?p.referrerPolicy:void 0,imageSrcSet:typeof p.imageSrcSet=="string"?p.imageSrcSet:void 0,imageSizes:typeof p.imageSizes=="string"?p.imageSizes:void 0,media:typeof p.media=="string"?p.media:void 0})}},Rn.preloadModule=function(m,p){if(typeof m=="string")if(p){var v=d(p.as,p.crossOrigin);s.d.m(m,{as:typeof p.as=="string"&&p.as!=="script"?p.as:void 0,crossOrigin:v,integrity:typeof p.integrity=="string"?p.integrity:void 0})}else s.d.m(m)},Rn.requestFormReset=function(m){s.d.r(m)},Rn.unstable_batchedUpdates=function(m,p){return m(p)},Rn.useFormState=function(m,p,v){return h.H.useFormState(m,p,v)},Rn.useFormStatus=function(){return h.H.useHostTransitionStatus()},Rn.version="19.2.0",Rn}var bg;function Cy(){if(bg)return Qf.exports;bg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Qf.exports=wy(),Qf.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ag;function Dy(){if(Ag)return Ro;Ag=1;var o=Ry(),t=_d(),i=Cy();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function m(e){if(u(e)!==e)throw Error(s(188))}function p(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return m(c),e;if(f===r)return m(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var S=!1,w=c.child;w;){if(w===a){S=!0,a=c,r=f;break}if(w===r){S=!0,r=c,a=f;break}w=w.sibling}if(!S){for(w=f.child;w;){if(w===a){S=!0,a=f,r=c;break}if(w===r){S=!0,r=f,a=c;break}w=w.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}var _=Object.assign,x=Symbol.for("react.element"),M=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),O=Symbol.for("react.consumer"),U=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),B=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),H=Symbol.for("react.lazy"),C=Symbol.for("react.activity"),b=Symbol.for("react.memo_cache_sentinel"),z=Symbol.iterator;function F(e){return e===null||typeof e!="object"?null:(e=z&&e[z]||e["@@iterator"],typeof e=="function"?e:null)}var W=Symbol.for("react.client.reference");function Z(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===W?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case A:return"Fragment";case g:return"Profiler";case y:return"StrictMode";case q:return"Suspense";case B:return"SuspenseList";case C:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case U:return e.displayName||"Context";case O:return(e._context.displayName||"Context")+".Consumer";case R:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case I:return n=e.displayName||null,n!==null?n:Z(e.type)||"Memo";case H:n=e._payload,e=e._init;try{return Z(e(n))}catch{}}return null}var nt=Array.isArray,D=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,V=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,X={pending:!1,data:null,method:null,action:null},gt=[],mt=-1;function P(e){return{current:e}}function K(e){0>mt||(e.current=gt[mt],gt[mt]=null,mt--)}function _t(e,n){mt++,gt[mt]=e.current,e.current=n}var k=P(null),ot=P(null),pt=P(null),ft=P(null);function At(e,n){switch(_t(pt,n),_t(ot,e),_t(k,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?G0(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=G0(n),e=V0(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}K(k),_t(k,e)}function Rt(){K(k),K(ot),K(pt)}function Bt(e){e.memoizedState!==null&&_t(ft,e);var n=k.current,a=V0(n,e.type);n!==a&&(_t(ot,e),_t(k,a))}function re(e){ot.current===e&&(K(k),K(ot)),ft.current===e&&(K(ft),Mo._currentValue=X)}var ie,Le;function Q(e){if(ie===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);ie=n&&n[1]||"",Le=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ie+e+Le}var Ne=!1;function te(e,n){if(!e||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Mt=function(){throw Error()};if(Object.defineProperty(Mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Mt,[])}catch(dt){var lt=dt}Reflect.construct(e,[],Mt)}else{try{Mt.call()}catch(dt){lt=dt}e.call(Mt.prototype)}}else{try{throw Error()}catch(dt){lt=dt}(Mt=e())&&typeof Mt.catch=="function"&&Mt.catch(function(){})}}catch(dt){if(dt&&lt&&typeof dt.stack=="string")return[dt.stack,lt.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),S=f[0],w=f[1];if(S&&w){var G=S.split(`
`),rt=w.split(`
`);for(c=r=0;r<G.length&&!G[r].includes("DetermineComponentFrameRoot");)r++;for(;c<rt.length&&!rt[c].includes("DetermineComponentFrameRoot");)c++;if(r===G.length||c===rt.length)for(r=G.length-1,c=rt.length-1;1<=r&&0<=c&&G[r]!==rt[c];)c--;for(;1<=r&&0<=c;r--,c--)if(G[r]!==rt[c]){if(r!==1||c!==1)do if(r--,c--,0>c||G[r]!==rt[c]){var yt=`
`+G[r].replace(" at new "," at ");return e.displayName&&yt.includes("<anonymous>")&&(yt=yt.replace("<anonymous>",e.displayName)),yt}while(1<=r&&0<=c);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Q(a):""}function ee(e,n){switch(e.tag){case 26:case 27:case 5:return Q(e.type);case 16:return Q("Lazy");case 13:return e.child!==n&&n!==null?Q("Suspense Fallback"):Q("Suspense");case 19:return Q("SuspenseList");case 0:case 15:return te(e.type,!1);case 11:return te(e.type.render,!1);case 1:return te(e.type,!0);case 31:return Q("Activity");default:return""}}function Ct(e){try{var n="",a=null;do n+=ee(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var Me=Object.prototype.hasOwnProperty,Yt=o.unstable_scheduleCallback,N=o.unstable_cancelCallback,T=o.unstable_shouldYield,j=o.unstable_requestPaint,at=o.unstable_now,vt=o.unstable_getCurrentPriorityLevel,ht=o.unstable_ImmediatePriority,Pt=o.unstable_UserBlockingPriority,wt=o.unstable_NormalPriority,Ft=o.unstable_LowPriority,_e=o.unstable_IdlePriority,bt=o.log,Gt=o.unstable_setDisableYieldValue,Qt=null,Zt=null;function It(e){if(typeof bt=="function"&&Gt(e),Zt&&typeof Zt.setStrictMode=="function")try{Zt.setStrictMode(Qt,e)}catch{}}var ne=Math.clz32?Math.clz32:J,ce=Math.log,Ie=Math.LN2;function J(e){return e>>>=0,e===0?32:31-(ce(e)/Ie|0)|0}var Dt=256,xt=262144,Et=4194304;function Ut(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Ot(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,f=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var w=r&134217727;return w!==0?(r=w&~f,r!==0?c=Ut(r):(S&=w,S!==0?c=Ut(S):a||(a=w&~e,a!==0&&(c=Ut(a))))):(w=r&~f,w!==0?c=Ut(w):S!==0?c=Ut(S):a||(a=r&~e,a!==0&&(c=Ut(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function ae(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function je(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function ln(){var e=Et;return Et<<=1,(Et&62914560)===0&&(Et=4194304),e}function Ae(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function _n(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function mi(e,n,a,r,c,f){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var w=e.entanglements,G=e.expirationTimes,rt=e.hiddenUpdates;for(a=S&~a;0<a;){var yt=31-ne(a),Mt=1<<yt;w[yt]=0,G[yt]=-1;var lt=rt[yt];if(lt!==null)for(rt[yt]=null,yt=0;yt<lt.length;yt++){var dt=lt[yt];dt!==null&&(dt.lane&=-536870913)}a&=~Mt}r!==0&&Or(e,r,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(S&~n))}function Or(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-ne(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function zr(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-ne(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function wi(e,n){var a=n&-n;return a=(a&42)!==0?1:Ka(a),(a&(e.suspendedLanes|n))!==0?0:a}function Ka(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Rs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Pr(){var e=V.p;return e!==0?e:(e=window.event,e===void 0?32:fg(e.type))}function Qa(e,n){var a=V.p;try{return V.p=e,n()}finally{V.p=a}}var gi=Math.random().toString(36).slice(2),Ke="__reactFiber$"+gi,vn="__reactProps$"+gi,Pi="__reactContainer$"+gi,Ir="__reactEvents$"+gi,Fc="__reactListeners$"+gi,Hc="__reactHandles$"+gi,L="__reactResources$"+gi,tt="__reactMarker$"+gi;function ut(e){delete e[Ke],delete e[vn],delete e[Ir],delete e[Fc],delete e[Hc]}function ct(e){var n=e[Ke];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Pi]||a[Ke]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Z0(e);e!==null;){if(a=e[Ke])return a;e=Z0(e)}return n}e=a,a=e.parentNode}return null}function et(e){if(e=e[Ke]||e[Pi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Lt(e){var n=e[L];return n||(n=e[L]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Nt(e){e[tt]=!0}var Xt=new Set,se={};function $t(e,n){Vt(e,n),Vt(e+"Capture",n)}function Vt(e,n){for(se[e]=n,e=0;e<n.length;e++)Xt.add(n[e])}var be=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Oe={},Be={};function bn(e){return Me.call(Be,e)?!0:Me.call(Oe,e)?!1:be.test(e)?Be[e]=!0:(Oe[e]=!0,!1)}function Ee(e,n,a){if(bn(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Wt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function cn(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+r)}}function le(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Nn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function pa(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function xn(e){if(!e._valueTracker){var n=Nn(e)?"checked":"value";e._valueTracker=pa(e,n,""+e[n])}}function ma(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=Nn(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}function Ue(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var ni=/[\n"\\]/g;function pn(e){return e.replace(ni,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function An(e,n,a,r,c,f,S,w){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+le(n)):e.value!==""+le(n)&&(e.value=""+le(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?ii(e,S,le(n)):a!=null?ii(e,S,le(a)):r!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),w!=null&&typeof w!="function"&&typeof w!="symbol"&&typeof w!="boolean"?e.name=""+le(w):e.removeAttribute("name")}function _i(e,n,a,r,c,f,S,w){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){xn(e);return}a=a!=null?""+le(a):"",n=n!=null?""+le(n):a,w||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=w?e.checked:!!r,e.defaultChecked=!!r,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),xn(e)}function ii(e,n,a){n==="number"&&Ue(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Ii(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+le(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Pd(e,n,a){if(n!=null&&(n=""+le(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+le(a):""}function Id(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(nt(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=le(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),xn(e)}function ws(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var vv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Bd(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||vv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Fd(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&Bd(e,c,r)}else for(var f in n)n.hasOwnProperty(f)&&Bd(e,f,n[f])}function Gc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var xv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),yv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xo(e){return yv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Bi(){}var Vc=null;function kc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Cs=null,Ds=null;function Hd(e){var n=et(e);if(n&&(e=n.stateNode)){var a=e[vn]||null;t:switch(e=n.stateNode,n.type){case"input":if(An(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+pn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[vn]||null;if(!c)throw Error(s(90));An(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&ma(r)}break t;case"textarea":Pd(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Ii(e,!!a.multiple,n,!1)}}}var Xc=!1;function Gd(e,n,a){if(Xc)return e(n,a);Xc=!0;try{var r=e(n);return r}finally{if(Xc=!1,(Cs!==null||Ds!==null)&&(Ul(),Cs&&(n=Cs,e=Ds,Ds=Cs=null,Hd(n),e)))for(n=0;n<e.length;n++)Hd(e[n])}}function Br(e,n){var a=e.stateNode;if(a===null)return null;var r=a[vn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Fi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wc=!1;if(Fi)try{var Fr={};Object.defineProperty(Fr,"passive",{get:function(){Wc=!0}}),window.addEventListener("test",Fr,Fr),window.removeEventListener("test",Fr,Fr)}catch{Wc=!1}var ga=null,qc=null,Wo=null;function Vd(){if(Wo)return Wo;var e,n=qc,a=n.length,r,c="value"in ga?ga.value:ga.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var S=a-e;for(r=1;r<=S&&n[a-r]===c[f-r];r++);return Wo=c.slice(e,1<r?1-r:void 0)}function qo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Yo(){return!0}function kd(){return!1}function On(e){function n(a,r,c,f,S){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var w in e)e.hasOwnProperty(w)&&(a=e[w],this[w]=a?a(f):f[w]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Yo:kd,this.isPropagationStopped=kd,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Yo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Yo)},persist:function(){},isPersistent:Yo}),n}var Ja={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jo=On(Ja),Hr=_({},Ja,{view:0,detail:0}),Sv=On(Hr),Yc,jc,Gr,Zo=_({},Hr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Kc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Gr&&(Gr&&e.type==="mousemove"?(Yc=e.screenX-Gr.screenX,jc=e.screenY-Gr.screenY):jc=Yc=0,Gr=e),Yc)},movementY:function(e){return"movementY"in e?e.movementY:jc}}),Xd=On(Zo),Mv=_({},Zo,{dataTransfer:0}),Ev=On(Mv),Tv=_({},Hr,{relatedTarget:0}),Zc=On(Tv),bv=_({},Ja,{animationName:0,elapsedTime:0,pseudoElement:0}),Av=On(bv),Rv=_({},Ja,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),wv=On(Rv),Cv=_({},Ja,{data:0}),Wd=On(Cv),Dv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Uv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Lv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Nv(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Lv[e])?!!n[e]:!1}function Kc(){return Nv}var Ov=_({},Hr,{key:function(e){if(e.key){var n=Dv[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=qo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Uv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Kc,charCode:function(e){return e.type==="keypress"?qo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?qo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),zv=On(Ov),Pv=_({},Zo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),qd=On(Pv),Iv=_({},Hr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Kc}),Bv=On(Iv),Fv=_({},Ja,{propertyName:0,elapsedTime:0,pseudoElement:0}),Hv=On(Fv),Gv=_({},Zo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Vv=On(Gv),kv=_({},Ja,{newState:0,oldState:0}),Xv=On(kv),Wv=[9,13,27,32],Qc=Fi&&"CompositionEvent"in window,Vr=null;Fi&&"documentMode"in document&&(Vr=document.documentMode);var qv=Fi&&"TextEvent"in window&&!Vr,Yd=Fi&&(!Qc||Vr&&8<Vr&&11>=Vr),jd=" ",Zd=!1;function Kd(e,n){switch(e){case"keyup":return Wv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Qd(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Us=!1;function Yv(e,n){switch(e){case"compositionend":return Qd(n);case"keypress":return n.which!==32?null:(Zd=!0,jd);case"textInput":return e=n.data,e===jd&&Zd?null:e;default:return null}}function jv(e,n){if(Us)return e==="compositionend"||!Qc&&Kd(e,n)?(e=Vd(),Wo=qc=ga=null,Us=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Yd&&n.locale!=="ko"?null:n.data;default:return null}}var Zv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Jd(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Zv[e.type]:n==="textarea"}function $d(e,n,a,r){Cs?Ds?Ds.push(r):Ds=[r]:Cs=r,n=Bl(n,"onChange"),0<n.length&&(a=new jo("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var kr=null,Xr=null;function Kv(e){z0(e,0)}function Ko(e){var n=Tt(e);if(ma(n))return e}function tp(e,n){if(e==="change")return n}var ep=!1;if(Fi){var Jc;if(Fi){var $c="oninput"in document;if(!$c){var np=document.createElement("div");np.setAttribute("oninput","return;"),$c=typeof np.oninput=="function"}Jc=$c}else Jc=!1;ep=Jc&&(!document.documentMode||9<document.documentMode)}function ip(){kr&&(kr.detachEvent("onpropertychange",ap),Xr=kr=null)}function ap(e){if(e.propertyName==="value"&&Ko(Xr)){var n=[];$d(n,Xr,e,kc(e)),Gd(Kv,n)}}function Qv(e,n,a){e==="focusin"?(ip(),kr=n,Xr=a,kr.attachEvent("onpropertychange",ap)):e==="focusout"&&ip()}function Jv(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Ko(Xr)}function $v(e,n){if(e==="click")return Ko(n)}function tx(e,n){if(e==="input"||e==="change")return Ko(n)}function ex(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Wn=typeof Object.is=="function"?Object.is:ex;function Wr(e,n){if(Wn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!Me.call(n,c)||!Wn(e[c],n[c]))return!1}return!0}function sp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function rp(e,n){var a=sp(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=sp(a)}}function op(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?op(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function lp(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Ue(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Ue(e.document)}return n}function tu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var nx=Fi&&"documentMode"in document&&11>=document.documentMode,Ls=null,eu=null,qr=null,nu=!1;function cp(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;nu||Ls==null||Ls!==Ue(r)||(r=Ls,"selectionStart"in r&&tu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),qr&&Wr(qr,r)||(qr=r,r=Bl(eu,"onSelect"),0<r.length&&(n=new jo("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=Ls)))}function $a(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var Ns={animationend:$a("Animation","AnimationEnd"),animationiteration:$a("Animation","AnimationIteration"),animationstart:$a("Animation","AnimationStart"),transitionrun:$a("Transition","TransitionRun"),transitionstart:$a("Transition","TransitionStart"),transitioncancel:$a("Transition","TransitionCancel"),transitionend:$a("Transition","TransitionEnd")},iu={},up={};Fi&&(up=document.createElement("div").style,"AnimationEvent"in window||(delete Ns.animationend.animation,delete Ns.animationiteration.animation,delete Ns.animationstart.animation),"TransitionEvent"in window||delete Ns.transitionend.transition);function ts(e){if(iu[e])return iu[e];if(!Ns[e])return e;var n=Ns[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in up)return iu[e]=n[a];return e}var fp=ts("animationend"),hp=ts("animationiteration"),dp=ts("animationstart"),ix=ts("transitionrun"),ax=ts("transitionstart"),sx=ts("transitioncancel"),pp=ts("transitionend"),mp=new Map,au="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");au.push("scrollEnd");function vi(e,n){mp.set(e,n),$t(n,[e])}var Qo=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},ai=[],Os=0,su=0;function Jo(){for(var e=Os,n=su=Os=0;n<e;){var a=ai[n];ai[n++]=null;var r=ai[n];ai[n++]=null;var c=ai[n];ai[n++]=null;var f=ai[n];if(ai[n++]=null,r!==null&&c!==null){var S=r.pending;S===null?c.next=c:(c.next=S.next,S.next=c),r.pending=c}f!==0&&gp(a,c,f)}}function $o(e,n,a,r){ai[Os++]=e,ai[Os++]=n,ai[Os++]=a,ai[Os++]=r,su|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ru(e,n,a,r){return $o(e,n,a,r),tl(e)}function es(e,n){return $o(e,null,null,n),tl(e)}function gp(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-ne(a),e=f.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function tl(e){if(50<mo)throw mo=0,gf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var zs={};function rx(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(e,n,a,r){return new rx(e,n,a,r)}function ou(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Hi(e,n){var a=e.alternate;return a===null?(a=qn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function _p(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function el(e,n,a,r,c,f){var S=0;if(r=e,typeof e=="function")ou(e)&&(S=1);else if(typeof e=="string")S=fy(e,a,k.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case C:return e=qn(31,a,n,c),e.elementType=C,e.lanes=f,e;case A:return ns(a.children,c,f,n);case y:S=8,c|=24;break;case g:return e=qn(12,a,n,c|2),e.elementType=g,e.lanes=f,e;case q:return e=qn(13,a,n,c),e.elementType=q,e.lanes=f,e;case B:return e=qn(19,a,n,c),e.elementType=B,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case U:S=10;break t;case O:S=9;break t;case R:S=11;break t;case I:S=14;break t;case H:S=16,r=null;break t}S=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=qn(S,a,n,c),n.elementType=e,n.type=r,n.lanes=f,n}function ns(e,n,a,r){return e=qn(7,e,r,n),e.lanes=a,e}function lu(e,n,a){return e=qn(6,e,null,n),e.lanes=a,e}function vp(e){var n=qn(18,null,null,0);return n.stateNode=e,n}function cu(e,n,a){return n=qn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var xp=new WeakMap;function si(e,n){if(typeof e=="object"&&e!==null){var a=xp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Ct(n)},xp.set(e,n),n)}return{value:e,source:n,stack:Ct(n)}}var Ps=[],Is=0,nl=null,Yr=0,ri=[],oi=0,_a=null,Ci=1,Di="";function Gi(e,n){Ps[Is++]=Yr,Ps[Is++]=nl,nl=e,Yr=n}function yp(e,n,a){ri[oi++]=Ci,ri[oi++]=Di,ri[oi++]=_a,_a=e;var r=Ci;e=Di;var c=32-ne(r)-1;r&=~(1<<c),a+=1;var f=32-ne(n)+c;if(30<f){var S=c-c%5;f=(r&(1<<S)-1).toString(32),r>>=S,c-=S,Ci=1<<32-ne(n)+c|a<<c|r,Di=f+e}else Ci=1<<f|a<<c|r,Di=e}function uu(e){e.return!==null&&(Gi(e,1),yp(e,1,0))}function fu(e){for(;e===nl;)nl=Ps[--Is],Ps[Is]=null,Yr=Ps[--Is],Ps[Is]=null;for(;e===_a;)_a=ri[--oi],ri[oi]=null,Di=ri[--oi],ri[oi]=null,Ci=ri[--oi],ri[oi]=null}function Sp(e,n){ri[oi++]=Ci,ri[oi++]=Di,ri[oi++]=_a,Ci=n.id,Di=n.overflow,_a=e}var yn=null,We=null,Te=!1,va=null,li=!1,hu=Error(s(519));function xa(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw jr(si(n,e)),hu}function Mp(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Ke]=e,n[vn]=r,a){case"dialog":me("cancel",n),me("close",n);break;case"iframe":case"object":case"embed":me("load",n);break;case"video":case"audio":for(a=0;a<_o.length;a++)me(_o[a],n);break;case"source":me("error",n);break;case"img":case"image":case"link":me("error",n),me("load",n);break;case"details":me("toggle",n);break;case"input":me("invalid",n),_i(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":me("invalid",n);break;case"textarea":me("invalid",n),Id(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||F0(n.textContent,a)?(r.popover!=null&&(me("beforetoggle",n),me("toggle",n)),r.onScroll!=null&&me("scroll",n),r.onScrollEnd!=null&&me("scrollend",n),r.onClick!=null&&(n.onclick=Bi),n=!0):n=!1,n||xa(e,!0)}function Ep(e){for(yn=e.return;yn;)switch(yn.tag){case 5:case 31:case 13:li=!1;return;case 27:case 3:li=!0;return;default:yn=yn.return}}function Bs(e){if(e!==yn)return!1;if(!Te)return Ep(e),Te=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Uf(e.type,e.memoizedProps)),a=!a),a&&We&&xa(e),Ep(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));We=j0(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));We=j0(e)}else n===27?(n=We,Na(e.type)?(e=Pf,Pf=null,We=e):We=n):We=yn?ui(e.stateNode.nextSibling):null;return!0}function is(){We=yn=null,Te=!1}function du(){var e=va;return e!==null&&(Bn===null?Bn=e:Bn.push.apply(Bn,e),va=null),e}function jr(e){va===null?va=[e]:va.push(e)}var pu=P(null),as=null,Vi=null;function ya(e,n,a){_t(pu,n._currentValue),n._currentValue=a}function ki(e){e._currentValue=pu.current,K(pu)}function mu(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function gu(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var S=c.child;f=f.firstContext;t:for(;f!==null;){var w=f;f=c;for(var G=0;G<n.length;G++)if(w.context===n[G]){f.lanes|=a,w=f.alternate,w!==null&&(w.lanes|=a),mu(f.return,a,e),r||(S=null);break t}f=w.next}}else if(c.tag===18){if(S=c.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),mu(S,a,e),S=null}else S=c.child;if(S!==null)S.return=c;else for(S=c;S!==null;){if(S===e){S=null;break}if(c=S.sibling,c!==null){c.return=S.return,S=c;break}S=S.return}c=S}}function Fs(e,n,a,r){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var S=c.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var w=c.type;Wn(c.pendingProps.value,S.value)||(e!==null?e.push(w):e=[w])}}else if(c===ft.current){if(S=c.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Mo):e=[Mo])}c=c.return}e!==null&&gu(n,e,a,r),n.flags|=262144}function il(e){for(e=e.firstContext;e!==null;){if(!Wn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ss(e){as=e,Vi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Sn(e){return Tp(as,e)}function al(e,n){return as===null&&ss(e),Tp(e,n)}function Tp(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Vi===null){if(e===null)throw Error(s(308));Vi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Vi=Vi.next=n;return a}var ox=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},lx=o.unstable_scheduleCallback,cx=o.unstable_NormalPriority,nn={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _u(){return{controller:new ox,data:new Map,refCount:0}}function Zr(e){e.refCount--,e.refCount===0&&lx(cx,function(){e.controller.abort()})}var Kr=null,vu=0,Hs=0,Gs=null;function ux(e,n){if(Kr===null){var a=Kr=[];vu=0,Hs=Mf(),Gs={status:"pending",value:void 0,then:function(r){a.push(r)}}}return vu++,n.then(bp,bp),n}function bp(){if(--vu===0&&Kr!==null){Gs!==null&&(Gs.status="fulfilled");var e=Kr;Kr=null,Hs=0,Gs=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function fx(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var Ap=D.S;D.S=function(e,n){c0=at(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&ux(e,n),Ap!==null&&Ap(e,n)};var rs=P(null);function xu(){var e=rs.current;return e!==null?e:ke.pooledCache}function sl(e,n){n===null?_t(rs,rs.current):_t(rs,n.pool)}function Rp(){var e=xu();return e===null?null:{parent:nn._currentValue,pool:e}}var Vs=Error(s(460)),yu=Error(s(474)),rl=Error(s(542)),ol={then:function(){}};function wp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Cp(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Bi,Bi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Up(e),e;default:if(typeof n.status=="string")n.then(Bi,Bi);else{if(e=ke,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Up(e),e}throw ls=n,Vs}}function os(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(ls=a,Vs):a}}var ls=null;function Dp(){if(ls===null)throw Error(s(459));var e=ls;return ls=null,e}function Up(e){if(e===Vs||e===rl)throw Error(s(483))}var ks=null,Qr=0;function ll(e){var n=Qr;return Qr+=1,ks===null&&(ks=[]),Cp(ks,e,n)}function Jr(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function cl(e,n){throw n.$$typeof===x?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Lp(e){function n(it,Y){if(e){var st=it.deletions;st===null?(it.deletions=[Y],it.flags|=16):st.push(Y)}}function a(it,Y){if(!e)return null;for(;Y!==null;)n(it,Y),Y=Y.sibling;return null}function r(it){for(var Y=new Map;it!==null;)it.key!==null?Y.set(it.key,it):Y.set(it.index,it),it=it.sibling;return Y}function c(it,Y){return it=Hi(it,Y),it.index=0,it.sibling=null,it}function f(it,Y,st){return it.index=st,e?(st=it.alternate,st!==null?(st=st.index,st<Y?(it.flags|=67108866,Y):st):(it.flags|=67108866,Y)):(it.flags|=1048576,Y)}function S(it){return e&&it.alternate===null&&(it.flags|=67108866),it}function w(it,Y,st,St){return Y===null||Y.tag!==6?(Y=lu(st,it.mode,St),Y.return=it,Y):(Y=c(Y,st),Y.return=it,Y)}function G(it,Y,st,St){var Kt=st.type;return Kt===A?yt(it,Y,st.props.children,St,st.key):Y!==null&&(Y.elementType===Kt||typeof Kt=="object"&&Kt!==null&&Kt.$$typeof===H&&os(Kt)===Y.type)?(Y=c(Y,st.props),Jr(Y,st),Y.return=it,Y):(Y=el(st.type,st.key,st.props,null,it.mode,St),Jr(Y,st),Y.return=it,Y)}function rt(it,Y,st,St){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==st.containerInfo||Y.stateNode.implementation!==st.implementation?(Y=cu(st,it.mode,St),Y.return=it,Y):(Y=c(Y,st.children||[]),Y.return=it,Y)}function yt(it,Y,st,St,Kt){return Y===null||Y.tag!==7?(Y=ns(st,it.mode,St,Kt),Y.return=it,Y):(Y=c(Y,st),Y.return=it,Y)}function Mt(it,Y,st){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=lu(""+Y,it.mode,st),Y.return=it,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case M:return st=el(Y.type,Y.key,Y.props,null,it.mode,st),Jr(st,Y),st.return=it,st;case E:return Y=cu(Y,it.mode,st),Y.return=it,Y;case H:return Y=os(Y),Mt(it,Y,st)}if(nt(Y)||F(Y))return Y=ns(Y,it.mode,st,null),Y.return=it,Y;if(typeof Y.then=="function")return Mt(it,ll(Y),st);if(Y.$$typeof===U)return Mt(it,al(it,Y),st);cl(it,Y)}return null}function lt(it,Y,st,St){var Kt=Y!==null?Y.key:null;if(typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint")return Kt!==null?null:w(it,Y,""+st,St);if(typeof st=="object"&&st!==null){switch(st.$$typeof){case M:return st.key===Kt?G(it,Y,st,St):null;case E:return st.key===Kt?rt(it,Y,st,St):null;case H:return st=os(st),lt(it,Y,st,St)}if(nt(st)||F(st))return Kt!==null?null:yt(it,Y,st,St,null);if(typeof st.then=="function")return lt(it,Y,ll(st),St);if(st.$$typeof===U)return lt(it,Y,al(it,st),St);cl(it,st)}return null}function dt(it,Y,st,St,Kt){if(typeof St=="string"&&St!==""||typeof St=="number"||typeof St=="bigint")return it=it.get(st)||null,w(Y,it,""+St,Kt);if(typeof St=="object"&&St!==null){switch(St.$$typeof){case M:return it=it.get(St.key===null?st:St.key)||null,G(Y,it,St,Kt);case E:return it=it.get(St.key===null?st:St.key)||null,rt(Y,it,St,Kt);case H:return St=os(St),dt(it,Y,st,St,Kt)}if(nt(St)||F(St))return it=it.get(st)||null,yt(Y,it,St,Kt,null);if(typeof St.then=="function")return dt(it,Y,st,ll(St),Kt);if(St.$$typeof===U)return dt(it,Y,st,al(Y,St),Kt);cl(Y,St)}return null}function kt(it,Y,st,St){for(var Kt=null,we=null,qt=Y,fe=Y=0,xe=null;qt!==null&&fe<st.length;fe++){qt.index>fe?(xe=qt,qt=null):xe=qt.sibling;var Ce=lt(it,qt,st[fe],St);if(Ce===null){qt===null&&(qt=xe);break}e&&qt&&Ce.alternate===null&&n(it,qt),Y=f(Ce,Y,fe),we===null?Kt=Ce:we.sibling=Ce,we=Ce,qt=xe}if(fe===st.length)return a(it,qt),Te&&Gi(it,fe),Kt;if(qt===null){for(;fe<st.length;fe++)qt=Mt(it,st[fe],St),qt!==null&&(Y=f(qt,Y,fe),we===null?Kt=qt:we.sibling=qt,we=qt);return Te&&Gi(it,fe),Kt}for(qt=r(qt);fe<st.length;fe++)xe=dt(qt,it,fe,st[fe],St),xe!==null&&(e&&xe.alternate!==null&&qt.delete(xe.key===null?fe:xe.key),Y=f(xe,Y,fe),we===null?Kt=xe:we.sibling=xe,we=xe);return e&&qt.forEach(function(Ba){return n(it,Ba)}),Te&&Gi(it,fe),Kt}function Jt(it,Y,st,St){if(st==null)throw Error(s(151));for(var Kt=null,we=null,qt=Y,fe=Y=0,xe=null,Ce=st.next();qt!==null&&!Ce.done;fe++,Ce=st.next()){qt.index>fe?(xe=qt,qt=null):xe=qt.sibling;var Ba=lt(it,qt,Ce.value,St);if(Ba===null){qt===null&&(qt=xe);break}e&&qt&&Ba.alternate===null&&n(it,qt),Y=f(Ba,Y,fe),we===null?Kt=Ba:we.sibling=Ba,we=Ba,qt=xe}if(Ce.done)return a(it,qt),Te&&Gi(it,fe),Kt;if(qt===null){for(;!Ce.done;fe++,Ce=st.next())Ce=Mt(it,Ce.value,St),Ce!==null&&(Y=f(Ce,Y,fe),we===null?Kt=Ce:we.sibling=Ce,we=Ce);return Te&&Gi(it,fe),Kt}for(qt=r(qt);!Ce.done;fe++,Ce=st.next())Ce=dt(qt,it,fe,Ce.value,St),Ce!==null&&(e&&Ce.alternate!==null&&qt.delete(Ce.key===null?fe:Ce.key),Y=f(Ce,Y,fe),we===null?Kt=Ce:we.sibling=Ce,we=Ce);return e&&qt.forEach(function(My){return n(it,My)}),Te&&Gi(it,fe),Kt}function Ge(it,Y,st,St){if(typeof st=="object"&&st!==null&&st.type===A&&st.key===null&&(st=st.props.children),typeof st=="object"&&st!==null){switch(st.$$typeof){case M:t:{for(var Kt=st.key;Y!==null;){if(Y.key===Kt){if(Kt=st.type,Kt===A){if(Y.tag===7){a(it,Y.sibling),St=c(Y,st.props.children),St.return=it,it=St;break t}}else if(Y.elementType===Kt||typeof Kt=="object"&&Kt!==null&&Kt.$$typeof===H&&os(Kt)===Y.type){a(it,Y.sibling),St=c(Y,st.props),Jr(St,st),St.return=it,it=St;break t}a(it,Y);break}else n(it,Y);Y=Y.sibling}st.type===A?(St=ns(st.props.children,it.mode,St,st.key),St.return=it,it=St):(St=el(st.type,st.key,st.props,null,it.mode,St),Jr(St,st),St.return=it,it=St)}return S(it);case E:t:{for(Kt=st.key;Y!==null;){if(Y.key===Kt)if(Y.tag===4&&Y.stateNode.containerInfo===st.containerInfo&&Y.stateNode.implementation===st.implementation){a(it,Y.sibling),St=c(Y,st.children||[]),St.return=it,it=St;break t}else{a(it,Y);break}else n(it,Y);Y=Y.sibling}St=cu(st,it.mode,St),St.return=it,it=St}return S(it);case H:return st=os(st),Ge(it,Y,st,St)}if(nt(st))return kt(it,Y,st,St);if(F(st)){if(Kt=F(st),typeof Kt!="function")throw Error(s(150));return st=Kt.call(st),Jt(it,Y,st,St)}if(typeof st.then=="function")return Ge(it,Y,ll(st),St);if(st.$$typeof===U)return Ge(it,Y,al(it,st),St);cl(it,st)}return typeof st=="string"&&st!==""||typeof st=="number"||typeof st=="bigint"?(st=""+st,Y!==null&&Y.tag===6?(a(it,Y.sibling),St=c(Y,st),St.return=it,it=St):(a(it,Y),St=lu(st,it.mode,St),St.return=it,it=St),S(it)):a(it,Y)}return function(it,Y,st,St){try{Qr=0;var Kt=Ge(it,Y,st,St);return ks=null,Kt}catch(qt){if(qt===Vs||qt===rl)throw qt;var we=qn(29,qt,null,it.mode);return we.lanes=St,we.return=it,we}finally{}}}var cs=Lp(!0),Np=Lp(!1),Sa=!1;function Su(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Mu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ma(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ea(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(De&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=tl(e),gp(e,null,a),n}return $o(e,r,n,a),tl(e)}function $r(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,zr(e,a)}}function Eu(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Tu=!1;function to(){if(Tu){var e=Gs;if(e!==null)throw e}}function eo(e,n,a,r){Tu=!1;var c=e.updateQueue;Sa=!1;var f=c.firstBaseUpdate,S=c.lastBaseUpdate,w=c.shared.pending;if(w!==null){c.shared.pending=null;var G=w,rt=G.next;G.next=null,S===null?f=rt:S.next=rt,S=G;var yt=e.alternate;yt!==null&&(yt=yt.updateQueue,w=yt.lastBaseUpdate,w!==S&&(w===null?yt.firstBaseUpdate=rt:w.next=rt,yt.lastBaseUpdate=G))}if(f!==null){var Mt=c.baseState;S=0,yt=rt=G=null,w=f;do{var lt=w.lane&-536870913,dt=lt!==w.lane;if(dt?(ve&lt)===lt:(r&lt)===lt){lt!==0&&lt===Hs&&(Tu=!0),yt!==null&&(yt=yt.next={lane:0,tag:w.tag,payload:w.payload,callback:null,next:null});t:{var kt=e,Jt=w;lt=n;var Ge=a;switch(Jt.tag){case 1:if(kt=Jt.payload,typeof kt=="function"){Mt=kt.call(Ge,Mt,lt);break t}Mt=kt;break t;case 3:kt.flags=kt.flags&-65537|128;case 0:if(kt=Jt.payload,lt=typeof kt=="function"?kt.call(Ge,Mt,lt):kt,lt==null)break t;Mt=_({},Mt,lt);break t;case 2:Sa=!0}}lt=w.callback,lt!==null&&(e.flags|=64,dt&&(e.flags|=8192),dt=c.callbacks,dt===null?c.callbacks=[lt]:dt.push(lt))}else dt={lane:lt,tag:w.tag,payload:w.payload,callback:w.callback,next:null},yt===null?(rt=yt=dt,G=Mt):yt=yt.next=dt,S|=lt;if(w=w.next,w===null){if(w=c.shared.pending,w===null)break;dt=w,w=dt.next,dt.next=null,c.lastBaseUpdate=dt,c.shared.pending=null}}while(!0);yt===null&&(G=Mt),c.baseState=G,c.firstBaseUpdate=rt,c.lastBaseUpdate=yt,f===null&&(c.shared.lanes=0),wa|=S,e.lanes=S,e.memoizedState=Mt}}function Op(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function zp(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Op(a[e],n)}var Xs=P(null),ul=P(0);function Pp(e,n){e=Ji,_t(ul,e),_t(Xs,n),Ji=e|n.baseLanes}function bu(){_t(ul,Ji),_t(Xs,Xs.current)}function Au(){Ji=ul.current,K(Xs),K(ul)}var Yn=P(null),ci=null;function Ta(e){var n=e.alternate;_t(tn,tn.current&1),_t(Yn,e),ci===null&&(n===null||Xs.current!==null||n.memoizedState!==null)&&(ci=e)}function Ru(e){_t(tn,tn.current),_t(Yn,e),ci===null&&(ci=e)}function Ip(e){e.tag===22?(_t(tn,tn.current),_t(Yn,e),ci===null&&(ci=e)):ba()}function ba(){_t(tn,tn.current),_t(Yn,Yn.current)}function jn(e){K(Yn),ci===e&&(ci=null),K(tn)}var tn=P(0);function fl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Of(a)||zf(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Xi=0,ue=null,Fe=null,an=null,hl=!1,Ws=!1,us=!1,dl=0,no=0,qs=null,hx=0;function Qe(){throw Error(s(321))}function wu(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Wn(e[a],n[a]))return!1;return!0}function Cu(e,n,a,r,c,f){return Xi=f,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,D.H=e===null||e.memoizedState===null?ym:Xu,us=!1,f=a(r,c),us=!1,Ws&&(f=Fp(n,a,r,c)),Bp(e),f}function Bp(e){D.H=so;var n=Fe!==null&&Fe.next!==null;if(Xi=0,an=Fe=ue=null,hl=!1,no=0,qs=null,n)throw Error(s(300));e===null||sn||(e=e.dependencies,e!==null&&il(e)&&(sn=!0))}function Fp(e,n,a,r){ue=e;var c=0;do{if(Ws&&(qs=null),no=0,Ws=!1,25<=c)throw Error(s(301));if(c+=1,an=Fe=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}D.H=Sm,f=n(a,r)}while(Ws);return f}function dx(){var e=D.H,n=e.useState()[0];return n=typeof n.then=="function"?io(n):n,e=e.useState()[0],(Fe!==null?Fe.memoizedState:null)!==e&&(ue.flags|=1024),n}function Du(){var e=dl!==0;return dl=0,e}function Uu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Lu(e){if(hl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}hl=!1}Xi=0,an=Fe=ue=null,Ws=!1,no=dl=0,qs=null}function Dn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return an===null?ue.memoizedState=an=e:an=an.next=e,an}function en(){if(Fe===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=Fe.next;var n=an===null?ue.memoizedState:an.next;if(n!==null)an=n,Fe=e;else{if(e===null)throw ue.alternate===null?Error(s(467)):Error(s(310));Fe=e,e={memoizedState:Fe.memoizedState,baseState:Fe.baseState,baseQueue:Fe.baseQueue,queue:Fe.queue,next:null},an===null?ue.memoizedState=an=e:an=an.next=e}return an}function pl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function io(e){var n=no;return no+=1,qs===null&&(qs=[]),e=Cp(qs,e,n),n=ue,(an===null?n.memoizedState:an.next)===null&&(n=n.alternate,D.H=n===null||n.memoizedState===null?ym:Xu),e}function ml(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return io(e);if(e.$$typeof===U)return Sn(e)}throw Error(s(438,String(e)))}function Nu(e){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ue.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=pl(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=b;return n.index++,a}function Wi(e,n){return typeof n=="function"?n(e):n}function gl(e){var n=en();return Ou(n,Fe,e)}function Ou(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,f=r.pending;if(f!==null){if(c!==null){var S=c.next;c.next=f.next,f.next=S}n.baseQueue=c=f,r.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var w=S=null,G=null,rt=n,yt=!1;do{var Mt=rt.lane&-536870913;if(Mt!==rt.lane?(ve&Mt)===Mt:(Xi&Mt)===Mt){var lt=rt.revertLane;if(lt===0)G!==null&&(G=G.next={lane:0,revertLane:0,gesture:null,action:rt.action,hasEagerState:rt.hasEagerState,eagerState:rt.eagerState,next:null}),Mt===Hs&&(yt=!0);else if((Xi&lt)===lt){rt=rt.next,lt===Hs&&(yt=!0);continue}else Mt={lane:0,revertLane:rt.revertLane,gesture:null,action:rt.action,hasEagerState:rt.hasEagerState,eagerState:rt.eagerState,next:null},G===null?(w=G=Mt,S=f):G=G.next=Mt,ue.lanes|=lt,wa|=lt;Mt=rt.action,us&&a(f,Mt),f=rt.hasEagerState?rt.eagerState:a(f,Mt)}else lt={lane:Mt,revertLane:rt.revertLane,gesture:rt.gesture,action:rt.action,hasEagerState:rt.hasEagerState,eagerState:rt.eagerState,next:null},G===null?(w=G=lt,S=f):G=G.next=lt,ue.lanes|=Mt,wa|=Mt;rt=rt.next}while(rt!==null&&rt!==n);if(G===null?S=f:G.next=w,!Wn(f,e.memoizedState)&&(sn=!0,yt&&(a=Gs,a!==null)))throw a;e.memoizedState=f,e.baseState=S,e.baseQueue=G,r.lastRenderedState=f}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function zu(e){var n=en(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var S=c=c.next;do f=e(f,S.action),S=S.next;while(S!==c);Wn(f,n.memoizedState)||(sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Hp(e,n,a){var r=ue,c=en(),f=Te;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!Wn((Fe||c).memoizedState,a);if(S&&(c.memoizedState=a,sn=!0),c=c.queue,Bu(kp.bind(null,r,c,e),[e]),c.getSnapshot!==n||S||an!==null&&an.memoizedState.tag&1){if(r.flags|=2048,Ys(9,{destroy:void 0},Vp.bind(null,r,c,a,n),null),ke===null)throw Error(s(349));f||(Xi&127)!==0||Gp(r,n,a)}return a}function Gp(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=pl(),ue.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Vp(e,n,a,r){n.value=a,n.getSnapshot=r,Xp(n)&&Wp(e)}function kp(e,n,a){return a(function(){Xp(n)&&Wp(e)})}function Xp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Wn(e,a)}catch{return!0}}function Wp(e){var n=es(e,2);n!==null&&Fn(n,e,2)}function Pu(e){var n=Dn();if(typeof e=="function"){var a=e;if(e=a(),us){It(!0);try{a()}finally{It(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:e},n}function qp(e,n,a,r){return e.baseState=a,Ou(e,Fe,typeof r=="function"?r:Wi)}function px(e,n,a,r,c){if(xl(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};D.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Yp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Yp(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var f=D.T,S={};D.T=S;try{var w=a(c,r),G=D.S;G!==null&&G(S,w),jp(e,n,w)}catch(rt){Iu(e,n,rt)}finally{f!==null&&S.types!==null&&(f.types=S.types),D.T=f}}else try{f=a(c,r),jp(e,n,f)}catch(rt){Iu(e,n,rt)}}function jp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Zp(e,n,r)},function(r){return Iu(e,n,r)}):Zp(e,n,a)}function Zp(e,n,a){n.status="fulfilled",n.value=a,Kp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Yp(e,a)))}function Iu(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Kp(n),n=n.next;while(n!==r)}e.action=null}function Kp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function Qp(e,n){return n}function Jp(e,n){if(Te){var a=ke.formState;if(a!==null){t:{var r=ue;if(Te){if(We){e:{for(var c=We,f=li;c.nodeType!==8;){if(!f){c=null;break e}if(c=ui(c.nextSibling),c===null){c=null;break e}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){We=ui(c.nextSibling),r=c.data==="F!";break t}}xa(r)}r=!1}r&&(n=a[0])}}return a=Dn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Qp,lastRenderedState:n},a.queue=r,a=_m.bind(null,ue,r),r.dispatch=a,r=Pu(!1),f=ku.bind(null,ue,!1,r.queue),r=Dn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=px.bind(null,ue,c,f,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function $p(e){var n=en();return tm(n,Fe,e)}function tm(e,n,a){if(n=Ou(e,n,Qp)[0],e=gl(Wi)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=io(n)}catch(S){throw S===Vs?rl:S}else r=n;n=en();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,Ys(9,{destroy:void 0},mx.bind(null,c,a),null)),[r,f,e]}function mx(e,n){e.action=n}function em(e){var n=en(),a=Fe;if(a!==null)return tm(n,a,e);en(),n=n.memoizedState,a=en();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Ys(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=ue.updateQueue,n===null&&(n=pl(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function nm(){return en().memoizedState}function _l(e,n,a,r){var c=Dn();ue.flags|=e,c.memoizedState=Ys(1|n,{destroy:void 0},a,r===void 0?null:r)}function vl(e,n,a,r){var c=en();r=r===void 0?null:r;var f=c.memoizedState.inst;Fe!==null&&r!==null&&wu(r,Fe.memoizedState.deps)?c.memoizedState=Ys(n,f,a,r):(ue.flags|=e,c.memoizedState=Ys(1|n,f,a,r))}function im(e,n){_l(8390656,8,e,n)}function Bu(e,n){vl(2048,8,e,n)}function gx(e){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=pl(),ue.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function am(e){var n=en().memoizedState;return gx({ref:n,nextImpl:e}),function(){if((De&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function sm(e,n){return vl(4,2,e,n)}function rm(e,n){return vl(4,4,e,n)}function om(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function lm(e,n,a){a=a!=null?a.concat([e]):null,vl(4,4,om.bind(null,n,e),a)}function Fu(){}function cm(e,n){var a=en();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&wu(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function um(e,n){var a=en();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&wu(n,r[1]))return r[0];if(r=e(),us){It(!0);try{e()}finally{It(!1)}}return a.memoizedState=[r,n],r}function Hu(e,n,a){return a===void 0||(Xi&1073741824)!==0&&(ve&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=f0(),ue.lanes|=e,wa|=e,a)}function fm(e,n,a,r){return Wn(a,n)?a:Xs.current!==null?(e=Hu(e,a,r),Wn(e,n)||(sn=!0),e):(Xi&42)===0||(Xi&1073741824)!==0&&(ve&261930)===0?(sn=!0,e.memoizedState=a):(e=f0(),ue.lanes|=e,wa|=e,n)}function hm(e,n,a,r,c){var f=V.p;V.p=f!==0&&8>f?f:8;var S=D.T,w={};D.T=w,ku(e,!1,n,a);try{var G=c(),rt=D.S;if(rt!==null&&rt(w,G),G!==null&&typeof G=="object"&&typeof G.then=="function"){var yt=fx(G,r);ao(e,n,yt,Qn(e))}else ao(e,n,r,Qn(e))}catch(Mt){ao(e,n,{then:function(){},status:"rejected",reason:Mt},Qn())}finally{V.p=f,S!==null&&w.types!==null&&(S.types=w.types),D.T=S}}function _x(){}function Gu(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=dm(e).queue;hm(e,c,n,X,a===null?_x:function(){return pm(e),a(r)})}function dm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:X,baseState:X,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:X},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function pm(e){var n=dm(e);n.next===null&&(n=e.alternate.memoizedState),ao(e,n.next.queue,{},Qn())}function Vu(){return Sn(Mo)}function mm(){return en().memoizedState}function gm(){return en().memoizedState}function vx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=Qn();e=Ma(a);var r=Ea(n,e,a);r!==null&&(Fn(r,n,a),$r(r,n,a)),n={cache:_u()},e.payload=n;return}n=n.return}}function xx(e,n,a){var r=Qn();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xl(e)?vm(n,a):(a=ru(e,n,a,r),a!==null&&(Fn(a,e,r),xm(a,n,r)))}function _m(e,n,a){var r=Qn();ao(e,n,a,r)}function ao(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(xl(e))vm(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,w=f(S,a);if(c.hasEagerState=!0,c.eagerState=w,Wn(w,S))return $o(e,n,c,0),ke===null&&Jo(),!1}catch{}finally{}if(a=ru(e,n,c,r),a!==null)return Fn(a,e,r),xm(a,n,r),!0}return!1}function ku(e,n,a,r){if(r={lane:2,revertLane:Mf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},xl(e)){if(n)throw Error(s(479))}else n=ru(e,a,r,2),n!==null&&Fn(n,e,2)}function xl(e){var n=e.alternate;return e===ue||n!==null&&n===ue}function vm(e,n){Ws=hl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function xm(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,zr(e,a)}}var so={readContext:Sn,use:ml,useCallback:Qe,useContext:Qe,useEffect:Qe,useImperativeHandle:Qe,useLayoutEffect:Qe,useInsertionEffect:Qe,useMemo:Qe,useReducer:Qe,useRef:Qe,useState:Qe,useDebugValue:Qe,useDeferredValue:Qe,useTransition:Qe,useSyncExternalStore:Qe,useId:Qe,useHostTransitionStatus:Qe,useFormState:Qe,useActionState:Qe,useOptimistic:Qe,useMemoCache:Qe,useCacheRefresh:Qe};so.useEffectEvent=Qe;var ym={readContext:Sn,use:ml,useCallback:function(e,n){return Dn().memoizedState=[e,n===void 0?null:n],e},useContext:Sn,useEffect:im,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,_l(4194308,4,om.bind(null,n,e),a)},useLayoutEffect:function(e,n){return _l(4194308,4,e,n)},useInsertionEffect:function(e,n){_l(4,2,e,n)},useMemo:function(e,n){var a=Dn();n=n===void 0?null:n;var r=e();if(us){It(!0);try{e()}finally{It(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Dn();if(a!==void 0){var c=a(n);if(us){It(!0);try{a(n)}finally{It(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=xx.bind(null,ue,e),[r.memoizedState,e]},useRef:function(e){var n=Dn();return e={current:e},n.memoizedState=e},useState:function(e){e=Pu(e);var n=e.queue,a=_m.bind(null,ue,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Fu,useDeferredValue:function(e,n){var a=Dn();return Hu(a,e,n)},useTransition:function(){var e=Pu(!1);return e=hm.bind(null,ue,e.queue,!0,!1),Dn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=ue,c=Dn();if(Te){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(ve&127)!==0||Gp(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,im(kp.bind(null,r,f,e),[e]),r.flags|=2048,Ys(9,{destroy:void 0},Vp.bind(null,r,f,a,n),null),a},useId:function(){var e=Dn(),n=ke.identifierPrefix;if(Te){var a=Di,r=Ci;a=(r&~(1<<32-ne(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=dl++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=hx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Vu,useFormState:Jp,useActionState:Jp,useOptimistic:function(e){var n=Dn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=ku.bind(null,ue,!0,a),a.dispatch=n,[e,n]},useMemoCache:Nu,useCacheRefresh:function(){return Dn().memoizedState=vx.bind(null,ue)},useEffectEvent:function(e){var n=Dn(),a={impl:e};return n.memoizedState=a,function(){if((De&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Xu={readContext:Sn,use:ml,useCallback:cm,useContext:Sn,useEffect:Bu,useImperativeHandle:lm,useInsertionEffect:sm,useLayoutEffect:rm,useMemo:um,useReducer:gl,useRef:nm,useState:function(){return gl(Wi)},useDebugValue:Fu,useDeferredValue:function(e,n){var a=en();return fm(a,Fe.memoizedState,e,n)},useTransition:function(){var e=gl(Wi)[0],n=en().memoizedState;return[typeof e=="boolean"?e:io(e),n]},useSyncExternalStore:Hp,useId:mm,useHostTransitionStatus:Vu,useFormState:$p,useActionState:$p,useOptimistic:function(e,n){var a=en();return qp(a,Fe,e,n)},useMemoCache:Nu,useCacheRefresh:gm};Xu.useEffectEvent=am;var Sm={readContext:Sn,use:ml,useCallback:cm,useContext:Sn,useEffect:Bu,useImperativeHandle:lm,useInsertionEffect:sm,useLayoutEffect:rm,useMemo:um,useReducer:zu,useRef:nm,useState:function(){return zu(Wi)},useDebugValue:Fu,useDeferredValue:function(e,n){var a=en();return Fe===null?Hu(a,e,n):fm(a,Fe.memoizedState,e,n)},useTransition:function(){var e=zu(Wi)[0],n=en().memoizedState;return[typeof e=="boolean"?e:io(e),n]},useSyncExternalStore:Hp,useId:mm,useHostTransitionStatus:Vu,useFormState:em,useActionState:em,useOptimistic:function(e,n){var a=en();return Fe!==null?qp(a,Fe,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Nu,useCacheRefresh:gm};Sm.useEffectEvent=am;function Wu(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:_({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var qu={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=Qn(),c=Ma(r);c.payload=n,a!=null&&(c.callback=a),n=Ea(e,c,r),n!==null&&(Fn(n,e,r),$r(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=Qn(),c=Ma(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ea(e,c,r),n!==null&&(Fn(n,e,r),$r(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=Qn(),r=Ma(a);r.tag=2,n!=null&&(r.callback=n),n=Ea(e,r,a),n!==null&&(Fn(n,e,a),$r(n,e,a))}};function Mm(e,n,a,r,c,f,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,S):n.prototype&&n.prototype.isPureReactComponent?!Wr(a,r)||!Wr(c,f):!0}function Em(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&qu.enqueueReplaceState(n,n.state,null)}function fs(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=_({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function Tm(e){Qo(e)}function bm(e){console.error(e)}function Am(e){Qo(e)}function yl(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Rm(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Yu(e,n,a){return a=Ma(a),a.tag=3,a.payload={element:null},a.callback=function(){yl(e,n)},a}function wm(e){return e=Ma(e),e.tag=3,e}function Cm(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;e.payload=function(){return c(f)},e.callback=function(){Rm(n,a,r)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){Rm(n,a,r),typeof c!="function"&&(Ca===null?Ca=new Set([this]):Ca.add(this));var w=r.stack;this.componentDidCatch(r.value,{componentStack:w!==null?w:""})})}function yx(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Fs(n,a,c,!0),a=Yn.current,a!==null){switch(a.tag){case 31:case 13:return ci===null?Ll():a.alternate===null&&Je===0&&(Je=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===ol?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),xf(e,r,c)),!1;case 22:return a.flags|=65536,r===ol?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),xf(e,r,c)),!1}throw Error(s(435,a.tag))}return xf(e,r,c),Ll(),!1}if(Te)return n=Yn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==hu&&(e=Error(s(422),{cause:r}),jr(si(e,a)))):(r!==hu&&(n=Error(s(423),{cause:r}),jr(si(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=si(r,a),c=Yu(e.stateNode,r,c),Eu(e,c),Je!==4&&(Je=2)),!1;var f=Error(s(520),{cause:r});if(f=si(f,a),po===null?po=[f]:po.push(f),Je!==4&&(Je=2),n===null)return!0;r=si(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=Yu(a.stateNode,r,e),Eu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(Ca===null||!Ca.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=wm(c),Cm(c,e,a,r),Eu(a,c),!1}a=a.return}while(a!==null);return!1}var ju=Error(s(461)),sn=!1;function Mn(e,n,a,r){n.child=e===null?Np(n,null,a,r):cs(n,e.child,a,r)}function Dm(e,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var S={};for(var w in r)w!=="ref"&&(S[w]=r[w])}else S=r;return ss(n),r=Cu(e,n,a,S,f,c),w=Du(),e!==null&&!sn?(Uu(e,n,c),qi(e,n,c)):(Te&&w&&uu(n),n.flags|=1,Mn(e,n,r,c),n.child)}function Um(e,n,a,r,c){if(e===null){var f=a.type;return typeof f=="function"&&!ou(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Lm(e,n,f,r,c)):(e=el(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!nf(e,c)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:Wr,a(S,r)&&e.ref===n.ref)return qi(e,n,c)}return n.flags|=1,e=Hi(f,r),e.ref=n.ref,e.return=n,n.child=e}function Lm(e,n,a,r,c){if(e!==null){var f=e.memoizedProps;if(Wr(f,r)&&e.ref===n.ref)if(sn=!1,n.pendingProps=r=f,nf(e,c))(e.flags&131072)!==0&&(sn=!0);else return n.lanes=e.lanes,qi(e,n,c)}return Zu(e,n,a,r,c)}function Nm(e,n,a,r){var c=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return Om(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&sl(n,f!==null?f.cachePool:null),f!==null?Pp(n,f):bu(),Ip(n);else return r=n.lanes=536870912,Om(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(sl(n,f.cachePool),Pp(n,f),ba(),n.memoizedState=null):(e!==null&&sl(n,null),bu(),ba());return Mn(e,n,c,a),n.child}function ro(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Om(e,n,a,r,c){var f=xu();return f=f===null?null:{parent:nn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&sl(n,null),bu(),Ip(n),e!==null&&Fs(e,n,r,!0),n.childLanes=c,null}function Sl(e,n){return n=El({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function zm(e,n,a){return cs(n,e.child,null,a),e=Sl(n,n.pendingProps),e.flags|=2,jn(n),n.memoizedState=null,e}function Sx(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(Te){if(r.mode==="hidden")return e=Sl(n,r),n.lanes=536870912,ro(null,e);if(Ru(n),(e=We)?(e=Y0(e,li),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:_a!==null?{id:Ci,overflow:Di}:null,retryLane:536870912,hydrationErrors:null},a=vp(e),a.return=n,n.child=a,yn=n,We=null)):e=null,e===null)throw xa(n);return n.lanes=536870912,null}return Sl(n,r)}var f=e.memoizedState;if(f!==null){var S=f.dehydrated;if(Ru(n),c)if(n.flags&256)n.flags&=-257,n=zm(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(sn||Fs(e,n,a,!1),c=(a&e.childLanes)!==0,sn||c){if(r=ke,r!==null&&(S=wi(r,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,es(e,S),Fn(r,e,S),ju;Ll(),n=zm(e,n,a)}else e=f.treeContext,We=ui(S.nextSibling),yn=n,Te=!0,va=null,li=!1,e!==null&&Sp(n,e),n=Sl(n,r),n.flags|=4096;return n}return e=Hi(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Ml(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Zu(e,n,a,r,c){return ss(n),a=Cu(e,n,a,r,void 0,c),r=Du(),e!==null&&!sn?(Uu(e,n,c),qi(e,n,c)):(Te&&r&&uu(n),n.flags|=1,Mn(e,n,a,c),n.child)}function Pm(e,n,a,r,c,f){return ss(n),n.updateQueue=null,a=Fp(n,r,a,c),Bp(e),r=Du(),e!==null&&!sn?(Uu(e,n,f),qi(e,n,f)):(Te&&r&&uu(n),n.flags|=1,Mn(e,n,a,f),n.child)}function Im(e,n,a,r,c){if(ss(n),n.stateNode===null){var f=zs,S=a.contextType;typeof S=="object"&&S!==null&&(f=Sn(S)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=qu,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Su(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?Sn(S):zs,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Wu(n,a,S,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&qu.enqueueReplaceState(f,f.state,null),eo(n,r,f,c),to(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var w=n.memoizedProps,G=fs(a,w);f.props=G;var rt=f.context,yt=a.contextType;S=zs,typeof yt=="object"&&yt!==null&&(S=Sn(yt));var Mt=a.getDerivedStateFromProps;yt=typeof Mt=="function"||typeof f.getSnapshotBeforeUpdate=="function",w=n.pendingProps!==w,yt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(w||rt!==S)&&Em(n,f,r,S),Sa=!1;var lt=n.memoizedState;f.state=lt,eo(n,r,f,c),to(),rt=n.memoizedState,w||lt!==rt||Sa?(typeof Mt=="function"&&(Wu(n,a,Mt,r),rt=n.memoizedState),(G=Sa||Mm(n,a,G,r,lt,rt,S))?(yt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=rt),f.props=r,f.state=rt,f.context=S,r=G):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Mu(e,n),S=n.memoizedProps,yt=fs(a,S),f.props=yt,Mt=n.pendingProps,lt=f.context,rt=a.contextType,G=zs,typeof rt=="object"&&rt!==null&&(G=Sn(rt)),w=a.getDerivedStateFromProps,(rt=typeof w=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==Mt||lt!==G)&&Em(n,f,r,G),Sa=!1,lt=n.memoizedState,f.state=lt,eo(n,r,f,c),to();var dt=n.memoizedState;S!==Mt||lt!==dt||Sa||e!==null&&e.dependencies!==null&&il(e.dependencies)?(typeof w=="function"&&(Wu(n,a,w,r),dt=n.memoizedState),(yt=Sa||Mm(n,a,yt,r,lt,dt,G)||e!==null&&e.dependencies!==null&&il(e.dependencies))?(rt||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,dt,G),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,dt,G)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&lt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&lt===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=dt),f.props=r,f.state=dt,f.context=G,r=yt):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&lt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&lt===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Ml(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=cs(n,e.child,null,c),n.child=cs(n,null,a,c)):Mn(e,n,a,c),n.memoizedState=f.state,e=n.child):e=qi(e,n,c),e}function Bm(e,n,a,r){return is(),n.flags|=256,Mn(e,n,a,r),n.child}var Ku={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qu(e){return{baseLanes:e,cachePool:Rp()}}function Ju(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Kn),e}function Fm(e,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=e!==null&&e.memoizedState===null?!1:(tn.current&2)!==0),S&&(c=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(Te){if(c?Ta(n):ba(),(e=We)?(e=Y0(e,li),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:_a!==null?{id:Ci,overflow:Di}:null,retryLane:536870912,hydrationErrors:null},a=vp(e),a.return=n,n.child=a,yn=n,We=null)):e=null,e===null)throw xa(n);return zf(e)?n.lanes=32:n.lanes=536870912,null}var w=r.children;return r=r.fallback,c?(ba(),c=n.mode,w=El({mode:"hidden",children:w},c),r=ns(r,c,a,null),w.return=n,r.return=n,w.sibling=r,n.child=w,r=n.child,r.memoizedState=Qu(a),r.childLanes=Ju(e,S,a),n.memoizedState=Ku,ro(null,r)):(Ta(n),$u(n,w))}var G=e.memoizedState;if(G!==null&&(w=G.dehydrated,w!==null)){if(f)n.flags&256?(Ta(n),n.flags&=-257,n=tf(e,n,a)):n.memoizedState!==null?(ba(),n.child=e.child,n.flags|=128,n=null):(ba(),w=r.fallback,c=n.mode,r=El({mode:"visible",children:r.children},c),w=ns(w,c,a,null),w.flags|=2,r.return=n,w.return=n,r.sibling=w,n.child=r,cs(n,e.child,null,a),r=n.child,r.memoizedState=Qu(a),r.childLanes=Ju(e,S,a),n.memoizedState=Ku,n=ro(null,r));else if(Ta(n),zf(w)){if(S=w.nextSibling&&w.nextSibling.dataset,S)var rt=S.dgst;S=rt,r=Error(s(419)),r.stack="",r.digest=S,jr({value:r,source:null,stack:null}),n=tf(e,n,a)}else if(sn||Fs(e,n,a,!1),S=(a&e.childLanes)!==0,sn||S){if(S=ke,S!==null&&(r=wi(S,a),r!==0&&r!==G.retryLane))throw G.retryLane=r,es(e,r),Fn(S,e,r),ju;Of(w)||Ll(),n=tf(e,n,a)}else Of(w)?(n.flags|=192,n.child=e.child,n=null):(e=G.treeContext,We=ui(w.nextSibling),yn=n,Te=!0,va=null,li=!1,e!==null&&Sp(n,e),n=$u(n,r.children),n.flags|=4096);return n}return c?(ba(),w=r.fallback,c=n.mode,G=e.child,rt=G.sibling,r=Hi(G,{mode:"hidden",children:r.children}),r.subtreeFlags=G.subtreeFlags&65011712,rt!==null?w=Hi(rt,w):(w=ns(w,c,a,null),w.flags|=2),w.return=n,r.return=n,r.sibling=w,n.child=r,ro(null,r),r=n.child,w=e.child.memoizedState,w===null?w=Qu(a):(c=w.cachePool,c!==null?(G=nn._currentValue,c=c.parent!==G?{parent:G,pool:G}:c):c=Rp(),w={baseLanes:w.baseLanes|a,cachePool:c}),r.memoizedState=w,r.childLanes=Ju(e,S,a),n.memoizedState=Ku,ro(e.child,r)):(Ta(n),a=e.child,e=a.sibling,a=Hi(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function $u(e,n){return n=El({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function El(e,n){return e=qn(22,e,null,n),e.lanes=0,e}function tf(e,n,a){return cs(n,e.child,null,a),e=$u(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Hm(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),mu(e.return,n,a)}function ef(e,n,a,r,c,f){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=r,S.tail=a,S.tailMode=c,S.treeForkCount=f)}function Gm(e,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var S=tn.current,w=(S&2)!==0;if(w?(S=S&1|2,n.flags|=128):S&=1,_t(tn,S),Mn(e,n,r,a),r=Te?Yr:0,!w&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Hm(e,a,n);else if(e.tag===19)Hm(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"forwards":for(a=n.child,c=null;a!==null;)e=a.alternate,e!==null&&fl(e)===null&&(c=a),a=a.sibling;a=c,a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),ef(n,!1,c,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&fl(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}ef(n,!0,a,null,f,r);break;case"together":ef(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function qi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),wa|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Fs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=Hi(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=Hi(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function nf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&il(e)))}function Mx(e,n,a){switch(n.tag){case 3:At(n,n.stateNode.containerInfo),ya(n,nn,e.memoizedState.cache),is();break;case 27:case 5:Bt(n);break;case 4:At(n,n.stateNode.containerInfo);break;case 10:ya(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Ru(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(Ta(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Fm(e,n,a):(Ta(n),e=qi(e,n,a),e!==null?e.sibling:null);Ta(n);break;case 19:var c=(e.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(Fs(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return Gm(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),_t(tn,tn.current),r)break;return null;case 22:return n.lanes=0,Nm(e,n,a,n.pendingProps);case 24:ya(n,nn,e.memoizedState.cache)}return qi(e,n,a)}function Vm(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)sn=!0;else{if(!nf(e,a)&&(n.flags&128)===0)return sn=!1,Mx(e,n,a);sn=(e.flags&131072)!==0}else sn=!1,Te&&(n.flags&1048576)!==0&&yp(n,Yr,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=os(n.elementType),n.type=e,typeof e=="function")ou(e)?(r=fs(e,r),n.tag=1,n=Im(null,n,e,r,a)):(n.tag=0,n=Zu(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===R){n.tag=11,n=Dm(null,n,e,r,a);break t}else if(c===I){n.tag=14,n=Um(null,n,e,r,a);break t}}throw n=Z(e)||e,Error(s(306,n,""))}}return n;case 0:return Zu(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=fs(r,n.pendingProps),Im(e,n,r,c,a);case 3:t:{if(At(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Mu(e,n),eo(n,r,null,a);var S=n.memoizedState;if(r=S.cache,ya(n,nn,r),r!==f.cache&&gu(n,[nn],a,!0),to(),r=S.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Bm(e,n,r,a);break t}else if(r!==c){c=si(Error(s(424)),n),jr(c),n=Bm(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(We=ui(e.firstChild),yn=n,Te=!0,va=null,li=!0,a=Np(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(is(),r===c){n=qi(e,n,a);break t}Mn(e,n,r,a)}n=n.child}return n;case 26:return Ml(e,n),e===null?(a=$0(n.type,null,n.pendingProps,null))?n.memoizedState=a:Te||(a=n.type,e=n.pendingProps,r=Fl(pt.current).createElement(a),r[Ke]=n,r[vn]=e,En(r,a,e),Nt(r),n.stateNode=r):n.memoizedState=$0(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Bt(n),e===null&&Te&&(r=n.stateNode=K0(n.type,n.pendingProps,pt.current),yn=n,li=!0,c=We,Na(n.type)?(Pf=c,We=ui(r.firstChild)):We=c),Mn(e,n,n.pendingProps.children,a),Ml(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&Te&&((c=r=We)&&(r=Jx(r,n.type,n.pendingProps,li),r!==null?(n.stateNode=r,yn=n,We=ui(r.firstChild),li=!1,c=!0):c=!1),c||xa(n)),Bt(n),c=n.type,f=n.pendingProps,S=e!==null?e.memoizedProps:null,r=f.children,Uf(c,f)?r=null:S!==null&&Uf(c,S)&&(n.flags|=32),n.memoizedState!==null&&(c=Cu(e,n,dx,null,null,a),Mo._currentValue=c),Ml(e,n),Mn(e,n,r,a),n.child;case 6:return e===null&&Te&&((e=a=We)&&(a=$x(a,n.pendingProps,li),a!==null?(n.stateNode=a,yn=n,We=null,e=!0):e=!1),e||xa(n)),null;case 13:return Fm(e,n,a);case 4:return At(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=cs(n,null,r,a):Mn(e,n,r,a),n.child;case 11:return Dm(e,n,n.type,n.pendingProps,a);case 7:return Mn(e,n,n.pendingProps,a),n.child;case 8:return Mn(e,n,n.pendingProps.children,a),n.child;case 12:return Mn(e,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,ya(n,n.type,r.value),Mn(e,n,r.children,a),n.child;case 9:return c=n.type._context,r=n.pendingProps.children,ss(n),c=Sn(c),r=r(c),n.flags|=1,Mn(e,n,r,a),n.child;case 14:return Um(e,n,n.type,n.pendingProps,a);case 15:return Lm(e,n,n.type,n.pendingProps,a);case 19:return Gm(e,n,a);case 31:return Sx(e,n,a);case 22:return Nm(e,n,a,n.pendingProps);case 24:return ss(n),r=Sn(nn),e===null?(c=xu(),c===null&&(c=ke,f=_u(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Su(n),ya(n,nn,c)):((e.lanes&a)!==0&&(Mu(e,n),eo(n,null,null,a),to()),c=e.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),ya(n,nn,r)):(r=f.cache,ya(n,nn,r),r!==c.cache&&gu(n,[nn],a,!0))),Mn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Yi(e){e.flags|=4}function af(e,n,a,r,c){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(m0())e.flags|=8192;else throw ls=ol,yu}else e.flags&=-16777217}function km(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!ag(n))if(m0())e.flags|=8192;else throw ls=ol,yu}function Tl(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?ln():536870912,e.lanes|=n,Qs|=n)}function oo(e,n){if(!Te)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function qe(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&65011712,r|=c.flags&65011712,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function Ex(e,n,a){var r=n.pendingProps;switch(fu(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(n),null;case 1:return qe(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ki(nn),Rt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Bs(n)?Yi(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,du())),qe(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(Yi(n),f!==null?(qe(n),km(n,f)):(qe(n),af(n,c,null,r,a))):f?f!==e.memoizedState?(Yi(n),qe(n),km(n,f)):(qe(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Yi(n),qe(n),af(n,c,e,r,a)),null;case 27:if(re(n),a=pt.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Yi(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),null}e=k.current,Bs(n)?Mp(n):(e=K0(c,r,a),n.stateNode=e,Yi(n))}return qe(n),null;case 5:if(re(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Yi(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return qe(n),null}if(f=k.current,Bs(n))Mp(n);else{var S=Fl(pt.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?S.createElement("select",{is:r.is}):S.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?S.createElement(c,{is:r.is}):S.createElement(c)}}f[Ke]=n,f[vn]=r;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;t:switch(En(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Yi(n)}}return qe(n),af(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Yi(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=pt.current,Bs(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=yn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[Ke]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||F0(e.nodeValue,a)),e||xa(n,!0)}else e=Fl(e).createTextNode(r),e[Ke]=n,n.stateNode=e}return qe(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Bs(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Ke]=n}else is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),e=!1}else a=du(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(jn(n),n):(jn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return qe(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Bs(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Ke]=n}else is(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;qe(n),c=!1}else c=du(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(jn(n),n):(jn(n),null)}return jn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Tl(n,n.updateQueue),qe(n),null);case 4:return Rt(),e===null&&Af(n.stateNode.containerInfo),qe(n),null;case 10:return ki(n.type),qe(n),null;case 19:if(K(tn),r=n.memoizedState,r===null)return qe(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)oo(r,!1);else{if(Je!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=fl(e),f!==null){for(n.flags|=128,oo(r,!1),e=f.updateQueue,n.updateQueue=e,Tl(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)_p(a,e),a=a.sibling;return _t(tn,tn.current&1|2),Te&&Gi(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&at()>Cl&&(n.flags|=128,c=!0,oo(r,!1),n.lanes=4194304)}else{if(!c)if(e=fl(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Tl(n,e),oo(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!Te)return qe(n),null}else 2*at()-r.renderingStartTime>Cl&&a!==536870912&&(n.flags|=128,c=!0,oo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=at(),e.sibling=null,a=tn.current,_t(tn,c?a&1|2:a&1),Te&&Gi(n,r.treeForkCount),e):(qe(n),null);case 22:case 23:return jn(n),Au(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(qe(n),n.subtreeFlags&6&&(n.flags|=8192)):qe(n),a=n.updateQueue,a!==null&&Tl(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&K(rs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ki(nn),qe(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Tx(e,n){switch(fu(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ki(nn),Rt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return re(n),null;case 31:if(n.memoizedState!==null){if(jn(n),n.alternate===null)throw Error(s(340));is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(jn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));is()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return K(tn),null;case 4:return Rt(),null;case 10:return ki(n.type),null;case 22:case 23:return jn(n),Au(),e!==null&&K(rs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ki(nn),null;case 25:return null;default:return null}}function Xm(e,n){switch(fu(n),n.tag){case 3:ki(nn),Rt();break;case 26:case 27:case 5:re(n);break;case 4:Rt();break;case 31:n.memoizedState!==null&&jn(n);break;case 13:jn(n);break;case 19:K(tn);break;case 10:ki(n.type);break;case 22:case 23:jn(n),Au(),e!==null&&K(rs);break;case 24:ki(nn)}}function lo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var f=a.create,S=a.inst;r=f(),S.destroy=r}a=a.next}while(a!==c)}}catch(w){Pe(n,n.return,w)}}function Aa(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&e)===e){var S=r.inst,w=S.destroy;if(w!==void 0){S.destroy=void 0,c=n;var G=a,rt=w;try{rt()}catch(yt){Pe(c,G,yt)}}}r=r.next}while(r!==f)}}catch(yt){Pe(n,n.return,yt)}}function Wm(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{zp(n,a)}catch(r){Pe(e,e.return,r)}}}function qm(e,n,a){a.props=fs(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Pe(e,n,r)}}function co(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(c){Pe(e,n,c)}}function Ui(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Pe(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Pe(e,n,c)}else a.current=null}function Ym(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Pe(e,e.return,c)}}function sf(e,n,a){try{var r=e.stateNode;qx(r,e.type,a,n),r[vn]=n}catch(c){Pe(e,e.return,c)}}function jm(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Na(e.type)||e.tag===4}function rf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||jm(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Na(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function of(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Bi));else if(r!==4&&(r===27&&Na(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(of(e,n,a),e=e.sibling;e!==null;)of(e,n,a),e=e.sibling}function bl(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(r!==4&&(r===27&&Na(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(bl(e,n,a),e=e.sibling;e!==null;)bl(e,n,a),e=e.sibling}function Zm(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);En(n,r,a),n[Ke]=e,n[vn]=a}catch(f){Pe(e,e.return,f)}}var ji=!1,rn=!1,lf=!1,Km=typeof WeakSet=="function"?WeakSet:Set,mn=null;function bx(e,n){if(e=e.containerInfo,Cf=ql,e=lp(e),tu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var c=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var S=0,w=-1,G=-1,rt=0,yt=0,Mt=e,lt=null;e:for(;;){for(var dt;Mt!==a||c!==0&&Mt.nodeType!==3||(w=S+c),Mt!==f||r!==0&&Mt.nodeType!==3||(G=S+r),Mt.nodeType===3&&(S+=Mt.nodeValue.length),(dt=Mt.firstChild)!==null;)lt=Mt,Mt=dt;for(;;){if(Mt===e)break e;if(lt===a&&++rt===c&&(w=S),lt===f&&++yt===r&&(G=S),(dt=Mt.nextSibling)!==null)break;Mt=lt,lt=Mt.parentNode}Mt=dt}a=w===-1||G===-1?null:{start:w,end:G}}else a=null}a=a||{start:0,end:0}}else a=null;for(Df={focusedElem:e,selectionRange:a},ql=!1,mn=n;mn!==null;)if(n=mn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,mn=e;else for(;mn!==null;){switch(n=mn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)c=e[a],c.ref.impl=c.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,c=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var kt=fs(a.type,c);e=r.getSnapshotBeforeUpdate(kt,f),r.__reactInternalSnapshotBeforeUpdate=e}catch(Jt){Pe(a,a.return,Jt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)Nf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Nf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,mn=e;break}mn=n.return}}function Qm(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:Ki(e,a),r&4&&lo(5,a);break;case 1:if(Ki(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){Pe(a,a.return,S)}else{var c=fs(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){Pe(a,a.return,S)}}r&64&&Wm(a),r&512&&co(a,a.return);break;case 3:if(Ki(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{zp(e,n)}catch(S){Pe(a,a.return,S)}}break;case 27:n===null&&r&4&&Zm(a);case 26:case 5:Ki(e,a),n===null&&r&4&&Ym(a),r&512&&co(a,a.return);break;case 12:Ki(e,a);break;case 31:Ki(e,a),r&4&&t0(e,a);break;case 13:Ki(e,a),r&4&&e0(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=Ox.bind(null,a),ty(e,a))));break;case 22:if(r=a.memoizedState!==null||ji,!r){n=n!==null&&n.memoizedState!==null||rn,c=ji;var f=rn;ji=r,(rn=n)&&!f?Qi(e,a,(a.subtreeFlags&8772)!==0):Ki(e,a),ji=c,rn=f}break;case 30:break;default:Ki(e,a)}}function Jm(e){var n=e.alternate;n!==null&&(e.alternate=null,Jm(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ut(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ze=null,zn=!1;function Zi(e,n,a){for(a=a.child;a!==null;)$m(e,n,a),a=a.sibling}function $m(e,n,a){if(Zt&&typeof Zt.onCommitFiberUnmount=="function")try{Zt.onCommitFiberUnmount(Qt,a)}catch{}switch(a.tag){case 26:rn||Ui(a,n),Zi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:rn||Ui(a,n);var r=Ze,c=zn;Na(a.type)&&(Ze=a.stateNode,zn=!1),Zi(e,n,a),xo(a.stateNode),Ze=r,zn=c;break;case 5:rn||Ui(a,n);case 6:if(r=Ze,c=zn,Ze=null,Zi(e,n,a),Ze=r,zn=c,Ze!==null)if(zn)try{(Ze.nodeType===9?Ze.body:Ze.nodeName==="HTML"?Ze.ownerDocument.body:Ze).removeChild(a.stateNode)}catch(f){Pe(a,n,f)}else try{Ze.removeChild(a.stateNode)}catch(f){Pe(a,n,f)}break;case 18:Ze!==null&&(zn?(e=Ze,W0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),sr(e)):W0(Ze,a.stateNode));break;case 4:r=Ze,c=zn,Ze=a.stateNode.containerInfo,zn=!0,Zi(e,n,a),Ze=r,zn=c;break;case 0:case 11:case 14:case 15:Aa(2,a,n),rn||Aa(4,a,n),Zi(e,n,a);break;case 1:rn||(Ui(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&qm(a,n,r)),Zi(e,n,a);break;case 21:Zi(e,n,a);break;case 22:rn=(r=rn)||a.memoizedState!==null,Zi(e,n,a),rn=r;break;default:Zi(e,n,a)}}function t0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{sr(e)}catch(a){Pe(n,n.return,a)}}}function e0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{sr(e)}catch(a){Pe(n,n.return,a)}}function Ax(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Km),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Km),n;default:throw Error(s(435,e.tag))}}function Al(e,n){var a=Ax(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=zx.bind(null,e,r);r.then(c,c)}})}function Pn(e,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r],f=e,S=n,w=S;t:for(;w!==null;){switch(w.tag){case 27:if(Na(w.type)){Ze=w.stateNode,zn=!1;break t}break;case 5:Ze=w.stateNode,zn=!1;break t;case 3:case 4:Ze=w.stateNode.containerInfo,zn=!0;break t}w=w.return}if(Ze===null)throw Error(s(160));$m(f,S,c),Ze=null,zn=!1,f=c.alternate,f!==null&&(f.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)n0(n,e),n=n.sibling}var xi=null;function n0(e,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Pn(n,e),In(e),r&4&&(Aa(3,e,e.return),lo(3,e),Aa(5,e,e.return));break;case 1:Pn(n,e),In(e),r&512&&(rn||a===null||Ui(a,a.return)),r&64&&ji&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var c=xi;if(Pn(n,e),In(e),r&512&&(rn||a===null||Ui(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=e.memoizedState,a===null)if(r===null)if(e.stateNode===null){t:{r=e.type,a=e.memoizedProps,c=c.ownerDocument||c;e:switch(r){case"title":f=c.getElementsByTagName("title")[0],(!f||f[tt]||f[Ke]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=c.createElement(r),c.head.insertBefore(f,c.querySelector("head > title"))),En(f,r,a),f[Ke]=e,Nt(f),r=f;break t;case"link":var S=ng("link","href",c).get(r+(a.href||""));if(S){for(var w=0;w<S.length;w++)if(f=S[w],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){S.splice(w,1);break e}}f=c.createElement(r),En(f,r,a),c.head.appendChild(f);break;case"meta":if(S=ng("meta","content",c).get(r+(a.content||""))){for(w=0;w<S.length;w++)if(f=S[w],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){S.splice(w,1);break e}}f=c.createElement(r),En(f,r,a),c.head.appendChild(f);break;default:throw Error(s(468,r))}f[Ke]=e,Nt(f),r=f}e.stateNode=r}else ig(c,e.type,e.stateNode);else e.stateNode=eg(c,r,e.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?ig(c,e.type,e.stateNode):eg(c,r,e.memoizedProps)):r===null&&e.stateNode!==null&&sf(e,e.memoizedProps,a.memoizedProps)}break;case 27:Pn(n,e),In(e),r&512&&(rn||a===null||Ui(a,a.return)),a!==null&&r&4&&sf(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Pn(n,e),In(e),r&512&&(rn||a===null||Ui(a,a.return)),e.flags&32){c=e.stateNode;try{ws(c,"")}catch(kt){Pe(e,e.return,kt)}}r&4&&e.stateNode!=null&&(c=e.memoizedProps,sf(e,c,a!==null?a.memoizedProps:c)),r&1024&&(lf=!0);break;case 6:if(Pn(n,e),In(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,a=e.stateNode;try{a.nodeValue=r}catch(kt){Pe(e,e.return,kt)}}break;case 3:if(Vl=null,c=xi,xi=Hl(n.containerInfo),Pn(n,e),xi=c,In(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{sr(n.containerInfo)}catch(kt){Pe(e,e.return,kt)}lf&&(lf=!1,i0(e));break;case 4:r=xi,xi=Hl(e.stateNode.containerInfo),Pn(n,e),In(e),xi=r;break;case 12:Pn(n,e),In(e);break;case 31:Pn(n,e),In(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Al(e,r)));break;case 13:Pn(n,e),In(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(wl=at()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Al(e,r)));break;case 22:c=e.memoizedState!==null;var G=a!==null&&a.memoizedState!==null,rt=ji,yt=rn;if(ji=rt||c,rn=yt||G,Pn(n,e),rn=yt,ji=rt,In(e),r&8192)t:for(n=e.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,c&&(a===null||G||ji||rn||hs(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){G=a=n;try{if(f=G.stateNode,c)S=f.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{w=G.stateNode;var Mt=G.memoizedProps.style,lt=Mt!=null&&Mt.hasOwnProperty("display")?Mt.display:null;w.style.display=lt==null||typeof lt=="boolean"?"":(""+lt).trim()}}catch(kt){Pe(G,G.return,kt)}}}else if(n.tag===6){if(a===null){G=n;try{G.stateNode.nodeValue=c?"":G.memoizedProps}catch(kt){Pe(G,G.return,kt)}}}else if(n.tag===18){if(a===null){G=n;try{var dt=G.stateNode;c?q0(dt,!0):q0(G.stateNode,!1)}catch(kt){Pe(G,G.return,kt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,Al(e,a))));break;case 19:Pn(n,e),In(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Al(e,r)));break;case 30:break;case 21:break;default:Pn(n,e),In(e)}}function In(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(jm(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var c=a.stateNode,f=rf(e);bl(e,f,c);break;case 5:var S=a.stateNode;a.flags&32&&(ws(S,""),a.flags&=-33);var w=rf(e);bl(e,w,S);break;case 3:case 4:var G=a.stateNode.containerInfo,rt=rf(e);of(e,rt,G);break;default:throw Error(s(161))}}catch(yt){Pe(e,e.return,yt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function i0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;i0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function Ki(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)Qm(e,n.alternate,n),n=n.sibling}function hs(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Aa(4,n,n.return),hs(n);break;case 1:Ui(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&qm(n,n.return,a),hs(n);break;case 27:xo(n.stateNode);case 26:case 5:Ui(n,n.return),hs(n);break;case 22:n.memoizedState===null&&hs(n);break;case 30:hs(n);break;default:hs(n)}e=e.sibling}}function Qi(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,c=e,f=n,S=f.flags;switch(f.tag){case 0:case 11:case 15:Qi(c,f,a),lo(4,f);break;case 1:if(Qi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(rt){Pe(r,r.return,rt)}if(r=f,c=r.updateQueue,c!==null){var w=r.stateNode;try{var G=c.shared.hiddenCallbacks;if(G!==null)for(c.shared.hiddenCallbacks=null,c=0;c<G.length;c++)Op(G[c],w)}catch(rt){Pe(r,r.return,rt)}}a&&S&64&&Wm(f),co(f,f.return);break;case 27:Zm(f);case 26:case 5:Qi(c,f,a),a&&r===null&&S&4&&Ym(f),co(f,f.return);break;case 12:Qi(c,f,a);break;case 31:Qi(c,f,a),a&&S&4&&t0(c,f);break;case 13:Qi(c,f,a),a&&S&4&&e0(c,f);break;case 22:f.memoizedState===null&&Qi(c,f,a),co(f,f.return);break;case 30:break;default:Qi(c,f,a)}n=n.sibling}}function cf(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Zr(a))}function uf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Zr(e))}function yi(e,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)a0(e,n,a,r),n=n.sibling}function a0(e,n,a,r){var c=n.flags;switch(n.tag){case 0:case 11:case 15:yi(e,n,a,r),c&2048&&lo(9,n);break;case 1:yi(e,n,a,r);break;case 3:yi(e,n,a,r),c&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Zr(e)));break;case 12:if(c&2048){yi(e,n,a,r),e=n.stateNode;try{var f=n.memoizedProps,S=f.id,w=f.onPostCommit;typeof w=="function"&&w(S,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(G){Pe(n,n.return,G)}}else yi(e,n,a,r);break;case 31:yi(e,n,a,r);break;case 13:yi(e,n,a,r);break;case 23:break;case 22:f=n.stateNode,S=n.alternate,n.memoizedState!==null?f._visibility&2?yi(e,n,a,r):uo(e,n):f._visibility&2?yi(e,n,a,r):(f._visibility|=2,js(e,n,a,r,(n.subtreeFlags&10256)!==0||!1)),c&2048&&cf(S,n);break;case 24:yi(e,n,a,r),c&2048&&uf(n.alternate,n);break;default:yi(e,n,a,r)}}function js(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,S=n,w=a,G=r,rt=S.flags;switch(S.tag){case 0:case 11:case 15:js(f,S,w,G,c),lo(8,S);break;case 23:break;case 22:var yt=S.stateNode;S.memoizedState!==null?yt._visibility&2?js(f,S,w,G,c):uo(f,S):(yt._visibility|=2,js(f,S,w,G,c)),c&&rt&2048&&cf(S.alternate,S);break;case 24:js(f,S,w,G,c),c&&rt&2048&&uf(S.alternate,S);break;default:js(f,S,w,G,c)}n=n.sibling}}function uo(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:uo(a,r),c&2048&&cf(r.alternate,r);break;case 24:uo(a,r),c&2048&&uf(r.alternate,r);break;default:uo(a,r)}n=n.sibling}}var fo=8192;function Zs(e,n,a){if(e.subtreeFlags&fo)for(e=e.child;e!==null;)s0(e,n,a),e=e.sibling}function s0(e,n,a){switch(e.tag){case 26:Zs(e,n,a),e.flags&fo&&e.memoizedState!==null&&hy(a,xi,e.memoizedState,e.memoizedProps);break;case 5:Zs(e,n,a);break;case 3:case 4:var r=xi;xi=Hl(e.stateNode.containerInfo),Zs(e,n,a),xi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=fo,fo=16777216,Zs(e,n,a),fo=r):Zs(e,n,a));break;default:Zs(e,n,a)}}function r0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function ho(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];mn=r,l0(r,e)}r0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)o0(e),e=e.sibling}function o0(e){switch(e.tag){case 0:case 11:case 15:ho(e),e.flags&2048&&Aa(9,e,e.return);break;case 3:ho(e);break;case 12:ho(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Rl(e)):ho(e);break;default:ho(e)}}function Rl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];mn=r,l0(r,e)}r0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Aa(8,n,n.return),Rl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Rl(n));break;default:Rl(n)}e=e.sibling}}function l0(e,n){for(;mn!==null;){var a=mn;switch(a.tag){case 0:case 11:case 15:Aa(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Zr(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,mn=r;else t:for(a=e;mn!==null;){r=mn;var c=r.sibling,f=r.return;if(Jm(r),r===a){mn=null;break t}if(c!==null){c.return=f,mn=c;break t}mn=f}}}var Rx={getCacheForType:function(e){var n=Sn(nn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Sn(nn).controller.signal}},wx=typeof WeakMap=="function"?WeakMap:Map,De=0,ke=null,pe=null,ve=0,ze=0,Zn=null,Ra=!1,Ks=!1,ff=!1,Ji=0,Je=0,wa=0,ds=0,hf=0,Kn=0,Qs=0,po=null,Bn=null,df=!1,wl=0,c0=0,Cl=1/0,Dl=null,Ca=null,un=0,Da=null,Js=null,$i=0,pf=0,mf=null,u0=null,mo=0,gf=null;function Qn(){return(De&2)!==0&&ve!==0?ve&-ve:D.T!==null?Mf():Pr()}function f0(){if(Kn===0)if((ve&536870912)===0||Te){var e=xt;xt<<=1,(xt&3932160)===0&&(xt=262144),Kn=e}else Kn=536870912;return e=Yn.current,e!==null&&(e.flags|=32),Kn}function Fn(e,n,a){(e===ke&&(ze===2||ze===9)||e.cancelPendingCommit!==null)&&($s(e,0),Ua(e,ve,Kn,!1)),_n(e,a),((De&2)===0||e!==ke)&&(e===ke&&((De&2)===0&&(ds|=a),Je===4&&Ua(e,ve,Kn,!1)),Li(e))}function h0(e,n,a){if((De&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||ae(e,n),c=r?Ux(e,n):vf(e,n,!0),f=r;do{if(c===0){Ks&&!r&&Ua(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Cx(a)){c=vf(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var w=e;c=po;var G=w.current.memoizedState.isDehydrated;if(G&&($s(w,S).flags|=256),S=vf(w,S,!1),S!==2){if(ff&&!G){w.errorRecoveryDisabledLanes|=f,ds|=f,c=4;break t}f=Bn,Bn=c,f!==null&&(Bn===null?Bn=f:Bn.push.apply(Bn,f))}c=S}if(f=!1,c!==2)continue}}if(c===1){$s(e,0),Ua(e,n,0,!0);break}t:{switch(r=e,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Ua(r,n,Kn,!Ra);break t;case 2:Bn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=wl+300-at(),10<c)){if(Ua(r,n,Kn,!Ra),Ot(r,0,!0)!==0)break t;$i=n,r.timeoutHandle=k0(d0.bind(null,r,a,Bn,Dl,df,n,Kn,ds,Qs,Ra,f,"Throttled",-0,0),c);break t}d0(r,a,Bn,Dl,df,n,Kn,ds,Qs,Ra,f,null,-0,0)}}break}while(!0);Li(e)}function d0(e,n,a,r,c,f,S,w,G,rt,yt,Mt,lt,dt){if(e.timeoutHandle=-1,Mt=n.subtreeFlags,Mt&8192||(Mt&16785408)===16785408){Mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Bi},s0(n,f,Mt);var kt=(f&62914560)===f?wl-at():(f&4194048)===f?c0-at():0;if(kt=dy(Mt,kt),kt!==null){$i=f,e.cancelPendingCommit=kt(S0.bind(null,e,n,f,a,r,c,S,w,G,yt,Mt,null,lt,dt)),Ua(e,f,S,!rt);return}}S0(e,n,f,a,r,c,S,w,G)}function Cx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!Wn(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Ua(e,n,a,r){n&=~hf,n&=~ds,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var f=31-ne(c),S=1<<f;r[f]=-1,c&=~S}a!==0&&Or(e,a,n)}function Ul(){return(De&6)===0?(go(0),!1):!0}function _f(){if(pe!==null){if(ze===0)var e=pe.return;else e=pe,Vi=as=null,Lu(e),ks=null,Qr=0,e=pe;for(;e!==null;)Xm(e.alternate,e),e=e.return;pe=null}}function $s(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Zx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),$i=0,_f(),ke=e,pe=a=Hi(e.current,null),ve=n,ze=0,Zn=null,Ra=!1,Ks=ae(e,n),ff=!1,Qs=Kn=hf=ds=wa=Je=0,Bn=po=null,df=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var c=31-ne(r),f=1<<c;n|=e[c],r&=~f}return Ji=n,Jo(),a}function p0(e,n){ue=null,D.H=so,n===Vs||n===rl?(n=Dp(),ze=3):n===yu?(n=Dp(),ze=4):ze=n===ju?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Zn=n,pe===null&&(Je=1,yl(e,si(n,e.current)))}function m0(){var e=Yn.current;return e===null?!0:(ve&4194048)===ve?ci===null:(ve&62914560)===ve||(ve&536870912)!==0?e===ci:!1}function g0(){var e=D.H;return D.H=so,e===null?so:e}function _0(){var e=D.A;return D.A=Rx,e}function Ll(){Je=4,Ra||(ve&4194048)!==ve&&Yn.current!==null||(Ks=!0),(wa&134217727)===0&&(ds&134217727)===0||ke===null||Ua(ke,ve,Kn,!1)}function vf(e,n,a){var r=De;De|=2;var c=g0(),f=_0();(ke!==e||ve!==n)&&(Dl=null,$s(e,n)),n=!1;var S=Je;t:do try{if(ze!==0&&pe!==null){var w=pe,G=Zn;switch(ze){case 8:_f(),S=6;break t;case 3:case 2:case 9:case 6:Yn.current===null&&(n=!0);var rt=ze;if(ze=0,Zn=null,tr(e,w,G,rt),a&&Ks){S=0;break t}break;default:rt=ze,ze=0,Zn=null,tr(e,w,G,rt)}}Dx(),S=Je;break}catch(yt){p0(e,yt)}while(!0);return n&&e.shellSuspendCounter++,Vi=as=null,De=r,D.H=c,D.A=f,pe===null&&(ke=null,ve=0,Jo()),S}function Dx(){for(;pe!==null;)v0(pe)}function Ux(e,n){var a=De;De|=2;var r=g0(),c=_0();ke!==e||ve!==n?(Dl=null,Cl=at()+500,$s(e,n)):Ks=ae(e,n);t:do try{if(ze!==0&&pe!==null){n=pe;var f=Zn;e:switch(ze){case 1:ze=0,Zn=null,tr(e,n,f,1);break;case 2:case 9:if(wp(f)){ze=0,Zn=null,x0(n);break}n=function(){ze!==2&&ze!==9||ke!==e||(ze=7),Li(e)},f.then(n,n);break t;case 3:ze=7;break t;case 4:ze=5;break t;case 7:wp(f)?(ze=0,Zn=null,x0(n)):(ze=0,Zn=null,tr(e,n,f,7));break;case 5:var S=null;switch(pe.tag){case 26:S=pe.memoizedState;case 5:case 27:var w=pe;if(S?ag(S):w.stateNode.complete){ze=0,Zn=null;var G=w.sibling;if(G!==null)pe=G;else{var rt=w.return;rt!==null?(pe=rt,Nl(rt)):pe=null}break e}}ze=0,Zn=null,tr(e,n,f,5);break;case 6:ze=0,Zn=null,tr(e,n,f,6);break;case 8:_f(),Je=6;break t;default:throw Error(s(462))}}Lx();break}catch(yt){p0(e,yt)}while(!0);return Vi=as=null,D.H=r,D.A=c,De=a,pe!==null?0:(ke=null,ve=0,Jo(),Je)}function Lx(){for(;pe!==null&&!T();)v0(pe)}function v0(e){var n=Vm(e.alternate,e,Ji);e.memoizedProps=e.pendingProps,n===null?Nl(e):pe=n}function x0(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Pm(a,n,n.pendingProps,n.type,void 0,ve);break;case 11:n=Pm(a,n,n.pendingProps,n.type.render,n.ref,ve);break;case 5:Lu(n);default:Xm(a,n),n=pe=_p(n,Ji),n=Vm(a,n,Ji)}e.memoizedProps=e.pendingProps,n===null?Nl(e):pe=n}function tr(e,n,a,r){Vi=as=null,Lu(n),ks=null,Qr=0;var c=n.return;try{if(yx(e,c,n,a,ve)){Je=1,yl(e,si(a,e.current)),pe=null;return}}catch(f){if(c!==null)throw pe=c,f;Je=1,yl(e,si(a,e.current)),pe=null;return}n.flags&32768?(Te||r===1?e=!0:Ks||(ve&536870912)!==0?e=!1:(Ra=e=!0,(r===2||r===9||r===3||r===6)&&(r=Yn.current,r!==null&&r.tag===13&&(r.flags|=16384))),y0(n,e)):Nl(n)}function Nl(e){var n=e;do{if((n.flags&32768)!==0){y0(n,Ra);return}e=n.return;var a=Ex(n.alternate,n,Ji);if(a!==null){pe=a;return}if(n=n.sibling,n!==null){pe=n;return}pe=n=e}while(n!==null);Je===0&&(Je=5)}function y0(e,n){do{var a=Tx(e.alternate,e);if(a!==null){a.flags&=32767,pe=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){pe=e;return}pe=e=a}while(e!==null);Je=6,pe=null}function S0(e,n,a,r,c,f,S,w,G){e.cancelPendingCommit=null;do Ol();while(un!==0);if((De&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=su,mi(e,a,f,S,w,G),e===ke&&(pe=ke=null,ve=0),Js=n,Da=e,$i=a,pf=f,mf=c,u0=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Px(wt,function(){return A0(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=D.T,D.T=null,c=V.p,V.p=2,S=De,De|=4;try{bx(e,n,a)}finally{De=S,V.p=c,D.T=r}}un=1,M0(),E0(),T0()}}function M0(){if(un===1){un=0;var e=Da,n=Js,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=D.T,D.T=null;var r=V.p;V.p=2;var c=De;De|=4;try{n0(n,e);var f=Df,S=lp(e.containerInfo),w=f.focusedElem,G=f.selectionRange;if(S!==w&&w&&w.ownerDocument&&op(w.ownerDocument.documentElement,w)){if(G!==null&&tu(w)){var rt=G.start,yt=G.end;if(yt===void 0&&(yt=rt),"selectionStart"in w)w.selectionStart=rt,w.selectionEnd=Math.min(yt,w.value.length);else{var Mt=w.ownerDocument||document,lt=Mt&&Mt.defaultView||window;if(lt.getSelection){var dt=lt.getSelection(),kt=w.textContent.length,Jt=Math.min(G.start,kt),Ge=G.end===void 0?Jt:Math.min(G.end,kt);!dt.extend&&Jt>Ge&&(S=Ge,Ge=Jt,Jt=S);var it=rp(w,Jt),Y=rp(w,Ge);if(it&&Y&&(dt.rangeCount!==1||dt.anchorNode!==it.node||dt.anchorOffset!==it.offset||dt.focusNode!==Y.node||dt.focusOffset!==Y.offset)){var st=Mt.createRange();st.setStart(it.node,it.offset),dt.removeAllRanges(),Jt>Ge?(dt.addRange(st),dt.extend(Y.node,Y.offset)):(st.setEnd(Y.node,Y.offset),dt.addRange(st))}}}}for(Mt=[],dt=w;dt=dt.parentNode;)dt.nodeType===1&&Mt.push({element:dt,left:dt.scrollLeft,top:dt.scrollTop});for(typeof w.focus=="function"&&w.focus(),w=0;w<Mt.length;w++){var St=Mt[w];St.element.scrollLeft=St.left,St.element.scrollTop=St.top}}ql=!!Cf,Df=Cf=null}finally{De=c,V.p=r,D.T=a}}e.current=n,un=2}}function E0(){if(un===2){un=0;var e=Da,n=Js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=D.T,D.T=null;var r=V.p;V.p=2;var c=De;De|=4;try{Qm(e,n.alternate,n)}finally{De=c,V.p=r,D.T=a}}un=3}}function T0(){if(un===4||un===3){un=0,j();var e=Da,n=Js,a=$i,r=u0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?un=5:(un=0,Js=Da=null,b0(e,e.pendingLanes));var c=e.pendingLanes;if(c===0&&(Ca=null),Rs(a),n=n.stateNode,Zt&&typeof Zt.onCommitFiberRoot=="function")try{Zt.onCommitFiberRoot(Qt,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=D.T,c=V.p,V.p=2,D.T=null;try{for(var f=e.onRecoverableError,S=0;S<r.length;S++){var w=r[S];f(w.value,{componentStack:w.stack})}}finally{D.T=n,V.p=c}}($i&3)!==0&&Ol(),Li(e),c=e.pendingLanes,(a&261930)!==0&&(c&42)!==0?e===gf?mo++:(mo=0,gf=e):mo=0,go(0)}}function b0(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Zr(n)))}function Ol(){return M0(),E0(),T0(),A0()}function A0(){if(un!==5)return!1;var e=Da,n=pf;pf=0;var a=Rs($i),r=D.T,c=V.p;try{V.p=32>a?32:a,D.T=null,a=mf,mf=null;var f=Da,S=$i;if(un=0,Js=Da=null,$i=0,(De&6)!==0)throw Error(s(331));var w=De;if(De|=4,o0(f.current),a0(f,f.current,S,a),De=w,go(0,!1),Zt&&typeof Zt.onPostCommitFiberRoot=="function")try{Zt.onPostCommitFiberRoot(Qt,f)}catch{}return!0}finally{V.p=c,D.T=r,b0(e,n)}}function R0(e,n,a){n=si(a,n),n=Yu(e.stateNode,n,2),e=Ea(e,n,2),e!==null&&(_n(e,2),Li(e))}function Pe(e,n,a){if(e.tag===3)R0(e,e,a);else for(;n!==null;){if(n.tag===3){R0(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ca===null||!Ca.has(r))){e=si(a,e),a=wm(2),r=Ea(n,a,2),r!==null&&(Cm(a,r,n,e),_n(r,2),Li(r));break}}n=n.return}}function xf(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new wx;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(ff=!0,c.add(a),e=Nx.bind(null,e,n,a),n.then(e,e))}function Nx(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ke===e&&(ve&a)===a&&(Je===4||Je===3&&(ve&62914560)===ve&&300>at()-wl?(De&2)===0&&$s(e,0):hf|=a,Qs===ve&&(Qs=0)),Li(e)}function w0(e,n){n===0&&(n=ln()),e=es(e,n),e!==null&&(_n(e,n),Li(e))}function Ox(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),w0(e,a)}function zx(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),w0(e,a)}function Px(e,n){return Yt(e,n)}var zl=null,er=null,yf=!1,Pl=!1,Sf=!1,La=0;function Li(e){e!==er&&e.next===null&&(er===null?zl=er=e:er=er.next=e),Pl=!0,yf||(yf=!0,Bx())}function go(e,n){if(!Sf&&Pl){Sf=!0;do for(var a=!1,r=zl;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var S=r.suspendedLanes,w=r.pingedLanes;f=(1<<31-ne(42|e)+1)-1,f&=c&~(S&~w),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,L0(r,f))}else f=ve,f=Ot(r,r===ke?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||ae(r,f)||(a=!0,L0(r,f));r=r.next}while(a);Sf=!1}}function Ix(){C0()}function C0(){Pl=yf=!1;var e=0;La!==0&&jx()&&(e=La);for(var n=at(),a=null,r=zl;r!==null;){var c=r.next,f=D0(r,n);f===0?(r.next=null,a===null?zl=c:a.next=c,c===null&&(er=a)):(a=r,(e!==0||(f&3)!==0)&&(Pl=!0)),r=c}un!==0&&un!==5||go(e),La!==0&&(La=0)}function D0(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var S=31-ne(f),w=1<<S,G=c[S];G===-1?((w&a)===0||(w&r)!==0)&&(c[S]=je(w,n)):G<=n&&(e.expiredLanes|=w),f&=~w}if(n=ke,a=ve,a=Ot(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(ze===2||ze===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&N(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||ae(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&N(r),Rs(a)){case 2:case 8:a=Pt;break;case 32:a=wt;break;case 268435456:a=_e;break;default:a=wt}return r=U0.bind(null,e),a=Yt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&N(r),e.callbackPriority=2,e.callbackNode=null,2}function U0(e,n){if(un!==0&&un!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Ol()&&e.callbackNode!==a)return null;var r=ve;return r=Ot(e,e===ke?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(h0(e,r,n),D0(e,at()),e.callbackNode!=null&&e.callbackNode===a?U0.bind(null,e):null)}function L0(e,n){if(Ol())return null;h0(e,n,!0)}function Bx(){Kx(function(){(De&6)!==0?Yt(ht,Ix):C0()})}function Mf(){if(La===0){var e=Hs;e===0&&(e=Dt,Dt<<=1,(Dt&261888)===0&&(Dt=256)),La=e}return La}function N0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Xo(""+e)}function O0(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Fx(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=N0((c[vn]||null).action),S=r.submitter;S&&(n=(n=S[vn]||null)?N0(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var w=new jo("action","action",null,r,c);e.push({event:w,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(La!==0){var G=S?O0(c,S):new FormData(c);Gu(a,{pending:!0,data:G,method:c.method,action:f},null,G)}}else typeof f=="function"&&(w.preventDefault(),G=S?O0(c,S):new FormData(c),Gu(a,{pending:!0,data:G,method:c.method,action:f},f,G))},currentTarget:c}]})}}for(var Ef=0;Ef<au.length;Ef++){var Tf=au[Ef],Hx=Tf.toLowerCase(),Gx=Tf[0].toUpperCase()+Tf.slice(1);vi(Hx,"on"+Gx)}vi(fp,"onAnimationEnd"),vi(hp,"onAnimationIteration"),vi(dp,"onAnimationStart"),vi("dblclick","onDoubleClick"),vi("focusin","onFocus"),vi("focusout","onBlur"),vi(ix,"onTransitionRun"),vi(ax,"onTransitionStart"),vi(sx,"onTransitionCancel"),vi(pp,"onTransitionEnd"),Vt("onMouseEnter",["mouseout","mouseover"]),Vt("onMouseLeave",["mouseout","mouseover"]),Vt("onPointerEnter",["pointerout","pointerover"]),Vt("onPointerLeave",["pointerout","pointerover"]),$t("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),$t("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),$t("onBeforeInput",["compositionend","keypress","textInput","paste"]),$t("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),$t("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),$t("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var _o="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Vx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(_o));function z0(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var S=r.length-1;0<=S;S--){var w=r[S],G=w.instance,rt=w.currentTarget;if(w=w.listener,G!==f&&c.isPropagationStopped())break t;f=w,c.currentTarget=rt;try{f(c)}catch(yt){Qo(yt)}c.currentTarget=null,f=G}else for(S=0;S<r.length;S++){if(w=r[S],G=w.instance,rt=w.currentTarget,w=w.listener,G!==f&&c.isPropagationStopped())break t;f=w,c.currentTarget=rt;try{f(c)}catch(yt){Qo(yt)}c.currentTarget=null,f=G}}}}function me(e,n){var a=n[Ir];a===void 0&&(a=n[Ir]=new Set);var r=e+"__bubble";a.has(r)||(P0(n,e,2,!1),a.add(r))}function bf(e,n,a){var r=0;n&&(r|=4),P0(a,e,r,n)}var Il="_reactListening"+Math.random().toString(36).slice(2);function Af(e){if(!e[Il]){e[Il]=!0,Xt.forEach(function(a){a!=="selectionchange"&&(Vx.has(a)||bf(a,!1,e),bf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Il]||(n[Il]=!0,bf("selectionchange",!1,n))}}function P0(e,n,a,r){switch(fg(n)){case 2:var c=gy;break;case 8:c=_y;break;default:c=Gf}a=c.bind(null,n,a,e),c=void 0,!Wc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function Rf(e,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var S=r.tag;if(S===3||S===4){var w=r.stateNode.containerInfo;if(w===c)break;if(S===4)for(S=r.return;S!==null;){var G=S.tag;if((G===3||G===4)&&S.stateNode.containerInfo===c)return;S=S.return}for(;w!==null;){if(S=ct(w),S===null)return;if(G=S.tag,G===5||G===6||G===26||G===27){r=f=S;continue t}w=w.parentNode}}r=r.return}Gd(function(){var rt=f,yt=kc(a),Mt=[];t:{var lt=mp.get(e);if(lt!==void 0){var dt=jo,kt=e;switch(e){case"keypress":if(qo(a)===0)break t;case"keydown":case"keyup":dt=zv;break;case"focusin":kt="focus",dt=Zc;break;case"focusout":kt="blur",dt=Zc;break;case"beforeblur":case"afterblur":dt=Zc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":dt=Xd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":dt=Ev;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":dt=Bv;break;case fp:case hp:case dp:dt=Av;break;case pp:dt=Hv;break;case"scroll":case"scrollend":dt=Sv;break;case"wheel":dt=Vv;break;case"copy":case"cut":case"paste":dt=wv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":dt=qd;break;case"toggle":case"beforetoggle":dt=Xv}var Jt=(n&4)!==0,Ge=!Jt&&(e==="scroll"||e==="scrollend"),it=Jt?lt!==null?lt+"Capture":null:lt;Jt=[];for(var Y=rt,st;Y!==null;){var St=Y;if(st=St.stateNode,St=St.tag,St!==5&&St!==26&&St!==27||st===null||it===null||(St=Br(Y,it),St!=null&&Jt.push(vo(Y,St,st))),Ge)break;Y=Y.return}0<Jt.length&&(lt=new dt(lt,kt,null,a,yt),Mt.push({event:lt,listeners:Jt}))}}if((n&7)===0){t:{if(lt=e==="mouseover"||e==="pointerover",dt=e==="mouseout"||e==="pointerout",lt&&a!==Vc&&(kt=a.relatedTarget||a.fromElement)&&(ct(kt)||kt[Pi]))break t;if((dt||lt)&&(lt=yt.window===yt?yt:(lt=yt.ownerDocument)?lt.defaultView||lt.parentWindow:window,dt?(kt=a.relatedTarget||a.toElement,dt=rt,kt=kt?ct(kt):null,kt!==null&&(Ge=u(kt),Jt=kt.tag,kt!==Ge||Jt!==5&&Jt!==27&&Jt!==6)&&(kt=null)):(dt=null,kt=rt),dt!==kt)){if(Jt=Xd,St="onMouseLeave",it="onMouseEnter",Y="mouse",(e==="pointerout"||e==="pointerover")&&(Jt=qd,St="onPointerLeave",it="onPointerEnter",Y="pointer"),Ge=dt==null?lt:Tt(dt),st=kt==null?lt:Tt(kt),lt=new Jt(St,Y+"leave",dt,a,yt),lt.target=Ge,lt.relatedTarget=st,St=null,ct(yt)===rt&&(Jt=new Jt(it,Y+"enter",kt,a,yt),Jt.target=st,Jt.relatedTarget=Ge,St=Jt),Ge=St,dt&&kt)e:{for(Jt=kx,it=dt,Y=kt,st=0,St=it;St;St=Jt(St))st++;St=0;for(var Kt=Y;Kt;Kt=Jt(Kt))St++;for(;0<st-St;)it=Jt(it),st--;for(;0<St-st;)Y=Jt(Y),St--;for(;st--;){if(it===Y||Y!==null&&it===Y.alternate){Jt=it;break e}it=Jt(it),Y=Jt(Y)}Jt=null}else Jt=null;dt!==null&&I0(Mt,lt,dt,Jt,!1),kt!==null&&Ge!==null&&I0(Mt,Ge,kt,Jt,!0)}}t:{if(lt=rt?Tt(rt):window,dt=lt.nodeName&&lt.nodeName.toLowerCase(),dt==="select"||dt==="input"&&lt.type==="file")var we=tp;else if(Jd(lt))if(ep)we=tx;else{we=Jv;var qt=Qv}else dt=lt.nodeName,!dt||dt.toLowerCase()!=="input"||lt.type!=="checkbox"&&lt.type!=="radio"?rt&&Gc(rt.elementType)&&(we=tp):we=$v;if(we&&(we=we(e,rt))){$d(Mt,we,a,yt);break t}qt&&qt(e,lt,rt),e==="focusout"&&rt&&lt.type==="number"&&rt.memoizedProps.value!=null&&ii(lt,"number",lt.value)}switch(qt=rt?Tt(rt):window,e){case"focusin":(Jd(qt)||qt.contentEditable==="true")&&(Ls=qt,eu=rt,qr=null);break;case"focusout":qr=eu=Ls=null;break;case"mousedown":nu=!0;break;case"contextmenu":case"mouseup":case"dragend":nu=!1,cp(Mt,a,yt);break;case"selectionchange":if(nx)break;case"keydown":case"keyup":cp(Mt,a,yt)}var fe;if(Qc)t:{switch(e){case"compositionstart":var xe="onCompositionStart";break t;case"compositionend":xe="onCompositionEnd";break t;case"compositionupdate":xe="onCompositionUpdate";break t}xe=void 0}else Us?Kd(e,a)&&(xe="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(xe="onCompositionStart");xe&&(Yd&&a.locale!=="ko"&&(Us||xe!=="onCompositionStart"?xe==="onCompositionEnd"&&Us&&(fe=Vd()):(ga=yt,qc="value"in ga?ga.value:ga.textContent,Us=!0)),qt=Bl(rt,xe),0<qt.length&&(xe=new Wd(xe,e,null,a,yt),Mt.push({event:xe,listeners:qt}),fe?xe.data=fe:(fe=Qd(a),fe!==null&&(xe.data=fe)))),(fe=qv?Yv(e,a):jv(e,a))&&(xe=Bl(rt,"onBeforeInput"),0<xe.length&&(qt=new Wd("onBeforeInput","beforeinput",null,a,yt),Mt.push({event:qt,listeners:xe}),qt.data=fe)),Fx(Mt,e,rt,a,yt)}z0(Mt,n)})}function vo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Bl(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=Br(e,a),c!=null&&r.unshift(vo(e,c,f)),c=Br(e,n),c!=null&&r.push(vo(e,c,f))),e.tag===3)return r;e=e.return}return[]}function kx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function I0(e,n,a,r,c){for(var f=n._reactName,S=[];a!==null&&a!==r;){var w=a,G=w.alternate,rt=w.stateNode;if(w=w.tag,G!==null&&G===r)break;w!==5&&w!==26&&w!==27||rt===null||(G=rt,c?(rt=Br(a,f),rt!=null&&S.unshift(vo(a,rt,G))):c||(rt=Br(a,f),rt!=null&&S.push(vo(a,rt,G)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var Xx=/\r\n?/g,Wx=/\u0000|\uFFFD/g;function B0(e){return(typeof e=="string"?e:""+e).replace(Xx,`
`).replace(Wx,"")}function F0(e,n){return n=B0(n),B0(e)===n}function He(e,n,a,r,c,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||ws(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&ws(e,""+r);break;case"className":Wt(e,"class",r);break;case"tabIndex":Wt(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Wt(e,a,r);break;case"style":Fd(e,r,f);break;case"data":if(n!=="object"){Wt(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Xo(""+r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&He(e,n,"name",c.name,c,null),He(e,n,"formEncType",c.formEncType,c,null),He(e,n,"formMethod",c.formMethod,c,null),He(e,n,"formTarget",c.formTarget,c,null)):(He(e,n,"encType",c.encType,c,null),He(e,n,"method",c.method,c,null),He(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Xo(""+r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Bi);break;case"onScroll":r!=null&&me("scroll",e);break;case"onScrollEnd":r!=null&&me("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Xo(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""+r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":me("beforetoggle",e),me("toggle",e),Ee(e,"popover",r);break;case"xlinkActuate":cn(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":cn(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":cn(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":cn(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":cn(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":cn(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":cn(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":cn(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":cn(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ee(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=xv.get(a)||a,Ee(e,a,r))}}function wf(e,n,a,r,c,f){switch(a){case"style":Fd(e,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof r=="string"?ws(e,r):(typeof r=="number"||typeof r=="bigint")&&ws(e,""+r);break;case"onScroll":r!=null&&me("scroll",e);break;case"onScrollEnd":r!=null&&me("scrollend",e);break;case"onClick":r!=null&&(e.onclick=Bi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!se.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),n=a.slice(2,c?a.length-7:void 0),f=e[vn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,c),typeof r=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,r,c);break t}a in e?e[a]=r:r===!0?e.setAttribute(a,""):Ee(e,a,r)}}}function En(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":me("error",e),me("load",e);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(e,n,f,S,a,null)}}c&&He(e,n,"srcSet",a.srcSet,a,null),r&&He(e,n,"src",a.src,a,null);return;case"input":me("invalid",e);var w=f=S=c=null,G=null,rt=null;for(r in a)if(a.hasOwnProperty(r)){var yt=a[r];if(yt!=null)switch(r){case"name":c=yt;break;case"type":S=yt;break;case"checked":G=yt;break;case"defaultChecked":rt=yt;break;case"value":f=yt;break;case"defaultValue":w=yt;break;case"children":case"dangerouslySetInnerHTML":if(yt!=null)throw Error(s(137,n));break;default:He(e,n,r,yt,a,null)}}_i(e,f,w,G,rt,S,c,!1);return;case"select":me("invalid",e),r=S=f=null;for(c in a)if(a.hasOwnProperty(c)&&(w=a[c],w!=null))switch(c){case"value":f=w;break;case"defaultValue":S=w;break;case"multiple":r=w;default:He(e,n,c,w,a,null)}n=f,a=S,e.multiple=!!r,n!=null?Ii(e,!!r,n,!1):a!=null&&Ii(e,!!r,a,!0);return;case"textarea":me("invalid",e),f=c=r=null;for(S in a)if(a.hasOwnProperty(S)&&(w=a[S],w!=null))switch(S){case"value":r=w;break;case"defaultValue":c=w;break;case"children":f=w;break;case"dangerouslySetInnerHTML":if(w!=null)throw Error(s(91));break;default:He(e,n,S,w,a,null)}Id(e,r,c,f);return;case"option":for(G in a)if(a.hasOwnProperty(G)&&(r=a[G],r!=null))switch(G){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:He(e,n,G,r,a,null)}return;case"dialog":me("beforetoggle",e),me("toggle",e),me("cancel",e),me("close",e);break;case"iframe":case"object":me("load",e);break;case"video":case"audio":for(r=0;r<_o.length;r++)me(_o[r],e);break;case"image":me("error",e),me("load",e);break;case"details":me("toggle",e);break;case"embed":case"source":case"link":me("error",e),me("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(rt in a)if(a.hasOwnProperty(rt)&&(r=a[rt],r!=null))switch(rt){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:He(e,n,rt,r,a,null)}return;default:if(Gc(n)){for(yt in a)a.hasOwnProperty(yt)&&(r=a[yt],r!==void 0&&wf(e,n,yt,r,a,void 0));return}}for(w in a)a.hasOwnProperty(w)&&(r=a[w],r!=null&&He(e,n,w,r,a,null))}function qx(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,S=null,w=null,G=null,rt=null,yt=null;for(dt in a){var Mt=a[dt];if(a.hasOwnProperty(dt)&&Mt!=null)switch(dt){case"checked":break;case"value":break;case"defaultValue":G=Mt;default:r.hasOwnProperty(dt)||He(e,n,dt,null,r,Mt)}}for(var lt in r){var dt=r[lt];if(Mt=a[lt],r.hasOwnProperty(lt)&&(dt!=null||Mt!=null))switch(lt){case"type":f=dt;break;case"name":c=dt;break;case"checked":rt=dt;break;case"defaultChecked":yt=dt;break;case"value":S=dt;break;case"defaultValue":w=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:dt!==Mt&&He(e,n,lt,dt,r,Mt)}}An(e,S,w,G,rt,yt,f,c);return;case"select":dt=S=w=lt=null;for(f in a)if(G=a[f],a.hasOwnProperty(f)&&G!=null)switch(f){case"value":break;case"multiple":dt=G;default:r.hasOwnProperty(f)||He(e,n,f,null,r,G)}for(c in r)if(f=r[c],G=a[c],r.hasOwnProperty(c)&&(f!=null||G!=null))switch(c){case"value":lt=f;break;case"defaultValue":w=f;break;case"multiple":S=f;default:f!==G&&He(e,n,c,f,r,G)}n=w,a=S,r=dt,lt!=null?Ii(e,!!a,lt,!1):!!r!=!!a&&(n!=null?Ii(e,!!a,n,!0):Ii(e,!!a,a?[]:"",!1));return;case"textarea":dt=lt=null;for(w in a)if(c=a[w],a.hasOwnProperty(w)&&c!=null&&!r.hasOwnProperty(w))switch(w){case"value":break;case"children":break;default:He(e,n,w,null,r,c)}for(S in r)if(c=r[S],f=a[S],r.hasOwnProperty(S)&&(c!=null||f!=null))switch(S){case"value":lt=c;break;case"defaultValue":dt=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&He(e,n,S,c,r,f)}Pd(e,lt,dt);return;case"option":for(var kt in a)if(lt=a[kt],a.hasOwnProperty(kt)&&lt!=null&&!r.hasOwnProperty(kt))switch(kt){case"selected":e.selected=!1;break;default:He(e,n,kt,null,r,lt)}for(G in r)if(lt=r[G],dt=a[G],r.hasOwnProperty(G)&&lt!==dt&&(lt!=null||dt!=null))switch(G){case"selected":e.selected=lt&&typeof lt!="function"&&typeof lt!="symbol";break;default:He(e,n,G,lt,r,dt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in a)lt=a[Jt],a.hasOwnProperty(Jt)&&lt!=null&&!r.hasOwnProperty(Jt)&&He(e,n,Jt,null,r,lt);for(rt in r)if(lt=r[rt],dt=a[rt],r.hasOwnProperty(rt)&&lt!==dt&&(lt!=null||dt!=null))switch(rt){case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:He(e,n,rt,lt,r,dt)}return;default:if(Gc(n)){for(var Ge in a)lt=a[Ge],a.hasOwnProperty(Ge)&&lt!==void 0&&!r.hasOwnProperty(Ge)&&wf(e,n,Ge,void 0,r,lt);for(yt in r)lt=r[yt],dt=a[yt],!r.hasOwnProperty(yt)||lt===dt||lt===void 0&&dt===void 0||wf(e,n,yt,lt,r,dt);return}}for(var it in a)lt=a[it],a.hasOwnProperty(it)&&lt!=null&&!r.hasOwnProperty(it)&&He(e,n,it,null,r,lt);for(Mt in r)lt=r[Mt],dt=a[Mt],!r.hasOwnProperty(Mt)||lt===dt||lt==null&&dt==null||He(e,n,Mt,lt,r,dt)}function H0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Yx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,S=c.initiatorType,w=c.duration;if(f&&w&&H0(S)){for(S=0,w=c.responseEnd,r+=1;r<a.length;r++){var G=a[r],rt=G.startTime;if(rt>w)break;var yt=G.transferSize,Mt=G.initiatorType;yt&&H0(Mt)&&(G=G.responseEnd,S+=yt*(G<w?1:(w-rt)/(G-rt)))}if(--r,n+=8*(f+S)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Cf=null,Df=null;function Fl(e){return e.nodeType===9?e:e.ownerDocument}function G0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function V0(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Uf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Lf=null;function jx(){var e=window.event;return e&&e.type==="popstate"?e===Lf?!1:(Lf=e,!0):(Lf=null,!1)}var k0=typeof setTimeout=="function"?setTimeout:void 0,Zx=typeof clearTimeout=="function"?clearTimeout:void 0,X0=typeof Promise=="function"?Promise:void 0,Kx=typeof queueMicrotask=="function"?queueMicrotask:typeof X0<"u"?function(e){return X0.resolve(null).then(e).catch(Qx)}:k0;function Qx(e){setTimeout(function(){throw e})}function Na(e){return e==="head"}function W0(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),sr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")xo(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,xo(a);for(var f=a.firstChild;f;){var S=f.nextSibling,w=f.nodeName;f[tt]||w==="SCRIPT"||w==="STYLE"||w==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&xo(e.ownerDocument.body);a=c}while(a);sr(n)}function q0(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function Nf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":Nf(a),ut(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function Jx(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[tt])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=ui(e.nextSibling),e===null)break}return null}function $x(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ui(e.nextSibling),e===null))return null;return e}function Y0(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=ui(e.nextSibling),e===null))return null;return e}function Of(e){return e.data==="$?"||e.data==="$~"}function zf(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ty(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function ui(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Pf=null;function j0(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return ui(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Z0(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function K0(e,n,a){switch(n=Fl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function xo(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ut(e)}var fi=new Map,Q0=new Set;function Hl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ta=V.d;V.d={f:ey,r:ny,D:iy,C:ay,L:sy,m:ry,X:ly,S:oy,M:cy};function ey(){var e=ta.f(),n=Ul();return e||n}function ny(e){var n=et(e);n!==null&&n.tag===5&&n.type==="form"?pm(n):ta.r(e)}var nr=typeof document>"u"?null:document;function J0(e,n,a){var r=nr;if(r&&typeof n=="string"&&n){var c=pn(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),Q0.has(c)||(Q0.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),En(n,"link",e),Nt(n),r.head.appendChild(n)))}}function iy(e){ta.D(e),J0("dns-prefetch",e,null)}function ay(e,n){ta.C(e,n),J0("preconnect",e,n)}function sy(e,n,a){ta.L(e,n,a);var r=nr;if(r&&e&&n){var c='link[rel="preload"][as="'+pn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+pn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+pn(a.imageSizes)+'"]')):c+='[href="'+pn(e)+'"]';var f=c;switch(n){case"style":f=ir(e);break;case"script":f=ar(e)}fi.has(f)||(e=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),fi.set(f,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(yo(f))||n==="script"&&r.querySelector(So(f))||(n=r.createElement("link"),En(n,"link",e),Nt(n),r.head.appendChild(n)))}}function ry(e,n){ta.m(e,n);var a=nr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+pn(r)+'"][href="'+pn(e)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=ar(e)}if(!fi.has(f)&&(e=_({rel:"modulepreload",href:e},n),fi.set(f,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(So(f)))return}r=a.createElement("link"),En(r,"link",e),Nt(r),a.head.appendChild(r)}}}function oy(e,n,a){ta.S(e,n,a);var r=nr;if(r&&e){var c=Lt(r).hoistableStyles,f=ir(e);n=n||"default";var S=c.get(f);if(!S){var w={loading:0,preload:null};if(S=r.querySelector(yo(f)))w.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":n},a),(a=fi.get(f))&&If(e,a);var G=S=r.createElement("link");Nt(G),En(G,"link",e),G._p=new Promise(function(rt,yt){G.onload=rt,G.onerror=yt}),G.addEventListener("load",function(){w.loading|=1}),G.addEventListener("error",function(){w.loading|=2}),w.loading|=4,Gl(S,n,r)}S={type:"stylesheet",instance:S,count:1,state:w},c.set(f,S)}}}function ly(e,n){ta.X(e,n);var a=nr;if(a&&e){var r=Lt(a).hoistableScripts,c=ar(e),f=r.get(c);f||(f=a.querySelector(So(c)),f||(e=_({src:e,async:!0},n),(n=fi.get(c))&&Bf(e,n),f=a.createElement("script"),Nt(f),En(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function cy(e,n){ta.M(e,n);var a=nr;if(a&&e){var r=Lt(a).hoistableScripts,c=ar(e),f=r.get(c);f||(f=a.querySelector(So(c)),f||(e=_({src:e,async:!0,type:"module"},n),(n=fi.get(c))&&Bf(e,n),f=a.createElement("script"),Nt(f),En(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function $0(e,n,a,r){var c=(c=pt.current)?Hl(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=ir(a.href),a=Lt(c).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=ir(a.href);var f=Lt(c).hoistableStyles,S=f.get(e);if(S||(c=c.ownerDocument||c,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,S),(f=c.querySelector(yo(e)))&&!f._p&&(S.instance=f,S.state.loading=5),fi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},fi.set(e,a),f||uy(c,e,a,S.state))),n&&r===null)throw Error(s(528,""));return S}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=ar(a),a=Lt(c).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function ir(e){return'href="'+pn(e)+'"'}function yo(e){return'link[rel="stylesheet"]['+e+"]"}function tg(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function uy(e,n,a,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),En(n,"link",a),Nt(n),e.head.appendChild(n))}function ar(e){return'[src="'+pn(e)+'"]'}function So(e){return"script[async]"+e}function eg(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+pn(a.href)+'"]');if(r)return n.instance=r,Nt(r),r;var c=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Nt(r),En(r,"style",c),Gl(r,a.precedence,e),n.instance=r;case"stylesheet":c=ir(a.href);var f=e.querySelector(yo(c));if(f)return n.state.loading|=4,n.instance=f,Nt(f),f;r=tg(a),(c=fi.get(c))&&If(r,c),f=(e.ownerDocument||e).createElement("link"),Nt(f);var S=f;return S._p=new Promise(function(w,G){S.onload=w,S.onerror=G}),En(f,"link",r),n.state.loading|=4,Gl(f,a.precedence,e),n.instance=f;case"script":return f=ar(a.src),(c=e.querySelector(So(f)))?(n.instance=c,Nt(c),c):(r=a,(c=fi.get(f))&&(r=_({},a),Bf(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),Nt(c),En(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Gl(r,a.precedence,e));return n.instance}function Gl(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,S=0;S<r.length;S++){var w=r[S];if(w.dataset.precedence===n)f=w;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function If(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Bf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Vl=null;function ng(e,n,a){if(Vl===null){var r=new Map,c=Vl=new Map;c.set(a,r)}else c=Vl,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[tt]||f[Ke]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=e+S;var w=r.get(S);w?w.push(f):r.set(S,[f])}}return r}function ig(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function fy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function ag(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function hy(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=ir(r.href),f=n.querySelector(yo(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=kl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Nt(f);return}f=n.ownerDocument||n,r=tg(r),(c=fi.get(c))&&If(r,c),f=f.createElement("link"),Nt(f);var S=f;S._p=new Promise(function(w,G){S.onload=w,S.onerror=G}),En(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=kl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Ff=0;function dy(e,n){return e.stylesheets&&e.count===0&&Wl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Wl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Ff===0&&(Ff=62500*Yx());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Wl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Ff?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function kl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Wl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Xl=null;function Wl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Xl=new Map,n.forEach(py,e),Xl=null,kl.call(e))}function py(e,n){if(!(n.state.loading&4)){var a=Xl.get(e);if(a)var r=a.get(null);else{a=new Map,Xl.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var S=c[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),r=S)}r&&a.set(null,r)}c=n.instance,S=c.getAttribute("data-precedence"),f=a.get(S)||r,f===r&&a.set(null,c),a.set(S,c),this.count++,r=kl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Mo={$$typeof:U,Provider:null,Consumer:null,_currentValue:X,_currentValue2:X,_threadCount:0};function my(e,n,a,r,c,f,S,w,G){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ae(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ae(0),this.hiddenUpdates=Ae(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=G,this.incompleteTransitions=new Map}function sg(e,n,a,r,c,f,S,w,G,rt,yt,Mt){return e=new my(e,n,a,S,G,rt,yt,Mt,w),n=1,f===!0&&(n|=24),f=qn(3,null,null,n),e.current=f,f.stateNode=e,n=_u(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Su(f),e}function rg(e){return e?(e=zs,e):zs}function og(e,n,a,r,c,f){c=rg(c),r.context===null?r.context=c:r.pendingContext=c,r=Ma(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Ea(e,r,n),a!==null&&(Fn(a,e,n),$r(a,e,n))}function lg(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Hf(e,n){lg(e,n),(e=e.alternate)&&lg(e,n)}function cg(e){if(e.tag===13||e.tag===31){var n=es(e,67108864);n!==null&&Fn(n,e,67108864),Hf(e,67108864)}}function ug(e){if(e.tag===13||e.tag===31){var n=Qn();n=Ka(n);var a=es(e,n);a!==null&&Fn(a,e,n),Hf(e,n)}}var ql=!0;function gy(e,n,a,r){var c=D.T;D.T=null;var f=V.p;try{V.p=2,Gf(e,n,a,r)}finally{V.p=f,D.T=c}}function _y(e,n,a,r){var c=D.T;D.T=null;var f=V.p;try{V.p=8,Gf(e,n,a,r)}finally{V.p=f,D.T=c}}function Gf(e,n,a,r){if(ql){var c=Vf(r);if(c===null)Rf(e,n,r,Yl,a),hg(e,r);else if(xy(c,e,n,a,r))r.stopPropagation();else if(hg(e,r),n&4&&-1<vy.indexOf(e)){for(;c!==null;){var f=et(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=Ut(f.pendingLanes);if(S!==0){var w=f;for(w.pendingLanes|=2,w.entangledLanes|=2;S;){var G=1<<31-ne(S);w.entanglements[1]|=G,S&=~G}Li(f),(De&6)===0&&(Cl=at()+500,go(0))}}break;case 31:case 13:w=es(f,2),w!==null&&Fn(w,f,2),Ul(),Hf(f,2)}if(f=Vf(r),f===null&&Rf(e,n,r,Yl,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Rf(e,n,r,null,a)}}function Vf(e){return e=kc(e),kf(e)}var Yl=null;function kf(e){if(Yl=null,e=ct(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Yl=e,null}function fg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(vt()){case ht:return 2;case Pt:return 8;case wt:case Ft:return 32;case _e:return 268435456;default:return 32}default:return 32}}var Xf=!1,Oa=null,za=null,Pa=null,Eo=new Map,To=new Map,Ia=[],vy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function hg(e,n){switch(e){case"focusin":case"focusout":Oa=null;break;case"dragenter":case"dragleave":za=null;break;case"mouseover":case"mouseout":Pa=null;break;case"pointerover":case"pointerout":Eo.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":To.delete(n.pointerId)}}function bo(e,n,a,r,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=et(n),n!==null&&cg(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function xy(e,n,a,r,c){switch(n){case"focusin":return Oa=bo(Oa,e,n,a,r,c),!0;case"dragenter":return za=bo(za,e,n,a,r,c),!0;case"mouseover":return Pa=bo(Pa,e,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return Eo.set(f,bo(Eo.get(f)||null,e,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,To.set(f,bo(To.get(f)||null,e,n,a,r,c)),!0}return!1}function dg(e){var n=ct(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,Qa(e.priority,function(){ug(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,Qa(e.priority,function(){ug(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function jl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Vf(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Vc=r,a.target.dispatchEvent(r),Vc=null}else return n=et(a),n!==null&&cg(n),e.blockedOn=a,!1;n.shift()}return!0}function pg(e,n,a){jl(e)&&a.delete(n)}function yy(){Xf=!1,Oa!==null&&jl(Oa)&&(Oa=null),za!==null&&jl(za)&&(za=null),Pa!==null&&jl(Pa)&&(Pa=null),Eo.forEach(pg),To.forEach(pg)}function Zl(e,n){e.blockedOn===n&&(e.blockedOn=null,Xf||(Xf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,yy)))}var Kl=null;function mg(e){Kl!==e&&(Kl=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Kl===e&&(Kl=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(kf(r||a)===null)continue;break}var f=et(a);f!==null&&(e.splice(n,3),n-=3,Gu(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function sr(e){function n(G){return Zl(G,e)}Oa!==null&&Zl(Oa,e),za!==null&&Zl(za,e),Pa!==null&&Zl(Pa,e),Eo.forEach(n),To.forEach(n);for(var a=0;a<Ia.length;a++){var r=Ia[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ia.length&&(a=Ia[0],a.blockedOn===null);)dg(a),a.blockedOn===null&&Ia.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],S=c[vn]||null;if(typeof f=="function")S||mg(a);else if(S){var w=null;if(f&&f.hasAttribute("formAction")){if(c=f,S=f[vn]||null)w=S.formAction;else if(kf(c)!==null)continue}else w=S.action;typeof w=="function"?a[r+1]=w:(a.splice(r,3),r-=3),mg(a)}}}function gg(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return c=S})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function Wf(e){this._internalRoot=e}Ql.prototype.render=Wf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=Qn();og(a,r,e,n,null,null)},Ql.prototype.unmount=Wf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;og(e.current,2,null,e,null,null),Ul(),n[Pi]=null}};function Ql(e){this._internalRoot=e}Ql.prototype.unstable_scheduleHydration=function(e){if(e){var n=Pr();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Ia.length&&n!==0&&n<Ia[a].priority;a++);Ia.splice(a,0,e),a===0&&dg(e)}};var _g=t.version;if(_g!=="19.2.0")throw Error(s(527,_g,"19.2.0"));V.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var Sy={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:D,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Jl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jl.isDisabled&&Jl.supportsFiber)try{Qt=Jl.inject(Sy),Zt=Jl}catch{}}return Ro.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=Tm,f=bm,S=Am;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=sg(e,1,!1,null,null,a,r,null,c,f,S,gg),e[Pi]=n.current,Af(e),new Wf(n)},Ro.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",f=Tm,S=bm,w=Am,G=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(w=a.onRecoverableError),a.formState!==void 0&&(G=a.formState)),n=sg(e,1,!0,n,a??null,r,c,G,f,S,w,gg),n.context=rg(null),a=n.current,r=Qn(),r=Ka(r),c=Ma(r),c.callback=null,Ea(a,c,r),a=r,n.current.lanes=a,_n(n,a),Li(n),e[Pi]=n.current,Af(e),new Ql(n)},Ro.version="19.2.0",Ro}var Rg;function Uy(){if(Rg)return jf.exports;Rg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),jf.exports=Dy(),jf.exports}var Ly=Uy();const B_="/Personal-Website/assets/Hakob_Atajyan_R-BCeVqNYU.pdf",Ny=[{label:"NeuroCraft",progress:.22,sceneIdx:1},{label:"VHDE",progress:.38,sceneIdx:2},{label:"Voxel Sim",progress:.54,sceneIdx:3},{label:"LoopZoo",progress:.7,sceneIdx:4},{label:"Background",progress:.91,sceneIdx:5}];function Oy({onNavigate:o,currentSceneIndex:t,totalScenes:i,onPrev:s,onNext:l}){return Ht.jsxs("header",{className:"site-header",children:[Ht.jsx("button",{type:"button",className:"nav-brand chrome-subtle nav-btn desktop-only",onClick:()=>o(0),children:"Hakob Atajyan"}),Ht.jsx("button",{type:"button",className:"nav-btn mobile-only",onClick:()=>o(0),children:"Top"}),Ht.jsx("nav",{className:"nav-links","aria-label":"Primary",children:Ny.map(u=>Ht.jsx("button",{type:"button",className:`nav-btn ${t===u.sceneIdx?"is-active":""}`,onClick:()=>o(u.progress),children:u.label},u.label))}),Ht.jsxs("div",{className:"mobile-nav-controls",children:[Ht.jsx("button",{type:"button",className:"nav-btn",disabled:t===0,onClick:s,children:"← Prev"}),Ht.jsxs("span",{className:"mobile-stage-counter",children:[t+1," / ",i]}),Ht.jsx("button",{type:"button",className:"nav-btn",disabled:t===i-1,onClick:l,children:"Next →"})]}),Ht.jsx("a",{href:B_,target:"_blank",rel:"noopener noreferrer",className:"nav-cta",children:"Resume"})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vd="170",zy=0,wg=1,Py=2,xd=1,Iy=2,oa=3,ja=0,kn=1,Ti=2,Ya=0,Sr=1,Cg=2,Dg=3,Ug=4,By=5,Ss=100,Fy=101,Hy=102,Gy=103,Vy=104,ky=200,Xy=201,Wy=202,qy=203,Dh=204,Uh=205,Yy=206,jy=207,Zy=208,Ky=209,Qy=210,Jy=211,$y=212,tS=213,eS=214,Lh=0,Nh=1,Oh=2,Tr=3,zh=4,Ph=5,Ih=6,Bh=7,F_=0,nS=1,iS=2,fa=0,aS=1,sS=2,rS=3,H_=4,oS=5,lS=6,cS=7,G_=300,br=301,Ar=302,Fh=303,Hh=304,zc=306,Gh=1e3,Es=1001,Vh=1002,Ri=1003,uS=1004,$l=1005,Oi=1006,Jf=1007,Ts=1008,da=1009,V_=1010,k_=1011,Bo=1012,yd=1013,bs=1014,ca=1015,Fo=1016,Sd=1017,Md=1018,Rr=1020,X_=35902,W_=1021,q_=1022,Ai=1023,Y_=1024,j_=1025,Mr=1026,wr=1027,Z_=1028,Ed=1029,K_=1030,Td=1031,bd=1033,Mc=33776,Ec=33777,Tc=33778,bc=33779,kh=35840,Xh=35841,Wh=35842,qh=35843,Yh=36196,jh=37492,Zh=37496,Kh=37808,Qh=37809,Jh=37810,$h=37811,td=37812,ed=37813,nd=37814,id=37815,ad=37816,sd=37817,rd=37818,od=37819,ld=37820,cd=37821,Ac=36492,ud=36494,fd=36495,Q_=36283,hd=36284,dd=36285,pd=36286,fS=3200,hS=3201,J_=0,dS=1,Wa="",di="srgb",Dr="srgb-linear",Pc="linear",Ve="srgb",rr=7680,Lg=519,pS=512,mS=513,gS=514,$_=515,_S=516,vS=517,xS=518,yS=519,Ng=35044,Og="300 es",ua=2e3,wc=2001;class Ur{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,h=l.length;u<h;u++)l[u].call(this,t);t.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$f=Math.PI/180,Cc=180/Math.PI;function Ho(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(wn[o&255]+wn[o>>8&255]+wn[o>>16&255]+wn[o>>24&255]+"-"+wn[t&255]+wn[t>>8&255]+"-"+wn[t>>16&15|64]+wn[t>>24&255]+"-"+wn[i&63|128]+wn[i>>8&255]+"-"+wn[i>>16&255]+wn[i>>24&255]+wn[s&255]+wn[s>>8&255]+wn[s>>16&255]+wn[s>>24&255]).toLowerCase()}function Vn(o,t,i){return Math.max(t,Math.min(i,o))}function SS(o,t){return(o%t+t)%t}function th(o,t,i){return(1-i)*o+i*t}function wo(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Hn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Se{constructor(t=0,i=0){Se.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Vn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,h=this.y-t.y;return this.x=u*s-h*l+t.x,this.y=u*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,i,s,l,u,h,d,m,p){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,m,p)}set(t,i,s,l,u,h,d,m,p){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=u,v[5]=m,v[6]=s,v[7]=h,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[3],m=s[6],p=s[1],v=s[4],_=s[7],x=s[2],M=s[5],E=s[8],A=l[0],y=l[3],g=l[6],O=l[1],U=l[4],R=l[7],q=l[2],B=l[5],I=l[8];return u[0]=h*A+d*O+m*q,u[3]=h*y+d*U+m*B,u[6]=h*g+d*R+m*I,u[1]=p*A+v*O+_*q,u[4]=p*y+v*U+_*B,u[7]=p*g+v*R+_*I,u[2]=x*A+M*O+E*q,u[5]=x*y+M*U+E*B,u[8]=x*g+M*R+E*I,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],m=t[6],p=t[7],v=t[8];return i*h*v-i*d*p-s*u*v+s*d*m+l*u*p-l*h*m}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],m=t[6],p=t[7],v=t[8],_=v*h-d*p,x=d*m-v*u,M=p*u-h*m,E=i*_+s*x+l*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=_*A,t[1]=(l*p-v*s)*A,t[2]=(d*s-l*h)*A,t[3]=x*A,t[4]=(v*i-l*m)*A,t[5]=(l*u-d*i)*A,t[6]=M*A,t[7]=(s*m-p*i)*A,t[8]=(h*i-s*u)*A,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,h,d){const m=Math.cos(u),p=Math.sin(u);return this.set(s*m,s*p,-s*(m*h+p*d)+h+t,-l*p,l*m,-l*(-p*h+m*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(eh.makeScale(t,i)),this}rotate(t){return this.premultiply(eh.makeRotation(-t)),this}translate(t,i){return this.premultiply(eh.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const eh=new he;function tv(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Dc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function MS(){const o=Dc("canvas");return o.style.display="block",o}const zg={};function Oo(o){o in zg||(zg[o]=!0,console.warn(o))}function ES(o,t,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}function TS(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bS(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Re={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(o,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===Ve&&(o.r=ha(o.r),o.g=ha(o.g),o.b=ha(o.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Ve&&(o.r=Er(o.r),o.g=Er(o.g),o.b=Er(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Wa?Pc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,i){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function ha(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Er(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Pg=[.64,.33,.3,.6,.15,.06],Ig=[.2126,.7152,.0722],Bg=[.3127,.329],Fg=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hg=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Re.define({[Dr]:{primaries:Pg,whitePoint:Bg,transfer:Pc,toXYZ:Fg,fromXYZ:Hg,luminanceCoefficients:Ig,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:Pg,whitePoint:Bg,transfer:Ve,toXYZ:Fg,fromXYZ:Hg,luminanceCoefficients:Ig,outputColorSpaceConfig:{drawingBufferColorSpace:di}}});let or;class AS{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{or===void 0&&(or=Dc("canvas")),or.width=t.width,or.height=t.height;const s=or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=or}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Dc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let h=0;h<u.length;h++)u[h]=ha(u[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ha(i[s]/255)*255):i[s]=ha(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let RS=0;class ev{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:RS++}),this.uuid=Ho(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?u.push(nh(l[h].image)):u.push(nh(l[h]))}else u=nh(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function nh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?AS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wS=0;class Xn extends Ur{constructor(t=Xn.DEFAULT_IMAGE,i=Xn.DEFAULT_MAPPING,s=Es,l=Es,u=Oi,h=Ts,d=Ai,m=da,p=Xn.DEFAULT_ANISOTROPY,v=Wa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wS++}),this.uuid=Ho(),this.name="",this.source=new ev(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=h,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=m,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==G_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Gh:t.x=t.x-Math.floor(t.x);break;case Es:t.x=t.x<0?0:1;break;case Vh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Gh:t.y=t.y-Math.floor(t.y);break;case Es:t.y=t.y<0?0:1;break;case Vh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=G_;Xn.DEFAULT_ANISOTROPY=1;class $e{constructor(t=0,i=0,s=0,l=1){$e.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*u,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*u,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*u,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const m=t.elements,p=m[0],v=m[4],_=m[8],x=m[1],M=m[5],E=m[9],A=m[2],y=m[6],g=m[10];if(Math.abs(v-x)<.01&&Math.abs(_-A)<.01&&Math.abs(E-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(_+A)<.1&&Math.abs(E+y)<.1&&Math.abs(p+M+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const U=(p+1)/2,R=(M+1)/2,q=(g+1)/2,B=(v+x)/4,I=(_+A)/4,H=(E+y)/4;return U>R&&U>q?U<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(U),l=B/s,u=I/s):R>q?R<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(R),s=B/l,u=H/l):q<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(q),s=I/u,l=H/u),this.set(s,l,u,i),this}let O=Math.sqrt((y-E)*(y-E)+(_-A)*(_-A)+(x-v)*(x-v));return Math.abs(O)<.001&&(O=1),this.x=(y-E)/O,this.y=(_-A)/O,this.z=(x-v)/O,this.w=Math.acos((p+M+g-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class CS extends Ur{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new $e(0,0,t,i),this.scissorTest=!1,this.viewport=new $e(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Oi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const u=new Xn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);u.flipY=!1,u.generateMipmaps=s.generateMipmaps,u.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=u.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,l=t.textures.length;s<l;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new ev(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class As extends CS{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class nv extends Xn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class DS extends Xn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Ri,this.minFilter=Ri,this.wrapR=Es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Go{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,h,d){let m=s[l+0],p=s[l+1],v=s[l+2],_=s[l+3];const x=u[h+0],M=u[h+1],E=u[h+2],A=u[h+3];if(d===0){t[i+0]=m,t[i+1]=p,t[i+2]=v,t[i+3]=_;return}if(d===1){t[i+0]=x,t[i+1]=M,t[i+2]=E,t[i+3]=A;return}if(_!==A||m!==x||p!==M||v!==E){let y=1-d;const g=m*x+p*M+v*E+_*A,O=g>=0?1:-1,U=1-g*g;if(U>Number.EPSILON){const q=Math.sqrt(U),B=Math.atan2(q,g*O);y=Math.sin(y*B)/q,d=Math.sin(d*B)/q}const R=d*O;if(m=m*y+x*R,p=p*y+M*R,v=v*y+E*R,_=_*y+A*R,y===1-d){const q=1/Math.sqrt(m*m+p*p+v*v+_*_);m*=q,p*=q,v*=q,_*=q}}t[i]=m,t[i+1]=p,t[i+2]=v,t[i+3]=_}static multiplyQuaternionsFlat(t,i,s,l,u,h){const d=s[l],m=s[l+1],p=s[l+2],v=s[l+3],_=u[h],x=u[h+1],M=u[h+2],E=u[h+3];return t[i]=d*E+v*_+m*M-p*x,t[i+1]=m*E+v*x+p*_-d*M,t[i+2]=p*E+v*M+d*x-m*_,t[i+3]=v*E-d*_-m*x-p*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,h=t._order,d=Math.cos,m=Math.sin,p=d(s/2),v=d(l/2),_=d(u/2),x=m(s/2),M=m(l/2),E=m(u/2);switch(h){case"XYZ":this._x=x*v*_+p*M*E,this._y=p*M*_-x*v*E,this._z=p*v*E+x*M*_,this._w=p*v*_-x*M*E;break;case"YXZ":this._x=x*v*_+p*M*E,this._y=p*M*_-x*v*E,this._z=p*v*E-x*M*_,this._w=p*v*_+x*M*E;break;case"ZXY":this._x=x*v*_-p*M*E,this._y=p*M*_+x*v*E,this._z=p*v*E+x*M*_,this._w=p*v*_-x*M*E;break;case"ZYX":this._x=x*v*_-p*M*E,this._y=p*M*_+x*v*E,this._z=p*v*E-x*M*_,this._w=p*v*_+x*M*E;break;case"YZX":this._x=x*v*_+p*M*E,this._y=p*M*_+x*v*E,this._z=p*v*E-x*M*_,this._w=p*v*_-x*M*E;break;case"XZY":this._x=x*v*_-p*M*E,this._y=p*M*_-x*v*E,this._z=p*v*E+x*M*_,this._w=p*v*_+x*M*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],h=i[1],d=i[5],m=i[9],p=i[2],v=i[6],_=i[10],x=s+d+_;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-m)*M,this._y=(u-p)*M,this._z=(h-l)*M}else if(s>d&&s>_){const M=2*Math.sqrt(1+s-d-_);this._w=(v-m)/M,this._x=.25*M,this._y=(l+h)/M,this._z=(u+p)/M}else if(d>_){const M=2*Math.sqrt(1+d-s-_);this._w=(u-p)/M,this._x=(l+h)/M,this._y=.25*M,this._z=(m+v)/M}else{const M=2*Math.sqrt(1+_-s-d);this._w=(h-l)/M,this._x=(u+p)/M,this._y=(m+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Vn(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,h=t._w,d=i._x,m=i._y,p=i._z,v=i._w;return this._x=s*v+h*d+l*p-u*m,this._y=l*v+h*m+u*d-s*p,this._z=u*v+h*p+s*m-l*d,this._w=h*v-s*d-l*m-u*p,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,u=this._z,h=this._w;let d=h*t._w+s*t._x+l*t._y+u*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=s,this._y=l,this._z=u,this;const m=1-d*d;if(m<=Number.EPSILON){const M=1-i;return this._w=M*h+i*this._w,this._x=M*s+i*this._x,this._y=M*l+i*this._y,this._z=M*u+i*this._z,this.normalize(),this}const p=Math.sqrt(m),v=Math.atan2(p,d),_=Math.sin((1-i)*v)/p,x=Math.sin(i*v)/p;return this._w=h*_+this._w*x,this._x=s*_+this._x*x,this._y=l*_+this._y*x,this._z=u*_+this._z*x,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(t=0,i=0,s=0){$.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Gg.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Gg.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,h=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*h,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*h,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,h=t.y,d=t.z,m=t.w,p=2*(h*l-d*s),v=2*(d*i-u*l),_=2*(u*s-h*i);return this.x=i+m*p+h*_-d*v,this.y=s+m*v+d*p-u*_,this.z=l+m*_+u*v-h*p,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,h=i.x,d=i.y,m=i.z;return this.x=l*m-u*d,this.y=u*h-s*m,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return ih.copy(this).projectOnVector(t),this.sub(ih)}reflect(t){return this.sub(ih.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Vn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ih=new $,Gg=new Go;class Vo{constructor(t=new $(1/0,1/0,1/0),i=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Si.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Si.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Si.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=u.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,Si):Si.fromBufferAttribute(u,h),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),tc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),tc.copy(s.boundingBox)),tc.applyMatrix4(t.matrixWorld),this.union(tc)}const l=t.children;for(let u=0,h=l.length;u<h;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Co),ec.subVectors(this.max,Co),lr.subVectors(t.a,Co),cr.subVectors(t.b,Co),ur.subVectors(t.c,Co),Fa.subVectors(cr,lr),Ha.subVectors(ur,cr),ps.subVectors(lr,ur);let i=[0,-Fa.z,Fa.y,0,-Ha.z,Ha.y,0,-ps.z,ps.y,Fa.z,0,-Fa.x,Ha.z,0,-Ha.x,ps.z,0,-ps.x,-Fa.y,Fa.x,0,-Ha.y,Ha.x,0,-ps.y,ps.x,0];return!ah(i,lr,cr,ur,ec)||(i=[1,0,0,0,1,0,0,0,1],!ah(i,lr,cr,ur,ec))?!1:(nc.crossVectors(Fa,Ha),i=[nc.x,nc.y,nc.z],ah(i,lr,cr,ur,ec))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ea[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ea[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ea[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ea[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ea[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ea[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ea[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ea[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ea),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ea=[new $,new $,new $,new $,new $,new $,new $,new $],Si=new $,tc=new Vo,lr=new $,cr=new $,ur=new $,Fa=new $,Ha=new $,ps=new $,Co=new $,ec=new $,nc=new $,ms=new $;function ah(o,t,i,s,l){for(let u=0,h=o.length-3;u<=h;u+=3){ms.fromArray(o,u);const d=l.x*Math.abs(ms.x)+l.y*Math.abs(ms.y)+l.z*Math.abs(ms.z),m=t.dot(ms),p=i.dot(ms),v=s.dot(ms);if(Math.max(-Math.max(m,p,v),Math.min(m,p,v))>d)return!1}return!0}const US=new Vo,Do=new $,sh=new $;class Ic{constructor(t=new $,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):US.setFromPoints(t).getCenter(s);let l=0;for(let u=0,h=t.length;u<h;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Do.subVectors(t,this.center);const i=Do.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Do,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Do.copy(t.center).add(sh)),this.expandByPoint(Do.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const na=new $,rh=new $,ic=new $,Ga=new $,oh=new $,ac=new $,lh=new $;class Ad{constructor(t=new $,i=new $(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,na)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=na.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(na.copy(this.origin).addScaledVector(this.direction,i),na.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){rh.copy(t).add(i).multiplyScalar(.5),ic.copy(i).sub(t).normalize(),Ga.copy(this.origin).sub(rh);const u=t.distanceTo(i)*.5,h=-this.direction.dot(ic),d=Ga.dot(this.direction),m=-Ga.dot(ic),p=Ga.lengthSq(),v=Math.abs(1-h*h);let _,x,M,E;if(v>0)if(_=h*m-d,x=h*d-m,E=u*v,_>=0)if(x>=-E)if(x<=E){const A=1/v;_*=A,x*=A,M=_*(_+h*x+2*d)+x*(h*_+x+2*m)+p}else x=u,_=Math.max(0,-(h*x+d)),M=-_*_+x*(x+2*m)+p;else x=-u,_=Math.max(0,-(h*x+d)),M=-_*_+x*(x+2*m)+p;else x<=-E?(_=Math.max(0,-(-h*u+d)),x=_>0?-u:Math.min(Math.max(-u,-m),u),M=-_*_+x*(x+2*m)+p):x<=E?(_=0,x=Math.min(Math.max(-u,-m),u),M=x*(x+2*m)+p):(_=Math.max(0,-(h*u+d)),x=_>0?u:Math.min(Math.max(-u,-m),u),M=-_*_+x*(x+2*m)+p);else x=h>0?-u:u,_=Math.max(0,-(h*x+d)),M=-_*_+x*(x+2*m)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(rh).addScaledVector(ic,x),M}intersectSphere(t,i){na.subVectors(t.center,this.origin);const s=na.dot(this.direction),l=na.dot(na)-s*s,u=t.radius*t.radius;if(l>u)return null;const h=Math.sqrt(u-l),d=s-h,m=s+h;return m<0?null:d<0?this.at(m,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,h,d,m;const p=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,x=this.origin;return p>=0?(s=(t.min.x-x.x)*p,l=(t.max.x-x.x)*p):(s=(t.max.x-x.x)*p,l=(t.min.x-x.x)*p),v>=0?(u=(t.min.y-x.y)*v,h=(t.max.y-x.y)*v):(u=(t.max.y-x.y)*v,h=(t.min.y-x.y)*v),s>h||u>l||((u>s||isNaN(s))&&(s=u),(h<l||isNaN(l))&&(l=h),_>=0?(d=(t.min.z-x.z)*_,m=(t.max.z-x.z)*_):(d=(t.max.z-x.z)*_,m=(t.min.z-x.z)*_),s>m||d>l)||((d>s||s!==s)&&(s=d),(m<l||l!==l)&&(l=m),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,na)!==null}intersectTriangle(t,i,s,l,u){oh.subVectors(i,t),ac.subVectors(s,t),lh.crossVectors(oh,ac);let h=this.direction.dot(lh),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Ga.subVectors(this.origin,t);const m=d*this.direction.dot(ac.crossVectors(Ga,ac));if(m<0)return null;const p=d*this.direction.dot(oh.cross(Ga));if(p<0||m+p>h)return null;const v=-d*Ga.dot(lh);return v<0?null:this.at(v/h,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(t,i,s,l,u,h,d,m,p,v,_,x,M,E,A,y){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,h,d,m,p,v,_,x,M,E,A,y)}set(t,i,s,l,u,h,d,m,p,v,_,x,M,E,A,y){const g=this.elements;return g[0]=t,g[4]=i,g[8]=s,g[12]=l,g[1]=u,g[5]=h,g[9]=d,g[13]=m,g[2]=p,g[6]=v,g[10]=_,g[14]=x,g[3]=M,g[7]=E,g[11]=A,g[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/fr.setFromMatrixColumn(t,0).length(),u=1/fr.setFromMatrixColumn(t,1).length(),h=1/fr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,h=Math.cos(s),d=Math.sin(s),m=Math.cos(l),p=Math.sin(l),v=Math.cos(u),_=Math.sin(u);if(t.order==="XYZ"){const x=h*v,M=h*_,E=d*v,A=d*_;i[0]=m*v,i[4]=-m*_,i[8]=p,i[1]=M+E*p,i[5]=x-A*p,i[9]=-d*m,i[2]=A-x*p,i[6]=E+M*p,i[10]=h*m}else if(t.order==="YXZ"){const x=m*v,M=m*_,E=p*v,A=p*_;i[0]=x+A*d,i[4]=E*d-M,i[8]=h*p,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=M*d-E,i[6]=A+x*d,i[10]=h*m}else if(t.order==="ZXY"){const x=m*v,M=m*_,E=p*v,A=p*_;i[0]=x-A*d,i[4]=-h*_,i[8]=E+M*d,i[1]=M+E*d,i[5]=h*v,i[9]=A-x*d,i[2]=-h*p,i[6]=d,i[10]=h*m}else if(t.order==="ZYX"){const x=h*v,M=h*_,E=d*v,A=d*_;i[0]=m*v,i[4]=E*p-M,i[8]=x*p+A,i[1]=m*_,i[5]=A*p+x,i[9]=M*p-E,i[2]=-p,i[6]=d*m,i[10]=h*m}else if(t.order==="YZX"){const x=h*m,M=h*p,E=d*m,A=d*p;i[0]=m*v,i[4]=A-x*_,i[8]=E*_+M,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-p*v,i[6]=M*_+E,i[10]=x-A*_}else if(t.order==="XZY"){const x=h*m,M=h*p,E=d*m,A=d*p;i[0]=m*v,i[4]=-_,i[8]=p*v,i[1]=x*_+A,i[5]=h*v,i[9]=M*_-E,i[2]=E*_-M,i[6]=d*v,i[10]=A*_+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(LS,t,NS)}lookAt(t,i,s){const l=this.elements;return Jn.subVectors(t,i),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Va.crossVectors(s,Jn),Va.lengthSq()===0&&(Math.abs(s.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Va.crossVectors(s,Jn)),Va.normalize(),sc.crossVectors(Jn,Va),l[0]=Va.x,l[4]=sc.x,l[8]=Jn.x,l[1]=Va.y,l[5]=sc.y,l[9]=Jn.y,l[2]=Va.z,l[6]=sc.z,l[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,h=s[0],d=s[4],m=s[8],p=s[12],v=s[1],_=s[5],x=s[9],M=s[13],E=s[2],A=s[6],y=s[10],g=s[14],O=s[3],U=s[7],R=s[11],q=s[15],B=l[0],I=l[4],H=l[8],C=l[12],b=l[1],z=l[5],F=l[9],W=l[13],Z=l[2],nt=l[6],D=l[10],V=l[14],X=l[3],gt=l[7],mt=l[11],P=l[15];return u[0]=h*B+d*b+m*Z+p*X,u[4]=h*I+d*z+m*nt+p*gt,u[8]=h*H+d*F+m*D+p*mt,u[12]=h*C+d*W+m*V+p*P,u[1]=v*B+_*b+x*Z+M*X,u[5]=v*I+_*z+x*nt+M*gt,u[9]=v*H+_*F+x*D+M*mt,u[13]=v*C+_*W+x*V+M*P,u[2]=E*B+A*b+y*Z+g*X,u[6]=E*I+A*z+y*nt+g*gt,u[10]=E*H+A*F+y*D+g*mt,u[14]=E*C+A*W+y*V+g*P,u[3]=O*B+U*b+R*Z+q*X,u[7]=O*I+U*z+R*nt+q*gt,u[11]=O*H+U*F+R*D+q*mt,u[15]=O*C+U*W+R*V+q*P,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],h=t[1],d=t[5],m=t[9],p=t[13],v=t[2],_=t[6],x=t[10],M=t[14],E=t[3],A=t[7],y=t[11],g=t[15];return E*(+u*m*_-l*p*_-u*d*x+s*p*x+l*d*M-s*m*M)+A*(+i*m*M-i*p*x+u*h*x-l*h*M+l*p*v-u*m*v)+y*(+i*p*_-i*d*M-u*h*_+s*h*M+u*d*v-s*p*v)+g*(-l*d*v-i*m*_+i*d*x+l*h*_-s*h*x+s*m*v)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],h=t[4],d=t[5],m=t[6],p=t[7],v=t[8],_=t[9],x=t[10],M=t[11],E=t[12],A=t[13],y=t[14],g=t[15],O=_*y*p-A*x*p+A*m*M-d*y*M-_*m*g+d*x*g,U=E*x*p-v*y*p-E*m*M+h*y*M+v*m*g-h*x*g,R=v*A*p-E*_*p+E*d*M-h*A*M-v*d*g+h*_*g,q=E*_*m-v*A*m-E*d*x+h*A*x+v*d*y-h*_*y,B=i*O+s*U+l*R+u*q;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/B;return t[0]=O*I,t[1]=(A*x*u-_*y*u-A*l*M+s*y*M+_*l*g-s*x*g)*I,t[2]=(d*y*u-A*m*u+A*l*p-s*y*p-d*l*g+s*m*g)*I,t[3]=(_*m*u-d*x*u-_*l*p+s*x*p+d*l*M-s*m*M)*I,t[4]=U*I,t[5]=(v*y*u-E*x*u+E*l*M-i*y*M-v*l*g+i*x*g)*I,t[6]=(E*m*u-h*y*u-E*l*p+i*y*p+h*l*g-i*m*g)*I,t[7]=(h*x*u-v*m*u+v*l*p-i*x*p-h*l*M+i*m*M)*I,t[8]=R*I,t[9]=(E*_*u-v*A*u-E*s*M+i*A*M+v*s*g-i*_*g)*I,t[10]=(h*A*u-E*d*u+E*s*p-i*A*p-h*s*g+i*d*g)*I,t[11]=(v*d*u-h*_*u-v*s*p+i*_*p+h*s*M-i*d*M)*I,t[12]=q*I,t[13]=(v*A*l-E*_*l+E*s*x-i*A*x-v*s*y+i*_*y)*I,t[14]=(E*d*l-h*A*l-E*s*m+i*A*m+h*s*y-i*d*y)*I,t[15]=(h*_*l-v*d*l+v*s*m-i*_*m-h*s*x+i*d*x)*I,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,h=t.x,d=t.y,m=t.z,p=u*h,v=u*d;return this.set(p*h+s,p*d-l*m,p*m+l*d,0,p*d+l*m,v*d+s,v*m-l*h,0,p*m-l*d,v*m+l*h,u*m*m+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,h){return this.set(1,s,u,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,h=i._y,d=i._z,m=i._w,p=u+u,v=h+h,_=d+d,x=u*p,M=u*v,E=u*_,A=h*v,y=h*_,g=d*_,O=m*p,U=m*v,R=m*_,q=s.x,B=s.y,I=s.z;return l[0]=(1-(A+g))*q,l[1]=(M+R)*q,l[2]=(E-U)*q,l[3]=0,l[4]=(M-R)*B,l[5]=(1-(x+g))*B,l[6]=(y+O)*B,l[7]=0,l[8]=(E+U)*I,l[9]=(y-O)*I,l[10]=(1-(x+A))*I,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let u=fr.set(l[0],l[1],l[2]).length();const h=fr.set(l[4],l[5],l[6]).length(),d=fr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(u=-u),t.x=l[12],t.y=l[13],t.z=l[14],Mi.copy(this);const p=1/u,v=1/h,_=1/d;return Mi.elements[0]*=p,Mi.elements[1]*=p,Mi.elements[2]*=p,Mi.elements[4]*=v,Mi.elements[5]*=v,Mi.elements[6]*=v,Mi.elements[8]*=_,Mi.elements[9]*=_,Mi.elements[10]*=_,i.setFromRotationMatrix(Mi),s.x=u,s.y=h,s.z=d,this}makePerspective(t,i,s,l,u,h,d=ua){const m=this.elements,p=2*u/(i-t),v=2*u/(s-l),_=(i+t)/(i-t),x=(s+l)/(s-l);let M,E;if(d===ua)M=-(h+u)/(h-u),E=-2*h*u/(h-u);else if(d===wc)M=-h/(h-u),E=-h*u/(h-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return m[0]=p,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=v,m[9]=x,m[13]=0,m[2]=0,m[6]=0,m[10]=M,m[14]=E,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(t,i,s,l,u,h,d=ua){const m=this.elements,p=1/(i-t),v=1/(s-l),_=1/(h-u),x=(i+t)*p,M=(s+l)*v;let E,A;if(d===ua)E=(h+u)*_,A=-2*_;else if(d===wc)E=u*_,A=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return m[0]=2*p,m[4]=0,m[8]=0,m[12]=-x,m[1]=0,m[5]=2*v,m[9]=0,m[13]=-M,m[2]=0,m[6]=0,m[10]=A,m[14]=-E,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const fr=new $,Mi=new Ye,LS=new $(0,0,0),NS=new $(1,1,1),Va=new $,sc=new $,Jn=new $,Vg=new Ye,kg=new Go;class zi{constructor(t=0,i=0,s=0,l=zi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],h=l[4],d=l[8],m=l[1],p=l[5],v=l[9],_=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(Vn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-h,u)):(this._x=Math.atan2(x,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Vn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(m,p)):(this._y=Math.atan2(-_,u),this._z=0);break;case"ZXY":this._x=Math.asin(Vn(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-_,M),this._z=Math.atan2(-h,p)):(this._y=0,this._z=Math.atan2(m,u));break;case"ZYX":this._y=Math.asin(-Vn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(m,u)):(this._x=0,this._z=Math.atan2(-h,p));break;case"YZX":this._z=Math.asin(Vn(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-_,u)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-Vn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(x,p),this._y=Math.atan2(d,u)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Vg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vg,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return kg.setFromEuler(this),this.setFromQuaternion(kg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zi.DEFAULT_ORDER="XYZ";class Rd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let OS=0;const Xg=new $,hr=new Go,ia=new Ye,rc=new $,Uo=new $,zS=new $,PS=new Go,Wg=new $(1,0,0),qg=new $(0,1,0),Yg=new $(0,0,1),jg={type:"added"},IS={type:"removed"},dr={type:"childadded",child:null},ch={type:"childremoved",child:null};class fn extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:OS++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=fn.DEFAULT_UP.clone();const t=new $,i=new zi,s=new Go,l=new $(1,1,1);function u(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ye},normalMatrix:{value:new he}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return hr.setFromAxisAngle(t,i),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,i){return hr.setFromAxisAngle(t,i),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Wg,t)}rotateY(t){return this.rotateOnAxis(qg,t)}rotateZ(t){return this.rotateOnAxis(Yg,t)}translateOnAxis(t,i){return Xg.copy(t).applyQuaternion(this.quaternion),this.position.add(Xg.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Wg,t)}translateY(t){return this.translateOnAxis(qg,t)}translateZ(t){return this.translateOnAxis(Yg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ia.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?rc.copy(t):rc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ia.lookAt(Uo,rc,this.up):ia.lookAt(rc,Uo,this.up),this.quaternion.setFromRotationMatrix(ia),l&&(ia.extractRotation(l.matrixWorld),hr.setFromRotationMatrix(ia),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jg),dr.child=t,this.dispatchEvent(dr),dr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(IS),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ia.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ia.multiply(t.parent.matrixWorld)),t.applyMatrix4(ia),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jg),dr.child=t,this.dispatchEvent(dr),dr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,t,zS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,PS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let u=0,h=l.length;u<h;u++)l[u].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function u(d,m){return d[m.uuid]===void 0&&(d[m.uuid]=m.toJSON(t)),m.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const m=d.shapes;if(Array.isArray(m))for(let p=0,v=m.length;p<v;p++){const _=m[p];u(t.shapes,_)}else u(t.shapes,m)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let m=0,p=this.material.length;m<p;m++)d.push(u(t.materials,this.material[m]));l.material=d}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const m=this.animations[d];l.animations.push(u(t.animations,m))}}if(i){const d=h(t.geometries),m=h(t.materials),p=h(t.textures),v=h(t.images),_=h(t.shapes),x=h(t.skeletons),M=h(t.animations),E=h(t.nodes);d.length>0&&(s.geometries=d),m.length>0&&(s.materials=m),p.length>0&&(s.textures=p),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const m=[];for(const p in d){const v=d[p];delete v.metadata,m.push(v)}return m}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}fn.DEFAULT_UP=new $(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new $,aa=new $,uh=new $,sa=new $,pr=new $,mr=new $,Zg=new $,fh=new $,hh=new $,dh=new $,ph=new $e,mh=new $e,gh=new $e;class bi{constructor(t=new $,i=new $,s=new $){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Ei.subVectors(t,i),l.cross(Ei);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){Ei.subVectors(l,i),aa.subVectors(s,i),uh.subVectors(t,i);const h=Ei.dot(Ei),d=Ei.dot(aa),m=Ei.dot(uh),p=aa.dot(aa),v=aa.dot(uh),_=h*p-d*d;if(_===0)return u.set(0,0,0),null;const x=1/_,M=(p*m-d*v)*x,E=(h*v-d*m)*x;return u.set(1-M-E,E,M)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,sa)===null?!1:sa.x>=0&&sa.y>=0&&sa.x+sa.y<=1}static getInterpolation(t,i,s,l,u,h,d,m){return this.getBarycoord(t,i,s,l,sa)===null?(m.x=0,m.y=0,"z"in m&&(m.z=0),"w"in m&&(m.w=0),null):(m.setScalar(0),m.addScaledVector(u,sa.x),m.addScaledVector(h,sa.y),m.addScaledVector(d,sa.z),m)}static getInterpolatedAttribute(t,i,s,l,u,h){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,i),mh.fromBufferAttribute(t,s),gh.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(ph,u.x),h.addScaledVector(mh,u.y),h.addScaledVector(gh,u.z),h}static isFrontFacing(t,i,s,l){return Ei.subVectors(s,i),aa.subVectors(t,i),Ei.cross(aa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),aa.subVectors(this.a,this.b),Ei.cross(aa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return bi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return bi.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let h,d;pr.subVectors(l,s),mr.subVectors(u,s),fh.subVectors(t,s);const m=pr.dot(fh),p=mr.dot(fh);if(m<=0&&p<=0)return i.copy(s);hh.subVectors(t,l);const v=pr.dot(hh),_=mr.dot(hh);if(v>=0&&_<=v)return i.copy(l);const x=m*_-v*p;if(x<=0&&m>=0&&v<=0)return h=m/(m-v),i.copy(s).addScaledVector(pr,h);dh.subVectors(t,u);const M=pr.dot(dh),E=mr.dot(dh);if(E>=0&&M<=E)return i.copy(u);const A=M*p-m*E;if(A<=0&&p>=0&&E<=0)return d=p/(p-E),i.copy(s).addScaledVector(mr,d);const y=v*E-M*_;if(y<=0&&_-v>=0&&M-E>=0)return Zg.subVectors(u,l),d=(_-v)/(_-v+(M-E)),i.copy(l).addScaledVector(Zg,d);const g=1/(y+A+x);return h=A*g,d=x*g,i.copy(s).addScaledVector(pr,h).addScaledVector(mr,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ka={h:0,s:0,l:0},oc={h:0,s:0,l:0};function _h(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class ye{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=di){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Re.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=Re.workingColorSpace){return this.r=t,this.g=i,this.b=s,Re.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=Re.workingColorSpace){if(t=SS(t,1),i=Vn(i,0,1),s=Vn(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,h=2*s-u;this.r=_h(h,u,t+1/3),this.g=_h(h,u,t),this.b=_h(h,u,t-1/3)}return Re.toWorkingColorSpace(this,l),this}setStyle(t,i=di){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,i);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],h=u.length;if(h===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(u,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=di){const s=iv[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ha(t.r),this.g=ha(t.g),this.b=ha(t.b),this}copyLinearToSRGB(t){return this.r=Er(t.r),this.g=Er(t.g),this.b=Er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=di){return Re.fromWorkingColorSpace(Cn.copy(this),t),Math.round(Vn(Cn.r*255,0,255))*65536+Math.round(Vn(Cn.g*255,0,255))*256+Math.round(Vn(Cn.b*255,0,255))}getHexString(t=di){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Re.workingColorSpace){Re.fromWorkingColorSpace(Cn.copy(this),i);const s=Cn.r,l=Cn.g,u=Cn.b,h=Math.max(s,l,u),d=Math.min(s,l,u);let m,p;const v=(d+h)/2;if(d===h)m=0,p=0;else{const _=h-d;switch(p=v<=.5?_/(h+d):_/(2-h-d),h){case s:m=(l-u)/_+(l<u?6:0);break;case l:m=(u-s)/_+2;break;case u:m=(s-l)/_+4;break}m/=6}return t.h=m,t.s=p,t.l=v,t}getRGB(t,i=Re.workingColorSpace){return Re.fromWorkingColorSpace(Cn.copy(this),i),t.r=Cn.r,t.g=Cn.g,t.b=Cn.b,t}getStyle(t=di){Re.fromWorkingColorSpace(Cn.copy(this),t);const i=Cn.r,s=Cn.g,l=Cn.b;return t!==di?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(ka),this.setHSL(ka.h+t,ka.s+i,ka.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(ka),t.getHSL(oc);const s=th(ka.h,oc.h,i),l=th(ka.s,oc.s,i),u=th(ka.l,oc.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new ye;ye.NAMES=iv;let BS=0;class Lr extends Ur{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BS++}),this.uuid=Ho(),this.name="",this.blending=Sr,this.side=ja,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Uh,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ye(0,0,0),this.blendAlpha=0,this.depthFunc=Tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lg,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rr,this.stencilZFail=rr,this.stencilZPass=rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Sr&&(s.blending=this.blending),this.side!==ja&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Dh&&(s.blendSrc=this.blendSrc),this.blendDst!==Uh&&(s.blendDst=this.blendDst),this.blendEquation!==Ss&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Tr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lg&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==rr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==rr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const h=[];for(const d in u){const m=u[d];delete m.metadata,h.push(m)}return h}if(i){const u=l(t.textures),h=l(t.images);u.length>0&&(s.textures=u),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Uc extends Lr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=F_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const on=new $,lc=new Se;class pi{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=Ng,this.updateRanges=[],this.gpuType=ca,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)lc.fromBufferAttribute(this,i),lc.applyMatrix3(t),this.setXY(i,lc.x,lc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)on.fromBufferAttribute(this,i),on.applyMatrix3(t),this.setXYZ(i,on.x,on.y,on.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)on.fromBufferAttribute(this,i),on.applyMatrix4(t),this.setXYZ(i,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)on.fromBufferAttribute(this,i),on.applyNormalMatrix(t),this.setXYZ(i,on.x,on.y,on.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)on.fromBufferAttribute(this,i),on.transformDirection(t),this.setXYZ(i,on.x,on.y,on.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=wo(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Hn(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=wo(i,this.array)),i}setX(t,i){return this.normalized&&(i=Hn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=wo(i,this.array)),i}setY(t,i){return this.normalized&&(i=Hn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=wo(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Hn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=wo(i,this.array)),i}setW(t,i){return this.normalized&&(i=Hn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Hn(i,this.array),s=Hn(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Hn(i,this.array),s=Hn(s,this.array),l=Hn(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=Hn(i,this.array),s=Hn(s,this.array),l=Hn(l,this.array),u=Hn(u,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ng&&(t.usage=this.usage),t}}class av extends pi{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class sv extends pi{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Xe extends pi{constructor(t,i,s){super(new Float32Array(t),i,s)}}let FS=0;const hi=new Ye,vh=new fn,gr=new $,$n=new Vo,Lo=new Vo,gn=new $;class Ln extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:FS++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tv(t)?sv:av)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new he().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,i,s){return hi.makeTranslation(t,i,s),this.applyMatrix4(hi),this}scale(t,i,s){return hi.makeScale(t,i,s),this.applyMatrix4(hi),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gr).negate(),this.translate(gr.x,gr.y,gr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Xe(s,3))}else{for(let s=0,l=i.count;s<l;s++){const u=t[s];i.setXYZ(s,u.x,u.y,u.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];$n.setFromBufferAttribute(u),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ic);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const s=this.boundingSphere.center;if($n.setFromBufferAttribute(t),i)for(let u=0,h=i.length;u<h;u++){const d=i[u];Lo.setFromBufferAttribute(d),this.morphTargetsRelative?(gn.addVectors($n.min,Lo.min),$n.expandByPoint(gn),gn.addVectors($n.max,Lo.max),$n.expandByPoint(gn)):($n.expandByPoint(Lo.min),$n.expandByPoint(Lo.max))}$n.getCenter(s);let l=0;for(let u=0,h=t.count;u<h;u++)gn.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(gn));if(i)for(let u=0,h=i.length;u<h;u++){const d=i[u],m=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)gn.fromBufferAttribute(d,p),m&&(gr.fromBufferAttribute(t,p),gn.add(gr)),l=Math.max(l,s.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pi(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],m=[];for(let H=0;H<s.count;H++)d[H]=new $,m[H]=new $;const p=new $,v=new $,_=new $,x=new Se,M=new Se,E=new Se,A=new $,y=new $;function g(H,C,b){p.fromBufferAttribute(s,H),v.fromBufferAttribute(s,C),_.fromBufferAttribute(s,b),x.fromBufferAttribute(u,H),M.fromBufferAttribute(u,C),E.fromBufferAttribute(u,b),v.sub(p),_.sub(p),M.sub(x),E.sub(x);const z=1/(M.x*E.y-E.x*M.y);isFinite(z)&&(A.copy(v).multiplyScalar(E.y).addScaledVector(_,-M.y).multiplyScalar(z),y.copy(_).multiplyScalar(M.x).addScaledVector(v,-E.x).multiplyScalar(z),d[H].add(A),d[C].add(A),d[b].add(A),m[H].add(y),m[C].add(y),m[b].add(y))}let O=this.groups;O.length===0&&(O=[{start:0,count:t.count}]);for(let H=0,C=O.length;H<C;++H){const b=O[H],z=b.start,F=b.count;for(let W=z,Z=z+F;W<Z;W+=3)g(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const U=new $,R=new $,q=new $,B=new $;function I(H){q.fromBufferAttribute(l,H),B.copy(q);const C=d[H];U.copy(C),U.sub(q.multiplyScalar(q.dot(C))).normalize(),R.crossVectors(B,C);const z=R.dot(m[H])<0?-1:1;h.setXYZW(H,U.x,U.y,U.z,z)}for(let H=0,C=O.length;H<C;++H){const b=O[H],z=b.start,F=b.count;for(let W=z,Z=z+F;W<Z;W+=3)I(t.getX(W+0)),I(t.getX(W+1)),I(t.getX(W+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new pi(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const l=new $,u=new $,h=new $,d=new $,m=new $,p=new $,v=new $,_=new $;if(t)for(let x=0,M=t.count;x<M;x+=3){const E=t.getX(x+0),A=t.getX(x+1),y=t.getX(x+2);l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,y),v.subVectors(h,u),_.subVectors(l,u),v.cross(_),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,A),p.fromBufferAttribute(s,y),d.add(v),m.add(v),p.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(A,m.x,m.y,m.z),s.setXYZ(y,p.x,p.y,p.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),h.fromBufferAttribute(i,x+2),v.subVectors(h,u),_.subVectors(l,u),v.cross(_),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)gn.fromBufferAttribute(t,i),gn.normalize(),t.setXYZ(i,gn.x,gn.y,gn.z)}toNonIndexed(){function t(d,m){const p=d.array,v=d.itemSize,_=d.normalized,x=new p.constructor(m.length*v);let M=0,E=0;for(let A=0,y=m.length;A<y;A++){d.isInterleavedBufferAttribute?M=m[A]*d.data.stride+d.offset:M=m[A]*v;for(let g=0;g<v;g++)x[E++]=p[M++]}return new pi(x,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Ln,s=this.index.array,l=this.attributes;for(const d in l){const m=l[d],p=t(m,s);i.setAttribute(d,p)}const u=this.morphAttributes;for(const d in u){const m=[],p=u[d];for(let v=0,_=p.length;v<_;v++){const x=p[v],M=t(x,s);m.push(M)}i.morphAttributes[d]=m}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,m=h.length;d<m;d++){const p=h[d];i.addGroup(p.start,p.count,p.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const m=this.parameters;for(const p in m)m[p]!==void 0&&(t[p]=m[p]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const m in s){const p=s[m];t.data.attributes[m]=p.toJSON(t.data)}const l={};let u=!1;for(const m in this.morphAttributes){const p=this.morphAttributes[m],v=[];for(let _=0,x=p.length;_<x;_++){const M=p[_];v.push(M.toJSON(t.data))}v.length>0&&(l[m]=v,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const p in l){const v=l[p];this.setAttribute(p,v.clone(i))}const u=t.morphAttributes;for(const p in u){const v=[],_=u[p];for(let x=0,M=_.length;x<M;x++)v.push(_[x].clone(i));this.morphAttributes[p]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let p=0,v=h.length;p<v;p++){const _=h[p];this.addGroup(_.start,_.count,_.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const m=t.boundingSphere;return m!==null&&(this.boundingSphere=m.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Kg=new Ye,gs=new Ad,cc=new Ic,Qg=new $,uc=new $,fc=new $,hc=new $,xh=new $,dc=new $,Jg=new $,pc=new $;class jt extends fn{constructor(t=new Ln,i=new Uc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(u&&d){dc.set(0,0,0);for(let m=0,p=u.length;m<p;m++){const v=d[m],_=u[m];v!==0&&(xh.fromBufferAttribute(_,t),h?dc.addScaledVector(xh,v):dc.addScaledVector(xh.sub(i),v))}i.add(dc)}return i}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),cc.copy(s.boundingSphere),cc.applyMatrix4(u),gs.copy(t.ray).recast(t.near),!(cc.containsPoint(gs.origin)===!1&&(gs.intersectSphere(cc,Qg)===null||gs.origin.distanceToSquared(Qg)>(t.far-t.near)**2))&&(Kg.copy(u).invert(),gs.copy(t.ray).applyMatrix4(Kg),!(s.boundingBox!==null&&gs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,gs)))}_computeIntersections(t,i,s){let l;const u=this.geometry,h=this.material,d=u.index,m=u.attributes.position,p=u.attributes.uv,v=u.attributes.uv1,_=u.attributes.normal,x=u.groups,M=u.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const y=x[E],g=h[y.materialIndex],O=Math.max(y.start,M.start),U=Math.min(d.count,Math.min(y.start+y.count,M.start+M.count));for(let R=O,q=U;R<q;R+=3){const B=d.getX(R),I=d.getX(R+1),H=d.getX(R+2);l=mc(this,g,t,s,p,v,_,B,I,H),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(d.count,M.start+M.count);for(let y=E,g=A;y<g;y+=3){const O=d.getX(y),U=d.getX(y+1),R=d.getX(y+2);l=mc(this,h,t,s,p,v,_,O,U,R),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}else if(m!==void 0)if(Array.isArray(h))for(let E=0,A=x.length;E<A;E++){const y=x[E],g=h[y.materialIndex],O=Math.max(y.start,M.start),U=Math.min(m.count,Math.min(y.start+y.count,M.start+M.count));for(let R=O,q=U;R<q;R+=3){const B=R,I=R+1,H=R+2;l=mc(this,g,t,s,p,v,_,B,I,H),l&&(l.faceIndex=Math.floor(R/3),l.face.materialIndex=y.materialIndex,i.push(l))}}else{const E=Math.max(0,M.start),A=Math.min(m.count,M.start+M.count);for(let y=E,g=A;y<g;y+=3){const O=y,U=y+1,R=y+2;l=mc(this,h,t,s,p,v,_,O,U,R),l&&(l.faceIndex=Math.floor(y/3),i.push(l))}}}}function HS(o,t,i,s,l,u,h,d){let m;if(t.side===kn?m=s.intersectTriangle(h,u,l,!0,d):m=s.intersectTriangle(l,u,h,t.side===ja,d),m===null)return null;pc.copy(d),pc.applyMatrix4(o.matrixWorld);const p=i.ray.origin.distanceTo(pc);return p<i.near||p>i.far?null:{distance:p,point:pc.clone(),object:o}}function mc(o,t,i,s,l,u,h,d,m,p){o.getVertexPosition(d,uc),o.getVertexPosition(m,fc),o.getVertexPosition(p,hc);const v=HS(o,t,i,s,uc,fc,hc,Jg);if(v){const _=new $;bi.getBarycoord(Jg,uc,fc,hc,_),l&&(v.uv=bi.getInterpolatedAttribute(l,d,m,p,_,new Se)),u&&(v.uv1=bi.getInterpolatedAttribute(u,d,m,p,_,new Se)),h&&(v.normal=bi.getInterpolatedAttribute(h,d,m,p,_,new $),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:d,b:m,c:p,normal:new $,materialIndex:0};bi.getNormal(uc,fc,hc,x.normal),v.face=x,v.barycoord=_}return v}class ge extends Ln{constructor(t=1,i=1,s=1,l=1,u=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:h};const d=this;l=Math.floor(l),u=Math.floor(u),h=Math.floor(h);const m=[],p=[],v=[],_=[];let x=0,M=0;E("z","y","x",-1,-1,s,i,t,h,u,0),E("z","y","x",1,-1,s,i,-t,h,u,1),E("x","z","y",1,1,t,s,i,l,h,2),E("x","z","y",1,-1,t,s,-i,l,h,3),E("x","y","z",1,-1,t,i,s,l,u,4),E("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(m),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(_,2));function E(A,y,g,O,U,R,q,B,I,H,C){const b=R/I,z=q/H,F=R/2,W=q/2,Z=B/2,nt=I+1,D=H+1;let V=0,X=0;const gt=new $;for(let mt=0;mt<D;mt++){const P=mt*z-W;for(let K=0;K<nt;K++){const _t=K*b-F;gt[A]=_t*O,gt[y]=P*U,gt[g]=Z,p.push(gt.x,gt.y,gt.z),gt[A]=0,gt[y]=0,gt[g]=B>0?1:-1,v.push(gt.x,gt.y,gt.z),_.push(K/I),_.push(1-mt/H),V+=1}}for(let mt=0;mt<H;mt++)for(let P=0;P<I;P++){const K=x+P+nt*mt,_t=x+P+nt*(mt+1),k=x+(P+1)+nt*(mt+1),ot=x+(P+1)+nt*mt;m.push(K,_t,ot),m.push(_t,k,ot),X+=6}d.addGroup(M,X,C),M+=X,x+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Cr(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function Un(o){const t={};for(let i=0;i<o.length;i++){const s=Cr(o[i]);for(const l in s)t[l]=s[l]}return t}function GS(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function rv(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Re.workingColorSpace}const VS={clone:Cr,merge:Un};var kS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Za extends Lr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kS,this.fragmentShader=XS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cr(t.uniforms),this.uniformsGroups=GS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class ov extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ua}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xa=new $,$g=new Se,t_=new Se;class ti extends ov{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Cc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($f*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cc*2*Math.atan(Math.tan($f*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Xa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xa.x,Xa.y).multiplyScalar(-t/Xa.z),Xa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Xa.x,Xa.y).multiplyScalar(-t/Xa.z)}getViewSize(t,i){return this.getViewBounds(t,$g,t_),i.subVectors(t_,$g)}setViewOffset(t,i,s,l,u,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan($f*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const m=h.fullWidth,p=h.fullHeight;u+=h.offsetX*l/m,i-=h.offsetY*s/p,l*=h.width/m,s*=h.height/p}const d=this.filmOffset;d!==0&&(u+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const _r=-90,vr=1;class WS extends fn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ti(_r,vr,t,i);l.layers=this.layers,this.add(l);const u=new ti(_r,vr,t,i);u.layers=this.layers,this.add(u);const h=new ti(_r,vr,t,i);h.layers=this.layers,this.add(h);const d=new ti(_r,vr,t,i);d.layers=this.layers,this.add(d);const m=new ti(_r,vr,t,i);m.layers=this.layers,this.add(m);const p=new ti(_r,vr,t,i);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,h,d,m]=i;for(const p of i)this.remove(p);if(t===ua)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),m.up.set(0,1,0),m.lookAt(0,0,-1);else if(t===wc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),m.up.set(0,-1,0),m.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const p of i)this.add(p),p.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,h,d,m,p,v]=this.children,_=t.getRenderTarget(),x=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,u),t.setRenderTarget(s,1,l),t.render(i,h),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,m),t.setRenderTarget(s,4,l),t.render(i,p),s.texture.generateMipmaps=A,t.setRenderTarget(s,5,l),t.render(i,v),t.setRenderTarget(_,x,M),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class lv extends Xn{constructor(t,i,s,l,u,h,d,m,p,v){t=t!==void 0?t:[],i=i!==void 0?i:br,super(t,i,s,l,u,h,d,m,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qS extends As{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new lv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Oi}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},l=new ge(5,5,5),u=new Za({name:"CubemapFromEquirect",uniforms:Cr(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:kn,blending:Ya});u.uniforms.tEquirect.value=i;const h=new jt(l,u),d=i.minFilter;return i.minFilter===Ts&&(i.minFilter=Oi),new WS(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,s,l){const u=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(u)}}const yh=new $,YS=new $,jS=new he;class la{constructor(t=new $(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=yh.subVectors(s,i).cross(YS.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(yh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/l;return u<0||u>1?null:i.copy(t.start).addScaledVector(s,u)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||jS.getNormalMatrix(t),l=this.coplanarPoint(yh).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _s=new Ic,gc=new $;class wd{constructor(t=new la,i=new la,s=new la,l=new la,u=new la,h=new la){this.planes=[t,i,s,l,u,h]}set(t,i,s,l,u,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(u),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=ua){const s=this.planes,l=t.elements,u=l[0],h=l[1],d=l[2],m=l[3],p=l[4],v=l[5],_=l[6],x=l[7],M=l[8],E=l[9],A=l[10],y=l[11],g=l[12],O=l[13],U=l[14],R=l[15];if(s[0].setComponents(m-u,x-p,y-M,R-g).normalize(),s[1].setComponents(m+u,x+p,y+M,R+g).normalize(),s[2].setComponents(m+h,x+v,y+E,R+O).normalize(),s[3].setComponents(m-h,x-v,y-E,R-O).normalize(),s[4].setComponents(m-d,x-_,y-A,R-U).normalize(),i===ua)s[5].setComponents(m+d,x+_,y+A,R+U).normalize();else if(i===wc)s[5].setComponents(d,_,A,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_s.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),_s.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_s)}intersectsSprite(t){return _s.center.set(0,0,0),_s.radius=.7071067811865476,_s.applyMatrix4(t.matrixWorld),this.intersectsSphere(_s)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(gc.x=l.normal.x>0?t.max.x:t.min.x,gc.y=l.normal.y>0?t.max.y:t.min.y,gc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cv(){let o=null,t=!1,i=null,s=null;function l(u,h){i(u,h),s=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function ZS(o){const t=new WeakMap;function i(d,m){const p=d.array,v=d.usage,_=p.byteLength,x=o.createBuffer();o.bindBuffer(m,x),o.bufferData(m,p,v),d.onUploadCallback();let M;if(p instanceof Float32Array)M=o.FLOAT;else if(p instanceof Uint16Array)d.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(p instanceof Int16Array)M=o.SHORT;else if(p instanceof Uint32Array)M=o.UNSIGNED_INT;else if(p instanceof Int32Array)M=o.INT;else if(p instanceof Int8Array)M=o.BYTE;else if(p instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:x,type:M,bytesPerElement:p.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,m,p){const v=m.array,_=m.updateRanges;if(o.bindBuffer(p,d),_.length===0)o.bufferSubData(p,0,v);else{_.sort((M,E)=>M.start-E.start);let x=0;for(let M=1;M<_.length;M++){const E=_[x],A=_[M];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++x,_[x]=A)}_.length=x+1;for(let M=0,E=_.length;M<E;M++){const A=_[M];o.bufferSubData(p,A.start*v.BYTES_PER_ELEMENT,v,A.start,A.count)}m.clearUpdateRanges()}m.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function u(d){d.isInterleavedBufferAttribute&&(d=d.data);const m=t.get(d);m&&(o.deleteBuffer(m.buffer),t.delete(d))}function h(d,m){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const p=t.get(d);if(p===void 0)t.set(d,i(d,m));else if(p.version<d.version){if(p.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,d,m),p.version=d.version}}return{get:l,remove:u,update:h}}class ko extends Ln{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,h=i/2,d=Math.floor(s),m=Math.floor(l),p=d+1,v=m+1,_=t/d,x=i/m,M=[],E=[],A=[],y=[];for(let g=0;g<v;g++){const O=g*x-h;for(let U=0;U<p;U++){const R=U*_-u;E.push(R,-O,0),A.push(0,0,1),y.push(U/d),y.push(1-g/m)}}for(let g=0;g<m;g++)for(let O=0;O<d;O++){const U=O+p*g,R=O+p*(g+1),q=O+1+p*(g+1),B=O+1+p*g;M.push(U,R,B),M.push(R,q,B)}this.setIndex(M),this.setAttribute("position",new Xe(E,3)),this.setAttribute("normal",new Xe(A,3)),this.setAttribute("uv",new Xe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.width,t.height,t.widthSegments,t.heightSegments)}}var KS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,QS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,JS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$S=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,iM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,aM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,sM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,cM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,uM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,fM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_M=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,xM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,yM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,SM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,MM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,EM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AM="gl_FragColor = linearToOutputTexel( gl_FragColor );",RM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,CM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,DM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,UM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,LM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,NM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,OM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,PM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,BM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,HM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,GM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,VM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,kM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,WM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,YM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,jM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ZM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,KM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,QM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,$M=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tE=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eE=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,sE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,uE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,hE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,pE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,mE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_E=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,vE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,xE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ME=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,EE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,TE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,RE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,CE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,LE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,NE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,OE=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,zE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PE=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,IE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,BE=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,FE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,HE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,GE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,VE=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,kE=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,XE=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,WE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,qE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,YE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ZE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,KE=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$E=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,n1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,i1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,a1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,l1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,c1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,u1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,f1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,h1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,p1=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,m1=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,g1=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_1=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v1=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x1=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,y1=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,S1=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,M1=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,E1=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,T1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b1=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,A1=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,R1=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,w1=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,de={alphahash_fragment:KS,alphahash_pars_fragment:QS,alphamap_fragment:JS,alphamap_pars_fragment:$S,alphatest_fragment:tM,alphatest_pars_fragment:eM,aomap_fragment:nM,aomap_pars_fragment:iM,batching_pars_vertex:aM,batching_vertex:sM,begin_vertex:rM,beginnormal_vertex:oM,bsdfs:lM,iridescence_fragment:cM,bumpmap_pars_fragment:uM,clipping_planes_fragment:fM,clipping_planes_pars_fragment:hM,clipping_planes_pars_vertex:dM,clipping_planes_vertex:pM,color_fragment:mM,color_pars_fragment:gM,color_pars_vertex:_M,color_vertex:vM,common:xM,cube_uv_reflection_fragment:yM,defaultnormal_vertex:SM,displacementmap_pars_vertex:MM,displacementmap_vertex:EM,emissivemap_fragment:TM,emissivemap_pars_fragment:bM,colorspace_fragment:AM,colorspace_pars_fragment:RM,envmap_fragment:wM,envmap_common_pars_fragment:CM,envmap_pars_fragment:DM,envmap_pars_vertex:UM,envmap_physical_pars_fragment:VM,envmap_vertex:LM,fog_vertex:NM,fog_pars_vertex:OM,fog_fragment:zM,fog_pars_fragment:PM,gradientmap_pars_fragment:IM,lightmap_pars_fragment:BM,lights_lambert_fragment:FM,lights_lambert_pars_fragment:HM,lights_pars_begin:GM,lights_toon_fragment:kM,lights_toon_pars_fragment:XM,lights_phong_fragment:WM,lights_phong_pars_fragment:qM,lights_physical_fragment:YM,lights_physical_pars_fragment:jM,lights_fragment_begin:ZM,lights_fragment_maps:KM,lights_fragment_end:QM,logdepthbuf_fragment:JM,logdepthbuf_pars_fragment:$M,logdepthbuf_pars_vertex:tE,logdepthbuf_vertex:eE,map_fragment:nE,map_pars_fragment:iE,map_particle_fragment:aE,map_particle_pars_fragment:sE,metalnessmap_fragment:rE,metalnessmap_pars_fragment:oE,morphinstance_vertex:lE,morphcolor_vertex:cE,morphnormal_vertex:uE,morphtarget_pars_vertex:fE,morphtarget_vertex:hE,normal_fragment_begin:dE,normal_fragment_maps:pE,normal_pars_fragment:mE,normal_pars_vertex:gE,normal_vertex:_E,normalmap_pars_fragment:vE,clearcoat_normal_fragment_begin:xE,clearcoat_normal_fragment_maps:yE,clearcoat_pars_fragment:SE,iridescence_pars_fragment:ME,opaque_fragment:EE,packing:TE,premultiplied_alpha_fragment:bE,project_vertex:AE,dithering_fragment:RE,dithering_pars_fragment:wE,roughnessmap_fragment:CE,roughnessmap_pars_fragment:DE,shadowmap_pars_fragment:UE,shadowmap_pars_vertex:LE,shadowmap_vertex:NE,shadowmask_pars_fragment:OE,skinbase_vertex:zE,skinning_pars_vertex:PE,skinning_vertex:IE,skinnormal_vertex:BE,specularmap_fragment:FE,specularmap_pars_fragment:HE,tonemapping_fragment:GE,tonemapping_pars_fragment:VE,transmission_fragment:kE,transmission_pars_fragment:XE,uv_pars_fragment:WE,uv_pars_vertex:qE,uv_vertex:YE,worldpos_vertex:jE,background_vert:ZE,background_frag:KE,backgroundCube_vert:QE,backgroundCube_frag:JE,cube_vert:$E,cube_frag:t1,depth_vert:e1,depth_frag:n1,distanceRGBA_vert:i1,distanceRGBA_frag:a1,equirect_vert:s1,equirect_frag:r1,linedashed_vert:o1,linedashed_frag:l1,meshbasic_vert:c1,meshbasic_frag:u1,meshlambert_vert:f1,meshlambert_frag:h1,meshmatcap_vert:d1,meshmatcap_frag:p1,meshnormal_vert:m1,meshnormal_frag:g1,meshphong_vert:_1,meshphong_frag:v1,meshphysical_vert:x1,meshphysical_frag:y1,meshtoon_vert:S1,meshtoon_frag:M1,points_vert:E1,points_frag:T1,shadow_vert:b1,shadow_frag:A1,sprite_vert:R1,sprite_frag:w1},zt={common:{diffuse:{value:new ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new ye(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Ni={basic:{uniforms:Un([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Un([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ye(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Un([zt.common,zt.specularmap,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,zt.lights,{emissive:{value:new ye(0)},specular:{value:new ye(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Un([zt.common,zt.envmap,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.roughnessmap,zt.metalnessmap,zt.fog,zt.lights,{emissive:{value:new ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Un([zt.common,zt.aomap,zt.lightmap,zt.emissivemap,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.gradientmap,zt.fog,zt.lights,{emissive:{value:new ye(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Un([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,zt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Un([zt.points,zt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Un([zt.common,zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Un([zt.common,zt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Un([zt.common,zt.bumpmap,zt.normalmap,zt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Un([zt.sprite,zt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:Un([zt.common,zt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:Un([zt.lights,zt.fog,{color:{value:new ye(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Ni.physical={uniforms:Un([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new ye(0)},specularColor:{value:new ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const _c={r:0,b:0,g:0},vs=new zi,C1=new Ye;function D1(o,t,i,s,l,u,h){const d=new ye(0);let m=u===!0?0:1,p,v,_=null,x=0,M=null;function E(O){let U=O.isScene===!0?O.background:null;return U&&U.isTexture&&(U=(O.backgroundBlurriness>0?i:t).get(U)),U}function A(O){let U=!1;const R=E(O);R===null?g(d,m):R&&R.isColor&&(g(R,1),U=!0);const q=o.xr.getEnvironmentBlendMode();q==="additive"?s.buffers.color.setClear(0,0,0,1,h):q==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(O,U){const R=E(U);R&&(R.isCubeTexture||R.mapping===zc)?(v===void 0&&(v=new jt(new ge(1,1,1),new Za({name:"BackgroundCubeMaterial",uniforms:Cr(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(q,B,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),vs.copy(U.backgroundRotation),vs.x*=-1,vs.y*=-1,vs.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),v.material.uniforms.envMap.value=R,v.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(vs)),v.material.toneMapped=Re.getTransfer(R.colorSpace)!==Ve,(_!==R||x!==R.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,_=R,x=R.version,M=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):R&&R.isTexture&&(p===void 0&&(p=new jt(new ko(2,2),new Za({name:"BackgroundMaterial",uniforms:Cr(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:ja,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(p)),p.material.uniforms.t2D.value=R,p.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,p.material.toneMapped=Re.getTransfer(R.colorSpace)!==Ve,R.matrixAutoUpdate===!0&&R.updateMatrix(),p.material.uniforms.uvTransform.value.copy(R.matrix),(_!==R||x!==R.version||M!==o.toneMapping)&&(p.material.needsUpdate=!0,_=R,x=R.version,M=o.toneMapping),p.layers.enableAll(),O.unshift(p,p.geometry,p.material,0,0,null))}function g(O,U){O.getRGB(_c,rv(o)),s.buffers.color.setClear(_c.r,_c.g,_c.b,U,h)}return{getClearColor:function(){return d},setClearColor:function(O,U=1){d.set(O),m=U,g(d,m)},getClearAlpha:function(){return m},setClearAlpha:function(O){m=O,g(d,m)},render:A,addToRenderList:y}}function U1(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,h=!1;function d(b,z,F,W,Z){let nt=!1;const D=_(W,F,z);u!==D&&(u=D,p(u.object)),nt=M(b,W,F,Z),nt&&E(b,W,F,Z),Z!==null&&t.update(Z,o.ELEMENT_ARRAY_BUFFER),(nt||h)&&(h=!1,R(b,z,F,W),Z!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function m(){return o.createVertexArray()}function p(b){return o.bindVertexArray(b)}function v(b){return o.deleteVertexArray(b)}function _(b,z,F){const W=F.wireframe===!0;let Z=s[b.id];Z===void 0&&(Z={},s[b.id]=Z);let nt=Z[z.id];nt===void 0&&(nt={},Z[z.id]=nt);let D=nt[W];return D===void 0&&(D=x(m()),nt[W]=D),D}function x(b){const z=[],F=[],W=[];for(let Z=0;Z<i;Z++)z[Z]=0,F[Z]=0,W[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:F,attributeDivisors:W,object:b,attributes:{},index:null}}function M(b,z,F,W){const Z=u.attributes,nt=z.attributes;let D=0;const V=F.getAttributes();for(const X in V)if(V[X].location>=0){const mt=Z[X];let P=nt[X];if(P===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(P=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(P=b.instanceColor)),mt===void 0||mt.attribute!==P||P&&mt.data!==P.data)return!0;D++}return u.attributesNum!==D||u.index!==W}function E(b,z,F,W){const Z={},nt=z.attributes;let D=0;const V=F.getAttributes();for(const X in V)if(V[X].location>=0){let mt=nt[X];mt===void 0&&(X==="instanceMatrix"&&b.instanceMatrix&&(mt=b.instanceMatrix),X==="instanceColor"&&b.instanceColor&&(mt=b.instanceColor));const P={};P.attribute=mt,mt&&mt.data&&(P.data=mt.data),Z[X]=P,D++}u.attributes=Z,u.attributesNum=D,u.index=W}function A(){const b=u.newAttributes;for(let z=0,F=b.length;z<F;z++)b[z]=0}function y(b){g(b,0)}function g(b,z){const F=u.newAttributes,W=u.enabledAttributes,Z=u.attributeDivisors;F[b]=1,W[b]===0&&(o.enableVertexAttribArray(b),W[b]=1),Z[b]!==z&&(o.vertexAttribDivisor(b,z),Z[b]=z)}function O(){const b=u.newAttributes,z=u.enabledAttributes;for(let F=0,W=z.length;F<W;F++)z[F]!==b[F]&&(o.disableVertexAttribArray(F),z[F]=0)}function U(b,z,F,W,Z,nt,D){D===!0?o.vertexAttribIPointer(b,z,F,Z,nt):o.vertexAttribPointer(b,z,F,W,Z,nt)}function R(b,z,F,W){A();const Z=W.attributes,nt=F.getAttributes(),D=z.defaultAttributeValues;for(const V in nt){const X=nt[V];if(X.location>=0){let gt=Z[V];if(gt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(gt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(gt=b.instanceColor)),gt!==void 0){const mt=gt.normalized,P=gt.itemSize,K=t.get(gt);if(K===void 0)continue;const _t=K.buffer,k=K.type,ot=K.bytesPerElement,pt=k===o.INT||k===o.UNSIGNED_INT||gt.gpuType===yd;if(gt.isInterleavedBufferAttribute){const ft=gt.data,At=ft.stride,Rt=gt.offset;if(ft.isInstancedInterleavedBuffer){for(let Bt=0;Bt<X.locationSize;Bt++)g(X.location+Bt,ft.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Bt=0;Bt<X.locationSize;Bt++)y(X.location+Bt);o.bindBuffer(o.ARRAY_BUFFER,_t);for(let Bt=0;Bt<X.locationSize;Bt++)U(X.location+Bt,P/X.locationSize,k,mt,At*ot,(Rt+P/X.locationSize*Bt)*ot,pt)}else{if(gt.isInstancedBufferAttribute){for(let ft=0;ft<X.locationSize;ft++)g(X.location+ft,gt.meshPerAttribute);b.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let ft=0;ft<X.locationSize;ft++)y(X.location+ft);o.bindBuffer(o.ARRAY_BUFFER,_t);for(let ft=0;ft<X.locationSize;ft++)U(X.location+ft,P/X.locationSize,k,mt,P*ot,P/X.locationSize*ft*ot,pt)}}else if(D!==void 0){const mt=D[V];if(mt!==void 0)switch(mt.length){case 2:o.vertexAttrib2fv(X.location,mt);break;case 3:o.vertexAttrib3fv(X.location,mt);break;case 4:o.vertexAttrib4fv(X.location,mt);break;default:o.vertexAttrib1fv(X.location,mt)}}}}O()}function q(){H();for(const b in s){const z=s[b];for(const F in z){const W=z[F];for(const Z in W)v(W[Z].object),delete W[Z];delete z[F]}delete s[b]}}function B(b){if(s[b.id]===void 0)return;const z=s[b.id];for(const F in z){const W=z[F];for(const Z in W)v(W[Z].object),delete W[Z];delete z[F]}delete s[b.id]}function I(b){for(const z in s){const F=s[z];if(F[b.id]===void 0)continue;const W=F[b.id];for(const Z in W)v(W[Z].object),delete W[Z];delete F[b.id]}}function H(){C(),h=!0,u!==l&&(u=l,p(u.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:H,resetDefaultState:C,dispose:q,releaseStatesOfGeometry:B,releaseStatesOfProgram:I,initAttributes:A,enableAttribute:y,disableUnusedAttributes:O}}function L1(o,t,i){let s;function l(p){s=p}function u(p,v){o.drawArrays(s,p,v),i.update(v,s,1)}function h(p,v,_){_!==0&&(o.drawArraysInstanced(s,p,v,_),i.update(v,s,_))}function d(p,v,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,v,0,_);let M=0;for(let E=0;E<_;E++)M+=v[E];i.update(M,s,1)}function m(p,v,_,x){if(_===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let E=0;E<p.length;E++)h(p[E],v[E],x[E]);else{M.multiDrawArraysInstancedWEBGL(s,p,0,v,0,x,0,_);let E=0;for(let A=0;A<_;A++)E+=v[A]*x[A];i.update(E,s,1)}}this.setMode=l,this.render=u,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=m}function N1(o,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(I){return!(I!==Ai&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const H=I===Fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==da&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ca&&!H)}function m(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=i.precision!==void 0?i.precision:"highp";const v=m(p);v!==p&&(console.warn("THREE.WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const _=i.logarithmicDepthBuffer===!0,x=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),O=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),U=o.getParameter(o.MAX_VARYING_VECTORS),R=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),q=E>0,B=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:m,textureFormatReadable:h,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:y,maxAttributes:g,maxVertexUniforms:O,maxVaryings:U,maxFragmentUniforms:R,vertexTextures:q,maxSamples:B}}function O1(o){const t=this;let i=null,s=0,l=!1,u=!1;const h=new la,d=new he,m={value:null,needsUpdate:!1};this.uniform=m,this.numPlanes=0,this.numIntersection=0,this.init=function(_,x){const M=_.length!==0||x||s!==0||l;return l=x,s=_.length,M},this.beginShadows=function(){u=!0,v(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(_,x){i=v(_,x,0)},this.setState=function(_,x,M){const E=_.clippingPlanes,A=_.clipIntersection,y=_.clipShadows,g=o.get(_);if(!l||E===null||E.length===0||u&&!y)u?v(null):p();else{const O=u?0:s,U=O*4;let R=g.clippingState||null;m.value=R,R=v(E,x,U,M);for(let q=0;q!==U;++q)R[q]=i[q];g.clippingState=R,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=O}};function p(){m.value!==i&&(m.value=i,m.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(_,x,M,E){const A=_!==null?_.length:0;let y=null;if(A!==0){if(y=m.value,E!==!0||y===null){const g=M+A*4,O=x.matrixWorldInverse;d.getNormalMatrix(O),(y===null||y.length<g)&&(y=new Float32Array(g));for(let U=0,R=M;U!==A;++U,R+=4)h.copy(_[U]).applyMatrix4(O,d),h.normal.toArray(y,R),y[R+3]=h.constant}m.value=y,m.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,y}}function z1(o){let t=new WeakMap;function i(h,d){return d===Fh?h.mapping=br:d===Hh&&(h.mapping=Ar),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Fh||d===Hh)if(t.has(h)){const m=t.get(h).texture;return i(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const p=new qS(m.height);return p.fromEquirectangularTexture(o,h),t.set(h,p),h.addEventListener("dispose",l),i(p.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function u(){t=new WeakMap}return{get:s,dispose:u}}class uv extends ov{constructor(t=-1,i=1,s=1,l=-1,u=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,h=s+t,d=l+i,m=l-i;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=p*this.view.offsetX,h=u+p*this.view.width,d-=v*this.view.offsetY,m=d-v*this.view.height}this.projectionMatrix.makeOrthographic(u,h,d,m,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const yr=4,e_=[.125,.215,.35,.446,.526,.582],Ms=20,Sh=new uv,n_=new ye;let Mh=null,Eh=0,Th=0,bh=!1;const ys=(1+Math.sqrt(5))/2,xr=1/ys,i_=[new $(-ys,xr,0),new $(ys,xr,0),new $(-xr,0,ys),new $(xr,0,ys),new $(0,ys,-xr),new $(0,ys,xr),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)];class a_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){Mh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const u=this._allocateTargets();return u.depthBuffer=!0,this._sceneToCubeUV(t,s,l,u),i>0&&this._blur(u,0,0,i),this._applyPMREM(u),this._cleanup(u),u}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=r_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Mh,Eh,Th),this._renderer.xr.enabled=bh,t.scissorTest=!1,vc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===br||t.mapping===Ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Mh=this._renderer.getRenderTarget(),Eh=this._renderer.getActiveCubeFace(),Th=this._renderer.getActiveMipmapLevel(),bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Oi,minFilter:Oi,generateMipmaps:!1,type:Fo,format:Ai,colorSpace:Dr,depthBuffer:!1},l=s_(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=s_(t,i,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=P1(u)),this._blurMaterial=I1(u,t,i)}return l}_compileMaterial(t){const i=new jt(this._lodPlanes[0],t);this._renderer.compile(i,Sh)}_sceneToCubeUV(t,i,s,l){const d=new ti(90,1,i,s),m=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,x=v.toneMapping;v.getClearColor(n_),v.toneMapping=fa,v.autoClear=!1;const M=new Uc({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),E=new jt(new ge,M);let A=!1;const y=t.background;y?y.isColor&&(M.color.copy(y),t.background=null,A=!0):(M.color.copy(n_),A=!0);for(let g=0;g<6;g++){const O=g%3;O===0?(d.up.set(0,m[g],0),d.lookAt(p[g],0,0)):O===1?(d.up.set(0,0,m[g]),d.lookAt(0,p[g],0)):(d.up.set(0,m[g],0),d.lookAt(0,0,p[g]));const U=this._cubeSize;vc(l,O*U,g>2?U:0,U,U),v.setRenderTarget(l),A&&v.render(E,d),v.render(t,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=x,v.autoClear=_,t.background=y}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===br||t.mapping===Ar;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=o_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=r_());const u=l?this._cubemapMaterial:this._equirectMaterial,h=new jt(this._lodPlanes[0],u),d=u.uniforms;d.envMap.value=t;const m=this._cubeSize;vc(i,0,0,3*m,2*m),s.setRenderTarget(i),s.render(h,Sh)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let u=1;u<l;u++){const h=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),d=i_[(l-u-1)%i_.length];this._blur(t,u-1,u,h,d)}i.autoClear=s}_blur(t,i,s,l,u){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",u),this._halfBlur(h,t,s,s,l,"longitudinal",u)}_halfBlur(t,i,s,l,u,h,d){const m=this._renderer,p=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new jt(this._lodPlanes[l],p),x=p.uniforms,M=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*M):2*Math.PI/(2*Ms-1),A=u/E,y=isFinite(u)?1+Math.floor(v*A):Ms;y>Ms&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Ms}`);const g=[];let O=0;for(let I=0;I<Ms;++I){const H=I/A,C=Math.exp(-H*H/2);g.push(C),I===0?O+=C:I<y&&(O+=2*C)}for(let I=0;I<g.length;I++)g[I]=g[I]/O;x.envMap.value=t.texture,x.samples.value=y,x.weights.value=g,x.latitudinal.value=h==="latitudinal",d&&(x.poleAxis.value=d);const{_lodMax:U}=this;x.dTheta.value=E,x.mipInt.value=U-s;const R=this._sizeLods[l],q=3*R*(l>U-yr?l-U+yr:0),B=4*(this._cubeSize-R);vc(i,q,B,3*R,2*R),m.setRenderTarget(i),m.render(_,Sh)}}function P1(o){const t=[],i=[],s=[];let l=o;const u=o-yr+1+e_.length;for(let h=0;h<u;h++){const d=Math.pow(2,l);i.push(d);let m=1/d;h>o-yr?m=e_[h-o+yr-1]:h===0&&(m=0),s.push(m);const p=1/(d-2),v=-p,_=1+p,x=[v,v,_,v,_,_,v,v,_,_,v,_],M=6,E=6,A=3,y=2,g=1,O=new Float32Array(A*E*M),U=new Float32Array(y*E*M),R=new Float32Array(g*E*M);for(let B=0;B<M;B++){const I=B%3*2/3-1,H=B>2?0:-1,C=[I,H,0,I+2/3,H,0,I+2/3,H+1,0,I,H,0,I+2/3,H+1,0,I,H+1,0];O.set(C,A*E*B),U.set(x,y*E*B);const b=[B,B,B,B,B,B];R.set(b,g*E*B)}const q=new Ln;q.setAttribute("position",new pi(O,A)),q.setAttribute("uv",new pi(U,y)),q.setAttribute("faceIndex",new pi(R,g)),t.push(q),l>yr&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function s_(o,t,i){const s=new As(o,t,i);return s.texture.mapping=zc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function vc(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function I1(o,t,i){const s=new Float32Array(Ms),l=new $(0,1,0);return new Za({name:"SphericalGaussianBlur",defines:{n:Ms,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function r_(){return new Za({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function o_(){return new Za({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ya,depthTest:!1,depthWrite:!1})}function Cd(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function B1(o){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const m=d.mapping,p=m===Fh||m===Hh,v=m===br||m===Ar;if(p||v){let _=t.get(d);const x=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new a_(o)),_=p?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{const M=d.image;return p&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new a_(o)),_=p?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",u),_.texture):null}}}return d}function l(d){let m=0;const p=6;for(let v=0;v<p;v++)d[v]!==void 0&&m++;return m===p}function u(d){const m=d.target;m.removeEventListener("dispose",u);const p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function F1(o){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Oo("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function H1(o,t,i,s){const l={},u=new WeakMap;function h(_){const x=_.target;x.index!==null&&t.remove(x.index);for(const E in x.attributes)t.remove(x.attributes[E]);for(const E in x.morphAttributes){const A=x.morphAttributes[E];for(let y=0,g=A.length;y<g;y++)t.remove(A[y])}x.removeEventListener("dispose",h),delete l[x.id];const M=u.get(x);M&&(t.remove(M),u.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,i.memory.geometries--}function d(_,x){return l[x.id]===!0||(x.addEventListener("dispose",h),l[x.id]=!0,i.memory.geometries++),x}function m(_){const x=_.attributes;for(const E in x)t.update(x[E],o.ARRAY_BUFFER);const M=_.morphAttributes;for(const E in M){const A=M[E];for(let y=0,g=A.length;y<g;y++)t.update(A[y],o.ARRAY_BUFFER)}}function p(_){const x=[],M=_.index,E=_.attributes.position;let A=0;if(M!==null){const O=M.array;A=M.version;for(let U=0,R=O.length;U<R;U+=3){const q=O[U+0],B=O[U+1],I=O[U+2];x.push(q,B,B,I,I,q)}}else if(E!==void 0){const O=E.array;A=E.version;for(let U=0,R=O.length/3-1;U<R;U+=3){const q=U+0,B=U+1,I=U+2;x.push(q,B,B,I,I,q)}}else return;const y=new(tv(x)?sv:av)(x,1);y.version=A;const g=u.get(_);g&&t.remove(g),u.set(_,y)}function v(_){const x=u.get(_);if(x){const M=_.index;M!==null&&x.version<M.version&&p(_)}else p(_);return u.get(_)}return{get:d,update:m,getWireframeAttribute:v}}function G1(o,t,i){let s;function l(x){s=x}let u,h;function d(x){u=x.type,h=x.bytesPerElement}function m(x,M){o.drawElements(s,M,u,x*h),i.update(M,s,1)}function p(x,M,E){E!==0&&(o.drawElementsInstanced(s,M,u,x*h,E),i.update(M,s,E))}function v(x,M,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,u,x,0,E);let y=0;for(let g=0;g<E;g++)y+=M[g];i.update(y,s,1)}function _(x,M,E,A){if(E===0)return;const y=t.get("WEBGL_multi_draw");if(y===null)for(let g=0;g<x.length;g++)p(x[g]/h,M[g],A[g]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,u,x,0,A,0,E);let g=0;for(let O=0;O<E;O++)g+=M[O]*A[O];i.update(g,s,1)}}this.setMode=l,this.setIndex=d,this.render=m,this.renderInstances=p,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function V1(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(u/3);break;case o.LINES:i.lines+=d*(u/2);break;case o.LINE_STRIP:i.lines+=d*(u-1);break;case o.LINE_LOOP:i.lines+=d*u;break;case o.POINTS:i.points+=d*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function k1(o,t,i){const s=new WeakMap,l=new $e;function u(h,d,m){const p=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let x=s.get(d);if(x===void 0||x.count!==_){let b=function(){H.dispose(),s.delete(d),d.removeEventListener("dispose",b)};var M=b;x!==void 0&&x.texture.dispose();const E=d.morphAttributes.position!==void 0,A=d.morphAttributes.normal!==void 0,y=d.morphAttributes.color!==void 0,g=d.morphAttributes.position||[],O=d.morphAttributes.normal||[],U=d.morphAttributes.color||[];let R=0;E===!0&&(R=1),A===!0&&(R=2),y===!0&&(R=3);let q=d.attributes.position.count*R,B=1;q>t.maxTextureSize&&(B=Math.ceil(q/t.maxTextureSize),q=t.maxTextureSize);const I=new Float32Array(q*B*4*_),H=new nv(I,q,B,_);H.type=ca,H.needsUpdate=!0;const C=R*4;for(let z=0;z<_;z++){const F=g[z],W=O[z],Z=U[z],nt=q*B*4*z;for(let D=0;D<F.count;D++){const V=D*C;E===!0&&(l.fromBufferAttribute(F,D),I[nt+V+0]=l.x,I[nt+V+1]=l.y,I[nt+V+2]=l.z,I[nt+V+3]=0),A===!0&&(l.fromBufferAttribute(W,D),I[nt+V+4]=l.x,I[nt+V+5]=l.y,I[nt+V+6]=l.z,I[nt+V+7]=0),y===!0&&(l.fromBufferAttribute(Z,D),I[nt+V+8]=l.x,I[nt+V+9]=l.y,I[nt+V+10]=l.z,I[nt+V+11]=Z.itemSize===4?l.w:1)}}x={count:_,texture:H,size:new Se(q,B)},s.set(d,x),d.addEventListener("dispose",b)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)m.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let y=0;y<p.length;y++)E+=p[y];const A=d.morphTargetsRelative?1:1-E;m.getUniforms().setValue(o,"morphTargetBaseInfluence",A),m.getUniforms().setValue(o,"morphTargetInfluences",p)}m.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),m.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function X1(o,t,i,s){let l=new WeakMap;function u(m){const p=s.render.frame,v=m.geometry,_=t.get(m,v);if(l.get(_)!==p&&(t.update(_),l.set(_,p)),m.isInstancedMesh&&(m.hasEventListener("dispose",d)===!1&&m.addEventListener("dispose",d),l.get(m)!==p&&(i.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&i.update(m.instanceColor,o.ARRAY_BUFFER),l.set(m,p))),m.isSkinnedMesh){const x=m.skeleton;l.get(x)!==p&&(x.update(),l.set(x,p))}return _}function h(){l=new WeakMap}function d(m){const p=m.target;p.removeEventListener("dispose",d),i.remove(p.instanceMatrix),p.instanceColor!==null&&i.remove(p.instanceColor)}return{update:u,dispose:h}}class fv extends Xn{constructor(t,i,s,l,u,h,d,m,p,v=Mr){if(v!==Mr&&v!==wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===Mr&&(s=bs),s===void 0&&v===wr&&(s=Rr),super(null,l,u,h,d,m,v,s,p),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Ri,this.minFilter=m!==void 0?m:Ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const hv=new Xn,l_=new fv(1,1),dv=new nv,pv=new DS,mv=new lv,c_=[],u_=[],f_=new Float32Array(16),h_=new Float32Array(9),d_=new Float32Array(4);function Nr(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let u=c_[l];if(u===void 0&&(u=new Float32Array(l),c_[l]=u),t!==0){s.toArray(u,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(u,d)}return u}function hn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function dn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Bc(o,t){let i=u_[t];i===void 0&&(i=new Int32Array(t),u_[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function W1(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function q1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(hn(i,t))return;o.uniform2fv(this.addr,t),dn(i,t)}}function Y1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(hn(i,t))return;o.uniform3fv(this.addr,t),dn(i,t)}}function j1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(hn(i,t))return;o.uniform4fv(this.addr,t),dn(i,t)}}function Z1(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(hn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),dn(i,t)}else{if(hn(i,s))return;d_.set(s),o.uniformMatrix2fv(this.addr,!1,d_),dn(i,s)}}function K1(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(hn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),dn(i,t)}else{if(hn(i,s))return;h_.set(s),o.uniformMatrix3fv(this.addr,!1,h_),dn(i,s)}}function Q1(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(hn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),dn(i,t)}else{if(hn(i,s))return;f_.set(s),o.uniformMatrix4fv(this.addr,!1,f_),dn(i,s)}}function J1(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function $1(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(hn(i,t))return;o.uniform2iv(this.addr,t),dn(i,t)}}function tT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(hn(i,t))return;o.uniform3iv(this.addr,t),dn(i,t)}}function eT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(hn(i,t))return;o.uniform4iv(this.addr,t),dn(i,t)}}function nT(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function iT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(hn(i,t))return;o.uniform2uiv(this.addr,t),dn(i,t)}}function aT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(hn(i,t))return;o.uniform3uiv(this.addr,t),dn(i,t)}}function sT(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(hn(i,t))return;o.uniform4uiv(this.addr,t),dn(i,t)}}function rT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?(l_.compareFunction=$_,u=l_):u=hv,i.setTexture2D(t||u,l)}function oT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||pv,l)}function lT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||mv,l)}function cT(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||dv,l)}function uT(o){switch(o){case 5126:return W1;case 35664:return q1;case 35665:return Y1;case 35666:return j1;case 35674:return Z1;case 35675:return K1;case 35676:return Q1;case 5124:case 35670:return J1;case 35667:case 35671:return $1;case 35668:case 35672:return tT;case 35669:case 35673:return eT;case 5125:return nT;case 36294:return iT;case 36295:return aT;case 36296:return sT;case 35678:case 36198:case 36298:case 36306:case 35682:return rT;case 35679:case 36299:case 36307:return oT;case 35680:case 36300:case 36308:case 36293:return lT;case 36289:case 36303:case 36311:case 36292:return cT}}function fT(o,t){o.uniform1fv(this.addr,t)}function hT(o,t){const i=Nr(t,this.size,2);o.uniform2fv(this.addr,i)}function dT(o,t){const i=Nr(t,this.size,3);o.uniform3fv(this.addr,i)}function pT(o,t){const i=Nr(t,this.size,4);o.uniform4fv(this.addr,i)}function mT(o,t){const i=Nr(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function gT(o,t){const i=Nr(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function _T(o,t){const i=Nr(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function vT(o,t){o.uniform1iv(this.addr,t)}function xT(o,t){o.uniform2iv(this.addr,t)}function yT(o,t){o.uniform3iv(this.addr,t)}function ST(o,t){o.uniform4iv(this.addr,t)}function MT(o,t){o.uniform1uiv(this.addr,t)}function ET(o,t){o.uniform2uiv(this.addr,t)}function TT(o,t){o.uniform3uiv(this.addr,t)}function bT(o,t){o.uniform4uiv(this.addr,t)}function AT(o,t,i){const s=this.cache,l=t.length,u=Bc(i,l);hn(s,u)||(o.uniform1iv(this.addr,u),dn(s,u));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||hv,u[h])}function RT(o,t,i){const s=this.cache,l=t.length,u=Bc(i,l);hn(s,u)||(o.uniform1iv(this.addr,u),dn(s,u));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||pv,u[h])}function wT(o,t,i){const s=this.cache,l=t.length,u=Bc(i,l);hn(s,u)||(o.uniform1iv(this.addr,u),dn(s,u));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||mv,u[h])}function CT(o,t,i){const s=this.cache,l=t.length,u=Bc(i,l);hn(s,u)||(o.uniform1iv(this.addr,u),dn(s,u));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||dv,u[h])}function DT(o){switch(o){case 5126:return fT;case 35664:return hT;case 35665:return dT;case 35666:return pT;case 35674:return mT;case 35675:return gT;case 35676:return _T;case 5124:case 35670:return vT;case 35667:case 35671:return xT;case 35668:case 35672:return yT;case 35669:case 35673:return ST;case 5125:return MT;case 36294:return ET;case 36295:return TT;case 36296:return bT;case 35678:case 36198:case 36298:case 36306:case 35682:return AT;case 35679:case 36299:case 36307:return RT;case 35680:case 36300:case 36308:case 36293:return wT;case 36289:case 36303:case 36311:case 36292:return CT}}class UT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=uT(i.type)}}class LT{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=DT(i.type)}}class NT{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,h=l.length;u!==h;++u){const d=l[u];d.setValue(t,i[d.id],s)}}}const Ah=/(\w+)(\])?(\[|\.)?/g;function p_(o,t){o.seq.push(t),o.map[t.id]=t}function OT(o,t,i){const s=o.name,l=s.length;for(Ah.lastIndex=0;;){const u=Ah.exec(s),h=Ah.lastIndex;let d=u[1];const m=u[2]==="]",p=u[3];if(m&&(d=d|0),p===void 0||p==="["&&h+2===l){p_(i,p===void 0?new UT(d,o,t):new LT(d,o,t));break}else{let _=i.map[d];_===void 0&&(_=new NT(d),p_(i,_)),i=_}}}class Rc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const u=t.getActiveUniform(i,l),h=t.getUniformLocation(i,u.name);OT(u,h,this)}}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,h=i.length;u!==h;++u){const d=i[u],m=s[d.id];m.needsUpdate!==!1&&d.setValue(t,m.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function m_(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const zT=37297;let PT=0;function IT(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let h=l;h<u;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const g_=new he;function BT(o){Re._getMatrix(g_,Re.workingColorSpace,o);const t=`mat3( ${g_.elements.map(i=>i.toFixed(4))} )`;switch(Re.getTransfer(o)){case Pc:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function __(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const h=parseInt(u[1]);return i.toUpperCase()+`

`+l+`

`+IT(o.getShaderSource(t),h)}else return l}function FT(o,t){const i=BT(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function HT(o,t){let i;switch(t){case aS:i="Linear";break;case sS:i="Reinhard";break;case rS:i="Cineon";break;case H_:i="ACESFilmic";break;case lS:i="AgX";break;case cS:i="Neutral";break;case oS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const xc=new $;function GT(){Re.getLuminanceCoefficients(xc);const o=xc.x.toFixed(4),t=xc.y.toFixed(4),i=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function VT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function kT(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function XT(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(t,l),h=u.name;let d=1;u.type===o.FLOAT_MAT2&&(d=2),u.type===o.FLOAT_MAT3&&(d=3),u.type===o.FLOAT_MAT4&&(d=4),i[h]={type:u.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function zo(o){return o!==""}function v_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function x_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const WT=/^[ \t]*#include +<([\w\d./]+)>/gm;function md(o){return o.replace(WT,YT)}const qT=new Map;function YT(o,t){let i=de[t];if(i===void 0){const s=qT.get(t);if(s!==void 0)i=de[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return md(i)}const jT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y_(o){return o.replace(jT,ZT)}function ZT(o,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function S_(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function KT(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===xd?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===Iy?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===oa&&(t="SHADOWMAP_TYPE_VSM"),t}function QT(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case br:case Ar:t="ENVMAP_TYPE_CUBE";break;case zc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function JT(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Ar:t="ENVMAP_MODE_REFRACTION";break}return t}function $T(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case F_:t="ENVMAP_BLENDING_MULTIPLY";break;case nS:t="ENVMAP_BLENDING_MIX";break;case iS:t="ENVMAP_BLENDING_ADD";break}return t}function tb(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function eb(o,t,i,s){const l=o.getContext(),u=i.defines;let h=i.vertexShader,d=i.fragmentShader;const m=KT(i),p=QT(i),v=JT(i),_=$T(i),x=tb(i),M=VT(i),E=kT(u),A=l.createProgram();let y,g,O=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(y=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(zo).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(zo).join(`
`),g.length>0&&(g+=`
`)):(y=[S_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),g=[S_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+p:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+m:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==fa?"#define TONE_MAPPING":"",i.toneMapping!==fa?de.tonemapping_pars_fragment:"",i.toneMapping!==fa?HT("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,FT("linearToOutputTexel",i.outputColorSpace),GT(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(zo).join(`
`)),h=md(h),h=v_(h,i),h=x_(h,i),d=md(d),d=v_(d,i),d=x_(d,i),h=y_(h),d=y_(d),i.isRawShaderMaterial!==!0&&(O=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",i.glslVersion===Og?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Og?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const U=O+y+h,R=O+g+d,q=m_(l,l.VERTEX_SHADER,U),B=m_(l,l.FRAGMENT_SHADER,R);l.attachShader(A,q),l.attachShader(A,B),i.index0AttributeName!==void 0?l.bindAttribLocation(A,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(A,0,"position"),l.linkProgram(A);function I(z){if(o.debug.checkShaderErrors){const F=l.getProgramInfoLog(A).trim(),W=l.getShaderInfoLog(q).trim(),Z=l.getShaderInfoLog(B).trim();let nt=!0,D=!0;if(l.getProgramParameter(A,l.LINK_STATUS)===!1)if(nt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,A,q,B);else{const V=__(l,q,"vertex"),X=__(l,B,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(A,l.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+F+`
`+V+`
`+X)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(W===""||Z==="")&&(D=!1);D&&(z.diagnostics={runnable:nt,programLog:F,vertexShader:{log:W,prefix:y},fragmentShader:{log:Z,prefix:g}})}l.deleteShader(q),l.deleteShader(B),H=new Rc(l,A),C=XT(l,A)}let H;this.getUniforms=function(){return H===void 0&&I(this),H};let C;this.getAttributes=function(){return C===void 0&&I(this),C};let b=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=l.getProgramParameter(A,zT)),b},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(A),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=PT++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=q,this.fragmentShader=B,this}let nb=0;class ib{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),u=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(u)===!1&&(h.add(u),u.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new ab(t),i.set(t,s)),s}}class ab{constructor(t){this.id=nb++,this.code=t,this.usedTimes=0}}function sb(o,t,i,s,l,u,h){const d=new Rd,m=new ib,p=new Set,v=[],_=l.logarithmicDepthBuffer,x=l.vertexTextures;let M=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(C){return p.add(C),C===0?"uv":`uv${C}`}function y(C,b,z,F,W){const Z=F.fog,nt=W.geometry,D=C.isMeshStandardMaterial?F.environment:null,V=(C.isMeshStandardMaterial?i:t).get(C.envMap||D),X=V&&V.mapping===zc?V.image.height:null,gt=E[C.type];C.precision!==null&&(M=l.getMaxPrecision(C.precision),M!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",M,"instead."));const mt=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,P=mt!==void 0?mt.length:0;let K=0;nt.morphAttributes.position!==void 0&&(K=1),nt.morphAttributes.normal!==void 0&&(K=2),nt.morphAttributes.color!==void 0&&(K=3);let _t,k,ot,pt;if(gt){const Ae=Ni[gt];_t=Ae.vertexShader,k=Ae.fragmentShader}else _t=C.vertexShader,k=C.fragmentShader,m.update(C),ot=m.getVertexShaderID(C),pt=m.getFragmentShaderID(C);const ft=o.getRenderTarget(),At=o.state.buffers.depth.getReversed(),Rt=W.isInstancedMesh===!0,Bt=W.isBatchedMesh===!0,re=!!C.map,ie=!!C.matcap,Le=!!V,Q=!!C.aoMap,Ne=!!C.lightMap,te=!!C.bumpMap,ee=!!C.normalMap,Ct=!!C.displacementMap,Me=!!C.emissiveMap,Yt=!!C.metalnessMap,N=!!C.roughnessMap,T=C.anisotropy>0,j=C.clearcoat>0,at=C.dispersion>0,vt=C.iridescence>0,ht=C.sheen>0,Pt=C.transmission>0,wt=T&&!!C.anisotropyMap,Ft=j&&!!C.clearcoatMap,_e=j&&!!C.clearcoatNormalMap,bt=j&&!!C.clearcoatRoughnessMap,Gt=vt&&!!C.iridescenceMap,Qt=vt&&!!C.iridescenceThicknessMap,Zt=ht&&!!C.sheenColorMap,It=ht&&!!C.sheenRoughnessMap,ne=!!C.specularMap,ce=!!C.specularColorMap,Ie=!!C.specularIntensityMap,J=Pt&&!!C.transmissionMap,Dt=Pt&&!!C.thicknessMap,xt=!!C.gradientMap,Et=!!C.alphaMap,Ut=C.alphaTest>0,Ot=!!C.alphaHash,ae=!!C.extensions;let je=fa;C.toneMapped&&(ft===null||ft.isXRRenderTarget===!0)&&(je=o.toneMapping);const ln={shaderID:gt,shaderType:C.type,shaderName:C.name,vertexShader:_t,fragmentShader:k,defines:C.defines,customVertexShaderID:ot,customFragmentShaderID:pt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:M,batching:Bt,batchingColor:Bt&&W._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&W.instanceColor!==null,instancingMorph:Rt&&W.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:ft===null?o.outputColorSpace:ft.isXRRenderTarget===!0?ft.texture.colorSpace:Dr,alphaToCoverage:!!C.alphaToCoverage,map:re,matcap:ie,envMap:Le,envMapMode:Le&&V.mapping,envMapCubeUVHeight:X,aoMap:Q,lightMap:Ne,bumpMap:te,normalMap:ee,displacementMap:x&&Ct,emissiveMap:Me,normalMapObjectSpace:ee&&C.normalMapType===dS,normalMapTangentSpace:ee&&C.normalMapType===J_,metalnessMap:Yt,roughnessMap:N,anisotropy:T,anisotropyMap:wt,clearcoat:j,clearcoatMap:Ft,clearcoatNormalMap:_e,clearcoatRoughnessMap:bt,dispersion:at,iridescence:vt,iridescenceMap:Gt,iridescenceThicknessMap:Qt,sheen:ht,sheenColorMap:Zt,sheenRoughnessMap:It,specularMap:ne,specularColorMap:ce,specularIntensityMap:Ie,transmission:Pt,transmissionMap:J,thicknessMap:Dt,gradientMap:xt,opaque:C.transparent===!1&&C.blending===Sr&&C.alphaToCoverage===!1,alphaMap:Et,alphaTest:Ut,alphaHash:Ot,combine:C.combine,mapUv:re&&A(C.map.channel),aoMapUv:Q&&A(C.aoMap.channel),lightMapUv:Ne&&A(C.lightMap.channel),bumpMapUv:te&&A(C.bumpMap.channel),normalMapUv:ee&&A(C.normalMap.channel),displacementMapUv:Ct&&A(C.displacementMap.channel),emissiveMapUv:Me&&A(C.emissiveMap.channel),metalnessMapUv:Yt&&A(C.metalnessMap.channel),roughnessMapUv:N&&A(C.roughnessMap.channel),anisotropyMapUv:wt&&A(C.anisotropyMap.channel),clearcoatMapUv:Ft&&A(C.clearcoatMap.channel),clearcoatNormalMapUv:_e&&A(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&A(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&A(C.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&A(C.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&A(C.sheenColorMap.channel),sheenRoughnessMapUv:It&&A(C.sheenRoughnessMap.channel),specularMapUv:ne&&A(C.specularMap.channel),specularColorMapUv:ce&&A(C.specularColorMap.channel),specularIntensityMapUv:Ie&&A(C.specularIntensityMap.channel),transmissionMapUv:J&&A(C.transmissionMap.channel),thicknessMapUv:Dt&&A(C.thicknessMap.channel),alphaMapUv:Et&&A(C.alphaMap.channel),vertexTangents:!!nt.attributes.tangent&&(ee||T),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!nt.attributes.uv&&(re||Et),fog:!!Z,useFog:C.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:At,skinning:W.isSkinnedMesh===!0,morphTargets:nt.morphAttributes.position!==void 0,morphNormals:nt.morphAttributes.normal!==void 0,morphColors:nt.morphAttributes.color!==void 0,morphTargetsCount:P,morphTextureStride:K,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&z.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:re&&C.map.isVideoTexture===!0&&Re.getTransfer(C.map.colorSpace)===Ve,decodeVideoTextureEmissive:Me&&C.emissiveMap.isVideoTexture===!0&&Re.getTransfer(C.emissiveMap.colorSpace)===Ve,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===Ti,flipSided:C.side===kn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ae&&C.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&C.extensions.multiDraw===!0||Bt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return ln.vertexUv1s=p.has(1),ln.vertexUv2s=p.has(2),ln.vertexUv3s=p.has(3),p.clear(),ln}function g(C){const b=[];if(C.shaderID?b.push(C.shaderID):(b.push(C.customVertexShaderID),b.push(C.customFragmentShaderID)),C.defines!==void 0)for(const z in C.defines)b.push(z),b.push(C.defines[z]);return C.isRawShaderMaterial===!1&&(O(b,C),U(b,C),b.push(o.outputColorSpace)),b.push(C.customProgramCacheKey),b.join()}function O(C,b){C.push(b.precision),C.push(b.outputColorSpace),C.push(b.envMapMode),C.push(b.envMapCubeUVHeight),C.push(b.mapUv),C.push(b.alphaMapUv),C.push(b.lightMapUv),C.push(b.aoMapUv),C.push(b.bumpMapUv),C.push(b.normalMapUv),C.push(b.displacementMapUv),C.push(b.emissiveMapUv),C.push(b.metalnessMapUv),C.push(b.roughnessMapUv),C.push(b.anisotropyMapUv),C.push(b.clearcoatMapUv),C.push(b.clearcoatNormalMapUv),C.push(b.clearcoatRoughnessMapUv),C.push(b.iridescenceMapUv),C.push(b.iridescenceThicknessMapUv),C.push(b.sheenColorMapUv),C.push(b.sheenRoughnessMapUv),C.push(b.specularMapUv),C.push(b.specularColorMapUv),C.push(b.specularIntensityMapUv),C.push(b.transmissionMapUv),C.push(b.thicknessMapUv),C.push(b.combine),C.push(b.fogExp2),C.push(b.sizeAttenuation),C.push(b.morphTargetsCount),C.push(b.morphAttributeCount),C.push(b.numDirLights),C.push(b.numPointLights),C.push(b.numSpotLights),C.push(b.numSpotLightMaps),C.push(b.numHemiLights),C.push(b.numRectAreaLights),C.push(b.numDirLightShadows),C.push(b.numPointLightShadows),C.push(b.numSpotLightShadows),C.push(b.numSpotLightShadowsWithMaps),C.push(b.numLightProbes),C.push(b.shadowMapType),C.push(b.toneMapping),C.push(b.numClippingPlanes),C.push(b.numClipIntersection),C.push(b.depthPacking)}function U(C,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),C.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),C.push(d.mask)}function R(C){const b=E[C.type];let z;if(b){const F=Ni[b];z=VS.clone(F.uniforms)}else z=C.uniforms;return z}function q(C,b){let z;for(let F=0,W=v.length;F<W;F++){const Z=v[F];if(Z.cacheKey===b){z=Z,++z.usedTimes;break}}return z===void 0&&(z=new eb(o,b,C,u),v.push(z)),z}function B(C){if(--C.usedTimes===0){const b=v.indexOf(C);v[b]=v[v.length-1],v.pop(),C.destroy()}}function I(C){m.remove(C)}function H(){m.dispose()}return{getParameters:y,getProgramCacheKey:g,getUniforms:R,acquireProgram:q,releaseProgram:B,releaseShaderCache:I,programs:v,dispose:H}}function rb(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,m){o.get(h)[d]=m}function u(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function ob(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function M_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function E_(){const o=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function h(_,x,M,E,A,y){let g=o[t];return g===void 0?(g={id:_.id,object:_,geometry:x,material:M,groupOrder:E,renderOrder:_.renderOrder,z:A,group:y},o[t]=g):(g.id=_.id,g.object=_,g.geometry=x,g.material=M,g.groupOrder=E,g.renderOrder=_.renderOrder,g.z=A,g.group=y),t++,g}function d(_,x,M,E,A,y){const g=h(_,x,M,E,A,y);M.transmission>0?s.push(g):M.transparent===!0?l.push(g):i.push(g)}function m(_,x,M,E,A,y){const g=h(_,x,M,E,A,y);M.transmission>0?s.unshift(g):M.transparent===!0?l.unshift(g):i.unshift(g)}function p(_,x){i.length>1&&i.sort(_||ob),s.length>1&&s.sort(x||M_),l.length>1&&l.sort(x||M_)}function v(){for(let _=t,x=o.length;_<x;_++){const M=o[_];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:d,unshift:m,finish:v,sort:p}}function lb(){let o=new WeakMap;function t(s,l){const u=o.get(s);let h;return u===void 0?(h=new E_,o.set(s,[h])):l>=u.length?(h=new E_,u.push(h)):h=u[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function cb(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new $,color:new ye};break;case"SpotLight":i={position:new $,direction:new $,color:new ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new ye,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new ye,groundColor:new ye};break;case"RectAreaLight":i={color:new ye,position:new $,halfWidth:new $,halfHeight:new $};break}return o[t.id]=i,i}}}function ub(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let fb=0;function hb(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function db(o){const t=new cb,i=ub(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new $);const l=new $,u=new Ye,h=new Ye;function d(p){let v=0,_=0,x=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let M=0,E=0,A=0,y=0,g=0,O=0,U=0,R=0,q=0,B=0,I=0;p.sort(hb);for(let C=0,b=p.length;C<b;C++){const z=p[C],F=z.color,W=z.intensity,Z=z.distance,nt=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)v+=F.r*W,_+=F.g*W,x+=F.b*W;else if(z.isLightProbe){for(let D=0;D<9;D++)s.probe[D].addScaledVector(z.sh.coefficients[D],W);I++}else if(z.isDirectionalLight){const D=t.get(z);if(D.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const V=z.shadow,X=i.get(z);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,s.directionalShadow[M]=X,s.directionalShadowMap[M]=nt,s.directionalShadowMatrix[M]=z.shadow.matrix,O++}s.directional[M]=D,M++}else if(z.isSpotLight){const D=t.get(z);D.position.setFromMatrixPosition(z.matrixWorld),D.color.copy(F).multiplyScalar(W),D.distance=Z,D.coneCos=Math.cos(z.angle),D.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),D.decay=z.decay,s.spot[A]=D;const V=z.shadow;if(z.map&&(s.spotLightMap[q]=z.map,q++,V.updateMatrices(z),z.castShadow&&B++),s.spotLightMatrix[A]=V.matrix,z.castShadow){const X=i.get(z);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,s.spotShadow[A]=X,s.spotShadowMap[A]=nt,R++}A++}else if(z.isRectAreaLight){const D=t.get(z);D.color.copy(F).multiplyScalar(W),D.halfWidth.set(z.width*.5,0,0),D.halfHeight.set(0,z.height*.5,0),s.rectArea[y]=D,y++}else if(z.isPointLight){const D=t.get(z);if(D.color.copy(z.color).multiplyScalar(z.intensity),D.distance=z.distance,D.decay=z.decay,z.castShadow){const V=z.shadow,X=i.get(z);X.shadowIntensity=V.intensity,X.shadowBias=V.bias,X.shadowNormalBias=V.normalBias,X.shadowRadius=V.radius,X.shadowMapSize=V.mapSize,X.shadowCameraNear=V.camera.near,X.shadowCameraFar=V.camera.far,s.pointShadow[E]=X,s.pointShadowMap[E]=nt,s.pointShadowMatrix[E]=z.shadow.matrix,U++}s.point[E]=D,E++}else if(z.isHemisphereLight){const D=t.get(z);D.skyColor.copy(z.color).multiplyScalar(W),D.groundColor.copy(z.groundColor).multiplyScalar(W),s.hemi[g]=D,g++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=zt.LTC_FLOAT_1,s.rectAreaLTC2=zt.LTC_FLOAT_2):(s.rectAreaLTC1=zt.LTC_HALF_1,s.rectAreaLTC2=zt.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=x;const H=s.hash;(H.directionalLength!==M||H.pointLength!==E||H.spotLength!==A||H.rectAreaLength!==y||H.hemiLength!==g||H.numDirectionalShadows!==O||H.numPointShadows!==U||H.numSpotShadows!==R||H.numSpotMaps!==q||H.numLightProbes!==I)&&(s.directional.length=M,s.spot.length=A,s.rectArea.length=y,s.point.length=E,s.hemi.length=g,s.directionalShadow.length=O,s.directionalShadowMap.length=O,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=O,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=R+q-B,s.spotLightMap.length=q,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=I,H.directionalLength=M,H.pointLength=E,H.spotLength=A,H.rectAreaLength=y,H.hemiLength=g,H.numDirectionalShadows=O,H.numPointShadows=U,H.numSpotShadows=R,H.numSpotMaps=q,H.numLightProbes=I,s.version=fb++)}function m(p,v){let _=0,x=0,M=0,E=0,A=0;const y=v.matrixWorldInverse;for(let g=0,O=p.length;g<O;g++){const U=p[g];if(U.isDirectionalLight){const R=s.directional[_];R.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(y),_++}else if(U.isSpotLight){const R=s.spot[M];R.position.setFromMatrixPosition(U.matrixWorld),R.position.applyMatrix4(y),R.direction.setFromMatrixPosition(U.matrixWorld),l.setFromMatrixPosition(U.target.matrixWorld),R.direction.sub(l),R.direction.transformDirection(y),M++}else if(U.isRectAreaLight){const R=s.rectArea[E];R.position.setFromMatrixPosition(U.matrixWorld),R.position.applyMatrix4(y),h.identity(),u.copy(U.matrixWorld),u.premultiply(y),h.extractRotation(u),R.halfWidth.set(U.width*.5,0,0),R.halfHeight.set(0,U.height*.5,0),R.halfWidth.applyMatrix4(h),R.halfHeight.applyMatrix4(h),E++}else if(U.isPointLight){const R=s.point[x];R.position.setFromMatrixPosition(U.matrixWorld),R.position.applyMatrix4(y),x++}else if(U.isHemisphereLight){const R=s.hemi[A];R.direction.setFromMatrixPosition(U.matrixWorld),R.direction.transformDirection(y),A++}}}return{setup:d,setupView:m,state:s}}function T_(o){const t=new db(o),i=[],s=[];function l(v){p.camera=v,i.length=0,s.length=0}function u(v){i.push(v)}function h(v){s.push(v)}function d(){t.setup(i)}function m(v){t.setupView(i,v)}const p={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:p,setupLights:d,setupLightsView:m,pushLight:u,pushShadow:h}}function pb(o){let t=new WeakMap;function i(l,u=0){const h=t.get(l);let d;return h===void 0?(d=new T_(o),t.set(l,[d])):u>=h.length?(d=new T_(o),h.push(d)):d=h[u],d}function s(){t=new WeakMap}return{get:i,dispose:s}}class mb extends Lr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=fS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gb extends Lr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _b=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function xb(o,t,i){let s=new wd;const l=new Se,u=new Se,h=new $e,d=new mb({depthPacking:hS}),m=new gb,p={},v=i.maxTextureSize,_={[ja]:kn,[kn]:ja,[Ti]:Ti},x=new Za({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:_b,fragmentShader:vb}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const E=new Ln;E.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new jt(E,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xd;let g=this.type;this.render=function(B,I,H){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||B.length===0)return;const C=o.getRenderTarget(),b=o.getActiveCubeFace(),z=o.getActiveMipmapLevel(),F=o.state;F.setBlending(Ya),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const W=g!==oa&&this.type===oa,Z=g===oa&&this.type!==oa;for(let nt=0,D=B.length;nt<D;nt++){const V=B[nt],X=V.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;l.copy(X.mapSize);const gt=X.getFrameExtents();if(l.multiply(gt),u.copy(X.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(u.x=Math.floor(v/gt.x),l.x=u.x*gt.x,X.mapSize.x=u.x),l.y>v&&(u.y=Math.floor(v/gt.y),l.y=u.y*gt.y,X.mapSize.y=u.y)),X.map===null||W===!0||Z===!0){const P=this.type!==oa?{minFilter:Ri,magFilter:Ri}:{};X.map!==null&&X.map.dispose(),X.map=new As(l.x,l.y,P),X.map.texture.name=V.name+".shadowMap",X.camera.updateProjectionMatrix()}o.setRenderTarget(X.map),o.clear();const mt=X.getViewportCount();for(let P=0;P<mt;P++){const K=X.getViewport(P);h.set(u.x*K.x,u.y*K.y,u.x*K.z,u.y*K.w),F.viewport(h),X.updateMatrices(V,P),s=X.getFrustum(),R(I,H,X.camera,V,this.type)}X.isPointLightShadow!==!0&&this.type===oa&&O(X,H),X.needsUpdate=!1}g=this.type,y.needsUpdate=!1,o.setRenderTarget(C,b,z)};function O(B,I){const H=t.update(A);x.defines.VSM_SAMPLES!==B.blurSamples&&(x.defines.VSM_SAMPLES=B.blurSamples,M.defines.VSM_SAMPLES=B.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),B.mapPass===null&&(B.mapPass=new As(l.x,l.y)),x.uniforms.shadow_pass.value=B.map.texture,x.uniforms.resolution.value=B.mapSize,x.uniforms.radius.value=B.radius,o.setRenderTarget(B.mapPass),o.clear(),o.renderBufferDirect(I,null,H,x,A,null),M.uniforms.shadow_pass.value=B.mapPass.texture,M.uniforms.resolution.value=B.mapSize,M.uniforms.radius.value=B.radius,o.setRenderTarget(B.map),o.clear(),o.renderBufferDirect(I,null,H,M,A,null)}function U(B,I,H,C){let b=null;const z=H.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(z!==void 0)b=z;else if(b=H.isPointLight===!0?m:d,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const F=b.uuid,W=I.uuid;let Z=p[F];Z===void 0&&(Z={},p[F]=Z);let nt=Z[W];nt===void 0&&(nt=b.clone(),Z[W]=nt,I.addEventListener("dispose",q)),b=nt}if(b.visible=I.visible,b.wireframe=I.wireframe,C===oa?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:_[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,H.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const F=o.properties.get(b);F.light=H}return b}function R(B,I,H,C,b){if(B.visible===!1)return;if(B.layers.test(I.layers)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&b===oa)&&(!B.frustumCulled||s.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,B.matrixWorld);const W=t.update(B),Z=B.material;if(Array.isArray(Z)){const nt=W.groups;for(let D=0,V=nt.length;D<V;D++){const X=nt[D],gt=Z[X.materialIndex];if(gt&&gt.visible){const mt=U(B,gt,C,b);B.onBeforeShadow(o,B,I,H,W,mt,X),o.renderBufferDirect(H,null,W,mt,B,X),B.onAfterShadow(o,B,I,H,W,mt,X)}}}else if(Z.visible){const nt=U(B,Z,C,b);B.onBeforeShadow(o,B,I,H,W,nt,null),o.renderBufferDirect(H,null,W,nt,B,null),B.onAfterShadow(o,B,I,H,W,nt,null)}}const F=B.children;for(let W=0,Z=F.length;W<Z;W++)R(F[W],I,H,C,b)}function q(B){B.target.removeEventListener("dispose",q);for(const H in p){const C=p[H],b=B.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}const yb={[Lh]:Nh,[Oh]:Ih,[zh]:Bh,[Tr]:Ph,[Nh]:Lh,[Ih]:Oh,[Bh]:zh,[Ph]:Tr};function Sb(o,t){function i(){let J=!1;const Dt=new $e;let xt=null;const Et=new $e(0,0,0,0);return{setMask:function(Ut){xt!==Ut&&!J&&(o.colorMask(Ut,Ut,Ut,Ut),xt=Ut)},setLocked:function(Ut){J=Ut},setClear:function(Ut,Ot,ae,je,ln){ln===!0&&(Ut*=je,Ot*=je,ae*=je),Dt.set(Ut,Ot,ae,je),Et.equals(Dt)===!1&&(o.clearColor(Ut,Ot,ae,je),Et.copy(Dt))},reset:function(){J=!1,xt=null,Et.set(-1,0,0,0)}}}function s(){let J=!1,Dt=!1,xt=null,Et=null,Ut=null;return{setReversed:function(Ot){if(Dt!==Ot){const ae=t.get("EXT_clip_control");Dt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT);const je=Ut;Ut=null,this.setClear(je)}Dt=Ot},getReversed:function(){return Dt},setTest:function(Ot){Ot?ft(o.DEPTH_TEST):At(o.DEPTH_TEST)},setMask:function(Ot){xt!==Ot&&!J&&(o.depthMask(Ot),xt=Ot)},setFunc:function(Ot){if(Dt&&(Ot=yb[Ot]),Et!==Ot){switch(Ot){case Lh:o.depthFunc(o.NEVER);break;case Nh:o.depthFunc(o.ALWAYS);break;case Oh:o.depthFunc(o.LESS);break;case Tr:o.depthFunc(o.LEQUAL);break;case zh:o.depthFunc(o.EQUAL);break;case Ph:o.depthFunc(o.GEQUAL);break;case Ih:o.depthFunc(o.GREATER);break;case Bh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Et=Ot}},setLocked:function(Ot){J=Ot},setClear:function(Ot){Ut!==Ot&&(Dt&&(Ot=1-Ot),o.clearDepth(Ot),Ut=Ot)},reset:function(){J=!1,xt=null,Et=null,Ut=null,Dt=!1}}}function l(){let J=!1,Dt=null,xt=null,Et=null,Ut=null,Ot=null,ae=null,je=null,ln=null;return{setTest:function(Ae){J||(Ae?ft(o.STENCIL_TEST):At(o.STENCIL_TEST))},setMask:function(Ae){Dt!==Ae&&!J&&(o.stencilMask(Ae),Dt=Ae)},setFunc:function(Ae,_n,mi){(xt!==Ae||Et!==_n||Ut!==mi)&&(o.stencilFunc(Ae,_n,mi),xt=Ae,Et=_n,Ut=mi)},setOp:function(Ae,_n,mi){(Ot!==Ae||ae!==_n||je!==mi)&&(o.stencilOp(Ae,_n,mi),Ot=Ae,ae=_n,je=mi)},setLocked:function(Ae){J=Ae},setClear:function(Ae){ln!==Ae&&(o.clearStencil(Ae),ln=Ae)},reset:function(){J=!1,Dt=null,xt=null,Et=null,Ut=null,Ot=null,ae=null,je=null,ln=null}}}const u=new i,h=new s,d=new l,m=new WeakMap,p=new WeakMap;let v={},_={},x=new WeakMap,M=[],E=null,A=!1,y=null,g=null,O=null,U=null,R=null,q=null,B=null,I=new ye(0,0,0),H=0,C=!1,b=null,z=null,F=null,W=null,Z=null;const nt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,V=0;const X=o.getParameter(o.VERSION);X.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(X)[1]),D=V>=1):X.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),D=V>=2);let gt=null,mt={};const P=o.getParameter(o.SCISSOR_BOX),K=o.getParameter(o.VIEWPORT),_t=new $e().fromArray(P),k=new $e().fromArray(K);function ot(J,Dt,xt,Et){const Ut=new Uint8Array(4),Ot=o.createTexture();o.bindTexture(J,Ot),o.texParameteri(J,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(J,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ae=0;ae<xt;ae++)J===o.TEXTURE_3D||J===o.TEXTURE_2D_ARRAY?o.texImage3D(Dt,0,o.RGBA,1,1,Et,0,o.RGBA,o.UNSIGNED_BYTE,Ut):o.texImage2D(Dt+ae,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ut);return Ot}const pt={};pt[o.TEXTURE_2D]=ot(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=ot(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=ot(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=ot(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),h.setClear(1),d.setClear(0),ft(o.DEPTH_TEST),h.setFunc(Tr),te(!1),ee(wg),ft(o.CULL_FACE),Q(Ya);function ft(J){v[J]!==!0&&(o.enable(J),v[J]=!0)}function At(J){v[J]!==!1&&(o.disable(J),v[J]=!1)}function Rt(J,Dt){return _[J]!==Dt?(o.bindFramebuffer(J,Dt),_[J]=Dt,J===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Dt),J===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Dt),!0):!1}function Bt(J,Dt){let xt=M,Et=!1;if(J){xt=x.get(Dt),xt===void 0&&(xt=[],x.set(Dt,xt));const Ut=J.textures;if(xt.length!==Ut.length||xt[0]!==o.COLOR_ATTACHMENT0){for(let Ot=0,ae=Ut.length;Ot<ae;Ot++)xt[Ot]=o.COLOR_ATTACHMENT0+Ot;xt.length=Ut.length,Et=!0}}else xt[0]!==o.BACK&&(xt[0]=o.BACK,Et=!0);Et&&o.drawBuffers(xt)}function re(J){return E!==J?(o.useProgram(J),E=J,!0):!1}const ie={[Ss]:o.FUNC_ADD,[Fy]:o.FUNC_SUBTRACT,[Hy]:o.FUNC_REVERSE_SUBTRACT};ie[Gy]=o.MIN,ie[Vy]=o.MAX;const Le={[ky]:o.ZERO,[Xy]:o.ONE,[Wy]:o.SRC_COLOR,[Dh]:o.SRC_ALPHA,[Qy]:o.SRC_ALPHA_SATURATE,[Zy]:o.DST_COLOR,[Yy]:o.DST_ALPHA,[qy]:o.ONE_MINUS_SRC_COLOR,[Uh]:o.ONE_MINUS_SRC_ALPHA,[Ky]:o.ONE_MINUS_DST_COLOR,[jy]:o.ONE_MINUS_DST_ALPHA,[Jy]:o.CONSTANT_COLOR,[$y]:o.ONE_MINUS_CONSTANT_COLOR,[tS]:o.CONSTANT_ALPHA,[eS]:o.ONE_MINUS_CONSTANT_ALPHA};function Q(J,Dt,xt,Et,Ut,Ot,ae,je,ln,Ae){if(J===Ya){A===!0&&(At(o.BLEND),A=!1);return}if(A===!1&&(ft(o.BLEND),A=!0),J!==By){if(J!==y||Ae!==C){if((g!==Ss||R!==Ss)&&(o.blendEquation(o.FUNC_ADD),g=Ss,R=Ss),Ae)switch(J){case Sr:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cg:o.blendFunc(o.ONE,o.ONE);break;case Dg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ug:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Sr:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Cg:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Dg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ug:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}O=null,U=null,q=null,B=null,I.set(0,0,0),H=0,y=J,C=Ae}return}Ut=Ut||Dt,Ot=Ot||xt,ae=ae||Et,(Dt!==g||Ut!==R)&&(o.blendEquationSeparate(ie[Dt],ie[Ut]),g=Dt,R=Ut),(xt!==O||Et!==U||Ot!==q||ae!==B)&&(o.blendFuncSeparate(Le[xt],Le[Et],Le[Ot],Le[ae]),O=xt,U=Et,q=Ot,B=ae),(je.equals(I)===!1||ln!==H)&&(o.blendColor(je.r,je.g,je.b,ln),I.copy(je),H=ln),y=J,C=!1}function Ne(J,Dt){J.side===Ti?At(o.CULL_FACE):ft(o.CULL_FACE);let xt=J.side===kn;Dt&&(xt=!xt),te(xt),J.blending===Sr&&J.transparent===!1?Q(Ya):Q(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),h.setFunc(J.depthFunc),h.setTest(J.depthTest),h.setMask(J.depthWrite),u.setMask(J.colorWrite);const Et=J.stencilWrite;d.setTest(Et),Et&&(d.setMask(J.stencilWriteMask),d.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),d.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Me(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?ft(o.SAMPLE_ALPHA_TO_COVERAGE):At(o.SAMPLE_ALPHA_TO_COVERAGE)}function te(J){b!==J&&(J?o.frontFace(o.CW):o.frontFace(o.CCW),b=J)}function ee(J){J!==zy?(ft(o.CULL_FACE),J!==z&&(J===wg?o.cullFace(o.BACK):J===Py?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):At(o.CULL_FACE),z=J}function Ct(J){J!==F&&(D&&o.lineWidth(J),F=J)}function Me(J,Dt,xt){J?(ft(o.POLYGON_OFFSET_FILL),(W!==Dt||Z!==xt)&&(o.polygonOffset(Dt,xt),W=Dt,Z=xt)):At(o.POLYGON_OFFSET_FILL)}function Yt(J){J?ft(o.SCISSOR_TEST):At(o.SCISSOR_TEST)}function N(J){J===void 0&&(J=o.TEXTURE0+nt-1),gt!==J&&(o.activeTexture(J),gt=J)}function T(J,Dt,xt){xt===void 0&&(gt===null?xt=o.TEXTURE0+nt-1:xt=gt);let Et=mt[xt];Et===void 0&&(Et={type:void 0,texture:void 0},mt[xt]=Et),(Et.type!==J||Et.texture!==Dt)&&(gt!==xt&&(o.activeTexture(xt),gt=xt),o.bindTexture(J,Dt||pt[J]),Et.type=J,Et.texture=Dt)}function j(){const J=mt[gt];J!==void 0&&J.type!==void 0&&(o.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function at(){try{o.compressedTexImage2D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function vt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ht(){try{o.texSubImage2D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Pt(){try{o.texSubImage3D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function wt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Ft(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function _e(){try{o.texStorage2D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function bt(){try{o.texStorage3D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Gt(){try{o.texImage2D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Qt(){try{o.texImage3D.apply(o,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Zt(J){_t.equals(J)===!1&&(o.scissor(J.x,J.y,J.z,J.w),_t.copy(J))}function It(J){k.equals(J)===!1&&(o.viewport(J.x,J.y,J.z,J.w),k.copy(J))}function ne(J,Dt){let xt=p.get(Dt);xt===void 0&&(xt=new WeakMap,p.set(Dt,xt));let Et=xt.get(J);Et===void 0&&(Et=o.getUniformBlockIndex(Dt,J.name),xt.set(J,Et))}function ce(J,Dt){const Et=p.get(Dt).get(J);m.get(Dt)!==Et&&(o.uniformBlockBinding(Dt,Et,J.__bindingPointIndex),m.set(Dt,Et))}function Ie(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},gt=null,mt={},_={},x=new WeakMap,M=[],E=null,A=!1,y=null,g=null,O=null,U=null,R=null,q=null,B=null,I=new ye(0,0,0),H=0,C=!1,b=null,z=null,F=null,W=null,Z=null,_t.set(0,0,o.canvas.width,o.canvas.height),k.set(0,0,o.canvas.width,o.canvas.height),u.reset(),h.reset(),d.reset()}return{buffers:{color:u,depth:h,stencil:d},enable:ft,disable:At,bindFramebuffer:Rt,drawBuffers:Bt,useProgram:re,setBlending:Q,setMaterial:Ne,setFlipSided:te,setCullFace:ee,setLineWidth:Ct,setPolygonOffset:Me,setScissorTest:Yt,activeTexture:N,bindTexture:T,unbindTexture:j,compressedTexImage2D:at,compressedTexImage3D:vt,texImage2D:Gt,texImage3D:Qt,updateUBOMapping:ne,uniformBlockBinding:ce,texStorage2D:_e,texStorage3D:bt,texSubImage2D:ht,texSubImage3D:Pt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Ft,scissor:Zt,viewport:It,reset:Ie}}function b_(o,t,i,s){const l=Mb(s);switch(i){case W_:return o*t;case Y_:return o*t;case j_:return o*t*2;case Z_:return o*t/l.components*l.byteLength;case Ed:return o*t/l.components*l.byteLength;case K_:return o*t*2/l.components*l.byteLength;case Td:return o*t*2/l.components*l.byteLength;case q_:return o*t*3/l.components*l.byteLength;case Ai:return o*t*4/l.components*l.byteLength;case bd:return o*t*4/l.components*l.byteLength;case Mc:case Ec:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Tc:case bc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Xh:case qh:return Math.max(o,16)*Math.max(t,8)/4;case kh:case Wh:return Math.max(o,8)*Math.max(t,8)/2;case Yh:case jh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Zh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Kh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Qh:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Jh:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case $h:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case td:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case ed:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case nd:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case id:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case ad:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case sd:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case rd:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case od:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case ld:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case cd:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Ac:case ud:case fd:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Q_:case hd:return Math.ceil(o/4)*Math.ceil(t/4)*8;case dd:case pd:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Mb(o){switch(o){case da:case V_:return{byteLength:1,components:1};case Bo:case k_:case Fo:return{byteLength:2,components:1};case Sd:case Md:return{byteLength:2,components:4};case bs:case yd:case ca:return{byteLength:4,components:1};case X_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function Eb(o,t,i,s,l,u,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Se,v=new WeakMap;let _;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(N,T){return M?new OffscreenCanvas(N,T):Dc("canvas")}function A(N,T,j){let at=1;const vt=Yt(N);if((vt.width>j||vt.height>j)&&(at=j/Math.max(vt.width,vt.height)),at<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ht=Math.floor(at*vt.width),Pt=Math.floor(at*vt.height);_===void 0&&(_=E(ht,Pt));const wt=T?E(ht,Pt):_;return wt.width=ht,wt.height=Pt,wt.getContext("2d").drawImage(N,0,0,ht,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ht+"x"+Pt+")."),wt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),N;return N}function y(N){return N.generateMipmaps}function g(N){o.generateMipmap(N)}function O(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function U(N,T,j,at,vt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ht=T;if(T===o.RED&&(j===o.FLOAT&&(ht=o.R32F),j===o.HALF_FLOAT&&(ht=o.R16F),j===o.UNSIGNED_BYTE&&(ht=o.R8)),T===o.RED_INTEGER&&(j===o.UNSIGNED_BYTE&&(ht=o.R8UI),j===o.UNSIGNED_SHORT&&(ht=o.R16UI),j===o.UNSIGNED_INT&&(ht=o.R32UI),j===o.BYTE&&(ht=o.R8I),j===o.SHORT&&(ht=o.R16I),j===o.INT&&(ht=o.R32I)),T===o.RG&&(j===o.FLOAT&&(ht=o.RG32F),j===o.HALF_FLOAT&&(ht=o.RG16F),j===o.UNSIGNED_BYTE&&(ht=o.RG8)),T===o.RG_INTEGER&&(j===o.UNSIGNED_BYTE&&(ht=o.RG8UI),j===o.UNSIGNED_SHORT&&(ht=o.RG16UI),j===o.UNSIGNED_INT&&(ht=o.RG32UI),j===o.BYTE&&(ht=o.RG8I),j===o.SHORT&&(ht=o.RG16I),j===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(j===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),j===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),j===o.UNSIGNED_INT&&(ht=o.RGB32UI),j===o.BYTE&&(ht=o.RGB8I),j===o.SHORT&&(ht=o.RGB16I),j===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(j===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),j===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),j===o.UNSIGNED_INT&&(ht=o.RGBA32UI),j===o.BYTE&&(ht=o.RGBA8I),j===o.SHORT&&(ht=o.RGBA16I),j===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&j===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),T===o.RGBA){const Pt=vt?Pc:Re.getTransfer(at);j===o.FLOAT&&(ht=o.RGBA32F),j===o.HALF_FLOAT&&(ht=o.RGBA16F),j===o.UNSIGNED_BYTE&&(ht=Pt===Ve?o.SRGB8_ALPHA8:o.RGBA8),j===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),j===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function R(N,T){let j;return N?T===null||T===bs||T===Rr?j=o.DEPTH24_STENCIL8:T===ca?j=o.DEPTH32F_STENCIL8:T===Bo&&(j=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bs||T===Rr?j=o.DEPTH_COMPONENT24:T===ca?j=o.DEPTH_COMPONENT32F:T===Bo&&(j=o.DEPTH_COMPONENT16),j}function q(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Ri&&N.minFilter!==Oi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function B(N){const T=N.target;T.removeEventListener("dispose",B),H(T),T.isVideoTexture&&v.delete(T)}function I(N){const T=N.target;T.removeEventListener("dispose",I),b(T)}function H(N){const T=s.get(N);if(T.__webglInit===void 0)return;const j=N.source,at=x.get(j);if(at){const vt=at[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&C(N),Object.keys(at).length===0&&x.delete(j)}s.remove(N)}function C(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const j=N.source,at=x.get(j);delete at[T.__cacheKey],h.memory.textures--}function b(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let vt=0;vt<T.__webglFramebuffer[at].length;vt++)o.deleteFramebuffer(T.__webglFramebuffer[at][vt]);else o.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)o.deleteFramebuffer(T.__webglFramebuffer[at]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const j=N.textures;for(let at=0,vt=j.length;at<vt;at++){const ht=s.get(j[at]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),h.memory.textures--),s.remove(j[at])}s.remove(N)}let z=0;function F(){z=0}function W(){const N=z;return N>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+l.maxTextures),z+=1,N}function Z(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function nt(N,T){const j=s.get(N);if(N.isVideoTexture&&Ct(N),N.isRenderTargetTexture===!1&&N.version>0&&j.__version!==N.version){const at=N.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(j,N,T);return}}i.bindTexture(o.TEXTURE_2D,j.__webglTexture,o.TEXTURE0+T)}function D(N,T){const j=s.get(N);if(N.version>0&&j.__version!==N.version){k(j,N,T);return}i.bindTexture(o.TEXTURE_2D_ARRAY,j.__webglTexture,o.TEXTURE0+T)}function V(N,T){const j=s.get(N);if(N.version>0&&j.__version!==N.version){k(j,N,T);return}i.bindTexture(o.TEXTURE_3D,j.__webglTexture,o.TEXTURE0+T)}function X(N,T){const j=s.get(N);if(N.version>0&&j.__version!==N.version){ot(j,N,T);return}i.bindTexture(o.TEXTURE_CUBE_MAP,j.__webglTexture,o.TEXTURE0+T)}const gt={[Gh]:o.REPEAT,[Es]:o.CLAMP_TO_EDGE,[Vh]:o.MIRRORED_REPEAT},mt={[Ri]:o.NEAREST,[uS]:o.NEAREST_MIPMAP_NEAREST,[$l]:o.NEAREST_MIPMAP_LINEAR,[Oi]:o.LINEAR,[Jf]:o.LINEAR_MIPMAP_NEAREST,[Ts]:o.LINEAR_MIPMAP_LINEAR},P={[pS]:o.NEVER,[yS]:o.ALWAYS,[mS]:o.LESS,[$_]:o.LEQUAL,[gS]:o.EQUAL,[xS]:o.GEQUAL,[_S]:o.GREATER,[vS]:o.NOTEQUAL};function K(N,T){if(T.type===ca&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Oi||T.magFilter===Jf||T.magFilter===$l||T.magFilter===Ts||T.minFilter===Oi||T.minFilter===Jf||T.minFilter===$l||T.minFilter===Ts)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,gt[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,gt[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,gt[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,mt[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,mt[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,P[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ri||T.minFilter!==$l&&T.minFilter!==Ts||T.type===ca&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");o.texParameterf(N,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,l.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function _t(N,T){let j=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",B));const at=T.source;let vt=x.get(at);vt===void 0&&(vt={},x.set(at,vt));const ht=Z(T);if(ht!==N.__cacheKey){vt[ht]===void 0&&(vt[ht]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,j=!0),vt[ht].usedTimes++;const Pt=vt[N.__cacheKey];Pt!==void 0&&(vt[N.__cacheKey].usedTimes--,Pt.usedTimes===0&&C(T)),N.__cacheKey=ht,N.__webglTexture=vt[ht].texture}return j}function k(N,T,j){let at=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=o.TEXTURE_3D);const vt=_t(N,T),ht=T.source;i.bindTexture(at,N.__webglTexture,o.TEXTURE0+j);const Pt=s.get(ht);if(ht.version!==Pt.__version||vt===!0){i.activeTexture(o.TEXTURE0+j);const wt=Re.getPrimaries(Re.workingColorSpace),Ft=T.colorSpace===Wa?null:Re.getPrimaries(T.colorSpace),_e=T.colorSpace===Wa||wt===Ft?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let bt=A(T.image,!1,l.maxTextureSize);bt=Me(T,bt);const Gt=u.convert(T.format,T.colorSpace),Qt=u.convert(T.type);let Zt=U(T.internalFormat,Gt,Qt,T.colorSpace,T.isVideoTexture);K(at,T);let It;const ne=T.mipmaps,ce=T.isVideoTexture!==!0,Ie=Pt.__version===void 0||vt===!0,J=ht.dataReady,Dt=q(T,bt);if(T.isDepthTexture)Zt=R(T.format===wr,T.type),Ie&&(ce?i.texStorage2D(o.TEXTURE_2D,1,Zt,bt.width,bt.height):i.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Gt,Qt,null));else if(T.isDataTexture)if(ne.length>0){ce&&Ie&&i.texStorage2D(o.TEXTURE_2D,Dt,Zt,ne[0].width,ne[0].height);for(let xt=0,Et=ne.length;xt<Et;xt++)It=ne[xt],ce?J&&i.texSubImage2D(o.TEXTURE_2D,xt,0,0,It.width,It.height,Gt,Qt,It.data):i.texImage2D(o.TEXTURE_2D,xt,Zt,It.width,It.height,0,Gt,Qt,It.data);T.generateMipmaps=!1}else ce?(Ie&&i.texStorage2D(o.TEXTURE_2D,Dt,Zt,bt.width,bt.height),J&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,bt.width,bt.height,Gt,Qt,bt.data)):i.texImage2D(o.TEXTURE_2D,0,Zt,bt.width,bt.height,0,Gt,Qt,bt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ce&&Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,Zt,ne[0].width,ne[0].height,bt.depth);for(let xt=0,Et=ne.length;xt<Et;xt++)if(It=ne[xt],T.format!==Ai)if(Gt!==null)if(ce){if(J)if(T.layerUpdates.size>0){const Ut=b_(It.width,It.height,T.format,T.type);for(const Ot of T.layerUpdates){const ae=It.data.subarray(Ot*Ut/It.data.BYTES_PER_ELEMENT,(Ot+1)*Ut/It.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,Ot,It.width,It.height,1,Gt,ae)}T.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,It.width,It.height,bt.depth,Gt,It.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,xt,Zt,It.width,It.height,bt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?J&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,It.width,It.height,bt.depth,Gt,Qt,It.data):i.texImage3D(o.TEXTURE_2D_ARRAY,xt,Zt,It.width,It.height,bt.depth,0,Gt,Qt,It.data)}else{ce&&Ie&&i.texStorage2D(o.TEXTURE_2D,Dt,Zt,ne[0].width,ne[0].height);for(let xt=0,Et=ne.length;xt<Et;xt++)It=ne[xt],T.format!==Ai?Gt!==null?ce?J&&i.compressedTexSubImage2D(o.TEXTURE_2D,xt,0,0,It.width,It.height,Gt,It.data):i.compressedTexImage2D(o.TEXTURE_2D,xt,Zt,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?J&&i.texSubImage2D(o.TEXTURE_2D,xt,0,0,It.width,It.height,Gt,Qt,It.data):i.texImage2D(o.TEXTURE_2D,xt,Zt,It.width,It.height,0,Gt,Qt,It.data)}else if(T.isDataArrayTexture)if(ce){if(Ie&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Dt,Zt,bt.width,bt.height,bt.depth),J)if(T.layerUpdates.size>0){const xt=b_(bt.width,bt.height,T.format,T.type);for(const Et of T.layerUpdates){const Ut=bt.data.subarray(Et*xt/bt.data.BYTES_PER_ELEMENT,(Et+1)*xt/bt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Et,bt.width,bt.height,1,Gt,Qt,Ut)}T.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,bt.width,bt.height,bt.depth,Gt,Qt,bt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,bt.width,bt.height,bt.depth,0,Gt,Qt,bt.data);else if(T.isData3DTexture)ce?(Ie&&i.texStorage3D(o.TEXTURE_3D,Dt,Zt,bt.width,bt.height,bt.depth),J&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,bt.width,bt.height,bt.depth,Gt,Qt,bt.data)):i.texImage3D(o.TEXTURE_3D,0,Zt,bt.width,bt.height,bt.depth,0,Gt,Qt,bt.data);else if(T.isFramebufferTexture){if(Ie)if(ce)i.texStorage2D(o.TEXTURE_2D,Dt,Zt,bt.width,bt.height);else{let xt=bt.width,Et=bt.height;for(let Ut=0;Ut<Dt;Ut++)i.texImage2D(o.TEXTURE_2D,Ut,Zt,xt,Et,0,Gt,Qt,null),xt>>=1,Et>>=1}}else if(ne.length>0){if(ce&&Ie){const xt=Yt(ne[0]);i.texStorage2D(o.TEXTURE_2D,Dt,Zt,xt.width,xt.height)}for(let xt=0,Et=ne.length;xt<Et;xt++)It=ne[xt],ce?J&&i.texSubImage2D(o.TEXTURE_2D,xt,0,0,Gt,Qt,It):i.texImage2D(o.TEXTURE_2D,xt,Zt,Gt,Qt,It);T.generateMipmaps=!1}else if(ce){if(Ie){const xt=Yt(bt);i.texStorage2D(o.TEXTURE_2D,Dt,Zt,xt.width,xt.height)}J&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Gt,Qt,bt)}else i.texImage2D(o.TEXTURE_2D,0,Zt,Gt,Qt,bt);y(T)&&g(at),Pt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function ot(N,T,j){if(T.image.length!==6)return;const at=_t(N,T),vt=T.source;i.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+j);const ht=s.get(vt);if(vt.version!==ht.__version||at===!0){i.activeTexture(o.TEXTURE0+j);const Pt=Re.getPrimaries(Re.workingColorSpace),wt=T.colorSpace===Wa?null:Re.getPrimaries(T.colorSpace),Ft=T.colorSpace===Wa||Pt===wt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft);const _e=T.isCompressedTexture||T.image[0].isCompressedTexture,bt=T.image[0]&&T.image[0].isDataTexture,Gt=[];for(let Et=0;Et<6;Et++)!_e&&!bt?Gt[Et]=A(T.image[Et],!0,l.maxCubemapSize):Gt[Et]=bt?T.image[Et].image:T.image[Et],Gt[Et]=Me(T,Gt[Et]);const Qt=Gt[0],Zt=u.convert(T.format,T.colorSpace),It=u.convert(T.type),ne=U(T.internalFormat,Zt,It,T.colorSpace),ce=T.isVideoTexture!==!0,Ie=ht.__version===void 0||at===!0,J=vt.dataReady;let Dt=q(T,Qt);K(o.TEXTURE_CUBE_MAP,T);let xt;if(_e){ce&&Ie&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,ne,Qt.width,Qt.height);for(let Et=0;Et<6;Et++){xt=Gt[Et].mipmaps;for(let Ut=0;Ut<xt.length;Ut++){const Ot=xt[Ut];T.format!==Ai?Zt!==null?ce?J&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ut,0,0,Ot.width,Ot.height,Zt,Ot.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ut,ne,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?J&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ut,0,0,Ot.width,Ot.height,Zt,It,Ot.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ut,ne,Ot.width,Ot.height,0,Zt,It,Ot.data)}}}else{if(xt=T.mipmaps,ce&&Ie){xt.length>0&&Dt++;const Et=Yt(Gt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Dt,ne,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(bt){ce?J&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Gt[Et].width,Gt[Et].height,Zt,It,Gt[Et].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ne,Gt[Et].width,Gt[Et].height,0,Zt,It,Gt[Et].data);for(let Ut=0;Ut<xt.length;Ut++){const ae=xt[Ut].image[Et].image;ce?J&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ut+1,0,0,ae.width,ae.height,Zt,It,ae.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ut+1,ne,ae.width,ae.height,0,Zt,It,ae.data)}}else{ce?J&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Zt,It,Gt[Et]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ne,Zt,It,Gt[Et]);for(let Ut=0;Ut<xt.length;Ut++){const Ot=xt[Ut];ce?J&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ut+1,0,0,Zt,It,Ot.image[Et]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Ut+1,ne,Zt,It,Ot.image[Et])}}}y(T)&&g(o.TEXTURE_CUBE_MAP),ht.__version=vt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function pt(N,T,j,at,vt,ht){const Pt=u.convert(j.format,j.colorSpace),wt=u.convert(j.type),Ft=U(j.internalFormat,Pt,wt,j.colorSpace),_e=s.get(T),bt=s.get(j);if(bt.__renderTarget=T,!_e.__hasExternalTextures){const Gt=Math.max(1,T.width>>ht),Qt=Math.max(1,T.height>>ht);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?i.texImage3D(vt,ht,Ft,Gt,Qt,T.depth,0,Pt,wt,null):i.texImage2D(vt,ht,Ft,Gt,Qt,0,Pt,wt,null)}i.bindFramebuffer(o.FRAMEBUFFER,N),ee(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,at,vt,bt.__webglTexture,0,te(T)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,at,vt,bt.__webglTexture,ht),i.bindFramebuffer(o.FRAMEBUFFER,null)}function ft(N,T,j){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const at=T.depthTexture,vt=at&&at.isDepthTexture?at.type:null,ht=R(T.stencilBuffer,vt),Pt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=te(T);ee(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,wt,ht,T.width,T.height):j?o.renderbufferStorageMultisample(o.RENDERBUFFER,wt,ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Pt,o.RENDERBUFFER,N)}else{const at=T.textures;for(let vt=0;vt<at.length;vt++){const ht=at[vt],Pt=u.convert(ht.format,ht.colorSpace),wt=u.convert(ht.type),Ft=U(ht.internalFormat,Pt,wt,ht.colorSpace),_e=te(T);j&&ee(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,_e,Ft,T.width,T.height):ee(T)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,_e,Ft,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,Ft,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function At(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=s.get(T.depthTexture);at.__renderTarget=T,(!at.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),nt(T.depthTexture,0);const vt=at.__webglTexture,ht=te(T);if(T.depthTexture.format===Mr)ee(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(T.depthTexture.format===wr)ee(T)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Rt(N){const T=s.get(N),j=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const at=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){const vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",vt)};at.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=at}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");At(T.__webglFramebuffer,N)}else if(j){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=o.createRenderbuffer(),ft(T.__webglDepthbuffer[at],N,!1);else{const vt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[at];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ht)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),ft(T.__webglDepthbuffer,N,!1);else{const at=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,at,o.RENDERBUFFER,vt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Bt(N,T,j){const at=s.get(N);T!==void 0&&pt(at.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),j!==void 0&&Rt(N)}function re(N){const T=N.texture,j=s.get(N),at=s.get(T);N.addEventListener("dispose",I);const vt=N.textures,ht=N.isWebGLCubeRenderTarget===!0,Pt=vt.length>1;if(Pt||(at.__webglTexture===void 0&&(at.__webglTexture=o.createTexture()),at.__version=T.version,h.memory.textures++),ht){j.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer[wt]=[];for(let Ft=0;Ft<T.mipmaps.length;Ft++)j.__webglFramebuffer[wt][Ft]=o.createFramebuffer()}else j.__webglFramebuffer[wt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){j.__webglFramebuffer=[];for(let wt=0;wt<T.mipmaps.length;wt++)j.__webglFramebuffer[wt]=o.createFramebuffer()}else j.__webglFramebuffer=o.createFramebuffer();if(Pt)for(let wt=0,Ft=vt.length;wt<Ft;wt++){const _e=s.get(vt[wt]);_e.__webglTexture===void 0&&(_e.__webglTexture=o.createTexture(),h.memory.textures++)}if(N.samples>0&&ee(N)===!1){j.__webglMultisampledFramebuffer=o.createFramebuffer(),j.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let wt=0;wt<vt.length;wt++){const Ft=vt[wt];j.__webglColorRenderbuffer[wt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,j.__webglColorRenderbuffer[wt]);const _e=u.convert(Ft.format,Ft.colorSpace),bt=u.convert(Ft.type),Gt=U(Ft.internalFormat,_e,bt,Ft.colorSpace,N.isXRRenderTarget===!0),Qt=te(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,Gt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+wt,o.RENDERBUFFER,j.__webglColorRenderbuffer[wt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(j.__webglDepthRenderbuffer=o.createRenderbuffer(),ft(j.__webglDepthRenderbuffer,N,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){i.bindTexture(o.TEXTURE_CUBE_MAP,at.__webglTexture),K(o.TEXTURE_CUBE_MAP,T);for(let wt=0;wt<6;wt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)pt(j.__webglFramebuffer[wt][Ft],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Ft);else pt(j.__webglFramebuffer[wt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);y(T)&&g(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Pt){for(let wt=0,Ft=vt.length;wt<Ft;wt++){const _e=vt[wt],bt=s.get(_e);i.bindTexture(o.TEXTURE_2D,bt.__webglTexture),K(o.TEXTURE_2D,_e),pt(j.__webglFramebuffer,N,_e,o.COLOR_ATTACHMENT0+wt,o.TEXTURE_2D,0),y(_e)&&g(o.TEXTURE_2D)}i.unbindTexture()}else{let wt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(wt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(wt,at.__webglTexture),K(wt,T),T.mipmaps&&T.mipmaps.length>0)for(let Ft=0;Ft<T.mipmaps.length;Ft++)pt(j.__webglFramebuffer[Ft],N,T,o.COLOR_ATTACHMENT0,wt,Ft);else pt(j.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,wt,0);y(T)&&g(wt),i.unbindTexture()}N.depthBuffer&&Rt(N)}function ie(N){const T=N.textures;for(let j=0,at=T.length;j<at;j++){const vt=T[j];if(y(vt)){const ht=O(N),Pt=s.get(vt).__webglTexture;i.bindTexture(ht,Pt),g(ht),i.unbindTexture()}}}const Le=[],Q=[];function Ne(N){if(N.samples>0){if(ee(N)===!1){const T=N.textures,j=N.width,at=N.height;let vt=o.COLOR_BUFFER_BIT;const ht=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Pt=s.get(N),wt=T.length>1;if(wt)for(let Ft=0;Ft<T.length;Ft++)i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ft=0;Ft<T.length;Ft++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),wt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ft]);const _e=s.get(T[Ft]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,_e,0)}o.blitFramebuffer(0,0,j,at,0,0,j,at,vt,o.NEAREST),m===!0&&(Le.length=0,Q.length=0,Le.push(o.COLOR_ATTACHMENT0+Ft),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Le.push(ht),Q.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,Q)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Le))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),wt)for(let Ft=0;Ft<T.length;Ft++){i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ft]);const _e=s.get(T[Ft]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Pt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ft,o.TEXTURE_2D,_e,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&m){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function te(N){return Math.min(l.maxSamples,N.samples)}function ee(N){const T=s.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(N){const T=h.render.frame;v.get(N)!==T&&(v.set(N,T),N.update())}function Me(N,T){const j=N.colorSpace,at=N.format,vt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||j!==Dr&&j!==Wa&&(Re.getTransfer(j)===Ve?(at!==Ai||vt!==da)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),T}function Yt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(p.width=N.naturalWidth||N.width,p.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(p.width=N.displayWidth,p.height=N.displayHeight):(p.width=N.width,p.height=N.height),p}this.allocateTextureUnit=W,this.resetTextureUnits=F,this.setTexture2D=nt,this.setTexture2DArray=D,this.setTexture3D=V,this.setTextureCube=X,this.rebindTextures=Bt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ee}function Tb(o,t){function i(s,l=Wa){let u;const h=Re.getTransfer(l);if(s===da)return o.UNSIGNED_BYTE;if(s===Sd)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Md)return o.UNSIGNED_SHORT_5_5_5_1;if(s===X_)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===V_)return o.BYTE;if(s===k_)return o.SHORT;if(s===Bo)return o.UNSIGNED_SHORT;if(s===yd)return o.INT;if(s===bs)return o.UNSIGNED_INT;if(s===ca)return o.FLOAT;if(s===Fo)return o.HALF_FLOAT;if(s===W_)return o.ALPHA;if(s===q_)return o.RGB;if(s===Ai)return o.RGBA;if(s===Y_)return o.LUMINANCE;if(s===j_)return o.LUMINANCE_ALPHA;if(s===Mr)return o.DEPTH_COMPONENT;if(s===wr)return o.DEPTH_STENCIL;if(s===Z_)return o.RED;if(s===Ed)return o.RED_INTEGER;if(s===K_)return o.RG;if(s===Td)return o.RG_INTEGER;if(s===bd)return o.RGBA_INTEGER;if(s===Mc||s===Ec||s===Tc||s===bc)if(h===Ve)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Mc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ec)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Tc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===bc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Mc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ec)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Tc)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===bc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===kh||s===Xh||s===Wh||s===qh)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===kh)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Xh)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Wh)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===qh)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Yh||s===jh||s===Zh)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Yh||s===jh)return h===Ve?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Zh)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Kh||s===Qh||s===Jh||s===$h||s===td||s===ed||s===nd||s===id||s===ad||s===sd||s===rd||s===od||s===ld||s===cd)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Kh)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Qh)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Jh)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$h)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===td)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ed)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===nd)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===id)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===ad)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===sd)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===rd)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===od)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ld)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===cd)return h===Ve?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Ac||s===ud||s===fd)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===Ac)return h===Ve?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ud)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===fd)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Q_||s===hd||s===dd||s===pd)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===Ac)return u.COMPRESSED_RED_RGTC1_EXT;if(s===hd)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===dd)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===pd)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Rr?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class bb extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ei extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ab={type:"move"};class Rh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,h=null;const d=this._targetRay,m=this._grip,p=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(p&&t.hand){h=!0;for(const A of t.hand.values()){const y=i.getJointPose(A,s),g=this._getHandJoint(p,A);y!==null&&(g.matrix.fromArray(y.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=y.radius),g.visible=y!==null}const v=p.joints["index-finger-tip"],_=p.joints["thumb-tip"],x=v.position.distanceTo(_.position),M=.02,E=.005;p.inputState.pinching&&x>M+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!p.inputState.pinching&&x<=M-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else m!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(m.matrix.fromArray(u.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,u.linearVelocity?(m.hasLinearVelocity=!0,m.linearVelocity.copy(u.linearVelocity)):m.hasLinearVelocity=!1,u.angularVelocity?(m.hasAngularVelocity=!0,m.angularVelocity.copy(u.angularVelocity)):m.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Ab)))}return d!==null&&(d.visible=l!==null),m!==null&&(m.visible=u!==null),p!==null&&(p.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new ei;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const Rb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Cb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Xn,u=t.properties.get(l);u.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Za({vertexShader:Rb,fragmentShader:wb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new jt(new ko(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Db extends Ur{constructor(t,i){super();const s=this;let l=null,u=1,h=null,d="local-floor",m=1,p=null,v=null,_=null,x=null,M=null,E=null;const A=new Cb,y=i.getContextAttributes();let g=null,O=null;const U=[],R=[],q=new Se;let B=null;const I=new ti;I.viewport=new $e;const H=new ti;H.viewport=new $e;const C=[I,H],b=new bb;let z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let ot=U[k];return ot===void 0&&(ot=new Rh,U[k]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(k){let ot=U[k];return ot===void 0&&(ot=new Rh,U[k]=ot),ot.getGripSpace()},this.getHand=function(k){let ot=U[k];return ot===void 0&&(ot=new Rh,U[k]=ot),ot.getHandSpace()};function W(k){const ot=R.indexOf(k.inputSource);if(ot===-1)return;const pt=U[ot];pt!==void 0&&(pt.update(k.inputSource,k.frame,p||h),pt.dispatchEvent({type:k.type,data:k.inputSource}))}function Z(){l.removeEventListener("select",W),l.removeEventListener("selectstart",W),l.removeEventListener("selectend",W),l.removeEventListener("squeeze",W),l.removeEventListener("squeezestart",W),l.removeEventListener("squeezeend",W),l.removeEventListener("end",Z),l.removeEventListener("inputsourceschange",nt);for(let k=0;k<U.length;k++){const ot=R[k];ot!==null&&(R[k]=null,U[k].disconnect(ot))}z=null,F=null,A.reset(),t.setRenderTarget(g),M=null,x=null,_=null,l=null,O=null,_t.stop(),s.isPresenting=!1,t.setPixelRatio(B),t.setSize(q.width,q.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){u=k,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){d=k,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||h},this.setReferenceSpace=function(k){p=k},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(k){if(l=k,l!==null){if(g=t.getRenderTarget(),l.addEventListener("select",W),l.addEventListener("selectstart",W),l.addEventListener("selectend",W),l.addEventListener("squeeze",W),l.addEventListener("squeezestart",W),l.addEventListener("squeezeend",W),l.addEventListener("end",Z),l.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await i.makeXRCompatible(),B=t.getPixelRatio(),t.getSize(q),l.renderState.layers===void 0){const ot={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,i,ot),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),O=new As(M.framebufferWidth,M.framebufferHeight,{format:Ai,type:da,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil})}else{let ot=null,pt=null,ft=null;y.depth&&(ft=y.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ot=y.stencil?wr:Mr,pt=y.stencil?Rr:bs);const At={colorFormat:i.RGBA8,depthFormat:ft,scaleFactor:u};_=new XRWebGLBinding(l,i),x=_.createProjectionLayer(At),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),O=new As(x.textureWidth,x.textureHeight,{format:Ai,type:da,depthTexture:new fv(x.textureWidth,x.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}O.isXRRenderTarget=!0,this.setFoveation(m),p=null,h=await l.requestReferenceSpace(d),_t.setContext(l),_t.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function nt(k){for(let ot=0;ot<k.removed.length;ot++){const pt=k.removed[ot],ft=R.indexOf(pt);ft>=0&&(R[ft]=null,U[ft].disconnect(pt))}for(let ot=0;ot<k.added.length;ot++){const pt=k.added[ot];let ft=R.indexOf(pt);if(ft===-1){for(let Rt=0;Rt<U.length;Rt++)if(Rt>=R.length){R.push(pt),ft=Rt;break}else if(R[Rt]===null){R[Rt]=pt,ft=Rt;break}if(ft===-1)break}const At=U[ft];At&&At.connect(pt)}}const D=new $,V=new $;function X(k,ot,pt){D.setFromMatrixPosition(ot.matrixWorld),V.setFromMatrixPosition(pt.matrixWorld);const ft=D.distanceTo(V),At=ot.projectionMatrix.elements,Rt=pt.projectionMatrix.elements,Bt=At[14]/(At[10]-1),re=At[14]/(At[10]+1),ie=(At[9]+1)/At[5],Le=(At[9]-1)/At[5],Q=(At[8]-1)/At[0],Ne=(Rt[8]+1)/Rt[0],te=Bt*Q,ee=Bt*Ne,Ct=ft/(-Q+Ne),Me=Ct*-Q;if(ot.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Me),k.translateZ(Ct),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),At[10]===-1)k.projectionMatrix.copy(ot.projectionMatrix),k.projectionMatrixInverse.copy(ot.projectionMatrixInverse);else{const Yt=Bt+Ct,N=re+Ct,T=te-Me,j=ee+(ft-Me),at=ie*re/N*Yt,vt=Le*re/N*Yt;k.projectionMatrix.makePerspective(T,j,at,vt,Yt,N),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function gt(k,ot){ot===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(ot.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(l===null)return;let ot=k.near,pt=k.far;A.texture!==null&&(A.depthNear>0&&(ot=A.depthNear),A.depthFar>0&&(pt=A.depthFar)),b.near=H.near=I.near=ot,b.far=H.far=I.far=pt,(z!==b.near||F!==b.far)&&(l.updateRenderState({depthNear:b.near,depthFar:b.far}),z=b.near,F=b.far),I.layers.mask=k.layers.mask|2,H.layers.mask=k.layers.mask|4,b.layers.mask=I.layers.mask|H.layers.mask;const ft=k.parent,At=b.cameras;gt(b,ft);for(let Rt=0;Rt<At.length;Rt++)gt(At[Rt],ft);At.length===2?X(b,I,H):b.projectionMatrix.copy(I.projectionMatrix),mt(k,b,ft)};function mt(k,ot,pt){pt===null?k.matrix.copy(ot.matrixWorld):(k.matrix.copy(pt.matrixWorld),k.matrix.invert(),k.matrix.multiply(ot.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(ot.projectionMatrix),k.projectionMatrixInverse.copy(ot.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Cc*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(x===null&&M===null))return m},this.setFoveation=function(k){m=k,x!==null&&(x.fixedFoveation=k),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=k)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(b)};let P=null;function K(k,ot){if(v=ot.getViewerPose(p||h),E=ot,v!==null){const pt=v.views;M!==null&&(t.setRenderTargetFramebuffer(O,M.framebuffer),t.setRenderTarget(O));let ft=!1;pt.length!==b.cameras.length&&(b.cameras.length=0,ft=!0);for(let Rt=0;Rt<pt.length;Rt++){const Bt=pt[Rt];let re=null;if(M!==null)re=M.getViewport(Bt);else{const Le=_.getViewSubImage(x,Bt);re=Le.viewport,Rt===0&&(t.setRenderTargetTextures(O,Le.colorTexture,x.ignoreDepthValues?void 0:Le.depthStencilTexture),t.setRenderTarget(O))}let ie=C[Rt];ie===void 0&&(ie=new ti,ie.layers.enable(Rt),ie.viewport=new $e,C[Rt]=ie),ie.matrix.fromArray(Bt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Bt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(re.x,re.y,re.width,re.height),Rt===0&&(b.matrix.copy(ie.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ft===!0&&b.cameras.push(ie)}const At=l.enabledFeatures;if(At&&At.includes("depth-sensing")){const Rt=_.getDepthInformation(pt[0]);Rt&&Rt.isValid&&Rt.texture&&A.init(t,Rt,l.renderState)}}for(let pt=0;pt<U.length;pt++){const ft=R[pt],At=U[pt];ft!==null&&At!==void 0&&At.update(ft,ot,p||h)}P&&P(k,ot),ot.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ot}),E=null}const _t=new cv;_t.setAnimationLoop(K),this.setAnimationLoop=function(k){P=k},this.dispose=function(){}}}const xs=new zi,Ub=new Ye;function Lb(o,t){function i(y,g){y.matrixAutoUpdate===!0&&y.updateMatrix(),g.value.copy(y.matrix)}function s(y,g){g.color.getRGB(y.fogColor.value,rv(o)),g.isFog?(y.fogNear.value=g.near,y.fogFar.value=g.far):g.isFogExp2&&(y.fogDensity.value=g.density)}function l(y,g,O,U,R){g.isMeshBasicMaterial||g.isMeshLambertMaterial?u(y,g):g.isMeshToonMaterial?(u(y,g),_(y,g)):g.isMeshPhongMaterial?(u(y,g),v(y,g)):g.isMeshStandardMaterial?(u(y,g),x(y,g),g.isMeshPhysicalMaterial&&M(y,g,R)):g.isMeshMatcapMaterial?(u(y,g),E(y,g)):g.isMeshDepthMaterial?u(y,g):g.isMeshDistanceMaterial?(u(y,g),A(y,g)):g.isMeshNormalMaterial?u(y,g):g.isLineBasicMaterial?(h(y,g),g.isLineDashedMaterial&&d(y,g)):g.isPointsMaterial?m(y,g,O,U):g.isSpriteMaterial?p(y,g):g.isShadowMaterial?(y.color.value.copy(g.color),y.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function u(y,g){y.opacity.value=g.opacity,g.color&&y.diffuse.value.copy(g.color),g.emissive&&y.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(y.map.value=g.map,i(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,i(g.alphaMap,y.alphaMapTransform)),g.bumpMap&&(y.bumpMap.value=g.bumpMap,i(g.bumpMap,y.bumpMapTransform),y.bumpScale.value=g.bumpScale,g.side===kn&&(y.bumpScale.value*=-1)),g.normalMap&&(y.normalMap.value=g.normalMap,i(g.normalMap,y.normalMapTransform),y.normalScale.value.copy(g.normalScale),g.side===kn&&y.normalScale.value.negate()),g.displacementMap&&(y.displacementMap.value=g.displacementMap,i(g.displacementMap,y.displacementMapTransform),y.displacementScale.value=g.displacementScale,y.displacementBias.value=g.displacementBias),g.emissiveMap&&(y.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,y.emissiveMapTransform)),g.specularMap&&(y.specularMap.value=g.specularMap,i(g.specularMap,y.specularMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest);const O=t.get(g),U=O.envMap,R=O.envMapRotation;U&&(y.envMap.value=U,xs.copy(R),xs.x*=-1,xs.y*=-1,xs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(xs.y*=-1,xs.z*=-1),y.envMapRotation.value.setFromMatrix4(Ub.makeRotationFromEuler(xs)),y.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=g.reflectivity,y.ior.value=g.ior,y.refractionRatio.value=g.refractionRatio),g.lightMap&&(y.lightMap.value=g.lightMap,y.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,y.lightMapTransform)),g.aoMap&&(y.aoMap.value=g.aoMap,y.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,y.aoMapTransform))}function h(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,g.map&&(y.map.value=g.map,i(g.map,y.mapTransform))}function d(y,g){y.dashSize.value=g.dashSize,y.totalSize.value=g.dashSize+g.gapSize,y.scale.value=g.scale}function m(y,g,O,U){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.size.value=g.size*O,y.scale.value=U*.5,g.map&&(y.map.value=g.map,i(g.map,y.uvTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,i(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function p(y,g){y.diffuse.value.copy(g.color),y.opacity.value=g.opacity,y.rotation.value=g.rotation,g.map&&(y.map.value=g.map,i(g.map,y.mapTransform)),g.alphaMap&&(y.alphaMap.value=g.alphaMap,i(g.alphaMap,y.alphaMapTransform)),g.alphaTest>0&&(y.alphaTest.value=g.alphaTest)}function v(y,g){y.specular.value.copy(g.specular),y.shininess.value=Math.max(g.shininess,1e-4)}function _(y,g){g.gradientMap&&(y.gradientMap.value=g.gradientMap)}function x(y,g){y.metalness.value=g.metalness,g.metalnessMap&&(y.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,y.metalnessMapTransform)),y.roughness.value=g.roughness,g.roughnessMap&&(y.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,y.roughnessMapTransform)),g.envMap&&(y.envMapIntensity.value=g.envMapIntensity)}function M(y,g,O){y.ior.value=g.ior,g.sheen>0&&(y.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),y.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(y.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,y.sheenColorMapTransform)),g.sheenRoughnessMap&&(y.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,y.sheenRoughnessMapTransform))),g.clearcoat>0&&(y.clearcoat.value=g.clearcoat,y.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(y.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,y.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(y.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kn&&y.clearcoatNormalScale.value.negate())),g.dispersion>0&&(y.dispersion.value=g.dispersion),g.iridescence>0&&(y.iridescence.value=g.iridescence,y.iridescenceIOR.value=g.iridescenceIOR,y.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(y.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,y.iridescenceMapTransform)),g.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),g.transmission>0&&(y.transmission.value=g.transmission,y.transmissionSamplerMap.value=O.texture,y.transmissionSamplerSize.value.set(O.width,O.height),g.transmissionMap&&(y.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,y.transmissionMapTransform)),y.thickness.value=g.thickness,g.thicknessMap&&(y.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=g.attenuationDistance,y.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(y.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(y.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=g.specularIntensity,y.specularColor.value.copy(g.specularColor),g.specularColorMap&&(y.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,y.specularColorMapTransform)),g.specularIntensityMap&&(y.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,y.specularIntensityMapTransform))}function E(y,g){g.matcap&&(y.matcap.value=g.matcap)}function A(y,g){const O=t.get(g).light;y.referencePosition.value.setFromMatrixPosition(O.matrixWorld),y.nearDistance.value=O.shadow.camera.near,y.farDistance.value=O.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function Nb(o,t,i,s){let l={},u={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function m(O,U){const R=U.program;s.uniformBlockBinding(O,R)}function p(O,U){let R=l[O.id];R===void 0&&(E(O),R=v(O),l[O.id]=R,O.addEventListener("dispose",y));const q=U.program;s.updateUBOMapping(O,q);const B=t.render.frame;u[O.id]!==B&&(x(O),u[O.id]=B)}function v(O){const U=_();O.__bindingPointIndex=U;const R=o.createBuffer(),q=O.__size,B=O.usage;return o.bindBuffer(o.UNIFORM_BUFFER,R),o.bufferData(o.UNIFORM_BUFFER,q,B),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,U,R),R}function _(){for(let O=0;O<d;O++)if(h.indexOf(O)===-1)return h.push(O),O;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(O){const U=l[O.id],R=O.uniforms,q=O.__cache;o.bindBuffer(o.UNIFORM_BUFFER,U);for(let B=0,I=R.length;B<I;B++){const H=Array.isArray(R[B])?R[B]:[R[B]];for(let C=0,b=H.length;C<b;C++){const z=H[C];if(M(z,B,C,q)===!0){const F=z.__offset,W=Array.isArray(z.value)?z.value:[z.value];let Z=0;for(let nt=0;nt<W.length;nt++){const D=W[nt],V=A(D);typeof D=="number"||typeof D=="boolean"?(z.__data[0]=D,o.bufferSubData(o.UNIFORM_BUFFER,F+Z,z.__data)):D.isMatrix3?(z.__data[0]=D.elements[0],z.__data[1]=D.elements[1],z.__data[2]=D.elements[2],z.__data[3]=0,z.__data[4]=D.elements[3],z.__data[5]=D.elements[4],z.__data[6]=D.elements[5],z.__data[7]=0,z.__data[8]=D.elements[6],z.__data[9]=D.elements[7],z.__data[10]=D.elements[8],z.__data[11]=0):(D.toArray(z.__data,Z),Z+=V.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,F,z.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(O,U,R,q){const B=O.value,I=U+"_"+R;if(q[I]===void 0)return typeof B=="number"||typeof B=="boolean"?q[I]=B:q[I]=B.clone(),!0;{const H=q[I];if(typeof B=="number"||typeof B=="boolean"){if(H!==B)return q[I]=B,!0}else if(H.equals(B)===!1)return H.copy(B),!0}return!1}function E(O){const U=O.uniforms;let R=0;const q=16;for(let I=0,H=U.length;I<H;I++){const C=Array.isArray(U[I])?U[I]:[U[I]];for(let b=0,z=C.length;b<z;b++){const F=C[b],W=Array.isArray(F.value)?F.value:[F.value];for(let Z=0,nt=W.length;Z<nt;Z++){const D=W[Z],V=A(D),X=R%q,gt=X%V.boundary,mt=X+gt;R+=gt,mt!==0&&q-mt<V.storage&&(R+=q-mt),F.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=R,R+=V.storage}}}const B=R%q;return B>0&&(R+=q-B),O.__size=R,O.__cache={},this}function A(O){const U={boundary:0,storage:0};return typeof O=="number"||typeof O=="boolean"?(U.boundary=4,U.storage=4):O.isVector2?(U.boundary=8,U.storage=8):O.isVector3||O.isColor?(U.boundary=16,U.storage=12):O.isVector4?(U.boundary=16,U.storage=16):O.isMatrix3?(U.boundary=48,U.storage=48):O.isMatrix4?(U.boundary=64,U.storage=64):O.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",O),U}function y(O){const U=O.target;U.removeEventListener("dispose",y);const R=h.indexOf(U.__bindingPointIndex);h.splice(R,1),o.deleteBuffer(l[U.id]),delete l[U.id],delete u[U.id]}function g(){for(const O in l)o.deleteBuffer(l[O]);h=[],l={},u={}}return{bind:m,update:p,dispose:g}}class Ob{constructor(t={}){const{canvas:i=MS(),context:s=null,depth:l=!0,stencil:u=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:m=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:x=!1}=t;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=h;const E=new Uint32Array(4),A=new Int32Array(4);let y=null,g=null;const O=[],U=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=di,this.toneMapping=fa,this.toneMappingExposure=1;const R=this;let q=!1,B=0,I=0,H=null,C=-1,b=null;const z=new $e,F=new $e;let W=null;const Z=new ye(0);let nt=0,D=i.width,V=i.height,X=1,gt=null,mt=null;const P=new $e(0,0,D,V),K=new $e(0,0,D,V);let _t=!1;const k=new wd;let ot=!1,pt=!1;const ft=new Ye,At=new Ye,Rt=new $,Bt=new $e,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function Le(){return H===null?X:1}let Q=s;function Ne(L,tt){return i.getContext(L,tt)}try{const L={alpha:!0,depth:l,stencil:u,antialias:d,premultipliedAlpha:m,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${vd}`),i.addEventListener("webglcontextlost",Et,!1),i.addEventListener("webglcontextrestored",Ut,!1),i.addEventListener("webglcontextcreationerror",Ot,!1),Q===null){const tt="webgl2";if(Q=Ne(tt,L),Q===null)throw Ne(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let te,ee,Ct,Me,Yt,N,T,j,at,vt,ht,Pt,wt,Ft,_e,bt,Gt,Qt,Zt,It,ne,ce,Ie,J;function Dt(){te=new F1(Q),te.init(),ce=new Tb(Q,te),ee=new N1(Q,te,t,ce),Ct=new Sb(Q,te),ee.reverseDepthBuffer&&x&&Ct.buffers.depth.setReversed(!0),Me=new V1(Q),Yt=new rb,N=new Eb(Q,te,Ct,Yt,ee,ce,Me),T=new z1(R),j=new B1(R),at=new ZS(Q),Ie=new U1(Q,at),vt=new H1(Q,at,Me,Ie),ht=new X1(Q,vt,at,Me),Zt=new k1(Q,ee,N),bt=new O1(Yt),Pt=new sb(R,T,j,te,ee,Ie,bt),wt=new Lb(R,Yt),Ft=new lb,_e=new pb(te),Qt=new D1(R,T,j,Ct,ht,M,m),Gt=new xb(R,ht,ee),J=new Nb(Q,Me,ee,Ct),It=new L1(Q,te,Me),ne=new G1(Q,te,Me),Me.programs=Pt.programs,R.capabilities=ee,R.extensions=te,R.properties=Yt,R.renderLists=Ft,R.shadowMap=Gt,R.state=Ct,R.info=Me}Dt();const xt=new Db(R,Q);this.xr=xt,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const L=te.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=te.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(L){L!==void 0&&(X=L,this.setSize(D,V,!1))},this.getSize=function(L){return L.set(D,V)},this.setSize=function(L,tt,ut=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=L,V=tt,i.width=Math.floor(L*X),i.height=Math.floor(tt*X),ut===!0&&(i.style.width=L+"px",i.style.height=tt+"px"),this.setViewport(0,0,L,tt)},this.getDrawingBufferSize=function(L){return L.set(D*X,V*X).floor()},this.setDrawingBufferSize=function(L,tt,ut){D=L,V=tt,X=ut,i.width=Math.floor(L*ut),i.height=Math.floor(tt*ut),this.setViewport(0,0,L,tt)},this.getCurrentViewport=function(L){return L.copy(z)},this.getViewport=function(L){return L.copy(P)},this.setViewport=function(L,tt,ut,ct){L.isVector4?P.set(L.x,L.y,L.z,L.w):P.set(L,tt,ut,ct),Ct.viewport(z.copy(P).multiplyScalar(X).round())},this.getScissor=function(L){return L.copy(K)},this.setScissor=function(L,tt,ut,ct){L.isVector4?K.set(L.x,L.y,L.z,L.w):K.set(L,tt,ut,ct),Ct.scissor(F.copy(K).multiplyScalar(X).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(L){Ct.setScissorTest(_t=L)},this.setOpaqueSort=function(L){gt=L},this.setTransparentSort=function(L){mt=L},this.getClearColor=function(L){return L.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(L=!0,tt=!0,ut=!0){let ct=0;if(L){let et=!1;if(H!==null){const Tt=H.texture.format;et=Tt===bd||Tt===Td||Tt===Ed}if(et){const Tt=H.texture.type,Lt=Tt===da||Tt===bs||Tt===Bo||Tt===Rr||Tt===Sd||Tt===Md,Nt=Qt.getClearColor(),Xt=Qt.getClearAlpha(),se=Nt.r,$t=Nt.g,Vt=Nt.b;Lt?(E[0]=se,E[1]=$t,E[2]=Vt,E[3]=Xt,Q.clearBufferuiv(Q.COLOR,0,E)):(A[0]=se,A[1]=$t,A[2]=Vt,A[3]=Xt,Q.clearBufferiv(Q.COLOR,0,A))}else ct|=Q.COLOR_BUFFER_BIT}tt&&(ct|=Q.DEPTH_BUFFER_BIT),ut&&(ct|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Et,!1),i.removeEventListener("webglcontextrestored",Ut,!1),i.removeEventListener("webglcontextcreationerror",Ot,!1),Ft.dispose(),_e.dispose(),Yt.dispose(),T.dispose(),j.dispose(),ht.dispose(),Ie.dispose(),J.dispose(),Pt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Or),xt.removeEventListener("sessionend",zr),wi.stop()};function Et(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),q=!0}function Ut(){console.log("THREE.WebGLRenderer: Context Restored."),q=!1;const L=Me.autoReset,tt=Gt.enabled,ut=Gt.autoUpdate,ct=Gt.needsUpdate,et=Gt.type;Dt(),Me.autoReset=L,Gt.enabled=tt,Gt.autoUpdate=ut,Gt.needsUpdate=ct,Gt.type=et}function Ot(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ae(L){const tt=L.target;tt.removeEventListener("dispose",ae),je(tt)}function je(L){ln(L),Yt.remove(L)}function ln(L){const tt=Yt.get(L).programs;tt!==void 0&&(tt.forEach(function(ut){Pt.releaseProgram(ut)}),L.isShaderMaterial&&Pt.releaseShaderCache(L))}this.renderBufferDirect=function(L,tt,ut,ct,et,Tt){tt===null&&(tt=re);const Lt=et.isMesh&&et.matrixWorld.determinant()<0,Nt=Ir(L,tt,ut,ct,et);Ct.setMaterial(ct,Lt);let Xt=ut.index,se=1;if(ct.wireframe===!0){if(Xt=vt.getWireframeAttribute(ut),Xt===void 0)return;se=2}const $t=ut.drawRange,Vt=ut.attributes.position;let be=$t.start*se,Oe=($t.start+$t.count)*se;Tt!==null&&(be=Math.max(be,Tt.start*se),Oe=Math.min(Oe,(Tt.start+Tt.count)*se)),Xt!==null?(be=Math.max(be,0),Oe=Math.min(Oe,Xt.count)):Vt!=null&&(be=Math.max(be,0),Oe=Math.min(Oe,Vt.count));const Be=Oe-be;if(Be<0||Be===1/0)return;Ie.setup(et,ct,Nt,ut,Xt);let bn,Ee=It;if(Xt!==null&&(bn=at.get(Xt),Ee=ne,Ee.setIndex(bn)),et.isMesh)ct.wireframe===!0?(Ct.setLineWidth(ct.wireframeLinewidth*Le()),Ee.setMode(Q.LINES)):Ee.setMode(Q.TRIANGLES);else if(et.isLine){let Wt=ct.linewidth;Wt===void 0&&(Wt=1),Ct.setLineWidth(Wt*Le()),et.isLineSegments?Ee.setMode(Q.LINES):et.isLineLoop?Ee.setMode(Q.LINE_LOOP):Ee.setMode(Q.LINE_STRIP)}else et.isPoints?Ee.setMode(Q.POINTS):et.isSprite&&Ee.setMode(Q.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)Ee.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Ee.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const Wt=et._multiDrawStarts,cn=et._multiDrawCounts,le=et._multiDrawCount,Nn=Xt?at.get(Xt).bytesPerElement:1,pa=Yt.get(ct).currentProgram.getUniforms();for(let xn=0;xn<le;xn++)pa.setValue(Q,"_gl_DrawID",xn),Ee.render(Wt[xn]/Nn,cn[xn])}else if(et.isInstancedMesh)Ee.renderInstances(be,Be,et.count);else if(ut.isInstancedBufferGeometry){const Wt=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,cn=Math.min(ut.instanceCount,Wt);Ee.renderInstances(be,Be,cn)}else Ee.render(be,Be)};function Ae(L,tt,ut){L.transparent===!0&&L.side===Ti&&L.forceSinglePass===!1?(L.side=kn,L.needsUpdate=!0,Ke(L,tt,ut),L.side=ja,L.needsUpdate=!0,Ke(L,tt,ut),L.side=Ti):Ke(L,tt,ut)}this.compile=function(L,tt,ut=null){ut===null&&(ut=L),g=_e.get(ut),g.init(tt),U.push(g),ut.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(g.pushLight(et),et.castShadow&&g.pushShadow(et))}),L!==ut&&L.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(g.pushLight(et),et.castShadow&&g.pushShadow(et))}),g.setupLights();const ct=new Set;return L.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Tt=et.material;if(Tt)if(Array.isArray(Tt))for(let Lt=0;Lt<Tt.length;Lt++){const Nt=Tt[Lt];Ae(Nt,ut,et),ct.add(Nt)}else Ae(Tt,ut,et),ct.add(Tt)}),U.pop(),g=null,ct},this.compileAsync=function(L,tt,ut=null){const ct=this.compile(L,tt,ut);return new Promise(et=>{function Tt(){if(ct.forEach(function(Lt){Yt.get(Lt).currentProgram.isReady()&&ct.delete(Lt)}),ct.size===0){et(L);return}setTimeout(Tt,10)}te.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let _n=null;function mi(L){_n&&_n(L)}function Or(){wi.stop()}function zr(){wi.start()}const wi=new cv;wi.setAnimationLoop(mi),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(L){_n=L,xt.setAnimationLoop(L),L===null?wi.stop():wi.start()},xt.addEventListener("sessionstart",Or),xt.addEventListener("sessionend",zr),this.render=function(L,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(tt),tt=xt.getCamera()),L.isScene===!0&&L.onBeforeRender(R,L,tt,H),g=_e.get(L,U.length),g.init(tt),U.push(g),At.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),k.setFromProjectionMatrix(At),pt=this.localClippingEnabled,ot=bt.init(this.clippingPlanes,pt),y=Ft.get(L,O.length),y.init(),O.push(y),xt.enabled===!0&&xt.isPresenting===!0){const Tt=R.xr.getDepthSensingMesh();Tt!==null&&Ka(Tt,tt,-1/0,R.sortObjects)}Ka(L,tt,0,R.sortObjects),y.finish(),R.sortObjects===!0&&y.sort(gt,mt),ie=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,ie&&Qt.addToRenderList(y,L),this.info.render.frame++,ot===!0&&bt.beginShadows();const ut=g.state.shadowsArray;Gt.render(ut,L,tt),ot===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=y.opaque,et=y.transmissive;if(g.setupLights(),tt.isArrayCamera){const Tt=tt.cameras;if(et.length>0)for(let Lt=0,Nt=Tt.length;Lt<Nt;Lt++){const Xt=Tt[Lt];Pr(ct,et,L,Xt)}ie&&Qt.render(L);for(let Lt=0,Nt=Tt.length;Lt<Nt;Lt++){const Xt=Tt[Lt];Rs(y,L,Xt,Xt.viewport)}}else et.length>0&&Pr(ct,et,L,tt),ie&&Qt.render(L),Rs(y,L,tt);H!==null&&(N.updateMultisampleRenderTarget(H),N.updateRenderTargetMipmap(H)),L.isScene===!0&&L.onAfterRender(R,L,tt),Ie.resetDefaultState(),C=-1,b=null,U.pop(),U.length>0?(g=U[U.length-1],ot===!0&&bt.setGlobalState(R.clippingPlanes,g.state.camera)):g=null,O.pop(),O.length>0?y=O[O.length-1]:y=null};function Ka(L,tt,ut,ct){if(L.visible===!1)return;if(L.layers.test(tt.layers)){if(L.isGroup)ut=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(tt);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||k.intersectsSprite(L)){ct&&Bt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(At);const Lt=ht.update(L),Nt=L.material;Nt.visible&&y.push(L,Lt,Nt,ut,Bt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||k.intersectsObject(L))){const Lt=ht.update(L),Nt=L.material;if(ct&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Bt.copy(L.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Bt.copy(Lt.boundingSphere.center)),Bt.applyMatrix4(L.matrixWorld).applyMatrix4(At)),Array.isArray(Nt)){const Xt=Lt.groups;for(let se=0,$t=Xt.length;se<$t;se++){const Vt=Xt[se],be=Nt[Vt.materialIndex];be&&be.visible&&y.push(L,Lt,be,ut,Bt.z,Vt)}}else Nt.visible&&y.push(L,Lt,Nt,ut,Bt.z,null)}}const Tt=L.children;for(let Lt=0,Nt=Tt.length;Lt<Nt;Lt++)Ka(Tt[Lt],tt,ut,ct)}function Rs(L,tt,ut,ct){const et=L.opaque,Tt=L.transmissive,Lt=L.transparent;g.setupLightsView(ut),ot===!0&&bt.setGlobalState(R.clippingPlanes,ut),ct&&Ct.viewport(z.copy(ct)),et.length>0&&Qa(et,tt,ut),Tt.length>0&&Qa(Tt,tt,ut),Lt.length>0&&Qa(Lt,tt,ut),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Pr(L,tt,ut,ct){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ct.id]===void 0&&(g.state.transmissionRenderTarget[ct.id]=new As(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Fo:da,minFilter:Ts,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Re.workingColorSpace}));const Tt=g.state.transmissionRenderTarget[ct.id],Lt=ct.viewport||z;Tt.setSize(Lt.z,Lt.w);const Nt=R.getRenderTarget();R.setRenderTarget(Tt),R.getClearColor(Z),nt=R.getClearAlpha(),nt<1&&R.setClearColor(16777215,.5),R.clear(),ie&&Qt.render(ut);const Xt=R.toneMapping;R.toneMapping=fa;const se=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),g.setupLightsView(ct),ot===!0&&bt.setGlobalState(R.clippingPlanes,ct),Qa(L,ut,ct),N.updateMultisampleRenderTarget(Tt),N.updateRenderTargetMipmap(Tt),te.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Vt=0,be=tt.length;Vt<be;Vt++){const Oe=tt[Vt],Be=Oe.object,bn=Oe.geometry,Ee=Oe.material,Wt=Oe.group;if(Ee.side===Ti&&Be.layers.test(ct.layers)){const cn=Ee.side;Ee.side=kn,Ee.needsUpdate=!0,gi(Be,ut,ct,bn,Ee,Wt),Ee.side=cn,Ee.needsUpdate=!0,$t=!0}}$t===!0&&(N.updateMultisampleRenderTarget(Tt),N.updateRenderTargetMipmap(Tt))}R.setRenderTarget(Nt),R.setClearColor(Z,nt),se!==void 0&&(ct.viewport=se),R.toneMapping=Xt}function Qa(L,tt,ut){const ct=tt.isScene===!0?tt.overrideMaterial:null;for(let et=0,Tt=L.length;et<Tt;et++){const Lt=L[et],Nt=Lt.object,Xt=Lt.geometry,se=ct===null?Lt.material:ct,$t=Lt.group;Nt.layers.test(ut.layers)&&gi(Nt,tt,ut,Xt,se,$t)}}function gi(L,tt,ut,ct,et,Tt){L.onBeforeRender(R,tt,ut,ct,et,Tt),L.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),et.onBeforeRender(R,tt,ut,ct,L,Tt),et.transparent===!0&&et.side===Ti&&et.forceSinglePass===!1?(et.side=kn,et.needsUpdate=!0,R.renderBufferDirect(ut,tt,ct,et,L,Tt),et.side=ja,et.needsUpdate=!0,R.renderBufferDirect(ut,tt,ct,et,L,Tt),et.side=Ti):R.renderBufferDirect(ut,tt,ct,et,L,Tt),L.onAfterRender(R,tt,ut,ct,et,Tt)}function Ke(L,tt,ut){tt.isScene!==!0&&(tt=re);const ct=Yt.get(L),et=g.state.lights,Tt=g.state.shadowsArray,Lt=et.state.version,Nt=Pt.getParameters(L,et.state,Tt,tt,ut),Xt=Pt.getProgramCacheKey(Nt);let se=ct.programs;ct.environment=L.isMeshStandardMaterial?tt.environment:null,ct.fog=tt.fog,ct.envMap=(L.isMeshStandardMaterial?j:T).get(L.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&L.envMap===null?tt.environmentRotation:L.envMapRotation,se===void 0&&(L.addEventListener("dispose",ae),se=new Map,ct.programs=se);let $t=se.get(Xt);if($t!==void 0){if(ct.currentProgram===$t&&ct.lightsStateVersion===Lt)return Pi(L,Nt),$t}else Nt.uniforms=Pt.getUniforms(L),L.onBeforeCompile(Nt,R),$t=Pt.acquireProgram(Nt,Xt),se.set(Xt,$t),ct.uniforms=Nt.uniforms;const Vt=ct.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Vt.clippingPlanes=bt.uniform),Pi(L,Nt),ct.needsLights=Hc(L),ct.lightsStateVersion=Lt,ct.needsLights&&(Vt.ambientLightColor.value=et.state.ambient,Vt.lightProbe.value=et.state.probe,Vt.directionalLights.value=et.state.directional,Vt.directionalLightShadows.value=et.state.directionalShadow,Vt.spotLights.value=et.state.spot,Vt.spotLightShadows.value=et.state.spotShadow,Vt.rectAreaLights.value=et.state.rectArea,Vt.ltc_1.value=et.state.rectAreaLTC1,Vt.ltc_2.value=et.state.rectAreaLTC2,Vt.pointLights.value=et.state.point,Vt.pointLightShadows.value=et.state.pointShadow,Vt.hemisphereLights.value=et.state.hemi,Vt.directionalShadowMap.value=et.state.directionalShadowMap,Vt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,Vt.spotShadowMap.value=et.state.spotShadowMap,Vt.spotLightMatrix.value=et.state.spotLightMatrix,Vt.spotLightMap.value=et.state.spotLightMap,Vt.pointShadowMap.value=et.state.pointShadowMap,Vt.pointShadowMatrix.value=et.state.pointShadowMatrix),ct.currentProgram=$t,ct.uniformsList=null,$t}function vn(L){if(L.uniformsList===null){const tt=L.currentProgram.getUniforms();L.uniformsList=Rc.seqWithValue(tt.seq,L.uniforms)}return L.uniformsList}function Pi(L,tt){const ut=Yt.get(L);ut.outputColorSpace=tt.outputColorSpace,ut.batching=tt.batching,ut.batchingColor=tt.batchingColor,ut.instancing=tt.instancing,ut.instancingColor=tt.instancingColor,ut.instancingMorph=tt.instancingMorph,ut.skinning=tt.skinning,ut.morphTargets=tt.morphTargets,ut.morphNormals=tt.morphNormals,ut.morphColors=tt.morphColors,ut.morphTargetsCount=tt.morphTargetsCount,ut.numClippingPlanes=tt.numClippingPlanes,ut.numIntersection=tt.numClipIntersection,ut.vertexAlphas=tt.vertexAlphas,ut.vertexTangents=tt.vertexTangents,ut.toneMapping=tt.toneMapping}function Ir(L,tt,ut,ct,et){tt.isScene!==!0&&(tt=re),N.resetTextureUnits();const Tt=tt.fog,Lt=ct.isMeshStandardMaterial?tt.environment:null,Nt=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Dr,Xt=(ct.isMeshStandardMaterial?j:T).get(ct.envMap||Lt),se=ct.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,$t=!!ut.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Vt=!!ut.morphAttributes.position,be=!!ut.morphAttributes.normal,Oe=!!ut.morphAttributes.color;let Be=fa;ct.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Be=R.toneMapping);const bn=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ee=bn!==void 0?bn.length:0,Wt=Yt.get(ct),cn=g.state.lights;if(ot===!0&&(pt===!0||L!==b)){const An=L===b&&ct.id===C;bt.setState(ct,L,An)}let le=!1;ct.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==cn.state.version||Wt.outputColorSpace!==Nt||et.isBatchedMesh&&Wt.batching===!1||!et.isBatchedMesh&&Wt.batching===!0||et.isBatchedMesh&&Wt.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&Wt.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&Wt.instancing===!1||!et.isInstancedMesh&&Wt.instancing===!0||et.isSkinnedMesh&&Wt.skinning===!1||!et.isSkinnedMesh&&Wt.skinning===!0||et.isInstancedMesh&&Wt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Wt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Wt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Wt.instancingMorph===!1&&et.morphTexture!==null||Wt.envMap!==Xt||ct.fog===!0&&Wt.fog!==Tt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==bt.numPlanes||Wt.numIntersection!==bt.numIntersection)||Wt.vertexAlphas!==se||Wt.vertexTangents!==$t||Wt.morphTargets!==Vt||Wt.morphNormals!==be||Wt.morphColors!==Oe||Wt.toneMapping!==Be||Wt.morphTargetsCount!==Ee)&&(le=!0):(le=!0,Wt.__version=ct.version);let Nn=Wt.currentProgram;le===!0&&(Nn=Ke(ct,tt,et));let pa=!1,xn=!1,ma=!1;const Ue=Nn.getUniforms(),ni=Wt.uniforms;if(Ct.useProgram(Nn.program)&&(pa=!0,xn=!0,ma=!0),ct.id!==C&&(C=ct.id,xn=!0),pa||b!==L){Ct.buffers.depth.getReversed()?(ft.copy(L.projectionMatrix),TS(ft),bS(ft),Ue.setValue(Q,"projectionMatrix",ft)):Ue.setValue(Q,"projectionMatrix",L.projectionMatrix),Ue.setValue(Q,"viewMatrix",L.matrixWorldInverse);const _i=Ue.map.cameraPosition;_i!==void 0&&_i.setValue(Q,Rt.setFromMatrixPosition(L.matrixWorld)),ee.logarithmicDepthBuffer&&Ue.setValue(Q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ue.setValue(Q,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,xn=!0,ma=!0)}if(et.isSkinnedMesh){Ue.setOptional(Q,et,"bindMatrix"),Ue.setOptional(Q,et,"bindMatrixInverse");const An=et.skeleton;An&&(An.boneTexture===null&&An.computeBoneTexture(),Ue.setValue(Q,"boneTexture",An.boneTexture,N))}et.isBatchedMesh&&(Ue.setOptional(Q,et,"batchingTexture"),Ue.setValue(Q,"batchingTexture",et._matricesTexture,N),Ue.setOptional(Q,et,"batchingIdTexture"),Ue.setValue(Q,"batchingIdTexture",et._indirectTexture,N),Ue.setOptional(Q,et,"batchingColorTexture"),et._colorsTexture!==null&&Ue.setValue(Q,"batchingColorTexture",et._colorsTexture,N));const pn=ut.morphAttributes;if((pn.position!==void 0||pn.normal!==void 0||pn.color!==void 0)&&Zt.update(et,ut,Nn),(xn||Wt.receiveShadow!==et.receiveShadow)&&(Wt.receiveShadow=et.receiveShadow,Ue.setValue(Q,"receiveShadow",et.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(ni.envMap.value=Xt,ni.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&tt.environment!==null&&(ni.envMapIntensity.value=tt.environmentIntensity),xn&&(Ue.setValue(Q,"toneMappingExposure",R.toneMappingExposure),Wt.needsLights&&Fc(ni,ma),Tt&&ct.fog===!0&&wt.refreshFogUniforms(ni,Tt),wt.refreshMaterialUniforms(ni,ct,X,V,g.state.transmissionRenderTarget[L.id]),Rc.upload(Q,vn(Wt),ni,N)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Rc.upload(Q,vn(Wt),ni,N),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ue.setValue(Q,"center",et.center),Ue.setValue(Q,"modelViewMatrix",et.modelViewMatrix),Ue.setValue(Q,"normalMatrix",et.normalMatrix),Ue.setValue(Q,"modelMatrix",et.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const An=ct.uniformsGroups;for(let _i=0,ii=An.length;_i<ii;_i++){const Ii=An[_i];J.update(Ii,Nn),J.bind(Ii,Nn)}}return Nn}function Fc(L,tt){L.ambientLightColor.needsUpdate=tt,L.lightProbe.needsUpdate=tt,L.directionalLights.needsUpdate=tt,L.directionalLightShadows.needsUpdate=tt,L.pointLights.needsUpdate=tt,L.pointLightShadows.needsUpdate=tt,L.spotLights.needsUpdate=tt,L.spotLightShadows.needsUpdate=tt,L.rectAreaLights.needsUpdate=tt,L.hemisphereLights.needsUpdate=tt}function Hc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(L,tt,ut){Yt.get(L.texture).__webglTexture=tt,Yt.get(L.depthTexture).__webglTexture=ut;const ct=Yt.get(L);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=ut===void 0,ct.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,tt){const ut=Yt.get(L);ut.__webglFramebuffer=tt,ut.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(L,tt=0,ut=0){H=L,B=tt,I=ut;let ct=!0,et=null,Tt=!1,Lt=!1;if(L){const Xt=Yt.get(L);if(Xt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(Q.FRAMEBUFFER,null),ct=!1;else if(Xt.__webglFramebuffer===void 0)N.setupRenderTarget(L);else if(Xt.__hasExternalTextures)N.rebindTextures(L,Yt.get(L.texture).__webglTexture,Yt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Vt=L.depthTexture;if(Xt.__boundDepthTexture!==Vt){if(Vt!==null&&Yt.has(Vt)&&(L.width!==Vt.image.width||L.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(L)}}const se=L.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Lt=!0);const $t=Yt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($t[tt])?et=$t[tt][ut]:et=$t[tt],Tt=!0):L.samples>0&&N.useMultisampledRTT(L)===!1?et=Yt.get(L).__webglMultisampledFramebuffer:Array.isArray($t)?et=$t[ut]:et=$t,z.copy(L.viewport),F.copy(L.scissor),W=L.scissorTest}else z.copy(P).multiplyScalar(X).floor(),F.copy(K).multiplyScalar(X).floor(),W=_t;if(Ct.bindFramebuffer(Q.FRAMEBUFFER,et)&&ct&&Ct.drawBuffers(L,et),Ct.viewport(z),Ct.scissor(F),Ct.setScissorTest(W),Tt){const Xt=Yt.get(L.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Xt.__webglTexture,ut)}else if(Lt){const Xt=Yt.get(L.texture),se=tt||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Xt.__webglTexture,ut||0,se)}C=-1},this.readRenderTargetPixels=function(L,tt,ut,ct,et,Tt,Lt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Yt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){Ct.bindFramebuffer(Q.FRAMEBUFFER,Nt);try{const Xt=L.texture,se=Xt.format,$t=Xt.type;if(!ee.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=L.width-ct&&ut>=0&&ut<=L.height-et&&Q.readPixels(tt,ut,ct,et,ce.convert(se),ce.convert($t),Tt)}finally{const Xt=H!==null?Yt.get(H).__webglFramebuffer:null;Ct.bindFramebuffer(Q.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(L,tt,ut,ct,et,Tt,Lt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Yt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Lt!==void 0&&(Nt=Nt[Lt]),Nt){const Xt=L.texture,se=Xt.format,$t=Xt.type;if(!ee.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(tt>=0&&tt<=L.width-ct&&ut>=0&&ut<=L.height-et){Ct.bindFramebuffer(Q.FRAMEBUFFER,Nt);const Vt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Vt),Q.bufferData(Q.PIXEL_PACK_BUFFER,Tt.byteLength,Q.STREAM_READ),Q.readPixels(tt,ut,ct,et,ce.convert(se),ce.convert($t),0);const be=H!==null?Yt.get(H).__webglFramebuffer:null;Ct.bindFramebuffer(Q.FRAMEBUFFER,be);const Oe=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await ES(Q,Oe,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Vt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Tt),Q.deleteBuffer(Vt),Q.deleteSync(Oe),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,tt=null,ut=0){L.isTexture!==!0&&(Oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),tt=arguments[0]||null,L=arguments[1]);const ct=Math.pow(2,-ut),et=Math.floor(L.image.width*ct),Tt=Math.floor(L.image.height*ct),Lt=tt!==null?tt.x:0,Nt=tt!==null?tt.y:0;N.setTexture2D(L,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,ut,0,0,Lt,Nt,et,Tt),Ct.unbindTexture()},this.copyTextureToTexture=function(L,tt,ut=null,ct=null,et=0){L.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,L=arguments[1],tt=arguments[2],et=arguments[3]||0,ut=null);let Tt,Lt,Nt,Xt,se,$t,Vt,be,Oe;const Be=L.isCompressedTexture?L.mipmaps[et]:L.image;ut!==null?(Tt=ut.max.x-ut.min.x,Lt=ut.max.y-ut.min.y,Nt=ut.isBox3?ut.max.z-ut.min.z:1,Xt=ut.min.x,se=ut.min.y,$t=ut.isBox3?ut.min.z:0):(Tt=Be.width,Lt=Be.height,Nt=Be.depth||1,Xt=0,se=0,$t=0),ct!==null?(Vt=ct.x,be=ct.y,Oe=ct.z):(Vt=0,be=0,Oe=0);const bn=ce.convert(tt.format),Ee=ce.convert(tt.type);let Wt;tt.isData3DTexture?(N.setTexture3D(tt,0),Wt=Q.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(N.setTexture2DArray(tt,0),Wt=Q.TEXTURE_2D_ARRAY):(N.setTexture2D(tt,0),Wt=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,tt.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,tt.unpackAlignment);const cn=Q.getParameter(Q.UNPACK_ROW_LENGTH),le=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),Nn=Q.getParameter(Q.UNPACK_SKIP_PIXELS),pa=Q.getParameter(Q.UNPACK_SKIP_ROWS),xn=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,Be.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Be.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Xt),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,se),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,$t);const ma=L.isDataArrayTexture||L.isData3DTexture,Ue=tt.isDataArrayTexture||tt.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const ni=Yt.get(L),pn=Yt.get(tt),An=Yt.get(ni.__renderTarget),_i=Yt.get(pn.__renderTarget);Ct.bindFramebuffer(Q.READ_FRAMEBUFFER,An.__webglFramebuffer),Ct.bindFramebuffer(Q.DRAW_FRAMEBUFFER,_i.__webglFramebuffer);for(let ii=0;ii<Nt;ii++)ma&&Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Yt.get(L).__webglTexture,et,$t+ii),L.isDepthTexture?(Ue&&Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Yt.get(tt).__webglTexture,et,Oe+ii),Q.blitFramebuffer(Xt,se,Tt,Lt,Vt,be,Tt,Lt,Q.DEPTH_BUFFER_BIT,Q.NEAREST)):Ue?Q.copyTexSubImage3D(Wt,et,Vt,be,Oe+ii,Xt,se,Tt,Lt):Q.copyTexSubImage2D(Wt,et,Vt,be,Oe+ii,Xt,se,Tt,Lt);Ct.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Ue?L.isDataTexture||L.isData3DTexture?Q.texSubImage3D(Wt,et,Vt,be,Oe,Tt,Lt,Nt,bn,Ee,Be.data):tt.isCompressedArrayTexture?Q.compressedTexSubImage3D(Wt,et,Vt,be,Oe,Tt,Lt,Nt,bn,Be.data):Q.texSubImage3D(Wt,et,Vt,be,Oe,Tt,Lt,Nt,bn,Ee,Be):L.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,et,Vt,be,Tt,Lt,bn,Ee,Be.data):L.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,et,Vt,be,Be.width,Be.height,bn,Be.data):Q.texSubImage2D(Q.TEXTURE_2D,et,Vt,be,Tt,Lt,bn,Ee,Be);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,cn),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,le),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Nn),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,pa),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,xn),et===0&&tt.generateMipmaps&&Q.generateMipmap(Wt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(L,tt,ut=null,ct=null,et=0){return L.isTexture!==!0&&(Oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ut=arguments[0]||null,ct=arguments[1]||null,L=arguments[2],tt=arguments[3],et=arguments[4]||0),Oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,tt,ut,ct,et)},this.initRenderTarget=function(L){Yt.get(L).__webglFramebuffer===void 0&&N.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?N.setTextureCube(L,0):L.isData3DTexture?N.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?N.setTexture2DArray(L,0):N.setTexture2D(L,0),Ct.unbindTexture()},this.resetState=function(){B=0,I=0,H=null,Ct.reset(),Ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ua}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=Re._getDrawingBufferColorSpace(t),i.unpackColorSpace=Re._getUnpackColorSpace()}}class Dd{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new ye(t),this.density=i}clone(){return new Dd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class zb extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class gv extends Lr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Lc=new $,Nc=new $,A_=new Ye,No=new Ad,yc=new Ic,wh=new $,R_=new $;class Pb extends fn{constructor(t=new Ln,i=new gv){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,u=i.count;l<u;l++)Lc.fromBufferAttribute(i,l-1),Nc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Lc.distanceTo(Nc);t.setAttribute("lineDistance",new Xe(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,u=t.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),yc.copy(s.boundingSphere),yc.applyMatrix4(l),yc.radius+=u,t.ray.intersectsSphere(yc)===!1)return;A_.copy(l).invert(),No.copy(t.ray).applyMatrix4(A_);const d=u/((this.scale.x+this.scale.y+this.scale.z)/3),m=d*d,p=this.isLineSegments?2:1,v=s.index,x=s.attributes.position;if(v!==null){const M=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let A=M,y=E-1;A<y;A+=p){const g=v.getX(A),O=v.getX(A+1),U=Sc(this,t,No,m,g,O);U&&i.push(U)}if(this.isLineLoop){const A=v.getX(E-1),y=v.getX(M),g=Sc(this,t,No,m,A,y);g&&i.push(g)}}else{const M=Math.max(0,h.start),E=Math.min(x.count,h.start+h.count);for(let A=M,y=E-1;A<y;A+=p){const g=Sc(this,t,No,m,A,A+1);g&&i.push(g)}if(this.isLineLoop){const A=Sc(this,t,No,m,E-1,M);A&&i.push(A)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,h=l.length;u<h;u++){const d=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=u}}}}}function Sc(o,t,i,s,l,u){const h=o.geometry.attributes.position;if(Lc.fromBufferAttribute(h,l),Nc.fromBufferAttribute(h,u),i.distanceSqToSegment(Lc,Nc,wh,R_)>s)return;wh.applyMatrix4(o.matrixWorld);const m=t.ray.origin.distanceTo(wh);if(!(m<t.near||m>t.far))return{distance:m,point:R_.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const w_=new $,C_=new $;class Ib extends Pb{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,u=i.count;l<u;l+=2)w_.fromBufferAttribute(i,l),C_.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+w_.distanceTo(C_);t.setAttribute("lineDistance",new Xe(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qa extends Ln{constructor(t=1,i=1,s=1,l=32,u=1,h=!1,d=0,m=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:h,thetaStart:d,thetaLength:m};const p=this;l=Math.floor(l),u=Math.floor(u);const v=[],_=[],x=[],M=[];let E=0;const A=[],y=s/2;let g=0;O(),h===!1&&(t>0&&U(!0),i>0&&U(!1)),this.setIndex(v),this.setAttribute("position",new Xe(_,3)),this.setAttribute("normal",new Xe(x,3)),this.setAttribute("uv",new Xe(M,2));function O(){const R=new $,q=new $;let B=0;const I=(i-t)/s;for(let H=0;H<=u;H++){const C=[],b=H/u,z=b*(i-t)+t;for(let F=0;F<=l;F++){const W=F/l,Z=W*m+d,nt=Math.sin(Z),D=Math.cos(Z);q.x=z*nt,q.y=-b*s+y,q.z=z*D,_.push(q.x,q.y,q.z),R.set(nt,I,D).normalize(),x.push(R.x,R.y,R.z),M.push(W,1-b),C.push(E++)}A.push(C)}for(let H=0;H<l;H++)for(let C=0;C<u;C++){const b=A[C][H],z=A[C+1][H],F=A[C+1][H+1],W=A[C][H+1];(t>0||C!==0)&&(v.push(b,z,W),B+=3),(i>0||C!==u-1)&&(v.push(z,F,W),B+=3)}p.addGroup(g,B,0),g+=B}function U(R){const q=E,B=new Se,I=new $;let H=0;const C=R===!0?t:i,b=R===!0?1:-1;for(let F=1;F<=l;F++)_.push(0,y*b,0),x.push(0,b,0),M.push(.5,.5),E++;const z=E;for(let F=0;F<=l;F++){const Z=F/l*m+d,nt=Math.cos(Z),D=Math.sin(Z);I.x=C*D,I.y=y*b,I.z=C*nt,_.push(I.x,I.y,I.z),x.push(0,b,0),B.x=nt*.5+.5,B.y=D*.5*b+.5,M.push(B.x,B.y),E++}for(let F=0;F<l;F++){const W=q+F,Z=z+F;R===!0?v.push(Z,Z+1,W):v.push(Z+1,Z,W),H+=3}p.addGroup(g,H,R===!0?1:2),g+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Po extends qa{constructor(t=1,i=1,s=32,l=1,u=!1,h=0,d=Math.PI*2){super(0,t,i,s,l,u,h,d),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:l,openEnded:u,thetaStart:h,thetaLength:d}}static fromJSON(t){return new Po(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ud extends Ln{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const u=[],h=[];d(l),p(s),v(),this.setAttribute("position",new Xe(u,3)),this.setAttribute("normal",new Xe(u.slice(),3)),this.setAttribute("uv",new Xe(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(O){const U=new $,R=new $,q=new $;for(let B=0;B<i.length;B+=3)M(i[B+0],U),M(i[B+1],R),M(i[B+2],q),m(U,R,q,O)}function m(O,U,R,q){const B=q+1,I=[];for(let H=0;H<=B;H++){I[H]=[];const C=O.clone().lerp(R,H/B),b=U.clone().lerp(R,H/B),z=B-H;for(let F=0;F<=z;F++)F===0&&H===B?I[H][F]=C:I[H][F]=C.clone().lerp(b,F/z)}for(let H=0;H<B;H++)for(let C=0;C<2*(B-H)-1;C++){const b=Math.floor(C/2);C%2===0?(x(I[H][b+1]),x(I[H+1][b]),x(I[H][b])):(x(I[H][b+1]),x(I[H+1][b+1]),x(I[H+1][b]))}}function p(O){const U=new $;for(let R=0;R<u.length;R+=3)U.x=u[R+0],U.y=u[R+1],U.z=u[R+2],U.normalize().multiplyScalar(O),u[R+0]=U.x,u[R+1]=U.y,u[R+2]=U.z}function v(){const O=new $;for(let U=0;U<u.length;U+=3){O.x=u[U+0],O.y=u[U+1],O.z=u[U+2];const R=y(O)/2/Math.PI+.5,q=g(O)/Math.PI+.5;h.push(R,1-q)}E(),_()}function _(){for(let O=0;O<h.length;O+=6){const U=h[O+0],R=h[O+2],q=h[O+4],B=Math.max(U,R,q),I=Math.min(U,R,q);B>.9&&I<.1&&(U<.2&&(h[O+0]+=1),R<.2&&(h[O+2]+=1),q<.2&&(h[O+4]+=1))}}function x(O){u.push(O.x,O.y,O.z)}function M(O,U){const R=O*3;U.x=t[R+0],U.y=t[R+1],U.z=t[R+2]}function E(){const O=new $,U=new $,R=new $,q=new $,B=new Se,I=new Se,H=new Se;for(let C=0,b=0;C<u.length;C+=9,b+=6){O.set(u[C+0],u[C+1],u[C+2]),U.set(u[C+3],u[C+4],u[C+5]),R.set(u[C+6],u[C+7],u[C+8]),B.set(h[b+0],h[b+1]),I.set(h[b+2],h[b+3]),H.set(h[b+4],h[b+5]),q.copy(O).add(U).add(R).divideScalar(3);const z=y(q);A(B,b+0,O,z),A(I,b+2,U,z),A(H,b+4,R,z)}}function A(O,U,R,q){q<0&&O.x===1&&(h[U]=O.x-1),R.x===0&&R.z===0&&(h[U]=q/2/Math.PI+.5)}function y(O){return Math.atan2(O.z,-O.x)}function g(O){return Math.atan2(-O.y,Math.sqrt(O.x*O.x+O.z*O.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ud(t.vertices,t.indices,t.radius,t.details)}}class Oc extends Ud{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,u=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(u,h,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Oc(t.radius,t.detail)}}class Ld extends Ln{constructor(t=.5,i=1,s=32,l=1,u=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:u,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],m=[],p=[],v=[];let _=t;const x=(i-t)/l,M=new $,E=new Se;for(let A=0;A<=l;A++){for(let y=0;y<=s;y++){const g=u+y/s*h;M.x=_*Math.cos(g),M.y=_*Math.sin(g),m.push(M.x,M.y,M.z),p.push(0,0,1),E.x=(M.x/i+1)/2,E.y=(M.y/i+1)/2,v.push(E.x,E.y)}_+=x}for(let A=0;A<l;A++){const y=A*(s+1);for(let g=0;g<s;g++){const O=g+y,U=O,R=O+s+1,q=O+s+2,B=O+1;d.push(U,R,B),d.push(R,q,B)}}this.setIndex(d),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ld(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Nd extends Ln{constructor(t=1,i=32,s=16,l=0,u=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:u,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const m=Math.min(h+d,Math.PI);let p=0;const v=[],_=new $,x=new $,M=[],E=[],A=[],y=[];for(let g=0;g<=s;g++){const O=[],U=g/s;let R=0;g===0&&h===0?R=.5/i:g===s&&m===Math.PI&&(R=-.5/i);for(let q=0;q<=i;q++){const B=q/i;_.x=-t*Math.cos(l+B*u)*Math.sin(h+U*d),_.y=t*Math.cos(h+U*d),_.z=t*Math.sin(l+B*u)*Math.sin(h+U*d),E.push(_.x,_.y,_.z),x.copy(_).normalize(),A.push(x.x,x.y,x.z),y.push(B+R,1-U),O.push(p++)}v.push(O)}for(let g=0;g<s;g++)for(let O=0;O<i;O++){const U=v[g][O+1],R=v[g][O],q=v[g+1][O],B=v[g+1][O+1];(g!==0||h>0)&&M.push(U,R,B),(g!==s-1||m<Math.PI)&&M.push(R,q,B)}this.setIndex(M),this.setAttribute("position",new Xe(E,3)),this.setAttribute("normal",new Xe(A,3)),this.setAttribute("uv",new Xe(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nd(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Od extends Ln{constructor(t=1,i=.4,s=12,l=48,u=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:u},s=Math.floor(s),l=Math.floor(l);const h=[],d=[],m=[],p=[],v=new $,_=new $,x=new $;for(let M=0;M<=s;M++)for(let E=0;E<=l;E++){const A=E/l*u,y=M/s*Math.PI*2;_.x=(t+i*Math.cos(y))*Math.cos(A),_.y=(t+i*Math.cos(y))*Math.sin(A),_.z=i*Math.sin(y),d.push(_.x,_.y,_.z),v.x=t*Math.cos(A),v.y=t*Math.sin(A),x.subVectors(_,v).normalize(),m.push(x.x,x.y,x.z),p.push(E/l),p.push(M/s)}for(let M=1;M<=s;M++)for(let E=1;E<=l;E++){const A=(l+1)*M+E-1,y=(l+1)*(M-1)+E-1,g=(l+1)*(M-1)+E,O=(l+1)*M+E;h.push(A,y,O),h.push(y,g,O)}this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Od(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Io extends Lr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=J_,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class zd extends fn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new ye(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Ch=new Ye,D_=new $,U_=new $;class _v{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wd,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;D_.setFromMatrixPosition(t.matrixWorld),i.position.copy(D_),U_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(U_),i.updateMatrixWorld(),Ch.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Bb extends _v{constructor(){super(new ti(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const i=this.camera,s=Cc*2*t.angle*this.focus,l=this.mapSize.width/this.mapSize.height,u=t.distance||i.far;(s!==i.fov||l!==i.aspect||u!==i.far)&&(i.fov=s,i.aspect=l,i.far=u,i.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Fb extends zd{constructor(t,i,s=0,l=Math.PI/3,u=0,h=2){super(t,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.distance=s,this.angle=l,this.penumbra=u,this.decay=h,this.map=null,this.shadow=new Bb}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hb extends _v{constructor(){super(new uv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gb extends zd{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Hb}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Vb extends zd{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class kb{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=L_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=L_();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function L_(){return performance.now()}const N_=new Ye;class Xb{constructor(t,i,s=0,l=1/0){this.ray=new Ad(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new Rd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return N_.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(N_),this}intersectObject(t,i=!0,s=[]){return gd(t,this,s,i),s.sort(O_),s}intersectObjects(t,i=!0,s=[]){for(let l=0,u=t.length;l<u;l++)gd(t[l],this,s,i);return s.sort(O_),s}}function O_(o,t){return o.distance-t.distance}function gd(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let h=0,d=u.length;h<d;h++)gd(u[h],t,i,!0)}}class Wb extends Ib{constructor(t=10,i=10,s=4473924,l=8947848){s=new ye(s),l=new ye(l);const u=i/2,h=t/i,d=t/2,m=[],p=[];for(let x=0,M=0,E=-d;x<=i;x++,E+=h){m.push(-d,0,E,d,0,E),m.push(E,0,-d,E,0,d);const A=x===u?s:l;A.toArray(p,M),M+=3,A.toArray(p,M),M+=3,A.toArray(p,M),M+=3,A.toArray(p,M),M+=3}const v=new Ln;v.setAttribute("position",new Xe(m,3)),v.setAttribute("color",new Xe(p,3));const _=new gv({vertexColors:!0,toneMapped:!1});super(v,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vd);function Gn(o=.2,t=.94,i=14410476){return new Io({color:i,metalness:t,roughness:o})}function qb(){const o=new ei,t=.088,i=Gn(.18,.94,14476270),s=Gn(.12,.97,15922940),l=new jt(new ge(8*t,12*t,4*t),s),u=new jt(new ge(8*t,8*t,8*t),s),h=new jt(new ge(4*t,12*t,4*t),i),d=new jt(new ge(4*t,12*t,4*t),i),m=new jt(new ge(4*t,12*t,4*t),i),p=new jt(new ge(4*t,12*t,4*t),i);[l,u,h,d,m,p].forEach(F=>{F.castShadow=!0,o.add(F)}),u.userData={part:"head"},l.userData={part:"torso"},h.userData={part:"leftArm"},d.userData={part:"rightArm"},m.userData={part:"leftLeg"},p.userData={part:"rightLeg"},o.rotation.y=-.65;const v=[[-2*t,12*t,0],[2*t,12*t,0],[-4*t,24*t,0],[4*t,24*t,0],[0,32*t,0],[-6*t,12*t,0],[6*t,12*t,0],[-2*t,0,0],[2*t,0,0]],_=v.map(([F,W,Z],nt)=>({pos:new $(F,W,Z),prev:new $(F,W,Z),radius:nt===4?4*t:2*t})),x=(F,W)=>({a:F,b:W,len:_[F].pos.distanceTo(_[W].pos)}),M=[x(0,1),x(2,3),x(0,2),x(1,3),x(0,3),x(1,2),x(2,4),x(3,4),x(2,5),x(3,6),x(0,7),x(1,8)],E=17*t,A=new $,y=new $,g=new $,O=new $,U=new $,R=new Ye,q=new $(0,1,0),B=new $,I=v.map(()=>new $),H=v.map(()=>new $),C=(F,W,Z)=>{const nt=12*t,D=12*t;Z[0].set(-2*t,12*t+W,0),Z[1].set(2*t,12*t+W,0),Z[2].set(-4*t,24*t+W,0),Z[3].set(4*t,24*t+W,0),Z[4].set(0,32*t+W,0);const V=-F*.85;Z[5].set(-6*t,24*t+W-Math.cos(V)*D,Math.sin(V)*D),Z[6].set(6*t,24*t+W-Math.cos(-V)*D,Math.sin(-V)*D),Z[7].set(-2*t,12*t+W-Math.cos(F)*nt,Math.sin(F)*nt),Z[8].set(2*t,12*t+W-Math.cos(-F)*nt,Math.sin(-F)*nt)},b=()=>{const F=(_[0].pos.x+_[1].pos.x)*.5,W=(_[0].pos.y+_[1].pos.y)*.5,Z=(_[0].pos.z+_[1].pos.z)*.5,nt=(_[2].pos.x+_[3].pos.x)*.5,D=(_[2].pos.y+_[3].pos.y)*.5,V=(_[2].pos.z+_[3].pos.z)*.5;l.position.set((F+nt)*.5,(W+D)*.5,(Z+V)*.5),g.subVectors(_[3].pos,_[2].pos).normalize(),O.set(nt-F,D-W,V-Z).normalize(),U.crossVectors(g,O).normalize(),g.crossVectors(O,U).normalize(),R.makeBasis(g,O,U),l.quaternion.setFromRotationMatrix(R),u.position.set((nt+_[4].pos.x)*.5,(D+_[4].pos.y)*.5,(V+_[4].pos.z)*.5),B.set(_[4].pos.x-nt,_[4].pos.y-D,_[4].pos.z-V).normalize(),u.quaternion.setFromUnitVectors(q,B);const X=(gt,mt,P,K=0)=>{const _t=_[mt].pos,k=_[P].pos;gt.position.addVectors(_t,k).multiplyScalar(.5),K!==0&&gt.position.addScaledVector(g,K),B.subVectors(_t,k).normalize(),gt.quaternion.setFromUnitVectors(q,B)};X(h,2,5,-2*t),X(d,3,6,2*t),X(m,0,7,0),X(p,1,8,0)},z={active:!1,phase:"idle",startTime:0,lastTime:0};return{root:o,getFocusWorldPos:F=>l.getWorldPosition(F),triggerRagdoll:(F,W="torso",Z=0)=>{z.active=!0,z.phase="physics",z.startTime=F,z.lastTime=F;const nt=(Z>=0?-1:1)*(.04+Math.random()*.03),D=()=>(Math.random()-.5)*.025,V=(X,gt,mt,P)=>{_[X].prev.x=_[X].pos.x-(gt+D()),_[X].prev.y=_[X].pos.y-(mt+D()*.5),_[X].prev.z=_[X].pos.z-(P+D())};_.forEach((X,gt)=>V(gt,nt*.3,.02,-.04)),W==="head"?(V(4,nt*1.6,.09,-.22),V(2,nt*.8,.05,-.12),V(3,nt*.8,.05,-.12)):W==="leftArm"?(V(5,-.18,.1,-.2),V(2,-.12,.06,-.15)):W==="rightArm"?(V(6,.18,.1,-.2),V(3,.12,.06,-.15)):W==="leftLeg"?(V(7,-.14,.16,-.24),V(0,-.06,.06,-.12)):W==="rightLeg"?(V(8,.14,.16,-.24),V(1,.06,.06,-.12)):(V(0,nt,.07,-.17),V(1,nt,.07,-.17),V(2,nt,.08,-.18),V(3,nt,.08,-.18))},setPose:(F,W)=>{const Z=Math.sin(F*4.5+.65+W*.94)*.48,nt=Math.abs(Math.cos(F*4.5+.65+W*.94))*.04;if(C(Z,nt,I),!z.active){for(let mt=0;mt<_.length;mt++)_[mt].pos.copy(I[mt]),_[mt].prev.copy(I[mt]);b();return}const D=W-z.startTime,V=Math.min(.025,Math.max(.008,W-z.lastTime));z.lastTime=W;const X=2.3,gt=.85;if(z.phase==="physics"){const mt=-14.5*V*V;for(let P=0;P<_.length;P++){const K=_[P],_t=(K.pos.x-K.prev.x)*.985,k=(K.pos.y-K.prev.y)*.985,ot=(K.pos.z-K.prev.z)*.985;K.prev.copy(K.pos),K.pos.x+=_t,K.pos.y+=k+mt,K.pos.z+=ot}for(let P=0;P<6;P++){for(let _t=0;_t<M.length;_t++){const{a:k,b:ot,len:pt}=M[_t],ft=_[k].pos,At=_[ot].pos;A.subVectors(At,ft);const Rt=A.length()||1e-4,Bt=(Rt-pt)/Rt*.5;ft.addScaledVector(A,Bt),At.addScaledVector(A,-Bt)}y.addVectors(_[0].pos,_[1].pos).multiplyScalar(.5),A.subVectors(_[4].pos,y);const K=A.length()||1e-4;K<E&&_[4].pos.addScaledVector(A,(E-K)/K);for(let _t=0;_t<_.length;_t++){const k=_[_t];k.pos.y<k.radius&&(k.pos.y=k.radius,k.prev.x=k.pos.x-(k.pos.x-k.prev.x)*.82,k.prev.z=k.pos.z-(k.pos.z-k.prev.z)*.82)}}if(b(),D>=X){z.phase="return";for(let P=0;P<_.length;P++)H[P].copy(_[P].pos)}}else{const mt=(D-X)/gt;if(mt>=1){z.active=!1;return}const P=mt<.5?2*mt*mt:1-Math.pow(-2*mt+2,2)/2;for(let K=0;K<_.length;K++)_[K].pos.lerpVectors(H[K],I[K],P),_[K].prev.copy(_[K].pos);b()}}}}const z_={0:[1,1,1,1,1,1,0],1:[0,1,1,0,0,0,0],2:[1,1,0,1,1,0,1],3:[1,1,1,1,0,0,1],4:[0,1,1,0,0,1,1],5:[1,0,1,1,0,1,1],6:[1,0,1,1,1,1,1],7:[1,1,1,0,0,0,0],8:[1,1,1,1,1,1,1],9:[1,1,1,1,0,1,1],A:[1,1,1,0,1,1,1],B:[0,0,1,1,1,1,1],C:[1,0,0,1,1,1,0],D:[0,1,1,1,1,0,1],E:[1,0,0,1,1,1,1],F:[1,0,0,0,1,1,1]};function Yb(){const o=new ei,t=new ei,i=Gn(.46,.72,1251102),s=Gn(.22,.94,9279915),l=Gn(.16,.96,10135224),u=Gn(.38,.75,1909291),h=Gn(.15,.96,14476270),d=Gn(.08,.99,16251647),m=Gn(.45,.65,1580068),p=2.6,v=1.95,_=new jt(new ge(p,.06,v),i);_.castShadow=!0,t.add(_);const x=new jt(new ge(p+.02,.065,.018),s);x.position.z=-v/2;const M=x.clone();M.position.z=v/2;const E=new jt(new ge(.018,.065,v+.02),s);E.position.x=-p/2;const A=E.clone();A.position.x=p/2,t.add(x,M,E,A);const y=new qa(.048,.048,.08,16),g=new Od(.062,.01,8,20);[[-p/2+.13,-v/2+.13],[p/2-.13,-v/2+.13],[-p/2+.13,v/2-.13],[p/2-.13,v/2-.13]].forEach(([N,T])=>{const j=new jt(y,d);j.position.set(N,.015,T);const at=new jt(g,l);at.rotation.x=Math.PI/2,at.position.set(N,.032,T),t.add(j,at)});const O=new ei;O.position.set(.05,.03,-.02);const U=new jt(new ge(.68,.055,.68),u);U.position.y=.03,U.castShadow=!0,O.add(U);const R=new jt(new ge(.46,.03,.46),h);R.position.y=.068,O.add(R);const q=new jt(new ge(.18,.01,.18),d);q.position.y=.085,O.add(q);const B=new jt(new qa(.018,.018,.01,12),d);B.position.set(-.27,.06,-.27),O.add(B);const I=new ge(.065,.014,.016),H=new ge(.016,.014,.065);for(let N=0;N<12;N++){const T=-.275+N*.05,j=new jt(I,d);j.position.set(-.37,.012,T);const at=new jt(I,d);at.position.set(.37,.012,T);const vt=new jt(H,d);vt.position.set(T,.012,-.37);const ht=new jt(H,d);ht.position.set(T,.012,.37),O.add(j,at,vt,ht)}t.add(O);const C=new ge(.46,.006,.009),b=new ge(.009,.006,.36),z=new qa(.012,.012,.008,8);for(let N=0;N<10;N++){const T=-.24+N*.052,j=new jt(C,l);j.position.set(.67,.032,T);const at=new jt(z,d);if(at.position.set(.91,.033,T),t.add(j,at),N<6){const Pt=new jt(new ge(.36,.006,.009),l);Pt.position.set(-.54,.032,T+.12),t.add(Pt)}const vt=-.22+N*.052,ht=new jt(b,l);ht.position.set(vt,.032,.54),t.add(ht)}const F=new ei;F.position.set(-.68,.03,-.58);const W=new jt(new ge(.84,.055,.34),m);W.position.y=.028,W.castShadow=!0,F.add(W);const Z=new jt(new ge(.8,.006,.3),Gn(.12,.85,724500));Z.position.y=.056,F.add(Z);const nt=new Io({color:15135487,emissive:8173823,emissiveIntensity:2,roughness:.15}),D=new Io({color:2501686,emissive:0,emissiveIntensity:0,roughness:.5}),V=new ge(.088,.006,.017),X=new ge(.017,.006,.084),gt=[{geo:V,x:0,z:-.095},{geo:X,x:.048,z:-.048},{geo:X,x:.048,z:.048},{geo:V,x:0,z:.095},{geo:X,x:-.048,z:.048},{geo:X,x:-.048,z:-.048},{geo:V,x:0,z:0}],mt=[];for(let N=0;N<4;N++){const T=new ei;T.position.set(-.285+N*.19,.061,0);const j=gt.map(({geo:vt,x:ht,z:Pt})=>{const wt=new jt(vt,D);return wt.position.set(ht,0,Pt),T.add(wt),wt}),at=new jt(new ge(.018,.006,.018),N===1?nt:D);at.position.set(.072,0,.095),T.add(at),F.add(T),mt.push(j)}t.add(F);const P=new ge(.075,.045,.15),K=new ge(.042,.065,.048),_t=new ge(.04,.022,.024),k=[],ot=[],pt=[];for(let N=0;N<10;N++){const T=-.9+N*.2,j=new jt(P,m);j.position.set(T,.052,.74);const at=N%3===0,vt=new jt(K,d);vt.position.set(T,.085,at?.715:.765),j.userData={vhdeType:"switch",index:N},vt.userData={vhdeType:"switch",index:N},t.add(j,vt),ot.push({lever:vt,on:at}),pt.push(j,vt);const ht=new Io({color:14412287,emissive:8369663,emissiveIntensity:.2,roughness:.2}),Pt=new jt(_t,ht);Pt.position.set(T,.042,.58),t.add(Pt),k.push(Pt)}const ft={x:.88,z:-.02},At=new ge(.11,.032,.11),Rt=new qa(.034,.034,.038,16),Bt=["reset","inc","dec","prev","next"],re=[];[[0,0],[0,-.17],[0,.17],[-.17,0],[.17,0]].forEach(([N,T],j)=>{const at=Bt[j],vt=new jt(At,m);vt.position.set(ft.x+N,.046,ft.z+T);const ht=new jt(Rt,d);ht.position.set(ft.x+N,.072,ft.z+T),vt.userData={vhdeType:"dpad",action:at,btnIndex:j},ht.userData={vhdeType:"dpad",action:at,btnIndex:j},t.add(vt,ht),re.push({cap:ht,pressTime:-10}),pt.push(vt,ht)});const ie=new ge(.12,.09,.42),Le=new ge(.06,.012,.012);[-1.22,1.22].forEach(N=>{const T=new jt(ie,m);T.position.set(N,.075,-.02),t.add(T);for(let j=0;j<6;j++){const at=new jt(Le,d);at.position.set(N+(N<0?-.05:.05),.075,-.17+j*.068),t.add(at)}});const Q=new jt(new ge(.28,.11,.24),h);Q.position.set(.32,.085,-.84),Q.castShadow=!0,t.add(Q);const Ne=new jt(new ge(.24,.04,.16),u);Ne.position.set(.74,.05,-.62),t.add(Ne);const te=new ge(.045,.02,.022);[[-.45,-.25],[-.45,-.18],[-.45,-.11],[.52,-.45],[.52,-.38],[.58,-.45],[-.85,.22],[-.75,.22],[-.65,.22],[.58,.35],[.66,.35],[.74,.35]].forEach(([N,T])=>{const j=new jt(te,d);j.position.set(N,.04,T),t.add(j)}),t.rotation.set(.72,-.28,.08),t.position.y=1.25,o.add(t);const ee=[250,4805,16256,49374,42994,57005,48879],Ct={manualMode:!1,hexValue:4805,presetIdx:1,lastDisplayed:-1,lastInteractTime:-100},Me=N=>{const T=(N%65536+65536)%65536;if(T===Ct.lastDisplayed)return;Ct.lastDisplayed=T;const j=T.toString(16).toUpperCase().padStart(4,"0");mt.forEach((at,vt)=>{const ht=z_[j[vt]]||z_[0];at.forEach((Pt,wt)=>{Pt.material=ht[wt]?nt:D})})},Yt=()=>{let N=0;ot.forEach((T,j)=>{T.on&&(N|=1<<9-j)}),Ct.hexValue=N,Ct.manualMode=!0};return{root:o,interactiveMeshes:pt,handleInteract:(N,T)=>{const j=N==null?void 0:N.userData;if(j)if(Ct.manualMode=!0,Ct.lastInteractTime=T,j.vhdeType==="switch"){const at=ot[j.index];at.on=!at.on,at.lever.position.z=at.on?.715:.765,Yt()}else j.vhdeType==="dpad"&&(re[j.btnIndex].pressTime=T,j.action==="inc"?Ct.hexValue=Ct.hexValue+1&65535:j.action==="dec"?Ct.hexValue=Ct.hexValue-1&65535:j.action==="reset"?Ct.hexValue=0:j.action==="next"?(Ct.presetIdx=(Ct.presetIdx+1)%ee.length,Ct.hexValue=ee[Ct.presetIdx]):j.action==="prev"&&(Ct.presetIdx=(Ct.presetIdx-1+ee.length)%ee.length,Ct.hexValue=ee[Ct.presetIdx]))},setPose:(N,T)=>{const j=T-Ct.lastInteractTime;if(j<10)t.position.y+=(1.25-t.position.y)*.15;else{const at=Math.min(1,(j-10)/1.5),vt=1.25+Math.sin(T*.88)*.025*at;t.position.y+=(vt-t.position.y)*.15}if(t.rotation.y=-.28+N*.38,re.forEach(at=>{const vt=T-at.pressTime;at.cap.position.y=vt>=0&&vt<.16?.058:.072}),Ct.manualMode)Me(Ct.hexValue),k.forEach((at,vt)=>{const ht=Ct.hexValue>>9-vt&1;at.material.emissiveIntensity=ht?2:.12});else{const at=Math.floor(T*1.15+Math.abs(N)*8)%ee.length;Me(ee[at]),k.forEach((vt,ht)=>{const Pt=Math.sin(T*3.2-ht*.65);vt.material.emissiveIntensity=Pt>.35?1.85:.12})}}}}function jb(){const o=new ei,t=Gn(.18,.95,14476270),i=Gn(.1,.98,16054526),s=[],l=[],u=44;for(let h=0;h<u;h++){const d=.16+h*37%10*.025,m=new jt(new ge(d,d,d),h%3===0?i:t),p=Math.acos(1-2*(h+.5)/u),v=Math.PI*(1+Math.sqrt(5))*h,_=.5+h*19%10*.13,x=new $(Math.sin(p)*Math.cos(v),Math.sin(p)*Math.sin(v),Math.cos(p));m.castShadow=!0,m.userData={cubeIndex:h},o.add(m),s.push({mesh:m,dir:x,maxRadius:_,seed:h,draggedOffset:new $,isDragged:!1}),l.push(m)}return{root:o,cubes:s,interactiveMeshes:l,resetOffsets:()=>{s.forEach(h=>{h.draggedOffset.set(0,0,0),h.isDragged=!1})},setPose:(h,d,m=0)=>{const p=1-Math.pow(1-m,3),v=Math.max(.18,1-Math.abs(h)*.72)+p*.28;s.forEach(_=>{const{mesh:x,dir:M,maxRadius:E,seed:A,draggedOffset:y,isDragged:g}=_;g||(x.position.copy(M).multiplyScalar(E*v),x.position.y+=1.45,x.position.add(y),x.rotation.set(A*.45+h*1.8+p*.9,A*.72+h*1.4+p*.7,A*.28+p*.4))})}}}function Zb(o,t){const i=new ei,s=new jt(new Oc(.22,0),t);s.scale.set(1.35,.85,.85),s.position.y=.24,s.castShadow=!0,i.add(s);const l=new jt(new Oc(.14,0),t);if(l.position.set(.26,.38,0),l.castShadow=!0,i.add(l),o===0){const h=new Po(.04,.2,5),d=new jt(h,t);d.position.set(.24,.56,.06);const m=new jt(h,t);m.position.set(.24,.56,-.06),i.add(d,m)}else if(o===1){const h=new Po(.045,.12,4),d=new jt(h,t);d.position.set(.24,.52,.07);const m=new jt(h,t);m.position.set(.24,.52,-.07);const p=new jt(new Po(.055,.14,5),t);p.rotation.z=-Math.PI/2,p.position.set(.4,.36,0),i.add(d,m,p)}else{const h=new Nd(.05,8,8),d=new jt(h,t);d.position.set(.24,.5,.08);const m=new jt(h,t);m.position.set(.24,.5,-.08),i.add(d,m)}const u=new qa(.035,.028,.22,6);return[[.14,.11,.08],[.14,.11,-.08],[-.14,.11,.08],[-.14,.11,-.08]].forEach(([h,d,m])=>{const p=new jt(u,t);p.position.set(h,d,m),i.add(p)}),i}function Kb(){const o=new ei,t=Gn(.18,.94,14542063),i=Gn(.12,.97,15791354),s=[],l=4,u=.98;for(let b=0;b<l;b++){const z=Zb(b%3,b%2===0?t:i);z.traverse(W=>{W.isMesh&&(W.userData={animalIndex:b})}),o.add(z);const F=b*Math.PI*2/l+.35;s.push({animal:z,baseAngle:F,pos:new $(Math.cos(F)*u,0,Math.sin(F)*u),yaw:-F-Math.PI/2,stridePhase:b*1.2,jumpStart:-10,jumpHeight:.75,onPath:!1,pathDist:0})}const h=new jt(new Ld(4.15,4.2,72),new Uc({color:14213872,transparent:!0,opacity:.12,side:Ti}));h.rotation.x=-Math.PI/2,h.position.y=.012,o.add(h);const d=200,m=new Uint16Array((d-1)*6);for(let b=0;b<d-1;b++){const z=b*2,F=b*6;m[F]=z,m[F+1]=z+1,m[F+2]=z+2,m[F+3]=z+1,m[F+4]=z+3,m[F+5]=z+2}const p=new pi(m,1),v=(b,z,F,W)=>{const Z=new Float32Array(d*2*3),nt=new Ln,D=new pi(Z,3);nt.setAttribute("position",D),nt.setIndex(p),nt.setDrawRange(0,0);const V=new Uc({color:F,transparent:!0,opacity:W,side:Ti}),X=new jt(nt,V);return X.frustumCulled=!1,o.add(X),{positions:Z,geo:nt,posAttr:D,halfWidth:b,yPos:z}},_=v(.11,.022,13164799,.24),x=v(.04,.028,16777215,.95),M=[_,x],E=[],A=[];let y=0,g=!1,O=0;const U=new $,R=new $,q=(b,z)=>{const F=Math.hypot(b,z),W=4.2;return F>W&&F>1e-4?{x:b/F*W,z:z/F*W}:{x:b,z}},B=(b=!1)=>{const z=E.length,F=b&&z>=2&&z<d?z+1:z;if(F<2){M.forEach(Z=>Z.geo.setDrawRange(0,0));return}for(let Z=0;Z<F;Z++){const nt=E[Z%z],D=Z===0?b?E[z-1]:nt:E[Z-1],V=Z===F-1?b?E[1%z]:nt:E[(Z+1)%z];let X=V.x-D.x,gt=V.z-D.z;const mt=Math.hypot(X,gt);mt>1e-4?(X/=mt,gt/=mt):(X=1,gt=0);const P=-gt,K=X,_t=Z*6;for(let k=0;k<M.length;k++){const{positions:ot,halfWidth:pt,yPos:ft}=M[k];ot[_t]=nt.x-P*pt,ot[_t+1]=ft,ot[_t+2]=nt.z-K*pt,ot[_t+3]=nt.x+P*pt,ot[_t+4]=ft,ot[_t+5]=nt.z+K*pt}}const W=(F-1)*6;M.forEach(Z=>{Z.posAttr.needsUpdate=!0,Z.geo.setDrawRange(0,W)})},I=(b,z,F)=>{const W=E.length;if(W<2||y<=1e-4){z.set(0,0,0),F.set(1,0,0);return}let Z=(b%y+y)%y;for(let nt=0;nt<W;nt++){const D=A[nt],V=A[nt+1];if(Z<=V||nt===W-1){const X=E[nt],gt=E[(nt+1)%W],mt=V-D,P=mt>1e-4?Math.max(0,Math.min(1,(Z-D)/mt)):0;z.set(X.x+(gt.x-X.x)*P,0,X.z+(gt.z-X.z)*P);const K=gt.x-X.x,_t=gt.z-X.z,k=Math.hypot(K,_t);k>1e-4?F.set(K/k,0,_t/k):F.set(1,0,0);return}}},H=()=>{E.length=0,A.length=0,y=0,g=!1,s.forEach(b=>{b.onPath=!1,b.pathDist=0}),M.forEach(b=>b.geo.setDrawRange(0,0))},C=(b,z=-1)=>{s.forEach((F,W)=>{F.jumpStart=b+(W===z?0:W*.07),F.jumpHeight=W===z?1.25:.72})};return{root:o,beginPath:(b,z)=>{E.length=0,A.length=0,y=0,g=!1,E.push(q(b,z)),B(!1)},extendPath:(b,z)=>{if(E.length===0||E.length>=d-1)return;const F=q(b,z),W=E[E.length-1];Math.hypot(F.x-W.x,F.z-W.z)>=.08&&(E.push(F),B(!1))},finishPath:(b,z=-1)=>{const F=E.length;if(F<4){H(),C(b,z);return}A.length=0,A.push(0);let W=0;for(let Z=0;Z<F;Z++){const nt=E[Z],D=E[(Z+1)%F];W+=Math.hypot(D.x-nt.x,D.z-nt.z),A.push(W)}if(W<=.1){H(),C(b,z);return}y=W,s.forEach(Z=>{Z.onPath=!1,Z.pathDist=0}),g=!0,B(!0)},clearPath:H,triggerJump:C,setPose:(b,z)=>{const F=Math.min(.05,Math.max(.001,z-O));O=z;const W=g&&Math.abs(b)<.35,Z=b*2.4+z*.275,nt=(D,V,X)=>{let gt=V-D.yaw;for(;gt>Math.PI;)gt-=Math.PI*2;for(;gt<-Math.PI;)gt+=Math.PI*2;D.yaw+=gt*Math.min(1,F*X)};s.forEach((D,V)=>{let X=0;if(W)if(D.onPath){D.pathDist+=1.65*F,I(D.pathDist,U,R);const k=Math.min(1,F*14),ot=D.pos.x,pt=D.pos.z;D.pos.x+=(U.x-D.pos.x)*k,D.pos.z+=(U.z-D.pos.z)*k,X=Math.hypot(D.pos.x-ot,D.pos.z-pt)/F,nt(D,Math.atan2(-R.z,R.x),12)}else if(V===0||s[V-1].onPath&&s[V-1].pathDist>=.78){const k=E[0],ot=k.x-D.pos.x,pt=k.z-D.pos.z,ft=Math.hypot(ot,pt);if(ft<=.16)D.onPath=!0,D.pathDist=0,I(0,U,R),D.pos.copy(U),nt(D,Math.atan2(-R.z,R.x),12);else{const Rt=Math.min(ft,2.35*F);D.pos.x+=ot/ft*Rt,D.pos.z+=pt/ft*Rt,X=2.35,nt(D,Math.atan2(-pt,ot),10)}}else{const k=s[V-1].pos,ot=.78,pt=k.x-D.pos.x,ft=k.z-D.pos.z,At=Math.hypot(pt,ft);if(At>ot&&At>1e-4){const Bt=2.2*Math.min(1.2,(At-ot)*2.2),re=Math.min(At-ot,Bt*F);D.pos.x+=pt/At*re,D.pos.z+=ft/At*re,X=Bt,nt(D,Math.atan2(-ft,pt),10)}}else{const k=D.baseAngle+Z,ot=Math.cos(k)*u,pt=Math.sin(k)*u,ft=ot-D.pos.x,At=pt-D.pos.z,Rt=Math.min(1,F*4.5);D.pos.x+=ft*Rt,D.pos.z+=At*Rt,nt(D,-k-Math.PI/2,6)}D.stridePhase+=X*F*4.2;const gt=W&&X>.05?Math.abs(Math.sin(D.stridePhase))*.085:0;let mt=0,P=0;const K=z-D.jumpStart,_t=.62;if(K>=0&&K<_t){const k=K/_t;mt=Math.sin(k*Math.PI)*D.jumpHeight,P=Math.sin(k*Math.PI*2)*.28}D.animal.position.set(D.pos.x,gt+mt,D.pos.z),D.animal.rotation.set(0,D.yaw,P)})}}}const P_=[{center:.22,targetX:2.15,enterFrom:14},{center:.38,targetX:-2.15,enterFrom:-14},{center:.54,targetX:2.15,enterFrom:14},{center:.7,targetX:-2.15,enterFrom:-14}];function Qb({scrollProgress:o}){const t=Tn.useRef(null),i=Tn.useRef(o),s=Tn.useRef(null);return i.current=o,Tn.useEffect(()=>{s.current&&s.current()},[o]),Tn.useEffect(()=>{const l=t.current;if(!l)return;const u=window.innerWidth,h=window.innerHeight,d=new zb;d.background=new ye(395017),d.fog=new Dd(395017,.05);const m=new ti(40,u/h,.1,100);let p=u<900;const v=pt=>{p=pt<900,p?(m.position.set(0,2.4,10.2),m.lookAt(0,.2,0)):(m.position.set(0,2.35,7.6),m.lookAt(0,1.05,0))};v(u);const _=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,x=new Ob({antialias:!p,alpha:!1,stencil:!1,powerPreference:"high-performance"});x.setSize(u,h),x.setPixelRatio(_?1:Math.min(window.devicePixelRatio,p?1.25:1.5)),x.shadowMap.enabled=!p,x.shadowMap.type=xd,x.toneMapping=_?fa:H_,x.toneMappingExposure=1.25,l.appendChild(x.domElement);const M=new Io({color:724242,metalness:.75,roughness:.34}),E=new jt(new ko(60,40),M);E.rotation.x=-Math.PI/2,E.position.y=0,E.receiveShadow=!0,d.add(E);const A=new Wb(40,48,2830909,1382689);A.position.y=.004,A.material.opacity=.3,A.material.transparent=!0,d.add(A);const y=new Fb(16777215,95,24,Math.PI/6.2,.55,1.4);y.position.set(0,8,3.4),y.castShadow=!0,y.shadow.mapSize.set(512,512),d.add(y,y.target);const g=new Gb(10467547,1.75);g.position.set(-5,4,-5);const O=new Vb(14213872,.38);d.add(g,O);const U=[qb(),Yb(),jb(),Kb()];U.forEach(pt=>d.add(pt.root));let R=null,q=null,B=-1;const I=new kb,H=new Xb,C=new Se,b=new la,z=new la(new $(0,1,0),0),F=new $,W=new $,Z=new $,nt=new $;let D=null,V=!1,X=-1;const gt=()=>{R=null;const pt=i.current,ft=I.getElapsedTime();let At=0,Rt=0,Bt=!1,re=-1;const ie=.085;U.forEach((Ne,te)=>{const ee=P_[te],Ct=pt-ee.center,Me=Math.abs(Ct);if(Me>ie*1.35){Ne.root.visible=!1,te===2?(q=null,Ne.resetOffsets()):te===3&&Ne.clearPath();return}Bt=!0,Ne.root.visible=!0;const Yt=Ct/ie,N=Math.sign(Yt)*Math.pow(Math.abs(Yt),2.1),T=p?0:ee.targetX,j=T+N*(ee.enterFrom-T)*-1;Ne.root.position.x=j,Ne.root.position.y=p&&te===3?.85:0,Ne.root.position.z=-Math.abs(N)*1.8,Ne.root.scale.setScalar(p&&te===3?.78:1);const at=Math.max(-1,Math.min(0,Yt*1.35));let vt=0;te===2&&(q===null&&(q=ft),vt=Math.min(1,(ft-q)/10)),Ne.setPose(at,ft,vt);const ht=Math.max(0,1-Me/ie);ht>Rt&&(Rt=ht,At=j,re=te)}),B=Rt>.35?re:-1;const Le=At-y.position.x;y.position.x+=Le*.14;let Q=0;B===0&&U[0].getFocusWorldPos&&(U[0].getFocusWorldPos(Z),Q=Z.z),y.target.position.x=y.position.x,y.target.position.y=1,y.target.position.z+=(Q-y.target.position.z)*.16,y.intensity=18+Rt*82,x.render(d,m),(Bt||Math.abs(Le)>.002)&&(R=requestAnimationFrame(gt))},mt=()=>{R===null&&(R=requestAnimationFrame(gt))};s.current=mt,mt();const P=pt=>{const ft=x.domElement.getBoundingClientRect();C.x=(pt.clientX-ft.left)/ft.width*2-1,C.y=-((pt.clientY-ft.top)/ft.height)*2+1},K=pt=>{var At,Rt;if(B===-1)return;const ft=I.getElapsedTime();if(P(pt),B===0){H.setFromCamera(C,m);const Bt=H.intersectObject(U[0].root,!0);if(Bt.length>0){const re=Bt[0],ie=((At=re.object.userData)==null?void 0:At.part)||"torso";Z.copy(re.point),U[0].root.worldToLocal(Z),U[0].triggerRagdoll(ft,ie,Z.x),mt()}}else if(B===1){H.setFromCamera(C,m);const Bt=H.intersectObjects(U[1].interactiveMeshes,!1);Bt.length>0&&(U[1].handleInteract(Bt[0].object,ft),mt())}else if(B===2){H.setFromCamera(C,m);const Bt=H.intersectObjects(U[2].interactiveMeshes,!1);if(Bt.length>0){const re=Bt[0].object,ie=re.userData.cubeIndex;D=U[2].cubes[ie],D.isDragged=!0,re.getWorldPosition(Z),m.getWorldDirection(W),b.setFromNormalAndCoplanarPoint(W.negate(),Z),x.domElement.style.cursor="grabbing",x.domElement.style.touchAction="none",mt()}}else if(B===3){H.setFromCamera(C,m);const Bt=H.intersectObject(U[3].root,!0);X=Bt.length>0&&((Rt=Bt[0].object.userData)==null?void 0:Rt.animalIndex)!==void 0?Bt[0].object.userData.animalIndex:-1,z.constant=p?-.85:0,z.constant=p?-.85:0,H.ray.intersectPlane(z,F)&&(U[3].root.worldToLocal(F),V=!0,U[3].beginPath(F.x,F.z),x.domElement.style.cursor="crosshair",x.domElement.style.touchAction="none",mt())}},_t=pt=>{D?(P(pt),H.setFromCamera(C,m),H.ray.intersectPlane(b,F)&&(U[2].root.worldToLocal(F),D.mesh.position.copy(F),D.mesh.rotation.x+=.06,D.mesh.rotation.y+=.08,mt())):V&&B===3&&(P(pt),H.setFromCamera(C,m),z.constant=p?-.85:0,z.constant=p?-.85:0,H.ray.intersectPlane(z,F)&&(U[3].root.worldToLocal(F),U[3].extendPath(F.x,F.z),mt()))},k=()=>{if(x.domElement.style.touchAction="pan-y",V&&(V=!1,U[3].finishPath(I.getElapsedTime(),X),X=-1,x.domElement.style.cursor="pointer",mt()),!D)return;const pt=P_[2],ft=(i.current-pt.center)/.085,At=Math.max(-1,Math.min(0,ft*1.35)),Rt=q===null?0:Math.min(1,(I.getElapsedTime()-q)/10),Bt=1-Math.pow(1-Rt,3),re=Math.max(.18,1-Math.abs(At)*.72)+Bt*.28;nt.copy(D.dir).multiplyScalar(D.maxRadius*re),nt.y+=1.45,D.draggedOffset.copy(D.mesh.position).sub(nt),D.isDragged=!1,D=null,x.domElement.style.cursor="pointer"};x.domElement.style.cursor="pointer",x.domElement.addEventListener("pointerdown",K),window.addEventListener("pointermove",_t),window.addEventListener("pointerup",k);const ot=()=>{const pt=window.innerWidth,ft=window.innerHeight;m.aspect=pt/ft,m.updateProjectionMatrix(),v(pt),x.setPixelRatio(_?1:Math.min(window.devicePixelRatio,p?1.25:1.5)),x.shadowMap.enabled=!p,x.setSize(pt,ft),mt()};return window.addEventListener("resize",ot),()=>{R!==null&&cancelAnimationFrame(R),s.current=null,x.domElement.removeEventListener("pointerdown",K),window.removeEventListener("pointermove",_t),window.removeEventListener("pointerup",k),window.removeEventListener("resize",ot),x.dispose(),x.domElement.parentNode===l&&l.removeChild(x.domElement)}},[]),Ht.jsx("div",{ref:t,className:"stage-canvas-layer","aria-hidden":"true"})}const Jb=[{id:"neurocraft",center:.22,side:"left",title:"NeuroCraft: Autonomous Minecraft Agent",date:"Nov 2026",tech:["TypeScript","Node.js","Python","PyTorch"],link:"https://github.com/Hakob3215/NeuroCraft",linkLabel:"View on GitHub",hint:"Interactive · Click the figure to test ragdoll physics",description:["Built an autonomous Minecraft agent pairing a small language model (SLM) for task planning with a PyTorch neural network for real-time 20 Hz motor and camera control.","Implemented UDP LAN discovery, a deterministic reflex loop for combat and hazards, and a sandboxed tool runner that dynamically generates and loads new skills at runtime."]},{id:"vhde",center:.38,side:"right",title:"Virtual Hardware Diagnostic Engine",date:"Aug 2026",tech:["C","Python","I2C/SPI Protocols","POSIX"],hint:"Interactive · Click the D-pad buttons or slide switches to control the 7-segment display",description:["Built a C hardware emulator simulating a 32-bit register map with bitwise masking, status flags, and volatile memory registers to emulate I2C/SPI peripheral devices.","Implemented a packed binary telemetry protocol using structs, CRC checksum validation, and an O(1) circular ring buffer for real-time error logging.","Wrote a Python test harness and CLI tool to run automated sensor calibration sweeps, inject register faults, and verify bus integrity."]},{id:"voxel",center:.54,side:"left",title:"Voxel Destruction Simulator",date:"Sep 2025 – Dec 2025",tech:["JavaScript","Three.js","WebGL"],link:"https://hakob3215.github.io/DestructionSimulator/",linkLabel:"Launch Live Demo",hint:"Interactive · Click and drag individual voxels in 3D",description:["Built a custom web physics engine simulating rigid body dynamics, gravity, and radial impulses to model real-time structural collapse without external libraries.","Achieved 60 FPS rendering of 10,000+ voxels via Geometry Instancing and a dynamic state-swapping algorithm converting static geometry to interactive debris upon impact.","Optimized collision detection to O(1) using a spatial hashing system with coordinate-mapped lookups during high-density explosion events."]},{id:"loopzoo",center:.7,side:"right",title:"LoopZoo",date:"Apr 2025 – Jun 2025",tech:["Node.js","React","Express","MongoDB","Socket.IO"],link:"https://loopzoo.net",linkLabel:"Visit Live Deployment",hint:"Interactive · Click & drag on the floor to draw a path for the animals to follow",description:["Built a real-time multiplayer platform achieving sub-100ms sync latency using Node.js, Socket.IO, and WebRTC peer-to-peer streaming.","Developed P2P Video and Audio Streaming capabilities, optimizing signaling pathways for low-latency communication between concurrent players.","Deployed a room-based matchmaking system on Google App Engine (GCP) with MongoDB state management and Express REST APIs."]}],ra=[0,.22,.38,.54,.7,.91];function I_(o,t,i=.085){const s=o-t,l=Math.abs(s),u=Math.max(0,Math.min(1,1-Math.pow(l/i,2.2))),h=Math.max(-1,Math.min(1,s/i));return{opacity:u,norm:h}}function $b(){const[o,t]=Tn.useState(0),i=Tn.useRef(0);i.current=o;const s=Tn.useRef(0),l=Tn.useRef(null),u=Tn.useRef(!1),h=Tn.useRef(null),d=Tn.useCallback(()=>{l.current!==null&&(cancelAnimationFrame(l.current),l.current=null),u.current=!1},[]),m=Tn.useCallback((y,g=2e3)=>{d(),h.current&&(clearTimeout(h.current),h.current=null);const O=document.documentElement.scrollHeight-window.innerHeight;if(O<=0){const C=i.current,b=y-C;if(Math.abs(b)<.002)return;u.current=!0;const z=performance.now(),F=Z=>Z<.5?4*Z*Z*Z:1-Math.pow(-2*Z+2,3)/2,W=Z=>{const nt=Math.min(1,(Z-z)/g);t(C+b*F(nt)),nt<1?l.current=requestAnimationFrame(W):(l.current=null,u.current=!1)};l.current=requestAnimationFrame(W);return}const U=window.scrollY,q=y*O-U;if(Math.abs(q)<2)return;u.current=!0;const B=performance.now(),I=C=>C<.5?4*C*C*C:1-Math.pow(-2*C+2,3)/2,H=C=>{const b=C-B,z=Math.min(1,b/g);window.scrollTo(0,U+q*I(z)),z<1?l.current=requestAnimationFrame(H):(l.current=null,setTimeout(()=>{u.current=!1},80))};l.current=requestAnimationFrame(H)},[d]);Tn.useEffect(()=>{let y=null;const g=()=>{y===null&&(y=requestAnimationFrame(()=>{y=null;const U=document.documentElement.scrollHeight-window.innerHeight;if(U<=0)return;const R=Math.max(0,Math.min(1,window.scrollY/U));t(R),u.current||(h.current&&clearTimeout(h.current),h.current=setTimeout(()=>{const q=ra.reduce((B,I)=>Math.abs(R-I)<Math.abs(R-B)?I:B,ra[0]);Math.abs(R-q)>.004&&Math.abs(R-q)<.09&&m(q,480)},180))}))},O=()=>{u.current&&d()};return g(),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",g),window.addEventListener("wheel",O,{passive:!0}),window.addEventListener("touchstart",O,{passive:!0}),()=>{window.removeEventListener("scroll",g),window.removeEventListener("resize",g),window.removeEventListener("wheel",O),window.removeEventListener("touchstart",O),h.current&&clearTimeout(h.current),d()}},[d,m]);const p=ra.reduce((y,g,O)=>Math.abs(o-g)<Math.abs(o-ra[y])?O:y,0);u.current||(s.current=p);const v=Tn.useCallback(y=>{const g=Math.max(0,Math.min(ra.length-1,s.current+y));s.current=g,m(ra[g],1600)},[m]);Tn.useEffect(()=>{const y=g=>{g.key==="ArrowDown"||g.key==="PageDown"?(g.preventDefault(),v(1)):(g.key==="ArrowUp"||g.key==="PageUp")&&(g.preventDefault(),v(-1))};return window.addEventListener("keydown",y),()=>window.removeEventListener("keydown",y)},[v]);const _=Math.max(0,Math.min(1,1-o/.12)),x=-o*220,M=I_(o,.91,.13),E=o>=.91?1:M.opacity,A=o>=.91?0:M.norm*-40;return Ht.jsxs("div",{className:"App",children:[Ht.jsx(Oy,{onNavigate:m,currentSceneIndex:p,totalScenes:ra.length,onPrev:()=>v(-1),onNext:()=>v(1)}),Ht.jsx("div",{className:"scroll-track",children:Ht.jsxs("div",{className:"stage-viewport",children:[Ht.jsx(Qb,{scrollProgress:o}),Ht.jsxs("div",{className:"stage-overlay stage-hero",style:{opacity:_,transform:`translateY(${x}px)`,pointerEvents:_>.2?"auto":"none"},children:[Ht.jsx("h1",{className:"hero-title chrome-text",children:"Hakob Atajyan"}),Ht.jsx("p",{className:"hero-subtitle",children:"UCLA M.S. & B.S. Computer Science (GPA 3.88) · Graduate Teaching Assistant for CS M152A Digital Design Lab"}),Ht.jsxs("div",{className:"hero-actions",children:[Ht.jsx("button",{type:"button",className:"btn-silver",onClick:()=>m(.22),children:"Enter Stage ↓"}),Ht.jsx("a",{href:B_,target:"_blank",rel:"noopener noreferrer",className:"btn-glass",children:"Resume (PDF)"}),Ht.jsx("a",{href:"https://github.com/Hakob3215",target:"_blank",rel:"noopener noreferrer",className:"btn-glass",children:"GitHub"}),Ht.jsx("a",{href:"https://www.linkedin.com/in/hakob-atajyan",target:"_blank",rel:"noopener noreferrer",className:"btn-glass",children:"LinkedIn"})]}),Ht.jsx("div",{className:"scroll-hint",children:"Scroll to explore"})]}),Jb.map(y=>{const{opacity:g,norm:O}=I_(o,y.center),U=y.side==="left"?-1:1,R=O*U*-60;return Ht.jsxs("div",{className:`stage-overlay stage-project stage-project--${y.side}`,style:{opacity:g,transform:`translateX(${R}px)`,pointerEvents:g>.25?"auto":"none"},children:[Ht.jsx("span",{className:"project-date",children:y.date}),Ht.jsx("h2",{className:"project-title chrome-text",children:y.title}),Ht.jsx("div",{className:"project-tech-pills",children:y.tech.map(q=>Ht.jsx("span",{className:"tech-pill",children:q},q))}),Ht.jsx("ul",{className:"project-bullets",children:y.description.map((q,B)=>Ht.jsx("li",{children:q},B))}),y.link&&Ht.jsxs("a",{href:y.link,target:"_blank",rel:"noopener noreferrer",className:"project-link",children:[y.linkLabel," →"]}),y.hint&&Ht.jsx("p",{className:"interaction-hint",children:y.hint})]},y.id)}),Ht.jsx("div",{className:"stage-overlay stage-info",style:{opacity:E,transform:`translateY(${A}px)`,pointerEvents:E>.25?"auto":"none"},children:Ht.jsxs("div",{className:"stage-info-grid",children:[Ht.jsxs("div",{className:"stage-info-col",children:[Ht.jsx("div",{className:"section-eyebrow",children:"Education"}),Ht.jsx("h3",{className:"chrome-subtle",children:"UCLA"}),Ht.jsx("p",{className:"info-muted",style:{marginBottom:"6px"},children:"Los Angeles, CA · Computer Science"}),Ht.jsx("p",{className:"info-line",children:"M.S. Computer Science · Expected Jun 2028"}),Ht.jsx("p",{className:"info-line",children:"B.S. Computer Science · Jun 2026"}),Ht.jsx("p",{className:"info-muted",children:"GPA 3.88 · Dean’s List (5x)"})]}),Ht.jsxs("div",{className:"stage-info-col",children:[Ht.jsx("div",{className:"section-eyebrow",children:"Experience"}),Ht.jsx("h3",{className:"chrome-subtle",children:"Graduate Teaching Assistant"}),Ht.jsx("p",{className:"info-line",children:"UCLA CS M152A (Digital Design Lab) · Sep 2026 – Present"}),Ht.jsx("p",{className:"info-muted",children:"Verilog HDL, RTL simulation, Artix-7 FPGA synthesis in Vivado"}),Ht.jsx("p",{className:"info-line",style:{marginTop:"10px"},children:"ANS Construction · Expense Management (2023)"}),Ht.jsx("p",{className:"info-muted",children:"Automated PDF invoice extraction and cost tracking using Python & Pandas"})]}),Ht.jsxs("div",{className:"stage-info-col",children:[Ht.jsx("div",{className:"section-eyebrow",children:"Technical Skills"}),Ht.jsx("div",{className:"pill-wrap",children:["C/C++","Python","Verilog","TypeScript","PyTorch","Three.js","WebGL","React","Node.js","Xilinx Vivado","Linux","GCP"].map(y=>Ht.jsx("span",{className:"tech-pill",children:y},y))}),Ht.jsxs("div",{className:"footer-links",style:{marginTop:"18px"},children:[Ht.jsx("a",{href:"mailto:hakobatajyan@gmail.com",children:"hakobatajyan@gmail.com"}),Ht.jsx("a",{href:"https://github.com/Hakob3215",target:"_blank",rel:"noopener noreferrer",children:"GitHub"}),Ht.jsx("a",{href:"https://www.linkedin.com/in/hakob-atajyan",target:"_blank",rel:"noopener noreferrer",children:"LinkedIn"})]})]})]})}),Ht.jsxs("div",{className:"stage-controls",children:[Ht.jsx("button",{type:"button",className:"stage-nav-btn",disabled:p===0,onClick:()=>v(-1),children:"← Prev"}),Ht.jsx("span",{className:"stage-dots","aria-hidden":"true",children:ra.map((y,g)=>Ht.jsx("button",{type:"button",className:`stage-dot ${g===p?"is-active":""}`,onClick:()=>{s.current=g,m(y)}},y))}),Ht.jsx("button",{type:"button",className:"stage-nav-btn",disabled:p===ra.length-1,onClick:()=>v(1),children:"Next →"})]}),Ht.jsx("button",{type:"button",className:`back-to-top-btn ${o>.1?"is-visible":""}`,onClick:()=>m(0,1400),"aria-label":"Back to top",children:"↑ Top"})]})})]})}Ly.createRoot(document.getElementById("root")).render(Ht.jsx(Tn.StrictMode,{children:Ht.jsx($b,{})}));
