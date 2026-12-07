(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&s(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function s(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var jf={exports:{}},Ro={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yg;function by(){if(yg)return Ro;yg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:s,key:h,ref:l!==void 0?l:null,props:c}}return Ro.Fragment=t,Ro.jsx=i,Ro.jsxs=i,Ro}var Sg;function Ty(){return Sg||(Sg=1,jf.exports=by()),jf.exports}var Dt=Ty(),Zf={exports:{}},oe={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mg;function Ay(){if(Mg)return oe;Mg=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),y=Symbol.iterator;function x(B){return B===null||typeof B!="object"?null:(B=y&&B[y]||B["@@iterator"],typeof B=="function"?B:null)}var E={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},T=Object.assign,M={};function g(B,Q,ht){this.props=B,this.context=Q,this.refs=M,this.updater=ht||E}g.prototype.isReactComponent={},g.prototype.setState=function(B,Q){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,Q,"setState")},g.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function R(){}R.prototype=g.prototype;function D(B,Q,ht){this.props=B,this.context=Q,this.refs=M,this.updater=ht||E}var w=D.prototype=new R;w.constructor=D,T(w,g.prototype),w.isPureReactComponent=!0;var V=Array.isArray;function P(){}var I={H:null,A:null,T:null,S:null},X=Object.prototype.hasOwnProperty;function C(B,Q,ht){var W=ht.ref;return{$$typeof:o,type:B,key:Q,ref:W!==void 0?W:null,props:ht}}function b(B,Q){return C(B.type,Q,B.props)}function N(B){return typeof B=="object"&&B!==null&&B.$$typeof===o}function H(B){var Q={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(ht){return Q[ht]})}var G=/\/+/g;function j(B,Q){return typeof B=="object"&&B!==null&&B.key!=null?H(""+B.key):Q.toString(36)}function J(B){switch(B.status){case"fulfilled":return B.value;case"rejected":throw B.reason;default:switch(typeof B.status=="string"?B.then(P,P):(B.status="pending",B.then(function(Q){B.status==="pending"&&(B.status="fulfilled",B.value=Q)},function(Q){B.status==="pending"&&(B.status="rejected",B.reason=Q)})),B.status){case"fulfilled":return B.value;case"rejected":throw B.reason}}throw B}function z(B,Q,ht,W,at){var gt=typeof B;(gt==="undefined"||gt==="boolean")&&(B=null);var vt=!1;if(B===null)vt=!0;else switch(gt){case"bigint":case"string":case"number":vt=!0;break;case"object":switch(B.$$typeof){case o:case t:vt=!0;break;case v:return vt=B._init,z(vt(B._payload),Q,ht,W,at)}}if(vt)return at=at(B),vt=W===""?"."+j(B,0):W,V(at)?(ht="",vt!=null&&(ht=vt.replace(G,"$&/")+"/"),z(at,Q,ht,"",function(Xt){return Xt})):at!=null&&(N(at)&&(at=b(at,ht+(at.key==null||B&&B.key===at.key?"":(""+at.key).replace(G,"$&/")+"/")+vt)),Q.push(at)),1;vt=0;var Rt=W===""?".":W+":";if(V(B))for(var bt=0;bt<B.length;bt++)W=B[bt],gt=Rt+j(W,bt),vt+=z(W,Q,ht,gt,at);else if(bt=x(B),typeof bt=="function")for(B=bt.call(B),bt=0;!(W=B.next()).done;)W=W.value,gt=Rt+j(W,bt++),vt+=z(W,Q,ht,gt,at);else if(gt==="object"){if(typeof B.then=="function")return z(J(B),Q,ht,W,at);throw Q=String(B),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return vt}function F(B,Q,ht){if(B==null)return B;var W=[],at=0;return z(B,W,"","",function(gt){return Q.call(ht,gt,at++)}),W}function k(B){if(B._status===-1){var Q=B._result;Q=Q(),Q.then(function(ht){(B._status===0||B._status===-1)&&(B._status=1,B._result=ht)},function(ht){(B._status===0||B._status===-1)&&(B._status=2,B._result=ht)}),B._status===-1&&(B._status=0,B._result=Q)}if(B._status===1)return B._result.default;throw B._result}var ut=typeof reportError=="function"?reportError:function(B){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof B=="object"&&B!==null&&typeof B.message=="string"?String(B.message):String(B),error:B});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",B);return}console.error(B)},pt={map:F,forEach:function(B,Q,ht){F(B,function(){Q.apply(this,arguments)},ht)},count:function(B){var Q=0;return F(B,function(){Q++}),Q},toArray:function(B){return F(B,function(Q){return Q})||[]},only:function(B){if(!N(B))throw Error("React.Children.only expected to receive a single React element child.");return B}};return oe.Activity=_,oe.Children=pt,oe.Component=g,oe.Fragment=i,oe.Profiler=l,oe.PureComponent=D,oe.StrictMode=s,oe.Suspense=p,oe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I,oe.__COMPILER_RUNTIME={__proto__:null,c:function(B){return I.H.useMemoCache(B)}},oe.cache=function(B){return function(){return B.apply(null,arguments)}},oe.cacheSignal=function(){return null},oe.cloneElement=function(B,Q,ht){if(B==null)throw Error("The argument must be a React element, but you passed "+B+".");var W=T({},B.props),at=B.key;if(Q!=null)for(gt in Q.key!==void 0&&(at=""+Q.key),Q)!X.call(Q,gt)||gt==="key"||gt==="__self"||gt==="__source"||gt==="ref"&&Q.ref===void 0||(W[gt]=Q[gt]);var gt=arguments.length-2;if(gt===1)W.children=ht;else if(1<gt){for(var vt=Array(gt),Rt=0;Rt<gt;Rt++)vt[Rt]=arguments[Rt+2];W.children=vt}return C(B.type,at,W)},oe.createContext=function(B){return B={$$typeof:h,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null},B.Provider=B,B.Consumer={$$typeof:c,_context:B},B},oe.createElement=function(B,Q,ht){var W,at={},gt=null;if(Q!=null)for(W in Q.key!==void 0&&(gt=""+Q.key),Q)X.call(Q,W)&&W!=="key"&&W!=="__self"&&W!=="__source"&&(at[W]=Q[W]);var vt=arguments.length-2;if(vt===1)at.children=ht;else if(1<vt){for(var Rt=Array(vt),bt=0;bt<vt;bt++)Rt[bt]=arguments[bt+2];at.children=Rt}if(B&&B.defaultProps)for(W in vt=B.defaultProps,vt)at[W]===void 0&&(at[W]=vt[W]);return C(B,gt,at)},oe.createRef=function(){return{current:null}},oe.forwardRef=function(B){return{$$typeof:d,render:B}},oe.isValidElement=N,oe.lazy=function(B){return{$$typeof:v,_payload:{_status:-1,_result:B},_init:k}},oe.memo=function(B,Q){return{$$typeof:m,type:B,compare:Q===void 0?null:Q}},oe.startTransition=function(B){var Q=I.T,ht={};I.T=ht;try{var W=B(),at=I.S;at!==null&&at(ht,W),typeof W=="object"&&W!==null&&typeof W.then=="function"&&W.then(P,ut)}catch(gt){ut(gt)}finally{Q!==null&&ht.types!==null&&(Q.types=ht.types),I.T=Q}},oe.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()},oe.use=function(B){return I.H.use(B)},oe.useActionState=function(B,Q,ht){return I.H.useActionState(B,Q,ht)},oe.useCallback=function(B,Q){return I.H.useCallback(B,Q)},oe.useContext=function(B){return I.H.useContext(B)},oe.useDebugValue=function(){},oe.useDeferredValue=function(B,Q){return I.H.useDeferredValue(B,Q)},oe.useEffect=function(B,Q){return I.H.useEffect(B,Q)},oe.useEffectEvent=function(B){return I.H.useEffectEvent(B)},oe.useId=function(){return I.H.useId()},oe.useImperativeHandle=function(B,Q,ht){return I.H.useImperativeHandle(B,Q,ht)},oe.useInsertionEffect=function(B,Q){return I.H.useInsertionEffect(B,Q)},oe.useLayoutEffect=function(B,Q){return I.H.useLayoutEffect(B,Q)},oe.useMemo=function(B,Q){return I.H.useMemo(B,Q)},oe.useOptimistic=function(B,Q){return I.H.useOptimistic(B,Q)},oe.useReducer=function(B,Q,ht){return I.H.useReducer(B,Q,ht)},oe.useRef=function(B){return I.H.useRef(B)},oe.useState=function(B){return I.H.useState(B)},oe.useSyncExternalStore=function(B,Q,ht){return I.H.useSyncExternalStore(B,Q,ht)},oe.useTransition=function(){return I.H.useTransition()},oe.version="19.2.0",oe}var Eg;function yd(){return Eg||(Eg=1,Zf.exports=Ay()),Zf.exports}var Ke=yd(),Kf={exports:{}},Co={},Qf={exports:{}},Jf={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bg;function wy(){return bg||(bg=1,(function(o){function t(z,F){var k=z.length;z.push(F);t:for(;0<k;){var ut=k-1>>>1,pt=z[ut];if(0<l(pt,F))z[ut]=F,z[k]=pt,k=ut;else break t}}function i(z){return z.length===0?null:z[0]}function s(z){if(z.length===0)return null;var F=z[0],k=z.pop();if(k!==F){z[0]=k;t:for(var ut=0,pt=z.length,B=pt>>>1;ut<B;){var Q=2*(ut+1)-1,ht=z[Q],W=Q+1,at=z[W];if(0>l(ht,k))W<pt&&0>l(at,ht)?(z[ut]=at,z[W]=k,ut=W):(z[ut]=ht,z[Q]=k,ut=Q);else if(W<pt&&0>l(at,k))z[ut]=at,z[W]=k,ut=W;else break t}}return F}function l(z,F){var k=z.sortIndex-F.sortIndex;return k!==0?k:z.id-F.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,_=null,y=3,x=!1,E=!1,T=!1,M=!1,g=typeof setTimeout=="function"?setTimeout:null,R=typeof clearTimeout=="function"?clearTimeout:null,D=typeof setImmediate<"u"?setImmediate:null;function w(z){for(var F=i(m);F!==null;){if(F.callback===null)s(m);else if(F.startTime<=z)s(m),F.sortIndex=F.expirationTime,t(p,F);else break;F=i(m)}}function V(z){if(T=!1,w(z),!E)if(i(p)!==null)E=!0,P||(P=!0,H());else{var F=i(m);F!==null&&J(V,F.startTime-z)}}var P=!1,I=-1,X=5,C=-1;function b(){return M?!0:!(o.unstable_now()-C<X)}function N(){if(M=!1,P){var z=o.unstable_now();C=z;var F=!0;try{t:{E=!1,T&&(T=!1,R(I),I=-1),x=!0;var k=y;try{e:{for(w(z),_=i(p);_!==null&&!(_.expirationTime>z&&b());){var ut=_.callback;if(typeof ut=="function"){_.callback=null,y=_.priorityLevel;var pt=ut(_.expirationTime<=z);if(z=o.unstable_now(),typeof pt=="function"){_.callback=pt,w(z),F=!0;break e}_===i(p)&&s(p),w(z)}else s(p);_=i(p)}if(_!==null)F=!0;else{var B=i(m);B!==null&&J(V,B.startTime-z),F=!1}}break t}finally{_=null,y=k,x=!1}F=void 0}}finally{F?H():P=!1}}}var H;if(typeof D=="function")H=function(){D(N)};else if(typeof MessageChannel<"u"){var G=new MessageChannel,j=G.port2;G.port1.onmessage=N,H=function(){j.postMessage(null)}}else H=function(){g(N,0)};function J(z,F){I=g(function(){z(o.unstable_now())},F)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(z){z.callback=null},o.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<z?Math.floor(1e3/z):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(z){switch(y){case 1:case 2:case 3:var F=3;break;default:F=y}var k=y;y=F;try{return z()}finally{y=k}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(z,F){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var k=y;y=z;try{return F()}finally{y=k}},o.unstable_scheduleCallback=function(z,F,k){var ut=o.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?ut+k:ut):k=ut,z){case 1:var pt=-1;break;case 2:pt=250;break;case 5:pt=1073741823;break;case 4:pt=1e4;break;default:pt=5e3}return pt=k+pt,z={id:v++,callback:F,priorityLevel:z,startTime:k,expirationTime:pt,sortIndex:-1},k>ut?(z.sortIndex=k,t(m,z),i(p)===null&&z===i(m)&&(T?(R(I),I=-1):T=!0,J(V,k-ut))):(z.sortIndex=pt,t(p,z),E||x||(E=!0,P||(P=!0,H()))),z},o.unstable_shouldYield=b,o.unstable_wrapCallback=function(z){var F=y;return function(){var k=y;y=F;try{return z.apply(this,arguments)}finally{y=k}}}})(Jf)),Jf}var Tg;function Ry(){return Tg||(Tg=1,Qf.exports=wy()),Qf.exports}var $f={exports:{}},Rn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ag;function Cy(){if(Ag)return Rn;Ag=1;var o=yd();function t(p){var m="https://react.dev/errors/"+p;if(1<arguments.length){m+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)m+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+p+"; visit "+m+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal");function c(p,m,v){var _=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:_==null?null:""+_,children:p,containerInfo:m,implementation:v}}var h=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(p,m){if(p==="font")return"";if(typeof m=="string")return m==="use-credentials"?m:""}return Rn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Rn.createPortal=function(p,m){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!m||m.nodeType!==1&&m.nodeType!==9&&m.nodeType!==11)throw Error(t(299));return c(p,m,null,v)},Rn.flushSync=function(p){var m=h.T,v=s.p;try{if(h.T=null,s.p=2,p)return p()}finally{h.T=m,s.p=v,s.d.f()}},Rn.preconnect=function(p,m){typeof p=="string"&&(m?(m=m.crossOrigin,m=typeof m=="string"?m==="use-credentials"?m:"":void 0):m=null,s.d.C(p,m))},Rn.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},Rn.preinit=function(p,m){if(typeof p=="string"&&m&&typeof m.as=="string"){var v=m.as,_=d(v,m.crossOrigin),y=typeof m.integrity=="string"?m.integrity:void 0,x=typeof m.fetchPriority=="string"?m.fetchPriority:void 0;v==="style"?s.d.S(p,typeof m.precedence=="string"?m.precedence:void 0,{crossOrigin:_,integrity:y,fetchPriority:x}):v==="script"&&s.d.X(p,{crossOrigin:_,integrity:y,fetchPriority:x,nonce:typeof m.nonce=="string"?m.nonce:void 0})}},Rn.preinitModule=function(p,m){if(typeof p=="string")if(typeof m=="object"&&m!==null){if(m.as==null||m.as==="script"){var v=d(m.as,m.crossOrigin);s.d.M(p,{crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0})}}else m==null&&s.d.M(p)},Rn.preload=function(p,m){if(typeof p=="string"&&typeof m=="object"&&m!==null&&typeof m.as=="string"){var v=m.as,_=d(v,m.crossOrigin);s.d.L(p,v,{crossOrigin:_,integrity:typeof m.integrity=="string"?m.integrity:void 0,nonce:typeof m.nonce=="string"?m.nonce:void 0,type:typeof m.type=="string"?m.type:void 0,fetchPriority:typeof m.fetchPriority=="string"?m.fetchPriority:void 0,referrerPolicy:typeof m.referrerPolicy=="string"?m.referrerPolicy:void 0,imageSrcSet:typeof m.imageSrcSet=="string"?m.imageSrcSet:void 0,imageSizes:typeof m.imageSizes=="string"?m.imageSizes:void 0,media:typeof m.media=="string"?m.media:void 0})}},Rn.preloadModule=function(p,m){if(typeof p=="string")if(m){var v=d(m.as,m.crossOrigin);s.d.m(p,{as:typeof m.as=="string"&&m.as!=="script"?m.as:void 0,crossOrigin:v,integrity:typeof m.integrity=="string"?m.integrity:void 0})}else s.d.m(p)},Rn.requestFormReset=function(p){s.d.r(p)},Rn.unstable_batchedUpdates=function(p,m){return p(m)},Rn.useFormState=function(p,m,v){return h.H.useFormState(p,m,v)},Rn.useFormStatus=function(){return h.H.useHostTransitionStatus()},Rn.version="19.2.0",Rn}var wg;function Dy(){if(wg)return $f.exports;wg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),$f.exports=Cy(),$f.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Rg;function Uy(){if(Rg)return Co;Rg=1;var o=Ry(),t=yd(),i=Dy();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function c(e){var n=e,a=e;if(e.alternate)for(;n.return;)n=n.return;else{e=n;do n=e,(n.flags&4098)!==0&&(a=n.return),e=n.return;while(e)}return n.tag===3?a:null}function h(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function d(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(c(e)!==e)throw Error(s(188))}function m(e){var n=e.alternate;if(!n){if(n=c(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(r=u.return,r!==null){a=r;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),e;if(f===r)return p(u),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=u,r=f;else{for(var S=!1,U=u.child;U;){if(U===a){S=!0,a=u,r=f;break}if(U===r){S=!0,r=u,a=f;break}U=U.sibling}if(!S){for(U=f.child;U;){if(U===a){S=!0,a=f,r=u;break}if(U===r){S=!0,r=f,a=u;break}U=U.sibling}if(!S)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function v(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=v(e),n!==null)return n;e=e.sibling}return null}var _=Object.assign,y=Symbol.for("react.element"),x=Symbol.for("react.transitional.element"),E=Symbol.for("react.portal"),T=Symbol.for("react.fragment"),M=Symbol.for("react.strict_mode"),g=Symbol.for("react.profiler"),R=Symbol.for("react.consumer"),D=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),P=Symbol.for("react.suspense_list"),I=Symbol.for("react.memo"),X=Symbol.for("react.lazy"),C=Symbol.for("react.activity"),b=Symbol.for("react.memo_cache_sentinel"),N=Symbol.iterator;function H(e){return e===null||typeof e!="object"?null:(e=N&&e[N]||e["@@iterator"],typeof e=="function"?e:null)}var G=Symbol.for("react.client.reference");function j(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===G?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case T:return"Fragment";case g:return"Profiler";case M:return"StrictMode";case V:return"Suspense";case P:return"SuspenseList";case C:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case E:return"Portal";case D:return e.displayName||"Context";case R:return(e._context.displayName||"Context")+".Consumer";case w:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case I:return n=e.displayName||null,n!==null?n:j(e.type)||"Memo";case X:n=e._payload,e=e._init;try{return j(e(n))}catch{}}return null}var J=Array.isArray,z=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,F=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k={pending:!1,data:null,method:null,action:null},ut=[],pt=-1;function B(e){return{current:e}}function Q(e){0>pt||(e.current=ut[pt],ut[pt]=null,pt--)}function ht(e,n){pt++,ut[pt]=e.current,e.current=n}var W=B(null),at=B(null),gt=B(null),vt=B(null);function Rt(e,n){switch(ht(gt,n),ht(at,e),ht(W,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?k0(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=k0(n),e=X0(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Q(W),ht(W,e)}function bt(){Q(W),Q(at),Q(gt)}function Xt(e){e.memoizedState!==null&&ht(vt,e);var n=W.current,a=X0(n,e.type);n!==a&&(ht(at,e),ht(W,a))}function se(e){at.current===e&&(Q(W),Q(at)),vt.current===e&&(Q(vt),bo._currentValue=k)}var te,Le;function K(e){if(te===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);te=n&&n[1]||"",Le=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+te+e+Le}var Ve=!1;function re(e,n){if(!e||Ve)return"";Ve=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Mt=function(){throw Error()};if(Object.defineProperty(Mt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Mt,[])}catch(dt){var lt=dt}Reflect.construct(e,[],Mt)}else{try{Mt.call()}catch(dt){lt=dt}e.call(Mt.prototype)}}else{try{throw Error()}catch(dt){lt=dt}(Mt=e())&&typeof Mt.catch=="function"&&Mt.catch(function(){})}}catch(dt){if(dt&&lt&&typeof dt.stack=="string")return[dt.stack,lt.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),S=f[0],U=f[1];if(S&&U){var q=S.split(`
`),ot=U.split(`
`);for(u=r=0;r<q.length&&!q[r].includes("DetermineComponentFrameRoot");)r++;for(;u<ot.length&&!ot[u].includes("DetermineComponentFrameRoot");)u++;if(r===q.length||u===ot.length)for(r=q.length-1,u=ot.length-1;1<=r&&0<=u&&q[r]!==ot[u];)u--;for(;1<=r&&0<=u;r--,u--)if(q[r]!==ot[u]){if(r!==1||u!==1)do if(r--,u--,0>u||q[r]!==ot[u]){var yt=`
`+q[r].replace(" at new "," at ");return e.displayName&&yt.includes("<anonymous>")&&(yt=yt.replace("<anonymous>",e.displayName)),yt}while(1<=r&&0<=u);break}}}finally{Ve=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?K(a):""}function ne(e,n){switch(e.tag){case 26:case 27:case 5:return K(e.type);case 16:return K("Lazy");case 13:return e.child!==n&&n!==null?K("Suspense Fallback"):K("Suspense");case 19:return K("SuspenseList");case 0:case 15:return re(e.type,!1);case 11:return re(e.type.render,!1);case 1:return re(e.type,!0);case 31:return K("Activity");default:return""}}function Ut(e){try{var n="",a=null;do n+=ne(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var _e=Object.prototype.hasOwnProperty,jt=o.unstable_scheduleCallback,O=o.unstable_cancelCallback,A=o.unstable_shouldYield,Z=o.unstable_requestPaint,st=o.unstable_now,_t=o.unstable_getCurrentPriorityLevel,mt=o.unstable_ImmediatePriority,Bt=o.unstable_UserBlockingPriority,Ct=o.unstable_NormalPriority,Ht=o.unstable_LowPriority,ve=o.unstable_IdlePriority,wt=o.log,Gt=o.unstable_setDisableYieldValue,Qt=null,Zt=null;function Ft(e){if(typeof wt=="function"&&Gt(e),Zt&&typeof Zt.setStrictMode=="function")try{Zt.setStrictMode(Qt,e)}catch{}}var ee=Math.clz32?Math.clz32:tt,ce=Math.log,Pe=Math.LN2;function tt(e){return e>>>=0,e===0?32:31-(ce(e)/Pe|0)|0}var Lt=256,xt=262144,Et=4194304;function Nt(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function Pt(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var u=0,f=e.suspendedLanes,S=e.pingedLanes;e=e.warmLanes;var U=r&134217727;return U!==0?(r=U&~f,r!==0?u=Nt(r):(S&=U,S!==0?u=Nt(S):a||(a=U&~e,a!==0&&(u=Nt(a))))):(U=r&~f,U!==0?u=Nt(U):S!==0?u=Nt(S):a||(a=r&~e,a!==0&&(u=Nt(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function ie(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function je(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cn(){var e=Et;return Et<<=1,(Et&62914560)===0&&(Et=4194304),e}function Ae(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function xn(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function vi(e,n,a,r,u,f){var S=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var U=e.entanglements,q=e.expirationTimes,ot=e.hiddenUpdates;for(a=S&~a;0<a;){var yt=31-ee(a),Mt=1<<yt;U[yt]=0,q[yt]=-1;var lt=ot[yt];if(lt!==null)for(ot[yt]=null,yt=0;yt<lt.length;yt++){var dt=lt[yt];dt!==null&&(dt.lane&=-536870913)}a&=~Mt}r!==0&&Pr(e,r,0),f!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=f&~(S&~n))}function Pr(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-ee(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Ir(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-ee(a),u=1<<r;u&n|e[r]&n&&(e[r]|=n),a&=~u}}function Ui(e,n){var a=n&-n;return a=(a&42)!==0?1:Ja(a),(a&(e.suspendedLanes|n))!==0?0:a}function Ja(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Cs(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Br(){var e=F.p;return e!==0?e:(e=window.event,e===void 0?32:dg(e.type))}function $a(e,n){var a=F.p;try{return F.p=e,n()}finally{F.p=a}}var xi=Math.random().toString(36).slice(2),Qe="__reactFiber$"+xi,yn="__reactProps$"+xi,Fi="__reactContainer$"+xi,Fr="__reactEvents$"+xi,Gc="__reactListeners$"+xi,Vc="__reactHandles$"+xi,L="__reactResources$"+xi,et="__reactMarker$"+xi;function ft(e){delete e[Qe],delete e[yn],delete e[Fr],delete e[Gc],delete e[Vc]}function ct(e){var n=e[Qe];if(n)return n;for(var a=e.parentNode;a;){if(n=a[Fi]||a[Qe]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=Q0(e);e!==null;){if(a=e[Qe])return a;e=Q0(e)}return n}e=a,a=e.parentNode}return null}function nt(e){if(e=e[Qe]||e[Fi]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function Tt(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function Ot(e){var n=e[L];return n||(n=e[L]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function zt(e){e[et]=!0}var qt=new Set,ae={};function $t(e,n){Vt(e,n),Vt(e+"Capture",n)}function Vt(e,n){for(ae[e]=n,e=0;e<n.length;e++)qt.add(n[e])}var Te=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ne={},Ie={};function An(e){return _e.call(Ie,e)?!0:_e.call(Ne,e)?!1:Te.test(e)?Ie[e]=!0:(Ne[e]=!0,!1)}function Ee(e,n,a){if(An(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,""+a)}}function Wt(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,""+a)}}function un(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,""+r)}}function le(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function zn(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function _a(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var u=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return u.call(this)},set:function(S){a=""+S,f.call(this,S)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(S){a=""+S},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function Sn(e){if(!e._valueTracker){var n=zn(e)?"checked":"value";e._valueTracker=_a(e,n,""+e[n])}}function va(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=zn(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}function Ue(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var si=/[\n"\\]/g;function mn(e){return e.replace(si,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function wn(e,n,a,r,u,f,S,U){e.name="",S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"?e.type=S:e.removeAttribute("type"),n!=null?S==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+le(n)):e.value!==""+le(n)&&(e.value=""+le(n)):S!=="submit"&&S!=="reset"||e.removeAttribute("value"),n!=null?ri(e,S,le(n)):a!=null?ri(e,S,le(a)):r!=null&&e.removeAttribute("value"),u==null&&f!=null&&(e.defaultChecked=!!f),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),U!=null&&typeof U!="function"&&typeof U!="symbol"&&typeof U!="boolean"?e.name=""+le(U):e.removeAttribute("name")}function yi(e,n,a,r,u,f,S,U){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Sn(e);return}a=a!=null?""+le(a):"",n=n!=null?""+le(n):a,U||n===e.value||(e.value=n),e.defaultValue=n}r=r??u,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=U?e.checked:!!r,e.defaultChecked=!!r,S!=null&&typeof S!="function"&&typeof S!="symbol"&&typeof S!="boolean"&&(e.name=S),Sn(e)}function ri(e,n,a){n==="number"&&Ue(e.ownerDocument)===e||e.defaultValue===""+a||(e.defaultValue=""+a)}function Hi(e,n,a,r){if(e=e.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<e.length;a++)u=n.hasOwnProperty("$"+e[a].value),e[a].selected!==u&&(e[a].selected=u),u&&r&&(e[a].defaultSelected=!0)}else{for(a=""+le(a),n=null,u=0;u<e.length;u++){if(e[u].value===a){e[u].selected=!0,r&&(e[u].defaultSelected=!0);return}n!==null||e[u].disabled||(n=e[u])}n!==null&&(n.selected=!0)}}function Bd(e,n,a){if(n!=null&&(n=""+le(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+le(a):""}function Fd(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(J(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=le(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),Sn(e)}function Ds(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var xv=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Hd(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||xv.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Gd(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="");for(var u in n)r=n[u],n.hasOwnProperty(u)&&a[u]!==r&&Hd(e,u,r)}else for(var f in n)n.hasOwnProperty(f)&&Hd(e,f,n[f])}function kc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var yv=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Sv=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Wo(e){return Sv.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Gi(){}var Xc=null;function qc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Us=null,Ls=null;function Vd(e){var n=nt(e);if(n&&(e=n.stateNode)){var a=e[yn]||null;t:switch(e=n.stateNode,n.type){case"input":if(wn(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+mn(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var u=r[yn]||null;if(!u)throw Error(s(90));wn(r,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&va(r)}break t;case"textarea":Bd(e,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&Hi(e,!!a.multiple,n,!1)}}}var Wc=!1;function kd(e,n,a){if(Wc)return e(n,a);Wc=!0;try{var r=e(n);return r}finally{if(Wc=!1,(Us!==null||Ls!==null)&&(Nl(),Us&&(n=Us,e=Ls,Ls=Us=null,Vd(n),e)))for(n=0;n<e.length;n++)Vd(e[n])}}function Hr(e,n){var a=e.stateNode;if(a===null)return null;var r=a[yn]||null;if(r===null)return null;a=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break t;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var Vi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yc=!1;if(Vi)try{var Gr={};Object.defineProperty(Gr,"passive",{get:function(){Yc=!0}}),window.addEventListener("test",Gr,Gr),window.removeEventListener("test",Gr,Gr)}catch{Yc=!1}var xa=null,jc=null,Yo=null;function Xd(){if(Yo)return Yo;var e,n=jc,a=n.length,r,u="value"in xa?xa.value:xa.textContent,f=u.length;for(e=0;e<a&&n[e]===u[e];e++);var S=a-e;for(r=1;r<=S&&n[a-r]===u[f-r];r++);return Yo=u.slice(e,1<r?1-r:void 0)}function jo(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Zo(){return!0}function qd(){return!1}function Pn(e){function n(a,r,u,f,S){this._reactName=a,this._targetInst=u,this.type=r,this.nativeEvent=f,this.target=S,this.currentTarget=null;for(var U in e)e.hasOwnProperty(U)&&(a=e[U],this[U]=a?a(f):f[U]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Zo:qd,this.isPropagationStopped=qd,this}return _(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Zo)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Zo)},persist:function(){},isPersistent:Zo}),n}var ts={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ko=Pn(ts),Vr=_({},ts,{view:0,detail:0}),Mv=Pn(Vr),Zc,Kc,kr,Qo=_({},Vr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jc,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kr&&(kr&&e.type==="mousemove"?(Zc=e.screenX-kr.screenX,Kc=e.screenY-kr.screenY):Kc=Zc=0,kr=e),Zc)},movementY:function(e){return"movementY"in e?e.movementY:Kc}}),Wd=Pn(Qo),Ev=_({},Qo,{dataTransfer:0}),bv=Pn(Ev),Tv=_({},Vr,{relatedTarget:0}),Qc=Pn(Tv),Av=_({},ts,{animationName:0,elapsedTime:0,pseudoElement:0}),wv=Pn(Av),Rv=_({},ts,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),Cv=Pn(Rv),Dv=_({},ts,{data:0}),Yd=Pn(Dv),Uv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Lv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Nv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ov(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=Nv[e])?!!n[e]:!1}function Jc(){return Ov}var zv=_({},Vr,{key:function(e){if(e.key){var n=Uv[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=jo(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Lv[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jc,charCode:function(e){return e.type==="keypress"?jo(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?jo(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Pv=Pn(zv),Iv=_({},Qo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),jd=Pn(Iv),Bv=_({},Vr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jc}),Fv=Pn(Bv),Hv=_({},ts,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gv=Pn(Hv),Vv=_({},Qo,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),kv=Pn(Vv),Xv=_({},ts,{newState:0,oldState:0}),qv=Pn(Xv),Wv=[9,13,27,32],$c=Vi&&"CompositionEvent"in window,Xr=null;Vi&&"documentMode"in document&&(Xr=document.documentMode);var Yv=Vi&&"TextEvent"in window&&!Xr,Zd=Vi&&(!$c||Xr&&8<Xr&&11>=Xr),Kd=" ",Qd=!1;function Jd(e,n){switch(e){case"keyup":return Wv.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $d(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ns=!1;function jv(e,n){switch(e){case"compositionend":return $d(n);case"keypress":return n.which!==32?null:(Qd=!0,Kd);case"textInput":return e=n.data,e===Kd&&Qd?null:e;default:return null}}function Zv(e,n){if(Ns)return e==="compositionend"||!$c&&Jd(e,n)?(e=Xd(),Yo=jc=xa=null,Ns=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Zd&&n.locale!=="ko"?null:n.data;default:return null}}var Kv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tp(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!Kv[e.type]:n==="textarea"}function ep(e,n,a,r){Us?Ls?Ls.push(r):Ls=[r]:Us=r,n=Hl(n,"onChange"),0<n.length&&(a=new Ko("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var qr=null,Wr=null;function Qv(e){I0(e,0)}function Jo(e){var n=Tt(e);if(va(n))return e}function np(e,n){if(e==="change")return n}var ip=!1;if(Vi){var tu;if(Vi){var eu="oninput"in document;if(!eu){var ap=document.createElement("div");ap.setAttribute("oninput","return;"),eu=typeof ap.oninput=="function"}tu=eu}else tu=!1;ip=tu&&(!document.documentMode||9<document.documentMode)}function sp(){qr&&(qr.detachEvent("onpropertychange",rp),Wr=qr=null)}function rp(e){if(e.propertyName==="value"&&Jo(Wr)){var n=[];ep(n,Wr,e,qc(e)),kd(Qv,n)}}function Jv(e,n,a){e==="focusin"?(sp(),qr=n,Wr=a,qr.attachEvent("onpropertychange",rp)):e==="focusout"&&sp()}function $v(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Jo(Wr)}function tx(e,n){if(e==="click")return Jo(n)}function ex(e,n){if(e==="input"||e==="change")return Jo(n)}function nx(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var Yn=typeof Object.is=="function"?Object.is:nx;function Yr(e,n){if(Yn(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var u=a[r];if(!_e.call(n,u)||!Yn(e[u],n[u]))return!1}return!0}function op(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function lp(e,n){var a=op(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=op(a)}}function cp(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?cp(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function up(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=Ue(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=Ue(e.document)}return n}function nu(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var ix=Vi&&"documentMode"in document&&11>=document.documentMode,Os=null,iu=null,jr=null,au=!1;function fp(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;au||Os==null||Os!==Ue(r)||(r=Os,"selectionStart"in r&&nu(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),jr&&Yr(jr,r)||(jr=r,r=Hl(iu,"onSelect"),0<r.length&&(n=new Ko("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=Os)))}function es(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var zs={animationend:es("Animation","AnimationEnd"),animationiteration:es("Animation","AnimationIteration"),animationstart:es("Animation","AnimationStart"),transitionrun:es("Transition","TransitionRun"),transitionstart:es("Transition","TransitionStart"),transitioncancel:es("Transition","TransitionCancel"),transitionend:es("Transition","TransitionEnd")},su={},hp={};Vi&&(hp=document.createElement("div").style,"AnimationEvent"in window||(delete zs.animationend.animation,delete zs.animationiteration.animation,delete zs.animationstart.animation),"TransitionEvent"in window||delete zs.transitionend.transition);function ns(e){if(su[e])return su[e];if(!zs[e])return e;var n=zs[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in hp)return su[e]=n[a];return e}var dp=ns("animationend"),pp=ns("animationiteration"),mp=ns("animationstart"),ax=ns("transitionrun"),sx=ns("transitionstart"),rx=ns("transitioncancel"),gp=ns("transitionend"),_p=new Map,ru="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ru.push("scrollEnd");function Si(e,n){_p.set(e,n),$t(n,[e])}var $o=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},oi=[],Ps=0,ou=0;function tl(){for(var e=Ps,n=ou=Ps=0;n<e;){var a=oi[n];oi[n++]=null;var r=oi[n];oi[n++]=null;var u=oi[n];oi[n++]=null;var f=oi[n];if(oi[n++]=null,r!==null&&u!==null){var S=r.pending;S===null?u.next=u:(u.next=S.next,S.next=u),r.pending=u}f!==0&&vp(a,u,f)}}function el(e,n,a,r){oi[Ps++]=e,oi[Ps++]=n,oi[Ps++]=a,oi[Ps++]=r,ou|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function lu(e,n,a,r){return el(e,n,a,r),nl(e)}function is(e,n){return el(e,null,null,n),nl(e)}function vp(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var u=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(u=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,u&&n!==null&&(u=31-ee(a),e=f.hiddenUpdates,r=e[u],r===null?e[u]=[n]:r.push(n),n.lane=a|536870912),f):null}function nl(e){if(50<_o)throw _o=0,vf=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Is={};function ox(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function jn(e,n,a,r){return new ox(e,n,a,r)}function cu(e){return e=e.prototype,!(!e||!e.isReactComponent)}function ki(e,n){var a=e.alternate;return a===null?(a=jn(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&65011712,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function xp(e,n){e.flags&=65011714;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function il(e,n,a,r,u,f){var S=0;if(r=e,typeof e=="function")cu(e)&&(S=1);else if(typeof e=="string")S=hy(e,a,W.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case C:return e=jn(31,a,n,u),e.elementType=C,e.lanes=f,e;case T:return as(a.children,u,f,n);case M:S=8,u|=24;break;case g:return e=jn(12,a,n,u|2),e.elementType=g,e.lanes=f,e;case V:return e=jn(13,a,n,u),e.elementType=V,e.lanes=f,e;case P:return e=jn(19,a,n,u),e.elementType=P,e.lanes=f,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case D:S=10;break t;case R:S=9;break t;case w:S=11;break t;case I:S=14;break t;case X:S=16,r=null;break t}S=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=jn(S,a,n,u),n.elementType=e,n.type=r,n.lanes=f,n}function as(e,n,a,r){return e=jn(7,e,r,n),e.lanes=a,e}function uu(e,n,a){return e=jn(6,e,null,n),e.lanes=a,e}function yp(e){var n=jn(18,null,null,0);return n.stateNode=e,n}function fu(e,n,a){return n=jn(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Sp=new WeakMap;function li(e,n){if(typeof e=="object"&&e!==null){var a=Sp.get(e);return a!==void 0?a:(n={value:e,source:n,stack:Ut(n)},Sp.set(e,n),n)}return{value:e,source:n,stack:Ut(n)}}var Bs=[],Fs=0,al=null,Zr=0,ci=[],ui=0,ya=null,Li=1,Ni="";function Xi(e,n){Bs[Fs++]=Zr,Bs[Fs++]=al,al=e,Zr=n}function Mp(e,n,a){ci[ui++]=Li,ci[ui++]=Ni,ci[ui++]=ya,ya=e;var r=Li;e=Ni;var u=32-ee(r)-1;r&=~(1<<u),a+=1;var f=32-ee(n)+u;if(30<f){var S=u-u%5;f=(r&(1<<S)-1).toString(32),r>>=S,u-=S,Li=1<<32-ee(n)+u|a<<u|r,Ni=f+e}else Li=1<<f|a<<u|r,Ni=e}function hu(e){e.return!==null&&(Xi(e,1),Mp(e,1,0))}function du(e){for(;e===al;)al=Bs[--Fs],Bs[Fs]=null,Zr=Bs[--Fs],Bs[Fs]=null;for(;e===ya;)ya=ci[--ui],ci[ui]=null,Ni=ci[--ui],ci[ui]=null,Li=ci[--ui],ci[ui]=null}function Ep(e,n){ci[ui++]=Li,ci[ui++]=Ni,ci[ui++]=ya,Li=n.id,Ni=n.overflow,ya=e}var Mn=null,qe=null,be=!1,Sa=null,fi=!1,pu=Error(s(519));function Ma(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Kr(li(n,e)),pu}function bp(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Qe]=e,n[yn]=r,a){case"dialog":ge("cancel",n),ge("close",n);break;case"iframe":case"object":case"embed":ge("load",n);break;case"video":case"audio":for(a=0;a<xo.length;a++)ge(xo[a],n);break;case"source":ge("error",n);break;case"img":case"image":case"link":ge("error",n),ge("load",n);break;case"details":ge("toggle",n);break;case"input":ge("invalid",n),yi(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":ge("invalid",n);break;case"textarea":ge("invalid",n),Fd(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||G0(n.textContent,a)?(r.popover!=null&&(ge("beforetoggle",n),ge("toggle",n)),r.onScroll!=null&&ge("scroll",n),r.onScrollEnd!=null&&ge("scrollend",n),r.onClick!=null&&(n.onclick=Gi),n=!0):n=!1,n||Ma(e,!0)}function Tp(e){for(Mn=e.return;Mn;)switch(Mn.tag){case 5:case 31:case 13:fi=!1;return;case 27:case 3:fi=!0;return;default:Mn=Mn.return}}function Hs(e){if(e!==Mn)return!1;if(!be)return Tp(e),be=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Nf(e.type,e.memoizedProps)),a=!a),a&&qe&&Ma(e),Tp(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));qe=K0(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));qe=K0(e)}else n===27?(n=qe,Pa(e.type)?(e=Bf,Bf=null,qe=e):qe=n):qe=Mn?di(e.stateNode.nextSibling):null;return!0}function ss(){qe=Mn=null,be=!1}function mu(){var e=Sa;return e!==null&&(Hn===null?Hn=e:Hn.push.apply(Hn,e),Sa=null),e}function Kr(e){Sa===null?Sa=[e]:Sa.push(e)}var gu=B(null),rs=null,qi=null;function Ea(e,n,a){ht(gu,n._currentValue),n._currentValue=a}function Wi(e){e._currentValue=gu.current,Q(gu)}function _u(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function vu(e,n,a,r){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var f=u.dependencies;if(f!==null){var S=u.child;f=f.firstContext;t:for(;f!==null;){var U=f;f=u;for(var q=0;q<n.length;q++)if(U.context===n[q]){f.lanes|=a,U=f.alternate,U!==null&&(U.lanes|=a),_u(f.return,a,e),r||(S=null);break t}f=U.next}}else if(u.tag===18){if(S=u.return,S===null)throw Error(s(341));S.lanes|=a,f=S.alternate,f!==null&&(f.lanes|=a),_u(S,a,e),S=null}else S=u.child;if(S!==null)S.return=u;else for(S=u;S!==null;){if(S===e){S=null;break}if(u=S.sibling,u!==null){u.return=S.return,S=u;break}S=S.return}u=S}}function Gs(e,n,a,r){e=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var S=u.alternate;if(S===null)throw Error(s(387));if(S=S.memoizedProps,S!==null){var U=u.type;Yn(u.pendingProps.value,S.value)||(e!==null?e.push(U):e=[U])}}else if(u===vt.current){if(S=u.alternate,S===null)throw Error(s(387));S.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(bo):e=[bo])}u=u.return}e!==null&&vu(n,e,a,r),n.flags|=262144}function sl(e){for(e=e.firstContext;e!==null;){if(!Yn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function os(e){rs=e,qi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function En(e){return Ap(rs,e)}function rl(e,n){return rs===null&&os(e),Ap(e,n)}function Ap(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},qi===null){if(e===null)throw Error(s(308));qi=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else qi=qi.next=n;return a}var lx=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},cx=o.unstable_scheduleCallback,ux=o.unstable_NormalPriority,an={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function xu(){return{controller:new lx,data:new Map,refCount:0}}function Qr(e){e.refCount--,e.refCount===0&&cx(ux,function(){e.controller.abort()})}var Jr=null,yu=0,Vs=0,ks=null;function fx(e,n){if(Jr===null){var a=Jr=[];yu=0,Vs=bf(),ks={status:"pending",value:void 0,then:function(r){a.push(r)}}}return yu++,n.then(wp,wp),n}function wp(){if(--yu===0&&Jr!==null){ks!==null&&(ks.status="fulfilled");var e=Jr;Jr=null,Vs=0,ks=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function hx(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(r.status="rejected",r.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),r}var Rp=z.S;z.S=function(e,n){f0=st(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&fx(e,n),Rp!==null&&Rp(e,n)};var ls=B(null);function Su(){var e=ls.current;return e!==null?e:ke.pooledCache}function ol(e,n){n===null?ht(ls,ls.current):ht(ls,n.pool)}function Cp(){var e=Su();return e===null?null:{parent:an._currentValue,pool:e}}var Xs=Error(s(460)),Mu=Error(s(474)),ll=Error(s(542)),cl={then:function(){}};function Dp(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Up(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(Gi,Gi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Np(e),e;default:if(typeof n.status=="string")n.then(Gi,Gi);else{if(e=ke,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=r}},function(r){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Np(e),e}throw us=n,Xs}}function cs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(us=a,Xs):a}}var us=null;function Lp(){if(us===null)throw Error(s(459));var e=us;return us=null,e}function Np(e){if(e===Xs||e===ll)throw Error(s(483))}var qs=null,$r=0;function ul(e){var n=$r;return $r+=1,qs===null&&(qs=[]),Up(qs,e,n)}function to(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function fl(e,n){throw n.$$typeof===y?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function Op(e){function n(it,Y){if(e){var rt=it.deletions;rt===null?(it.deletions=[Y],it.flags|=16):rt.push(Y)}}function a(it,Y){if(!e)return null;for(;Y!==null;)n(it,Y),Y=Y.sibling;return null}function r(it){for(var Y=new Map;it!==null;)it.key!==null?Y.set(it.key,it):Y.set(it.index,it),it=it.sibling;return Y}function u(it,Y){return it=ki(it,Y),it.index=0,it.sibling=null,it}function f(it,Y,rt){return it.index=rt,e?(rt=it.alternate,rt!==null?(rt=rt.index,rt<Y?(it.flags|=67108866,Y):rt):(it.flags|=67108866,Y)):(it.flags|=1048576,Y)}function S(it){return e&&it.alternate===null&&(it.flags|=67108866),it}function U(it,Y,rt,St){return Y===null||Y.tag!==6?(Y=uu(rt,it.mode,St),Y.return=it,Y):(Y=u(Y,rt),Y.return=it,Y)}function q(it,Y,rt,St){var Kt=rt.type;return Kt===T?yt(it,Y,rt.props.children,St,rt.key):Y!==null&&(Y.elementType===Kt||typeof Kt=="object"&&Kt!==null&&Kt.$$typeof===X&&cs(Kt)===Y.type)?(Y=u(Y,rt.props),to(Y,rt),Y.return=it,Y):(Y=il(rt.type,rt.key,rt.props,null,it.mode,St),to(Y,rt),Y.return=it,Y)}function ot(it,Y,rt,St){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==rt.containerInfo||Y.stateNode.implementation!==rt.implementation?(Y=fu(rt,it.mode,St),Y.return=it,Y):(Y=u(Y,rt.children||[]),Y.return=it,Y)}function yt(it,Y,rt,St,Kt){return Y===null||Y.tag!==7?(Y=as(rt,it.mode,St,Kt),Y.return=it,Y):(Y=u(Y,rt),Y.return=it,Y)}function Mt(it,Y,rt){if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Y=uu(""+Y,it.mode,rt),Y.return=it,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case x:return rt=il(Y.type,Y.key,Y.props,null,it.mode,rt),to(rt,Y),rt.return=it,rt;case E:return Y=fu(Y,it.mode,rt),Y.return=it,Y;case X:return Y=cs(Y),Mt(it,Y,rt)}if(J(Y)||H(Y))return Y=as(Y,it.mode,rt,null),Y.return=it,Y;if(typeof Y.then=="function")return Mt(it,ul(Y),rt);if(Y.$$typeof===D)return Mt(it,rl(it,Y),rt);fl(it,Y)}return null}function lt(it,Y,rt,St){var Kt=Y!==null?Y.key:null;if(typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint")return Kt!==null?null:U(it,Y,""+rt,St);if(typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case x:return rt.key===Kt?q(it,Y,rt,St):null;case E:return rt.key===Kt?ot(it,Y,rt,St):null;case X:return rt=cs(rt),lt(it,Y,rt,St)}if(J(rt)||H(rt))return Kt!==null?null:yt(it,Y,rt,St,null);if(typeof rt.then=="function")return lt(it,Y,ul(rt),St);if(rt.$$typeof===D)return lt(it,Y,rl(it,rt),St);fl(it,rt)}return null}function dt(it,Y,rt,St,Kt){if(typeof St=="string"&&St!==""||typeof St=="number"||typeof St=="bigint")return it=it.get(rt)||null,U(Y,it,""+St,Kt);if(typeof St=="object"&&St!==null){switch(St.$$typeof){case x:return it=it.get(St.key===null?rt:St.key)||null,q(Y,it,St,Kt);case E:return it=it.get(St.key===null?rt:St.key)||null,ot(Y,it,St,Kt);case X:return St=cs(St),dt(it,Y,rt,St,Kt)}if(J(St)||H(St))return it=it.get(rt)||null,yt(Y,it,St,Kt,null);if(typeof St.then=="function")return dt(it,Y,rt,ul(St),Kt);if(St.$$typeof===D)return dt(it,Y,rt,rl(Y,St),Kt);fl(Y,St)}return null}function kt(it,Y,rt,St){for(var Kt=null,Re=null,Yt=Y,fe=Y=0,ye=null;Yt!==null&&fe<rt.length;fe++){Yt.index>fe?(ye=Yt,Yt=null):ye=Yt.sibling;var Ce=lt(it,Yt,rt[fe],St);if(Ce===null){Yt===null&&(Yt=ye);break}e&&Yt&&Ce.alternate===null&&n(it,Yt),Y=f(Ce,Y,fe),Re===null?Kt=Ce:Re.sibling=Ce,Re=Ce,Yt=ye}if(fe===rt.length)return a(it,Yt),be&&Xi(it,fe),Kt;if(Yt===null){for(;fe<rt.length;fe++)Yt=Mt(it,rt[fe],St),Yt!==null&&(Y=f(Yt,Y,fe),Re===null?Kt=Yt:Re.sibling=Yt,Re=Yt);return be&&Xi(it,fe),Kt}for(Yt=r(Yt);fe<rt.length;fe++)ye=dt(Yt,it,fe,rt[fe],St),ye!==null&&(e&&ye.alternate!==null&&Yt.delete(ye.key===null?fe:ye.key),Y=f(ye,Y,fe),Re===null?Kt=ye:Re.sibling=ye,Re=ye);return e&&Yt.forEach(function(Ga){return n(it,Ga)}),be&&Xi(it,fe),Kt}function Jt(it,Y,rt,St){if(rt==null)throw Error(s(151));for(var Kt=null,Re=null,Yt=Y,fe=Y=0,ye=null,Ce=rt.next();Yt!==null&&!Ce.done;fe++,Ce=rt.next()){Yt.index>fe?(ye=Yt,Yt=null):ye=Yt.sibling;var Ga=lt(it,Yt,Ce.value,St);if(Ga===null){Yt===null&&(Yt=ye);break}e&&Yt&&Ga.alternate===null&&n(it,Yt),Y=f(Ga,Y,fe),Re===null?Kt=Ga:Re.sibling=Ga,Re=Ga,Yt=ye}if(Ce.done)return a(it,Yt),be&&Xi(it,fe),Kt;if(Yt===null){for(;!Ce.done;fe++,Ce=rt.next())Ce=Mt(it,Ce.value,St),Ce!==null&&(Y=f(Ce,Y,fe),Re===null?Kt=Ce:Re.sibling=Ce,Re=Ce);return be&&Xi(it,fe),Kt}for(Yt=r(Yt);!Ce.done;fe++,Ce=rt.next())Ce=dt(Yt,it,fe,Ce.value,St),Ce!==null&&(e&&Ce.alternate!==null&&Yt.delete(Ce.key===null?fe:Ce.key),Y=f(Ce,Y,fe),Re===null?Kt=Ce:Re.sibling=Ce,Re=Ce);return e&&Yt.forEach(function(Ey){return n(it,Ey)}),be&&Xi(it,fe),Kt}function He(it,Y,rt,St){if(typeof rt=="object"&&rt!==null&&rt.type===T&&rt.key===null&&(rt=rt.props.children),typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case x:t:{for(var Kt=rt.key;Y!==null;){if(Y.key===Kt){if(Kt=rt.type,Kt===T){if(Y.tag===7){a(it,Y.sibling),St=u(Y,rt.props.children),St.return=it,it=St;break t}}else if(Y.elementType===Kt||typeof Kt=="object"&&Kt!==null&&Kt.$$typeof===X&&cs(Kt)===Y.type){a(it,Y.sibling),St=u(Y,rt.props),to(St,rt),St.return=it,it=St;break t}a(it,Y);break}else n(it,Y);Y=Y.sibling}rt.type===T?(St=as(rt.props.children,it.mode,St,rt.key),St.return=it,it=St):(St=il(rt.type,rt.key,rt.props,null,it.mode,St),to(St,rt),St.return=it,it=St)}return S(it);case E:t:{for(Kt=rt.key;Y!==null;){if(Y.key===Kt)if(Y.tag===4&&Y.stateNode.containerInfo===rt.containerInfo&&Y.stateNode.implementation===rt.implementation){a(it,Y.sibling),St=u(Y,rt.children||[]),St.return=it,it=St;break t}else{a(it,Y);break}else n(it,Y);Y=Y.sibling}St=fu(rt,it.mode,St),St.return=it,it=St}return S(it);case X:return rt=cs(rt),He(it,Y,rt,St)}if(J(rt))return kt(it,Y,rt,St);if(H(rt)){if(Kt=H(rt),typeof Kt!="function")throw Error(s(150));return rt=Kt.call(rt),Jt(it,Y,rt,St)}if(typeof rt.then=="function")return He(it,Y,ul(rt),St);if(rt.$$typeof===D)return He(it,Y,rl(it,rt),St);fl(it,rt)}return typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint"?(rt=""+rt,Y!==null&&Y.tag===6?(a(it,Y.sibling),St=u(Y,rt),St.return=it,it=St):(a(it,Y),St=uu(rt,it.mode,St),St.return=it,it=St),S(it)):a(it,Y)}return function(it,Y,rt,St){try{$r=0;var Kt=He(it,Y,rt,St);return qs=null,Kt}catch(Yt){if(Yt===Xs||Yt===ll)throw Yt;var Re=jn(29,Yt,null,it.mode);return Re.lanes=St,Re.return=it,Re}finally{}}}var fs=Op(!0),zp=Op(!1),ba=!1;function Eu(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function bu(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ta(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Aa(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(De&2)!==0){var u=r.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),r.pending=n,n=nl(e),vp(e,null,a),n}return el(e,r,n,a),nl(e)}function eo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Ir(e,a)}}function Tu(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var S={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=S:f=f.next=S,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:r.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var Au=!1;function no(){if(Au){var e=ks;if(e!==null)throw e}}function io(e,n,a,r){Au=!1;var u=e.updateQueue;ba=!1;var f=u.firstBaseUpdate,S=u.lastBaseUpdate,U=u.shared.pending;if(U!==null){u.shared.pending=null;var q=U,ot=q.next;q.next=null,S===null?f=ot:S.next=ot,S=q;var yt=e.alternate;yt!==null&&(yt=yt.updateQueue,U=yt.lastBaseUpdate,U!==S&&(U===null?yt.firstBaseUpdate=ot:U.next=ot,yt.lastBaseUpdate=q))}if(f!==null){var Mt=u.baseState;S=0,yt=ot=q=null,U=f;do{var lt=U.lane&-536870913,dt=lt!==U.lane;if(dt?(xe&lt)===lt:(r&lt)===lt){lt!==0&&lt===Vs&&(Au=!0),yt!==null&&(yt=yt.next={lane:0,tag:U.tag,payload:U.payload,callback:null,next:null});t:{var kt=e,Jt=U;lt=n;var He=a;switch(Jt.tag){case 1:if(kt=Jt.payload,typeof kt=="function"){Mt=kt.call(He,Mt,lt);break t}Mt=kt;break t;case 3:kt.flags=kt.flags&-65537|128;case 0:if(kt=Jt.payload,lt=typeof kt=="function"?kt.call(He,Mt,lt):kt,lt==null)break t;Mt=_({},Mt,lt);break t;case 2:ba=!0}}lt=U.callback,lt!==null&&(e.flags|=64,dt&&(e.flags|=8192),dt=u.callbacks,dt===null?u.callbacks=[lt]:dt.push(lt))}else dt={lane:lt,tag:U.tag,payload:U.payload,callback:U.callback,next:null},yt===null?(ot=yt=dt,q=Mt):yt=yt.next=dt,S|=lt;if(U=U.next,U===null){if(U=u.shared.pending,U===null)break;dt=U,U=dt.next,dt.next=null,u.lastBaseUpdate=dt,u.shared.pending=null}}while(!0);yt===null&&(q=Mt),u.baseState=q,u.firstBaseUpdate=ot,u.lastBaseUpdate=yt,f===null&&(u.shared.lanes=0),Ua|=S,e.lanes=S,e.memoizedState=Mt}}function Pp(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Ip(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)Pp(a[e],n)}var Ws=B(null),hl=B(0);function Bp(e,n){e=ea,ht(hl,e),ht(Ws,n),ea=e|n.baseLanes}function wu(){ht(hl,ea),ht(Ws,Ws.current)}function Ru(){ea=hl.current,Q(Ws),Q(hl)}var Zn=B(null),hi=null;function wa(e){var n=e.alternate;ht(en,en.current&1),ht(Zn,e),hi===null&&(n===null||Ws.current!==null||n.memoizedState!==null)&&(hi=e)}function Cu(e){ht(en,en.current),ht(Zn,e),hi===null&&(hi=e)}function Fp(e){e.tag===22?(ht(en,en.current),ht(Zn,e),hi===null&&(hi=e)):Ra()}function Ra(){ht(en,en.current),ht(Zn,Zn.current)}function Kn(e){Q(Zn),hi===e&&(hi=null),Q(en)}var en=B(0);function dl(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||Pf(a)||If(a)))return n}else if(n.tag===19&&(n.memoizedProps.revealOrder==="forwards"||n.memoizedProps.revealOrder==="backwards"||n.memoizedProps.revealOrder==="unstable_legacy-backwards"||n.memoizedProps.revealOrder==="together")){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Yi=0,ue=null,Be=null,sn=null,pl=!1,Ys=!1,hs=!1,ml=0,ao=0,js=null,dx=0;function Je(){throw Error(s(321))}function Du(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!Yn(e[a],n[a]))return!1;return!0}function Uu(e,n,a,r,u,f){return Yi=f,ue=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,z.H=e===null||e.memoizedState===null?Mm:Wu,hs=!1,f=a(r,u),hs=!1,Ys&&(f=Gp(n,a,r,u)),Hp(e),f}function Hp(e){z.H=oo;var n=Be!==null&&Be.next!==null;if(Yi=0,sn=Be=ue=null,pl=!1,ao=0,js=null,n)throw Error(s(300));e===null||rn||(e=e.dependencies,e!==null&&sl(e)&&(rn=!0))}function Gp(e,n,a,r){ue=e;var u=0;do{if(Ys&&(js=null),ao=0,Ys=!1,25<=u)throw Error(s(301));if(u+=1,sn=Be=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}z.H=Em,f=n(a,r)}while(Ys);return f}function px(){var e=z.H,n=e.useState()[0];return n=typeof n.then=="function"?so(n):n,e=e.useState()[0],(Be!==null?Be.memoizedState:null)!==e&&(ue.flags|=1024),n}function Lu(){var e=ml!==0;return ml=0,e}function Nu(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function Ou(e){if(pl){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}pl=!1}Yi=0,sn=Be=ue=null,Ys=!1,ao=ml=0,js=null}function Ln(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?ue.memoizedState=sn=e:sn=sn.next=e,sn}function nn(){if(Be===null){var e=ue.alternate;e=e!==null?e.memoizedState:null}else e=Be.next;var n=sn===null?ue.memoizedState:sn.next;if(n!==null)sn=n,Be=e;else{if(e===null)throw ue.alternate===null?Error(s(467)):Error(s(310));Be=e,e={memoizedState:Be.memoizedState,baseState:Be.baseState,baseQueue:Be.baseQueue,queue:Be.queue,next:null},sn===null?ue.memoizedState=sn=e:sn=sn.next=e}return sn}function gl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function so(e){var n=ao;return ao+=1,js===null&&(js=[]),e=Up(js,e,n),n=ue,(sn===null?n.memoizedState:sn.next)===null&&(n=n.alternate,z.H=n===null||n.memoizedState===null?Mm:Wu),e}function _l(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return so(e);if(e.$$typeof===D)return En(e)}throw Error(s(438,String(e)))}function zu(e){var n=null,a=ue.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=ue.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=gl(),ue.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=b;return n.index++,a}function ji(e,n){return typeof n=="function"?n(e):n}function vl(e){var n=nn();return Pu(n,Be,e)}function Pu(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var u=e.baseQueue,f=r.pending;if(f!==null){if(u!==null){var S=u.next;u.next=f.next,f.next=S}n.baseQueue=u=f,r.pending=null}if(f=e.baseState,u===null)e.memoizedState=f;else{n=u.next;var U=S=null,q=null,ot=n,yt=!1;do{var Mt=ot.lane&-536870913;if(Mt!==ot.lane?(xe&Mt)===Mt:(Yi&Mt)===Mt){var lt=ot.revertLane;if(lt===0)q!==null&&(q=q.next={lane:0,revertLane:0,gesture:null,action:ot.action,hasEagerState:ot.hasEagerState,eagerState:ot.eagerState,next:null}),Mt===Vs&&(yt=!0);else if((Yi&lt)===lt){ot=ot.next,lt===Vs&&(yt=!0);continue}else Mt={lane:0,revertLane:ot.revertLane,gesture:null,action:ot.action,hasEagerState:ot.hasEagerState,eagerState:ot.eagerState,next:null},q===null?(U=q=Mt,S=f):q=q.next=Mt,ue.lanes|=lt,Ua|=lt;Mt=ot.action,hs&&a(f,Mt),f=ot.hasEagerState?ot.eagerState:a(f,Mt)}else lt={lane:Mt,revertLane:ot.revertLane,gesture:ot.gesture,action:ot.action,hasEagerState:ot.hasEagerState,eagerState:ot.eagerState,next:null},q===null?(U=q=lt,S=f):q=q.next=lt,ue.lanes|=Mt,Ua|=Mt;ot=ot.next}while(ot!==null&&ot!==n);if(q===null?S=f:q.next=U,!Yn(f,e.memoizedState)&&(rn=!0,yt&&(a=ks,a!==null)))throw a;e.memoizedState=f,e.baseState=S,e.baseQueue=q,r.lastRenderedState=f}return u===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Iu(e){var n=nn(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var S=u=u.next;do f=e(f,S.action),S=S.next;while(S!==u);Yn(f,n.memoizedState)||(rn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Vp(e,n,a){var r=ue,u=nn(),f=be;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var S=!Yn((Be||u).memoizedState,a);if(S&&(u.memoizedState=a,rn=!0),u=u.queue,Hu(qp.bind(null,r,u,e),[e]),u.getSnapshot!==n||S||sn!==null&&sn.memoizedState.tag&1){if(r.flags|=2048,Zs(9,{destroy:void 0},Xp.bind(null,r,u,a,n),null),ke===null)throw Error(s(349));f||(Yi&127)!==0||kp(r,n,a)}return a}function kp(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=ue.updateQueue,n===null?(n=gl(),ue.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function Xp(e,n,a,r){n.value=a,n.getSnapshot=r,Wp(n)&&Yp(e)}function qp(e,n,a){return a(function(){Wp(n)&&Yp(e)})}function Wp(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!Yn(e,a)}catch{return!0}}function Yp(e){var n=is(e,2);n!==null&&Gn(n,e,2)}function Bu(e){var n=Ln();if(typeof e=="function"){var a=e;if(e=a(),hs){Ft(!0);try{a()}finally{Ft(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:e},n}function jp(e,n,a,r){return e.baseState=a,Pu(e,Be,typeof r=="function"?r:ji)}function mx(e,n,a,r,u){if(Sl(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(S){f.listeners.push(S)}};z.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,Zp(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Zp(e,n){var a=n.action,r=n.payload,u=e.state;if(n.isTransition){var f=z.T,S={};z.T=S;try{var U=a(u,r),q=z.S;q!==null&&q(S,U),Kp(e,n,U)}catch(ot){Fu(e,n,ot)}finally{f!==null&&S.types!==null&&(f.types=S.types),z.T=f}}else try{f=a(u,r),Kp(e,n,f)}catch(ot){Fu(e,n,ot)}}function Kp(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){Qp(e,n,r)},function(r){return Fu(e,n,r)}):Qp(e,n,a)}function Qp(e,n,a){n.status="fulfilled",n.value=a,Jp(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,Zp(e,a)))}function Fu(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,Jp(n),n=n.next;while(n!==r)}e.action=null}function Jp(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function $p(e,n){return n}function tm(e,n){if(be){var a=ke.formState;if(a!==null){t:{var r=ue;if(be){if(qe){e:{for(var u=qe,f=fi;u.nodeType!==8;){if(!f){u=null;break e}if(u=di(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){qe=di(u.nextSibling),r=u.data==="F!";break t}}Ma(r)}r=!1}r&&(n=a[0])}}return a=Ln(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$p,lastRenderedState:n},a.queue=r,a=xm.bind(null,ue,r),r.dispatch=a,r=Bu(!1),f=qu.bind(null,ue,!1,r.queue),r=Ln(),u={state:n,dispatch:null,action:e,pending:null},r.queue=u,a=mx.bind(null,ue,u,f,a),u.dispatch=a,r.memoizedState=e,[n,a,!1]}function em(e){var n=nn();return nm(n,Be,e)}function nm(e,n,a){if(n=Pu(e,n,$p)[0],e=vl(ji)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=so(n)}catch(S){throw S===Xs?ll:S}else r=n;n=nn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(ue.flags|=2048,Zs(9,{destroy:void 0},gx.bind(null,u,a),null)),[r,f,e]}function gx(e,n){e.action=n}function im(e){var n=nn(),a=Be;if(a!==null)return nm(n,a,e);nn(),n=n.memoizedState,a=nn();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function Zs(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=ue.updateQueue,n===null&&(n=gl(),ue.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function am(){return nn().memoizedState}function xl(e,n,a,r){var u=Ln();ue.flags|=e,u.memoizedState=Zs(1|n,{destroy:void 0},a,r===void 0?null:r)}function yl(e,n,a,r){var u=nn();r=r===void 0?null:r;var f=u.memoizedState.inst;Be!==null&&r!==null&&Du(r,Be.memoizedState.deps)?u.memoizedState=Zs(n,f,a,r):(ue.flags|=e,u.memoizedState=Zs(1|n,f,a,r))}function sm(e,n){xl(8390656,8,e,n)}function Hu(e,n){yl(2048,8,e,n)}function _x(e){ue.flags|=4;var n=ue.updateQueue;if(n===null)n=gl(),ue.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function rm(e){var n=nn().memoizedState;return _x({ref:n,nextImpl:e}),function(){if((De&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function om(e,n){return yl(4,2,e,n)}function lm(e,n){return yl(4,4,e,n)}function cm(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function um(e,n,a){a=a!=null?a.concat([e]):null,yl(4,4,cm.bind(null,n,e),a)}function Gu(){}function fm(e,n){var a=nn();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Du(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function hm(e,n){var a=nn();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Du(n,r[1]))return r[0];if(r=e(),hs){Ft(!0);try{e()}finally{Ft(!1)}}return a.memoizedState=[r,n],r}function Vu(e,n,a){return a===void 0||(Yi&1073741824)!==0&&(xe&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=d0(),ue.lanes|=e,Ua|=e,a)}function dm(e,n,a,r){return Yn(a,n)?a:Ws.current!==null?(e=Vu(e,a,r),Yn(e,n)||(rn=!0),e):(Yi&42)===0||(Yi&1073741824)!==0&&(xe&261930)===0?(rn=!0,e.memoizedState=a):(e=d0(),ue.lanes|=e,Ua|=e,n)}function pm(e,n,a,r,u){var f=F.p;F.p=f!==0&&8>f?f:8;var S=z.T,U={};z.T=U,qu(e,!1,n,a);try{var q=u(),ot=z.S;if(ot!==null&&ot(U,q),q!==null&&typeof q=="object"&&typeof q.then=="function"){var yt=hx(q,r);ro(e,n,yt,$n(e))}else ro(e,n,r,$n(e))}catch(Mt){ro(e,n,{then:function(){},status:"rejected",reason:Mt},$n())}finally{F.p=f,S!==null&&U.types!==null&&(S.types=U.types),z.T=S}}function vx(){}function ku(e,n,a,r){if(e.tag!==5)throw Error(s(476));var u=mm(e).queue;pm(e,u,n,k,a===null?vx:function(){return gm(e),a(r)})}function mm(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:k,baseState:k,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:k},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function gm(e){var n=mm(e);n.next===null&&(n=e.alternate.memoizedState),ro(e,n.next.queue,{},$n())}function Xu(){return En(bo)}function _m(){return nn().memoizedState}function vm(){return nn().memoizedState}function xx(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=$n();e=Ta(a);var r=Aa(n,e,a);r!==null&&(Gn(r,n,a),eo(r,n,a)),n={cache:xu()},e.payload=n;return}n=n.return}}function yx(e,n,a){var r=$n();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Sl(e)?ym(n,a):(a=lu(e,n,a,r),a!==null&&(Gn(a,e,r),Sm(a,n,r)))}function xm(e,n,a){var r=$n();ro(e,n,a,r)}function ro(e,n,a,r){var u={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Sl(e))ym(n,u);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var S=n.lastRenderedState,U=f(S,a);if(u.hasEagerState=!0,u.eagerState=U,Yn(U,S))return el(e,n,u,0),ke===null&&tl(),!1}catch{}finally{}if(a=lu(e,n,u,r),a!==null)return Gn(a,e,r),Sm(a,n,r),!0}return!1}function qu(e,n,a,r){if(r={lane:2,revertLane:bf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Sl(e)){if(n)throw Error(s(479))}else n=lu(e,a,r,2),n!==null&&Gn(n,e,2)}function Sl(e){var n=e.alternate;return e===ue||n!==null&&n===ue}function ym(e,n){Ys=pl=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function Sm(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Ir(e,a)}}var oo={readContext:En,use:_l,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je};oo.useEffectEvent=Je;var Mm={readContext:En,use:_l,useCallback:function(e,n){return Ln().memoizedState=[e,n===void 0?null:n],e},useContext:En,useEffect:sm,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,xl(4194308,4,cm.bind(null,n,e),a)},useLayoutEffect:function(e,n){return xl(4194308,4,e,n)},useInsertionEffect:function(e,n){xl(4,2,e,n)},useMemo:function(e,n){var a=Ln();n=n===void 0?null:n;var r=e();if(hs){Ft(!0);try{e()}finally{Ft(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Ln();if(a!==void 0){var u=a(n);if(hs){Ft(!0);try{a(n)}finally{Ft(!1)}}}else u=n;return r.memoizedState=r.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},r.queue=e,e=e.dispatch=yx.bind(null,ue,e),[r.memoizedState,e]},useRef:function(e){var n=Ln();return e={current:e},n.memoizedState=e},useState:function(e){e=Bu(e);var n=e.queue,a=xm.bind(null,ue,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:Gu,useDeferredValue:function(e,n){var a=Ln();return Vu(a,e,n)},useTransition:function(){var e=Bu(!1);return e=pm.bind(null,ue,e.queue,!0,!1),Ln().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=ue,u=Ln();if(be){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),ke===null)throw Error(s(349));(xe&127)!==0||kp(r,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,sm(qp.bind(null,r,f,e),[e]),r.flags|=2048,Zs(9,{destroy:void 0},Xp.bind(null,r,f,a,n),null),a},useId:function(){var e=Ln(),n=ke.identifierPrefix;if(be){var a=Ni,r=Li;a=(r&~(1<<32-ee(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=ml++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=dx++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Xu,useFormState:tm,useActionState:tm,useOptimistic:function(e){var n=Ln();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=qu.bind(null,ue,!0,a),a.dispatch=n,[e,n]},useMemoCache:zu,useCacheRefresh:function(){return Ln().memoizedState=xx.bind(null,ue)},useEffectEvent:function(e){var n=Ln(),a={impl:e};return n.memoizedState=a,function(){if((De&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},Wu={readContext:En,use:_l,useCallback:fm,useContext:En,useEffect:Hu,useImperativeHandle:um,useInsertionEffect:om,useLayoutEffect:lm,useMemo:hm,useReducer:vl,useRef:am,useState:function(){return vl(ji)},useDebugValue:Gu,useDeferredValue:function(e,n){var a=nn();return dm(a,Be.memoizedState,e,n)},useTransition:function(){var e=vl(ji)[0],n=nn().memoizedState;return[typeof e=="boolean"?e:so(e),n]},useSyncExternalStore:Vp,useId:_m,useHostTransitionStatus:Xu,useFormState:em,useActionState:em,useOptimistic:function(e,n){var a=nn();return jp(a,Be,e,n)},useMemoCache:zu,useCacheRefresh:vm};Wu.useEffectEvent=rm;var Em={readContext:En,use:_l,useCallback:fm,useContext:En,useEffect:Hu,useImperativeHandle:um,useInsertionEffect:om,useLayoutEffect:lm,useMemo:hm,useReducer:Iu,useRef:am,useState:function(){return Iu(ji)},useDebugValue:Gu,useDeferredValue:function(e,n){var a=nn();return Be===null?Vu(a,e,n):dm(a,Be.memoizedState,e,n)},useTransition:function(){var e=Iu(ji)[0],n=nn().memoizedState;return[typeof e=="boolean"?e:so(e),n]},useSyncExternalStore:Vp,useId:_m,useHostTransitionStatus:Xu,useFormState:im,useActionState:im,useOptimistic:function(e,n){var a=nn();return Be!==null?jp(a,Be,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:zu,useCacheRefresh:vm};Em.useEffectEvent=rm;function Yu(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:_({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var ju={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=$n(),u=Ta(r);u.payload=n,a!=null&&(u.callback=a),n=Aa(e,u,r),n!==null&&(Gn(n,e,r),eo(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=$n(),u=Ta(r);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Aa(e,u,r),n!==null&&(Gn(n,e,r),eo(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=$n(),r=Ta(a);r.tag=2,n!=null&&(r.callback=n),n=Aa(e,r,a),n!==null&&(Gn(n,e,a),eo(n,e,a))}};function bm(e,n,a,r,u,f,S){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,S):n.prototype&&n.prototype.isPureReactComponent?!Yr(a,r)||!Yr(u,f):!0}function Tm(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&ju.enqueueReplaceState(n,n.state,null)}function ds(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=_({},a));for(var u in e)a[u]===void 0&&(a[u]=e[u])}return a}function Am(e){$o(e)}function wm(e){console.error(e)}function Rm(e){$o(e)}function Ml(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function Cm(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Zu(e,n,a){return a=Ta(a),a.tag=3,a.payload={element:null},a.callback=function(){Ml(e,n)},a}function Dm(e){return e=Ta(e),e.tag=3,e}function Um(e,n,a,r){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=r.value;e.payload=function(){return u(f)},e.callback=function(){Cm(n,a,r)}}var S=a.stateNode;S!==null&&typeof S.componentDidCatch=="function"&&(e.callback=function(){Cm(n,a,r),typeof u!="function"&&(La===null?La=new Set([this]):La.add(this));var U=r.stack;this.componentDidCatch(r.value,{componentStack:U!==null?U:""})})}function Sx(e,n,a,r,u){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Gs(n,a,u,!0),a=Zn.current,a!==null){switch(a.tag){case 31:case 13:return hi===null?Ol():a.alternate===null&&$e===0&&($e=3),a.flags&=-257,a.flags|=65536,a.lanes=u,r===cl?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Sf(e,r,u)),!1;case 22:return a.flags|=65536,r===cl?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Sf(e,r,u)),!1}throw Error(s(435,a.tag))}return Sf(e,r,u),Ol(),!1}if(be)return n=Zn.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,r!==pu&&(e=Error(s(422),{cause:r}),Kr(li(e,a)))):(r!==pu&&(n=Error(s(423),{cause:r}),Kr(li(n,a))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,r=li(r,a),u=Zu(e.stateNode,r,u),Tu(e,u),$e!==4&&($e=2)),!1;var f=Error(s(520),{cause:r});if(f=li(f,a),go===null?go=[f]:go.push(f),$e!==4&&($e=2),n===null)return!0;r=li(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=u&-u,a.lanes|=e,e=Zu(a.stateNode,r,e),Tu(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(La===null||!La.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=Dm(u),Um(u,e,a,r),Tu(a,u),!1}a=a.return}while(a!==null);return!1}var Ku=Error(s(461)),rn=!1;function bn(e,n,a,r){n.child=e===null?zp(n,null,a,r):fs(n,e.child,a,r)}function Lm(e,n,a,r,u){a=a.render;var f=n.ref;if("ref"in r){var S={};for(var U in r)U!=="ref"&&(S[U]=r[U])}else S=r;return os(n),r=Uu(e,n,a,S,f,u),U=Lu(),e!==null&&!rn?(Nu(e,n,u),Zi(e,n,u)):(be&&U&&hu(n),n.flags|=1,bn(e,n,r,u),n.child)}function Nm(e,n,a,r,u){if(e===null){var f=a.type;return typeof f=="function"&&!cu(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,Om(e,n,f,r,u)):(e=il(a.type,null,r,n,n.mode,u),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!sf(e,u)){var S=f.memoizedProps;if(a=a.compare,a=a!==null?a:Yr,a(S,r)&&e.ref===n.ref)return Zi(e,n,u)}return n.flags|=1,e=ki(f,r),e.ref=n.ref,e.return=n,n.child=e}function Om(e,n,a,r,u){if(e!==null){var f=e.memoizedProps;if(Yr(f,r)&&e.ref===n.ref)if(rn=!1,n.pendingProps=r=f,sf(e,u))(e.flags&131072)!==0&&(rn=!0);else return n.lanes=e.lanes,Zi(e,n,u)}return Qu(e,n,a,r,u)}function zm(e,n,a,r){var u=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,u=0;r!==null;)u=u|r.lanes|r.childLanes,r=r.sibling;r=u&~f}else r=0,n.child=null;return Pm(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&ol(n,f!==null?f.cachePool:null),f!==null?Bp(n,f):wu(),Fp(n);else return r=n.lanes=536870912,Pm(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(ol(n,f.cachePool),Bp(n,f),Ra(),n.memoizedState=null):(e!==null&&ol(n,null),wu(),Ra());return bn(e,n,u,a),n.child}function lo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function Pm(e,n,a,r,u){var f=Su();return f=f===null?null:{parent:an._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&ol(n,null),wu(),Fp(n),e!==null&&Gs(e,n,r,!0),n.childLanes=u,null}function El(e,n){return n=Tl({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function Im(e,n,a){return fs(n,e.child,null,a),e=El(n,n.pendingProps),e.flags|=2,Kn(n),n.memoizedState=null,e}function Mx(e,n,a){var r=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(be){if(r.mode==="hidden")return e=El(n,r),n.lanes=536870912,lo(null,e);if(Cu(n),(e=qe)?(e=Z0(e,fi),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ya!==null?{id:Li,overflow:Ni}:null,retryLane:536870912,hydrationErrors:null},a=yp(e),a.return=n,n.child=a,Mn=n,qe=null)):e=null,e===null)throw Ma(n);return n.lanes=536870912,null}return El(n,r)}var f=e.memoizedState;if(f!==null){var S=f.dehydrated;if(Cu(n),u)if(n.flags&256)n.flags&=-257,n=Im(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(rn||Gs(e,n,a,!1),u=(a&e.childLanes)!==0,rn||u){if(r=ke,r!==null&&(S=Ui(r,a),S!==0&&S!==f.retryLane))throw f.retryLane=S,is(e,S),Gn(r,e,S),Ku;Ol(),n=Im(e,n,a)}else e=f.treeContext,qe=di(S.nextSibling),Mn=n,be=!0,Sa=null,fi=!1,e!==null&&Ep(n,e),n=El(n,r),n.flags|=4096;return n}return e=ki(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function bl(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function Qu(e,n,a,r,u){return os(n),a=Uu(e,n,a,r,void 0,u),r=Lu(),e!==null&&!rn?(Nu(e,n,u),Zi(e,n,u)):(be&&r&&hu(n),n.flags|=1,bn(e,n,a,u),n.child)}function Bm(e,n,a,r,u,f){return os(n),n.updateQueue=null,a=Gp(n,r,a,u),Hp(e),r=Lu(),e!==null&&!rn?(Nu(e,n,f),Zi(e,n,f)):(be&&r&&hu(n),n.flags|=1,bn(e,n,a,f),n.child)}function Fm(e,n,a,r,u){if(os(n),n.stateNode===null){var f=Is,S=a.contextType;typeof S=="object"&&S!==null&&(f=En(S)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=ju,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Eu(n),S=a.contextType,f.context=typeof S=="object"&&S!==null?En(S):Is,f.state=n.memoizedState,S=a.getDerivedStateFromProps,typeof S=="function"&&(Yu(n,a,S,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(S=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),S!==f.state&&ju.enqueueReplaceState(f,f.state,null),io(n,r,f,u),no(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var U=n.memoizedProps,q=ds(a,U);f.props=q;var ot=f.context,yt=a.contextType;S=Is,typeof yt=="object"&&yt!==null&&(S=En(yt));var Mt=a.getDerivedStateFromProps;yt=typeof Mt=="function"||typeof f.getSnapshotBeforeUpdate=="function",U=n.pendingProps!==U,yt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(U||ot!==S)&&Tm(n,f,r,S),ba=!1;var lt=n.memoizedState;f.state=lt,io(n,r,f,u),no(),ot=n.memoizedState,U||lt!==ot||ba?(typeof Mt=="function"&&(Yu(n,a,Mt,r),ot=n.memoizedState),(q=ba||bm(n,a,q,r,lt,ot,S))?(yt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=ot),f.props=r,f.state=ot,f.context=S,r=q):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,bu(e,n),S=n.memoizedProps,yt=ds(a,S),f.props=yt,Mt=n.pendingProps,lt=f.context,ot=a.contextType,q=Is,typeof ot=="object"&&ot!==null&&(q=En(ot)),U=a.getDerivedStateFromProps,(ot=typeof U=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(S!==Mt||lt!==q)&&Tm(n,f,r,q),ba=!1,lt=n.memoizedState,f.state=lt,io(n,r,f,u),no();var dt=n.memoizedState;S!==Mt||lt!==dt||ba||e!==null&&e.dependencies!==null&&sl(e.dependencies)?(typeof U=="function"&&(Yu(n,a,U,r),dt=n.memoizedState),(yt=ba||bm(n,a,yt,r,lt,dt,q)||e!==null&&e.dependencies!==null&&sl(e.dependencies))?(ot||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,dt,q),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,dt,q)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&lt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&lt===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=dt),f.props=r,f.state=dt,f.context=q,r=yt):(typeof f.componentDidUpdate!="function"||S===e.memoizedProps&&lt===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||S===e.memoizedProps&&lt===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,bl(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=fs(n,e.child,null,u),n.child=fs(n,null,a,u)):bn(e,n,a,u),n.memoizedState=f.state,e=n.child):e=Zi(e,n,u),e}function Hm(e,n,a,r){return ss(),n.flags|=256,bn(e,n,a,r),n.child}var Ju={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $u(e){return{baseLanes:e,cachePool:Cp()}}function tf(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=Jn),e}function Gm(e,n,a){var r=n.pendingProps,u=!1,f=(n.flags&128)!==0,S;if((S=f)||(S=e!==null&&e.memoizedState===null?!1:(en.current&2)!==0),S&&(u=!0,n.flags&=-129),S=(n.flags&32)!==0,n.flags&=-33,e===null){if(be){if(u?wa(n):Ra(),(e=qe)?(e=Z0(e,fi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:ya!==null?{id:Li,overflow:Ni}:null,retryLane:536870912,hydrationErrors:null},a=yp(e),a.return=n,n.child=a,Mn=n,qe=null)):e=null,e===null)throw Ma(n);return If(e)?n.lanes=32:n.lanes=536870912,null}var U=r.children;return r=r.fallback,u?(Ra(),u=n.mode,U=Tl({mode:"hidden",children:U},u),r=as(r,u,a,null),U.return=n,r.return=n,U.sibling=r,n.child=U,r=n.child,r.memoizedState=$u(a),r.childLanes=tf(e,S,a),n.memoizedState=Ju,lo(null,r)):(wa(n),ef(n,U))}var q=e.memoizedState;if(q!==null&&(U=q.dehydrated,U!==null)){if(f)n.flags&256?(wa(n),n.flags&=-257,n=nf(e,n,a)):n.memoizedState!==null?(Ra(),n.child=e.child,n.flags|=128,n=null):(Ra(),U=r.fallback,u=n.mode,r=Tl({mode:"visible",children:r.children},u),U=as(U,u,a,null),U.flags|=2,r.return=n,U.return=n,r.sibling=U,n.child=r,fs(n,e.child,null,a),r=n.child,r.memoizedState=$u(a),r.childLanes=tf(e,S,a),n.memoizedState=Ju,n=lo(null,r));else if(wa(n),If(U)){if(S=U.nextSibling&&U.nextSibling.dataset,S)var ot=S.dgst;S=ot,r=Error(s(419)),r.stack="",r.digest=S,Kr({value:r,source:null,stack:null}),n=nf(e,n,a)}else if(rn||Gs(e,n,a,!1),S=(a&e.childLanes)!==0,rn||S){if(S=ke,S!==null&&(r=Ui(S,a),r!==0&&r!==q.retryLane))throw q.retryLane=r,is(e,r),Gn(S,e,r),Ku;Pf(U)||Ol(),n=nf(e,n,a)}else Pf(U)?(n.flags|=192,n.child=e.child,n=null):(e=q.treeContext,qe=di(U.nextSibling),Mn=n,be=!0,Sa=null,fi=!1,e!==null&&Ep(n,e),n=ef(n,r.children),n.flags|=4096);return n}return u?(Ra(),U=r.fallback,u=n.mode,q=e.child,ot=q.sibling,r=ki(q,{mode:"hidden",children:r.children}),r.subtreeFlags=q.subtreeFlags&65011712,ot!==null?U=ki(ot,U):(U=as(U,u,a,null),U.flags|=2),U.return=n,r.return=n,r.sibling=U,n.child=r,lo(null,r),r=n.child,U=e.child.memoizedState,U===null?U=$u(a):(u=U.cachePool,u!==null?(q=an._currentValue,u=u.parent!==q?{parent:q,pool:q}:u):u=Cp(),U={baseLanes:U.baseLanes|a,cachePool:u}),r.memoizedState=U,r.childLanes=tf(e,S,a),n.memoizedState=Ju,lo(e.child,r)):(wa(n),a=e.child,e=a.sibling,a=ki(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(S=n.deletions,S===null?(n.deletions=[e],n.flags|=16):S.push(e)),n.child=a,n.memoizedState=null,a)}function ef(e,n){return n=Tl({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Tl(e,n){return e=jn(22,e,null,n),e.lanes=0,e}function nf(e,n,a){return fs(n,e.child,null,a),e=ef(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function Vm(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),_u(e.return,n,a)}function af(e,n,a,r,u,f){var S=e.memoizedState;S===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:u,treeForkCount:f}:(S.isBackwards=n,S.rendering=null,S.renderingStartTime=0,S.last=r,S.tail=a,S.tailMode=u,S.treeForkCount=f)}function km(e,n,a){var r=n.pendingProps,u=r.revealOrder,f=r.tail;r=r.children;var S=en.current,U=(S&2)!==0;if(U?(S=S&1|2,n.flags|=128):S&=1,ht(en,S),bn(e,n,r,a),r=be?Zr:0,!U&&e!==null&&(e.flags&128)!==0)t:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Vm(e,a,n);else if(e.tag===19)Vm(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break t;for(;e.sibling===null;){if(e.return===null||e.return===n)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"forwards":for(a=n.child,u=null;a!==null;)e=a.alternate,e!==null&&dl(e)===null&&(u=a),a=a.sibling;a=u,a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),af(n,!1,u,a,f,r);break;case"backwards":case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(e=u.alternate,e!==null&&dl(e)===null){n.child=u;break}e=u.sibling,u.sibling=a,a=u,u=e}af(n,!0,a,null,f,r);break;case"together":af(n,!1,null,null,void 0,r);break;default:n.memoizedState=null}return n.child}function Zi(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),Ua|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Gs(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=ki(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=ki(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function sf(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&sl(e)))}function Ex(e,n,a){switch(n.tag){case 3:Rt(n,n.stateNode.containerInfo),Ea(n,an,e.memoizedState.cache),ss();break;case 27:case 5:Xt(n);break;case 4:Rt(n,n.stateNode.containerInfo);break;case 10:Ea(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Cu(n),null;break;case 13:var r=n.memoizedState;if(r!==null)return r.dehydrated!==null?(wa(n),n.flags|=128,null):(a&n.child.childLanes)!==0?Gm(e,n,a):(wa(n),e=Zi(e,n,a),e!==null?e.sibling:null);wa(n);break;case 19:var u=(e.flags&128)!==0;if(r=(a&n.childLanes)!==0,r||(Gs(e,n,a,!1),r=(a&n.childLanes)!==0),u){if(r)return km(e,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),ht(en,en.current),r)break;return null;case 22:return n.lanes=0,zm(e,n,a,n.pendingProps);case 24:Ea(n,an,e.memoizedState.cache)}return Zi(e,n,a)}function Xm(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)rn=!0;else{if(!sf(e,a)&&(n.flags&128)===0)return rn=!1,Ex(e,n,a);rn=(e.flags&131072)!==0}else rn=!1,be&&(n.flags&1048576)!==0&&Mp(n,Zr,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(e=cs(n.elementType),n.type=e,typeof e=="function")cu(e)?(r=ds(e,r),n.tag=1,n=Fm(null,n,e,r,a)):(n.tag=0,n=Qu(null,n,e,r,a));else{if(e!=null){var u=e.$$typeof;if(u===w){n.tag=11,n=Lm(null,n,e,r,a);break t}else if(u===I){n.tag=14,n=Nm(null,n,e,r,a);break t}}throw n=j(e)||e,Error(s(306,n,""))}}return n;case 0:return Qu(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,u=ds(r,n.pendingProps),Fm(e,n,r,u,a);case 3:t:{if(Rt(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;u=f.element,bu(e,n),io(n,r,null,a);var S=n.memoizedState;if(r=S.cache,Ea(n,an,r),r!==f.cache&&vu(n,[an],a,!0),no(),r=S.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:S.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Hm(e,n,r,a);break t}else if(r!==u){u=li(Error(s(424)),n),Kr(u),n=Hm(e,n,r,a);break t}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(qe=di(e.firstChild),Mn=n,be=!0,Sa=null,fi=!0,a=zp(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling}else{if(ss(),r===u){n=Zi(e,n,a);break t}bn(e,n,r,a)}n=n.child}return n;case 26:return bl(e,n),e===null?(a=eg(n.type,null,n.pendingProps,null))?n.memoizedState=a:be||(a=n.type,e=n.pendingProps,r=Gl(gt.current).createElement(a),r[Qe]=n,r[yn]=e,Tn(r,a,e),zt(r),n.stateNode=r):n.memoizedState=eg(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return Xt(n),e===null&&be&&(r=n.stateNode=J0(n.type,n.pendingProps,gt.current),Mn=n,fi=!0,u=qe,Pa(n.type)?(Bf=u,qe=di(r.firstChild)):qe=u),bn(e,n,n.pendingProps.children,a),bl(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&be&&((u=r=qe)&&(r=$x(r,n.type,n.pendingProps,fi),r!==null?(n.stateNode=r,Mn=n,qe=di(r.firstChild),fi=!1,u=!0):u=!1),u||Ma(n)),Xt(n),u=n.type,f=n.pendingProps,S=e!==null?e.memoizedProps:null,r=f.children,Nf(u,f)?r=null:S!==null&&Nf(u,S)&&(n.flags|=32),n.memoizedState!==null&&(u=Uu(e,n,px,null,null,a),bo._currentValue=u),bl(e,n),bn(e,n,r,a),n.child;case 6:return e===null&&be&&((e=a=qe)&&(a=ty(a,n.pendingProps,fi),a!==null?(n.stateNode=a,Mn=n,qe=null,e=!0):e=!1),e||Ma(n)),null;case 13:return Gm(e,n,a);case 4:return Rt(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=fs(n,null,r,a):bn(e,n,r,a),n.child;case 11:return Lm(e,n,n.type,n.pendingProps,a);case 7:return bn(e,n,n.pendingProps,a),n.child;case 8:return bn(e,n,n.pendingProps.children,a),n.child;case 12:return bn(e,n,n.pendingProps.children,a),n.child;case 10:return r=n.pendingProps,Ea(n,n.type,r.value),bn(e,n,r.children,a),n.child;case 9:return u=n.type._context,r=n.pendingProps.children,os(n),u=En(u),r=r(u),n.flags|=1,bn(e,n,r,a),n.child;case 14:return Nm(e,n,n.type,n.pendingProps,a);case 15:return Om(e,n,n.type,n.pendingProps,a);case 19:return km(e,n,a);case 31:return Mx(e,n,a);case 22:return zm(e,n,a,n.pendingProps);case 24:return os(n),r=En(an),e===null?(u=Su(),u===null&&(u=ke,f=xu(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:r,cache:u},Eu(n),Ea(n,an,u)):((e.lanes&a)!==0&&(bu(e,n),io(n,null,null,a),no()),u=e.memoizedState,f=n.memoizedState,u.parent!==r?(u={parent:r,cache:r},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Ea(n,an,r)):(r=f.cache,Ea(n,an,r),r!==u.cache&&vu(n,[an],a,!0))),bn(e,n,n.pendingProps.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ki(e){e.flags|=4}function rf(e,n,a,r,u){if((n=(e.mode&32)!==0)&&(n=!1),n){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(_0())e.flags|=8192;else throw us=cl,Mu}else e.flags&=-16777217}function qm(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!rg(n))if(_0())e.flags|=8192;else throw us=cl,Mu}function Al(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?cn():536870912,e.lanes|=n,$s|=n)}function co(e,n){if(!be)switch(e.tailMode){case"hidden":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function We(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags&65011712,r|=u.flags&65011712,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)a|=u.lanes|u.childLanes,r|=u.subtreeFlags,r|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function bx(e,n,a){var r=n.pendingProps;switch(du(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return We(n),null;case 1:return We(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Wi(an),bt(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Hs(n)?Ki(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,mu())),We(n),null;case 26:var u=n.type,f=n.memoizedState;return e===null?(Ki(n),f!==null?(We(n),qm(n,f)):(We(n),rf(n,u,null,r,a))):f?f!==e.memoizedState?(Ki(n),We(n),qm(n,f)):(We(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ki(n),We(n),rf(n,u,e,r,a)),null;case 27:if(se(n),a=gt.current,u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),null}e=W.current,Hs(n)?bp(n):(e=J0(u,r,a),n.stateNode=e,Ki(n))}return We(n),null;case 5:if(se(n),u=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ki(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return We(n),null}if(f=W.current,Hs(n))bp(n);else{var S=Gl(gt.current);switch(f){case 1:f=S.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=S.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=S.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=S.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?S.createElement("select",{is:r.is}):S.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?S.createElement(u,{is:r.is}):S.createElement(u)}}f[Qe]=n,f[yn]=r;t:for(S=n.child;S!==null;){if(S.tag===5||S.tag===6)f.appendChild(S.stateNode);else if(S.tag!==4&&S.tag!==27&&S.child!==null){S.child.return=S,S=S.child;continue}if(S===n)break t;for(;S.sibling===null;){if(S.return===null||S.return===n)break t;S=S.return}S.sibling.return=S.return,S=S.sibling}n.stateNode=f;t:switch(Tn(f,u,r),u){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ki(n)}}return We(n),rf(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ki(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=gt.current,Hs(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,u=Mn,u!==null)switch(u.tag){case 27:case 5:r=u.memoizedProps}e[Qe]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||G0(e.nodeValue,a)),e||Ma(n,!0)}else e=Gl(e).createTextNode(r),e[Qe]=n,n.stateNode=e}return We(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Hs(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Qe]=n}else ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),e=!1}else a=mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(Kn(n),n):(Kn(n),null);if((n.flags&128)!==0)throw Error(s(558))}return We(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Hs(n),r!==null&&r.dehydrated!==null){if(e===null){if(!u)throw Error(s(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(s(317));u[Qe]=n}else ss(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;We(n),u=!1}else u=mu(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(Kn(n),n):(Kn(n),null)}return Kn(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,u=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(u=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==u&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Al(n,n.updateQueue),We(n),null);case 4:return bt(),e===null&&Rf(n.stateNode.containerInfo),We(n),null;case 10:return Wi(n.type),We(n),null;case 19:if(Q(en),r=n.memoizedState,r===null)return We(n),null;if(u=(n.flags&128)!==0,f=r.rendering,f===null)if(u)co(r,!1);else{if($e!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=dl(e),f!==null){for(n.flags|=128,co(r,!1),e=f.updateQueue,n.updateQueue=e,Al(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)xp(a,e),a=a.sibling;return ht(en,en.current&1|2),be&&Xi(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&st()>Ul&&(n.flags|=128,u=!0,co(r,!1),n.lanes=4194304)}else{if(!u)if(e=dl(f),e!==null){if(n.flags|=128,u=!0,e=e.updateQueue,n.updateQueue=e,Al(n,e),co(r,!0),r.tail===null&&r.tailMode==="hidden"&&!f.alternate&&!be)return We(n),null}else 2*st()-r.renderingStartTime>Ul&&a!==536870912&&(n.flags|=128,u=!0,co(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=st(),e.sibling=null,a=en.current,ht(en,u?a&1|2:a&1),be&&Xi(n,r.treeForkCount),e):(We(n),null);case 22:case 23:return Kn(n),Ru(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(We(n),n.subtreeFlags&6&&(n.flags|=8192)):We(n),a=n.updateQueue,a!==null&&Al(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&Q(ls),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),Wi(an),We(n),null;case 25:return null;case 30:return null}throw Error(s(156,n.tag))}function Tx(e,n){switch(du(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return Wi(an),bt(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return se(n),null;case 31:if(n.memoizedState!==null){if(Kn(n),n.alternate===null)throw Error(s(340));ss()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(Kn(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));ss()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Q(en),null;case 4:return bt(),null;case 10:return Wi(n.type),null;case 22:case 23:return Kn(n),Ru(),e!==null&&Q(ls),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return Wi(an),null;case 25:return null;default:return null}}function Wm(e,n){switch(du(n),n.tag){case 3:Wi(an),bt();break;case 26:case 27:case 5:se(n);break;case 4:bt();break;case 31:n.memoizedState!==null&&Kn(n);break;case 13:Kn(n);break;case 19:Q(en);break;case 10:Wi(n.type);break;case 22:case 23:Kn(n),Ru(),e!==null&&Q(ls);break;case 24:Wi(an)}}function uo(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var u=r.next;a=u;do{if((a.tag&e)===e){r=void 0;var f=a.create,S=a.inst;r=f(),S.destroy=r}a=a.next}while(a!==u)}}catch(U){ze(n,n.return,U)}}function Ca(e,n,a){try{var r=n.updateQueue,u=r!==null?r.lastEffect:null;if(u!==null){var f=u.next;r=f;do{if((r.tag&e)===e){var S=r.inst,U=S.destroy;if(U!==void 0){S.destroy=void 0,u=n;var q=a,ot=U;try{ot()}catch(yt){ze(u,q,yt)}}}r=r.next}while(r!==f)}}catch(yt){ze(n,n.return,yt)}}function Ym(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Ip(n,a)}catch(r){ze(e,e.return,r)}}}function jm(e,n,a){a.props=ds(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){ze(e,n,r)}}function fo(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(u){ze(e,n,u)}}function Oi(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(u){ze(e,n,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ze(e,n,u)}else a.current=null}function Zm(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break t;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(u){ze(e,e.return,u)}}function of(e,n,a){try{var r=e.stateNode;Yx(r,e.type,a,n),r[yn]=n}catch(u){ze(e,e.return,u)}}function Km(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Pa(e.type)||e.tag===4}function lf(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Km(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function cf(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(e,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(e),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Gi));else if(r!==4&&(r===27&&Pa(e.type)&&(a=e.stateNode,n=null),e=e.child,e!==null))for(cf(e,n,a),e=e.sibling;e!==null;)cf(e,n,a),e=e.sibling}function wl(e,n,a){var r=e.tag;if(r===5||r===6)e=e.stateNode,n?a.insertBefore(e,n):a.appendChild(e);else if(r!==4&&(r===27&&Pa(e.type)&&(a=e.stateNode),e=e.child,e!==null))for(wl(e,n,a),e=e.sibling;e!==null;)wl(e,n,a),e=e.sibling}function Qm(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);Tn(n,r,a),n[Qe]=e,n[yn]=a}catch(f){ze(e,e.return,f)}}var Qi=!1,on=!1,uf=!1,Jm=typeof WeakSet=="function"?WeakSet:Set,gn=null;function Ax(e,n){if(e=e.containerInfo,Uf=jl,e=up(e),nu(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else t:{a=(a=e.ownerDocument)&&a.defaultView||window;var r=a.getSelection&&a.getSelection();if(r&&r.rangeCount!==0){a=r.anchorNode;var u=r.anchorOffset,f=r.focusNode;r=r.focusOffset;try{a.nodeType,f.nodeType}catch{a=null;break t}var S=0,U=-1,q=-1,ot=0,yt=0,Mt=e,lt=null;e:for(;;){for(var dt;Mt!==a||u!==0&&Mt.nodeType!==3||(U=S+u),Mt!==f||r!==0&&Mt.nodeType!==3||(q=S+r),Mt.nodeType===3&&(S+=Mt.nodeValue.length),(dt=Mt.firstChild)!==null;)lt=Mt,Mt=dt;for(;;){if(Mt===e)break e;if(lt===a&&++ot===u&&(U=S),lt===f&&++yt===r&&(q=S),(dt=Mt.nextSibling)!==null)break;Mt=lt,lt=Mt.parentNode}Mt=dt}a=U===-1||q===-1?null:{start:U,end:q}}else a=null}a=a||{start:0,end:0}}else a=null;for(Lf={focusedElem:e,selectionRange:a},jl=!1,gn=n;gn!==null;)if(n=gn,e=n.child,(n.subtreeFlags&1028)!==0&&e!==null)e.return=n,gn=e;else for(;gn!==null;){switch(n=gn,f=n.alternate,e=n.flags,n.tag){case 0:if((e&4)!==0&&(e=n.updateQueue,e=e!==null?e.events:null,e!==null))for(a=0;a<e.length;a++)u=e[a],u.ref.impl=u.nextImpl;break;case 11:case 15:break;case 1:if((e&1024)!==0&&f!==null){e=void 0,a=n,u=f.memoizedProps,f=f.memoizedState,r=a.stateNode;try{var kt=ds(a.type,u);e=r.getSnapshotBeforeUpdate(kt,f),r.__reactInternalSnapshotBeforeUpdate=e}catch(Jt){ze(a,a.return,Jt)}}break;case 3:if((e&1024)!==0){if(e=n.stateNode.containerInfo,a=e.nodeType,a===9)zf(e);else if(a===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":zf(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=n.sibling,e!==null){e.return=n.return,gn=e;break}gn=n.return}}function $m(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:$i(e,a),r&4&&uo(5,a);break;case 1:if($i(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(S){ze(a,a.return,S)}else{var u=ds(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(u,n,e.__reactInternalSnapshotBeforeUpdate)}catch(S){ze(a,a.return,S)}}r&64&&Ym(a),r&512&&fo(a,a.return);break;case 3:if($i(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Ip(e,n)}catch(S){ze(a,a.return,S)}}break;case 27:n===null&&r&4&&Qm(a);case 26:case 5:$i(e,a),n===null&&r&4&&Zm(a),r&512&&fo(a,a.return);break;case 12:$i(e,a);break;case 31:$i(e,a),r&4&&n0(e,a);break;case 13:$i(e,a),r&4&&i0(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=zx.bind(null,a),ey(e,a))));break;case 22:if(r=a.memoizedState!==null||Qi,!r){n=n!==null&&n.memoizedState!==null||on,u=Qi;var f=on;Qi=r,(on=n)&&!f?ta(e,a,(a.subtreeFlags&8772)!==0):$i(e,a),Qi=u,on=f}break;case 30:break;default:$i(e,a)}}function t0(e){var n=e.alternate;n!==null&&(e.alternate=null,t0(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&ft(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Ze=null,In=!1;function Ji(e,n,a){for(a=a.child;a!==null;)e0(e,n,a),a=a.sibling}function e0(e,n,a){if(Zt&&typeof Zt.onCommitFiberUnmount=="function")try{Zt.onCommitFiberUnmount(Qt,a)}catch{}switch(a.tag){case 26:on||Oi(a,n),Ji(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:on||Oi(a,n);var r=Ze,u=In;Pa(a.type)&&(Ze=a.stateNode,In=!1),Ji(e,n,a),So(a.stateNode),Ze=r,In=u;break;case 5:on||Oi(a,n);case 6:if(r=Ze,u=In,Ze=null,Ji(e,n,a),Ze=r,In=u,Ze!==null)if(In)try{(Ze.nodeType===9?Ze.body:Ze.nodeName==="HTML"?Ze.ownerDocument.body:Ze).removeChild(a.stateNode)}catch(f){ze(a,n,f)}else try{Ze.removeChild(a.stateNode)}catch(f){ze(a,n,f)}break;case 18:Ze!==null&&(In?(e=Ze,Y0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),or(e)):Y0(Ze,a.stateNode));break;case 4:r=Ze,u=In,Ze=a.stateNode.containerInfo,In=!0,Ji(e,n,a),Ze=r,In=u;break;case 0:case 11:case 14:case 15:Ca(2,a,n),on||Ca(4,a,n),Ji(e,n,a);break;case 1:on||(Oi(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&jm(a,n,r)),Ji(e,n,a);break;case 21:Ji(e,n,a);break;case 22:on=(r=on)||a.memoizedState!==null,Ji(e,n,a),on=r;break;default:Ji(e,n,a)}}function n0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{or(e)}catch(a){ze(n,n.return,a)}}}function i0(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{or(e)}catch(a){ze(n,n.return,a)}}function wx(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new Jm),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new Jm),n;default:throw Error(s(435,e.tag))}}function Rl(e,n){var a=wx(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var u=Px.bind(null,e,r);r.then(u,u)}})}function Bn(e,n){var a=n.deletions;if(a!==null)for(var r=0;r<a.length;r++){var u=a[r],f=e,S=n,U=S;t:for(;U!==null;){switch(U.tag){case 27:if(Pa(U.type)){Ze=U.stateNode,In=!1;break t}break;case 5:Ze=U.stateNode,In=!1;break t;case 3:case 4:Ze=U.stateNode.containerInfo,In=!0;break t}U=U.return}if(Ze===null)throw Error(s(160));e0(f,S,u),Ze=null,In=!1,f=u.alternate,f!==null&&(f.return=null),u.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)a0(n,e),n=n.sibling}var Mi=null;function a0(e,n){var a=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:Bn(n,e),Fn(e),r&4&&(Ca(3,e,e.return),uo(3,e),Ca(5,e,e.return));break;case 1:Bn(n,e),Fn(e),r&512&&(on||a===null||Oi(a,a.return)),r&64&&Qi&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?r:a.concat(r))));break;case 26:var u=Mi;if(Bn(n,e),Fn(e),r&512&&(on||a===null||Oi(a,a.return)),r&4){var f=a!==null?a.memoizedState:null;if(r=e.memoizedState,a===null)if(r===null)if(e.stateNode===null){t:{r=e.type,a=e.memoizedProps,u=u.ownerDocument||u;e:switch(r){case"title":f=u.getElementsByTagName("title")[0],(!f||f[et]||f[Qe]||f.namespaceURI==="http://www.w3.org/2000/svg"||f.hasAttribute("itemprop"))&&(f=u.createElement(r),u.head.insertBefore(f,u.querySelector("head > title"))),Tn(f,r,a),f[Qe]=e,zt(f),r=f;break t;case"link":var S=ag("link","href",u).get(r+(a.href||""));if(S){for(var U=0;U<S.length;U++)if(f=S[U],f.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&f.getAttribute("rel")===(a.rel==null?null:a.rel)&&f.getAttribute("title")===(a.title==null?null:a.title)&&f.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){S.splice(U,1);break e}}f=u.createElement(r),Tn(f,r,a),u.head.appendChild(f);break;case"meta":if(S=ag("meta","content",u).get(r+(a.content||""))){for(U=0;U<S.length;U++)if(f=S[U],f.getAttribute("content")===(a.content==null?null:""+a.content)&&f.getAttribute("name")===(a.name==null?null:a.name)&&f.getAttribute("property")===(a.property==null?null:a.property)&&f.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&f.getAttribute("charset")===(a.charSet==null?null:a.charSet)){S.splice(U,1);break e}}f=u.createElement(r),Tn(f,r,a),u.head.appendChild(f);break;default:throw Error(s(468,r))}f[Qe]=e,zt(f),r=f}e.stateNode=r}else sg(u,e.type,e.stateNode);else e.stateNode=ig(u,r,e.memoizedProps);else f!==r?(f===null?a.stateNode!==null&&(a=a.stateNode,a.parentNode.removeChild(a)):f.count--,r===null?sg(u,e.type,e.stateNode):ig(u,r,e.memoizedProps)):r===null&&e.stateNode!==null&&of(e,e.memoizedProps,a.memoizedProps)}break;case 27:Bn(n,e),Fn(e),r&512&&(on||a===null||Oi(a,a.return)),a!==null&&r&4&&of(e,e.memoizedProps,a.memoizedProps);break;case 5:if(Bn(n,e),Fn(e),r&512&&(on||a===null||Oi(a,a.return)),e.flags&32){u=e.stateNode;try{Ds(u,"")}catch(kt){ze(e,e.return,kt)}}r&4&&e.stateNode!=null&&(u=e.memoizedProps,of(e,u,a!==null?a.memoizedProps:u)),r&1024&&(uf=!0);break;case 6:if(Bn(n,e),Fn(e),r&4){if(e.stateNode===null)throw Error(s(162));r=e.memoizedProps,a=e.stateNode;try{a.nodeValue=r}catch(kt){ze(e,e.return,kt)}}break;case 3:if(Xl=null,u=Mi,Mi=Vl(n.containerInfo),Bn(n,e),Mi=u,Fn(e),r&4&&a!==null&&a.memoizedState.isDehydrated)try{or(n.containerInfo)}catch(kt){ze(e,e.return,kt)}uf&&(uf=!1,s0(e));break;case 4:r=Mi,Mi=Vl(e.stateNode.containerInfo),Bn(n,e),Fn(e),Mi=r;break;case 12:Bn(n,e),Fn(e);break;case 31:Bn(n,e),Fn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Rl(e,r)));break;case 13:Bn(n,e),Fn(e),e.child.flags&8192&&e.memoizedState!==null!=(a!==null&&a.memoizedState!==null)&&(Dl=st()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Rl(e,r)));break;case 22:u=e.memoizedState!==null;var q=a!==null&&a.memoizedState!==null,ot=Qi,yt=on;if(Qi=ot||u,on=yt||q,Bn(n,e),on=yt,Qi=ot,Fn(e),r&8192)t:for(n=e.stateNode,n._visibility=u?n._visibility&-2:n._visibility|1,u&&(a===null||q||Qi||on||ps(e)),a=null,n=e;;){if(n.tag===5||n.tag===26){if(a===null){q=a=n;try{if(f=q.stateNode,u)S=f.style,typeof S.setProperty=="function"?S.setProperty("display","none","important"):S.display="none";else{U=q.stateNode;var Mt=q.memoizedProps.style,lt=Mt!=null&&Mt.hasOwnProperty("display")?Mt.display:null;U.style.display=lt==null||typeof lt=="boolean"?"":(""+lt).trim()}}catch(kt){ze(q,q.return,kt)}}}else if(n.tag===6){if(a===null){q=n;try{q.stateNode.nodeValue=u?"":q.memoizedProps}catch(kt){ze(q,q.return,kt)}}}else if(n.tag===18){if(a===null){q=n;try{var dt=q.stateNode;u?j0(dt,!0):j0(q.stateNode,!1)}catch(kt){ze(q,q.return,kt)}}}else if((n.tag!==22&&n.tag!==23||n.memoizedState===null||n===e)&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break t;for(;n.sibling===null;){if(n.return===null||n.return===e)break t;a===n&&(a=null),n=n.return}a===n&&(a=null),n.sibling.return=n.return,n=n.sibling}r&4&&(r=e.updateQueue,r!==null&&(a=r.retryQueue,a!==null&&(r.retryQueue=null,Rl(e,a))));break;case 19:Bn(n,e),Fn(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,Rl(e,r)));break;case 30:break;case 21:break;default:Bn(n,e),Fn(e)}}function Fn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(Km(r)){a=r;break}r=r.return}if(a==null)throw Error(s(160));switch(a.tag){case 27:var u=a.stateNode,f=lf(e);wl(e,f,u);break;case 5:var S=a.stateNode;a.flags&32&&(Ds(S,""),a.flags&=-33);var U=lf(e);wl(e,U,S);break;case 3:case 4:var q=a.stateNode.containerInfo,ot=lf(e);cf(e,ot,q);break;default:throw Error(s(161))}}catch(yt){ze(e,e.return,yt)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function s0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;s0(n),n.tag===5&&n.flags&1024&&n.stateNode.reset(),e=e.sibling}}function $i(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)$m(e,n.alternate,n),n=n.sibling}function ps(e){for(e=e.child;e!==null;){var n=e;switch(n.tag){case 0:case 11:case 14:case 15:Ca(4,n,n.return),ps(n);break;case 1:Oi(n,n.return);var a=n.stateNode;typeof a.componentWillUnmount=="function"&&jm(n,n.return,a),ps(n);break;case 27:So(n.stateNode);case 26:case 5:Oi(n,n.return),ps(n);break;case 22:n.memoizedState===null&&ps(n);break;case 30:ps(n);break;default:ps(n)}e=e.sibling}}function ta(e,n,a){for(a=a&&(n.subtreeFlags&8772)!==0,n=n.child;n!==null;){var r=n.alternate,u=e,f=n,S=f.flags;switch(f.tag){case 0:case 11:case 15:ta(u,f,a),uo(4,f);break;case 1:if(ta(u,f,a),r=f,u=r.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(ot){ze(r,r.return,ot)}if(r=f,u=r.updateQueue,u!==null){var U=r.stateNode;try{var q=u.shared.hiddenCallbacks;if(q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<q.length;u++)Pp(q[u],U)}catch(ot){ze(r,r.return,ot)}}a&&S&64&&Ym(f),fo(f,f.return);break;case 27:Qm(f);case 26:case 5:ta(u,f,a),a&&r===null&&S&4&&Zm(f),fo(f,f.return);break;case 12:ta(u,f,a);break;case 31:ta(u,f,a),a&&S&4&&n0(u,f);break;case 13:ta(u,f,a),a&&S&4&&i0(u,f);break;case 22:f.memoizedState===null&&ta(u,f,a),fo(f,f.return);break;case 30:break;default:ta(u,f,a)}n=n.sibling}}function ff(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Qr(a))}function hf(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Qr(e))}function Ei(e,n,a,r){if(n.subtreeFlags&10256)for(n=n.child;n!==null;)r0(e,n,a,r),n=n.sibling}function r0(e,n,a,r){var u=n.flags;switch(n.tag){case 0:case 11:case 15:Ei(e,n,a,r),u&2048&&uo(9,n);break;case 1:Ei(e,n,a,r);break;case 3:Ei(e,n,a,r),u&2048&&(e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Qr(e)));break;case 12:if(u&2048){Ei(e,n,a,r),e=n.stateNode;try{var f=n.memoizedProps,S=f.id,U=f.onPostCommit;typeof U=="function"&&U(S,n.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(q){ze(n,n.return,q)}}else Ei(e,n,a,r);break;case 31:Ei(e,n,a,r);break;case 13:Ei(e,n,a,r);break;case 23:break;case 22:f=n.stateNode,S=n.alternate,n.memoizedState!==null?f._visibility&2?Ei(e,n,a,r):ho(e,n):f._visibility&2?Ei(e,n,a,r):(f._visibility|=2,Ks(e,n,a,r,(n.subtreeFlags&10256)!==0||!1)),u&2048&&ff(S,n);break;case 24:Ei(e,n,a,r),u&2048&&hf(n.alternate,n);break;default:Ei(e,n,a,r)}}function Ks(e,n,a,r,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,S=n,U=a,q=r,ot=S.flags;switch(S.tag){case 0:case 11:case 15:Ks(f,S,U,q,u),uo(8,S);break;case 23:break;case 22:var yt=S.stateNode;S.memoizedState!==null?yt._visibility&2?Ks(f,S,U,q,u):ho(f,S):(yt._visibility|=2,Ks(f,S,U,q,u)),u&&ot&2048&&ff(S.alternate,S);break;case 24:Ks(f,S,U,q,u),u&&ot&2048&&hf(S.alternate,S);break;default:Ks(f,S,U,q,u)}n=n.sibling}}function ho(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,u=r.flags;switch(r.tag){case 22:ho(a,r),u&2048&&ff(r.alternate,r);break;case 24:ho(a,r),u&2048&&hf(r.alternate,r);break;default:ho(a,r)}n=n.sibling}}var po=8192;function Qs(e,n,a){if(e.subtreeFlags&po)for(e=e.child;e!==null;)o0(e,n,a),e=e.sibling}function o0(e,n,a){switch(e.tag){case 26:Qs(e,n,a),e.flags&po&&e.memoizedState!==null&&dy(a,Mi,e.memoizedState,e.memoizedProps);break;case 5:Qs(e,n,a);break;case 3:case 4:var r=Mi;Mi=Vl(e.stateNode.containerInfo),Qs(e,n,a),Mi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=po,po=16777216,Qs(e,n,a),po=r):Qs(e,n,a));break;default:Qs(e,n,a)}}function l0(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function mo(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];gn=r,u0(r,e)}l0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)c0(e),e=e.sibling}function c0(e){switch(e.tag){case 0:case 11:case 15:mo(e),e.flags&2048&&Ca(9,e,e.return);break;case 3:mo(e);break;case 12:mo(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Cl(e)):mo(e);break;default:mo(e)}}function Cl(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];gn=r,u0(r,e)}l0(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:Ca(8,n,n.return),Cl(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Cl(n));break;default:Cl(n)}e=e.sibling}}function u0(e,n){for(;gn!==null;){var a=gn;switch(a.tag){case 0:case 11:case 15:Ca(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Qr(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,gn=r;else t:for(a=e;gn!==null;){r=gn;var u=r.sibling,f=r.return;if(t0(r),r===a){gn=null;break t}if(u!==null){u.return=f,gn=u;break t}gn=f}}}var Rx={getCacheForType:function(e){var n=En(an),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return En(an).controller.signal}},Cx=typeof WeakMap=="function"?WeakMap:Map,De=0,ke=null,me=null,xe=0,Oe=0,Qn=null,Da=!1,Js=!1,df=!1,ea=0,$e=0,Ua=0,ms=0,pf=0,Jn=0,$s=0,go=null,Hn=null,mf=!1,Dl=0,f0=0,Ul=1/0,Ll=null,La=null,fn=0,Na=null,tr=null,na=0,gf=0,_f=null,h0=null,_o=0,vf=null;function $n(){return(De&2)!==0&&xe!==0?xe&-xe:z.T!==null?bf():Br()}function d0(){if(Jn===0)if((xe&536870912)===0||be){var e=xt;xt<<=1,(xt&3932160)===0&&(xt=262144),Jn=e}else Jn=536870912;return e=Zn.current,e!==null&&(e.flags|=32),Jn}function Gn(e,n,a){(e===ke&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)&&(er(e,0),Oa(e,xe,Jn,!1)),xn(e,a),((De&2)===0||e!==ke)&&(e===ke&&((De&2)===0&&(ms|=a),$e===4&&Oa(e,xe,Jn,!1)),zi(e))}function p0(e,n,a){if((De&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||ie(e,n),u=r?Lx(e,n):yf(e,n,!0),f=r;do{if(u===0){Js&&!r&&Oa(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!Dx(a)){u=yf(e,n,!1),f=!1;continue}if(u===2){if(f=n,e.errorRecoveryDisabledLanes&f)var S=0;else S=e.pendingLanes&-536870913,S=S!==0?S:S&536870912?536870912:0;if(S!==0){n=S;t:{var U=e;u=go;var q=U.current.memoizedState.isDehydrated;if(q&&(er(U,S).flags|=256),S=yf(U,S,!1),S!==2){if(df&&!q){U.errorRecoveryDisabledLanes|=f,ms|=f,u=4;break t}f=Hn,Hn=u,f!==null&&(Hn===null?Hn=f:Hn.push.apply(Hn,f))}u=S}if(f=!1,u!==2)continue}}if(u===1){er(e,0),Oa(e,n,0,!0);break}t:{switch(r=e,f=u,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n)break;case 6:Oa(r,n,Jn,!Da);break t;case 2:Hn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(u=Dl+300-st(),10<u)){if(Oa(r,n,Jn,!Da),Pt(r,0,!0)!==0)break t;na=n,r.timeoutHandle=q0(m0.bind(null,r,a,Hn,Ll,mf,n,Jn,ms,$s,Da,f,"Throttled",-0,0),u);break t}m0(r,a,Hn,Ll,mf,n,Jn,ms,$s,Da,f,null,-0,0)}}break}while(!0);zi(e)}function m0(e,n,a,r,u,f,S,U,q,ot,yt,Mt,lt,dt){if(e.timeoutHandle=-1,Mt=n.subtreeFlags,Mt&8192||(Mt&16785408)===16785408){Mt={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Gi},o0(n,f,Mt);var kt=(f&62914560)===f?Dl-st():(f&4194048)===f?f0-st():0;if(kt=py(Mt,kt),kt!==null){na=f,e.cancelPendingCommit=kt(E0.bind(null,e,n,f,a,r,u,S,U,q,yt,Mt,null,lt,dt)),Oa(e,f,S,!ot);return}}E0(e,n,f,a,r,u,S,U,q)}function Dx(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var u=a[r],f=u.getSnapshot;u=u.value;try{if(!Yn(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function Oa(e,n,a,r){n&=~pf,n&=~ms,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var u=n;0<u;){var f=31-ee(u),S=1<<f;r[f]=-1,u&=~S}a!==0&&Pr(e,a,n)}function Nl(){return(De&6)===0?(vo(0),!1):!0}function xf(){if(me!==null){if(Oe===0)var e=me.return;else e=me,qi=rs=null,Ou(e),qs=null,$r=0,e=me;for(;e!==null;)Wm(e.alternate,e),e=e.return;me=null}}function er(e,n){var a=e.timeoutHandle;a!==-1&&(e.timeoutHandle=-1,Kx(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),na=0,xf(),ke=e,me=a=ki(e.current,null),xe=n,Oe=0,Qn=null,Da=!1,Js=ie(e,n),df=!1,$s=Jn=pf=ms=Ua=$e=0,Hn=go=null,mf=!1,(n&8)!==0&&(n|=n&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=n;0<r;){var u=31-ee(r),f=1<<u;n|=e[u],r&=~f}return ea=n,tl(),a}function g0(e,n){ue=null,z.H=oo,n===Xs||n===ll?(n=Lp(),Oe=3):n===Mu?(n=Lp(),Oe=4):Oe=n===Ku?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,Qn=n,me===null&&($e=1,Ml(e,li(n,e.current)))}function _0(){var e=Zn.current;return e===null?!0:(xe&4194048)===xe?hi===null:(xe&62914560)===xe||(xe&536870912)!==0?e===hi:!1}function v0(){var e=z.H;return z.H=oo,e===null?oo:e}function x0(){var e=z.A;return z.A=Rx,e}function Ol(){$e=4,Da||(xe&4194048)!==xe&&Zn.current!==null||(Js=!0),(Ua&134217727)===0&&(ms&134217727)===0||ke===null||Oa(ke,xe,Jn,!1)}function yf(e,n,a){var r=De;De|=2;var u=v0(),f=x0();(ke!==e||xe!==n)&&(Ll=null,er(e,n)),n=!1;var S=$e;t:do try{if(Oe!==0&&me!==null){var U=me,q=Qn;switch(Oe){case 8:xf(),S=6;break t;case 3:case 2:case 9:case 6:Zn.current===null&&(n=!0);var ot=Oe;if(Oe=0,Qn=null,nr(e,U,q,ot),a&&Js){S=0;break t}break;default:ot=Oe,Oe=0,Qn=null,nr(e,U,q,ot)}}Ux(),S=$e;break}catch(yt){g0(e,yt)}while(!0);return n&&e.shellSuspendCounter++,qi=rs=null,De=r,z.H=u,z.A=f,me===null&&(ke=null,xe=0,tl()),S}function Ux(){for(;me!==null;)y0(me)}function Lx(e,n){var a=De;De|=2;var r=v0(),u=x0();ke!==e||xe!==n?(Ll=null,Ul=st()+500,er(e,n)):Js=ie(e,n);t:do try{if(Oe!==0&&me!==null){n=me;var f=Qn;e:switch(Oe){case 1:Oe=0,Qn=null,nr(e,n,f,1);break;case 2:case 9:if(Dp(f)){Oe=0,Qn=null,S0(n);break}n=function(){Oe!==2&&Oe!==9||ke!==e||(Oe=7),zi(e)},f.then(n,n);break t;case 3:Oe=7;break t;case 4:Oe=5;break t;case 7:Dp(f)?(Oe=0,Qn=null,S0(n)):(Oe=0,Qn=null,nr(e,n,f,7));break;case 5:var S=null;switch(me.tag){case 26:S=me.memoizedState;case 5:case 27:var U=me;if(S?rg(S):U.stateNode.complete){Oe=0,Qn=null;var q=U.sibling;if(q!==null)me=q;else{var ot=U.return;ot!==null?(me=ot,zl(ot)):me=null}break e}}Oe=0,Qn=null,nr(e,n,f,5);break;case 6:Oe=0,Qn=null,nr(e,n,f,6);break;case 8:xf(),$e=6;break t;default:throw Error(s(462))}}Nx();break}catch(yt){g0(e,yt)}while(!0);return qi=rs=null,z.H=r,z.A=u,De=a,me!==null?0:(ke=null,xe=0,tl(),$e)}function Nx(){for(;me!==null&&!A();)y0(me)}function y0(e){var n=Xm(e.alternate,e,ea);e.memoizedProps=e.pendingProps,n===null?zl(e):me=n}function S0(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=Bm(a,n,n.pendingProps,n.type,void 0,xe);break;case 11:n=Bm(a,n,n.pendingProps,n.type.render,n.ref,xe);break;case 5:Ou(n);default:Wm(a,n),n=me=xp(n,ea),n=Xm(a,n,ea)}e.memoizedProps=e.pendingProps,n===null?zl(e):me=n}function nr(e,n,a,r){qi=rs=null,Ou(n),qs=null,$r=0;var u=n.return;try{if(Sx(e,u,n,a,xe)){$e=1,Ml(e,li(a,e.current)),me=null;return}}catch(f){if(u!==null)throw me=u,f;$e=1,Ml(e,li(a,e.current)),me=null;return}n.flags&32768?(be||r===1?e=!0:Js||(xe&536870912)!==0?e=!1:(Da=e=!0,(r===2||r===9||r===3||r===6)&&(r=Zn.current,r!==null&&r.tag===13&&(r.flags|=16384))),M0(n,e)):zl(n)}function zl(e){var n=e;do{if((n.flags&32768)!==0){M0(n,Da);return}e=n.return;var a=bx(n.alternate,n,ea);if(a!==null){me=a;return}if(n=n.sibling,n!==null){me=n;return}me=n=e}while(n!==null);$e===0&&($e=5)}function M0(e,n){do{var a=Tx(e.alternate,e);if(a!==null){a.flags&=32767,me=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){me=e;return}me=e=a}while(e!==null);$e=6,me=null}function E0(e,n,a,r,u,f,S,U,q){e.cancelPendingCommit=null;do Pl();while(fn!==0);if((De&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));if(f=n.lanes|n.childLanes,f|=ou,vi(e,a,f,S,U,q),e===ke&&(me=ke=null,xe=0),tr=n,Na=e,na=a,gf=f,_f=u,h0=r,(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,Ix(Ct,function(){return R0(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=z.T,z.T=null,u=F.p,F.p=2,S=De,De|=4;try{Ax(e,n,a)}finally{De=S,F.p=u,z.T=r}}fn=1,b0(),T0(),A0()}}function b0(){if(fn===1){fn=0;var e=Na,n=tr,a=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||a){a=z.T,z.T=null;var r=F.p;F.p=2;var u=De;De|=4;try{a0(n,e);var f=Lf,S=up(e.containerInfo),U=f.focusedElem,q=f.selectionRange;if(S!==U&&U&&U.ownerDocument&&cp(U.ownerDocument.documentElement,U)){if(q!==null&&nu(U)){var ot=q.start,yt=q.end;if(yt===void 0&&(yt=ot),"selectionStart"in U)U.selectionStart=ot,U.selectionEnd=Math.min(yt,U.value.length);else{var Mt=U.ownerDocument||document,lt=Mt&&Mt.defaultView||window;if(lt.getSelection){var dt=lt.getSelection(),kt=U.textContent.length,Jt=Math.min(q.start,kt),He=q.end===void 0?Jt:Math.min(q.end,kt);!dt.extend&&Jt>He&&(S=He,He=Jt,Jt=S);var it=lp(U,Jt),Y=lp(U,He);if(it&&Y&&(dt.rangeCount!==1||dt.anchorNode!==it.node||dt.anchorOffset!==it.offset||dt.focusNode!==Y.node||dt.focusOffset!==Y.offset)){var rt=Mt.createRange();rt.setStart(it.node,it.offset),dt.removeAllRanges(),Jt>He?(dt.addRange(rt),dt.extend(Y.node,Y.offset)):(rt.setEnd(Y.node,Y.offset),dt.addRange(rt))}}}}for(Mt=[],dt=U;dt=dt.parentNode;)dt.nodeType===1&&Mt.push({element:dt,left:dt.scrollLeft,top:dt.scrollTop});for(typeof U.focus=="function"&&U.focus(),U=0;U<Mt.length;U++){var St=Mt[U];St.element.scrollLeft=St.left,St.element.scrollTop=St.top}}jl=!!Uf,Lf=Uf=null}finally{De=u,F.p=r,z.T=a}}e.current=n,fn=2}}function T0(){if(fn===2){fn=0;var e=Na,n=tr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=z.T,z.T=null;var r=F.p;F.p=2;var u=De;De|=4;try{$m(e,n.alternate,n)}finally{De=u,F.p=r,z.T=a}}fn=3}}function A0(){if(fn===4||fn===3){fn=0,Z();var e=Na,n=tr,a=na,r=h0;(n.subtreeFlags&10256)!==0||(n.flags&10256)!==0?fn=5:(fn=0,tr=Na=null,w0(e,e.pendingLanes));var u=e.pendingLanes;if(u===0&&(La=null),Cs(a),n=n.stateNode,Zt&&typeof Zt.onCommitFiberRoot=="function")try{Zt.onCommitFiberRoot(Qt,n,void 0,(n.current.flags&128)===128)}catch{}if(r!==null){n=z.T,u=F.p,F.p=2,z.T=null;try{for(var f=e.onRecoverableError,S=0;S<r.length;S++){var U=r[S];f(U.value,{componentStack:U.stack})}}finally{z.T=n,F.p=u}}(na&3)!==0&&Pl(),zi(e),u=e.pendingLanes,(a&261930)!==0&&(u&42)!==0?e===vf?_o++:(_o=0,vf=e):_o=0,vo(0)}}function w0(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Qr(n)))}function Pl(){return b0(),T0(),A0(),R0()}function R0(){if(fn!==5)return!1;var e=Na,n=gf;gf=0;var a=Cs(na),r=z.T,u=F.p;try{F.p=32>a?32:a,z.T=null,a=_f,_f=null;var f=Na,S=na;if(fn=0,tr=Na=null,na=0,(De&6)!==0)throw Error(s(331));var U=De;if(De|=4,c0(f.current),r0(f,f.current,S,a),De=U,vo(0,!1),Zt&&typeof Zt.onPostCommitFiberRoot=="function")try{Zt.onPostCommitFiberRoot(Qt,f)}catch{}return!0}finally{F.p=u,z.T=r,w0(e,n)}}function C0(e,n,a){n=li(a,n),n=Zu(e.stateNode,n,2),e=Aa(e,n,2),e!==null&&(xn(e,2),zi(e))}function ze(e,n,a){if(e.tag===3)C0(e,e,a);else for(;n!==null;){if(n.tag===3){C0(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(La===null||!La.has(r))){e=li(a,e),a=Dm(2),r=Aa(n,a,2),r!==null&&(Um(a,r,n,e),xn(r,2),zi(r));break}}n=n.return}}function Sf(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new Cx;var u=new Set;r.set(n,u)}else u=r.get(n),u===void 0&&(u=new Set,r.set(n,u));u.has(a)||(df=!0,u.add(a),e=Ox.bind(null,e,n,a),n.then(e,e))}function Ox(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,ke===e&&(xe&a)===a&&($e===4||$e===3&&(xe&62914560)===xe&&300>st()-Dl?(De&2)===0&&er(e,0):pf|=a,$s===xe&&($s=0)),zi(e)}function D0(e,n){n===0&&(n=cn()),e=is(e,n),e!==null&&(xn(e,n),zi(e))}function zx(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),D0(e,a)}function Px(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,u=e.memoizedState;u!==null&&(a=u.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),D0(e,a)}function Ix(e,n){return jt(e,n)}var Il=null,ir=null,Mf=!1,Bl=!1,Ef=!1,za=0;function zi(e){e!==ir&&e.next===null&&(ir===null?Il=ir=e:ir=ir.next=e),Bl=!0,Mf||(Mf=!0,Fx())}function vo(e,n){if(!Ef&&Bl){Ef=!0;do for(var a=!1,r=Il;r!==null;){if(e!==0){var u=r.pendingLanes;if(u===0)var f=0;else{var S=r.suspendedLanes,U=r.pingedLanes;f=(1<<31-ee(42|e)+1)-1,f&=u&~(S&~U),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,O0(r,f))}else f=xe,f=Pt(r,r===ke?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||ie(r,f)||(a=!0,O0(r,f));r=r.next}while(a);Ef=!1}}function Bx(){U0()}function U0(){Bl=Mf=!1;var e=0;za!==0&&Zx()&&(e=za);for(var n=st(),a=null,r=Il;r!==null;){var u=r.next,f=L0(r,n);f===0?(r.next=null,a===null?Il=u:a.next=u,u===null&&(ir=a)):(a=r,(e!==0||(f&3)!==0)&&(Bl=!0)),r=u}fn!==0&&fn!==5||vo(e),za!==0&&(za=0)}function L0(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,u=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var S=31-ee(f),U=1<<S,q=u[S];q===-1?((U&a)===0||(U&r)!==0)&&(u[S]=je(U,n)):q<=n&&(e.expiredLanes|=U),f&=~U}if(n=ke,a=xe,a=Pt(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(Oe===2||Oe===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&O(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||ie(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&O(r),Cs(a)){case 2:case 8:a=Bt;break;case 32:a=Ct;break;case 268435456:a=ve;break;default:a=Ct}return r=N0.bind(null,e),a=jt(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&O(r),e.callbackPriority=2,e.callbackNode=null,2}function N0(e,n){if(fn!==0&&fn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Pl()&&e.callbackNode!==a)return null;var r=xe;return r=Pt(e,e===ke?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(p0(e,r,n),L0(e,st()),e.callbackNode!=null&&e.callbackNode===a?N0.bind(null,e):null)}function O0(e,n){if(Pl())return null;p0(e,n,!0)}function Fx(){Qx(function(){(De&6)!==0?jt(mt,Bx):U0()})}function bf(){if(za===0){var e=Vs;e===0&&(e=Lt,Lt<<=1,(Lt&261888)===0&&(Lt=256)),za=e}return za}function z0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Wo(""+e)}function P0(e,n){var a=n.ownerDocument.createElement("input");return a.name=n.name,a.value=n.value,e.id&&a.setAttribute("form",e.id),n.parentNode.insertBefore(a,n),e=new FormData(e),a.parentNode.removeChild(a),e}function Hx(e,n,a,r,u){if(n==="submit"&&a&&a.stateNode===u){var f=z0((u[yn]||null).action),S=r.submitter;S&&(n=(n=S[yn]||null)?z0(n.formAction):S.getAttribute("formAction"),n!==null&&(f=n,S=null));var U=new Ko("action","action",null,r,u);e.push({event:U,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(za!==0){var q=S?P0(u,S):new FormData(u);ku(a,{pending:!0,data:q,method:u.method,action:f},null,q)}}else typeof f=="function"&&(U.preventDefault(),q=S?P0(u,S):new FormData(u),ku(a,{pending:!0,data:q,method:u.method,action:f},f,q))},currentTarget:u}]})}}for(var Tf=0;Tf<ru.length;Tf++){var Af=ru[Tf],Gx=Af.toLowerCase(),Vx=Af[0].toUpperCase()+Af.slice(1);Si(Gx,"on"+Vx)}Si(dp,"onAnimationEnd"),Si(pp,"onAnimationIteration"),Si(mp,"onAnimationStart"),Si("dblclick","onDoubleClick"),Si("focusin","onFocus"),Si("focusout","onBlur"),Si(ax,"onTransitionRun"),Si(sx,"onTransitionStart"),Si(rx,"onTransitionCancel"),Si(gp,"onTransitionEnd"),Vt("onMouseEnter",["mouseout","mouseover"]),Vt("onMouseLeave",["mouseout","mouseover"]),Vt("onPointerEnter",["pointerout","pointerover"]),Vt("onPointerLeave",["pointerout","pointerover"]),$t("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),$t("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),$t("onBeforeInput",["compositionend","keypress","textInput","paste"]),$t("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),$t("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),$t("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var xo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),kx=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(xo));function I0(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],u=r.event;r=r.listeners;t:{var f=void 0;if(n)for(var S=r.length-1;0<=S;S--){var U=r[S],q=U.instance,ot=U.currentTarget;if(U=U.listener,q!==f&&u.isPropagationStopped())break t;f=U,u.currentTarget=ot;try{f(u)}catch(yt){$o(yt)}u.currentTarget=null,f=q}else for(S=0;S<r.length;S++){if(U=r[S],q=U.instance,ot=U.currentTarget,U=U.listener,q!==f&&u.isPropagationStopped())break t;f=U,u.currentTarget=ot;try{f(u)}catch(yt){$o(yt)}u.currentTarget=null,f=q}}}}function ge(e,n){var a=n[Fr];a===void 0&&(a=n[Fr]=new Set);var r=e+"__bubble";a.has(r)||(B0(n,e,2,!1),a.add(r))}function wf(e,n,a){var r=0;n&&(r|=4),B0(a,e,r,n)}var Fl="_reactListening"+Math.random().toString(36).slice(2);function Rf(e){if(!e[Fl]){e[Fl]=!0,qt.forEach(function(a){a!=="selectionchange"&&(kx.has(a)||wf(a,!1,e),wf(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Fl]||(n[Fl]=!0,wf("selectionchange",!1,n))}}function B0(e,n,a,r){switch(dg(n)){case 2:var u=_y;break;case 8:u=vy;break;default:u=kf}a=u.bind(null,n,a,e),u=void 0,!Yc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),r?u!==void 0?e.addEventListener(n,a,{capture:!0,passive:u}):e.addEventListener(n,a,!0):u!==void 0?e.addEventListener(n,a,{passive:u}):e.addEventListener(n,a,!1)}function Cf(e,n,a,r,u){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var S=r.tag;if(S===3||S===4){var U=r.stateNode.containerInfo;if(U===u)break;if(S===4)for(S=r.return;S!==null;){var q=S.tag;if((q===3||q===4)&&S.stateNode.containerInfo===u)return;S=S.return}for(;U!==null;){if(S=ct(U),S===null)return;if(q=S.tag,q===5||q===6||q===26||q===27){r=f=S;continue t}U=U.parentNode}}r=r.return}kd(function(){var ot=f,yt=qc(a),Mt=[];t:{var lt=_p.get(e);if(lt!==void 0){var dt=Ko,kt=e;switch(e){case"keypress":if(jo(a)===0)break t;case"keydown":case"keyup":dt=Pv;break;case"focusin":kt="focus",dt=Qc;break;case"focusout":kt="blur",dt=Qc;break;case"beforeblur":case"afterblur":dt=Qc;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":dt=Wd;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":dt=bv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":dt=Fv;break;case dp:case pp:case mp:dt=wv;break;case gp:dt=Gv;break;case"scroll":case"scrollend":dt=Mv;break;case"wheel":dt=kv;break;case"copy":case"cut":case"paste":dt=Cv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":dt=jd;break;case"toggle":case"beforetoggle":dt=qv}var Jt=(n&4)!==0,He=!Jt&&(e==="scroll"||e==="scrollend"),it=Jt?lt!==null?lt+"Capture":null:lt;Jt=[];for(var Y=ot,rt;Y!==null;){var St=Y;if(rt=St.stateNode,St=St.tag,St!==5&&St!==26&&St!==27||rt===null||it===null||(St=Hr(Y,it),St!=null&&Jt.push(yo(Y,St,rt))),He)break;Y=Y.return}0<Jt.length&&(lt=new dt(lt,kt,null,a,yt),Mt.push({event:lt,listeners:Jt}))}}if((n&7)===0){t:{if(lt=e==="mouseover"||e==="pointerover",dt=e==="mouseout"||e==="pointerout",lt&&a!==Xc&&(kt=a.relatedTarget||a.fromElement)&&(ct(kt)||kt[Fi]))break t;if((dt||lt)&&(lt=yt.window===yt?yt:(lt=yt.ownerDocument)?lt.defaultView||lt.parentWindow:window,dt?(kt=a.relatedTarget||a.toElement,dt=ot,kt=kt?ct(kt):null,kt!==null&&(He=c(kt),Jt=kt.tag,kt!==He||Jt!==5&&Jt!==27&&Jt!==6)&&(kt=null)):(dt=null,kt=ot),dt!==kt)){if(Jt=Wd,St="onMouseLeave",it="onMouseEnter",Y="mouse",(e==="pointerout"||e==="pointerover")&&(Jt=jd,St="onPointerLeave",it="onPointerEnter",Y="pointer"),He=dt==null?lt:Tt(dt),rt=kt==null?lt:Tt(kt),lt=new Jt(St,Y+"leave",dt,a,yt),lt.target=He,lt.relatedTarget=rt,St=null,ct(yt)===ot&&(Jt=new Jt(it,Y+"enter",kt,a,yt),Jt.target=rt,Jt.relatedTarget=He,St=Jt),He=St,dt&&kt)e:{for(Jt=Xx,it=dt,Y=kt,rt=0,St=it;St;St=Jt(St))rt++;St=0;for(var Kt=Y;Kt;Kt=Jt(Kt))St++;for(;0<rt-St;)it=Jt(it),rt--;for(;0<St-rt;)Y=Jt(Y),St--;for(;rt--;){if(it===Y||Y!==null&&it===Y.alternate){Jt=it;break e}it=Jt(it),Y=Jt(Y)}Jt=null}else Jt=null;dt!==null&&F0(Mt,lt,dt,Jt,!1),kt!==null&&He!==null&&F0(Mt,He,kt,Jt,!0)}}t:{if(lt=ot?Tt(ot):window,dt=lt.nodeName&&lt.nodeName.toLowerCase(),dt==="select"||dt==="input"&&lt.type==="file")var Re=np;else if(tp(lt))if(ip)Re=ex;else{Re=$v;var Yt=Jv}else dt=lt.nodeName,!dt||dt.toLowerCase()!=="input"||lt.type!=="checkbox"&&lt.type!=="radio"?ot&&kc(ot.elementType)&&(Re=np):Re=tx;if(Re&&(Re=Re(e,ot))){ep(Mt,Re,a,yt);break t}Yt&&Yt(e,lt,ot),e==="focusout"&&ot&&lt.type==="number"&&ot.memoizedProps.value!=null&&ri(lt,"number",lt.value)}switch(Yt=ot?Tt(ot):window,e){case"focusin":(tp(Yt)||Yt.contentEditable==="true")&&(Os=Yt,iu=ot,jr=null);break;case"focusout":jr=iu=Os=null;break;case"mousedown":au=!0;break;case"contextmenu":case"mouseup":case"dragend":au=!1,fp(Mt,a,yt);break;case"selectionchange":if(ix)break;case"keydown":case"keyup":fp(Mt,a,yt)}var fe;if($c)t:{switch(e){case"compositionstart":var ye="onCompositionStart";break t;case"compositionend":ye="onCompositionEnd";break t;case"compositionupdate":ye="onCompositionUpdate";break t}ye=void 0}else Ns?Jd(e,a)&&(ye="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(ye="onCompositionStart");ye&&(Zd&&a.locale!=="ko"&&(Ns||ye!=="onCompositionStart"?ye==="onCompositionEnd"&&Ns&&(fe=Xd()):(xa=yt,jc="value"in xa?xa.value:xa.textContent,Ns=!0)),Yt=Hl(ot,ye),0<Yt.length&&(ye=new Yd(ye,e,null,a,yt),Mt.push({event:ye,listeners:Yt}),fe?ye.data=fe:(fe=$d(a),fe!==null&&(ye.data=fe)))),(fe=Yv?jv(e,a):Zv(e,a))&&(ye=Hl(ot,"onBeforeInput"),0<ye.length&&(Yt=new Yd("onBeforeInput","beforeinput",null,a,yt),Mt.push({event:Yt,listeners:ye}),Yt.data=fe)),Hx(Mt,e,ot,a,yt)}I0(Mt,n)})}function yo(e,n,a){return{instance:e,listener:n,currentTarget:a}}function Hl(e,n){for(var a=n+"Capture",r=[];e!==null;){var u=e,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Hr(e,a),u!=null&&r.unshift(yo(e,u,f)),u=Hr(e,n),u!=null&&r.push(yo(e,u,f))),e.tag===3)return r;e=e.return}return[]}function Xx(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function F0(e,n,a,r,u){for(var f=n._reactName,S=[];a!==null&&a!==r;){var U=a,q=U.alternate,ot=U.stateNode;if(U=U.tag,q!==null&&q===r)break;U!==5&&U!==26&&U!==27||ot===null||(q=ot,u?(ot=Hr(a,f),ot!=null&&S.unshift(yo(a,ot,q))):u||(ot=Hr(a,f),ot!=null&&S.push(yo(a,ot,q)))),a=a.return}S.length!==0&&e.push({event:n,listeners:S})}var qx=/\r\n?/g,Wx=/\u0000|\uFFFD/g;function H0(e){return(typeof e=="string"?e:""+e).replace(qx,`
`).replace(Wx,"")}function G0(e,n){return n=H0(n),H0(e)===n}function Fe(e,n,a,r,u,f){switch(a){case"children":typeof r=="string"?n==="body"||n==="textarea"&&r===""||Ds(e,r):(typeof r=="number"||typeof r=="bigint")&&n!=="body"&&Ds(e,""+r);break;case"className":Wt(e,"class",r);break;case"tabIndex":Wt(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Wt(e,a,r);break;case"style":Gd(e,r,f);break;case"data":if(n!=="object"){Wt(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Wo(""+r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&Fe(e,n,"name",u.name,u,null),Fe(e,n,"formEncType",u.formEncType,u,null),Fe(e,n,"formMethod",u.formMethod,u,null),Fe(e,n,"formTarget",u.formTarget,u,null)):(Fe(e,n,"encType",u.encType,u,null),Fe(e,n,"method",u.method,u,null),Fe(e,n,"target",u.target,u,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Wo(""+r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=Gi);break;case"onScroll":r!=null&&ge("scroll",e);break;case"onScrollEnd":r!=null&&ge("scrollend",e);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Wo(""+r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""+r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":ge("beforetoggle",e),ge("toggle",e),Ee(e,"popover",r);break;case"xlinkActuate":un(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":un(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":un(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":un(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":un(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":un(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":un(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":un(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":un(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ee(e,"is",r);break;case"innerText":case"textContent":break;default:(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")&&(a=yv.get(a)||a,Ee(e,a,r))}}function Df(e,n,a,r,u,f){switch(a){case"style":Gd(e,r,f);break;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(u.children!=null)throw Error(s(60));e.innerHTML=a}}break;case"children":typeof r=="string"?Ds(e,r):(typeof r=="number"||typeof r=="bigint")&&Ds(e,""+r);break;case"onScroll":r!=null&&ge("scroll",e);break;case"onScrollEnd":r!=null&&ge("scrollend",e);break;case"onClick":r!=null&&(e.onclick=Gi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!ae.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),n=a.slice(2,u?a.length-7:void 0),f=e[yn]||null,f=f!=null?f[a]:null,typeof f=="function"&&e.removeEventListener(n,f,u),typeof r=="function")){typeof f!="function"&&f!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(n,r,u);break t}a in e?e[a]=r:r===!0?e.setAttribute(a,""):Ee(e,a,r)}}}function Tn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ge("error",e),ge("load",e);var r=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var S=a[f];if(S!=null)switch(f){case"src":r=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(e,n,f,S,a,null)}}u&&Fe(e,n,"srcSet",a.srcSet,a,null),r&&Fe(e,n,"src",a.src,a,null);return;case"input":ge("invalid",e);var U=f=S=u=null,q=null,ot=null;for(r in a)if(a.hasOwnProperty(r)){var yt=a[r];if(yt!=null)switch(r){case"name":u=yt;break;case"type":S=yt;break;case"checked":q=yt;break;case"defaultChecked":ot=yt;break;case"value":f=yt;break;case"defaultValue":U=yt;break;case"children":case"dangerouslySetInnerHTML":if(yt!=null)throw Error(s(137,n));break;default:Fe(e,n,r,yt,a,null)}}yi(e,f,U,q,ot,S,u,!1);return;case"select":ge("invalid",e),r=S=f=null;for(u in a)if(a.hasOwnProperty(u)&&(U=a[u],U!=null))switch(u){case"value":f=U;break;case"defaultValue":S=U;break;case"multiple":r=U;default:Fe(e,n,u,U,a,null)}n=f,a=S,e.multiple=!!r,n!=null?Hi(e,!!r,n,!1):a!=null&&Hi(e,!!r,a,!0);return;case"textarea":ge("invalid",e),f=u=r=null;for(S in a)if(a.hasOwnProperty(S)&&(U=a[S],U!=null))switch(S){case"value":r=U;break;case"defaultValue":u=U;break;case"children":f=U;break;case"dangerouslySetInnerHTML":if(U!=null)throw Error(s(91));break;default:Fe(e,n,S,U,a,null)}Fd(e,r,u,f);return;case"option":for(q in a)if(a.hasOwnProperty(q)&&(r=a[q],r!=null))switch(q){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Fe(e,n,q,r,a,null)}return;case"dialog":ge("beforetoggle",e),ge("toggle",e),ge("cancel",e),ge("close",e);break;case"iframe":case"object":ge("load",e);break;case"video":case"audio":for(r=0;r<xo.length;r++)ge(xo[r],e);break;case"image":ge("error",e),ge("load",e);break;case"details":ge("toggle",e);break;case"embed":case"source":case"link":ge("error",e),ge("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(ot in a)if(a.hasOwnProperty(ot)&&(r=a[ot],r!=null))switch(ot){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Fe(e,n,ot,r,a,null)}return;default:if(kc(n)){for(yt in a)a.hasOwnProperty(yt)&&(r=a[yt],r!==void 0&&Df(e,n,yt,r,a,void 0));return}}for(U in a)a.hasOwnProperty(U)&&(r=a[U],r!=null&&Fe(e,n,U,r,a,null))}function Yx(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,S=null,U=null,q=null,ot=null,yt=null;for(dt in a){var Mt=a[dt];if(a.hasOwnProperty(dt)&&Mt!=null)switch(dt){case"checked":break;case"value":break;case"defaultValue":q=Mt;default:r.hasOwnProperty(dt)||Fe(e,n,dt,null,r,Mt)}}for(var lt in r){var dt=r[lt];if(Mt=a[lt],r.hasOwnProperty(lt)&&(dt!=null||Mt!=null))switch(lt){case"type":f=dt;break;case"name":u=dt;break;case"checked":ot=dt;break;case"defaultChecked":yt=dt;break;case"value":S=dt;break;case"defaultValue":U=dt;break;case"children":case"dangerouslySetInnerHTML":if(dt!=null)throw Error(s(137,n));break;default:dt!==Mt&&Fe(e,n,lt,dt,r,Mt)}}wn(e,S,U,q,ot,yt,f,u);return;case"select":dt=S=U=lt=null;for(f in a)if(q=a[f],a.hasOwnProperty(f)&&q!=null)switch(f){case"value":break;case"multiple":dt=q;default:r.hasOwnProperty(f)||Fe(e,n,f,null,r,q)}for(u in r)if(f=r[u],q=a[u],r.hasOwnProperty(u)&&(f!=null||q!=null))switch(u){case"value":lt=f;break;case"defaultValue":U=f;break;case"multiple":S=f;default:f!==q&&Fe(e,n,u,f,r,q)}n=U,a=S,r=dt,lt!=null?Hi(e,!!a,lt,!1):!!r!=!!a&&(n!=null?Hi(e,!!a,n,!0):Hi(e,!!a,a?[]:"",!1));return;case"textarea":dt=lt=null;for(U in a)if(u=a[U],a.hasOwnProperty(U)&&u!=null&&!r.hasOwnProperty(U))switch(U){case"value":break;case"children":break;default:Fe(e,n,U,null,r,u)}for(S in r)if(u=r[S],f=a[S],r.hasOwnProperty(S)&&(u!=null||f!=null))switch(S){case"value":lt=u;break;case"defaultValue":dt=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(s(91));break;default:u!==f&&Fe(e,n,S,u,r,f)}Bd(e,lt,dt);return;case"option":for(var kt in a)if(lt=a[kt],a.hasOwnProperty(kt)&&lt!=null&&!r.hasOwnProperty(kt))switch(kt){case"selected":e.selected=!1;break;default:Fe(e,n,kt,null,r,lt)}for(q in r)if(lt=r[q],dt=a[q],r.hasOwnProperty(q)&&lt!==dt&&(lt!=null||dt!=null))switch(q){case"selected":e.selected=lt&&typeof lt!="function"&&typeof lt!="symbol";break;default:Fe(e,n,q,lt,r,dt)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Jt in a)lt=a[Jt],a.hasOwnProperty(Jt)&&lt!=null&&!r.hasOwnProperty(Jt)&&Fe(e,n,Jt,null,r,lt);for(ot in r)if(lt=r[ot],dt=a[ot],r.hasOwnProperty(ot)&&lt!==dt&&(lt!=null||dt!=null))switch(ot){case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(s(137,n));break;default:Fe(e,n,ot,lt,r,dt)}return;default:if(kc(n)){for(var He in a)lt=a[He],a.hasOwnProperty(He)&&lt!==void 0&&!r.hasOwnProperty(He)&&Df(e,n,He,void 0,r,lt);for(yt in r)lt=r[yt],dt=a[yt],!r.hasOwnProperty(yt)||lt===dt||lt===void 0&&dt===void 0||Df(e,n,yt,lt,r,dt);return}}for(var it in a)lt=a[it],a.hasOwnProperty(it)&&lt!=null&&!r.hasOwnProperty(it)&&Fe(e,n,it,null,r,lt);for(Mt in r)lt=r[Mt],dt=a[Mt],!r.hasOwnProperty(Mt)||lt===dt||lt==null&&dt==null||Fe(e,n,Mt,lt,r,dt)}function V0(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function jx(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var u=a[r],f=u.transferSize,S=u.initiatorType,U=u.duration;if(f&&U&&V0(S)){for(S=0,U=u.responseEnd,r+=1;r<a.length;r++){var q=a[r],ot=q.startTime;if(ot>U)break;var yt=q.transferSize,Mt=q.initiatorType;yt&&V0(Mt)&&(q=q.responseEnd,S+=yt*(q<U?1:(U-ot)/(q-ot)))}if(--r,n+=8*(f+S)/(u.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Uf=null,Lf=null;function Gl(e){return e.nodeType===9?e:e.ownerDocument}function k0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function X0(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function Nf(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Of=null;function Zx(){var e=window.event;return e&&e.type==="popstate"?e===Of?!1:(Of=e,!0):(Of=null,!1)}var q0=typeof setTimeout=="function"?setTimeout:void 0,Kx=typeof clearTimeout=="function"?clearTimeout:void 0,W0=typeof Promise=="function"?Promise:void 0,Qx=typeof queueMicrotask=="function"?queueMicrotask:typeof W0<"u"?function(e){return W0.resolve(null).then(e).catch(Jx)}:q0;function Jx(e){setTimeout(function(){throw e})}function Pa(e){return e==="head"}function Y0(e,n){var a=n,r=0;do{var u=a.nextSibling;if(e.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(u),or(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")So(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,So(a);for(var f=a.firstChild;f;){var S=f.nextSibling,U=f.nodeName;f[et]||U==="SCRIPT"||U==="STYLE"||U==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=S}}else a==="body"&&So(e.ownerDocument.body);a=u}while(a);or(n)}function j0(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function zf(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":zf(a),ft(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function $x(e,n,a,r){for(;e.nodeType===1;){var u=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[et])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=di(e.nextSibling),e===null)break}return null}function ty(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=di(e.nextSibling),e===null))return null;return e}function Z0(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=di(e.nextSibling),e===null))return null;return e}function Pf(e){return e.data==="$?"||e.data==="$~"}function If(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function ey(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function di(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var Bf=null;function K0(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return di(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function Q0(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function J0(e,n,a){switch(n=Gl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function So(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);ft(e)}var pi=new Map,$0=new Set;function Vl(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var ia=F.d;F.d={f:ny,r:iy,D:ay,C:sy,L:ry,m:oy,X:cy,S:ly,M:uy};function ny(){var e=ia.f(),n=Nl();return e||n}function iy(e){var n=nt(e);n!==null&&n.tag===5&&n.type==="form"?gm(n):ia.r(e)}var ar=typeof document>"u"?null:document;function tg(e,n,a){var r=ar;if(r&&typeof n=="string"&&n){var u=mn(n);u='link[rel="'+e+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),$0.has(u)||($0.add(u),e={rel:e,crossOrigin:a,href:n},r.querySelector(u)===null&&(n=r.createElement("link"),Tn(n,"link",e),zt(n),r.head.appendChild(n)))}}function ay(e){ia.D(e),tg("dns-prefetch",e,null)}function sy(e,n){ia.C(e,n),tg("preconnect",e,n)}function ry(e,n,a){ia.L(e,n,a);var r=ar;if(r&&e&&n){var u='link[rel="preload"][as="'+mn(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+mn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+mn(a.imageSizes)+'"]')):u+='[href="'+mn(e)+'"]';var f=u;switch(n){case"style":f=sr(e);break;case"script":f=rr(e)}pi.has(f)||(e=_({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),pi.set(f,e),r.querySelector(u)!==null||n==="style"&&r.querySelector(Mo(f))||n==="script"&&r.querySelector(Eo(f))||(n=r.createElement("link"),Tn(n,"link",e),zt(n),r.head.appendChild(n)))}}function oy(e,n){ia.m(e,n);var a=ar;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+mn(r)+'"][href="'+mn(e)+'"]',f=u;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=rr(e)}if(!pi.has(f)&&(e=_({rel:"modulepreload",href:e},n),pi.set(f,e),a.querySelector(u)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(Eo(f)))return}r=a.createElement("link"),Tn(r,"link",e),zt(r),a.head.appendChild(r)}}}function ly(e,n,a){ia.S(e,n,a);var r=ar;if(r&&e){var u=Ot(r).hoistableStyles,f=sr(e);n=n||"default";var S=u.get(f);if(!S){var U={loading:0,preload:null};if(S=r.querySelector(Mo(f)))U.loading=5;else{e=_({rel:"stylesheet",href:e,"data-precedence":n},a),(a=pi.get(f))&&Ff(e,a);var q=S=r.createElement("link");zt(q),Tn(q,"link",e),q._p=new Promise(function(ot,yt){q.onload=ot,q.onerror=yt}),q.addEventListener("load",function(){U.loading|=1}),q.addEventListener("error",function(){U.loading|=2}),U.loading|=4,kl(S,n,r)}S={type:"stylesheet",instance:S,count:1,state:U},u.set(f,S)}}}function cy(e,n){ia.X(e,n);var a=ar;if(a&&e){var r=Ot(a).hoistableScripts,u=rr(e),f=r.get(u);f||(f=a.querySelector(Eo(u)),f||(e=_({src:e,async:!0},n),(n=pi.get(u))&&Hf(e,n),f=a.createElement("script"),zt(f),Tn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function uy(e,n){ia.M(e,n);var a=ar;if(a&&e){var r=Ot(a).hoistableScripts,u=rr(e),f=r.get(u);f||(f=a.querySelector(Eo(u)),f||(e=_({src:e,async:!0,type:"module"},n),(n=pi.get(u))&&Hf(e,n),f=a.createElement("script"),zt(f),Tn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(u,f))}}function eg(e,n,a,r){var u=(u=gt.current)?Vl(u):null;if(!u)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(n=sr(a.href),a=Ot(u).hoistableStyles,r=a.get(n),r||(r={type:"style",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=sr(a.href);var f=Ot(u).hoistableStyles,S=f.get(e);if(S||(u=u.ownerDocument||u,S={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,S),(f=u.querySelector(Mo(e)))&&!f._p&&(S.instance=f,S.state.loading=5),pi.has(e)||(a={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},pi.set(e,a),f||fy(u,e,a,S.state))),n&&r===null)throw Error(s(528,""));return S}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(n=rr(a),a=Ot(u).hoistableScripts,r=a.get(n),r||(r={type:"script",instance:null,count:0,state:null},a.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function sr(e){return'href="'+mn(e)+'"'}function Mo(e){return'link[rel="stylesheet"]['+e+"]"}function ng(e){return _({},e,{"data-precedence":e.precedence,precedence:null})}function fy(e,n,a,r){e.querySelector('link[rel="preload"][as="style"]['+n+"]")?r.loading=1:(n=e.createElement("link"),r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2}),Tn(n,"link",a),zt(n),e.head.appendChild(n))}function rr(e){return'[src="'+mn(e)+'"]'}function Eo(e){return"script[async]"+e}function ig(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+mn(a.href)+'"]');if(r)return n.instance=r,zt(r),r;var u=_({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),zt(r),Tn(r,"style",u),kl(r,a.precedence,e),n.instance=r;case"stylesheet":u=sr(a.href);var f=e.querySelector(Mo(u));if(f)return n.state.loading|=4,n.instance=f,zt(f),f;r=ng(a),(u=pi.get(u))&&Ff(r,u),f=(e.ownerDocument||e).createElement("link"),zt(f);var S=f;return S._p=new Promise(function(U,q){S.onload=U,S.onerror=q}),Tn(f,"link",r),n.state.loading|=4,kl(f,a.precedence,e),n.instance=f;case"script":return f=rr(a.src),(u=e.querySelector(Eo(f)))?(n.instance=u,zt(u),u):(r=a,(u=pi.get(f))&&(r=_({},a),Hf(r,u)),e=e.ownerDocument||e,u=e.createElement("script"),zt(u),Tn(u,"link",r),e.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,kl(r,a.precedence,e));return n.instance}function kl(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=r.length?r[r.length-1]:null,f=u,S=0;S<r.length;S++){var U=r[S];if(U.dataset.precedence===n)f=U;else if(f!==u)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function Ff(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function Hf(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Xl=null;function ag(e,n,a){if(Xl===null){var r=new Map,u=Xl=new Map;u.set(a,r)}else u=Xl,r=u.get(a),r||(r=new Map,u.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),u=0;u<a.length;u++){var f=a[u];if(!(f[et]||f[Qe]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var S=f.getAttribute(n)||"";S=e+S;var U=r.get(S);U?U.push(f):r.set(S,[f])}}return r}function sg(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function hy(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function rg(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function dy(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=sr(r.href),f=n.querySelector(Mo(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=ql.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,zt(f);return}f=n.ownerDocument||n,r=ng(r),(u=pi.get(u))&&Ff(r,u),f=f.createElement("link"),zt(f);var S=f;S._p=new Promise(function(U,q){S.onload=U,S.onerror=q}),Tn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=ql.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Gf=0;function py(e,n){return e.stylesheets&&e.count===0&&Yl(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Yl(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Gf===0&&(Gf=62500*jx());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Yl(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Gf?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(u)}}:null}function ql(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Yl(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Wl=null;function Yl(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Wl=new Map,n.forEach(my,e),Wl=null,ql.call(e))}function my(e,n){if(!(n.state.loading&4)){var a=Wl.get(e);if(a)var r=a.get(null);else{a=new Map,Wl.set(e,a);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var S=u[f];(S.nodeName==="LINK"||S.getAttribute("media")!=="not all")&&(a.set(S.dataset.precedence,S),r=S)}r&&a.set(null,r)}u=n.instance,S=u.getAttribute("data-precedence"),f=a.get(S)||r,f===r&&a.set(null,u),a.set(S,u),this.count++,r=ql.bind(this),u.addEventListener("load",r),u.addEventListener("error",r),f?f.parentNode.insertBefore(u,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),n.state.loading|=4}}var bo={$$typeof:D,Provider:null,Consumer:null,_currentValue:k,_currentValue2:k,_threadCount:0};function gy(e,n,a,r,u,f,S,U,q){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ae(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ae(0),this.hiddenUpdates=Ae(null),this.identifierPrefix=r,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=S,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=q,this.incompleteTransitions=new Map}function og(e,n,a,r,u,f,S,U,q,ot,yt,Mt){return e=new gy(e,n,a,S,q,ot,yt,Mt,U),n=1,f===!0&&(n|=24),f=jn(3,null,null,n),e.current=f,f.stateNode=e,n=xu(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Eu(f),e}function lg(e){return e?(e=Is,e):Is}function cg(e,n,a,r,u,f){u=lg(u),r.context===null?r.context=u:r.pendingContext=u,r=Ta(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Aa(e,r,n),a!==null&&(Gn(a,e,n),eo(a,e,n))}function ug(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function Vf(e,n){ug(e,n),(e=e.alternate)&&ug(e,n)}function fg(e){if(e.tag===13||e.tag===31){var n=is(e,67108864);n!==null&&Gn(n,e,67108864),Vf(e,67108864)}}function hg(e){if(e.tag===13||e.tag===31){var n=$n();n=Ja(n);var a=is(e,n);a!==null&&Gn(a,e,n),Vf(e,n)}}var jl=!0;function _y(e,n,a,r){var u=z.T;z.T=null;var f=F.p;try{F.p=2,kf(e,n,a,r)}finally{F.p=f,z.T=u}}function vy(e,n,a,r){var u=z.T;z.T=null;var f=F.p;try{F.p=8,kf(e,n,a,r)}finally{F.p=f,z.T=u}}function kf(e,n,a,r){if(jl){var u=Xf(r);if(u===null)Cf(e,n,r,Zl,a),pg(e,r);else if(yy(u,e,n,a,r))r.stopPropagation();else if(pg(e,r),n&4&&-1<xy.indexOf(e)){for(;u!==null;){var f=nt(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var S=Nt(f.pendingLanes);if(S!==0){var U=f;for(U.pendingLanes|=2,U.entangledLanes|=2;S;){var q=1<<31-ee(S);U.entanglements[1]|=q,S&=~q}zi(f),(De&6)===0&&(Ul=st()+500,vo(0))}}break;case 31:case 13:U=is(f,2),U!==null&&Gn(U,f,2),Nl(),Vf(f,2)}if(f=Xf(r),f===null&&Cf(e,n,r,Zl,a),f===u)break;u=f}u!==null&&r.stopPropagation()}else Cf(e,n,r,null,a)}}function Xf(e){return e=qc(e),qf(e)}var Zl=null;function qf(e){if(Zl=null,e=ct(e),e!==null){var n=c(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=h(n),e!==null)return e;e=null}else if(a===31){if(e=d(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return Zl=e,null}function dg(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(_t()){case mt:return 2;case Bt:return 8;case Ct:case Ht:return 32;case ve:return 268435456;default:return 32}default:return 32}}var Wf=!1,Ia=null,Ba=null,Fa=null,To=new Map,Ao=new Map,Ha=[],xy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function pg(e,n){switch(e){case"focusin":case"focusout":Ia=null;break;case"dragenter":case"dragleave":Ba=null;break;case"mouseover":case"mouseout":Fa=null;break;case"pointerover":case"pointerout":To.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ao.delete(n.pointerId)}}function wo(e,n,a,r,u,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[u]},n!==null&&(n=nt(n),n!==null&&fg(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),e)}function yy(e,n,a,r,u){switch(n){case"focusin":return Ia=wo(Ia,e,n,a,r,u),!0;case"dragenter":return Ba=wo(Ba,e,n,a,r,u),!0;case"mouseover":return Fa=wo(Fa,e,n,a,r,u),!0;case"pointerover":var f=u.pointerId;return To.set(f,wo(To.get(f)||null,e,n,a,r,u)),!0;case"gotpointercapture":return f=u.pointerId,Ao.set(f,wo(Ao.get(f)||null,e,n,a,r,u)),!0}return!1}function mg(e){var n=ct(e.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){e.blockedOn=n,$a(e.priority,function(){hg(a)});return}}else if(n===31){if(n=d(a),n!==null){e.blockedOn=n,$a(e.priority,function(){hg(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Kl(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=Xf(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);Xc=r,a.target.dispatchEvent(r),Xc=null}else return n=nt(a),n!==null&&fg(n),e.blockedOn=a,!1;n.shift()}return!0}function gg(e,n,a){Kl(e)&&a.delete(n)}function Sy(){Wf=!1,Ia!==null&&Kl(Ia)&&(Ia=null),Ba!==null&&Kl(Ba)&&(Ba=null),Fa!==null&&Kl(Fa)&&(Fa=null),To.forEach(gg),Ao.forEach(gg)}function Ql(e,n){e.blockedOn===n&&(e.blockedOn=null,Wf||(Wf=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,Sy)))}var Jl=null;function _g(e){Jl!==e&&(Jl=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Jl===e&&(Jl=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],u=e[n+2];if(typeof r!="function"){if(qf(r||a)===null)continue;break}var f=nt(a);f!==null&&(e.splice(n,3),n-=3,ku(f,{pending:!0,data:u,method:a.method,action:r},r,u))}}))}function or(e){function n(q){return Ql(q,e)}Ia!==null&&Ql(Ia,e),Ba!==null&&Ql(Ba,e),Fa!==null&&Ql(Fa,e),To.forEach(n),Ao.forEach(n);for(var a=0;a<Ha.length;a++){var r=Ha[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ha.length&&(a=Ha[0],a.blockedOn===null);)mg(a),a.blockedOn===null&&Ha.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var u=a[r],f=a[r+1],S=u[yn]||null;if(typeof f=="function")S||_g(a);else if(S){var U=null;if(f&&f.hasAttribute("formAction")){if(u=f,S=f[yn]||null)U=S.formAction;else if(qf(u)!==null)continue}else U=S.action;typeof U=="function"?a[r+1]=U:(a.splice(r,3),r-=3),_g(a)}}}function vg(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(S){return u=S})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function Yf(e){this._internalRoot=e}$l.prototype.render=Yf.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=$n();cg(a,r,e,n,null,null)},$l.prototype.unmount=Yf.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;cg(e.current,2,null,e,null,null),Nl(),n[Fi]=null}};function $l(e){this._internalRoot=e}$l.prototype.unstable_scheduleHydration=function(e){if(e){var n=Br();e={blockedOn:null,target:e,priority:n};for(var a=0;a<Ha.length&&n!==0&&n<Ha[a].priority;a++);Ha.splice(a,0,e),a===0&&mg(e)}};var xg=t.version;if(xg!=="19.2.0")throw Error(s(527,xg,"19.2.0"));F.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=m(n),e=e!==null?v(e):null,e=e===null?null:e.stateNode,e};var My={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var tc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!tc.isDisabled&&tc.supportsFiber)try{Qt=tc.inject(My),Zt=tc}catch{}}return Co.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",u=Am,f=wm,S=Rm;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(S=n.onRecoverableError)),n=og(e,1,!1,null,null,a,r,null,u,f,S,vg),e[Fi]=n.current,Rf(e),new Yf(n)},Co.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,u="",f=Am,S=wm,U=Rm,q=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(S=a.onCaughtError),a.onRecoverableError!==void 0&&(U=a.onRecoverableError),a.formState!==void 0&&(q=a.formState)),n=og(e,1,!0,n,a??null,r,u,q,f,S,U,vg),n.context=lg(null),a=n.current,r=$n(),r=Ja(r),u=Ta(r),u.callback=null,Aa(a,u,r),a=r,n.current.lanes=a,xn(n,a),zi(n),e[Fi]=n.current,Rf(e),new $l(n)},Co.version="19.2.0",Co}var Cg;function Ly(){if(Cg)return Kf.exports;Cg=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),Kf.exports=Uy(),Kf.exports}var Ny=Ly();const B_="/Personal-Website/assets/Hakob_Atajyan_R-BCeVqNYU.pdf",Oy=[{label:"NeuroCraft",progress:.2,sceneIdx:1},{label:"VHDE",progress:.4,sceneIdx:2},{label:"Voxel Sim",progress:.6,sceneIdx:3},{label:"LoopZoo",progress:.8,sceneIdx:4},{label:"Background",progress:1,sceneIdx:5}];function zy({onNavigate:o,currentSceneIndex:t,totalScenes:i,onPrev:s,onNext:l}){return Dt.jsxs("header",{className:"site-header",children:[Dt.jsx("button",{type:"button",className:"nav-brand chrome-subtle nav-btn desktop-only",onClick:()=>o(0),children:"Hakob Atajyan"}),Dt.jsx("button",{type:"button",className:"nav-btn mobile-only",onClick:()=>o(0),children:"Top"}),Dt.jsx("nav",{className:"nav-links","aria-label":"Primary",children:Oy.map(c=>Dt.jsx("button",{type:"button",className:`nav-btn ${t===c.sceneIdx?"is-active":""}`,onClick:()=>o(c.progress),children:c.label},c.label))}),Dt.jsxs("div",{className:"mobile-nav-controls",children:[Dt.jsx("button",{type:"button",className:"nav-btn",disabled:t===0,onClick:s,children:"← Prev"}),Dt.jsxs("span",{className:"mobile-stage-counter",children:[t+1," / ",i]}),Dt.jsx("button",{type:"button",className:"nav-btn",disabled:t===i-1,onClick:l,children:"Next →"})]}),Dt.jsx("a",{href:B_,target:"_blank",rel:"noopener noreferrer",className:"nav-cta",children:"Resume"})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sd="170",Py=0,Dg=1,Iy=2,Md=1,By=2,ua=3,Ka=0,qn=1,wi=2,Za=0,Er=1,Ug=2,Lg=3,Ng=4,Fy=5,Es=100,Hy=101,Gy=102,Vy=103,ky=104,Xy=200,qy=201,Wy=202,Yy=203,Nh=204,Oh=205,jy=206,Zy=207,Ky=208,Qy=209,Jy=210,$y=211,tS=212,eS=213,nS=214,zh=0,Ph=1,Ih=2,Ar=3,Bh=4,Fh=5,Hh=6,Gh=7,F_=0,iS=1,aS=2,pa=0,sS=1,rS=2,oS=3,H_=4,lS=5,cS=6,uS=7,G_=300,wr=301,Rr=302,Vh=303,kh=304,Ic=306,Xh=1e3,Ts=1001,qh=1002,Di=1003,fS=1004,ec=1005,Ii=1006,th=1007,As=1008,ga=1009,V_=1010,k_=1011,Ho=1012,Ed=1013,ws=1014,ha=1015,Go=1016,bd=1017,Td=1018,Cr=1020,X_=35902,q_=1021,W_=1022,Ci=1023,Y_=1024,j_=1025,br=1026,Dr=1027,Z_=1028,Ad=1029,K_=1030,wd=1031,Rd=1033,bc=33776,Tc=33777,Ac=33778,wc=33779,Wh=35840,Yh=35841,jh=35842,Zh=35843,Kh=36196,Qh=37492,Jh=37496,$h=37808,td=37809,ed=37810,nd=37811,id=37812,ad=37813,sd=37814,rd=37815,od=37816,ld=37817,cd=37818,ud=37819,fd=37820,hd=37821,Rc=36492,dd=36494,pd=36495,Q_=36283,md=36284,gd=36285,_d=36286,hS=3200,dS=3201,J_=0,pS=1,ja="",gi="srgb",Lr="srgb-linear",Bc="linear",Ge="srgb",lr=7680,Og=519,mS=512,gS=513,_S=514,$_=515,vS=516,xS=517,yS=518,SS=519,zg=35044,Pg="300 es",da=2e3,Dc=2001;class Nr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){if(this._listeners===void 0)return!1;const s=this._listeners;return s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){if(this._listeners===void 0)return;const l=this._listeners[t];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const s=this._listeners[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,t);t.target=null}}}const Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],eh=Math.PI/180,Uc=180/Math.PI;function Vo(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Cn[o&255]+Cn[o>>8&255]+Cn[o>>16&255]+Cn[o>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[i&63|128]+Cn[i>>8&255]+"-"+Cn[i>>16&255]+Cn[i>>24&255]+Cn[s&255]+Cn[s>>8&255]+Cn[s>>16&255]+Cn[s>>24&255]).toLowerCase()}function Xn(o,t,i){return Math.max(t,Math.min(i,o))}function MS(o,t){return(o%t+t)%t}function nh(o,t,i){return(1-i)*o+i*t}function Do(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Vn(o,t){switch(t.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class Me{constructor(t=0,i=0){Me.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Xn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),c=this.x-t.x,h=this.y-t.y;return this.x=c*s-h*l+t.x,this.y=c*l+h*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class he{constructor(t,i,s,l,c,h,d,p,m){he.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m)}set(t,i,s,l,c,h,d,p,m){const v=this.elements;return v[0]=t,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=s,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[3],p=s[6],m=s[1],v=s[4],_=s[7],y=s[2],x=s[5],E=s[8],T=l[0],M=l[3],g=l[6],R=l[1],D=l[4],w=l[7],V=l[2],P=l[5],I=l[8];return c[0]=h*T+d*R+p*V,c[3]=h*M+d*D+p*P,c[6]=h*g+d*w+p*I,c[1]=m*T+v*R+_*V,c[4]=m*M+v*D+_*P,c[7]=m*g+v*w+_*I,c[2]=y*T+x*R+E*V,c[5]=y*M+x*D+E*P,c[8]=y*g+x*w+E*I,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8];return i*h*v-i*d*m-s*c*v+s*d*p+l*c*m-l*h*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],_=v*h-d*m,y=d*p-v*c,x=m*c-h*p,E=i*_+s*y+l*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=_*T,t[1]=(l*m-v*s)*T,t[2]=(d*s-l*h)*T,t[3]=y*T,t[4]=(v*i-l*p)*T,t[5]=(l*c-d*i)*T,t[6]=x*T,t[7]=(s*p-m*i)*T,t[8]=(h*i-s*c)*T,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(s*p,s*m,-s*(p*h+m*d)+h+t,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(t,i){return this.premultiply(ih.makeScale(t,i)),this}rotate(t){return this.premultiply(ih.makeRotation(-t)),this}translate(t,i){return this.premultiply(ih.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ih=new he;function tv(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Lc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ES(){const o=Lc("canvas");return o.style.display="block",o}const Ig={};function Po(o){o in Ig||(Ig[o]=!0,console.warn(o))}function bS(o,t,i){return new Promise(function(s,l){function c(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:s()}}setTimeout(c,i)})}function TS(o){const t=o.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function AS(o){const t=o.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const we={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(o,t,i){return this.enabled===!1||t===i||!t||!i||(this.spaces[t].transfer===Ge&&(o.r=ma(o.r),o.g=ma(o.g),o.b=ma(o.b)),this.spaces[t].primaries!==this.spaces[i].primaries&&(o.applyMatrix3(this.spaces[t].toXYZ),o.applyMatrix3(this.spaces[i].fromXYZ)),this.spaces[i].transfer===Ge&&(o.r=Tr(o.r),o.g=Tr(o.g),o.b=Tr(o.b))),o},fromWorkingColorSpace:function(o,t){return this.convert(o,this.workingColorSpace,t)},toWorkingColorSpace:function(o,t){return this.convert(o,t,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ja?Bc:this.spaces[o].transfer},getLuminanceCoefficients:function(o,t=this.workingColorSpace){return o.fromArray(this.spaces[t].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,t,i){return o.copy(this.spaces[t].toXYZ).multiply(this.spaces[i].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}};function ma(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function Tr(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}const Bg=[.64,.33,.3,.6,.15,.06],Fg=[.2126,.7152,.0722],Hg=[.3127,.329],Gg=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vg=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[Lr]:{primaries:Bg,whitePoint:Hg,transfer:Bc,toXYZ:Gg,fromXYZ:Vg,luminanceCoefficients:Fg,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:Bg,whitePoint:Hg,transfer:Ge,toXYZ:Gg,fromXYZ:Vg,luminanceCoefficients:Fg,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}});let cr;class wS{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{cr===void 0&&(cr=Lc("canvas")),cr.width=t.width,cr.height=t.height;const s=cr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=cr}return i.width>2048||i.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),i.toDataURL("image/jpeg",.6)):i.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Lc("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=ma(c[h]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(ma(i[s]/255)*255):i[s]=ma(i[s]);return{data:i,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let RS=0;class ev{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:RS++}),this.uuid=Vo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(ah(l[h].image)):c.push(ah(l[h]))}else c=ah(l);s.url=c}return i||(t.images[this.uuid]=s),s}}function ah(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?wS.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let CS=0;class Wn extends Nr{constructor(t=Wn.DEFAULT_IMAGE,i=Wn.DEFAULT_MAPPING,s=Ts,l=Ts,c=Ii,h=As,d=Ci,p=ga,m=Wn.DEFAULT_ANISOTROPY,v=ja){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:CS++}),this.uuid=Vo(),this.name="",this.source=new ev(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==G_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xh:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case qh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xh:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case qh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=G_;Wn.DEFAULT_ANISOTROPY=1;class tn{constructor(t=0,i=0,s=0,l=1){tn.prototype.isVector4=!0,this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=this.w,h=t.elements;return this.x=h[0]*i+h[4]*s+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*s+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*s+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*s+h[11]*l+h[15]*c,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,c;const p=t.elements,m=p[0],v=p[4],_=p[8],y=p[1],x=p[5],E=p[9],T=p[2],M=p[6],g=p[10];if(Math.abs(v-y)<.01&&Math.abs(_-T)<.01&&Math.abs(E-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(_+T)<.1&&Math.abs(E+M)<.1&&Math.abs(m+x+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const D=(m+1)/2,w=(x+1)/2,V=(g+1)/2,P=(v+y)/4,I=(_+T)/4,X=(E+M)/4;return D>w&&D>V?D<.01?(s=0,l=.707106781,c=.707106781):(s=Math.sqrt(D),l=P/s,c=I/s):w>V?w<.01?(s=.707106781,l=0,c=.707106781):(l=Math.sqrt(w),s=P/l,c=X/l):V<.01?(s=.707106781,l=.707106781,c=0):(c=Math.sqrt(V),s=I/c,l=X/c),this.set(s,l,c,i),this}let R=Math.sqrt((M-E)*(M-E)+(_-T)*(_-T)+(y-v)*(y-v));return Math.abs(R)<.001&&(R=1),this.x=(M-E)/R,this.y=(_-T)/R,this.z=(y-v)/R,this.w=Math.acos((m+x+g-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this.w=Math.max(t.w,Math.min(i.w,this.w)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this.w=Math.max(t,Math.min(i,this.w)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class DS extends Nr{constructor(t=1,i=1,s={}){super(),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=1,this.scissor=new tn(0,0,t,i),this.scissorTest=!1,this.viewport=new tn(0,0,t,i);const l={width:t,height:i,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const c=new Wn(l,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);c.flipY=!1,c.generateMipmaps=s.generateMipmaps,c.internalFormat=s.internalFormat,this.textures=[];const h=s.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s;this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let s=0,l=t.textures.length;s<l;s++)this.textures[s]=t.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0;const i=Object.assign({},t.texture.image);return this.texture.source=new ev(i),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Rs extends DS{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class nv extends Wn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Di,this.minFilter=Di,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class US extends Wn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Di,this.minFilter=Di,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ko{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,c,h,d){let p=s[l+0],m=s[l+1],v=s[l+2],_=s[l+3];const y=c[h+0],x=c[h+1],E=c[h+2],T=c[h+3];if(d===0){t[i+0]=p,t[i+1]=m,t[i+2]=v,t[i+3]=_;return}if(d===1){t[i+0]=y,t[i+1]=x,t[i+2]=E,t[i+3]=T;return}if(_!==T||p!==y||m!==x||v!==E){let M=1-d;const g=p*y+m*x+v*E+_*T,R=g>=0?1:-1,D=1-g*g;if(D>Number.EPSILON){const V=Math.sqrt(D),P=Math.atan2(V,g*R);M=Math.sin(M*P)/V,d=Math.sin(d*P)/V}const w=d*R;if(p=p*M+y*w,m=m*M+x*w,v=v*M+E*w,_=_*M+T*w,M===1-d){const V=1/Math.sqrt(p*p+m*m+v*v+_*_);p*=V,m*=V,v*=V,_*=V}}t[i]=p,t[i+1]=m,t[i+2]=v,t[i+3]=_}static multiplyQuaternionsFlat(t,i,s,l,c,h){const d=s[l],p=s[l+1],m=s[l+2],v=s[l+3],_=c[h],y=c[h+1],x=c[h+2],E=c[h+3];return t[i]=d*E+v*_+p*x-m*y,t[i+1]=p*E+v*y+m*_-d*x,t[i+2]=m*E+v*x+d*y-p*_,t[i+3]=v*E-d*_-p*y-m*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,c=t._z,h=t._order,d=Math.cos,p=Math.sin,m=d(s/2),v=d(l/2),_=d(c/2),y=p(s/2),x=p(l/2),E=p(c/2);switch(h){case"XYZ":this._x=y*v*_+m*x*E,this._y=m*x*_-y*v*E,this._z=m*v*E+y*x*_,this._w=m*v*_-y*x*E;break;case"YXZ":this._x=y*v*_+m*x*E,this._y=m*x*_-y*v*E,this._z=m*v*E-y*x*_,this._w=m*v*_+y*x*E;break;case"ZXY":this._x=y*v*_-m*x*E,this._y=m*x*_+y*v*E,this._z=m*v*E+y*x*_,this._w=m*v*_-y*x*E;break;case"ZYX":this._x=y*v*_-m*x*E,this._y=m*x*_+y*v*E,this._z=m*v*E-y*x*_,this._w=m*v*_+y*x*E;break;case"YZX":this._x=y*v*_+m*x*E,this._y=m*x*_+y*v*E,this._z=m*v*E-y*x*_,this._w=m*v*_-y*x*E;break;case"XZY":this._x=y*v*_-m*x*E,this._y=m*x*_-y*v*E,this._z=m*v*E+y*x*_,this._w=m*v*_+y*x*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],_=i[10],y=s+d+_;if(y>0){const x=.5/Math.sqrt(y+1);this._w=.25/x,this._x=(v-p)*x,this._y=(c-m)*x,this._z=(h-l)*x}else if(s>d&&s>_){const x=2*Math.sqrt(1+s-d-_);this._w=(v-p)/x,this._x=.25*x,this._y=(l+h)/x,this._z=(c+m)/x}else if(d>_){const x=2*Math.sqrt(1+d-s-_);this._w=(c-m)/x,this._x=(l+h)/x,this._y=.25*x,this._z=(p+v)/x}else{const x=2*Math.sqrt(1+_-s-d);this._w=(h-l)/x,this._x=(c+m)/x,this._y=(p+v)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<Number.EPSILON?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xn(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,c=t._z,h=t._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=s*v+h*d+l*m-c*p,this._y=l*v+h*p+c*d-s*m,this._z=c*v+h*m+s*p-l*d,this._w=h*v-s*d-l*p-c*m,this._onChangeCallback(),this}slerp(t,i){if(i===0)return this;if(i===1)return this.copy(t);const s=this._x,l=this._y,c=this._z,h=this._w;let d=h*t._w+s*t._x+l*t._y+c*t._z;if(d<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,d=-d):this.copy(t),d>=1)return this._w=h,this._x=s,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const x=1-i;return this._w=x*h+i*this._w,this._x=x*s+i*this._x,this._y=x*l+i*this._y,this._z=x*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,d),_=Math.sin((1-i)*v)/m,y=Math.sin(i*v)/m;return this._w=h*_+this._w*y,this._x=s*_+this._x*y,this._y=l*_+this._y*y,this._z=c*_+this._z*y,this._onChangeCallback(),this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),c=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),c*Math.sin(i),c*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ${constructor(t=0,i=0,s=0){$.prototype.isVector3=!0,this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(kg.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(kg.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[3]*s+c[6]*l,this.y=c[1]*i+c[4]*s+c[7]*l,this.z=c[2]*i+c[5]*s+c[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,c=t.elements,h=1/(c[3]*i+c[7]*s+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*s+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*s+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*s+c[10]*l+c[14])*h,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,c=t.x,h=t.y,d=t.z,p=t.w,m=2*(h*l-d*s),v=2*(d*i-c*l),_=2*(c*s-h*i);return this.x=i+p*m+h*_-d*v,this.y=s+p*v+d*m-c*_,this.z=l+p*_+c*v-h*m,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,c=t.elements;return this.x=c[0]*i+c[4]*s+c[8]*l,this.y=c[1]*i+c[5]*s+c[9]*l,this.z=c[2]*i+c[6]*s+c[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=Math.max(t.x,Math.min(i.x,this.x)),this.y=Math.max(t.y,Math.min(i.y,this.y)),this.z=Math.max(t.z,Math.min(i.z,this.z)),this}clampScalar(t,i){return this.x=Math.max(t,Math.min(i,this.x)),this.y=Math.max(t,Math.min(i,this.y)),this.z=Math.max(t,Math.min(i,this.z)),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Math.max(t,Math.min(i,s)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,c=t.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-s*p,this.z=s*d-l*h,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return sh.copy(this).projectOnVector(t),this.sub(sh)}reflect(t){return this.sub(sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(Xn(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sh=new $,kg=new ko;class Xo{constructor(t=new $(1/0,1/0,1/0),i=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(bi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(bi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=bi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const c=s.getAttribute("position");if(i===!0&&c!==void 0&&t.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)t.isMesh===!0?t.getVertexPosition(h,bi):bi.fromBufferAttribute(c,h),bi.applyMatrix4(t.matrixWorld),this.expandByPoint(bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nc.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),nc.copy(s.boundingBox)),nc.applyMatrix4(t.matrixWorld),this.union(nc)}const l=t.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,bi),bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Uo),ic.subVectors(this.max,Uo),ur.subVectors(t.a,Uo),fr.subVectors(t.b,Uo),hr.subVectors(t.c,Uo),Va.subVectors(fr,ur),ka.subVectors(hr,fr),gs.subVectors(ur,hr);let i=[0,-Va.z,Va.y,0,-ka.z,ka.y,0,-gs.z,gs.y,Va.z,0,-Va.x,ka.z,0,-ka.x,gs.z,0,-gs.x,-Va.y,Va.x,0,-ka.y,ka.x,0,-gs.y,gs.x,0];return!rh(i,ur,fr,hr,ic)||(i=[1,0,0,0,1,0,0,0,1],!rh(i,ur,fr,hr,ic))?!1:(ac.crossVectors(Va,ka),i=[ac.x,ac.y,ac.z],rh(i,ur,fr,hr,ic))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(aa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),aa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),aa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),aa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),aa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),aa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),aa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),aa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(aa),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const aa=[new $,new $,new $,new $,new $,new $,new $,new $],bi=new $,nc=new Xo,ur=new $,fr=new $,hr=new $,Va=new $,ka=new $,gs=new $,Uo=new $,ic=new $,ac=new $,_s=new $;function rh(o,t,i,s,l){for(let c=0,h=o.length-3;c<=h;c+=3){_s.fromArray(o,c);const d=l.x*Math.abs(_s.x)+l.y*Math.abs(_s.y)+l.z*Math.abs(_s.z),p=t.dot(_s),m=i.dot(_s),v=s.dot(_s);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const LS=new Xo,Lo=new $,oh=new $;class Fc{constructor(t=new $,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):LS.setFromPoints(t).getCenter(s);let l=0;for(let c=0,h=t.length;c<h;c++)l=Math.max(l,s.distanceToSquared(t[c]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Lo.subVectors(t,this.center);const i=Lo.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Lo,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Lo.copy(t.center).add(oh)),this.expandByPoint(Lo.copy(t.center).sub(oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const sa=new $,lh=new $,sc=new $,Xa=new $,ch=new $,rc=new $,uh=new $;class Cd{constructor(t=new $,i=new $(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sa)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=sa.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(sa.copy(this.origin).addScaledVector(this.direction,i),sa.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){lh.copy(t).add(i).multiplyScalar(.5),sc.copy(i).sub(t).normalize(),Xa.copy(this.origin).sub(lh);const c=t.distanceTo(i)*.5,h=-this.direction.dot(sc),d=Xa.dot(this.direction),p=-Xa.dot(sc),m=Xa.lengthSq(),v=Math.abs(1-h*h);let _,y,x,E;if(v>0)if(_=h*p-d,y=h*d-p,E=c*v,_>=0)if(y>=-E)if(y<=E){const T=1/v;_*=T,y*=T,x=_*(_+h*y+2*d)+y*(h*_+y+2*p)+m}else y=c,_=Math.max(0,-(h*y+d)),x=-_*_+y*(y+2*p)+m;else y=-c,_=Math.max(0,-(h*y+d)),x=-_*_+y*(y+2*p)+m;else y<=-E?(_=Math.max(0,-(-h*c+d)),y=_>0?-c:Math.min(Math.max(-c,-p),c),x=-_*_+y*(y+2*p)+m):y<=E?(_=0,y=Math.min(Math.max(-c,-p),c),x=y*(y+2*p)+m):(_=Math.max(0,-(h*c+d)),y=_>0?c:Math.min(Math.max(-c,-p),c),x=-_*_+y*(y+2*p)+m);else y=h>0?-c:c,_=Math.max(0,-(h*y+d)),x=-_*_+y*(y+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),l&&l.copy(lh).addScaledVector(sc,y),x}intersectSphere(t,i){sa.subVectors(t.center,this.origin);const s=sa.dot(this.direction),l=sa.dot(sa)-s*s,c=t.radius*t.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=s-h,p=s+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,c,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,_=1/this.direction.z,y=this.origin;return m>=0?(s=(t.min.x-y.x)*m,l=(t.max.x-y.x)*m):(s=(t.max.x-y.x)*m,l=(t.min.x-y.x)*m),v>=0?(c=(t.min.y-y.y)*v,h=(t.max.y-y.y)*v):(c=(t.max.y-y.y)*v,h=(t.min.y-y.y)*v),s>h||c>l||((c>s||isNaN(s))&&(s=c),(h<l||isNaN(l))&&(l=h),_>=0?(d=(t.min.z-y.z)*_,p=(t.max.z-y.z)*_):(d=(t.max.z-y.z)*_,p=(t.min.z-y.z)*_),s>p||d>l)||((d>s||s!==s)&&(s=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,sa)!==null}intersectTriangle(t,i,s,l,c){ch.subVectors(i,t),rc.subVectors(s,t),uh.crossVectors(ch,rc);let h=this.direction.dot(uh),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;Xa.subVectors(this.origin,t);const p=d*this.direction.dot(rc.crossVectors(Xa,rc));if(p<0)return null;const m=d*this.direction.dot(ch.cross(Xa));if(m<0||p+m>h)return null;const v=-d*Xa.dot(uh);return v<0?null:this.at(v/h,c)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ye{constructor(t,i,s,l,c,h,d,p,m,v,_,y,x,E,T,M){Ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,c,h,d,p,m,v,_,y,x,E,T,M)}set(t,i,s,l,c,h,d,p,m,v,_,y,x,E,T,M){const g=this.elements;return g[0]=t,g[4]=i,g[8]=s,g[12]=l,g[1]=c,g[5]=h,g[9]=d,g[13]=p,g[2]=m,g[6]=v,g[10]=_,g[14]=y,g[3]=x,g[7]=E,g[11]=T,g[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){const i=this.elements,s=t.elements,l=1/dr.setFromMatrixColumn(t,0).length(),c=1/dr.setFromMatrixColumn(t,1).length(),h=1/dr.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*c,i[5]=s[5]*c,i[6]=s[6]*c,i[7]=0,i[8]=s[8]*h,i[9]=s[9]*h,i[10]=s[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,c=t.z,h=Math.cos(s),d=Math.sin(s),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),_=Math.sin(c);if(t.order==="XYZ"){const y=h*v,x=h*_,E=d*v,T=d*_;i[0]=p*v,i[4]=-p*_,i[8]=m,i[1]=x+E*m,i[5]=y-T*m,i[9]=-d*p,i[2]=T-y*m,i[6]=E+x*m,i[10]=h*p}else if(t.order==="YXZ"){const y=p*v,x=p*_,E=m*v,T=m*_;i[0]=y+T*d,i[4]=E*d-x,i[8]=h*m,i[1]=h*_,i[5]=h*v,i[9]=-d,i[2]=x*d-E,i[6]=T+y*d,i[10]=h*p}else if(t.order==="ZXY"){const y=p*v,x=p*_,E=m*v,T=m*_;i[0]=y-T*d,i[4]=-h*_,i[8]=E+x*d,i[1]=x+E*d,i[5]=h*v,i[9]=T-y*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(t.order==="ZYX"){const y=h*v,x=h*_,E=d*v,T=d*_;i[0]=p*v,i[4]=E*m-x,i[8]=y*m+T,i[1]=p*_,i[5]=T*m+y,i[9]=x*m-E,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(t.order==="YZX"){const y=h*p,x=h*m,E=d*p,T=d*m;i[0]=p*v,i[4]=T-y*_,i[8]=E*_+x,i[1]=_,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=x*_+E,i[10]=y-T*_}else if(t.order==="XZY"){const y=h*p,x=h*m,E=d*p,T=d*m;i[0]=p*v,i[4]=-_,i[8]=m*v,i[1]=y*_+T,i[5]=h*v,i[9]=x*_-E,i[2]=E*_-x,i[6]=d*v,i[10]=T*_+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(NS,t,OS)}lookAt(t,i,s){const l=this.elements;return ti.subVectors(t,i),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),qa.crossVectors(s,ti),qa.lengthSq()===0&&(Math.abs(s.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),qa.crossVectors(s,ti)),qa.normalize(),oc.crossVectors(ti,qa),l[0]=qa.x,l[4]=oc.x,l[8]=ti.x,l[1]=qa.y,l[5]=oc.y,l[9]=ti.y,l[2]=qa.z,l[6]=oc.z,l[10]=ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,c=this.elements,h=s[0],d=s[4],p=s[8],m=s[12],v=s[1],_=s[5],y=s[9],x=s[13],E=s[2],T=s[6],M=s[10],g=s[14],R=s[3],D=s[7],w=s[11],V=s[15],P=l[0],I=l[4],X=l[8],C=l[12],b=l[1],N=l[5],H=l[9],G=l[13],j=l[2],J=l[6],z=l[10],F=l[14],k=l[3],ut=l[7],pt=l[11],B=l[15];return c[0]=h*P+d*b+p*j+m*k,c[4]=h*I+d*N+p*J+m*ut,c[8]=h*X+d*H+p*z+m*pt,c[12]=h*C+d*G+p*F+m*B,c[1]=v*P+_*b+y*j+x*k,c[5]=v*I+_*N+y*J+x*ut,c[9]=v*X+_*H+y*z+x*pt,c[13]=v*C+_*G+y*F+x*B,c[2]=E*P+T*b+M*j+g*k,c[6]=E*I+T*N+M*J+g*ut,c[10]=E*X+T*H+M*z+g*pt,c[14]=E*C+T*G+M*F+g*B,c[3]=R*P+D*b+w*j+V*k,c[7]=R*I+D*N+w*J+V*ut,c[11]=R*X+D*H+w*z+V*pt,c[15]=R*C+D*G+w*F+V*B,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],c=t[12],h=t[1],d=t[5],p=t[9],m=t[13],v=t[2],_=t[6],y=t[10],x=t[14],E=t[3],T=t[7],M=t[11],g=t[15];return E*(+c*p*_-l*m*_-c*d*y+s*m*y+l*d*x-s*p*x)+T*(+i*p*x-i*m*y+c*h*y-l*h*x+l*m*v-c*p*v)+M*(+i*m*_-i*d*x-c*h*_+s*h*x+c*d*v-s*m*v)+g*(-l*d*v-i*p*_+i*d*y+l*h*_-s*h*y+s*p*v)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],m=t[7],v=t[8],_=t[9],y=t[10],x=t[11],E=t[12],T=t[13],M=t[14],g=t[15],R=_*M*m-T*y*m+T*p*x-d*M*x-_*p*g+d*y*g,D=E*y*m-v*M*m-E*p*x+h*M*x+v*p*g-h*y*g,w=v*T*m-E*_*m+E*d*x-h*T*x-v*d*g+h*_*g,V=E*_*p-v*T*p-E*d*y+h*T*y+v*d*M-h*_*M,P=i*R+s*D+l*w+c*V;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/P;return t[0]=R*I,t[1]=(T*y*c-_*M*c-T*l*x+s*M*x+_*l*g-s*y*g)*I,t[2]=(d*M*c-T*p*c+T*l*m-s*M*m-d*l*g+s*p*g)*I,t[3]=(_*p*c-d*y*c-_*l*m+s*y*m+d*l*x-s*p*x)*I,t[4]=D*I,t[5]=(v*M*c-E*y*c+E*l*x-i*M*x-v*l*g+i*y*g)*I,t[6]=(E*p*c-h*M*c-E*l*m+i*M*m+h*l*g-i*p*g)*I,t[7]=(h*y*c-v*p*c+v*l*m-i*y*m-h*l*x+i*p*x)*I,t[8]=w*I,t[9]=(E*_*c-v*T*c-E*s*x+i*T*x+v*s*g-i*_*g)*I,t[10]=(h*T*c-E*d*c+E*s*m-i*T*m-h*s*g+i*d*g)*I,t[11]=(v*d*c-h*_*c-v*s*m+i*_*m+h*s*x-i*d*x)*I,t[12]=V*I,t[13]=(v*T*l-E*_*l+E*s*y-i*T*y-v*s*M+i*_*M)*I,t[14]=(E*d*l-h*T*l-E*s*p+i*T*p+h*s*M-i*d*M)*I,t[15]=(h*_*l-v*d*l+v*s*p-i*_*p-h*s*y+i*d*y)*I,this}scale(t){const i=this.elements,s=t.x,l=t.y,c=t.z;return i[0]*=s,i[4]*=l,i[8]*=c,i[1]*=s,i[5]*=l,i[9]*=c,i[2]*=s,i[6]*=l,i[10]*=c,i[3]*=s,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),c=1-s,h=t.x,d=t.y,p=t.z,m=c*h,v=c*d;return this.set(m*h+s,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+s,v*p-l*h,0,m*p-l*d,v*p+l*h,c*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,c,h){return this.set(1,s,c,0,t,1,h,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,v=h+h,_=d+d,y=c*m,x=c*v,E=c*_,T=h*v,M=h*_,g=d*_,R=p*m,D=p*v,w=p*_,V=s.x,P=s.y,I=s.z;return l[0]=(1-(T+g))*V,l[1]=(x+w)*V,l[2]=(E-D)*V,l[3]=0,l[4]=(x-w)*P,l[5]=(1-(y+g))*P,l[6]=(M+R)*P,l[7]=0,l[8]=(E+D)*I,l[9]=(M-R)*I,l[10]=(1-(y+T))*I,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;let c=dr.set(l[0],l[1],l[2]).length();const h=dr.set(l[4],l[5],l[6]).length(),d=dr.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),t.x=l[12],t.y=l[13],t.z=l[14],Ti.copy(this);const m=1/c,v=1/h,_=1/d;return Ti.elements[0]*=m,Ti.elements[1]*=m,Ti.elements[2]*=m,Ti.elements[4]*=v,Ti.elements[5]*=v,Ti.elements[6]*=v,Ti.elements[8]*=_,Ti.elements[9]*=_,Ti.elements[10]*=_,i.setFromRotationMatrix(Ti),s.x=c,s.y=h,s.z=d,this}makePerspective(t,i,s,l,c,h,d=da){const p=this.elements,m=2*c/(i-t),v=2*c/(s-l),_=(i+t)/(i-t),y=(s+l)/(s-l);let x,E;if(d===da)x=-(h+c)/(h-c),E=-2*h*c/(h-c);else if(d===Dc)x=-h/(h-c),E=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=x,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(t,i,s,l,c,h,d=da){const p=this.elements,m=1/(i-t),v=1/(s-l),_=1/(h-c),y=(i+t)*m,x=(s+l)*v;let E,T;if(d===da)E=(h+c)*_,T=-2*_;else if(d===Dc)E=c*_,T=-1*_;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-x,p[2]=0,p[6]=0,p[10]=T,p[14]=-E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}}const dr=new $,Ti=new Ye,NS=new $(0,0,0),OS=new $(1,1,1),qa=new $,oc=new $,ti=new $,Xg=new Ye,qg=new ko;class Bi{constructor(t=0,i=0,s=0,l=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],_=l[2],y=l[6],x=l[10];switch(i){case"XYZ":this._y=Math.asin(Xn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,x),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Xn(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-_,c),this._z=0);break;case"ZXY":this._x=Math.asin(Xn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-_,x),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Xn(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(y,x),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Xn(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-_,c)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-Xn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Xg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xg,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return qg.setFromEuler(this),this.setFromQuaternion(qg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class Dd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zS=0;const Wg=new $,pr=new ko,ra=new Ye,lc=new $,No=new $,PS=new $,IS=new ko,Yg=new $(1,0,0),jg=new $(0,1,0),Zg=new $(0,0,1),Kg={type:"added"},BS={type:"removed"},mr={type:"childadded",child:null},fh={type:"childremoved",child:null};class hn extends Nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=Vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=hn.DEFAULT_UP.clone();const t=new $,i=new Bi,s=new ko,l=new $(1,1,1);function c(){s.setFromEuler(i,!1)}function h(){i.setFromQuaternion(s,void 0,!1)}i._onChange(c),s._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new Ye},normalMatrix:{value:new he}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=hn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return pr.setFromAxisAngle(t,i),this.quaternion.multiply(pr),this}rotateOnWorldAxis(t,i){return pr.setFromAxisAngle(t,i),this.quaternion.premultiply(pr),this}rotateX(t){return this.rotateOnAxis(Yg,t)}rotateY(t){return this.rotateOnAxis(jg,t)}rotateZ(t){return this.rotateOnAxis(Zg,t)}translateOnAxis(t,i){return Wg.copy(t).applyQuaternion(this.quaternion),this.position.add(Wg.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Yg,t)}translateY(t){return this.translateOnAxis(jg,t)}translateZ(t){return this.translateOnAxis(Zg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ra.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?lc.copy(t):lc.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ra.lookAt(No,lc,this.up):ra.lookAt(lc,No,this.up),this.quaternion.setFromRotationMatrix(ra),l&&(ra.extractRotation(l.matrixWorld),pr.setFromRotationMatrix(ra),this.quaternion.premultiply(pr.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kg),mr.child=t,this.dispatchEvent(mr),mr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(BS),fh.child=t,this.dispatchEvent(fh),fh.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ra.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ra.multiply(t.parent.matrixWorld)),t.applyMatrix4(ra),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kg),mr.child=t,this.dispatchEvent(mr),mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const h=this.children[s].getObjectByProperty(t,i);if(h!==void 0)return h}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,PS),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,IS,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(t.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const _=p[m];c(t.shapes,_)}else c(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(t.materials,this.material[p]));l.material=d}else l.material=c(t.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(t.animations,p))}}if(i){const d=h(t.geometries),p=h(t.materials),m=h(t.textures),v=h(t.images),_=h(t.shapes),y=h(t.skeletons),x=h(t.animations),E=h(t.nodes);d.length>0&&(s.geometries=d),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),v.length>0&&(s.images=v),_.length>0&&(s.shapes=_),y.length>0&&(s.skeletons=y),x.length>0&&(s.animations=x),E.length>0&&(s.nodes=E)}return s.object=l,s;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}}hn.DEFAULT_UP=new $(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new $,oa=new $,hh=new $,la=new $,gr=new $,_r=new $,Qg=new $,dh=new $,ph=new $,mh=new $,gh=new tn,_h=new tn,vh=new tn;class Ri{constructor(t=new $,i=new $,s=new $){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),Ai.subVectors(t,i),l.cross(Ai);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(t,i,s,l,c){Ai.subVectors(l,i),oa.subVectors(s,i),hh.subVectors(t,i);const h=Ai.dot(Ai),d=Ai.dot(oa),p=Ai.dot(hh),m=oa.dot(oa),v=oa.dot(hh),_=h*m-d*d;if(_===0)return c.set(0,0,0),null;const y=1/_,x=(m*p-d*v)*y,E=(h*v-d*p)*y;return c.set(1-x-E,E,x)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,la)===null?!1:la.x>=0&&la.y>=0&&la.x+la.y<=1}static getInterpolation(t,i,s,l,c,h,d,p){return this.getBarycoord(t,i,s,l,la)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,la.x),p.addScaledVector(h,la.y),p.addScaledVector(d,la.z),p)}static getInterpolatedAttribute(t,i,s,l,c,h){return gh.setScalar(0),_h.setScalar(0),vh.setScalar(0),gh.fromBufferAttribute(t,i),_h.fromBufferAttribute(t,s),vh.fromBufferAttribute(t,l),h.setScalar(0),h.addScaledVector(gh,c.x),h.addScaledVector(_h,c.y),h.addScaledVector(vh,c.z),h}static isFrontFacing(t,i,s,l){return Ai.subVectors(s,i),oa.subVectors(t,i),Ai.cross(oa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),oa.subVectors(this.a,this.b),Ai.cross(oa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ri.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Ri.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,c){return Ri.getInterpolation(t,this.a,this.b,this.c,i,s,l,c)}containsPoint(t){return Ri.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ri.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,c=this.c;let h,d;gr.subVectors(l,s),_r.subVectors(c,s),dh.subVectors(t,s);const p=gr.dot(dh),m=_r.dot(dh);if(p<=0&&m<=0)return i.copy(s);ph.subVectors(t,l);const v=gr.dot(ph),_=_r.dot(ph);if(v>=0&&_<=v)return i.copy(l);const y=p*_-v*m;if(y<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(s).addScaledVector(gr,h);mh.subVectors(t,c);const x=gr.dot(mh),E=_r.dot(mh);if(E>=0&&x<=E)return i.copy(c);const T=x*m-p*E;if(T<=0&&m>=0&&E<=0)return d=m/(m-E),i.copy(s).addScaledVector(_r,d);const M=v*E-x*_;if(M<=0&&_-v>=0&&x-E>=0)return Qg.subVectors(c,l),d=(_-v)/(_-v+(x-E)),i.copy(l).addScaledVector(Qg,d);const g=1/(M+T+y);return h=T*g,d=y*g,i.copy(s).addScaledVector(gr,h).addScaledVector(_r,d)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wa={h:0,s:0,l:0},cc={h:0,s:0,l:0};function xh(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Se{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=gi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,i),this}setRGB(t,i,s,l=we.workingColorSpace){return this.r=t,this.g=i,this.b=s,we.toWorkingColorSpace(this,l),this}setHSL(t,i,s,l=we.workingColorSpace){if(t=MS(t,1),i=Xn(i,0,1),s=Xn(s,0,1),i===0)this.r=this.g=this.b=s;else{const c=s<=.5?s*(1+i):s+i-s*i,h=2*s-c;this.r=xh(h,c,t+1/3),this.g=xh(h,c,t),this.b=xh(h,c,t-1/3)}return we.toWorkingColorSpace(this,l),this}setStyle(t,i=gi){function s(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return s(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=gi){const s=iv[t.toLowerCase()];return s!==void 0?this.setHex(s,i):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ma(t.r),this.g=ma(t.g),this.b=ma(t.b),this}copyLinearToSRGB(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gi){return we.fromWorkingColorSpace(Dn.copy(this),t),Math.round(Xn(Dn.r*255,0,255))*65536+Math.round(Xn(Dn.g*255,0,255))*256+Math.round(Xn(Dn.b*255,0,255))}getHexString(t=gi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=we.workingColorSpace){we.fromWorkingColorSpace(Dn.copy(this),i);const s=Dn.r,l=Dn.g,c=Dn.b,h=Math.max(s,l,c),d=Math.min(s,l,c);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const _=h-d;switch(m=v<=.5?_/(h+d):_/(2-h-d),h){case s:p=(l-c)/_+(l<c?6:0);break;case l:p=(c-s)/_+2;break;case c:p=(s-l)/_+4;break}p/=6}return t.h=p,t.s=m,t.l=v,t}getRGB(t,i=we.workingColorSpace){return we.fromWorkingColorSpace(Dn.copy(this),i),t.r=Dn.r,t.g=Dn.g,t.b=Dn.b,t}getStyle(t=gi){we.fromWorkingColorSpace(Dn.copy(this),t);const i=Dn.r,s=Dn.g,l=Dn.b;return t!==gi?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(Wa),this.setHSL(Wa.h+t,Wa.s+i,Wa.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(Wa),t.getHSL(cc);const s=nh(Wa.h,cc.h,i),l=nh(Wa.s,cc.s,i),c=nh(Wa.l,cc.l,i);return this.setHSL(s,l,c),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,c=t.elements;return this.r=c[0]*i+c[3]*s+c[6]*l,this.g=c[1]*i+c[4]*s+c[7]*l,this.b=c[2]*i+c[5]*s+c[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Dn=new Se;Se.NAMES=iv;let FS=0;class Or extends Nr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:FS++}),this.uuid=Vo(),this.name="",this.blending=Er,this.side=Ka,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Oh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Og,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lr,this.stencilZFail=lr,this.stencilZPass=lr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Er&&(s.blending=this.blending),this.side!==Ka&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Nh&&(s.blendSrc=this.blendSrc),this.blendDst!==Oh&&(s.blendDst=this.blendDst),this.blendEquation!==Es&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ar&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Og&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==lr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==lr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==lr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(t.textures),h=l(t.images);c.length>0&&(s.textures=c),h.length>0&&(s.images=h)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let c=0;c!==l;++c)s[c]=i[c].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nc extends Or{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=F_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ln=new $,uc=new Me;class _i{constructor(t,i,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=zg,this.updateRanges=[],this.gpuType=ha,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)uc.fromBufferAttribute(this,i),uc.applyMatrix3(t),this.setXY(i,uc.x,uc.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix3(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyMatrix4(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.applyNormalMatrix(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)ln.fromBufferAttribute(this,i),ln.transformDirection(t),this.setXYZ(i,ln.x,ln.y,ln.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=Do(s,this.array)),s}setComponent(t,i,s){return this.normalized&&(s=Vn(s,this.array)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=Do(i,this.array)),i}setX(t,i){return this.normalized&&(i=Vn(i,this.array)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=Do(i,this.array)),i}setY(t,i){return this.normalized&&(i=Vn(i,this.array)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=Do(i,this.array)),i}setZ(t,i){return this.normalized&&(i=Vn(i,this.array)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=Do(i,this.array)),i}setW(t,i){return this.normalized&&(i=Vn(i,this.array)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=Vn(i,this.array),s=Vn(s,this.array)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=Vn(i,this.array),s=Vn(s,this.array),l=Vn(l,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,c){return t*=this.itemSize,this.normalized&&(i=Vn(i,this.array),s=Vn(s,this.array),l=Vn(l,this.array),c=Vn(c,this.array)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=c,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zg&&(t.usage=this.usage),t}}class av extends _i{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class sv extends _i{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class Xe extends _i{constructor(t,i,s){super(new Float32Array(t),i,s)}}let HS=0;const mi=new Ye,yh=new hn,vr=new $,ei=new Xo,Oo=new Xo,_n=new $;class On extends Nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HS++}),this.uuid=Vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tv(t)?sv:av)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const c=new he().getNormalMatrix(t);s.applyNormalMatrix(c),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,i,s){return mi.makeTranslation(t,i,s),this.applyMatrix4(mi),this}scale(t,i,s){return mi.makeScale(t,i,s),this.applyMatrix4(mi),this}lookAt(t){return yh.lookAt(t),yh.updateMatrix(),this.applyMatrix4(yh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,c=t.length;l<c;l++){const h=t[l];s.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Xe(s,3))}else{for(let s=0,l=i.count;s<l;s++){const c=t[s];i.setXYZ(s,c.x,c.y,c.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xo);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const c=i[s];ei.setFromBufferAttribute(c),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,ei.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,ei.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(ei.min),this.boundingBox.expandByPoint(ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fc);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){const s=this.boundingSphere.center;if(ei.setFromBufferAttribute(t),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Oo.setFromBufferAttribute(d),this.morphTargetsRelative?(_n.addVectors(ei.min,Oo.min),ei.expandByPoint(_n),_n.addVectors(ei.max,Oo.max),ei.expandByPoint(_n)):(ei.expandByPoint(Oo.min),ei.expandByPoint(Oo.max))}ei.getCenter(s);let l=0;for(let c=0,h=t.count;c<h;c++)_n.fromBufferAttribute(t,c),l=Math.max(l,s.distanceToSquared(_n));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)_n.fromBufferAttribute(d,m),p&&(vr.fromBufferAttribute(t,m),_n.add(vr)),l=Math.max(l,s.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _i(new Float32Array(4*s.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let X=0;X<s.count;X++)d[X]=new $,p[X]=new $;const m=new $,v=new $,_=new $,y=new Me,x=new Me,E=new Me,T=new $,M=new $;function g(X,C,b){m.fromBufferAttribute(s,X),v.fromBufferAttribute(s,C),_.fromBufferAttribute(s,b),y.fromBufferAttribute(c,X),x.fromBufferAttribute(c,C),E.fromBufferAttribute(c,b),v.sub(m),_.sub(m),x.sub(y),E.sub(y);const N=1/(x.x*E.y-E.x*x.y);isFinite(N)&&(T.copy(v).multiplyScalar(E.y).addScaledVector(_,-x.y).multiplyScalar(N),M.copy(_).multiplyScalar(x.x).addScaledVector(v,-E.x).multiplyScalar(N),d[X].add(T),d[C].add(T),d[b].add(T),p[X].add(M),p[C].add(M),p[b].add(M))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let X=0,C=R.length;X<C;++X){const b=R[X],N=b.start,H=b.count;for(let G=N,j=N+H;G<j;G+=3)g(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const D=new $,w=new $,V=new $,P=new $;function I(X){V.fromBufferAttribute(l,X),P.copy(V);const C=d[X];D.copy(C),D.sub(V.multiplyScalar(V.dot(C))).normalize(),w.crossVectors(P,C);const N=w.dot(p[X])<0?-1:1;h.setXYZW(X,D.x,D.y,D.z,N)}for(let X=0,C=R.length;X<C;++X){const b=R[X],N=b.start,H=b.count;for(let G=N,j=N+H;G<j;G+=3)I(t.getX(G+0)),I(t.getX(G+1)),I(t.getX(G+2))}}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new _i(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let y=0,x=s.count;y<x;y++)s.setXYZ(y,0,0,0);const l=new $,c=new $,h=new $,d=new $,p=new $,m=new $,v=new $,_=new $;if(t)for(let y=0,x=t.count;y<x;y+=3){const E=t.getX(y+0),T=t.getX(y+1),M=t.getX(y+2);l.fromBufferAttribute(i,E),c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,M),v.subVectors(h,c),_.subVectors(l,c),v.cross(_),d.fromBufferAttribute(s,E),p.fromBufferAttribute(s,T),m.fromBufferAttribute(s,M),d.add(v),p.add(v),m.add(v),s.setXYZ(E,d.x,d.y,d.z),s.setXYZ(T,p.x,p.y,p.z),s.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,x=i.count;y<x;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,c),_.subVectors(l,c),v.cross(_),s.setXYZ(y+0,v.x,v.y,v.z),s.setXYZ(y+1,v.x,v.y,v.z),s.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)_n.fromBufferAttribute(t,i),_n.normalize(),t.setXYZ(i,_n.x,_n.y,_n.z)}toNonIndexed(){function t(d,p){const m=d.array,v=d.itemSize,_=d.normalized,y=new m.constructor(p.length*v);let x=0,E=0;for(let T=0,M=p.length;T<M;T++){d.isInterleavedBufferAttribute?x=p[T]*d.data.stride+d.offset:x=p[T]*v;for(let g=0;g<v;g++)y[E++]=m[x++]}return new _i(y,v,_)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new On,s=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=t(p,s);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let v=0,_=m.length;v<_;v++){const y=m[v],x=t(y,s);p.push(x)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(t[m]=p[m]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const m=s[p];t.data.attributes[p]=m.toJSON(t.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let _=0,y=m.length;_<y;_++){const x=m[_];v.push(x.toJSON(t.data))}v.length>0&&(l[p]=v,c=!0)}c&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(t.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(t.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone(i));const l=t.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=t.morphAttributes;for(const m in c){const v=[],_=c[m];for(let y=0,x=_.length;y<x;y++)v.push(_[y].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=t.morphTargetsRelative;const h=t.groups;for(let m=0,v=h.length;m<v;m++){const _=h[m];this.addGroup(_.start,_.count,_.materialIndex)}const d=t.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jg=new Ye,vs=new Cd,fc=new Fc,$g=new $,hc=new $,dc=new $,pc=new $,Sh=new $,mc=new $,t_=new $,gc=new $;class At extends hn{constructor(t=new On,i=new Nc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,c=s.morphAttributes.position,h=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const d=this.morphTargetInfluences;if(c&&d){mc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=d[p],_=c[p];v!==0&&(Sh.fromBufferAttribute(_,t),h?mc.addScaledVector(Sh,v):mc.addScaledVector(Sh.sub(i),v))}i.add(mc)}return i}raycast(t,i){const s=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),fc.copy(s.boundingSphere),fc.applyMatrix4(c),vs.copy(t.ray).recast(t.near),!(fc.containsPoint(vs.origin)===!1&&(vs.intersectSphere(fc,$g)===null||vs.origin.distanceToSquared($g)>(t.far-t.near)**2))&&(Jg.copy(c).invert(),vs.copy(t.ray).applyMatrix4(Jg),!(s.boundingBox!==null&&vs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,vs)))}_computeIntersections(t,i,s){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,_=c.attributes.normal,y=c.groups,x=c.drawRange;if(d!==null)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const M=y[E],g=h[M.materialIndex],R=Math.max(M.start,x.start),D=Math.min(d.count,Math.min(M.start+M.count,x.start+x.count));for(let w=R,V=D;w<V;w+=3){const P=d.getX(w),I=d.getX(w+1),X=d.getX(w+2);l=_c(this,g,t,s,m,v,_,P,I,X),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,x.start),T=Math.min(d.count,x.start+x.count);for(let M=E,g=T;M<g;M+=3){const R=d.getX(M),D=d.getX(M+1),w=d.getX(M+2);l=_c(this,h,t,s,m,v,_,R,D,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let E=0,T=y.length;E<T;E++){const M=y[E],g=h[M.materialIndex],R=Math.max(M.start,x.start),D=Math.min(p.count,Math.min(M.start+M.count,x.start+x.count));for(let w=R,V=D;w<V;w+=3){const P=w,I=w+1,X=w+2;l=_c(this,g,t,s,m,v,_,P,I,X),l&&(l.faceIndex=Math.floor(w/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const E=Math.max(0,x.start),T=Math.min(p.count,x.start+x.count);for(let M=E,g=T;M<g;M+=3){const R=M,D=M+1,w=M+2;l=_c(this,h,t,s,m,v,_,R,D,w),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function GS(o,t,i,s,l,c,h,d){let p;if(t.side===qn?p=s.intersectTriangle(h,c,l,!0,d):p=s.intersectTriangle(l,c,h,t.side===Ka,d),p===null)return null;gc.copy(d),gc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(gc);return m<i.near||m>i.far?null:{distance:m,point:gc.clone(),object:o}}function _c(o,t,i,s,l,c,h,d,p,m){o.getVertexPosition(d,hc),o.getVertexPosition(p,dc),o.getVertexPosition(m,pc);const v=GS(o,t,i,s,hc,dc,pc,t_);if(v){const _=new $;Ri.getBarycoord(t_,hc,dc,pc,_),l&&(v.uv=Ri.getInterpolatedAttribute(l,d,p,m,_,new Me)),c&&(v.uv1=Ri.getInterpolatedAttribute(c,d,p,m,_,new Me)),h&&(v.normal=Ri.getInterpolatedAttribute(h,d,p,m,_,new $),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:p,c:m,normal:new $,materialIndex:0};Ri.getNormal(hc,dc,pc,y.normal),v.face=y,v.barycoord=_}return v}class pe extends On{constructor(t=1,i=1,s=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],v=[],_=[];let y=0,x=0;E("z","y","x",-1,-1,s,i,t,h,c,0),E("z","y","x",1,-1,s,i,-t,h,c,1),E("x","z","y",1,1,t,s,i,l,h,2),E("x","z","y",1,-1,t,s,-i,l,h,3),E("x","y","z",1,-1,t,i,s,l,c,4),E("x","y","z",-1,-1,t,i,-s,l,c,5),this.setIndex(p),this.setAttribute("position",new Xe(m,3)),this.setAttribute("normal",new Xe(v,3)),this.setAttribute("uv",new Xe(_,2));function E(T,M,g,R,D,w,V,P,I,X,C){const b=w/I,N=V/X,H=w/2,G=V/2,j=P/2,J=I+1,z=X+1;let F=0,k=0;const ut=new $;for(let pt=0;pt<z;pt++){const B=pt*N-G;for(let Q=0;Q<J;Q++){const ht=Q*b-H;ut[T]=ht*R,ut[M]=B*D,ut[g]=j,m.push(ut.x,ut.y,ut.z),ut[T]=0,ut[M]=0,ut[g]=P>0?1:-1,v.push(ut.x,ut.y,ut.z),_.push(Q/I),_.push(1-pt/X),F+=1}}for(let pt=0;pt<X;pt++)for(let B=0;B<I;B++){const Q=y+B+J*pt,ht=y+B+J*(pt+1),W=y+(B+1)+J*(pt+1),at=y+(B+1)+J*pt;p.push(Q,ht,at),p.push(ht,W,at),k+=6}d.addGroup(x,k,C),x+=k,y+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ur(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone():Array.isArray(l)?t[i][s]=l.slice():t[i][s]=l}}return t}function Nn(o){const t={};for(let i=0;i<o.length;i++){const s=Ur(o[i]);for(const l in s)t[l]=s[l]}return t}function VS(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function rv(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}const kS={clone:Ur,merge:Nn};var XS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qa extends Or{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=XS,this.fragmentShader=qS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ur(t.uniforms),this.uniformsGroups=VS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(t).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}}class ov extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=da}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,i){super.updateWorldMatrix(t,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ya=new $,e_=new Me,n_=new Me;class ii extends ov{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=Uc*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(eh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uc*2*Math.atan(Math.tan(eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Ya.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ya.x,Ya.y).multiplyScalar(-t/Ya.z),Ya.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ya.x,Ya.y).multiplyScalar(-t/Ya.z)}getViewSize(t,i){return this.getViewBounds(t,e_,n_),i.subVectors(n_,e_)}setViewOffset(t,i,s,l,c,h){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(eh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*s/m,l*=h.width/p,s*=h.height/m}const d=this.filmOffset;d!==0&&(c+=t*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-s,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const xr=-90,yr=1;class WS extends hn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new ii(xr,yr,t,i);l.layers=this.layers,this.add(l);const c=new ii(xr,yr,t,i);c.layers=this.layers,this.add(c);const h=new ii(xr,yr,t,i);h.layers=this.layers,this.add(h);const d=new ii(xr,yr,t,i);d.layers=this.layers,this.add(d);const p=new ii(xr,yr,t,i);p.layers=this.layers,this.add(p);const m=new ii(xr,yr,t,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(t===da)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Dc)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const m of i)this.add(m),m.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,v]=this.children,_=t.getRenderTarget(),y=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,l),t.render(i,c),t.setRenderTarget(s,1,l),t.render(i,h),t.setRenderTarget(s,2,l),t.render(i,d),t.setRenderTarget(s,3,l),t.render(i,p),t.setRenderTarget(s,4,l),t.render(i,m),s.texture.generateMipmaps=T,t.setRenderTarget(s,5,l),t.render(i,v),t.setRenderTarget(_,y,x),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class lv extends Wn{constructor(t,i,s,l,c,h,d,p,m,v){t=t!==void 0?t:[],i=i!==void 0?i:wr,super(t,i,s,l,c,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class YS extends Rs{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new lv(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:Ii}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new pe(5,5,5),c=new Qa({name:"CubemapFromEquirect",uniforms:Ur(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:qn,blending:Za});c.uniforms.tEquirect.value=i;const h=new At(l,c),d=i.minFilter;return i.minFilter===As&&(i.minFilter=Ii),new WS(1,10,this).update(t,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(t,i,s,l){const c=t.getRenderTarget();for(let h=0;h<6;h++)t.setRenderTarget(this,h),t.clear(i,s,l);t.setRenderTarget(c)}}const Mh=new $,jS=new $,ZS=new he;class fa{constructor(t=new $(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=Mh.subVectors(s,i).cross(jS.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i){const s=t.delta(Mh),l=this.normal.dot(s);if(l===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const c=-(t.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(t.start).addScaledVector(s,c)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||ZS.getNormalMatrix(t),l=this.coplanarPoint(Mh).applyMatrix4(t),c=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(c),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xs=new Fc,vc=new $;class Ud{constructor(t=new fa,i=new fa,s=new fa,l=new fa,c=new fa,h=new fa){this.planes=[t,i,s,l,c,h]}set(t,i,s,l,c,h){const d=this.planes;return d[0].copy(t),d[1].copy(i),d[2].copy(s),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=da){const s=this.planes,l=t.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],v=l[5],_=l[6],y=l[7],x=l[8],E=l[9],T=l[10],M=l[11],g=l[12],R=l[13],D=l[14],w=l[15];if(s[0].setComponents(p-c,y-m,M-x,w-g).normalize(),s[1].setComponents(p+c,y+m,M+x,w+g).normalize(),s[2].setComponents(p+h,y+v,M+E,w+R).normalize(),s[3].setComponents(p-h,y-v,M-E,w-R).normalize(),s[4].setComponents(p-d,y-_,M-T,w-D).normalize(),i===da)s[5].setComponents(p+d,y+_,M+T,w+D).normalize();else if(i===Dc)s[5].setComponents(d,_,T,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),xs.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){return xs.center.set(0,0,0),xs.radius=.7071067811865476,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(vc.x=l.normal.x>0?t.max.x:t.min.x,vc.y=l.normal.y>0?t.max.y:t.min.y,vc.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(vc)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cv(){let o=null,t=!1,i=null,s=null;function l(c,h){i(c,h),s=o.requestAnimationFrame(l)}return{start:function(){t!==!0&&i!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function KS(o){const t=new WeakMap;function i(d,p){const m=d.array,v=d.usage,_=m.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,m,v),d.onUploadCallback();let x;if(m instanceof Float32Array)x=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?x=o.HALF_FLOAT:x=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)x=o.SHORT;else if(m instanceof Uint32Array)x=o.UNSIGNED_INT;else if(m instanceof Int32Array)x=o.INT;else if(m instanceof Int8Array)x=o.BYTE;else if(m instanceof Uint8Array)x=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)x=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:x,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:_}}function s(d,p,m){const v=p.array,_=p.updateRanges;if(o.bindBuffer(m,d),_.length===0)o.bufferSubData(m,0,v);else{_.sort((x,E)=>x.start-E.start);let y=0;for(let x=1;x<_.length;x++){const E=_[y],T=_[x];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++y,_[y]=T)}_.length=y+1;for(let x=0,E=_.length;x<E;x++){const T=_[x];o.bufferSubData(m,T.start*v.BYTES_PER_ELEMENT,v,T.start,T.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),t.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=t.get(d);p&&(o.deleteBuffer(p.buffer),t.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=t.get(d);(!v||v.version<d.version)&&t.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=t.get(d);if(m===void 0)t.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}class qo extends On{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const c=t/2,h=i/2,d=Math.floor(s),p=Math.floor(l),m=d+1,v=p+1,_=t/d,y=i/p,x=[],E=[],T=[],M=[];for(let g=0;g<v;g++){const R=g*y-h;for(let D=0;D<m;D++){const w=D*_-c;E.push(w,-R,0),T.push(0,0,1),M.push(D/d),M.push(1-g/p)}}for(let g=0;g<p;g++)for(let R=0;R<d;R++){const D=R+m*g,w=R+m*(g+1),V=R+1+m*(g+1),P=R+1+m*g;x.push(D,w,P),x.push(w,V,P)}this.setIndex(x),this.setAttribute("position",new Xe(E,3)),this.setAttribute("normal",new Xe(T,3)),this.setAttribute("uv",new Xe(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.width,t.height,t.widthSegments,t.heightSegments)}}var QS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JS=`#ifdef USE_ALPHAHASH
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
#endif`,$S=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iM=`#ifdef USE_AOMAP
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
#endif`,aM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sM=`#ifdef USE_BATCHING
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
#endif`,rM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uM=`#ifdef USE_IRIDESCENCE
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
#endif`,fM=`#ifdef USE_BUMPMAP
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
#endif`,hM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,_M=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xM=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yM=`#define PI 3.141592653589793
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
} // validated`,SM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,MM=`vec3 transformedNormal = objectNormal;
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
#endif`,EM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,AM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wM="gl_FragColor = linearToOutputTexel( gl_FragColor );",RM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,CM=`#ifdef USE_ENVMAP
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
#endif`,DM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,UM=`#ifdef USE_ENVMAP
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
#endif`,LM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,NM=`#ifdef USE_ENVMAP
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
#endif`,OM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,IM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BM=`#ifdef USE_GRADIENTMAP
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
}`,FM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,GM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,VM=`uniform bool receiveShadow;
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
#endif`,kM=`#ifdef USE_ENVMAP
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
#endif`,XM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,qM=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,YM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jM=`PhysicalMaterial material;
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
#endif`,ZM=`struct PhysicalMaterial {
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
}`,KM=`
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
#endif`,QM=`#if defined( RE_IndirectDiffuse )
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
#endif`,JM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$M=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,a1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r1=`#if defined( USE_POINTS_UV )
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
#endif`,o1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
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
#endif`,d1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,y1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z1=`float getShadowMask() {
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
}`,P1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,B1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,H1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X1=`#ifdef USE_TRANSMISSION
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
#endif`,q1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nE=`#include <common>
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
}`,iE=`#if DEPTH_PACKING == 3200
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
}`,aE=`#define DISTANCE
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
}`,sE=`#define DISTANCE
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
}`,rE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lE=`uniform float scale;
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
}`,cE=`uniform vec3 diffuse;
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
}`,uE=`#include <common>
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
}`,fE=`uniform vec3 diffuse;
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
}`,hE=`#define LAMBERT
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
}`,dE=`#define LAMBERT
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
}`,pE=`#define MATCAP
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
}`,mE=`#define MATCAP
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
}`,gE=`#define NORMAL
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
}`,_E=`#define NORMAL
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
}`,vE=`#define PHONG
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
}`,xE=`#define PHONG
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
}`,yE=`#define STANDARD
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
}`,SE=`#define STANDARD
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
}`,ME=`#define TOON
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
}`,EE=`#define TOON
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
}`,bE=`uniform float size;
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
}`,TE=`uniform vec3 diffuse;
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
}`,AE=`#include <common>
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
}`,wE=`uniform vec3 color;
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
}`,RE=`uniform float rotation;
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
}`,CE=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:QS,alphahash_pars_fragment:JS,alphamap_fragment:$S,alphamap_pars_fragment:tM,alphatest_fragment:eM,alphatest_pars_fragment:nM,aomap_fragment:iM,aomap_pars_fragment:aM,batching_pars_vertex:sM,batching_vertex:rM,begin_vertex:oM,beginnormal_vertex:lM,bsdfs:cM,iridescence_fragment:uM,bumpmap_pars_fragment:fM,clipping_planes_fragment:hM,clipping_planes_pars_fragment:dM,clipping_planes_pars_vertex:pM,clipping_planes_vertex:mM,color_fragment:gM,color_pars_fragment:_M,color_pars_vertex:vM,color_vertex:xM,common:yM,cube_uv_reflection_fragment:SM,defaultnormal_vertex:MM,displacementmap_pars_vertex:EM,displacementmap_vertex:bM,emissivemap_fragment:TM,emissivemap_pars_fragment:AM,colorspace_fragment:wM,colorspace_pars_fragment:RM,envmap_fragment:CM,envmap_common_pars_fragment:DM,envmap_pars_fragment:UM,envmap_pars_vertex:LM,envmap_physical_pars_fragment:kM,envmap_vertex:NM,fog_vertex:OM,fog_pars_vertex:zM,fog_fragment:PM,fog_pars_fragment:IM,gradientmap_pars_fragment:BM,lightmap_pars_fragment:FM,lights_lambert_fragment:HM,lights_lambert_pars_fragment:GM,lights_pars_begin:VM,lights_toon_fragment:XM,lights_toon_pars_fragment:qM,lights_phong_fragment:WM,lights_phong_pars_fragment:YM,lights_physical_fragment:jM,lights_physical_pars_fragment:ZM,lights_fragment_begin:KM,lights_fragment_maps:QM,lights_fragment_end:JM,logdepthbuf_fragment:$M,logdepthbuf_pars_fragment:t1,logdepthbuf_pars_vertex:e1,logdepthbuf_vertex:n1,map_fragment:i1,map_pars_fragment:a1,map_particle_fragment:s1,map_particle_pars_fragment:r1,metalnessmap_fragment:o1,metalnessmap_pars_fragment:l1,morphinstance_vertex:c1,morphcolor_vertex:u1,morphnormal_vertex:f1,morphtarget_pars_vertex:h1,morphtarget_vertex:d1,normal_fragment_begin:p1,normal_fragment_maps:m1,normal_pars_fragment:g1,normal_pars_vertex:_1,normal_vertex:v1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:y1,clearcoat_normal_fragment_maps:S1,clearcoat_pars_fragment:M1,iridescence_pars_fragment:E1,opaque_fragment:b1,packing:T1,premultiplied_alpha_fragment:A1,project_vertex:w1,dithering_fragment:R1,dithering_pars_fragment:C1,roughnessmap_fragment:D1,roughnessmap_pars_fragment:U1,shadowmap_pars_fragment:L1,shadowmap_pars_vertex:N1,shadowmap_vertex:O1,shadowmask_pars_fragment:z1,skinbase_vertex:P1,skinning_pars_vertex:I1,skinning_vertex:B1,skinnormal_vertex:F1,specularmap_fragment:H1,specularmap_pars_fragment:G1,tonemapping_fragment:V1,tonemapping_pars_fragment:k1,transmission_fragment:X1,transmission_pars_fragment:q1,uv_pars_fragment:W1,uv_pars_vertex:Y1,uv_vertex:j1,worldpos_vertex:Z1,background_vert:K1,background_frag:Q1,backgroundCube_vert:J1,backgroundCube_frag:$1,cube_vert:tE,cube_frag:eE,depth_vert:nE,depth_frag:iE,distanceRGBA_vert:aE,distanceRGBA_frag:sE,equirect_vert:rE,equirect_frag:oE,linedashed_vert:lE,linedashed_frag:cE,meshbasic_vert:uE,meshbasic_frag:fE,meshlambert_vert:hE,meshlambert_frag:dE,meshmatcap_vert:pE,meshmatcap_frag:mE,meshnormal_vert:gE,meshnormal_frag:_E,meshphong_vert:vE,meshphong_frag:xE,meshphysical_vert:yE,meshphysical_frag:SE,meshtoon_vert:ME,meshtoon_frag:EE,points_vert:bE,points_frag:TE,shadow_vert:AE,shadow_frag:wE,sprite_vert:RE,sprite_frag:CE},It={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Pi={basic:{uniforms:Nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:Nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Se(0)}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:Nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:Nn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:Nn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Se(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:Nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:Nn([It.points,It.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:Nn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:Nn([It.common,It.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:Nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:Nn([It.sprite,It.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distanceRGBA:{uniforms:Nn([It.common,It.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distanceRGBA_vert,fragmentShader:de.distanceRGBA_frag},shadow:{uniforms:Nn([It.lights,It.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Pi.physical={uniforms:Nn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};const xc={r:0,b:0,g:0},ys=new Bi,DE=new Ye;function UE(o,t,i,s,l,c,h){const d=new Se(0);let p=c===!0?0:1,m,v,_=null,y=0,x=null;function E(R){let D=R.isScene===!0?R.background:null;return D&&D.isTexture&&(D=(R.backgroundBlurriness>0?i:t).get(D)),D}function T(R){let D=!1;const w=E(R);w===null?g(d,p):w&&w.isColor&&(g(w,1),D=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?s.buffers.color.setClear(0,0,0,1,h):V==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,h),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(R,D){const w=E(D);w&&(w.isCubeTexture||w.mapping===Ic)?(v===void 0&&(v=new At(new pe(1,1,1),new Qa({name:"BackgroundCubeMaterial",uniforms:Ur(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(V,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),ys.copy(D.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),v.material.uniforms.envMap.value=w,v.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(DE.makeRotationFromEuler(ys)),v.material.toneMapped=we.getTransfer(w.colorSpace)!==Ge,(_!==w||y!==w.version||x!==o.toneMapping)&&(v.material.needsUpdate=!0,_=w,y=w.version,x=o.toneMapping),v.layers.enableAll(),R.unshift(v,v.geometry,v.material,0,0,null)):w&&w.isTexture&&(m===void 0&&(m=new At(new qo(2,2),new Qa({name:"BackgroundMaterial",uniforms:Ur(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ka,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=w,m.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,m.material.toneMapped=we.getTransfer(w.colorSpace)!==Ge,w.matrixAutoUpdate===!0&&w.updateMatrix(),m.material.uniforms.uvTransform.value.copy(w.matrix),(_!==w||y!==w.version||x!==o.toneMapping)&&(m.material.needsUpdate=!0,_=w,y=w.version,x=o.toneMapping),m.layers.enableAll(),R.unshift(m,m.geometry,m.material,0,0,null))}function g(R,D){R.getRGB(xc,rv(o)),s.buffers.color.setClear(xc.r,xc.g,xc.b,D,h)}return{getClearColor:function(){return d},setClearColor:function(R,D=1){d.set(R),p=D,g(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(R){p=R,g(d,p)},render:T,addToRenderList:M}}function LE(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=y(null);let c=l,h=!1;function d(b,N,H,G,j){let J=!1;const z=_(G,H,N);c!==z&&(c=z,m(c.object)),J=x(b,G,H,j),J&&E(b,G,H,j),j!==null&&t.update(j,o.ELEMENT_ARRAY_BUFFER),(J||h)&&(h=!1,w(b,N,H,G),j!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(j).buffer))}function p(){return o.createVertexArray()}function m(b){return o.bindVertexArray(b)}function v(b){return o.deleteVertexArray(b)}function _(b,N,H){const G=H.wireframe===!0;let j=s[b.id];j===void 0&&(j={},s[b.id]=j);let J=j[N.id];J===void 0&&(J={},j[N.id]=J);let z=J[G];return z===void 0&&(z=y(p()),J[G]=z),z}function y(b){const N=[],H=[],G=[];for(let j=0;j<i;j++)N[j]=0,H[j]=0,G[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:H,attributeDivisors:G,object:b,attributes:{},index:null}}function x(b,N,H,G){const j=c.attributes,J=N.attributes;let z=0;const F=H.getAttributes();for(const k in F)if(F[k].location>=0){const pt=j[k];let B=J[k];if(B===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),pt===void 0||pt.attribute!==B||B&&pt.data!==B.data)return!0;z++}return c.attributesNum!==z||c.index!==G}function E(b,N,H,G){const j={},J=N.attributes;let z=0;const F=H.getAttributes();for(const k in F)if(F[k].location>=0){let pt=J[k];pt===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(pt=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(pt=b.instanceColor));const B={};B.attribute=pt,pt&&pt.data&&(B.data=pt.data),j[k]=B,z++}c.attributes=j,c.attributesNum=z,c.index=G}function T(){const b=c.newAttributes;for(let N=0,H=b.length;N<H;N++)b[N]=0}function M(b){g(b,0)}function g(b,N){const H=c.newAttributes,G=c.enabledAttributes,j=c.attributeDivisors;H[b]=1,G[b]===0&&(o.enableVertexAttribArray(b),G[b]=1),j[b]!==N&&(o.vertexAttribDivisor(b,N),j[b]=N)}function R(){const b=c.newAttributes,N=c.enabledAttributes;for(let H=0,G=N.length;H<G;H++)N[H]!==b[H]&&(o.disableVertexAttribArray(H),N[H]=0)}function D(b,N,H,G,j,J,z){z===!0?o.vertexAttribIPointer(b,N,H,j,J):o.vertexAttribPointer(b,N,H,G,j,J)}function w(b,N,H,G){T();const j=G.attributes,J=H.getAttributes(),z=N.defaultAttributeValues;for(const F in J){const k=J[F];if(k.location>=0){let ut=j[F];if(ut===void 0&&(F==="instanceMatrix"&&b.instanceMatrix&&(ut=b.instanceMatrix),F==="instanceColor"&&b.instanceColor&&(ut=b.instanceColor)),ut!==void 0){const pt=ut.normalized,B=ut.itemSize,Q=t.get(ut);if(Q===void 0)continue;const ht=Q.buffer,W=Q.type,at=Q.bytesPerElement,gt=W===o.INT||W===o.UNSIGNED_INT||ut.gpuType===Ed;if(ut.isInterleavedBufferAttribute){const vt=ut.data,Rt=vt.stride,bt=ut.offset;if(vt.isInstancedInterleavedBuffer){for(let Xt=0;Xt<k.locationSize;Xt++)g(k.location+Xt,vt.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Xt=0;Xt<k.locationSize;Xt++)M(k.location+Xt);o.bindBuffer(o.ARRAY_BUFFER,ht);for(let Xt=0;Xt<k.locationSize;Xt++)D(k.location+Xt,B/k.locationSize,W,pt,Rt*at,(bt+B/k.locationSize*Xt)*at,gt)}else{if(ut.isInstancedBufferAttribute){for(let vt=0;vt<k.locationSize;vt++)g(k.location+vt,ut.meshPerAttribute);b.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let vt=0;vt<k.locationSize;vt++)M(k.location+vt);o.bindBuffer(o.ARRAY_BUFFER,ht);for(let vt=0;vt<k.locationSize;vt++)D(k.location+vt,B/k.locationSize,W,pt,B*at,B/k.locationSize*vt*at,gt)}}else if(z!==void 0){const pt=z[F];if(pt!==void 0)switch(pt.length){case 2:o.vertexAttrib2fv(k.location,pt);break;case 3:o.vertexAttrib3fv(k.location,pt);break;case 4:o.vertexAttrib4fv(k.location,pt);break;default:o.vertexAttrib1fv(k.location,pt)}}}}R()}function V(){X();for(const b in s){const N=s[b];for(const H in N){const G=N[H];for(const j in G)v(G[j].object),delete G[j];delete N[H]}delete s[b]}}function P(b){if(s[b.id]===void 0)return;const N=s[b.id];for(const H in N){const G=N[H];for(const j in G)v(G[j].object),delete G[j];delete N[H]}delete s[b.id]}function I(b){for(const N in s){const H=s[N];if(H[b.id]===void 0)continue;const G=H[b.id];for(const j in G)v(G[j].object),delete G[j];delete H[b.id]}}function X(){C(),h=!0,c!==l&&(c=l,m(c.object))}function C(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:X,resetDefaultState:C,dispose:V,releaseStatesOfGeometry:P,releaseStatesOfProgram:I,initAttributes:T,enableAttribute:M,disableUnusedAttributes:R}}function NE(o,t,i){let s;function l(m){s=m}function c(m,v){o.drawArrays(s,m,v),i.update(v,s,1)}function h(m,v,_){_!==0&&(o.drawArraysInstanced(s,m,v,_),i.update(v,s,_))}function d(m,v,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,m,0,v,0,_);let x=0;for(let E=0;E<_;E++)x+=v[E];i.update(x,s,1)}function p(m,v,_,y){if(_===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let E=0;E<m.length;E++)h(m[E],v[E],y[E]);else{x.multiDrawArraysInstancedWEBGL(s,m,0,v,0,y,0,_);let E=0;for(let T=0;T<_;T++)E+=v[T]*y[T];i.update(E,s,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function OE(o,t,i,s){let l;function c(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(I){return!(I!==Ci&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(I){const X=I===Go&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ga&&s.convert(I)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ha&&!X)}function p(I){if(I==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const _=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),x=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),E=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),g=o.getParameter(o.MAX_VERTEX_ATTRIBS),R=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),D=o.getParameter(o.MAX_VARYING_VECTORS),w=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),V=E>0,P=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:_,reverseDepthBuffer:y,maxTextures:x,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:M,maxAttributes:g,maxVertexUniforms:R,maxVaryings:D,maxFragmentUniforms:w,vertexTextures:V,maxSamples:P}}function zE(o){const t=this;let i=null,s=0,l=!1,c=!1;const h=new fa,d=new he,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(_,y){const x=_.length!==0||y||s!==0||l;return l=y,s=_.length,x},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(_,y){i=v(_,y,0)},this.setState=function(_,y,x){const E=_.clippingPlanes,T=_.clipIntersection,M=_.clipShadows,g=o.get(_);if(!l||E===null||E.length===0||c&&!M)c?v(null):m();else{const R=c?0:s,D=R*4;let w=g.clippingState||null;p.value=w,w=v(E,y,D,x);for(let V=0;V!==D;++V)w[V]=i[V];g.clippingState=w,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function v(_,y,x,E){const T=_!==null?_.length:0;let M=null;if(T!==0){if(M=p.value,E!==!0||M===null){const g=x+T*4,R=y.matrixWorldInverse;d.getNormalMatrix(R),(M===null||M.length<g)&&(M=new Float32Array(g));for(let D=0,w=x;D!==T;++D,w+=4)h.copy(_[D]).applyMatrix4(R,d),h.normal.toArray(M,w),M[w+3]=h.constant}p.value=M,p.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,M}}function PE(o){let t=new WeakMap;function i(h,d){return d===Vh?h.mapping=wr:d===kh&&(h.mapping=Rr),h}function s(h){if(h&&h.isTexture){const d=h.mapping;if(d===Vh||d===kh)if(t.has(h)){const p=t.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new YS(p.height);return m.fromEquirectangularTexture(o,h),t.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function c(){t=new WeakMap}return{get:s,dispose:c}}class uv extends ov{constructor(t=-1,i=1,s=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=s-t,h=s+t,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}const Mr=4,i_=[.125,.215,.35,.446,.526,.582],bs=20,Eh=new uv,a_=new Se;let bh=null,Th=0,Ah=0,wh=!1;const Ms=(1+Math.sqrt(5))/2,Sr=1/Ms,s_=[new $(-Ms,Sr,0),new $(Ms,Sr,0),new $(-Sr,0,Ms),new $(Sr,0,Ms),new $(0,Ms,-Sr),new $(0,Ms,Sr),new $(-1,1,-1),new $(1,1,-1),new $(-1,1,1),new $(1,1,1)];class r_{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,i=0,s=.1,l=100){bh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,s,l,c),i>0&&this._blur(c,0,0,i),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c_(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l_(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(bh,Th,Ah),this._renderer.xr.enabled=wh,t.scissorTest=!1,yc(t,0,0,t.width,t.height)}_fromTexture(t,i){t.mapping===wr||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),bh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),wh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=i||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,s={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:Go,format:Ci,colorSpace:Lr,depthBuffer:!1},l=o_(t,i,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=o_(t,i,s);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=IE(c)),this._blurMaterial=BE(c,t,i)}return l}_compileMaterial(t){const i=new At(this._lodPlanes[0],t);this._renderer.compile(i,Eh)}_sceneToCubeUV(t,i,s,l){const d=new ii(90,1,i,s),p=[1,-1,1,1,1,1],m=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,y=v.toneMapping;v.getClearColor(a_),v.toneMapping=pa,v.autoClear=!1;const x=new Nc({name:"PMREM.Background",side:qn,depthWrite:!1,depthTest:!1}),E=new At(new pe,x);let T=!1;const M=t.background;M?M.isColor&&(x.color.copy(M),t.background=null,T=!0):(x.color.copy(a_),T=!0);for(let g=0;g<6;g++){const R=g%3;R===0?(d.up.set(0,p[g],0),d.lookAt(m[g],0,0)):R===1?(d.up.set(0,0,p[g]),d.lookAt(0,m[g],0)):(d.up.set(0,p[g],0),d.lookAt(0,0,m[g]));const D=this._cubeSize;yc(l,R*D,g>2?D:0,D,D),v.setRenderTarget(l),T&&v.render(E,d),v.render(t,d)}E.geometry.dispose(),E.material.dispose(),v.toneMapping=y,v.autoClear=_,t.background=M}_textureToCubeUV(t,i){const s=this._renderer,l=t.mapping===wr||t.mapping===Rr;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=c_()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=l_());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new At(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=t;const p=this._cubeSize;yc(i,0,0,3*p,2*p),s.setRenderTarget(i),s.render(h,Eh)}_applyPMREM(t){const i=this._renderer,s=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=s_[(l-c-1)%s_.length];this._blur(t,c-1,c,h,d)}i.autoClear=s}_blur(t,i,s,l,c){const h=this._pingPongRenderTarget;this._halfBlur(t,h,i,s,l,"latitudinal",c),this._halfBlur(h,t,s,s,l,"longitudinal",c)}_halfBlur(t,i,s,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,_=new At(this._lodPlanes[l],m),y=m.uniforms,x=this._sizeLods[s]-1,E=isFinite(c)?Math.PI/(2*x):2*Math.PI/(2*bs-1),T=c/E,M=isFinite(c)?1+Math.floor(v*T):bs;M>bs&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${bs}`);const g=[];let R=0;for(let I=0;I<bs;++I){const X=I/T,C=Math.exp(-X*X/2);g.push(C),I===0?R+=C:I<M&&(R+=2*C)}for(let I=0;I<g.length;I++)g[I]=g[I]/R;y.envMap.value=t.texture,y.samples.value=M,y.weights.value=g,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:D}=this;y.dTheta.value=E,y.mipInt.value=D-s;const w=this._sizeLods[l],V=3*w*(l>D-Mr?l-D+Mr:0),P=4*(this._cubeSize-w);yc(i,V,P,3*w,2*w),p.setRenderTarget(i),p.render(_,Eh)}}function IE(o){const t=[],i=[],s=[];let l=o;const c=o-Mr+1+i_.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-Mr?p=i_[h-o+Mr-1]:h===0&&(p=0),s.push(p);const m=1/(d-2),v=-m,_=1+m,y=[v,v,_,v,_,_,v,v,_,_,v,_],x=6,E=6,T=3,M=2,g=1,R=new Float32Array(T*E*x),D=new Float32Array(M*E*x),w=new Float32Array(g*E*x);for(let P=0;P<x;P++){const I=P%3*2/3-1,X=P>2?0:-1,C=[I,X,0,I+2/3,X,0,I+2/3,X+1,0,I,X,0,I+2/3,X+1,0,I,X+1,0];R.set(C,T*E*P),D.set(y,M*E*P);const b=[P,P,P,P,P,P];w.set(b,g*E*P)}const V=new On;V.setAttribute("position",new _i(R,T)),V.setAttribute("uv",new _i(D,M)),V.setAttribute("faceIndex",new _i(w,g)),t.push(V),l>Mr&&l--}return{lodPlanes:t,sizeLods:i,sigmas:s}}function o_(o,t,i){const s=new Rs(o,t,i);return s.texture.mapping=Ic,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function yc(o,t,i,s,l){o.viewport.set(t,i,s,l),o.scissor.set(t,i,s,l)}function BE(o,t,i){const s=new Float32Array(bs),l=new $(0,1,0);return new Qa({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:Za,depthTest:!1,depthWrite:!1})}function l_(){return new Qa({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ld(),fragmentShader:`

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
		`,blending:Za,depthTest:!1,depthWrite:!1})}function c_(){return new Qa({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ld(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Za,depthTest:!1,depthWrite:!1})}function Ld(){return`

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
	`}function FE(o){let t=new WeakMap,i=null;function s(d){if(d&&d.isTexture){const p=d.mapping,m=p===Vh||p===kh,v=p===wr||p===Rr;if(m||v){let _=t.get(d);const y=_!==void 0?_.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new r_(o)),_=m?i.fromEquirectangular(d,_):i.fromCubemap(d,_),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),_.texture;if(_!==void 0)return _.texture;{const x=d.image;return m&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new r_(o)),_=m?i.fromEquirectangular(d):i.fromCubemap(d),_.texture.pmremVersion=d.pmremVersion,t.set(d,_),d.addEventListener("dispose",c),_.texture):null}}}return d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function HE(o){const t={};function i(s){if(t[s]!==void 0)return t[s];let l;switch(s){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(s)}return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&Po("THREE.WebGLRenderer: "+s+" extension not supported."),l}}}function GE(o,t,i,s){const l={},c=new WeakMap;function h(_){const y=_.target;y.index!==null&&t.remove(y.index);for(const E in y.attributes)t.remove(y.attributes[E]);for(const E in y.morphAttributes){const T=y.morphAttributes[E];for(let M=0,g=T.length;M<g;M++)t.remove(T[M])}y.removeEventListener("dispose",h),delete l[y.id];const x=c.get(y);x&&(t.remove(x),c.delete(y)),s.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(_,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(_){const y=_.attributes;for(const E in y)t.update(y[E],o.ARRAY_BUFFER);const x=_.morphAttributes;for(const E in x){const T=x[E];for(let M=0,g=T.length;M<g;M++)t.update(T[M],o.ARRAY_BUFFER)}}function m(_){const y=[],x=_.index,E=_.attributes.position;let T=0;if(x!==null){const R=x.array;T=x.version;for(let D=0,w=R.length;D<w;D+=3){const V=R[D+0],P=R[D+1],I=R[D+2];y.push(V,P,P,I,I,V)}}else if(E!==void 0){const R=E.array;T=E.version;for(let D=0,w=R.length/3-1;D<w;D+=3){const V=D+0,P=D+1,I=D+2;y.push(V,P,P,I,I,V)}}else return;const M=new(tv(y)?sv:av)(y,1);M.version=T;const g=c.get(_);g&&t.remove(g),c.set(_,M)}function v(_){const y=c.get(_);if(y){const x=_.index;x!==null&&y.version<x.version&&m(_)}else m(_);return c.get(_)}return{get:d,update:p,getWireframeAttribute:v}}function VE(o,t,i){let s;function l(y){s=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function p(y,x){o.drawElements(s,x,c,y*h),i.update(x,s,1)}function m(y,x,E){E!==0&&(o.drawElementsInstanced(s,x,c,y*h,E),i.update(x,s,E))}function v(y,x,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,c,y,0,E);let M=0;for(let g=0;g<E;g++)M+=x[g];i.update(M,s,1)}function _(y,x,E,T){if(E===0)return;const M=t.get("WEBGL_multi_draw");if(M===null)for(let g=0;g<y.length;g++)m(y[g]/h,x[g],T[g]);else{M.multiDrawElementsInstancedWEBGL(s,x,0,c,y,0,T,0,E);let g=0;for(let R=0;R<E;R++)g+=x[R]*T[R];i.update(g,s,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=_}function kE(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function XE(o,t,i){const s=new WeakMap,l=new tn;function c(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,_=v!==void 0?v.length:0;let y=s.get(d);if(y===void 0||y.count!==_){let b=function(){X.dispose(),s.delete(d),d.removeEventListener("dispose",b)};var x=b;y!==void 0&&y.texture.dispose();const E=d.morphAttributes.position!==void 0,T=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,g=d.morphAttributes.position||[],R=d.morphAttributes.normal||[],D=d.morphAttributes.color||[];let w=0;E===!0&&(w=1),T===!0&&(w=2),M===!0&&(w=3);let V=d.attributes.position.count*w,P=1;V>t.maxTextureSize&&(P=Math.ceil(V/t.maxTextureSize),V=t.maxTextureSize);const I=new Float32Array(V*P*4*_),X=new nv(I,V,P,_);X.type=ha,X.needsUpdate=!0;const C=w*4;for(let N=0;N<_;N++){const H=g[N],G=R[N],j=D[N],J=V*P*4*N;for(let z=0;z<H.count;z++){const F=z*C;E===!0&&(l.fromBufferAttribute(H,z),I[J+F+0]=l.x,I[J+F+1]=l.y,I[J+F+2]=l.z,I[J+F+3]=0),T===!0&&(l.fromBufferAttribute(G,z),I[J+F+4]=l.x,I[J+F+5]=l.y,I[J+F+6]=l.z,I[J+F+7]=0),M===!0&&(l.fromBufferAttribute(j,z),I[J+F+8]=l.x,I[J+F+9]=l.y,I[J+F+10]=l.z,I[J+F+11]=j.itemSize===4?l.w:1)}}y={count:_,texture:X,size:new Me(V,P)},s.set(d,y),d.addEventListener("dispose",b)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let E=0;for(let M=0;M<m.length;M++)E+=m[M];const T=d.morphTargetsRelative?1:1-E;p.getUniforms().setValue(o,"morphTargetBaseInfluence",T),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function qE(o,t,i,s){let l=new WeakMap;function c(p){const m=s.render.frame,v=p.geometry,_=t.get(p,v);if(l.get(_)!==m&&(t.update(_),l.set(_,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return _}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}class fv extends Wn{constructor(t,i,s,l,c,h,d,p,m,v=br){if(v!==br&&v!==Dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===br&&(s=ws),s===void 0&&v===Dr&&(s=Cr),super(null,l,c,h,d,p,v,s,m),this.isDepthTexture=!0,this.image={width:t,height:i},this.magFilter=d!==void 0?d:Di,this.minFilter=p!==void 0?p:Di,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}const hv=new Wn,u_=new fv(1,1),dv=new nv,pv=new US,mv=new lv,f_=[],h_=[],d_=new Float32Array(16),p_=new Float32Array(9),m_=new Float32Array(4);function zr(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let c=f_[l];if(c===void 0&&(c=new Float32Array(l),f_[l]=c),t!==0){s.toArray(c,0);for(let h=1,d=0;h!==t;++h)d+=i,o[h].toArray(c,d)}return c}function dn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function pn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Hc(o,t){let i=h_[t];i===void 0&&(i=new Int32Array(t),h_[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function WE(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function YE(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(dn(i,t))return;o.uniform2fv(this.addr,t),pn(i,t)}}function jE(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(dn(i,t))return;o.uniform3fv(this.addr,t),pn(i,t)}}function ZE(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(dn(i,t))return;o.uniform4fv(this.addr,t),pn(i,t)}}function KE(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(dn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),pn(i,t)}else{if(dn(i,s))return;m_.set(s),o.uniformMatrix2fv(this.addr,!1,m_),pn(i,s)}}function QE(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(dn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),pn(i,t)}else{if(dn(i,s))return;p_.set(s),o.uniformMatrix3fv(this.addr,!1,p_),pn(i,s)}}function JE(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(dn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),pn(i,t)}else{if(dn(i,s))return;d_.set(s),o.uniformMatrix4fv(this.addr,!1,d_),pn(i,s)}}function $E(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function tb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(dn(i,t))return;o.uniform2iv(this.addr,t),pn(i,t)}}function eb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(dn(i,t))return;o.uniform3iv(this.addr,t),pn(i,t)}}function nb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(dn(i,t))return;o.uniform4iv(this.addr,t),pn(i,t)}}function ib(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function ab(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(dn(i,t))return;o.uniform2uiv(this.addr,t),pn(i,t)}}function sb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(dn(i,t))return;o.uniform3uiv(this.addr,t),pn(i,t)}}function rb(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(dn(i,t))return;o.uniform4uiv(this.addr,t),pn(i,t)}}function ob(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(u_.compareFunction=$_,c=u_):c=hv,i.setTexture2D(t||c,l)}function lb(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||pv,l)}function cb(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTextureCube(t||mv,l)}function ub(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||dv,l)}function fb(o){switch(o){case 5126:return WE;case 35664:return YE;case 35665:return jE;case 35666:return ZE;case 35674:return KE;case 35675:return QE;case 35676:return JE;case 5124:case 35670:return $E;case 35667:case 35671:return tb;case 35668:case 35672:return eb;case 35669:case 35673:return nb;case 5125:return ib;case 36294:return ab;case 36295:return sb;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return ob;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return cb;case 36289:case 36303:case 36311:case 36292:return ub}}function hb(o,t){o.uniform1fv(this.addr,t)}function db(o,t){const i=zr(t,this.size,2);o.uniform2fv(this.addr,i)}function pb(o,t){const i=zr(t,this.size,3);o.uniform3fv(this.addr,i)}function mb(o,t){const i=zr(t,this.size,4);o.uniform4fv(this.addr,i)}function gb(o,t){const i=zr(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function _b(o,t){const i=zr(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function vb(o,t){const i=zr(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function xb(o,t){o.uniform1iv(this.addr,t)}function yb(o,t){o.uniform2iv(this.addr,t)}function Sb(o,t){o.uniform3iv(this.addr,t)}function Mb(o,t){o.uniform4iv(this.addr,t)}function Eb(o,t){o.uniform1uiv(this.addr,t)}function bb(o,t){o.uniform2uiv(this.addr,t)}function Tb(o,t){o.uniform3uiv(this.addr,t)}function Ab(o,t){o.uniform4uiv(this.addr,t)}function wb(o,t,i){const s=this.cache,l=t.length,c=Hc(i,l);dn(s,c)||(o.uniform1iv(this.addr,c),pn(s,c));for(let h=0;h!==l;++h)i.setTexture2D(t[h]||hv,c[h])}function Rb(o,t,i){const s=this.cache,l=t.length,c=Hc(i,l);dn(s,c)||(o.uniform1iv(this.addr,c),pn(s,c));for(let h=0;h!==l;++h)i.setTexture3D(t[h]||pv,c[h])}function Cb(o,t,i){const s=this.cache,l=t.length,c=Hc(i,l);dn(s,c)||(o.uniform1iv(this.addr,c),pn(s,c));for(let h=0;h!==l;++h)i.setTextureCube(t[h]||mv,c[h])}function Db(o,t,i){const s=this.cache,l=t.length,c=Hc(i,l);dn(s,c)||(o.uniform1iv(this.addr,c),pn(s,c));for(let h=0;h!==l;++h)i.setTexture2DArray(t[h]||dv,c[h])}function Ub(o){switch(o){case 5126:return hb;case 35664:return db;case 35665:return pb;case 35666:return mb;case 35674:return gb;case 35675:return _b;case 35676:return vb;case 5124:case 35670:return xb;case 35667:case 35671:return yb;case 35668:case 35672:return Sb;case 35669:case 35673:return Mb;case 5125:return Eb;case 36294:return bb;case 36295:return Tb;case 36296:return Ab;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Rb;case 35680:case 36300:case 36308:case 36293:return Cb;case 36289:case 36303:case 36311:case 36292:return Db}}class Lb{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=fb(i.type)}}class Nb{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=Ub(i.type)}}class Ob{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(t,i[d.id],s)}}}const Rh=/(\w+)(\])?(\[|\.)?/g;function g_(o,t){o.seq.push(t),o.map[t.id]=t}function zb(o,t,i){const s=o.name,l=s.length;for(Rh.lastIndex=0;;){const c=Rh.exec(s),h=Rh.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){g_(i,m===void 0?new Lb(d,o,t):new Nb(d,o,t));break}else{let _=i.map[d];_===void 0&&(_=new Ob(d),g_(i,_)),i=_}}}class Cc{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let l=0;l<s;++l){const c=t.getActiveUniform(i,l),h=t.getUniformLocation(i,c.name);zb(c,h,this)}}setValue(t,i,s,l){const c=this.map[i];c!==void 0&&c.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=s[d.id];p.needsUpdate!==!1&&d.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,c=t.length;l!==c;++l){const h=t[l];h.id in i&&s.push(h)}return s}}function __(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const Pb=37297;let Ib=0;function Bb(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),c=Math.min(t+6,i.length);for(let h=l;h<c;h++){const d=h+1;s.push(`${d===t?">":" "} ${d}: ${i[h]}`)}return s.join(`
`)}const v_=new he;function Fb(o){we._getMatrix(v_,we.workingColorSpace,o);const t=`mat3( ${v_.elements.map(i=>i.toFixed(4))} )`;switch(we.getTransfer(o)){case Bc:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function x_(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),l=o.getShaderInfoLog(t).trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+Bb(o.getShaderSource(t),h)}else return l}function Hb(o,t){const i=Fb(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Gb(o,t){let i;switch(t){case sS:i="Linear";break;case rS:i="Reinhard";break;case oS:i="Cineon";break;case H_:i="ACESFilmic";break;case cS:i="AgX";break;case uS:i="Neutral";break;case lS:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Sc=new $;function Vb(){we.getLuminanceCoefficients(Sc);const o=Sc.x.toFixed(4),t=Sc.y.toFixed(4),i=Sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kb(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Io).join(`
`)}function Xb(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function qb(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const c=o.getActiveAttrib(t,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(t,h),locationSize:d}}return i}function Io(o){return o!==""}function y_(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function S_(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Wb=/^[ \t]*#include +<([\w\d./]+)>/gm;function vd(o){return o.replace(Wb,jb)}const Yb=new Map;function jb(o,t){let i=de[t];if(i===void 0){const s=Yb.get(t);if(s!==void 0)i=de[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return vd(i)}const Zb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function M_(o){return o.replace(Zb,Kb)}function Kb(o,t,i,s){let l="";for(let c=parseInt(t);c<parseInt(i);c++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function E_(o){let t=`precision ${o.precision} float;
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
#define LOW_PRECISION`),t}function Qb(o){let t="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Md?t="SHADOWMAP_TYPE_PCF":o.shadowMapType===By?t="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ua&&(t="SHADOWMAP_TYPE_VSM"),t}function Jb(o){let t="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case wr:case Rr:t="ENVMAP_TYPE_CUBE";break;case Ic:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $b(o){let t="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case Rr:t="ENVMAP_MODE_REFRACTION";break}return t}function tT(o){let t="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case F_:t="ENVMAP_BLENDING_MULTIPLY";break;case iS:t="ENVMAP_BLENDING_MIX";break;case aS:t="ENVMAP_BLENDING_ADD";break}return t}function eT(o){const t=o.envMapCubeUVHeight;if(t===null)return null;const i=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:s,maxMip:i}}function nT(o,t,i,s){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=Qb(i),m=Jb(i),v=$b(i),_=tT(i),y=eT(i),x=kb(i),E=Xb(c),T=l.createProgram();let M,g,R=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Io).join(`
`),M.length>0&&(M+=`
`),g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E].filter(Io).join(`
`),g.length>0&&(g+=`
`)):(M=[E_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Io).join(`
`),g=[E_(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,E,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+_:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==pa?"#define TONE_MAPPING":"",i.toneMapping!==pa?de.tonemapping_pars_fragment:"",i.toneMapping!==pa?Gb("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Hb("linearToOutputTexel",i.outputColorSpace),Vb(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Io).join(`
`)),h=vd(h),h=y_(h,i),h=S_(h,i),d=vd(d),d=y_(d,i),d=S_(d,i),h=M_(h),d=M_(d),i.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,g=["#define varying in",i.glslVersion===Pg?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Pg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const D=R+M+h,w=R+g+d,V=__(l,l.VERTEX_SHADER,D),P=__(l,l.FRAGMENT_SHADER,w);l.attachShader(T,V),l.attachShader(T,P),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function I(N){if(o.debug.checkShaderErrors){const H=l.getProgramInfoLog(T).trim(),G=l.getShaderInfoLog(V).trim(),j=l.getShaderInfoLog(P).trim();let J=!0,z=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(J=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,V,P);else{const F=x_(l,V,"vertex"),k=x_(l,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+H+`
`+F+`
`+k)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(G===""||j==="")&&(z=!1);z&&(N.diagnostics={runnable:J,programLog:H,vertexShader:{log:G,prefix:M},fragmentShader:{log:j,prefix:g}})}l.deleteShader(V),l.deleteShader(P),X=new Cc(l,T),C=qb(l,T)}let X;this.getUniforms=function(){return X===void 0&&I(this),X};let C;this.getAttributes=function(){return C===void 0&&I(this),C};let b=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=l.getProgramParameter(T,Pb)),b},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Ib++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=V,this.fragmentShader=P,this}let iT=0;class aT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const i=t.vertexShader,s=t.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(s),h=this._getShaderCacheForMaterial(t);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new sT(t),i.set(t,s)),s}}class sT{constructor(t){this.id=iT++,this.code=t,this.usedTimes=0}}function rT(o,t,i,s,l,c,h){const d=new Dd,p=new aT,m=new Set,v=[],_=l.logarithmicDepthBuffer,y=l.vertexTextures;let x=l.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(C){return m.add(C),C===0?"uv":`uv${C}`}function M(C,b,N,H,G){const j=H.fog,J=G.geometry,z=C.isMeshStandardMaterial?H.environment:null,F=(C.isMeshStandardMaterial?i:t).get(C.envMap||z),k=F&&F.mapping===Ic?F.image.height:null,ut=E[C.type];C.precision!==null&&(x=l.getMaxPrecision(C.precision),x!==C.precision&&console.warn("THREE.WebGLProgram.getParameters:",C.precision,"not supported, using",x,"instead."));const pt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,B=pt!==void 0?pt.length:0;let Q=0;J.morphAttributes.position!==void 0&&(Q=1),J.morphAttributes.normal!==void 0&&(Q=2),J.morphAttributes.color!==void 0&&(Q=3);let ht,W,at,gt;if(ut){const Ae=Pi[ut];ht=Ae.vertexShader,W=Ae.fragmentShader}else ht=C.vertexShader,W=C.fragmentShader,p.update(C),at=p.getVertexShaderID(C),gt=p.getFragmentShaderID(C);const vt=o.getRenderTarget(),Rt=o.state.buffers.depth.getReversed(),bt=G.isInstancedMesh===!0,Xt=G.isBatchedMesh===!0,se=!!C.map,te=!!C.matcap,Le=!!F,K=!!C.aoMap,Ve=!!C.lightMap,re=!!C.bumpMap,ne=!!C.normalMap,Ut=!!C.displacementMap,_e=!!C.emissiveMap,jt=!!C.metalnessMap,O=!!C.roughnessMap,A=C.anisotropy>0,Z=C.clearcoat>0,st=C.dispersion>0,_t=C.iridescence>0,mt=C.sheen>0,Bt=C.transmission>0,Ct=A&&!!C.anisotropyMap,Ht=Z&&!!C.clearcoatMap,ve=Z&&!!C.clearcoatNormalMap,wt=Z&&!!C.clearcoatRoughnessMap,Gt=_t&&!!C.iridescenceMap,Qt=_t&&!!C.iridescenceThicknessMap,Zt=mt&&!!C.sheenColorMap,Ft=mt&&!!C.sheenRoughnessMap,ee=!!C.specularMap,ce=!!C.specularColorMap,Pe=!!C.specularIntensityMap,tt=Bt&&!!C.transmissionMap,Lt=Bt&&!!C.thicknessMap,xt=!!C.gradientMap,Et=!!C.alphaMap,Nt=C.alphaTest>0,Pt=!!C.alphaHash,ie=!!C.extensions;let je=pa;C.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(je=o.toneMapping);const cn={shaderID:ut,shaderType:C.type,shaderName:C.name,vertexShader:ht,fragmentShader:W,defines:C.defines,customVertexShaderID:at,customFragmentShaderID:gt,isRawShaderMaterial:C.isRawShaderMaterial===!0,glslVersion:C.glslVersion,precision:x,batching:Xt,batchingColor:Xt&&G._colorsTexture!==null,instancing:bt,instancingColor:bt&&G.instanceColor!==null,instancingMorph:bt&&G.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:vt===null?o.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Lr,alphaToCoverage:!!C.alphaToCoverage,map:se,matcap:te,envMap:Le,envMapMode:Le&&F.mapping,envMapCubeUVHeight:k,aoMap:K,lightMap:Ve,bumpMap:re,normalMap:ne,displacementMap:y&&Ut,emissiveMap:_e,normalMapObjectSpace:ne&&C.normalMapType===pS,normalMapTangentSpace:ne&&C.normalMapType===J_,metalnessMap:jt,roughnessMap:O,anisotropy:A,anisotropyMap:Ct,clearcoat:Z,clearcoatMap:Ht,clearcoatNormalMap:ve,clearcoatRoughnessMap:wt,dispersion:st,iridescence:_t,iridescenceMap:Gt,iridescenceThicknessMap:Qt,sheen:mt,sheenColorMap:Zt,sheenRoughnessMap:Ft,specularMap:ee,specularColorMap:ce,specularIntensityMap:Pe,transmission:Bt,transmissionMap:tt,thicknessMap:Lt,gradientMap:xt,opaque:C.transparent===!1&&C.blending===Er&&C.alphaToCoverage===!1,alphaMap:Et,alphaTest:Nt,alphaHash:Pt,combine:C.combine,mapUv:se&&T(C.map.channel),aoMapUv:K&&T(C.aoMap.channel),lightMapUv:Ve&&T(C.lightMap.channel),bumpMapUv:re&&T(C.bumpMap.channel),normalMapUv:ne&&T(C.normalMap.channel),displacementMapUv:Ut&&T(C.displacementMap.channel),emissiveMapUv:_e&&T(C.emissiveMap.channel),metalnessMapUv:jt&&T(C.metalnessMap.channel),roughnessMapUv:O&&T(C.roughnessMap.channel),anisotropyMapUv:Ct&&T(C.anisotropyMap.channel),clearcoatMapUv:Ht&&T(C.clearcoatMap.channel),clearcoatNormalMapUv:ve&&T(C.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&T(C.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&T(C.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&T(C.iridescenceThicknessMap.channel),sheenColorMapUv:Zt&&T(C.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&T(C.sheenRoughnessMap.channel),specularMapUv:ee&&T(C.specularMap.channel),specularColorMapUv:ce&&T(C.specularColorMap.channel),specularIntensityMapUv:Pe&&T(C.specularIntensityMap.channel),transmissionMapUv:tt&&T(C.transmissionMap.channel),thicknessMapUv:Lt&&T(C.thicknessMap.channel),alphaMapUv:Et&&T(C.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(ne||A),vertexColors:C.vertexColors,vertexAlphas:C.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!J.attributes.uv&&(se||Et),fog:!!j,useFog:C.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:C.flatShading===!0,sizeAttenuation:C.sizeAttenuation===!0,logarithmicDepthBuffer:_,reverseDepthBuffer:Rt,skinning:G.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:Q,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:C.dithering,shadowMapEnabled:o.shadowMap.enabled&&N.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:se&&C.map.isVideoTexture===!0&&we.getTransfer(C.map.colorSpace)===Ge,decodeVideoTextureEmissive:_e&&C.emissiveMap.isVideoTexture===!0&&we.getTransfer(C.emissiveMap.colorSpace)===Ge,premultipliedAlpha:C.premultipliedAlpha,doubleSided:C.side===wi,flipSided:C.side===qn,useDepthPacking:C.depthPacking>=0,depthPacking:C.depthPacking||0,index0AttributeName:C.index0AttributeName,extensionClipCullDistance:ie&&C.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&C.extensions.multiDraw===!0||Xt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:C.customProgramCacheKey()};return cn.vertexUv1s=m.has(1),cn.vertexUv2s=m.has(2),cn.vertexUv3s=m.has(3),m.clear(),cn}function g(C){const b=[];if(C.shaderID?b.push(C.shaderID):(b.push(C.customVertexShaderID),b.push(C.customFragmentShaderID)),C.defines!==void 0)for(const N in C.defines)b.push(N),b.push(C.defines[N]);return C.isRawShaderMaterial===!1&&(R(b,C),D(b,C),b.push(o.outputColorSpace)),b.push(C.customProgramCacheKey),b.join()}function R(C,b){C.push(b.precision),C.push(b.outputColorSpace),C.push(b.envMapMode),C.push(b.envMapCubeUVHeight),C.push(b.mapUv),C.push(b.alphaMapUv),C.push(b.lightMapUv),C.push(b.aoMapUv),C.push(b.bumpMapUv),C.push(b.normalMapUv),C.push(b.displacementMapUv),C.push(b.emissiveMapUv),C.push(b.metalnessMapUv),C.push(b.roughnessMapUv),C.push(b.anisotropyMapUv),C.push(b.clearcoatMapUv),C.push(b.clearcoatNormalMapUv),C.push(b.clearcoatRoughnessMapUv),C.push(b.iridescenceMapUv),C.push(b.iridescenceThicknessMapUv),C.push(b.sheenColorMapUv),C.push(b.sheenRoughnessMapUv),C.push(b.specularMapUv),C.push(b.specularColorMapUv),C.push(b.specularIntensityMapUv),C.push(b.transmissionMapUv),C.push(b.thicknessMapUv),C.push(b.combine),C.push(b.fogExp2),C.push(b.sizeAttenuation),C.push(b.morphTargetsCount),C.push(b.morphAttributeCount),C.push(b.numDirLights),C.push(b.numPointLights),C.push(b.numSpotLights),C.push(b.numSpotLightMaps),C.push(b.numHemiLights),C.push(b.numRectAreaLights),C.push(b.numDirLightShadows),C.push(b.numPointLightShadows),C.push(b.numSpotLightShadows),C.push(b.numSpotLightShadowsWithMaps),C.push(b.numLightProbes),C.push(b.shadowMapType),C.push(b.toneMapping),C.push(b.numClippingPlanes),C.push(b.numClipIntersection),C.push(b.depthPacking)}function D(C,b){d.disableAll(),b.supportsVertexTextures&&d.enable(0),b.instancing&&d.enable(1),b.instancingColor&&d.enable(2),b.instancingMorph&&d.enable(3),b.matcap&&d.enable(4),b.envMap&&d.enable(5),b.normalMapObjectSpace&&d.enable(6),b.normalMapTangentSpace&&d.enable(7),b.clearcoat&&d.enable(8),b.iridescence&&d.enable(9),b.alphaTest&&d.enable(10),b.vertexColors&&d.enable(11),b.vertexAlphas&&d.enable(12),b.vertexUv1s&&d.enable(13),b.vertexUv2s&&d.enable(14),b.vertexUv3s&&d.enable(15),b.vertexTangents&&d.enable(16),b.anisotropy&&d.enable(17),b.alphaHash&&d.enable(18),b.batching&&d.enable(19),b.dispersion&&d.enable(20),b.batchingColor&&d.enable(21),C.push(d.mask),d.disableAll(),b.fog&&d.enable(0),b.useFog&&d.enable(1),b.flatShading&&d.enable(2),b.logarithmicDepthBuffer&&d.enable(3),b.reverseDepthBuffer&&d.enable(4),b.skinning&&d.enable(5),b.morphTargets&&d.enable(6),b.morphNormals&&d.enable(7),b.morphColors&&d.enable(8),b.premultipliedAlpha&&d.enable(9),b.shadowMapEnabled&&d.enable(10),b.doubleSided&&d.enable(11),b.flipSided&&d.enable(12),b.useDepthPacking&&d.enable(13),b.dithering&&d.enable(14),b.transmission&&d.enable(15),b.sheen&&d.enable(16),b.opaque&&d.enable(17),b.pointsUvs&&d.enable(18),b.decodeVideoTexture&&d.enable(19),b.decodeVideoTextureEmissive&&d.enable(20),b.alphaToCoverage&&d.enable(21),C.push(d.mask)}function w(C){const b=E[C.type];let N;if(b){const H=Pi[b];N=kS.clone(H.uniforms)}else N=C.uniforms;return N}function V(C,b){let N;for(let H=0,G=v.length;H<G;H++){const j=v[H];if(j.cacheKey===b){N=j,++N.usedTimes;break}}return N===void 0&&(N=new nT(o,b,C,c),v.push(N)),N}function P(C){if(--C.usedTimes===0){const b=v.indexOf(C);v[b]=v[v.length-1],v.pop(),C.destroy()}}function I(C){p.remove(C)}function X(){p.dispose()}return{getParameters:M,getProgramCacheKey:g,getUniforms:w,acquireProgram:V,releaseProgram:P,releaseShaderCache:I,programs:v,dispose:X}}function oT(){let o=new WeakMap;function t(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function s(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:c}}function lT(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.z!==t.z?o.z-t.z:o.id-t.id}function b_(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function T_(){const o=[];let t=0;const i=[],s=[],l=[];function c(){t=0,i.length=0,s.length=0,l.length=0}function h(_,y,x,E,T,M){let g=o[t];return g===void 0?(g={id:_.id,object:_,geometry:y,material:x,groupOrder:E,renderOrder:_.renderOrder,z:T,group:M},o[t]=g):(g.id=_.id,g.object=_,g.geometry=y,g.material=x,g.groupOrder=E,g.renderOrder=_.renderOrder,g.z=T,g.group=M),t++,g}function d(_,y,x,E,T,M){const g=h(_,y,x,E,T,M);x.transmission>0?s.push(g):x.transparent===!0?l.push(g):i.push(g)}function p(_,y,x,E,T,M){const g=h(_,y,x,E,T,M);x.transmission>0?s.unshift(g):x.transparent===!0?l.unshift(g):i.unshift(g)}function m(_,y){i.length>1&&i.sort(_||lT),s.length>1&&s.sort(y||b_),l.length>1&&l.sort(y||b_)}function v(){for(let _=t,y=o.length;_<y;_++){const x=o[_];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:s,transparent:l,init:c,push:d,unshift:p,finish:v,sort:m}}function cT(){let o=new WeakMap;function t(s,l){const c=o.get(s);let h;return c===void 0?(h=new T_,o.set(s,[h])):l>=c.length?(h=new T_,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:t,dispose:i}}function uT(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new $,color:new Se};break;case"SpotLight":i={position:new $,direction:new $,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new $,color:new Se,distance:0,decay:0};break;case"HemisphereLight":i={direction:new $,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":i={color:new Se,position:new $,halfWidth:new $,halfHeight:new $};break}return o[t.id]=i,i}}}function fT(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let hT=0;function dT(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function pT(o){const t=new uT,i=fT(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new $);const l=new $,c=new Ye,h=new Ye;function d(m){let v=0,_=0,y=0;for(let C=0;C<9;C++)s.probe[C].set(0,0,0);let x=0,E=0,T=0,M=0,g=0,R=0,D=0,w=0,V=0,P=0,I=0;m.sort(dT);for(let C=0,b=m.length;C<b;C++){const N=m[C],H=N.color,G=N.intensity,j=N.distance,J=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)v+=H.r*G,_+=H.g*G,y+=H.b*G;else if(N.isLightProbe){for(let z=0;z<9;z++)s.probe[z].addScaledVector(N.sh.coefficients[z],G);I++}else if(N.isDirectionalLight){const z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const F=N.shadow,k=i.get(N);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,s.directionalShadow[x]=k,s.directionalShadowMap[x]=J,s.directionalShadowMatrix[x]=N.shadow.matrix,R++}s.directional[x]=z,x++}else if(N.isSpotLight){const z=t.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(H).multiplyScalar(G),z.distance=j,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,s.spot[T]=z;const F=N.shadow;if(N.map&&(s.spotLightMap[V]=N.map,V++,F.updateMatrices(N),N.castShadow&&P++),s.spotLightMatrix[T]=F.matrix,N.castShadow){const k=i.get(N);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,s.spotShadow[T]=k,s.spotShadowMap[T]=J,w++}T++}else if(N.isRectAreaLight){const z=t.get(N);z.color.copy(H).multiplyScalar(G),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),s.rectArea[M]=z,M++}else if(N.isPointLight){const z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){const F=N.shadow,k=i.get(N);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,s.pointShadow[E]=k,s.pointShadowMap[E]=J,s.pointShadowMatrix[E]=N.shadow.matrix,D++}s.point[E]=z,E++}else if(N.isHemisphereLight){const z=t.get(N);z.skyColor.copy(N.color).multiplyScalar(G),z.groundColor.copy(N.groundColor).multiplyScalar(G),s.hemi[g]=z,g++}}M>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=It.LTC_FLOAT_1,s.rectAreaLTC2=It.LTC_FLOAT_2):(s.rectAreaLTC1=It.LTC_HALF_1,s.rectAreaLTC2=It.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=_,s.ambient[2]=y;const X=s.hash;(X.directionalLength!==x||X.pointLength!==E||X.spotLength!==T||X.rectAreaLength!==M||X.hemiLength!==g||X.numDirectionalShadows!==R||X.numPointShadows!==D||X.numSpotShadows!==w||X.numSpotMaps!==V||X.numLightProbes!==I)&&(s.directional.length=x,s.spot.length=T,s.rectArea.length=M,s.point.length=E,s.hemi.length=g,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=D,s.pointShadowMap.length=D,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=D,s.spotLightMatrix.length=w+V-P,s.spotLightMap.length=V,s.numSpotLightShadowsWithMaps=P,s.numLightProbes=I,X.directionalLength=x,X.pointLength=E,X.spotLength=T,X.rectAreaLength=M,X.hemiLength=g,X.numDirectionalShadows=R,X.numPointShadows=D,X.numSpotShadows=w,X.numSpotMaps=V,X.numLightProbes=I,s.version=hT++)}function p(m,v){let _=0,y=0,x=0,E=0,T=0;const M=v.matrixWorldInverse;for(let g=0,R=m.length;g<R;g++){const D=m[g];if(D.isDirectionalLight){const w=s.directional[_];w.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),_++}else if(D.isSpotLight){const w=s.spot[x];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(M),w.direction.setFromMatrixPosition(D.matrixWorld),l.setFromMatrixPosition(D.target.matrixWorld),w.direction.sub(l),w.direction.transformDirection(M),x++}else if(D.isRectAreaLight){const w=s.rectArea[E];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(M),h.identity(),c.copy(D.matrixWorld),c.premultiply(M),h.extractRotation(c),w.halfWidth.set(D.width*.5,0,0),w.halfHeight.set(0,D.height*.5,0),w.halfWidth.applyMatrix4(h),w.halfHeight.applyMatrix4(h),E++}else if(D.isPointLight){const w=s.point[y];w.position.setFromMatrixPosition(D.matrixWorld),w.position.applyMatrix4(M),y++}else if(D.isHemisphereLight){const w=s.hemi[T];w.direction.setFromMatrixPosition(D.matrixWorld),w.direction.transformDirection(M),T++}}}return{setup:d,setupView:p,state:s}}function A_(o){const t=new pT(o),i=[],s=[];function l(v){m.camera=v,i.length=0,s.length=0}function c(v){i.push(v)}function h(v){s.push(v)}function d(){t.setup(i)}function p(v){t.setupView(i,v)}const m={lightsArray:i,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function mT(o){let t=new WeakMap;function i(l,c=0){const h=t.get(l);let d;return h===void 0?(d=new A_(o),t.set(l,[d])):c>=h.length?(d=new A_(o),h.push(d)):d=h[c],d}function s(){t=new WeakMap}return{get:i,dispose:s}}class gT extends Or{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class _T extends Or{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const vT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xT=`uniform sampler2D shadow_pass;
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
}`;function yT(o,t,i){let s=new Ud;const l=new Me,c=new Me,h=new tn,d=new gT({depthPacking:dS}),p=new _T,m={},v=i.maxTextureSize,_={[Ka]:qn,[qn]:Ka,[wi]:wi},y=new Qa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:vT,fragmentShader:xT}),x=y.clone();x.defines.HORIZONTAL_PASS=1;const E=new On;E.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new At(E,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Md;let g=this.type;this.render=function(P,I,X){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;const C=o.getRenderTarget(),b=o.getActiveCubeFace(),N=o.getActiveMipmapLevel(),H=o.state;H.setBlending(Za),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const G=g!==ua&&this.type===ua,j=g===ua&&this.type!==ua;for(let J=0,z=P.length;J<z;J++){const F=P[J],k=F.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;l.copy(k.mapSize);const ut=k.getFrameExtents();if(l.multiply(ut),c.copy(k.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/ut.x),l.x=c.x*ut.x,k.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/ut.y),l.y=c.y*ut.y,k.mapSize.y=c.y)),k.map===null||G===!0||j===!0){const B=this.type!==ua?{minFilter:Di,magFilter:Di}:{};k.map!==null&&k.map.dispose(),k.map=new Rs(l.x,l.y,B),k.map.texture.name=F.name+".shadowMap",k.camera.updateProjectionMatrix()}o.setRenderTarget(k.map),o.clear();const pt=k.getViewportCount();for(let B=0;B<pt;B++){const Q=k.getViewport(B);h.set(c.x*Q.x,c.y*Q.y,c.x*Q.z,c.y*Q.w),H.viewport(h),k.updateMatrices(F,B),s=k.getFrustum(),w(I,X,k.camera,F,this.type)}k.isPointLightShadow!==!0&&this.type===ua&&R(k,X),k.needsUpdate=!1}g=this.type,M.needsUpdate=!1,o.setRenderTarget(C,b,N)};function R(P,I){const X=t.update(T);y.defines.VSM_SAMPLES!==P.blurSamples&&(y.defines.VSM_SAMPLES=P.blurSamples,x.defines.VSM_SAMPLES=P.blurSamples,y.needsUpdate=!0,x.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Rs(l.x,l.y)),y.uniforms.shadow_pass.value=P.map.texture,y.uniforms.resolution.value=P.mapSize,y.uniforms.radius.value=P.radius,o.setRenderTarget(P.mapPass),o.clear(),o.renderBufferDirect(I,null,X,y,T,null),x.uniforms.shadow_pass.value=P.mapPass.texture,x.uniforms.resolution.value=P.mapSize,x.uniforms.radius.value=P.radius,o.setRenderTarget(P.map),o.clear(),o.renderBufferDirect(I,null,X,x,T,null)}function D(P,I,X,C){let b=null;const N=X.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(N!==void 0)b=N;else if(b=X.isPointLight===!0?p:d,o.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const H=b.uuid,G=I.uuid;let j=m[H];j===void 0&&(j={},m[H]=j);let J=j[G];J===void 0&&(J=b.clone(),j[G]=J,I.addEventListener("dispose",V)),b=J}if(b.visible=I.visible,b.wireframe=I.wireframe,C===ua?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:_[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,X.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const H=o.properties.get(b);H.light=X}return b}function w(P,I,X,C,b){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===ua)&&(!P.frustumCulled||s.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,P.matrixWorld);const G=t.update(P),j=P.material;if(Array.isArray(j)){const J=G.groups;for(let z=0,F=J.length;z<F;z++){const k=J[z],ut=j[k.materialIndex];if(ut&&ut.visible){const pt=D(P,ut,C,b);P.onBeforeShadow(o,P,I,X,G,pt,k),o.renderBufferDirect(X,null,G,pt,P,k),P.onAfterShadow(o,P,I,X,G,pt,k)}}}else if(j.visible){const J=D(P,j,C,b);P.onBeforeShadow(o,P,I,X,G,J,null),o.renderBufferDirect(X,null,G,J,P,null),P.onAfterShadow(o,P,I,X,G,J,null)}}const H=P.children;for(let G=0,j=H.length;G<j;G++)w(H[G],I,X,C,b)}function V(P){P.target.removeEventListener("dispose",V);for(const X in m){const C=m[X],b=P.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}const ST={[zh]:Ph,[Ih]:Hh,[Bh]:Gh,[Ar]:Fh,[Ph]:zh,[Hh]:Ih,[Gh]:Bh,[Fh]:Ar};function MT(o,t){function i(){let tt=!1;const Lt=new tn;let xt=null;const Et=new tn(0,0,0,0);return{setMask:function(Nt){xt!==Nt&&!tt&&(o.colorMask(Nt,Nt,Nt,Nt),xt=Nt)},setLocked:function(Nt){tt=Nt},setClear:function(Nt,Pt,ie,je,cn){cn===!0&&(Nt*=je,Pt*=je,ie*=je),Lt.set(Nt,Pt,ie,je),Et.equals(Lt)===!1&&(o.clearColor(Nt,Pt,ie,je),Et.copy(Lt))},reset:function(){tt=!1,xt=null,Et.set(-1,0,0,0)}}}function s(){let tt=!1,Lt=!1,xt=null,Et=null,Nt=null;return{setReversed:function(Pt){if(Lt!==Pt){const ie=t.get("EXT_clip_control");Lt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT);const je=Nt;Nt=null,this.setClear(je)}Lt=Pt},getReversed:function(){return Lt},setTest:function(Pt){Pt?vt(o.DEPTH_TEST):Rt(o.DEPTH_TEST)},setMask:function(Pt){xt!==Pt&&!tt&&(o.depthMask(Pt),xt=Pt)},setFunc:function(Pt){if(Lt&&(Pt=ST[Pt]),Et!==Pt){switch(Pt){case zh:o.depthFunc(o.NEVER);break;case Ph:o.depthFunc(o.ALWAYS);break;case Ih:o.depthFunc(o.LESS);break;case Ar:o.depthFunc(o.LEQUAL);break;case Bh:o.depthFunc(o.EQUAL);break;case Fh:o.depthFunc(o.GEQUAL);break;case Hh:o.depthFunc(o.GREATER);break;case Gh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Et=Pt}},setLocked:function(Pt){tt=Pt},setClear:function(Pt){Nt!==Pt&&(Lt&&(Pt=1-Pt),o.clearDepth(Pt),Nt=Pt)},reset:function(){tt=!1,xt=null,Et=null,Nt=null,Lt=!1}}}function l(){let tt=!1,Lt=null,xt=null,Et=null,Nt=null,Pt=null,ie=null,je=null,cn=null;return{setTest:function(Ae){tt||(Ae?vt(o.STENCIL_TEST):Rt(o.STENCIL_TEST))},setMask:function(Ae){Lt!==Ae&&!tt&&(o.stencilMask(Ae),Lt=Ae)},setFunc:function(Ae,xn,vi){(xt!==Ae||Et!==xn||Nt!==vi)&&(o.stencilFunc(Ae,xn,vi),xt=Ae,Et=xn,Nt=vi)},setOp:function(Ae,xn,vi){(Pt!==Ae||ie!==xn||je!==vi)&&(o.stencilOp(Ae,xn,vi),Pt=Ae,ie=xn,je=vi)},setLocked:function(Ae){tt=Ae},setClear:function(Ae){cn!==Ae&&(o.clearStencil(Ae),cn=Ae)},reset:function(){tt=!1,Lt=null,xt=null,Et=null,Nt=null,Pt=null,ie=null,je=null,cn=null}}}const c=new i,h=new s,d=new l,p=new WeakMap,m=new WeakMap;let v={},_={},y=new WeakMap,x=[],E=null,T=!1,M=null,g=null,R=null,D=null,w=null,V=null,P=null,I=new Se(0,0,0),X=0,C=!1,b=null,N=null,H=null,G=null,j=null;const J=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,F=0;const k=o.getParameter(o.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),z=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),z=F>=2);let ut=null,pt={};const B=o.getParameter(o.SCISSOR_BOX),Q=o.getParameter(o.VIEWPORT),ht=new tn().fromArray(B),W=new tn().fromArray(Q);function at(tt,Lt,xt,Et){const Nt=new Uint8Array(4),Pt=o.createTexture();o.bindTexture(tt,Pt),o.texParameteri(tt,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(tt,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ie=0;ie<xt;ie++)tt===o.TEXTURE_3D||tt===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,Et,0,o.RGBA,o.UNSIGNED_BYTE,Nt):o.texImage2D(Lt+ie,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Nt);return Pt}const gt={};gt[o.TEXTURE_2D]=at(o.TEXTURE_2D,o.TEXTURE_2D,1),gt[o.TEXTURE_CUBE_MAP]=at(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[o.TEXTURE_2D_ARRAY]=at(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),gt[o.TEXTURE_3D]=at(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),vt(o.DEPTH_TEST),h.setFunc(Ar),re(!1),ne(Dg),vt(o.CULL_FACE),K(Za);function vt(tt){v[tt]!==!0&&(o.enable(tt),v[tt]=!0)}function Rt(tt){v[tt]!==!1&&(o.disable(tt),v[tt]=!1)}function bt(tt,Lt){return _[tt]!==Lt?(o.bindFramebuffer(tt,Lt),_[tt]=Lt,tt===o.DRAW_FRAMEBUFFER&&(_[o.FRAMEBUFFER]=Lt),tt===o.FRAMEBUFFER&&(_[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Xt(tt,Lt){let xt=x,Et=!1;if(tt){xt=y.get(Lt),xt===void 0&&(xt=[],y.set(Lt,xt));const Nt=tt.textures;if(xt.length!==Nt.length||xt[0]!==o.COLOR_ATTACHMENT0){for(let Pt=0,ie=Nt.length;Pt<ie;Pt++)xt[Pt]=o.COLOR_ATTACHMENT0+Pt;xt.length=Nt.length,Et=!0}}else xt[0]!==o.BACK&&(xt[0]=o.BACK,Et=!0);Et&&o.drawBuffers(xt)}function se(tt){return E!==tt?(o.useProgram(tt),E=tt,!0):!1}const te={[Es]:o.FUNC_ADD,[Hy]:o.FUNC_SUBTRACT,[Gy]:o.FUNC_REVERSE_SUBTRACT};te[Vy]=o.MIN,te[ky]=o.MAX;const Le={[Xy]:o.ZERO,[qy]:o.ONE,[Wy]:o.SRC_COLOR,[Nh]:o.SRC_ALPHA,[Jy]:o.SRC_ALPHA_SATURATE,[Ky]:o.DST_COLOR,[jy]:o.DST_ALPHA,[Yy]:o.ONE_MINUS_SRC_COLOR,[Oh]:o.ONE_MINUS_SRC_ALPHA,[Qy]:o.ONE_MINUS_DST_COLOR,[Zy]:o.ONE_MINUS_DST_ALPHA,[$y]:o.CONSTANT_COLOR,[tS]:o.ONE_MINUS_CONSTANT_COLOR,[eS]:o.CONSTANT_ALPHA,[nS]:o.ONE_MINUS_CONSTANT_ALPHA};function K(tt,Lt,xt,Et,Nt,Pt,ie,je,cn,Ae){if(tt===Za){T===!0&&(Rt(o.BLEND),T=!1);return}if(T===!1&&(vt(o.BLEND),T=!0),tt!==Fy){if(tt!==M||Ae!==C){if((g!==Es||w!==Es)&&(o.blendEquation(o.FUNC_ADD),g=Es,w=Es),Ae)switch(tt){case Er:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ug:o.blendFunc(o.ONE,o.ONE);break;case Lg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ng:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}else switch(tt){case Er:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Ug:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case Lg:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Ng:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",tt);break}R=null,D=null,V=null,P=null,I.set(0,0,0),X=0,M=tt,C=Ae}return}Nt=Nt||Lt,Pt=Pt||xt,ie=ie||Et,(Lt!==g||Nt!==w)&&(o.blendEquationSeparate(te[Lt],te[Nt]),g=Lt,w=Nt),(xt!==R||Et!==D||Pt!==V||ie!==P)&&(o.blendFuncSeparate(Le[xt],Le[Et],Le[Pt],Le[ie]),R=xt,D=Et,V=Pt,P=ie),(je.equals(I)===!1||cn!==X)&&(o.blendColor(je.r,je.g,je.b,cn),I.copy(je),X=cn),M=tt,C=!1}function Ve(tt,Lt){tt.side===wi?Rt(o.CULL_FACE):vt(o.CULL_FACE);let xt=tt.side===qn;Lt&&(xt=!xt),re(xt),tt.blending===Er&&tt.transparent===!1?K(Za):K(tt.blending,tt.blendEquation,tt.blendSrc,tt.blendDst,tt.blendEquationAlpha,tt.blendSrcAlpha,tt.blendDstAlpha,tt.blendColor,tt.blendAlpha,tt.premultipliedAlpha),h.setFunc(tt.depthFunc),h.setTest(tt.depthTest),h.setMask(tt.depthWrite),c.setMask(tt.colorWrite);const Et=tt.stencilWrite;d.setTest(Et),Et&&(d.setMask(tt.stencilWriteMask),d.setFunc(tt.stencilFunc,tt.stencilRef,tt.stencilFuncMask),d.setOp(tt.stencilFail,tt.stencilZFail,tt.stencilZPass)),_e(tt.polygonOffset,tt.polygonOffsetFactor,tt.polygonOffsetUnits),tt.alphaToCoverage===!0?vt(o.SAMPLE_ALPHA_TO_COVERAGE):Rt(o.SAMPLE_ALPHA_TO_COVERAGE)}function re(tt){b!==tt&&(tt?o.frontFace(o.CW):o.frontFace(o.CCW),b=tt)}function ne(tt){tt!==Py?(vt(o.CULL_FACE),tt!==N&&(tt===Dg?o.cullFace(o.BACK):tt===Iy?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Rt(o.CULL_FACE),N=tt}function Ut(tt){tt!==H&&(z&&o.lineWidth(tt),H=tt)}function _e(tt,Lt,xt){tt?(vt(o.POLYGON_OFFSET_FILL),(G!==Lt||j!==xt)&&(o.polygonOffset(Lt,xt),G=Lt,j=xt)):Rt(o.POLYGON_OFFSET_FILL)}function jt(tt){tt?vt(o.SCISSOR_TEST):Rt(o.SCISSOR_TEST)}function O(tt){tt===void 0&&(tt=o.TEXTURE0+J-1),ut!==tt&&(o.activeTexture(tt),ut=tt)}function A(tt,Lt,xt){xt===void 0&&(ut===null?xt=o.TEXTURE0+J-1:xt=ut);let Et=pt[xt];Et===void 0&&(Et={type:void 0,texture:void 0},pt[xt]=Et),(Et.type!==tt||Et.texture!==Lt)&&(ut!==xt&&(o.activeTexture(xt),ut=xt),o.bindTexture(tt,Lt||gt[tt]),Et.type=tt,Et.texture=Lt)}function Z(){const tt=pt[ut];tt!==void 0&&tt.type!==void 0&&(o.bindTexture(tt.type,null),tt.type=void 0,tt.texture=void 0)}function st(){try{o.compressedTexImage2D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function _t(){try{o.compressedTexImage3D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function mt(){try{o.texSubImage2D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Bt(){try{o.texSubImage3D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ct(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Ht(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function ve(){try{o.texStorage2D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function wt(){try{o.texStorage3D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Gt(){try{o.texImage2D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Qt(){try{o.texImage3D.apply(o,arguments)}catch(tt){console.error("THREE.WebGLState:",tt)}}function Zt(tt){ht.equals(tt)===!1&&(o.scissor(tt.x,tt.y,tt.z,tt.w),ht.copy(tt))}function Ft(tt){W.equals(tt)===!1&&(o.viewport(tt.x,tt.y,tt.z,tt.w),W.copy(tt))}function ee(tt,Lt){let xt=m.get(Lt);xt===void 0&&(xt=new WeakMap,m.set(Lt,xt));let Et=xt.get(tt);Et===void 0&&(Et=o.getUniformBlockIndex(Lt,tt.name),xt.set(tt,Et))}function ce(tt,Lt){const Et=m.get(Lt).get(tt);p.get(Lt)!==Et&&(o.uniformBlockBinding(Lt,Et,tt.__bindingPointIndex),p.set(Lt,Et))}function Pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},ut=null,pt={},_={},y=new WeakMap,x=[],E=null,T=!1,M=null,g=null,R=null,D=null,w=null,V=null,P=null,I=new Se(0,0,0),X=0,C=!1,b=null,N=null,H=null,G=null,j=null,ht.set(0,0,o.canvas.width,o.canvas.height),W.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:vt,disable:Rt,bindFramebuffer:bt,drawBuffers:Xt,useProgram:se,setBlending:K,setMaterial:Ve,setFlipSided:re,setCullFace:ne,setLineWidth:Ut,setPolygonOffset:_e,setScissorTest:jt,activeTexture:O,bindTexture:A,unbindTexture:Z,compressedTexImage2D:st,compressedTexImage3D:_t,texImage2D:Gt,texImage3D:Qt,updateUBOMapping:ee,uniformBlockBinding:ce,texStorage2D:ve,texStorage3D:wt,texSubImage2D:mt,texSubImage3D:Bt,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Ht,scissor:Zt,viewport:Ft,reset:Pe}}function w_(o,t,i,s){const l=ET(s);switch(i){case q_:return o*t;case Y_:return o*t;case j_:return o*t*2;case Z_:return o*t/l.components*l.byteLength;case Ad:return o*t/l.components*l.byteLength;case K_:return o*t*2/l.components*l.byteLength;case wd:return o*t*2/l.components*l.byteLength;case W_:return o*t*3/l.components*l.byteLength;case Ci:return o*t*4/l.components*l.byteLength;case Rd:return o*t*4/l.components*l.byteLength;case bc:case Tc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Ac:case wc:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Yh:case Zh:return Math.max(o,16)*Math.max(t,8)/4;case Wh:case jh:return Math.max(o,8)*Math.max(t,8)/2;case Kh:case Qh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Jh:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case $h:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case td:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case ed:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case nd:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case id:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case ad:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case sd:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case rd:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case od:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case ld:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case cd:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case ud:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case fd:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case hd:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case Rc:case dd:case pd:return Math.ceil(o/4)*Math.ceil(t/4)*16;case Q_:case md:return Math.ceil(o/4)*Math.ceil(t/4)*8;case gd:case _d:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function ET(o){switch(o){case ga:case V_:return{byteLength:1,components:1};case Ho:case k_:case Go:return{byteLength:2,components:1};case bd:case Td:return{byteLength:2,components:4};case ws:case Ed:case ha:return{byteLength:4,components:1};case X_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}function bT(o,t,i,s,l,c,h){const d=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new Me,v=new WeakMap;let _;const y=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,A){return x?new OffscreenCanvas(O,A):Lc("canvas")}function T(O,A,Z){let st=1;const _t=jt(O);if((_t.width>Z||_t.height>Z)&&(st=Z/Math.max(_t.width,_t.height)),st<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const mt=Math.floor(st*_t.width),Bt=Math.floor(st*_t.height);_===void 0&&(_=E(mt,Bt));const Ct=A?E(mt,Bt):_;return Ct.width=mt,Ct.height=Bt,Ct.getContext("2d").drawImage(O,0,0,mt,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+_t.width+"x"+_t.height+") to ("+mt+"x"+Bt+")."),Ct}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+_t.width+"x"+_t.height+")."),O;return O}function M(O){return O.generateMipmaps}function g(O){o.generateMipmap(O)}function R(O){return O.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?o.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function D(O,A,Z,st,_t=!1){if(O!==null){if(o[O]!==void 0)return o[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let mt=A;if(A===o.RED&&(Z===o.FLOAT&&(mt=o.R32F),Z===o.HALF_FLOAT&&(mt=o.R16F),Z===o.UNSIGNED_BYTE&&(mt=o.R8)),A===o.RED_INTEGER&&(Z===o.UNSIGNED_BYTE&&(mt=o.R8UI),Z===o.UNSIGNED_SHORT&&(mt=o.R16UI),Z===o.UNSIGNED_INT&&(mt=o.R32UI),Z===o.BYTE&&(mt=o.R8I),Z===o.SHORT&&(mt=o.R16I),Z===o.INT&&(mt=o.R32I)),A===o.RG&&(Z===o.FLOAT&&(mt=o.RG32F),Z===o.HALF_FLOAT&&(mt=o.RG16F),Z===o.UNSIGNED_BYTE&&(mt=o.RG8)),A===o.RG_INTEGER&&(Z===o.UNSIGNED_BYTE&&(mt=o.RG8UI),Z===o.UNSIGNED_SHORT&&(mt=o.RG16UI),Z===o.UNSIGNED_INT&&(mt=o.RG32UI),Z===o.BYTE&&(mt=o.RG8I),Z===o.SHORT&&(mt=o.RG16I),Z===o.INT&&(mt=o.RG32I)),A===o.RGB_INTEGER&&(Z===o.UNSIGNED_BYTE&&(mt=o.RGB8UI),Z===o.UNSIGNED_SHORT&&(mt=o.RGB16UI),Z===o.UNSIGNED_INT&&(mt=o.RGB32UI),Z===o.BYTE&&(mt=o.RGB8I),Z===o.SHORT&&(mt=o.RGB16I),Z===o.INT&&(mt=o.RGB32I)),A===o.RGBA_INTEGER&&(Z===o.UNSIGNED_BYTE&&(mt=o.RGBA8UI),Z===o.UNSIGNED_SHORT&&(mt=o.RGBA16UI),Z===o.UNSIGNED_INT&&(mt=o.RGBA32UI),Z===o.BYTE&&(mt=o.RGBA8I),Z===o.SHORT&&(mt=o.RGBA16I),Z===o.INT&&(mt=o.RGBA32I)),A===o.RGB&&Z===o.UNSIGNED_INT_5_9_9_9_REV&&(mt=o.RGB9_E5),A===o.RGBA){const Bt=_t?Bc:we.getTransfer(st);Z===o.FLOAT&&(mt=o.RGBA32F),Z===o.HALF_FLOAT&&(mt=o.RGBA16F),Z===o.UNSIGNED_BYTE&&(mt=Bt===Ge?o.SRGB8_ALPHA8:o.RGBA8),Z===o.UNSIGNED_SHORT_4_4_4_4&&(mt=o.RGBA4),Z===o.UNSIGNED_SHORT_5_5_5_1&&(mt=o.RGB5_A1)}return(mt===o.R16F||mt===o.R32F||mt===o.RG16F||mt===o.RG32F||mt===o.RGBA16F||mt===o.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function w(O,A){let Z;return O?A===null||A===ws||A===Cr?Z=o.DEPTH24_STENCIL8:A===ha?Z=o.DEPTH32F_STENCIL8:A===Ho&&(Z=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ws||A===Cr?Z=o.DEPTH_COMPONENT24:A===ha?Z=o.DEPTH_COMPONENT32F:A===Ho&&(Z=o.DEPTH_COMPONENT16),Z}function V(O,A){return M(O)===!0||O.isFramebufferTexture&&O.minFilter!==Di&&O.minFilter!==Ii?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function P(O){const A=O.target;A.removeEventListener("dispose",P),X(A),A.isVideoTexture&&v.delete(A)}function I(O){const A=O.target;A.removeEventListener("dispose",I),b(A)}function X(O){const A=s.get(O);if(A.__webglInit===void 0)return;const Z=O.source,st=y.get(Z);if(st){const _t=st[A.__cacheKey];_t.usedTimes--,_t.usedTimes===0&&C(O),Object.keys(st).length===0&&y.delete(Z)}s.remove(O)}function C(O){const A=s.get(O);o.deleteTexture(A.__webglTexture);const Z=O.source,st=y.get(Z);delete st[A.__cacheKey],h.memory.textures--}function b(O){const A=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let _t=0;_t<A.__webglFramebuffer[st].length;_t++)o.deleteFramebuffer(A.__webglFramebuffer[st][_t]);else o.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)o.deleteFramebuffer(A.__webglFramebuffer[st]);else o.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&o.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&o.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&o.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&o.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const Z=O.textures;for(let st=0,_t=Z.length;st<_t;st++){const mt=s.get(Z[st]);mt.__webglTexture&&(o.deleteTexture(mt.__webglTexture),h.memory.textures--),s.remove(Z[st])}s.remove(O)}let N=0;function H(){N=0}function G(){const O=N;return O>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+l.maxTextures),N+=1,O}function j(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function J(O,A){const Z=s.get(O);if(O.isVideoTexture&&Ut(O),O.isRenderTargetTexture===!1&&O.version>0&&Z.__version!==O.version){const st=O.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(Z,O,A);return}}i.bindTexture(o.TEXTURE_2D,Z.__webglTexture,o.TEXTURE0+A)}function z(O,A){const Z=s.get(O);if(O.version>0&&Z.__version!==O.version){W(Z,O,A);return}i.bindTexture(o.TEXTURE_2D_ARRAY,Z.__webglTexture,o.TEXTURE0+A)}function F(O,A){const Z=s.get(O);if(O.version>0&&Z.__version!==O.version){W(Z,O,A);return}i.bindTexture(o.TEXTURE_3D,Z.__webglTexture,o.TEXTURE0+A)}function k(O,A){const Z=s.get(O);if(O.version>0&&Z.__version!==O.version){at(Z,O,A);return}i.bindTexture(o.TEXTURE_CUBE_MAP,Z.__webglTexture,o.TEXTURE0+A)}const ut={[Xh]:o.REPEAT,[Ts]:o.CLAMP_TO_EDGE,[qh]:o.MIRRORED_REPEAT},pt={[Di]:o.NEAREST,[fS]:o.NEAREST_MIPMAP_NEAREST,[ec]:o.NEAREST_MIPMAP_LINEAR,[Ii]:o.LINEAR,[th]:o.LINEAR_MIPMAP_NEAREST,[As]:o.LINEAR_MIPMAP_LINEAR},B={[mS]:o.NEVER,[SS]:o.ALWAYS,[gS]:o.LESS,[$_]:o.LEQUAL,[_S]:o.EQUAL,[yS]:o.GEQUAL,[vS]:o.GREATER,[xS]:o.NOTEQUAL};function Q(O,A){if(A.type===ha&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Ii||A.magFilter===th||A.magFilter===ec||A.magFilter===As||A.minFilter===Ii||A.minFilter===th||A.minFilter===ec||A.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(O,o.TEXTURE_WRAP_S,ut[A.wrapS]),o.texParameteri(O,o.TEXTURE_WRAP_T,ut[A.wrapT]),(O===o.TEXTURE_3D||O===o.TEXTURE_2D_ARRAY)&&o.texParameteri(O,o.TEXTURE_WRAP_R,ut[A.wrapR]),o.texParameteri(O,o.TEXTURE_MAG_FILTER,pt[A.magFilter]),o.texParameteri(O,o.TEXTURE_MIN_FILTER,pt[A.minFilter]),A.compareFunction&&(o.texParameteri(O,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(O,o.TEXTURE_COMPARE_FUNC,B[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Di||A.minFilter!==ec&&A.minFilter!==As||A.type===ha&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||s.get(A).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");o.texParameterf(O,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,l.getMaxAnisotropy())),s.get(A).__currentAnisotropy=A.anisotropy}}}function ht(O,A){let Z=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",P));const st=A.source;let _t=y.get(st);_t===void 0&&(_t={},y.set(st,_t));const mt=j(A);if(mt!==O.__cacheKey){_t[mt]===void 0&&(_t[mt]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,Z=!0),_t[mt].usedTimes++;const Bt=_t[O.__cacheKey];Bt!==void 0&&(_t[O.__cacheKey].usedTimes--,Bt.usedTimes===0&&C(A)),O.__cacheKey=mt,O.__webglTexture=_t[mt].texture}return Z}function W(O,A,Z){let st=o.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(st=o.TEXTURE_2D_ARRAY),A.isData3DTexture&&(st=o.TEXTURE_3D);const _t=ht(O,A),mt=A.source;i.bindTexture(st,O.__webglTexture,o.TEXTURE0+Z);const Bt=s.get(mt);if(mt.version!==Bt.__version||_t===!0){i.activeTexture(o.TEXTURE0+Z);const Ct=we.getPrimaries(we.workingColorSpace),Ht=A.colorSpace===ja?null:we.getPrimaries(A.colorSpace),ve=A.colorSpace===ja||Ct===Ht?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);let wt=T(A.image,!1,l.maxTextureSize);wt=_e(A,wt);const Gt=c.convert(A.format,A.colorSpace),Qt=c.convert(A.type);let Zt=D(A.internalFormat,Gt,Qt,A.colorSpace,A.isVideoTexture);Q(st,A);let Ft;const ee=A.mipmaps,ce=A.isVideoTexture!==!0,Pe=Bt.__version===void 0||_t===!0,tt=mt.dataReady,Lt=V(A,wt);if(A.isDepthTexture)Zt=w(A.format===Dr,A.type),Pe&&(ce?i.texStorage2D(o.TEXTURE_2D,1,Zt,wt.width,wt.height):i.texImage2D(o.TEXTURE_2D,0,Zt,wt.width,wt.height,0,Gt,Qt,null));else if(A.isDataTexture)if(ee.length>0){ce&&Pe&&i.texStorage2D(o.TEXTURE_2D,Lt,Zt,ee[0].width,ee[0].height);for(let xt=0,Et=ee.length;xt<Et;xt++)Ft=ee[xt],ce?tt&&i.texSubImage2D(o.TEXTURE_2D,xt,0,0,Ft.width,Ft.height,Gt,Qt,Ft.data):i.texImage2D(o.TEXTURE_2D,xt,Zt,Ft.width,Ft.height,0,Gt,Qt,Ft.data);A.generateMipmaps=!1}else ce?(Pe&&i.texStorage2D(o.TEXTURE_2D,Lt,Zt,wt.width,wt.height),tt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,wt.width,wt.height,Gt,Qt,wt.data)):i.texImage2D(o.TEXTURE_2D,0,Zt,wt.width,wt.height,0,Gt,Qt,wt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ce&&Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,Zt,ee[0].width,ee[0].height,wt.depth);for(let xt=0,Et=ee.length;xt<Et;xt++)if(Ft=ee[xt],A.format!==Ci)if(Gt!==null)if(ce){if(tt)if(A.layerUpdates.size>0){const Nt=w_(Ft.width,Ft.height,A.format,A.type);for(const Pt of A.layerUpdates){const ie=Ft.data.subarray(Pt*Nt/Ft.data.BYTES_PER_ELEMENT,(Pt+1)*Nt/Ft.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,Pt,Ft.width,Ft.height,1,Gt,ie)}A.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,Ft.width,Ft.height,wt.depth,Gt,Ft.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,xt,Zt,Ft.width,Ft.height,wt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?tt&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,xt,0,0,0,Ft.width,Ft.height,wt.depth,Gt,Qt,Ft.data):i.texImage3D(o.TEXTURE_2D_ARRAY,xt,Zt,Ft.width,Ft.height,wt.depth,0,Gt,Qt,Ft.data)}else{ce&&Pe&&i.texStorage2D(o.TEXTURE_2D,Lt,Zt,ee[0].width,ee[0].height);for(let xt=0,Et=ee.length;xt<Et;xt++)Ft=ee[xt],A.format!==Ci?Gt!==null?ce?tt&&i.compressedTexSubImage2D(o.TEXTURE_2D,xt,0,0,Ft.width,Ft.height,Gt,Ft.data):i.compressedTexImage2D(o.TEXTURE_2D,xt,Zt,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?tt&&i.texSubImage2D(o.TEXTURE_2D,xt,0,0,Ft.width,Ft.height,Gt,Qt,Ft.data):i.texImage2D(o.TEXTURE_2D,xt,Zt,Ft.width,Ft.height,0,Gt,Qt,Ft.data)}else if(A.isDataArrayTexture)if(ce){if(Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,Zt,wt.width,wt.height,wt.depth),tt)if(A.layerUpdates.size>0){const xt=w_(wt.width,wt.height,A.format,A.type);for(const Et of A.layerUpdates){const Nt=wt.data.subarray(Et*xt/wt.data.BYTES_PER_ELEMENT,(Et+1)*xt/wt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Et,wt.width,wt.height,1,Gt,Qt,Nt)}A.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,wt.width,wt.height,wt.depth,Gt,Qt,wt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,Zt,wt.width,wt.height,wt.depth,0,Gt,Qt,wt.data);else if(A.isData3DTexture)ce?(Pe&&i.texStorage3D(o.TEXTURE_3D,Lt,Zt,wt.width,wt.height,wt.depth),tt&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,wt.width,wt.height,wt.depth,Gt,Qt,wt.data)):i.texImage3D(o.TEXTURE_3D,0,Zt,wt.width,wt.height,wt.depth,0,Gt,Qt,wt.data);else if(A.isFramebufferTexture){if(Pe)if(ce)i.texStorage2D(o.TEXTURE_2D,Lt,Zt,wt.width,wt.height);else{let xt=wt.width,Et=wt.height;for(let Nt=0;Nt<Lt;Nt++)i.texImage2D(o.TEXTURE_2D,Nt,Zt,xt,Et,0,Gt,Qt,null),xt>>=1,Et>>=1}}else if(ee.length>0){if(ce&&Pe){const xt=jt(ee[0]);i.texStorage2D(o.TEXTURE_2D,Lt,Zt,xt.width,xt.height)}for(let xt=0,Et=ee.length;xt<Et;xt++)Ft=ee[xt],ce?tt&&i.texSubImage2D(o.TEXTURE_2D,xt,0,0,Gt,Qt,Ft):i.texImage2D(o.TEXTURE_2D,xt,Zt,Gt,Qt,Ft);A.generateMipmaps=!1}else if(ce){if(Pe){const xt=jt(wt);i.texStorage2D(o.TEXTURE_2D,Lt,Zt,xt.width,xt.height)}tt&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Gt,Qt,wt)}else i.texImage2D(o.TEXTURE_2D,0,Zt,Gt,Qt,wt);M(A)&&g(st),Bt.__version=mt.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function at(O,A,Z){if(A.image.length!==6)return;const st=ht(O,A),_t=A.source;i.bindTexture(o.TEXTURE_CUBE_MAP,O.__webglTexture,o.TEXTURE0+Z);const mt=s.get(_t);if(_t.version!==mt.__version||st===!0){i.activeTexture(o.TEXTURE0+Z);const Bt=we.getPrimaries(we.workingColorSpace),Ct=A.colorSpace===ja?null:we.getPrimaries(A.colorSpace),Ht=A.colorSpace===ja||Bt===Ct?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,A.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,A.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);const ve=A.isCompressedTexture||A.image[0].isCompressedTexture,wt=A.image[0]&&A.image[0].isDataTexture,Gt=[];for(let Et=0;Et<6;Et++)!ve&&!wt?Gt[Et]=T(A.image[Et],!0,l.maxCubemapSize):Gt[Et]=wt?A.image[Et].image:A.image[Et],Gt[Et]=_e(A,Gt[Et]);const Qt=Gt[0],Zt=c.convert(A.format,A.colorSpace),Ft=c.convert(A.type),ee=D(A.internalFormat,Zt,Ft,A.colorSpace),ce=A.isVideoTexture!==!0,Pe=mt.__version===void 0||st===!0,tt=_t.dataReady;let Lt=V(A,Qt);Q(o.TEXTURE_CUBE_MAP,A);let xt;if(ve){ce&&Pe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,ee,Qt.width,Qt.height);for(let Et=0;Et<6;Et++){xt=Gt[Et].mipmaps;for(let Nt=0;Nt<xt.length;Nt++){const Pt=xt[Nt];A.format!==Ci?Zt!==null?ce?tt&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt,0,0,Pt.width,Pt.height,Zt,Pt.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt,ee,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt,0,0,Pt.width,Pt.height,Zt,Ft,Pt.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt,ee,Pt.width,Pt.height,0,Zt,Ft,Pt.data)}}}else{if(xt=A.mipmaps,ce&&Pe){xt.length>0&&Lt++;const Et=jt(Gt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,ee,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(wt){ce?tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Gt[Et].width,Gt[Et].height,Zt,Ft,Gt[Et].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ee,Gt[Et].width,Gt[Et].height,0,Zt,Ft,Gt[Et].data);for(let Nt=0;Nt<xt.length;Nt++){const ie=xt[Nt].image[Et].image;ce?tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt+1,0,0,ie.width,ie.height,Zt,Ft,ie.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt+1,ee,ie.width,ie.height,0,Zt,Ft,ie.data)}}else{ce?tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,Zt,Ft,Gt[Et]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,ee,Zt,Ft,Gt[Et]);for(let Nt=0;Nt<xt.length;Nt++){const Pt=xt[Nt];ce?tt&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt+1,0,0,Zt,Ft,Pt.image[Et]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Nt+1,ee,Zt,Ft,Pt.image[Et])}}}M(A)&&g(o.TEXTURE_CUBE_MAP),mt.__version=_t.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function gt(O,A,Z,st,_t,mt){const Bt=c.convert(Z.format,Z.colorSpace),Ct=c.convert(Z.type),Ht=D(Z.internalFormat,Bt,Ct,Z.colorSpace),ve=s.get(A),wt=s.get(Z);if(wt.__renderTarget=A,!ve.__hasExternalTextures){const Gt=Math.max(1,A.width>>mt),Qt=Math.max(1,A.height>>mt);_t===o.TEXTURE_3D||_t===o.TEXTURE_2D_ARRAY?i.texImage3D(_t,mt,Ht,Gt,Qt,A.depth,0,Bt,Ct,null):i.texImage2D(_t,mt,Ht,Gt,Qt,0,Bt,Ct,null)}i.bindFramebuffer(o.FRAMEBUFFER,O),ne(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,st,_t,wt.__webglTexture,0,re(A)):(_t===o.TEXTURE_2D||_t>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_t<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,st,_t,wt.__webglTexture,mt),i.bindFramebuffer(o.FRAMEBUFFER,null)}function vt(O,A,Z){if(o.bindRenderbuffer(o.RENDERBUFFER,O),A.depthBuffer){const st=A.depthTexture,_t=st&&st.isDepthTexture?st.type:null,mt=w(A.stencilBuffer,_t),Bt=A.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ct=re(A);ne(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ct,mt,A.width,A.height):Z?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ct,mt,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,mt,A.width,A.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Bt,o.RENDERBUFFER,O)}else{const st=A.textures;for(let _t=0;_t<st.length;_t++){const mt=st[_t],Bt=c.convert(mt.format,mt.colorSpace),Ct=c.convert(mt.type),Ht=D(mt.internalFormat,Bt,Ct,mt.colorSpace),ve=re(A);Z&&ne(A)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,ve,Ht,A.width,A.height):ne(A)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,ve,Ht,A.width,A.height):o.renderbufferStorage(o.RENDERBUFFER,Ht,A.width,A.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Rt(O,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=s.get(A.depthTexture);st.__renderTarget=A,(!st.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),J(A.depthTexture,0);const _t=st.__webglTexture,mt=re(A);if(A.depthTexture.format===br)ne(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,_t,0);else if(A.depthTexture.format===Dr)ne(A)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0,mt):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,_t,0);else throw new Error("Unknown depthTexture format")}function bt(O){const A=s.get(O),Z=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const st=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),st){const _t=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,st.removeEventListener("dispose",_t)};st.addEventListener("dispose",_t),A.__depthDisposeCallback=_t}A.__boundDepthTexture=st}if(O.depthTexture&&!A.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Rt(A.__webglFramebuffer,O)}else if(Z){A.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer[st]),A.__webglDepthbuffer[st]===void 0)A.__webglDepthbuffer[st]=o.createRenderbuffer(),vt(A.__webglDepthbuffer[st],O,!1);else{const _t=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,mt=A.__webglDepthbuffer[st];o.bindRenderbuffer(o.RENDERBUFFER,mt),o.framebufferRenderbuffer(o.FRAMEBUFFER,_t,o.RENDERBUFFER,mt)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=o.createRenderbuffer(),vt(A.__webglDepthbuffer,O,!1);else{const st=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,_t=A.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,_t),o.framebufferRenderbuffer(o.FRAMEBUFFER,st,o.RENDERBUFFER,_t)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Xt(O,A,Z){const st=s.get(O);A!==void 0&&gt(st.__webglFramebuffer,O,O.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Z!==void 0&&bt(O)}function se(O){const A=O.texture,Z=s.get(O),st=s.get(A);O.addEventListener("dispose",I);const _t=O.textures,mt=O.isWebGLCubeRenderTarget===!0,Bt=_t.length>1;if(Bt||(st.__webglTexture===void 0&&(st.__webglTexture=o.createTexture()),st.__version=A.version,h.memory.textures++),mt){Z.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer[Ct]=[];for(let Ht=0;Ht<A.mipmaps.length;Ht++)Z.__webglFramebuffer[Ct][Ht]=o.createFramebuffer()}else Z.__webglFramebuffer[Ct]=o.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ct=0;Ct<A.mipmaps.length;Ct++)Z.__webglFramebuffer[Ct]=o.createFramebuffer()}else Z.__webglFramebuffer=o.createFramebuffer();if(Bt)for(let Ct=0,Ht=_t.length;Ct<Ht;Ct++){const ve=s.get(_t[Ct]);ve.__webglTexture===void 0&&(ve.__webglTexture=o.createTexture(),h.memory.textures++)}if(O.samples>0&&ne(O)===!1){Z.__webglMultisampledFramebuffer=o.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ct=0;Ct<_t.length;Ct++){const Ht=_t[Ct];Z.__webglColorRenderbuffer[Ct]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Z.__webglColorRenderbuffer[Ct]);const ve=c.convert(Ht.format,Ht.colorSpace),wt=c.convert(Ht.type),Gt=D(Ht.internalFormat,ve,wt,Ht.colorSpace,O.isXRRenderTarget===!0),Qt=re(O);o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,Gt,O.width,O.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ct,o.RENDERBUFFER,Z.__webglColorRenderbuffer[Ct])}o.bindRenderbuffer(o.RENDERBUFFER,null),O.depthBuffer&&(Z.__webglDepthRenderbuffer=o.createRenderbuffer(),vt(Z.__webglDepthRenderbuffer,O,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(mt){i.bindTexture(o.TEXTURE_CUBE_MAP,st.__webglTexture),Q(o.TEXTURE_CUBE_MAP,A);for(let Ct=0;Ct<6;Ct++)if(A.mipmaps&&A.mipmaps.length>0)for(let Ht=0;Ht<A.mipmaps.length;Ht++)gt(Z.__webglFramebuffer[Ct][Ht],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Ht);else gt(Z.__webglFramebuffer[Ct],O,A,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);M(A)&&g(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Bt){for(let Ct=0,Ht=_t.length;Ct<Ht;Ct++){const ve=_t[Ct],wt=s.get(ve);i.bindTexture(o.TEXTURE_2D,wt.__webglTexture),Q(o.TEXTURE_2D,ve),gt(Z.__webglFramebuffer,O,ve,o.COLOR_ATTACHMENT0+Ct,o.TEXTURE_2D,0),M(ve)&&g(o.TEXTURE_2D)}i.unbindTexture()}else{let Ct=o.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Ct,st.__webglTexture),Q(Ct,A),A.mipmaps&&A.mipmaps.length>0)for(let Ht=0;Ht<A.mipmaps.length;Ht++)gt(Z.__webglFramebuffer[Ht],O,A,o.COLOR_ATTACHMENT0,Ct,Ht);else gt(Z.__webglFramebuffer,O,A,o.COLOR_ATTACHMENT0,Ct,0);M(A)&&g(Ct),i.unbindTexture()}O.depthBuffer&&bt(O)}function te(O){const A=O.textures;for(let Z=0,st=A.length;Z<st;Z++){const _t=A[Z];if(M(_t)){const mt=R(O),Bt=s.get(_t).__webglTexture;i.bindTexture(mt,Bt),g(mt),i.unbindTexture()}}}const Le=[],K=[];function Ve(O){if(O.samples>0){if(ne(O)===!1){const A=O.textures,Z=O.width,st=O.height;let _t=o.COLOR_BUFFER_BIT;const mt=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Bt=s.get(O),Ct=A.length>1;if(Ct)for(let Ht=0;Ht<A.length;Ht++)i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Ht=0;Ht<A.length;Ht++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(_t|=o.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(_t|=o.STENCIL_BUFFER_BIT)),Ct){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ht]);const ve=s.get(A[Ht]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,ve,0)}o.blitFramebuffer(0,0,Z,st,0,0,Z,st,_t,o.NEAREST),p===!0&&(Le.length=0,K.length=0,Le.push(o.COLOR_ATTACHMENT0+Ht),O.depthBuffer&&O.resolveDepthBuffer===!1&&(Le.push(mt),K.push(mt),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,K)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Le))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Ct)for(let Ht=0;Ht<A.length;Ht++){i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.RENDERBUFFER,Bt.__webglColorRenderbuffer[Ht]);const ve=s.get(A[Ht]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Bt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ht,o.TEXTURE_2D,ve,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const A=O.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[A])}}}function re(O){return Math.min(l.maxSamples,O.samples)}function ne(O){const A=s.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(O){const A=h.render.frame;v.get(O)!==A&&(v.set(O,A),O.update())}function _e(O,A){const Z=O.colorSpace,st=O.format,_t=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||Z!==Lr&&Z!==ja&&(we.getTransfer(Z)===Ge?(st!==Ci||_t!==ga)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),A}function jt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(m.width=O.naturalWidth||O.width,m.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(m.width=O.displayWidth,m.height=O.displayHeight):(m.width=O.width,m.height=O.height),m}this.allocateTextureUnit=G,this.resetTextureUnits=H,this.setTexture2D=J,this.setTexture2DArray=z,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=Xt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=ne}function TT(o,t){function i(s,l=ja){let c;const h=we.getTransfer(l);if(s===ga)return o.UNSIGNED_BYTE;if(s===bd)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Td)return o.UNSIGNED_SHORT_5_5_5_1;if(s===X_)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===V_)return o.BYTE;if(s===k_)return o.SHORT;if(s===Ho)return o.UNSIGNED_SHORT;if(s===Ed)return o.INT;if(s===ws)return o.UNSIGNED_INT;if(s===ha)return o.FLOAT;if(s===Go)return o.HALF_FLOAT;if(s===q_)return o.ALPHA;if(s===W_)return o.RGB;if(s===Ci)return o.RGBA;if(s===Y_)return o.LUMINANCE;if(s===j_)return o.LUMINANCE_ALPHA;if(s===br)return o.DEPTH_COMPONENT;if(s===Dr)return o.DEPTH_STENCIL;if(s===Z_)return o.RED;if(s===Ad)return o.RED_INTEGER;if(s===K_)return o.RG;if(s===wd)return o.RG_INTEGER;if(s===Rd)return o.RGBA_INTEGER;if(s===bc||s===Tc||s===Ac||s===wc)if(h===Ge)if(c=t.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(s===bc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ac)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===wc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=t.get("WEBGL_compressed_texture_s3tc"),c!==null){if(s===bc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Tc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ac)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===wc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Wh||s===Yh||s===jh||s===Zh)if(c=t.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(s===Wh)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Yh)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===jh)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Zh)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Kh||s===Qh||s===Jh)if(c=t.get("WEBGL_compressed_texture_etc"),c!==null){if(s===Kh||s===Qh)return h===Ge?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(s===Jh)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===$h||s===td||s===ed||s===nd||s===id||s===ad||s===sd||s===rd||s===od||s===ld||s===cd||s===ud||s===fd||s===hd)if(c=t.get("WEBGL_compressed_texture_astc"),c!==null){if(s===$h)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===td)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===ed)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===nd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===id)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===ad)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===sd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===rd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===od)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===ld)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===cd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===ud)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===fd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===hd)return h===Ge?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Rc||s===dd||s===pd)if(c=t.get("EXT_texture_compression_bptc"),c!==null){if(s===Rc)return h===Ge?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===dd)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===pd)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Q_||s===md||s===gd||s===_d)if(c=t.get("EXT_texture_compression_rgtc"),c!==null){if(s===Rc)return c.COMPRESSED_RED_RGTC1_EXT;if(s===md)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===gd)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===_d)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Cr?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}class AT extends ii{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ai extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const wT={type:"move"};class Ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(m&&t.hand){h=!0;for(const T of t.hand.values()){const M=i.getJointPose(T,s),g=this._getHandJoint(m,T);M!==null&&(g.matrix.fromArray(M.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=M.radius),g.visible=M!==null}const v=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],y=v.position.distanceTo(_.position),x=.02,E=.005;m.inputState.pinching&&y>x+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!m.inputState.pinching&&y<=x-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(c=i.getPose(t.gripSpace,s),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(wT)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new ai;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const RT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CT=`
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

}`;class DT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i,s){if(this.texture===null){const l=new Wn,c=t.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!=s.depthNear||i.depthFar!=s.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new Qa({vertexShader:RT,fragmentShader:CT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new At(new qo(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class UT extends Nr{constructor(t,i){super();const s=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,v=null,_=null,y=null,x=null,E=null;const T=new DT,M=i.getContextAttributes();let g=null,R=null;const D=[],w=[],V=new Me;let P=null;const I=new ii;I.viewport=new tn;const X=new ii;X.viewport=new tn;const C=[I,X],b=new AT;let N=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let at=D[W];return at===void 0&&(at=new Ch,D[W]=at),at.getTargetRaySpace()},this.getControllerGrip=function(W){let at=D[W];return at===void 0&&(at=new Ch,D[W]=at),at.getGripSpace()},this.getHand=function(W){let at=D[W];return at===void 0&&(at=new Ch,D[W]=at),at.getHandSpace()};function G(W){const at=w.indexOf(W.inputSource);if(at===-1)return;const gt=D[at];gt!==void 0&&(gt.update(W.inputSource,W.frame,m||h),gt.dispatchEvent({type:W.type,data:W.inputSource}))}function j(){l.removeEventListener("select",G),l.removeEventListener("selectstart",G),l.removeEventListener("selectend",G),l.removeEventListener("squeeze",G),l.removeEventListener("squeezestart",G),l.removeEventListener("squeezeend",G),l.removeEventListener("end",j),l.removeEventListener("inputsourceschange",J);for(let W=0;W<D.length;W++){const at=w[W];at!==null&&(w[W]=null,D[W].disconnect(at))}N=null,H=null,T.reset(),t.setRenderTarget(g),x=null,y=null,_=null,l=null,R=null,ht.stop(),s.isPresenting=!1,t.setPixelRatio(P),t.setSize(V.width,V.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){c=W,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){d=W,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(W){m=W},this.getBaseLayer=function(){return y!==null?y:x},this.getBinding=function(){return _},this.getFrame=function(){return E},this.getSession=function(){return l},this.setSession=async function(W){if(l=W,l!==null){if(g=t.getRenderTarget(),l.addEventListener("select",G),l.addEventListener("selectstart",G),l.addEventListener("selectend",G),l.addEventListener("squeeze",G),l.addEventListener("squeezestart",G),l.addEventListener("squeezeend",G),l.addEventListener("end",j),l.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await i.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(V),l.renderState.layers===void 0){const at={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};x=new XRWebGLLayer(l,i,at),l.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),R=new Rs(x.framebufferWidth,x.framebufferHeight,{format:Ci,type:ga,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil})}else{let at=null,gt=null,vt=null;M.depth&&(vt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,at=M.stencil?Dr:br,gt=M.stencil?Cr:ws);const Rt={colorFormat:i.RGBA8,depthFormat:vt,scaleFactor:c};_=new XRWebGLBinding(l,i),y=_.createProjectionLayer(Rt),l.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),R=new Rs(y.textureWidth,y.textureHeight,{format:Ci,type:ga,depthTexture:new fv(y.textureWidth,y.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),ht.setContext(l),ht.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return T.getDepthTexture()};function J(W){for(let at=0;at<W.removed.length;at++){const gt=W.removed[at],vt=w.indexOf(gt);vt>=0&&(w[vt]=null,D[vt].disconnect(gt))}for(let at=0;at<W.added.length;at++){const gt=W.added[at];let vt=w.indexOf(gt);if(vt===-1){for(let bt=0;bt<D.length;bt++)if(bt>=w.length){w.push(gt),vt=bt;break}else if(w[bt]===null){w[bt]=gt,vt=bt;break}if(vt===-1)break}const Rt=D[vt];Rt&&Rt.connect(gt)}}const z=new $,F=new $;function k(W,at,gt){z.setFromMatrixPosition(at.matrixWorld),F.setFromMatrixPosition(gt.matrixWorld);const vt=z.distanceTo(F),Rt=at.projectionMatrix.elements,bt=gt.projectionMatrix.elements,Xt=Rt[14]/(Rt[10]-1),se=Rt[14]/(Rt[10]+1),te=(Rt[9]+1)/Rt[5],Le=(Rt[9]-1)/Rt[5],K=(Rt[8]-1)/Rt[0],Ve=(bt[8]+1)/bt[0],re=Xt*K,ne=Xt*Ve,Ut=vt/(-K+Ve),_e=Ut*-K;if(at.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(_e),W.translateZ(Ut),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Rt[10]===-1)W.projectionMatrix.copy(at.projectionMatrix),W.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const jt=Xt+Ut,O=se+Ut,A=re-_e,Z=ne+(vt-_e),st=te*se/O*jt,_t=Le*se/O*jt;W.projectionMatrix.makePerspective(A,Z,st,_t,jt,O),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function ut(W,at){at===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(at.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(l===null)return;let at=W.near,gt=W.far;T.texture!==null&&(T.depthNear>0&&(at=T.depthNear),T.depthFar>0&&(gt=T.depthFar)),b.near=X.near=I.near=at,b.far=X.far=I.far=gt,(N!==b.near||H!==b.far)&&(l.updateRenderState({depthNear:b.near,depthFar:b.far}),N=b.near,H=b.far),I.layers.mask=W.layers.mask|2,X.layers.mask=W.layers.mask|4,b.layers.mask=I.layers.mask|X.layers.mask;const vt=W.parent,Rt=b.cameras;ut(b,vt);for(let bt=0;bt<Rt.length;bt++)ut(Rt[bt],vt);Rt.length===2?k(b,I,X):b.projectionMatrix.copy(I.projectionMatrix),pt(W,b,vt)};function pt(W,at,gt){gt===null?W.matrix.copy(at.matrixWorld):(W.matrix.copy(gt.matrixWorld),W.matrix.invert(),W.matrix.multiply(at.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(at.projectionMatrix),W.projectionMatrixInverse.copy(at.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Uc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(y===null&&x===null))return p},this.setFoveation=function(W){p=W,y!==null&&(y.fixedFoveation=W),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=W)},this.hasDepthSensing=function(){return T.texture!==null},this.getDepthSensingMesh=function(){return T.getMesh(b)};let B=null;function Q(W,at){if(v=at.getViewerPose(m||h),E=at,v!==null){const gt=v.views;x!==null&&(t.setRenderTargetFramebuffer(R,x.framebuffer),t.setRenderTarget(R));let vt=!1;gt.length!==b.cameras.length&&(b.cameras.length=0,vt=!0);for(let bt=0;bt<gt.length;bt++){const Xt=gt[bt];let se=null;if(x!==null)se=x.getViewport(Xt);else{const Le=_.getViewSubImage(y,Xt);se=Le.viewport,bt===0&&(t.setRenderTargetTextures(R,Le.colorTexture,y.ignoreDepthValues?void 0:Le.depthStencilTexture),t.setRenderTarget(R))}let te=C[bt];te===void 0&&(te=new ii,te.layers.enable(bt),te.viewport=new tn,C[bt]=te),te.matrix.fromArray(Xt.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(Xt.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(se.x,se.y,se.width,se.height),bt===0&&(b.matrix.copy(te.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),vt===!0&&b.cameras.push(te)}const Rt=l.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const bt=_.getDepthInformation(gt[0]);bt&&bt.isValid&&bt.texture&&T.init(t,bt,l.renderState)}}for(let gt=0;gt<D.length;gt++){const vt=w[gt],Rt=D[gt];vt!==null&&Rt!==void 0&&Rt.update(vt,at,m||h)}B&&B(W,at),at.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:at}),E=null}const ht=new cv;ht.setAnimationLoop(Q),this.setAnimationLoop=function(W){B=W},this.dispose=function(){}}}const Ss=new Bi,LT=new Ye;function NT(o,t){function i(M,g){M.matrixAutoUpdate===!0&&M.updateMatrix(),g.value.copy(M.matrix)}function s(M,g){g.color.getRGB(M.fogColor.value,rv(o)),g.isFog?(M.fogNear.value=g.near,M.fogFar.value=g.far):g.isFogExp2&&(M.fogDensity.value=g.density)}function l(M,g,R,D,w){g.isMeshBasicMaterial||g.isMeshLambertMaterial?c(M,g):g.isMeshToonMaterial?(c(M,g),_(M,g)):g.isMeshPhongMaterial?(c(M,g),v(M,g)):g.isMeshStandardMaterial?(c(M,g),y(M,g),g.isMeshPhysicalMaterial&&x(M,g,w)):g.isMeshMatcapMaterial?(c(M,g),E(M,g)):g.isMeshDepthMaterial?c(M,g):g.isMeshDistanceMaterial?(c(M,g),T(M,g)):g.isMeshNormalMaterial?c(M,g):g.isLineBasicMaterial?(h(M,g),g.isLineDashedMaterial&&d(M,g)):g.isPointsMaterial?p(M,g,R,D):g.isSpriteMaterial?m(M,g):g.isShadowMaterial?(M.color.value.copy(g.color),M.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function c(M,g){M.opacity.value=g.opacity,g.color&&M.diffuse.value.copy(g.color),g.emissive&&M.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(M.map.value=g.map,i(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.bumpMap&&(M.bumpMap.value=g.bumpMap,i(g.bumpMap,M.bumpMapTransform),M.bumpScale.value=g.bumpScale,g.side===qn&&(M.bumpScale.value*=-1)),g.normalMap&&(M.normalMap.value=g.normalMap,i(g.normalMap,M.normalMapTransform),M.normalScale.value.copy(g.normalScale),g.side===qn&&M.normalScale.value.negate()),g.displacementMap&&(M.displacementMap.value=g.displacementMap,i(g.displacementMap,M.displacementMapTransform),M.displacementScale.value=g.displacementScale,M.displacementBias.value=g.displacementBias),g.emissiveMap&&(M.emissiveMap.value=g.emissiveMap,i(g.emissiveMap,M.emissiveMapTransform)),g.specularMap&&(M.specularMap.value=g.specularMap,i(g.specularMap,M.specularMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest);const R=t.get(g),D=R.envMap,w=R.envMapRotation;D&&(M.envMap.value=D,Ss.copy(w),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),M.envMapRotation.value.setFromMatrix4(LT.makeRotationFromEuler(Ss)),M.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=g.reflectivity,M.ior.value=g.ior,M.refractionRatio.value=g.refractionRatio),g.lightMap&&(M.lightMap.value=g.lightMap,M.lightMapIntensity.value=g.lightMapIntensity,i(g.lightMap,M.lightMapTransform)),g.aoMap&&(M.aoMap.value=g.aoMap,M.aoMapIntensity.value=g.aoMapIntensity,i(g.aoMap,M.aoMapTransform))}function h(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,g.map&&(M.map.value=g.map,i(g.map,M.mapTransform))}function d(M,g){M.dashSize.value=g.dashSize,M.totalSize.value=g.dashSize+g.gapSize,M.scale.value=g.scale}function p(M,g,R,D){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.size.value=g.size*R,M.scale.value=D*.5,g.map&&(M.map.value=g.map,i(g.map,M.uvTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function m(M,g){M.diffuse.value.copy(g.color),M.opacity.value=g.opacity,M.rotation.value=g.rotation,g.map&&(M.map.value=g.map,i(g.map,M.mapTransform)),g.alphaMap&&(M.alphaMap.value=g.alphaMap,i(g.alphaMap,M.alphaMapTransform)),g.alphaTest>0&&(M.alphaTest.value=g.alphaTest)}function v(M,g){M.specular.value.copy(g.specular),M.shininess.value=Math.max(g.shininess,1e-4)}function _(M,g){g.gradientMap&&(M.gradientMap.value=g.gradientMap)}function y(M,g){M.metalness.value=g.metalness,g.metalnessMap&&(M.metalnessMap.value=g.metalnessMap,i(g.metalnessMap,M.metalnessMapTransform)),M.roughness.value=g.roughness,g.roughnessMap&&(M.roughnessMap.value=g.roughnessMap,i(g.roughnessMap,M.roughnessMapTransform)),g.envMap&&(M.envMapIntensity.value=g.envMapIntensity)}function x(M,g,R){M.ior.value=g.ior,g.sheen>0&&(M.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),M.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(M.sheenColorMap.value=g.sheenColorMap,i(g.sheenColorMap,M.sheenColorMapTransform)),g.sheenRoughnessMap&&(M.sheenRoughnessMap.value=g.sheenRoughnessMap,i(g.sheenRoughnessMap,M.sheenRoughnessMapTransform))),g.clearcoat>0&&(M.clearcoat.value=g.clearcoat,M.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(M.clearcoatMap.value=g.clearcoatMap,i(g.clearcoatMap,M.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,i(g.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(M.clearcoatNormalMap.value=g.clearcoatNormalMap,i(g.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===qn&&M.clearcoatNormalScale.value.negate())),g.dispersion>0&&(M.dispersion.value=g.dispersion),g.iridescence>0&&(M.iridescence.value=g.iridescence,M.iridescenceIOR.value=g.iridescenceIOR,M.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(M.iridescenceMap.value=g.iridescenceMap,i(g.iridescenceMap,M.iridescenceMapTransform)),g.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=g.iridescenceThicknessMap,i(g.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),g.transmission>0&&(M.transmission.value=g.transmission,M.transmissionSamplerMap.value=R.texture,M.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(M.transmissionMap.value=g.transmissionMap,i(g.transmissionMap,M.transmissionMapTransform)),M.thickness.value=g.thickness,g.thicknessMap&&(M.thicknessMap.value=g.thicknessMap,i(g.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=g.attenuationDistance,M.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(M.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(M.anisotropyMap.value=g.anisotropyMap,i(g.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=g.specularIntensity,M.specularColor.value.copy(g.specularColor),g.specularColorMap&&(M.specularColorMap.value=g.specularColorMap,i(g.specularColorMap,M.specularColorMapTransform)),g.specularIntensityMap&&(M.specularIntensityMap.value=g.specularIntensityMap,i(g.specularIntensityMap,M.specularIntensityMapTransform))}function E(M,g){g.matcap&&(M.matcap.value=g.matcap)}function T(M,g){const R=t.get(g).light;M.referencePosition.value.setFromMatrixPosition(R.matrixWorld),M.nearDistance.value=R.shadow.camera.near,M.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function OT(o,t,i,s){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(R,D){const w=D.program;s.uniformBlockBinding(R,w)}function m(R,D){let w=l[R.id];w===void 0&&(E(R),w=v(R),l[R.id]=w,R.addEventListener("dispose",M));const V=D.program;s.updateUBOMapping(R,V);const P=t.render.frame;c[R.id]!==P&&(y(R),c[R.id]=P)}function v(R){const D=_();R.__bindingPointIndex=D;const w=o.createBuffer(),V=R.__size,P=R.usage;return o.bindBuffer(o.UNIFORM_BUFFER,w),o.bufferData(o.UNIFORM_BUFFER,V,P),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,D,w),w}function _(){for(let R=0;R<d;R++)if(h.indexOf(R)===-1)return h.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(R){const D=l[R.id],w=R.uniforms,V=R.__cache;o.bindBuffer(o.UNIFORM_BUFFER,D);for(let P=0,I=w.length;P<I;P++){const X=Array.isArray(w[P])?w[P]:[w[P]];for(let C=0,b=X.length;C<b;C++){const N=X[C];if(x(N,P,C,V)===!0){const H=N.__offset,G=Array.isArray(N.value)?N.value:[N.value];let j=0;for(let J=0;J<G.length;J++){const z=G[J],F=T(z);typeof z=="number"||typeof z=="boolean"?(N.__data[0]=z,o.bufferSubData(o.UNIFORM_BUFFER,H+j,N.__data)):z.isMatrix3?(N.__data[0]=z.elements[0],N.__data[1]=z.elements[1],N.__data[2]=z.elements[2],N.__data[3]=0,N.__data[4]=z.elements[3],N.__data[5]=z.elements[4],N.__data[6]=z.elements[5],N.__data[7]=0,N.__data[8]=z.elements[6],N.__data[9]=z.elements[7],N.__data[10]=z.elements[8],N.__data[11]=0):(z.toArray(N.__data,j),j+=F.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,H,N.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function x(R,D,w,V){const P=R.value,I=D+"_"+w;if(V[I]===void 0)return typeof P=="number"||typeof P=="boolean"?V[I]=P:V[I]=P.clone(),!0;{const X=V[I];if(typeof P=="number"||typeof P=="boolean"){if(X!==P)return V[I]=P,!0}else if(X.equals(P)===!1)return X.copy(P),!0}return!1}function E(R){const D=R.uniforms;let w=0;const V=16;for(let I=0,X=D.length;I<X;I++){const C=Array.isArray(D[I])?D[I]:[D[I]];for(let b=0,N=C.length;b<N;b++){const H=C[b],G=Array.isArray(H.value)?H.value:[H.value];for(let j=0,J=G.length;j<J;j++){const z=G[j],F=T(z),k=w%V,ut=k%F.boundary,pt=k+ut;w+=ut,pt!==0&&V-pt<F.storage&&(w+=V-pt),H.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=w,w+=F.storage}}}const P=w%V;return P>0&&(w+=V-P),R.__size=w,R.__cache={},this}function T(R){const D={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(D.boundary=4,D.storage=4):R.isVector2?(D.boundary=8,D.storage=8):R.isVector3||R.isColor?(D.boundary=16,D.storage=12):R.isVector4?(D.boundary=16,D.storage=16):R.isMatrix3?(D.boundary=48,D.storage=48):R.isMatrix4?(D.boundary=64,D.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),D}function M(R){const D=R.target;D.removeEventListener("dispose",M);const w=h.indexOf(D.__bindingPointIndex);h.splice(w,1),o.deleteBuffer(l[D.id]),delete l[D.id],delete c[D.id]}function g(){for(const R in l)o.deleteBuffer(l[R]);h=[],l={},c={}}return{bind:p,update:m,dispose:g}}class zT{constructor(t={}){const{canvas:i=ES(),context:s=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:_=!1,reverseDepthBuffer:y=!1}=t;this.isWebGLRenderer=!0;let x;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=s.getContextAttributes().alpha}else x=h;const E=new Uint32Array(4),T=new Int32Array(4);let M=null,g=null;const R=[],D=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gi,this.toneMapping=pa,this.toneMappingExposure=1;const w=this;let V=!1,P=0,I=0,X=null,C=-1,b=null;const N=new tn,H=new tn;let G=null;const j=new Se(0);let J=0,z=i.width,F=i.height,k=1,ut=null,pt=null;const B=new tn(0,0,z,F),Q=new tn(0,0,z,F);let ht=!1;const W=new Ud;let at=!1,gt=!1;const vt=new Ye,Rt=new Ye,bt=new $,Xt=new tn,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let te=!1;function Le(){return X===null?k:1}let K=s;function Ve(L,et){return i.getContext(L,et)}try{const L={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:_};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Sd}`),i.addEventListener("webglcontextlost",Et,!1),i.addEventListener("webglcontextrestored",Nt,!1),i.addEventListener("webglcontextcreationerror",Pt,!1),K===null){const et="webgl2";if(K=Ve(et,L),K===null)throw Ve(et)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let re,ne,Ut,_e,jt,O,A,Z,st,_t,mt,Bt,Ct,Ht,ve,wt,Gt,Qt,Zt,Ft,ee,ce,Pe,tt;function Lt(){re=new HE(K),re.init(),ce=new TT(K,re),ne=new OE(K,re,t,ce),Ut=new MT(K,re),ne.reverseDepthBuffer&&y&&Ut.buffers.depth.setReversed(!0),_e=new kE(K),jt=new oT,O=new bT(K,re,Ut,jt,ne,ce,_e),A=new PE(w),Z=new FE(w),st=new KS(K),Pe=new LE(K,st),_t=new GE(K,st,_e,Pe),mt=new qE(K,_t,st,_e),Zt=new XE(K,ne,O),wt=new zE(jt),Bt=new rT(w,A,Z,re,ne,Pe,wt),Ct=new NT(w,jt),Ht=new cT,ve=new mT(re),Qt=new UE(w,A,Z,Ut,mt,x,p),Gt=new yT(w,mt,ne),tt=new OT(K,_e,ne,Ut),Ft=new NE(K,re,_e),ee=new VE(K,re,_e),_e.programs=Bt.programs,w.capabilities=ne,w.extensions=re,w.properties=jt,w.renderLists=Ht,w.shadowMap=Gt,w.state=Ut,w.info=_e}Lt();const xt=new UT(w,K);this.xr=xt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const L=re.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=re.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(z,F,!1))},this.getSize=function(L){return L.set(z,F)},this.setSize=function(L,et,ft=!0){if(xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=L,F=et,i.width=Math.floor(L*k),i.height=Math.floor(et*k),ft===!0&&(i.style.width=L+"px",i.style.height=et+"px"),this.setViewport(0,0,L,et)},this.getDrawingBufferSize=function(L){return L.set(z*k,F*k).floor()},this.setDrawingBufferSize=function(L,et,ft){z=L,F=et,k=ft,i.width=Math.floor(L*ft),i.height=Math.floor(et*ft),this.setViewport(0,0,L,et)},this.getCurrentViewport=function(L){return L.copy(N)},this.getViewport=function(L){return L.copy(B)},this.setViewport=function(L,et,ft,ct){L.isVector4?B.set(L.x,L.y,L.z,L.w):B.set(L,et,ft,ct),Ut.viewport(N.copy(B).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(Q)},this.setScissor=function(L,et,ft,ct){L.isVector4?Q.set(L.x,L.y,L.z,L.w):Q.set(L,et,ft,ct),Ut.scissor(H.copy(Q).multiplyScalar(k).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(L){Ut.setScissorTest(ht=L)},this.setOpaqueSort=function(L){ut=L},this.setTransparentSort=function(L){pt=L},this.getClearColor=function(L){return L.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(L=!0,et=!0,ft=!0){let ct=0;if(L){let nt=!1;if(X!==null){const Tt=X.texture.format;nt=Tt===Rd||Tt===wd||Tt===Ad}if(nt){const Tt=X.texture.type,Ot=Tt===ga||Tt===ws||Tt===Ho||Tt===Cr||Tt===bd||Tt===Td,zt=Qt.getClearColor(),qt=Qt.getClearAlpha(),ae=zt.r,$t=zt.g,Vt=zt.b;Ot?(E[0]=ae,E[1]=$t,E[2]=Vt,E[3]=qt,K.clearBufferuiv(K.COLOR,0,E)):(T[0]=ae,T[1]=$t,T[2]=Vt,T[3]=qt,K.clearBufferiv(K.COLOR,0,T))}else ct|=K.COLOR_BUFFER_BIT}et&&(ct|=K.DEPTH_BUFFER_BIT),ft&&(ct|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(ct)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Et,!1),i.removeEventListener("webglcontextrestored",Nt,!1),i.removeEventListener("webglcontextcreationerror",Pt,!1),Ht.dispose(),ve.dispose(),jt.dispose(),A.dispose(),Z.dispose(),mt.dispose(),Pe.dispose(),tt.dispose(),Bt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Pr),xt.removeEventListener("sessionend",Ir),Ui.stop()};function Et(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),V=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),V=!1;const L=_e.autoReset,et=Gt.enabled,ft=Gt.autoUpdate,ct=Gt.needsUpdate,nt=Gt.type;Lt(),_e.autoReset=L,Gt.enabled=et,Gt.autoUpdate=ft,Gt.needsUpdate=ct,Gt.type=nt}function Pt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ie(L){const et=L.target;et.removeEventListener("dispose",ie),je(et)}function je(L){cn(L),jt.remove(L)}function cn(L){const et=jt.get(L).programs;et!==void 0&&(et.forEach(function(ft){Bt.releaseProgram(ft)}),L.isShaderMaterial&&Bt.releaseShaderCache(L))}this.renderBufferDirect=function(L,et,ft,ct,nt,Tt){et===null&&(et=se);const Ot=nt.isMesh&&nt.matrixWorld.determinant()<0,zt=Fr(L,et,ft,ct,nt);Ut.setMaterial(ct,Ot);let qt=ft.index,ae=1;if(ct.wireframe===!0){if(qt=_t.getWireframeAttribute(ft),qt===void 0)return;ae=2}const $t=ft.drawRange,Vt=ft.attributes.position;let Te=$t.start*ae,Ne=($t.start+$t.count)*ae;Tt!==null&&(Te=Math.max(Te,Tt.start*ae),Ne=Math.min(Ne,(Tt.start+Tt.count)*ae)),qt!==null?(Te=Math.max(Te,0),Ne=Math.min(Ne,qt.count)):Vt!=null&&(Te=Math.max(Te,0),Ne=Math.min(Ne,Vt.count));const Ie=Ne-Te;if(Ie<0||Ie===1/0)return;Pe.setup(nt,ct,zt,ft,qt);let An,Ee=Ft;if(qt!==null&&(An=st.get(qt),Ee=ee,Ee.setIndex(An)),nt.isMesh)ct.wireframe===!0?(Ut.setLineWidth(ct.wireframeLinewidth*Le()),Ee.setMode(K.LINES)):Ee.setMode(K.TRIANGLES);else if(nt.isLine){let Wt=ct.linewidth;Wt===void 0&&(Wt=1),Ut.setLineWidth(Wt*Le()),nt.isLineSegments?Ee.setMode(K.LINES):nt.isLineLoop?Ee.setMode(K.LINE_LOOP):Ee.setMode(K.LINE_STRIP)}else nt.isPoints?Ee.setMode(K.POINTS):nt.isSprite&&Ee.setMode(K.TRIANGLES);if(nt.isBatchedMesh)if(nt._multiDrawInstances!==null)Ee.renderMultiDrawInstances(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount,nt._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))Ee.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{const Wt=nt._multiDrawStarts,un=nt._multiDrawCounts,le=nt._multiDrawCount,zn=qt?st.get(qt).bytesPerElement:1,_a=jt.get(ct).currentProgram.getUniforms();for(let Sn=0;Sn<le;Sn++)_a.setValue(K,"_gl_DrawID",Sn),Ee.render(Wt[Sn]/zn,un[Sn])}else if(nt.isInstancedMesh)Ee.renderInstances(Te,Ie,nt.count);else if(ft.isInstancedBufferGeometry){const Wt=ft._maxInstanceCount!==void 0?ft._maxInstanceCount:1/0,un=Math.min(ft.instanceCount,Wt);Ee.renderInstances(Te,Ie,un)}else Ee.render(Te,Ie)};function Ae(L,et,ft){L.transparent===!0&&L.side===wi&&L.forceSinglePass===!1?(L.side=qn,L.needsUpdate=!0,Qe(L,et,ft),L.side=Ka,L.needsUpdate=!0,Qe(L,et,ft),L.side=wi):Qe(L,et,ft)}this.compile=function(L,et,ft=null){ft===null&&(ft=L),g=ve.get(ft),g.init(et),D.push(g),ft.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(g.pushLight(nt),nt.castShadow&&g.pushShadow(nt))}),L!==ft&&L.traverseVisible(function(nt){nt.isLight&&nt.layers.test(et.layers)&&(g.pushLight(nt),nt.castShadow&&g.pushShadow(nt))}),g.setupLights();const ct=new Set;return L.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;const Tt=nt.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){const zt=Tt[Ot];Ae(zt,ft,nt),ct.add(zt)}else Ae(Tt,ft,nt),ct.add(Tt)}),D.pop(),g=null,ct},this.compileAsync=function(L,et,ft=null){const ct=this.compile(L,et,ft);return new Promise(nt=>{function Tt(){if(ct.forEach(function(Ot){jt.get(Ot).currentProgram.isReady()&&ct.delete(Ot)}),ct.size===0){nt(L);return}setTimeout(Tt,10)}re.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let xn=null;function vi(L){xn&&xn(L)}function Pr(){Ui.stop()}function Ir(){Ui.start()}const Ui=new cv;Ui.setAnimationLoop(vi),typeof self<"u"&&Ui.setContext(self),this.setAnimationLoop=function(L){xn=L,xt.setAnimationLoop(L),L===null?Ui.stop():Ui.start()},xt.addEventListener("sessionstart",Pr),xt.addEventListener("sessionend",Ir),this.render=function(L,et){if(et!==void 0&&et.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),et.parent===null&&et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(et),et=xt.getCamera()),L.isScene===!0&&L.onBeforeRender(w,L,et,X),g=ve.get(L,D.length),g.init(et),D.push(g),Rt.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),W.setFromProjectionMatrix(Rt),gt=this.localClippingEnabled,at=wt.init(this.clippingPlanes,gt),M=Ht.get(L,R.length),M.init(),R.push(M),xt.enabled===!0&&xt.isPresenting===!0){const Tt=w.xr.getDepthSensingMesh();Tt!==null&&Ja(Tt,et,-1/0,w.sortObjects)}Ja(L,et,0,w.sortObjects),M.finish(),w.sortObjects===!0&&M.sort(ut,pt),te=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,te&&Qt.addToRenderList(M,L),this.info.render.frame++,at===!0&&wt.beginShadows();const ft=g.state.shadowsArray;Gt.render(ft,L,et),at===!0&&wt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ct=M.opaque,nt=M.transmissive;if(g.setupLights(),et.isArrayCamera){const Tt=et.cameras;if(nt.length>0)for(let Ot=0,zt=Tt.length;Ot<zt;Ot++){const qt=Tt[Ot];Br(ct,nt,L,qt)}te&&Qt.render(L);for(let Ot=0,zt=Tt.length;Ot<zt;Ot++){const qt=Tt[Ot];Cs(M,L,qt,qt.viewport)}}else nt.length>0&&Br(ct,nt,L,et),te&&Qt.render(L),Cs(M,L,et);X!==null&&(O.updateMultisampleRenderTarget(X),O.updateRenderTargetMipmap(X)),L.isScene===!0&&L.onAfterRender(w,L,et),Pe.resetDefaultState(),C=-1,b=null,D.pop(),D.length>0?(g=D[D.length-1],at===!0&&wt.setGlobalState(w.clippingPlanes,g.state.camera)):g=null,R.pop(),R.length>0?M=R[R.length-1]:M=null};function Ja(L,et,ft,ct){if(L.visible===!1)return;if(L.layers.test(et.layers)){if(L.isGroup)ft=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(et);else if(L.isLight)g.pushLight(L),L.castShadow&&g.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||W.intersectsSprite(L)){ct&&Xt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Rt);const Ot=mt.update(L),zt=L.material;zt.visible&&M.push(L,Ot,zt,ft,Xt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||W.intersectsObject(L))){const Ot=mt.update(L),zt=L.material;if(ct&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Xt.copy(L.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Xt.copy(Ot.boundingSphere.center)),Xt.applyMatrix4(L.matrixWorld).applyMatrix4(Rt)),Array.isArray(zt)){const qt=Ot.groups;for(let ae=0,$t=qt.length;ae<$t;ae++){const Vt=qt[ae],Te=zt[Vt.materialIndex];Te&&Te.visible&&M.push(L,Ot,Te,ft,Xt.z,Vt)}}else zt.visible&&M.push(L,Ot,zt,ft,Xt.z,null)}}const Tt=L.children;for(let Ot=0,zt=Tt.length;Ot<zt;Ot++)Ja(Tt[Ot],et,ft,ct)}function Cs(L,et,ft,ct){const nt=L.opaque,Tt=L.transmissive,Ot=L.transparent;g.setupLightsView(ft),at===!0&&wt.setGlobalState(w.clippingPlanes,ft),ct&&Ut.viewport(N.copy(ct)),nt.length>0&&$a(nt,et,ft),Tt.length>0&&$a(Tt,et,ft),Ot.length>0&&$a(Ot,et,ft),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Br(L,et,ft,ct){if((ft.isScene===!0?ft.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[ct.id]===void 0&&(g.state.transmissionRenderTarget[ct.id]=new Rs(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Go:ga,minFilter:As,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const Tt=g.state.transmissionRenderTarget[ct.id],Ot=ct.viewport||N;Tt.setSize(Ot.z,Ot.w);const zt=w.getRenderTarget();w.setRenderTarget(Tt),w.getClearColor(j),J=w.getClearAlpha(),J<1&&w.setClearColor(16777215,.5),w.clear(),te&&Qt.render(ft);const qt=w.toneMapping;w.toneMapping=pa;const ae=ct.viewport;if(ct.viewport!==void 0&&(ct.viewport=void 0),g.setupLightsView(ct),at===!0&&wt.setGlobalState(w.clippingPlanes,ct),$a(L,ft,ct),O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt),re.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Vt=0,Te=et.length;Vt<Te;Vt++){const Ne=et[Vt],Ie=Ne.object,An=Ne.geometry,Ee=Ne.material,Wt=Ne.group;if(Ee.side===wi&&Ie.layers.test(ct.layers)){const un=Ee.side;Ee.side=qn,Ee.needsUpdate=!0,xi(Ie,ft,ct,An,Ee,Wt),Ee.side=un,Ee.needsUpdate=!0,$t=!0}}$t===!0&&(O.updateMultisampleRenderTarget(Tt),O.updateRenderTargetMipmap(Tt))}w.setRenderTarget(zt),w.setClearColor(j,J),ae!==void 0&&(ct.viewport=ae),w.toneMapping=qt}function $a(L,et,ft){const ct=et.isScene===!0?et.overrideMaterial:null;for(let nt=0,Tt=L.length;nt<Tt;nt++){const Ot=L[nt],zt=Ot.object,qt=Ot.geometry,ae=ct===null?Ot.material:ct,$t=Ot.group;zt.layers.test(ft.layers)&&xi(zt,et,ft,qt,ae,$t)}}function xi(L,et,ft,ct,nt,Tt){L.onBeforeRender(w,et,ft,ct,nt,Tt),L.modelViewMatrix.multiplyMatrices(ft.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),nt.onBeforeRender(w,et,ft,ct,L,Tt),nt.transparent===!0&&nt.side===wi&&nt.forceSinglePass===!1?(nt.side=qn,nt.needsUpdate=!0,w.renderBufferDirect(ft,et,ct,nt,L,Tt),nt.side=Ka,nt.needsUpdate=!0,w.renderBufferDirect(ft,et,ct,nt,L,Tt),nt.side=wi):w.renderBufferDirect(ft,et,ct,nt,L,Tt),L.onAfterRender(w,et,ft,ct,nt,Tt)}function Qe(L,et,ft){et.isScene!==!0&&(et=se);const ct=jt.get(L),nt=g.state.lights,Tt=g.state.shadowsArray,Ot=nt.state.version,zt=Bt.getParameters(L,nt.state,Tt,et,ft),qt=Bt.getProgramCacheKey(zt);let ae=ct.programs;ct.environment=L.isMeshStandardMaterial?et.environment:null,ct.fog=et.fog,ct.envMap=(L.isMeshStandardMaterial?Z:A).get(L.envMap||ct.environment),ct.envMapRotation=ct.environment!==null&&L.envMap===null?et.environmentRotation:L.envMapRotation,ae===void 0&&(L.addEventListener("dispose",ie),ae=new Map,ct.programs=ae);let $t=ae.get(qt);if($t!==void 0){if(ct.currentProgram===$t&&ct.lightsStateVersion===Ot)return Fi(L,zt),$t}else zt.uniforms=Bt.getUniforms(L),L.onBeforeCompile(zt,w),$t=Bt.acquireProgram(zt,qt),ae.set(qt,$t),ct.uniforms=zt.uniforms;const Vt=ct.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Vt.clippingPlanes=wt.uniform),Fi(L,zt),ct.needsLights=Vc(L),ct.lightsStateVersion=Ot,ct.needsLights&&(Vt.ambientLightColor.value=nt.state.ambient,Vt.lightProbe.value=nt.state.probe,Vt.directionalLights.value=nt.state.directional,Vt.directionalLightShadows.value=nt.state.directionalShadow,Vt.spotLights.value=nt.state.spot,Vt.spotLightShadows.value=nt.state.spotShadow,Vt.rectAreaLights.value=nt.state.rectArea,Vt.ltc_1.value=nt.state.rectAreaLTC1,Vt.ltc_2.value=nt.state.rectAreaLTC2,Vt.pointLights.value=nt.state.point,Vt.pointLightShadows.value=nt.state.pointShadow,Vt.hemisphereLights.value=nt.state.hemi,Vt.directionalShadowMap.value=nt.state.directionalShadowMap,Vt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,Vt.spotShadowMap.value=nt.state.spotShadowMap,Vt.spotLightMatrix.value=nt.state.spotLightMatrix,Vt.spotLightMap.value=nt.state.spotLightMap,Vt.pointShadowMap.value=nt.state.pointShadowMap,Vt.pointShadowMatrix.value=nt.state.pointShadowMatrix),ct.currentProgram=$t,ct.uniformsList=null,$t}function yn(L){if(L.uniformsList===null){const et=L.currentProgram.getUniforms();L.uniformsList=Cc.seqWithValue(et.seq,L.uniforms)}return L.uniformsList}function Fi(L,et){const ft=jt.get(L);ft.outputColorSpace=et.outputColorSpace,ft.batching=et.batching,ft.batchingColor=et.batchingColor,ft.instancing=et.instancing,ft.instancingColor=et.instancingColor,ft.instancingMorph=et.instancingMorph,ft.skinning=et.skinning,ft.morphTargets=et.morphTargets,ft.morphNormals=et.morphNormals,ft.morphColors=et.morphColors,ft.morphTargetsCount=et.morphTargetsCount,ft.numClippingPlanes=et.numClippingPlanes,ft.numIntersection=et.numClipIntersection,ft.vertexAlphas=et.vertexAlphas,ft.vertexTangents=et.vertexTangents,ft.toneMapping=et.toneMapping}function Fr(L,et,ft,ct,nt){et.isScene!==!0&&(et=se),O.resetTextureUnits();const Tt=et.fog,Ot=ct.isMeshStandardMaterial?et.environment:null,zt=X===null?w.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Lr,qt=(ct.isMeshStandardMaterial?Z:A).get(ct.envMap||Ot),ae=ct.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,$t=!!ft.attributes.tangent&&(!!ct.normalMap||ct.anisotropy>0),Vt=!!ft.morphAttributes.position,Te=!!ft.morphAttributes.normal,Ne=!!ft.morphAttributes.color;let Ie=pa;ct.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ie=w.toneMapping);const An=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Ee=An!==void 0?An.length:0,Wt=jt.get(ct),un=g.state.lights;if(at===!0&&(gt===!0||L!==b)){const wn=L===b&&ct.id===C;wt.setState(ct,L,wn)}let le=!1;ct.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==un.state.version||Wt.outputColorSpace!==zt||nt.isBatchedMesh&&Wt.batching===!1||!nt.isBatchedMesh&&Wt.batching===!0||nt.isBatchedMesh&&Wt.batchingColor===!0&&nt.colorTexture===null||nt.isBatchedMesh&&Wt.batchingColor===!1&&nt.colorTexture!==null||nt.isInstancedMesh&&Wt.instancing===!1||!nt.isInstancedMesh&&Wt.instancing===!0||nt.isSkinnedMesh&&Wt.skinning===!1||!nt.isSkinnedMesh&&Wt.skinning===!0||nt.isInstancedMesh&&Wt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Wt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Wt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Wt.instancingMorph===!1&&nt.morphTexture!==null||Wt.envMap!==qt||ct.fog===!0&&Wt.fog!==Tt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==wt.numPlanes||Wt.numIntersection!==wt.numIntersection)||Wt.vertexAlphas!==ae||Wt.vertexTangents!==$t||Wt.morphTargets!==Vt||Wt.morphNormals!==Te||Wt.morphColors!==Ne||Wt.toneMapping!==Ie||Wt.morphTargetsCount!==Ee)&&(le=!0):(le=!0,Wt.__version=ct.version);let zn=Wt.currentProgram;le===!0&&(zn=Qe(ct,et,nt));let _a=!1,Sn=!1,va=!1;const Ue=zn.getUniforms(),si=Wt.uniforms;if(Ut.useProgram(zn.program)&&(_a=!0,Sn=!0,va=!0),ct.id!==C&&(C=ct.id,Sn=!0),_a||b!==L){Ut.buffers.depth.getReversed()?(vt.copy(L.projectionMatrix),TS(vt),AS(vt),Ue.setValue(K,"projectionMatrix",vt)):Ue.setValue(K,"projectionMatrix",L.projectionMatrix),Ue.setValue(K,"viewMatrix",L.matrixWorldInverse);const yi=Ue.map.cameraPosition;yi!==void 0&&yi.setValue(K,bt.setFromMatrixPosition(L.matrixWorld)),ne.logarithmicDepthBuffer&&Ue.setValue(K,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ct.isMeshPhongMaterial||ct.isMeshToonMaterial||ct.isMeshLambertMaterial||ct.isMeshBasicMaterial||ct.isMeshStandardMaterial||ct.isShaderMaterial)&&Ue.setValue(K,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,Sn=!0,va=!0)}if(nt.isSkinnedMesh){Ue.setOptional(K,nt,"bindMatrix"),Ue.setOptional(K,nt,"bindMatrixInverse");const wn=nt.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Ue.setValue(K,"boneTexture",wn.boneTexture,O))}nt.isBatchedMesh&&(Ue.setOptional(K,nt,"batchingTexture"),Ue.setValue(K,"batchingTexture",nt._matricesTexture,O),Ue.setOptional(K,nt,"batchingIdTexture"),Ue.setValue(K,"batchingIdTexture",nt._indirectTexture,O),Ue.setOptional(K,nt,"batchingColorTexture"),nt._colorsTexture!==null&&Ue.setValue(K,"batchingColorTexture",nt._colorsTexture,O));const mn=ft.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&Zt.update(nt,ft,zn),(Sn||Wt.receiveShadow!==nt.receiveShadow)&&(Wt.receiveShadow=nt.receiveShadow,Ue.setValue(K,"receiveShadow",nt.receiveShadow)),ct.isMeshGouraudMaterial&&ct.envMap!==null&&(si.envMap.value=qt,si.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),ct.isMeshStandardMaterial&&ct.envMap===null&&et.environment!==null&&(si.envMapIntensity.value=et.environmentIntensity),Sn&&(Ue.setValue(K,"toneMappingExposure",w.toneMappingExposure),Wt.needsLights&&Gc(si,va),Tt&&ct.fog===!0&&Ct.refreshFogUniforms(si,Tt),Ct.refreshMaterialUniforms(si,ct,k,F,g.state.transmissionRenderTarget[L.id]),Cc.upload(K,yn(Wt),si,O)),ct.isShaderMaterial&&ct.uniformsNeedUpdate===!0&&(Cc.upload(K,yn(Wt),si,O),ct.uniformsNeedUpdate=!1),ct.isSpriteMaterial&&Ue.setValue(K,"center",nt.center),Ue.setValue(K,"modelViewMatrix",nt.modelViewMatrix),Ue.setValue(K,"normalMatrix",nt.normalMatrix),Ue.setValue(K,"modelMatrix",nt.matrixWorld),ct.isShaderMaterial||ct.isRawShaderMaterial){const wn=ct.uniformsGroups;for(let yi=0,ri=wn.length;yi<ri;yi++){const Hi=wn[yi];tt.update(Hi,zn),tt.bind(Hi,zn)}}return zn}function Gc(L,et){L.ambientLightColor.needsUpdate=et,L.lightProbe.needsUpdate=et,L.directionalLights.needsUpdate=et,L.directionalLightShadows.needsUpdate=et,L.pointLights.needsUpdate=et,L.pointLightShadows.needsUpdate=et,L.spotLights.needsUpdate=et,L.spotLightShadows.needsUpdate=et,L.rectAreaLights.needsUpdate=et,L.hemisphereLights.needsUpdate=et}function Vc(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(L,et,ft){jt.get(L.texture).__webglTexture=et,jt.get(L.depthTexture).__webglTexture=ft;const ct=jt.get(L);ct.__hasExternalTextures=!0,ct.__autoAllocateDepthBuffer=ft===void 0,ct.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ct.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,et){const ft=jt.get(L);ft.__webglFramebuffer=et,ft.__useDefaultFramebuffer=et===void 0},this.setRenderTarget=function(L,et=0,ft=0){X=L,P=et,I=ft;let ct=!0,nt=null,Tt=!1,Ot=!1;if(L){const qt=jt.get(L);if(qt.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(K.FRAMEBUFFER,null),ct=!1;else if(qt.__webglFramebuffer===void 0)O.setupRenderTarget(L);else if(qt.__hasExternalTextures)O.rebindTextures(L,jt.get(L.texture).__webglTexture,jt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Vt=L.depthTexture;if(qt.__boundDepthTexture!==Vt){if(Vt!==null&&jt.has(Vt)&&(L.width!==Vt.image.width||L.height!==Vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(L)}}const ae=L.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Ot=!0);const $t=jt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($t[et])?nt=$t[et][ft]:nt=$t[et],Tt=!0):L.samples>0&&O.useMultisampledRTT(L)===!1?nt=jt.get(L).__webglMultisampledFramebuffer:Array.isArray($t)?nt=$t[ft]:nt=$t,N.copy(L.viewport),H.copy(L.scissor),G=L.scissorTest}else N.copy(B).multiplyScalar(k).floor(),H.copy(Q).multiplyScalar(k).floor(),G=ht;if(Ut.bindFramebuffer(K.FRAMEBUFFER,nt)&&ct&&Ut.drawBuffers(L,nt),Ut.viewport(N),Ut.scissor(H),Ut.setScissorTest(G),Tt){const qt=jt.get(L.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+et,qt.__webglTexture,ft)}else if(Ot){const qt=jt.get(L.texture),ae=et||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,qt.__webglTexture,ft||0,ae)}C=-1},this.readRenderTargetPixels=function(L,et,ft,ct,nt,Tt,Ot){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=jt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt){Ut.bindFramebuffer(K.FRAMEBUFFER,zt);try{const qt=L.texture,ae=qt.format,$t=qt.type;if(!ne.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}et>=0&&et<=L.width-ct&&ft>=0&&ft<=L.height-nt&&K.readPixels(et,ft,ct,nt,ce.convert(ae),ce.convert($t),Tt)}finally{const qt=X!==null?jt.get(X).__webglFramebuffer:null;Ut.bindFramebuffer(K.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(L,et,ft,ct,nt,Tt,Ot){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=jt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ot!==void 0&&(zt=zt[Ot]),zt){const qt=L.texture,ae=qt.format,$t=qt.type;if(!ne.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(et>=0&&et<=L.width-ct&&ft>=0&&ft<=L.height-nt){Ut.bindFramebuffer(K.FRAMEBUFFER,zt);const Vt=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Vt),K.bufferData(K.PIXEL_PACK_BUFFER,Tt.byteLength,K.STREAM_READ),K.readPixels(et,ft,ct,nt,ce.convert(ae),ce.convert($t),0);const Te=X!==null?jt.get(X).__webglFramebuffer:null;Ut.bindFramebuffer(K.FRAMEBUFFER,Te);const Ne=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await bS(K,Ne,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Vt),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Tt),K.deleteBuffer(Vt),K.deleteSync(Ne),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,et=null,ft=0){L.isTexture!==!0&&(Po("WebGLRenderer: copyFramebufferToTexture function signature has changed."),et=arguments[0]||null,L=arguments[1]);const ct=Math.pow(2,-ft),nt=Math.floor(L.image.width*ct),Tt=Math.floor(L.image.height*ct),Ot=et!==null?et.x:0,zt=et!==null?et.y:0;O.setTexture2D(L,0),K.copyTexSubImage2D(K.TEXTURE_2D,ft,0,0,Ot,zt,nt,Tt),Ut.unbindTexture()},this.copyTextureToTexture=function(L,et,ft=null,ct=null,nt=0){L.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture function signature has changed."),ct=arguments[0]||null,L=arguments[1],et=arguments[2],nt=arguments[3]||0,ft=null);let Tt,Ot,zt,qt,ae,$t,Vt,Te,Ne;const Ie=L.isCompressedTexture?L.mipmaps[nt]:L.image;ft!==null?(Tt=ft.max.x-ft.min.x,Ot=ft.max.y-ft.min.y,zt=ft.isBox3?ft.max.z-ft.min.z:1,qt=ft.min.x,ae=ft.min.y,$t=ft.isBox3?ft.min.z:0):(Tt=Ie.width,Ot=Ie.height,zt=Ie.depth||1,qt=0,ae=0,$t=0),ct!==null?(Vt=ct.x,Te=ct.y,Ne=ct.z):(Vt=0,Te=0,Ne=0);const An=ce.convert(et.format),Ee=ce.convert(et.type);let Wt;et.isData3DTexture?(O.setTexture3D(et,0),Wt=K.TEXTURE_3D):et.isDataArrayTexture||et.isCompressedArrayTexture?(O.setTexture2DArray(et,0),Wt=K.TEXTURE_2D_ARRAY):(O.setTexture2D(et,0),Wt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,et.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,et.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,et.unpackAlignment);const un=K.getParameter(K.UNPACK_ROW_LENGTH),le=K.getParameter(K.UNPACK_IMAGE_HEIGHT),zn=K.getParameter(K.UNPACK_SKIP_PIXELS),_a=K.getParameter(K.UNPACK_SKIP_ROWS),Sn=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,Ie.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ie.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,qt),K.pixelStorei(K.UNPACK_SKIP_ROWS,ae),K.pixelStorei(K.UNPACK_SKIP_IMAGES,$t);const va=L.isDataArrayTexture||L.isData3DTexture,Ue=et.isDataArrayTexture||et.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const si=jt.get(L),mn=jt.get(et),wn=jt.get(si.__renderTarget),yi=jt.get(mn.__renderTarget);Ut.bindFramebuffer(K.READ_FRAMEBUFFER,wn.__webglFramebuffer),Ut.bindFramebuffer(K.DRAW_FRAMEBUFFER,yi.__webglFramebuffer);for(let ri=0;ri<zt;ri++)va&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,jt.get(L).__webglTexture,nt,$t+ri),L.isDepthTexture?(Ue&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,jt.get(et).__webglTexture,nt,Ne+ri),K.blitFramebuffer(qt,ae,Tt,Ot,Vt,Te,Tt,Ot,K.DEPTH_BUFFER_BIT,K.NEAREST)):Ue?K.copyTexSubImage3D(Wt,nt,Vt,Te,Ne+ri,qt,ae,Tt,Ot):K.copyTexSubImage2D(Wt,nt,Vt,Te,Ne+ri,qt,ae,Tt,Ot);Ut.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Ue?L.isDataTexture||L.isData3DTexture?K.texSubImage3D(Wt,nt,Vt,Te,Ne,Tt,Ot,zt,An,Ee,Ie.data):et.isCompressedArrayTexture?K.compressedTexSubImage3D(Wt,nt,Vt,Te,Ne,Tt,Ot,zt,An,Ie.data):K.texSubImage3D(Wt,nt,Vt,Te,Ne,Tt,Ot,zt,An,Ee,Ie):L.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,nt,Vt,Te,Tt,Ot,An,Ee,Ie.data):L.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,nt,Vt,Te,Ie.width,Ie.height,An,Ie.data):K.texSubImage2D(K.TEXTURE_2D,nt,Vt,Te,Tt,Ot,An,Ee,Ie);K.pixelStorei(K.UNPACK_ROW_LENGTH,un),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,le),K.pixelStorei(K.UNPACK_SKIP_PIXELS,zn),K.pixelStorei(K.UNPACK_SKIP_ROWS,_a),K.pixelStorei(K.UNPACK_SKIP_IMAGES,Sn),nt===0&&et.generateMipmaps&&K.generateMipmap(Wt),Ut.unbindTexture()},this.copyTextureToTexture3D=function(L,et,ft=null,ct=null,nt=0){return L.isTexture!==!0&&(Po("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ft=arguments[0]||null,ct=arguments[1]||null,L=arguments[2],et=arguments[3],nt=arguments[4]||0),Po('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,et,ft,ct,nt)},this.initRenderTarget=function(L){jt.get(L).__webglFramebuffer===void 0&&O.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?O.setTextureCube(L,0):L.isData3DTexture?O.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?O.setTexture2DArray(L,0):O.setTexture2D(L,0),Ut.unbindTexture()},this.resetState=function(){P=0,I=0,X=null,Ut.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return da}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),i.unpackColorSpace=we._getUnpackColorSpace()}}class Nd{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(t),this.density=i}clone(){return new Nd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class PT extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}class gv extends Or{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Oc=new $,zc=new $,R_=new Ye,zo=new Cd,Mc=new Fc,Dh=new $,C_=new $;class IT extends hn{constructor(t=new On,i=new gv){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=i,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[0];for(let l=1,c=i.count;l<c;l++)Oc.fromBufferAttribute(i,l-1),zc.fromBufferAttribute(i,l),s[l]=s[l-1],s[l]+=Oc.distanceTo(zc);t.setAttribute("lineDistance",new Xe(s,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,i){const s=this.geometry,l=this.matrixWorld,c=t.params.Line.threshold,h=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),Mc.copy(s.boundingSphere),Mc.applyMatrix4(l),Mc.radius+=c,t.ray.intersectsSphere(Mc)===!1)return;R_.copy(l).invert(),zo.copy(t.ray).applyMatrix4(R_);const d=c/((this.scale.x+this.scale.y+this.scale.z)/3),p=d*d,m=this.isLineSegments?2:1,v=s.index,y=s.attributes.position;if(v!==null){const x=Math.max(0,h.start),E=Math.min(v.count,h.start+h.count);for(let T=x,M=E-1;T<M;T+=m){const g=v.getX(T),R=v.getX(T+1),D=Ec(this,t,zo,p,g,R);D&&i.push(D)}if(this.isLineLoop){const T=v.getX(E-1),M=v.getX(x),g=Ec(this,t,zo,p,T,M);g&&i.push(g)}}else{const x=Math.max(0,h.start),E=Math.min(y.count,h.start+h.count);for(let T=x,M=E-1;T<M;T+=m){const g=Ec(this,t,zo,p,T,T+1);g&&i.push(g)}if(this.isLineLoop){const T=Ec(this,t,zo,p,E-1,x);T&&i.push(T)}}}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}}function Ec(o,t,i,s,l,c){const h=o.geometry.attributes.position;if(Oc.fromBufferAttribute(h,l),zc.fromBufferAttribute(h,c),i.distanceSqToSegment(Oc,zc,Dh,C_)>s)return;Dh.applyMatrix4(o.matrixWorld);const p=t.ray.origin.distanceTo(Dh);if(!(p<t.near||p>t.far))return{distance:p,point:C_.clone().applyMatrix4(o.matrixWorld),index:l,face:null,faceIndex:null,barycoord:null,object:o}}const D_=new $,U_=new $;class BT extends IT{constructor(t,i){super(t,i),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const i=t.attributes.position,s=[];for(let l=0,c=i.count;l<c;l+=2)D_.fromBufferAttribute(i,l),U_.fromBufferAttribute(i,l+1),s[l]=l===0?0:s[l-1],s[l+1]=s[l]+D_.distanceTo(U_);t.setAttribute("lineDistance",new Xe(s,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class vn extends On{constructor(t=1,i=1,s=1,l=32,c=1,h=!1,d=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:c,openEnded:h,thetaStart:d,thetaLength:p};const m=this;l=Math.floor(l),c=Math.floor(c);const v=[],_=[],y=[],x=[];let E=0;const T=[],M=s/2;let g=0;R(),h===!1&&(t>0&&D(!0),i>0&&D(!1)),this.setIndex(v),this.setAttribute("position",new Xe(_,3)),this.setAttribute("normal",new Xe(y,3)),this.setAttribute("uv",new Xe(x,2));function R(){const w=new $,V=new $;let P=0;const I=(i-t)/s;for(let X=0;X<=c;X++){const C=[],b=X/c,N=b*(i-t)+t;for(let H=0;H<=l;H++){const G=H/l,j=G*p+d,J=Math.sin(j),z=Math.cos(j);V.x=N*J,V.y=-b*s+M,V.z=N*z,_.push(V.x,V.y,V.z),w.set(J,I,z).normalize(),y.push(w.x,w.y,w.z),x.push(G,1-b),C.push(E++)}T.push(C)}for(let X=0;X<l;X++)for(let C=0;C<c;C++){const b=T[C][X],N=T[C+1][X],H=T[C+1][X+1],G=T[C][X+1];(t>0||C!==0)&&(v.push(b,N,G),P+=3),(i>0||C!==c-1)&&(v.push(N,H,G),P+=3)}m.addGroup(g,P,0),g+=P}function D(w){const V=E,P=new Me,I=new $;let X=0;const C=w===!0?t:i,b=w===!0?1:-1;for(let H=1;H<=l;H++)_.push(0,M*b,0),y.push(0,b,0),x.push(.5,.5),E++;const N=E;for(let H=0;H<=l;H++){const j=H/l*p+d,J=Math.cos(j),z=Math.sin(j);I.x=C*z,I.y=M*b,I.z=C*J,_.push(I.x,I.y,I.z),y.push(0,b,0),P.x=J*.5+.5,P.y=z*.5*b+.5,x.push(P.x,P.y),E++}for(let H=0;H<l;H++){const G=V+H,j=N+H;w===!0?v.push(j,j+1,G):v.push(j+1,j,G),X+=3}m.addGroup(g,X,w===!0?1:2),g+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Un extends vn{constructor(t=1,i=1,s=32,l=1,c=!1,h=0,d=Math.PI*2){super(0,t,i,s,l,c,h,d),this.type="ConeGeometry",this.parameters={radius:t,height:i,radialSegments:s,heightSegments:l,openEnded:c,thetaStart:h,thetaLength:d}}static fromJSON(t){return new Un(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Od extends On{constructor(t=[],i=[],s=1,l=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:s,detail:l};const c=[],h=[];d(l),m(s),v(),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(c.slice(),3)),this.setAttribute("uv",new Xe(h,2)),l===0?this.computeVertexNormals():this.normalizeNormals();function d(R){const D=new $,w=new $,V=new $;for(let P=0;P<i.length;P+=3)x(i[P+0],D),x(i[P+1],w),x(i[P+2],V),p(D,w,V,R)}function p(R,D,w,V){const P=V+1,I=[];for(let X=0;X<=P;X++){I[X]=[];const C=R.clone().lerp(w,X/P),b=D.clone().lerp(w,X/P),N=P-X;for(let H=0;H<=N;H++)H===0&&X===P?I[X][H]=C:I[X][H]=C.clone().lerp(b,H/N)}for(let X=0;X<P;X++)for(let C=0;C<2*(P-X)-1;C++){const b=Math.floor(C/2);C%2===0?(y(I[X][b+1]),y(I[X+1][b]),y(I[X][b])):(y(I[X][b+1]),y(I[X+1][b+1]),y(I[X+1][b]))}}function m(R){const D=new $;for(let w=0;w<c.length;w+=3)D.x=c[w+0],D.y=c[w+1],D.z=c[w+2],D.normalize().multiplyScalar(R),c[w+0]=D.x,c[w+1]=D.y,c[w+2]=D.z}function v(){const R=new $;for(let D=0;D<c.length;D+=3){R.x=c[D+0],R.y=c[D+1],R.z=c[D+2];const w=M(R)/2/Math.PI+.5,V=g(R)/Math.PI+.5;h.push(w,1-V)}E(),_()}function _(){for(let R=0;R<h.length;R+=6){const D=h[R+0],w=h[R+2],V=h[R+4],P=Math.max(D,w,V),I=Math.min(D,w,V);P>.9&&I<.1&&(D<.2&&(h[R+0]+=1),w<.2&&(h[R+2]+=1),V<.2&&(h[R+4]+=1))}}function y(R){c.push(R.x,R.y,R.z)}function x(R,D){const w=R*3;D.x=t[w+0],D.y=t[w+1],D.z=t[w+2]}function E(){const R=new $,D=new $,w=new $,V=new $,P=new Me,I=new Me,X=new Me;for(let C=0,b=0;C<c.length;C+=9,b+=6){R.set(c[C+0],c[C+1],c[C+2]),D.set(c[C+3],c[C+4],c[C+5]),w.set(c[C+6],c[C+7],c[C+8]),P.set(h[b+0],h[b+1]),I.set(h[b+2],h[b+3]),X.set(h[b+4],h[b+5]),V.copy(R).add(D).add(w).divideScalar(3);const N=M(V);T(P,b+0,R,N),T(I,b+2,D,N),T(X,b+4,w,N)}}function T(R,D,w,V){V<0&&R.x===1&&(h[D]=R.x-1),w.x===0&&w.z===0&&(h[D]=V/2/Math.PI+.5)}function M(R){return Math.atan2(R.z,-R.x)}function g(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Od(t.vertices,t.indices,t.radius,t.details)}}class kn extends Od{constructor(t=1,i=0){const s=(1+Math.sqrt(5))/2,l=1/s,c=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-l,-s,0,-l,s,0,l,-s,0,l,s,-l,-s,0,-l,s,0,l,-s,0,l,s,0,-s,0,-l,s,0,-l,-s,0,l,s,0,l],h=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(c,h,t,i),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new kn(t.radius,t.detail)}}class zd extends On{constructor(t=.5,i=1,s=32,l=1,c=0,h=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:i,thetaSegments:s,phiSegments:l,thetaStart:c,thetaLength:h},s=Math.max(3,s),l=Math.max(1,l);const d=[],p=[],m=[],v=[];let _=t;const y=(i-t)/l,x=new $,E=new Me;for(let T=0;T<=l;T++){for(let M=0;M<=s;M++){const g=c+M/s*h;x.x=_*Math.cos(g),x.y=_*Math.sin(g),p.push(x.x,x.y,x.z),m.push(0,0,1),E.x=(x.x/i+1)/2,E.y=(x.y/i+1)/2,v.push(E.x,E.y)}_+=y}for(let T=0;T<l;T++){const M=T*(s+1);for(let g=0;g<s;g++){const R=g+M,D=R,w=R+s+1,V=R+s+2,P=R+1;d.push(D,w,P),d.push(w,V,P)}}this.setIndex(d),this.setAttribute("position",new Xe(p,3)),this.setAttribute("normal",new Xe(m,3)),this.setAttribute("uv",new Xe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zd(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Pc extends On{constructor(t=1,i=32,s=16,l=0,c=Math.PI*2,h=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:s,phiStart:l,phiLength:c,thetaStart:h,thetaLength:d},i=Math.max(3,Math.floor(i)),s=Math.max(2,Math.floor(s));const p=Math.min(h+d,Math.PI);let m=0;const v=[],_=new $,y=new $,x=[],E=[],T=[],M=[];for(let g=0;g<=s;g++){const R=[],D=g/s;let w=0;g===0&&h===0?w=.5/i:g===s&&p===Math.PI&&(w=-.5/i);for(let V=0;V<=i;V++){const P=V/i;_.x=-t*Math.cos(l+P*c)*Math.sin(h+D*d),_.y=t*Math.cos(h+D*d),_.z=t*Math.sin(l+P*c)*Math.sin(h+D*d),E.push(_.x,_.y,_.z),y.copy(_).normalize(),T.push(y.x,y.y,y.z),M.push(P+w,1-D),R.push(m++)}v.push(R)}for(let g=0;g<s;g++)for(let R=0;R<i;R++){const D=v[g][R+1],w=v[g][R],V=v[g+1][R],P=v[g+1][R+1];(g!==0||h>0)&&x.push(D,w,P),(g!==s-1||p<Math.PI)&&x.push(w,V,P)}this.setIndex(x),this.setAttribute("position",new Xe(E,3)),this.setAttribute("normal",new Xe(T,3)),this.setAttribute("uv",new Xe(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pd extends On{constructor(t=1,i=.4,s=12,l=48,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:c},s=Math.floor(s),l=Math.floor(l);const h=[],d=[],p=[],m=[],v=new $,_=new $,y=new $;for(let x=0;x<=s;x++)for(let E=0;E<=l;E++){const T=E/l*c,M=x/s*Math.PI*2;_.x=(t+i*Math.cos(M))*Math.cos(T),_.y=(t+i*Math.cos(M))*Math.sin(T),_.z=i*Math.sin(M),d.push(_.x,_.y,_.z),v.x=t*Math.cos(T),v.y=t*Math.sin(T),y.subVectors(_,v).normalize(),p.push(y.x,y.y,y.z),m.push(E/l),m.push(x/s)}for(let x=1;x<=s;x++)for(let E=1;E<=l;E++){const T=(l+1)*x+E-1,M=(l+1)*(x-1)+E-1,g=(l+1)*(x-1)+E,R=(l+1)*x+E;h.push(T,M,R),h.push(M,g,R)}this.setIndex(h),this.setAttribute("position",new Xe(d,3)),this.setAttribute("normal",new Xe(p,3)),this.setAttribute("uv",new Xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pd(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Fo extends Or{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=J_,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Id extends hn{constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=i}dispose(){}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}const Uh=new Ye,L_=new $,N_=new $;class _v{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ud,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera,s=this.matrix;L_.setFromMatrixPosition(t.matrixWorld),i.position.copy(L_),N_.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(N_),i.updateMatrixWorld(),Uh.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uh),s.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),s.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class FT extends _v{constructor(){super(new ii(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const i=this.camera,s=Uc*2*t.angle*this.focus,l=this.mapSize.width/this.mapSize.height,c=t.distance||i.far;(s!==i.fov||l!==i.aspect||c!==i.far)&&(i.fov=s,i.aspect=l,i.far=c,i.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class HT extends Id{constructor(t,i,s=0,l=Math.PI/3,c=0,h=2){super(t,i),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.distance=s,this.angle=l,this.penumbra=c,this.decay=h,this.map=null,this.shadow=new FT}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class GT extends _v{constructor(){super(new uv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class VT extends Id{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new GT}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class kT extends Id{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}class XT{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=O_(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=O_();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function O_(){return performance.now()}const z_=new Ye;class qT{constructor(t,i,s=0,l=1/0){this.ray=new Cd(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new Dd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return z_.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(z_),this}intersectObject(t,i=!0,s=[]){return xd(t,this,s,i),s.sort(P_),s}intersectObjects(t,i=!0,s=[]){for(let l=0,c=t.length;l<c;l++)xd(t[l],this,s,i);return s.sort(P_),s}}function P_(o,t){return o.distance-t.distance}function xd(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)xd(c[h],t,i,!0)}}class WT extends BT{constructor(t=10,i=10,s=4473924,l=8947848){s=new Se(s),l=new Se(l);const c=i/2,h=t/i,d=t/2,p=[],m=[];for(let y=0,x=0,E=-d;y<=i;y++,E+=h){p.push(-d,0,E,d,0,E),p.push(E,0,-d,E,0,d);const T=y===c?s:l;T.toArray(m,x),x+=3,T.toArray(m,x),x+=3,T.toArray(m,x),x+=3,T.toArray(m,x),x+=3}const v=new On;v.setAttribute("position",new Xe(p,3)),v.setAttribute("color",new Xe(m,3));const _=new gv({vertexColors:!0,toneMapped:!1});super(v,_),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sd);const Bo={aardvark:{arch:"quadruped",ears:"tall",snout:"long",tail:"thick",scale:.95},albatross:{arch:"bird",wings:"wide",beak:"long",scale:1.1},alligator:{arch:"quadruped",bodyScale:[1.6,.45,.95],legScale:.45,snout:"long",tail:"thick",scale:1.05},alpaca:{arch:"quadruped",neckScale:1.8,ears:"pointed",tail:"short",scale:1.05},anaconda:{arch:"serpent",scale:1.15},angelfish:{arch:"aquatic",bodyScale:[.7,1.3,.35],fins:"tall",scale:.9},ant:{arch:"quadruped",bodyScale:[1.1,.6,.65],legScale:.65,ears:"none",scale:.72},antelope:{arch:"quadruped",horns:"curved",neckScale:1.3,legScale:1.25,scale:1.05},ape:{arch:"biped",scale:1.05},armadillo:{arch:"quadruped",shell:"domed",ears:"pointed",snout:"pointed",legScale:.55,scale:.85},baboon:{arch:"quadruped",snout:"medium",tail:"curved",scale:.95},badger:{arch:"quadruped",bodyScale:[1.2,.75,.9],legScale:.55,snout:"pointed",scale:.88},bat:{arch:"bird",wings:"wide",ears:"tall",beak:"short",scale:.82},bear:{arch:"quadruped",bodyScale:[1.3,1.1,1.15],ears:"round",tail:"short",scale:1.2},beaver:{arch:"quadruped",bodyScale:[1.15,.85,.95],tail:"flat",ears:"round",scale:.9},bee:{arch:"bird",bodyScale:[.85,.75,.75],wings:"short",beak:"none",scale:.72},beetle:{arch:"turtle",bodyScale:[1,.65,.85],scale:.75},bison:{arch:"quadruped",bodyScale:[1.4,1.15,1.15],hump:!0,horns:"short",mane:!0,scale:1.22},boar:{arch:"quadruped",bodyScale:[1.2,.9,.95],tusks:!0,snout:"flat",scale:1},bobcat:{arch:"quadruped",ears:"tufted",tail:"short",scale:.92},buffalo:{arch:"quadruped",bodyScale:[1.35,1.1,1.1],horns:"wide",scale:1.2},bull:{arch:"quadruped",bodyScale:[1.35,1.05,1.05],horns:"wide",scale:1.15},butterfly:{arch:"bird",bodyScale:[.7,.45,.45],wings:"wide",beak:"none",scale:.82},camel:{arch:"quadruped",neckScale:1.7,legScale:1.3,hump:!0,scale:1.18},capybara:{arch:"quadruped",bodyScale:[1.25,.9,.95],ears:"round",tail:"none",scale:.95},caribou:{arch:"quadruped",antlers:!0,legScale:1.2,scale:1.12},cat:{arch:"quadruped",ears:"pointed",tail:"long",scale:.85},caterpillar:{arch:"serpent",scale:.85},cheetah:{arch:"quadruped",bodyScale:[1.3,.75,.75],legScale:1.2,tail:"long",ears:"round",scale:1.02},chicken:{arch:"bird",wings:"short",crest:!0,scale:.82},chimpanzee:{arch:"biped",ears:"round",scale:.98},chinchilla:{arch:"quadruped",ears:"tall",tail:"bushy",scale:.76},chipmunk:{arch:"quadruped",ears:"round",tail:"bushy",scale:.74},cobra:{arch:"serpent",hood:!0,scale:1},cockatoo:{arch:"bird",crest:!0,beak:"hooked",scale:.88},cougar:{arch:"quadruped",bodyScale:[1.3,.82,.82],tail:"long",ears:"round",scale:1.05},cow:{arch:"quadruped",bodyScale:[1.35,1.05,1.05],horns:"short",tail:"long",scale:1.12},coyote:{arch:"quadruped",ears:"pointed",snout:"pointed",tail:"bushy",scale:.95},crab:{arch:"turtle",bodyScale:[1.1,.45,1.25],claws:!0,scale:.85},crane:{arch:"bird",neckScale:1.8,legScale:1.7,beak:"long",scale:1.05},crocodile:{arch:"quadruped",bodyScale:[1.65,.45,.95],legScale:.45,snout:"long",tail:"thick",scale:1.08},crow:{arch:"bird",beak:"medium",scale:.84},deer:{arch:"quadruped",antlers:!0,legScale:1.25,tail:"short",scale:1.05},dingo:{arch:"quadruped",ears:"pointed",snout:"pointed",tail:"bushy",scale:.95},dog:{arch:"quadruped",ears:"floppy",snout:"medium",tail:"curved",scale:.92},dolphin:{arch:"aquatic",snout:"long",dorsal:!0,scale:1.08},donkey:{arch:"quadruped",ears:"tall",tail:"long",scale:1.02},dove:{arch:"bird",wings:"medium",scale:.82},dragonfly:{arch:"bird",bodyScale:[1.3,.45,.45],wings:"wide",beak:"none",scale:.82},duck:{arch:"bird",beak:"flat",neckScale:1.2,scale:.85},eagle:{arch:"bird",wings:"wide",beak:"hooked",scale:1.08},eel:{arch:"serpent",scale:1},elephant:{arch:"quadruped",bodyScale:[1.45,1.25,1.2],trunk:!0,ears:"flat",tusks:!0,scale:1.3},elk:{arch:"quadruped",antlers:!0,neckScale:1.3,legScale:1.25,scale:1.15},emu:{arch:"bird",neckScale:1.9,legScale:1.75,wings:"short",scale:1.08},falcon:{arch:"bird",wings:"wide",beak:"hooked",scale:.96},ferret:{arch:"quadruped",bodyScale:[1.45,.55,.65],legScale:.5,tail:"long",scale:.8},finch:{arch:"bird",scale:.74},flamingo:{arch:"bird",neckScale:2.1,legScale:1.9,beak:"hooked",scale:1.05},fox:{arch:"quadruped",ears:"pointed",snout:"pointed",tail:"bushy",scale:.9},frog:{arch:"quadruped",bodyScale:[.95,.7,1],legScale:.65,ears:"none",tail:"none",scale:.78},gazelle:{arch:"quadruped",horns:"curved",legScale:1.35,neckScale:1.3,scale:1},gecko:{arch:"quadruped",bodyScale:[1.35,.45,.75],legScale:.45,tail:"long",ears:"none",scale:.8},gerbil:{arch:"quadruped",ears:"round",tail:"long",scale:.72},giraffe:{arch:"quadruped",neckScale:2.8,legScale:1.65,horns:"short",scale:1.22},goat:{arch:"quadruped",horns:"curved",ears:"pointed",tail:"short",scale:.95},goose:{arch:"bird",neckScale:1.5,beak:"flat",scale:.95},gopher:{arch:"quadruped",bodyScale:[1.1,.8,.85],ears:"round",legScale:.55,scale:.8},gorilla:{arch:"biped",bodyScale:[1.3,1.2,1.2],scale:1.2},grasshopper:{arch:"quadruped",bodyScale:[1.25,.6,.65],legScale:.9,ears:"none",scale:.76},grizzly:{arch:"quadruped",bodyScale:[1.35,1.15,1.15],ears:"round",tail:"short",scale:1.22},guineapig:{arch:"quadruped",bodyScale:[1.1,.8,.9],ears:"round",tail:"none",scale:.75},hamster:{arch:"quadruped",bodyScale:[1,.85,.9],ears:"round",tail:"short",scale:.72},hare:{arch:"quadruped",ears:"tall",legScale:1.05,tail:"short",scale:.86},hawk:{arch:"bird",wings:"wide",beak:"hooked",scale:.98},hedgehog:{arch:"quadruped",shell:"spiky",snout:"pointed",legScale:.45,scale:.78},heron:{arch:"bird",neckScale:1.85,legScale:1.7,beak:"long",scale:1.02},hippo:{arch:"quadruped",bodyScale:[1.45,1.15,1.25],legScale:.7,ears:"round",snout:"wide",scale:1.22},hippopotamus:{arch:"quadruped",bodyScale:[1.45,1.15,1.25],legScale:.7,ears:"round",snout:"wide",scale:1.22},horse:{arch:"quadruped",neckScale:1.45,legScale:1.3,mane:!0,tail:"long",scale:1.15},hummingbird:{arch:"bird",beak:"long",wings:"short",scale:.74},hyena:{arch:"quadruped",ears:"round",snout:"medium",tail:"bushy",scale:.98},ibex:{arch:"quadruped",horns:"curved",scale:1.02},ibis:{arch:"bird",neckScale:1.5,beak:"long",legScale:1.4,scale:.92},iguana:{arch:"quadruped",bodyScale:[1.4,.5,.8],legScale:.5,tail:"long",crest:!0,scale:.92},impala:{arch:"quadruped",horns:"curved",legScale:1.3,scale:1.02},jackal:{arch:"quadruped",ears:"pointed",snout:"pointed",tail:"bushy",scale:.94},jaguar:{arch:"quadruped",bodyScale:[1.28,.9,.92],tail:"long",ears:"round",scale:1.05},jellyfish:{arch:"aquatic",bodyScale:[.95,1.1,.95],tentacles:!0,scale:.95},kangaroo:{arch:"biped",ears:"tall",tail:"thick",scale:1.08},kingfisher:{arch:"bird",beak:"long",crest:!0,scale:.8},koala:{arch:"biped",ears:"round",scale:.88},komodo:{arch:"quadruped",bodyScale:[1.55,.55,.95],legScale:.55,tail:"thick",scale:1.05},kudu:{arch:"quadruped",horns:"curved",legScale:1.3,scale:1.08},lemur:{arch:"biped",tail:"long",ears:"round",scale:.88},leopard:{arch:"quadruped",bodyScale:[1.28,.85,.88],tail:"long",ears:"round",scale:1.04},lion:{arch:"quadruped",mane:!0,tail:"long",ears:"round",scale:1.15},lizard:{arch:"quadruped",bodyScale:[1.4,.45,.75],legScale:.45,tail:"long",ears:"none",scale:.82},llama:{arch:"quadruped",neckScale:1.9,ears:"tall",tail:"short",scale:1.1},lobster:{arch:"turtle",bodyScale:[1.4,.55,.75],claws:!0,scale:.9},lynx:{arch:"quadruped",ears:"tufted",tail:"short",scale:.95},macaw:{arch:"bird",beak:"hooked",tail:"long",scale:.92},manatee:{arch:"aquatic",bodyScale:[1.35,1,1],scale:1.1},mandrill:{arch:"quadruped",snout:"long",scale:.98},marmot:{arch:"quadruped",bodyScale:[1.15,.85,.9],ears:"round",tail:"bushy",scale:.86},meerkat:{arch:"biped",tail:"long",scale:.8},mink:{arch:"quadruped",bodyScale:[1.4,.55,.65],legScale:.5,tail:"long",scale:.8},mole:{arch:"quadruped",bodyScale:[1.1,.8,.9],legScale:.4,snout:"pointed",ears:"none",scale:.76},mongoose:{arch:"quadruped",bodyScale:[1.35,.6,.7],tail:"long",scale:.84},monkey:{arch:"biped",tail:"long",ears:"round",scale:.92},moose:{arch:"quadruped",antlers:!0,bodyScale:[1.35,1.15,1.1],legScale:1.4,scale:1.25},mouse:{arch:"quadruped",ears:"round",tail:"long",snout:"pointed",scale:.72},mule:{arch:"quadruped",ears:"tall",mane:!0,tail:"long",scale:1.08},narwhal:{arch:"aquatic",horn:"spiral",scale:1.12},newt:{arch:"quadruped",bodyScale:[1.4,.45,.7],legScale:.45,tail:"long",ears:"none",scale:.78},nightingale:{arch:"bird",scale:.76},ocelot:{arch:"quadruped",ears:"round",tail:"long",scale:.94},octopus:{arch:"aquatic",bodyScale:[.95,1.1,.95],tentacles:!0,scale:1.02},opossum:{arch:"quadruped",snout:"pointed",tail:"long",ears:"round",scale:.85},orangutan:{arch:"biped",bodyScale:[1.25,1.15,1.1],scale:1.1},orca:{arch:"aquatic",bodyScale:[1.4,1,1],dorsal:!0,scale:1.2},ostrich:{arch:"bird",neckScale:2.2,legScale:1.9,wings:"short",scale:1.15},otter:{arch:"quadruped",bodyScale:[1.4,.65,.75],legScale:.5,tail:"thick",ears:"round",scale:.9},owl:{arch:"bird",bodyScale:[.95,1.15,.95],ears:"tufted",beak:"hooked",scale:.92},ox:{arch:"quadruped",bodyScale:[1.4,1.1,1.1],horns:"wide",scale:1.18},panda:{arch:"quadruped",bodyScale:[1.28,1.1,1.12],ears:"round",tail:"short",scale:1.12},panther:{arch:"quadruped",bodyScale:[1.3,.85,.85],tail:"long",ears:"round",scale:1.05},parrot:{arch:"bird",beak:"hooked",tail:"long",scale:.88},peacock:{arch:"bird",tail:"fan",crest:!0,neckScale:1.4,scale:1.02},pelican:{arch:"bird",beak:"long",wings:"wide",scale:1.02},penguin:{arch:"biped",bodyScale:[.85,1.05,.85],beak:"short",wings:"short",scale:.9},pheasant:{arch:"bird",tail:"long",scale:.92},pig:{arch:"quadruped",bodyScale:[1.2,.95,1],snout:"flat",ears:"floppy",tail:"short",scale:.95},pigeon:{arch:"bird",scale:.8},platypus:{arch:"quadruped",bodyScale:[1.3,.6,.85],beak:"flat",tail:"flat",legScale:.45,scale:.86},polarbear:{arch:"quadruped",bodyScale:[1.35,1.15,1.15],ears:"round",tail:"short",scale:1.22},pony:{arch:"quadruped",neckScale:1.3,mane:!0,tail:"long",scale:.98},porcupine:{arch:"quadruped",shell:"spiky",legScale:.55,scale:.9},porpoise:{arch:"aquatic",dorsal:!0,scale:1.02},puffin:{arch:"bird",beak:"medium",scale:.84},puma:{arch:"quadruped",bodyScale:[1.3,.85,.85],tail:"long",ears:"round",scale:1.04},python:{arch:"serpent",scale:1.1},quail:{arch:"bird",crest:!0,scale:.78},quokka:{arch:"biped",ears:"round",tail:"short",scale:.82},rabbit:{arch:"quadruped",ears:"tall",tail:"short",scale:.84},raccoon:{arch:"quadruped",ears:"pointed",tail:"bushy",scale:.88},ram:{arch:"quadruped",horns:"curved",scale:1.04},rat:{arch:"quadruped",ears:"round",snout:"pointed",tail:"long",scale:.78},rattlesnake:{arch:"serpent",scale:1.02},raven:{arch:"bird",beak:"medium",wings:"wide",scale:.9},reindeer:{arch:"quadruped",antlers:!0,legScale:1.2,scale:1.12},rhino:{arch:"quadruped",bodyScale:[1.45,1.15,1.2],horn:"nose",scale:1.25},rhinoceros:{arch:"quadruped",bodyScale:[1.45,1.15,1.2],horn:"nose",scale:1.25},robin:{arch:"bird",scale:.76},rooster:{arch:"bird",crest:!0,tail:"fan",scale:.88},salamander:{arch:"quadruped",bodyScale:[1.45,.45,.75],legScale:.45,tail:"long",ears:"none",scale:.82},salmon:{arch:"aquatic",scale:.92},scorpion:{arch:"turtle",claws:!0,tail:"curved",scale:.88},seagull:{arch:"bird",wings:"wide",scale:.88},seahorse:{arch:"biped",snout:"long",tail:"curved",scale:.84},seal:{arch:"aquatic",bodyScale:[1.3,.85,.9],scale:1},shark:{arch:"aquatic",bodyScale:[1.45,.85,.85],dorsal:!0,scale:1.15},sheep:{arch:"quadruped",bodyScale:[1.2,1.05,1.1],ears:"floppy",tail:"short",scale:.98},shrew:{arch:"quadruped",snout:"long",ears:"round",tail:"long",scale:.72},skunk:{arch:"quadruped",tail:"bushy",ears:"round",scale:.84},sloth:{arch:"biped",scale:.94},snail:{arch:"turtle",shell:"domed",scale:.78},snake:{arch:"serpent",scale:1.02},sparrow:{arch:"bird",scale:.74},spider:{arch:"turtle",bodyScale:[.8,.65,.8],scale:.82},squid:{arch:"aquatic",bodyScale:[1.35,.7,.7],tentacles:!0,scale:1},squirrel:{arch:"quadruped",ears:"pointed",tail:"bushy",scale:.78},starfish:{arch:"turtle",bodyScale:[1.2,.25,1.2],scale:.84},stingray:{arch:"aquatic",bodyScale:[1.1,.25,1.45],scale:1.04},stork:{arch:"bird",neckScale:1.8,legScale:1.7,beak:"long",scale:1.02},swan:{arch:"bird",neckScale:2,wings:"wide",beak:"flat",scale:1.02},tapir:{arch:"quadruped",bodyScale:[1.25,.95,.95],snout:"long",ears:"round",scale:1.02},tiger:{arch:"quadruped",bodyScale:[1.35,.95,.95],tail:"long",ears:"round",scale:1.12},toad:{arch:"quadruped",bodyScale:[1,.78,1.05],legScale:.55,ears:"none",tail:"none",scale:.82},tortoise:{arch:"turtle",shell:"domed",scale:.96},toucan:{arch:"bird",beak:"long",scale:.9},trout:{arch:"aquatic",scale:.88},turkey:{arch:"bird",tail:"fan",bodyScale:[1.15,1.1,1.1],scale:.98},turtle:{arch:"turtle",shell:"domed",scale:.92},urchin:{arch:"turtle",shell:"spiky",scale:.8},urial:{arch:"quadruped",horns:"curved",scale:1},viper:{arch:"serpent",scale:1},vulture:{arch:"bird",wings:"wide",neckScale:1.35,beak:"hooked",scale:1.04},wallaby:{arch:"biped",ears:"tall",tail:"thick",scale:.92},walrus:{arch:"aquatic",bodyScale:[1.35,1.05,1.05],tusks:!0,scale:1.15},warthog:{arch:"quadruped",tusks:!0,mane:!0,snout:"flat",scale:.98},wasp:{arch:"bird",bodyScale:[1.05,.55,.55],wings:"short",beak:"none",scale:.74},weasel:{arch:"quadruped",bodyScale:[1.45,.5,.6],legScale:.45,tail:"long",scale:.78},whale:{arch:"aquatic",bodyScale:[1.65,1.15,1.15],scale:1.32},wolf:{arch:"quadruped",ears:"pointed",snout:"pointed",tail:"bushy",scale:1.02},wolverine:{arch:"quadruped",bodyScale:[1.2,.85,.95],tail:"bushy",scale:.94},wombat:{arch:"quadruped",bodyScale:[1.2,.9,1],legScale:.55,ears:"round",tail:"none",scale:.9},woodpecker:{arch:"bird",beak:"long",crest:!0,scale:.82},worm:{arch:"serpent",scale:.82},xerus:{arch:"quadruped",ears:"round",tail:"bushy",scale:.82},yak:{arch:"quadruped",bodyScale:[1.35,1.15,1.15],horns:"wide",mane:!0,scale:1.18},zebra:{arch:"quadruped",neckScale:1.45,legScale:1.25,mane:!0,tail:"long",scale:1.12}};function vv(o){const t=o.trim().toLowerCase().replace(/[^a-z]/g,"");if(!t)return null;if(Bo[t])return{name:t,traits:Bo[t]};if(t.endsWith("s")&&Bo[t.slice(0,-1)]){const i=t.slice(0,-1);return{name:i,traits:Bo[i]}}return null}Object.keys(Bo).length;function ni(o=.2,t=.94,i=14410476){return new Fo({color:i,metalness:t,roughness:o})}function YT(){const o=new ai,t=.088,i=ni(.18,.94,14476270),s=ni(.12,.97,15922940),l=new At(new pe(8*t,12*t,4*t),s),c=new At(new pe(8*t,8*t,8*t),s),h=new At(new pe(4*t,12*t,4*t),i),d=new At(new pe(4*t,12*t,4*t),i),p=new At(new pe(4*t,12*t,4*t),i),m=new At(new pe(4*t,12*t,4*t),i);[l,c,h,d,p,m].forEach(H=>{H.castShadow=!0,o.add(H)}),c.userData={part:"head"},l.userData={part:"torso"},h.userData={part:"leftArm"},d.userData={part:"rightArm"},p.userData={part:"leftLeg"},m.userData={part:"rightLeg"},o.rotation.y=-.65;const v=[[-2*t,12*t,0],[2*t,12*t,0],[-4*t,24*t,0],[4*t,24*t,0],[0,32*t,0],[-6*t,12*t,0],[6*t,12*t,0],[-2*t,0,0],[2*t,0,0]],_=v.map(([H,G,j],J)=>({pos:new $(H,G,j),prev:new $(H,G,j),radius:J===4?4*t:2*t})),y=(H,G)=>({a:H,b:G,len:_[H].pos.distanceTo(_[G].pos)}),x=[y(0,1),y(2,3),y(0,2),y(1,3),y(0,3),y(1,2),y(2,4),y(3,4),y(2,5),y(3,6),y(0,7),y(1,8)],E=17*t,T=new $,M=new $,g=new $,R=new $,D=new $,w=new Ye,V=new $(0,1,0),P=new $,I=v.map(()=>new $),X=v.map(()=>new $),C=(H,G,j)=>{const J=12*t,z=12*t;j[0].set(-2*t,12*t+G,0),j[1].set(2*t,12*t+G,0),j[2].set(-4*t,24*t+G,0),j[3].set(4*t,24*t+G,0),j[4].set(0,32*t+G,0);const F=-H*.85;j[5].set(-6*t,24*t+G-Math.cos(F)*z,Math.sin(F)*z),j[6].set(6*t,24*t+G-Math.cos(-F)*z,Math.sin(-F)*z),j[7].set(-2*t,12*t+G-Math.cos(H)*J,Math.sin(H)*J),j[8].set(2*t,12*t+G-Math.cos(-H)*J,Math.sin(-H)*J)},b=()=>{const H=(_[0].pos.x+_[1].pos.x)*.5,G=(_[0].pos.y+_[1].pos.y)*.5,j=(_[0].pos.z+_[1].pos.z)*.5,J=(_[2].pos.x+_[3].pos.x)*.5,z=(_[2].pos.y+_[3].pos.y)*.5,F=(_[2].pos.z+_[3].pos.z)*.5;l.position.set((H+J)*.5,(G+z)*.5,(j+F)*.5),g.subVectors(_[3].pos,_[2].pos).normalize(),R.set(J-H,z-G,F-j).normalize(),D.crossVectors(g,R).normalize(),g.crossVectors(R,D).normalize(),w.makeBasis(g,R,D),l.quaternion.setFromRotationMatrix(w),c.position.set((J+_[4].pos.x)*.5,(z+_[4].pos.y)*.5,(F+_[4].pos.z)*.5),P.set(_[4].pos.x-J,_[4].pos.y-z,_[4].pos.z-F).normalize(),c.quaternion.setFromUnitVectors(V,P);const k=(ut,pt,B,Q=0)=>{const ht=_[pt].pos,W=_[B].pos;ut.position.addVectors(ht,W).multiplyScalar(.5),Q!==0&&ut.position.addScaledVector(g,Q),P.subVectors(ht,W).normalize(),ut.quaternion.setFromUnitVectors(V,P)};k(h,2,5,-2*t),k(d,3,6,2*t),k(p,0,7,0),k(m,1,8,0)},N={active:!1,phase:"idle",startTime:0,lastTime:0};return{root:o,getFocusWorldPos:H=>l.getWorldPosition(H),triggerRagdoll:(H,G="torso",j=0)=>{N.active=!0,N.phase="physics",N.startTime=H,N.lastTime=H;const J=(j>=0?-1:1)*(.04+Math.random()*.03),z=()=>(Math.random()-.5)*.025,F=(k,ut,pt,B)=>{_[k].prev.x=_[k].pos.x-(ut+z()),_[k].prev.y=_[k].pos.y-(pt+z()*.5),_[k].prev.z=_[k].pos.z-(B+z())};_.forEach((k,ut)=>F(ut,J*.3,.02,-.04)),G==="head"?(F(4,J*1.6,.09,-.22),F(2,J*.8,.05,-.12),F(3,J*.8,.05,-.12)):G==="leftArm"?(F(5,-.18,.1,-.2),F(2,-.12,.06,-.15)):G==="rightArm"?(F(6,.18,.1,-.2),F(3,.12,.06,-.15)):G==="leftLeg"?(F(7,-.14,.16,-.24),F(0,-.06,.06,-.12)):G==="rightLeg"?(F(8,.14,.16,-.24),F(1,.06,.06,-.12)):(F(0,J,.07,-.17),F(1,J,.07,-.17),F(2,J,.08,-.18),F(3,J,.08,-.18))},setPose:(H,G)=>{const j=Math.sin(H*4.5+.65+G*.94)*.48,J=Math.abs(Math.cos(H*4.5+.65+G*.94))*.04;if(C(j,J,I),!N.active){for(let pt=0;pt<_.length;pt++)_[pt].pos.copy(I[pt]),_[pt].prev.copy(I[pt]);b();return}const z=G-N.startTime,F=Math.min(.025,Math.max(.008,G-N.lastTime));N.lastTime=G;const k=2.3,ut=.85;if(N.phase==="physics"){const pt=-14.5*F*F;for(let B=0;B<_.length;B++){const Q=_[B],ht=(Q.pos.x-Q.prev.x)*.985,W=(Q.pos.y-Q.prev.y)*.985,at=(Q.pos.z-Q.prev.z)*.985;Q.prev.copy(Q.pos),Q.pos.x+=ht,Q.pos.y+=W+pt,Q.pos.z+=at}for(let B=0;B<6;B++){for(let ht=0;ht<x.length;ht++){const{a:W,b:at,len:gt}=x[ht],vt=_[W].pos,Rt=_[at].pos;T.subVectors(Rt,vt);const bt=T.length()||1e-4,Xt=(bt-gt)/bt*.5;vt.addScaledVector(T,Xt),Rt.addScaledVector(T,-Xt)}M.addVectors(_[0].pos,_[1].pos).multiplyScalar(.5),T.subVectors(_[4].pos,M);const Q=T.length()||1e-4;Q<E&&_[4].pos.addScaledVector(T,(E-Q)/Q);for(let ht=0;ht<_.length;ht++){const W=_[ht];W.pos.y<W.radius&&(W.pos.y=W.radius,W.prev.x=W.pos.x-(W.pos.x-W.prev.x)*.82,W.prev.z=W.pos.z-(W.pos.z-W.prev.z)*.82)}}if(b(),z>=k){N.phase="return";for(let B=0;B<_.length;B++)X[B].copy(_[B].pos)}}else{const pt=(z-k)/ut;if(pt>=1){N.active=!1;return}const B=pt<.5?2*pt*pt:1-Math.pow(-2*pt+2,2)/2;for(let Q=0;Q<_.length;Q++)_[Q].pos.lerpVectors(X[Q],I[Q],B),_[Q].prev.copy(_[Q].pos);b()}}}}const I_={0:[1,1,1,1,1,1,0],1:[0,1,1,0,0,0,0],2:[1,1,0,1,1,0,1],3:[1,1,1,1,0,0,1],4:[0,1,1,0,0,1,1],5:[1,0,1,1,0,1,1],6:[1,0,1,1,1,1,1],7:[1,1,1,0,0,0,0],8:[1,1,1,1,1,1,1],9:[1,1,1,1,0,1,1],A:[1,1,1,0,1,1,1],B:[0,0,1,1,1,1,1],C:[1,0,0,1,1,1,0],D:[0,1,1,1,1,0,1],E:[1,0,0,1,1,1,1],F:[1,0,0,0,1,1,1]};function jT(){const o=new ai,t=new ai,i=ni(.46,.72,1251102),s=ni(.22,.94,9279915),l=ni(.16,.96,10135224),c=ni(.38,.75,1909291),h=ni(.15,.96,14476270),d=ni(.08,.99,16251647),p=ni(.45,.65,1580068),m=2.6,v=1.95,_=new At(new pe(m,.06,v),i);_.castShadow=!0,t.add(_);const y=new At(new pe(m+.02,.065,.018),s);y.position.z=-v/2;const x=y.clone();x.position.z=v/2;const E=new At(new pe(.018,.065,v+.02),s);E.position.x=-m/2;const T=E.clone();T.position.x=m/2,t.add(y,x,E,T);const M=new vn(.048,.048,.08,16),g=new Pd(.062,.01,8,20);[[-m/2+.13,-v/2+.13],[m/2-.13,-v/2+.13],[-m/2+.13,v/2-.13],[m/2-.13,v/2-.13]].forEach(([O,A])=>{const Z=new At(M,d);Z.position.set(O,.015,A);const st=new At(g,l);st.rotation.x=Math.PI/2,st.position.set(O,.032,A),t.add(Z,st)});const R=new ai;R.position.set(.05,.03,-.02);const D=new At(new pe(.68,.055,.68),c);D.position.y=.03,D.castShadow=!0,R.add(D);const w=new At(new pe(.46,.03,.46),h);w.position.y=.068,R.add(w);const V=new At(new pe(.18,.01,.18),d);V.position.y=.085,R.add(V);const P=new At(new vn(.018,.018,.01,12),d);P.position.set(-.27,.06,-.27),R.add(P);const I=new pe(.065,.014,.016),X=new pe(.016,.014,.065);for(let O=0;O<12;O++){const A=-.275+O*.05,Z=new At(I,d);Z.position.set(-.37,.012,A);const st=new At(I,d);st.position.set(.37,.012,A);const _t=new At(X,d);_t.position.set(A,.012,-.37);const mt=new At(X,d);mt.position.set(A,.012,.37),R.add(Z,st,_t,mt)}t.add(R);const C=new pe(.46,.006,.009),b=new pe(.009,.006,.36),N=new vn(.012,.012,.008,8);for(let O=0;O<10;O++){const A=-.24+O*.052,Z=new At(C,l);Z.position.set(.67,.032,A);const st=new At(N,d);if(st.position.set(.91,.033,A),t.add(Z,st),O<6){const Bt=new At(new pe(.36,.006,.009),l);Bt.position.set(-.54,.032,A+.12),t.add(Bt)}const _t=-.22+O*.052,mt=new At(b,l);mt.position.set(_t,.032,.54),t.add(mt)}const H=new ai;H.position.set(-.68,.03,-.58);const G=new At(new pe(.84,.055,.34),p);G.position.y=.028,G.castShadow=!0,H.add(G);const j=new At(new pe(.8,.006,.3),ni(.12,.85,724500));j.position.y=.056,H.add(j);const J=new Fo({color:15135487,emissive:8173823,emissiveIntensity:2,roughness:.15}),z=new Fo({color:2501686,emissive:0,emissiveIntensity:0,roughness:.5}),F=new pe(.088,.006,.017),k=new pe(.017,.006,.084),ut=[{geo:F,x:0,z:-.095},{geo:k,x:.048,z:-.048},{geo:k,x:.048,z:.048},{geo:F,x:0,z:.095},{geo:k,x:-.048,z:.048},{geo:k,x:-.048,z:-.048},{geo:F,x:0,z:0}],pt=[];for(let O=0;O<4;O++){const A=new ai;A.position.set(-.285+O*.19,.061,0);const Z=ut.map(({geo:_t,x:mt,z:Bt})=>{const Ct=new At(_t,z);return Ct.position.set(mt,0,Bt),A.add(Ct),Ct}),st=new At(new pe(.018,.006,.018),O===1?J:z);st.position.set(.072,0,.095),A.add(st),H.add(A),pt.push(Z)}t.add(H);const B=new pe(.075,.045,.15),Q=new pe(.042,.065,.048),ht=new pe(.04,.022,.024),W=[],at=[],gt=[];for(let O=0;O<10;O++){const A=-.9+O*.2,Z=new At(B,p);Z.position.set(A,.052,.74);const st=O%3===0,_t=new At(Q,d);_t.position.set(A,.085,st?.715:.765),Z.userData={vhdeType:"switch",index:O},_t.userData={vhdeType:"switch",index:O},t.add(Z,_t),at.push({lever:_t,on:st}),gt.push(Z,_t);const mt=new Fo({color:14412287,emissive:8369663,emissiveIntensity:.2,roughness:.2}),Bt=new At(ht,mt);Bt.position.set(A,.042,.58),t.add(Bt),W.push(Bt)}const vt={x:.88,z:-.02},Rt=new pe(.11,.032,.11),bt=new vn(.034,.034,.038,16),Xt=["reset","inc","dec","prev","next"],se=[];[[0,0],[0,-.17],[0,.17],[-.17,0],[.17,0]].forEach(([O,A],Z)=>{const st=Xt[Z],_t=new At(Rt,p);_t.position.set(vt.x+O,.046,vt.z+A);const mt=new At(bt,d);mt.position.set(vt.x+O,.072,vt.z+A),_t.userData={vhdeType:"dpad",action:st,btnIndex:Z},mt.userData={vhdeType:"dpad",action:st,btnIndex:Z},t.add(_t,mt),se.push({cap:mt,pressTime:-10}),gt.push(_t,mt)});const te=new pe(.12,.09,.42),Le=new pe(.06,.012,.012);[-1.22,1.22].forEach(O=>{const A=new At(te,p);A.position.set(O,.075,-.02),t.add(A);for(let Z=0;Z<6;Z++){const st=new At(Le,d);st.position.set(O+(O<0?-.05:.05),.075,-.17+Z*.068),t.add(st)}});const K=new At(new pe(.28,.11,.24),h);K.position.set(.32,.085,-.84),K.castShadow=!0,t.add(K);const Ve=new At(new pe(.24,.04,.16),c);Ve.position.set(.74,.05,-.62),t.add(Ve);const re=new pe(.045,.02,.022);[[-.45,-.25],[-.45,-.18],[-.45,-.11],[.52,-.45],[.52,-.38],[.58,-.45],[-.85,.22],[-.75,.22],[-.65,.22],[.58,.35],[.66,.35],[.74,.35]].forEach(([O,A])=>{const Z=new At(re,d);Z.position.set(O,.04,A),t.add(Z)}),t.rotation.set(.72,-.28,.08),t.position.y=1.25,o.add(t);const ne=[250,4805,16256,49374,42994,57005,48879],Ut={manualMode:!1,hexValue:4805,presetIdx:1,lastDisplayed:-1,lastInteractTime:-100},_e=O=>{const A=(O%65536+65536)%65536;if(A===Ut.lastDisplayed)return;Ut.lastDisplayed=A;const Z=A.toString(16).toUpperCase().padStart(4,"0");pt.forEach((st,_t)=>{const mt=I_[Z[_t]]||I_[0];st.forEach((Bt,Ct)=>{Bt.material=mt[Ct]?J:z})})},jt=()=>{let O=0;at.forEach((A,Z)=>{A.on&&(O|=1<<9-Z)}),Ut.hexValue=O,Ut.manualMode=!0};return{root:o,interactiveMeshes:gt,handleInteract:(O,A)=>{const Z=O==null?void 0:O.userData;if(Z)if(Ut.manualMode=!0,Ut.lastInteractTime=A,Z.vhdeType==="switch"){const st=at[Z.index];st.on=!st.on,st.lever.position.z=st.on?.715:.765,jt()}else Z.vhdeType==="dpad"&&(se[Z.btnIndex].pressTime=A,Z.action==="inc"?Ut.hexValue=Ut.hexValue+1&65535:Z.action==="dec"?Ut.hexValue=Ut.hexValue-1&65535:Z.action==="reset"?Ut.hexValue=0:Z.action==="next"?(Ut.presetIdx=(Ut.presetIdx+1)%ne.length,Ut.hexValue=ne[Ut.presetIdx]):Z.action==="prev"&&(Ut.presetIdx=(Ut.presetIdx-1+ne.length)%ne.length,Ut.hexValue=ne[Ut.presetIdx]))},setPose:(O,A)=>{const Z=A-Ut.lastInteractTime;if(Z<10)t.position.y+=(1.25-t.position.y)*.15;else{const st=Math.min(1,(Z-10)/1.5),_t=1.25+Math.sin(A*.88)*.025*st;t.position.y+=(_t-t.position.y)*.15}if(t.rotation.y=-.28+O*.38,se.forEach(st=>{const _t=A-st.pressTime;st.cap.position.y=_t>=0&&_t<.16?.058:.072}),Ut.manualMode)_e(Ut.hexValue),W.forEach((st,_t)=>{const mt=Ut.hexValue>>9-_t&1;st.material.emissiveIntensity=mt?2:.12});else{const st=Math.floor(A*1.15+Math.abs(O)*8)%ne.length;_e(ne[st]),W.forEach((_t,mt)=>{const Bt=Math.sin(A*3.2-mt*.65);_t.material.emissiveIntensity=Bt>.35?1.85:.12})}}}}function ZT(){const o=new ai,t=ni(.18,.95,14476270),i=.125,s=[],l=(x,E,T,M=0,g=0)=>{s.push({x:x*i+M,y:(E+.5)*i,z:T*i+g})},c=-.78,h=.1;for(let x=-4;x<=-1;x++)for(let E=0;E<=2;E++)l(x,0,E,c,h),x>=-3&&x<=-1&&E>=0&&E<=1&&l(x,1,E,c,h);l(-2,2,1,c,h),l(-3,2,1,c,h),l(2,0,-2,c,h),l(2,1,-2,c,h),l(1,2,-1,c,h),l(1,3,-1,c,h),l(1,4,0,c,h),l(1,5,0,c,h),l(-2,3,1,c,h),l(-2,4,1,c,h),l(-1,5,1,c,h),l(-1,6,0,c,h);for(let x=-1;x<=1;x++)l(x,6,0,c,h),l(x,7,0,c,h),l(x,7,1,c,h),l(x,8,0,c,h),l(x,8,1,c,h),l(x,9,1,c,h),l(x,10,1,c,h);l(-2,10,1,c,h),l(2,10,1,c,h);for(let x=-1;x<=0;x++)for(let E=11;E<=12;E++)l(x,E,1,c,h),l(x,E,2,c,h);l(-3,10,0,c,h),l(-4,9,-1,c,h),l(-5,9,-1,c,h),l(2,11,1,c,h),l(3,12,1,c,h),l(3,13,1,c,h),l(3,14,1,c,h),l(3,15,1,c,h),l(3,16,1,c,h);for(let x=1;x<=5;x++)for(let E=0;E<=2;E++)l(x,17,E,c,h),l(x,18,E,c,h);const d=.88,p=-.15;for(let x=-2;x<=0;x++)for(let E=1;E<=3;E++)l(x,0,E,d,p);l(-1,1,2,d,p),l(-1,2,2,d,p),l(-1,3,1,d,p),l(-1,4,1,d,p),l(-1,5,0,d,p),l(2,0,-2,d,p),l(2,1,-2,d,p),l(2,2,-1,d,p),l(1,3,-1,d,p),l(1,4,0,d,p),l(1,5,0,d,p);for(let x=-1;x<=1;x++)l(x,6,0,d,p),l(x,7,0,d,p),l(x,7,1,d,p),l(x,8,0,d,p),l(x,8,1,d,p),l(x,9,1,d,p),l(x,10,1,d,p);l(-2,10,1,d,p),l(2,10,1,d,p);for(let x=-1;x<=0;x++)for(let E=11;E<=12;E++)l(x,E,1,d,p),l(x,E,2,d,p);l(-3,10,2,d,p),l(-4,10,3,d,p),l(-5,11,3,d,p),l(3,10,0,d,p),l(4,11,-1,d,p),l(4,12,-1,d,p),l(4,13,-1,d,p),l(5,13,-1,d,p),l(4,14,-1,d,p),l(5,14,-1,d,p),l(5,15,-1,d,p);const m=[],v=[],_=new $(0,1.25,.1),y=new pe(i,i,i);return s.forEach((x,E)=>{const T=new At(y,t),M=new $(x.x,x.y,x.z),g=M.clone().sub(_);g.lengthSq()<.001&&g.set(0,1,0),g.x+=Math.sin(E*1.7)*.38,g.y+=Math.cos(E*2.3)*.28+.18,g.z+=Math.sin(E*3.1)*.55+(E%3===0?.55:.15),g.normalize();const R=.55+E*19%10*.13;T.position.copy(M),T.castShadow=!0,T.userData={cubeIndex:E},o.add(T),m.push({mesh:T,restPos:M,dir:g,maxRadius:R,seed:E,exploded:!1,explodeStartTime:0,draggedOffset:new $,isDragged:!1}),v.push(T)}),new $,{root:o,cubes:m,interactiveMeshes:v,triggerChunkExplosion:(x,E)=>{let M=!1;return m.forEach(g=>{if(g.exploded)return;const R=g.restPos.distanceTo(x);R<=.72&&(g.exploded=!0,g.explodeStartTime=E,g.dir.subVectors(g.restPos,x),g.dir.lengthSq()<5e-4&&g.dir.set(Math.sin(g.seed*1.7),.6,.8),g.dir.x+=Math.sin(g.seed*1.7)*.25,g.dir.y+=Math.cos(g.seed*2.3)*.18+.16,g.dir.z+=Math.sin(g.seed*3.1)*.35+(g.seed%3===0?.45:.15),g.dir.normalize(),g.maxRadius=.55+(1-R/.72)*.65+g.seed*13%7*.07,M=!0)}),M},getExplodePos:(x,E,T)=>{if(!x.exploded)return T.copy(x.restPos);const M=Math.max(0,E-x.explodeStartTime),g=Math.min(1,M/10),R=1-Math.pow(1-g,3),D=Math.min(1,M/.95),w=1-Math.pow(1-D,3),V=x.maxRadius*(.45*w+.85*R);return T.copy(x.restPos).addScaledVector(x.dir,V),T.y<i*.5&&(T.y=i*.5),T},resetOffsets:()=>{m.forEach(x=>{x.exploded=!1,x.explodeStartTime=0,x.draggedOffset.set(0,0,0),x.isDragged=!1})},setPose:(x,E)=>{o.rotation.y=-.4+x*.35,m.forEach(T=>{const{mesh:M,restPos:g,dir:R,maxRadius:D,seed:w,exploded:V,explodeStartTime:P,draggedOffset:I,isDragged:X}=T;if(X)return;if(!V){M.position.copy(g).add(I),M.rotation.set(0,0,0);return}const C=Math.max(0,E-P),b=Math.min(1,C/10),N=1-Math.pow(1-b,3),H=Math.min(1,C/.95),j=.45*(1-Math.pow(1-H,3))+.85*N;M.position.copy(g).addScaledVector(R,D*j),M.position.y<i*.5&&(M.position.y=i*.5),M.position.add(I),M.rotation.set(Math.sin(w*1.7)*1.3*j,Math.cos(w*2.3)*1.5*j,Math.sin(w*3.1)*1.1*j)})}}}function KT(o,t){const i=vv(o),s=(i==null?void 0:i.traits)||{arch:"quadruped",ears:"pointed",tail:"long",scale:.9},l=new ai,c=s.bodyScale||[1.2,.85,.85],h=s.legScale??1,d=s.neckScale??1,p=s.arch||"quadruped";if(p==="serpent"){for(let D=0;D<6;D++){const w=.085-D*.01,V=new At(new kn(w,0),t);V.position.set(.18-D*.11,.09+(D===0?.12:0),Math.sin(D*1.1)*.09),V.castShadow=!0,l.add(V)}const R=new At(new kn(.1,0),t);if(R.scale.set(1.3,.8,.9),R.position.set(.28,.25,0),l.add(R),s.hood){const D=new At(new pe(.05,.16,.22),t);D.position.set(.22,.22,0),l.add(D)}return l.scale.setScalar(s.scale||1),l}if(p==="aquatic"){const D=new At(new kn(.2,0),t);D.scale.set(c[0]*1.15,c[1]*.85,c[2]*.85),D.position.y=.26,D.castShadow=!0,l.add(D);const w=new At(new Un(.1,.18,4),t);if(w.rotation.z=Math.PI/2,w.position.set(-.24*c[0],.26,0),l.add(w),s.dorsal){const V=new At(new Un(.06,.18,4),t);V.position.set(-.02,.26+.2*c[1],0),l.add(V)}if(s.snout==="long"){const V=new At(new Un(.045,.16,5),t);V.rotation.z=-Math.PI/2,V.position.set(.26*c[0],.26,0),l.add(V)}if(s.horn==="spiral"){const V=new At(new Un(.025,.34,6),t);V.rotation.z=-Math.PI/2,V.position.set(.38*c[0],.26+.03,0),l.add(V)}if(s.tentacles)for(let V=0;V<6;V++){const P=V*Math.PI*2/6,I=new At(new vn(.024,.012,.22,5),t);I.position.set(Math.cos(P)*.12,.11,Math.sin(P)*.12),I.rotation.set(Math.sin(P)*.35,0,-Math.cos(P)*.35),l.add(I)}return l.scale.setScalar(s.scale||1),l}if(p==="bird"){const R=.18*h,D=R+.12,w=new At(new kn(.16,0),t);w.scale.set(c[0],c[1]*.9,c[2]*.85),w.position.y=D,w.castShadow=!0,l.add(w);const V=new vn(.02,.016,R,5);[.06,-.06].forEach(N=>{const H=new At(V,t);H.position.set(0,R*.5,N),l.add(H)});const P=D+.12+.1*d,I=.14+(d>1.3?.06:0);if(d>1.1){const N=new At(new vn(.032,.042,.14*d,6),t);N.position.set(.11,(D+P)*.5,0),N.rotation.z=-.25,l.add(N)}const X=new At(new kn(.095,0),t);if(X.position.set(I,P,0),X.castShadow=!0,l.add(X),s.beak!=="none"){const N=s.beak==="long"?.18:s.beak==="flat"?.12:.09,H=new At(new Un(.035,N,4),t);H.rotation.z=-Math.PI/2,H.position.set(I+.09+N*.35,P-.01,0),l.add(H)}const C=s.wings==="wide"?.28:s.wings==="short"?.12:.2,b=new pe(.18,.025,C);if([-1,1].forEach(N=>{const H=new At(b,t);H.position.set(-.02,D+.04,N*(.12+C*.42)),H.rotation.x=N*-.25,l.add(H)}),s.crest){const N=new At(new Un(.03,.1,4),t);N.position.set(I-.01,P+.1,0),l.add(N)}if(s.tail==="fan"){const N=new At(new vn(.22,.05,.03,7,1,!1,0,Math.PI),t);N.rotation.set(0,Math.PI/2,Math.PI/2),N.position.set(-.2,D+.1,0),l.add(N)}return l.scale.setScalar(s.scale||1),l}if(p==="biped"){const R=new At(new kn(.18,0),t);R.scale.set(.95*c[0],1.25*c[1],.9*c[2]),R.position.y=.28,R.castShadow=!0,l.add(R);const D=new At(new kn(.12,0),t);D.position.set(.05,.5,0),D.castShadow=!0,l.add(D);const w=new vn(.038,.03,.2,6);if([.08,-.08].forEach(V=>{const P=new At(w,t);P.position.set(0,.1,V),l.add(P)}),s.tail==="thick"||s.tail==="long"){const V=new At(new vn(.04,.018,.28,6),t);V.rotation.z=1,V.position.set(-.18,.16,0),l.add(V)}if(s.ears==="tall"||s.ears==="round"){const V=s.ears==="tall"?new Un(.035,.16,5):new Pc(.045,7,7);[.07,-.07].forEach(P=>{const I=new At(V,t);I.position.set(.04,.62,P),l.add(I)})}return l.scale.setScalar(s.scale||1),l}const m=p==="turtle"?.1:.2*h,v=m+.12*c[1],_=new At(new kn(.2,0),t);if(_.scale.set(c[0],c[1],c[2]),_.position.y=v,_.castShadow=!0,l.add(_),s.shell==="domed"){const R=new At(new kn(.22,0),t);R.scale.set(1.15,.75,1.05),R.position.y=v+.06,l.add(R)}else if(s.shell==="spiky")for(let R=0;R<5;R++){const D=new At(new Un(.04,.12,4),t);D.position.set(-.12+R*.06,v+.18,(R%2===0?1:-1)*.05),l.add(D)}if(s.hump){const R=new At(new kn(.13,0),t);R.position.set(.02,v+.16,0),l.add(R)}const y=.22*c[0]+(d>1.4?.06:0),x=v+.1+(d-1)*.18;if(d>1.2){const R=new At(new vn(.045,.06,.22*d,6),t);R.position.set(y-.05,(v+x)*.5,0),R.rotation.z=-.3,l.add(R)}const E=new At(new kn(.13,0),t);if(E.position.set(y,x,0),E.castShadow=!0,l.add(E),s.mane){const R=new At(new kn(.17,0),t);R.position.set(y-.04,x-.02,0),l.add(R)}if(s.ears==="tall"){const R=new Un(.036,.18,5);[.06,-.06].forEach(D=>{const w=new At(R,t);w.position.set(y-.02,x+.16,D),l.add(w)})}else if(s.ears==="pointed"||s.ears==="tufted"){const R=new Un(.04,.11,4);[.065,-.065].forEach(D=>{const w=new At(R,t);w.position.set(y-.02,x+.13,D),l.add(w)})}else if(s.ears==="flat"){const R=new pe(.03,.18,.12);[.14,-.14].forEach(D=>{const w=new At(R,t);w.position.set(y-.04,x,D),l.add(w)})}else if(s.ears!=="none"){const R=new Pc(.045,7,7);[.075,-.075].forEach(D=>{const w=new At(R,t);w.position.set(y-.02,x+.11,D),l.add(w)})}if(s.trunk){const R=new At(new vn(.035,.022,.28,6),t);R.rotation.z=.45,R.position.set(y+.14,x-.1,0),l.add(R)}else if(s.snout==="long"||s.snout==="pointed"||s.snout==="medium"){const R=s.snout==="long"?.2:.12,D=new At(new Un(.055,R,5),t);D.rotation.z=-Math.PI/2,D.position.set(y+.1+R*.25,x-.02,0),l.add(D)}if(s.horns){const R=s.horns==="wide"?.2:.14,D=new Un(.028,R,5);[.07,-.07].forEach(w=>{const V=new At(D,t);V.position.set(y,x+.14,w),V.rotation.x=w>0?.45:-.45,l.add(V)})}else if(s.horn==="nose"){const R=new At(new Un(.035,.16,5),t);R.rotation.z=-.3,R.position.set(y+.13,x+.06,0),l.add(R)}else if(s.antlers){const R=new vn(.015,.02,.24,5);[.07,-.07].forEach(D=>{const w=new At(R,t);w.position.set(y-.02,x+.18,D),w.rotation.x=D>0?.4:-.4,l.add(w)})}if(s.tusks){const R=new Un(.018,.13,5);[.05,-.05].forEach(D=>{const w=new At(R,t);w.rotation.z=-.8,w.position.set(y+.13,x-.06,D),l.add(w)})}if(s.tail&&s.tail!=="none"){const R=s.tail==="long"?.26:s.tail==="bushy"?.2:.12,D=s.tail==="bushy"||s.tail==="thick"?.045:.022,w=new At(new vn(D,D*.5,R,5),t);w.rotation.z=.9,w.position.set(-.2*c[0]-R*.25,v+.04,0),l.add(w)}const T=new vn(.032,.025,m,6),M=.13*c[0],g=.09*c[2];return[[M,m*.5,g],[M,m*.5,-g],[-M,m*.5,g],[-M,m*.5,-g]].forEach(([R,D,w])=>{const V=new At(T,t);V.position.set(R,D,w),l.add(V)}),l.scale.setScalar(s.scale||1),l}function QT(){const o=new ai,t=ni(.18,.94,14542063),i=ni(.12,.97,15791354),s=[];let l=1.05;const c=(b,N=0)=>{b.length<s.length&&(s.forEach(G=>o.remove(G.animal)),s.length=0);for(let G=s.length;G<b.length;G++){const j=b[G],J=KT(j,G%2===0?t:i);J.traverse(F=>{F.isMesh&&(F.userData={animalIndex:G})}),o.add(J);const z=G*Math.PI*2/Math.max(1,b.length)+.35;s.push({animal:J,baseAngle:z,pos:new $(Math.cos(z)*l,0,Math.sin(z)*l),yaw:-z-Math.PI/2,stridePhase:G*1.2,jumpStart:N,jumpHeight:.72,onPath:!1,pathDist:0})}const H=s.length;l=Math.min(2.1,.95+Math.max(0,H-4)*.1);for(let G=0;G<H;G++)s[G].baseAngle=G*Math.PI*2/H+.35},h=new At(new zd(4.15,4.2,72),new Nc({color:14213872,transparent:!0,opacity:.12,side:wi}));h.rotation.x=-Math.PI/2,h.position.y=.012,o.add(h);const d=200,p=new Uint16Array((d-1)*6);for(let b=0;b<d-1;b++){const N=b*2,H=b*6;p[H]=N,p[H+1]=N+1,p[H+2]=N+2,p[H+3]=N+1,p[H+4]=N+3,p[H+5]=N+2}const m=new _i(p,1),v=(b,N,H,G)=>{const j=new Float32Array(d*2*3),J=new On,z=new _i(j,3);J.setAttribute("position",z),J.setIndex(m),J.setDrawRange(0,0);const F=new Nc({color:H,transparent:!0,opacity:G,side:wi}),k=new At(J,F);return k.frustumCulled=!1,o.add(k),{positions:j,geo:J,posAttr:z,halfWidth:b,yPos:N}},_=v(.11,.022,13164799,.24),y=v(.04,.028,16777215,.95),x=[_,y],E=[],T=[];let M=0,g=!1,R=0;const D=new $,w=new $,V=(b,N)=>{const H=Math.hypot(b,N),G=4.2;return H>G&&H>1e-4?{x:b/H*G,z:N/H*G}:{x:b,z:N}},P=(b=!1)=>{const N=E.length,H=b&&N>=2&&N<d?N+1:N;if(H<2){x.forEach(j=>j.geo.setDrawRange(0,0));return}for(let j=0;j<H;j++){const J=E[j%N],z=j===0?b?E[N-1]:J:E[j-1],F=j===H-1?b?E[1%N]:J:E[(j+1)%N];let k=F.x-z.x,ut=F.z-z.z;const pt=Math.hypot(k,ut);pt>1e-4?(k/=pt,ut/=pt):(k=1,ut=0);const B=-ut,Q=k,ht=j*6;for(let W=0;W<x.length;W++){const{positions:at,halfWidth:gt,yPos:vt}=x[W];at[ht]=J.x-B*gt,at[ht+1]=vt,at[ht+2]=J.z-Q*gt,at[ht+3]=J.x+B*gt,at[ht+4]=vt,at[ht+5]=J.z+Q*gt}}const G=(H-1)*6;x.forEach(j=>{j.posAttr.needsUpdate=!0,j.geo.setDrawRange(0,G)})},I=(b,N,H)=>{const G=E.length;if(G<2||M<=1e-4){N.set(0,0,0),H.set(1,0,0);return}let j=(b%M+M)%M;for(let J=0;J<G;J++){const z=T[J],F=T[J+1];if(j<=F||J===G-1){const k=E[J],ut=E[(J+1)%G],pt=F-z,B=pt>1e-4?Math.max(0,Math.min(1,(j-z)/pt)):0;N.set(k.x+(ut.x-k.x)*B,0,k.z+(ut.z-k.z)*B);const Q=ut.x-k.x,ht=ut.z-k.z,W=Math.hypot(Q,ht);W>1e-4?H.set(Q/W,0,ht/W):H.set(1,0,0);return}}},X=()=>{E.length=0,T.length=0,M=0,g=!1,s.forEach(b=>{b.onPath=!1,b.pathDist=0}),x.forEach(b=>b.geo.setDrawRange(0,0))},C=(b,N=-1)=>{s.forEach((H,G)=>{H.jumpStart=b+(G===N?0:G*.07),H.jumpHeight=G===N?1.25:.72})};return{root:o,syncAnimals:c,beginPath:(b,N)=>{E.length=0,T.length=0,M=0,g=!1,E.push(V(b,N)),P(!1)},extendPath:(b,N)=>{if(E.length===0||E.length>=d-1)return;const H=V(b,N),G=E[E.length-1];Math.hypot(H.x-G.x,H.z-G.z)>=.08&&(E.push(H),P(!1))},finishPath:(b,N=-1)=>{const H=E.length;if(H<4){X(),C(b,N);return}T.length=0,T.push(0);let G=0;for(let j=0;j<H;j++){const J=E[j],z=E[(j+1)%H];G+=Math.hypot(z.x-J.x,z.z-J.z),T.push(G)}if(G<=.1){X(),C(b,N);return}M=G,s.forEach(j=>{j.onPath=!1,j.pathDist=0}),g=!0,P(!0)},clearPath:X,triggerJump:C,setPose:(b,N)=>{const H=Math.min(.05,Math.max(.001,N-R));R=N;const G=g&&Math.abs(b)<.35,j=1.65/Math.max(.5,l),J=b*2.4+N*j,z=(F,k,ut)=>{let pt=k-F.yaw;for(;pt>Math.PI;)pt-=Math.PI*2;for(;pt<-Math.PI;)pt+=Math.PI*2;F.yaw+=pt*Math.min(1,H*ut)};s.forEach((F,k)=>{let ut=0;if(G)if(F.onPath){F.pathDist+=1.65*H,I(F.pathDist,D,w);const at=Math.min(1,H*14),gt=F.pos.x,vt=F.pos.z;F.pos.x+=(D.x-F.pos.x)*at,F.pos.z+=(D.z-F.pos.z)*at,ut=Math.hypot(F.pos.x-gt,F.pos.z-vt)/H,z(F,Math.atan2(-w.z,w.x),12)}else if(k===0||s[k-1].onPath&&s[k-1].pathDist>=.78){const at=E[0],gt=at.x-F.pos.x,vt=at.z-F.pos.z,Rt=Math.hypot(gt,vt);if(Rt<=.16)F.onPath=!0,F.pathDist=0,I(0,D,w),F.pos.copy(D),z(F,Math.atan2(-w.z,w.x),12);else{const Xt=Math.min(Rt,2.35*H);F.pos.x+=gt/Rt*Xt,F.pos.z+=vt/Rt*Xt,ut=2.35,z(F,Math.atan2(-vt,gt),10)}}else{const at=s[k-1].pos,gt=.78,vt=at.x-F.pos.x,Rt=at.z-F.pos.z,bt=Math.hypot(vt,Rt);if(bt>gt&&bt>1e-4){const se=2.2*Math.min(1.2,(bt-gt)*2.2),te=Math.min(bt-gt,se*H);F.pos.x+=vt/bt*te,F.pos.z+=Rt/bt*te,ut=se,z(F,Math.atan2(-Rt,vt),10)}}else{const at=F.baseAngle+J,gt=Math.cos(at)*l,vt=Math.sin(at)*l,Rt=gt-F.pos.x,bt=vt-F.pos.z,Xt=Math.min(1,H*4.5),se=F.pos.x,te=F.pos.z;F.pos.x+=Rt*Xt,F.pos.z+=bt*Xt,ut=Math.hypot(F.pos.x-se,F.pos.z-te)/H,z(F,-at-Math.PI/2,6)}F.stridePhase+=(G?ut:Math.max(ut,1.35))*H*4.2;const pt=!G||ut>.05?Math.abs(Math.sin(F.stridePhase))*.085:0;let B=0,Q=0;const ht=N-F.jumpStart,W=.62;if(ht>=0&&ht<W){const at=ht/W;B=Math.sin(at*Math.PI)*F.jumpHeight,Q=Math.sin(at*Math.PI*2)*.28}F.animal.position.set(F.pos.x,pt+B,F.pos.z),F.animal.rotation.set(0,F.yaw,Q)})}}}const JT=[{center:.2,targetX:2.15,enterFrom:14},{center:.4,targetX:-2.15,enterFrom:-14},{center:.6,targetX:2.15,enterFrom:14},{center:.8,targetX:-2.15,enterFrom:-14}];function $T({scrollProgress:o,loopZooAnimals:t=[]}){const i=Ke.useRef(null),s=Ke.useRef(o),l=Ke.useRef(t),c=Ke.useRef(null),h=Ke.useRef(null);return s.current=o,l.current=t,Ke.useEffect(()=>{h.current&&h.current()},[o]),Ke.useEffect(()=>{c.current&&c.current(t),h.current&&h.current()},[t]),Ke.useEffect(()=>{const d=i.current;if(!d)return;const p=window.innerWidth,m=window.innerHeight,v=new PT;v.background=new Se(395017),v.fog=new Nd(395017,.05);const _=new ii(40,p/m,.1,100);let y=p<900;const x=at=>{y=at<900,y?(_.position.set(0,2.4,10.2),_.lookAt(0,.2,0)):(_.position.set(0,2.35,7.6),_.lookAt(0,1.05,0))};x(p);const E=/iPad|iPhone|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,T=new zT({antialias:!y,alpha:!1,stencil:!1,powerPreference:"high-performance"});T.setSize(p,m),T.setPixelRatio(E?1:Math.min(window.devicePixelRatio,y?1.25:1.5)),T.shadowMap.enabled=!y,T.shadowMap.type=Md,T.toneMapping=E?pa:H_,T.toneMappingExposure=1.25,d.appendChild(T.domElement);const M=new Fo({color:724242,metalness:.75,roughness:.34}),g=new At(new qo(60,40),M);g.rotation.x=-Math.PI/2,g.position.y=0,g.receiveShadow=!0,v.add(g);const R=new WT(40,48,2830909,1382689);R.position.y=.004,R.material.opacity=.3,R.material.transparent=!0,v.add(R);const D=new HT(16777215,95,24,Math.PI/6.2,.55,1.4);D.position.set(0,8,3.4),D.castShadow=!0,D.shadow.mapSize.set(512,512),v.add(D,D.target);const w=new VT(10467547,1.75);w.position.set(-5,4,-5);const V=new kT(14213872,.38);v.add(w,V);const P=[YT(),jT(),ZT(),QT()];P.forEach(at=>v.add(at.root)),P[3].syncAnimals(l.current,0);let I=null,X=null,C=-1;const b=new XT;c.current=at=>{P[3].syncAnimals(at,b.getElapsedTime())};const N=new qT,H=new Me;new fa;const G=new fa(new $(0,1,0),0),j=new $;new $;const J=new $;new $;let z=!1,F=-1;const k=()=>{I=null;const at=s.current,gt=b.getElapsedTime();let vt=0,Rt=0,bt=!1,Xt=-1;const se=.105;P.forEach((K,Ve)=>{const re=JT[Ve],ne=at-re.center,Ut=Math.abs(ne);if(Ut>se*1.35){K.root.visible=!1,Ve===2?(X=null,K.resetOffsets()):Ve===3&&K.clearPath();return}bt=!0,K.root.visible=!0;const _e=ne/se,jt=Math.sign(_e)*Math.pow(Math.abs(_e),2.1),O=y?0:re.targetX,A=O+jt*(re.enterFrom-O)*-1;K.root.position.x=A,K.root.position.y=y&&Ve===3?.85:0,K.root.position.z=-Math.abs(jt)*1.8,K.root.scale.setScalar(y&&Ve===3?.78:1);const Z=Math.max(-1,Math.min(0,_e*1.35));let st=0;Ve===2&&(X===null&&(X=gt),st=Math.min(1,(gt-X)/10)),K.setPose(Z,gt,st);const _t=Math.max(0,1-Ut/se);_t>Rt&&(Rt=_t,vt=A,Xt=Ve)}),C=Rt>.35?Xt:-1;const te=vt-D.position.x;D.position.x+=te*.14;let Le=0;C===0&&P[0].getFocusWorldPos&&(P[0].getFocusWorldPos(J),Le=J.z),D.target.position.x=D.position.x,D.target.position.y=1,D.target.position.z+=(Le-D.target.position.z)*.16,D.intensity=18+Rt*82,T.render(v,_),(bt||Math.abs(te)>.002)&&(I=requestAnimationFrame(k))},ut=()=>{I===null&&(I=requestAnimationFrame(k))};h.current=ut,ut();const pt=at=>{const gt=T.domElement.getBoundingClientRect();H.x=(at.clientX-gt.left)/gt.width*2-1,H.y=-((at.clientY-gt.top)/gt.height)*2+1},B=at=>{var vt,Rt;if(C===-1)return;const gt=b.getElapsedTime();if(pt(at),C===0){N.setFromCamera(H,_);const bt=N.intersectObject(P[0].root,!0);if(bt.length>0){const Xt=bt[0],se=((vt=Xt.object.userData)==null?void 0:vt.part)||"torso";J.copy(Xt.point),P[0].root.worldToLocal(J),P[0].triggerRagdoll(gt,se,J.x),ut()}}else if(C===1){N.setFromCamera(H,_);const bt=N.intersectObjects(P[1].interactiveMeshes,!1);bt.length>0&&(P[1].handleInteract(bt[0].object,gt),ut())}else if(C===2){N.setFromCamera(H,_);const bt=N.intersectObjects(P[2].interactiveMeshes,!1);if(bt.length>0){const se=bt[0].object.userData.cubeIndex;P[2].cubes[se].exploded||(J.copy(bt[0].point),P[2].root.worldToLocal(J),P[2].triggerChunkExplosion(J,gt),ut())}}else if(C===3){N.setFromCamera(H,_);const bt=N.intersectObject(P[3].root,!0);F=bt.length>0&&((Rt=bt[0].object.userData)==null?void 0:Rt.animalIndex)!==void 0?bt[0].object.userData.animalIndex:-1,G.constant=y?-.85:0,G.constant=y?-.85:0,N.ray.intersectPlane(G,j)&&(P[3].root.worldToLocal(j),z=!0,P[3].beginPath(j.x,j.z),T.domElement.style.cursor="crosshair",T.domElement.style.touchAction="none",ut())}},Q=at=>{z&&C===3&&(pt(at),N.setFromCamera(H,_),G.constant=y?-.85:0,N.ray.intersectPlane(G,j)&&(P[3].root.worldToLocal(j),P[3].extendPath(j.x,j.z),ut()))},ht=()=>{T.domElement.style.touchAction="pan-y",z&&(z=!1,P[3].finishPath(b.getElapsedTime(),F),F=-1,T.domElement.style.cursor="pointer",ut())};T.domElement.style.cursor="pointer",T.domElement.addEventListener("pointerdown",B),window.addEventListener("pointermove",Q),window.addEventListener("pointerup",ht);const W=()=>{const at=window.innerWidth,gt=window.innerHeight;_.aspect=at/gt,_.updateProjectionMatrix(),x(at),T.setPixelRatio(E?1:Math.min(window.devicePixelRatio,y?1.25:1.5)),T.shadowMap.enabled=!y,T.setSize(at,gt),ut()};return window.addEventListener("resize",W),()=>{I!==null&&cancelAnimationFrame(I),h.current=null,T.domElement.removeEventListener("pointerdown",B),window.removeEventListener("pointermove",Q),window.removeEventListener("pointerup",ht),window.removeEventListener("resize",W),T.dispose(),T.domElement.parentNode===d&&d.removeChild(T.domElement)}},[]),Dt.jsx("div",{ref:i,className:"stage-canvas-layer","aria-hidden":"true"})}const tA=[{id:"neurocraft",center:.2,side:"left",title:"NeuroCraft: Autonomous Minecraft Agent",date:"Nov 2026",tech:["TypeScript","Node.js","Python","PyTorch"],link:"https://github.com/Hakob3215/NeuroCraft",linkLabel:"View on GitHub",hint:"Interactive · Click the model",description:["Built an autonomous Minecraft agent pairing a small language model (SLM) for task planning with a PyTorch neural network for real-time 20 Hz motor and camera control.","Implemented UDP LAN discovery, a deterministic reflex loop for combat and hazards, and a sandboxed tool runner that dynamically generates and loads new skills at runtime."]},{id:"vhde",center:.4,side:"right",title:"Virtual Hardware Diagnostic Engine",date:"Aug 2026",tech:["C","Python","I2C/SPI Protocols","POSIX"],hint:"Interactive · Click the buttons or switches",description:["Built a C hardware emulator simulating a 32-bit register map with bitwise masking, status flags, and volatile memory registers to emulate I2C/SPI peripheral devices.","Implemented a packed binary telemetry protocol using structs, CRC checksum validation, and an O(1) circular ring buffer for real-time error logging.","Wrote a Python test harness and CLI tool to run automated sensor calibration sweeps, inject register faults, and verify bus integrity."]},{id:"voxel",center:.6,side:"left",title:"Voxel Destruction Simulator",date:"Sep 2025 – Dec 2025",tech:["JavaScript","Three.js","WebGL"],link:"https://hakob3215.github.io/DestructionSimulator/",linkLabel:"Launch Live Demo",hint:"Interactive · Click the model",description:["Built a custom web physics engine simulating rigid body dynamics, gravity, and radial impulses to model real-time structural collapse without external libraries.","Achieved 60 FPS rendering of 10,000+ voxels via Geometry Instancing and a dynamic state-swapping algorithm converting static geometry to interactive debris upon impact.","Optimized collision detection to O(1) using a spatial hashing system with coordinate-mapped lookups during high-density explosion events."]},{id:"loopzoo",center:.8,side:"right",title:"LoopZoo",date:"Apr 2025 – Jun 2025",tech:["Node.js","React","Express","MongoDB","Socket.IO"],link:"https://loopzoo.net",linkLabel:"Visit Live Deployment",hint:"Interactive · Draw on the floor",description:["Built a real-time multiplayer platform achieving sub-100ms sync latency using Node.js, Socket.IO, and WebRTC peer-to-peer streaming.","Developed P2P Video and Audio Streaming capabilities, optimizing signaling pathways for low-latency communication between concurrent players.","Deployed a room-based matchmaking system on Google App Engine (GCP) with MongoDB state management and Express REST APIs."]}],ca=[0,.2,.4,.6,.8,1];function Lh(o,t,i=.105){const s=o-t,l=Math.abs(s),c=Math.max(0,Math.min(1,1-Math.pow(l/i,2.2))),h=Math.max(-1,Math.min(1,s/i));return{opacity:c,norm:h}}function eA(){const[o,t]=Ke.useState(0),[i,s]=Ke.useState([]),[l,c]=Ke.useState(""),[h,d]=Ke.useState(""),p=Ke.useRef(0);p.current=o;const m=Ke.useRef(0),v=Ke.useRef(null),_=Ke.useRef(!1);Ke.useRef(null);const y=Ke.useCallback(()=>{v.current!==null&&(cancelAnimationFrame(v.current),v.current=null),document.documentElement.style.scrollSnapType="",_.current=!1},[]),x=Ke.useCallback((C,b=650)=>{y();const N=document.documentElement.scrollHeight-window.innerHeight;if(N<=0){const k=p.current,ut=C-k;if(Math.abs(ut)<.002)return;_.current=!0;const pt=performance.now(),B=ht=>ht<.5?4*ht*ht*ht:1-Math.pow(-2*ht+2,3)/2,Q=ht=>{const W=Math.min(1,(ht-pt)/b);t(k+ut*B(W)),W<1?v.current=requestAnimationFrame(Q):(v.current=null,_.current=!1)};v.current=requestAnimationFrame(Q);return}const H=window.scrollY,j=C*N-H;if(Math.abs(j)<2)return;_.current=!0,document.documentElement.style.scrollSnapType="none";const J=performance.now(),z=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,F=k=>{const ut=k-J,pt=Math.min(1,ut/b);window.scrollTo({top:H+j*z(pt),behavior:"instant"}),pt<1?v.current=requestAnimationFrame(F):(v.current=null,document.documentElement.style.scrollSnapType="",_.current=!1)};v.current=requestAnimationFrame(F)},[y]);Ke.useEffect(()=>{let C=null;const b=()=>{C===null&&(C=requestAnimationFrame(()=>{C=null;const H=document.documentElement.scrollHeight-window.innerHeight;if(H<=0)return;const G=Math.max(0,Math.min(1,window.scrollY/H));t(G)}))},N=H=>{_.current&&(H.type==="wheel"&&Math.abs(H.deltaY)<6||y())};return b(),window.addEventListener("scroll",b,{passive:!0}),window.addEventListener("resize",b),window.addEventListener("wheel",N,{passive:!0}),window.addEventListener("touchstart",N,{passive:!0}),()=>{window.removeEventListener("scroll",b),window.removeEventListener("resize",b),window.removeEventListener("wheel",N),window.removeEventListener("touchstart",N),y()}},[y]);const E=ca.reduce((C,b,N)=>Math.abs(o-b)<Math.abs(o-ca[C])?N:C,0);_.current||(m.current=E);const T=Ke.useCallback(C=>{const b=Math.max(0,Math.min(ca.length-1,m.current+C));m.current=b,x(ca[b],650)},[x]);Ke.useEffect(()=>{const C=b=>{b.target.tagName==="INPUT"||b.target.tagName==="TEXTAREA"||(b.key==="ArrowDown"||b.key==="ArrowRight"||b.key==="PageDown"?(b.preventDefault(),T(1)):(b.key==="ArrowUp"||b.key==="ArrowLeft"||b.key==="PageUp")&&(b.preventDefault(),T(-1)))};return window.addEventListener("keydown",C),()=>window.removeEventListener("keydown",C)},[T]);const M=Math.max(0,Math.min(1,1-o/.12)),g=-o*220,R=Lh(o,1,.14),D=o>=.98?1:R.opacity,w=o>=.98?0:R.norm*-40,V=i[i.length-1]||null,P=V?V[V.length-1]:null,I=!!(P&&l.length>0&&l[0].toLowerCase()!==P),X=C=>{C.preventDefault();const b=l.trim();if(!b)return;if(P&&b[0].toLowerCase()!==P){d(`Must start with "${P.toUpperCase()}"`);return}const N=vv(b);if(!N){d(`"${b}" isn't in the zoo catalog`);return}if(i.includes(N.name)){d(`${N.name} is already in the circle!`);return}s(H=>[...H,N.name]),c(""),d("")};return Dt.jsxs("div",{className:"App",children:[Dt.jsx(zy,{onNavigate:C=>{const b=ca.indexOf(C);b!==-1&&(m.current=b),x(C,700)},currentSceneIndex:E,totalScenes:ca.length,onPrev:()=>T(-1),onNext:()=>T(1)}),Dt.jsxs("div",{className:"scroll-track",children:[ca.map(C=>Dt.jsx("div",{className:"snap-stop","aria-hidden":"true"},C)),Dt.jsxs("div",{className:"stage-viewport",children:[Dt.jsx($T,{scrollProgress:o,loopZooAnimals:i}),Dt.jsxs("div",{className:"stage-overlay stage-hero",style:{opacity:M,transform:`translateY(${g}px)`,pointerEvents:M>.2?"auto":"none"},children:[Dt.jsx("h1",{className:"hero-title chrome-text",children:"Hakob Atajyan"}),Dt.jsx("p",{className:"hero-subtitle",children:"UCLA M.S. & B.S. Computer Science (GPA 3.88) · Graduate Teaching Assistant for CS M152A Digital Design Lab"}),Dt.jsxs("div",{className:"hero-actions",children:[Dt.jsx("button",{type:"button",className:"btn-silver",onClick:()=>x(.2),children:"Projects ↓"}),Dt.jsx("a",{href:B_,target:"_blank",rel:"noopener noreferrer",className:"btn-glass",children:"Resume (PDF)"}),Dt.jsx("a",{href:"https://github.com/Hakob3215",target:"_blank",rel:"noopener noreferrer",className:"btn-glass",children:"GitHub"}),Dt.jsx("a",{href:"https://www.linkedin.com/in/hakob-atajyan",target:"_blank",rel:"noopener noreferrer",className:"btn-glass",children:"LinkedIn"})]}),Dt.jsx("div",{className:"scroll-hint",children:"Scroll to explore"})]}),tA.map(C=>{const{opacity:b,norm:N}=Lh(o,C.center),H=C.side==="left"?-1:1,G=N*H*-60;return Dt.jsxs("div",{className:`stage-overlay stage-project stage-project--${C.side}`,style:{opacity:b,transform:`translateX(${G}px)`,pointerEvents:b>.25?"auto":"none"},children:[Dt.jsx("span",{className:"project-date",children:C.date}),Dt.jsx("h2",{className:"project-title chrome-text",children:C.title}),Dt.jsx("div",{className:"project-tech-pills",children:C.tech.map(j=>Dt.jsx("span",{className:"tech-pill",children:j},j))}),Dt.jsx("ul",{className:"project-bullets",children:C.description.map((j,J)=>Dt.jsx("li",{children:j},J))}),C.link&&Dt.jsxs("a",{href:C.link,target:"_blank",rel:"noopener noreferrer",className:"project-link",children:[C.linkLabel," →"]}),C.hint&&Dt.jsx("p",{className:"interaction-hint",children:C.hint})]},C.id)}),(()=>{const{opacity:C,norm:b}=Lh(o,.8);return Dt.jsxs("div",{className:"stage-overlay zoo-stage-header",style:{opacity:C,transform:`translate(-50%, 0) translateX(${b*60}px)`,pointerEvents:C>.25?"auto":"none"},children:[Dt.jsx("form",{className:"zoo-form",onSubmit:X,children:Dt.jsxs("div",{className:"zoo-input-wrap",children:[Dt.jsx("div",{className:"zoo-input-mirror","aria-hidden":"true",children:l.length>0?Dt.jsxs(Dt.Fragment,{children:[Dt.jsx("span",{className:I?"is-wrong-letter":"",children:l[0]}),Dt.jsx("span",{children:l.slice(1)})]}):Dt.jsx("span",{className:"zoo-placeholder",children:P?`Type an animal (${P.toUpperCase()}...)`:"Type an animal name"})}),Dt.jsx("input",{type:"text",className:"zoo-input",value:l,onChange:N=>{c(N.target.value),h&&d("")},"aria-label":"Type an animal name",autoComplete:"off",spellCheck:"false"}),Dt.jsx("button",{type:"submit",className:"zoo-submit-circle","aria-label":"Spawn animal",disabled:!l.trim(),children:Dt.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.6",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[Dt.jsx("path",{d:"M12 19V5"}),Dt.jsx("path",{d:"m5 12 7-7 7 7"})]})})]})}),h&&Dt.jsx("div",{className:"zoo-feedback",children:h})]})})(),Dt.jsx("div",{className:"stage-overlay stage-info",style:{opacity:D,transform:`translateY(${w}px)`,pointerEvents:D>.25?"auto":"none"},children:Dt.jsxs("div",{className:"stage-info-grid",children:[Dt.jsxs("div",{className:"stage-info-col",children:[Dt.jsx("div",{className:"section-eyebrow",children:"Education"}),Dt.jsx("h3",{className:"chrome-subtle",children:"UCLA"}),Dt.jsx("p",{className:"info-muted",style:{marginBottom:"6px"},children:"Los Angeles, CA · Computer Science"}),Dt.jsx("p",{className:"info-line",children:"M.S. Computer Science · Expected Jun 2028"}),Dt.jsx("p",{className:"info-line",children:"B.S. Computer Science · Jun 2026"}),Dt.jsx("p",{className:"info-muted",children:"GPA 3.88 · Dean’s List (5x)"})]}),Dt.jsxs("div",{className:"stage-info-col",children:[Dt.jsx("div",{className:"section-eyebrow",children:"Experience"}),Dt.jsx("h3",{className:"chrome-subtle",children:"Graduate Teaching Assistant"}),Dt.jsx("p",{className:"info-line",children:"UCLA CS M152A (Digital Design Lab) · Sep 2026 – Present"}),Dt.jsx("p",{className:"info-muted",children:"Verilog HDL, RTL simulation, Artix-7 FPGA synthesis in Vivado"}),Dt.jsx("p",{className:"info-line",style:{marginTop:"10px"},children:"ANS Construction · Expense Management (2026)"}),Dt.jsx("p",{className:"info-muted",children:"Drafted CAD floor plans and site height maps for construction projects"})]}),Dt.jsxs("div",{className:"stage-info-col",children:[Dt.jsx("div",{className:"section-eyebrow",children:"Technical Skills"}),Dt.jsx("div",{className:"pill-wrap",children:["C/C++","Python","Verilog","TypeScript","PyTorch","Three.js","WebGL","React","Node.js","Xilinx Vivado","Linux","GCP"].map(C=>Dt.jsx("span",{className:"tech-pill",children:C},C))}),Dt.jsxs("div",{className:"footer-links",style:{marginTop:"18px"},children:[Dt.jsx("a",{href:"mailto:hakobatajyan@gmail.com",children:"hakobatajyan@gmail.com"}),Dt.jsx("a",{href:"https://github.com/Hakob3215",target:"_blank",rel:"noopener noreferrer",children:"GitHub"}),Dt.jsx("a",{href:"https://www.linkedin.com/in/hakob-atajyan",target:"_blank",rel:"noopener noreferrer",children:"LinkedIn"})]})]})]})}),Dt.jsxs("div",{className:"stage-controls",children:[Dt.jsx("button",{type:"button",className:"stage-nav-btn",disabled:E===0,onClick:()=>T(-1),children:"← Prev"}),Dt.jsx("span",{className:"stage-dots","aria-hidden":"true",children:ca.map((C,b)=>Dt.jsx("button",{type:"button",className:`stage-dot ${b===E?"is-active":""}`,onClick:()=>{m.current=b,x(C)}},C))}),Dt.jsx("button",{type:"button",className:"stage-nav-btn",disabled:E===ca.length-1,onClick:()=>T(1),children:"Next →"})]}),Dt.jsx("button",{type:"button",className:`back-to-top-btn ${o>.1?"is-visible":""}`,onClick:()=>x(0,1400),"aria-label":"Back to top",children:"↑ Top"})]})]})]})}Ny.createRoot(document.getElementById("root")).render(Dt.jsx(Ke.StrictMode,{children:Dt.jsx(eA,{})}));
