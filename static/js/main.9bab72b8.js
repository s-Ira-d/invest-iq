/*! For license information please see main.9bab72b8.js.LICENSE.txt */
(()=>{"use strict";var e={};const t={};function n(r){const a=t[r];if(void 0!==a)return a.exports;const o=t[r]={exports:{}};return e[r](o,o.exports,n),o.exports}n.cw=e=>{var t;return()=>{if(e){var n=e;e=0,t={exports:{}},n.call(t.exports,t,t.exports)}return t.exports}},(()=>{const e=Object.getPrototypeOf;let t;n.t=function(r,a){if(1&a&&(r=this(r)),8&a)return r;if("object"===typeof r&&r){if(4&a&&r.__esModule)return r;if(16&a&&"function"===typeof r.then)return r}const o=Object.create(null);n.r(o);const i=Object.create(null);t||=[null,e({}),e([]),e(e)];for(var l=2&a&&r;("object"==typeof l||"function"==typeof l)&&!~t.indexOf(l);l=e(l))Object.getOwnPropertyNames(l).forEach(e=>i[e]=()=>r[e]);return i.default=()=>r,n.d(o,i),o}})(),n.d=(e,t)=>{for(var r in t)n.o(t,r)&&!n.o(e,r)&&Object.defineProperty(e,r,{enumerable:!0,get:t[r]})},n.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),n.r=e=>{Object.defineProperties(e,{[Symbol.toStringTag]:{value:"Module"},__esModule:{value:!0}})},n.p="/invest-iq/",n.nc=void 0;var r=n.cw((e,t)=>{var n=f(),r=u(),a=i();function o(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||1!==e.nodeType&&9!==e.nodeType&&11!==e.nodeType)}function s(e){for(var t=e,n=t;n&&!n.alternate;)0!==(4098&(t=n).flags)&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return 3===t.tag?e:null}function c(e){if(13===e.tag){var t=e.memoizedState;if(null===t&&(null!==(e=e.alternate)&&(t=e.memoizedState)),null!==t)return t.dehydrated}return null}function d(e){if(31===e.tag){var t=e.memoizedState;if(null===t&&(null!==(e=e.alternate)&&(t=e.memoizedState)),null!==t)return t.dehydrated}return null}function p(e){if(s(e)!==e)throw Error(o(188))}function h(e){var t=e.tag;if(5===t||26===t||27===t||6===t)return e;for(e=e.child;null!==e;){if(null!==(t=h(e)))return t;e=e.sibling}return null}function m(e,t,n,r,a,o){for(;null!==e;){if((5===e.tag||27===e.tag||6===e.tag)&&n(e,r,a,o)||(22!==e.tag||null===e.memoizedState)&&(t||5!==e.tag&&27!==e.tag)&&m(e.child,t,n,r,a,o))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;null!==e;){if(3===e.tag||5===e.tag||27===e.tag)return e;e=e.return}return null}function y(e){var t=!1;for(e=e.return;null!==e&&(4===e.tag&&(t=!0),3!==e.tag&&5!==e.tag&&27!==e.tag);)e=e.return;return t}function b(e){var t=[null,null],n=g(e);return null===n||v(t,e,n.child,{foundSelf:!1}),t}function v(e,t,n,r){for(;null!==n;){if(n===t)r.foundSelf=!0;else if(5===n.tag||27===n.tag||6===n.tag){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((22!==n.tag||null===n.memoizedState)&&v(e,t,n.child,r))return!0;n=n.sibling}return!1}function x(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(o(559))}}var w=null,k=null;function S(e,t,n){return e===n||e===t&&(w=e,!0)}function _(e,t,n){return e===n?(k=e,!1):e===t&&(null!==k&&(w=e),!0)}function E(e){if(null===e)return null;do{e=null===e?null:e.return}while(e&&5!==e.tag&&27!==e.tag&&3!==e.tag);return e||null}function T(e,t,n){for(var r=0,a=e;a;a=n(a))r++;a=0;for(var o=t;o;o=n(o))a++;for(;0<r-a;)e=n(e),r--;for(;0<a-r;)t=n(t),a--;for(;r--;){if(e===t||null!==t&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,N=Symbol.for("react.element"),z=Symbol.for("react.transitional.element"),P=Symbol.for("react.portal"),O=Symbol.for("react.fragment"),R=Symbol.for("react.strict_mode"),$=Symbol.for("react.profiler"),L=Symbol.for("react.consumer"),j=Symbol.for("react.context"),I=Symbol.for("react.forward_ref"),D=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),A=Symbol.for("react.memo"),M=Symbol.for("react.lazy");Symbol.for("react.scope");var U=Symbol.for("react.activity"),H=Symbol.for("react.legacy_hidden");Symbol.for("react.tracing_marker");var B=Symbol.for("react.memo_cache_sentinel"),W=Symbol.for("react.view_transition"),V=Symbol.for("react.recoverable"),q=Symbol.iterator;function Q(e){return null===e||"object"!==typeof e?null:"function"===typeof(e=q&&e[q]||e["@@iterator"])?e:null}var X=Symbol.for("react.client.reference");function Y(e){if(null==e)return null;if("function"===typeof e)return e.$$typeof===X?null:e.displayName||e.name||null;if("string"===typeof e)return e;switch(e){case O:return"Fragment";case $:return"Profiler";case R:return"StrictMode";case D:return"Suspense";case F:return"SuspenseList";case U:return"Activity";case W:return"ViewTransition"}if("object"===typeof e)switch(e.$$typeof){case P:return"Portal";case j:return e.displayName||"Context";case L:return(e._context.displayName||"Context")+".Consumer";case I:var t=e.render;return(e=e.displayName)||(e=""!==(e=t.displayName||t.name||"")?"ForwardRef("+e+")":"ForwardRef"),e;case A:return null!==(t=e.displayName||null)?t:Y(e.type)||"Memo";case M:t=e._payload,e=e._init;try{return Y(e(t))}catch(n){}}return null}var G=Array.isArray,K=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,J=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Z={pending:!1,data:null,method:null,action:null},ee=[],te=-1;function ne(e){return{current:e}}function re(e){0>te||(e.current=ee[te],ee[te]=null,te--)}function ae(e,t){te++,ee[te]=e.current,e.current=t}var oe,ie,le=ne(null),se=ne(null),ue=ne(null),ce=ne(null);function de(e,t){switch(ae(ue,t),ae(se,e),ae(le,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Af(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)e=Mf(t=Af(t),e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}re(le),ae(le,e)}function fe(){re(le),re(se),re(ue)}function pe(e){var t=e.memoizedState;null!==t&&(hh._currentValue=t.memoizedState,ae(ce,e));var n=Mf(t=le.current,e.type);t!==n&&(ae(se,e),ae(le,n))}function he(e){se.current===e&&(re(le),re(se)),ce.current===e&&(re(ce),hh._currentValue=Z)}function me(e){if(void 0===oe)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);oe=t&&t[1]||"",ie=-1<n.stack.indexOf("\n    at")?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return"\n"+oe+e+ie}var ge=!1;function ye(e,t){if(!e||ge)return"";ge=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),"object"===typeof Reflect&&Reflect.construct){try{Reflect.construct(n,[])}catch(o){var r=o}Reflect.construct(e,[],n)}else{try{n.call()}catch(i){r=i}n=!1;try{var a=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(void 0!==a?Object.defineProperty(e.prototype,"props",a):delete e.prototype.props)}}}else{try{throw Error()}catch(l){r=l}(n=e())&&"function"===typeof n.catch&&n.catch(function(){})}}catch(s){if(s&&r&&"string"===typeof s.stack)return[s.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=r.DetermineComponentFrameRoot(),i=o[0],l=o[1];if(i&&l){var s=i.split("\n"),u=l.split("\n");for(a=r=0;r<s.length&&!s[r].includes("DetermineComponentFrameRoot");)r++;for(;a<u.length&&!u[a].includes("DetermineComponentFrameRoot");)a++;if(r===s.length||a===u.length)for(r=s.length-1,a=u.length-1;1<=r&&0<=a&&s[r]!==u[a];)a--;for(;1<=r&&0<=a;r--,a--)if(s[r]!==u[a]){if(1!==r||1!==a)do{if(r--,0>--a||s[r]!==u[a]){var c="\n"+s[r].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}}while(1<=r&&0<=a);break}}}finally{ge=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?me(n):""}function be(e,t){switch(e.tag){case 26:case 27:case 5:return me(e.type);case 16:return me("Lazy");case 13:return e.child!==t&&null!==t?me("Suspense Fallback"):me("Suspense");case 19:return me("SuspenseList");case 0:case 15:return ye(e.type,!1);case 11:return ye(e.type.render,!1);case 1:return ye(e.type,!0);case 31:return me("Activity");case 30:return me("ViewTransition");default:return""}}function ve(e){try{var t="",n=null;do{t+=be(e,n),n=e,e=e.return}while(e);return t}catch(r){return"\nError generating stack: "+r.message+"\n"+r.stack}}var xe=Object.prototype.hasOwnProperty,we=n.unstable_scheduleCallback,ke=n.unstable_cancelCallback,Se=n.unstable_shouldYield,_e=n.unstable_requestPaint,Ee=n.unstable_now,Te=n.unstable_getCurrentPriorityLevel,Ce=n.unstable_ImmediatePriority,Ne=n.unstable_UserBlockingPriority,ze=n.unstable_NormalPriority,Pe=n.unstable_LowPriority,Oe=n.unstable_IdlePriority,Re=n.log,$e=n.unstable_setDisableYieldValue,Le=null,je=null;function Ie(e){if("function"===typeof Re&&$e(e),je&&"function"===typeof je.setStrictMode)try{je.setStrictMode(Le,e)}catch(t){}}var De=Math.clz32?Math.clz32:function(e){return 0===(e>>>=0)?32:31-(Fe(e)/Ae|0)|0},Fe=Math.log,Ae=Math.LN2;var Me=256,Ue=262144,He=4194304;function Be(e){var t=42&e;if(0!==t)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return 3932160&e;case 4194304:case 8388608:case 16777216:case 33554432:return 62914560&e;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function We(e,t,n){var r=e.pendingLanes;if(0===r)return 0;var a=0,o=e.suspendedLanes,i=e.pingedLanes;e=e.warmLanes;var l=134217727&r;return 0!==l?0!==(r=l&~o)?a=Be(r):0!==(i&=l)?a=Be(i):n||0!==(n=l&~e)&&(a=Be(n)):0!==(l=r&~o)?a=Be(l):0!==i?a=Be(i):n||0!==(n=r&~e)&&(a=Be(n)),0===a?0:0!==t&&t!==a&&0===(t&o)&&((o=a&-a)>=(n=t&-t)||32===o&&0!==(4194048&n))?t:a}function Ve(e,t){return 0===(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)}function qe(e,t){0!==(8&t)&&(t|=32&t);var n=e.entangledLanes;if(0!==n)for(e=e.entanglements,n&=t;0<n;){var r=31-De(n),a=1<<r;t|=e[r],n&=~a}return t}function Qe(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function Xe(){var e=He;return 0===(62914560&(He<<=1))&&(He=4194304),e}function Ye(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function Ge(e,t){e.pendingLanes|=t,268435456!==t&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Ke(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-De(t);e.entangledLanes|=t,e.entanglements[r]=1073741824|e.entanglements[r]|261930&n}function Je(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-De(n),a=1<<r;a&t|e[r]&t&&(e[r]|=t),n&=~a}}function Ze(e,t){var n=t&-t;return 0!==((n=0!==(42&n)?1:et(n))&(e.suspendedLanes|t))?0:n}function et(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function tt(e){return 2<(e&=-e)?8<e?0!==(134217727&e)?32:268435456:8:2}function nt(){var e=J.p;return 0!==e?e:void 0===(e=window.event)?32:Ph(e.type)}function rt(e,t){var n=J.p;try{return J.p=e,t()}finally{J.p=n}}var at=Math.random().toString(36).slice(2),ot="__reactFiber$"+at,it="__reactProps$"+at,lt="__reactContainer$"+at,st="__reactEvents$"+at,ut="__reactListeners$"+at,ct="__reactHandles$"+at,dt="__reactResources$"+at,ft="__reactMarker$"+at,pt="__reactLoad$"+at;function ht(e){delete e[ot],delete e[it],delete e[ut],delete e[ct]}function mt(e){var t;if(t=e[ot])return t;for(var n=e.parentNode;n;){if(t=n[lt]||n[ot]){if(n=t.alternate,null!==t.child||null!==n&&null!==n.child)for(e=Lp(e);null!==e;){if(n=e[ot])return n;e=Lp(e)}return t}n=(e=n).parentNode}return null}function gt(e){if(e=e[ot]||e[lt]){var t=e.tag;if(5===t||6===t||13===t||31===t||26===t||27===t||3===t)return e}return null}function yt(e){var t=e.tag;if(5===t||26===t||27===t||6===t)return e.stateNode;throw Error(o(33))}function bt(e){var t=e[dt];return t||(t=e[dt]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function vt(e){e[ft]=!0}function xt(e){e[pt]=void 0}var wt=new Set,kt={};function St(e,t){_t(e,t),_t(e+"Capture",t)}function _t(e,t){for(kt[e]=t,e=0;e<t.length;e++)wt.add(t[e])}var Et=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Tt={},Ct={};var Nt=!1;function zt(){var e=Nt;return Nt=!1,e}function Pt(e,t,n){if(a=t,xe.call(Ct,a)||!xe.call(Tt,a)&&(Et.test(a)?Ct[a]=!0:(Tt[a]=!0,0)))if(null===n)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":return void e.removeAttribute(t);case"boolean":var r=t.toLowerCase().slice(0,5);if("data-"!==r&&"aria-"!==r)return void e.removeAttribute(t)}e.setAttribute(t,n)}var a}function Ot(e,t,n){if(null===n)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":return void e.removeAttribute(t)}e.setAttribute(t,n)}}function Rt(e,t,n,r){if(null===r)e.removeAttribute(n);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":return void e.removeAttribute(n)}e.setAttributeNS(t,n,r)}}function $t(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":case"object":return e;default:return""}}function Lt(e){var t=e.type;return(e=e.nodeName)&&"input"===e.toLowerCase()&&("checkbox"===t||"radio"===t)}function jt(e){if(!e._valueTracker){var t=Lt(e)?"checked":"value";e._valueTracker=function(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&"undefined"!==typeof r&&"function"===typeof r.get&&"function"===typeof r.set){var a=r.get,o=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return a.call(this)},set:function(e){n=""+e,o.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=""+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}(e,t,""+e[t])}}function It(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r="";return e&&(r=Lt(e)?e.checked?"true":"false":e.value),(e=r)!==n&&(t.setValue(e),!0)}var Dt=/[\n"\\]/g;function Ft(e){return e.replace(Dt,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function At(e,t,n,r,a,o,i,l){e.name="",null!=i&&"function"!==typeof i&&"symbol"!==typeof i&&"boolean"!==typeof i?e.type=i:e.removeAttribute("type"),null!=t?"number"===i?(0===t&&""===e.value||e.value!=t)&&(e.value=""+$t(t)):e.value!==""+$t(t)&&(e.value=""+$t(t)):"submit"!==i&&"reset"!==i||e.removeAttribute("value"),null!=t?"number"===i&&e.value==t?Ut(e,$t(e.value)):Ut(e,$t(t)):null!=n?Ut(e,$t(n)):null!=r&&e.removeAttribute("value"),null==a&&null!=o&&(e.defaultChecked=!!o),null!=a&&(e.checked=a&&"function"!==typeof a&&"symbol"!==typeof a),null!=l&&"function"!==typeof l&&"symbol"!==typeof l&&"boolean"!==typeof l?e.name=""+$t(l):e.removeAttribute("name")}function Mt(e,t,n,r,a,o,i,l){if(null!=o&&"function"!==typeof o&&"symbol"!==typeof o&&"boolean"!==typeof o&&(e.type=o),null!=t||null!=n){if(!("submit"!==o&&"reset"!==o||void 0!==t&&null!==t))return void jt(e);n=null!=n?""+$t(n):"",t=null!=t?""+$t(t):n,l||t===e.value||(e.value=t),e.defaultValue=t}r="function"!==typeof(r=null!=r?r:a)&&"symbol"!==typeof r&&!!r,e.checked=l?e.checked:!!r,e.defaultChecked=!!r,null!=i&&"function"!==typeof i&&"symbol"!==typeof i&&"boolean"!==typeof i&&(e.name=i),jt(e)}function Ut(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function Ht(e,t,n,r){if(e=e.options,t){t={};for(var a=0;a<n.length;a++)t["$"+n[a]]=!0;for(n=0;n<e.length;n++)a=t.hasOwnProperty("$"+e[n].value),e[n].selected!==a&&(e[n].selected=a),a&&r&&(e[n].defaultSelected=!0)}else{for(n=""+$t(n),t=null,a=0;a<e.length;a++){if(e[a].value===n)return e[a].selected=!0,void(r&&(e[a].defaultSelected=!0));null!==t||e[a].disabled||(t=e[a])}null!==t&&(t.selected=!0)}}function Bt(e,t,n){null==t||((t=""+$t(t))!==e.value&&(e.value=t),null!=n)?e.defaultValue=null!=n?""+$t(n):"":e.defaultValue!==t&&(e.defaultValue=t)}function Wt(e,t,n,r){if(null==t){if(null!=r){if(null!=n)throw Error(o(92));if(G(r)){if(1<r.length)throw Error(o(93));r=r[0]}n=r}null==n&&(n=""),t=n}n=$t(t),e.defaultValue=n,(r=e.textContent)===n&&""!==r&&null!==r&&(e.value=r),jt(e)}function Vt(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&3===n.nodeType)return void(n.nodeValue=t)}e.textContent=t}var qt=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Qt(e,t,n){var r=0===t.indexOf("--");null==n||"boolean"===typeof n||""===n?r?e.setProperty(t,""):"float"===t?e.cssFloat="":e[t]="":r?e.setProperty(t,n):"number"!==typeof n||0===n||qt.has(t)?"float"===t?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function Xt(e,t,n){if(null!=t&&"object"!==typeof t)throw Error(o(62));if(e=e.style,null!=n){for(var r in n)!n.hasOwnProperty(r)||null!=t&&t.hasOwnProperty(r)||(0===r.indexOf("--")?e.setProperty(r,""):"float"===r?e.cssFloat="":e[r]="",Nt=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(Qt(e,a,r),Nt=!0)}else for(var i in t)t.hasOwnProperty(i)&&Qt(e,i,t[i])}function Yt(e){if(-1===e.indexOf("-"))return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gt=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Kt=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Jt(e){return Kt.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Zt(){}var en=null;function tn(e){return(e=e.target||e.srcElement||window).correspondingUseElement&&(e=e.correspondingUseElement),3===e.nodeType?e.parentNode:e}var nn=null,rn=null;function an(e){var t=gt(e);if(t&&(e=t.stateNode)){var n=e[it]||null;e:switch(e=t.stateNode,t.type){case"input":if(At(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,"radio"===n.type&&null!=t){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ft(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[it]||null;if(!a)throw Error(o(90));At(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)(r=n[t]).form===e.form&&It(r)}break e;case"textarea":Bt(e,n.value,n.defaultValue);break e;case"select":null!=(t=n.value)&&Ht(e,!!n.multiple,t,!1)}}}var on=!1;function ln(e,t,n){if(on)return e(t,n);on=!0;try{return e(t)}finally{if(on=!1,(null!==nn||null!==rn)&&(bd(),nn&&(t=nn,e=rn,rn=nn=null,an(t),e)))for(t=0;t<e.length;t++)an(e[t])}}function sn(e,t){var n=e.stateNode;if(null===n)return null;var r=n[it]||null;if(null===r)return null;n=r[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(r=!("button"===(e=e.type)||"input"===e||"select"===e||"textarea"===e)),e=!r;break e;default:e=!1}if(e)return null;if(n&&"function"!==typeof n)throw Error(o(231,t,typeof n));return n}var un=!("undefined"===typeof window||"undefined"===typeof window.document||"undefined"===typeof window.document.createElement),cn=!1;if(un)try{var dn={};Object.defineProperty(dn,"passive",{get:function(){cn=!0}}),window.addEventListener("test",dn,dn),window.removeEventListener("test",dn,dn)}catch(tm){cn=!1}var fn=null,pn=null,hn=null;function mn(){if(hn)return hn;var e,t,n=pn,r=n.length,a="value"in fn?fn.value:fn.textContent,o=a.length;for(e=0;e<r&&n[e]===a[e];e++);var i=r-e;for(t=1;t<=i&&n[r-t]===a[o-t];t++);return hn=a.slice(e,1<t?1-t:void 0)}function gn(e){var t=e.keyCode;return"charCode"in e?0===(e=e.charCode)&&13===t&&(e=13):e=t,10===e&&(e=13),32<=e||13===e?e:0}function yn(){return!0}function bn(){return!1}function vn(e){function t(t,n,r,a,o){for(var i in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=a,this.target=o,this.currentTarget=null,e)e.hasOwnProperty(i)&&(t=e[i],this[i]=t?t(a):a[i]);return this.isDefaultPrevented=(null!=a.defaultPrevented?a.defaultPrevented:!1===a.returnValue)?yn:bn,this.isPropagationStopped=bn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():"unknown"!==typeof e.returnValue&&(e.returnValue=!1),this.isDefaultPrevented=yn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():"unknown"!==typeof e.cancelBubble&&(e.cancelBubble=!0),this.isPropagationStopped=yn)},persist:function(){},isPersistent:yn}),t}var xn,wn,kn,Sn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_n=vn(Sn),En=C({},Sn,{view:0,detail:0}),Tn=vn(En),Cn=C({},En,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fn,button:0,buttons:0,relatedTarget:function(e){return void 0===e.relatedTarget?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==kn&&(kn&&"mousemove"===e.type?(xn=e.screenX-kn.screenX,wn=e.screenY-kn.screenY):wn=xn=0,kn=e),xn)},movementY:function(e){return"movementY"in e?e.movementY:wn}}),Nn=vn(Cn),zn=vn(C({},Cn,{dataTransfer:0})),Pn=vn(C({},En,{relatedTarget:0})),On=vn(C({},Sn,{animationName:0,elapsedTime:0,pseudoElement:0})),Rn=vn(C({},Sn,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}})),$n=vn(C({},Sn,{data:0})),Ln={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},jn={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},In={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Dn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):!!(e=In[e])&&!!t[e]}function Fn(){return Dn}var An=vn(C({},En,{key:function(e){if(e.key){var t=Ln[e.key]||e.key;if("Unidentified"!==t)return t}return"keypress"===e.type?13===(e=gn(e))?"Enter":String.fromCharCode(e):"keydown"===e.type||"keyup"===e.type?jn[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fn,charCode:function(e){return"keypress"===e.type?gn(e):0},keyCode:function(e){return"keydown"===e.type||"keyup"===e.type?e.keyCode:0},which:function(e){return"keypress"===e.type?gn(e):"keydown"===e.type||"keyup"===e.type?e.keyCode:0}})),Mn=vn(C({},Cn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Un=vn(C({},Sn,{submitter:0})),Hn=vn(C({},En,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fn})),Bn=vn(C({},Sn,{propertyName:0,elapsedTime:0,pseudoElement:0})),Wn=vn(C({},Cn,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),Vn=vn(C({},Sn,{newState:0,oldState:0,source:0})),qn=[9,13,27,32],Qn=un&&"CompositionEvent"in window,Xn=null;un&&"documentMode"in document&&(Xn=document.documentMode);var Yn=un&&"TextEvent"in window&&!Xn,Gn=un&&(!Qn||Xn&&8<Xn&&11>=Xn),Kn=String.fromCharCode(32),Jn=!1;function Zn(e,t){switch(e){case"keyup":return-1!==qn.indexOf(t.keyCode);case"keydown":return 229!==t.keyCode;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function er(e){return"object"===typeof(e=e.detail)&&"data"in e?e.data:null}var tr=!1;var nr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return"input"===t?!!nr[e.type]:"textarea"===t}function ar(e,t,n,r){nn?rn?rn.push(r):rn=[r]:nn=r,0<(t=_f(t,"onChange")).length&&(n=new _n("onChange","change",null,n,r),e.push({event:n,listeners:t}))}var or=null,ir=null;function lr(e){gf(e,0)}function sr(e){if(It(yt(e)))return e}function ur(e,t){if("change"===e)return t}var cr=!1;if(un){var dr;if(un){var fr="oninput"in document;if(!fr){var pr=document.createElement("div");pr.setAttribute("oninput","return;"),fr="function"===typeof pr.oninput}dr=fr}else dr=!1;cr=dr&&(!document.documentMode||9<document.documentMode)}function hr(){or&&(or.detachEvent("onpropertychange",mr),ir=or=null)}function mr(e){if("value"===e.propertyName&&sr(ir)){var t=[];ar(t,ir,e,tn(e)),ln(lr,t)}}function gr(e,t,n){"focusin"===e?(hr(),ir=n,(or=t).attachEvent("onpropertychange",mr)):"focusout"===e&&hr()}function yr(e){if("selectionchange"===e||"keyup"===e||"keydown"===e)return sr(ir)}function br(e,t){if("click"===e)return sr(t)}function vr(e,t){if("input"===e||"change"===e)return sr(t)}var xr="function"===typeof Object.is?Object.is:function(e,t){return e===t&&(0!==e||1/e===1/t)||e!==e&&t!==t};function wr(e,t){if(xr(e,t))return!0;if("object"!==typeof e||null===e||"object"!==typeof t||null===t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var a=n[r];if(!xe.call(t,a)||!xr(e[a],t[a]))return!1}return!0}function kr(e){if("undefined"===typeof(e=e||("undefined"!==typeof document?document:void 0)))return null;try{return e.activeElement||e.body}catch(t){return e.body}}function Sr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function _r(e,t){var n,r=Sr(e);for(e=0;r;){if(3===r.nodeType){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=Sr(r)}}function Er(e,t){return!(!e||!t)&&(e===t||(!e||3!==e.nodeType)&&(t&&3===t.nodeType?Er(e,t.parentNode):"contains"in e?e.contains(t):!!e.compareDocumentPosition&&!!(16&e.compareDocumentPosition(t))))}function Tr(e){for(var t=kr((e=null!=e&&null!=e.ownerDocument&&null!=e.ownerDocument.defaultView?e.ownerDocument.defaultView:window).document);t instanceof e.HTMLIFrameElement;){try{var n="string"===typeof t.contentWindow.location.href}catch(r){n=!1}if(!n)break;t=kr((e=t.contentWindow).document)}return t}function Cr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&("input"===t&&("text"===e.type||"search"===e.type||"tel"===e.type||"url"===e.type||"password"===e.type)||"textarea"===t||"true"===e.contentEditable)}var Nr=un&&"documentMode"in document&&11>=document.documentMode,zr=null,Pr=null,Or=null,Rr=!1;function $r(e,t,n){var r=n.window===n?n.document:9===n.nodeType?n:n.ownerDocument;Rr||null==zr||zr!==kr(r)||("selectionStart"in(r=zr)&&Cr(r)?r={start:r.selectionStart,end:r.selectionEnd}:r={anchorNode:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection()).anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset},Or&&wr(Or,r)||(Or=r,0<(r=_f(Pr,"onSelect")).length&&(t=new _n("onSelect","select",null,t,n),e.push({event:t,listeners:r}),t.target=zr)))}function Lr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var jr={animationend:Lr("Animation","AnimationEnd"),animationiteration:Lr("Animation","AnimationIteration"),animationstart:Lr("Animation","AnimationStart"),transitionrun:Lr("Transition","TransitionRun"),transitionstart:Lr("Transition","TransitionStart"),transitioncancel:Lr("Transition","TransitionCancel"),transitionend:Lr("Transition","TransitionEnd")},Ir={},Dr={};function Fr(e){if(Ir[e])return Ir[e];if(!jr[e])return e;var t,n=jr[e];for(t in n)if(n.hasOwnProperty(t)&&t in Dr)return Ir[e]=n[t];return e}un&&(Dr=document.createElement("div").style,"AnimationEvent"in window||(delete jr.animationend.animation,delete jr.animationiteration.animation,delete jr.animationstart.animation),"TransitionEvent"in window||delete jr.transitionend.transition);var Ar=Fr("animationend"),Mr=Fr("animationiteration"),Ur=Fr("animationstart"),Hr=Fr("transitionrun"),Br=Fr("transitionstart"),Wr=Fr("transitioncancel"),Vr=Fr("transitionend"),qr=new Map,Qr="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Xr(e,t){qr.set(e,t),St(t,[e])}Qr.push("scrollEnd");var Yr=0;function Gr(e,t){return null!=e.name&&"auto"!==e.name?e.name:null!==t.autoName?t.autoName:(e="_"+(e=Zc.identifierPrefix)+"t_"+(Yr++).toString(32)+"_",t.autoName=e)}function Kr(e){if(null==e||"string"===typeof e)return e;var t=null,n=ld;if(null!==n)for(var r=0;r<n.length;r++){var a=e[n[r]];if(null!=a){if("none"===a)return"none";t=null==t?a:t+" "+a}}return null==t?e.default:t}function Jr(e,t){return e=Kr(e),null==(t=Kr(t))?"auto"===e?null:e:"auto"===t?null:t}var Zr="function"===typeof reportError?reportError:function(e){if("object"===typeof window&&"function"===typeof window.ErrorEvent){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:"object"===typeof e&&null!==e&&"string"===typeof e.message?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if("object"===typeof process&&"function"===typeof process.emit)return void process.emit("uncaughtException",e);console.error(e)},ea=[],ta=0,na=0;function ra(){for(var e=ta,t=na=ta=0;t<e;){var n=ea[t];ea[t++]=null;var r=ea[t];ea[t++]=null;var a=ea[t];ea[t++]=null;var o=ea[t];if(ea[t++]=null,null!==r&&null!==a){var i=r.pending;null===i?a.next=a:(a.next=i.next,i.next=a),r.pending=a}0!==o&&la(n,a,o)}}function aa(e,t,n,r){ea[ta++]=e,ea[ta++]=t,ea[ta++]=n,ea[ta++]=r,na|=r,e.lanes|=r,null!==(e=e.alternate)&&(e.lanes|=r)}function oa(e,t,n,r){return aa(e,t,n,r),sa(e)}function ia(e,t){return aa(e,null,null,t),sa(e)}function la(e,t,n){e.lanes|=n;var r=e.alternate;null!==r&&(r.lanes|=n);for(var a=!1,o=e.return;null!==o;)o.childLanes|=n,null!==(r=o.alternate)&&(r.childLanes|=n),22===o.tag&&(null===(e=o.stateNode)||1&e._visibility||(a=!0)),e=o,o=o.return;return 3===e.tag?(o=e.stateNode,a&&null!==t&&(a=31-De(n),null===(r=(e=o.hiddenUpdates)[a])?e[a]=[t]:r.push(t),t.lane=536870912|n),o):null}function sa(e){if(50<sd)throw sd=0,ud=null,Error(o(185));for(var t=e.return;null!==t;)t=(e=t).return;return 3===e.tag?e.stateNode:null}var ua={};function ca(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function da(e,t,n,r){return new ca(e,t,n,r)}function fa(e){return!(!(e=e.prototype)||!e.isReactComponent)}function pa(e,t){var n=e.alternate;return null===n?((n=da(e.tag,t,e.key,e.mode)).elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=1206910976&e.flags,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=null===t?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function ha(e,t){e.flags&=1206910978;var n=e.alternate;return null===n?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=null===t?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function ma(e,t,n,r,a,i){var l=0;if("function"===typeof(r=e))fa(r)&&(l=1);else if("string"===typeof r)l=function(e,t,n){if(1===n||null!=t.itemProp)return!1;switch(e){case"meta":case"title":return!0;case"style":if("string"!==typeof t.precedence||"string"!==typeof t.href||""===t.href)break;return!0;case"link":if("string"!==typeof t.rel||"string"!==typeof t.href||""===t.href||t.onLoad||t.onError)break;return"stylesheet"!==t.rel||(e=t.disabled,"string"===typeof t.precedence&&null==e);case"script":if(t.async&&"function"!==typeof t.async&&"symbol"!==typeof t.async&&!t.onLoad&&!t.onError&&t.src&&"string"===typeof t.src)return!0}return!1}(e,n,le.current)?26:"html"===e||"head"===e||"body"===e?27:5;else e:switch(r){case U:return(e=da(31,n,t,a)).elementType=U,e.lanes=i,e;case O:return ga(n.children,a,i,t);case R:l=8,a|=24;break;case $:return(e=da(12,n,t,2|a)).elementType=$,e.lanes=i,e;case D:return(e=da(13,n,t,a)).elementType=D,e.lanes=i,e;case F:return(e=da(19,n,t,a)).elementType=F,e.lanes=i,e;case H:case W:return(e=da(30,n,t,e=32|a)).elementType=W,e.lanes=i,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if("object"===typeof r&&null!==r)switch(r.$$typeof){case j:l=10;break e;case L:l=9;break e;case I:l=11;break e;case A:l=14;break e;case M:l=16,r=null;break e}l=29,n=Error(o(130,null===e?"null":typeof e,"")),r=null}return(t=da(l,n,t,a)).elementType=e,t.type=r,t.lanes=i,t}function ga(e,t,n,r){return(e=da(7,e,r,t)).lanes=n,e}function ya(e,t,n){return(e=da(6,e,null,t)).lanes=n,e}function ba(e){var t=da(18,null,null,0);return t.stateNode=e,t}function va(e,t,n){return(t=da(4,null!==e.children?e.children:[],e.key,t)).lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var xa=new WeakMap;function wa(e,t){if("object"===typeof e&&null!==e){var n=xa.get(e);return void 0!==n?n:(t={value:e,source:t,stack:ve(t)},xa.set(e,t),t)}return{value:e,source:t,stack:ve(t)}}var ka=[],Sa=0,_a=null,Ea=0,Ta=[],Ca=0,Na=null,za=1,Pa="";function Oa(e,t){ka[Sa++]=Ea,ka[Sa++]=_a,_a=e,Ea=t}function Ra(e,t,n){Ta[Ca++]=za,Ta[Ca++]=Pa,Ta[Ca++]=Na,Na=e;var r=za;e=Pa;var a=32-De(r)-1;r&=~(1<<a),n+=1;var o=32-De(t)+a;if(30<o){var i=a-a%5;o=(r&(1<<i)-1).toString(32),r>>=i,a-=i,za=1<<32-De(t)+a|n<<a|r,Pa=o+e}else za=1<<o|n<<a|r,Pa=e}function $a(e){null!==e.return&&(Oa(e,1),Ra(e,1,0))}function La(e){for(;e===_a;)_a=ka[--Sa],ka[Sa]=null,Ea=ka[--Sa],ka[Sa]=null;for(;e===Na;)Na=Ta[--Ca],Ta[Ca]=null,Pa=Ta[--Ca],Ta[Ca]=null,za=Ta[--Ca],Ta[Ca]=null}function ja(e,t){Ta[Ca++]=za,Ta[Ca++]=Pa,Ta[Ca++]=Na,za=t.id,Pa=t.overflow,Na=e}var Ia=null,Da=null,Fa=!1,Aa=null,Ma=!1,Ua=Error(o(519));function Ha(e){throw Xa(wa(Error(o(418,1<arguments.length&&void 0!==arguments[1]&&arguments[1]?"text":"HTML","")),e)),Ua}function Ba(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[ot]=e,t[it]=r,n){case"dialog":yf("cancel",t),yf("close",t);break;case"iframe":case"object":case"embed":yf("load",t);break;case"video":case"audio":for(n=0;n<hf.length;n++)yf(hf[n],t);break;case"source":yf("error",t);break;case"img":case"image":case"link":yf("error",t),yf("load",t);break;case"details":yf("toggle",t);break;case"input":yf("invalid",t),Mt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":yf("invalid",t);break;case"textarea":yf("invalid",t),Wt(t,r.value,r.defaultValue,r.children)}"string"!==typeof(n=r.children)&&"number"!==typeof n&&"bigint"!==typeof n||t.textContent===""+n||!0===r.suppressHydrationWarning||Pf(t.textContent,n)?(null!=r.popover&&(yf("beforetoggle",t),yf("toggle",t)),null!=r.onScroll&&yf("scroll",t),null!=r.onScrollEnd&&yf("scrollend",t),null!=r.onClick&&(t.onclick=Zt),t=!0):t=!1,t||Ha(e,!0)}function Wa(e){for(Ia=e.return;Ia;)switch(Ia.tag){case 5:case 31:case 13:return void(Ma=!1);case 27:case 3:return void(Ma=!0);default:Ia=Ia.return}}function Va(e){if(e!==Ia)return!1;if(!Fa)return Wa(e),Fa=!0,!1;var t,n=e.tag;if((t=3!==n&&27!==n)&&((t=5===n)&&(t=!("form"!==(t=e.type)&&"button"!==t)||Hf(e.type,e.memoizedProps)),t=!t),t&&Da&&Ha(e),Wa(e),13===n){if(!(e=null!==(e=e.memoizedState)?e.dehydrated:null))throw Error(o(317));Da=$p(e)}else if(31===n){if(!(e=null!==(e=e.memoizedState)?e.dehydrated:null))throw Error(o(317));Da=$p(e)}else 27===n?(n=Da,Gf(e.type)?(e=Rp,Rp=null,Da=e):Da=n):Da=Ia?Op(e.stateNode.nextSibling):null;return!0}function qa(){Da=Ia=null,Fa=!1}function Qa(){var e=Aa;return null!==e&&(null===Vc?Vc=e:Vc.push.apply(Vc,e),Aa=null),e}function Xa(e){null===Aa?Aa=[e]:Aa.push(e)}var Ya=ne(null),Ga=null,Ka=null;function Ja(e,t,n){ae(Ya,t._currentValue),t._currentValue=n}function Za(e){e._currentValue=Ya.current,re(Ya)}function eo(e,t,n){for(;null!==e;){var r=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,null!==r&&(r.childLanes|=t)):null!==r&&(r.childLanes&t)!==t&&(r.childLanes|=t),e===n)break;e=e.return}}function to(e,t,n,r){var a=e.child;for(null!==a&&(a.return=e);null!==a;){var i=a.dependencies;if(null!==i){var l=a.child;i=i.firstContext;e:for(;null!==i;){var s=i;i=a;for(var u=0;u<t.length;u++)if(s.context===t[u]){i.lanes|=n,null!==(s=i.alternate)&&(s.lanes|=n),eo(i.return,n,e),r||(l=null);break e}i=s.next}}else if(18===a.tag){if(null===(l=a.return))throw Error(o(341));l.lanes|=n,null!==(i=l.alternate)&&(i.lanes|=n),eo(l,n,e),l=null}else 13===a.tag&&null!==a.memoizedState&&null===a.memoizedState.dehydrated?(a.lanes|=n,null!==(l=a.alternate)&&(l.lanes|=n),eo(a.return,n,e),l=null!==(l=a.child)?l.sibling:null):l=a.child;if(null!==l)l.return=a;else for(l=a;null!==l;){if(l===e){l=null;break}if(null!==(a=l.sibling)){a.return=l.return,l=a;break}l=l.return}a=l}}function no(e,t,n,r){e=null;for(var a=t,i=!1;null!==a;){if(!i)if(0!==(524288&a.flags))i=!0;else if(0!==(262144&a.flags))break;if(10===a.tag){var l=a.alternate;if(null===l)throw Error(o(387));if(null!==(l=l.memoizedProps)){var s=a.type;xr(a.pendingProps.value,l.value)||(null!==e?e.push(s):e=[s])}}else if(a===ce.current){if(null===(l=a.alternate))throw Error(o(387));l.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(null!==e?e.push(hh):e=[hh])}a=a.return}return null!==e&&to(t,e,n,r),t.flags|=262144,null!==e}function ro(e){for(e=e.firstContext;null!==e;){if(!xr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ao(e){Ga=e,Ka=null,null!==(e=e.dependencies)&&(e.firstContext=null)}function oo(e){return lo(Ga,e)}function io(e,t){return null===Ga&&ao(e),lo(e,t)}function lo(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},null===Ka){if(null===e)throw Error(o(308));Ka=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Ka=Ka.next=t;return n}var so="undefined"!==typeof AbortController?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},uo=n.unstable_scheduleCallback,co=n.unstable_NormalPriority,fo={$$typeof:j,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function po(){return{controller:new so,data:new Map,refCount:0}}function ho(e){e.refCount--,0===e.refCount&&uo(co,function(){e.controller.abort()})}function mo(e,t){if(0!==(4194048&e.pendingLanes)){var n=e.transitionTypes;for(null===n&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];-1===n.indexOf(r)&&n.push(r)}}}var go=null;var yo=null,bo=0,vo=0,xo=null;function wo(){if(0===--bo&&(go=null,null!==yo)){null!==xo&&(xo.status="fulfilled");var e=yo;yo=null,vo=0,xo=null;for(var t=0;t<e.length;t++)(0,e[t])()}}var ko=K.S;K.S=function(e,t){if(Xc=Ee(),"object"===typeof t&&null!==t&&"function"===typeof t.then&&function(e,t){if(null===yo){var n=yo=[];bo=0,vo=cf(),xo={status:"pending",value:void 0,then:function(e){n.push(e)}}}bo++,t.then(wo,wo)}(0,t),null!==go)for(var n=Gd;null!==n;)mo(n,go),n=n.next;if(null!==(n=e.types)){for(var r=Gd;null!==r;)mo(r,n),r=r.next;if(0!==vo){null===(r=go)&&(r=go=[]);for(var a=0;a<n.length;a++){var o=n[a];-1===r.indexOf(o)&&r.push(o)}}}null!==ko&&ko(e,t)};var So=ne(null);function _o(){var e=So.current;return null!==e?e:zc.pooledCache}function Eo(e,t){ae(So,null===t?So.current:t.pool)}function To(){var e=_o();return null===e?null:{parent:fo._currentValue,pool:e}}var Co=Error(o(460)),No=Error(o(474)),zo=Error(o(542)),Po={then:function(){}};function Oo(e){return"fulfilled"===(e=e.status)||"rejected"===e}function Ro(e,t,n){switch(void 0===(n=e[n])?e.push(t):n!==t&&(t.then(Zt,Zt),t=n),t.status){case"fulfilled":return t.value;case"rejected":if(Io(e=t.reason),void 0===e&&!("reason"in t))throw Error(o(600));throw e;default:if("string"===typeof t.status)t.then(Zt,Zt);else{if(null!==(e=zc)&&100<e.shellSuspendCounter)throw Error(o(482));(e=t).status="pending",e.then(function(e){if("pending"===t.status){var n=t;n.status="fulfilled",n.value=e}},function(e){if("pending"===t.status){var n=t;n.status="rejected",n.reason=e}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw Io(e=t.reason),e}throw Lo=t,Co}}function $o(e){try{return(0,e._init)(e._payload)}catch(t){if(null!==t&&"object"===typeof t&&"function"===typeof t.then)throw Lo=t,Co;throw t}}var Lo=null;function jo(){if(null===Lo)throw Error(o(459));var e=Lo;return Lo=null,e}function Io(e){if(e===Co||e===zo)throw Error(o(483))}var Do=null,Fo=0;function Ao(e){var t=Fo;return Fo+=1,null===Do&&(Do=[]),Ro(Do,e,t)}function Mo(e,t){t=t.props.ref,e.ref=void 0!==t?t:null}function Uo(e,t){if(t.$$typeof===N)throw Error(o(525));throw e=Object.prototype.toString.call(t),Error(o(31,"[object Object]"===e?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ho(e){function t(t,n){if(e){var r=t.deletions;null===r?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;null!==r;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;null!==e;)null===e.key?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return(e=pa(e,t)).index=0,e.sibling=null,e}function i(t,n,r){return t.index=r,e?null!==(r=t.alternate)?(r=r.index)<n?(t.flags|=2,n):r:(t.flags|=134217730,n):(t.flags|=1048576,n)}function l(t){return e&&null===t.alternate&&(t.flags|=134217730),t}function s(e,t,n,r){return null===t||6!==t.tag?((t=ya(n,e.mode,r)).return=e,t):((t=a(t,n)).return=e,t)}function u(e,t,n,r){var o=n.type;return o===O?(Mo(e=d(e,t,n.props.children,r,n.key),n),e):null!==t&&(t.elementType===o||"object"===typeof o&&null!==o&&o.$$typeof===M&&$o(o)===t.type)?(Mo(t=a(t,n.props),n),t.return=e,t):(Mo(t=ma(n.type,n.key,n.props,null,e.mode,r),n),t.return=e,t)}function c(e,t,n,r){return null===t||4!==t.tag||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?((t=va(n,e.mode,r)).return=e,t):((t=a(t,n.children||[])).return=e,t)}function d(e,t,n,r,o){return null===t||7!==t.tag?((t=ga(n,e.mode,r,o)).return=e,t):((t=a(t,n)).return=e,t)}function f(e,t,n){if("string"===typeof t&&""!==t||"number"===typeof t||"bigint"===typeof t)return(t=ya(""+t,e.mode,n)).return=e,t;if("object"===typeof t&&null!==t){switch(t.$$typeof){case z:return Mo(n=ma(t.type,t.key,t.props,null,e.mode,n),t),n.return=e,n;case P:return(t=va(t,e.mode,n)).return=e,t;case M:return f(e,t=$o(t),n)}if(G(t)||Q(t))return(t=ga(t,e.mode,n,null)).return=e,t;if("function"===typeof t.then)return f(e,Ao(t),n);if(t.$$typeof===j)return f(e,io(e,t),n);Uo(e,t)}return null}function p(e,t,n,r){var a=null!==t?t.key:null;if("string"===typeof n&&""!==n||"number"===typeof n||"bigint"===typeof n)return null!==a?null:s(e,t,""+n,r);if("object"===typeof n&&null!==n){switch(n.$$typeof){case z:return n.key===a?u(e,t,n,r):null;case P:return n.key===a?c(e,t,n,r):null;case M:return p(e,t,n=$o(n),r)}if(G(n)||Q(n))return null!==a?null:d(e,t,n,r,null);if("function"===typeof n.then)return p(e,t,Ao(n),r);if(n.$$typeof===j)return p(e,t,io(e,n),r);Uo(e,n)}return null}function h(e,t,n,r,a){if("string"===typeof r&&""!==r||"number"===typeof r||"bigint"===typeof r)return s(t,e=e.get(n)||null,""+r,a);if("object"===typeof r&&null!==r){switch(r.$$typeof){case z:return u(t,e=e.get(null===r.key?n:r.key)||null,r,a);case P:return c(t,e=e.get(null===r.key?n:r.key)||null,r,a);case M:return h(e,t,n,r=$o(r),a)}if(G(r)||Q(r))return d(t,e=e.get(n)||null,r,a,null);if("function"===typeof r.then)return h(e,t,n,Ao(r),a);if(r.$$typeof===j)return h(e,t,n,io(t,r),a);Uo(t,r)}return null}function m(s,u,c,d){if("object"===typeof c&&null!==c&&c.type===O&&null===c.key&&void 0===c.props.ref&&(c=c.props.children),"object"===typeof c&&null!==c){switch(c.$$typeof){case z:e:{for(var g=c.key;null!==u;){if(u.key===g){if((g=c.type)===O){if(7===u.tag){n(s,u.sibling),Mo(d=a(u,c.props.children),c),d.return=s,s=d;break e}}else if(u.elementType===g||"object"===typeof g&&null!==g&&g.$$typeof===M&&$o(g)===u.type){n(s,u.sibling),Mo(d=a(u,c.props),c),d.return=s,s=d;break e}n(s,u);break}t(s,u),u=u.sibling}c.type===O?(Mo(d=ga(c.props.children,s.mode,d,c.key),c),d.return=s,s=d):(Mo(d=ma(c.type,c.key,c.props,null,s.mode,d),c),d.return=s,s=d)}return l(s);case P:e:{for(g=c.key;null!==u;){if(u.key===g){if(4===u.tag&&u.stateNode.containerInfo===c.containerInfo&&u.stateNode.implementation===c.implementation){n(s,u.sibling),(d=a(u,c.children||[])).return=s,s=d;break e}n(s,u);break}t(s,u),u=u.sibling}(d=va(c,s.mode,d)).return=s,s=d}return l(s);case M:return m(s,u,c=$o(c),d)}if(G(c))return function(a,o,l,s){for(var u=null,c=null,d=o,m=o=0,g=null;null!==d&&m<l.length;m++){d.index>m?(g=d,d=null):g=d.sibling;var y=p(a,d,l[m],s);if(null===y){null===d&&(d=g);break}e&&d&&null===y.alternate&&t(a,d),o=i(y,o,m),null===c?u=y:c.sibling=y,c=y,d=g}if(m===l.length)return n(a,d),Fa&&Oa(a,m),u;if(null===d){for(;m<l.length;m++)null!==(d=f(a,l[m],s))&&(o=i(d,o,m),null===c?u=d:c.sibling=d,c=d);return Fa&&Oa(a,m),u}for(d=r(d);m<l.length;m++)null!==(g=h(d,a,m,l[m],s))&&(e&&null!==(y=g.alternate)&&d.delete(null===y.key?m:y.key),o=i(g,o,m),null===c?u=g:c.sibling=g,c=g);return e&&d.forEach(function(e){return t(a,e)}),Fa&&Oa(a,m),u}(s,u,c,d);if(Q(c)){if("function"!==typeof(g=Q(c)))throw Error(o(150));return function(a,l,s,u){if(null==s)throw Error(o(151));for(var c=null,d=null,m=l,g=l=0,y=null,b=s.next();null!==m&&!b.done;g++,b=s.next()){m.index>g?(y=m,m=null):y=m.sibling;var v=p(a,m,b.value,u);if(null===v){null===m&&(m=y);break}e&&m&&null===v.alternate&&t(a,m),l=i(v,l,g),null===d?c=v:d.sibling=v,d=v,m=y}if(b.done)return n(a,m),Fa&&Oa(a,g),c;if(null===m){for(;!b.done;g++,b=s.next())null!==(b=f(a,b.value,u))&&(l=i(b,l,g),null===d?c=b:d.sibling=b,d=b);return Fa&&Oa(a,g),c}for(m=r(m);!b.done;g++,b=s.next())null!==(b=h(m,a,g,b.value,u))&&(e&&null!==(y=b.alternate)&&m.delete(null===y.key?g:y.key),l=i(b,l,g),null===d?c=b:d.sibling=b,d=b);return e&&m.forEach(function(e){return t(a,e)}),Fa&&Oa(a,g),c}(s,u,c=g.call(c),d)}if("function"===typeof c.then)return m(s,u,Ao(c),d);if(c.$$typeof===j)return m(s,u,io(s,c),d);Uo(s,c)}return"string"===typeof c&&""!==c||"number"===typeof c||"bigint"===typeof c?(c=""+c,null!==u&&6===u.tag?(n(s,u.sibling),(d=a(u,c)).return=s,s=d):(n(s,u),(d=ya(c,s.mode,d)).return=s,s=d),l(s)):n(s,u)}return function(e,t,n,r){try{Fo=0;var a=m(e,t,n,r);return Do=null,a}catch(i){if(i===Co||i===zo)throw i;var o=da(29,i,null,e.mode);return o.lanes=r,o.return=e,o}}}var Bo=Ho(!0),Wo=Ho(!1),Vo=!1;function qo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Qo(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Xo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Yo(e,t,n){var r=e.updateQueue;if(null===r)return null;if(r=r.shared,0!==(2&Nc)){var a=r.pending;return null===a?t.next=t:(t.next=a.next,a.next=t),r.pending=t,t=sa(e),la(e,null,n),t}return aa(e,r,t,n),sa(e)}function Go(e,t,n){if(null!==(t=t.updateQueue)&&(t=t.shared,0!==(4194048&n))){var r=t.lanes;n|=r&=e.pendingLanes,t.lanes=n,Je(e,n)}}function Ko(e,t){var n=e.updateQueue,r=e.alternate;if(null!==r&&n===(r=r.updateQueue)){var a=null,o=null;if(null!==(n=n.firstBaseUpdate)){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};null===o?a=o=i:o=o.next=i,n=n.next}while(null!==n);null===o?a=o=t:o=o.next=t}else a=o=t;return n={baseState:r.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:r.shared,callbacks:r.callbacks},void(e.updateQueue=n)}null===(e=n.lastBaseUpdate)?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Jo=!1;function Zo(){if(Jo){if(null!==xo)throw xo}}function ei(e,t,n,r){Jo=!1;var a=e.updateQueue;Vo=!1;var o=a.firstBaseUpdate,i=a.lastBaseUpdate,l=a.shared.pending;if(null!==l){a.shared.pending=null;var s=l,u=s.next;s.next=null,null===i?o=u:i.next=u,i=s;var c=e.alternate;null!==c&&((l=(c=c.updateQueue).lastBaseUpdate)!==i&&(null===l?c.firstBaseUpdate=u:l.next=u,c.lastBaseUpdate=s))}if(null!==o){var d=a.baseState;for(i=0,c=u=s=null,l=o;;){var f=-536870913&l.lane,p=f!==l.lane;if(p?(Oc&f)===f:(r&f)===f){0!==f&&f===vo&&(Jo=!0),null!==c&&(c=c.next={lane:0,tag:l.tag,payload:l.payload,callback:null,next:null});e:{var h=e,m=l;f=t;var g=n;switch(m.tag){case 1:if("function"===typeof(h=m.payload)){d=h.call(g,d,f);break e}d=h;break e;case 3:h.flags=-65537&h.flags|128;case 0:if(null===(f="function"===typeof(h=m.payload)?h.call(g,d,f):h)||void 0===f)break e;d=C({},d,f);break e;case 2:Vo=!0}}null!==(f=l.callback)&&(e.flags|=64,p&&(e.flags|=8192),null===(p=a.callbacks)?a.callbacks=[f]:p.push(f))}else p={lane:f,tag:l.tag,payload:l.payload,callback:l.callback,next:null},null===c?(u=c=p,s=d):c=c.next=p,i|=f;if(null===(l=l.next)){if(null===(l=a.shared.pending))break;l=(p=l).next,p.next=null,a.lastBaseUpdate=p,a.shared.pending=null}}null===c&&(s=d),a.baseState=s,a.firstBaseUpdate=u,a.lastBaseUpdate=c,null===o&&(a.shared.lanes=0),Ac|=i,e.lanes=i,e.memoizedState=d}}function ti(e,t){if("function"!==typeof e)throw Error(o(191,e));e.call(t)}function ni(e,t){var n=e.callbacks;if(null!==n)for(e.callbacks=null,e=0;e<n.length;e++)ti(n[e],t)}var ri=ne(null),ai=ne(0);function oi(e,t){ae(ai,e=Dc),ae(ri,t),Dc=e|t.baseLanes}function ii(){ae(ai,Dc),ae(ri,ri.current)}function li(){Dc=ai.current,re(ri),re(ai)}var si=ne(null),ui=null;function ci(e){var t=e.alternate;ae(mi,1&mi.current),ae(si,e),null===ui&&(null===t||null!==ri.current||null!==t.memoizedState)&&(ui=e)}function di(e){ae(mi,mi.current),ae(si,e),null===ui&&(ui=e)}function fi(e){22===e.tag?(ae(mi,mi.current),ae(si,e),null===ui&&(ui=e)):pi()}function pi(){ae(mi,mi.current),ae(si,si.current)}function hi(e){re(si),ui===e&&(ui=null),re(mi)}var mi=ne(0);function gi(e,t){ae(si,si.current),ae(mi,t)}function yi(e){re(mi),re(si),ui===e&&(ui=null)}function bi(e){for(var t=e;null!==t;){if(13===t.tag){var n=t.memoizedState;if(null!==n&&(null===(n=n.dehydrated)||zp(n)||Pp(n)))return t}else if(19===t.tag&&"independent"!==t.memoizedProps.revealOrder){if(0!==(128&t.flags))return t}else if(null!==t.child){t.child.return=t,t=t.child;continue}if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var vi=0,xi=null,wi=null,ki=null,Si=!1,_i=!1,Ei=!1,Ti=0,Ci=0,Ni=null,zi=0;function Pi(){throw Error(o(321))}function Oi(e,t){if(null===t)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!xr(e[n],t[n]))return!1;return!0}function Ri(e,t,n,r,a,o){return vi=o,xi=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,K.H=null===e||null===e.memoizedState?Ql:Xl,Ei=!1,o=n(r,a),Ei=!1,_i&&(o=Li(t,n,r,a)),$i(e),o}function $i(e){K.H=ql;var t=null!==wi&&null!==wi.next;if(vi=0,ki=wi=xi=null,Si=!1,Ci=0,Ni=null,t)throw Error(o(300));null===e||cs||null!==(e=e.dependencies)&&ro(e)&&(cs=!0)}function Li(e,t,n,r){xi=e;var a=0;do{if(_i&&(Ni=null),Ci=0,_i=!1,25<=a)throw Error(o(301));if(a+=1,ki=wi=null,null!=e.updateQueue){var i=e.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,null!=i.memoCache&&(i.memoCache.index=0)}K.H=Yl,i=t(n,r)}while(_i);return i}function ji(){var e=K.H,t=e.useState()[0];return t="function"===typeof t.then?Ui(t):t,e=e.useState()[0],(null!==wi?wi.memoizedState:null)!==e&&(xi.flags|=1024),t}function Ii(){var e=0!==Ti;return Ti=0,e}function Di(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Fi(e){if(Si){for(e=e.memoizedState;null!==e;){var t=e.queue;null!==t&&(t.pending=null),e=e.next}Si=!1}vi=0,ki=wi=xi=null,_i=!1,Ci=Ti=0,Ni=null}function Ai(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return null===ki?xi.memoizedState=ki=e:ki=ki.next=e,ki}function Mi(){if(null===wi){var e=xi.alternate;e=null!==e?e.memoizedState:null}else e=wi.next;var t=null===ki?xi.memoizedState:ki.next;if(null!==t)ki=t,wi=e;else{if(null===e){if(null===xi.alternate)throw Error(o(467));throw Error(o(310))}e={memoizedState:(wi=e).memoizedState,baseState:wi.baseState,baseQueue:wi.baseQueue,queue:wi.queue,next:null},null===ki?xi.memoizedState=ki=e:ki=ki.next=e}return ki}function Ui(e){var t=Ci;return Ci+=1,null===Ni&&(Ni=[]),e=Ro(Ni,e,t),t=xi,null===(null===ki?t.memoizedState:ki.next)&&(t=t.alternate,K.H=null===t||null===t.memoizedState?Ql:Xl),e}function Hi(e){if(null!==e&&"object"===typeof e){if("function"===typeof e.then)return Ui(e);if(e.$$typeof===V)return;if(e.$$typeof===j)return oo(e)}throw Error(o(438,String(e)))}function Bi(e){var t=null,n=xi.updateQueue;if(null!==n&&(t=n.memoCache),null==t){var r=xi.alternate;null!==r&&(null!==(r=r.updateQueue)&&(null!=(r=r.memoCache)&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(null==t&&(t={data:[],index:0}),null===n&&(n={lastEffect:null,events:null,stores:null,memoCache:null},xi.updateQueue=n),n.memoCache=t,void 0===(n=t.data[t.index]))for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=B;return t.index++,n}function Wi(e,t){return"function"===typeof t?t(e):t}function Vi(e){return qi(Mi(),wi,e)}function qi(e,t,n){var r=e.queue;if(null===r)throw Error(o(311));r.lastRenderedReducer=n;var a=e.baseQueue,i=r.pending;if(null!==i){if(null!==a){var l=a.next;a.next=i.next,i.next=l}t.baseQueue=a=i,r.pending=null}if(i=e.baseState,null===a)e.memoizedState=i;else{var s=l=null,u=null,c=t=a.next,d=!1;do{var f=-536870913&c.lane;if(f!==c.lane?(Oc&f)===f:(vi&f)===f){var p=c.revertLane;if(0===p)null!==u&&(u=u.next={lane:0,revertLane:0,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),f===vo&&(d=!0);else{if((vi&p)===p){c=c.next,p===vo&&(d=!0);continue}f={lane:0,revertLane:c.revertLane,gesture:null,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},null===u?(s=u=f,l=i):u=u.next=f,xi.lanes|=p,Ac|=p}f=c.action,Ei&&n(i,f),i=c.hasEagerState?c.eagerState:n(i,f)}else p={lane:f,revertLane:c.revertLane,gesture:c.gesture,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null},null===u?(s=u=p,l=i):u=u.next=p,xi.lanes|=f,Ac|=f;c=c.next}while(null!==c&&c!==t);if(null===u?l=i:u.next=s,!xr(i,e.memoizedState)&&(cs=!0,d&&null!==(n=xo)))throw n;e.memoizedState=i,e.baseState=l,e.baseQueue=u,r.lastRenderedState=i}return null===a&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Qi(e){var t=Mi(),n=t.queue;if(null===n)throw Error(o(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,i=t.memoizedState;if(null!==a){n.pending=null;var l=a=a.next;do{i=e(i,l.action),l=l.next}while(l!==a);xr(i,t.memoizedState)||(cs=!0),t.memoizedState=i,null===t.baseQueue&&(t.baseState=i),n.lastRenderedState=i}return[i,r]}function Xi(e,t,n){var r=xi,a=Mi(),i=Fa;if(i){if(void 0===n)throw Error(o(407));n=n()}else n=t();var l=!xr((wi||a).memoizedState,n);if(l&&(a.memoizedState=n,cs=!0),a=a.queue,vl(Ki.bind(null,r,a,e),[e]),hl((e=a.getSnapshot!==t||l||null!==ki&&0!==(1&ki.memoizedState.tag))?9:8,{destroy:void 0},Gi.bind(null,r,a,n,t),null),e){if(r.flags|=2048,null===zc)throw Error(o(349));i||0!==(127&vi)||Yi(r,t,n)}return n}function Yi(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},null===(t=xi.updateQueue)?(t={lastEffect:null,events:null,stores:null,memoCache:null},xi.updateQueue=t,t.stores=[e]):null===(n=t.stores)?t.stores=[e]:n.push(e)}function Gi(e,t,n,r){t.value=n,t.getSnapshot=r,Ji(t)&&Zi(e)}function Ki(e,t,n){return n(function(){Ji(t)&&Zi(e)})}function Ji(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!xr(e,n)}catch(r){return!0}}function Zi(e){var t=ia(e,2);null!==t&&pd(t,e,2)}function el(e){var t=Ai();if("function"===typeof e){var n=e;if(e=n(),Ei){Ie(!0);try{n()}finally{Ie(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:e},t}function tl(e,t,n,r){return e.baseState=n,qi(e,wi,"function"===typeof r?r:Wi)}function nl(e,t,n,r,a){if(Bl(e))throw Error(o(485));if(null!==(e=t.action)){var i={payload:a,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(e){i.listeners.push(e)}};null!==K.T?n(!0):i.isTransition=!1,r(i),null===(n=t.pending)?(i.next=t.pending=i,rl(t,i)):(i.next=n.next,t.pending=n.next=i)}}function rl(e,t){var n=t.action,r=t.payload,a=e.state;if(t.isTransition){var o=K.T,i={};i.types=null!==o?o.types:null,K.T=i;try{var l=n(a,r),s=K.S;null!==s&&s(i,l),al(e,t,l)}catch(u){il(e,t,u)}finally{null!==o&&null!==i.types&&(o.types=i.types),K.T=o}}else try{al(e,t,o=n(a,r))}catch(c){il(e,t,c)}}function al(e,t,n){null!==n&&"object"===typeof n&&"function"===typeof n.then?n.then(function(n){ol(e,t,n)},function(n){return il(e,t,n)}):ol(e,t,n)}function ol(e,t,n){t.status="fulfilled",t.value=n,ll(t),e.state=n,null!==(t=e.pending)&&((n=t.next)===t?e.pending=null:(n=n.next,t.next=n,rl(e,n)))}function il(e,t,n){var r=e.pending;if(e.pending=null,null!==r){r=r.next;do{t.status="rejected",t.reason=n,ll(t),t=t.next}while(t!==r)}e.action=null}function ll(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function sl(e,t){return t}function ul(e,t){if(Fa){var n=zc.formState;if(null!==n){e:{var r=xi;if(Fa){if(Da){t:{for(var a=Da,o=Ma;8!==a.nodeType;){if(!o){a=null;break t}if(null===(a=Op(a.nextSibling))){a=null;break t}}a="F!"===(o=a.data)||"F"===o?a:null}if(a){Da=Op(a.nextSibling),r="F!"===a.data;break e}}Ha(r)}r=!1}r&&(t=n[0])}}return(n=Ai()).memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sl,lastRenderedState:t},n.queue=r,n=Ml.bind(null,xi,r),r.dispatch=n,r=el(!1),o=Hl.bind(null,xi,!1,r.queue),a={state:t,dispatch:null,action:e,pending:null},(r=Ai()).queue=a,n=nl.bind(null,xi,a,o,n),a.dispatch=n,r.memoizedState=e,[t,n,!1]}function cl(e){return dl(Mi(),wi,e)}function dl(e,t,n){if(t=qi(e,t,sl)[0],e=Vi(Wi)[0],"object"===typeof t&&null!==t&&"function"===typeof t.then)try{var r=Ui(t)}catch(i){if(i===Co)throw zo;throw i}else r=t;var a=(t=Mi()).queue,o=a.dispatch;return n!==t.memoizedState&&(xi.flags|=2048,hl(9,{destroy:void 0},fl.bind(null,a,n),null)),[r,o,e]}function fl(e,t){e.action=t}function pl(e){var t=Mi(),n=wi;if(null!==n)return dl(t,n,e);Mi(),t=t.memoizedState;var r=(n=Mi()).queue.dispatch;return n.memoizedState=e,[t,r,!1]}function hl(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},null===(t=xi.updateQueue)&&(t={lastEffect:null,events:null,stores:null,memoCache:null},xi.updateQueue=t),null===(n=t.lastEffect)?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ml(){return Mi().memoizedState}function gl(e,t,n,r){var a=Ai();xi.flags|=e,a.memoizedState=hl(1|t,{destroy:void 0},n,void 0===r?null:r)}function yl(e,t,n,r){var a=Mi();r=void 0===r?null:r;var o=a.memoizedState.inst;null!==wi&&null!==r&&Oi(r,wi.memoizedState.deps)?a.memoizedState=hl(t,o,n,r):(xi.flags|=e,a.memoizedState=hl(1|t,o,n,r))}function bl(e,t){gl(8390656,8,e,t)}function vl(e,t){yl(2048,8,e,t)}function xl(e){var t=Mi().memoizedState;return function(e){xi.flags|=4;var t=xi.updateQueue;if(null===t)t={lastEffect:null,events:null,stores:null,memoCache:null},xi.updateQueue=t,t.events=[e];else{var n=t.events;null===n?t.events=[e]:n.push(e)}}({ref:t,nextImpl:e}),function(){if(0!==(2&Nc))throw Error(o(440));return t.impl.apply(void 0,arguments)}}function wl(e,t){return yl(4,2,e,t)}function kl(e,t){return yl(4,4,e,t)}function Sl(e,t){if("function"===typeof t){e=e();var n=t(e);return function(){"function"===typeof n?n():t(null)}}if(null!==t&&void 0!==t)return e=e(),t.current=e,function(){t.current=null}}function _l(e,t,n){n=null!==n&&void 0!==n?n.concat([e]):null,yl(4,4,Sl.bind(null,t,e),n)}function El(){}function Tl(e,t){var n=Mi();t=void 0===t?null:t;var r=n.memoizedState;return null!==t&&Oi(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Cl(e,t){var n=Mi();t=void 0===t?null:t;var r=n.memoizedState;if(null!==t&&Oi(t,r[1]))return r[0];if(r=e(),Ei){Ie(!0);try{e()}finally{Ie(!1)}}return n.memoizedState=[r,t],r}function Nl(e,t,n){return void 0===n||0!==(1073741824&vi)&&0===(261930&Oc)?e.memoizedState=t:(e.memoizedState=n,e=dd(),xi.lanes|=e,Ac|=e,n)}function zl(e,t,n,r){return xr(n,t)?n:null!==ri.current?(e=Nl(e,n,r),xr(e,t)||(cs=!0),e):0===(106&vi)||0!==(1073741824&vi)&&0===(261930&Oc)?(cs=!0,e.memoizedState=n):(e=dd(),xi.lanes|=e,Ac|=e,t)}function Pl(e,t,n,r,a){var o=J.p;J.p=0!==o&&8>o?o:8;var i=K.T,l={};l.types=null!==i?i.types:null,K.T=l,Hl(e,!1,t,n);try{var s=a(),u=K.S;if(null!==u&&u(l,s),null!==s&&"object"===typeof s&&"function"===typeof s.then)Ul(e,t,function(e,t){var n=[],r={status:"pending",value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status="fulfilled",r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status="rejected",r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}(s,r),cd());else Ul(e,t,r,cd())}catch(c){Ul(e,t,{then:function(){},status:"rejected",reason:c},cd())}finally{J.p=o,null!==i&&null!==l.types&&(i.types=l.types),K.T=i}}function Ol(){}function Rl(e,t,n,r){if(5!==e.tag)throw Error(o(476));var a=$l(e).queue;Pl(e,a,t,Z,null===n?Ol:function(){return Ll(e),n(r)})}function $l(e){var t=e.memoizedState;if(null!==t)return t;var n={};return(t={memoizedState:Z,baseState:Z,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:Z},next:null}).next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Wi,lastRenderedState:n},next:null},e.memoizedState=t,null!==(e=e.alternate)&&(e.memoizedState=t),t}function Ll(e){var t=$l(e);null===t.next&&(t=e.alternate.memoizedState),Ul(e,t.next.queue,{},cd())}function jl(){return oo(hh)}function Il(){return Mi().memoizedState}function Dl(){return Mi().memoizedState}function Fl(e){for(var t=e.return;null!==t;){switch(t.tag){case 24:case 3:var n=cd(),r=Yo(t,e=Xo(n),n);return null!==r&&(pd(r,t,n),Go(r,t,n)),t={cache:po()},void(e.payload=t)}t=t.return}}function Al(e,t,n){var r=cd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Bl(e)?Wl(t,n):null!==(n=oa(e,t,n,r))&&(pd(n,e,r),Vl(n,t,r))}function Ml(e,t,n){Ul(e,t,n,cd())}function Ul(e,t,n,r){var a={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Bl(e))Wl(t,a);else{var o=e.alternate;if(0===e.lanes&&(null===o||0===o.lanes)&&null!==(o=t.lastRenderedReducer))try{var i=t.lastRenderedState,l=o(i,n);if(a.hasEagerState=!0,a.eagerState=l,xr(l,i))return aa(e,t,a,0),null===zc&&ra(),!1}catch(s){}if(null!==(n=oa(e,t,a,r)))return pd(n,e,r),Vl(n,t,r),!0}return!1}function Hl(e,t,n,r){if(r={lane:2,revertLane:cf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Bl(e)){if(t)throw Error(o(479))}else null!==(t=oa(e,n,r,2))&&pd(t,e,2)}function Bl(e){var t=e.alternate;return e===xi||null!==t&&t===xi}function Wl(e,t){_i=Si=!0;var n=e.pending;null===n?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Vl(e,t,n){if(0!==(4194048&n)){var r=t.lanes;n|=r&=e.pendingLanes,t.lanes=n,Je(e,n)}}var ql={readContext:oo,use:Hi,useCallback:Pi,useContext:Pi,useEffect:Pi,useImperativeHandle:Pi,useLayoutEffect:Pi,useInsertionEffect:Pi,useMemo:Pi,useReducer:Pi,useRef:Pi,useState:Pi,useDebugValue:Pi,useDeferredValue:Pi,useTransition:Pi,useSyncExternalStore:Pi,useId:Pi,useHostTransitionStatus:Pi,useFormState:Pi,useActionState:Pi,useOptimistic:Pi,useMemoCache:Pi,useCacheRefresh:Pi,useEffectEvent:Pi},Ql={readContext:oo,use:Hi,useCallback:function(e,t){return Ai().memoizedState=[e,void 0===t?null:t],e},useContext:oo,useEffect:bl,useImperativeHandle:function(e,t,n){n=null!==n&&void 0!==n?n.concat([e]):null,gl(4194308,4,Sl.bind(null,t,e),n)},useLayoutEffect:function(e,t){return gl(4194308,4,e,t)},useInsertionEffect:function(e,t){gl(4,2,e,t)},useMemo:function(e,t){var n=Ai();t=void 0===t?null:t;var r=e();if(Ei){Ie(!0);try{e()}finally{Ie(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Ai();if(void 0!==n){var a=n(t);if(Ei){Ie(!0);try{n(t)}finally{Ie(!1)}}}else a=t;return r.memoizedState=r.baseState=a,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:a},r.queue=e,e=e.dispatch=Al.bind(null,xi,e),[r.memoizedState,e]},useRef:function(e){return e={current:e},Ai().memoizedState=e},useState:function(e){var t=(e=el(e)).queue,n=Ml.bind(null,xi,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:El,useDeferredValue:function(e,t){return Nl(Ai(),e,t)},useTransition:function(){var e=el(!1);return e=Pl.bind(null,xi,e.queue,!0,!1),Ai().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=xi,a=Ai();if(Fa){if(void 0===n)throw Error(o(407));n=n()}else{if(n=t(),null===zc)throw Error(o(349));0!==(127&Oc)||Yi(r,t,n)}a.memoizedState=n;var i={value:n,getSnapshot:t};return a.queue=i,bl(Ki.bind(null,r,i,e),[e]),r.flags|=2048,hl(9,{destroy:void 0},Gi.bind(null,r,i,n,t),null),n},useId:function(){var e=Ai(),t=zc.identifierPrefix;if(Fa){var n=Pa;t="_"+t+"R_"+(n=(za&~(1<<32-De(za)-1)).toString(32)+n),0<(n=Ti++)&&(t+="H"+n.toString(32)),t+="_"}else t="_"+t+"r_"+(n=zi++).toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:jl,useFormState:ul,useActionState:ul,useOptimistic:function(e){var t=Ai();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Hl.bind(null,xi,!0,n),n.dispatch=t,[e,t]},useMemoCache:Bi,useCacheRefresh:function(){return Ai().memoizedState=Fl.bind(null,xi)},useEffectEvent:function(e){var t=Ai(),n={impl:e};return t.memoizedState=n,function(){if(0!==(2&Nc))throw Error(o(440));return n.impl.apply(void 0,arguments)}}},Xl={readContext:oo,use:Hi,useCallback:Tl,useContext:oo,useEffect:vl,useImperativeHandle:_l,useInsertionEffect:wl,useLayoutEffect:kl,useMemo:Cl,useReducer:Vi,useRef:ml,useState:function(){return Vi(Wi)},useDebugValue:El,useDeferredValue:function(e,t){return zl(Mi(),wi.memoizedState,e,t)},useTransition:function(){var e=Vi(Wi)[0],t=Mi().memoizedState;return["boolean"===typeof e?e:Ui(e),t]},useSyncExternalStore:Xi,useId:Il,useHostTransitionStatus:jl,useFormState:cl,useActionState:cl,useOptimistic:function(e,t){return tl(Mi(),0,e,t)},useMemoCache:Bi,useCacheRefresh:Dl,useEffectEvent:xl},Yl={readContext:oo,use:Hi,useCallback:Tl,useContext:oo,useEffect:vl,useImperativeHandle:_l,useInsertionEffect:wl,useLayoutEffect:kl,useMemo:Cl,useReducer:Qi,useRef:ml,useState:function(){return Qi(Wi)},useDebugValue:El,useDeferredValue:function(e,t){var n=Mi();return null===wi?Nl(n,e,t):zl(n,wi.memoizedState,e,t)},useTransition:function(){var e=Qi(Wi)[0],t=Mi().memoizedState;return["boolean"===typeof e?e:Ui(e),t]},useSyncExternalStore:Xi,useId:Il,useHostTransitionStatus:jl,useFormState:pl,useActionState:pl,useOptimistic:function(e,t){var n=Mi();return null!==wi?tl(n,0,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:Bi,useCacheRefresh:Dl,useEffectEvent:xl};function Gl(e,t,n,r){n=null===(n=n(r,t=e.memoizedState))||void 0===n?t:C({},t,n),e.memoizedState=n,0===e.lanes&&(e.updateQueue.baseState=n)}var Kl={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=cd(),a=Xo(r);a.payload=t,void 0!==n&&null!==n&&(a.callback=n),null!==(t=Yo(e,a,r))&&(pd(t,e,r),Go(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=cd(),a=Xo(r);a.tag=1,a.payload=t,void 0!==n&&null!==n&&(a.callback=n),null!==(t=Yo(e,a,r))&&(pd(t,e,r),Go(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=cd(),r=Xo(n);r.tag=2,void 0!==t&&null!==t&&(r.callback=t),null!==(t=Yo(e,r,n))&&(pd(t,e,n),Go(t,e,n))}};function Jl(e,t,n,r,a,o,i){return"function"===typeof(e=e.stateNode).shouldComponentUpdate?e.shouldComponentUpdate(r,o,i):!t.prototype||!t.prototype.isPureReactComponent||(!wr(n,r)||!wr(a,o))}function Zl(e,t,n,r){e=t.state,"function"===typeof t.componentWillReceiveProps&&t.componentWillReceiveProps(n,r),"function"===typeof t.UNSAFE_componentWillReceiveProps&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Kl.enqueueReplaceState(t,t.state,null)}function es(e,t){var n=t;if("ref"in t)for(var r in n={},t)"ref"!==r&&(n[r]=t[r]);if(e=e.defaultProps)for(var a in n===t&&(n=C({},n)),e)void 0===n[a]&&(n[a]=e[a]);return n}function ts(e){Zr(e)}function ns(e){console.error(e)}function rs(e){Zr(e)}function as(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(n){setTimeout(function(){throw n})}}function os(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:1===t.tag?t.stateNode:null})}catch(r){setTimeout(function(){throw r})}}function is(e,t,n){return(n=Xo(n)).tag=3,n.payload={element:null},n.callback=function(){as(e,t)},n}function ls(e){return(e=Xo(e)).tag=3,e}function ss(e,t,n,r){var a=n.type.getDerivedStateFromError;if("function"===typeof a){var o=r.value;e.payload=function(){return a(o)},e.callback=function(){os(t,n,r)}}var i=n.stateNode;null!==i&&"function"===typeof i.componentDidCatch&&(e.callback=function(){os(t,n,r),"function"!==typeof a&&(null===Kc?Kc=new Set([this]):Kc.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:null!==e?e:""})})}var us=Error(o(461)),cs=!1;function ds(e,t,n,r){t.child=null===e?Wo(t,null,n,r):Bo(t,e.child,n,r)}function fs(e,t,n,r,a){n=n.render;var o=t.ref;if("ref"in r){var i={};for(var l in r)"ref"!==l&&(i[l]=r[l])}else i=r;return ao(t),r=Ri(e,t,n,i,o,a),l=Ii(),null===e||cs?(Fa&&l&&$a(t),t.flags|=1,ds(e,t,r,a),t.child):(Di(e,t,a),Fs(e,t,a))}function ps(e,t,n,r,a){if(null===e){var o=n.type;return"function"!==typeof o||fa(o)||void 0!==o.defaultProps||null!==n.compare?((e=ma(n.type,null,r,t,t.mode,a)).ref=t.ref,e.return=t,t.child=e):(t.tag=15,t.type=o,hs(e,t,o,r,a))}if(o=e.child,!As(e,a)){var i=o.memoizedProps;if((n=null!==(n=n.compare)?n:wr)(i,r)&&e.ref===t.ref)return Fs(e,t,a)}return t.flags|=1,(e=pa(o,r)).ref=t.ref,e.return=t,t.child=e}function hs(e,t,n,r,a){if(null!==e){var o=e.memoizedProps;if(wr(o,r)&&e.ref===t.ref){if(cs=!1,t.pendingProps=r=o,!As(e,a))return t.lanes=e.lanes,Fs(e,t,a);0!==(131072&e.flags)&&(cs=!0)}}return ws(e,t,n,r,a)}function ms(e,t,n,r){var a=r.children,o=null!==e?e.memoizedState:null;if(null===e&&null===t.stateNode&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),"hidden"===r.mode){if(0!==(128&t.flags)){if(o=null!==o?o.baseLanes|n:n,null!==e){for(r=t.child=e.child,a=0;null!==r;)a=a|r.lanes|r.childLanes,r=r.sibling;r=a&~o}else r=0,t.child=null;return ys(e,t,o,n,r)}if(0===(536870912&n))return r=t.lanes=536870912,ys(e,t,null!==o?o.baseLanes|n:n,n,r);t.memoizedState={baseLanes:0,cachePool:null},null!==e&&Eo(0,null!==o?o.cachePool:null),null!==o?oi(t,o):ii(),fi(t)}else null!==o?(Eo(0,o.cachePool),oi(t,o),pi(),t.memoizedState=null):(null!==e&&Eo(0,null),ii(),pi());return ds(e,t,a,n),t.child}function gs(e,t){return null!==e&&22===e.tag||null!==t.stateNode||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function ys(e,t,n,r,a){var o=_o();return o=null===o?null:{parent:fo._currentValue,pool:o},t.memoizedState={baseLanes:n,cachePool:o},null!==e&&Eo(0,null),ii(),fi(t),null!==e&&no(e,t,r,!0),t.childLanes=a,null}function bs(e,t){return(t=Ps({mode:t.mode,children:t.children},e.mode)).ref=e.ref,e.child=t,t.return=e,t}function vs(e,t,n){return Bo(t,e.child,null,n),(e=bs(t,t.pendingProps)).flags|=2,hi(t),t.memoizedState=null,e}function xs(e,t){var n=t.ref;if(null===n)null!==e&&null!==e.ref&&(t.flags|=4194816);else{if("function"!==typeof n&&"object"!==typeof n)throw Error(o(284));null!==e&&e.ref===n||(t.flags|=4194816)}}function ws(e,t,n,r,a){return ao(t),n=Ri(e,t,n,r,void 0,a),r=Ii(),null===e||cs?(Fa&&r&&$a(t),t.flags|=1,ds(e,t,n,a),t.child):(Di(e,t,a),Fs(e,t,a))}function ks(e,t,n,r,a,o){return ao(t),t.updateQueue=null,n=Li(t,r,n,a),$i(e),r=Ii(),null===e||cs?(Fa&&r&&$a(t),t.flags|=1,ds(e,t,n,o),t.child):(Di(e,t,o),Fs(e,t,o))}function Ss(e,t,n,r,a){if(ao(t),null===t.stateNode){var o=ua,i=n.contextType;"object"===typeof i&&null!==i&&(o=oo(i)),o=new n(r,o),t.memoizedState=null!==o.state&&void 0!==o.state?o.state:null,o.updater=Kl,t.stateNode=o,o._reactInternals=t,(o=t.stateNode).props=r,o.state=t.memoizedState,o.refs={},qo(t),i=n.contextType,o.context="object"===typeof i&&null!==i?oo(i):ua,o.state=t.memoizedState,"function"===typeof(i=n.getDerivedStateFromProps)&&(Gl(t,n,i,r),o.state=t.memoizedState),"function"===typeof n.getDerivedStateFromProps||"function"===typeof o.getSnapshotBeforeUpdate||"function"!==typeof o.UNSAFE_componentWillMount&&"function"!==typeof o.componentWillMount||(i=o.state,"function"===typeof o.componentWillMount&&o.componentWillMount(),"function"===typeof o.UNSAFE_componentWillMount&&o.UNSAFE_componentWillMount(),i!==o.state&&Kl.enqueueReplaceState(o,o.state,null),ei(t,r,o,a),Zo(),o.state=t.memoizedState),"function"===typeof o.componentDidMount&&(t.flags|=4194308),r=!0}else if(null===e){o=t.stateNode;var l=t.memoizedProps,s=es(n,l);o.props=s;var u=o.context,c=n.contextType;i=ua,"object"===typeof c&&null!==c&&(i=oo(c));var d=n.getDerivedStateFromProps;c="function"===typeof d||"function"===typeof o.getSnapshotBeforeUpdate,l=t.pendingProps!==l,c||"function"!==typeof o.UNSAFE_componentWillReceiveProps&&"function"!==typeof o.componentWillReceiveProps||(l||u!==i)&&Zl(t,o,r,i),Vo=!1;var f=t.memoizedState;o.state=f,ei(t,r,o,a),Zo(),u=t.memoizedState,l||f!==u||Vo?("function"===typeof d&&(Gl(t,n,d,r),u=t.memoizedState),(s=Vo||Jl(t,n,s,r,f,u,i))?(c||"function"!==typeof o.UNSAFE_componentWillMount&&"function"!==typeof o.componentWillMount||("function"===typeof o.componentWillMount&&o.componentWillMount(),"function"===typeof o.UNSAFE_componentWillMount&&o.UNSAFE_componentWillMount()),"function"===typeof o.componentDidMount&&(t.flags|=4194308)):("function"===typeof o.componentDidMount&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=u),o.props=r,o.state=u,o.context=i,r=s):("function"===typeof o.componentDidMount&&(t.flags|=4194308),r=!1)}else{o=t.stateNode,Qo(e,t),c=es(n,i=t.memoizedProps),o.props=c,d=t.pendingProps,f=o.context,u=n.contextType,s=ua,"object"===typeof u&&null!==u&&(s=oo(u)),(u="function"===typeof(l=n.getDerivedStateFromProps)||"function"===typeof o.getSnapshotBeforeUpdate)||"function"!==typeof o.UNSAFE_componentWillReceiveProps&&"function"!==typeof o.componentWillReceiveProps||(i!==d||f!==s)&&Zl(t,o,r,s),Vo=!1,f=t.memoizedState,o.state=f,ei(t,r,o,a),Zo();var p=t.memoizedState;i!==d||f!==p||Vo||null!==e&&null!==e.dependencies&&ro(e.dependencies)?("function"===typeof l&&(Gl(t,n,l,r),p=t.memoizedState),(c=Vo||Jl(t,n,c,r,f,p,s)||null!==e&&null!==e.dependencies&&ro(e.dependencies))?(u||"function"!==typeof o.UNSAFE_componentWillUpdate&&"function"!==typeof o.componentWillUpdate||("function"===typeof o.componentWillUpdate&&o.componentWillUpdate(r,p,s),"function"===typeof o.UNSAFE_componentWillUpdate&&o.UNSAFE_componentWillUpdate(r,p,s)),"function"===typeof o.componentDidUpdate&&(t.flags|=4),"function"===typeof o.getSnapshotBeforeUpdate&&(t.flags|=1024)):("function"!==typeof o.componentDidUpdate||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),"function"!==typeof o.getSnapshotBeforeUpdate||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),o.props=r,o.state=p,o.context=s,r=c):("function"!==typeof o.componentDidUpdate||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),"function"!==typeof o.getSnapshotBeforeUpdate||i===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return o=r,xs(e,t),r=0!==(128&t.flags),o||r?(o=t.stateNode,n=r&&"function"!==typeof n.getDerivedStateFromError?null:o.render(),t.flags|=1,null!==e&&r?(t.child=Bo(t,e.child,null,a),t.child=Bo(t,null,n,a)):ds(e,t,n,a),t.memoizedState=o.state,e=t.child):e=Fs(e,t,a),e}function _s(e,t,n,r){return qa(),t.flags|=256,ds(e,t,n,r),t.child}var Es={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Ts(e){return{baseLanes:e,cachePool:To()}}function Cs(e,t,n){return e=null!==e?e.childLanes&~n:0,t&&(e|=Hc),e}function Ns(e,t,n){var r,a=t.pendingProps,i=!1,l=0!==(128&t.flags);if((r=l)||(r=(null===e||null!==e.memoizedState)&&0!==(2&mi.current)),r&&(i=!0,t.flags&=-129),r=0!==(32&t.flags),t.flags&=-33,null===e){if(Fa){if(i?ci(t):pi(),(e=Da)?null!==(e=null!==(e=Np(e,Ma))&&"&"!==e.data?e:null)&&(t.memoizedState={dehydrated:e,treeContext:null!==Na?{id:za,overflow:Pa}:null,retryLane:536870912,hydrationErrors:null},(n=ba(e)).return=t,t.child=n,Ia=t,Da=null):e=null,null===e)throw Ha(t);return Pp(e)?t.lanes=32:t.lanes=536870912,null}return l=a.children,a=a.fallback,i?(pi(),l=Ps({mode:"hidden",children:l},i=t.mode),a=ga(a,i,n,null),l.return=t,a.return=t,l.sibling=a,t.child=l,(a=t.child).memoizedState=Ts(n),a.childLanes=Cs(e,r,n),t.memoizedState=Es,gs(null,a)):(ci(t),zs(t,l))}var s=e.memoizedState;if(null!==s){var u=s.dehydrated;if(null!==u)return function(e,t,n,r,a,i,l,s){if(n)return 256&t.flags?(ci(t),t.flags&=-257,Os(e,t,s)):null!==t.memoizedState?(pi(),t.child=e.child,t.flags|=128,null):(pi(),i=a.fallback,l=t.mode,a=Ps({mode:"visible",children:a.children},l),(i=ga(i,l,s,null)).flags|=2,a.return=t,i.return=t,a.sibling=i,t.child=a,Bo(t,e.child,null,s),(a=t.child).memoizedState=Ts(s),a.childLanes=Cs(e,r,s),t.memoizedState=Es,gs(null,a));if(ci(t),Pp(i)){if(r=i.nextSibling&&i.nextSibling.dataset)var u=r.dgst;return""!==(r=u)&&((a=Error(o(419))).stack="",a.digest=r,Xa({value:a,source:null,stack:null})),Os(e,t,s)}if(cs||no(e,t,s,!1),r=0!==(s&e.childLanes),cs||r){if(null!==ri.current)return Os(e,t,s);if(null!==(r=zc)&&(0!==(a=Ze(r,s))&&a!==l.retryLane))throw l.retryLane=a,ia(e,a),pd(r,e,a),us;return zp(i)||Ed(),Os(e,t,s)}return zp(i)?(t.flags|=192,t.child=e.child,null):(e=l.treeContext,Da=Op(i.nextSibling),Ia=t,Fa=!0,Aa=null,Ma=!1,null!==e&&ja(t,e),t=zs(t,a.children),t.flags|=134221824,t)}(e,t,l,r,a,u,s,n)}return i?(pi(),i=a.fallback,l=t.mode,u=(s=e.child).sibling,(a=pa(s,{mode:"hidden",children:a.children})).subtreeFlags=1206910976&s.subtreeFlags,null!==u?i=pa(u,i):(i=ga(i,l,n,null)).flags|=2,i.return=t,a.return=t,a.sibling=i,t.child=a,gs(null,a),a=t.child,null===(i=e.child.memoizedState)?i=Ts(n):(null!==(l=i.cachePool)?(s=fo._currentValue,l=l.parent!==s?{parent:s,pool:s}:l):l=To(),i={baseLanes:i.baseLanes|n,cachePool:l}),a.memoizedState=i,a.childLanes=Cs(e,r,n),t.memoizedState=Es,gs(e.child,a)):(ci(t),e=(n=e.child).sibling,(n=pa(n,{mode:"visible",children:a.children})).return=t,n.sibling=null,null!==e&&(null===(r=t.deletions)?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n)}function zs(e,t){return(t=Ps({mode:"visible",children:t},e.mode)).return=e,e.child=t}function Ps(e,t){return(e=da(22,e,null,t)).lanes=0,e}function Os(e,t,n){return Bo(t,e.child,null,n),(e=zs(t,t.pendingProps.children)).flags|=2,t.memoizedState=null,e}function Rs(e,t,n){e.lanes|=t;var r=e.alternate;null!==r&&(r.lanes|=t),eo(e.return,t,n)}function $s(e){for(var t=null;null!==e;){var n=e.alternate;null!==n&&null===bi(n)&&(t=e),e=e.sibling}return t}function Ls(e,t,n,r,a,o){var i=e.memoizedState;null===i?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:a,treeForkCount:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=a,i.treeForkCount=o)}function js(e){var t=e.child;for(e.child=null;null!==t;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function Is(e,t,n){var r=t.pendingProps,a=r.revealOrder,o=r.tail;r=r.children;var i=mi.current;if(128&t.flags)return gi(0,i),null;var l=0!==(2&i);if(l?(i=1&i|2,t.flags|=128):i&=1,gi(0,i),"backwards"===a&&null!==e?(js(e),ds(e,t,r,n),js(e)):ds(e,t,r,n),r=Fa?Ea:0,!l&&null!==e&&0!==(128&e.flags))e:for(e=t.child;null!==e;){if(13===e.tag)null!==e.memoizedState&&Rs(e,n,t);else if(19===e.tag)Rs(e,n,t);else if(null!==e.child){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;null===e.sibling;){if(null===e.return||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(a){case"backwards":null===(n=$s(t.child))?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null,js(t)),Ls(t,!0,a,null,o,r);break;case"unstable_legacy-backwards":for(n=null,a=t.child,t.child=null;null!==a;){if(null!==(e=a.alternate)&&null===bi(e)){t.child=a;break}e=a.sibling,a.sibling=n,n=a,a=e}Ls(t,!0,n,null,o,r);break;case"together":Ls(t,!1,null,null,void 0,r);break;case"independent":t.memoizedState=null;break;default:null===(n=$s(t.child))?(a=t.child,t.child=null):(a=n.sibling,n.sibling=null),Ls(t,!1,a,n,o,r)}return t.child}function Ds(e,t,n){var r=t.pendingProps;return Ja(0,t.type,r.value),ds(e,t,r.children,n),t.child}function Fs(e,t,n){if(null!==e&&(t.dependencies=e.dependencies),Ac|=t.lanes,0===(n&t.childLanes)){if(null===e)return null;if(no(e,t,n,!1),0===(n&t.childLanes))return null}if(null!==e&&t.child!==e.child)throw Error(o(153));if(null!==t.child){for(n=pa(e=t.child,e.pendingProps),t.child=n,n.return=t;null!==e.sibling;)e=e.sibling,(n=n.sibling=pa(e,e.pendingProps)).return=t;n.sibling=null}return t.child}function As(e,t){return 0!==(e.lanes&t)||!(null===(e=e.dependencies)||!ro(e))}function Ms(e,t,n){if(null!==e)if(e.memoizedProps!==t.pendingProps)cs=!0;else{if(!As(e,n)&&0===(128&t.flags))return cs=!1,function(e,t,n){switch(t.tag){case 3:de(t,t.stateNode.containerInfo),Ja(0,fo,e.memoizedState.cache),qa();break;case 27:case 5:pe(t);break;case 4:de(t,t.stateNode.containerInfo);break;case 10:Ja(0,t.type,t.memoizedProps.value);break;case 31:if(null!==t.memoizedState)return t.flags|=128,di(t),null;break;case 13:var r=t.memoizedState;if(null!==r){if(null!==r.dehydrated)return ci(t),t.flags|=128,null;r=no(e,t,n,!1);var a=t.child.childLanes;return r||0!==(n&a)?Ns(e,t,n):(ci(t),null!==(e=Fs(e,t,n))?e.sibling:null)}ci(t);break;case 19:if(128&t.flags)return Is(e,t,n);if(a=0!==(128&e.flags),(r=0!==(n&t.childLanes))||(no(e,t,n,!1),r=0!==(n&t.childLanes)),a){if(r)return Is(e,t,n);t.flags|=128}if(null!==(a=t.memoizedState)&&(a.rendering=null,a.tail=null,a.lastEffect=null),gi(0,mi.current),r)break;return null;case 22:return t.lanes=0,ms(e,t,n,t.pendingProps);case 24:Ja(0,fo,e.memoizedState.cache)}return Fs(e,t,n)}(e,t,n);cs=0!==(131072&e.flags)}else cs=!1,Fa&&0!==(1048576&t.flags)&&Ra(t,Ea,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=$o(t.elementType),t.type=e,"function"!==typeof e){if(void 0!==e&&null!==e){var a=e.$$typeof;if(a===I){t.tag=11,t=fs(null,t,e,r,n);break e}if(a===A){t.tag=14,t=ps(null,t,e,r,n);break e}if(a===j){t.tag=10,t.type=e,t=Ds(null,t,n);break e}}throw t=Y(e)||e,Error(o(306,t,""))}fa(e)?(r=es(e,r),t.tag=1,t=Ss(null,t,e,r,n)):(t.tag=0,t=ws(null,t,e,r,n))}return t;case 0:return ws(e,t,t.type,t.pendingProps,n);case 1:return Ss(e,t,r=t.type,a=es(r,t.pendingProps),n);case 3:e:{if(de(t,t.stateNode.containerInfo),null===e)throw Error(o(387));r=t.pendingProps;var i=t.memoizedState;a=i.element,Qo(e,t),ei(t,r,null,n);var l=t.memoizedState;if(r=l.cache,Ja(0,fo,r),r!==i.cache&&to(t,[fo],n,!0),Zo(),r=l.element,i.isDehydrated){if(i={element:r,isDehydrated:!1,cache:l.cache},t.updateQueue.baseState=i,t.memoizedState=i,256&t.flags){t=_s(e,t,r,n);break e}if(r!==a){Xa(a=wa(Error(o(424)),t)),t=_s(e,t,r,n);break e}if(9===(e=t.stateNode.containerInfo).nodeType)e=e.body;else e="HTML"===e.nodeName?e.ownerDocument.body:e;for(Da=Op(e.firstChild),Ia=t,Fa=!0,Aa=null,Ma=!0,n=Wo(t,null,r,n),t.child=n;n;)n.flags=-3&n.flags|134221824,n=n.sibling}else{if(qa(),r===a){t=Fs(e,t,n);break e}ds(e,t,r,n)}t=t.child}return t;case 26:return xs(e,t),null===e?(n=Wp(t.type,null,t.pendingProps,null))?t.memoizedState=n:Fa||(t.stateNode=Uf(t.type,t.pendingProps,ue.current,t)):t.memoizedState=Wp(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return pe(t),null===e&&Fa&&(r=t.stateNode=jp(t.type,t.pendingProps,ue.current),Ia=t,Ma=!0,a=Da,Gf(t.type)?(Rp=a,Da=Op(r.firstChild)):Da=a),ds(e,t,t.pendingProps.children,n),xs(e,t),null===e&&(t.flags|=4194304),t.child;case 5:return null===e&&Fa&&((a=r=Da)&&(null!==(r=function(e,t,n,r){for(;1===e.nodeType;){var a=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&("INPUT"!==e.nodeName||"hidden"!==e.type))break}else if(r){if(!e[ft])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if("stylesheet"===(o=e.getAttribute("rel"))&&e.hasAttribute("data-precedence"))break;if(o!==a.rel||e.getAttribute("href")!==(null==a.href||""===a.href?null:a.href)||e.getAttribute("crossorigin")!==(null==a.crossOrigin?null:a.crossOrigin)||e.getAttribute("title")!==(null==a.title?null:a.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(((o=e.getAttribute("src"))!==(null==a.src?null:a.src)||e.getAttribute("type")!==(null==a.type?null:a.type)||e.getAttribute("crossorigin")!==(null==a.crossOrigin?null:a.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else{if("input"!==t||"hidden"!==e.type)return e;var o=null==a.name?null:""+a.name;if("hidden"===a.type&&e.getAttribute("name")===o)return e}if(null===(e=Op(e.nextSibling)))break}return null}(r,t.type,t.pendingProps,Ma))?(t.stateNode=r,Ia=t,Da=Op(r.firstChild),Ma=!1,a=!0):a=!1),a||Ha(t)),pe(t),a=t.type,i=t.pendingProps,l=null!==e?e.memoizedProps:null,r=i.children,Hf(a,i)?r=null:null!==l&&Hf(a,l)&&(t.flags|=32),null!==t.memoizedState&&(a=Ri(e,t,ji,null,null,n),hh._currentValue=a),xs(e,t),ds(e,t,r,n),t.child;case 6:return null===e&&Fa&&((e=n=Da)&&(null!==(n=function(e,t,n){if(""===t)return null;for(;3!==e.nodeType;){if((1!==e.nodeType||"INPUT"!==e.nodeName||"hidden"!==e.type)&&!n)return null;if(null===(e=Op(e.nextSibling)))return null}return e}(n,t.pendingProps,Ma))?(t.stateNode=n,Ia=t,Da=null,e=!0):e=!1),e||Ha(t)),null;case 13:return Ns(e,t,n);case 4:return de(t,t.stateNode.containerInfo),r=t.pendingProps,null===e?t.child=Bo(t,null,r,n):ds(e,t,r,n),t.child;case 11:return fs(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,xs(e,t),ds(e,t,r,n),t.child;case 8:case 12:return ds(e,t,t.pendingProps.children,n),t.child;case 10:return Ds(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,ao(t),r=r(a=oo(a)),t.flags|=1,ds(e,t,r,n),t.child;case 14:return ps(e,t,t.type,t.pendingProps,n);case 15:return hs(e,t,t.type,t.pendingProps,n);case 19:return Is(e,t,n);case 31:return function(e,t,n){var r=t.pendingProps,a=0!==(128&t.flags);if(t.flags&=-129,null===e){if(Fa){if("hidden"===r.mode)return e=bs(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},gs(null,e);if(di(t),(e=Da)?null!==(e=null!==(e=Np(e,Ma))&&"&"===e.data?e:null)&&(t.memoizedState={dehydrated:e,treeContext:null!==Na?{id:za,overflow:Pa}:null,retryLane:536870912,hydrationErrors:null},(n=ba(e)).return=t,t.child=n,Ia=t,Da=null):e=null,null===e)throw Ha(t);return t.lanes=536870912,null}return bs(t,r)}var i=e.memoizedState;if(null!==i){var l=i.dehydrated;if(di(t),a)if(256&t.flags)t.flags&=-257,t=vs(e,t,n);else{if(null===t.memoizedState)throw Error(o(558));t.child=e.child,t.flags|=128,t=null}else if(cs||no(e,t,n,!1),a=0!==(n&e.childLanes),cs||a){if(null===ri.current){if(null!==(r=zc)&&0!==(l=Ze(r,n))&&l!==i.retryLane)throw i.retryLane=l,ia(e,l),pd(r,e,l),us;Ed()}t=vs(e,t,n)}else e=i.treeContext,Da=Op(l.nextSibling),Ia=t,Fa=!0,Aa=null,Ma=!1,null!==e&&ja(t,e),(t=bs(t,r)).flags|=134221824;return t}return(e=pa(e.child,{mode:r.mode,children:r.children})).ref=t.ref,t.child=e,e.return=t,e}(e,t,n);case 22:return ms(e,t,n,t.pendingProps);case 24:return ao(t),r=oo(fo),null===e?(null===(a=_o())&&(a=zc,i=po(),a.pooledCache=i,i.refCount++,null!==i&&(a.pooledCacheLanes|=n),a=i),t.memoizedState={parent:r,cache:a},qo(t),Ja(0,fo,a)):(0!==(e.lanes&n)&&(Qo(e,t),ei(t,null,null,n),Zo()),a=e.memoizedState,i=t.memoizedState,a.parent!==r?(a={parent:r,cache:r},t.memoizedState=a,0===t.lanes&&(t.memoizedState=t.updateQueue.baseState=a),Ja(0,fo,r)):(r=i.cache,Ja(0,fo,r),r!==a.cache&&to(t,[fo],n,!0))),ds(e,t,t.pendingProps.children,n),t.child;case 30:return null===t.stateNode&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),null!=(r=t.pendingProps).name&&"auto"!==r.name?t.flags|=null===e?18882560:18874368:Fa&&$a(t),null!==e&&e.memoizedProps.name!==r.name?t.flags|=4194816:xs(e,t),ds(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(o(156,t.tag))}function Us(e){e.flags|=4}function Hs(e,t,n,r,a){var o;if((o=0!==(32&e.mode))&&(o=null===n?rh(t,r):rh(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),o){if(e.flags|=16777216,(335544128&a)===a)if(e.stateNode.complete)e.flags|=8192;else{if(!kd())throw Lo=Po,No;e.flags|=8192}}else e.flags&=-16777217}function Bs(e,t){if("stylesheet"!==t.type||0!==(4&t.state.loading))e.flags&=-16777217;else if(e.flags|=16777216,!ah(t)){if(!kd())throw Lo=Po,No;e.flags|=8192}}function Ws(e,t){null!==t&&(e.flags|=4),16384&e.flags&&(t=22!==e.tag?Xe():536870912,e.lanes|=t,Bc|=t)}function Vs(e,t){if(!Fa)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,r=null;null!==n;)null!==n.alternate&&(r=n),n=n.sibling;null===r?t||null===e.tail?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;null!==t;)null!==t.alternate&&(n=t),t=t.sibling;null===n?e.tail=null:n.sibling=null}}function qs(e){var t=null!==e.alternate&&e.alternate.child===e.child,n=0,r=0;if(t)for(var a=e.child;null!==a;)n|=a.lanes|a.childLanes,r|=1206910976&a.subtreeFlags,r|=1206910976&a.flags,a.return=e,a=a.sibling;else for(a=e.child;null!==a;)n|=a.lanes|a.childLanes,r|=a.subtreeFlags,r|=a.flags,a.return=e,a=a.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Qs(e,t,n){var r=t.pendingProps;switch(La(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return qs(t),null;case 3:return n=t.stateNode,r=null,null!==e&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),Za(fo),fe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),null!==e&&null!==e.child||(Va(t)?Us(t):null===e||e.memoizedState.isDehydrated&&0===(256&t.flags)||(t.flags|=1024,Qa())),qs(t),null;case 26:var a=t.type,i=t.memoizedState;return null===e?(Us(t),null!==i?(qs(t),Bs(t,i)):(qs(t),Hs(t,a,null,r,n))):i?i!==e.memoizedState?(Us(t),qs(t),Bs(t,i)):(qs(t),t.flags&=-16777217):((e=e.memoizedProps)!==r&&Us(t),qs(t),Hs(t,a,e,r,n)),null;case 27:if(he(t),n=ue.current,a=t.type,null!==e&&null!=t.stateNode)e.memoizedProps!==r&&Us(t);else{if(!r){if(null===t.stateNode)throw Error(o(166));return qs(t),t.subtreeFlags&=-33554433,null}e=le.current,Va(t)?Ba(t):(e=jp(a,r,n),t.stateNode=e,Us(t))}return qs(t),t.subtreeFlags&=-33554433,null;case 5:if(he(t),a=t.type,null!==e&&null!=t.stateNode)e.memoizedProps!==r&&Us(t);else{if(!r){if(null===t.stateNode)throw Error(o(166));return qs(t),t.subtreeFlags&=-33554433,null}if(i=le.current,Va(t))Ba(t);else{var l=Ff(ue.current);switch(i){case 1:i=l.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:i=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":i=l.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":i=l.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":(i=l.createElement("div")).innerHTML="<script><\/script>",i=i.removeChild(i.firstChild);break;case"select":i="string"===typeof r.is?l.createElement("select",{is:r.is}):l.createElement("select"),r.multiple?i.multiple=!0:r.size&&(i.size=r.size);break;default:i="string"===typeof r.is?l.createElement(a,{is:r.is}):l.createElement(a)}}i[ot]=t,i[it]=r;e:for(l=t.child;null!==l;){if(5===l.tag||6===l.tag)i.appendChild(l.stateNode);else if(4!==l.tag&&27!==l.tag&&null!==l.child){l.child.return=l,l=l.child;continue}if(l===t)break e;for(;null===l.sibling;){if(null===l.return||l.return===t)break e;l=l.return}l.sibling.return=l.return,l=l.sibling}t.stateNode=i;e:switch($f(i,a,r),a){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Us(t)}}return qs(t),t.subtreeFlags&=-33554433,Hs(t,t.type,null===e?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&null!=t.stateNode)e.memoizedProps!==r&&Us(t);else{if("string"!==typeof r&&null===t.stateNode)throw Error(o(166));if(e=ue.current,Va(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,null!==(a=Ia))switch(a.tag){case 27:case 5:r=a.memoizedProps}e[ot]=t,(e=!!(e.nodeValue===n||null!==r&&!0===r.suppressHydrationWarning||Pf(e.nodeValue,n)))||Ha(t,!0)}else(e=Ff(e).createTextNode(r))[ot]=t,t.stateNode=e}return qs(t),null;case 31:if(n=t.memoizedState,null===e||null!==e.memoizedState){if(r=Va(t),null!==n){if(null===e){if(!r)throw Error(o(318));if(!(e=null!==(e=t.memoizedState)?e.dehydrated:null))throw Error(o(557));e[ot]=t}else qa(),0===(128&t.flags)&&(t.memoizedState=null),t.flags|=4;qs(t),e=!1}else n=Qa(),null!==e&&null!==e.memoizedState&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return 256&t.flags?(hi(t),t):(hi(t),null);if(0!==(128&t.flags))throw Error(o(558))}return qs(t),null;case 13:if(r=t.memoizedState,null===e||null!==e.memoizedState&&null!==e.memoizedState.dehydrated){if(a=Va(t),null!==r&&null!==r.dehydrated){if(null===e){if(!a)throw Error(o(318));if(!(a=null!==(a=t.memoizedState)?a.dehydrated:null))throw Error(o(317));a[ot]=t}else qa(),0===(128&t.flags)&&(t.memoizedState=null),t.flags|=4;qs(t),a=!1}else a=Qa(),null!==e&&null!==e.memoizedState&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return 256&t.flags?(hi(t),t):(hi(t),null)}return hi(t),0!==(128&t.flags)?(t.lanes=n,t):(n=null!==r,e=null!==e&&null!==e.memoizedState,n&&(a=null,null!==(r=t.child).alternate&&null!==r.alternate.memoizedState&&null!==r.alternate.memoizedState.cachePool&&(a=r.alternate.memoizedState.cachePool.pool),i=null,null!==r.memoizedState&&null!==r.memoizedState.cachePool&&(i=r.memoizedState.cachePool.pool),i!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Ws(t,t.updateQueue),qs(t),null);case 4:return fe(),null===e&&xf(t.stateNode.containerInfo),t.flags|=67108864,qs(t),null;case 10:return Za(t.type),qs(t),null;case 19:if(yi(t),null===(r=t.memoizedState))return qs(t),null;if(a=0!==(128&t.flags),null===(i=r.rendering))if(a)Vs(r,!1);else{if(0!==Fc||null!==e&&0!==(128&e.flags))for(e=t.child;null!==e;){if(null!==(i=bi(e))){for(t.flags|=128,Vs(r,!1),e=i.updateQueue,t.updateQueue=e,Ws(t,e),t.subtreeFlags=0,e=n,n=t.child;null!==n;)ha(n,e),n=n.sibling;return gi(0,1&mi.current|2),Fa&&Oa(t,r.treeForkCount),t.child}e=e.sibling}null!==r.tail&&Ee()>Yc&&(t.flags|=128,a=!0,Vs(r,!1),t.lanes=4194304)}else{if(!a)if(null!==(e=bi(i))){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Ws(t,e),Vs(r,!0),null===r.tail&&"collapsed"!==r.tailMode&&"visible"!==r.tailMode&&!i.alternate&&!Fa)return qs(t),null}else 2*Ee()-r.renderingStartTime>Yc&&536870912!==n&&(t.flags|=128,a=!0,Vs(r,!1),t.lanes=4194304);r.isBackwards?(i.sibling=t.child,t.child=i):(null!==(e=r.last)?e.sibling=i:t.child=i,r.last=i)}if(null!==r.tail){e:{for(n=e=r.tail;null!==n;){if(null!==n.alternate){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ee(),e.sibling=null,i=mi.current,i=a?1&i|2:1&i,"visible"===r.tailMode||"collapsed"===r.tailMode||!n||Fa?gi(0,i):(n=i,ae(si,t),ae(mi,n),null===ui&&(ui=t)),Fa&&Oa(t,r.treeForkCount),e}return qs(t),null;case 22:case 23:return hi(t),li(),r=null!==t.memoizedState,null!==e?null!==e.memoizedState!==r&&(t.flags|=8192):r&&(t.flags|=8192),r?0!==(536870912&n)&&0===(128&t.flags)&&(qs(t),6&t.subtreeFlags&&(t.flags|=8192)):qs(t),null!==(n=t.updateQueue)&&Ws(t,n.retryQueue),n=null,null!==e&&null!==e.memoizedState&&null!==e.memoizedState.cachePool&&(n=e.memoizedState.cachePool.pool),r=null,null!==t.memoizedState&&null!==t.memoizedState.cachePool&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),null!==e&&re(So),null;case 24:return n=null,null!==e&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),Za(fo),qs(t),null;case 25:return null;case 30:return t.flags|=33554432,qs(t),null}throw Error(o(156,t.tag))}function Xs(e,t){switch(La(t),t.tag){case 1:return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 3:return Za(fo),fe(),0!==(65536&(e=t.flags))&&0===(128&e)?(t.flags=-65537&e|128,t):null;case 26:case 27:case 5:return he(t),null;case 31:if(null!==t.memoizedState){if(hi(t),null===t.alternate)throw Error(o(340));qa()}return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 13:if(hi(t),null!==(e=t.memoizedState)&&null!==e.dehydrated){if(null===t.alternate)throw Error(o(340));qa()}return 65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 19:return yi(t),65536&(e=t.flags)?(t.flags=-65537&e|128,null!==(e=t.memoizedState)&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return fe(),null;case 10:return Za(t.type),null;case 22:case 23:return hi(t),li(),null!==e&&re(So),65536&(e=t.flags)?(t.flags=-65537&e|128,t):null;case 24:return Za(fo),null;default:return null}}function Ys(e,t){switch(La(t),t.tag){case 3:Za(fo),fe();break;case 26:case 27:case 5:he(t);break;case 4:fe();break;case 31:null!==t.memoizedState&&hi(t);break;case 13:hi(t);break;case 19:yi(t);break;case 10:Za(t.type);break;case 22:case 23:hi(t),li(),null!==e&&re(So);break;case 24:Za(fo)}}function Gs(e,t){try{var n=t.updateQueue,r=null!==n?n.lastEffect:null;if(null!==r){var a=r.next;n=a;do{if((n.tag&e)===e){r=void 0;var o=n.create,i=n.inst;r=o(),i.destroy=r}n=n.next}while(n!==a)}}catch(l){Wd(t,t.return,l)}}function Ks(e,t,n){try{var r=t.updateQueue,a=null!==r?r.lastEffect:null;if(null!==a){var o=a.next;r=o;do{if((r.tag&e)===e){var i=r.inst,l=i.destroy;if(void 0!==l){i.destroy=void 0,a=t;var s=n,u=l;try{u()}catch(c){Wd(a,s,c)}}}r=r.next}while(r!==o)}}catch(c){Wd(t,t.return,c)}}function Js(e){var t=e.updateQueue;if(null!==t){var n=e.stateNode;try{ni(t,n)}catch(r){Wd(e,e.return,r)}}}function Zs(e,t,n){n.props=es(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(r){Wd(e,t,r)}}function eu(e,t){try{var n=e.ref;if(null!==n){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var a=e.stateNode,o=Gr(e.memoizedProps,a);null!==a.ref&&a.ref.name===o||(a.ref=ip(o)),r=a.ref;break;case 7:if(null===e.stateNode){var i=new lp(e);m(e.child,!1,Sp,i,void 0,void 0),e.stateNode=i}r=e.stateNode;break;default:r=e.stateNode}"function"===typeof n?e.refCleanup=n(r):n.current=r}}catch(l){Wd(e,t,l)}}function tu(e,t){var n=e.ref,r=e.refCleanup;if(null!==n)if("function"===typeof r)try{r()}catch(a){Wd(e,t,a)}finally{e.refCleanup=null,null!=(e=e.alternate)&&(e.refCleanup=null)}else if("function"===typeof n)try{n(null)}catch(o){Wd(e,t,o)}else n.current=null}function nu(e,t){if((5===e.tag||27===e.tag||6===e.tag)&&null===e.alternate&&null!==t)for(var n=0;n<t.length;n++)Ep(e.stateNode,t[n])}function ru(e){for(var t=e.return;null!==t&&(iu(t)&&Ep(e.stateNode,t.stateNode),!ou(t));)t=t.return}function au(e){for(var t=e.return;null!==t&&(iu(t)&&Tp(e.stateNode,t.stateNode),!ou(t));)t=t.return}function ou(e){return 5===e.tag||3===e.tag||27===e.tag}function iu(e){return e&&7===e.tag&&null!==e.stateNode}function lu(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{e:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&r.focus();break e;case"img":n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(a){Wd(e,e.return,a)}}function su(e,t,n){try{var r=e.stateNode;!function(e,t,n,r){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,i=null,l=null,s=null,u=null,c=null,d=null;for(h in n){var f=n[h];if(n.hasOwnProperty(h)&&null!=f)switch(h){case"checked":case"value":break;case"defaultValue":u=f;default:r.hasOwnProperty(h)||Of(e,t,h,null,r,f)}}for(var p in r){var h=r[p];if(f=n[p],r.hasOwnProperty(p)&&(null!=h||null!=f))switch(p){case"type":h!==f&&(Nt=!0),i=h;break;case"name":h!==f&&(Nt=!0),a=h;break;case"checked":h!==f&&(Nt=!0),c=h;break;case"defaultChecked":h!==f&&(Nt=!0),d=h;break;case"value":h!==f&&(Nt=!0),l=h;break;case"defaultValue":h!==f&&(Nt=!0),s=h;break;case"children":case"dangerouslySetInnerHTML":if(null!=h)throw Error(o(137,t));break;default:h!==f&&Of(e,t,p,h,r,f)}}return void At(e,l,s,u,c,d,i,a);case"select":for(i in h=l=s=p=null,n)if(u=n[i],n.hasOwnProperty(i)&&null!=u)switch(i){case"value":break;case"multiple":h=u;default:r.hasOwnProperty(i)||Of(e,t,i,null,r,u)}for(a in r)if(i=r[a],u=n[a],r.hasOwnProperty(a)&&(null!=i||null!=u))switch(a){case"value":i!==u&&(Nt=!0),p=i;break;case"defaultValue":i!==u&&(Nt=!0),s=i;break;case"multiple":i!==u&&(Nt=!0),l=i;default:i!==u&&Of(e,t,a,i,r,u)}return t=s,n=l,r=h,void(null!=p?Ht(e,!!n,p,!1):!!r!==!!n&&(null!=t?Ht(e,!!n,t,!0):Ht(e,!!n,n?[]:"",!1)));case"textarea":for(s in h=p=null,n)if(a=n[s],n.hasOwnProperty(s)&&null!=a&&!r.hasOwnProperty(s))switch(s){case"value":case"children":break;default:Of(e,t,s,null,r,a)}for(l in r)if(a=r[l],i=n[l],r.hasOwnProperty(l)&&(null!=a||null!=i))switch(l){case"value":a!==i&&(Nt=!0),p=a;break;case"defaultValue":a!==i&&(Nt=!0),h=a;break;case"children":break;case"dangerouslySetInnerHTML":if(null!=a)throw Error(o(91));break;default:a!==i&&Of(e,t,l,a,r,i)}return void Bt(e,p,h);case"option":for(var m in n)if(p=n[m],n.hasOwnProperty(m)&&null!=p&&!r.hasOwnProperty(m))if("selected"===m)e.selected=!1;else Of(e,t,m,null,r,p);for(u in r)if(p=r[u],h=n[u],r.hasOwnProperty(u)&&p!==h&&(null!=p||null!=h))if("selected"===u)p!==h&&(Nt=!0),e.selected=p&&"function"!==typeof p&&"symbol"!==typeof p;else Of(e,t,u,p,r,h);return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var g in n)p=n[g],n.hasOwnProperty(g)&&null!=p&&!r.hasOwnProperty(g)&&Of(e,t,g,null,r,p);for(c in r)if(p=r[c],h=n[c],r.hasOwnProperty(c)&&p!==h&&(null!=p||null!=h))switch(c){case"children":case"dangerouslySetInnerHTML":if(null!=p)throw Error(o(137,t));break;default:Of(e,t,c,p,r,h)}return;default:if(Yt(t)){for(var y in n)p=n[y],n.hasOwnProperty(y)&&void 0!==p&&!r.hasOwnProperty(y)&&Rf(e,t,y,void 0,r,p);for(d in r)p=r[d],h=n[d],!r.hasOwnProperty(d)||p===h||void 0===p&&void 0===h||Rf(e,t,d,p,r,h);return}}for(var b in n)p=n[b],n.hasOwnProperty(b)&&null!=p&&!r.hasOwnProperty(b)&&Of(e,t,b,null,r,p);for(f in r)p=r[f],h=n[f],!r.hasOwnProperty(f)||p===h||null==p&&null==h||Of(e,t,f,p,r,h)}(r,e.type,n,t),r[it]=t}catch(a){Wd(e,e.return,a)}}function uu(e){return 5===e.tag||3===e.tag||26===e.tag||27===e.tag&&Gf(e.type)||4===e.tag}function cu(e){e:for(;;){for(;null===e.sibling;){if(null===e.return||uu(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;5!==e.tag&&6!==e.tag&&18!==e.tag;){if(27===e.tag&&Gf(e.type))continue e;if(2&e.flags)continue e;if(null===e.child||4===e.tag)continue e;e.child.return=e,e=e.child}if(!(2&e.flags))return e.stateNode}}function du(e,t,n,r){var a=e.tag;if(5===a||6===a)a=e.stateNode,t?(9===n.nodeType?n.body:"HTML"===n.nodeName?n.ownerDocument.body:n).insertBefore(a,t):((t=9===n.nodeType?n.body:"HTML"===n.nodeName?n.ownerDocument.body:n).appendChild(a),null!==(n=n._reactRootContainer)&&void 0!==n||null!==t.onclick||(t.onclick=Zt)),nu(e,r),Nt=!0;else if(4!==a&&(27===a&&(nu(e,r),r=null,Gf(e.type)&&(n=e.stateNode,t=null)),null!==(e=e.child)))for(du(e,t,n,r),e=e.sibling;null!==e;)du(e,t,n,r),e=e.sibling}function fu(e,t,n,r){var a=e.tag;if(5===a||6===a)a=e.stateNode,t?n.insertBefore(a,t):n.appendChild(a),nu(e,r),Nt=!0;else if(4!==a&&(27===a&&(nu(e,r),r=null,Gf(e.type)&&(n=e.stateNode)),null!==(e=e.child)))for(fu(e,t,n,r),e=e.sibling;null!==e;)fu(e,t,n,r),e=e.sibling}function pu(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);$f(t,r,n),t[ot]=e,t[it]=n}catch(o){Wd(e,e.return,o)}}var hu=!1,mu=null;function gu(e){30!==e.tag&&0===(33554432&e.subtreeFlags)||(hu=!0)}var yu=null;function bu(){var e=yu;return yu=null,e}var vu=0;function xu(e,t,n,r,a){return vu=0,wu(e.child,t,n,r,a)}function wu(e,t,n,r,a){for(var o=!1;null!==e;){if(5===e.tag){var i=e.stateNode;if(null!==r){var l=np(i);r.push(l),l.view&&(o=!0)}else o||np(i).view&&(o=!0);hu=!0,Zf(i,0===vu?t:t+"_"+vu,n),vu++}else 22===e.tag&&null!==e.memoizedState||30===e.tag&&a||wu(e.child,t,n,r,a)&&(o=!0);e=e.sibling}return o}function ku(e,t){for(;null!==e;)5===e.tag?ep(e.stateNode,e.memoizedProps):22===e.tag&&null!==e.memoizedState||30===e.tag&&t||ku(e.child,t),e=e.sibling}function Su(e){if(0!==(18874368&e.subtreeFlags))for(e=e.child;null!==e;){if((22!==e.tag||null===e.memoizedState)&&(Su(e),30===e.tag&&0!==(18874368&e.flags)&&e.stateNode.paired)){var t=e.memoizedProps;if(null==t.name||"auto"===t.name)throw Error(o(544));var n=t.name;"none"!==(t=Jr(t.default,t.share))&&(xu(e,n,t,null,!1)||ku(e.child,!1))}e=e.sibling}}function _u(e,t){if(30===e.tag){var n=e.stateNode,r=e.memoizedProps,a=Gr(r,n),o=Jr(r.default,n.paired?r.share:r.enter);"none"!==o?xu(e,a,o,null,!1)?(Su(e),n.paired||t||fd(e,r.onEnter)):ku(e.child,!1):Su(e)}else if(0!==(33554432&e.subtreeFlags))for(e=e.child;null!==e;)_u(e,t),e=e.sibling;else Su(e)}function Eu(e){if(null!==mu&&0!==mu.size){var t=mu;if(0!==(18874368&e.subtreeFlags))for(e=e.child;null!==e;){if(22!==e.tag||null===e.memoizedState){if(30===e.tag&&0!==(18874368&e.flags)){var n=e.memoizedProps,r=n.name;if(null!=r&&"auto"!==r){var a=t.get(r);if(void 0!==a){var o=Jr(n.default,n.share);if("none"!==o&&(xu(e,r,o,null,!1)?(o=e.stateNode,a.paired=o,o.paired=a,fd(e,n.onShare)):ku(e.child,!1)),t.delete(r),0===t.size)break}}}Eu(e)}e=e.sibling}}}function Tu(e){if(30===e.tag){var t=e.memoizedProps,n=Gr(t,e.stateNode),r=null!==mu?mu.get(n):void 0,a=Jr(t.default,void 0!==r?t.share:t.exit);"none"!==a&&(xu(e,n,a,null,!1)?void 0!==r?(a=e.stateNode,r.paired=a,a.paired=r,mu.delete(n),fd(e,t.onShare)):fd(e,t.onExit):ku(e.child,!1)),null!==mu&&Eu(e)}else if(0!==(33554432&e.subtreeFlags))for(e=e.child;null!==e;)Tu(e),e=e.sibling;else null!==mu&&Eu(e)}function Cu(e){for(e=e.child;null!==e;){if(30===e.tag){var t=e.memoizedProps,n=Gr(t,e.stateNode);t=Jr(t.default,t.update),e.flags&=-5,"none"!==t&&xu(e,n,t,e.memoizedState=[],!1)}else 0!==(33554432&e.subtreeFlags)&&Cu(e);e=e.sibling}}function Nu(e){if(0!==(18874368&e.subtreeFlags))for(e=e.child;null!==e;){if(22!==e.tag||null===e.memoizedState){if(30===e.tag&&0!==(18874368&e.flags)){var t=e.stateNode;null!==t.paired&&(t.paired=null,ku(e.child,!1))}Nu(e)}e=e.sibling}}function zu(e){if(30===e.tag)e.stateNode.paired=null,ku(e.child,!1),Nu(e);else if(0!==(33554432&e.subtreeFlags))for(e=e.child;null!==e;)zu(e),e=e.sibling;else Nu(e)}function Pu(e){for(e=e.child;null!==e;)30===e.tag?ku(e.child,!1):0!==(33554432&e.subtreeFlags)&&Pu(e),e=e.sibling}function Ou(e,t,n,r,a,o,i){for(var l=!1;null!==t;){if(5===t.tag){var s=t.stateNode;if(null!==o&&vu<o.length){var u,c=o[vu],d=np(s);if((c.view||d.view)&&(l=!0),u=0===(4&e.flags))if(d.clip)u=!0;else{u=c.rect;var f=d.rect;u=u.y!==f.y||u.x!==f.x||u.height!==f.height||u.width!==f.width}u&&(e.flags|=4),d.abs?d=!c.abs:(c=c.rect,d=d.rect,d=c.height!==d.height||c.width!==d.width),d&&(e.flags|=32)}else e.flags|=32;0!==(4&e.flags)&&Zf(s,0===vu?n:n+"_"+vu,a),l&&0!==(4&e.flags)||(null===yu&&(yu=[]),yu.push(s,0===vu?r:r+"_"+vu,t.memoizedProps)),vu++}else 22===t.tag&&null!==t.memoizedState||(30===t.tag&&i?e.flags|=32&t.flags:Ou(e,t.child,n,r,a,o,i)&&(l=!0));t=t.sibling}return l}function Ru(e,t){for(e=e.child;null!==e;){if(30===e.tag){var n=e.memoizedProps,r=e.stateNode,a=Gr(n,r),o=Jr(n.default,n.update);if(t)var i=null===(r=r.clones)?null:r.map(rp);else i=e.memoizedState,e.memoizedState=null;r=e;var l=e.child;vu=0,a=Ou(r,l,a,a,o,i,!1),0!==(4&e.flags)&&a&&(t||fd(e,n.onUpdate))}else 0!==(33554432&e.subtreeFlags)&&Ru(e,t);e=e.sibling}}var $u=!1,Lu=!1,ju=!1,Iu=!1,Du="function"===typeof WeakSet?WeakSet:Set,Fu=null,Au=!1,Mu=!1,Uu=!1,Hu=!1;function Bu(e){for(;null!==Fu;){var t=Fu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:case 5:case 26:case 27:case 6:case 4:case 17:break;case 1:if(0!==(1024&a)&&null!==r){n=void 0,a=r.memoizedProps,r=r.memoizedState;var i=t.stateNode;try{var l=es(t.type,a);n=i.getSnapshotBeforeUpdate(l,r),i.__reactInternalSnapshotBeforeUpdate=n}catch(s){Wd(t,t.return,s)}}break;case 3:if(0!==(1024&a))if(9===(n=(r=t.stateNode.containerInfo).nodeType))Cp(r);else if(1===n)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Cp(r);break;default:r.textContent=""}break;case 30:n&&null!==r&&(n=Gr(r.memoizedProps,r.stateNode),"none"!==(a=Jr((a=t.memoizedProps).default,a.update))&&xu(r,n,a,r.memoizedState=[],!0));break;default:if(0!==(1024&a))throw Error(o(163))}if(null!==(r=t.sibling)){r.return=t.return,Fu=r;break}Fu=t.return}}function Wu(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:uc(e,n),4&r&&Gs(5,n);break;case 1:if(uc(e,n),4&r)if(e=n.stateNode,null===t)try{e.componentDidMount()}catch(i){Wd(n,n.return,i)}else{var a=es(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(a,t,e.__reactInternalSnapshotBeforeUpdate)}catch(l){Wd(n,n.return,l)}}64&r&&Js(n),512&r&&eu(n,n.return);break;case 3:if(uc(e,n),64&r&&null!==(e=n.updateQueue)){if(t=null,null!==n.child)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{ni(e,t)}catch(i){Wd(n,n.return,i)}}break;case 27:null===t&&4&r&&pu(n);case 26:case 5:uc(e,n),null===t&&4&r&&lu(n),512&r&&eu(n,n.return);break;case 12:uc(e,n);break;case 31:uc(e,n),4&r&&Zu(e,n);break;case 13:uc(e,n),4&r&&ec(e,n),64&r&&(null!==(e=n.memoizedState)&&(null!==(e=e.dehydrated)&&function(e,t){var n=e.ownerDocument;if("$~"===e.data)e._reactRetry=t;else if("$?"!==e.data||"loading"!==n.readyState)t();else{var r=function(){t(),n.removeEventListener("DOMContentLoaded",r)};n.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}(e,n=Xd.bind(null,n))));break;case 22:if(!(r=null!==n.memoizedState||$u)){var o=null!==t&&null!==t.memoizedState||Lu;t=$u,a=Lu,$u=r,(Lu=o)&&!a?(r=2,0!==(8772&n.subtreeFlags)&&(r|=1),dc(e,n,r)):uc(e,n),$u=t,Lu=a}break;case 30:uc(e,n),512&r&&eu(n,n.return);break;case 7:512&r&&eu(n,n.return);default:uc(e,n)}}function Vu(e,t){for(e=e.child;null!==e;)qu(e,t),e=e.sibling}function qu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;"function"===typeof r.setProperty?r.setProperty("display","none","important"):r.display="none"}else{var a=e.stateNode,o=e.memoizedProps.style,i=void 0!==o&&null!==o&&o.hasOwnProperty("display")?o.display:null;a.style.display=null==i||"boolean"===typeof i?"":(""+i).trim()}}catch(s){Wd(e,e.return,s)}Qu(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,Nt=!0}catch(s){Wd(e,e.return,s)}break;case 18:try{var l=e.stateNode;t?Jf(l,!0):Jf(e.stateNode,!1)}catch(s){Wd(e,e.return,s)}break;case 22:case 23:null===e.memoizedState&&Vu(e,t);break;default:Vu(e,t)}}function Qu(e,t){if(67108864&e.subtreeFlags)for(e=e.child;null!==e;){e:{var n=e,r=t;switch(n.tag){case 4:qu(n,r);break e;case 22:null===n.memoizedState&&Qu(n,r);break e;default:Qu(n,r)}}e=e.sibling}}function Xu(e){var t=e.alternate;null!==t&&(e.alternate=null,Xu(t)),e.child=null,e.deletions=null,e.sibling=null,5===e.tag&&(null!==(t=e.stateNode)&&ht(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Yu=null,Gu=!1;function Ku(e,t,n){for(n=n.child;null!==n;)Ju(e,t,n),n=n.sibling}function Ju(e,t,n){if(je&&"function"===typeof je.onCommitFiberUnmount)try{je.onCommitFiberUnmount(Le,n)}catch(o){}switch(n.tag){case 26:Lu||tu(n,t),Ku(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!Lu&&(n=n.stateNode).parentNode.removeChild(n);break;case 27:Lu||tu(n,t),au(n);var r=Yu,a=Gu;Gf(n.type)&&(Yu=n.stateNode,Gu=!1),Ku(e,t,n),Ip(n.stateNode,n.type,n.memoizedProps),Yu=r,Gu=a;break;case 5:Lu||tu(n,t),au(n);case 6:if(6===n.tag&&au(n),r=Yu,a=Gu,Yu=null,Ku(e,t,n),Gu=a,null!==(Yu=r))if(Gu)try{(9===Yu.nodeType?Yu.body:"HTML"===Yu.nodeName?Yu.ownerDocument.body:Yu).removeChild(n.stateNode),Nt=!0}catch(i){Wd(n,t,i)}else try{Yu.removeChild(n.stateNode),Nt=!0}catch(i){Wd(n,t,i)}break;case 18:null!==Yu&&(Gu?(Kf(9===(e=Yu).nodeType?e.body:"HTML"===e.nodeName?e.ownerDocument.body:e,n.stateNode),Xh(e)):Kf(Yu,n.stateNode));break;case 4:r=Yu,a=Gu,Yu=n.stateNode.containerInfo,Gu=!0,Ku(e,t,n),Yu=r,Gu=a;break;case 0:case 11:case 14:case 15:Ks(2,n,t),Lu||Ks(4,n,t),Ku(e,t,n);break;case 1:Lu||(tu(n,t),"function"===typeof(r=n.stateNode).componentWillUnmount&&Zs(n,t,r)),Ku(e,t,n);break;case 21:Ku(e,t,n);break;case 22:Lu=(r=Lu)||null!==n.memoizedState,Ku(e,t,n),Lu=r;break;case 30:tu(n,t),Ku(e,t,n);break;case 7:Lu||tu(n,t),Ku(e,t,n);break;default:Ku(e,t,n)}}function Zu(e,t){if(null===t.memoizedState&&(null!==(e=t.alternate)&&null!==(e=e.memoizedState))){e=e.dehydrated;try{Xh(e)}catch(n){Wd(t,t.return,n)}}}function ec(e,t){if(null===t.memoizedState&&(null!==(e=t.alternate)&&(null!==(e=e.memoizedState)&&null!==(e=e.dehydrated))))try{Xh(e)}catch(n){Wd(t,t.return,n)}}function tc(e,t){var n=function(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return null===t&&(t=e.stateNode=new Du),t;case 22:return null===(t=(e=e.stateNode)._retryCache)&&(t=e._retryCache=new Du),t;default:throw Error(o(435,e.tag))}}(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yd.bind(null,e,t);t.then(r,r)}})}function nc(e,t,n){var r=t.deletions;if(null!==r)for(var a=0;a<r.length;a++){var i=r[a],l=e,s=t,u=s;e:for(;null!==u;){switch(u.tag){case 27:if(Gf(u.type)){Yu=u.stateNode,Gu=!1;break e}break;case 5:Yu=u.stateNode,Gu=!1;break e;case 3:case 4:Yu=u.stateNode.containerInfo,Gu=!0;break e}u=u.return}if(null===Yu)throw Error(o(160));Ju(l,s,i),Yu=null,Gu=!1,null!==(l=i.alternate)&&(l.return=null),i.return=null}if(13886&t.subtreeFlags)for(t=t.child;null!==t;)ac(t,e,n),t=t.sibling}var rc=null;function ac(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(4&a&&null!==(r=null!==(r=e.updateQueue)?r.events:null))for(var i=0;i<r.length;i++){var l=r[i];l.ref.impl=l.nextImpl}nc(t,e,n),oc(e),4&a&&(Ks(3,e,e.return),Gs(3,e),Ks(5,e,e.return));break;case 1:nc(t,e,n),oc(e),512&a&&(Lu||null===r||tu(r,r.return)),64&a&&$u&&(null!==(e=e.updateQueue)&&(null!==(t=e.callbacks)&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=null===n?t:n.concat(t))));break;case 26:if(i=rc,nc(t,e,n),oc(e),512&a&&(Lu||null===r||tu(r,r.return)),4&a)if(a=null!==r?r.memoizedState:null,n=e.memoizedState,null===r)if(null===n)if(null===e.stateNode)if($u)e.stateNode=Uf(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=i.ownerDocument||i;t:switch(t){case"title":(!(r=a.getElementsByTagName("title")[0])||r[ft]||r[ot]||"http://www.w3.org/2000/svg"===r.namespaceURI||r.hasAttribute("itemprop"))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector("head > title"))),$f(r,t,n),r[ot]=e,vt(r),t=r;break e;case"link":if(i=th("link","href",a).get(t+(n.href||"")))for(l=0;l<i.length;l++)if((r=i[l]).getAttribute("href")===(null==n.href||""===n.href?null:n.href)&&r.getAttribute("rel")===(null==n.rel?null:n.rel)&&r.getAttribute("title")===(null==n.title?null:n.title)&&r.getAttribute("crossorigin")===(null==n.crossOrigin?null:n.crossOrigin)){i.splice(l,1);break t}$f(r=a.createElement(t),t,n),a.head.appendChild(r);break;case"meta":if(i=th("meta","content",a).get(t+(n.content||"")))for(l=0;l<i.length;l++)if((r=i[l]).getAttribute("content")===(null==n.content?null:""+n.content)&&r.getAttribute("name")===(null==n.name?null:n.name)&&r.getAttribute("property")===(null==n.property?null:n.property)&&r.getAttribute("http-equiv")===(null==n.httpEquiv?null:n.httpEquiv)&&r.getAttribute("charset")===(null==n.charSet?null:n.charSet)){i.splice(l,1);break t}$f(r=a.createElement(t),t,n),a.head.appendChild(r);break;default:throw Error(o(468,t))}r[ot]=e,vt(r),t=r}e.stateNode=t}else $u||nh(i,e.type,e.stateNode);else e.stateNode=Gp(i,n,e.memoizedProps);else a!==n?(null===a?null===(t=r.stateNode)||Lu||t.parentNode.removeChild(t):a.count--,null===n?$u||nh(i,e.type,e.stateNode):Gp(i,n,e.memoizedProps)):null===n&&null!==e.stateNode&&su(e,e.memoizedProps,r.memoizedProps);break;case 27:nc(t,e,n),oc(e),512&a&&(Lu||null===r||tu(r,r.return)),null!==r&&4&a&&su(e,e.memoizedProps,r.memoizedProps);break;case 5:if(i=ju,ju=!1,nc(t,e,n),ju=i,oc(e),512&a&&(Lu||null===r||tu(r,r.return)),32&e.flags){t=e.stateNode;try{Vt(t,""),Nt=!0}catch(d){Wd(e,e.return,d)}}4&a&&null!=e.stateNode&&su(e,t=e.memoizedProps,null!==r?r.memoizedProps:t),1024&a&&(Iu=!0);break;case 6:if(nc(t,e,n),oc(e),4&a){if(null===e.stateNode)throw Error(o(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,Nt=!0}catch(d){Wd(e,e.return,d)}}break;case 3:if(Nt=!1,eh=null,i=rc,rc=Mp(t.containerInfo),nc(t,e,n),rc=i,oc(e),4&a&&null!==r&&r.memoizedState.isDehydrated)try{Xh(t.containerInfo)}catch(d){Wd(e,e.return,d)}Iu&&(Iu=!1,ic(e)),Nt=!1;break;case 4:a=ju,ju=$u,r=zt(),i=rc,rc=Mp(e.stateNode.containerInfo),nc(t,e,n),oc(e),rc=i,Nt&&Mu&&(Uu=!0),Nt=r,ju=a;break;case 12:nc(t,e,n),oc(e);break;case 31:nc(t,e,n),oc(e),4&a&&(null!==(t=e.updateQueue)&&(e.updateQueue=null,tc(e,t)));break;case 13:nc(t,e,n),oc(e),8192&e.child.flags&&null!==e.memoizedState!==(null!==r&&null!==r.memoizedState)&&(Qc=Ee()),4&a&&(null!==(t=e.updateQueue)&&(e.updateQueue=null,tc(e,t)));break;case 22:i=null!==e.memoizedState,l=null!==r&&null!==r.memoizedState;var s=$u,u=Lu,c=ju;$u=s||i,ju=c||i,Lu=u||l,nc(t,e,n),Lu=u,ju=c,$u=s,oc(e),8192&a&&((t=e.stateNode)._visibility=i?-2&t._visibility:1|t._visibility,!i||null===r||l||$u||Lu||(n=$u,r=Lu,$u=i||$u,Lu=t=l||Lu,cc(e,2),$u=n,Lu=r),!i&&ju||Vu(e,i)),4&a&&(null!==(t=e.updateQueue)&&(null!==(n=t.retryQueue)&&(t.retryQueue=null,tc(e,n))));break;case 19:nc(t,e,n),oc(e),4&a&&(null!==(t=e.updateQueue)&&(e.updateQueue=null,tc(e,t)));break;case 30:512&a&&(Lu||null===r||tu(r,r.return)),a=zt(),i=Mu,l=(335544064&n)===n,s=e.memoizedProps,Mu=l&&"none"!==Jr(s.default,s.update),nc(t,e,n),oc(e),l&&null!==r&&Nt&&(e.flags|=4),Mu=i,Nt=a;break;case 21:break;case 7:512&a&&(Lu||null===r||tu(r,r.return)),r&&null!==r.stateNode&&(r.stateNode._fragmentFiber=e);default:nc(t,e,n),oc(e)}}function oc(e){var t=e.flags;if(2&t){try{for(var n,r=e.return;null!==r;){if(uu(r)){n=r;break}r=r.return}r=null;for(var a=e.return;null!==a;){if(iu(a)){var i=a.stateNode;null===r?r=[i]:r.push(i)}if(ou(a))break;a=a.return}var l=r;if(null==n)throw Error(o(160));switch(n.tag){case 27:var s=n.stateNode;fu(e,cu(e),s,l);break;case 5:var u=n.stateNode;32&n.flags&&(Vt(u,""),n.flags&=-33),fu(e,cu(e),u,l);break;case 3:case 4:var c=n.stateNode.containerInfo;du(e,cu(e),c,l);break;default:throw Error(o(161))}}catch(d){Wd(e,e.return,d)}e.flags&=-3}4096&t&&(e.flags&=-4097)}function ic(e){if(1024&e.subtreeFlags)for(e=e.child;null!==e;){var t=e;ic(t),5===t.tag&&1024&t.flags&&(t=t.stateNode,Sh=!0,t.reset(),Sh=!1),e=e.sibling}}function lc(e,t){if(9270&t.subtreeFlags)for(t=t.child;null!==t;)sc(t,e),t=t.sibling;else Ru(t,!1)}function sc(e,t){var n=e.alternate;if(null===n)_u(e,!1);else switch(e.tag){case 3:if(Hu=Au=!1,bu(),lc(t,e),!Au&&!Uu){if(null!==(e=yu))for(var r=0;r<e.length;r+=3){n=e[r];var a=e[r+1];ep(n,e[r+2]),null!==(n=n.ownerDocument.documentElement)&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}null!==(e=9===(e=t.containerInfo).nodeType?e.documentElement:e.ownerDocument.documentElement)&&""===e.style.viewTransitionName&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Hu=!0}yu=null;break;case 5:default:lc(t,e);break;case 4:r=Au,Au=!1,lc(t,e),Au&&(Uu=!0),Au=r;break;case 22:null===e.memoizedState&&(null!==n.memoizedState?_u(e,!1):lc(t,e));break;case 30:r=Au,a=bu(),Au=!1,lc(t,e),Au&&(e.flags|=4);var o=e.memoizedProps,i=e.stateNode;t=Gr(o,i),i=Gr(n.memoizedProps,i);var l=Jr(o.default,o.update);"none"===l?t=!1:(o=n.memoizedState,n.memoizedState=null,n=e.child,vu=0,t=Ou(e,n,t,i,l,o,!0),vu!==(null===o?0:o.length)&&(e.flags|=32)),0!==(4&e.flags)&&t?(fd(e,e.memoizedProps.onUpdate),yu=a):null!==a&&(a.push.apply(a,yu),yu=a),Au=0!==(32&e.flags)||r}}function uc(e,t){if(8772&t.subtreeFlags)for(t=t.child;null!==t;)Wu(e,t.alternate,t),t=t.sibling}function cc(e,t){for(e=e.child;null!==e;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:Ks(4,n,n.return),cc(n,r);break;case 1:tu(n,n.return);var a=n.stateNode;"function"===typeof a.componentWillUnmount&&Zs(n,n.return,a),cc(n,r);break;case 27:0!==(2&r)&&Ip(n.stateNode,n.type,n.memoizedProps);case 5:tu(n,n.return),5!==n.tag&&27!==n.tag||au(n),cc(n,r);break;case 6:au(n);break;case 26:tu(n,n.return),a=n.stateNode,null!==n.memoizedState||null===a||Lu||a.parentNode.removeChild(a),cc(n,r);break;case 22:null===n.memoizedState&&cc(n,r);break;case 30:tu(n,n.return),cc(n,r);break;case 7:tu(n,n.return);default:cc(n,r)}e=e.sibling}}function dc(e,t,n){for(n=0!==(8772&t.subtreeFlags)?n:-2&n,t=t.child;null!==t;){var r=t.alternate,a=e,o=t,i=o.flags,l=0!==(1&n);switch(o.tag){case 0:case 11:case 15:dc(a,o,n),Gs(4,o);break;case 1:if(dc(a,o,n),"function"===typeof(a=(r=o).stateNode).componentDidMount)try{a.componentDidMount()}catch(c){Wd(r,r.return,c)}if(null!==(a=(r=o).updateQueue)){var s=r.stateNode;try{var u=a.shared.hiddenCallbacks;if(null!==u)for(a.shared.hiddenCallbacks=null,a=0;a<u.length;a++)ti(u[a],s)}catch(c){Wd(r,r.return,c)}}l&&64&i&&Js(o),eu(o,o.return);break;case 27:0!==(2&n)&&pu(o);case 5:5!==o.tag&&27!==o.tag||ru(o),dc(a,o,n),l&&null===r&&4&i&&lu(o),eu(o,o.return);break;case 6:ru(o);break;case 26:s=o.stateNode,null!==o.memoizedState||null===s||$u||nh(Mp(s.ownerDocument),o.type,s),dc(a,o,n),l&&null===r&&4&i&&lu(o),eu(o,o.return);break;case 12:dc(a,o,n);break;case 31:dc(a,o,n),l&&4&i&&Zu(a,o);break;case 13:dc(a,o,n),l&&4&i&&ec(a,o);break;case 22:null===o.memoizedState&&dc(a,o,n),eu(o,o.return);break;case 30:dc(a,o,n),eu(o,o.return);break;case 7:eu(o,o.return);default:dc(a,o,n)}t=t.sibling}}function fc(e,t){var n=null;null!==e&&null!==e.memoizedState&&null!==e.memoizedState.cachePool&&(n=e.memoizedState.cachePool.pool),e=null,null!==t.memoizedState&&null!==t.memoizedState.cachePool&&(e=t.memoizedState.cachePool.pool),e!==n&&(null!=e&&e.refCount++,null!=n&&ho(n))}function pc(e,t){e=null,null!==t.alternate&&(e=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==e&&(t.refCount++,null!=e&&ho(e))}function hc(e,t,n,r){var a=(335544064&n)===n;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;null!==t;)mc(e,t,n,r),t=t.sibling;else a&&Pu(t)}function mc(e,t,n,r){var a=(335544064&n)===n;a&&null===t.alternate&&null!==t.return&&null!==t.return.alternate&&zu(t);var o=t.flags;switch(t.tag){case 0:case 11:case 15:hc(e,t,n,r),2048&o&&Gs(9,t);break;case 1:case 31:case 13:default:hc(e,t,n,r);break;case 3:hc(e,t,n,r),a&&Hu&&("root"===(e=9===(e=e.containerInfo).nodeType?e.body:"HTML"===e.nodeName?e.ownerDocument.body:e).style.viewTransitionName&&(e.style.viewTransitionName=""),null!==(e=e.ownerDocument.documentElement)&&"none"===e.style.viewTransitionName&&(e.style.viewTransitionName="")),2048&o&&(o=null,null!==t.alternate&&(o=t.alternate.memoizedState.cache),(t=t.memoizedState.cache)!==o&&(t.refCount++,null!=o&&ho(o)));break;case 12:if(2048&o){hc(e,t,n,r),o=t.stateNode;try{var i=t.memoizedProps,l=i.id,s=i.onPostCommit;"function"===typeof s&&s(l,null===t.alternate?"mount":"update",o.passiveEffectDuration,-0)}catch(u){Wd(t,t.return,u)}}else hc(e,t,n,r);break;case 23:break;case 22:i=t.stateNode,l=t.alternate,null!==t.memoizedState?(a&&null!==l&&null===l.memoizedState&&zu(l),2&i._visibility?hc(e,t,n,r):yc(e,t)):(a&&null!==l&&null!==l.memoizedState&&zu(t),2&i._visibility?hc(e,t,n,r):(i._visibility|=2,gc(e,t,n,r,0!==(10256&t.subtreeFlags)||!1))),2048&o&&fc(l,t);break;case 24:hc(e,t,n,r),2048&o&&pc(t.alternate,t);break;case 30:a&&(null!==(o=t.alternate)&&(ku(o.child,!0),ku(t.child,!0))),hc(e,t,n,r)}}function gc(e,t,n,r,a){for(a=a&&(0!==(10256&t.subtreeFlags)||!1),t=t.child;null!==t;){var o=e,i=t,l=n,s=r,u=i.flags;switch(i.tag){case 0:case 11:case 15:gc(o,i,l,s,a),Gs(8,i);break;case 23:break;case 22:var c=i.stateNode;null!==i.memoizedState?2&c._visibility?gc(o,i,l,s,a):yc(o,i):(c._visibility|=2,gc(o,i,l,s,a)),a&&2048&u&&fc(i.alternate,i);break;case 24:gc(o,i,l,s,a),a&&2048&u&&pc(i.alternate,i);break;default:gc(o,i,l,s,a)}t=t.sibling}}function yc(e,t){if(10256&t.subtreeFlags)for(t=t.child;null!==t;){var n=e,r=t,a=r.flags;switch(r.tag){case 22:yc(n,r),2048&a&&fc(r.alternate,r);break;case 24:yc(n,r),2048&a&&pc(r.alternate,r);break;default:yc(n,r)}t=t.sibling}}var bc=8192;function vc(e,t,n){if(e.subtreeFlags&bc)for(e=e.child;null!==e;)xc(e,t,n),e=e.sibling}function xc(e,t,n){switch(e.tag){case 26:vc(e,t,n),e.flags&bc&&(null!==e.memoizedState?function(e,t,n,r){if("stylesheet"===n.type&&("string"!==typeof r.media||!1!==matchMedia(r.media).matches)&&0===(4&n.state.loading)){if(null===n.instance){var a=Vp(r.href),o=t.querySelector(qp(a));if(o)return null!==(t=o._p)&&"object"===typeof t&&"function"===typeof t.then&&(e.count++,e=uh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=o,void vt(o);o=t.ownerDocument||t,r=Qp(r),(a=Fp.get(a))&&Jp(r,a),vt(o=o.createElement("link"));var i=o;i._p=new Promise(function(e,t){i.onload=e,i.onerror=t}),$f(o,"link",r),n.instance=o}null===e.stylesheets&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&0===(3&n.state.loading)&&(e.count++,n=uh.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}(n,rc,e.memoizedState,e.memoizedProps):(e=e.stateNode,(335544128&t)===t&&ih(n,e)));break;case 5:vc(e,t,n),e.flags&bc&&(e=e.stateNode,(335544128&t)===t&&ih(n,e));break;case 3:case 4:var r=rc;rc=Mp(e.stateNode.containerInfo),vc(e,t,n),rc=r;break;case 22:null===e.memoizedState&&(null!==(r=e.alternate)&&null!==r.memoizedState?(r=bc,bc=16777216,vc(e,t,n),bc=r):vc(e,t,n));break;case 30:if(0!==(e.flags&bc)&&(null!=(r=e.memoizedProps.name)&&"auto"!==r)){var a=e.stateNode;a.paired=null,null===mu&&(mu=new Map),mu.set(r,a)}vc(e,t,n);break;default:vc(e,t,n)}}function wc(e){var t=e.alternate;if(null!==t&&null!==(e=t.child)){t.child=null;do{t=e.sibling,e.sibling=null,e=t}while(null!==e)}}function kc(e){var t=e.deletions;if(0!==(16&e.flags)){if(null!==t)for(var n=0;n<t.length;n++){var r=t[n];Fu=r,Ec(r,e)}wc(e)}if(10256&e.subtreeFlags)for(e=e.child;null!==e;)Sc(e),e=e.sibling}function Sc(e){switch(e.tag){case 0:case 11:case 15:kc(e),2048&e.flags&&Ks(9,e,e.return);break;case 3:case 12:default:kc(e);break;case 22:var t=e.stateNode;null!==e.memoizedState&&2&t._visibility&&(null===e.return||13!==e.return.tag)?(t._visibility&=-3,_c(e)):kc(e)}}function _c(e){var t=e.deletions;if(0!==(16&e.flags)){if(null!==t)for(var n=0;n<t.length;n++){var r=t[n];Fu=r,Ec(r,e)}wc(e)}for(e=e.child;null!==e;){switch((t=e).tag){case 0:case 11:case 15:Ks(8,t,t.return),_c(t);break;case 22:2&(n=t.stateNode)._visibility&&(n._visibility&=-3,_c(t));break;default:_c(t)}e=e.sibling}}function Ec(e,t){for(;null!==Fu;){var n=Fu;switch(n.tag){case 0:case 11:case 15:Ks(8,n,t);break;case 23:case 22:if(null!==n.memoizedState&&null!==n.memoizedState.cachePool){var r=n.memoizedState.cachePool.pool;null!=r&&r.refCount++}break;case 24:ho(n.memoizedState.cache)}if(null!==(r=n.child))r.return=n,Fu=r;else e:for(n=e;null!==Fu;){var a=(r=Fu).sibling,o=r.return;if(Xu(r),r===n){Fu=null;break e}if(null!==a){a.return=o,Fu=a;break e}Fu=o}}}var Tc={getCacheForType:function(e){var t=oo(fo),n=t.data.get(e);return void 0===n&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return oo(fo).controller.signal}},Cc="function"===typeof WeakMap?WeakMap:Map,Nc=0,zc=null,Pc=null,Oc=0,Rc=0,$c=null,Lc=!1,jc=!1,Ic=!1,Dc=0,Fc=0,Ac=0,Mc=0,Uc=0,Hc=0,Bc=0,Wc=null,Vc=null,qc=!1,Qc=0,Xc=0,Yc=1/0,Gc=null,Kc=null,Jc=0,Zc=null,ed=null,td=0,nd=0,rd=null,ad=null,od=null,id=null,ld=null,sd=0,ud=null;function cd(){return 0!==(2&Nc)&&0!==Oc?Oc&-Oc:null!==K.T?cf():nt()}function dd(){if(0===Hc)if(0===(536870912&Oc)||Fa){var e=Ue;0===(3932160&(Ue<<=1))&&(Ue=262144),Hc=e}else Hc=536870912;return null!==(e=si.current)&&(e.flags|=32),Hc}function fd(e,t){if(null!=t){var n=e.stateNode,r=n.ref;null===r&&(r=n.ref=ip(Gr(e.memoizedProps,n))),null===id&&(id=[]),id.push(t.bind(null,r))}}function pd(e,t,n){(e!==zc||2!==Rc&&9!==Rc)&&null===e.cancelPendingCommit||(xd(e,0),yd(e,Oc,Hc,!1)),Ge(e,n),0!==(2&Nc)&&e===zc||(e===zc&&(0===(2&Nc)&&(Mc|=n),4===Fc&&yd(e,Oc,Hc,!1)),nf(e))}function hd(e,t,n){if(0!==(6&Nc))throw Error(o(327));for(var r=!n&&0===(127&t)&&0===(t&e.expiredLanes)||Ve(e,t),a=r?function(e,t){var n=Nc;Nc|=2;var r=Sd(),a=_d();zc!==e||Oc!==t?(Gc=null,Yc=Ee()+500,xd(e,t)):jc=Ve(e,t);e:for(;;)try{if(0!==Rc&&null!==Pc){t=Pc;var i=$c;t:switch(Rc){case 1:Rc=0,$c=null,Od(e,t,i,1);break;case 2:case 9:if(Oo(i)){Rc=0,$c=null,Pd(t);break}t=function(){2!==Rc&&9!==Rc||zc!==e||(Rc=7),nf(e)},i.then(t,t);break e;case 3:Rc=7;break e;case 4:Rc=5;break e;case 7:Oo(i)?(Rc=0,$c=null,Pd(t)):(Rc=0,$c=null,Od(e,t,i,7));break;case 5:var l=null;switch(Pc.tag){case 26:l=Pc.memoizedState;case 5:case 27:var s=Pc;if(l?ah(l):s.stateNode.complete){Rc=0,$c=null;var u=s.sibling;if(null!==u)Pc=u;else{var c=s.return;null!==c?(Pc=c,Rd(c)):Pc=null}break t}}Rc=0,$c=null,Od(e,t,i,5);break;case 6:Rc=0,$c=null,Od(e,t,i,6);break;case 8:vd(),Fc=6;break e;default:throw Error(o(462))}}Nd();break}catch(d){wd(e,d)}return Ka=Ga=null,K.H=r,K.A=a,Nc=n,null!==Pc?0:(zc=null,Oc=0,ra(),Fc)}(e,t):Td(e,t,!0),i=r;;){if(0===a){jc&&!r&&yd(e,t,0,!1);break}if(n=e.current.alternate,!i||gd(n)){if(2===a){if(i=t,e.errorRecoveryDisabledLanes&i)var l=0;else l=0!==(l=-536870913&e.pendingLanes)?l:536870912&l?536870912:0;if(0!==l){t=l;e:{var s=e;a=Wc;var u=s.current.memoizedState.isDehydrated;if(u&&(xd(s,l).flags|=256),2!==(l=Td(s,l,!1))&&6!==l){if(Ic&&!u){s.errorRecoveryDisabledLanes|=i,Mc|=i,a=4;break e}i=Vc,Vc=a,null!==i&&(null===Vc?Vc=i:Vc.push.apply(Vc,i))}a=l}if(i=!1,2!==a)continue}}if(1===a){xd(e,0),yd(e,t,0,!0);break}e:{switch(r=e,i=a){case 0:case 1:throw Error(o(345));case 4:if((4194048&t)!==t&&(62914560&t)!==t)break;case 6:yd(r,t,Hc,!Lc);break e;case 2:Vc=null;break;case 3:case 5:break;default:throw Error(o(329))}if((62914560&t)===t&&10<(a=Qc+300-Ee())){if(yd(r,t,Hc,!Lc),0!==We(r,0,!0))break e;td=t,r.timeoutHandle=Wf(md.bind(null,r,n,Vc,Gc,qc,t,Hc,Mc,Bc,Lc,i,"Throttled",-0,0),a)}else md(r,n,Vc,Gc,qc,t,Hc,Mc,Bc,Lc,i,null,-0,0)}break}a=Td(e,t,!1),i=!1}nf(e)}function md(e,t,n,r,a,o,i,l,s,u,c,d,f,p){e.timeoutHandle=-1;var h,m,g=t.subtreeFlags,y=(335544064&o)===o;if(d=null,(y||8192&g||16785408===(16785408&g))&&(mu=null,xc(t,o,d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zt}),y&&(g=d,null!=(y=(9===(y=e.containerInfo).nodeType?y:y.ownerDocument).__reactViewTransition)&&(g.count++,g.waitingForViewTransition=!0,g=uh.bind(g),y.finished.then(g,g))),g=(62914560&o)===o?Qc-Ee():(4194048&o)===o?Xc-Ee():0,m=g,(h=d).stylesheets&&0===h.count&&fh(h,h.stylesheets),null!==(g=0<h.count||0<h.imgCount?function(e){var t=setTimeout(function(){if(h.stylesheets&&fh(h,h.stylesheets),h.unsuspend){var e=h.unsuspend;h.unsuspend=null,e()}},6e4+m);0<h.imgBytes&&0===lh&&(lh=62500*function(){if("function"===typeof performance.getEntriesByType){for(var e=0,t=0,n=performance.getEntriesByType("resource"),r=0;r<n.length;r++){var a=n[r],o=a.transferSize,i=a.initiatorType,l=a.duration;if(o&&l&&jf(i)){for(i=0,l=a.responseEnd,r+=1;r<n.length;r++){var s=n[r],u=s.startTime;if(u>l)break;var c=s.transferSize,d=s.initiatorType;c&&jf(d)&&(i+=c*((s=s.responseEnd)<l?1:(l-u)/(s-u)))}if(--r,t+=8*(o+i)/(a.duration/1e3),10<++e)break}}if(0<e)return t/e/1e6}return navigator.connection&&"number"===typeof(e=navigator.connection.downlink)?e:5}());var n=setTimeout(function(){if(h.waitingForImages=!1,0===h.count&&(h.stylesheets&&fh(h,h.stylesheets),h.unsuspend)){var e=h.unsuspend;h.unsuspend=null,e()}},(h.imgBytes>lh?50:800)+m);return h.unsuspend=e,function(){h.unsuspend=null,clearTimeout(t),clearTimeout(n)}}:null)))return td=o,e.cancelPendingCommit=g(Ld.bind(null,e,t,o,n,r,a,i,l,s,u,c,d,null,f,p)),void yd(e,o,i,!u);Ld(e,t,o,n,r,a,i,l,s,u,c,d)}function gd(e){for(var t=e;;){var n=t.tag;if((0===n||11===n||15===n)&&16384&t.flags&&(null!==(n=t.updateQueue)&&null!==(n=n.stores)))for(var r=0;r<n.length;r++){var a=n[r],o=a.getSnapshot;a=a.value;try{if(!xr(o(),a))return!1}catch(i){return!1}}if(n=t.child,16384&t.subtreeFlags&&null!==n)n.return=t,t=n;else{if(t===e)break;for(;null===t.sibling;){if(null===t.return||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yd(e,t,n,r){t=qe(e,t),t&=~Uc,t&=~Mc,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var a=t;0<a;){var o=31-De(a),i=1<<o;r[o]=-1,a&=~i}0!==n&&Ke(e,n,t)}function bd(){return 0!==(6&Nc)||(rf(0,!1),!1)}function vd(){if(null!==Pc){if(0===Rc)var e=Pc.return;else Ka=Ga=null,Fi(e=Pc),Do=null,Fo=0,e=Pc;for(;null!==e;)Ys(e.alternate,e),e=e.return;Pc=null}}function xd(e,t){var n=e.timeoutHandle;return-1!==n&&(e.timeoutHandle=-1,Vf(n)),null!==(n=e.cancelPendingCommit)&&(e.cancelPendingCommit=null,n()),td=0,vd(),zc=e,Pc=n=pa(e.current,null),Oc=t,Rc=0,$c=null,Lc=!1,jc=Ve(e,t),Ic=!1,Bc=Hc=Uc=Mc=Ac=Fc=0,Vc=Wc=null,qc=!1,Dc=qe(e,t),ra(),n}function wd(e,t){xi=null,K.H=ql,t===Co||t===zo?(t=jo(),Rc=3):t===No?(t=jo(),Rc=4):Rc=t===us?8:null!==t&&"object"===typeof t&&"function"===typeof t.then?6:1,$c=t,null===Pc&&(Fc=1,as(e,wa(t,e.current)))}function kd(){var e=si.current;return null===e||((4194048&Oc)===Oc?null===ui:((62914560&Oc)===Oc||0!==(536870912&Oc))&&e===ui)}function Sd(){var e=K.H;return K.H=ql,null===e?ql:e}function _d(){var e=K.A;return K.A=Tc,e}function Ed(){Fc=4,Lc||(4194048&Oc)!==Oc&&null!==si.current||(jc=!0),0===(134217727&Ac)&&0===(134217727&Mc)||null===zc||yd(zc,Oc,Hc,!1)}function Td(e,t,n){var r=Nc;Nc|=2;var a=Sd(),o=_d();zc===e&&Oc===t||(Gc=null,xd(e,t)),t=!1;var i=Fc;e:for(;;)try{if(0!==Rc&&null!==Pc){var l=Pc,s=$c;switch(Rc){case 8:vd(),i=6;break e;case 3:case 2:case 9:case 6:null===si.current&&(t=!0);var u=Rc;if(Rc=0,$c=null,Od(e,l,s,u),n&&jc){i=0;break e}break;default:u=Rc,Rc=0,$c=null,Od(e,l,s,u)}}Cd(),i=Fc;break}catch(c){wd(e,c)}return t&&e.shellSuspendCounter++,Ka=Ga=null,Nc=r,K.H=a,K.A=o,null===Pc&&(zc=null,Oc=0,ra()),i}function Cd(){for(;null!==Pc;)zd(Pc)}function Nd(){for(;null!==Pc&&!Se();)zd(Pc)}function zd(e){var t=Ms(e.alternate,e,Dc);e.memoizedProps=e.pendingProps,null===t?Rd(e):Pc=t}function Pd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=ks(n,t,t.pendingProps,t.type,void 0,Oc);break;case 11:t=ks(n,t,t.pendingProps,t.type.render,t.ref,Oc);break;case 5:Fi(t);var r=t;r===Ia&&(Fa?(Wa(r),5===r.tag&&null!=r.stateNode&&(Da=r.stateNode)):(Wa(r),Fa=!0));default:Ys(n,t),t=Ms(n,t=Pc=ha(t,Dc),Dc)}e.memoizedProps=e.pendingProps,null===t?Rd(e):Pc=t}function Od(e,t,n,r){Ka=Ga=null,Fi(t),Do=null,Fo=0;var a=t.return;try{if(function(e,t,n,r,a){if(n.flags|=32768,null!==r&&"object"===typeof r&&"function"===typeof r.then){if(null!==(t=n.alternate)&&no(t,n,a,!0),null!==(n=si.current)){switch(n.tag){case 31:case 13:case 19:return null===ui?Ed():null===n.alternate&&0===Fc&&(Fc=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Po?n.flags|=16384:(null===(t=n.updateQueue)?n.updateQueue=new Set([r]):t.add(r),Vd(e,r,a)),!1;case 22:return n.flags|=65536,r===Po?n.flags|=16384:(null===(t=n.updateQueue)?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):null===(n=t.retryQueue)?t.retryQueue=new Set([r]):n.add(r),Vd(e,r,a)),!1}throw Error(o(435,n.tag))}return Vd(e,r,a),Ed(),!1}if(Fa)return null!==(t=si.current)?(0===(65536&t.flags)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Ua&&Xa(wa(e=Error(o(422),{cause:r}),n))):(r!==Ua&&Xa(wa(t=Error(o(423),{cause:r}),n)),(e=e.current.alternate).flags|=65536,a&=-a,e.lanes|=a,r=wa(r,n),Ko(e,a=is(e.stateNode,r,a)),4!==Fc&&(Fc=2)),!1;var i=Error(o(520),{cause:r});if(i=wa(i,n),null===Wc?Wc=[i]:Wc.push(i),4!==Fc&&(Fc=2),null===t)return!0;r=wa(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,Ko(n,e=is(n.stateNode,r,e)),!1;case 1:if(t=n.type,i=n.stateNode,0===(128&n.flags)&&("function"===typeof t.getDerivedStateFromError||null!==i&&"function"===typeof i.componentDidCatch&&(null===Kc||!Kc.has(i))))return n.flags|=65536,a&=-a,n.lanes|=a,ss(a=ls(a),e,n,r),Ko(n,a),!1;break;case 22:if(null!==n.memoizedState)return n.flags|=65536,!1}n=n.return}while(null!==n);return!1}(e,a,t,n,Oc))return Fc=1,as(e,wa(n,e.current)),void(Pc=null)}catch(i){if(null!==a)throw Pc=a,i;return Fc=1,as(e,wa(n,e.current)),void(Pc=null)}32768&t.flags?(Fa||1===r?e=!0:jc||0!==(536870912&Oc)?e=!1:(Lc=e=!0,(2===r||9===r||3===r||6===r)&&(null!==(r=si.current)&&13===r.tag&&(r.flags|=16384))),$d(t,e)):Rd(t)}function Rd(e){var t=e;do{if(0!==(32768&t.flags))return void $d(t,Lc);e=t.return;var n=Qs(t.alternate,t,Dc);if(null!==n)return void(Pc=n);if(null!==(t=t.sibling))return void(Pc=t);Pc=t=e}while(null!==t);0===Fc&&(Fc=5)}function $d(e,t){do{var n=Xs(e.alternate,e);if(null!==n)return n.flags&=32767,void(Pc=n);if(null!==(n=e.return)&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&null!==(e=e.sibling))return void(Pc=e);Pc=e=n}while(null!==e);Fc=6,Pc=null}function Ld(e,t,n,r,a,i,l,s,u,c,d,f){e.cancelPendingCommit=null;do{Ud()}while(0!==Jc);if(0!==(6&Nc))throw Error(o(327));if(null!==t){if(t===e.current)throw Error(o(177));e===zc&&(Pc=zc=null,Oc=0),ed=t,Zc=e,td=n,rd=a,ad=r,function(e,t,n,r,a,o,i){var l=t.lanes|t.childLanes;if(nd=l,function(e,t,n,r,a,o){var i=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var l=e.entanglements,s=e.expirationTimes,u=e.hiddenUpdates;for(n=i&~n;0<n;){var c=31-De(n),d=1<<c;l[c]=0,s[c]=-1;var f=u[c];if(null!==f)for(u[c]=null,c=0;c<f.length;c++){var p=f[c];null!==p&&(p.lane&=-536870913)}n&=~d}0!==r&&Ke(e,r,0),0!==o&&0===a&&0!==e.tag&&(e.suspendedLanes|=o&~(i&~t))}(e,n,l|=na,r,a,o),id=null,(335544064&n)===n?(ld=function(e){var t=e.transitionTypes;return e.transitionTypes=null,t}(e),r=10262):(ld=null,r=10256),0!==(t.subtreeFlags&r)||0!==(t.flags&r)?(e.callbackNode=null,e.callbackPriority=0,function(e,t){we(e,t)}(ze,function(){return Hd(),null})):(e.callbackNode=null,e.callbackPriority=0),hu=!1,r=0!==(13878&t.flags),0!==(13878&t.subtreeFlags)||r){r=K.T,K.T=null,a=J.p,J.p=2,o=Nc,Nc|=4;try{!function(e,t,n){if(e=e.containerInfo,If=Sh,Cr(e=Tr(e))){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{var a=(r=(r=e.ownerDocument)&&r.defaultView||window).getSelection&&r.getSelection();if(a&&0!==a.rangeCount){r=a.anchorNode;var o=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{r.nodeType,i.nodeType}catch(m){r=null;break e}var l=0,s=-1,u=-1,c=0,d=0,f=e,p=null;t:for(;;){for(var h;f!==r||0!==o&&3!==f.nodeType||(s=l+o),f!==i||0!==a&&3!==f.nodeType||(u=l+a),3===f.nodeType&&(l+=f.nodeValue.length),null!==(h=f.firstChild);)p=f,f=h;for(;;){if(f===e)break t;if(p===r&&++c===o&&(s=l),p===i&&++d===a&&(u=l),null!==(h=f.nextSibling))break;p=(f=p).parentNode}f=h}r=-1===s||-1===u?null:{start:s,end:u}}else r=null}r=r||{start:0,end:0}}else r=null;for(Df={focusedElem:e,selectionRange:r},Sh=!1,Fu=t,t=(n=(335544064&n)===n)?9270:1024;null!==Fu;){if(e=Fu,n&&null!==(r=e.deletions))for(o=0;o<r.length;o++)n&&Tu(r[o]);if(null===e.alternate&&0!==(2&e.flags))n&&gu(e),Bu(n);else{if(22===e.tag){if(r=e.alternate,null!==e.memoizedState){null!==r&&null===r.memoizedState&&n&&Tu(r),Bu(n);continue}if(null!==r&&null!==r.memoizedState){n&&gu(e),Bu(n);continue}}r=e.child,0!==(e.subtreeFlags&t)&&null!==r?(r.return=e,Fu=r):(n&&Cu(e),Bu(n))}}mu=null}(e,t,n)}finally{Nc=o,J.p=a,K.T=r}}Jc=1,hu?od=function(e,t,n,r,a,o,i,l,s){var u=9===t.nodeType?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var t=u.defaultView,n=t.navigation&&t.navigation.transition,i=u.fonts.status;r();var l=[];if("loaded"===i&&(function(e){e.documentElement.clientHeight}(u),"loading"===u.fonts.status&&l.push(u.fonts.ready)),i=l.length,null!==e)for(var s=e.suspenseyImages,c=0,d=0;d<s.length;d++){var f=s[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if((c+=oh(f))>lh){l.length=i;break}f=new Promise(ap.bind(f)),l.push(f)}}}return 0<l.length?(t=Promise.race([Promise.all(l),new Promise(function(e){return setTimeout(e,500)})]).then(a,a),(n?Promise.allSettled([n.finished,t]):t).then(o,o)):(a(),n?n.finished.then(o,o):void o())},types:n});u.__reactViewTransition=c;var d=[];return c.ready.then(function(){for(var e=u.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,a=r.pseudoElement;if(null!=a&&a.startsWith("::view-transition")){d.push(n),n=r.getKeyframes();for(var o=a=void 0,l=!0,s=0;s<n.length;s++){var c=n[s],f=c.width;if(void 0===a)a=f;else if(a!==f){l=!1;break}if(f=c.height,void 0===o)o=f;else if(o!==f){l=!1;break}delete c.width,delete c.height,"none"===c.transform&&delete c.transform}l&&void 0!==a&&void 0!==o&&(r.setKeyframes(n),(l=getComputedStyle(r.target,r.pseudoElement)).width!==a||l.height!==o)&&((l=n[0]).width=a,l.height=o,(l=n[n.length-1]).width=a,l.height=o,r.setKeyframes(n))}}i()},function(e){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{if("object"===typeof e&&null!==e&&"InvalidStateError"===e.name)"View transition was skipped because document visibility state is hidden."!==e.message&&"Skipping view transition because document visibility state has become hidden."!==e.message&&"Skipping view transition because viewport size changed."!==e.message&&"Transition was aborted because of invalid state"!==e.message||(e=null);null!==e&&s(e)}finally{r(),a(),i()}}),c.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),l()}),c}catch(f){return r(),a(),i(),null}}(i,e.containerInfo,ld,Dd,Fd,Id,Ad,Hd,jd):(Dd(),Fd(),Ad())}(e,t,n,l,s,u,f)}}function jd(e){0!==Jc&&(0,Zc.onRecoverableError)(e,{componentStack:null})}function Id(){3===Jc&&(Jc=0,sc(ed,Zc),Jc=4)}function Dd(){if(1===Jc){Jc=0;var e=Zc,t=ed,n=td,r=0!==(13878&t.flags);if(0!==(13878&t.subtreeFlags)||r){r=K.T,K.T=null;var a=J.p;J.p=2;var o=Nc;Nc|=4;try{Mu=Uu=!1,ac(t,e,n),n=Df;var i=Tr(e.containerInfo),l=n.focusedElem,s=n.selectionRange;if(i!==l&&l&&l.ownerDocument&&Er(l.ownerDocument.documentElement,l)){if(null!==s&&Cr(l)){var u=s.start,c=s.end;if(void 0===c&&(c=u),"selectionStart"in l)l.selectionStart=u,l.selectionEnd=Math.min(c,l.value.length);else{var d=l.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),h=l.textContent.length,m=Math.min(s.start,h),g=void 0===s.end?m:Math.min(s.end,h);!p.extend&&m>g&&(i=g,g=m,m=i);var y=_r(l,m),b=_r(l,g);if(y&&b&&(1!==p.rangeCount||p.anchorNode!==y.node||p.anchorOffset!==y.offset||p.focusNode!==b.node||p.focusOffset!==b.offset)){var v=d.createRange();v.setStart(y.node,y.offset),p.removeAllRanges(),m>g?(p.addRange(v),p.extend(b.node,b.offset)):(v.setEnd(b.node,b.offset),p.addRange(v))}}}}for(d=[],p=l;p=p.parentNode;)1===p.nodeType&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for("function"===typeof l.focus&&l.focus(),l=0;l<d.length;l++){var x=d[l];x.element.scrollLeft=x.left,x.element.scrollTop=x.top}}Sh=!!If,Df=If=null}finally{Nc=o,J.p=a,K.T=r}}e.current=t,Jc=2}}function Fd(){if(2===Jc){Jc=0;var e=Zc,t=ed,n=0!==(8772&t.flags);if(0!==(8772&t.subtreeFlags)||n){n=K.T,K.T=null;var r=J.p;J.p=2;var a=Nc;Nc|=4;try{Wu(e,t.alternate,t)}finally{Nc=a,J.p=r,K.T=n}}Jc=3}}function Ad(){if(4===Jc||3===Jc){Jc=0;var e=od;od=null,_e();var t=Zc,n=ed,r=td,a=ad,o=(335544064&r)===r?10262:10256;if(0!==(n.subtreeFlags&o)||0!==(n.flags&o)?Jc=5:(Jc=0,ed=Zc=null,Md(t,t.pendingLanes)),0===(o=t.pendingLanes)&&(Kc=null),tt(r),n=n.stateNode,je&&"function"===typeof je.onCommitFiberRoot)try{je.onCommitFiberRoot(Le,n,void 0,128===(128&n.current.flags))}catch(u){}if(null!==a){n=K.T,o=J.p,J.p=2,K.T=null;try{for(var i=t.onRecoverableError,l=0;l<a.length;l++){var s=a[l];i(s.value,{componentStack:s.stack})}}finally{K.T=n,J.p=o}}if(i=ld,ld=null,null!==(a=id)&&(id=null,null===i&&(i=[]),null!==e))for(s=0;s<a.length;s++)void 0!==(n=(0,a[s])(i))&&e.finished.finally(n);0!==(3&td)&&Ud(),nf(t),o=t.pendingLanes,0!==(261930&r)&&0!==(42&o)?t===ud?sd++:(sd=0,ud=t):(sd=0,ud=null),rf(0,!1)}}function Md(e,t){0===(e.pooledCacheLanes&=t)&&(null!=(t=e.pooledCache)&&(e.pooledCache=null,ho(t)))}function Ud(){return null!==od&&(od.skipTransition(),od=null),Dd(),Fd(),Ad(),Hd()}function Hd(){if(5!==Jc)return!1;var e=Zc,t=nd;nd=0;var n=tt(td),r=K.T,a=J.p;try{J.p=32>n?32:n,K.T=null,n=rd,rd=null;var i=Zc,l=td;if(Jc=0,ed=Zc=null,td=0,0!==(6&Nc))throw Error(o(331));var s=Nc;if(Nc|=4,Sc(i.current),mc(i,i.current,l,n),Nc=s,rf(0,!1),je&&"function"===typeof je.onPostCommitFiberRoot)try{je.onPostCommitFiberRoot(Le,i)}catch(u){}return!0}finally{J.p=a,K.T=r,Md(e,t)}}function Bd(e,t,n){t=wa(n,t),null!==(e=Yo(e,t=is(e.stateNode,t,2),2))&&(Ge(e,2),nf(e))}function Wd(e,t,n){if(3===e.tag)Bd(e,e,n);else for(;null!==t;){if(3===t.tag){Bd(t,e,n);break}if(1===t.tag){var r=t.stateNode;if("function"===typeof t.type.getDerivedStateFromError||"function"===typeof r.componentDidCatch&&(null===Kc||!Kc.has(r))){e=wa(n,e),null!==(r=Yo(t,n=ls(2),2))&&(ss(n,r,t,e),Ge(r,2),nf(r));break}}t=t.return}}function Vd(e,t,n){var r=e.pingCache;if(null===r){r=e.pingCache=new Cc;var a=new Set;r.set(t,a)}else void 0===(a=r.get(t))&&(a=new Set,r.set(t,a));a.has(n)||(Ic=!0,a.add(n),e=qd.bind(null,e,t,n),t.then(e,e))}function qd(e,t,n){var r=e.pingCache;null!==r&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,zc===e&&(Oc&n)===n&&((4===Fc||3===Fc&&(62914560&Oc)===Oc&&300>Ee()-Qc)&&0===(2&Nc)?xd(e,0):Uc|=n,Bc===Oc&&(Bc=0)),nf(e)}function Qd(e,t){0===t&&(t=Xe()),null!==(e=ia(e,t))&&(Ge(e,t),nf(e))}function Xd(e){var t=e.memoizedState,n=0;null!==t&&(n=t.retryLane),Qd(e,n)}function Yd(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;null!==a&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(o(314))}null!==r&&r.delete(t),Qd(e,n)}var Gd=null,Kd=null,Jd=!1,Zd=!1,ef=!1,tf=0;function nf(e){e!==Kd&&null===e.next&&(null===Kd?Gd=Kd=e:Kd=Kd.next=e),Zd=!0,Jd||(Jd=!0,Xf(function(){0!==(6&Nc)?we(Ce,af):of()}))}function rf(e,t){if(!ef&&Zd){ef=!0;do{for(var n=!1,r=Gd;null!==r;){if(!t)if(0!==e){var a=r.pendingLanes;if(0===a)var o=0;else{var i=r.suspendedLanes,l=r.pingedLanes;o=(1<<31-De(42|e)+1)-1,o=201326741&(o&=a&~(i&~l))?201326741&o|1:o?2|o:0}0!==o&&(n=!0,uf(r,o))}else o=Oc,0===(3&(o=We(r,r===zc?o:0,null!==r.cancelPendingCommit||-1!==r.timeoutHandle)))||Ve(r,o)||(n=!0,uf(r,o));r=r.next}}while(n);ef=!1}}function af(){of()}function of(){Zd=Jd=!1;var e=0;0!==tf&&function(){var e=window.event;if(e&&"popstate"===e.type)return e!==Bf&&(Bf=e,!0);return Bf=null,!1}()&&(e=tf);for(var t=Ee(),n=null,r=Gd;null!==r;){var a=r.next,o=lf(r,t);0===o?(r.next=null,null===n?Gd=a:n.next=a,null===a&&(Kd=n)):(n=r,(0!==e||0!==(3&o))&&(Zd=!0)),r=a}0!==Jc&&5!==Jc||rf(e,!1),0!==tf&&(tf=0)}function lf(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,a=e.expirationTimes,o=-62914561&e.pendingLanes;0<o;){var i=31-De(o),l=1<<i,s=a[i];-1===s?0!==(l&n)&&0===(l&r)||(a[i]=Qe(l,t)):s<=t&&(e.expiredLanes|=l),o&=~l}if(n=Oc,n=We(e,e===(t=zc)?n:0,null!==e.cancelPendingCommit||-1!==e.timeoutHandle),r=e.callbackNode,0===n||e===t&&(2===Rc||9===Rc)||null!==e.cancelPendingCommit)return null!==r&&null!==r&&ke(r),e.callbackNode=null,e.callbackPriority=0;if(0===(3&n)||Ve(e,n)){if((t=n&-n)===e.callbackPriority)return t;switch(null!==r&&ke(r),tt(n)){case 2:case 8:n=Ne;break;case 32:default:n=ze;break;case 268435456:n=Oe}return r=sf.bind(null,e),n=we(n,r),e.callbackPriority=t,e.callbackNode=n,t}return null!==r&&null!==r&&ke(r),e.callbackPriority=2,e.callbackNode=null,2}function sf(e,t){if(0!==Jc&&5!==Jc)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Ud()&&e.callbackNode!==n)return null;var r=Oc;return 0===(r=We(e,e===zc?r:0,null!==e.cancelPendingCommit||-1!==e.timeoutHandle))?null:(hd(e,r,t),lf(e,Ee()),null!=e.callbackNode&&e.callbackNode===n?sf.bind(null,e):null)}function uf(e,t){if(Ud())return null;hd(e,t,!0)}function cf(){if(0===tf){var e=vo;0===e&&(e=Me,0===(261888&(Me<<=1))&&(Me=256)),tf=e}return tf}function df(e){return null==e||"symbol"===typeof e||"boolean"===typeof e?null:"function"===typeof e?e:Jt(e)}for(var ff=0;ff<Qr.length;ff++){var pf=Qr[ff];Xr(pf.toLowerCase(),"on"+(pf[0].toUpperCase()+pf.slice(1)))}Xr(Ar,"onAnimationEnd"),Xr(Mr,"onAnimationIteration"),Xr(Ur,"onAnimationStart"),Xr("dblclick","onDoubleClick"),Xr("focusin","onFocus"),Xr("focusout","onBlur"),Xr(Hr,"onTransitionRun"),Xr(Br,"onTransitionStart"),Xr(Wr,"onTransitionCancel"),Xr(Vr,"onTransitionEnd"),_t("onMouseEnter",["mouseout","mouseover"]),_t("onMouseLeave",["mouseout","mouseover"]),_t("onPointerEnter",["pointerout","pointerover"]),_t("onPointerLeave",["pointerout","pointerover"]),St("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),St("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),St("onBeforeInput",["compositionend","keypress","textInput","paste"]),St("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),St("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),St("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var hf="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),mf=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(hf));function gf(e,t){t=0!==(4&t);for(var n=0;n<e.length;n++){var r=e[n],a=r.event;r=r.listeners;e:{var o=void 0;if(t)for(var i=r.length-1;0<=i;i--){var l=r[i],s=l.instance,u=l.currentTarget;if(l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=u;try{o(a)}catch(c){Zr(c)}a.currentTarget=null,o=s}else for(i=0;i<r.length;i++){if(s=(l=r[i]).instance,u=l.currentTarget,l=l.listener,s!==o&&a.isPropagationStopped())break e;o=l,a.currentTarget=u;try{o(a)}catch(c){Zr(c)}a.currentTarget=null,o=s}}}}function yf(e,t){var n=t[st];void 0===n&&(n=t[st]=new Set);var r=e+"__bubble";n.has(r)||(wf(t,e,2,!1),n.add(r))}function bf(e,t,n){var r=0;t&&(r|=4),wf(n,e,r,t)}var vf="_reactListening"+Math.random().toString(36).slice(2);function xf(e){if(!e[vf]){e[vf]=!0,wt.forEach(function(t){"selectionchange"!==t&&(mf.has(t)||bf(t,!1,e),bf(t,!0,e))});var t=9===e.nodeType?e:e.ownerDocument;null===t||t[vf]||(t[vf]=!0,bf("selectionchange",!1,t))}}function wf(e,t,n,r){switch(Ph(t)){case 2:var a=_h;break;case 8:a=Eh;break;default:a=Th}n=a.bind(null,t,n,e),a=void 0,!cn||"touchstart"!==t&&"touchmove"!==t&&"wheel"!==t||(a=!0),r?void 0!==a?e.addEventListener(t,n,{capture:!0,passive:a}):e.addEventListener(t,n,!0):void 0!==a?e.addEventListener(t,n,{passive:a}):e.addEventListener(t,n,!1)}function kf(e,t,n,r,a){var o=r;if(0===(1&t)&&0===(2&t)&&null!==r)e:for(;;){if(null===r)return;var i=r.tag;if(3===i||4===i){var l=r.stateNode.containerInfo;if(l===a)break;if(4===i)for(i=r.return;null!==i;){var u=i.tag;if((3===u||4===u)&&i.stateNode.containerInfo===a)return;i=i.return}for(;null!==l;){if(null===(i=mt(l)))return;if(5===(u=i.tag)||6===u||26===u||27===u){r=o=i;continue e}l=l.parentNode}}r=r.return}ln(function(){var r=o,a=tn(n),i=[];e:{var l=qr.get(e);if(void 0!==l){var u=_n,c=e;switch(e){case"keypress":if(0===gn(n))break e;case"keydown":case"keyup":u=An;break;case"focusin":c="focus",u=Pn;break;case"focusout":c="blur",u=Pn;break;case"beforeblur":case"afterblur":u=Pn;break;case"click":if(2===n.button)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":u=Nn;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":u=zn;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":u=Hn;break;case Ar:case Mr:case Ur:u=On;break;case Vr:u=Bn;break;case"scroll":case"scrollend":u=Tn;break;case"wheel":u=Wn;break;case"copy":case"cut":case"paste":u=Rn;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":u=Mn;break;case"submit":u=Un;break;case"toggle":case"beforetoggle":u=Vn}var d=0!==(4&t),f=!d&&("scroll"===e||"scrollend"===e),p=d?null!==l?l+"Capture":null:l;d=[];for(var h,m=r;null!==m;){var g=m;if(h=g.stateNode,5!==(g=g.tag)&&26!==g&&27!==g||null===h||null===p||null!=(g=sn(m,p))&&d.push(Sf(m,g,h)),f)break;m=m.return}0<d.length&&(l=new u(l,c,null,n,a),i.push({event:l,listeners:d}))}}if(0===(7&t)){if(l="mouseout"===e||"pointerout"===e,(u="mouseover"===e||"pointerover"===e)&&n!==en&&(c=n.relatedTarget||n.fromElement)&&(mt(c)||c[lt])||(l||u)&&(c=a.window===a?a:(u=a.ownerDocument)?u.defaultView||u.parentWindow:window,l?(l=r,null!==(u=(u=n.relatedTarget||n.toElement)?mt(u):null)&&(f=s(u),d=u.tag,u!==f||5!==d&&27!==d&&6!==d)&&(u=null)):(l=null,u=r),l!==u&&(d=Nn,g="onMouseLeave",p="onMouseEnter",m="mouse","pointerout"!==e&&"pointerover"!==e||(d=Mn,g="onPointerLeave",p="onPointerEnter",m="pointer"),f=null==l?c:yt(l),h=null==u?c:yt(u),(c=new d(g,m+"leave",l,n,a)).target=f,c.relatedTarget=h,g=null,mt(a)===r&&((d=new d(p,m+"enter",u,n,a)).target=h,d.relatedTarget=f,g=d),f=g,d=l&&u?T(l,u,Ef):null,null!==l&&Tf(i,c,l,d,!1),null!==u&&null!==f&&Tf(i,f,u,d,!0))),"select"===(u=(l=r?yt(r):window).nodeName&&l.nodeName.toLowerCase())||"input"===u&&"file"===l.type)var y=ur;else if(rr(l))if(cr)y=vr;else{y=yr;var b=gr}else!(u=l.nodeName)||"input"!==u.toLowerCase()||"checkbox"!==l.type&&"radio"!==l.type?r&&Yt(r.elementType)&&(y=ur):y=br;switch(y&&(y=y(e,r))?ar(i,y,n,a):b&&b(e,l,r),b=r?yt(r):window,e){case"focusin":(rr(b)||"true"===b.contentEditable)&&(zr=b,Pr=r,Or=null);break;case"focusout":Or=Pr=zr=null;break;case"mousedown":Rr=!0;break;case"contextmenu":case"mouseup":case"dragend":Rr=!1,$r(i,n,a);break;case"selectionchange":if(Nr)break;case"keydown":case"keyup":$r(i,n,a)}var v;if(Qn)e:{switch(e){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else tr?Zn(e,n)&&(x="onCompositionEnd"):"keydown"===e&&229===n.keyCode&&(x="onCompositionStart");x&&(Gn&&"ko"!==n.locale&&(tr||"onCompositionStart"!==x?"onCompositionEnd"===x&&tr&&(v=mn()):(pn="value"in(fn=a)?fn.value:fn.textContent,tr=!0)),0<(b=_f(r,x)).length&&(x=new $n(x,e,null,n,a),i.push({event:x,listeners:b}),v?x.data=v:null!==(v=er(n))&&(x.data=v))),(v=Yn?function(e,t){switch(e){case"compositionend":return er(t);case"keypress":return 32!==t.which?null:(Jn=!0,Kn);case"textInput":return(e=t.data)===Kn&&Jn?null:e;default:return null}}(e,n):function(e,t){if(tr)return"compositionend"===e||!Qn&&Zn(e,t)?(e=mn(),hn=pn=fn=null,tr=!1,e):null;switch(e){case"paste":default:return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Gn&&"ko"!==t.locale?null:t.data}}(e,n))&&(0<(x=_f(r,"onBeforeInput")).length&&(b=new $n("onBeforeInput","beforeinput",null,n,a),i.push({event:b,listeners:x}),b.data=v)),function(e,t,n,r,a){if("submit"===t&&n&&n.stateNode===a){var o=df((a[it]||null).action),i=r.submitter;i&&null!==(t=(t=i[it]||null)?df(t.formAction):i.getAttribute("formAction"))&&(o=t,i=null);var l=new _n("action","action",null,r,a);e.push({event:l,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(0!==tf){var e=new FormData(a,i);Rl(n,{pending:!0,data:e,method:a.method,action:o},null,e)}}else"function"===typeof o&&(l.preventDefault(),e=new FormData(a,i),Rl(n,{pending:!0,data:e,method:a.method,action:o},o,e))},currentTarget:a}]})}}(i,e,r,n,a)}gf(i,t)})}function Sf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function _f(e,t){for(var n=t+"Capture",r=[];null!==e;){var a=e,o=a.stateNode;if(5!==(a=a.tag)&&26!==a&&27!==a||null===o||(null!=(a=sn(e,n))&&r.unshift(Sf(e,a,o)),null!=(a=sn(e,t))&&r.push(Sf(e,a,o))),3===e.tag)return r;e=e.return}return[]}function Ef(e){if(null===e)return null;do{e=e.return}while(e&&5!==e.tag&&27!==e.tag);return e||null}function Tf(e,t,n,r,a){for(var o=t._reactName,i=[];null!==n&&n!==r;){var l=n,s=l.alternate,u=l.stateNode;if(l=l.tag,null!==s&&s===r)break;5!==l&&26!==l&&27!==l||null===u||(s=u,a?null!=(u=sn(n,o))&&i.unshift(Sf(n,u,s)):a||null!=(u=sn(n,o))&&i.push(Sf(n,u,s))),n=n.return}0!==i.length&&e.push({event:t,listeners:i})}var Cf=/\r\n?/g,Nf=/\u0000|\uFFFD/g;function zf(e){return("string"===typeof e?e:""+e).replace(Cf,"\n").replace(Nf,"")}function Pf(e,t){return t=zf(t),zf(e)===t}function Of(e,t,n,r,a,i){switch(n){case"children":if("string"===typeof r)"body"===t||"textarea"===t&&""===r||Vt(e,r);else{if("number"!==typeof r&&"bigint"!==typeof r)return;"body"!==t&&Vt(e,""+r)}break;case"className":Ot(e,"class",r);break;case"tabIndex":Ot(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":Ot(e,n,r);break;case"style":return void Xt(e,r,i);case"data":if("object"!==t){Ot(e,"data",r);break}case"src":case"href":if(""===r&&("a"!==t||"href"!==n)){e.removeAttribute(n);break}if(null==r||"function"===typeof r||"symbol"===typeof r||"boolean"===typeof r){e.removeAttribute(n);break}r=Jt(r),e.setAttribute(n,r);break;case"action":case"formAction":if("function"===typeof r){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}if("function"===typeof i&&("formAction"===n?("input"!==t&&Of(e,t,"name",a.name,a,null),Of(e,t,"formEncType",a.formEncType,a,null),Of(e,t,"formMethod",a.formMethod,a,null),Of(e,t,"formTarget",a.formTarget,a,null)):(Of(e,t,"encType",a.encType,a,null),Of(e,t,"method",a.method,a,null),Of(e,t,"target",a.target,a,null))),null==r||"symbol"===typeof r||"boolean"===typeof r){e.removeAttribute(n);break}r=Jt(r),e.setAttribute(n,r);break;case"onClick":return void(null!=r&&(e.onclick=Zt));case"onScroll":return void(null!=r&&yf("scroll",e));case"onScrollEnd":return void(null!=r&&yf("scrollend",e));case"dangerouslySetInnerHTML":if(null!=r){if("object"!==typeof r||!("__html"in r))throw Error(o(61));if(null!=(n=r.__html)){if(null!=a.children)throw Error(o(60));(null!=i?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=r&&"function"!==typeof r&&"symbol"!==typeof r;break;case"muted":e.muted=r&&"function"!==typeof r&&"symbol"!==typeof r;break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":case"autoFocus":break;case"xlinkHref":if(null==r||"function"===typeof r||"boolean"===typeof r||"symbol"===typeof r){e.removeAttribute("xlink:href");break}n=Jt(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":null!=r&&"function"!==typeof r&&"symbol"!==typeof r?e.setAttribute(n,r):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&"function"!==typeof r&&"symbol"!==typeof r?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":!0===r?e.setAttribute(n,""):!1!==r&&null!=r&&"function"!==typeof r&&"symbol"!==typeof r?e.setAttribute(n,r):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":null!=r&&"function"!==typeof r&&"symbol"!==typeof r&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case"rowSpan":case"start":null==r||"function"===typeof r||"symbol"===typeof r||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case"popover":yf("beforetoggle",e),yf("toggle",e),Pt(e,"popover",r);break;case"xlinkActuate":Rt(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Rt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Rt(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Rt(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Rt(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Rt(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Rt(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Rt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Rt(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Pt(e,"is",r);break;case"innerText":case"textContent":return;default:if(2<n.length&&("o"===n[0]||"O"===n[0])&&("n"===n[1]||"N"===n[1]))return;Pt(e,n=Gt.get(n)||n,r)}Nt=!0}function Rf(e,t,n,r,a,i){switch(n){case"style":return void Xt(e,r,i);case"dangerouslySetInnerHTML":if(null!=r){if("object"!==typeof r||!("__html"in r))throw Error(o(61));if(null!=(n=r.__html)){if(null!=a.children)throw Error(o(60));(null!=i?i.__html:void 0)!==n&&(e.innerHTML=n)}}break;case"children":if("string"===typeof r)Vt(e,r);else{if("number"!==typeof r&&"bigint"!==typeof r)return;Vt(e,""+r)}break;case"onScroll":return void(null!=r&&yf("scroll",e));case"onScrollEnd":return void(null!=r&&yf("scrollend",e));case"onClick":return void(null!=r&&(e.onclick=Zt));case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":case"innerText":case"textContent":return;default:return void(kt.hasOwnProperty(n)||("o"!==n[0]||"n"!==n[1]||(a=n.endsWith("Capture"),i=n.slice(2,a?n.length-7:void 0),"function"===typeof(t=null!=(t=e[it]||null)?t[n]:null)&&e.removeEventListener(i,t,a),"function"!==typeof r)?(Nt=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,""):Pt(e,n,r)):("function"!==typeof t&&null!==t&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(i,r,a))))}Nt=!0}function $f(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":yf("error",e),yf("load",e);var r,a=!1,i=!1;for(r in n)if(n.hasOwnProperty(r)){var l=n[r];if(null!=l)switch(r){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:Of(e,t,r,l,n,null)}}return i&&Of(e,t,"srcSet",n.srcSet,n,null),void(a&&Of(e,t,"src",n.src,n,null));case"input":yf("invalid",e);var s=r=l=i=null,u=null,c=null;for(a in n)if(n.hasOwnProperty(a)){var d=n[a];if(null!=d)switch(a){case"name":i=d;break;case"type":l=d;break;case"checked":u=d;break;case"defaultChecked":c=d;break;case"value":r=d;break;case"defaultValue":s=d;break;case"children":case"dangerouslySetInnerHTML":if(null!=d)throw Error(o(137,t));break;default:Of(e,t,a,d,n,null)}}return void Mt(e,r,s,u,c,l,i,!1);case"select":for(i in yf("invalid",e),a=l=r=null,n)if(n.hasOwnProperty(i)&&null!=(s=n[i]))switch(i){case"value":r=s;break;case"defaultValue":l=s;break;case"multiple":a=s;default:Of(e,t,i,s,n,null)}return t=r,n=l,e.multiple=!!a,void(null!=t?Ht(e,!!a,t,!1):null!=n&&Ht(e,!!a,n,!0));case"textarea":for(l in yf("invalid",e),r=i=a=null,n)if(n.hasOwnProperty(l)&&null!=(s=n[l]))switch(l){case"value":a=s;break;case"defaultValue":i=s;break;case"children":r=s;break;case"dangerouslySetInnerHTML":if(null!=s)throw Error(o(91));break;default:Of(e,t,l,s,n,null)}return void Wt(e,a,i,r);case"option":for(u in n)if(n.hasOwnProperty(u)&&null!=(a=n[u]))if("selected"===u)e.selected=a&&"function"!==typeof a&&"symbol"!==typeof a;else Of(e,t,u,a,n,null);return;case"dialog":yf("beforetoggle",e),yf("toggle",e),yf("cancel",e),yf("close",e);break;case"iframe":case"object":yf("load",e);break;case"video":case"audio":for(a=0;a<hf.length;a++)yf(hf[a],e);break;case"image":yf("error",e),yf("load",e);break;case"details":yf("toggle",e);break;case"embed":case"source":case"link":yf("error",e),yf("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(c in n)if(n.hasOwnProperty(c)&&null!=(a=n[c]))switch(c){case"children":case"dangerouslySetInnerHTML":throw Error(o(137,t));default:Of(e,t,c,a,n,null)}return;default:if(Yt(t)){for(d in n)n.hasOwnProperty(d)&&(void 0!==(a=n[d])&&Rf(e,t,d,a,n,void 0));return}}for(s in n)n.hasOwnProperty(s)&&(null!=(a=n[s])&&Of(e,t,s,a,n,null))}var Lf={};function jf(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}var If=null,Df=null;function Ff(e){return 9===e.nodeType?e:e.ownerDocument}function Af(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Mf(e,t){if(0===e)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return 1===e&&"foreignObject"===t?0:e}function Uf(e,t,n,r){return(n=Ff(n).createElement(e))[ot]=r,n[it]=t,$f(n,e,t),vt(n),n}function Hf(e,t){return"textarea"===e||"noscript"===e||"string"===typeof t.children||"number"===typeof t.children||"bigint"===typeof t.children||"object"===typeof t.dangerouslySetInnerHTML&&null!==t.dangerouslySetInnerHTML&&null!=t.dangerouslySetInnerHTML.__html}var Bf=null;var Wf="function"===typeof setTimeout?setTimeout:void 0,Vf="function"===typeof clearTimeout?clearTimeout:void 0,qf="function"===typeof Promise?Promise:void 0,Qf="function"===typeof requestAnimationFrame?requestAnimationFrame:Wf,Xf="function"===typeof queueMicrotask?queueMicrotask:"undefined"!==typeof qf?function(e){return qf.resolve(null).then(e).catch(Yf)}:Wf;function Yf(e){setTimeout(function(){throw e})}function Gf(e){return"head"===e}function Kf(e,t){var n=t,r=0;do{var a=n.nextSibling;if(e.removeChild(n),a&&8===a.nodeType)if("/$"===(n=a.data)||"/&"===n){if(0===r)return e.removeChild(a),void Xh(t);r--}else if("$"===n||"$?"===n||"$~"===n||"$!"===n||"&"===n)r++;else if("html"===n)Dp(e.ownerDocument.documentElement);else if("head"===n){Dp(n=e.ownerDocument.head);for(var o=n.firstChild;o;){var i=o.nextSibling,l=o.nodeName;o[ft]||"SCRIPT"===l||"STYLE"===l||"LINK"===l&&"stylesheet"===o.rel.toLowerCase()||n.removeChild(o),o=i}}else"body"===n&&Dp(e.ownerDocument.body);n=a}while(n);Xh(t)}function Jf(e,t){var n=e;e=0;do{var r=n.nextSibling;if(1===n.nodeType?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",""===n.getAttribute("style")&&n.removeAttribute("style")):3===n.nodeType&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),r&&8===r.nodeType)if("/$"===(n=r.data)){if(0===e)break;e--}else"$"!==n&&"$?"!==n&&"$~"!==n&&"$!"!==n||e++;n=r}while(n)}function Zf(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,null!=n&&(e.style.viewTransitionClass=n),"inline"===(n=getComputedStyle(e)).display){if(1===(t=e.getClientRects()).length)var r=1;else for(var a=r=0;a<t.length;a++){var o=t[a];0<o.width&&0<o.height&&r++}1===r&&((e=e.style).display=1===t.length?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function ep(e,t){e=e.style;var n=null!=(t=t.style)?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=null==n||"boolean"===typeof n?"":(""+n).trim(),n=null!=t?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=null==n||"boolean"===typeof n?"":(""+n).trim(),"inline-block"===e.display&&(null==t?e.display=e.margin="":(n=t.display,e.display=null==n||"boolean"===typeof n?"":n,null!=(n=t.margin)?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=null==n||"boolean"===typeof n?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=null==t||"boolean"===typeof t?"":t)))}function tp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:"absolute"===t.position||"fixed"===t.position,clip:"none"!==t.clipPath||"visible"!==t.overflow||"none"!==t.filter||"none"!==t.mask||"none"!==t.mask||"0px"!==t.borderRadius,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function np(e){return tp(e.getBoundingClientRect(),getComputedStyle(e),e)}function rp(e){var t=e.getBoundingClientRect();return tp(t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height),getComputedStyle(e),e)}function ap(e){this.addEventListener("load",e),this.addEventListener("error",e)}function op(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}function ip(e){return{name:e,group:new op("group",e),imagePair:new op("image-pair",e),old:new op("old",e),new:new op("new",e)}}function lp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}function sp(e,t,n,r){return x(e).addEventListener(t,n,r),!1}function up(e,t,n,r){return x(e).removeEventListener(t,n,r),!1}function cp(e){return null!=e&&"boolean"!==typeof e&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function dp(e){return null==e?"c=0":"boolean"===typeof e?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function fp(e,t,n,r){if(0===e.length)return-1;r=dp(r);for(var a=0;a<e.length;a++){var o=e[a];if(o.type===t&&o.listener===n&&dp(o.optionsOrUseCapture)===r)return a}return-1}function pp(e,t){return 6!==e.tag&&function(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return r}(e=x(e),t)}function hp(e,t){return t.push(e),!1}function mp(e,t){return 6!==e.tag&&(!((e=x(e))!==t&&!e.contains(t))&&(t.blur(),!0))}function gp(e,t){return 6===e.tag||(e=x(e),t.observe(e)),!1}function yp(e,t){return 6===e.tag||(e=x(e),t.unobserve(e)),!1}op.prototype.animate=function(e,t){return(t="number"===typeof t?{duration:t}:C({},t)).pseudoElement=this._selector,this._scope.animate(e,t)},op.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],a=0;a<n.length;a++){var o=n[a].effect;null!==o&&o.target===e&&o.pseudoElement===t&&r.push(n[a])}return r},op.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)},lp.prototype.addEventListener=function(e,t,n){var r=null,a=null;if(null==n||"boolean"===typeof n||(null===(r=n.signal||null)||!r.aborted)){null===this._eventListeners&&(this._eventListeners=[]);var o=this._eventListeners;if(-1===fp(o,e,t,n)){var i=this,l=t;null!=n&&"boolean"!==typeof n&&!0===n.once&&(l=function(r){i.removeEventListener(e,t,n),"function"===typeof t?t.call(this,r):t.handleEvent(r)}),null!==r&&(a=i.removeEventListener.bind(i,e,t,n),r.addEventListener("abort",a,{once:!0}),a=r.removeEventListener.bind(r,"abort",a)),r=cp(n),o.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:l,cleanup:a}),m(this._fragmentFiber.child,!1,sp,e,l,r)}this._eventListeners=o}},lp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(null!==r&&-1!==(t=fp(r,e,t,n))){var a=r[t];n=a.attachedListener;var o=a.cleanup;a=cp(a.optionsOrUseCapture),m(this._fragmentFiber.child,!1,up,e,n,a),r.splice(t,1),null!==o&&o()}},lp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(null===t)return!0;t=x(t);var n=this._eventListeners;if(null!==n&&0<n.length||!e.bubbles){var r=9===t.nodeType?t.createComment(""):document.createTextNode("");if(n)for(var a=0;a<n.length;a++){var o=n[a];r.addEventListener(o.type,o.attachedListener,cp(o.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(a=0;a<n.length;a++)o=n[a],r.removeEventListener(o.type,o.attachedListener,cp(o.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},lp.prototype.focus=function(e){m(this._fragmentFiber.child,!0,pp,e,void 0,void 0)},lp.prototype.focusLast=function(e){var t=[];m(this._fragmentFiber.child,!0,hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!pp(t[n],e);n--);},lp.prototype.blur=function(){var e=g(this._fragmentFiber);null!==e&&(null!==(e=Ff(e=x(e)).activeElement)&&m(this._fragmentFiber.child,!1,mp,e,void 0,void 0))},lp.prototype.observeUsing=function(e){null===this._observers&&(this._observers=new Set),this._observers.add(e),m(this._fragmentFiber.child,!1,gp,e,void 0,void 0)},lp.prototype.unobserveUsing=function(e){var t=this._observers;if(null!==t&&t.has(e)){t.delete(e),m(this._fragmentFiber.child,!1,yp,e,void 0,void 0);for(var n=t=0;n<bp.length;n++){var r=bp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):bp[t++]=r}bp.length=t}};var bp=[],vp=!1;function xp(e,t,n){var r;bp.push({fragmentInstance:e,observer:t,instance:n}),vp||(vp=!0,r=function(){vp=!1;var e=bp;bp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}},Qf(function(){Qf(function(e){return r(e)})}))}function wp(e,t){if(6===e.tag){var n=(e=e.stateNode).ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=x(e),t.push.apply(t,e.getClientRects());return!1}function kp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}function Sp(e,t){return _p(e=x(e),t),!1}function _p(e,t){null==e.reactFragments&&(e.reactFragments=new Set),e.reactFragments.add(t)}function Ep(e,t){var n=t._eventListeners;if(null!==n)for(var r=0;r<n.length;r++){var a=n[r];e.addEventListener(a.type,a.attachedListener,cp(a.optionsOrUseCapture))}3!==e.nodeType&&(null!==(n=t._observers)&&n.forEach(function(n){for(var r=0,a=0;a<bp.length;a++){var o=bp[a];o.fragmentInstance===t&&o.observer===n&&o.instance===e||(bp[r++]=o)}bp.length=r,n.observe(e)}),_p(e,t))}function Tp(e,t){var n=t._eventListeners;if(null!==n)for(var r=0;r<n.length;r++){var a=n[r];e.removeEventListener(a.type,a.attachedListener,cp(a.optionsOrUseCapture))}3!==e.nodeType&&(null!==(n=t._observers)&&n.forEach(function(n){"string"===typeof n.rootMargin?xp(t,n,e):n.unobserve(e)}),null!=e.reactFragments&&e.reactFragments.delete(t))}function Cp(e){var t=e.firstChild;for(t&&10===t.nodeType&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Cp(n),ht(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if("stylesheet"===n.rel.toLowerCase())continue}e.removeChild(n)}}function Np(e,t){for(;8!==e.nodeType;){if((1!==e.nodeType||"INPUT"!==e.nodeName||"hidden"!==e.type)&&!t)return null;if(null===(e=Op(e.nextSibling)))return null}return e}function zp(e){return"$?"===e.data||"$~"===e.data}function Pp(e){return"$!"===e.data||"$?"===e.data&&"loading"!==e.ownerDocument.readyState}function Op(e){for(;null!=e;e=e.nextSibling){var t=e.nodeType;if(1===t||3===t)break;if(8===t){if("$"===(t=e.data)||"$!"===t||"$?"===t||"$~"===t||"&"===t||"F!"===t||"F"===t)break;if("/$"===t||"/&"===t)return null}}return e}lp.prototype.getClientRects=function(){var e=[];return m(this._fragmentFiber.child,!1,wp,e,void 0,void 0),e},lp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return null===t?this:x(t).getRootNode(e)},lp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(null===t)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];m(this._fragmentFiber.child,!1,hp,n,void 0,void 0);var r=x(t);if(0===n.length){if(n=r,y(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;null!==t;){if(4===t.tag){t=t.stateNode.containerInfo;break e}if(3===t.tag||5===t.tag||27===t.tag)break;t=t.return}t=null}null!=t&&(n=t)}t=this._fragmentFiber;var a=r=n.compareDocumentPosition(e);return n===e?a=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(null===(n=b(t)[1])?a=Node.DOCUMENT_POSITION_PRECEDING:a=0===(e=x(n).compareDocumentPosition(e))||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING),a|Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=x(n[0]),a=x(n[n.length-1]);var o=y(this._fragmentFiber)?t.parentElement:r;if(null==o)return Node.DOCUMENT_POSITION_DISCONNECTED;r=o.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(e),l=a.compareDocumentPosition(e),s=i&Node.DOCUMENT_POSITION_CONTAINED_BY||l&Node.DOCUMENT_POSITION_CONTAINED_BY;return l=r&&o&&i&Node.DOCUMENT_POSITION_FOLLOWING&&l&Node.DOCUMENT_POSITION_PRECEDING,(t=r&&t===e||o&&a===e||s||l?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!o&&a===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i)&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||function(e,t,n,r,a){var o=mt(a);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!o)e:{for(;null!==o;){if(7===o.tag&&(o===t||o.alternate===t)){n=!0;break e}o=o.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(null===o)return a===(o=a.ownerDocument)||a===o.documentElement||a===o.body;e:{for(o=t,t=g(t);null!==o;){if(!(5!==o.tag&&3!==o.tag&&27!==o.tag||o!==t&&o.alternate!==t)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!o)&&!(t=o===n)&&(null===(t=T(n,o,E))?t=!1:(m(t,!0,S,o,n),o=w,w=null,t=null!==o)),t):!!(e&Node.DOCUMENT_POSITION_FOLLOWING)&&((t=!!o)&&!(t=o===r)&&(null===(t=T(r,o,E))?t=!1:(m(t,!0,_,o,r),o=w,k=w=null,t=null!==o)),t)}(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC},lp.prototype.scrollIntoView=function(e){if("object"===typeof e)throw Error(o(566));var t=[];m(this._fragmentFiber.child,!1,hp,t,void 0,void 0);var n=!1!==e;if(0===t.length){var r=b(this._fragmentFiber);if(null===(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1]))return;if(6===r.tag)return void kp(e=x(r),n);if(9!==(r=x(r)).nodeType){if(11===r.nodeType)return void(null!==(n="host"in r?r.host:null)&&n.scrollIntoView(e));r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];6===a.tag?kp(a=x(a),n):x(a).scrollIntoView(e),r+=n?-1:1}};var Rp=null;function $p(e){e=e.nextSibling;for(var t=0;e;){if(8===e.nodeType){var n=e.data;if("/$"===n||"/&"===n){if(0===t)return Op(e.nextSibling);t--}else"$"!==n&&"$!"!==n&&"$?"!==n&&"$~"!==n&&"&"!==n||t++}e=e.nextSibling}return null}function Lp(e){e=e.previousSibling;for(var t=0;e;){if(8===e.nodeType){var n=e.data;if("$"===n||"$!"===n||"$?"===n||"$~"===n||"&"===n){if(0===t)return e;t--}else"/$"!==n&&"/&"!==n||t++}e=e.previousSibling}return null}function jp(e,t,n){switch(t=Ff(n),e){case"html":if(!(e=t.documentElement))throw Error(o(452));return e;case"head":if(!(e=t.head))throw Error(o(453));return e;case"body":if(!(e=t.body))throw Error(o(454));return e;default:throw Error(o(451))}}function Ip(e,t,n){for(var r in n){var a=n[r];n.hasOwnProperty(r)&&null!=a&&Of(e,t,r,null,Lf,a)}null!=n.dangerouslySetInnerHTML&&(e.textContent=""),e.onclick===Zt&&(e.onclick=null),ht(e)}function Dp(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);ht(e)}var Fp=new Map,Ap=new Set;function Mp(e){if("function"===typeof e.getRootNode){var t=e.getRootNode();if(9===t.nodeType||11===t.nodeType)return t}return 9===e.nodeType?e:e.ownerDocument}var Up=J.d;J.d={f:function(){var e=Up.f(),t=bd();return e||t},r:function(e){var t=gt(e);null!==t&&5===t.tag&&"form"===t.type?Ll(t):Up.r(e)},D:function(e){Up.D(e),Bp("dns-prefetch",e,null)},C:function(e,t){Up.C(e,t),Bp("preconnect",e,t)},L:function(e,t,n){Up.L(e,t,n);var r=Hp;if(r&&e&&t){var a='link[rel="preload"][as="'+Ft(t)+'"]';"image"===t&&n&&n.imageSrcSet?(a+='[imagesrcset="'+Ft(n.imageSrcSet)+'"]',"string"===typeof n.imageSizes&&(a+='[imagesizes="'+Ft(n.imageSizes)+'"]')):a+='[href="'+Ft(e)+'"]';var o=a;switch(t){case"style":o=Vp(e);break;case"script":o=Xp(e)}if(!(Fp.has(o)||(e=C({rel:"preload",href:"image"===t&&n&&n.imageSrcSet?void 0:e,as:t},n),Fp.set(o,e),null!==r.querySelector(a)||"style"===t&&r.querySelector(qp(o))||"script"===t&&r.querySelector(Yp(o))))){var i=r.createElement("link");$f(i,"link",e),"style"===t&&(i[pt]=!0,i.onload=i.onerror=function(){xt(i)}),vt(i),r.head.appendChild(i)}}},m:function(e,t){Up.m(e,t);var n=Hp;if(n&&e){var r=t&&"string"===typeof t.as?t.as:"script",a='link[rel="modulepreload"][as="'+Ft(r)+'"][href="'+Ft(e)+'"]',o=a;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Xp(e)}if(!Fp.has(o)&&(e=C({rel:"modulepreload",href:e},t),Fp.set(o,e),null===n.querySelector(a))){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Yp(o)))return}$f(r=n.createElement("link"),"link",e),vt(r),n.head.appendChild(r)}}},X:function(e,t){Up.X(e,t);var n=Hp;if(n&&e){var r=bt(n).hoistableScripts,a=Xp(e),o=r.get(a);o||((o=n.querySelector(Yp(a)))||(e=C({src:e,async:!0},t),(t=Fp.get(a))&&Zp(e,t),vt(o=n.createElement("script")),$f(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}},S:function(e,t,n){Up.S(e,t,n);var r=Hp;if(r&&e){var a=bt(r).hoistableStyles,o=Vp(e);t=t||"default";var i=a.get(o);if(!i){var l={loading:0,preload:null};if(i=r.querySelector(qp(o)))l.loading=5;else{e=C({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Fp.get(o))&&Jp(e,n);var s=i=r.createElement("link");vt(s),$f(s,"link",e),s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),s.addEventListener("load",function(){l.loading|=1}),s.addEventListener("error",function(){l.loading|=2}),l.loading|=4,Kp(i,t,r)}i={type:"stylesheet",instance:i,count:1,state:l},a.set(o,i)}}},M:function(e,t){Up.M(e,t);var n=Hp;if(n&&e){var r=bt(n).hoistableScripts,a=Xp(e),o=r.get(a);o||((o=n.querySelector(Yp(a)))||(e=C({src:e,async:!0,type:"module"},t),(t=Fp.get(a))&&Zp(e,t),vt(o=n.createElement("script")),$f(o,"link",e),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},r.set(a,o))}}};var Hp="undefined"===typeof document?null:document;function Bp(e,t,n){var r=Hp;if(r&&"string"===typeof t&&t){var a=Ft(t);a='link[rel="'+e+'"][href="'+a+'"]',"string"===typeof n&&(a+='[crossorigin="'+n+'"]'),Ap.has(a)||(Ap.add(a),e={rel:e,crossOrigin:n,href:t},null===r.querySelector(a)&&($f(t=r.createElement("link"),"link",e),vt(t),r.head.appendChild(t)))}}function Wp(e,t,n,r){var a=(a=ue.current)?Mp(a):null;if(!a)throw Error(o(446));switch(e){case"meta":case"title":return null;case"style":return"string"===typeof n.precedence&&"string"===typeof n.href?(n=Vp(n.href),(r=(t=bt(a).hoistableStyles).get(n))||(r={type:"style",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if("stylesheet"===n.rel&&"string"===typeof n.href&&"string"===typeof n.precedence){e=Vp(n.href);var i=bt(a).hoistableStyles,l=i.get(e);if(l||(a=a.ownerDocument||a,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(e,l),(i=a.querySelector(qp(e)))?i._p||(l.instance=i,l.state.loading=5):((i=Fp.get(e))||(i={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Fp.set(e,i)),function(e,t,n,r){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(!0!==t[pt])return void(r.loading=1)}else(t=e.createElement("link"))[pt]=!0,t.onload=t.onerror=xt.bind(null,t),$f(t,"link",n),vt(t),e.head.appendChild(t);r.preload=t,t.addEventListener("load",function(){return r.loading|=1}),t.addEventListener("error",function(){return r.loading|=2})}(a,e,i,l.state))),t&&null===r)throw Error(o(528,""));return l}if(t&&null!==r)throw Error(o(529,""));return null;case"script":return t=n.async,"string"===typeof(n=n.src)&&t&&"function"!==typeof t&&"symbol"!==typeof t?(n=Xp(n),(r=(t=bt(a).hoistableScripts).get(n))||(r={type:"script",instance:null,count:0,state:null},t.set(n,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(o(444,e))}}function Vp(e){return'href="'+Ft(e)+'"'}function qp(e){return'link[rel="stylesheet"]['+e+"]"}function Qp(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Xp(e){return'[src="'+Ft(e)+'"]'}function Yp(e){return"script[async]"+e}function Gp(e,t,n){if(t.count++,null===t.instance)switch(t.type){case"style":var r=e.querySelector('style[data-href~="'+Ft(n.href)+'"]');if(r)return t.instance=r,vt(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return vt(r=(e.ownerDocument||e).createElement("style")),$f(r,"style",a),Kp(r,n.precedence,e),t.instance=r;case"stylesheet":a=Vp(n.href);var i=e.querySelector(qp(a));if(i)return t.state.loading|=4,t.instance=i,vt(i),i;r=Qp(n),(a=Fp.get(a))&&Jp(r,a),vt(i=(e.ownerDocument||e).createElement("link"));var l=i;return l._p=new Promise(function(e,t){l.onload=e,l.onerror=t}),$f(i,"link",r),t.state.loading|=4,Kp(i,n.precedence,e),t.instance=i;case"script":return i=Xp(n.src),(a=e.querySelector(Yp(i)))?(t.instance=a,vt(a),a):(r=n,(a=Fp.get(i))&&Zp(r=C({},n),a),vt(a=(e=e.ownerDocument||e).createElement("script")),$f(a,"link",r),e.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(o(443,t.type))}else"stylesheet"===t.type&&0===(4&t.state.loading)&&(r=t.instance,t.state.loading|=4,Kp(r,n.precedence,e));return t.instance}function Kp(e,t,n){for(var r=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=r.length?r[r.length-1]:null,o=a,i=0;i<r.length;i++){var l=r[i];if(l.dataset.precedence===t)o=l;else if(o!==a)break}o?o.parentNode.insertBefore(e,o.nextSibling):(t=9===n.nodeType?n.head:n).insertBefore(e,t.firstChild)}function Jp(e,t){null==e.crossOrigin&&(e.crossOrigin=t.crossOrigin),null==e.referrerPolicy&&(e.referrerPolicy=t.referrerPolicy),null==e.title&&(e.title=t.title)}function Zp(e,t){null==e.crossOrigin&&(e.crossOrigin=t.crossOrigin),null==e.referrerPolicy&&(e.referrerPolicy=t.referrerPolicy),null==e.integrity&&(e.integrity=t.integrity)}var eh=null;function th(e,t,n){if(null===eh){var r=new Map,a=eh=new Map;a.set(n,r)}else(r=(a=eh).get(n))||(r=new Map,a.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),a=0;a<n.length;a++){var o=n[a];if(!(o[ft]||o[ot]||"link"===e&&"stylesheet"===o.getAttribute("rel"))&&"http://www.w3.org/2000/svg"!==o.namespaceURI){var i=o.getAttribute(t)||"";i=e+i;var l=r.get(i);l?l.push(o):r.set(i,[o])}}return r}function nh(e,t,n){(e=e.ownerDocument||e).head.insertBefore(n,"title"===t?e.querySelector("head > title"):null)}function rh(e,t){return"img"===e&&null!=t.src&&""!==t.src&&null==t.onLoad&&"lazy"!==t.loading}function ah(e){return"stylesheet"!==e.type||0!==(3&e.state.loading)}function oh(e){return(e.width||100)*(e.height||100)*("number"===typeof devicePixelRatio?devicePixelRatio:1)*.25}function ih(e,t){"function"===typeof t.decode&&(e.imgCount++,t.complete||(e.imgBytes+=oh(t),e.suspenseyImages.push(t)),e=ch.bind(e),t.decode().then(e,e))}var lh=0;function sh(e){if(0===e.count&&(0===e.imgCount||!e.waitingForImages))if(e.stylesheets)fh(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}function uh(){this.count--,sh(this)}function ch(){this.imgCount--,sh(this)}var dh=null;function fh(e,t){e.stylesheets=null,null!==e.unsuspend&&(e.count++,dh=new Map,t.forEach(ph,e),dh=null,uh.call(e))}function ph(e,t){if(!(4&t.state.loading)){var n=dh.get(e);if(n)var r=n.get(null);else{n=new Map,dh.set(e,n);for(var a=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<a.length;o++){var i=a[o];"LINK"!==i.nodeName&&"not all"===i.getAttribute("media")||(n.set(i.dataset.precedence,i),r=i)}r&&n.set(null,r)}i=(a=t.instance).getAttribute("data-precedence"),(o=n.get(i)||r)===r&&n.set(null,a),n.set(i,a),this.count++,r=uh.bind(this),a.addEventListener("load",r),a.addEventListener("error",r),o?o.parentNode.insertBefore(a,o.nextSibling):(e=9===e.nodeType?e.head:e).insertBefore(a,e.firstChild),t.state.loading|=4}}var hh={$$typeof:j,Provider:null,Consumer:null,_currentValue:Z,_currentValue2:Z,_threadCount:0};function mh(e,t,n,r,a,o,i,l,s){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ye(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ye(0),this.hiddenUpdates=Ye(null),this.identifierPrefix=r,this.onUncaughtError=a,this.onCaughtError=o,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=s,this.transitionTypes=null,this.incompleteTransitions=new Map}function gh(e,t,n,r,a,o,i,l,s,u,c,d){return e=new mh(e,t,n,i,s,u,c,d,l),t=1,!0===o&&(t|=24),o=da(3,null,null,t),e.current=o,o.stateNode=e,(t=po()).refCount++,e.pooledCache=t,t.refCount++,o.memoizedState={element:r,isDehydrated:n,cache:t},qo(o),e}function yh(e){return e?e=ua:ua}function bh(e,t,n,r,a,o){a=yh(a),null===r.context?r.context=a:r.pendingContext=a,(r=Xo(t)).payload={element:n},null!==(o=void 0===o?null:o)&&(r.callback=o),null!==(n=Yo(e,r,t))&&(pd(n,0,t),Go(n,e,t))}function vh(e,t){if(null!==(e=e.memoizedState)&&null!==e.dehydrated){var n=e.retryLane;e.retryLane=0!==n&&n<t?n:t}}function xh(e,t){vh(e,t),(e=e.alternate)&&vh(e,t)}function wh(e){if(13===e.tag||31===e.tag){var t=ia(e,67108864);null!==t&&pd(t,0,67108864),xh(e,67108864)}}function kh(e){if(13===e.tag||31===e.tag){var t=cd(),n=ia(e,t=et(t));null!==n&&pd(n,0,t),xh(e,t)}}var Sh=!0;function _h(e,t,n,r){var a=K.T;K.T=null;var o=J.p;try{J.p=2,Th(e,t,n,r)}finally{J.p=o,K.T=a}}function Eh(e,t,n,r){var a=K.T;K.T=null;var o=J.p;try{J.p=8,Th(e,t,n,r)}finally{J.p=o,K.T=a}}function Th(e,t,n,r){if(Sh){var a=Ch(r);if(null===a)kf(e,t,r,Nh,n),Ah(e,r);else if(function(e,t,n,r,a){switch(t){case"focusin":return Rh=Mh(Rh,e,t,n,r,a),!0;case"dragenter":return $h=Mh($h,e,t,n,r,a),!0;case"mouseover":return Lh=Mh(Lh,e,t,n,r,a),!0;case"pointerover":var o=a.pointerId;return jh.set(o,Mh(jh.get(o)||null,e,t,n,r,a)),!0;case"gotpointercapture":return o=a.pointerId,Ih.set(o,Mh(Ih.get(o)||null,e,t,n,r,a)),!0}return!1}(a,e,t,n,r))r.stopPropagation();else if(Ah(e,r),4&t&&-1<Fh.indexOf(e)){for(;null!==a;){var o=gt(a);if(null!==o)switch(o.tag){case 3:if((o=o.stateNode).current.memoizedState.isDehydrated){var i=Be(o.pendingLanes);if(0!==i){var l=o;for(l.pendingLanes|=2,l.entangledLanes|=2;i;){var s=1<<31-De(i);l.entanglements[1]|=s,i&=~s}nf(o),0===(6&Nc)&&(Yc=Ee()+500,rf(0,!1))}}break;case 31:case 13:null!==(l=ia(o,2))&&pd(l,0,2),bd(),xh(o,2)}if(null===(o=Ch(r))&&kf(e,t,r,Nh,n),o===a)break;a=o}null!==a&&r.stopPropagation()}else kf(e,t,r,null,n)}}function Ch(e){return zh(e=tn(e))}var Nh=null;function zh(e){if(Nh=null,null!==(e=mt(e))){var t=s(e);if(null===t)e=null;else{var n=t.tag;if(13===n){if(null!==(e=c(t)))return e;e=null}else if(31===n){if(null!==(e=d(t)))return e;e=null}else if(3===n){if(t.stateNode.current.memoizedState.isDehydrated)return 3===t.tag?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return Nh=e,null}function Ph(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Te()){case Ce:return 2;case Ne:return 8;case ze:case Pe:return 32;case Oe:return 268435456;default:return 32}default:return 32}}var Oh=!1,Rh=null,$h=null,Lh=null,jh=new Map,Ih=new Map,Dh=[],Fh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Ah(e,t){switch(e){case"focusin":case"focusout":Rh=null;break;case"dragenter":case"dragleave":$h=null;break;case"mouseover":case"mouseout":Lh=null;break;case"pointerover":case"pointerout":jh.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ih.delete(t.pointerId)}}function Mh(e,t,n,r,a,o){return null===e||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:o,targetContainers:[a]},null!==t&&(null!==(t=gt(t))&&wh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,null!==a&&-1===t.indexOf(a)&&t.push(a),e)}function Uh(e){var t=mt(e.target);if(null!==t){var n=s(t);if(null!==n)if(13===(t=n.tag)){if(null!==(t=c(n)))return e.blockedOn=t,void rt(e.priority,function(){kh(n)})}else if(31===t){if(null!==(t=d(n)))return e.blockedOn=t,void rt(e.priority,function(){kh(n)})}else if(3===t&&n.stateNode.current.memoizedState.isDehydrated)return void(e.blockedOn=3===n.tag?n.stateNode.containerInfo:null)}e.blockedOn=null}function Hh(e){if(null!==e.blockedOn)return!1;for(var t=e.targetContainers;0<t.length;){var n=Ch(e.nativeEvent);if(null!==n)return null!==(t=gt(n))&&wh(t),e.blockedOn=n,!1;var r=new(n=e.nativeEvent).constructor(n.type,n);en=r,n.target.dispatchEvent(r),en=null,t.shift()}return!0}function Bh(e,t,n){Hh(e)&&n.delete(t)}function Wh(){Oh=!1,null!==Rh&&Hh(Rh)&&(Rh=null),null!==$h&&Hh($h)&&($h=null),null!==Lh&&Hh(Lh)&&(Lh=null),jh.forEach(Bh),Ih.forEach(Bh)}function Vh(e,t){e.blockedOn===t&&(e.blockedOn=null,Oh||(Oh=!0,n.unstable_scheduleCallback(n.unstable_NormalPriority,Wh)))}var qh=null;function Qh(e){qh!==e&&(qh=e,n.unstable_scheduleCallback(n.unstable_NormalPriority,function(){qh===e&&(qh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],a=e[t+2];if("function"!==typeof r){if(null===zh(r||n))continue;break}var o=gt(n);null!==o&&(e.splice(t,3),t-=3,Rl(o,{pending:!0,data:a,method:n.method,action:r},r,a))}}))}function Xh(e){function t(t){return Vh(t,e)}null!==Rh&&Vh(Rh,e),null!==$h&&Vh($h,e),null!==Lh&&Vh(Lh,e),jh.forEach(t),Ih.forEach(t);for(var n=0;n<Dh.length;n++){var r=Dh[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Dh.length&&null===(n=Dh[0]).blockedOn;)Uh(n),null===n.blockedOn&&Dh.shift();if(null!=(n=(e.ownerDocument||e).$$reactFormReplay))for(r=0;r<n.length;r+=3){var a=n[r],o=n[r+1],i=a[it]||null;if("function"===typeof o)i||Qh(n);else if(i){var l=null;if(o&&o.hasAttribute("formAction")){if(a=o,i=o[it]||null)l=i.formAction;else if(null!==zh(a))continue}else l=i.action;"function"===typeof l?n[r+1]=l:(n.splice(r,3),r-=3),Qh(n)}}}function Yh(){function e(e){e.canIntercept&&"react-transition"===e.info&&e.intercept({handler:function(){return new Promise(function(e){return a=e})},focusReset:"manual",scroll:"manual"})}function t(){null!==a&&(a(),a=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&null!=e.url&&navigation.navigate(e.url,{state:e.getState(),info:"react-transition",history:"replace"})}}if("object"===typeof navigation){var r=!1,a=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),null!==a&&(a(),a=null)}}}function Gh(e){this._internalRoot=e}function Kh(e){this._internalRoot=e}Kh.prototype.render=Gh.prototype.render=function(e){var t=this._internalRoot;if(null===t)throw Error(o(409));bh(t.current,cd(),e,t,null,null)},Kh.prototype.unmount=Gh.prototype.unmount=function(){var e=this._internalRoot;if(null!==e){this._internalRoot=null;var t=e.containerInfo;bh(e.current,2,null,e,null,null),bd(),t[lt]=null}},Kh.prototype.unstable_scheduleHydration=function(e){if(e){var t=nt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Dh.length&&0!==t&&t<Dh[n].priority;n++);Dh.splice(n,0,e),0===n&&Uh(e)}};var Jh=r.version;if("19.3.1"!==Jh)throw Error(o(527,Jh,"19.3.1"));J.findDOMNode=function(e){var t=e._reactInternals;if(void 0===t){if("function"===typeof e.render)throw Error(o(188));throw e=Object.keys(e).join(","),Error(o(268,e))}return e=function(e){var t=e.alternate;if(!t){if(null===(t=s(e)))throw Error(o(188));return t!==e?null:e}for(var n=e,r=t;;){var a=n.return;if(null===a)break;var i=a.alternate;if(null===i){if(null!==(r=a.return)){n=r;continue}break}if(a.child===i.child){for(i=a.child;i;){if(i===n)return p(a),e;if(i===r)return p(a),t;i=i.sibling}throw Error(o(188))}if(n.return!==r.return)n=a,r=i;else{for(var l=!1,u=a.child;u;){if(u===n){l=!0,n=a,r=i;break}if(u===r){l=!0,r=a,n=i;break}u=u.sibling}if(!l){for(u=i.child;u;){if(u===n){l=!0,n=i,r=a;break}if(u===r){l=!0,r=i,n=a;break}u=u.sibling}if(!l)throw Error(o(189))}}if(n.alternate!==r)throw Error(o(190))}if(3!==n.tag)throw Error(o(188));return n.stateNode.current===n?e:t}(t),e=null===(e=null!==e?h(e):null)?null:e.stateNode};var Zh={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:K,reconcilerVersion:"19.3.1"};if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__){var em=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!em.isDisabled&&em.supportsFiber)try{Le=em.inject(Zh),je=em}catch(nm){}}t.createRoot=function(e,t){if(!l(e))throw Error(o(299));var n=!1,r="",a=ts,i=ns,s=rs;return null!==t&&void 0!==t&&(!0===t.unstable_strictMode&&(n=!0),void 0!==t.identifierPrefix&&(r=t.identifierPrefix),void 0!==t.onUncaughtError&&(a=t.onUncaughtError),void 0!==t.onCaughtError&&(i=t.onCaughtError),void 0!==t.onRecoverableError&&(s=t.onRecoverableError)),t=gh(e,1,!1,null,0,n,r,null,a,i,s,Yh),e[lt]=t.current,xf(e),new Gh(t)}}),a=n.cw((e,t)=>{var n=u();function r(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var o={d:{f:a,r:function(){throw Error(r(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},i=Symbol.for("react.portal"),l=Symbol.for("react.recoverable"),s=Symbol.for("react.optimistic_key");var c=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){return"font"===e?"":"string"===typeof t?"use-credentials"===t?t:"":void 0}t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=o,t.browser=function(e){return{$$typeof:l,_reason:e}},t.createPortal=function(e,t){var n=2<arguments.length&&void 0!==arguments[2]?arguments[2]:null;if(!t||1!==t.nodeType&&9!==t.nodeType&&11!==t.nodeType)throw Error(r(299));return function(e,t,n){var r=3<arguments.length&&void 0!==arguments[3]?arguments[3]:null;return{$$typeof:i,key:null==r?null:r===s?s:""+r,children:e,containerInfo:t,implementation:n}}(e,t,null,n)},t.flushSync=function(e){var t=c.T,n=o.p;try{if(c.T=null,o.p=2,e)return e()}finally{c.T=t,o.p=n,o.d.f()}},t.preconnect=function(e,t){"string"===typeof e&&(t?t="string"===typeof(t=t.crossOrigin)?"use-credentials"===t?t:"":void 0:t=null,o.d.C(e,t))},t.prefetchDNS=function(e){"string"===typeof e&&o.d.D(e)},t.preinit=function(e,t){if("string"===typeof e&&t&&"string"===typeof t.as){var n=t.as,r=d(n,t.crossOrigin),a="string"===typeof t.integrity?t.integrity:void 0,i="string"===typeof t.fetchPriority?t.fetchPriority:void 0;"style"===n?o.d.S(e,"string"===typeof t.precedence?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:i}):"script"===n&&o.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:i,nonce:"string"===typeof t.nonce?t.nonce:void 0})}},t.preinitModule=function(e,t){if("string"===typeof e)if("object"===typeof t&&null!==t){if(null==t.as||"script"===t.as){var n=d(t.as,t.crossOrigin);o.d.M(e,{crossOrigin:n,integrity:"string"===typeof t.integrity?t.integrity:void 0,nonce:"string"===typeof t.nonce?t.nonce:void 0,fetchPriority:"string"===typeof t.fetchPriority?t.fetchPriority:void 0})}}else null==t&&o.d.M(e)},t.preload=function(e,t){if("string"===typeof e&&"object"===typeof t&&null!==t&&"string"===typeof t.as){var n=t.as,r=d(n,t.crossOrigin);o.d.L(e,n,{crossOrigin:r,integrity:"string"===typeof t.integrity?t.integrity:void 0,nonce:"string"===typeof t.nonce?t.nonce:void 0,type:"string"===typeof t.type?t.type:void 0,fetchPriority:"string"===typeof t.fetchPriority?t.fetchPriority:void 0,referrerPolicy:"string"===typeof t.referrerPolicy?t.referrerPolicy:void 0,imageSrcSet:"string"===typeof t.imageSrcSet?t.imageSrcSet:void 0,imageSizes:"string"===typeof t.imageSizes?t.imageSizes:void 0,media:"string"===typeof t.media?t.media:void 0})}},t.preloadModule=function(e,t){if("string"===typeof e)if(t){var n=d(t.as,t.crossOrigin);o.d.m(e,{as:"string"===typeof t.as&&"script"!==t.as?t.as:void 0,crossOrigin:n,integrity:"string"===typeof t.integrity?t.integrity:void 0,nonce:"string"===typeof t.nonce?t.nonce:void 0,fetchPriority:"string"===typeof t.fetchPriority?t.fetchPriority:void 0})}else o.d.m(e)},t.requestFormReset=function(e){o.d.r(e)},t.unstable_batchedUpdates=function(e,t){return e(t)},t.useFormState=function(e,t,n){return c.H.useFormState(e,t,n)},t.useFormStatus=function(){return c.H.useHostTransitionStatus()},t.version="19.3.1"}),o=n.cw(e=>{!function e(){if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__&&"function"===typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}(),e.exports=r()}),i=n.cw(e=>{!function e(){if("undefined"!==typeof __REACT_DEVTOOLS_GLOBAL_HOOK__&&"function"===typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)}catch(t){console.error(t)}}(),e.exports=a()}),l=n.cw((e,t)=>{var n=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function a(e,t,r){var a=null;if(void 0!==r&&(a=""+r),void 0!==t.key&&(a=""+t.key),"key"in t)for(var o in r={},t)"key"!==o&&(r[o]=t[o]);else r=t;return t=r.ref,{$$typeof:n,type:e,key:a,ref:void 0!==t?t:null,props:r}}t.Fragment=r,t.jsx=a,t.jsxs=a}),s=n.cw((e,t)=>{var n=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),o=Symbol.for("react.strict_mode"),i=Symbol.for("react.profiler"),l=Symbol.for("react.consumer"),s=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),c=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),f=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),h=Symbol.for("react.view_transition"),m=Symbol.iterator;var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,b={};function v(e,t,n){this.props=e,this.context=t,this.refs=b,this.updater=n||g}function x(){}function w(e,t,n){this.props=e,this.context=t,this.refs=b,this.updater=n||g}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if("object"!==typeof e&&"function"!==typeof e&&null!=e)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")},x.prototype=v.prototype;var k=w.prototype=new x;k.constructor=w,y(k,v.prototype),k.isPureReactComponent=!0;var S=Array.isArray;function _(){}var E={H:null,A:null,T:null,S:null},T=Object.prototype.hasOwnProperty;function C(e,t,r){var a=r.ref;return{$$typeof:n,type:e,key:t,ref:void 0!==a?a:null,props:r}}function N(e){return"object"===typeof e&&null!==e&&e.$$typeof===n}var z=/\/+/g;function P(e,t){return"object"===typeof e&&null!==e&&null!=e.key?function(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(e){return t[e]})}(""+e.key):t.toString(36)}function O(e,t,a,o,i){var l=typeof e;"undefined"!==l&&"boolean"!==l||(e=null);var s,u,c=!1;if(null===e)c=!0;else switch(l){case"bigint":case"string":case"number":c=!0;break;case"object":switch(e.$$typeof){case n:case r:c=!0;break;case f:return O((c=e._init)(e._payload),t,a,o,i)}}if(c)return i=i(e),c=""===o?"."+P(e,0):o,S(i)?(a="",null!=c&&(a=c.replace(z,"$&/")+"/"),O(i,t,a,"",function(e){return e})):null!=i&&(N(i)&&(s=i,u=a+(null==i.key||e&&e.key===i.key?"":(""+i.key).replace(z,"$&/")+"/")+c,i=C(s.type,u,s.props)),t.push(i)),1;c=0;var d,p=""===o?".":o+":";if(S(e))for(var h=0;h<e.length;h++)c+=O(o=e[h],t,a,l=p+P(o,h),i);else if("function"===typeof(h=null===(d=e)||"object"!==typeof d?null:"function"===typeof(d=m&&d[m]||d["@@iterator"])?d:null))for(e=h.call(e),h=0;!(o=e.next()).done;)c+=O(o=o.value,t,a,l=p+P(o,h++),i);else if("object"===l){if("function"===typeof e.then)return O(function(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch("string"===typeof e.status?e.then(_,_):(e.status="pending",e.then(function(t){"pending"===e.status&&(e.status="fulfilled",e.value=t)},function(t){"pending"===e.status&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}(e),t,a,o,i);throw t=String(e),Error("Objects are not valid as a React child (found: "+("[object Object]"===t?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return c}function R(e,t,n){if(null==e)return e;var r=[],a=0;return O(e,r,"","",function(e){return t.call(n,e,a++)}),r}function $(e){if(-1===e._status){var t=(0,e._result)();t.then(function(n){0!==e._status&&-1!==e._status||(e._status=1,e._result=n,void 0===t.status&&(t.status="fulfilled",t.value=n))},function(n){0!==e._status&&-1!==e._status||(e._status=2,e._result=n,void 0===t.status&&(t.status="rejected",t.reason=n))}),-1===e._status&&(e._status=0,e._result=t)}if(1===e._status)return e._result.default;throw e._result}var L="function"===typeof reportError?reportError:function(e){if("object"===typeof window&&"function"===typeof window.ErrorEvent){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:"object"===typeof e&&null!==e&&"string"===typeof e.message?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if("object"===typeof process&&"function"===typeof process.emit)return void process.emit("uncaughtException",e);console.error(e)};function j(e){var t=E.T,n={};n.types=null!==t?t.types:null,E.T=n;try{var r=e(),a=E.S;null!==a&&a(n,r),"object"===typeof r&&null!==r&&"function"===typeof r.then&&r.then(_,L)}catch(o){L(o)}finally{null!==t&&null!==n.types&&(t.types=n.types),E.T=t}}var I={map:R,forEach:function(e,t,n){R(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return R(e,function(){t++}),t},toArray:function(e){return R(e,function(e){return e})||[]},only:function(e){if(!N(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};t.Activity=p,t.Children=I,t.Component=v,t.Fragment=a,t.Profiler=i,t.PureComponent=w,t.StrictMode=o,t.Suspense=c,t.ViewTransition=h,t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=E,t.__COMPILER_RUNTIME={__proto__:null,c:function(e){return E.H.useMemoCache(e)}},t.addTransitionType=function e(t){var n=E.T;if(null!==n){var r=n.types;null===r?n.types=[t]:-1===r.indexOf(t)&&r.push(t)}else j(e.bind(null,t))},t.cache=function(e){return function(){return e.apply(null,arguments)}},t.cacheSignal=function(){return null},t.cloneElement=function(e,t,n){if(null===e||void 0===e)throw Error("The argument must be a React element, but you passed "+e+".");var r=y({},e.props),a=e.key;if(null!=t)for(o in void 0!==t.key&&(a=""+t.key),t)!T.call(t,o)||"key"===o||"__self"===o||"__source"===o||"ref"===o&&void 0===t.ref||(r[o]=t[o]);var o=arguments.length-2;if(1===o)r.children=n;else if(1<o){for(var i=Array(o),l=0;l<o;l++)i[l]=arguments[l+2];r.children=i}return C(e.type,a,r)},t.createContext=function(e){return(e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null}).Provider=e,e.Consumer={$$typeof:l,_context:e},e},t.createElement=function(e,t,n){var r,a={},o=null;if(null!=t)for(r in void 0!==t.key&&(o=""+t.key),t)T.call(t,r)&&"key"!==r&&"__self"!==r&&"__source"!==r&&(a[r]=t[r]);var i=arguments.length-2;if(1===i)a.children=n;else if(1<i){for(var l=Array(i),s=0;s<i;s++)l[s]=arguments[s+2];a.children=l}if(e&&e.defaultProps)for(r in i=e.defaultProps)void 0===a[r]&&(a[r]=i[r]);return C(e,o,a)},t.createRef=function(){return{current:null}},t.forwardRef=function(e){return{$$typeof:u,render:e}},t.isValidElement=N,t.lazy=function(e){return{$$typeof:f,_payload:{_status:-1,_result:e},_init:$}},t.memo=function(e,t){return{$$typeof:d,type:e,compare:void 0===t?null:t}},t.startTransition=j,t.unstable_useCacheRefresh=function(){return E.H.useCacheRefresh()},t.use=function(e){return E.H.use(e)},t.useActionState=function(e,t,n){return E.H.useActionState(e,t,n)},t.useCallback=function(e,t){return E.H.useCallback(e,t)},t.useContext=function(e){return E.H.useContext(e)},t.useDebugValue=function(){},t.useDeferredValue=function(e,t){return E.H.useDeferredValue(e,t)},t.useEffect=function(e,t){return E.H.useEffect(e,t)},t.useEffectEvent=function(e){return E.H.useEffectEvent(e)},t.useId=function(){return E.H.useId()},t.useImperativeHandle=function(e,t,n){return E.H.useImperativeHandle(e,t,n)},t.useInsertionEffect=function(e,t){return E.H.useInsertionEffect(e,t)},t.useLayoutEffect=function(e,t){return E.H.useLayoutEffect(e,t)},t.useMemo=function(e,t){return E.H.useMemo(e,t)},t.useOptimistic=function(e,t){return E.H.useOptimistic(e,t)},t.useReducer=function(e,t,n){return E.H.useReducer(e,t,n)},t.useRef=function(e){return E.H.useRef(e)},t.useState=function(e){return E.H.useState(e)},t.useSyncExternalStore=function(e,t,n){return E.H.useSyncExternalStore(e,t,n)},t.useTransition=function(){return E.H.useTransition()},t.version="19.3.1"}),u=n.cw(e=>{e.exports=s()}),c=n.cw(e=>{e.exports=l()}),d=n.cw((e,t)=>{function n(e,t){var n=e.length;e.push(t);e:for(;0<n;){var r=n-1>>>1,a=e[r];if(!(0<o(a,t)))break e;e[r]=t,e[n]=a,n=r}}function r(e){return 0===e.length?null:e[0]}function a(e){if(0===e.length)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;e:for(var r=0,a=e.length,i=a>>>1;r<i;){var l=2*(r+1)-1,s=e[l],u=l+1,c=e[u];if(0>o(s,n))u<a&&0>o(c,s)?(e[r]=c,e[u]=n,r=u):(e[r]=s,e[l]=n,r=l);else{if(!(u<a&&0>o(c,n)))break e;e[r]=c,e[u]=n,r=u}}}return t}function o(e,t){var n=e.sortIndex-t.sortIndex;return 0!==n?n:e.id-t.id}if(t.unstable_now=void 0,"object"===typeof performance&&"function"===typeof performance.now){var i=performance;t.unstable_now=function(){return i.now()}}else{var l=Date,s=l.now();t.unstable_now=function(){return l.now()-s}}var u=[],c=[],d=1,f=null,p=3,h=!1,m=!1,g=!1,y=!1,b="function"===typeof setTimeout?setTimeout:null,v="function"===typeof clearTimeout?clearTimeout:null,x="undefined"!==typeof setImmediate?setImmediate:null;function w(e){for(var t=r(c);null!==t;){if(null===t.callback)a(c);else{if(!(t.startTime<=e))break;a(c),t.sortIndex=t.expirationTime,n(u,t)}t=r(c)}}function k(e){if(g=!1,w(e),!m)if(null!==r(u))m=!0,_||(_=!0,S());else{var t=r(c);null!==t&&R(k,t.startTime-e)}}var S,_=!1,E=-1,T=5,C=-1;function N(){return!!y||!(t.unstable_now()-C<T)}function z(){if(y=!1,_){var e=t.unstable_now();C=e;var n=!0;try{e:{m=!1,g&&(g=!1,v(E),E=-1),h=!0;var o=p;try{t:{for(w(e),f=r(u);null!==f&&!(f.expirationTime>e&&N());){var i=f.callback;if("function"===typeof i){f.callback=null,p=f.priorityLevel;var l=i(f.expirationTime<=e);if(e=t.unstable_now(),"function"===typeof l){f.callback=l,w(e),n=!0;break t}f===r(u)&&a(u),w(e)}else a(u);f=r(u)}if(null!==f)n=!0;else{var s=r(c);null!==s&&R(k,s.startTime-e),n=!1}}break e}finally{f=null,p=o,h=!1}n=void 0}}finally{n?S():_=!1}}}if("function"===typeof x)S=function(){x(z)};else if("undefined"!==typeof MessageChannel){var P=new MessageChannel,O=P.port2;P.port1.onmessage=z,S=function(){O.postMessage(null)}}else S=function(){b(z,0)};function R(e,n){E=b(function(){e(t.unstable_now())},n)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(e){e.callback=null},t.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<e?Math.floor(1e3/e):5},t.unstable_getCurrentPriorityLevel=function(){return p},t.unstable_next=function(e){switch(p){case 1:case 2:case 3:var t=3;break;default:t=p}var n=p;p=t;try{return e()}finally{p=n}},t.unstable_requestPaint=function(){y=!0},t.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=p;p=e;try{return t()}finally{p=n}},t.unstable_scheduleCallback=function(e,a,o){var i=t.unstable_now();switch("object"===typeof o&&null!==o?o="number"===typeof(o=o.delay)&&0<o?i+o:i:o=i,e){case 1:var l=-1;break;case 2:l=250;break;case 5:l=1073741823;break;case 4:l=1e4;break;default:l=5e3}return e={id:d++,callback:a,priorityLevel:e,startTime:o,expirationTime:l=o+l,sortIndex:-1},o>i?(e.sortIndex=o,n(c,e),null===r(u)&&e===r(c)&&(g?(v(E),E=-1):g=!0,R(k,o-i))):(e.sortIndex=l,n(u,e),m||h||(m=!0,_||(_=!0,S()))),e},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(e){var t=p;return function(){var n=p;p=t;try{return e.apply(this,arguments)}finally{p=n}}}}),f=n.cw(e=>{e.exports=d()});u(),o();var p=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,h=/^[\\/]{2}/;function m(e,t){return t+e.replace(/\\/g,"/")}var g="popstate";function y(e){return"object"===typeof e&&null!=e&&"pathname"in e&&"search"in e&&"hash"in e&&"state"in e&&"key"in e}function b(e={}){return E(function(e,t){let{pathname:n="/",search:r="",hash:a=""}=_(e.location.hash.substring(1));return n.startsWith("/")||n.startsWith(".")||(n="/"+n),k("",{pathname:n,search:r,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||"default")},function(e,t){let n=e.document.querySelector("base"),r="";if(n&&n.getAttribute("href")){let t=e.location.href,n=t.indexOf("#");r=-1===n?t:t.slice(0,n)}return r+"#"+("string"===typeof t?t:S(t))},function(e,t){x("/"===e.pathname.charAt(0),`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)},e)}function v(e,t){if(!1===e||null===e||"undefined"===typeof e)throw new Error(t)}function x(e,t){if(!e){"undefined"!==typeof console&&console.warn(t);try{throw new Error(t)}catch(n){}}}function w(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function k(e,t,n=null,r,a){return{pathname:"string"===typeof e?e:e.pathname,search:"",hash:"",..."string"===typeof t?_(t):t,state:n,key:t&&t.key||r||Math.random().toString(36).substring(2,10),mask:a}}function S({pathname:e="/",search:t="",hash:n=""}){return t&&"?"!==t&&(e+="?"===t.charAt(0)?t:"?"+t),n&&"#"!==n&&(e+="#"===n.charAt(0)?n:"#"+n),e}function _(e){let t={};if(e){let n=e.indexOf("#");n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf("?");r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function E(e,t,n,r={}){let{window:a=document.defaultView,v5Compat:o=!1}=r,i=a.history,l="POP",s=null,u=c();function c(){return(i.state||{idx:null}).idx}function d(){l="POP";let e=c(),t=null==e?null:e-u;u=e,s&&s({action:l,location:p.location,delta:t})}function f(e){return T(a,e)}null==u&&(u=0,i.replaceState({...i.state,idx:u},""));let p={get action(){return l},get location(){return e(a,i)},listen(e){if(s)throw new Error("A history only accepts one active listener");return a.addEventListener(g,d),s=e,()=>{a.removeEventListener(g,d),s=null}},createHref:e=>t(a,e),createURL:f,encodeLocation(e){let t=f(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:function(e,t){l="PUSH";let r=y(e)?e:k(p.location,e,t);n&&n(r,e),u=c()+1;let d=w(r,u),f=p.createHref(r.mask||r);try{i.pushState(d,"",f)}catch(h){if(h instanceof DOMException&&"DataCloneError"===h.name)throw h;a.location.assign(f)}o&&s&&s({action:l,location:p.location,delta:1})},replace:function(e,t){l="REPLACE";let r=y(e)?e:k(p.location,e,t);n&&n(r,e),u=c();let a=w(r,u),d=p.createHref(r.mask||r);i.replaceState(a,"",d),o&&s&&s({action:l,location:p.location,delta:0})},go:e=>i.go(e)};return p}function T(e,t,n=!1){let r="http://localhost";e&&(r="null"!==e.location.origin?e.location.origin:e.location.href),v(r,"No window.location.(origin|href) available to create URL");let a="string"===typeof t?t:S(t);return a=a.replace(/ $/,"%20"),!n&&h.test(a)&&(a=r+a),new URL(a,r)}var C=new URL("http://localhost");function N(e){if(e.createURL)return e.createURL("/");try{return new URL(e.createHref("/"),C)}catch{return C}}function z(e,t){return e.origin===t.origin&&("null"!==e.origin||e.protocol===t.protocol&&e.host===t.host)}function P(e,t){if(e.startsWith("//"))return!0;let n=t.protocol.toLowerCase();return!!e.toLowerCase().startsWith(n)&&(""===t.host||e.slice(n.length).startsWith("//"))}function O(e){let t,n=e.replace(/[\t\n\r]/g,""),r=0;for(;n.charCodeAt(r)<=32;)r++;if(n=n.slice(r),p.test(n)){try{t=new URL(e,C)}catch{return}if(!P(e,t))throw new Error("External navigation is not allowed")}}function R(e,t,n,r){let a=null;try{a=null==e?null:new URL(e,n)}catch{}let o=new URL(t,n),i=null!=a&&!z(a,n),l=!z(o,n);if("reject"===r){if(i||l)throw new Error("External navigation is not allowed")}else if(l&&(null==a||!P(e,a)||!z(a,o)))throw new Error("External navigation is not allowed")}new WeakMap;function $(e,t,n="/"){return L(e,t,n,!1)}function L(e,t,n,r,a){let o=J(("string"===typeof t?_(t):t).pathname||"/",n);if(null==o)return null;let i=a??j(e),l=null,s=K(o);for(let u=0;null==l&&u<i.length;++u)l=q(i[u],s,r);return l}function j(e){let t=I(e);return function(e){e.sort((e,t)=>e.score!==t.score?t.score-e.score:function(e,t){let n=e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n]);return n?e[e.length-1]-t[t.length-1]:0}(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)))}(t),t}function I(e,t=[],n=[],r="",a=!1){let o=(e,o,i=a,l)=>{let s={relativePath:void 0===l?e.path||"":l,caseSensitive:!0===e.caseSensitive,childrenIndex:o,route:e};if(s.relativePath.startsWith("/")){if(!s.relativePath.startsWith(r)&&i)return;v(s.relativePath.startsWith(r),`Absolute route path "${s.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),s.relativePath=s.relativePath.slice(r.length)}let u=oe([r,s.relativePath]),c=n.concat(s);e.children&&e.children.length>0&&(v(!0!==e.index,`Index routes must not have child routes. Please remove all child routes from route path "${u}".`),I(e.children,t,c,u,i)),(null!=e.path||e.index)&&t.push({path:u,score:V(u,e.index),routesMeta:c.map((e,t)=>{let[n,r]=G(e.relativePath,e.caseSensitive,t===c.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(""!==e.path&&e.path?.includes("?"))for(let n of D(e.path))o(e,t,!0,n);else o(e,t)}),t}function D(e){let t=e.split("/");if(0===t.length)return[];let[n,...r]=t,a=n.endsWith("?"),o=n.replace(/\?$/,"");if(0===r.length)return a?[o,""]:[o];let i=D(r.join("/")),l=[];return l.push(...i.map(e=>""===e?o:[o,e].join("/"))),a&&l.push(...i),l.map(t=>e.startsWith("/")&&""===t?"/":t)}var F=/^:[\w-]+$/,A=3,M=2,U=1,H=10,B=-2,W=e=>"*"===e;function V(e,t){let n=e.split("/"),r=n.length;return n.some(W)&&(r+=B),t&&(r+=M),n.filter(e=>!W(e)).reduce((e,t)=>e+(F.test(t)?A:""===t?U:H),r)}function q(e,t,n=!1){let{routesMeta:r}=e,a={},o="/",i=[];for(let l=0;l<r.length;++l){let e=r[l],s=l===r.length-1,u="/"===o?t:t.slice(o.length)||"/",c={path:e.relativePath,caseSensitive:e.caseSensitive,end:s},d=e.matcher&&e.compiledParams?Y(c,u,e.matcher,e.compiledParams):X(c,u),f=e.route;if(!d&&s&&n&&!r[r.length-1].route.index&&(d=X({path:e.relativePath,caseSensitive:e.caseSensitive,end:!1},u)),!d)return null;Object.assign(a,d.params),i.push({params:a,pathname:oe([o,d.pathname]),pathnameBase:le(oe([o,d.pathnameBase])),route:f}),"/"!==d.pathnameBase&&(o=oe([o,d.pathnameBase]))}return i}var Q=12;function X(e,t){"string"===typeof e&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e,r=0;for(let i=n.indexOf("?");-1!==i;i=n.indexOf("?",i+1))if(++r>Q)throw new Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${Q} optional segments.`);let[a,o]=G(n,e.caseSensitive,e.end);return Y(e,t,a,o)}function Y(e,t,n,r){let a=t.match(n);if(!a)return null;let o=a[0],i=ie(o,1),l=a.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if("*"===t){let e=l[r]||"";i=ie(o.slice(0,o.length-e.length),1)}const a=l[r];return e[t]=n&&!a?void 0:(a||"").replace(/%2F/g,"/"),e},{}),pathname:o,pathnameBase:i,pattern:e}}function G(e,t=!1,n=!0){x("*"===e||!e.endsWith("*")||e.endsWith("/*"),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,"/*")}".`);let r=[],a="^"+e.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(e,t,n,a,o)=>{if(r.push({paramName:t,isOptional:null!=n}),n){let t=o.charAt(a+e.length);return t&&"/"!==t?"/([^\\/]*)":"(?:/([^\\/]*))?"}return"/([^\\/]+)"}).replace(/\/([\w-]+)\?(\/|$)/g,"(/$1)?$2");return e.endsWith("*")?(r.push({paramName:"*"}),a+="*"===e||"/*"===e?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?a+="\\/*$":""!==e&&"/"!==e&&(a+="(?:(?=\\/|$))"),[new RegExp(a,t?void 0:"i"),r]}function K(e){try{return e.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(t){return x(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function J(e,t){if("/"===t)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith("/")?t.length-1:t.length,r=e.charAt(n);return r&&"/"!==r?null:e.slice(n)||"/"}function Z(e,t){let n=ie(t).split("/");return e.split("/").forEach(e=>{".."===e?n.length>1&&n.pop():"."!==e&&n.push(e)}),n.length>1?n.join("/"):"/"}function ee(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function te(e){return e.filter((e,t)=>0===t||e.route.path&&e.route.path.length>0)}function ne(e){let t=te(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function re(e,t,n,r=!1){let a;"string"===typeof e?a=_(e):(a={...e},v(!a.pathname||!a.pathname.includes("?"),ee("?","pathname","search",a)),v(!a.pathname||!a.pathname.includes("#"),ee("#","pathname","hash",a)),v(!a.search||!a.search.includes("#"),ee("#","search","hash",a)));let o,i=""===e||""===a.pathname,l=i?"/":a.pathname;if(null==l)o=n;else{let e=t.length-1;if(!r&&l.startsWith("..")){let t=l.split("/");for(;".."===t[0];)t.shift(),e-=1;a.pathname=t.join("/")}o=e>=0?t[e]:"/"}let s=function(e,t="/"){let n,{pathname:r,search:a="",hash:o=""}="string"===typeof e?_(e):e;return r?(r=ae(r),n=r.startsWith("/")||r.startsWith("\\")?Z(r.substring(1),"/"):Z(r,t)):n=t,{pathname:n,search:se(a),hash:ue(o)}}(a,o),u=l&&"/"!==l&&l.endsWith("/"),c=(i||"."===l)&&n.endsWith("/");return s.pathname.endsWith("/")||!u&&!c||(s.pathname+="/"),s}var ae=e=>e.replace(/[\\/]{2,}/g,"/"),oe=e=>ae(e.join("/"));function ie(e,t=0){let n=e.length;for(;n>t&&47===e.charCodeAt(n-1);)n--;return n===e.length?e:e.slice(0,n)}var le=e=>ie(e).replace(/^\/*/,"/"),se=e=>e&&"?"!==e?e.startsWith("?")?e:"?"+e:"",ue=e=>e&&"#"!==e?e.startsWith("#")?e:"#"+e:"";var ce=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||"",this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function de(e){return null!=e&&"number"===typeof e.status&&"string"===typeof e.statusText&&"boolean"===typeof e.internal&&"data"in e}function fe(e){let t=e.map(e=>e.route.path).filter(Boolean);return oe(t)||"/"}var pe="undefined"!==typeof window&&"undefined"!==typeof window.document&&"undefined"!==typeof window.document.createElement;function he(e,t){let n=e;if("string"!==typeof n||!p.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,a=!1;if(pe)try{let e=new URL(window.location.href),r=h.test(n)?new URL(m(n,e.protocol)):new URL(n),o=J(r.pathname,t);r.origin===e.origin&&null!=o?n=o+r.search+r.hash:a=!0}catch(o){x(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:a,to:n}}Symbol("Uninstrumented");Object.getOwnPropertyNames(Object.prototype).sort().join("\0");var me=["POST","PUT","PATCH","DELETE"],ge=(new Set(me),["GET",...me]);new Set(ge),Symbol("ResetLoaderData");new WeakMap,new WeakMap,new WeakMap,new WeakMap;var ye=["about:","blob:","chrome:","chrome-untrusted:","content:","data:","devtools:","file:","filesystem:","javascript:"];function be(e){try{return ye.includes(new URL(e).protocol)}catch{return!1}}var ve=s().createContext(null);ve.displayName="DataRouter";var xe=s().createContext(null);xe.displayName="DataRouterState";var we=s().createContext(!1);function ke(){return s().useContext(we)}var Se=s().createContext({isTransitioning:!1});Se.displayName="ViewTransition";var _e=s().createContext(new Map);_e.displayName="Fetchers";var Ee=s().createContext(null);Ee.displayName="Await";var Te=s().createContext(null);Te.displayName="Navigation";var Ce=s().createContext(null);Ce.displayName="Location";var Ne=s().createContext({outlet:null,matches:[],isDataRoute:!1});Ne.displayName="Route";var ze=s().createContext(null);ze.displayName="RouteError";var Pe="REACT_ROUTER_ERROR";function Oe(){return null!=s().useContext(Ce)}function Re(){return v(Oe(),"useLocation() may be used only in the context of a <Router> component."),s().useContext(Ce).location}var $e="You should call navigate() in a React.useEffect(), not when your component is first rendered.";function Le(e){s().useContext(Te).static||s().useLayoutEffect(e)}function je(){let{isDataRoute:e}=s().useContext(Ne);return e?function(){let{router:e}=qe("useNavigate"),t=Xe("useNavigate"),n=s().useRef(!1);return Le(()=>{n.current=!0}),s().useCallback(async(r,a={})=>{x(n.current,$e),n.current&&("number"===typeof r?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...a}))},[e,t])}():function(){v(Oe(),"useNavigate() may be used only in the context of a <Router> component.");let e=s().useContext(ve),{basename:t,navigator:n}=s().useContext(Te),{matches:r}=s().useContext(Ne),{pathname:a}=Re(),o=JSON.stringify(ne(r)),i=s().useRef(!1);return Le(()=>{i.current=!0}),s().useCallback((r,l={})=>{if(x(i.current,$e),!i.current)return;if("number"===typeof r)return void n.go(r);let s=re(r,JSON.parse(o),a,"path"===l.relative);null==e&&"/"!==t&&(s.pathname="/"===s.pathname?t:oe([t,s.pathname])),R("string"===typeof r?r:S(r),n.createHref(s),N(n),"reject"),(l.replace?n.replace:n.push)(s,l.state,l)},[t,n,o,a,e])}()}s().createContext(null);function Ie(e,{relative:t}={}){let{matches:n}=s().useContext(Ne),{pathname:r}=Re(),a=JSON.stringify(ne(n));return s().useMemo(()=>re(e,JSON.parse(a),r,"path"===t),[e,a,r,t])}function De(e,t,n){v(Oe(),"useRoutes() may be used only in the context of a <Router> component.");let{navigator:r}=s().useContext(Te),{matches:a}=s().useContext(Ne),o=a[a.length-1],i=o?o.params:{},l=o?o.pathname:"/",u=o?o.pathnameBase:"/",c=o&&o.route;{let e=c&&c.path||"";Ke(l,!c||e.endsWith("*")||e.endsWith("*?"),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${l}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.\n\nPlease change the parent <Route path="${e}"> to <Route path="${"/"===e?"*":`${e}/*`}">.`)}let d,f=Re();if(t){let e="string"===typeof t?_(t):t;v("/"===u||e.pathname?.startsWith(u),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${u}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=f;let p=d.pathname||"/",h=p;if("/"!==u){let e=u.replace(/^\//,"").split("/");h="/"+p.replace(/^\//,"").split("/").slice(e.length).join("/")}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):$(e,{pathname:h});x(c||null!=m,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),x(null==m||void 0!==m[m.length-1].route.element||void 0!==m[m.length-1].route.Component||void 0!==m[m.length-1].route.lazy,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let g=We(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},i,e.params),pathname:oe([u,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:e.pathname]),pathnameBase:"/"===e.pathnameBase?u:oe([u,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,"%25").replace(/\?/g,"%3F").replace(/#/g,"%23")).pathname:e.pathnameBase])})),a,n);return t&&g?s().createElement(Ce.Provider,{value:{location:{pathname:"/",search:"",hash:"",state:null,key:"default",mask:void 0,...d},navigationType:"POP"}},g):g}function Fe(){let e=Ye(),t=de(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r="rgba(200,200,200, 0.5)",a={padding:"0.5rem",backgroundColor:r},o={padding:"2px 4px",backgroundColor:r},i=null;return console.error("Error handled by React Router default ErrorBoundary:",e),i=s().createElement(s().Fragment,null,s().createElement("p",null,"\ud83d\udcbf Hey developer \ud83d\udc4b"),s().createElement("p",null,"You can provide a way better UX than this when your app throws errors by providing your own ",s().createElement("code",{style:o},"ErrorBoundary")," or"," ",s().createElement("code",{style:o},"errorElement")," prop on your route.")),s().createElement(s().Fragment,null,s().createElement("h2",null,"Unexpected Application Error!"),s().createElement("h3",{style:{fontStyle:"italic"}},t),n?s().createElement("pre",{style:a},n):null,i)}var Ae=s().createElement(Fe,null),Me=class extends s().Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||"idle"!==t.revalidation&&"idle"===e.revalidation?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:void 0!==e.error?e.error:t.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error("React Router caught the following error during render",e)}render(){let e=this.state.error;if(this.context&&"object"===typeof e&&e&&"digest"in e&&"string"===typeof e.digest){const t=function(e){if(e.startsWith(`${Pe}:ROUTE_ERROR_RESPONSE:{`))try{let t=JSON.parse(e.slice(40));if("object"===typeof t&&t&&"number"===typeof t.status&&"string"===typeof t.statusText)return new ce(t.status,t.statusText,t.data)}catch{}}(e.digest);t&&(e=t)}let t=void 0!==e?s().createElement(Ne.Provider,{value:this.props.routeContext},s().createElement(ze.Provider,{value:e,children:this.props.component})):this.props.children;return this.context?s().createElement(He,{error:e},t):t}};Me.contextType=we;var Ue=new WeakMap;function He({children:e,error:t}){let{basename:n,navigator:r}=s().useContext(Te);if("object"===typeof t&&t&&"digest"in t&&"string"===typeof t.digest){let e=function(e){if(e.startsWith(`${Pe}:REDIRECT:{`))try{let t=JSON.parse(e.slice(28));if("object"===typeof t&&t&&"number"===typeof t.status&&"string"===typeof t.statusText&&"string"===typeof t.location&&"boolean"===typeof t.reloadDocument&&"boolean"===typeof t.replace)return t}catch{}}(t.digest);if(e){let a=Ue.get(t);if(a)throw a;let o=he(e.location,n),i=o.absoluteURL||o.to;if(R(e.location,i,N(r),"allow-explicit"),be(i))throw new Error("Invalid redirect location");if(pe&&!Ue.get(t)){if(!o.isExternal&&!e.reloadDocument){const n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(o.to,{replace:e.replace}));throw Ue.set(t,n),n}window.location.href=i}return s().createElement("meta",{httpEquiv:"refresh",content:`0;url=${i}`})}}return e}function Be({routeContext:e,match:t,children:n}){let r=s().useContext(ve);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),s().createElement(Ne.Provider,{value:e},n)}function We(e,t=[],n){let r=n?.state;if(null==e){if(!r)return null;if(r.errors)e=r.matches;else{if(0!==t.length||r.initialized||!(r.matches.length>0))return null;e=r.matches}}let a=e,o=r?.errors;if(null!=o){let e=a.findIndex(e=>e.route.id&&void 0!==o?.[e.route.id]);v(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(o).join(",")}`),a=a.slice(0,Math.min(a.length,e+1))}let i=!1,l=-1;if(n&&r){i=r.renderFallback;for(let e=0;e<a.length;e++){let t=a[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(l=e),t.route.id){let{loaderData:e,errors:o}=r,s=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!o||void 0===o[t.route.id]);if(t.route.lazy||s){n.isStatic&&(i=!0),a=l>=0?a.slice(0,l+1):[a[0]];break}}}}let u=n?.onError,c=r&&u?(e,t)=>{u(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:fe(r.matches),errorInfo:t})}:void 0;return a.reduceRight((e,n,u)=>{let d,f=!1,p=null,h=null;r&&(d=o&&n.route.id?o[n.route.id]:void 0,p=n.route.errorElement||Ae,i&&(l<0&&0===u?(Ke("route-fallback",!1,"No `HydrateFallback` element provided to render during initial hydration"),f=!0,h=null):l===u&&(f=!0,h=n.route.hydrateFallbackElement||null)));let m=t.concat(a.slice(0,u+1)),g=()=>{let t;return t=d?p:f?h:n.route.Component?s().createElement(n.route.Component,null):n.route.element?n.route.element:e,s().createElement(Be,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:null!=r},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||0===u)?s().createElement(Me,{location:r.location,revalidation:r.revalidation,component:p,error:d,children:g(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:c}):g()},null)}function Ve(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function qe(e){let t=s().useContext(ve);return v(t,Ve(e)),t}function Qe(e){let t=s().useContext(xe);return v(t,Ve(e)),t}function Xe(e){let t=function(e){let t=s().useContext(Ne);return v(t,Ve(e)),t}(e),n=t.matches[t.matches.length-1];return v(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ye(){let e=s().useContext(ze),t=Qe("useRouteError"),n=Xe("useRouteError");return void 0!==e?e:t.errors?.[n]}var Ge={};function Ke(e,t,n){t||Ge[e]||(Ge[e]=!0,x(!1,n))}var Je={};function Ze(e,t){e||Je[t]||(Je[t]=!0,console.warn(t))}(function e(){return e.c||(e.c=n.t(u(),2))})().useOptimistic;s().memo(et);function et({routes:e,manifest:t,future:n,state:r,isStatic:a,onError:o}){return De(e,void 0,{manifest:t,state:r,isStatic:a,onError:o,future:n})}function tt(e){v(!1,"A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.")}function nt({basename:e="/",children:t=null,location:n,navigationType:r="POP",navigator:a,static:o=!1,useTransitions:i}){v(!Oe(),"You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");let l=e.replace(/^\/*/,"/"),u=s().useMemo(()=>({basename:l,navigator:a,static:o,useTransitions:i,future:{}}),[l,a,o,i]);"string"===typeof n&&(n=_(n));let{pathname:c="/",search:d="",hash:f="",state:p=null,key:h="default",mask:m}=n,g=s().useMemo(()=>{let e=J(c,l);return null==e?null:{location:{pathname:e,search:d,hash:f,state:p,key:h,mask:m},navigationType:r}},[l,c,d,f,p,h,r,m]);return x(null!=g,`<Router basename="${l}"> is not able to match the URL "${c}${d}${f}" because it does not start with the basename, so the <Router> won't render anything.`),null==g?null:s().createElement(Te.Provider,{value:u},s().createElement(Ce.Provider,{children:t,value:g}))}function rt({children:e,location:t}){return De(at(e),t)}s().Component;function at(e,t=[]){let n=[];return s().Children.forEach(e,(e,r)=>{if(!s().isValidElement(e))return;let a=[...t,r];if(e.type===s().Fragment)return void n.push.apply(n,at(e.props.children,a));v(e.type===tt,`[${"string"===typeof e.type?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),v(!e.props.index||!e.props.children,"An index route cannot have child routes.");let o={id:e.props.id||a.join("-"),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:!0===e.props.hasErrorBoundary||null!=e.props.ErrorBoundary||null!=e.props.errorElement,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(o.children=at(e.props.children,a)),n.push(o)}),n}var ot="get",it="application/x-www-form-urlencoded";function lt(e){return"undefined"!==typeof HTMLElement&&e instanceof HTMLElement}var st=null;var ut=new Set(["application/x-www-form-urlencoded","multipart/form-data","text/plain"]);function ct(e){return null==e||ut.has(e)?e:(x(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${it}"`),null)}function dt(e,t){let n,r,a,o,i;if(lt(l=e)&&"form"===l.tagName.toLowerCase()){let i=e.getAttribute("action");r=i?J(i,t):null,n=e.getAttribute("method")||ot,a=ct(e.getAttribute("enctype"))||it,o=new FormData(e)}else if(function(e){return lt(e)&&"button"===e.tagName.toLowerCase()}(e)||function(e){return lt(e)&&"input"===e.tagName.toLowerCase()}(e)&&("submit"===e.type||"image"===e.type)){let i=e.form;if(null==i)throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');let l=e.getAttribute("formaction")||i.getAttribute("action");if(r=l?J(l,t):null,n=e.getAttribute("formmethod")||i.getAttribute("method")||ot,a=ct(e.getAttribute("formenctype"))||ct(i.getAttribute("enctype"))||it,o=new FormData(i,e),!function(){if(null===st)try{new FormData(document.createElement("form"),0),st=!1}catch(e){st=!0}return st}()){let{name:t,type:n,value:r}=e;if("image"===n){let e=t?`${t}.`:"";o.append(`${e}x`,"0"),o.append(`${e}y`,"0")}else t&&o.append(t,r)}}else{if(lt(e))throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');n=ot,r=null,a=it,i=e}var l;return o&&"text/plain"===a&&(i=o,o=void 0),{action:r,method:n.toLowerCase(),encType:a,formData:o,body:i}}Object.getOwnPropertyNames(Object.prototype).sort().join("\0");function ft(e,t){if(!1===e||null===e||"undefined"===typeof e)throw new Error(t)}Symbol("SingleFetchRedirect"),Error;function pt(e,t,n,r){let a="string"===typeof e?new URL(e,"undefined"===typeof window?"server://singlefetch/":window.location.origin):e;return n?a.pathname.endsWith("/")?a.pathname=`${a.pathname}_.${r}`:a.pathname=`${a.pathname}.${r}`:"/"===a.pathname?a.pathname=`_root.${r}`:t&&"/"===J(a.pathname,t)?a.pathname=`${ie(t)}/_root.${r}`:a.pathname=`${ie(a.pathname)}.${r}`,a}async function ht(e,t){if(e.id in t)return t[e.id];try{let n=await(import(e.module));return t[e.id]=n,n}catch(n){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(n),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function mt(e){return null!=e&&"string"===typeof e.page}function gt(e){return null!=e&&(null==e.href?"preload"===e.rel&&"string"===typeof e.imageSrcSet&&"string"===typeof e.imageSizes:"string"===typeof e.rel&&"string"===typeof e.href)}function yt(e,t,n,r,a,o){let i=(e,t)=>!n[t]||e.route.id!==n[t].route.id,l=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith("*")&&n[t].params["*"]!==e.params["*"];return"assets"===o?t.filter((e,t)=>i(e,t)||l(e,t)):"data"===o?t.filter((t,o)=>{let s=r.routes[t.route.id];if(!s||!s.hasLoader)return!1;if(i(t,o)||l(t,o))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(a.pathname+a.search+a.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if("boolean"===typeof r)return r}return!0}):[]}function bt(e,t,{includeHydrateFallback:n}={}){return r=e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let a=[r.module];return r.clientActionModule&&(a=a.concat(r.clientActionModule)),r.clientLoaderModule&&(a=a.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(a=a.concat(r.hydrateFallbackModule)),r.imports&&(a=a.concat(r.imports)),a}).flat(1),[...new Set(r)];var r}function vt(e,t){let n=new Set,r=new Set(t);return e.reduce((e,a)=>{if(t&&!mt(a)&&"script"===a.as&&a.href&&r.has(a.href))return e;let o=JSON.stringify(function(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}(a));return n.has(o)||(n.add(o),e.push({key:o,link:a})),e},[])}function xt(e,t){return"lazy"===e.mode&&!0===t}function wt(){let e=s().useContext(ve);return ft(e,"You must render this element inside a <DataRouterContext.Provider> element"),e}function kt(){let e=s().useContext(xe);return ft(e,"You must render this element inside a <DataRouterStateContext.Provider> element"),e}var St=s().createContext(void 0);function _t(){let e=s().useContext(St);return ft(e,"You must render this element inside a <HydratedRouter> element"),e}function Et(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Tt(e,t,n){if(n&&!Ot)return[e[0]];if(t){let n=e.findIndex(e=>void 0!==t[e.route.id]);return e.slice(0,n+1)}return e}St.displayName="FrameworkContext";function Ct({page:e,...t}){let n=ke(),{nonce:r}=_t(),{router:a}=wt(),o=s().useMemo(()=>$(a.routes,e,a.basename),[a.routes,e,a.basename]);return o?(null==t.nonce&&r&&(t={...t,nonce:r}),n?s().createElement(zt,{page:e,matches:o,...t}):s().createElement(Pt,{page:e,matches:o,...t})):null}function Nt(e){let{manifest:t,routeModules:n}=_t(),[r,a]=s().useState([]);return s().useEffect(()=>{let r=!1;return async function(e,t,n){return vt((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await ht(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(gt).filter(e=>"stylesheet"===e.rel||"preload"===e.rel).map(e=>"stylesheet"===e.rel?{...e,rel:"prefetch",as:"style"}:{...e,rel:"prefetch"}))}(e,t,n).then(e=>{r||a(e)}),()=>{r=!0}},[e,t,n]),r}function zt({page:e,matches:t,...n}){let r=Re(),{future:a}=_t(),{basename:o}=wt(),i=s().useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=pt(e,o,a.v8_trailingSlashAwareDataRequests,"rsc"),i=!1,l=[];for(let e of t)"function"===typeof e.route.shouldRevalidate?i=!0:l.push(e.route.id);return i&&l.length>0&&n.searchParams.set("_routes",l.join(",")),[n.pathname+n.search]},[o,a.v8_trailingSlashAwareDataRequests,e,r,t]);return s().createElement(s().Fragment,null,i.map(e=>s().createElement("link",{key:e,rel:"prefetch",as:"fetch",href:e,...n})))}function Pt({page:e,matches:t,...n}){let r=Re(),{future:a,manifest:o,routeModules:i}=_t(),{basename:l}=wt(),{loaderData:u,matches:c}=kt(),d=s().useMemo(()=>yt(e,t,c,o,r,"data"),[e,t,c,o,r]),f=s().useMemo(()=>yt(e,t,c,o,r,"assets"),[e,t,c,o,r]),p=s().useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,s=!1;if(t.forEach(e=>{let t=o.routes[e.route.id];t&&t.hasLoader&&(!d.some(t=>t.route.id===e.route.id)&&e.route.id in u&&i[e.route.id]?.shouldRevalidate||t.hasClientLoader?s=!0:n.add(e.route.id))}),0===n.size)return[];let c=pt(e,l,a.v8_trailingSlashAwareDataRequests,"data");return s&&n.size>0&&c.searchParams.set("_routes",t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(",")),[c.pathname+c.search]},[l,a.v8_trailingSlashAwareDataRequests,u,r,o,d,t,e,i]),h=s().useMemo(()=>bt(f,o),[f,o]),m=Nt(f);return s().createElement(s().Fragment,null,p.map(e=>s().createElement("link",{key:e,rel:"prefetch",as:"fetch",href:e,...n})),h.map(e=>s().createElement("link",{key:e,rel:"modulepreload",href:e,...n})),m.map(({key:e,link:t})=>s().createElement("link",{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}var Ot=!1;function Rt(e){let{manifest:t,serverHandoffString:n,isSpaMode:r,renderMeta:a,routeDiscovery:o,ssr:i,nonce:l}=_t(),{router:u,static:c,staticContext:d}=wt(),{matches:f}=kt(),p=ke(),h=xt(o,i);null==e.nonce&&l&&(e={...e,nonce:l}),a&&(a.didRenderScripts=!0);let m=Tt(f,null,r);s().useEffect(()=>{Ot=!0},[]);let g=s().useMemo(()=>{if(p)return null;let r=d?`window.__reactRouterContext = ${n};window.__reactRouterContext.stream = new ReadableStream({start(controller){window.__reactRouterContext.streamController = controller;}}).pipeThrough(new TextEncoderStream());`:" ",a=c?`${t.hmr?.runtime?`import ${JSON.stringify(t.hmr.runtime)};`:""}${h?"":`import ${JSON.stringify(t.url)}`};\n${m.map((e,n)=>{let r=`route${n}`,a=t.routes[e.route.id];ft(a,`Route ${e.route.id} not found in manifest`);let{clientActionModule:o,clientLoaderModule:i,clientMiddlewareModule:l,hydrateFallbackModule:s,module:u}=a,c=[...o?[{module:o,varName:`${r}_clientAction`}]:[],...i?[{module:i,varName:`${r}_clientLoader`}]:[],...l?[{module:l,varName:`${r}_clientMiddleware`}]:[],...s?[{module:s,varName:`${r}_HydrateFallback`}]:[],{module:u,varName:`${r}_main`}];return 1===c.length?`import * as ${r} from ${JSON.stringify(u)};`:[c.map(e=>`import * as ${e.varName} from "${e.module}";`).join("\n"),`const ${r} = {${c.map(e=>`...${e.varName}`).join(",")}};`].join("\n")}).join("\n")}\n  ${h?`window.__reactRouterManifest = ${JSON.stringify(function({sri:e,...t},n){let r=new Set(n.state.matches.map(e=>e.route.id)),a=n.state.location.pathname.split("/").filter(Boolean),o=["/"];for(a.pop();a.length>0;)o.push(`/${a.join("/")}`),a.pop();o.forEach(e=>{let t=L(n.routes,e,n.basename||"/",!1,n.branches);t&&t.forEach(e=>r.add(e.route.id))});let i=[...r].reduce((e,n)=>Object.assign(e,{[n]:t.routes[n]}),{});return{...t,routes:i,sri:!!e||void 0}}(t,u),null,2)};`:""}\n  window.__reactRouterRouteModules = {${m.map((e,t)=>`${JSON.stringify(e.route.id)}:route${t}`).join(",")}};\n\nimport(${JSON.stringify(t.entry.module)});`:" ";return s().createElement(s().Fragment,null,s().createElement("script",{...e,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:r},type:void 0}),s().createElement("script",{...e,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:a},type:"module",async:!0}))},[]),y=Ot||p?[]:[...new Set(t.entry.imports.concat(bt(m,t,{includeHydrateFallback:!0})))],b="object"===typeof t.sri?t.sri:{};return Ze(!p,"The <Scripts /> element is a no-op when using RSC and can be safely removed."),Ot||p?null:s().createElement(s().Fragment,null,"object"===typeof t.sri?s().createElement("script",{...e,"rr-importmap":"",type:"importmap",suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:JSON.stringify({integrity:b})}}):null,h?null:s().createElement("link",{rel:"modulepreload",href:t.url,crossOrigin:e.crossOrigin,integrity:b[t.url],nonce:e.nonce,suppressHydrationWarning:!0}),s().createElement("link",{rel:"modulepreload",href:t.entry.module,crossOrigin:e.crossOrigin,integrity:b[t.entry.module],nonce:e.nonce,suppressHydrationWarning:!0}),y.map(t=>s().createElement("link",{key:t,rel:"modulepreload",href:t,crossOrigin:e.crossOrigin,integrity:b[t],nonce:e.nonce,suppressHydrationWarning:!0})),g)}function $t(...e){return t=>{e.forEach(e=>{"function"===typeof e?e(t):null!=e&&(e.current=t)})}}s().Component;function Lt({error:e,isOutsideRemixApp:t}){let{nonce:n}=_t();console.error(e);let r,a=s().createElement("script",{nonce:n,dangerouslySetInnerHTML:{__html:'\n        console.log(\n          "\ud83d\udcbf Hey developer \ud83d\udc4b. You can provide a way better UX than this when your app throws errors. Check out https://reactrouter.com/how-to/error-boundary for more information."\n        );\n      '}});if(de(e))return s().createElement(jt,{title:"Unhandled Thrown Response!"},s().createElement("h1",{style:{fontSize:"24px"}},e.status," ",e.statusText),a);if(e instanceof Error)r=e;else{let t=null==e?"Unknown Error":"object"===typeof e&&"toString"in e?e.toString():JSON.stringify(e);r=new Error(t)}return s().createElement(jt,{title:"Application Error!",isOutsideRemixApp:t},s().createElement("h1",{style:{fontSize:"24px"}},"Application Error"),s().createElement("pre",{style:{padding:"2rem",background:"hsla(10, 50%, 50%, 0.1)",color:"red",overflow:"auto"}},r.stack),a)}function jt({title:e,renderScripts:t,isOutsideRemixApp:n,children:r}){let{routeModules:a}=_t();return a.root?.Layout&&!n?r:s().createElement("html",{lang:"en"},s().createElement("head",null,s().createElement("meta",{charSet:"utf-8"}),s().createElement("meta",{name:"viewport",content:"width=device-width,initial-scale=1,viewport-fit=cover"}),s().createElement("title",null,e)),s().createElement("body",null,s().createElement("main",{style:{fontFamily:"system-ui, sans-serif",padding:"2rem"}},r,t?s().createElement(Rt,null):null)))}var It="undefined"!==typeof window&&"undefined"!==typeof window.document&&"undefined"!==typeof window.document.createElement;try{It&&(window.__reactRouterVersion="7.18.7")}catch(Gs){}function Dt({basename:e,children:t,useTransitions:n,window:r}){let a=s().useRef();null==a.current&&(a.current=b({window:r,v5Compat:!0}));let o=a.current,[i,l]=s().useState({action:o.action,location:o.location}),u=s().useCallback(e=>{!1===n?l(e):s().startTransition(()=>l(e))},[n]);return s().useLayoutEffect(()=>o.listen(u),[o,u]),s().createElement(nt,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:o,useTransitions:n})}var Ft=s().forwardRef(function({onClick:e,discover:t="render",prefetch:n="none",relative:r,reloadDocument:a,replace:o,mask:i,state:l,target:u,to:c,preventScrollReset:d,viewTransition:f,defaultShouldRevalidate:h,...m},g){let{basename:y,navigator:b,useTransitions:x}=s().useContext(Te),w="string"===typeof c&&p.test(c),k=he(c,y),_=function(e,{relative:t}={}){v(Oe(),"useHref() may be used only in the context of a <Router> component.");let{basename:n,navigator:r}=s().useContext(Te),{hash:a,pathname:o,search:i}=Ie(e,{relative:t}),l=o;return"/"!==n&&(l="/"===o?n:oe([n,o])),r.createHref({pathname:l,search:i,hash:a})}(c=k.to,{relative:r}),E=Re(),T=null;if(i){let e=re(i,[],E.mask?E.mask.pathname:"/",!0);"/"!==y&&(e.pathname="/"===e.pathname?y:oe([y,e.pathname])),T=b.createHref(e)}let[C,N,z]=function(e,t){let n=s().useContext(St),[r,a]=s().useState(!1),[o,i]=s().useState(!1),{onFocus:l,onBlur:u,onMouseEnter:c,onMouseLeave:d,onTouchStart:f}=t,p=s().useRef(null);s().useEffect(()=>{if("render"===e&&i(!0),"viewport"===e){let e=new IntersectionObserver(e=>{e.forEach(e=>{i(e.isIntersecting)})},{threshold:.5});return p.current&&e.observe(p.current),()=>{e.disconnect()}}},[e]),s().useEffect(()=>{if(r){let e=setTimeout(()=>{i(!0)},100);return()=>{clearTimeout(e)}}},[r]);let h=()=>{a(!0)},m=()=>{a(!1),i(!1)};return n?"intent"!==e?[o,p,{}]:[o,p,{onFocus:Et(l,h),onBlur:Et(u,m),onMouseEnter:Et(c,h),onMouseLeave:Et(d,m),onTouchStart:Et(f,h)}]:[!1,p,{}]}(n,m),P=function(e,{target:t,replace:n,mask:r,state:a,preventScrollReset:o,relative:i,viewTransition:l,defaultShouldRevalidate:u,useTransitions:c}={}){let d=je(),f=Re(),p=Ie(e,{relative:i});return s().useCallback(h=>{if(function(e,t){return 0===e.button&&(!t||"_self"===t)&&!function(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}(e)}(h,t)){h.preventDefault();let t=void 0!==n?n:S(f)===S(p),m=()=>d(e,{replace:t,mask:r,state:a,preventScrollReset:o,relative:i,viewTransition:l,defaultShouldRevalidate:u});c?s().startTransition(()=>m()):m()}},[f,d,p,n,r,a,t,e,o,i,l,u,c])}(c,{replace:o,mask:i,state:l,target:u,preventScrollReset:d,relative:r,viewTransition:f,defaultShouldRevalidate:h,useTransitions:x});let R=!(k.isExternal||a),$=(R?T:void 0)||k.absoluteURL||_;O($);let L=s().createElement("a",{...m,...z,href:$,onClick:R?function(t){e&&e(t),t.defaultPrevented||P(t)}:e,ref:$t(g,N),target:u,"data-discover":w||"render"!==t?void 0:"true"});return C&&!w?s().createElement(s().Fragment,null,L,s().createElement(Ct,{page:_})):L});Ft.displayName="Link",s().forwardRef(function({"aria-current":e="page",caseSensitive:t=!1,className:n="",end:r=!1,style:a,to:o,viewTransition:i,children:l,...u},c){let d=Ie(o,{relative:u.relative}),f=Re(),p=s().useContext(xe),{navigator:h,basename:m}=s().useContext(Te),g=null!=p&&function(e,{relative:t}={}){let n=s().useContext(Se);v(null!=n,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Ut("useViewTransitionState"),a=Ie(e,{relative:t});if(!n.isTransitioning)return!1;let o=J(n.currentLocation.pathname,r)||n.currentLocation.pathname,i=J(n.nextLocation.pathname,r)||n.nextLocation.pathname;return null!=X(a.pathname,i)||null!=X(a.pathname,o)}(d)&&!0===i,y=h.encodeLocation?h.encodeLocation(d).pathname:d.pathname,b=f.pathname,x=p&&p.navigation&&p.navigation.location?p.navigation.location.pathname:null;t||(b=b.toLowerCase(),x=x?x.toLowerCase():null,y=y.toLowerCase()),x&&m&&(x=J(x,m)||x);const w="/"!==y&&y.endsWith("/")?y.length-1:y.length;let k,S=b===y||!r&&b.startsWith(y)&&"/"===b.charAt(w),_=null!=x&&(x===y||!r&&x.startsWith(y)&&"/"===x.charAt(y.length)),E={isActive:S,isPending:_,isTransitioning:g},T=S?e:void 0;k="function"===typeof n?n(E):[n,S?"active":null,_?"pending":null,g?"transitioning":null].filter(Boolean).join(" ");let C="function"===typeof a?a(E):a;return s().createElement(Ft,{...u,"aria-current":T,className:k,ref:c,style:C,to:o,viewTransition:i},"function"===typeof l?l(E):l)}).displayName="NavLink";var At=s().forwardRef(({discover:e="render",fetcherKey:t,navigate:n,reloadDocument:r,replace:a,state:o,method:i=ot,action:l,onSubmit:u,relative:c,preventScrollReset:d,viewTransition:f,defaultShouldRevalidate:h,...m},g)=>{let{useTransitions:y}=s().useContext(Te),b=Wt(),x=function(e,{relative:t}={}){let{basename:n}=s().useContext(Te),r=s().useContext(Ne);v(r,"useFormAction must be used inside a RouteContext");let[a]=r.matches.slice(-1),o={...Ie(e||".",{relative:t})},i=Re();if(null==e){o.search=i.search;let e=new URLSearchParams(o.search),t=e.getAll("index");if(t.some(e=>""===e)){e.delete("index"),t.filter(e=>e).forEach(t=>e.append("index",t));let n=e.toString();o.search=n?`?${n}`:""}}e&&"."!==e||!a.route.index||(o.search=o.search?o.search.replace(/^\?/,"?index&"):"?index");"/"!==n&&(o.pathname="/"===o.pathname?n:oe([n,o.pathname]));let l=S(o);return O(l),l}(l,{relative:c}),w="get"===i.toLowerCase()?"get":"post",k="string"===typeof l&&p.test(l);return s().createElement("form",{ref:g,method:w,action:x,onSubmit:r?u:e=>{if(u&&u(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,l=r?.getAttribute("formmethod")||i,p=()=>b(r||e.currentTarget,{fetcherKey:t,method:l,navigate:n,replace:a,state:o,relative:c,preventScrollReset:d,viewTransition:f,defaultShouldRevalidate:h});y&&!1!==n?s().startTransition(()=>p()):p()},...m,"data-discover":k||"render"!==e?void 0:"true"})});function Mt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Ut(e){let t=s().useContext(ve);return v(t,Mt(e)),t}At.displayName="Form";var Ht=0,Bt=()=>`__${String(++Ht)}__`;function Wt(){let{router:e}=Ut("useSubmit"),{basename:t}=s().useContext(Te),n=Xe("useRouteId"),r=e.fetch,a=e.navigate;return s().useCallback(async(e,o={})=>{let{action:i,method:l,encType:s,formData:u,body:c}=dt(e,t);if(!1===o.navigate){let e=o.fetcherKey||Bt();await r(e,n,o.action||i,{defaultShouldRevalidate:o.defaultShouldRevalidate,preventScrollReset:o.preventScrollReset,formData:u,body:c,formMethod:o.method||l,formEncType:o.encType||s,flushSync:o.flushSync})}else await a(o.action||i,{defaultShouldRevalidate:o.defaultShouldRevalidate,preventScrollReset:o.preventScrollReset,formData:u,body:c,formMethod:o.method||l,formEncType:o.encType||s,replace:o.replace,state:o.state,fromRouteId:n,flushSync:o.flushSync,viewTransition:o.viewTransition})},[r,a,t,n])}var Vt="-ms-",qt="-moz-",Qt="-webkit-",Xt="comm",Yt="rule",Gt="decl",Kt="@keyframes",Jt=Math.abs,Zt=String.fromCharCode,en=Object.assign;function tn(e){return e.trim()}function nn(e,t){return(e=t.exec(e))?e[0]:e}function rn(e,t,n){return e.replace(t,n)}function an(e,t,n){return e.indexOf(t,n)}function on(e,t){return 0|e.charCodeAt(t)}function ln(e,t,n){return e.slice(t,n)}function sn(e){return e.length}function un(e){return e.length}function cn(e,t){return t.push(e),e}function dn(e,t){return e.filter(function(e){return!nn(e,t)})}var fn=1,pn=1,hn=0,mn=0,gn=0,yn="";function bn(e,t,n,r,a,o,i,l){return{value:e,root:t,parent:n,type:r,props:a,children:o,line:fn,column:pn,length:i,return:"",siblings:l}}function vn(e,t){return en(bn("",null,null,"",null,null,0,e.siblings),e,{length:-e.length},t)}function xn(e){for(;e.root;)e=vn(e.root,{children:[e]});cn(e,e.siblings)}function wn(){return gn=mn>0?on(yn,--mn):0,pn--,10===gn&&(pn=1,fn--),gn}function kn(){return gn=mn<hn?on(yn,mn++):0,pn++,10===gn&&(pn=1,fn++),gn}function Sn(){return on(yn,mn)}function _n(){return mn}function En(e,t){return ln(yn,e,t)}function Tn(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Cn(e){return fn=pn=1,hn=sn(yn=e),mn=0,[]}function Nn(e){return yn="",e}function zn(e){return tn(En(mn-1,Rn(91===e?e+2:40===e?e+1:e)))}function Pn(e){for(;(gn=Sn())&&gn<33;)kn();return Tn(e)>2||Tn(gn)>3?"":" "}function On(e,t){for(;--t&&kn()&&!(gn<48||gn>102||gn>57&&gn<65||gn>70&&gn<97););return En(e,_n()+(t<6&&32==Sn()&&32==kn()))}function Rn(e){for(;kn();)switch(gn){case e:return mn;case 34:case 39:34!==e&&39!==e&&Rn(gn);break;case 40:41===e&&Rn(e);break;case 92:kn()}return mn}function $n(e,t){for(;kn()&&e+gn!==57&&(e+gn!==84||47!==Sn()););return"/*"+En(t,mn-1)+"*"+Zt(47===e?e:kn())}function Ln(e){for(;!Tn(Sn());)kn();return En(e,mn)}function jn(e,t){for(var n="",r=0;r<e.length;r++)n+=t(e[r],r,e,t)||"";return n}function In(e,t,n,r){switch(e.type){case"@layer":if(e.children.length)break;case"@import":case"@namespace":case Gt:return e.return=e.return||e.value;case Xt:return"";case Kt:return e.return=e.value+"{"+jn(e.children,r)+"}";case Yt:if(!sn(e.value=e.props.join(",")))return""}return sn(n=jn(e.children,r))?e.return=e.value+"{"+n+"}":""}function Dn(e,t,n){switch(function(e,t){return 45^on(e,0)?(((t<<2^on(e,0))<<2^on(e,1))<<2^on(e,2))<<2^on(e,3):0}(e,t)){case 5103:return Qt+"print-"+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return Qt+e+e;case 4855:return Qt+e.replace("add","source-over").replace("substract","source-out").replace("intersect","source-in").replace("exclude","xor")+e;case 4789:return qt+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return Qt+e+qt+e+Vt+e+e;case 5936:switch(on(e,t+11)){case 114:return Qt+e+Vt+rn(e,/[svh]\w+-[tblr]{2}/,"tb")+e;case 108:return Qt+e+Vt+rn(e,/[svh]\w+-[tblr]{2}/,"tb-rl")+e;case 45:return Qt+e+Vt+rn(e,/[svh]\w+-[tblr]{2}/,"lr")+e}case 6828:case 4268:case 2903:return Qt+e+Vt+e+e;case 6165:return Qt+e+Vt+"flex-"+e+e;case 5187:return Qt+e+rn(e,/(\w+).+(:[^]+)/,Qt+"box-$1$2"+Vt+"flex-$1$2")+e;case 5443:return Qt+e+Vt+"flex-item-"+rn(e,/flex-|-self/g,"")+(nn(e,/flex-|baseline/)?"":Vt+"grid-row-"+rn(e,/flex-|-self/g,""))+e;case 4675:return Qt+e+Vt+"flex-line-pack"+rn(e,/align-content|flex-|-self/g,"")+e;case 5548:return Qt+e+Vt+rn(e,"shrink","negative")+e;case 5292:return Qt+e+Vt+rn(e,"basis","preferred-size")+e;case 6060:return Qt+"box-"+rn(e,"-grow","")+Qt+e+Vt+rn(e,"grow","positive")+e;case 4554:return Qt+rn(e,/([^-])(transform)/g,"$1"+Qt+"$2")+e;case 6187:return rn(rn(rn(e,/(zoom-|grab)/,Qt+"$1"),/(image-set)/,Qt+"$1"),e,"")+e;case 5495:case 3959:return rn(e,/(image-set\([^]*)/,Qt+"$1$`$1");case 4968:return rn(rn(e,/(.+:)(flex-)?(.*)/,Qt+"box-pack:$3"+Vt+"flex-pack:$3"),/space-between/,"justify")+Qt+e+e;case 4200:if(!nn(e,/flex-|baseline/))return Vt+"grid-column-align"+ln(e,t)+e;break;case 2592:case 3360:return Vt+rn(e,"template-","")+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,nn(e.props,/grid-\w+-end/)})?~an(e+(n=n[t].value),"span",0)?e:Vt+rn(e,"-start","")+e+Vt+"grid-row-span:"+(~an(n,"span",0)?nn(n,/\d+/):+nn(n,/\d+/)-+nn(e,/\d+/))+";":Vt+rn(e,"-start","")+e;case 4896:case 4128:return n&&n.some(function(e){return nn(e.props,/grid-\w+-start/)})?e:Vt+rn(rn(e,"-end","-span"),"span ","")+e;case 4095:case 3583:case 4068:case 2532:return rn(e,/(.+)-inline(.+)/,Qt+"$1$2")+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(sn(e)-1-t>6)switch(on(e,t+1)){case 109:if(45!==on(e,t+4))break;case 102:return rn(e,/(.+:)(.+)-([^]+)/,"$1"+Qt+"$2-$3$1"+qt+(108==on(e,t+3)?"$3":"$2-$3"))+e;case 115:return~an(e,"stretch",0)?Dn(rn(e,"stretch","fill-available"),t,n)+e:e}break;case 5152:case 5920:return rn(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,a,o,i,l){return Vt+n+":"+r+l+(a?Vt+n+"-span:"+(o?i:+i-+r)+l:"")+e});case 4949:if(121===on(e,t+6))return rn(e,":",":"+Qt)+e;break;case 6444:switch(on(e,45===on(e,14)?18:11)){case 120:return rn(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Qt+(45===on(e,14)?"inline-":"")+"box$3$1"+Qt+"$2$3$1"+Vt+"$2box$3")+e;case 100:return rn(e,":",":"+Vt)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return rn(e,"scroll-","scroll-snap-")+e}return e}function Fn(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case Gt:return void(e.return=Dn(e.value,e.length,n));case Kt:return jn([vn(e,{value:rn(e.value,"@","@"+Qt)})],r);case Yt:if(e.length)return function(e,t){return e.map(t).join("")}(n=e.props,function(t){switch(nn(t,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":xn(vn(e,{props:[rn(t,/:(read-\w+)/,":-moz-$1")]})),xn(vn(e,{props:[t]})),en(e,{props:dn(n,r)});break;case"::placeholder":xn(vn(e,{props:[rn(t,/:(plac\w+)/,":"+Qt+"input-$1")]})),xn(vn(e,{props:[rn(t,/:(plac\w+)/,":-moz-$1")]})),xn(vn(e,{props:[rn(t,/:(plac\w+)/,Vt+"input-$1")]})),xn(vn(e,{props:[t]})),en(e,{props:dn(n,r)})}return""})}}function An(e){return Nn(Mn("",null,null,null,[""],e=Cn(e),0,[0],e))}function Mn(e,t,n,r,a,o,i,l,s){for(var u=0,c=0,d=i,f=0,p=0,h=0,m=1,g=1,y=1,b=0,v="",x=a,w=o,k=r,S=v;g;)switch(h=b,b=kn()){case 40:if(108!=h&&58==on(S,d-1)){-1!=an(S+=rn(zn(b),"&","&\f"),"&\f",Jt(u?l[u-1]:0))&&(y=-1);break}case 34:case 39:case 91:S+=zn(b);break;case 9:case 10:case 13:case 32:S+=Pn(h);break;case 92:S+=On(_n()-1,7);continue;case 47:switch(Sn()){case 42:case 47:cn(Hn($n(kn(),_n()),t,n,s),s),5!=Tn(h||1)&&5!=Tn(Sn()||1)||!sn(S)||" "===ln(S,-1,void 0)||(S+=" ");break;default:S+="/"}break;case 123*m:l[u++]=sn(S)*y;case 125*m:case 59:case 0:switch(b){case 0:case 125:g=0;case 59+c:-1==y&&(S=rn(S,/\f/g,"")),p>0&&(sn(S)-d||0===m&&47===h)&&cn(p>32?Bn(S+";",r,n,d-1,s):Bn(rn(S," ","")+";",r,n,d-2,s),s);break;case 59:S+=";";default:if(cn(k=Un(S,t,n,u,c,a,l,v,x=[],w=[],d,o),o),123===b)if(0===c)Mn(S,t,k,k,x,o,d,l,w);else{switch(f){case 99:if(110===on(S,3))break;case 108:if(97===on(S,2))break;default:c=0;case 100:case 109:case 115:}c?Mn(e,k,k,r&&cn(Un(e,k,k,0,0,a,l,v,a,x=[],d,w),w),a,w,d,l,r?x:w):Mn(S,k,k,k,[""],w,0,l,w)}}u=c=p=0,m=y=1,v=S="",d=i;break;case 58:d=1+sn(S),p=h;default:if(m<1)if(123==b)--m;else if(125==b&&0==m++&&125==wn())continue;switch(S+=Zt(b),b*m){case 38:y=c>0?1:(S+="\f",-1);break;case 44:l[u++]=(sn(S)-1)*y,y=1;break;case 64:45===Sn()&&(S+=zn(kn())),f=Sn(),c=d=sn(v=S+=Ln(_n())),b++;break;case 45:45===h&&2==sn(S)&&(m=0)}}return o}function Un(e,t,n,r,a,o,i,l,s,u,c,d){for(var f=a-1,p=0===a?o:[""],h=un(p),m=0,g=0,y=0;m<r;++m)for(var b=0,v=ln(e,f+1,f=Jt(g=i[m])),x=e;b<h;++b)(x=tn(g>0?p[b]+" "+v:rn(v,/&\f/g,p[b])))&&(s[y++]=x);return bn(e,t,n,0===a?Yt:l,s,u,c,d)}function Hn(e,t,n,r){return bn(e,t,n,Xt,Zt(gn),ln(e,2,-2),0,r)}function Bn(e,t,n,r,a){return bn(e,t,n,Gt,ln(e,0,r),ln(e,r+1,-1),r,a)}function Wn(e,...t){return new Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(", ")}`:""}`)}var Vn,qn;const Qn="data-styled",Xn="active",Yn="data-styled-version",Gn="6.7.0",Kn="/*!sc*/\n",Jn="undefined"!=typeof window&&"undefined"!=typeof document;if(!s().createContext)throw Wn(19);function Zn(e){if("undefined"!=typeof process&&void 0!=={NODE_ENV:"production",PUBLIC_URL:"/invest-iq",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0}){const t={NODE_ENV:"production",PUBLIC_URL:"/invest-iq",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0}[e];if(void 0!==t&&""!==t)return"false"!==t}}const er=Boolean("boolean"==typeof SC_DISABLE_SPEEDY?SC_DISABLE_SPEEDY:null!==(qn=null!==(Vn=Zn("REACT_APP_SC_DISABLE_SPEEDY"))&&void 0!==Vn?Vn:Zn("SC_DISABLE_SPEEDY"))&&void 0!==qn?qn:"undefined"!=typeof process&&void 0!=={NODE_ENV:"production",PUBLIC_URL:"/invest-iq",WDS_SOCKET_HOST:void 0,WDS_SOCKET_PATH:void 0,WDS_SOCKET_PORT:void 0,FAST_REFRESH:!0}&&!1),tr="sc-keyframes-";let nr=new Map,rr=new Map,ar=1;const or=e=>{if(nr.has(e))return nr.get(e);for(;rr.has(ar);)ar++;const t=ar++;return nr.set(e,t),rr.set(t,e),t},ir=e=>rr.get(e),lr=(e,t)=>{ar=t+1,nr.set(e,t),rr.set(t,e)},sr=(new Set,Object.freeze([])),ur=Object.freeze({});function cr(e,t,n=ur){return e.theme!==n.theme&&e.theme||t||n.theme}const dr=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,fr=/(^-|-$)/g;function pr(e){return e.replace(dr,"-").replace(fr,"")}const hr=/(a)(d)/gi,mr=e=>String.fromCharCode(e+(e>25?39:97));function gr(e){let t,n="";for(t=Math.abs(e);t>52;t=t/52|0)n=mr(t%52)+n;return(mr(t%52)+n).replace(hr,"$1-$2")}const yr=5381,br=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},vr=e=>br(yr,e);function xr(e){return gr(vr(e)>>>0)}function wr(e){return e.displayName||e.name||"Component"}function kr(e){return"string"==typeof e&&!0}function Sr(e){return kr(e)?`styled.${e}`:`Styled(${wr(e)})`}const _r=Symbol.for("react.memo"),Er=Symbol.for("react.forward_ref"),Tr={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},Cr={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},Nr={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},zr={[Er]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[_r]:Nr};function Pr(e){return("type"in(t=e)&&t.type.$$typeof)===_r?Nr:"$$typeof"in e?zr[e.$$typeof]:Tr;var t}const Or=Object.defineProperty,Rr=Object.getOwnPropertyNames,$r=Object.getOwnPropertySymbols,Lr=Object.getOwnPropertyDescriptor,jr=Object.getPrototypeOf,Ir=Object.prototype;function Dr(e,t,n){if("string"!=typeof t){const r=jr(t);r&&r!==Ir&&Dr(e,r,n);const a=Rr(t).concat($r(t)),o=Pr(e),i=Pr(t);for(let l=0;l<a.length;++l){const r=a[l];if(!(r in Cr||n&&n[r]||i&&r in i||o&&r in o)){const n=Lr(t,r);try{Or(e,r,n)}catch(e){}}}}return e}function Fr(e){return"function"==typeof e}const Ar=Symbol.for("react.forward_ref");function Mr(e){const t=e.styledComponentId;return"string"==typeof t&&t.length>0}function Ur(e,t){return e&&t?e+" "+t:e||t||""}function Hr(e,t){return e.join(t||"")}function Br(e){return null!==e&&"object"==typeof e&&e.constructor.name===Object.name&&!("props"in e&&e.$$typeof)}function Wr(e,t,n=!1){if(!n&&!Br(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let r=0;r<t.length;r++)e[r]=Wr(e[r],t[r]);else if(Br(t))for(const r in t)e[r]=Wr(e[r],t[r]);return e}function Vr(e,t){Object.defineProperty(e,"toString",{value:t})}const qr=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){const t=this.groupSizes,n=t.length;let r=n;for(;e>=r;)if(r<<=1,r<0)throw Wn(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let a=0,o=t.length;a<o;a++)this.tag.insertRule(n,t[a])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){const t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t="";if(e>=this.length||0===this.groupSizes[e])return t;const n=this.groupSizes[e],r=this.indexOfGroup(e),a=r+n;for(let o=r;o<a;o++)t+=this.tag.getRule(o)+Kn;return t}},Qr=`style[${Qn}][${Yn}="${Gn}"]`,Xr=new RegExp(`^${Qn}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`);const Yr=e=>"undefined"!=typeof ShadowRoot&&e instanceof ShadowRoot||"host"in e&&11===e.nodeType,Gr=e=>{if(!e)return document;if(Yr(e))return e;if("getRootNode"in e){const t=e.getRootNode();if(Yr(t))return t}return document},Kr=(e,t,n)=>{const r=n.split(",");let a;for(let o=0,i=r.length;o<i;o++)(a=r[o])&&e.registerName(t,a)},Jr=(e,t)=>{var n;const r=(null!==(n=t.textContent)&&void 0!==n?n:"").split(Kn),a=[];for(let o=0,i=r.length;o<i;o++){const t=r[o].trim();if(!t)continue;const n=t.match(Xr);if(n){const t=0|parseInt(n[1],10),r=n[2];0!==t&&(lr(r,t),Kr(e,r,n[3]),e.getTag().insertRules(t,a)),a.length=0}else a.push(t)}},Zr=e=>{const t=Gr(e.options.target),n=t.querySelectorAll(Qr);for(let r=0,a=n.length;r<a;r++){const t=n[r];t&&t.getAttribute(Qn)!==Xn&&(Jr(e,t),t.parentNode&&t.parentNode.removeChild(t))}};let ea=!1;function ta(){if(!1!==ea)return ea;if("undefined"!=typeof document){const e=document.head.querySelector('meta[property="csp-nonce"]');if(e)return ea=e.nonce||e.getAttribute("content")||void 0;const t=document.head.querySelector('meta[name="sc-nonce"]');if(t)return ea=t.getAttribute("content")||void 0}return ea=n.nc}const na=(e,t)=>{if("undefined"==typeof document)throw Wn(20);const n=document.head,r=e||n,a=document.createElement("style"),o=(e=>{const t=Array.from(e.querySelectorAll(`style[${Qn}]`));return t[t.length-1]})(r),i=void 0!==o?o.nextSibling:null;a.setAttribute(Qn,Xn),a.setAttribute(Yn,Gn);const l=t||ta();return l&&a.setAttribute("nonce",l),r.insertBefore(a,i),a},ra=class{constructor(e,t){this.element=na(e,t),this.element.appendChild(document.createTextNode("")),this.sheet=(e=>{var t;if(e.sheet)return e.sheet;const n=null!==(t=e.getRootNode().styleSheets)&&void 0!==t?t:document.styleSheets;for(let r=0,a=n.length;r<a;r++){const t=n[r];if(t.ownerNode===e)return t}throw Wn(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch(e){return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){const t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:""}},aa=class{constructor(e,t){this.element=na(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){const n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:""}};let oa=Jn;const ia={isServer:!Jn,useCSSOMInjection:!er};class la{static registerId(e){return or(e)}constructor(e=ur,t={},n){this.options=Object.assign(Object.assign({},ia),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&Jn&&oa&&(oa=!1,Zr(this)),Vr(this,()=>(e=>{const t=e.getTag(),{length:n}=t;let r="";for(let a=0;a<n;a++){const n=ir(a);if(void 0===n)continue;const o=e.names.get(n);if(void 0===o||!o.size)continue;const i=t.getGroup(a);if(0===i.length)continue;const l=Qn+".g"+a+'[id="'+n+'"]';let s="";for(const e of o)e.length>0&&(s+=e+",");r+=i+l+'{content:"'+s+'"}'+Kn}return r})(this))}rehydrate(){!this.server&&Jn&&Zr(this)}reconstructWithOptions(e,t=!0){const n=new la(Object.assign(Object.assign({},this.options),e),this.gs,t&&this.names||void 0);return n.keyframeIds=new Set(this.keyframeIds),!this.server&&Jn&&e.target!==this.options.target&&Gr(this.options.target)!==Gr(e.target)&&Zr(n),n}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||(this.tag=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new ra(t,n):new aa(t,n))(this.options),new qr(e)));var e}hasNameForId(e,t){var n,r;return null!==(r=null===(n=this.names.get(e))||void 0===n?void 0:n.has(t))&&void 0!==r&&r}registerName(e,t){or(e),e.startsWith(tr)&&this.keyframeIds.add(e);const n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(or(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(or(e)),this.clearNames(e)}clearTag(){this.tag=void 0}}const sa=new WeakSet,ua=new Set("WebkitLineClamp animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth columnCount columns fillOpacity flex flexGrow flexShrink floodOpacity fontSizeAdjust fontWeight gridColumn gridColumnEnd gridColumnSpan gridColumnStart gridRow gridRowEnd gridRowSpan gridRowStart hyphenateLimitChars initialLetter lineHeight maskBorderOutset maskBorderSlice maskBorderWidth mathDepth opacity order orphans scale shapeImageThreshold stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth tabSize widows zIndex zoom".split(" "));function ca(e,t){return null==t||"boolean"==typeof t||""===t?"":"number"!=typeof t||0===t||ua.has(e)||e.startsWith("--")?String(t).trim():t+"px"}const da=47;function fa(e){if(45===e.charCodeAt(0)&&45===e.charCodeAt(1))return e;let t="";for(let n=0;n<e.length;n++){const r=e.charCodeAt(n);t+=r>=65&&r<=90?"-"+String.fromCharCode(r+32):e[n]}return t.startsWith("ms-")?"-"+t:t}const pa=Symbol.for("sc-keyframes");function ha(e){return Fr(e)&&!(e.prototype&&e.prototype.isReactComponent)}const ma=e=>null==e||!1===e||""===e,ga=Symbol.for("react.client.reference");function ya(e){return e.$$typeof===ga}function ba(e,t){for(const n in e){const r=e[n];e.hasOwnProperty(n)&&!ma(r)&&(Array.isArray(r)&&sa.has(r)||Fr(r)?t.push(fa(n)+":",r,";"):Br(r)?(t.push(n+" {"),ba(r,t),t.push("}")):t.push(fa(n)+": "+ca(n,r)+";"))}}function va(e,t,n,r,a=[]){if(ma(e))return a;if("string"==typeof e)return a.push(e),a;if("function"==typeof e){if(ya(e))return a;if(Mr(e))return a.push(`.${e.styledComponentId}`),a;if(ha(e)&&t){return va(e(t),t,n,r,a)}return a.push(e),a}if(Array.isArray(e)){for(let o=0;o<e.length;o++)va(e[o],t,n,r,a);return a}if("object"==typeof e){if(ya(e))return a;if(Mr(e))return a.push(`.${e.styledComponentId}`),a;if(function(e){return"object"==typeof e&&null!==e&&pa in e}(e))return n?(e.inject(n,r),a.push(e.getName(r))):a.push(e),a;if(Br(e))return e.toString!==Object.prototype.toString?(a.push(e.toString()),a):(ba(e,a),a)}return a.push(e.toString()),a}const xa=vr(Gn);class wa{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=br(xa,t),this.baseStyle=n,la.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):"";{let a="";for(let r=0;r<this.rules.length;r++){const o=this.rules[r];if("string"==typeof o)a+=o;else if(o)if(ha(o)){const r=o(e);"string"==typeof r?a+=r:null!=r&&!1!==r&&(a+=Hr(va(r,e,t,n)))}else a+=Hr(va(o,e,t,n))}if(a){this.dynamicNameCache||(this.dynamicNameCache=new Map);const e=n.hash?n.hash+a:a;let o=this.dynamicNameCache.get(e);if(!o){if(o=gr(br(br(this.baseHash,n.hash),a)>>>0),this.dynamicNameCache.size>=200){const e=this.dynamicNameCache.keys().next().value;void 0!==e&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,o)}if(!t.hasNameForId(this.componentId,o)){const e=n(a,"."+o,void 0,this.componentId);t.insertRules(this.componentId,o,e)}r=Ur(r,o)}}return r}}const ka=/&/g;function Sa(e,t){let n=0;for(;--t>=0&&92===e.charCodeAt(t);)n++;return!(1&~n)}function _a(e){const t=e.length;let n="",r=0,a=0,o=0,i=!1,l=!1;for(let s=0;s<t;s++){const u=e.charCodeAt(s);if(0!==o||i||u!==da||42!==e.charCodeAt(s+1))if(i)42===u&&e.charCodeAt(s+1)===da&&(i=!1,s++);else if(34!==u&&39!==u||Sa(e,s)){if(0===o)if(123===u)a++;else if(125===u){if(a--,a<0){l=!0;let n=s+1;for(;n<t;){const t=e.charCodeAt(n);if(59===t||10===t)break;n++}n<t&&59===e.charCodeAt(n)&&n++,a=0,s=n-1,r=n;continue}0===a&&(n+=e.substring(r,s+1),r=s+1)}else 59===u&&0===a&&(n+=e.substring(r,s+1),r=s+1)}else 0===o?o=u:o===u&&(o=0);else i=!0,s++}return l||0!==a||0!==o?(r<t&&0===a&&0===o&&(n+=e.substring(r)),n):e}function Ea(e,t){const n=t+" ",r=","+n;for(let a=0;a<e.length;a++){const o=e[a];if("rule"===o.type){o.value=(n+o.value).replaceAll(",",r);const e=o.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];o.props=t}Array.isArray(o.children)&&"@keyframes"!==o.type&&Ea(o.children,t)}return e}function Ta({options:e=ur,plugins:t=sr}=ur){let n,r,a;const o=(e,t,a)=>a.startsWith(r)&&a.endsWith(r)&&a.replaceAll(r,"").length>0?`.${n}`:e,i=t.slice();i.push(e=>{e.type===Yt&&e.value.includes("&")&&(a||(a=new RegExp(`\\${r}\\b`,"g")),e.props[0]=e.props[0].replace(ka,r).replace(a,o))}),e.prefix&&i.push(Fn),i.push(In);let l=[];const s=function(e){var t=un(e);return function(n,r,a,o){for(var i="",l=0;l<t;l++)i+=e[l](n,r,a,o)||"";return i}}(i.concat((d=e=>l.push(e),function(e){e.root||(e=e.return)&&d(e)}))),u=(t,o="",i="",u="&")=>{n=u,r=o,a=void 0;const c=function(e){const t=-1!==e.indexOf("//"),n=-1!==e.indexOf("}");if(!t&&!n)return e;if(!t)return _a(e);const r=e.length;let a="",o=0,i=0,l=0,s=0,u=0,c=!1;for(;i<r;){const t=e.charCodeAt(i);if(34!==t&&39!==t||Sa(e,i))if(0===l)if(t===da&&i+1<r&&42===e.charCodeAt(i+1)){for(i+=2;i+1<r&&(42!==e.charCodeAt(i)||e.charCodeAt(i+1)!==da);)i++;i+=2}else if(40!==t)if(41!==t)if(s>0)i++;else if(42===t&&i+1<r&&e.charCodeAt(i+1)===da)a+=e.substring(o,i),i+=2,o=i,c=!0;else if(t===da&&i+1<r&&e.charCodeAt(i+1)===da){for(a+=e.substring(o,i);i<r&&10!==e.charCodeAt(i);)i++;o=i,c=!0}else 123===t?u++:125===t&&u--,i++;else s>0&&s--,i++;else s++,i++;else i++;else 0===l?l=t:l===t&&(l=0),i++}return c?(o<r&&(a+=e.substring(o)),0===u?a:_a(a)):0===u?e:_a(e)}(t);let d=An(i||o?i+" "+o+" { "+c+" }":c);return e.namespace&&(d=Ea(d,e.namespace)),l=[],jn(d,s),l},c=e;var d;let f=yr;for(let p=0;p<t.length;p++){if(!t[p].name)throw Wn(15);f=br(f,t[p].name)}return(null==c?void 0:c.namespace)&&(f=br(f,c.namespace)),(null==c?void 0:c.prefix)&&(f=br(f,"p")),u.hash=f!==yr?f.toString():"",u}const Ca=new la,Na=Ta();const za=s().createContext({shouldForwardProp:void 0,styleSheet:Ca,stylis:Na,stylisPlugins:void 0});za.Consumer;function Pa(){return s().useContext(za)}const Oa=s().createContext(void 0);Oa.Consumer;const Ra={};function $a(e,t){const n="string"!=typeof e?"sc":pr(e);Ra[n]=(Ra[n]||0)+1;const r=n+"-"+xr(Gn+n+Ra[n]);return t?t+"-"+r:r}function La(e,t,n){const r=null!=(f=e)&&("object"==typeof f||"function"==typeof f)&&f.$$typeof===Ar&&(Mr(f)||!0===f.styledComponentId),a=e,o=!kr(e),{attrs:i=sr,componentId:l=$a(t.displayName,t.parentComponentId),displayName:u=Sr(e)}=t,c=t.displayName&&t.componentId?pr(t.displayName)+"-"+t.componentId:t.componentId||l,d=r&&a.attrs?a.attrs.concat(i).filter(Boolean):i;var f;let{shouldForwardProp:p}=t;if(r&&a.shouldForwardProp){const e=a.shouldForwardProp;if(t.shouldForwardProp){const n=t.shouldForwardProp;p=(t,r)=>e(t,r)&&n(t,r)}else p=e}const h=new wa(n,c,r?a.componentStyle:void 0);function m(e,t){return function(e,t,n){const{attrs:r,componentStyle:a,defaultProps:o,foldedComponentIds:i,styledComponentId:l,target:u}=e,c=s().useContext(Oa),d=Pa(),f=e.shouldForwardProp||d.shouldForwardProp,p=cr(t,c,o)||ur,[h,m]=function(e,t,n){const r=Object.assign(Object.assign({},t),{className:void 0,theme:n});let a=null;const o=e.length>1;for(let i=0;i<e.length;i++){const t=e[i],n=Fr(t)?t(o?Object.assign({},r):r):t;for(const e in n)"className"===e?r.className=Ur(r.className,n[e]):"style"===e?r.style=Object.assign(Object.assign({},r.style),n[e]):void 0===n[e]?e in r&&(void 0!==r[e]&&(a||(a=[])).push(e),r[e]=void 0):r[e]=n[e]}return"className"in t&&"string"==typeof t.className&&(r.className=Ur(r.className,t.className)),[r,a]}(r,t,p),g=a.generateAndInjectStyles(h,d.styleSheet,d.stylis),y=h.as||u,b=kr(y),v=function(e,t,n,r,a,o){const i={};for(const l in e)"$"===l[0]||"as"===l||"theme"===l&&e.theme===n||("forwardedAs"===l?void 0!==e.forwardedAs&&(i.as=e.forwardedAs):void 0===e[l]?"className"===l||a||null!==o&&-1!==o.indexOf(l)||r&&!r(l,t)||(i[l]=void 0):r&&!r(l,t)||(i[l]=e[l]));return i}(h,y,p,f,b,m);let x=Ur(i,l);return g&&(x+=" "+g),h.className&&(x+=" "+h.className),v[b&&y.includes("-")?"class":"className"]=x,n&&(v.ref=n),(0,s().createElement)(y,v)}(g,e,t)}m.displayName=u;let g=s().forwardRef(m);return g.attrs=d,g.componentStyle=h,g.displayName=u,g.shouldForwardProp=p,g.foldedComponentIds=r?Ur(a.foldedComponentIds,a.styledComponentId):"",g.styledComponentId=c,g.target=r?a.target:e,Object.defineProperty(g,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(const n of t)Wr(e,n,!0);return e}({},a.defaultProps,e):e}}),Vr(g,()=>`.${g.styledComponentId}`),o&&Dr(g,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),g}var ja=new Set(["a","abbr","address","area","article","aside","audio","b","bdi","bdo","blockquote","body","button","br","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","label","legend","li","main","map","mark","menu","meter","nav","object","ol","optgroup","option","output","p","picture","pre","progress","q","rp","rt","ruby","s","samp","search","section","select","slot","small","span","strong","sub","summary","sup","table","tbody","td","template","textarea","tfoot","th","thead","time","tr","u","ul","var","video","wbr","circle","clipPath","defs","ellipse","feBlend","feColorMatrix","feComponentTransfer","feComposite","feConvolveMatrix","feDiffuseLighting","feDisplacementMap","feDistantLight","feDropShadow","feFlood","feFuncA","feFuncB","feFuncG","feFuncR","feGaussianBlur","feImage","feMerge","feMergeNode","feMorphology","feOffset","fePointLight","feSpecularLighting","feSpotLight","feTile","feTurbulence","filter","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","switch","symbol","text","textPath","tspan","use"]);function Ia(e,t){const n=[e[0]];for(let r=0,a=t.length;r<a;r+=1)n.push(t[r],e[r+1]);return n}const Da=e=>(sa.add(e),e);function Fa(e,...t){if(Fr(e)||Br(e))return Da(va(Ia(sr,[e,...t])));const n=e;return 0===t.length&&1===n.length&&"string"==typeof n[0]?va(n):Da(va(Ia(n,t)))}function Aa(e,t,n=ur){if(!t)throw Wn(1,t);const r=(r,...a)=>e(t,n,Fa(r,...a));return r.attrs=r=>Aa(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>Aa(e,t,Object.assign(Object.assign({},n),r)),r}const Ma=e=>Aa(La,e),Ua=Ma;ja.forEach(e=>{Ua[e]=Ma(e)});new WeakMap;const Ha=Ua.header`
  width: 100%;
  height: 56px;
  background-color: #ffffff;
  position: relative;
`,Ba=Ua.img`
  position: absolute;
  width: 39px;
  height: 31px;
  left: 26px;
  top: 12px;
  object-fit: contain;

  @media (min-width: 320px) and (max-width: 480px) {
    left: 15px;
  }
`,Wa=Ua.span`
  position: absolute;
  left: 48px;
  top: 21px;

  font-family: "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 800;
  letter-spacing: 0.8px;
  line-height: 1;
  color: #000000;

  @media (min-width: 320px) and (max-width: 480px) {
    left: 37px;
  }
`,Va=Ua.div`
  position: absolute;
  right: clamp(15px, 3vw, 44px);
  top: 0;
  height: 56px;

  display: flex;
  align-items: center;

  @media (min-width: 320px) and (max-width: 480px) {
    right: 15px;
  }
`,qa=Ua.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;

  display: flex;
  align-items: center;
  justify-content: center;

  background-color: #f5f6fa;
  color: #52555f;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
`,Qa=Ua.span`
  width: 64px;
  height: 14px;
  margin-left: 10px;

  display: flex;
  align-items: center;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 100%;
  color: #52555f;

  @media (min-width: 320px) and (max-width: 480px) {
    display: none;
  }
`,Xa=Ua.div`
  width: 1px;
  height: 36px;
  margin-left: 20px;

  background-color: #e0e5eb;

  @media (min-width: 320px) and (max-width: 480px) {
    display: none;
  }
`,Ya=Ua.button`
  width: 66px;
  height: 14px;
  margin-left: 19px;
  padding: 0;

  display: flex;
  align-items: center;

  border: none;
  background: transparent;
  cursor: pointer;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 100%;
  color: #52555f;
  text-decoration: underline;

  @media (max-width: 480px) {
    width: 20px;
    height: 20px;
    margin-left: 15px;
    justify-content: center;

    span {
      display: none;
    }
  }
`,Ga=Ua.img`
  display: none;
  width: 20px;
  height: 20px;
  object-fit: contain;

  display: none;

  @media (max-width: 480px) {
    display: block;
  }
`,Ka=Ua.div`
  position: fixed;
  inset: 0;
  z-index: 1000;

  display: flex;
  align-items: center;
  justify-content: center;

  background: rgba(0, 0, 0, 0.35);
`,Ja=Ua.div`
  position: relative;

  width: 380px;
  height: 194px;
  box-sizing: border-box;

  border-radius: 30px;
  background-color: #ffffff;

  box-shadow: 10px 10px 30px 0px #52555f66;

  @media (min-width: 320px) and (max-width: 480px) {
    width: calc(100% - 40px);
    max-width: 380px;
  }
`,Za=Ua.button`
  position: absolute;
  top: 34px;
  right: 20px;

  width: 16px;
  height: 16px;
  padding: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  border: none;
  background: transparent;

  font-family: "Roboto", sans-serif;
  font-size: 24px;
  font-weight: 400;
  line-height: 1;
  color: #52555f;

  cursor: pointer;
`,eo=Ua.h2`
  position: absolute;

  width: 281px;
  height: 20px;
  top: 55px;
  left: 50%;
  transform: translateX(-50%);

  margin: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 500;
  line-height: 100%;
  letter-spacing: 2%;
  color: #52555f;

  @media (min-width: 320px) and (max-width: 480px) {
    max-width: calc(100% - 50px);
    white-space: nowrap;
  }
`,to=Ua.div`
  position: absolute;

  top: 90px;
  left: 50%;
  transform: translateX(-50%);

  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;

  @media (min-width: 320px) and (max-width: 480px) {
    gap: 10px;
  }
`,no=Ua.button`
  width: 125px;
  height: 44px;
  padding: 0;

  border: none;
  border-radius: 16px;
  background-color: #ff751d;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;

  cursor: pointer;

  @media (min-width: 320px) and (max-width: 480px) {
    width: 115px;
  }
`,ro=Ua.button`
  width: 125px;
  height: 44px;
  padding: 0;

  border: 2px solid #f5f6fb;
  border-radius: 16px;
  background-color: #ffffff;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #52555f;

  cursor: pointer;

  @media (min-width: 320px) and (max-width: 480px) {
    width: 115px;
  }
`;const ao=n.p+"static/media/logo.e847d3f9b491f3bdef10009a95ba5ed7.svg";const oo=n.p+"static/media/logout.6d6588ab9af89cd01716c2cc211a1948.svg";c();const io=(0,s().createContext)(),lo=({children:e})=>{const[t,n]=(0,s().useState)(()=>{const e=localStorage.getItem("currentUser");return e?JSON.parse(e):null});return(0,l().jsx)(io.Provider,{value:{user:t,register:(e,t,r)=>{const a=JSON.parse(localStorage.getItem("users"))||[],o=a.find(e=>e.email===t);if(o)throw new Error("\u043a\u043e\u0440\u0438\u0441\u0442\u0443\u0432\u0430\u0447 \u0456\u0437 \u0442\u0430\u043a\u043e\u044e \u043f\u043e\u0448\u0442\u043e\u044e \u0432\u0436\u0435 \u0456\u0441\u043d\u0443\u0454");const i={id:Date.now(),name:e,email:t,password:r};a.push(i),localStorage.setItem("users",JSON.stringify(a));const l={id:i.id,name:i.name,email:i.email};n(l),localStorage.setItem("currentUser",JSON.stringify(l))},login:(e,t)=>{const r=(JSON.parse(localStorage.getItem("users"))||[]).find(n=>n.email===e&&n.password===t);if(!r)throw new Error("\u043d\u0435\u043f\u0440\u0430\u0432\u0438\u043b\u044c\u043d\u0430 \u0435\u043b\u0435\u043a\u0442\u0440\u043e\u043d\u043d\u0430 \u043f\u043e\u0448\u0442\u0430 \u0430\u0431\u043e \u043f\u0430\u0440\u043e\u043b\u044c");const a={id:r.id,name:r.name,email:r.email};n(a),localStorage.setItem("currentUser",JSON.stringify(a))},logout:()=>{n(null),localStorage.removeItem("currentUser")}},children:e})},so=()=>(0,s().useContext)(io);function uo(e){var t,n,r="";if("string"==typeof e||"number"==typeof e)r+=e;else if("object"==typeof e)if(Array.isArray(e)){var a=e.length;for(t=0;t<a;t++)e[t]&&(n=uo(e[t]))&&(r&&(r+=" "),r+=n)}else for(n in e)e[n]&&(r&&(r+=" "),r+=n);return r}const co=function(){for(var e,t,n=0,r="",a=arguments.length;n<a;n++)(e=arguments[n])&&(t=uo(e))&&(r&&(r+=" "),r+=t);return r},fo=e=>"number"==typeof e&&!isNaN(e),po=e=>"string"==typeof e,ho=e=>"function"==typeof e,mo=e=>po(e)||ho(e)?e:null,go=(e,t)=>!1===e||fo(e)&&e>0?e:t,yo=e=>(0,s().isValidElement)(e)||po(e)||ho(e)||fo(e);function bo({enter:e,exit:t,appendPosition:n=!1,collapse:r=!0,collapseDuration:a=300}){return function({children:o,position:i,preventExitTransition:l,done:u,nodeRef:c,isIn:d,playToast:f}){let p=n?`${e}--${i}`:e,h=n?`${t}--${i}`:t,m=(0,s().useRef)(0);return(0,s().useLayoutEffect)(()=>{let e=c.current,t=p.split(" "),n=r=>{r.target===c.current&&(f(),e.removeEventListener("animationend",n),e.removeEventListener("animationcancel",n),0===m.current&&"animationcancel"!==r.type&&e.classList.remove(...t))};e.classList.add(...t),e.addEventListener("animationend",n),e.addEventListener("animationcancel",n)},[]),(0,s().useEffect)(()=>{let e=c.current,t=()=>{e.removeEventListener("animationend",t),r?function(e,t,n=300){let{scrollHeight:r,style:a}=e;requestAnimationFrame(()=>{a.minHeight="initial",a.height=r+"px",a.transition=`all ${n}ms`,requestAnimationFrame(()=>{a.height="0",a.padding="0",a.margin="0",setTimeout(t,n)})})}(e,u,a):u()};d||(l?t():(m.current=1,e.className+=` ${h}`,e.addEventListener("animationend",t)))},[d]),s().createElement(s().Fragment,null,o)}}function vo(e,t){return{content:xo(e.content,e.props),containerId:e.props.containerId,id:e.props.toastId,theme:e.props.theme,type:e.props.type,data:e.props.data||{},isLoading:e.props.isLoading,icon:e.props.icon,reason:e.removalReason,status:t}}function xo(e,t,n=!1){return(0,s().isValidElement)(e)&&!po(e.type)?(0,s().cloneElement)(e,{closeToast:t.closeToast,toastProps:t,data:t.data,isPaused:n}):ho(e)?e({closeToast:t.closeToast,toastProps:t,data:t.data,isPaused:n}):e}function wo({delay:e,isRunning:t,closeToast:n,type:r="default",hide:a,className:o,controlledProgress:i,progress:l,rtl:u,isIn:c,theme:d}){let f=a||i&&0===l,p={animationDuration:`${e}ms`,animationPlayState:t?"running":"paused"};i&&(p.transform=`scaleX(${l})`);let h=co("Toastify__progress-bar",i?"Toastify__progress-bar--controlled":"Toastify__progress-bar--animated",`Toastify__progress-bar-theme--${d}`,`Toastify__progress-bar--${r}`,{"Toastify__progress-bar--rtl":u}),m=ho(o)?o({rtl:u,type:r,defaultClassName:h}):co(h,o),g={[i&&l>=1?"onTransitionEnd":"onAnimationEnd"]:i&&l<1?null:()=>{c&&n()}};return s().createElement("div",{className:"Toastify__progress-bar--wrp","data-hidden":f},s().createElement("div",{className:`Toastify__progress-bar--bg Toastify__progress-bar-theme--${d} Toastify__progress-bar--${r}`}),s().createElement("div",{role:"progressbar","aria-hidden":f?"true":"false","aria-label":"notification timer","aria-valuenow":i?Math.round(100*l):void 0,"aria-valuemin":0,"aria-valuemax":100,className:m,style:p,...g}))}let ko=1;const So=()=>""+ko++;const _o=new Map;let Eo=[];const To=new Set,Co=e=>To.forEach(t=>t(e)),No=()=>_o.size>0;function zo(e,t){var n;if(t)return!(null==(n=_o.get(t))||!n.isToastActive(e));let r=!1;return _o.forEach(t=>{t.isToastActive(e)&&(r=!0)}),r}function Po(e){if(No()){if(null==e||(e=>po(e)||fo(e))(e))_o.forEach(t=>{t.removeToast(e)});else if(e&&("containerId"in e||"id"in e)){let t=_o.get(e.containerId);t?t.removeToast(e.id):_o.forEach(t=>{t.removeToast(e.id)})}}else Eo=Eo.filter(t=>null!=e&&t.options.toastId!==e)}function Oo(e,t){yo(e)&&(No()||Eo.push({content:e,options:t}),_o.forEach(n=>{n.buildToast(e,t)}))}function Ro(e,t){_o.forEach(n=>{null!=t&&null!=t&&t.containerId&&(null==t?void 0:t.containerId)!==n.id||n.toggle(e,null==t?void 0:t.id)})}function $o(e){let t=e.containerId||1;return{subscribe(n){let r=function(e,t,n){let r=1,a=0,o=[],i=[],l=t,s=new Map,u=new Set,c=()=>{i=Array.from(s.values()),u.forEach(e=>e())},d=({containerId:t,toastId:n,updateId:r})=>{let a=t?t!==e:1!==e,o=s.has(n)&&null==r;return a||o},f=e=>{var t,r;e.isActive&&(null==(t=e.props)||null==(r=t.onClose)||r.call(t,e.removalReason),e.isActive=!1,n(vo(e,"removed")))},p=e=>{if(null==e)s.forEach(f);else{let t=s.get(e);t&&f(t)}c()},h=e=>{var t,r;let{toastId:a,updateId:o}=e.props,i=null==o;e.staleId&&s.delete(e.staleId),e.isActive=!0,s.set(a,e),c(),n(vo(e,i?"added":"updated")),i&&(null==(t=(r=e.props).onOpen)||t.call(r))};return{id:e,props:l,observe:e=>(u.add(e),()=>u.delete(e)),toggle:(e,t)=>{s.forEach(n=>{var r;null!=t&&t!==n.props.toastId||null==(r=n.toggle)||r.call(n,e)})},removeToast:p,toasts:s,clearQueue:()=>{a-=o.length,o=[]},buildToast:(e,t)=>{if(d(t))return;let{toastId:n,updateId:i,data:u,staleId:f,delay:m}=t,g=null==i;g&&a++;let y={...l,style:l.toastStyle,key:r++,...Object.fromEntries(Object.entries(t).filter(([e,t])=>null!=t)),toastId:n,updateId:i,data:u,isIn:!1,className:mo(t.className||l.toastClassName),progressClassName:mo(t.progressClassName||l.progressClassName),autoClose:!t.isLoading&&go(t.autoClose,l.autoClose),closeToast(e){let t=s.get(n);t&&(t.removalReason=e,p(n))},deleteToast(){null!=s.get(n)&&(s.delete(n),a--,a<0&&(a=0),o.length>0?h(o.shift()):c())}};y.closeButton=l.closeButton,!1===t.closeButton||yo(t.closeButton)?y.closeButton=t.closeButton:!0===t.closeButton&&(y.closeButton=!yo(l.closeButton)||l.closeButton);let b={content:e,props:y,staleId:f};l.limit&&l.limit>0&&a>l.limit&&g?o.push(b):fo(m)?setTimeout(()=>{h(b)},m):h(b)},setProps(e){l=e},setToggle:(e,t)=>{let n=s.get(e);n&&(n.toggle=t)},isToastActive:e=>{var t;return null==(t=s.get(e))?void 0:t.isActive},getSnapshot:()=>i}}(t,e,Co);_o.set(t,r);let a=r.observe(n);return Eo.forEach(e=>Oo(e.content,e.options)),Eo=[],()=>{a(),_o.delete(t)}},setProps(e){var n;null==(n=_o.get(t))||n.setProps(e)},getSnapshot(){var e;return null==(e=_o.get(t))?void 0:e.getSnapshot()}}}function Lo(e){return e&&(po(e.toastId)||fo(e.toastId))?e.toastId:So()}function jo(e,t){return Oo(e,t),t.toastId}function Io(e,t){return{...t,type:t&&t.type||e,toastId:Lo(t)}}function Do(e){return(t,n)=>jo(t,Io(e,n))}function Fo(e,t){return jo(e,Io("default",t))}function Ao(e){let[t,n]=(0,s().useState)(!1),[r,a]=(0,s().useState)(!1),o=(0,s().useRef)(null),i=(0,s().useRef)({start:0,delta:0,removalDistance:0,canCloseOnClick:!0,canDrag:!1,didMove:!1}).current,{autoClose:l,pauseOnHover:u,closeToast:c,onClick:d,closeOnClick:f}=e;function p(){n(!0)}function h(){n(!1)}function m(n){let r=o.current;if(i.canDrag&&r){i.didMove=!0,t&&h(),"x"===e.draggableDirection?i.delta=n.clientX-i.start:i.delta=n.clientY-i.start,i.start!==n.clientX&&(i.canCloseOnClick=!1);let a="x"===e.draggableDirection?`${i.delta}px, var(--y)`:`0, calc(${i.delta}px + var(--y))`;r.style.transform=`translate3d(${a},0)`,r.style.opacity=""+(1-Math.abs(i.delta/i.removalDistance))}}function g(){document.removeEventListener("pointermove",m),document.removeEventListener("pointerup",g);let t=o.current;if(i.canDrag&&i.didMove&&t){if(i.canDrag=!1,Math.abs(i.delta)>i.removalDistance)return a(!0),e.closeToast(!0),void e.collapseAll();t.style.transition="transform 0.2s, opacity 0.2s",t.style.removeProperty("transform"),t.style.removeProperty("opacity")}}(function(e){var t;null==(t=_o.get(e.containerId||1))||t.setToggle(e.id,e.fn)})({id:e.toastId,containerId:e.containerId,fn:n}),(0,s().useEffect)(()=>{if(e.pauseOnFocusLoss)return document.hasFocus()||h(),window.addEventListener("focus",p),window.addEventListener("blur",h),()=>{window.removeEventListener("focus",p),window.removeEventListener("blur",h)}},[e.pauseOnFocusLoss]);let y={onPointerDown:function(t){if(!0===e.draggable||e.draggable===t.pointerType){i.didMove=!1,document.addEventListener("pointermove",m),document.addEventListener("pointerup",g);let n=o.current;i.canCloseOnClick=!0,i.canDrag=!0,n.style.transition="none","x"===e.draggableDirection?(i.start=t.clientX,i.removalDistance=n.offsetWidth*(e.draggablePercent/100)):(i.start=t.clientY,i.removalDistance=n.offsetHeight*(80===e.draggablePercent?1.5*e.draggablePercent:e.draggablePercent)/100)}},onPointerUp:function(t){let{top:n,bottom:r,left:a,right:i}=o.current.getBoundingClientRect();"mouse"===t.pointerType&&e.pauseOnHover&&t.clientX>=a&&t.clientX<=i&&t.clientY>=n&&t.clientY<=r?h():p()}};return l&&u&&(y.onMouseEnter=h,e.stacked||(y.onMouseLeave=p)),f&&(y.onClick=e=>{d&&d(e),i.canCloseOnClick&&c(!0)}),{playToast:p,pauseToast:h,isRunning:t,preventExitTransition:r,toastRef:o,eventHandlers:y}}Fo.loading=(e,t)=>jo(e,Io("default",{isLoading:!0,autoClose:!1,closeOnClick:!1,closeButton:!1,draggable:!1,...t})),Fo.promise=function(e,{pending:t,error:n,success:r},a){let o;t&&(o=po(t)?Fo.loading(t,a):Fo.loading(t.render,{...a,...t}));let i={isLoading:null,autoClose:null,closeOnClick:null,closeButton:null,draggable:null},l=(e,t,n)=>{if(null==t)return void Fo.dismiss(o);let r={type:e,...i,...a,data:n},l=po(t)?{render:t}:t;return o?Fo.update(o,{...r,...l}):Fo(l.render,{...r,...l}),n},s=ho(e)?e():e;return s.then(e=>l("success",r,e)).catch(e=>l("error",n,e)),s},Fo.success=Do("success"),Fo.info=Do("info"),Fo.error=Do("error"),Fo.warning=Do("warning"),Fo.warn=Fo.warning,Fo.dark=(e,t)=>jo(e,Io("default",{theme:"dark",...t})),Fo.dismiss=function(e){Po(e)},Fo.clearWaitingQueue=(e={})=>{_o.forEach(t=>{t.props.limit&&(!e.containerId||t.id===e.containerId)&&t.clearQueue()})},Fo.isActive=zo,Fo.update=(e,t={})=>{let n=((e,{containerId:t})=>{var n;return null==(n=_o.get(t||1))?void 0:n.toasts.get(e)})(e,t);if(n){let{props:r,content:a}=n,o={delay:100,...r,...t,toastId:t.toastId||e,updateId:So()};o.toastId!==e&&(o.staleId=e);let i=o.render||a;delete o.render,jo(i,o)}},Fo.done=e=>{Fo.update(e,{progress:1})},Fo.onChange=function(e){return To.add(e),()=>{To.delete(e)}},Fo.play=e=>Ro(!0,e),Fo.pause=e=>Ro(!1,e);const Mo=typeof window<"u"?s().useLayoutEffect:s().useEffect,Uo=({theme:e,type:t,isLoading:n,...r})=>s().createElement("svg",{viewBox:"0 0 24 24",width:"100%",height:"100%",fill:"colored"===e?"currentColor":`var(--toastify-icon-color-${t})`,...r});const Ho={info:function(e){return s().createElement(Uo,e,s().createElement("path",{d:"M12 0a12 12 0 1012 12A12.013 12.013 0 0012 0zm.25 5a1.5 1.5 0 11-1.5 1.5 1.5 1.5 0 011.5-1.5zm2.25 13.5h-4a1 1 0 010-2h.75a.25.25 0 00.25-.25v-4.5a.25.25 0 00-.25-.25h-.75a1 1 0 010-2h1a2 2 0 012 2v4.75a.25.25 0 00.25.25h.75a1 1 0 110 2z"}))},warning:function(e){return s().createElement(Uo,e,s().createElement("path",{d:"M23.32 17.191L15.438 2.184C14.728.833 13.416 0 11.996 0c-1.42 0-2.733.833-3.443 2.184L.533 17.448a4.744 4.744 0 000 4.368C1.243 23.167 2.555 24 3.975 24h16.05C22.22 24 24 22.044 24 19.632c0-.904-.251-1.746-.68-2.44zm-9.622 1.46c0 1.033-.724 1.823-1.698 1.823s-1.698-.79-1.698-1.822v-.043c0-1.028.724-1.822 1.698-1.822s1.698.79 1.698 1.822v.043zm.039-12.285l-.84 8.06c-.057.581-.408.943-.897.943-.49 0-.84-.367-.896-.942l-.84-8.065c-.057-.624.25-1.095.779-1.095h1.91c.528.005.84.476.784 1.1z"}))},success:function(e){return s().createElement(Uo,e,s().createElement("path",{d:"M12 0a12 12 0 1012 12A12.014 12.014 0 0012 0zm6.927 8.2l-6.845 9.289a1.011 1.011 0 01-1.43.188l-4.888-3.908a1 1 0 111.25-1.562l4.076 3.261 6.227-8.451a1 1 0 111.61 1.183z"}))},error:function(e){return s().createElement(Uo,e,s().createElement("path",{d:"M11.983 0a12.206 12.206 0 00-8.51 3.653A11.8 11.8 0 000 12.207 11.779 11.779 0 0011.8 24h.214A12.111 12.111 0 0024 11.791 11.766 11.766 0 0011.983 0zM10.5 16.542a1.476 1.476 0 011.449-1.53h.027a1.527 1.527 0 011.523 1.47 1.475 1.475 0 01-1.449 1.53h-.027a1.529 1.529 0 01-1.523-1.47zM11 12.5v-6a1 1 0 012 0v6a1 1 0 11-2 0z"}))},spinner:function(){return s().createElement("div",{className:"Toastify__spinner"})}};function Bo({theme:e,type:t,isLoading:n,icon:r}){let a=null,o={theme:e,type:t};return!1===r||(ho(r)?a=r({...o,isLoading:n}):(0,s().isValidElement)(r)?a=(0,s().cloneElement)(r,o):n?a=Ho.spinner():(e=>e in Ho)(t)&&(a=Ho[t](o))),a}const Wo=(e,t=!1)=>({enter:`Toastify--animate Toastify__${e}-enter`,exit:`Toastify--animate Toastify__${e}-exit`,appendPosition:t}),Vo=({children:e,isIn:t,done:n,playToast:r})=>((0,s().useLayoutEffect)(()=>{r()},[]),(0,s().useEffect)(()=>{t||n()},[t]),s().createElement(s().Fragment,null,e)),qo=bo(Wo("bounce",!0)),Qo=(bo(Wo("slide",!0)),bo(Wo("zoom")),bo(Wo("flip")),e=>{let{isRunning:t,preventExitTransition:n,toastRef:r,eventHandlers:a,playToast:o}=Ao(e),{closeButton:i,children:l,autoClose:u,onClick:c,type:d,hideProgressBar:f,closeToast:p,transition:h,position:m,className:g,style:y,progressClassName:b,updateId:v,role:x,progress:w,rtl:k,toastId:S,deleteToast:_,isIn:E,isLoading:T,closeOnClick:C,theme:N,ariaLabel:z}=e,P=co("Toastify__toast",`Toastify__toast-theme--${N}`,`Toastify__toast--${d}`,{"Toastify__toast--rtl":k},{"Toastify__toast--close-on-click":C}),O=ho(g)?g({rtl:k,position:m,type:d,defaultClassName:P}):co(P,g),R=Bo(e),$=h||Vo,L=!!w||!u,j={closeToast:p,type:d,theme:N},I=null;return!1===i||(I=ho(i)?i(j):(0,s().isValidElement)(i)?(0,s().cloneElement)(i,j):function({closeToast:e,theme:t,ariaLabel:n="close"}){return s().createElement("button",{className:`Toastify__close-button Toastify__close-button--${t}`,type:"button",onClick:t=>{t.stopPropagation(),e(!0)},"aria-label":n},s().createElement("svg",{"aria-hidden":"true",viewBox:"0 0 14 16"},s().createElement("path",{fillRule:"evenodd",d:"M7.71 8.23l3.75 3.75-1.48 1.48-3.75-3.75-3.75 3.75L1 11.98l3.75-3.75L1 4.48 2.48 3l3.75 3.75L9.98 3l1.48 1.48-3.75 3.75z"})))}(j)),s().createElement($,{isIn:E,done:_,position:m,preventExitTransition:n,nodeRef:r,playToast:o},s().createElement("div",{id:S,tabIndex:0,onClick:c,"data-in":E,className:O,...a,style:y,ref:r,...E&&{role:x,"aria-label":z}},null!=R&&s().createElement("div",{className:co("Toastify__toast-icon",{"Toastify--animate-icon Toastify__zoom-enter":!T})},R),xo(l,e,!t),I,!e.customProgressBar&&s().createElement(wo,{...v&&!L?{key:`p-${v}`}:{},rtl:k,theme:N,delay:u,isRunning:t,isIn:E,closeToast:p,hide:f,type:d,className:b,controlledProgress:L,progress:w||0})))}),Xo={position:"top-right",transition:qo,autoClose:5e3,closeButton:!0,pauseOnHover:!0,pauseOnFocusLoss:!0,draggable:"touch",draggablePercent:80,draggableDirection:"x",role:"alert",theme:"light","aria-label":"Notifications Alt+T",hotKeys:e=>e.altKey&&"KeyT"===e.code};function Yo(e){let t={...Xo,...e},n=e.stacked,[r,a]=(0,s().useState)(!0),o=(0,s().useRef)(null),{getToastToRender:i,isToastActive:l,count:u}=function(e){var t;let{subscribe:n,getSnapshot:r,setProps:a}=(0,s().useRef)($o(e)).current;a(e);let o=null==(t=(0,s().useSyncExternalStore)(n,r,r))?void 0:t.slice();return{getToastToRender:function(t){if(!o)return[];let n=new Map;return e.newestOnTop&&o.reverse(),o.forEach(e=>{let{position:t}=e.props;n.has(t)||n.set(t,[]),n.get(t).push(e)}),Array.from(n,e=>t(e[0],e[1]))},isToastActive:zo,count:null==o?void 0:o.length}}(t),{className:c,style:d,rtl:f,containerId:p,hotKeys:h}=t;function m(e){let t=co("Toastify__toast-container",`Toastify__toast-container--${e}`,{"Toastify__toast-container--rtl":f});return ho(c)?c({position:e,rtl:f,defaultClassName:t}):co(t,mo(c))}function g(){n&&(a(!0),Fo.play())}return Mo(()=>{if(n){var e;let n=o.current.querySelectorAll('[data-in="true"]'),a=null==(e=t.position)?void 0:e.includes("top"),i=0,l=0;Array.from(n).reverse().forEach((e,t)=>{let n=e;n.classList.add("Toastify__toast--stacked"),t>0&&(n.dataset.collapsed=`${r}`),n.dataset.pos||(n.dataset.pos=a?"top":"bot");let o=i*(r?.2:1)+(r?0:12*t),s=Math.max(.5,1-(r?l:0));n.style.setProperty("--y",`${a?o:-1*o}px`),n.style.setProperty("--g","12"),n.style.setProperty("--s",`${s}`),i+=n.offsetHeight,l+=.025})}},[r,u,n]),(0,s().useEffect)(()=>{function e(e){let t=o.current;var n;h(e)&&(null==t||null==(n=t.querySelector('[tabIndex="0"]'))||n.focus(),a(!1),Fo.pause());"Escape"===e.key&&(document.activeElement===t||null!=t&&t.contains(document.activeElement))&&(a(!0),Fo.play())}return document.addEventListener("keydown",e),()=>{document.removeEventListener("keydown",e)}},[h]),s().createElement("section",{ref:o,className:"Toastify",id:p,onMouseEnter:()=>{n&&(a(!1),Fo.pause())},onMouseLeave:g,"aria-live":"polite","aria-atomic":"false","aria-relevant":"additions text","aria-label":t["aria-label"]},i((e,t)=>{let r=t.length?{...d}:{...d,pointerEvents:"none"};return s().createElement("div",{tabIndex:-1,className:m(e),"data-stacked":n,style:r,key:`c-${e}`},t.map(({content:e,props:t})=>s().createElement(Qo,{...t,stacked:n,collapseAll:g,isIn:l(t.toastId,t.containerId),key:`t-${t.key}`},e)))}))}const Go=new Map;function Ko(e){return((e,t,n=!1)=>{Mo(()=>{if(!e||typeof document>"u")return;let r=document,a=Go.get(r);if(a)return void(t&&a.setAttribute("nonce",t));let o=r.createElement("style");o.textContent=e,t&&o.setAttribute("nonce",t),n?r.head.appendChild(o):r.head.prepend(o),Go.set(r,o)},[t])})(":root {\n  --toastify-color-light: #fff;\n  --toastify-color-dark: #121212;\n  --toastify-color-info: #3498db;\n  --toastify-color-success: #07bc0c;\n  --toastify-color-warning: #f1c40f;\n  --toastify-color-error: hsl(6, 78%, 57%);\n  --toastify-color-transparent: rgba(255, 255, 255, 0.7);\n\n  --toastify-icon-color-info: var(--toastify-color-info);\n  --toastify-icon-color-success: var(--toastify-color-success);\n  --toastify-icon-color-warning: var(--toastify-color-warning);\n  --toastify-icon-color-error: var(--toastify-color-error);\n\n  --toastify-container-width: fit-content;\n  --toastify-toast-width: 320px;\n  --toastify-toast-offset: 16px;\n  --toastify-toast-top: max(var(--toastify-toast-offset), env(safe-area-inset-top));\n  --toastify-toast-right: max(var(--toastify-toast-offset), env(safe-area-inset-right));\n  --toastify-toast-left: max(var(--toastify-toast-offset), env(safe-area-inset-left));\n  --toastify-toast-bottom: max(var(--toastify-toast-offset), env(safe-area-inset-bottom));\n  --toastify-toast-background: #fff;\n  --toastify-toast-padding: 14px;\n  --toastify-toast-min-height: 64px;\n  --toastify-toast-max-height: 800px;\n  --toastify-toast-bd-radius: 6px;\n  --toastify-toast-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);\n  --toastify-font-family: sans-serif;\n  --toastify-z-index: 9999;\n  --toastify-text-color-light: #757575;\n  --toastify-text-color-dark: #fff;\n\n  /* Used only for colored theme */\n  --toastify-text-color-info: #fff;\n  --toastify-text-color-success: #fff;\n  --toastify-text-color-warning: #fff;\n  --toastify-text-color-error: #fff;\n\n  --toastify-spinner-color: #616161;\n  --toastify-spinner-color-empty-area: #e0e0e0;\n  --toastify-color-progress-light: linear-gradient(to right, #4cd964, #5ac8fa, #007aff, #34aadc, #5856d6, #ff2d55);\n  --toastify-color-progress-dark: #bb86fc;\n  --toastify-color-progress-info: var(--toastify-color-info);\n  --toastify-color-progress-success: var(--toastify-color-success);\n  --toastify-color-progress-warning: var(--toastify-color-warning);\n  --toastify-color-progress-error: var(--toastify-color-error);\n  /* used to control the opacity of the progress trail */\n  --toastify-color-progress-bgo: 0.2;\n}\n\n.Toastify__toast-container {\n  z-index: var(--toastify-z-index);\n  -webkit-transform: translate3d(0, 0, var(--toastify-z-index));\n  position: fixed;\n  width: var(--toastify-container-width);\n  box-sizing: border-box;\n  color: #fff;\n  display: flex;\n  flex-direction: column;\n}\n\n.Toastify__toast-container--top-left {\n  top: var(--toastify-toast-top);\n  left: var(--toastify-toast-left);\n}\n.Toastify__toast-container--top-center {\n  top: var(--toastify-toast-top);\n  left: 50%;\n  transform: translateX(-50%);\n  align-items: center;\n}\n.Toastify__toast-container--top-right {\n  top: var(--toastify-toast-top);\n  right: var(--toastify-toast-right);\n  align-items: end;\n}\n.Toastify__toast-container--bottom-left {\n  bottom: var(--toastify-toast-bottom);\n  left: var(--toastify-toast-left);\n}\n.Toastify__toast-container--bottom-center {\n  bottom: var(--toastify-toast-bottom);\n  left: 50%;\n  transform: translateX(-50%);\n  align-items: center;\n}\n.Toastify__toast-container--bottom-right {\n  bottom: var(--toastify-toast-bottom);\n  right: var(--toastify-toast-right);\n  align-items: end;\n}\n\n.Toastify__toast {\n  --y: 0px;\n  position: relative;\n  touch-action: none;\n  width: var(--toastify-toast-width);\n  min-height: var(--toastify-toast-min-height);\n  box-sizing: border-box;\n  margin-bottom: 1rem;\n  padding: var(--toastify-toast-padding);\n  border-radius: var(--toastify-toast-bd-radius);\n  box-shadow: var(--toastify-toast-shadow);\n  max-height: var(--toastify-toast-max-height);\n  font-family: var(--toastify-font-family);\n  /* webkit only issue #791 */\n  z-index: 0;\n  /* inner swag */\n  display: flex;\n  flex: 1 auto;\n  align-items: center;\n  word-break: break-word;\n}\n\n@media only screen and (max-width: 480px) {\n  .Toastify__toast-container {\n    width: 100vw;\n    left: env(safe-area-inset-left);\n    margin: 0;\n  }\n  .Toastify__toast-container--top-left,\n  .Toastify__toast-container--top-center,\n  .Toastify__toast-container--top-right {\n    top: env(safe-area-inset-top);\n    transform: translateX(0);\n  }\n  .Toastify__toast-container--bottom-left,\n  .Toastify__toast-container--bottom-center,\n  .Toastify__toast-container--bottom-right {\n    bottom: env(safe-area-inset-bottom);\n    transform: translateX(0);\n  }\n  .Toastify__toast-container--rtl {\n    right: env(safe-area-inset-right);\n    left: initial;\n  }\n  .Toastify__toast {\n    --toastify-toast-width: 100%;\n    margin-bottom: 0;\n    border-radius: 0;\n  }\n}\n\n.Toastify__toast-container[data-stacked='true'] {\n  width: var(--toastify-toast-width);\n}\n\n@media only screen and (max-width: 480px) {\n  .Toastify__toast-container[data-stacked='true'] {\n    width: 100vw;\n  }\n}\n\n.Toastify__toast--stacked {\n  position: absolute;\n  width: 100%;\n  transform: translate3d(0, var(--y), 0) scale(var(--s));\n  transition: transform 0.3s;\n}\n\n.Toastify__toast--stacked[data-collapsed] .Toastify__toast-body,\n.Toastify__toast--stacked[data-collapsed] .Toastify__close-button {\n  transition: opacity 0.1s;\n}\n\n.Toastify__toast--stacked[data-collapsed='false'] {\n  overflow: visible;\n}\n\n.Toastify__toast--stacked[data-collapsed='true']:not(:last-child) > * {\n  opacity: 0;\n}\n\n.Toastify__toast--stacked:after {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  height: calc(var(--g) * 1px);\n  bottom: 100%;\n}\n\n.Toastify__toast--stacked[data-pos='top'] {\n  top: 0;\n}\n\n.Toastify__toast--stacked[data-pos='bot'] {\n  bottom: 0;\n}\n\n.Toastify__toast--stacked[data-pos='bot'].Toastify__toast--stacked:before {\n  transform-origin: top;\n}\n\n.Toastify__toast--stacked[data-pos='top'].Toastify__toast--stacked:before {\n  transform-origin: bottom;\n}\n\n.Toastify__toast--stacked:before {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  height: 100%;\n  transform: scaleY(3);\n  z-index: -1;\n}\n\n.Toastify__toast--rtl {\n  direction: rtl;\n}\n\n.Toastify__toast--close-on-click {\n  cursor: pointer;\n}\n\n.Toastify__toast-icon {\n  margin-inline-end: 10px;\n  width: 22px;\n  flex-shrink: 0;\n  display: flex;\n}\n\n.Toastify--animate {\n  animation-fill-mode: both;\n  animation-duration: 0.5s;\n}\n\n.Toastify--animate-icon {\n  animation-fill-mode: both;\n  animation-duration: 0.3s;\n}\n\n.Toastify__toast-theme--dark {\n  background: var(--toastify-color-dark);\n  color: var(--toastify-text-color-dark);\n}\n\n.Toastify__toast-theme--light {\n  background: var(--toastify-color-light);\n  color: var(--toastify-text-color-light);\n}\n\n.Toastify__toast-theme--auto {\n  background: var(--toastify-color-light);\n  color: var(--toastify-text-color-light);\n}\n\n.Toastify__toast-theme--colored.Toastify__toast--default {\n  background: var(--toastify-color-light);\n  color: var(--toastify-text-color-light);\n}\n\n.Toastify__toast-theme--colored.Toastify__toast--info {\n  color: var(--toastify-text-color-info);\n  background: var(--toastify-color-info);\n}\n\n.Toastify__toast-theme--colored.Toastify__toast--success {\n  color: var(--toastify-text-color-success);\n  background: var(--toastify-color-success);\n}\n\n.Toastify__toast-theme--colored.Toastify__toast--warning {\n  color: var(--toastify-text-color-warning);\n  background: var(--toastify-color-warning);\n}\n\n.Toastify__toast-theme--colored.Toastify__toast--error {\n  color: var(--toastify-text-color-error);\n  background: var(--toastify-color-error);\n}\n\n.Toastify__progress-bar-theme--light {\n  background: var(--toastify-color-progress-light);\n}\n\n.Toastify__progress-bar-theme--dark {\n  background: var(--toastify-color-progress-dark);\n}\n\n.Toastify__progress-bar-theme--auto {\n  background: var(--toastify-color-progress-light);\n}\n\n.Toastify__progress-bar--info {\n  background: var(--toastify-color-progress-info);\n}\n\n.Toastify__progress-bar--success {\n  background: var(--toastify-color-progress-success);\n}\n\n.Toastify__progress-bar--warning {\n  background: var(--toastify-color-progress-warning);\n}\n\n.Toastify__progress-bar--error {\n  background: var(--toastify-color-progress-error);\n}\n\n.Toastify__progress-bar-theme--colored.Toastify__progress-bar--info,\n.Toastify__progress-bar-theme--colored.Toastify__progress-bar--success,\n.Toastify__progress-bar-theme--colored.Toastify__progress-bar--warning,\n.Toastify__progress-bar-theme--colored.Toastify__progress-bar--error {\n  background: var(--toastify-color-transparent);\n}\n\n.Toastify__close-button {\n  color: #fff;\n  position: absolute;\n  top: 6px;\n  right: 6px;\n  background: transparent;\n  outline: none;\n  border: none;\n  padding: 0;\n  cursor: pointer;\n  opacity: 0.7;\n  transition: 0.3s ease;\n  z-index: 1;\n}\n\n.Toastify__toast--rtl .Toastify__close-button {\n  left: 6px;\n  right: unset;\n}\n\n.Toastify__close-button--light {\n  color: #000;\n  opacity: 0.3;\n}\n\n.Toastify__close-button--auto {\n  color: #000;\n  opacity: 0.3;\n}\n\n@media (prefers-color-scheme: dark) {\n  .Toastify__toast-theme--auto {\n    background: var(--toastify-color-dark);\n    color: var(--toastify-text-color-dark);\n  }\n\n  .Toastify__progress-bar-theme--auto {\n    background: var(--toastify-color-progress-dark);\n  }\n\n  .Toastify__close-button--auto {\n    color: #fff;\n    opacity: 0.7;\n  }\n}\n\n.Toastify__close-button > svg {\n  fill: currentColor;\n  height: 16px;\n  width: 14px;\n}\n\n.Toastify__close-button:hover,\n.Toastify__close-button:focus {\n  opacity: 1;\n}\n\n@keyframes Toastify__trackProgress {\n  0% {\n    transform: scaleX(1);\n  }\n  100% {\n    transform: scaleX(0);\n  }\n}\n\n.Toastify__progress-bar {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  z-index: 1;\n  opacity: 0.7;\n  transform-origin: left;\n}\n\n.Toastify__progress-bar--animated {\n  animation: Toastify__trackProgress linear 1 forwards;\n}\n\n.Toastify__progress-bar--controlled {\n  transition: transform 0.2s;\n}\n\n.Toastify__progress-bar--rtl {\n  right: 0;\n  left: initial;\n  transform-origin: right;\n  border-bottom-left-radius: initial;\n}\n\n.Toastify__progress-bar--wrp {\n  position: absolute;\n  overflow: hidden;\n  bottom: 0;\n  left: 0;\n  width: 100%;\n  height: 5px;\n  border-bottom-left-radius: var(--toastify-toast-bd-radius);\n  border-bottom-right-radius: var(--toastify-toast-bd-radius);\n}\n\n.Toastify__progress-bar--wrp[data-hidden='true'] {\n  opacity: 0;\n}\n\n.Toastify__progress-bar--bg {\n  opacity: var(--toastify-color-progress-bgo);\n  width: 100%;\n  height: 100%;\n}\n\n.Toastify__spinner {\n  width: 20px;\n  height: 20px;\n  box-sizing: border-box;\n  border: 2px solid;\n  border-radius: 100%;\n  border-color: var(--toastify-spinner-color-empty-area);\n  border-right-color: var(--toastify-spinner-color);\n  animation: Toastify__spin 0.65s linear infinite;\n}\n\n@keyframes Toastify__bounceInRight {\n  from,\n  60%,\n  75%,\n  90%,\n  to {\n    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);\n  }\n  from {\n    opacity: 0;\n    transform: translate3d(3000px, 0, 0);\n  }\n  60% {\n    opacity: 1;\n    transform: translate3d(-25px, 0, 0);\n  }\n  75% {\n    transform: translate3d(10px, 0, 0);\n  }\n  90% {\n    transform: translate3d(-5px, 0, 0);\n  }\n  to {\n    transform: none;\n  }\n}\n\n@keyframes Toastify__bounceOutRight {\n  20% {\n    opacity: 1;\n    transform: translate3d(-20px, var(--y), 0);\n  }\n  to {\n    opacity: 0;\n    transform: translate3d(2000px, var(--y), 0);\n  }\n}\n\n@keyframes Toastify__bounceInLeft {\n  from,\n  60%,\n  75%,\n  90%,\n  to {\n    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);\n  }\n  0% {\n    opacity: 0;\n    transform: translate3d(-3000px, 0, 0);\n  }\n  60% {\n    opacity: 1;\n    transform: translate3d(25px, 0, 0);\n  }\n  75% {\n    transform: translate3d(-10px, 0, 0);\n  }\n  90% {\n    transform: translate3d(5px, 0, 0);\n  }\n  to {\n    transform: none;\n  }\n}\n\n@keyframes Toastify__bounceOutLeft {\n  20% {\n    opacity: 1;\n    transform: translate3d(20px, var(--y), 0);\n  }\n  to {\n    opacity: 0;\n    transform: translate3d(-2000px, var(--y), 0);\n  }\n}\n\n@keyframes Toastify__bounceInUp {\n  from,\n  60%,\n  75%,\n  90%,\n  to {\n    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);\n  }\n  from {\n    opacity: 0;\n    transform: translate3d(0, 3000px, 0);\n  }\n  60% {\n    opacity: 1;\n    transform: translate3d(0, -20px, 0);\n  }\n  75% {\n    transform: translate3d(0, 10px, 0);\n  }\n  90% {\n    transform: translate3d(0, -5px, 0);\n  }\n  to {\n    transform: translate3d(0, 0, 0);\n  }\n}\n\n@keyframes Toastify__bounceOutUp {\n  20% {\n    transform: translate3d(0, calc(var(--y) - 10px), 0);\n  }\n  40%,\n  45% {\n    opacity: 1;\n    transform: translate3d(0, calc(var(--y) + 20px), 0);\n  }\n  to {\n    opacity: 0;\n    transform: translate3d(0, -2000px, 0);\n  }\n}\n\n@keyframes Toastify__bounceInDown {\n  from,\n  60%,\n  75%,\n  90%,\n  to {\n    animation-timing-function: cubic-bezier(0.215, 0.61, 0.355, 1);\n  }\n  0% {\n    opacity: 0;\n    transform: translate3d(0, -3000px, 0);\n  }\n  60% {\n    opacity: 1;\n    transform: translate3d(0, 25px, 0);\n  }\n  75% {\n    transform: translate3d(0, -10px, 0);\n  }\n  90% {\n    transform: translate3d(0, 5px, 0);\n  }\n  to {\n    transform: none;\n  }\n}\n\n@keyframes Toastify__bounceOutDown {\n  20% {\n    transform: translate3d(0, calc(var(--y) - 10px), 0);\n  }\n  40%,\n  45% {\n    opacity: 1;\n    transform: translate3d(0, calc(var(--y) + 20px), 0);\n  }\n  to {\n    opacity: 0;\n    transform: translate3d(0, 2000px, 0);\n  }\n}\n\n.Toastify__bounce-enter--top-left,\n.Toastify__bounce-enter--bottom-left {\n  animation-name: Toastify__bounceInLeft;\n}\n\n.Toastify__bounce-enter--top-right,\n.Toastify__bounce-enter--bottom-right {\n  animation-name: Toastify__bounceInRight;\n}\n\n.Toastify__bounce-enter--top-center {\n  animation-name: Toastify__bounceInDown;\n}\n\n.Toastify__bounce-enter--bottom-center {\n  animation-name: Toastify__bounceInUp;\n}\n\n.Toastify__bounce-exit--top-left,\n.Toastify__bounce-exit--bottom-left {\n  animation-name: Toastify__bounceOutLeft;\n}\n\n.Toastify__bounce-exit--top-right,\n.Toastify__bounce-exit--bottom-right {\n  animation-name: Toastify__bounceOutRight;\n}\n\n.Toastify__bounce-exit--top-center {\n  animation-name: Toastify__bounceOutUp;\n}\n\n.Toastify__bounce-exit--bottom-center {\n  animation-name: Toastify__bounceOutDown;\n}\n\n@keyframes Toastify__zoomIn {\n  from {\n    opacity: 0;\n    transform: scale3d(0.3, 0.3, 0.3);\n  }\n  50% {\n    opacity: 1;\n  }\n}\n\n@keyframes Toastify__zoomOut {\n  from {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0;\n    transform: translate3d(0, var(--y), 0) scale3d(0.3, 0.3, 0.3);\n  }\n  to {\n    opacity: 0;\n  }\n}\n\n.Toastify__zoom-enter {\n  animation-name: Toastify__zoomIn;\n}\n\n.Toastify__zoom-exit {\n  animation-name: Toastify__zoomOut;\n}\n\n@keyframes Toastify__flipIn {\n  from {\n    transform: perspective(400px) rotate3d(1, 0, 0, 90deg);\n    animation-timing-function: ease-in;\n    opacity: 0;\n  }\n  40% {\n    transform: perspective(400px) rotate3d(1, 0, 0, -20deg);\n    animation-timing-function: ease-in;\n  }\n  60% {\n    transform: perspective(400px) rotate3d(1, 0, 0, 10deg);\n    opacity: 1;\n  }\n  80% {\n    transform: perspective(400px) rotate3d(1, 0, 0, -5deg);\n  }\n  to {\n    transform: perspective(400px);\n  }\n}\n\n@keyframes Toastify__flipOut {\n  from {\n    transform: translate3d(0, var(--y), 0) perspective(400px);\n  }\n  30% {\n    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, -20deg);\n    opacity: 1;\n  }\n  to {\n    transform: translate3d(0, var(--y), 0) perspective(400px) rotate3d(1, 0, 0, 90deg);\n    opacity: 0;\n  }\n}\n\n.Toastify__flip-enter {\n  animation-name: Toastify__flipIn;\n}\n\n.Toastify__flip-exit {\n  animation-name: Toastify__flipOut;\n}\n\n@keyframes Toastify__slideInRight {\n  from {\n    transform: translate3d(110%, 0, 0);\n    visibility: visible;\n  }\n  to {\n    transform: translate3d(0, var(--y), 0);\n  }\n}\n\n@keyframes Toastify__slideInLeft {\n  from {\n    transform: translate3d(-110%, 0, 0);\n    visibility: visible;\n  }\n  to {\n    transform: translate3d(0, var(--y), 0);\n  }\n}\n\n@keyframes Toastify__slideInUp {\n  from {\n    transform: translate3d(0, 110%, 0);\n    visibility: visible;\n  }\n  to {\n    transform: translate3d(0, var(--y), 0);\n  }\n}\n\n@keyframes Toastify__slideInDown {\n  from {\n    transform: translate3d(0, -110%, 0);\n    visibility: visible;\n  }\n  to {\n    transform: translate3d(0, var(--y), 0);\n  }\n}\n\n@keyframes Toastify__slideOutRight {\n  from {\n    transform: translate3d(0, var(--y), 0);\n  }\n  to {\n    visibility: hidden;\n    transform: translate3d(110%, var(--y), 0);\n  }\n}\n\n@keyframes Toastify__slideOutLeft {\n  from {\n    transform: translate3d(0, var(--y), 0);\n  }\n  to {\n    visibility: hidden;\n    transform: translate3d(-110%, var(--y), 0);\n  }\n}\n\n@keyframes Toastify__slideOutDown {\n  from {\n    transform: translate3d(0, var(--y), 0);\n  }\n  to {\n    visibility: hidden;\n    transform: translate3d(0, 500px, 0);\n  }\n}\n\n@keyframes Toastify__slideOutUp {\n  from {\n    transform: translate3d(0, var(--y), 0);\n  }\n  to {\n    visibility: hidden;\n    transform: translate3d(0, -500px, 0);\n  }\n}\n\n.Toastify__slide-enter--top-left,\n.Toastify__slide-enter--bottom-left {\n  animation-name: Toastify__slideInLeft;\n}\n\n.Toastify__slide-enter--top-right,\n.Toastify__slide-enter--bottom-right {\n  animation-name: Toastify__slideInRight;\n}\n\n.Toastify__slide-enter--top-center {\n  animation-name: Toastify__slideInDown;\n}\n\n.Toastify__slide-enter--bottom-center {\n  animation-name: Toastify__slideInUp;\n}\n\n.Toastify__slide-exit--top-left,\n.Toastify__slide-exit--bottom-left {\n  animation-name: Toastify__slideOutLeft;\n  animation-timing-function: ease-in;\n  animation-duration: 0.3s;\n}\n\n.Toastify__slide-exit--top-right,\n.Toastify__slide-exit--bottom-right {\n  animation-name: Toastify__slideOutRight;\n  animation-timing-function: ease-in;\n  animation-duration: 0.3s;\n}\n\n.Toastify__slide-exit--top-center {\n  animation-name: Toastify__slideOutUp;\n  animation-timing-function: ease-in;\n  animation-duration: 0.3s;\n}\n\n.Toastify__slide-exit--bottom-center {\n  animation-name: Toastify__slideOutDown;\n  animation-timing-function: ease-in;\n  animation-duration: 0.3s;\n}\n\n@keyframes Toastify__spin {\n  from {\n    transform: rotate(0deg);\n  }\n  to {\n    transform: rotate(360deg);\n  }\n}\n",e.nonce,e.appendStyleSheet),s().createElement(Yo,e)}const Jo=()=>{const{user:e,logout:t}=so(),[n,r]=(0,s().useState)(!1),a=je();return(0,l().jsxs)(Ha,{children:[(0,l().jsx)(Ba,{src:ao,alt:"InvestIQ logo"}),(0,l().jsx)(Wa,{children:"INVESTIQ"}),e&&(0,l().jsxs)(Va,{children:[(0,l().jsx)(qa,{children:e.name.charAt(0).toUpperCase()}),(0,l().jsx)(Qa,{children:e.name}),(0,l().jsx)(Xa,{}),(0,l().jsxs)(Ya,{onClick:()=>r(!0),"aria-label":"\u0412\u0438\u0439\u0442\u0438 \u0437 \u0430\u043a\u0430\u0443\u043d\u0442\u0430",children:[(0,l().jsx)("span",{children:"\u0412\u0438\u0439\u0442\u0438"}),(0,l().jsx)(Ga,{src:oo,alt:""})]})]}),n&&(0,l().jsx)(Ka,{children:(0,l().jsxs)(Ja,{children:[(0,l().jsx)(Za,{onClick:()=>r(!1),children:"\xd7"}),(0,l().jsx)(eo,{children:"\u0412\u0438 \u0434\u0456\u0439\u0441\u043d\u043e \u0445\u043e\u0447\u0435\u0442\u0435 \u0432\u0438\u0439\u0442\u0438?"}),(0,l().jsxs)(to,{children:[(0,l().jsx)(no,{onClick:()=>{t(),r(!1),Fo.success("\u0432\u0438 \u0443\u0441\u043f\u0456\u0448\u043d\u043e \u0432\u0438\u0439\u0448\u043b\u0438 \u0437 \u0430\u043a\u0430\u0443\u043d\u0442\u0430"),a("/")},children:"\u0422\u0410\u041a"}),(0,l().jsx)(ro,{onClick:()=>r(!1),children:"\u041d\u0406"})]})]})})]})},Zo=Ua.main`
  width: 100%;
  min-height: 100vh;
  margin: 0;
  background-color: #ffffff;
`,ei=Ua.section`
  width: 100%;
  height: 583px;
  position: relative;
  background-color: #f5f6fb;
  border-bottom-left-radius: 100px;

  @media (min-width: 768px) and (max-width: 1024px) {
    height: 820px;
    border-bottom-left-radius: 80px;
  }

  @media (max-width: 767px) {
    height: 780px;
    border-bottom-left-radius: 60px;
    overflow: hidden;
  }
`,ti=Ua.h1`
  position: absolute;
  width: 385px;
  height: 120px;
  top: 268px;
  left: 230px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 102px;
  font-weight: 900;
  line-height: 1.15;
  color: #000000;

  @media (min-width: 768px) and (max-width: 1024px) {
    width: 100%;
    height: auto;
    top: 45px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    font-size: 82px;
  }
  @media (max-width: 767px) {
    width: 100%;
    height: auto;
    top: 45px;
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
    font-size: clamp(48px, 13vw, 72px);
  }
`,ni=Ua.p`
  position: absolute;
  height: 19px;
  top: 388px;
  left: 302px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 16px;
  font-weight: 700;
  letter-spacing: 2.88px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    width: 100%;
    top: 140px;
    left: 0;
    text-align: center;
  }

  @media (max-width: 767px) {
    width: 100%;
    top: 140px;
    left: 0;
    text-align: center;
    font-size: 12px;
    letter-spacing: 2.4px;
  }
`,ri=Ua.div`
  position: absolute;
  width: 436px;
  height: 535px;
  top: 173px;
  left: 734px;
  background-color: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px #aab2c533;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 205px;
    left: 50%;
    transform: translateX(-50%);
  }

  @media (max-width: 767px) {
    width: calc(100% - 32px);
    max-width: 436px;
    height: 535px;
    top: 205px;
    left: 50%;
    transform: translateX(-50%);
  }
`,ai=Ua.button`
  position: absolute;
  width: 122px;
  height: 40px;
  top: 98px;
  left: 157px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border: none;
  border-radius: 26px;
  background-color: #f6f7fb;
  cursor: pointer;
  box-shadow: 1px 2px 3px 0px #aab2c533;

  @media (max-width: 767px) {
    left: 50%;
    transform: translateX(-50%);
  }
`,oi=Ua.img`
  width: 17.58px;
  height: 18px;
`,ii=Ua.span`
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: #000000;
`,li=Ua.p`
  position: absolute;
  width: 265px;
  height: 28px;
  top: 50px;
  left: 86px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
  }
`,si=Ua.p`
  position: absolute;
  width: 265px;
  height: 28px;
  top: 168px;
  left: 86px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
    text-align: center;
  }
`,ui=Ua.p`
  position: absolute;
  width: 265px;
  height: 14px;
  top: 216px;
  left: 86px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #000000;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`,ci=Ua.input`
  position: absolute;
  width: 265px;
  height: 52px;
  top: 240px;
  left: 86px;
  box-sizing: border-box;
  padding: 0 14px;
  border: none;
  border-radius: 30px;
  background-color: #f5f6fb;
  font-family: "Roboto", sans-serif;
  font-size: 12px;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`,di=Ua.p`
  position: absolute;
  width: 259px;
  height: 14px;
  top: 322px;
  left: 86px;
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  color: #000000;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`,fi=Ua.input`
  position: absolute;
  width: 265px;
  height: 52px;
  top: 346px;
  left: 86px;
  box-sizing: border-box;
  padding: 0 14px;
  border: none;
  border-radius: 30px;
  background-color: #f6f7fb;
  font-family: "Roboto", sans-serif;
  font-size: 12px;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`,pi=Ua.button`
  position: absolute;
  width: 125px;
  height: 44px;
  top: 438px;
  left: 86px;
  border: none;
  border-radius: 16px;
  background-color: #ff751d;
  font-family: "Roboto", sans-serif;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #ffffff;
  box-shadow: 1px 3px 5px 0px #ff6b0859;

  @media (max-width: 767px) {
    width: calc(50% - 25px);
    left: 20px;
  }
`,hi=Ua.button`
  position: absolute;
  width: 125px;
  height: 44px;
  top: 438px;
  left: 226px;
  border: none;
  border-radius: 16px;
  background-color: #f5f6fb;
  font-family: "Roboto", sans-serif;
  cursor: pointer;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #52555f;
  box-shadow: 1px 3px 5px 0px #52555f26;

  @media (max-width: 767px) {
    width: calc(50% - 25px);
    left: auto;
    right: 20px;
  }
`,mi=Ua.img`
  position: absolute;
  width: 84px;
  height: 84px;
  top: ${({$top:e})=>e}px;
  left: ${({$left:e})=>e}px;
  transform: rotate(${({$rotate:e})=>e}deg);

  @media (max-width: 1024px) {
    display: none;
  }
`,gi=Ua.div`
  position: absolute;
  width: ${({$width:e})=>e}px;
  height: 18px;
  top: ${({$top:e})=>e}px;
  left: ${({$left:e})=>e}px;
  background-color: #f5f6fb;
  border-radius: 50%;

  @media (max-width: 1024px) {
    display: none;
  }
`,yi=Ua.div`
  position: fixed;
  inset: 0;
  z-index: 1000;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: rgba(0, 0, 0, 0.45);
`,bi=Ua.div`
  position: relative;
  width: 436px;
  min-height: 194px;
  padding: 40px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  background-color: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px #aab2c533;

  @media (max-width: 767px) {
    width: calc(100% - 32px);
    max-width: 436px;
    padding: 35px 24px;
  }
`,vi=Ua.button`
  position: absolute;
  top: 20px;
  right: 24px;
  border: none;
  background: transparent;
  font-size: 28px;
  color: #52555f;
  cursor: pointer;
`,xi=Ua.h2`
  margin: 10px 0;
  font-family: "Roboto", sans-serif;
  font-size: 20px;
  font-weight: 700;
  color: #000000;
`,wi=Ua.input`
  width: 100%;
  height: 52px;
  box-sizing: border-box;
  padding: 0 14px;
  border: none;
  border-radius: 30px;
  background-color: #f6f7fb;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
`,ki=Ua.button`
  width: 100%;
  height: 44px;
  border: none;
  border-radius: 16px;
  background-color: #ff751d;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
  cursor: pointer;
`,Si=Ua.span`
  position: absolute;
  top: ${({$top:e})=>e}px;
  left: 86px;
  width: 265px;
  height: 12px;
  display: block;
  font-family: "Roboto", sans-serif;
  font-size: 10px;
  font-weight: 400;
  line-height: 100%;
  color: #eb5757;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`,_i=Ua.span`
  position: absolute;
  top: 410px;
  left: 86px;
  width: 265px;
  font-family: "Roboto", sans-serif;
  font-size: 10px;
  font-weight: 400;
  line-height: 100%;
  color: #eb5757;

  @media (max-width: 767px) {
    width: calc(100% - 40px);
    left: 50%;
    transform: translateX(-50%);
  }
`,Ei=Ua.p`
  margin: 0;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  color: #ff0000;
`;const Ti=n.p+"static/media/google-symbol 1.2dde51751db4b8b54ed902f221f44bc0.svg";const Ci=n.p+"static/media/background1.37ad5727d2687f5fab3407bf36900b2c.svg";const Ni=n.p+"static/media/background2.92d1e06e205c8990015c775e71006577.svg";const zi=n.p+"static/media/background3.ceec80fcf8d2ad6fd0d23ea7ed6fcc6a.svg",Pi=()=>{const[e,t]=(0,s().useState)(!1),[n,r]=(0,s().useState)(""),[a,o]=(0,s().useState)(""),[i,u]=(0,s().useState)(""),[c,d]=(0,s().useState)({}),{register:f,login:p}=so(),[h,m]=(0,s().useState)(""),[g,y]=(0,s().useState)(""),b=je();return(0,l().jsxs)(Zo,{children:[(0,l().jsx)(Jo,{}),(0,l().jsxs)(ei,{children:[(0,l().jsx)(mi,{src:Ci,alt:"",$top:146.32,$left:10,$rotate:0}),(0,l().jsx)(mi,{src:Ci,alt:"",$top:135.38,$left:245.07,$rotate:-71.98}),(0,l().jsx)(mi,{src:Ci,alt:"",$top:79.13,$left:627.82,$rotate:12.66}),(0,l().jsx)(mi,{src:Ci,alt:"",$top:70,$left:865.68,$rotate:132.01}),(0,l().jsx)(mi,{src:Ni,alt:"",$top:75.63,$left:121.32,$rotate:19.66}),(0,l().jsx)(mi,{src:Ni,alt:"",$top:129.87,$left:492.56,$rotate:34.73}),(0,l().jsx)(mi,{src:Ni,alt:"",$top:88.32,$left:1129,$rotate:0}),(0,l().jsx)(mi,{src:Ni,alt:"",$top:642,$left:321,$rotate:19.21}),(0,l().jsx)(mi,{src:zi,alt:"",$top:224.33,$left:144.01,$rotate:8.89}),(0,l().jsx)(mi,{src:zi,alt:"",$top:79.62,$left:378.3,$rotate:11.79}),(0,l().jsx)(mi,{src:zi,alt:"",$top:654,$left:230,$rotate:-22.57}),(0,l().jsx)(gi,{$width:91,$top:782,$left:230}),(0,l().jsx)(gi,{$width:88,$top:766,$left:340}),(0,l().jsx)(ti,{children:"InvestIQ"}),(0,l().jsx)(ni,{children:"SMART FINANCE"}),(0,l().jsxs)(ri,{children:[(0,l().jsx)(li,{children:"\u0412\u0438 \u043c\u043e\u0436\u0435\u0442\u0435 \u0430\u0432\u0442\u043e\u0440\u0438\u0437\u0443\u0432\u0430\u0442\u0438\u0441\u044f \u0437\u0430 \u0434\u043e\u043f\u043e\u043c\u043e\u0433\u043e\u044e \u0430\u043a\u0430\u0443\u043d\u0442\u0430 Google"}),(0,l().jsxs)(ai,{children:[(0,l().jsx)(oi,{src:Ti,alt:"Google"}),(0,l().jsx)(ii,{children:"Google"})]}),(0,l().jsx)(si,{children:"\u0410\u0431\u043e \u0443\u0432\u0456\u0439\u0442\u0438 \u0437\u0430 \u0434\u043e\u043f\u043e\u043c\u043e\u0433\u043e\u044e \u0435\u043b. \u043f\u043e\u0448\u0442\u0438 \u0442\u0430 \u043f\u0430\u0440\u043e\u043b\u044e \u043f\u0456\u0441\u043b\u044f \u0440\u0435\u0454\u0441\u0442\u0440\u0430\u0446\u0456\u0457"}),(0,l().jsx)(ui,{children:"\u0415\u043b\u0435\u043a\u0442\u0440\u043e\u043d\u043d\u0430 \u043f\u043e\u0448\u0442\u0430:"}),(0,l().jsx)(ci,{type:"email",placeholder:"your@email.com",value:n,onChange:e=>{r(e.target.value),d(e=>({...e,email:""}))}}),c.email&&(0,l().jsx)(Si,{$top:296,children:c.email}),(0,l().jsx)(di,{children:"\u041f\u0430\u0440\u043e\u043b\u044c:"}),(0,l().jsx)(fi,{type:"password",placeholder:"password",value:a,onChange:e=>{o(e.target.value),d(e=>({...e,password:""}))}}),c.password&&(0,l().jsx)(Si,{$top:402,children:c.password}),(0,l().jsx)(pi,{onClick:()=>{if(m(""),n.trim()&&a.trim())try{p(n.trim(),a),m(""),b("/transactions")}catch(e){m(e.message)}else m("\u0437\u0430\u043f\u043e\u0432\u043d\u0456\u0442\u044c \u0435\u043b\u0435\u043a\u0442\u0440\u043e\u043d\u043d\u0443 \u043f\u043e\u0448\u0442\u0443 \u0442\u0430 \u043f\u0430\u0440\u043e\u043b\u044c")},children:"\u0423\u0412\u0406\u0419\u0422\u0418"}),h&&(0,l().jsx)(_i,{children:h}),(0,l().jsx)(hi,{onClick:()=>{const e={};n.trim()?/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(n.trim())||(e.email="\u0432\u0432\u0435\u0434\u0456\u0442\u044c \u043a\u043e\u0440\u0435\u043a\u0442\u043d\u0443 \u0435\u043b\u0435\u043a\u0442\u0440\u043e\u043d\u043d\u0443 \u043f\u043e\u0448\u0442\u0443"):e.email="\u0446\u0435 \u043e\u0431\u043e\u0432'\u044f\u0437\u043a\u043e\u0432\u0435 \u043f\u043e\u043b\u0435",a.trim()?a.length<6&&(e.password="\u043f\u0430\u0440\u043e\u043b\u044c \u043c\u0430\u0454 \u043c\u0456\u0441\u0442\u0438\u0442\u0438 \u0449\u043e\u043d\u0430\u0439\u043c\u0435\u043d\u0448\u0435 6 \u0441\u0438\u043c\u0432\u043e\u043b\u0456\u0432"):e.password="\u0446\u0435 \u043e\u0431\u043e\u0432'\u044f\u0437\u043a\u043e\u0432\u0435 \u043f\u043e\u043b\u0435",d(e),0===Object.keys(e).length&&t(!0)},children:"\u0420\u0415\u0404\u0421\u0422\u0420\u0410\u0426\u0406\u042f"})]})]}),e&&(0,l().jsx)(yi,{children:(0,l().jsxs)(bi,{children:[(0,l().jsx)(vi,{onClick:()=>t(!1),children:"\xd7"}),(0,l().jsx)(xi,{children:"\u0420\u0415\u0404\u0421\u0422\u0420\u0410\u0426\u0406\u042f"}),(0,l().jsx)(wi,{type:"text",placeholder:"\u0412\u0430\u0448\u0435 \u0456\u043c'\u044f",value:i,onChange:e=>{u(e.target.value),y("")}}),g&&(0,l().jsx)(Ei,{children:g}),(0,l().jsx)(ki,{type:"button",onClick:()=>{if(i.trim())try{f(i.trim(),n.trim(),a),b("/transactions"),t(!1),u(""),r(""),o(""),d({}),y("")}catch(e){y(e.message)}else y("\u0432\u0432\u0435\u0434\u0456\u0442\u044c \u0432\u0430\u0448\u0435 \u0456\u043c'\u044f")},children:"\u0417\u0410\u0420\u0415\u0404\u0421\u0422\u0420\u0423\u0412\u0410\u0422\u0418\u0421\u042f"})]})})]})},Oi=Ua(ei)`
  @media (min-width: 768px) and (max-width: 850px) {
    height: 850px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    height: 610px;
    overflow: hidden;
  }
`,Ri=Ua.div`
  position: absolute;
  width: 1060px;
  height: 579px;
  top: 188px;
  left: 50%;
  transform: translateX(-50%);
  box-sizing: border-box;
  border-radius: 0 30px 30px 30px;
  background-color: #ffffff;
  box-shadow: 0px 10px 60px 0px #aab2c533;
  overflow: visible;
  @media (min-width: 768px) and (max-width: 1024px) {
    width: calc(100% - 40px);
  }

  @media (min-width: 768px) and (max-width: 850px) {
    height: 870px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    width: calc(100% - 24px);
    height: 422px;
    border-radius: 0 20px 20px 20px;
    background-color: transparent;
    box-shadow: none;
    overflow: hidden;
  }
`,$i=Ua.button`
  position: absolute;
  top: -39px;
  left: 0;
  width: 138px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 20px 20px 0 0;
  background-color: ${({$active:e})=>e?"#ffffff":"#fafbfd"};
  color: ${({$active:e})=>e?"#ff751d":"#000000"};
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  cursor: pointer;

  @media (min-width: 320px) and (max-width: 767px) {
    top: 382px;
    bottom: auto;
    left: 8px;
    width: calc(50% - 12px);
    height: 40px;
    border-radius: 14px;
  }
`,Li=Ua.button`
  position: absolute;
  top: -39px;
  left: 138px;
  width: 138px;
  height: 40px;
  padding: 0;
  border: none;
  border-radius: 20px 20px 0 0;
  background-color: ${({$active:e})=>e?"#ffffff":"#fafbfd"};
  color: ${({$active:e})=>e?"#ff751d":"#000000"};
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  cursor: pointer;

  @media (min-width: 320px) and (max-width: 767px) {
    top: 382px;
    bottom: auto;
    left: calc(50% + 4px);
    width: calc(50% - 12px);
    height: 40px;
    border-radius: 14px;
  }
`,ji=Ua.img`
  position: absolute;
  width: 20px;
  height: 20px;
  top: 45px;
  left: 20px;

  @media (min-width: 320px) and (max-width: 767px) {
    top: 25px;
    left: calc(50% - 48px);
    width: 18px;
    height: 18px;
  }
`,Ii=Ua.div`
  position: absolute;
  width: 74px;
  height: 40px;
  top: 50px;
  left: 50px;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 900;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (min-width: 320px) and (max-width: 767px) {
    top: 29px;
    left: calc(50% - 23px);
    width: 74px;
    height: 20px;
    font-size: 11px;
  }
`,Di=Ua.div`
  position: absolute;
  width: 601px;
  height: 44px;
  top: 33px;
  left: 147px;
  box-sizing: border-box;
  background-color: #ffffff;
  border: 2px solid #f5f6fb;
  border-radius: 16px 16px 16px 0;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 120px;
    width: calc(100% - 140px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: ${({$mobileFormOpen:e})=>e?"block":"none"};
    top: 70px;
    left: 12px;
    width: calc(100% - 24px);
    height: 132px;
    border: none;
    border-radius: 14px;
    background: #ffffff;
    box-shadow: 0px 4px 15px #aab2c533;
    overflow: visible;

    .mobile-description {
      top: 0;
      left: 0;
      width: 100%;
      height: 42px;
      padding: 0 14px;
    }

    .mobile-category {
      top: 44px;
      left: 0;
      width: 100%;
      height: 42px;
      padding: 0 14px;
    }

    .mobile-amount {
      top: 88px;
      left: 0;
      width: 100%;
      height: 42px;
      padding: 0 42px 0 14px;
    }

    .mobile-category-arrow {
      top: 65px;
      left: auto;
      right: 16px;
    }

    .mobile-calculator {
      top: 99px;
      left: auto;
      right: 12px;
    }

    .mobile-first-divider {
      top: 42px;
      left: 0;
      width: 100%;
      height: 2px;
    }

    .mobile-second-divider {
      top: 86px;
      left: 0;
      width: 100%;
      height: 2px;
    }

    .mobile-category-dropdown {
      top: 86px;
      left: 0;
      width: 100%;
      max-height: 180px;
    }
  }
`,Fi=Ua.input`
  position: absolute;
  top: 0;
  left: 0;
  width: 289px;
  height: 40px;
  box-sizing: border-box;
  padding-left: 19px;
  display: flex;
  align-items: center;
  border: none;
  outline: none;
  background: transparent;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #52555f;

  &::placeholder {
    color: #c7ccdc;
    opacity: 1;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    width: 48%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    width: 100%;
    height: 42px;
    padding: 0 14px;
  }
`,Ai=Ua.div`
  position: absolute;
  top: 0;
  left: 289px;
  width: 188px;
  height: 40px;
  box-sizing: border-box;
  padding-left: 20px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: ${({$selected:e})=>e?"#52555f":"#c7ccdc"};
  cursor: pointer;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 48%;
    width: 31%;
    padding-left: 12px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 44px;
    left: 0;
    width: 100%;
    height: 42px;
    padding: 0 14px;
  }
`,Mi=Ua.input`
  position: absolute;
  top: 0;
  left: 525px;
  width: 126px;
  height: 40px;
  box-sizing: border-box;
  padding-left: 2px;
  display: flex;
  align-items: center;
  border: none;
  outline: none;
  background: transparent;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #52555f;

  &::placeholder {
    color: #c7ccdc;
    opacity: 1;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 79%;
    width: 21%;
    padding-right: 25px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 88px;
    left: 0;
    width: 100%;
    height: 42px;
    padding: 0 42px 0 14px;
  }
`,Ui=Ua.div`
  position: absolute;
  top: 50%;
  left: 445px;
  width: 6px;
  height: 6px;
  border-right: 2px solid #c7ccdc;
  border-bottom: 2px solid #c7ccdc;
  transform: translateY(-50%)
    rotate(${({$open:e})=>e?"225deg":"45deg"});
  cursor: pointer;
  z-index: 2;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 75%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 65px;
    left: auto;
    right: 16px;
  }
`,Hi=Ua.div`
  position: absolute;
  top: 44px;
  left: 289px;
  width: 188px;
  max-height: 220px;
  overflow-y: auto;
  box-sizing: border-box;
  background-color: #ffffff;
  border: 2px solid #f5f6fb;
  border-radius: 0 0 12px 12px;
  z-index: 20;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 48%;
    width: 31%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 86px;
    left: 0;
    width: 100%;
    max-height: 180px;
  }
`,Bi=Ua.div`
  width: 100%;
  min-height: 34px;
  box-sizing: border-box;
  padding: 0 18px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #52555f;
  cursor: pointer;

  &:hover {
    background-color: #f5f6fb;
  }
`,Wi=Ua.img`
  position: absolute;
  width: 20px;
  height: 20px;
  top: 10px;
  left: 561px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: auto;
    right: 8px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 99px;
    left: auto;
    right: 12px;
    width: 18px;
    height: 18px;
  }
`,Vi=Ua.div`
  position: absolute;
  top: 0;
  width: 2px;
  height: 40px;
  background-color: #f5f6fb;
`,qi=Ua(Vi)`
  left: 289px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 48%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 42px;
    left: 0;
    width: 100%;
    height: 2px;
  }
`,Qi=Ua(Vi)`
  left: 475px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 79%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 86px;
    left: 0;
    width: 100%;
    height: 2px;
  }
`,Xi=Ua.button`
  position: absolute;
  top: 33px;
  left: 775px;
  width: 125px;
  height: 44px;
  padding: 0;
  border: none;
  border-radius: 16px;
  background-color: #ff751d;
  cursor: pointer;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #ffffff;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 88px;
    left: 120px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: ${({$mobileFormOpen:e})=>e?"block":"none"};
    top: 220px;
    left: 12px;
    width: calc(50% - 18px);
    height: 42px;
    border-radius: 14px;
  }
`,Yi=Ua.button`
  position: absolute;
  top: 33px;
  left: 915px;
  width: 125px;
  height: 44px;
  padding: 0;
  border: 2px solid #f6f7fc;
  border-radius: 16px;
  background-color: #ffffff;
  cursor: pointer;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 88px;
    left: 260px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: ${({$mobileFormOpen:e})=>e?"block":"none"};
    top: 220px;
    left: calc(50% + 6px);
    width: calc(50% - 18px);
    height: 42px;
    border-radius: 14px;
  }
`,Gi=Ua.div`
  position: absolute;
  width: 760px;
  height: 38px;
  top: 136px;
  left: 20px;
  background-color: #f5f6fb;
  border-radius: 16px 16px 0 0;

  @media (min-width: 851px) and (max-width: 1024px) {
    width: calc(100% - 310px);
  }

  @media (min-width: 768px) and (max-width: 850px) {
    top: 150px;
    width: calc(100% - 40px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`,Ki=Ua.div`
  position: absolute;
  top: 174px;
  left: 20px;
  width: 760px;
  height: 306px;
  bottom: auto;
  overflow-y: auto;
  overflow-x: hidden;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #ff751d;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-track {
    background-color: #f5f6fb;
    border-radius: 10px;
  }

  scrollbar-color: #ff751d #f5f6fb;
  scrollbar-width: thin;

  @media (min-width: 851px) and (max-width: 1024px) {
    width: calc(100% - 310px);
  }

  @media (min-width: 768px) and (max-width: 850px) {
    top: 188px;
    width: calc(100% - 40px);
  }
@media (min-width: 320px) and (max-width: 767px) {
  display: ${({$mobileFormOpen:e})=>e?"none":"flex"};
  position: absolute;
  top: 70px;
  left: 12px;
  right: 12px;
  bottom: auto;
  width: auto;
  height: 306px;
  flex-direction: column;
  overflow-y: auto;
  overflow-x: hidden;
  background: transparent !important;
  border: none !important;
  box-shadow: none !important;
  outline: none;

  &::-webkit-scrollbar {
    width: 3px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #ff751d;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-track {
    background-color: transparent;
  }
}

    &::-webkit-scrollbar-thumb {
      background-color: #ff751d;
      border-radius: 10px;
    }

    &::-webkit-scrollbar-track {
      background-color: transparent;
    }
  }
`,Ji=Ua.div`
  position: absolute;
  top: 0;
  height: 38px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #000000;

  @media (min-width: 320px) and (max-width: 767px) {
    height: 36px;
    font-size: 10px;
    letter-spacing: 0;
  }
`,Zi=Ua(Ji)`
  left: 20px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 2.6%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 8px;
  }
`,el=Ua(Ji)`
  left: 124px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 16.3%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 25%;
  }
`,tl=Ua(Ji)`
  left: 385px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 50.7%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`,nl=Ua(Ji)`
  left: 595px;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 78.3%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 67%;
  }
`,rl=Ua.div`
  position: relative;
  flex: 0 0 40px;
  width: 760px;
  height: 40px;
  box-sizing: border-box;
  background-color: #ffffff;
  border-top: 2px solid #f5f6fb;
  border-right: 6px solid #f5f6fb;
  border-bottom: 2px solid #f5f6fb;
  border-left: 2px solid #f5f6fb;

  &:not(:first-child) {
    border-top: 0;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    width: 100%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    position: relative;
    display: flex;
    flex: 0 0 34px;
    width: 100%;
    height: 34px;
    box-sizing: border-box;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    outline: none;

    &:empty {
      display: none;
    }
  }
`,al=Ua.div`
  position: absolute;
  left: 20px;
  top: 0;
  width: 84px;
  height: 100%;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 2.6%;
    width: 12%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 4px;
    top: 17px;
    width: 70px;
    height: 15px;
    font-size: 9px;
    letter-spacing: 0;
  }
`,ol=Ua.div`
  position: absolute;
  left: 124px;
  top: 0;
  width: 188px;
  height: 100%;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 16.3%;
    width: 31%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 4px;
    top: 0;
    width: 58%;
    height: 18px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 12px;
    letter-spacing: 0;
  }
`,il=Ua.div`
  position: absolute;
  left: 385px;
  top: 0;
  width: 116px;
  height: 100%;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 50.7%;
    width: 20%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: flex;
    left: 78px;
    top: 17px;
    width: 48%;
    height: 15px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    font-size: 9px;
    letter-spacing: 0;
  }
`,ll=Ua.div`
  position: absolute;
  left: 555px;
  top: 0;
  width: 104px;
  height: 100%;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.48px;
  color: #e7192e;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 73%;
    width: 15%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: 66%;
    top: 0;
    width: 25%;
    height: 34px;
    font-size: 10px;
    letter-spacing: 0;
  }
`,sl=Ua.img`
  position: absolute;
  width: 18px;
  height: 18px;
  left: 670px;
  top: 50%;
  transform: translateY(-50%);
  cursor: pointer;

  @media (min-width: 768px) and (max-width: 1024px) {
    left: 90%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    left: auto;
    right: 5px;
    width: 14px;
    height: 14px;
  }
`,ul=Ua.div`
  position: absolute;
  width: 230px;
  height: 278px;
  top: 136px;
  left: 810px;

  @media (min-width: 851px) and (max-width: 1024px) {
    left: calc(100% - 250px);
  }

  @media (min-width: 768px) and (max-width: 850px) {
    top: 570px;
    left: 20px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`,cl=Ua.div`
  position: absolute;
  top: 0;
  left: 80px;
  width: auto;
  height: 38px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #000000;
`,dl=Ua.div`
  position: absolute;
  width: 230px;
  height: 38px;
  top: ${({$top:e})=>e}px;
  left: 0;
  background-color: #f5f6fb;
  border-radius: ${({$top:e})=>0===e?"15px 15px 0 0":240===e?"0 0 15px 0":"0"};
`,fl=Ua.div`
  position: absolute;
  left: 22px;
  top: 0;
  width: 100px;
  height: 38px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;
`,pl=Ua.div`
  position: absolute;
  left: 153px;
  top: 0;
  width: 84px;
  height: 38px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555f;
`,hl=Ua(ll)`
  color: #407946;
`,ml=Ua.div`
  position: absolute;
  top: 70px;
  left: 540px;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.24px;
  color: #52555fb2;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 55px;
    left: 30%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 43px;
    left: 50%;
    transform: translate(-50%, 55px);
    white-space: nowrap;
  }
`,gl=Ua.input`
  top: 55px;
  left: 0;
  z-index: 10;
  width: 125px;
  height: 44px;
  padding: 0 5px;
  box-sizing: border-box;
  border: 2px solid #ffffff;
  border-radius: 16px;
  background-color: #f5f6fb;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #000000;
  outline: none;

  @media (min-width: 320px) and (max-width: 767px) {
    width: 105px;
    height: 38px;
    font-size: 10px;
  }
`,yl=Ua.button`
  position: absolute;
  top: 55px;
  left: 760px;
  width: 125px;
  height: 44px;
  padding: 0;
  border: 2px solid #ffffff;
  border-radius: 16px;
  background-color: #f5f6fb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #52555fb2;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 40px;
    left: calc(40% + 140px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 67px;
    left: calc(50% + 4px);
    transform: translateY(60px);
    width: 105px;
    height: 38px;
    font-size: 10px;
  }
`,bl=Ua.button`
  position: absolute;
  top: 70px;
  left: 1050px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
  color: #52555fb2;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 105px;
    left: 50%;
    transform: translateX(-50%);
    white-space: nowrap;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    position: static;
    transform: none;
    white-space: nowrap;
    font-size: 11px;
  }
`,vl=Ua.img`
  position: absolute;
  width: 14px;
  height: 14px;
  top: 68px;
  left: 1220px;

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 105px;
    left: calc(50% + 80px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    position: static;
    width: 14px;
    height: 14px;
    display: block;
    flex: 0 0 14px;
  }
`,xl=Ua.div`
  position: absolute;
  z-index: 11;
  top: 60px;
  left: 2px;
  width: 294px;
  padding: 30px;
  box-sizing: border-box;
  background: linear-gradient(to bottom right, #1d346a, #031634);
  border-radius: 30px;
  color: #ffffff;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  line-height: 20px;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease;

  &::before {
    content: "";
    position: absolute;
    top: -11px;
    left: 50px;
    border-left: 12px solid transparent;
    border-right: 12px solid transparent;
    border-bottom: 12px solid #1d346a;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`,wl=Ua.div`
  position: absolute;
  top: 55px;
  left: 620px;
  width: 125px;
  height: 44px;
  z-index: 10;

  &:hover ${xl} {
    opacity: 1;
    visibility: visible;
  }

  @media (min-width: 768px) and (max-width: 1024px) {
    top: 40px;
    left: 40%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 67px;
    left: calc(50% - 109px);
    width: 105px;
    height: 38px;
    transform: translateY(60px);
  }
`,kl=Ua.span`
  position: absolute;
  top: 0;
  right: 17px;
  height: 44px;
  display: flex;
  align-items: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #000000;
  pointer-events: none;

  @media (min-width: 320px) and (max-width: 767px) {
    right: 12px;
    height: 38px;
    font-size: 10px;
  }
`,Sl=Ua.div`
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`,_l=Ua.div`
  margin-top: 7px;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
`,El=Ua.img`
  position: absolute;
  width: 84px;
  height: 84px;
  top: ${({$top:e})=>e}px;
  left: ${({$left:e})=>e}px;
  transform: rotate(${({$rotate:e})=>e}deg);
`,Tl=Ua.div`
  position: relative;
  width: 100%;
  height: 200px;
  margin-top: 40px;

  @media (max-width: 767px) {
    display: none;
  }
`,Cl=Ua.div`
  display: contents;

  @media (min-width: 768px) and (max-width: 1024px) {
    position: absolute;
    top: 40px;
    left: 9%;
    right: 9%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    z-index: 10;
  }
`,Nl=Ua.div`
  display: contents;

  @media (min-width: 768px) and (max-width: 1024px) {
    display: flex;
    align-items: center;
    gap: 10px;
    flex: 0 1 auto;

    ${ml} {
      position: static;
      flex: 0 0 auto;
      white-space: nowrap;
    }

    ${wl} {
      position: relative;
      top: auto;
      left: auto;
      flex: 0 0 125px;
    }

    ${yl} {
      position: static;
      flex: 0 0 125px;
      white-space: nowrap;
    }
  }
`,zl=Ua.div`
  display: contents;

  @media (min-width: 768px) and (max-width: 1024px) {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 7px;
    flex: 0 0 auto;
    white-space: nowrap;

    ${bl} {
      position: static;
      transform: none;
      white-space: nowrap;
    }

    ${vl} {
      position: static;
      display: block;
      flex: 0 0 14px;
      width: 14px;
      height: 14px;
    }
  }

  @media (min-width: 320px) and (max-width: 767px) {
    position: absolute;
    top: 28px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 7px;
    width: max-content;
    white-space: nowrap;
  }
`;const Pl=n.p+"static/media/grafic.e2a18d7acd959a292bd561ac18aa0983.svg";const Ol=n.p+"static/media/calendar.d58d6bfbc2c68ee135620551a62695bf.svg";const Rl=n.p+"static/media/calculator.548cfa77d066c8000a1216da93e9d1fb.svg";const $l=n.p+"static/media/delete.643fb4911d069dbc89355eaaaba02bf5.svg",Ll=()=>{const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},jl=["\u0421\u0406\u0427\u0415\u041d\u042c","\u041b\u042e\u0422\u0418\u0419","\u0411\u0415\u0420\u0415\u0417\u0415\u041d\u042c","\u041a\u0412\u0406\u0422\u0415\u041d\u042c","\u0422\u0420\u0410\u0412\u0415\u041d\u042c","\u0427\u0415\u0420\u0412\u0415\u041d\u042c","\u041b\u0418\u041f\u0415\u041d\u042c","\u0421\u0415\u0420\u041f\u0415\u041d\u042c","\u0412\u0415\u0420\u0415\u0421\u0415\u041d\u042c","\u0416\u041e\u0412\u0422\u0415\u041d\u042c","\u041b\u0418\u0421\u0422\u041e\u041f\u0410\u0414","\u0413\u0420\u0423\u0414\u0415\u041d\u042c"],Il=({balance:e,setBalance:t})=>{const[n,r]=(0,s().useState)(""),[a,o]=(0,s().useState)(""),[i,u]=(0,s().useState)(Ll),[c,d]=(0,s().useState)(!1),[f,p]=(0,s().useState)(()=>{const e=localStorage.getItem("expenses");return e?JSON.parse(e):[]});(0,s().useEffect)(()=>{localStorage.setItem("expenses",JSON.stringify(f))},[f]);const h=(0,s().useRef)(null),m=new Date(`${i}T00:00:00`).toLocaleDateString("uk-UA"),[g,y]=(0,s().useState)(""),[b,v]=(0,s().useState)(!1),x=new Date,w=Array.from({length:6},(e,t)=>{const n=new Date(x.getFullYear(),x.getMonth()-t,1),r=n.getMonth(),a=n.getFullYear(),o=f.reduce((e,t)=>{const[,n,o]=t.date.split(".");return Number(n)===r+1&&Number(o)===a?e+Number(t.amount):e},0);return{month:jl[r],amount:o}}),k=()=>{v(e=>!e)};return(0,l().jsxs)(l().Fragment,{children:[(0,l().jsx)(ji,{src:Ol,alt:"\u043a\u0430\u043b\u0435\u043d\u0434\u0430\u0440",onClick:()=>{var e;d(!0),null===(e=h.current)||void 0===e||e.showPicker()}}),(0,l().jsx)(Ii,{children:m}),(0,l().jsx)("input",{ref:h,type:"date",value:i,onChange:e=>{u(e.target.value),d(!0)},style:{position:"absolute",width:"1px",height:"1px",opacity:0,pointerEvents:"none"}}),(0,l().jsxs)(Di,{$mobileFormOpen:c,children:[(0,l().jsx)(Fi,{className:"mobile-description",type:"text",placeholder:"\u041e\u043f\u0438\u0441 \u0442\u043e\u0432\u0430\u0440\u0443",value:a,onChange:e=>o(e.target.value)}),(0,l().jsx)(qi,{className:"mobile-first-divider"}),(0,l().jsx)(Ai,{className:"mobile-category",$selected:Boolean(g),onClick:k,children:g||"\u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0456\u044f \u0442\u043e\u0432\u0430\u0440\u0443"}),(0,l().jsx)(Ui,{className:"mobile-category-arrow",$open:b,onClick:k}),b&&(0,l().jsx)(Hi,{className:"mobile-category-dropdown",children:["\u0422\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442","\u041f\u0440\u043e\u0434\u0443\u043a\u0442\u0438","\u0417\u0434\u043e\u0440\u043e\u0432'\u044f","\u0410\u043b\u043a\u043e\u0433\u043e\u043b\u044c","\u0420\u043e\u0437\u0432\u0430\u0433\u0438","\u0412\u0441\u0435 \u0434\u043b\u044f \u0434\u043e\u043c\u0443","\u0422\u0435\u0445\u043d\u0456\u043a\u0430","\u041a\u043e\u043c\u0443\u043d\u0430\u043b\u043a\u0430, \u0437\u0432'\u044f\u0437\u043e\u043a","\u0421\u043f\u043e\u0440\u0442, \u0445\u043e\u0431\u0456","\u041d\u0430\u0432\u0447\u0430\u043d\u043d\u044f","\u0406\u043d\u0448\u0435"].map(e=>(0,l().jsx)(Bi,{onClick:()=>{y(e),v(!1)},children:e},e))}),(0,l().jsx)(Qi,{className:"mobile-second-divider"}),(0,l().jsx)(Mi,{className:"mobile-amount",type:"text",inputMode:"decimal",placeholder:"0,00",value:n,onChange:e=>r(e.target.value)}),(0,l().jsx)(Wi,{className:"mobile-calculator",src:Rl,alt:"\u043a\u0430\u043b\u044c\u043a\u0443\u043b\u044f\u0442\u043e\u0440"})]}),(0,l().jsx)(Xi,{$mobileFormOpen:c,onClick:()=>{const i=n.trim().replace(",",".");if(!a.trim()||!g||!i||!/^\d+(\.\d{1,2})?$/.test(i)||Number(i)<=0)return;const l={id:Date.now(),date:m,description:a.trim(),category:g,amount:Number(i)};p(e=>[...e,l]);const s=(Number(String(e).trim().replace(",","."))-Number(i)).toFixed(2);t(s),localStorage.setItem("balance",s),o(""),y(""),r(""),u(Ll()),v(!1),d(!1)},children:"\u0412\u0412\u0415\u0421\u0422\u0418"}),(0,l().jsx)(Yi,{$mobileFormOpen:c,onClick:()=>{p([])},children:"\u041e\u0427\u0418\u0421\u0422\u0418\u0422\u0418"}),(0,l().jsxs)(Gi,{children:[(0,l().jsx)(Zi,{children:"\u0414\u0410\u0422\u0410"}),(0,l().jsx)(el,{children:"\u041e\u041f\u0418\u0421"}),(0,l().jsx)(tl,{children:"\u041a\u0410\u0422\u0415\u0413\u041e\u0420\u0406\u042f"}),(0,l().jsx)(nl,{children:"\u0421\u0423\u041c\u0410"})]}),(0,l().jsx)(Ki,{$mobileFormOpen:c,children:Array.from({length:Math.max(9,f.length)}).map((e,t)=>{const n=f[t];return(0,l().jsx)(rl,{children:n&&(0,l().jsxs)(l().Fragment,{children:[(0,l().jsx)(al,{children:n.date}),(0,l().jsx)(ol,{children:n.description}),(0,l().jsx)(il,{children:n.category}),(0,l().jsxs)(ll,{children:["-",n.amount.toFixed(2).replace(".",",")]}),(0,l().jsx)(sl,{src:$l,alt:"\u0432\u0438\u0434\u0430\u043b\u0438\u0442\u0438",onClick:()=>{return e=n.id,void p(t=>t.filter(t=>t.id!==e));var e}})]})},(null===n||void 0===n?void 0:n.id)||`empty-${t}`)})}),(0,l().jsxs)(ul,{children:[(0,l().jsx)(dl,{$top:0,children:(0,l().jsx)(cl,{children:"\u0417\u0412\u0415\u0414\u0415\u041d\u041d\u042f"})}),w.map((e,t)=>(0,l().jsxs)(dl,{$top:40*(t+1),children:[(0,l().jsx)(fl,{children:e.month}),(0,l().jsx)(pl,{children:e.amount.toFixed(2).replace(".",",")})]},e.month))]})]})},Dl=()=>{const e=new Date;return`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,"0")}-${String(e.getDate()).padStart(2,"0")}`},Fl=["\u0421\u0406\u0427\u0415\u041d\u042c","\u041b\u042e\u0422\u0418\u0419","\u0411\u0415\u0420\u0415\u0417\u0415\u041d\u042c","\u041a\u0412\u0406\u0422\u0415\u041d\u042c","\u0422\u0420\u0410\u0412\u0415\u041d\u042c","\u0427\u0415\u0420\u0412\u0415\u041d\u042c","\u041b\u0418\u041f\u0415\u041d\u042c","\u0421\u0415\u0420\u041f\u0415\u041d\u042c","\u0412\u0415\u0420\u0415\u0421\u0415\u041d\u042c","\u0416\u041e\u0412\u0422\u0415\u041d\u042c","\u041b\u0418\u0421\u0422\u041e\u041f\u0410\u0414","\u0413\u0420\u0423\u0414\u0415\u041d\u042c"],Al=({balance:e,setBalance:t})=>{const[n,r]=(0,s().useState)(""),[a,o]=(0,s().useState)(""),[i,u]=(0,s().useState)(Dl),[c,d]=(0,s().useState)(!1),[f,p]=(0,s().useState)(()=>{const e=localStorage.getItem("incomes");return e?JSON.parse(e):[]});(0,s().useEffect)(()=>{localStorage.setItem("incomes",JSON.stringify(f))},[f]);const h=(0,s().useRef)(null),m=new Date(`${i}T00:00:00`).toLocaleDateString("uk-UA"),[g,y]=(0,s().useState)(""),[b,v]=(0,s().useState)(!1),x=new Date,w=Array.from({length:6},(e,t)=>{const n=new Date(x.getFullYear(),x.getMonth()-t,1),r=n.getMonth(),a=n.getFullYear(),o=f.reduce((e,t)=>{const[,n,o]=t.date.split(".");return Number(n)===r+1&&Number(o)===a?e+Number(t.amount):e},0);return{month:Fl[r],amount:o}}),k=()=>{v(e=>!e)};return(0,l().jsxs)(l().Fragment,{children:[(0,l().jsx)(ji,{src:Ol,alt:"\u043a\u0430\u043b\u0435\u043d\u0434\u0430\u0440",onClick:()=>{var e;d(!0),null===(e=h.current)||void 0===e||e.showPicker()}}),(0,l().jsx)(Ii,{children:m}),(0,l().jsx)("input",{ref:h,type:"date",value:i,onChange:e=>{u(e.target.value),d(!0)},style:{position:"absolute",width:"1px",height:"1px",opacity:0,pointerEvents:"none"}}),(0,l().jsxs)(Di,{$mobileFormOpen:c,children:[(0,l().jsx)(Fi,{className:"mobile-description",type:"text",placeholder:"\u041e\u043f\u0438\u0441 \u043f\u0440\u0438\u0431\u0443\u0442\u043a\u0443",value:a,onChange:e=>o(e.target.value)}),(0,l().jsx)(qi,{className:"mobile-first-divider"}),(0,l().jsx)(Ai,{className:"mobile-category",$selected:Boolean(g),onClick:k,children:g||"\u041a\u0430\u0442\u0435\u0433\u043e\u0440\u0456\u044f \u043f\u0440\u0438\u0431\u0443\u0442\u043a\u0443"}),(0,l().jsx)(Ui,{className:"mobile-category-arrow",$open:b,onClick:k}),b&&(0,l().jsx)(Hi,{className:"mobile-category-dropdown",children:["\u0417\u0430\u0440\u043f\u043b\u0430\u0442\u0430","\u0411\u043e\u043d\u0443\u0441\u0438","\u041f\u043e\u0434\u0430\u0440\u0443\u043d\u043a\u0438","\u041f\u0440\u043e\u0434\u0430\u0436","\u041f\u0456\u0434\u0440\u043e\u0431\u0456\u0442\u043e\u043a","\u0406\u043d\u0448\u0435"].map(e=>(0,l().jsx)(Bi,{onClick:()=>{y(e),v(!1)},children:e},e))}),(0,l().jsx)(Qi,{className:"mobile-second-divider"}),(0,l().jsx)(Mi,{className:"mobile-amount",type:"text",inputMode:"decimal",placeholder:"0,00",value:n,onChange:e=>r(e.target.value)}),(0,l().jsx)(Wi,{className:"mobile-calculator",src:Rl,alt:"\u043a\u0430\u043b\u044c\u043a\u0443\u043b\u044f\u0442\u043e\u0440"})]}),(0,l().jsx)(Xi,{$mobileFormOpen:c,onClick:()=>{const i=n.trim().replace(",",".");if(!a.trim()||!g||!i||!/^\d+(\.\d{1,2})?$/.test(i)||Number(i)<=0)return;const l={id:Date.now(),date:m,description:a.trim(),category:g,amount:Number(i)};p(e=>[...e,l]);const s=(Number(String(e).trim().replace(",","."))+Number(i)).toFixed(2);t(s),localStorage.setItem("balance",s),o(""),y(""),r(""),u(Dl()),v(!1),d(!1)},children:"\u0412\u0412\u0415\u0421\u0422\u0418"}),(0,l().jsx)(Yi,{$mobileFormOpen:c,onClick:()=>{p([])},children:"\u041e\u0427\u0418\u0421\u0422\u0418\u0422\u0418"}),(0,l().jsxs)(Gi,{children:[(0,l().jsx)(Zi,{children:"\u0414\u0410\u0422\u0410"}),(0,l().jsx)(el,{children:"\u041e\u041f\u0418\u0421"}),(0,l().jsx)(tl,{children:"\u041a\u0410\u0422\u0415\u0413\u041e\u0420\u0406\u042f"}),(0,l().jsx)(nl,{children:"\u0421\u0423\u041c\u0410"})]}),(0,l().jsx)(Ki,{$mobileFormOpen:c,children:Array.from({length:Math.max(9,f.length)}).map((e,t)=>{const n=f[t];return(0,l().jsx)(rl,{children:n&&(0,l().jsxs)(l().Fragment,{children:[(0,l().jsx)(al,{children:n.date}),(0,l().jsx)(ol,{children:n.description}),(0,l().jsx)(il,{children:n.category}),(0,l().jsx)(hl,{children:n.amount.toFixed(2).replace(".",",")}),(0,l().jsx)(sl,{src:$l,alt:"\u0432\u0438\u0434\u0430\u043b\u0438\u0442\u0438",onClick:()=>{return e=n.id,void p(t=>t.filter(t=>t.id!==e));var e}})]})},(null===n||void 0===n?void 0:n.id)||`empty-${t}`)})}),(0,l().jsxs)(ul,{children:[(0,l().jsx)(dl,{$top:0,children:(0,l().jsx)(cl,{children:"\u0417\u0412\u0415\u0414\u0415\u041d\u041d\u042f"})}),w.map((e,t)=>(0,l().jsxs)(dl,{$top:40*(t+1),children:[(0,l().jsx)(fl,{children:e.month}),(0,l().jsx)(pl,{children:e.amount.toFixed(2).replace(".",",")})]},e.month))]})]})},Ml=()=>{const[e,t]=(0,s().useState)("expenses"),n=je(),[r,a]=(0,s().useState)(()=>localStorage.getItem("balance")||"00.00");return(0,l().jsxs)(Zo,{children:[(0,l().jsx)(Jo,{}),(0,l().jsxs)(Oi,{children:[(0,l().jsxs)(Cl,{children:[(0,l().jsxs)(Nl,{children:[(0,l().jsx)(ml,{children:"\u0411\u0430\u043b\u0430\u043d\u0441:"}),(0,l().jsxs)(wl,{children:[(0,l().jsx)(gl,{type:"text",value:r,onChange:e=>{a(e.target.value)}}),(0,l().jsx)(kl,{children:"UAH"}),(0,l().jsxs)(xl,{children:[(0,l().jsx)(Sl,{children:"\u041f\u0440\u0438\u0432\u0456\u0442! \u0414\u043b\u044f \u043f\u043e\u0447\u0430\u0442\u043a\u0443 \u0440\u043e\u0431\u043e\u0442\u0438 \u0432\u043d\u0435\u0441\u0456\u0442\u044c \u0441\u0432\u0456\u0439 \u043f\u043e\u0442\u043e\u0447\u043d\u0438\u0439 \u0431\u0430\u043b\u0430\u043d\u0441 \u0440\u0430\u0445\u0443\u043d\u043a\u0443!"}),(0,l().jsx)(_l,{children:"\u0412\u0438 \u043d\u0435 \u043c\u043e\u0436\u0435\u0442\u0435 \u0432\u0438\u0442\u0440\u0430\u0447\u0430\u0442\u0438 \u0433\u0440\u043e\u0448\u0456, \u043f\u043e\u043a\u0438 \u0457\u0445 \u0443 \u0412\u0430\u0441 \u043d\u0435\u043c\u0430\u0454 :)"})]})]}),(0,l().jsx)(yl,{onClick:()=>{const e=r.trim().replace(",",".");""!==e&&/^\d+(\.\d{1,2})?$/.test(e)&&(a(e),localStorage.setItem("balance",e))},children:"\u041f\u0406\u0414\u0422\u0412\u0415\u0420\u0414\u0418\u0422\u0418"})]}),(0,l().jsxs)(zl,{children:[(0,l().jsx)(bl,{onClick:()=>n("/report"),children:"\u041f\u0435\u0440\u0435\u0439\u0442\u0438 \u0434\u043e \u0440\u043e\u0437\u0440\u0430\u0445\u0443\u043d\u043a\u0456\u0432"}),(0,l().jsx)(vl,{src:Pl,alt:"\u0440\u043e\u0437\u0440\u0430\u0445\u0443\u043d\u043a\u0438"})]})]}),(0,l().jsxs)(Ri,{children:[(0,l().jsx)($i,{$active:"expenses"===e,onClick:()=>t("expenses"),children:"\u0412\u0418\u0422\u0420\u0410\u0422\u0418"}),(0,l().jsx)(Li,{$active:"income"===e,onClick:()=>t("income"),children:"\u0414\u041e\u0425\u0406\u0414"}),"expenses"===e?(0,l().jsx)(Il,{balance:r,setBalance:a}):(0,l().jsx)(Al,{balance:r,setBalance:a})]})]}),(0,l().jsxs)(Tl,{children:[(0,l().jsx)(El,{src:Ci,alt:"",$top:146.32,$left:10,$rotate:0}),(0,l().jsx)(El,{src:zi,alt:"",$top:224.33,$left:144.01,$rotate:8.89})]})]})},Ul=Ua(ei)`
  @media (min-width: 320px) and (max-width: 767px) {
    height: auto;
    min-height: 780px;
    overflow: visible;
    padding-bottom: 100px;
    box-sizing: border-box;
  }
`,Hl=(Ua.div`
  position: relative;
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
  overflow: visible;

  @media (min-width: 320px) and (max-width: 767px) {
    overflow: visible;
  }
`,Ua.div`
  position: absolute;
  top: 56px;
  left: 0;
  width: 100%;
  height: 500px;
  background: #f5f6fb;
  border-bottom-left-radius: 100px;
`,Ua.div`
  position: relative;
  width: 1060px;
  max-width: calc(100% - 40px);
  margin: 0 auto;
  padding-top: 20px;
  padding-bottom: 40px;

  @media (min-width: 768px) and (max-width: 1100px) {
    width: calc(100% - 40px);
    max-width: none;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    width: calc(100% - 24px);
    max-width: none;
    padding-top: 12px;
    padding-bottom: 120px;
  }
`),Bl=Ua.div`
  height: 82px;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;

  @media (min-width: 320px) and (max-width: 767px) {
    height: 240px;
  }
`,Wl=Ua.button`
  position: absolute;
  left: 0;
  top: 16px;

  display: flex;
  align-items: center;
  gap: 8px;

  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;

  color: #52555fb2;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;

  @media (min-width: 768px) and (max-width: 1100px) {
    gap: 6px;
    font-size: 11px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    gap: 0;
    font-size: 0;
    letter-spacing: 0;
  }
`,Vl=Ua.div`
  position: absolute;
  top: 16px;
  left: 370px;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.24px;
  color: #52555fb2;

  @media (min-width: 768px) and (max-width: 1100px) {
    left: calc(50% - 170px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 125px;
    left: 50%;
    transform: translateX(-50%);
    font-size: 12px;
  }
`,ql=Ua.input`
  position: absolute;
  top: 0;
  left: 0;

  width: 125px;
  height: 44px;
  padding: 0 5px;
  box-sizing: border-box;

  border: 2px solid #ffffff;
  border-radius: 16px;
  background-color: #f5f6fb;

  display: flex;
  align-items: center;
  justify-content: center;

  text-align: center;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.24px;
  color: #000000;
  outline: none;

  @media (min-width: 320px) and (max-width: 767px) {
    width: 125px;
    height: 42px;
  }
`,Ql=Ua.button`
  position: absolute;
  top: 2px;
  left: 605px;

  width: 125px;
  height: 44px;
  padding: 0;

  border: 2px solid #ffffff;
  border-radius: 16px;
  background-color: #f5f6fb;

  display: flex;
  align-items: center;
  justify-content: center;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  color: #52555fb2;

  @media (min-width: 768px) and (max-width: 1100px) {
    left: calc(50% + 80px);
    width: 110px;
    font-size: 10px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`,Xl=Ua.div`
  position: absolute;
  z-index: 11;
  top: 60px;
  left: 2px;
  width: 294px;
  padding: 30px;
  box-sizing: border-box;

  background: linear-gradient(to bottom right, #1d346a, #031634);
  border-radius: 30px;
  color: #ffffff;

  font-family: "Roboto", sans-serif;
  font-size: 14px;
  line-height: 20px;

  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease;

  &::before {
    content: "";
    position: absolute;
    top: -11px;
    left: 50px;
    border-left: 12px solid transparent;
    border-right: 12px solid transparent;
    border-bottom: 12px solid #1d346a;
  }
`,Yl=Ua.div`
  position: absolute;
  top: 2px;
  left: 460px;
  width: 125px;
  height: 44px;
  z-index: 10;

  &:hover ${Xl} {
    opacity: 1;
    visibility: visible;
  }

  @media (min-width: 768px) and (max-width: 1100px) {
    left: calc(50% - 65px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 150px;
    left: 50%;
    transform: translateX(-50%);
  }
`,Gl=Ua.span`
  position: absolute;
  top: 0;
  right: 17px;
  height: 44px;
  display: flex;
  align-items: center;

  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 700;
  color: #000000;
  pointer-events: none;
`,Kl=Ua.div`
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 400;
  line-height: 20px;
`,Jl=Ua.div`
  margin-top: 7px;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  line-height: 16px;
`,Zl=Ua.div`
  position: absolute;
  left: 930px;
  top: 0;
  width: 130px;
  height: 50px;

  @media (min-width: 768px) and (max-width: 1100px) {
    left: auto;
    right: 0;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 55px;
    left: 50%;
    right: auto;
    transform: translateX(-50%);
  }
`,es=Ua.div`
  position: absolute;
  left: 15px;
  top: 0;

  color: #52555fb2;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;
`,ts=Ua.div`
  position: static;
`,ns=Ua.button`
  position: absolute;
  left: ${({$direction:e})=>"left"===e?"5px":"115px"};
  top: 27px;

  width: 10px;
  height: 14px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: 2px;
    left: ${({$direction:e})=>"left"===e?"3px":"1px"};
    width: 6px;
    height: 6px;
    border-top: 2px solid #ff751d;
    border-right: 2px solid #ff751d;
    transform: ${({$direction:e})=>"left"===e?"rotate(-135deg)":"rotate(45deg)"};
  }
`,rs=Ua.div`
  position: absolute;
  left: 35px;
  top: 25px;
  width: 60px;

  color: #000000;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.28px;
  line-height: 16px;
  text-align: center;
`,as=Ua.div`
  position: absolute;
  top: 100px;
  left: 50%;
  transform: translateX(-50%);

  width: 1060px;
  height: 50px;
  box-sizing: border-box;

  background: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px 0px #aab2c533;

  display: flex;
  align-items: center;
  justify-content: center;

  @media (min-width: 768px) and (max-width: 1100px) {
    width: 100%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 260px;
    left: 0;
    transform: none;
    width: 100%;
    height: 68px;
    border-radius: 20px;
  }
`,os=Ua.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  flex: 1;

  &:first-child {
    transform: translateX(180px);
  }

  &:last-child {
    transform: translateX(-180px);
  }

  @media (min-width: 768px) and (max-width: 1100px) {
    &:first-child {
      transform: translateX(clamp(0px, 8vw, 100px));
    }

    &:last-child {
      transform: translateX(clamp(-100px, -8vw, 0px));
    }
  }

  @media (min-width: 320px) and (max-width: 767px) {
    flex-direction: column;
    gap: 4px;

    &:first-child,
    &:last-child {
      transform: none;
    }
  }
`,is=Ua.span`
  color: #52555f;
  font:
    700 12px Roboto,
    sans-serif;

  @media (min-width: 320px) and (max-width: 767px) {
    font-size: 10px;
  }
`,ls=Ua.span`
  color: ${({$type:e})=>"income"===e?"#407946":"#eb1930"};
  font:
    900 12px Roboto,
    sans-serif;

  @media (min-width: 320px) and (max-width: 767px) {
    font-size: 10px;
    white-space: nowrap;
  }
`,ss=Ua.div`
  width: 1px;
  height: 24px;
  background: #e7eaf2;

  @media (min-width: 320px) and (max-width: 767px) {
    height: 38px;
  }
`,us=Ua.div`
  position: relative;
  top: 80px;
  left: 0;

  width: 1060px;
  height: 358px;

  margin: 0 auto;
  box-sizing: border-box;

  background: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px 0px #aab2c533;

  @media (min-width: 768px) and (max-width: 1100px) {
    width: 100%;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 80px;
    width: 100%;
    height: auto;
    min-height: 300px;
    padding: 65px 12px 22px;
    border-radius: 22px;
  }
`,cs=Ua.div`
  position: absolute;
  top: 20px;
  left: 0;

  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
`,ds=Ua.button`
  position: relative;
  width: 10px;
  height: 14px;
  padding: 0;
  border: none;
  background: transparent;
  cursor: pointer;

  &::before {
    content: "";
    position: absolute;
    top: 3px;
    left: ${({$direction:e})=>"left"===e?"4px":"0px"};
    width: 6px;
    height: 6px;
    border-top: 2px solid #ff751d;
    border-right: 2px solid #ff751d;
    transform: ${({$direction:e})=>"left"===e?"rotate(-135deg)":"rotate(45deg)"};
  }
`,fs=Ua.span`
  color: #000000;
  font-family: "Roboto", sans-serif;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.28px;
`,ps=Ua.div`
  position: absolute;
  top: 75px;
  left: 250px;
  width: 560px;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  column-gap: 12px;
  row-gap: 30px;

  @media (min-width: 768px) and (max-width: 1100px) {
    left: 50%;
    transform: translateX(-50%);
    width: min(560px, calc(100% - 60px));
    column-gap: 8px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    position: relative;
    top: auto;
    left: auto;
    transform: none;
    width: 100%;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: 6px;
    row-gap: 28px;
  }
`,hs=Ua.div`
  grid-column: span 1;
  min-width: 0;
  height: 105px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: center;
  cursor: pointer;

  &:nth-child(n + 7) {
    position: relative;
    left: -40px;
    top: 0;
  }

  &:nth-child(7) {
    grid-column-start: 2;
    transform: translateX(-10px);
  }

  @media (min-width: 320px) and (max-width: 767px) {
  position: static;
  left: auto;
  top: auto;
  transform: none;
  grid-column: auto;
  height: 92px;

  &:nth-child(n + 7) {
    position: static;
    left: auto;
    top: auto;
  }

  &:nth-child(7) {
    grid-column-start: auto;
    transform: none;
  }

  &:nth-child(3n) {
    position: relative;
  }

 &:nth-child(3n):not(:last-child)::after {
    content: "";
    position: absolute;
    left: calc(-200% - 12px);
    bottom: -15px;
    width: calc(300% + 12px);
    height: 1px;
    background-color: #e0e5eb;
  }

  &:nth-child(10):nth-last-child(2) {
    grid-column: 1;
    transform: translateX(35%);
  }

  &:nth-child(11):last-child {
    grid-column: 3;
    transform: translateX(-35%);
  }
}
  }
`,ms=Ua.div`
  height: 16px;
  margin-bottom: 5px;

  color: #52555f;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.48px;

  @media (min-width: 768px) and (max-width: 1100px) {
    font-size: 11px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    font-size: 10px;
    letter-spacing: 0;
    white-space: nowrap;
  }
`,gs=Ua.img`
  width: 42px;
  height: 42px;
  object-fit: contain;
  margin-bottom: 5px;
  filter: ${({$active:e})=>e?"brightness(0) saturate(100%) invert(55%) sepia(93%) saturate(1900%) hue-rotate(344deg) brightness(102%)":"brightness(0)"};

  @media (min-width: 768px) and (max-width: 1100px) {
    width: 38px;
    height: 38px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    width: 34px;
    height: 34px;
  }
`,ys=Ua.div`
  max-width: 100%;
  color: #52555f;
  font-family: "Roboto", sans-serif;
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.24px;
  text-transform: uppercase;
  text-align: center;
  color: ${({$active:e})=>e?"#FF751D":"#52555f"};

  @media (min-width: 768px) and (max-width: 1100px) {
    font-size: 11px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    font-size: 9px;
    letter-spacing: 0;
    line-height: 12px;
    overflow-wrap: anywhere;
  }
`,bs=Ua.span`
  display: inline-block;
  width: 18px;
  height: 12px;
  color: #ff751d;
  font-size: 18px;
  line-height: 12px;
`,vs=Ua.img`
  position: absolute;
  width: 84px;
  height: 84px;
  top: ${({$top:e})=>e}px;
  left: ${({$left:e})=>e}px;
  transform: rotate(${({$rotate:e})=>e}deg);
`,xs=Ua.div`
  position: relative;
  width: 100%;
  height: 200px;
  margin-top: 40px;
`,ws=Ua.div`
  position: relative;
  top: 80px;
  width: 850px;
  max-width: 100%;
  height: 340px;
  margin: 24px auto 0;
  padding: 30px 40px 20px;
  box-sizing: border-box;

  background: #ffffff;
  border-radius: 30px;
  box-shadow: 0px 10px 60px 0px #aab2c533;

  @media (min-width: 768px) and (max-width: 1100px) {
    width: 100%;
    padding-left: 25px;
    padding-right: 25px;
  }

  @media (min-width: 320px) and (max-width: 767px) {
    top: 80px;
    width: 100%;
    height: auto;
    min-height: 150px;
    margin: 20px auto 0;
    padding: 20px 14px;
    border-radius: 22px;
  }
`,ks=Ua.div`
  position: relative;
  width: 100%;
  height: 285px;
  overflow-x: auto;
  overflow-y: hidden;

  @media (min-width: 320px) and (max-width: 767px) {
    height: auto;
    overflow: visible;
  }
`,Ss=Ua.div`
  position: absolute;
  inset: 0 0 0 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  @media (min-width: 320px) and (max-width: 767px) {
    display: none;
  }
`,_s=Ua.div`
  width: 100%;
  height: 1px;
  background: #e9edf5;
`,Es=Ua.div`
  position: absolute;
  top: 0;
  left: 0;
  height: 250px;
  min-width: ${({$minWidth:e})=>`${e}px`};
  display: flex;
  align-items: flex-end;
  gap: 12px;

  @media (min-width: 320px) and (max-width: 767px) {
    position: relative;
    top: auto;
    left: auto;
    height: auto;
    min-width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: 14px;
  }
`,Ts=Ua.div`
  position: relative;
  flex: 1;
  min-width: 45px;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;

  @media (min-width: 320px) and (max-width: 767px) {
    position: relative;
    flex: none;
    min-width: 0;
    width: 100%;
    height: 42px;
    display: block;
  }
`,Cs=Ua.div`
  position: absolute;
  bottom: ${({$height:e})=>e+7}px;
  left: 50%;
  transform: translateX(-50%);
  white-space: nowrap;
  color: #52555f;
  font-family: "Roboto", sans-serif;
  font-size: 11px;
  font-weight: 400;

  @media (min-width: 320px) and (max-width: 767px) {
    position: absolute;
    top: 0;
    right: 0;
    bottom: auto;
    left: auto;
    transform: none;
    margin: 0;
    font-size: 9px;
    line-height: 12px;
  }
`,Ns=Ua.div`
  width: 30px;
  height: ${({$height:e})=>e}px;
  min-height: 3px;
  background: ${({$orange:e})=>e?"#FF751D":"#FFD8BD"};
  border-radius: 9px 9px 0 0;

  @media (min-width: 320px) and (max-width: 767px) {
    position: absolute;
    top: 20px;
    left: -1%;
    width: ${({$width:e})=>`${Math.max(.7*(e||8),6)}%`};
    height: 12px;
    min-height: 12px;
    border-radius: 8px;
  }
`,zs=Ua.div`
  position: absolute;
  top: calc(100% + 7px);
  left: 50%;
  transform: translateX(-50%);
  max-width: 75px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: #52555f;
  font-family: "Roboto", sans-serif;
  font-size: 10px;
  text-align: center;

  @media (min-width: 320px) and (max-width: 767px) {
    position: absolute;
    top: 0;
    left: 0;
    transform: none;
    width: 70%;
    max-width: 70%;
    text-align: left;
    font-size: 9px;
    line-height: 12px;
  }
`;const Ps=n.p+"static/media/products_black.f9199b2f831d51c0bc97c701e7378150.svg";const Os=n.p+"static/media/cocktail.3f0328fc799412b135e2d74f434ef07a.svg";const Rs=n.p+"static/media/kite.e143bd6e491c3ee1672aa9f91eab74cf.svg";const $s=n.p+"static/media/hands.df2d55910603a729f966956f3f7c332f.svg";const Ls=n.p+"static/media/car.f955ba480e6211d70e1715176dfa83c2.svg";const js=n.p+"static/media/couch.4cb962eebcc2ca8378b86b1c04c9ab69.svg";const Is=n.p+"static/media/tools.411e6e82b13f8d5518b12773219064b6.svg";const Ds=n.p+"static/media/invoice.cdf7381937c15ad184248ddce7766f17.svg";const Fs=n.p+"static/media/clay.51a9862dadf2375bba053bfa6f6d5aed.svg";const As=n.p+"static/media/book.bfed210772041c369519ad196e6a2d70.svg";const Ms=n.p+"static/media/ufo.b68eef1b7a483bc1b7e79625bc53a8b7.svg";const Us=n.p+"static/media/salary_black.1218539c06777db218230dd2f16d2c0e.svg";const Hs=n.p+"static/media/salary2.cac9b098125bedde2334c8dc88ac730a.svg",Bs=["\u0421\u0406\u0427\u0415\u041d\u042c","\u041b\u042e\u0422\u0418\u0419","\u0411\u0415\u0420\u0415\u0417\u0415\u041d\u042c","\u041a\u0412\u0406\u0422\u0415\u041d\u042c","\u0422\u0420\u0410\u0412\u0415\u041d\u042c","\u0427\u0415\u0420\u0412\u0415\u041d\u042c","\u041b\u0418\u041f\u0415\u041d\u042c","\u0421\u0415\u0420\u041f\u0415\u041d\u042c","\u0412\u0415\u0420\u0415\u0421\u0415\u041d\u042c","\u0416\u041e\u0412\u0422\u0415\u041d\u042c","\u041b\u0418\u0421\u0422\u041e\u041f\u0410\u0414","\u0413\u0420\u0423\u0414\u0415\u041d\u042c"],Ws=[{name:"\u041f\u0440\u043e\u0434\u0443\u043a\u0442\u0438",icon:Ps},{name:"\u0410\u043b\u043a\u043e\u0433\u043e\u043b\u044c",icon:Os},{name:"\u0420\u043e\u0437\u0432\u0430\u0433\u0438",icon:Rs},{name:"\u0417\u0434\u043e\u0440\u043e\u0432'\u044f",icon:$s},{name:"\u0422\u0440\u0430\u043d\u0441\u043f\u043e\u0440\u0442",icon:Ls},{name:"\u0412\u0441\u0435 \u0434\u043b\u044f \u0434\u043e\u043c\u0443",icon:js},{name:"\u0422\u0435\u0445\u043d\u0456\u043a\u0430",icon:Is},{name:"\u041a\u043e\u043c\u0443\u043d\u0430\u043b\u043a\u0430, \u0437\u0432'\u044f\u0437\u043e\u043a",icon:Ds},{name:"\u0421\u043f\u043e\u0440\u0442, \u0445\u043e\u0431\u0456",icon:Fs},{name:"\u041d\u0430\u0432\u0447\u0430\u043d\u043d\u044f",icon:As},{name:"\u0406\u043d\u0448\u0435",icon:Ms}],Vs=[{name:"\u0417\u0430\u0440\u043f\u043b\u0430\u0442\u0430",icon:Us},{name:"\u0411\u043e\u043d\u0443\u0441\u0438",icon:Hs},{name:"\u041f\u043e\u0434\u0430\u0440\u0443\u043d\u043a\u0438",icon:Us},{name:"\u041f\u0440\u043e\u0434\u0430\u0436",icon:Hs},{name:"\u041f\u0456\u0434\u0440\u043e\u0431\u0456\u0442\u043e\u043a",icon:Us},{name:"\u0406\u043d\u0448\u0435",icon:Hs}],qs=e=>e.toLocaleString("uk-UA",{minimumFractionDigits:2,maximumFractionDigits:2}),Qs=e=>{try{return JSON.parse(localStorage.getItem(e))||[]}catch{return[]}},Xs=()=>{const e=je(),[t,n]=(0,s().useState)(()=>localStorage.getItem("balance")||"00.00"),[r,a]=(0,s().useState)(()=>new Date),[o,i]=(0,s().useState)("expenses"),u=Qs("expenses"),[c,d]=(0,s().useState)(null),f=Qs("incomes"),p=r.getMonth()+1,h=r.getFullYear(),m=e=>{if(!e.date)return!1;const[,t,n]=e.date.split(".");return Number(t)===p&&Number(n)===h},g=u.filter(m),y=f.filter(m),b=g.reduce((e,t)=>e+Number(t.amount),0),v=y.reduce((e,t)=>e+Number(t.amount),0),x="expenses"===o?g:y,w=("expenses"===o?Ws:Vs).map(e=>{const t=x.filter(t=>t.category===e.name).reduce((e,t)=>e+Number(t.amount),0);return{...e,amount:t}}),k=c?x.filter(e=>e.category===c):[],S=Math.max(...k.map(e=>Number(e.amount)),0),_=e=>{a(t=>new Date(t.getFullYear(),t.getMonth()+e,1))},E=()=>{i(e=>"expenses"===e?"incomes":"expenses"),d(null)};return(0,l().jsx)(l().Fragment,{children:(0,l().jsxs)(Zo,{children:[(0,l().jsx)(Jo,{}),(0,l().jsx)(Ul,{children:(0,l().jsxs)(Hl,{children:[(0,l().jsxs)(Bl,{children:[(0,l().jsxs)(Wl,{onClick:()=>e("/transactions"),children:[(0,l().jsx)(bs,{children:"\u2190"}),"\u041f\u043e\u0432\u0435\u0440\u043d\u0443\u0442\u0438\u0441\u044c \u043d\u0430 \u0433\u043e\u043b\u043e\u0432\u043d\u0443"]}),(0,l().jsx)(Vl,{children:"\u0411\u0430\u043b\u0430\u043d\u0441:"}),(0,l().jsxs)(Yl,{children:[(0,l().jsx)(ql,{type:"text",value:t,onChange:e=>n(e.target.value)}),(0,l().jsx)(Gl,{children:"UAH"}),(0,l().jsxs)(Xl,{children:[(0,l().jsx)(Kl,{children:"\u041f\u0440\u0438\u0432\u0456\u0442! \u0414\u043b\u044f \u043f\u043e\u0447\u0430\u0442\u043a\u0443 \u0440\u043e\u0431\u043e\u0442\u0438 \u0432\u043d\u0435\u0441\u0456\u0442\u044c \u0441\u0432\u0456\u0439 \u043f\u043e\u0442\u043e\u0447\u043d\u0438\u0439 \u0431\u0430\u043b\u0430\u043d\u0441 \u0440\u0430\u0445\u0443\u043d\u043a\u0443!"}),(0,l().jsx)(Jl,{children:"\u0412\u0438 \u043d\u0435 \u043c\u043e\u0436\u0435\u0442\u0435 \u0432\u0438\u0442\u0440\u0430\u0447\u0430\u0442\u0438 \u0433\u0440\u043e\u0448\u0456, \u043f\u043e\u043a\u0438 \u0457\u0445 \u0443 \u0412\u0430\u0441 \u043d\u0435\u043c\u0430\u0454 :)"})]})]}),(0,l().jsx)(Ql,{onClick:()=>{const e=t.trim().replace(",",".");if(""===e||!/^\d+(\.\d{1,2})?$/.test(e))return;const r=Number(e).toFixed(2);n(r),localStorage.setItem("balance",r)},children:"\u041f\u0406\u0414\u0422\u0412\u0415\u0420\u0414\u0418\u0422\u0418"}),(0,l().jsxs)(Zl,{children:[(0,l().jsx)(es,{children:"\u041f\u043e\u0442\u043e\u0447\u043d\u0438\u0439 \u043f\u0435\u0440\u0456\u043e\u0434"}),(0,l().jsxs)(ts,{children:[(0,l().jsx)(ns,{$direction:"left",onClick:()=>_(-1)}),(0,l().jsxs)(rs,{children:[Bs[r.getMonth()],(0,l().jsx)("br",{}),r.getFullYear()]}),(0,l().jsx)(ns,{$direction:"right",onClick:()=>_(1)})]})]})]}),(0,l().jsxs)(as,{children:[(0,l().jsxs)(os,{children:[(0,l().jsx)(is,{children:"\u0412\u0438\u0442\u0440\u0430\u0442\u0438:"}),(0,l().jsxs)(ls,{$type:"expense",children:["- ",qs(b)," \u0433\u0440\u043d."]})]}),(0,l().jsx)(ss,{}),(0,l().jsxs)(os,{children:[(0,l().jsx)(is,{children:"\u0414\u043e\u0445\u043e\u0434\u0438:"}),(0,l().jsxs)(ls,{$type:"income",children:["+ ",qs(v)," \u0433\u0440\u043d."]})]})]}),(0,l().jsxs)(us,{children:[(0,l().jsxs)(cs,{children:[(0,l().jsx)(ds,{$direction:"left",onClick:E,children:" "}),(0,l().jsx)(fs,{children:"expenses"===o?"\u0412\u0418\u0422\u0420\u0410\u0422\u0418":"\u0414\u041e\u0425\u041e\u0414\u0418"}),(0,l().jsx)(ds,{$direction:"right",onClick:E,children:" "})]}),(0,l().jsx)(ps,{children:w.map(e=>(0,l().jsxs)(hs,{$active:c===e.name,onClick:()=>{return t=e.name,void d(e=>e===t?null:t);var t},children:[(0,l().jsx)(ms,{children:qs(e.amount)}),(0,l().jsx)(gs,{src:e.icon,alt:e.name,$active:c===e.name}),(0,l().jsx)(ys,{$active:c===e.name,children:e.name})]},e.name))})]}),c&&(0,l().jsx)(ws,{children:(0,l().jsxs)(ks,{children:[(0,l().jsx)(Ss,{style:{minWidth:`${Math.max(65*k.length,0)}px`},children:Array.from({length:9}).map((e,t)=>(0,l().jsx)(_s,{},t))}),(0,l().jsx)(Es,{$minWidth:Math.max(65*k.length,0),children:k.length>0?k.map((e,t)=>{const n=(r=e.amount,0===S?3:Math.max(Number(r)/S*230,3));var r;const a=(e=>0===S?8:Math.max(Number(e)/S*100,8))(e.amount);return(0,l().jsxs)(Ts,{children:[(0,l().jsx)(zs,{children:e.description}),(0,l().jsx)(Ns,{$height:n,$width:a,$orange:t%3===0}),(0,l().jsxs)(Cs,{$height:n,children:[qs(Number(e.amount))," \u0433\u0440\u043d"]})]},e.id||t)}):(0,l().jsxs)(Ts,{children:[(0,l().jsx)(zs,{children:"\u041d\u0435\u043c\u0430\u0454 \u0434\u0430\u043d\u0438\u0445"}),(0,l().jsx)(Ns,{$height:3,$width:8,$orange:!0})]})})]})})]})}),(0,l().jsxs)(xs,{children:[(0,l().jsx)(vs,{src:Ci,alt:"",$top:146.32,$left:10,$rotate:0}),(0,l().jsx)(vs,{src:Ni,alt:"",$top:88.32,$left:1129,$rotate:0}),(0,l().jsx)(vs,{src:zi,alt:"",$top:224.33,$left:144.01,$rotate:8.89})]})]})})};const Ys=function(){return(0,l().jsx)(lo,{children:(0,l().jsxs)(Dt,{children:[(0,l().jsxs)(rt,{children:[(0,l().jsx)(tt,{path:"/",element:(0,l().jsx)(Pi,{})}),(0,l().jsx)(tt,{path:"/transactions",element:(0,l().jsx)(Ml,{})}),(0,l().jsx)(tt,{path:"/report",element:(0,l().jsx)(Xs,{})})]}),(0,l().jsx)(Ko,{position:"top-right",autoClose:3e3,theme:"light"})]})})};r().createRoot(document.getElementById("root")).render((0,l().jsx)(s().StrictMode,{children:(0,l().jsx)(Ys,{})}))})();
//# sourceMappingURL=main.9bab72b8.js.map