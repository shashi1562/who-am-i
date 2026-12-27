(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Ol(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Fe={},os=[],Zt=()=>{},ch=()=>!1,No=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Mo=t=>t.startsWith("onUpdate:"),Xe=Object.assign,Dl=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Gm=Object.prototype.hasOwnProperty,Se=(t,e)=>Gm.call(t,e),X=Array.isArray,On=t=>ei(t)==="[object Map]",qr=t=>ei(t)==="[object Set]",Qc=t=>ei(t)==="[object Date]",ae=t=>typeof t=="function",Ve=t=>typeof t=="string",It=t=>typeof t=="symbol",Me=t=>t!==null&&typeof t=="object",uh=t=>(Me(t)||ae(t))&&ae(t.then)&&ae(t.catch),dh=Object.prototype.toString,ei=t=>dh.call(t),qm=t=>ei(t).slice(8,-1),hh=t=>ei(t)==="[object Object]",Oo=t=>Ve(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,wi=Ol(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Km=1e4,Do=t=>{let e=Object.create(null),n=0;return s=>{const i=e[s];return i!==void 0?i:(++n>Km&&(e=Object.create(null),n=1),e[s]=t(s))}},Ym=/-\w/g,_t=Do(t=>t.replace(Ym,e=>e.slice(1).toUpperCase())),Jm=/\B([A-Z])/g,qn=Do(t=>t.replace(Jm,"-$1").toLowerCase()),Lo=Do(t=>t.charAt(0).toUpperCase()+t.slice(1)),ga=Do(t=>t?`on${Lo(t)}`:""),Xt=(t,e)=>!Object.is(t,e),Ur=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},fh=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},Ll=t=>{const e=parseFloat(t);return isNaN(e)?t:e},Qm=t=>{const e=Ve(t)?Number(t):NaN;return isNaN(e)?t:e};let Xc;const Fo=()=>Xc||(Xc=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Cs(t){if(X(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],i=Ve(s)?tg(s):Cs(s);if(i)for(const r in i)e[r]=i[r]}return e}else if(Ve(t)||Me(t))return t}const Xm=/;(?![^(]*\))/g,Zm=/:([^]+)/,eg=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function tg(t){const e={};return t.replace(eg,n=>n.startsWith("/*")?"":n).split(Xm).forEach(n=>{if(n){const s=n.split(Zm);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function xe(t){let e="";if(Ve(t))e=t;else if(X(t))for(let n=0;n<t.length;n++){const s=xe(t[n]);s&&(e+=s+" ")}else if(Me(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const ng="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",sg=Ol(ng);function ph(t){return!!t||t===""}function ig(t,e,n){if(t.length!==e.length)return!1;let s=!0;for(let i=0;s&&i<t.length;i++)s=$o(t[i],e[i],n);return s}function Zc(t,e,n){if(t.size!==e.size)return!1;const s=Array.from(e),i=new Uint8Array(s.length);for(const r of t){let o=-1;for(let a=0;a<s.length;a++)if(!i[a]&&$o(r,s[a],n)){o=a;break}if(o<0)return!1;i[o]=1}return!0}function rg(t,e,n){let s=On(t),i=On(e);if(s||i||(s=qr(t),i=qr(e),s||i))return s&&i?Zc(t,e,n):!1;const r=Object.keys(t).length,o=Object.keys(e).length;if(r!==o)return!1;for(const a in t){const l=Se(t,a),c=Se(e,a);if(l&&!c||!l&&c||!$o(t[a],e[a],n))return!1}return tu(t)===tu(e)}function eu(t,e,n,s){n||(n=[new Map,new Map]);const[i,r]=n;if(i.has(t)||r.has(e))return i.get(t)===e&&r.get(e)===t;i.set(t,e),r.set(e,t);const o=s(t,e,n);return i.delete(t),r.delete(e),o}function $o(t,e,n){if(t===e)return!0;let s=Qc(t),i=Qc(e);return s||i?s&&i?t.getTime()===e.getTime():!1:(s=It(t),i=It(e),s||i?t===e:(s=X(t),i=X(e),s||i?s&&i?eu(t,e,n,ig):!1:(s=Me(t),i=Me(e),s||i?!s||!i?!1:eu(t,e,n,rg):String(t)===String(e))))}function tu(t){return Object.getPrototypeOf(t)===null&&t[Symbol.toPrimitive]==null&&typeof t.toString!="function"&&typeof t.valueOf!="function"?ei(t):String(t)}const mh=t=>!!(t&&t.__v_isRef===!0),C=t=>Ve(t)?t:t==null?"":X(t)||Me(t)&&(t.toString===dh||!ae(t.toString))?mh(t)?C(t.value):JSON.stringify(t,gh,2):String(t),gh=(t,e)=>mh(e)?gh(t,e.value):On(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,i],r)=>(n[_a(s,r)+" =>"]=i,n),{})}:qr(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>_a(n))}:It(e)?_a(e):Me(e)&&!X(e)&&!hh(e)?String(e):e,_a=(t,e="")=>{var n;return It(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Qe;class Fl{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Qe&&(Qe.active?(this.parent=Qe,this.index=(Qe.scopes||(Qe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const i=this.scopes.slice();for(e=0,n=i.length;e<n;e++)i[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=Qe;try{return Qe=this,e()}finally{Qe=n}}}on(){++this._on===1&&(this.prevScope=Qe,Qe=this)}off(){if(this._on>0&&--this._on===0){if(Qe===this)Qe=this.prevScope;else{let e=Qe;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const i=this.scopes.slice();for(n=0,s=i.length;n<s;n++)i[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function _h(t){return new Fl(t)}function $l(){return Qe}function yh(t,e=!1){Qe&&(Qe.active?Qe.cleanups.push(t):t())}let Ue;const ya=new WeakSet;class vh{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Qe&&(Qe.active?Qe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ya.has(this)&&(ya.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||wh(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,nu(this),xh(this);const e=Ue,n=Bt;Ue=this,Bt=!0;try{return this.fn()}finally{Ch(this),Ue=e,Bt=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Hl(e);this.deps=this.depsTail=void 0,nu(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ya.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ya(this)&&this.run()}get dirty(){return Ya(this)}}let bh=0,xi,Ci;function wh(t,e=!1){if(t.flags|=8,e){t.next=Ci,Ci=t;return}t.next=xi,xi=t}function Ul(){bh++}function Bl(){if(--bh>0)return;if(Ci){let e=Ci;for(Ci=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;xi;){let e=xi;for(xi=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function xh(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function Ch(t){let e,n=t.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),Hl(s),og(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}t.deps=e,t.depsTail=n}function Ya(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Sh(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function Sh(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Wi)||(t.globalVersion=Wi,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!Ya(t))))return;t.flags|=2;const e=t.dep,n=Ue,s=Bt;Ue=t,Bt=!0;try{xh(t);const i=t.fn(t._value);(e.version===0||Xt(i,t._value))&&(t.flags|=128,t._value=i,e.version++)}catch(i){throw e.version++,i}finally{Ue=n,Bt=s,Ch(t),t.flags&=-3}}function Hl(t,e=!1){const{dep:n,prevSub:s,nextSub:i}=t;if(s&&(s.nextSub=i,t.prevSub=void 0),i&&(i.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Hl(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function og(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Bt=!0;const Eh=[];function tn(){Eh.push(Bt),Bt=!1}function nn(){const t=Eh.pop();Bt=t===void 0?!0:t}function nu(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Ue;Ue=void 0;try{e()}finally{Ue=n}}}let Wi=0;class ag{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Wl{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Ue||!Bt||Ue===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Ue)n=this.activeLink=new ag(Ue,this),Ue.deps?(n.prevDep=Ue.depsTail,Ue.depsTail.nextDep=n,Ue.depsTail=n):Ue.deps=Ue.depsTail=n,kh(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Ue.depsTail,n.nextDep=void 0,Ue.depsTail.nextDep=n,Ue.depsTail=n,Ue.deps===n&&(Ue.deps=s)}return n}trigger(e){this.version++,Wi++,this.notify(e)}notify(e){Ul();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Bl()}}}function kh(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)kh(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Kr=new WeakMap,us=Symbol(""),Ja=Symbol(""),Ws=Symbol("");function rt(t,e,n){if(Bt&&Ue){let s=Kr.get(t);s||Kr.set(t,s=new Map);let i=s.get(n);i||(s.set(n,i=new Wl),i.map=s,i.key=n),i.track()}}function fn(t,e,n,s,i,r){const o=Kr.get(t);if(!o){Wi++;return}const a=l=>{l&&l.trigger()};if(Ul(),e==="clear")o.forEach(a);else{const l=X(t),c=l&&Oo(n);if(l&&n==="length"){const u=Number(s);o.forEach((d,f)=>{(f==="length"||f===Ws||!It(f)&&f>=u)&&a(d)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get(Ws)),e){case"add":l?c&&a(o.get("length")):(a(o.get(us)),On(t)&&a(o.get(Ja)));break;case"delete":l||(a(o.get(us)),On(t)&&a(o.get(Ja)));break;case"set":On(t)&&a(o.get(us));break}}Bl()}function lg(t,e){const n=Kr.get(t);return n&&n.get(e)}function Is(t){const e=we(t);return e===t||(rt(e,"iterate",Ws),Ct(t))?e:jt(t)?Ht(t)?e.map(n=>Bn(Tt(n))):e.map(Bn):e.map(Tt)}function Uo(t){return rt(t=we(t),"iterate",Ws),t}const cg=t=>Bn(Tt(t));function hn(t){return jt(t)?Ht(t)?cg:Bn:Tt}const ug={__proto__:null,[Symbol.iterator](){return va(this,Symbol.iterator,hn(this))},concat(...t){return Is(this).concat(...t.map(e=>X(e)?Is(e):e))},entries(){const t=hn(this);return va(this,"entries",e=>(e[1]=t(e[1]),e))},every(t,e){return an(this,"every",t,e,void 0,arguments)},filter(t,e){return an(this,"filter",t,e,n=>n.map(hn(this)),arguments)},find(t,e){return an(this,"find",t,e,n=>hn(this)(n),arguments)},findIndex(t,e){return an(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return an(this,"findLast",t,e,n=>hn(this)(n),arguments)},findLastIndex(t,e){return an(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return an(this,"forEach",t,e,void 0,arguments)},includes(...t){return ba(this,"includes",t)},indexOf(...t){return ba(this,"indexOf",t)},join(t){return Is(this).join(t)},lastIndexOf(...t){return ba(this,"lastIndexOf",t)},map(t,e){return an(this,"map",t,e,void 0,arguments)},pop(){return ui(this,"pop")},push(...t){return ui(this,"push",t)},reduce(t,...e){return iu(this,"reduce",t,e)},reduceRight(t,...e){return iu(this,"reduceRight",t,e)},shift(){return ui(this,"shift")},some(t,e){return an(this,"some",t,e,void 0,arguments)},splice(...t){return ui(this,"splice",t)},toReversed(){return Is(this).toReversed()},toSorted(t){return Is(this).toSorted(t)},toSpliced(...t){return Is(this).toSpliced(...t)},unshift(...t){return ui(this,"unshift",t)},values(){return va(this,"values",hn(this))}};function va(t,e,n){const s=Uo(t),i=s[e],r=i.call(s);if(s!==t&&!Ct(t)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>su(r.next(),n),i!==Ih[e]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>su(r._next(),n)}return r}function su(t,e){return t.done||(t.value=e(t.value)),t}const Ih=Array.prototype;function an(t,e,n,s,i,r){const o=Uo(t),a=o!==t&&!Ct(t),l=o[e];if(l!==Ih[e]){const d=l.apply(t,r);return a?Tt(d):d}let c=n;if(o!==t)if(a){const d=hn(t);c=function(f,b){return n.call(this,d(f),b,t)}}else n.length>2&&(c=function(d,f){return n.call(this,d,f,t)});const u=l.call(o,c,s);return a&&i?i(u):u}function iu(t,e,n,s){const i=Uo(t),r=i!==t&&!Ct(t);let o=n,a=!1;if(i!==t)if(r){const c=hn(t);a=s.length===0,o=function(u,d,f){return a&&(a=!1,u=c(u)),n.call(this,u,c(d),f,t)}}else n.length>3&&(o=function(c,u,d){return n.call(this,c,u,d,t)});const l=i[e](o,...s);return a?hn(t)(l):l}function ba(t,e,n){const s=we(t);rt(s,"iterate",Ws);const i=s[e](...n);return(i===-1||i===!1)&&Ho(n[0])?(n[0]=we(n[0]),s[e](...n)):i}function ui(t,e,n=[]){tn(),Ul();const s=we(t)[e].apply(t,n);return Bl(),nn(),s}const dg=Ol("__proto__,__v_isRef,__isVue"),Th=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(It));function hg(t){It(t)||(t=String(t));const e=we(this);return rt(e,"has",t),e.hasOwnProperty(t)}class Ah{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const i=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return r;if(n==="__v_raw")return s===(i?r?xg:Mh:r?Nh:Ph).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=X(e);if(!i){let l;if(o&&(l=ug[n]))return l;if(n==="hasOwnProperty")return hg}const a=Reflect.get(e,n,qe(e)?e:s);if((It(n)?Th.has(n):dg(n))||(i||rt(e,"get",n),r))return a;if(qe(a)){const l=o&&Oo(n)?a:a.value;return i&&Me(l)?Xa(l):l}return Me(a)?i?Xa(a):Bo(a):a}}class Rh extends Ah{constructor(e=!1){super(!1,e)}set(e,n,s,i){let r=e[n];const o=X(e)&&Oo(n);if(!this._isShallow){const c=jt(r);if(!Ct(s)&&!jt(s)&&(r=we(r),s=we(s)),!o&&qe(r)&&!qe(s))return c||(r.value=s),!0}const a=o?Number(n)<e.length:Se(e,n),l=Reflect.set(e,n,s,qe(e)?e:i);return e===we(i)&&l&&(a?Xt(s,r)&&fn(e,"set",n,s):fn(e,"add",n,s)),l}deleteProperty(e,n){const s=Se(e,n);e[n];const i=Reflect.deleteProperty(e,n);return i&&s&&fn(e,"delete",n,void 0),i}has(e,n){const s=Reflect.has(e,n);return(!It(n)||!Th.has(n))&&rt(e,"has",n),s}ownKeys(e){return rt(e,"iterate",X(e)?"length":us),Reflect.ownKeys(e)}}class fg extends Ah{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const pg=new Rh,mg=new fg,gg=new Rh(!0);const Qa=t=>t,Er=t=>Reflect.getPrototypeOf(t);function _g(t,e,n){return function(...s){const i=this.__v_raw,r=we(i),o=On(r),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=i[t](...s),u=n?Qa:e?Bn:Tt;return!e&&rt(r,"iterate",l?Ja:us),Xe(Object.create(c),{next(){const{value:d,done:f}=c.next();return f?{value:d,done:f}:{value:a?[u(d[0]),u(d[1])]:u(d),done:f}}})}}function kr(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function yg(t,e){const n={get(i){const r=this.__v_raw,o=we(r),a=we(i);t||(Xt(i,a)&&rt(o,"get",i),rt(o,"get",a));const{has:l}=Er(o),c=e?Qa:t?Bn:Tt;if(l.call(o,i))return c(r.get(i));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(i)},get size(){const i=this.__v_raw;return!t&&rt(we(i),"iterate",us),i.size},has(i){const r=this.__v_raw,o=we(r),a=we(i);return t||(Xt(i,a)&&rt(o,"has",i),rt(o,"has",a)),i===a?r.has(i):r.has(i)||r.has(a)},forEach(i,r){const o=this,a=o.__v_raw,l=we(a),c=e?Qa:t?Bn:Tt;return!t&&rt(l,"iterate",us),a.forEach((u,d)=>i.call(r,c(u),c(d),o))}};return Xe(n,t?{add:kr("add"),set:kr("set"),delete:kr("delete"),clear:kr("clear")}:{add(i){const r=we(this),o=Er(r),a=we(i),l=!e&&!Ct(i)&&!jt(i)?a:i;return o.has.call(r,l)||Xt(i,l)&&o.has.call(r,i)||Xt(a,l)&&o.has.call(r,a)||(r.add(l),fn(r,"add",l,l)),this},set(i,r){!e&&!Ct(r)&&!jt(r)&&(r=we(r));const o=we(this),{has:a,get:l}=Er(o);let c=a.call(o,i);c||(i=we(i),c=a.call(o,i));const u=l.call(o,i);return o.set(i,r),c?Xt(r,u)&&fn(o,"set",i,r):fn(o,"add",i,r),this},delete(i){const r=we(this),{has:o,get:a}=Er(r);let l=o.call(r,i);l||(i=we(i),l=o.call(r,i)),a&&a.call(r,i);const c=r.delete(i);return l&&fn(r,"delete",i,void 0),c},clear(){const i=we(this),r=i.size!==0,o=i.clear();return r&&fn(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=_g(i,t,e)}),n}function Vl(t,e){const n=yg(t,e);return(s,i,r)=>i==="__v_isReactive"?!t:i==="__v_isReadonly"?t:i==="__v_isShallow"?e:i==="__v_raw"?s:Reflect.get(Se(n,i)&&i in s?n:s,i,r)}const vg={get:Vl(!1,!1)},bg={get:Vl(!1,!0)},wg={get:Vl(!0,!1)};const Ph=new WeakMap,Nh=new WeakMap,Mh=new WeakMap,xg=new WeakMap;function Cg(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Bo(t){return jt(t)?t:jl(t,!1,pg,vg,Ph)}function Sg(t){return jl(t,!1,gg,bg,Nh)}function Xa(t){return jl(t,!0,mg,wg,Mh)}function jl(t,e,n,s,i){if(!Me(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const r=i.get(t);if(r)return r;const o=Cg(qm(t));if(o===0)return t;const a=new Proxy(t,o===2?s:n);return i.set(t,a),a}function Ht(t){return jt(t)?Ht(t.__v_raw):!!(t&&t.__v_isReactive)}function jt(t){return!!(t&&t.__v_isReadonly)}function Ct(t){return!!(t&&t.__v_isShallow)}function Ho(t){return t?!!t.__v_raw:!1}function we(t){const e=t&&t.__v_raw;return e?we(e):t}function zl(t){return!Se(t,"__v_skip")&&Object.isExtensible(t)&&fh(t,"__v_skip",!0),t}const Tt=t=>Me(t)?Bo(t):t,Bn=t=>Me(t)?Xa(t):t;function qe(t){return t?t.__v_isRef===!0:!1}function as(t){return Eg(t,!1)}function Eg(t,e){return qe(t)?t:new kg(t,e)}class kg{constructor(e,n){this.dep=new Wl,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:we(e),this._value=n?e:Tt(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||Ct(e)||jt(e);e=s?e:we(e),Xt(e,n)&&(this._rawValue=e,this._value=s?e:Tt(e),this.dep.trigger())}}function m(t){return qe(t)?t.value:t}const Ig={get:(t,e,n)=>e==="__v_raw"?t:m(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const i=t[e];return qe(i)&&!qe(n)?(i.value=n,!0):Reflect.set(t,e,n,s)}};function Oh(t){return Ht(t)?t:new Proxy(t,Ig)}function Tg(t){const e=X(t)?new Array(t.length):{};for(const n in t)e[n]=Rg(t,n);return e}class Ag{constructor(e,n,s){this._object=e,this._defaultValue=s,this.__v_isRef=!0,this._value=void 0,this._key=It(n)?n:String(n),this._raw=we(e);let i=!0,r=e;if(!X(e)||It(this._key)||!Oo(this._key))do i=!Ho(r)||Ct(r);while(i&&(r=r.__v_raw));this._shallow=i}get value(){let e=this._object[this._key];return this._shallow&&(e=m(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&qe(this._raw[this._key])){const n=this._object[this._key];if(qe(n)){n.value=e;return}}this._object[this._key]=e}get dep(){return lg(this._raw,this._key)}}function Rg(t,e,n){return new Ag(t,e,n)}class Pg{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Wl(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Wi-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Ue!==this)return wh(this,!0),!0}get value(){const e=this.dep.track();return Sh(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Ng(t,e,n=!1){let s,i;return ae(t)?s=t:(s=t.get,i=t.set),new Pg(s,i,n)}const Ir={},Yr=new WeakMap;let ts;function Mg(t,e=!1,n=ts){if(n){let s=Yr.get(n);s||Yr.set(n,s=[]),s.push(t)}}function Og(t,e,n=Fe){const{immediate:s,deep:i,once:r,scheduler:o,augmentJob:a,call:l,onStop:c}=n,u=q=>i?q:Ct(q)||i===!1||i===0?Kt(q,1):Kt(q);let d,f,b,y,_=!1,x=!1;if(qe(t)?(f=()=>t.value,_=Ct(t)):Ht(t)?(f=()=>u(t),_=!0):X(t)?(x=!0,_=t.some(q=>Ht(q)||Ct(q)),f=()=>t.map(q=>{if(qe(q))return q.value;if(Ht(q))return u(q);if(ae(q))return l?l(q,2):q()})):ae(t)?e?f=l?()=>l(t,2):t:f=()=>{if(b){tn();try{b()}finally{nn()}}const q=ts;ts=d;try{return l?l(t,3,[y]):t(y)}finally{ts=q}}:f=Zt,e&&i){const q=f,ee=i===!0?1/0:i;f=()=>Kt(q(),x?ee+1:ee)}const N=$l(),w=()=>{d.stop(),N&&N.active&&Dl(N.effects,d)};let L=!1;if(r&&e){const q=e;e=(...ee)=>{L=!0;try{return q(...ee)}finally{w()}}}let j=x?new Array(t.length).fill(Ir):Ir;const K=q=>{if(!(L||!(d.flags&1)||!d.dirty&&!q))if(e){const ee=d.run();if(q||i||_||(x?ee.some((T,D)=>Xt(T,j[D])):Xt(ee,j))){const T=ts;tn();try{b&&b(),ts=d;const D=[ee,j===Ir?void 0:x&&j[0]===Ir?[]:j,y];j=ee,l?l(e,3,D):e(...D)}finally{ts=T,nn()}}}else d.run()};return a&&a(K),d=new vh(f),d.scheduler=o?()=>o(K,!1):K,y=q=>Mg(q,!1,d),b=d.onStop=()=>{const q=Yr.get(d);if(q){if(l)l(q,4);else for(const ee of q)ee();Yr.delete(d)}},c&&(d.onStop=()=>{b(),c()}),e?s?K(!0):j=d.run():o?o(K.bind(null,!0),!0):d.run(),w.pause=d.pause.bind(d),w.resume=d.resume.bind(d),w.stop=w,w}function Kt(t,e=1/0,n){if(e<=0||!Me(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,qe(t))Kt(t.value,e,n);else if(X(t))if(Ht(t)&&!jt(t)&&!Ct(t)){const s=we(t);rt(s,"iterate",Ws);for(let i=0;i<s.length;i++){const r=s[i];Kt(qe(r)?r:Tt(r),e,n)}}else for(let s=0;s<t.length;s++)Kt(t[s],e,n);else if(qr(t)||On(t))t.forEach(s=>{Kt(s,e,n)});else if(hh(t)){for(const i in t)Kt(t[i],e,n);const s=we(t);for(const i of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,i)&&Kt(t[i],e,n)}return t}/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function lr(t,e,n,s){try{return s?t(...s):t()}catch(i){Wo(i,e,n)}}function Mt(t,e,n,s){if(ae(t)){const i=lr(t,e,n,s);return i&&uh(i)&&i.catch(r=>{Wo(r,e,n,void 0,!0)}),i}if(X(t)){const i=[];for(let r=0;r<t.length;r++)i.push(Mt(t[r],e,n,s));return i}}function Wo(t,e,n,s=!0,i=!1){const r=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Fe;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const d=l.ec;if(d&&!l.isUnmounted&&(!i||l.scope.active)){for(let f=0;f<d.length;f++)if(d[f](t,c,u)===!1)return}l=l.parent}if(o){tn(),lr(o,null,10,[t,c,u]),nn();return}}Dg(t,n,r,s,a)}function Dg(t,e,n,s=!0,i=!1){if(i)throw t;console.error(t)}const pt=[];let Dt=-1;const Yt=[];let Tn=null,Ns=0;const Dh=Promise.resolve();let Jr=null;function Qr(t){const e=Jr||Dh;return t?e.then(this?t.bind(this):t):e}function Lg(t){let e=Dt+1,n=pt.length;for(;e<n;){const s=e+n>>>1,i=pt[s],r=Vi(i);r<t||r===t&&i.flags&2?e=s+1:n=s}return e}function Vo(t){if(!(t.flags&1)){const e=Vi(t),n=pt[pt.length-1];!n||!(t.flags&2)&&e>=Vi(n)?pt.push(t):pt.splice(Lg(e),0,t),t.flags|=1,Lh()}}function Lh(){Jr||(Jr=Dh.then(Uh))}function Fg(t){if(!X(t))Tn&&t.id===-1?Tn.splice(Ns+1,0,t):t.flags&1||(Yt.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)Yt.push(t[e]);Lh()}function Fh(t,e,n,s=Dt+1){for(;s<pt.length;s++){const i=pt[s];if(i&&i.flags&2){if(t&&i.id!==t.uid||e!==void 0&&!(i.id>=e))continue;pt.splice(s,1),s=t?s-1:Dt,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function $h(t,e,n=0){if(Yt.length){let s=Yt,i=0;if(e){s=[];for(let o=0;o<Yt.length;o++){const a=Yt[o];(a.i!==void 0?!a.i||a.i.uid<n:e.has(a))?Yt[i++]=a:s.push(a)}}const r=[...new Set(s)].sort((o,a)=>Vi(o)-Vi(a));if(Yt.length=i,Tn){for(let o=0;o<r.length;o++)Tn.push(r[o]);return}for(Tn=r,Ns=0;Ns<Tn.length;Ns++){const o=Tn[Ns];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}Tn=null,Ns=0}}let wa=!1;function $g(t,e){if(wa){t();return}const n=e===void 0?void 0:new Set(Yt);t(),wa=!0;try{Fh(void 0,e),$h(void 0,n,e)}finally{wa=!1}}const Vi=t=>t.id==null?t.flags&2?-1:1/0:t.id;function Uh(t){try{for(Dt=0;Dt<pt.length;Dt++){const e=pt[Dt];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),lr(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Dt<pt.length;Dt++){const e=pt[Dt];e&&(e.flags&=-2)}Dt=-1,pt.length=0,$h(),Jr=null,(pt.length||Yt.length)&&Uh()}}let ot=null,Bh=null;function Xr(t){const e=ot;return ot=t,Bh=t&&t.type.__scopeId||null,e}function ve(t,e=ot,n){if(!e||t._n)return t;const s=(...i)=>{s._d&&no(-1);const r=Xr(e),o=vn.length;let a;try{a=t(...i)}finally{for(let l=vn.length;l>o;l--)Yl();Xr(r),s._d&&no(1)}return a};return s._n=!0,s._c=!0,s._d=!0,s}function Si(t,e){if(ot===null)return t;const n=Ko(ot),s=t.dirs||(t.dirs=[]);for(let i=0;i<e.length;i++){const r=e[i];let o=r[0];const a=r[1],l=r[2],c=r[3]===void 0?Fe:r[3];o&&(ae(o)&&(o={mounted:o,updated:o}),o.deep&&Kt(a),s.push({dir:o,instance:n,value:a,oldValue:void 0,arg:l,modifiers:c}))}return t}function Yn(t,e,n,s){let i=t;if(s==="beforeMount")t._mount=t;else if(s==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=t,t._mount=a)}else if(s==="mounted"){const a=t._latest;t._mount=t._latest=void 0,a&&(i=a,a._mount=void 0)}const r=i.dirs,o=e&&e.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:s==="mounted"&&l.oldValue!==void 0&&(l=Xe({},l,{oldValue:void 0}));let c=l.dir[s];c&&(tn(),Mt(c,n,8,[t.el,l,i,e]),nn())}}function Ug(t,e){if(ct){let n=ct.provides;const s=ct.parent&&ct.parent.provides;s===n&&(n=ct.provides=Object.create(s)),n[t]=e}}function Ei(t,e,n=!1){const s=Jl();if(s||hs){let i=hs?hs._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(i&&t in i)return i[t];if(arguments.length>1)return n&&ae(e)?e.call(s&&s.proxy):e}}function Bg(){return!!(Jl()||hs)}const Hg=Symbol.for("v-scx"),Wg=()=>Ei(Hg);function Ds(t,e,n){return Hh(t,e,n)}function Hh(t,e,n=Fe){const{immediate:s,deep:i,flush:r,once:o}=n,a=Xe({},n),l=e&&s||!e&&r!=="post";let c;if(Ki){if(r==="sync"){const y=Wg();c=y.__watcherHandles||(y.__watcherHandles=[])}else if(!l){const y=()=>{};return y.stop=Zt,y.resume=Zt,y.pause=Zt,y}}let u=ct,d;if(u&&$l()!==u.scope)if(u.scope.active){const y=u.scope.run(()=>new Fl);y.run(()=>yh(()=>Promise.resolve().then(()=>{u=null,d&&(d.i=null)}))),a.onStop=()=>y.stop()}else u=null;a.call=(y,_,x)=>Mt(y,u,_,x);let f=!1;r==="post"?a.scheduler=y=>{y.i=u,ft(y,u&&u.suspense)}:r!=="sync"&&(f=!0,a.scheduler=(y,_)=>{_?y():Vo(y)}),a.augmentJob=y=>{d=y,e&&(y.flags|=4),f&&(y.flags|=2,u&&(y.id=u.uid,y.i=u))};const b=Og(t,e,a);return Ki&&(c?c.push(b):l&&b()),b}function Vg(t,e,n){const s=this.proxy,i=Ve(t)?t.includes(".")?Wh(s,t):()=>s[t]:t.bind(s,s);let r;ae(e)?r=e:(r=e.handler,n=e);const o=ur(this),a=Hh(i,r.bind(s),n);return o(),a}function Wh(t,e){const n=e.split(".");return()=>{let s=t;for(let i=0;i<n.length&&s;i++)s=s[n[i]];return s}}const jg=Symbol("_vte"),jo=t=>t.__isTeleport,Et=Symbol("_leaveCb"),di=Symbol("_enterCb");function zg(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return cr(()=>{t.isMounted=!0}),Gl(()=>{t.isUnmounting=!0}),t}const Rt=[Function,Array],Vh={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:Rt,onEnter:Rt,onAfterEnter:Rt,onEnterCancelled:Rt,onBeforeLeave:Rt,onLeave:Rt,onAfterLeave:Rt,onLeaveCancelled:Rt,onBeforeAppear:Rt,onAppear:Rt,onAfterAppear:Rt,onAppearCancelled:Rt},Gg={name:"BaseTransition",props:Vh,setup(t,{slots:e}){const n=Jl(),s=zg();return()=>{const i=e.default&&Gh(e.default(),!0),r=i&&i.length?jh(i):n.subTree?ye():void 0;if(!r)return;const o=we(t),{mode:a}=o;if(s.isLeaving)return xa(r);const l=Zr(r);if(!l)return xa(r);const c=Za(l,o,s,n);l.type!==at&&ds(l,c);let u=n.subTree&&Zr(n.subTree);if(u&&u.type!==at&&!is(u,l)&&ji(n.subTree)){let d=Za(u,o,s,n);if(ds(u,d),a==="out-in"&&l.type!==at)return s.isLeaving=!0,d.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const f=()=>{n.job.flags&8||n.update()};f.i=n,Vo(f)}else n.update();delete d.afterLeave,u=void 0},xa(r);a==="in-out"&&l.type!==at?d.delayLeave=(f,b,y)=>{const _=zh(s,u);_[String(u.key)]=u,f[Et]=()=>{b(),f[Et]=void 0,delete c.delayedLeave,delete d.delayLeave,u=void 0},c.delayedLeave=()=>{y(),delete c.delayedLeave,delete d.delayLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function jh(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==at){e=n;break}}return e}const qg=Gg;function zh(t,e){const{leavingVNodes:n}=t;let s=n.get(e.type);return s||(s=Object.create(null),n.set(e.type,s)),s}function Za(t,e,n,s){const{appear:i,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:d,onLeave:f,onAfterLeave:b,onLeaveCancelled:y,onBeforeAppear:_,onAppear:x,onAfterAppear:N,onAppearCancelled:w}=e,L=String(t.key),j=zh(n,t),K=(T,D)=>{T&&Mt(T,s,9,D)},q=(T,D)=>{const z=D[1];K(T,D),X(T)?T.every(re=>re.length<=1)&&z():T.length<=1&&z()},ee={mode:r,persisted:o,beforeEnter(T){let D=a;if(!n.isMounted)if(i)D=_||a;else return;T[Et]&&T[Et](!0);const z=j[L];if(z&&is(t,z)){let re=z.el[Et];if(!re){const H=ji(z);re=H&&H.el[Et]}re&&re()}K(D,[T])},enter(T){if(T[Et]){ee.delayedLeave&&ee.delayedLeave();return}let D=l,z=c,re=u;if(!n.isMounted)if(i)D=x||l,z=N||c,re=w||u;else return;let H=!1;T[di]=He=>{H||(H=!0,He?K(re,[T]):K(z,[T]),ee.delayedLeave&&ee.delayedLeave(),T[di]=void 0)};const _e=T[di].bind(null,!1);D?q(D,[T,_e]):_e()},leave(T,D){const z=String(t.key);if(T[di]&&T[di](!0),n.isUnmounting)return D();K(d,[T]);let re=!1;T[Et]=_e=>{re||(re=!0,D(),_e?K(y,[T]):K(b,[T]),T[Et]=void 0,j[z]===t&&delete j[z])};const H=T[Et].bind(null,!1);j[z]=t,f?q(f,[T,H]):H()},clone(T){const D=Za(T,e,n,s);return D.afterLeave=()=>{ee.afterLeave&&ee.afterLeave()},D.delayLeave=(z,re,H)=>{ee.delayLeave?ee.delayLeave(z,re,H):H()},D.delayedLeave=()=>{ee.delayedLeave&&ee.delayedLeave()},D}};return ee}function xa(t){if(zo(t))return t=Hn(t),t.children=null,t}function Zr(t){if(!zo(t))return jo(t.type)&&t.children?jh(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&ae(n.default))return n.default()}}function ds(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;ds(jo(n.type)&&Zr(n)||n,e)}else if(t.shapeFlag&128){const n=t.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&ds(s,e.clone(s))}else t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)}else if(t.transition=e,t.type===Q&&X(t.children)){const n=tf(t.children,!1);n&&ds(n,e)}}function Gh(t,e=!1,n){let s=[],i=0;for(let r=0;r<t.length;r++){let o=t[r];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:r);o.type===Q?(o.patchFlag&128&&i++,s=s.concat(Gh(o.children,e,a))):(e||o.type!==at)&&s.push(a!=null?Hn(o,{key:a}):o)}if(i>1)for(let r=0;r<s.length;r++)s[r].patchFlag=-2;return s}function ji(t){if(t.component)return ji(t.component.subTree);if(t.type===Q){const e=X(t.children)&&tf(t.children,!1);return e?ji(e):void 0}if(t.type!==at)return t}function qh(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function ru(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const eo=new WeakMap;function ki(t,e,n,s,i=!1){if(X(t)){t.forEach((_,x)=>ki(_,e&&(X(e)?e[x]:e),n,s,i));return}if(Ls(s)&&!i){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&ki(t,e,n,s.component.subTree);return}const r=s.shapeFlag&4?Ko(s.component):s.el,o=i?null:r,{i:a,r:l}=t,c=e&&e.r,u=a.refs===Fe?a.refs={}:a.refs,d=a.setupState,f=we(d),b=d===Fe?ch:_=>ru(u,_)?!1:Se(f,_),y=(_,x)=>!(x&&ru(u,x));if(c!=null&&c!==l){if(ou(e),Ve(c))u[c]=null,b(c)&&(d[c]=null);else if(qe(c)){const _=e;y(c,_.k)&&(c.value=null),_.k&&(u[_.k]=null)}}if(ae(l))lr(l,a,12,[o,u]);else{const _=Ve(l),x=qe(l);if(_||x){const N=()=>{if(t.f){const w=_?b(l)?d[l]:u[l]:y()||!t.k?l.value:u[t.k];if(i)X(w)&&Dl(w,r);else if(X(w))w.includes(r)||w.push(r);else if(_)u[l]=[r],b(l)&&(d[l]=u[l]);else{const L=[r];y(l,t.k)&&(l.value=L),t.k&&(u[t.k]=L)}}else _?(u[l]=o,b(l)&&(d[l]=o)):x&&(y(l,t.k)&&(l.value=o),t.k&&(u[t.k]=o))};if(o){const w=()=>{N(),eo.delete(t)};w.id=-1,eo.set(t,w),ft(w,n)}else ou(t),N()}}}function ou(t){const e=eo.get(t);e&&(e.flags|=8,eo.delete(t))}Fo().requestIdleCallback;Fo().cancelIdleCallback;const Ls=t=>!!t.type.__asyncLoader,zo=t=>t.type.__isKeepAlive;function Kg(t,e){Kh(t,"a",e)}function Yg(t,e){Kh(t,"da",e)}function Kh(t,e,n=ct){const s=t.__wdc||(t.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return t()});if(zi(e,s,n),n){let i=n.parent;for(;i&&i.parent;)zo(i.parent.vnode)&&Jg(s,e,n,i),i=i.parent}}function Jg(t,e,n,s){const i=zi(e,t,s,!0),r=zi("um",()=>Dl(s[e],i),n);r.flags=16}function zi(t,e,n=ct,s=!1){if(n){const i=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{tn();const a=ur(n),l=Mt(e,n,t,o);return a(),nn(),l});return s?i.unshift(r):i.push(r),r}}const xn=t=>(e,n=ct)=>{(!Ki||t==="sp")&&zi(t,(...s)=>e(...s),n)},Qg=xn("bm"),cr=xn("m"),Xg=xn("bu"),Zg=xn("u"),Gl=xn("bum"),e_=xn("um"),t_=xn("sp"),n_=xn("rtg"),s_=xn("rtc");function i_(t,e=ct){zi("ec",t,e)}const r_="components",Yh=Symbol.for("v-ndc");function o_(t){return Ve(t)?a_(r_,t,!1)||t:t||Yh}function a_(t,e,n=!0,s=!1){const i=ot||ct;if(i){const r=i.type;{const a=q_(r,!1);if(a&&(a===e||a===_t(e)||a===Lo(_t(e))))return r}const o=au(i[t]||r[t],e)||au(i.appContext[t],e);return!o&&s?r:o}}function au(t,e){return t&&(t[e]||t[_t(e)]||t[Lo(_t(e))])}function Ne(t,e,n,s){let i;const r=n,o=X(t);if(o||Ve(t)){const a=o&&Ht(t);let l=!1,c=!1;a&&(l=!Ct(t),c=jt(t),t=Uo(t)),i=new Array(t.length);for(let u=0,d=t.length;u<d;u++)i[u]=e(l?c?Bn(Tt(t[u])):Tt(t[u]):t[u],u,void 0,r)}else if(typeof t=="number")if(!Number.isInteger(t)||t<0)i=[];else{i=new Array(t);for(let a=0;a<t;a++)i[a]=e(a+1,a,void 0,r)}else if(Me(t))if(t[Symbol.iterator])i=Array.from(t,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(t);i=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];i[l]=e(t[u],u,l,r)}}else i=[];return i}function l_(t,e,n,s,i,r){if(n==null&&(n={}),ot.ce||ot.parent&&Ls(ot.parent)&&ot.parent.ce){const c=n,u=Object.keys(c).length>0;return S(),Vs(Q,null,[O("slot",c,s)],u?-2:64)}let o=t[e];o&&o._c&&(o._d=!1);const a=vn.length;S();let l;try{const c=o&&Jh(o(n)),u=n.key||r||c&&c.key;l=Vs(Q,{key:(u&&!It(u)?u:`_${e}`)+(!c&&s?"_fb":"")},c||(s?s():[]),c&&t._===1?64:-2)}catch(c){for(let u=vn.length;u>a;u--)Yl();throw c}finally{o&&o._c&&(o._d=!0)}return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function Jh(t){return t.some(e=>js(e)?!(e.type===at||e.type===Q&&!Jh(e.children)):!0)?t:null}const el=t=>t?yf(t)?Ko(t):el(t.parent):null,Ii=Xe(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>el(t.parent),$root:t=>el(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Xh(t),$forceUpdate:t=>t.f||(t.f=()=>{Vo(t.update)}),$nextTick:t=>t.n||(t.n=Qr.bind(t.proxy)),$watch:t=>Vg.bind(t)}),Ca=(t,e)=>t!==Fe&&!t.__isScriptSetup&&Se(t,e),c_={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:i,props:r,accessCache:o,type:a,appContext:l}=t;if(e[0]!=="$"){const f=o[e];if(f!==void 0)switch(f){case 1:return s[e];case 2:return i[e];case 4:return n[e];case 3:return r[e]}else{if(Ca(s,e))return o[e]=1,s[e];if(i!==Fe&&Se(i,e))return o[e]=2,i[e];if(Se(r,e))return o[e]=3,r[e];if(n!==Fe&&Se(n,e))return o[e]=4,n[e];tl&&(o[e]=0)}}const c=Ii[e];let u,d;if(c)return e==="$attrs"&&rt(t.attrs,"get",""),c(t);if((u=a.__cssModules)&&(u=u[e]))return u;if(n!==Fe&&Se(n,e))return o[e]=4,n[e];if(d=l.config.globalProperties,Se(d,e))return d[e]},set({_:t},e,n){const{data:s,setupState:i,ctx:r}=t;return Ca(i,e)?(i[e]=n,!0):s!==Fe&&Se(s,e)?(s[e]=n,!0):Se(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:i,props:r,type:o}},a){let l;return!!(n[a]||t!==Fe&&a[0]!=="$"&&Se(t,a)||Ca(e,a)||Se(r,a)||Se(s,a)||Se(Ii,a)||Se(i.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:Se(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function lu(t){return X(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let tl=!0;function u_(t){const e=Xh(t),n=t.proxy,s=t.ctx;tl=!1,e.beforeCreate&&cu(e.beforeCreate,t,"bc");const{data:i,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:d,mounted:f,beforeUpdate:b,updated:y,activated:_,deactivated:x,beforeDestroy:N,beforeUnmount:w,destroyed:L,unmounted:j,render:K,renderTracked:q,renderTriggered:ee,errorCaptured:T,serverPrefetch:D,expose:z,inheritAttrs:re,components:H,directives:_e,filters:He}=e;if(c&&d_(c,s,null),o)for(const ue in o){const Te=o[ue];ae(Te)&&(s[ue]=Te.bind(n))}if(i){const ue=i.call(n,n);Me(ue)&&(t.data=Bo(ue))}if(tl=!0,r)for(const ue in r){const Te=r[ue],on=ae(Te)?Te.bind(n,n):ae(Te.get)?Te.get.bind(n,n):Zt,k=!ae(Te)&&ae(Te.set)?Te.set.bind(n):Zt,v=de({get:on,set:k});Object.defineProperty(s,ue,{enumerable:!0,configurable:!0,get:()=>v.value,set:G=>v.value=G})}if(a)for(const ue in a)Qh(a[ue],s,n,ue);if(l){const ue=ae(l)?l.call(n):l;Reflect.ownKeys(ue).forEach(Te=>{Ug(Te,ue[Te])})}u&&cu(u,t,"c");function Ce(ue,Te){X(Te)?Te.forEach(on=>ue(on.bind(n))):Te&&ue(Te.bind(n))}if(Ce(Qg,d),Ce(cr,f),Ce(Xg,b),Ce(Zg,y),Ce(Kg,_),Ce(Yg,x),Ce(i_,T),Ce(s_,q),Ce(n_,ee),Ce(Gl,w),Ce(e_,j),Ce(t_,D),X(z))if(z.length){const ue=t.exposed||(t.exposed={});z.forEach(Te=>{Object.defineProperty(ue,Te,{get:()=>n[Te],set:on=>n[Te]=on,enumerable:!0})})}else t.exposed||(t.exposed={});K&&t.render===Zt&&(t.render=K),re!=null&&(t.inheritAttrs=re),H&&(t.components=H),_e&&(t.directives=_e),D&&qh(t)}function d_(t,e,n=Zt){X(t)&&(t=nl(t));for(const s in t){const i=t[s];let r;Me(i)?"default"in i?r=Ei(i.from||s,i.default,!0):r=Ei(i.from||s):r=Ei(i),qe(r)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[s]=r}}function cu(t,e,n){Mt(X(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function Qh(t,e,n,s){let i=s.includes(".")?Wh(n,s):()=>n[s];if(Ve(t)){const r=e[t];ae(r)&&Ds(i,r)}else if(ae(t))Ds(i,t.bind(n));else if(Me(t))if(X(t))t.forEach(r=>Qh(r,e,n,s));else{const r=ae(t.handler)?t.handler.bind(n):e[t.handler];ae(r)&&Ds(i,r,t)}}function Xh(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:i,optionsCache:r,config:{optionMergeStrategies:o}}=t.appContext,a=r.get(e);let l;return a?l=a:!i.length&&!n&&!s?l=e:(l={},i.length&&i.forEach(c=>to(l,c,o,!0)),to(l,e,o)),Me(e)&&r.set(e,l),l}function to(t,e,n,s=!1){const{mixins:i,extends:r}=e;r&&to(t,r,n,!0),i&&i.forEach(o=>to(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const a=h_[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const h_={data:uu,props:du,emits:du,methods:vi,computed:vi,beforeCreate:ht,created:ht,beforeMount:ht,mounted:ht,beforeUpdate:ht,updated:ht,beforeDestroy:ht,beforeUnmount:ht,destroyed:ht,unmounted:ht,activated:ht,deactivated:ht,errorCaptured:ht,serverPrefetch:ht,components:vi,directives:vi,watch:p_,provide:uu,inject:f_};function uu(t,e){return e?t?function(){return Xe(ae(t)?t.call(this,this):t,ae(e)?e.call(this,this):e)}:e:t}function f_(t,e){return vi(nl(t),nl(e))}function nl(t){if(X(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function ht(t,e){return t?[...new Set([].concat(t,e))]:e}function vi(t,e){return t?Xe(Object.create(null),t,e):e}function du(t,e){return t?X(t)&&X(e)?[...new Set([...t,...e])]:Xe(Object.create(null),lu(t),lu(e??{})):e}function p_(t,e){if(!t)return e;if(!e)return t;const n=Xe(Object.create(null),t);for(const s in e)n[s]=ht(t[s],e[s]);return n}function Zh(){return{app:null,config:{isNativeTag:ch,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let m_=0;function g_(t,e){return function(s,i=null){ae(s)||(s=Xe({},s)),i!=null&&!Me(i)&&(i=null);const r=Zh(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:m_++,_component:s,_props:i,_container:null,_context:r,_instance:null,version:J_,get config(){return r.config},set config(u){},use(u,...d){return o.has(u)||(u&&ae(u.install)?(o.add(u),u.install(c,...d)):ae(u)&&(o.add(u),u(c,...d))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,d){return d?(r.components[u]=d,c):r.components[u]},directive(u,d){return d?(r.directives[u]=d,c):r.directives[u]},mount(u,d,f){if(!l){const b=c._ceVNode||O(s,i);return b.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),t(b,u,f),l=!0,c._container=u,u.__vue_app__=c,Ko(b.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Mt(a,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(u,d){return r.provides[u]=d,c},runWithContext(u){const d=hs;hs=c;try{return u()}finally{hs=d}}};return c}}let hs=null;const __=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${_t(e)}Modifiers`]||t[`${qn(e)}Modifiers`];function y_(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||Fe;let i=n;const r=e.startsWith("update:"),o=r&&__(s,e.slice(7));o&&(o.trim&&(i=n.map(u=>Ve(u)?u.trim():u)),o.number&&(i=i.map(Ll)));let a,l=s[a=ga(e)]||s[a=ga(_t(e))];!l&&r&&(l=s[a=ga(qn(e))]),l&&Mt(l,t,6,i);const c=s[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,Mt(c,t,6,i)}}const v_=new WeakMap;function ef(t,e,n=!1){const s=n?v_:e.emitsCache,i=s.get(t);if(i!==void 0)return i;const r=t.emits;let o={},a=!1;if(!ae(t)){const l=c=>{const u=ef(c,e,!0);u&&(a=!0,Xe(o,u))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!r&&!a?(Me(t)&&s.set(t,null),null):(X(r)?r.forEach(l=>o[l]=null):Xe(o,r),Me(t)&&s.set(t,o),o)}function Go(t,e){return!t||!No(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),Se(t,e[0].toLowerCase()+e.slice(1))||Se(t,qn(e))||Se(t,e))}function hu(t){const{type:e,vnode:n,proxy:s,withProxy:i,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:d,data:f,setupState:b,ctx:y,inheritAttrs:_}=t,x=Xr(t);let N,w;try{if(n.shapeFlag&4){const j=i||s,K=j;N=Jt(c.call(K,j,u,d,b,f,y)),w=a}else{const j=e;N=Jt(j.length>1?j(d,{attrs:a,slots:o,emit:l}):j(d,null)),w=e.props?a:b_(a)}}catch(j){vn.length=0,Wo(j,t,1),N=O(at)}let L=N;if(w&&_!==!1){const j=Object.keys(w),{shapeFlag:K}=L;j.length&&K&7&&(r&&j.some(Mo)&&(w=w_(w,r)),L=Hn(L,w,!1,!0))}if(n.dirs&&(L=Hn(L,null,!1,!0),L.dirs=L.dirs?L.dirs.concat(n.dirs):n.dirs),n.transition){const j=jo(L.type)&&Zr(L)||L;ds(j,n.transition)}return N=L,Xr(x),N}function tf(t,e=!0){let n;for(let s=0;s<t.length;s++){const i=t[s];if(js(i)){if(i.type!==at||i.children==="v-if"){if(n)return;n=i}}else return}return n}const b_=t=>{let e;for(const n in t)(n==="class"||n==="style"||No(n))&&((e||(e={}))[n]=t[n]);return e},w_=(t,e)=>{const n={};for(const s in t)(!Mo(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function x_(t,e,n){const{props:s,children:i,component:r}=t,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?fu(s,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let d=0;d<u.length;d++){const f=u[d];if(nf(o,s,f)&&!Go(c,f))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:s===o?!1:s?o?fu(s,o,c):!0:!!o;return!1}function fu(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let i=0;i<s.length;i++){const r=s[i];if(!Se(t,r)||nf(e,t,r)&&!Go(n,r))return!0}return!1}function nf(t,e,n){const s=t[n],i=e[n];return n==="style"&&Me(s)&&Me(i)?!$o(s,i):s!==i}function C_({vnode:t,parent:e,suspense:n},s){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.suspense.vnode.el=i.el=s,t=i),i===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const sf={},rf=()=>Object.create(sf),of=t=>Object.getPrototypeOf(t)===sf;function S_(t,e,n,s=!1){const i={},r=rf();t.propsDefaults=Object.create(null),af(t,e,i,r);for(const o in t.propsOptions[0])o in i||(i[o]=void 0);n?t.props=s?i:Sg(i):t.type.props?t.props=i:t.props=r,t.attrs=r}function E_(t,e,n,s){const{props:i,attrs:r,vnode:{patchFlag:o}}=t,a=we(i),[l]=t.propsOptions;let c=!1;if((s||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let d=0;d<u.length;d++){let f=u[d];if(Go(t.emitsOptions,f))continue;const b=e[f];if(l)if(Se(r,f))b!==r[f]&&(r[f]=b,c=!0);else{const y=_t(f);i[y]=sl(l,a,y,b,t,!1)}else b!==r[f]&&(r[f]=b,c=!0)}}}else{af(t,e,i,r)&&(c=!0);let u;for(const d in a)(!e||!Se(e,d)&&((u=qn(d))===d||!Se(e,u)))&&(l?n&&(n[d]!==void 0||n[u]!==void 0)&&(i[d]=sl(l,a,d,void 0,t,!0)):delete i[d]);if(r!==a)for(const d in r)(!e||!Se(e,d))&&(delete r[d],c=!0)}c&&fn(t.attrs,"set","")}function af(t,e,n,s){const[i,r]=t.propsOptions;let o=!1,a;if(e)for(let l in e){if(wi(l))continue;const c=e[l];let u;i&&Se(i,u=_t(l))?!r||!r.includes(u)?n[u]=c:(a||(a={}))[u]=c:Go(t.emitsOptions,l)||(!(l in s)||c!==s[l])&&(s[l]=c,o=!0)}if(r){const l=we(n),c=a||Fe;for(let u=0;u<r.length;u++){const d=r[u];n[d]=sl(i,l,d,c[d],t,!Se(c,d))}}return o}function sl(t,e,n,s,i,r){const o=t[n];if(o!=null){const a=Se(o,"default");if(a&&s===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&ae(l)){const{propsDefaults:c}=i;if(n in c)s=c[n];else{const u=ur(i);s=c[n]=l.call(null,e),u()}}else s=l;i.ce&&i.ce._setProp(n,s)}o[0]&&(r&&!a?s=!1:o[1]&&(s===""||s===qn(n))&&(s=!0))}return s}const k_=new WeakMap;function lf(t,e,n=!1){const s=n?k_:e.propsCache,i=s.get(t);if(i)return i;const r=t.props,o={},a=[];let l=!1;if(!ae(t)){const u=d=>{l=!0;const[f,b]=lf(d,e,!0);Xe(o,f),b&&a.push(...b)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!r&&!l)return Me(t)&&s.set(t,os),os;if(X(r))for(let u=0;u<r.length;u++){const d=_t(r[u]);pu(d)&&(o[d]=Fe)}else if(r)for(const u in r){const d=_t(u);if(pu(d)){const f=r[u],b=o[d]=X(f)||ae(f)?{type:f}:Xe({},f),y=b.type;let _=!1,x=!0;if(X(y))for(let N=0;N<y.length;++N){const w=y[N],L=ae(w)&&w.name;if(L==="Boolean"){_=!0;break}else L==="String"&&(x=!1)}else _=ae(y)&&y.name==="Boolean";b[0]=_,b[1]=x,(_||Se(b,"default"))&&a.push(d)}}const c=[o,a];return Me(t)&&s.set(t,c),c}function pu(t){return t[0]!=="$"&&!wi(t)}const ql=t=>t==="_"||t==="_ctx"||t==="$stable",Kl=t=>X(t)?t.map(Jt):[Jt(t)],I_=(t,e,n)=>{if(e._n)return e;const s=ve((...i)=>Kl(e(...i)),n);return s._c=!1,s},cf=(t,e,n)=>{const s=t._ctx;for(const i in t){if(ql(i))continue;const r=t[i];if(ae(r))e[i]=I_(i,r,s);else if(r!=null){const o=Kl(r);e[i]=()=>o}}},uf=(t,e)=>{const n=Kl(e);t.slots.default=()=>n},df=(t,e,n)=>{for(const s in e)(n||!ql(s))&&(t[s]=e[s])},T_=(t,e,n)=>{const s=t.slots=rf();if(t.vnode.shapeFlag&32){const i=e._;i?(df(s,e,n),n&&fh(s,"_",i,!0)):cf(e,s)}else e&&uf(t,e)},A_=(t,e,n)=>{const{vnode:s,slots:i}=t;let r=!0,o=Fe;if(s.shapeFlag&32){const a=e._;a?n&&a===1?r=!1:df(i,e,n):(r=!e.$stable,cf(e,i)),o=e}else e&&(uf(t,e),o={default:1});if(r)for(const a in i)!ql(a)&&o[a]==null&&delete i[a]},ft=D_;function R_(t){return P_(t)}function P_(t,e){const n=Fo();n.__VUE__=!0;const{insert:s,remove:i,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:d,nextSibling:f,setScopeId:b=Zt,insertStaticContent:y}=t,_=(p,g,E,A=null,R=null,M=null,F=void 0,$=null,U=!!g.dynamicChildren)=>{if(p===g)return;p&&!is(p,g)&&(A=Z(p),G(p,R,M,!0),p=null),g.patchFlag===-2&&(U=!1,g.dynamicChildren=null),g.dynamicChildren&&p&&p.dynamicChildren&&p.dynamicChildren.hasOnce&&(g.dynamicChildren===os&&(g.dynamicChildren=[]),g.dynamicChildren.hasOnce=!0);const{type:P,ref:Y,shapeFlag:W}=g;switch(P){case qo:x(p,g,E,A);break;case at:N(p,g,E,A);break;case Ai:p==null&&w(g,E,A,F);break;case Q:H(p,g,E,A,R,M,F,$,U);break;default:W&1?K(p,g,E,A,R,M,F,$,U):W&6?_e(p,g,E,A,R,M,F,$,U):(W&64||W&128)&&P.process(p,g,E,A,R,M,F,$,U,Ee)}Y!=null&&R?ki(Y,p&&p.ref,M,g||p,!g):Y==null&&p&&p.ref!=null&&ki(p.ref,null,M,p,!0)},x=(p,g,E,A)=>{if(p==null)s(g.el=a(g.children),E,A);else{const R=g.el=p.el;g.children!==p.children&&c(R,g.children)}},N=(p,g,E,A)=>{p==null?s(g.el=l(g.children||""),E,A):g.el=p.el},w=(p,g,E,A)=>{[p.el,p.anchor]=y(p.children,g,E,A,p.el,p.anchor)},L=({el:p,anchor:g},E,A)=>{let R;for(;p&&p!==g;)R=f(p),s(p,E,A),p=R;s(g,E,A)},j=({el:p,anchor:g})=>{let E;for(;p&&p!==g;)E=f(p),i(p),p=E;i(g)},K=(p,g,E,A,R,M,F,$,U)=>{if(g.type==="svg"?F="svg":g.type==="math"&&(F="mathml"),p==null)q(g,E,A,R,M,F,$,U);else{const P=p.el&&p.el._isVueCE?p.el:null;try{P&&P._beginPatch(),D(p,g,R,M,F,$,U)}finally{P&&P._endPatch()}}},q=(p,g,E,A,R,M,F,$)=>{let U,P;const{props:Y,shapeFlag:W,transition:J,dirs:ne}=p;if(U=p.el=o(p.type,M,Y&&Y.is,Y),W&8?u(U,p.children):W&16&&T(p.children,U,null,A,R,Sa(p,M),F,$),ne&&Yn(p,null,A,"created"),ee(U,p,p.scopeId,F,A),Y){for(const Ae in Y)Ae!=="value"&&!wi(Ae)&&r(U,Ae,null,Y[Ae],M,A);"value"in Y&&r(U,"value",null,Y.value,M),(P=Y.onVnodeBeforeMount)&&qt(P,A,p)}ne&&Yn(p,null,A,"beforeMount");const be=N_(R,J);be?J.beforeEnter(U):J&&!J.persisted&&(U[O_]=!0),s(U,g,E),((P=Y&&Y.onVnodeMounted)||be||ne)&&ft(()=>{try{P&&qt(P,A,p),be&&J.enter(U),ne&&Yn(p,null,A,"mounted")}finally{}},R)},ee=(p,g,E,A,R)=>{if(E&&b(p,E),A)for(let M=0;M<A.length;M++)b(p,A[M]);if(R){let M=R.subTree;if(g===M||pf(M.type)&&(M.ssContent===g||M.ssFallback===g)){const F=R.vnode;ee(p,F,F.scopeId,F.slotScopeIds,R.parent)}}},T=(p,g,E,A,R,M,F,$,U=0)=>{for(let P=U;P<p.length;P++){const Y=p[P]=$?Qt(p[P]):Jt(p[P]);_(null,Y,g,E,A,R,M,F,$)}},D=(p,g,E,A,R,M,F)=>{const $=g.el=p.el;let{patchFlag:U,dynamicChildren:P,dirs:Y}=g;U|=p.patchFlag&16;const W=p.props||Fe,J=g.props||Fe;let ne;if(E&&Jn(E,!1),(ne=J.onVnodeBeforeUpdate)&&qt(ne,E,g,p),Y&&Yn(g,p,E,"beforeUpdate"),E&&Jn(E,!0),P&&(!p.dynamicChildren||p.dynamicChildren.length!==P.length)&&(U=0,F=!1,P=null),(W.innerHTML&&J.innerHTML==null||W.textContent&&J.textContent==null)&&u($,""),P?z(p.dynamicChildren,P,$,E,A,Sa(g,R),M):F||Te(p,g,$,null,E,A,Sa(g,R),M,!1),U>0){if(U&16)re($,W,J,E,R);else if(U&2&&W.class!==J.class&&r($,"class",null,J.class,R),U&4&&r($,"style",W.style,J.style,R),U&8){const be=g.dynamicProps;for(let Ae=0;Ae<be.length;Ae++){const Re=be[Ae],Ke=W[Re],Je=J[Re];(Je!==Ke||Re==="value")&&r($,Re,Ke,Je,R,E)}}U&1&&p.children!==g.children&&u($,g.children)}else!F&&P==null&&re($,W,J,E,R);((ne=J.onVnodeUpdated)||Y)&&ft(()=>{ne&&qt(ne,E,g,p),Y&&Yn(g,p,E,"updated")},A)},z=(p,g,E,A,R,M,F)=>{for(let $=0;$<g.length;$++){const U=p[$],P=g[$],Y=U.el||Ti(U),W=Y&&(U.type===Q||!is(U,P)||U.shapeFlag&198)?d(Y):E;_(U,P,W,null,A,R,M,F,!0)}},re=(p,g,E,A,R)=>{if(g!==E){if(g!==Fe)for(const M in g)!wi(M)&&!(M in E)&&r(p,M,g[M],null,R,A);for(const M in E){if(wi(M))continue;const F=E[M],$=g[M];F!==$&&M!=="value"&&r(p,M,$,F,R,A)}"value"in E&&r(p,"value",g.value,E.value,R)}},H=(p,g,E,A,R,M,F,$,U)=>{const P=g.el=p?p.el:a(""),Y=g.anchor=p?p.anchor:a("");let{patchFlag:W,dynamicChildren:J,slotScopeIds:ne}=g;ne&&($=$?$.concat(ne):ne),p==null?(s(P,E,A),s(Y,E,A),T(g.children||[],E,Y,R,M,F,$,U)):W>0&&W&64&&J&&p.dynamicChildren&&p.dynamicChildren.length===J.length?(z(p.dynamicChildren,J,E,R,M,F,$),(g.key!=null||R&&g===R.subTree)&&hf(p,g,!0)):Te(p,g,E,Y,R,M,F,$,U)},_e=(p,g,E,A,R,M,F,$,U)=>{g.slotScopeIds=$,p==null?g.shapeFlag&512?R.ctx.activate(g,E,A,F,U):He(g,E,A,R,M,F,U):dt(p,g,U)},He=(p,g,E,A,R,M,F)=>{const $=p.component=W_(p,A,R);if(zo(p)&&($.ctx.renderer=Ee),V_($,!1,F),$.asyncDep){if(R&&R.registerDep($,Ce,F,M),!p.el){const U=$.subTree=O(at);N(null,U,g,E),p.placeholder=U.el}}else Ce($,p,g,E,R,M,F)},dt=(p,g,E)=>{const A=g.component=p.component;if(x_(p,g,E))if(A.asyncDep&&!A.asyncResolved){g.el=p.el,g.placeholder=p.placeholder,ue(A,g,E);return}else A.next=g,A.update();else g.el=p.el,g.placeholder=p.placeholder,A.vnode=g},Ce=(p,g,E,A,R,M,F)=>{const $=()=>{if(p.isMounted){let{next:W,bu:J,u:ne,parent:be,vnode:Ae}=p;{const wt=ff(p);if(wt){W&&(W.el=Ae.el,ue(p,W,F)),wt.asyncDep.then(()=>{const Ot=()=>{p.job.flags&8||(R&&R.pendingBranch?ft(Ot,R):P())};Ot.flags=48,ft(Ot,R)});return}}let Re=W,Ke;Jn(p,!1),W?(W.el=Ae.el,ue(p,W,F)):W=Ae,J&&Ur(J),(Ke=W.props&&W.props.onVnodeBeforeUpdate)&&qt(Ke,be,W,Ae),Jn(p,!0);const Je=hu(p),bt=p.subTree;p.subTree=Je,_(bt,Je,d(bt.el||Ti(bt)),Z(bt),p,R,M),W.el=Je.el,Re===null&&C_(p,Je.el),ne&&ft(ne,R),(Ke=W.props&&W.props.onVnodeUpdated)&&ft(()=>qt(Ke,be,W,Ae),R)}else{let W;const{el:J,props:ne}=g,{bm:be,m:Ae,parent:Re,root:Ke,type:Je}=p,bt=Ls(g);Jn(p,!1),be&&Ur(be),!bt&&(W=ne&&ne.onVnodeBeforeMount)&&qt(W,Re,g),Jn(p,!0);{Ke.ce&&Ke.ce._hasShadowRoot()&&Ke.ce._injectChildStyle(Je,p.parent?p.parent.type:void 0);const wt=p.subTree=hu(p);_(null,wt,E,A,p,R,M),g.el=wt.el}if(Ae&&ft(Ae,R),!bt&&(W=ne&&ne.onVnodeMounted)){const wt=g;ft(()=>qt(W,Re,wt),R)}(g.shapeFlag&256||Re&&Ls(Re.vnode)&&Re.vnode.shapeFlag&256)&&p.a&&ft(p.a,R),p.isMounted=!0,g=E=A=null}};p.scope.on();const U=p.effect=new vh($);p.scope.off();const P=p.update=U.run.bind(U),Y=p.job=U.runIfDirty.bind(U);Y.i=p,Y.id=p.uid,U.scheduler=()=>Vo(Y),Jn(p,!0),P()},ue=(p,g,E)=>{g.component=p;const A=p.vnode.props;p.vnode=g,p.next=null,E_(p,g.props,A,E),A_(p,g.children,E),tn(),Fh(p),nn()},Te=(p,g,E,A,R,M,F,$,U=!1)=>{const P=p&&p.children,Y=p?p.shapeFlag:0,W=g.children,{patchFlag:J,shapeFlag:ne}=g;if(J>0){if(J&128){k(P,W,E,A,R,M,F,$,U);return}else if(J&256){on(P,W,E,A,R,M,F,$,U);return}}ne&8?(Y&16&&ce(P,R,M),W!==P&&u(E,W)):Y&16?ne&16?k(P,W,E,A,R,M,F,$,U):ce(P,R,M,!0):(Y&8&&u(E,""),ne&16&&T(W,E,A,R,M,F,$,U))},on=(p,g,E,A,R,M,F,$,U)=>{p=p||os,g=g||os;const P=p.length,Y=g.length,W=Math.min(P,Y);let J;for(J=0;J<W;J++){const ne=g[J]=U?Qt(g[J]):Jt(g[J]);_(p[J],ne,E,null,R,M,F,$,U)}P>Y?ce(p,R,M,!0,!1,W):T(g,E,A,R,M,F,$,U,W)},k=(p,g,E,A,R,M,F,$,U)=>{let P=0;const Y=g.length;let W=p.length-1,J=Y-1;for(;P<=W&&P<=J;){const ne=p[P],be=g[P]=U?Qt(g[P]):Jt(g[P]);if(is(ne,be))_(ne,be,E,null,R,M,F,$,U);else break;P++}for(;P<=W&&P<=J;){const ne=p[W],be=g[J]=U?Qt(g[J]):Jt(g[J]);if(is(ne,be))_(ne,be,E,null,R,M,F,$,U);else break;W--,J--}if(P>W){if(P<=J){const ne=J+1,be=ne<Y?g[ne].el:A;for(;P<=J;)_(null,g[P]=U?Qt(g[P]):Jt(g[P]),E,be,R,M,F,$,U),P++}}else if(P>J)for(;P<=W;)G(p[P],R,M,!0),P++;else{const ne=P,be=P,Ae=new Map;for(P=be;P<=J;P++){const St=g[P]=U?Qt(g[P]):Jt(g[P]);St.key!=null&&Ae.set(St.key,P)}let Re,Ke=0;const Je=J-be+1;let bt=!1,wt=0;const Ot=new Array(Je);for(P=0;P<Je;P++)Ot[P]=0;for(P=ne;P<=W;P++){const St=p[P];if(Ke>=Je){G(St,R,M,!0);continue}let Gt;if(St.key!=null)Gt=Ae.get(St.key);else for(Re=be;Re<=J;Re++)if(Ot[Re-be]===0&&is(St,g[Re])){Gt=Re;break}Gt===void 0?G(St,R,M,!0):(Ot[Gt-be]=P+1,Gt>=wt?wt=Gt:bt=!0,_(St,g[Gt],E,null,R,M,F,$,U),Ke++)}const Sr=bt?M_(Ot):os;for(Re=Sr.length-1,P=Je-1;P>=0;P--){const St=be+P,Gt=g[St],Yc=g[St+1],Jc=St+1<Y?Yc.el||Ti(Yc):A;Ot[P]===0?_(null,Gt,E,Jc,R,M,F,$,U):bt&&(Re<0||P!==Sr[Re]?v(Gt,E,Jc,2):Re--)}}},v=(p,g,E,A,R=null)=>{const{el:M,type:F,transition:$,children:U,shapeFlag:P}=p;if(P&6){v(p.component.subTree,g,E,A);return}if(P&128){p.suspense.move(g,E,A);return}if(P&64){F.move(p,g,E,Ee);return}if(F===Q){s(M,g,E);for(let W=0;W<U.length;W++)v(U[W],g,E,A);s(p.anchor,g,E);return}if(F===Ai){L(p,g,E);return}if(A!==2&&P&1&&$)if(A===0)$.persisted&&!M[Et]?s(M,g,E):($.beforeEnter(M),s(M,g,E),ft(()=>$.enter(M),R));else{const{leave:W,delayLeave:J,afterLeave:ne}=$,be=()=>{p.ctx.isUnmounted?i(M):s(M,g,E)},Ae=()=>{const Re=M._isLeaving||!!M[Et];M._isLeaving&&M[Et](!0),$.persisted&&!Re?be():W(M,()=>{be(),ne&&ne()})};J?J(M,be,Ae):Ae()}else s(M,g,E)},G=(p,g,E,A=!1,R=!1)=>{const{type:M,props:F,ref:$,children:U,dynamicChildren:P,shapeFlag:Y,patchFlag:W,dirs:J,cacheIndex:ne,memo:be}=p;if((W===-2||P&&P.hasOnce)&&(R=!1),$!=null&&(tn(),ki($,null,E,p,!0),nn()),ne!=null&&(!p.ctx||p.ctx===g)&&(g.renderCache[ne]=void 0),Y&256&&g.ctx.deactivate(p))return;const Ae=Y&1&&J,Re=!Ls(p);let Ke;if(Re&&(Ke=F&&F.onVnodeBeforeUnmount)&&qt(Ke,g,p),Y&6)he(p.component,E,A);else{if(Y&128){p.suspense.unmount(E,A);return}Ae&&Yn(p,null,g,"beforeUnmount"),Y&64?p.type.remove(p,g,E,Ee,A):P&&!P.hasOnce&&(M!==Q||W>0&&W&64)?ce(P,g,E,!1,!0):(M===Q&&W&384||!R&&Y&16)&&ce(U,g,E),A&&ie(p)}const Je=be!=null&&ne==null;(Re&&(Ke=F&&F.onVnodeUnmounted)||Ae||Je)&&ft(()=>{Ke&&qt(Ke,g,p),Ae&&Yn(p,null,g,"unmounted"),Je&&(p.el=null)},E)},ie=p=>{const{type:g,el:E,anchor:A,transition:R}=p,M=g===Q;if(M&&!R){le(E,A);return}if(g===Ai){j(p),R&&!R.persisted&&R.afterLeave&&R.afterLeave();return}const F=M?ji(p):p,$=()=>{M?d(E)&&le(E,A):i(E),R&&!R.persisted&&R.afterLeave&&R.afterLeave()};if(F&&F.shapeFlag&1&&R&&!R.persisted){const{leave:U,delayLeave:P}=R,Y=F.el,W=()=>U(Y,$);P?P(Y,$,W):W()}else $()},le=(p,g)=>{let E;for(;p!==g;)E=f(p),i(p),p=E;i(g)},he=(p,g,E)=>{const{bum:A,scope:R,job:M,subTree:F,um:$,m:U,a:P}=p;mu(U),mu(P),A&&Ur(A),R.stop(),M?(M.flags|=8,G(F,p,g,E)):F&&(F.transition=p.vnode.transition,G(F,p,g,E)),$&&ft($,g);const Y=()=>{p.isUnmounted=!0};Y.flags=16,ft(Y,g)},ce=(p,g,E,A=!1,R=!1,M=0)=>{for(let F=M;F<p.length;F++)G(p[F],g,E,A,R)},Z=p=>{if(p.shapeFlag&6)return Z(p.component.subTree);if(p.shapeFlag&128)return p.suspense.next();const g=f(p.anchor||p.el),E=g&&g[jg];return E?f(E):g},fe=(p,g,E)=>{const A=p&&g._vnode?void 0:p&&p.component?p.component.uid:H_();$g(()=>{p==null?g._vnode&&G(g._vnode,null,null,!0):_(g._vnode||null,p,g,null,null,null,E),g._vnode=p},A)},Ee={p:_,um:G,m:v,r:ie,mt:He,mc:T,pc:Te,pbc:z,n:Z,o:t};return{render:fe,hydrate:void 0,createApp:g_(fe)}}function Sa({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Jn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function N_(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function hf(t,e,n=!1){const s=t.children,i=e.children;if(X(s)&&X(i))for(let r=0;r<s.length;r++){const o=s[r];let a=i[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[r]=Qt(i[r]),a.el=o.el),!n&&a.patchFlag!==-2&&hf(o,a)),a.type===qo&&(a.patchFlag===-1&&(a=i[r]=Qt(a)),a.el=o.el),a.type===Ai&&(a=i[r]=Qt(a),a.el=o.el,a.anchor=o.anchor),a.type===at&&!a.el&&(a.el=o.el)}}function M_(t){const e=t.slice(),n=[0];let s,i,r,o,a;const l=t.length;for(s=0;s<l;s++){const c=t[s];if(c!==0){if(i=n[n.length-1],t[i]<c){e[s]=i,n.push(s);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,t[n[a]]<c?r=a+1:o=a;c<t[n[r]]&&(r>0&&(e[s]=n[r-1]),n[r]=s)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}function ff(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:ff(e)}function mu(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function Ti(t){if(t.placeholder)return t.placeholder;const e=t.component;if(e)return Ti(e.subTree);const n=t.suspense;return n&&n.activeBranch?Ti(n.activeBranch):null}const pf=t=>t.__isSuspense,O_=Symbol("_deferredEnter");function D_(t,e){e&&e.pendingBranch?X(t)?e.effects.push(...t):e.effects.push(t):Fg(t)}const Q=Symbol.for("v-fgt"),qo=Symbol.for("v-txt"),at=Symbol.for("v-cmt"),Ai=Symbol.for("v-stc"),vn=[];let kt=null;function S(t=!1){vn.push(kt=t?null:[])}function Yl(){vn.pop(),kt=vn[vn.length-1]||null}let Gi=1;function no(t,e=!1){Gi+=t,t<0&&kt&&e&&(kt.hasOnce=!0)}function mf(t){return t.dynamicChildren=Gi>0?kt||os:null,Yl(),Gi>0&&kt&&kt.push(t),t}function I(t,e,n,s,i,r){return mf(h(t,e,n,s,i,r,!0))}function Vs(t,e,n,s,i){return mf(O(t,e,n,s,i,!0))}function js(t){return t?t.__v_isVNode===!0:!1}function is(t,e){return t.type===e.type&&t.key===e.key}const gf=({key:t})=>t??null,Br=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Ve(t)||qe(t)||ae(t)?{i:ot,r:t,k:e,f:!!n}:t:null);function h(t,e=null,n=null,s=0,i=null,r=t===Q?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&gf(e),ref:e&&Br(e),scopeId:Bh,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:s,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:ot};return a?(so(l,n),r&128&&t.normalize(l)):n&&(l.shapeFlag|=Ve(n)?8:16),Gi>0&&!o&&kt&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&kt.push(l),l}const O=L_;function L_(t,e=null,n=null,s=0,i=null,r=!1){if((!t||t===Yh)&&(t=at),js(t)){const a=Hn(t,e,!0);if(n&&so(a,n),Gi>0&&!r&&kt){const l=a.shapeFlag&6?kt.indexOf(t):-1;l>-1?kt[l]=a:kt.push(a)}return a.patchFlag=-2,a}if(K_(t)&&(t=t.__vccOpts),e){e=F_(e);let{class:a,style:l}=e;a&&!Ve(a)&&(e.class=xe(a)),Me(l)&&(Ho(l)&&!X(l)&&(l=Xe({},l)),e.style=Cs(l))}const o=Ve(t)?1:pf(t)?128:jo(t)?64:Me(t)?4:ae(t)?2:0;return h(t,e,n,s,i,o,r,!0)}function F_(t){return t?Ho(t)?Xe({},t):of(t)?Xe({},t[bf]||t):t:null}function Hn(t,e,n=!1,s=!1){const{props:i,ref:r,patchFlag:o,children:a,transition:l}=t,c=e?U_(i||{},e):i,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&gf(c),ref:e&&e.ref?n&&r?X(r)?r.concat(Br(e)):[r,Br(e)]:Br(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==Q?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Hn(t.ssContent),ssFallback:t.ssFallback&&Hn(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce,cacheIndex:t.cacheIndex};return l&&s&&ds(u,l.clone(u)),u}function V(t=" ",e=0){return O(qo,null,t,e)}function $_(t,e){const n=O(Ai,null,t);return n.staticCount=e,n}function ye(t="",e=!1){return e?(S(),Vs(at,null,t)):O(at,null,t)}function Jt(t){return t==null||typeof t=="boolean"?O(at):X(t)?O(Q,null,t.slice()):js(t)?Qt(t):O(qo,null,String(t))}function Qt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Hn(t)}function so(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(X(e))n=16;else if(typeof e=="object")if(s&65){const i=e.default;i&&(i._c&&(i._d=!1),so(t,i()),i._c&&(i._d=!0));return}else{n=32;const i=e._;!i&&!of(e)?e._ctx=ot:i===3&&ot&&(ot.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(ae(e)){if(s&65){so(t,{default:e});return}e={default:e,_ctx:ot},n=32}else e=String(e),s&64?(n=16,e=[V(e)]):n=8;t.children=e,t.shapeFlag|=n}function U_(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const i in s)if(i==="class")e.class!==s.class&&(e.class=xe([e.class,s.class]));else if(i==="style")e.style=Cs([e.style,s.style]);else if(No(i)){const r=e[i],o=s[i];o&&r!==o&&!(X(r)&&r.includes(o))?e[i]=r?[].concat(r,o):o:o==null&&r==null&&!Mo(i)&&(e[i]=o)}else i!==""&&(e[i]=s[i])}return e}function qt(t,e,n,s=null){Mt(t,e,7,[n,s])}const B_=Zh();let _f=0;function H_(){return _f}function W_(t,e,n){const s=t.type,i=(e?e.appContext:t.appContext)||B_,r={uid:_f++,vnode:t,type:s,parent:e,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Fl(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(i.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:lf(s,i),emitsOptions:ef(s,i),emit:null,emitted:null,propsDefaults:Fe,inheritAttrs:s.inheritAttrs,ctx:Fe,data:Fe,props:Fe,attrs:Fe,slots:Fe,refs:Fe,setupState:Fe,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=y_.bind(null,r),t.ce&&t.ce(r),r}let ct=null;const Jl=()=>ct||ot;let io,qi;{const t=Fo(),e=(n,s)=>{let i;return(i=t[n])||(i=t[n]=[]),i.push(s),r=>{i.length>1?i.forEach(o=>o(r)):i[0](r)}};io=e("__VUE_INSTANCE_SETTERS__",n=>ct=n),qi=e("__VUE_SSR_SETTERS__",n=>Ki=n)}const ur=t=>{const e=ct;return io(t),t.scope.on(),()=>{t.scope.off(),io(e)}},gu=()=>{ct&&ct.scope.off(),io(null)};function yf(t){return t.vnode.shapeFlag&4}let Ki=!1;function V_(t,e=!1,n=!1){e&&qi(e);const{props:s,children:i}=t.vnode,r=yf(t);S_(t,s,r,e),T_(t,i,n||e);const o=r?j_(t,e):void 0;return e&&qi(!1),o}function j_(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,c_);const{setup:s}=n;if(s){tn();const i=t.setupContext=s.length>1?G_(t):null,r=ur(t),o=lr(s,t,0,[t.props,i]),a=uh(o);if(nn(),r(),(a||t.sp)&&!Ls(t)&&qh(t),a){if(o.then(gu,gu),e)return o.then(l=>{qi(!0);try{_u(t,l,e)}finally{qi(!1)}}).catch(l=>{Wo(l,t,0,void 0,!0),t.ssrRender=(c,u)=>u("<!---->")});t.asyncDep=o}else _u(t,o)}else vf(t)}function _u(t,e,n){ae(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:Me(e)&&(t.setupState=Oh(e)),vf(t)}function vf(t,e,n){const s=t.type;t.render||(t.render=s.render||Zt);{const i=ur(t);tn();try{u_(t)}finally{nn(),i()}}}const bf=Symbol(),z_={get(t,e){return rt(t,"get",""),e===bf?t:t[e]}};function G_(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,z_),slots:t.slots,emit:t.emit,expose:e}}function Ko(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(Oh(zl(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in Ii)return Ii[n](t)},has(e,n){return n in e||n in Ii}})):t.proxy}function q_(t,e=!0){return ae(t)?t.displayName||t.name:t.name||e&&t.__name}function K_(t){return ae(t)&&"__vccOpts"in t}const de=(t,e)=>Ng(t,e,Ki);function Y_(t,e,n){try{no(-1);const s=arguments.length;return s===2?Me(e)&&!X(e)?js(e)?O(t,null,[e]):O(t,e):O(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&js(n)&&(n=[n]),O(t,e,n))}finally{no(1)}}const J_="3.5.48";/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let il;const yu=typeof window<"u"&&window.trustedTypes;if(yu)try{il=yu.createPolicy("vue",{createHTML:t=>t})}catch{}const wf=il?t=>il.createHTML(t):t=>t,Q_="http://www.w3.org/2000/svg",X_="http://www.w3.org/1998/Math/MathML",dn=typeof document<"u"?document:null,vu=dn&&dn.createElement("template"),Z_={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const i=e==="svg"?dn.createElementNS(Q_,t):e==="mathml"?dn.createElementNS(X_,t):n?dn.createElement(t,{is:n}):dn.createElement(t);return t==="select"&&s&&s.multiple!=null&&i.setAttribute("multiple",s.multiple),i},createText:t=>dn.createTextNode(t),createComment:t=>dn.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>dn.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,i,r){const o=n?n.previousSibling:e.lastChild;if(i&&(i===r||i.nextSibling))for(;e.insertBefore(i.cloneNode(!0),n),!(i===r||!(i=i.nextSibling)););else{vu.innerHTML=wf(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const a=vu.content;if(s==="svg"||s==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},En="transition",hi="animation",Yi=Symbol("_vtc"),xf={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},ey=Xe({},Vh,xf),ty=t=>(t.displayName="Transition",t.props=ey,t),Ri=ty((t,{slots:e})=>Y_(qg,ny(t),e)),Qn=(t,e=[])=>{X(t)?t.forEach(n=>n(...e)):t&&t(...e)},bu=t=>t?X(t)?t.some(e=>e.length>1):t.length>1:!1;function ny(t){const e={};for(const H in t)H in xf||(e[H]=t[H]);if(t.css===!1)return e;const{name:n="v",type:s,duration:i,enterFromClass:r=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:d=`${n}-leave-from`,leaveActiveClass:f=`${n}-leave-active`,leaveToClass:b=`${n}-leave-to`}=t,y=sy(i),_=y&&y[0],x=y&&y[1],{onBeforeEnter:N,onEnter:w,onEnterCancelled:L,onLeave:j,onLeaveCancelled:K,onBeforeAppear:q=N,onAppear:ee=w,onAppearCancelled:T=L}=e,D=(H,_e,He,dt)=>{H._enterResolve=void 0,H._enterCancelled=dt,Xn(H,_e?u:a),Xn(H,_e?c:o),He&&He()},z=(H,_e)=>{H._leaveResolve=void 0,H._isLeaving=!1,Xn(H,d),Xn(H,b),Xn(H,f),_e&&_e()},re=H=>(_e,He)=>{const dt=H?ee:w,Ce=()=>{_e._enterResolve===Ce&&D(_e,H,He)};_e._enterResolve=Ce,Qn(dt,[_e,Ce]),wu(()=>{Xn(_e,H?l:r),_e._enterResolve===Ce&&(ln(_e,H?u:a),bu(dt)||xu(_e,s,_,Ce))})};return Xe(e,{onBeforeEnter(H){Qn(N,[H]),ln(H,r),ln(H,o)},onBeforeAppear(H){Qn(q,[H]),ln(H,l),ln(H,c)},onEnter:re(!1),onAppear:re(!0),onLeave(H,_e){H._isLeaving=!0;const He=()=>{H._leaveResolve===He&&z(H,_e)};H._leaveResolve=He,ln(H,d),H._enterCancelled?(ln(H,f),Eu(H)):(Eu(H),ln(H,f)),wu(()=>{H._leaveResolve===He&&(Xn(H,d),ln(H,b),bu(j)||xu(H,s,x,He))}),Qn(j,[H,He])},onEnterCancelled(H){D(H,!1,void 0,!0),Qn(L,[H])},onAppearCancelled(H){D(H,!0,void 0,!0),Qn(T,[H])},onLeaveCancelled(H){z(H),Qn(K,[H])}})}function sy(t){if(t==null)return null;if(Me(t))return[Ea(t.enter),Ea(t.leave)];{const e=Ea(t);return[e,e]}}function Ea(t){return Qm(t)}function ln(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[Yi]||(t[Yi]=new Set)).add(e)}function Xn(t,e){e.split(/\s+/).forEach(s=>s&&t.classList.remove(s));const n=t[Yi];n&&(n.delete(e),n.size||(t[Yi]=void 0))}function wu(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let iy=0;function xu(t,e,n,s){const i=t._endId=++iy,r=()=>{i===t._endId&&s()};if(n!=null)return setTimeout(r,n);const{type:o,timeout:a,propCount:l}=ry(t,e);if(!o)return s();const c=o+"end";let u=0;const d=()=>{t.removeEventListener(c,f),r()},f=b=>{b.target===t&&++u>=l&&d()};setTimeout(()=>{u<l&&d()},a+1),t.addEventListener(c,f)}function ry(t,e){const n=window.getComputedStyle(t),s=y=>(n[y]||"").split(", "),i=s(`${En}Delay`),r=s(`${En}Duration`),o=Cu(i,r),a=s(`${hi}Delay`),l=s(`${hi}Duration`),c=Cu(a,l);let u=null,d=0,f=0;e===En?o>0&&(u=En,d=o,f=r.length):e===hi?c>0&&(u=hi,d=c,f=l.length):(d=Math.max(o,c),u=d>0?o>c?En:hi:null,f=u?u===En?r.length:l.length:0);const b=u===En&&/\b(?:transform|all)(?:,|$)/.test(s(`${En}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:b}}function Cu(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,s)=>Su(n)+Su(t[s])))}function Su(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function Eu(t){return(t?t.ownerDocument:document).body.offsetHeight}function oy(t,e,n){const s=t[Yi];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const ku=Symbol("_vod"),ay=Symbol("_vsh"),ly=Symbol(""),cy=/(?:^|;)\s*display\s*:/;function uy(t,e,n){const s=t.style,i=Ve(n);let r=!1;if(n&&!i){if(e)if(Ve(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&bi(s,a,"")}else for(const o in e)n[o]==null&&bi(s,o,"");for(const o in n){o==="display"&&(r=!0);const a=n[o];a!=null?hy(t,o,!Ve(e)&&e?e[o]:void 0,a)||bi(s,o,a):bi(s,o,"")}}else if(i){if(e!==n){const o=s[ly];o&&(n+=";"+o),s.cssText=n,r=cy.test(n)}}else e&&t.removeAttribute("style");ku in t&&((!i||e!==n)&&(t[ku]=r?s.display:""),t[ay]&&(s.display="none"))}const Tr=/\s*!important$/;function bi(t,e,n){if(X(n))n.forEach(s=>bi(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))Tr.test(n)?t.setProperty(e,n.replace(Tr,""),"important"):t.setProperty(e,n);else{const s=dy(t,e);Tr.test(n)?t.setProperty(qn(s),n.replace(Tr,""),"important"):t[s]=n}}const Iu=["Webkit","Moz","ms"],ka={};function dy(t,e){const n=ka[e];if(n)return n;let s=_t(e);if(s!=="filter"&&s in t)return ka[e]=s;s=Lo(s);for(let i=0;i<Iu.length;i++){const r=Iu[i]+s;if(r in t)return ka[e]=r}return e}function hy(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Ve(s)&&n===s}const Tu="http://www.w3.org/1999/xlink";function Au(t,e,n,s,i,r=sg(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Tu,e.slice(6,e.length)):t.setAttributeNS(Tu,e,n):n==null||r&&!ph(n)?t.removeAttribute(e):t.setAttribute(e,r?"":It(n)?String(n):n)}function Ru(t,e,n,s,i){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?wf(n):n);return}const r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=ph(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(i||e)}function Ms(t,e,n,s){t.addEventListener(e,n,s)}function fy(t,e,n,s){t.removeEventListener(e,n,s)}const Pu=Symbol("_vei");function py(t,e,n,s,i=null){const r=t[Pu]||(t[Pu]={}),o=r[e];if(s&&o)o.value=s;else{const[a,l]=_y(e);if(s){const c=r[e]=by(s,i);Ms(t,a,c,l)}else o&&(fy(t,a,o,l),r[e]=void 0)}}const my=/(Once|Passive|Capture)$/,gy=/^on:?(?:Once|Passive|Capture)$/;function _y(t){let e,n;for(;(n=t.match(my))&&!gy.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):qn(t.slice(2)),e]}let Ia=0;const yy=Promise.resolve(),vy=()=>Ia||(yy.then(()=>Ia=0),Ia=Date.now());function by(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const i=n.value;if(X(i)){const r=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{r.call(s),s._stopped=!0};const o=i.slice(),a=[s];for(let l=0;l<o.length&&!s._stopped;l++){const c=o[l];c&&Mt(c,e,5,a)}}else Mt(i,e,5,[s])};return n.value=t,n.attached=vy(),n}const Nu=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,wy=(t,e,n,s,i,r)=>{const o=i==="svg";e==="class"?oy(t,s,o):e==="style"?uy(t,n,s):No(e)?Mo(e)||py(t,e,n,s,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):xy(t,e,s,o))?(Ru(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Au(t,e,s,o,r,e!=="value")):t._isVueCE&&(Cy(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!Ve(s)))?Ru(t,_t(e),s,r,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),Au(t,e,s,o))};function xy(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&Nu(e)&&ae(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const i=t.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return Nu(e)&&Ve(n)?!1:e in t}function Cy(t,e){const n=t._def.props;if(!n)return!1;const s=_t(e);return Array.isArray(n)?n.some(i=>_t(i)===s):Object.keys(n).some(i=>_t(i)===s)}const Mu=t=>{const e=t.props["onUpdate:modelValue"]||!1;return X(e)?n=>Ur(e,n):e};function Sy(t){t.target.composing=!0}function Ou(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Ar=Symbol("_assign"),Rr=Symbol("_initialValue");function Ta(t,e,n){return e&&(t=t.trim()),n&&(t=Ll(t)),t}const Pi={created(t,{modifiers:{lazy:e,trim:n,number:s}},i){t.parentNode&&(t.type==="text"?t[Rr]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[Rr]=t.defaultValue.replace(/\r\n?/g,`
`))),t[Ar]=Mu(i);const r=s||i.props&&i.props.type==="number";Ms(t,e?"change":"input",o=>{o.target.composing||t[Ar](Ta(t.value,n,r))}),(n||r)&&Ms(t,"change",()=>{t.value=Ta(t.value,n,r)}),e||(Ms(t,"compositionstart",Sy),Ms(t,"compositionend",Ou),Ms(t,"change",Ou))},mounted(t,{value:e,modifiers:{trim:n,number:s}}){const i=e??"",r=t[Rr];delete t[Rr],r!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==r?t[Ar](Ta(t.value,n,s)):t.value=i},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:i,number:r}},o){if(t[Ar]=Mu(o),t.composing)return;const a=(r||t.type==="number")&&!/^0\d/.test(t.value)?Ll(t.value):t.value,l=e??"";if(a===l)return;const c=t.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===t&&t.type!=="range"&&(s&&e===n||i&&t.value.trim()===l)||(t.value=l)}},Ey={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Hr=(t,e)=>{const n=t._withKeys||(t._withKeys={}),s=e.join("."),i=n[s];if(i)return i;const r=e.some(o=>o==="left"||o==="right");return n[s]=o=>{if(!("key"in o))return r?t(o):void 0;const a=qn(o.key);if(e.some(l=>l===a||Ey[l]===a))return t(o)}},ky=Xe({patchProp:wy},Z_);let Du;function Iy(){return Du||(Du=R_(ky))}const Ty=(...t)=>{const e=Iy().createApp(...t),{mount:n}=e;return e.mount=s=>{const i=Ry(s);if(!i)return;const r=e._component;!ae(r)&&!r.render&&!r.template&&(r.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=n(i,!1,Ay(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},e};function Ay(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function Ry(t){return Ve(t)?document.querySelector(t):t}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Cf;const Yo=t=>Cf=t,Sf=Symbol();function rl(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var Ni;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(Ni||(Ni={}));function Py(){const t=_h(!0),e=t.run(()=>as({}));let n=[],s=[];const i=zl({install(r){Yo(i),i._a=r,r.provide(Sf,i),r.config.globalProperties.$pinia=i,s.forEach(o=>n.push(o)),s=[]},use(r){return this._a?n.push(r):s.push(r),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return i}const Ef=()=>{};function Lu(t,e,n,s=Ef){t.push(e);const i=()=>{const r=t.indexOf(e);r>-1&&(t.splice(r,1),s())};return!n&&$l()&&yh(i),i}function Ts(t,...e){t.slice().forEach(n=>{n(...e)})}const Ny=t=>t(),Fu=Symbol(),Aa=Symbol();function ol(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,s)=>t.set(s,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const s=e[n],i=t[n];rl(i)&&rl(s)&&t.hasOwnProperty(n)&&!qe(s)&&!Ht(s)?t[n]=ol(i,s):t[n]=s}return t}const My=Symbol();function Oy(t){return!rl(t)||!t.hasOwnProperty(My)}const{assign:In}=Object;function Dy(t){return!!(qe(t)&&t.effect)}function Ly(t,e,n,s){const{state:i,actions:r,getters:o}=e,a=n.state.value[t];let l;function c(){a||(n.state.value[t]=i?i():{});const u=Tg(n.state.value[t]);return In(u,r,Object.keys(o||{}).reduce((d,f)=>(d[f]=zl(de(()=>{Yo(n);const b=n._s.get(t);return o[f].call(b,b)})),d),{}))}return l=kf(t,c,e,n,s,!0),l}function kf(t,e,n={},s,i,r){let o;const a=In({actions:{}},n),l={deep:!0};let c,u,d=[],f=[],b;const y=s.state.value[t];!r&&!y&&(s.state.value[t]={});let _;function x(T){let D;c=u=!1,typeof T=="function"?(T(s.state.value[t]),D={type:Ni.patchFunction,storeId:t,events:b}):(ol(s.state.value[t],T),D={type:Ni.patchObject,payload:T,storeId:t,events:b});const z=_=Symbol();Qr().then(()=>{_===z&&(c=!0)}),u=!0,Ts(d,D,s.state.value[t])}const N=r?function(){const{state:D}=n,z=D?D():{};this.$patch(re=>{In(re,z)})}:Ef;function w(){o.stop(),d=[],f=[],s._s.delete(t)}const L=(T,D="")=>{if(Fu in T)return T[Aa]=D,T;const z=function(){Yo(s);const re=Array.from(arguments),H=[],_e=[];function He(ue){H.push(ue)}function dt(ue){_e.push(ue)}Ts(f,{args:re,name:z[Aa],store:K,after:He,onError:dt});let Ce;try{Ce=T.apply(this&&this.$id===t?this:K,re)}catch(ue){throw Ts(_e,ue),ue}return Ce instanceof Promise?Ce.then(ue=>(Ts(H,ue),ue)).catch(ue=>(Ts(_e,ue),Promise.reject(ue))):(Ts(H,Ce),Ce)};return z[Fu]=!0,z[Aa]=D,z},j={_p:s,$id:t,$onAction:Lu.bind(null,f),$patch:x,$reset:N,$subscribe(T,D={}){const z=Lu(d,T,D.detached,()=>re()),re=o.run(()=>Ds(()=>s.state.value[t],H=>{(D.flush==="sync"?u:c)&&T({storeId:t,type:Ni.direct,events:b},H)},In({},l,D)));return z},$dispose:w},K=Bo(j);s._s.set(t,K);const ee=(s._a&&s._a.runWithContext||Ny)(()=>s._e.run(()=>(o=_h()).run(()=>e({action:L}))));for(const T in ee){const D=ee[T];if(qe(D)&&!Dy(D)||Ht(D))r||(y&&Oy(D)&&(qe(D)?D.value=y[T]:ol(D,y[T])),s.state.value[t][T]=D);else if(typeof D=="function"){const z=L(D,T);ee[T]=z,a.actions[T]=D}}return In(K,ee),In(we(K),ee),Object.defineProperty(K,"$state",{get:()=>s.state.value[t],set:T=>{x(D=>{In(D,T)})}}),s._p.forEach(T=>{In(K,o.run(()=>T({store:K,app:s._a,pinia:s,options:a})))}),y&&r&&n.hydrate&&n.hydrate(K.$state,y),c=!0,u=!0,K}/*! #__NO_SIDE_EFFECTS__ */function If(t,e,n){let s,i;const r=typeof e=="function";typeof t=="string"?(s=t,i=r?n:e):(i=t,s=t.id);function o(a,l){const c=Bg();return a=a||(c?Ei(Sf,null):null),a&&Yo(a),a=Cf,a._s.has(s)||(r?kf(s,e,i,a):Ly(s,i,a)),a._s.get(s)}return o.$id=s,o}const $u=[{n:"Chiranjeevi",f:["Khaidi","Gharana Mogudu","Indra","Khaidi No. 150"]},{n:"Pawan Kalyan",f:["Tholi Prema","Kushi","Gabbar Singh","Attarintiki Daredi"]},{n:"Nagarjuna",f:["Shiva","Ninne Pelladata","Annamayya","Manmadhudu"]},{n:"Venkatesh",f:["Bobbili Raja","Kshana Kshanam","Malliswari","F2"]},{n:"Balakrishna",f:["Samarasimha Reddy","Narasimha Naidu","Legend","Akhanda"]},{n:"Mahesh Babu",f:["Okkadu","Pokiri","Dookudu","Srimanthudu"]},{n:"Jr NTR",f:["Student No.1","Simhadri","Temper","RRR"]},{n:"Ram Charan",f:["Magadheera","Rangasthalam","RRR","Game Changer"]},{n:"Allu Arjun",f:["Arya","Desamuduru","Ala Vaikunthapurramuloo","Pushpa"]},{n:"Prabhas",f:["Varsham","Mirchi","Baahubali","Salaar"]},{n:"Nani",f:["Eega","Bhale Bhale Magadivoy","Jersey","Dasara"]},{n:"Vijay Deverakonda",f:["Pelli Choopulu","Arjun Reddy","Geetha Govindam","Dear Comrade"]},{n:"Rana Daggubati",f:["Leader","Baahubali","Nene Raju Nene Mantri"]},{n:"Ravi Teja",f:["Idiot","Vikramarkudu","Kick","Krack"]},{n:"Naga Chaitanya",f:["Ye Maaya Chesave","Manam","Majili","Love Story"]},{n:"Nithiin",f:["Jayam","Ishq","A Aa","Bheeshma"]},{n:"Akhil Akkineni",f:["Akhil","Hello","Mr. Majnu","Agent"]},{n:"Varun Tej",f:["Mukunda","Fidaa","Gaddalakonda Ganesh"]},{n:"Sharwanand",f:["Run Raja Run","Shatamanam Bhavati","Mahanubhavudu"]},{n:"Adivi Sesh",f:["Kshanam","Goodachari","Evaru","Major"]},{n:"Nikhil Siddharth",f:["Happy Days","Swamy Ra Ra","Karthikeya"]},{n:"Siddhu Jonnalagadda",f:["Krishna and His Leela","DJ Tillu","Tillu Square"]},{n:"Naveen Polishetty",f:["Agent Sai Srinivasa Athreya","Jathi Ratnalu","Miss Shetty Mr Polishetty"]},{n:"Teja Sajja",f:["Zombie Reddy","HanuMan"]},{n:"Vishwak Sen",f:["Falaknuma Das","HIT","Das Ka Dhamki"]},{n:"NTR",f:["Pathala Bhairavi","Mayabazar","Daana Veera Soora Karna"]},{n:"ANR",f:["Devadasu","Missamma","Prema Nagar"]},{n:"Krishna",f:["Gudachari 116","Alluri Seetharama Raju","Mosagallaku Mosagadu"]},{n:"Savitri",f:["Devadasu","Missamma","Mayabazar","Gundamma Katha"]},{n:"Sridevi",f:["Vetagadu","Jagadeka Veerudu Athiloka Sundari","Kshana Kshanam"]},{n:"Samantha",f:["Ye Maaya Chesave","Eega","Rangasthalam","Oh Baby"]},{n:"Anushka Shetty",f:["Arundhati","Mirchi","Rudhramadevi","Baahubali"]},{n:"Rashmika Mandanna",f:["Chalo","Geetha Govindam","Dear Comrade","Pushpa"]},{n:"Pooja Hegde",f:["Oka Laila Kosam","Duvvada Jagannadham","Ala Vaikunthapurramuloo"]},{n:"Kajal Aggarwal",f:["Magadheera","Darling","Mr. Perfect","Businessman"]},{n:"Tamannaah",f:["Happy Days","100% Love","Racha","Baahubali"]},{n:"Sai Pallavi",f:["Fidaa","Love Story","Shyam Singha Roy","Virata Parvam"]},{n:"Keerthy Suresh",f:["Nenu Sailaja","Mahanati","Sarkaru Vaari Paata","Dasara"]},{n:"Nithya Menen",f:["Ala Modalaindi","Gunde Jaari Gallanthayyinde","Ninnu Kori"]},{n:"Sreeleela",f:["Pelli SandaD","Dhamaka","Bhagavanth Kesari"]},{n:"Mrunal Thakur",f:["Sita Ramam","Hi Nanna","The Family Star"]},{n:"Trisha",f:["Varsham","Athadu","Nuvvostanante Nenoddantana"]},{n:"Ileana",f:["Devadasu","Pokiri","Jalsa","Julayi"]},{n:"Ramya Krishnan",f:["Alluda Majaka","Narasimha Naidu","Baahubali"]},{n:"Brahmanandam",f:["Athadu","Dookudu","Adhurs","Race Gurram"]}],Uu=[{n:"Sai Dharam Tej",f:["Supreme","Chitralahari","Republic"]},{n:"Gopichand",f:["Yagnam","Lakshyam","Gautham Nanda"]},{n:"Nandamuri Kalyan Ram",f:["Athanokkade","Pataas","Bimbisara"]},{n:"Allari Naresh",f:["Allari","Gamyam","Sudigadu","Naandhi"]},{n:"Sundeep Kishan",f:["Routine Love Story","Venkatadri Express","Michael"]},{n:"Raj Tarun",f:["Uyyala Jampala","Cinema Choopista Mava","Kumari 21F"]},{n:"Naga Shaurya",f:["Oohalu Gusagusalade","Chalo"]},{n:"Bellamkonda Sreenivas",f:["Alludu Seenu","Jaya Janaki Nayaka","Rakshasudu"]},{n:"Panja Vaisshnav Tej",f:["Uppena","Kondapolam"]},{n:"Kiran Abbavaram",f:["SR Kalyanamandapam","Dilruba"]},{n:"Satyadev",f:["Bluff Master","Krishna and His Leela","Godse"]},{n:"Sumanth",f:["Satyam","Godavari","Malli Raava"]},{n:"Siddharth",f:["Nuvvostanante Nenoddantana","Bommarillu","Oye"]},{n:"Tarun",f:["Nuvve Kavali","Nuvvu Leka Nenu Lenu"]},{n:"Uday Kiran",f:["Chitram","Nuvvu Nenu","Manasantha Nuvve"]},{n:"Manchu Vishnu",f:["Dhee","Denikaina Ready"]},{n:"Manchu Manoj",f:["Bindaas","Prasthanam"]},{n:"Aadi Saikumar",f:["Prema Kavali","Lovely","Rough"]},{n:"Nivetha Thomas",f:["Gentleman","Ninnu Kori","Jai Lava Kusa","Brochevarevarura"]},{n:"Krithi Shetty",f:["Uppena","Shyam Singha Roy","Bangarraju"]},{n:"Shriya Saran",f:["Nuvvu Nenu","Santosham","Chatrapathi"]},{n:"Genelia",f:["Sye","Bommarillu","Happy"]},{n:"Anjali",f:["Seethamma Vakitlo Sirimalle Chettu","Geethanjali","Vakeel Saab"]},{n:"Raashii Khanna",f:["Bengal Tiger","Supreme","Tholi Prema"]},{n:"Lavanya Tripathi",f:["Andala Rakshasi","Bhale Bhale Magadivoy","Mister"]},{n:"Anupama Parameswaran",f:["A Aa","Rakshasudu","Karthikeya 2"]},{n:"Faria Abdullah",f:["Jathi Ratnalu","Like Share & Subscribe"]},{n:"Hansika",f:["Desamuduru","Kantri","Maska"]},{n:"Payal Rajput",f:["RX 100","Venky Mama","Disco Raja"]},{n:"Nabha Natesh",f:["Nannu Dochukunduvate","iSmart Shankar","Disco Raja"]},{n:"Pragya Jaiswal",f:["Kanche","Akhanda"]},{n:"Eesha Rebba",f:["Bhale Manchi Roju","Ami Thumi","Awe"]},{n:"Ruhani Sharma",f:["Chi La Sow","HIT","Dirty Hari"]},{n:"Meenakshi Chaudhary",f:["Khiladi","HIT 2","Lucky Baskhar"]},{n:"Charmme Kaur",f:["Anukokunda Oka Roju","Mantra"]},{n:"Vijayashanti",f:["Pratighatana","Karthavyam","Osey Ramulamma"]},{n:"Jayaprada",f:["Siri Siri Muvva","Adavi Ramudu","Sagara Sangamam"]},{n:"Jayasudha",f:["Idi Katha Kaadu","Meghasandesam"]},{n:"Soundarya",f:["Ammoru","Annamayya","Raja"]},{n:"SV Ranga Rao",f:["Pathala Bhairavi","Mayabazar","Nartanasala"]},{n:"Krishnam Raju",f:["Bobbili Brahmanna","Tandra Paparayudu"]},{n:"Mohan Babu",f:["Assembly Rowdy","Pedarayudu","Rayalaseema Ramanna Chowdary"]},{n:"Rajendra Prasad",f:["Ladies Tailor","Mayalodu","Aa Naluguru"]},{n:"Jagapathi Babu",f:["Peddarikam","Legend","Srimanthudu"]},{n:"Prakash Raj",f:["Antahpuram","Okkadu","Bommarillu","Attarintiki Daredi"]},{n:"Kota Srinivasa Rao",f:["Gaayam","Money","Aa Naluguru"]},{n:"Jaya Prakash Reddy",f:["Samarasimha Reddy","Narasimha Naidu"]},{n:"Sonu Sood",f:["Arundhati","Dookudu","Julayi"]},{n:"Sunil",f:["Arya","Maryada Ramanna","Poola Rangadu"]},{n:"Vennela Kishore",f:["Vennela","Bhale Bhale Magadivoy","F2"]},{n:"Priyadarshi",f:["Pelli Choopulu","Mallesham","Jathi Ratnalu","Balagam"]},{n:"Rahul Ramakrishna",f:["Arjun Reddy","Jathi Ratnalu"]},{n:"Rao Ramesh",f:["Seethamma Vakitlo Sirimalle Chettu","Rangasthalam","Jersey"]},{n:"Satya",f:["DJ Tillu","Tillu Square"]},{n:"Anasuya",f:["Rangasthalam","Pushpa"]}],lt={stars:{id:"stars",name:"Star Power",blurb:"The names everyone at the table already knows. Start here.",cards:$u},deep:{id:"deep",name:"Deep Cuts",blurb:"Character actors, comedians, veterans and the newer faces. For the film buffs.",cards:Uu},all:{id:"all",name:"Full House",blurb:"Every actor in both decks, shuffled together.",cards:[...$u,...Uu]}},Fy=[lt.stars,lt.deep,lt.all],Mi=3,Oi=8,mt={BASE:15,FLOOR:3,QUESTION:1,WRONG:2,FILM:3};function Jo(t,e=Math.random){const n=[...t];for(let s=n.length-1;s>0;s--){const i=Math.floor(e()*(s+1));[n[s],n[i]]=[n[i],n[s]]}return n}function Ql({questions:t=0,wrongGuesses:e=0,filmsShown:n=0}={}){const s=t*mt.QUESTION+e*mt.WRONG+n*mt.FILM;return Math.max(mt.FLOOR,mt.BASE-s)}function Tf({solved:t,questions:e=0,wrongGuesses:n=0,filmsShown:s=0}={}){return t?Ql({questions:e,wrongGuesses:n,filmsShown:s}):0}function $y(t,e,n=[],s=Math.random){const i=new Set(n);let r=t.filter(o=>!i.has(o.n));return r.length<e&&(r=[...t]),Jo(r,s).slice(0,e)}function Bu(t,e){const n=[];for(let s=0;s<e;s++)for(let i=0;i<t;i++)n.push({round:s+1,player:i});return n}function Uy(t){return[...t].map((e,n)=>({...e,seat:n})).sort((e,n)=>n.score!==e.score?n.score-e.score:e.questionsAsked!==n.questionsAsked?e.questionsAsked-n.questionsAsked:e.seat-n.seat)}function By(t){if(!t.length)return[];const e=Math.max(...t.map(n=>n.score));return e<=0&&t.every(n=>n.solved===0)?[]:t.filter(n=>n.score===e)}function Hu(t){return{name:t,score:0,solved:0,questionsAsked:0,turns:0}}const Hy=["ask","guess","film","pass"],Wy=4,Af=["yes","no"];function Rf(){return{turns:0,questions:0,wrongGuesses:0,filmsShown:0,solved:!1,score:0}}function ps(t={},e){return{...Rf(),...t[e]??{}}}function Vy(t,e){const n=ps(t,e);return Ql({questions:n.questions,wrongGuesses:n.wrongGuesses,filmsShown:n.filmsShown})}function jy(t,e={},n={}){return t.map((s,i)=>{var r;return{uid:s,seat:i,name:((r=n[s])==null?void 0:r.name)??"",...ps(e,s)}}).filter(s=>s.solved).sort((s,i)=>i.score-s.score||s.turns-i.turns||s.seat-i.seat).map((s,i)=>({...s,place:i+1}))}class Pe extends Error{constructor(e,n){super(n),this.code=e}}function zy(t,e){var r,o,a,l;if(!t||t.status!=="playing")throw new Pe("not-playing","The game is not running.");if((r=t.turn)!=null&&r.pending&&e.type!=="ask")throw new Pe("awaiting-answer","Wait for your question to be answered.");const s=(t.order??[])[((o=t.turn)==null?void 0:o.seat)??-1];if(!s)throw new Pe("no-turn","Nobody is on turn.");const i=e.type==="pass"&&e.by===t.hostId;if(e.by!==s&&!i)throw new Pe("not-your-turn","It is not your turn.");if(!Hy.includes(e.type))throw new Pe("bad-action","Unknown action.");if(e.type==="ask"){if(!String(e.question??"").trim())throw new Pe("empty-question","Type the question you asked.");if(!Af.includes(e.answer))throw new Pe("bad-answer","The answer must be yes or no.")}if(e.type!=="pass"&&e.type==="film"){const c=(a=t.secrets)==null?void 0:a[s],u=ps(t.progress,s).filmsShown;if(!c||u>=(((l=c.films)==null?void 0:l.length)??0))throw new Pe("no-films","No films left to reveal.")}}function pn(t,e,n){var w,L,j,K;zy(t,e);const{nextSeat:s,isGameOver:i}=n,r=t.order??[],o=t.turn.seat,a=r[o],l=ps(t.progress,a);e.type!=="pass"&&(l.turns+=1);const c={seat:o,uid:a,name:((L=(w=t.players)==null?void 0:w[a])==null?void 0:L.name)??"",type:e.type,at:e.at??0};if(e.type==="ask"&&(l.questions+=1,c.question=String(e.question).trim().slice(0,140),c.answer=e.answer),e.type==="film"){const q=t.secrets[a].films[l.filmsShown];l.filmsShown+=1,c.film=q}e.type==="guess"&&(c.guess=String(e.guess??"").trim().slice(0,60),c.correct=!!e.correct,e.correct?(l.solved=!0,l.score=Tf({solved:!0,questions:l.questions,wrongGuesses:l.wrongGuesses,filmsShown:l.filmsShown}),c.actor=t.secrets[a].actor):l.wrongGuesses+=1);const u={...t.progress,[a]:l},d=s(r,u,o)??o,f=d<=o,b=((j=t.turn)==null?void 0:j.round)??1,y=f?b+1:b,_=((K=t.settings)==null?void 0:K.rounds)??Wy,x=y>_,N=i(r,u)||x;return{...t,progress:u,history:[...t.history??[],c],status:N?"done":"playing",turn:{seat:N?o:d,pending:null,round:N?b:y,deadline:N?null:Xl(t,e.at)}}}function Xl(t,e=Date.now()){var s;const n=((s=t.settings)==null?void 0:s.turnSeconds)??0;return n>0?(e||Date.now())+n*1e3:null}function Gy(t,e=Date.now()){var s;const n=(s=t==null?void 0:t.turn)==null?void 0:s.deadline;return!!n&&e>n&&t.status==="playing"}function Pf(t,e,n){const{shuffle:s}=n,i=t.order??[];if(i.length<3)throw new Pe("too-few","You need at least 3 players.");if(i.length>((e==null?void 0:e.length)??0))throw new Pe("deck-too-small","Deck too small.");const r=s(e).slice(0,i.length),o={},a={};return i.forEach((l,c)=>{o[l]={actor:r[c].n,films:[...r[c].f]},a[l]=Rf()}),{...t,status:"playing",secrets:o,progress:a,history:[],turn:{seat:0,pending:null,round:1,deadline:Xl(t)}}}function al(t,{by:e,question:n,answererUid:s,at:i=0}){var a,l;if(!t||t.status!=="playing")throw new Pe("not-playing","The game is not running.");const r=(t.order??[])[((a=t.turn)==null?void 0:a.seat)??-1];if(!r||e!==r)throw new Pe("not-your-turn","It is not your turn.");if((l=t.turn)!=null&&l.pending)throw new Pe("already-asking","You already have a question out.");const o=String(n??"").trim();if(!o)throw new Pe("empty-question","Type the question you asked.");if(!s||s===e)throw new Pe("bad-answerer","Someone else must answer.");return{...t,turn:{...t.turn,pending:{question:o.slice(0,140),askerUid:e,answererUid:s,at:i}}}}function ll(t,{by:e,answer:n,at:s=0},i){var a;const r=(a=t==null?void 0:t.turn)==null?void 0:a.pending;if(!r)throw new Pe("nothing-pending","There is no question waiting.");if(e!==r.answererUid)throw new Pe("not-answerer","Someone else is answering.");if(!Af.includes(n))throw new Pe("bad-answer","The answer must be yes or no.");const o={...t,turn:{...t.turn,pending:null}};return pn(o,{by:r.askerUid,type:"ask",question:r.question,answer:n,at:s},i)}function Nf(t,{by:e}){var s;const n=(s=t==null?void 0:t.turn)==null?void 0:s.pending;if(!n)throw new Pe("nothing-pending","There is no question waiting.");if(e!==n.answererUid)throw new Pe("not-answerer","Someone else is answering.");return{...t,turn:{...t.turn,pending:null}}}function Mf(t,{by:e,uid:n},s){var b,y,_,x,N,w,L,j,K;if(e!==t.hostId)throw new Pe("not-host","Only the host can remove a player.");if(n===t.hostId)throw new Pe("not-self","You cannot remove yourself.");if(!((b=t.players)!=null&&b[n]))throw new Pe("no-player","They have already left.");const i={...t.players};delete i[n];const r=(t.order??[]).filter(q=>q!==n),o={...t.progress};delete o[n];const a={...t.secrets};delete a[n];const l={...t,players:i,order:r,progress:o,secrets:a};if(t.status!=="playing")return l;if(r.length<3)return{...l,status:"done",turn:{...t.turn,pending:null}};const c=((_=t.order)==null?void 0:_[(y=t.turn)==null?void 0:y.seat])===n,u=((N=(x=t.turn)==null?void 0:x.pending)==null?void 0:N.answererUid)===n,d=((L=(w=t.turn)==null?void 0:w.pending)==null?void 0:L.askerUid)===n;let f=((j=t.turn)==null?void 0:j.seat)??0;return(c||f>=r.length)&&(f=s.nextSeat(r,o,Math.min(f,r.length-1)-1)??0),{...l,status:s.isGameOver(r,o)?"done":"playing",turn:{seat:f,pending:c||u||d?null:t.turn.pending,round:((K=t.turn)==null?void 0:K.round)??1,deadline:Xl(t)}}}function cl({uid:t,name:e,text:n,at:s=0}){const i=String(n??"").trim();return i?{uid:t,name:String(e??"").slice(0,14),text:i.slice(0,200),at:s}:null}const ul="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Zl=6,Pr=3,qy=8;function Of(t=Math.random){let e="";for(let n=0;n<Zl;n++)e+=ul[Math.floor(t()*ul.length)];return e}function Ky(t){return typeof t!="string"||t.length!==Zl?!1:[...t].every(e=>ul.includes(e))}function Yy(t){return String(t??"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,Zl)}function dl(t={}){return Object.entries(t).map(([e,n])=>({uid:e,joinedAt:(n==null?void 0:n.joinedAt)??0})).sort((e,n)=>e.joinedAt-n.joinedAt||(e.uid<n.uid?-1:1)).map(e=>e.uid)}function Df(t){return t<=4?t-1:t-2}function Lf(t,e={},n=-1){var i;const s=t.length;for(let r=1;r<=s;r++){const o=(n+r+s)%s;if(!((i=e[t[o]])!=null&&i.solved))return o}return null}function ro(t,e){return t.length<2?null:(e+1)%t.length}function Ff(t,e={}){return t.filter(s=>{var i;return(i=e[s])==null?void 0:i.solved}).length>=Df(t.length)?!0:t.every(s=>{var i;return(i=e[s])==null?void 0:i.solved})}const Wu=["Rahul","Priya","Arun","Sneha","Kiran","Divya","Teja"],cn={nextSeat:Lf,isGameOver:Ff,shuffle:Jo},Vu=[{build:(t,e)=>{const n=e[Math.floor(Math.random()*e.length)],s=n.f[Math.floor(Math.random()*n.f.length)];return{question:`Was I in ${s}?`,truth:t.f.includes(s)}}},{build:t=>({question:"Do I have more than two films listed?",truth:t.f.length>2})},{build:t=>({question:"Does my name start with a letter before M?",truth:t.n[0].toUpperCase()<"M"})},{build:t=>({question:"Am I one of the big household names?",truth:lt.stars.cards.some(e=>e.n===t.n)})},{build:t=>({question:"Is my name one word?",truth:!t.n.includes(" ")})}];function Jy({myName:t="You",botCount:e=5,packs:n=["stars","deep"],settings:s={rounds:4,turnSeconds:0},speed:i=1700}={}){const r=new Set;let o=null,a=null,l=!1;const c="u0",u=()=>{const T=n.flatMap(D=>{var z;return((z=lt[D])==null?void 0:z.cards)??[]});return T.length?T:lt.all.cards},d=()=>{const T=b();r.forEach(D=>D(T))};function f(T){o=T,d(),L()}function b(){if(!o)return null;const T=o.status==="done",D={};for(const[z,re]of Object.entries(o.secrets??{}))(z!==c||T)&&(D[z]=re);return{...o,secrets:D}}function y(){const T={[c]:{name:t,joinedAt:Date.now()}};o={code:Of(),status:"lobby",hostId:c,settings:s,players:T,order:[c],progress:{},secrets:{},history:[],chat:[],turn:{seat:0,pending:null}},d();for(let D=0;D<e;D++)setTimeout(()=>{if(l||!o||o.status!=="lobby")return;const z=`b${D}`,re={...o.players,[z]:{name:Wu[D%Wu.length],joinedAt:Date.now()+D}};f({...o,players:re,order:dl(re)})},600+D*750);return o.code}function _(){f(Pf(o,u(),cn))}const x=()=>{var T;return(T=o==null?void 0:o.order)==null?void 0:T[o.turn.seat]},N=()=>{var T;return(T=o==null?void 0:o.order)==null?void 0:T[ro(o.order,o.turn.seat)]},w={me:c,get code(){return(o==null?void 0:o.code)??""},subscribe(T){return r.add(T),T(b()),()=>r.delete(T)},create:y,join(){throw new Error("Demo mode runs on this device only — drop ?demo=1 to join a real room.")},start:_,ask(T){f(al(o,{by:c,question:T,answererUid:N(),at:Date.now()}))},answer(T){f(ll(o,{by:c,answer:T,at:Date.now()},cn))},skipAnswer(){f(Nf(o,{by:c}))},sendChat(T){var z;const D=cl({uid:c,name:((z=o.players[c])==null?void 0:z.name)??"You",text:T,at:Date.now()});D&&f({...o,chat:[...o.chat??[],D]})},kick(T){f(Mf(o,{by:c,uid:T},cn))},pass(){f(pn(o,{by:c,type:"pass",at:Date.now()},cn))},setSettings(T){f({...o,settings:{...o.settings,...T}})},guess(T){const D=String(T).trim().toLowerCase()===o.secrets[c].actor.toLowerCase();f(pn(o,{by:c,type:"guess",guess:T,correct:D,at:Date.now()},cn))},showFilm(){f(pn(o,{by:c,type:"film",at:Date.now()},cn))},leave(){},destroy(){l=!0,clearTimeout(a),r.clear()}};function L(){if(clearTimeout(a),l||!o||o.status!=="playing")return;const T=o.turn.pending;if(T&&T.answererUid!==c){a=setTimeout(()=>j(T),i*.7);return}if(T)return;const D=x();!D||D===c||(a=setTimeout(ee,i))}function j(T){var z;if(l||((z=o==null?void 0:o.turn)==null?void 0:z.pending)!==T)return;const D=typeof T.truth=="boolean"?T.truth:Math.random()<.45;f(ll(o,{by:T.answererUid,answer:D?"yes":"no",at:Date.now()},cn))}const K=["anyone got a clue?","this one is hard 😅","I think I know it","ask about the films","no way, really?","ok one more question"];function q(){var re;if(l||!o||o.status!=="playing"||Math.random()>.22)return;const T=o.order.filter(H=>H!==c),D=T[Math.floor(Math.random()*T.length)],z=cl({uid:D,name:((re=o.players[D])==null?void 0:re.name)??"",text:K[Math.floor(Math.random()*K.length)],at:Date.now()});z&&f({...o,chat:[...o.chat??[],z]})}function ee(){if(q(),l||(o==null?void 0:o.status)!=="playing")return;const T=x();if(!T||T===c)return;const D=o.secrets[T],z=ps(o.progress,T),re=u(),H=Math.min(.55,.05+z.turns*.12);if(z.turns>=2&&Math.random()<H){const ue=Math.random()<.65,Te=re[Math.floor(Math.random()*re.length)].n;f(pn(o,{by:T,type:"guess",guess:ue?D.actor:Te,correct:ue,at:Date.now()},cn));return}if(z.filmsShown<D.films.length&&Math.random()<.18){f(pn(o,{by:T,type:"film",at:Date.now()},cn));return}const _e=Vu[Math.floor(Math.random()*Vu.length)],{question:He,truth:dt}=_e.build({n:D.actor,f:D.films},re),Ce=al(o,{by:T,question:He,answererUid:o.order[ro(o.order,o.turn.seat)],at:Date.now()});Ce.turn.pending.truth=dt,f(Ce)}return w}const Qy=()=>{};var ju={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $f={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B=function(t,e){if(!t)throw ti(e)},ti=function(t){return new Error("Firebase Database ("+$f.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Uf=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Xy=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},ec={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,c=l?t[i+2]:0,u=r>>2,d=(r&3)<<4|a>>4;let f=(a&15)<<2|c>>6,b=c&63;l||(b=64,o||(f=64)),s.push(n[u],n[d],n[f],n[b])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Uf(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Xy(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const c=i<t.length?n[t.charAt(i)]:64;++i;const d=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||c==null||d==null)throw new Zy;const f=r<<2|a>>4;if(s.push(f),c!==64){const b=a<<4&240|c>>2;if(s.push(b),d!==64){const y=c<<6&192|d;s.push(y)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Zy extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Bf=function(t){const e=Uf(t);return ec.encodeByteArray(e,!0)},oo=function(t){return Bf(t).replace(/\./g,"")},ao=function(t){try{return ec.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ev(t){return Hf(void 0,t)}function Hf(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!tv(n)||(t[n]=Hf(t[n],e[n]));return t}function tv(t){return t!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nv(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sv=()=>nv().__FIREBASE_DEFAULTS__,iv=()=>{if(typeof process>"u"||typeof ju>"u")return;const t=ju.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},rv=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,ov=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,zu=new Set;function Ra(t){zu.has(t)||(zu.add(t),console.warn(`[@firebase/util] ${t}`))}function av(t){if(typeof t!="string")return!1;const e=ov.exec(t);if(!e)return!1;const n=Number(e[1]);return n>=1&&n<=65535}function lv(t){var n;if(!t||typeof t!="object"||Array.isArray(t))return;const e=t;if("forceEnvironment"in e&&(Ra("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const s=typeof location<"u"&&location?location.hostname:(n=document.location)==null?void 0:n.hostname;if(!s||!rv.test(s))Ra(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${s||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const i of Object.keys(e.emulatorHosts)){const r=e.emulatorHosts[i];av(r)||(Ra(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const cv=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&ao(t[1]);return e?lv(JSON.parse(e)):void 0},tc=()=>{try{return Qy()||sv()||iv()||cv()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Wf=t=>{var e,n;return(n=(e=tc())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},uv=t=>{const e=Wf(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Vf=()=>{var t;return(t=tc())==null?void 0:t.config},jf=t=>{var e;return(e=tc())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lt{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dv(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...t};return[oo(JSON.stringify(n)),oo(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function nc(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(vt())}function hv(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function fv(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function zf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function pv(){const t=vt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function mv(){return $f.NODE_ADMIN===!0}function gv(){try{return typeof indexedDB=="object"}catch{return!1}}function _v(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)==null?void 0:r.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yv="FirebaseError";class Cn extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=yv,Object.setPrototypeOf(this,Cn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,dr.prototype.create)}}class dr{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?vv(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new Cn(i,a,s)}}function vv(t,e){try{let n=0,s="";for(;n<t.length;){const i=t.indexOf("{$",n);if(i===-1){s+=t.substring(n);break}const r=t.indexOf("}",i+2);if(r===-1){s+=t.substring(n);break}const o=t.substring(i+2,r),a=e[o];s+=t.substring(n,i)+(a!=null?String(a):`<${o}?>`),n=r+1}return s}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ji(t){return JSON.parse(t)}function Ze(t){return JSON.stringify(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gf=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=Ji(ao(r[0])||""),n=Ji(ao(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},bv=function(t){const e=Gf(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},wv=function(t){const e=Gf(t).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zt(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function ms(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function lo(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function co(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function gs(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(Gu(r)&&Gu(o)){if(!gs(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function Gu(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ni(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xv{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let d=0;d<16;d++)s[d]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let d=0;d<16;d++)s[d]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let d=16;d<80;d++){const f=s[d-3]^s[d-8]^s[d-14]^s[d-16];s[d]=(f<<1|f>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,u;for(let d=0;d<80;d++){d<40?d<20?(c=a^r&(o^a),u=1518500249):(c=r^o^a,u=1859775393):d<60?(c=r&o|a&(r|o),u=2400959708):(c=r^o^a,u=3395469782);const f=(i<<5|i>>>27)+c+l+u+s[d]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=f}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function Cv(t,e){const n=new Sv(t,e);return n.subscribe.bind(n)}class Sv{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");Ev(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=Pa),i.error===void 0&&(i.error=Pa),i.complete===void 0&&(i.complete=Pa);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Ev(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Pa(){}function zs(t,e){return`${t} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kv=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,B(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Qo=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ut(t){return t&&t._delegate?t._delegate:t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hr(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function qf(t){return(await fetch(t,{credentials:"include"})).ok}class _s{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ns="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iv{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Lt;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Av(e))try{this.getOrInitializeService({instanceIdentifier:ns})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=ns){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=ns){return this.instances.has(e)}getOptions(e=ns){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){const s=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(s)??new Set;i.add(e),this.onInitCallbacks.set(s,i);const r=this.instances.get(s);return r&&e(r,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:Tv(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=ns){return this.component?this.component.multipleInstances?e:ns:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Tv(t){return t===ns?void 0:t}function Av(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rv{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new Iv(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var qu;(function(t){t.LAZY="LAZY",t.EAGER="EAGER",t.EXPLICIT="EXPLICIT"})(qu||(qu={}));var Ku;(function(t){t.PUBLIC="PUBLIC",t.PRIVATE="PRIVATE",t.VERSION="VERSION"})(Ku||(Ku={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Le;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Le||(Le={}));const Pv={debug:Le.DEBUG,verbose:Le.VERBOSE,info:Le.INFO,warn:Le.WARN,error:Le.ERROR,silent:Le.SILENT},Nv=Le.INFO,Mv={[Le.DEBUG]:"log",[Le.VERBOSE]:"log",[Le.INFO]:"info",[Le.WARN]:"warn",[Le.ERROR]:"error"},Ov=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=Mv[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class sc{constructor(e){this.name=e,this._logLevel=Nv,this._logHandler=Ov,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Le))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Pv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Le.DEBUG,...e),this._logHandler(this,Le.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Le.VERBOSE,...e),this._logHandler(this,Le.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Le.INFO,...e),this._logHandler(this,Le.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Le.WARN,...e),this._logHandler(this,Le.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Le.ERROR,...e),this._logHandler(this,Le.ERROR,...e)}}const Dv=(t,e)=>e.some(n=>t instanceof n);let Yu,Ju;function Lv(){return Yu||(Yu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Fv(){return Ju||(Ju=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Kf=new WeakMap,hl=new WeakMap,Yf=new WeakMap,Na=new WeakMap,ic=new WeakMap;function $v(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(Dn(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Kf.set(n,t)}).catch(()=>{}),ic.set(e,t),e}function Uv(t){if(hl.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});hl.set(t,e)}let fl={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return hl.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Yf.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Dn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Bv(t){fl=t(fl)}function Hv(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Ma(this),e,...n);return Yf.set(s,e.sort?e.sort():[e]),Dn(s)}:Fv().includes(t)?function(...e){return t.apply(Ma(this),e),Dn(Kf.get(this))}:function(...e){return Dn(t.apply(Ma(this),e))}}function Wv(t){return typeof t=="function"?Hv(t):(t instanceof IDBTransaction&&Uv(t),Dv(t,Lv())?new Proxy(t,fl):t)}function Dn(t){if(t instanceof IDBRequest)return $v(t);if(Na.has(t))return Na.get(t);const e=Wv(t);return e!==t&&(Na.set(t,e),ic.set(e,t)),e}const Ma=t=>ic.get(t);function Vv(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=Dn(o);return s&&o.addEventListener("upgradeneeded",l=>{s(Dn(o.result),l.oldVersion,l.newVersion,Dn(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",c=>i(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const jv=["get","getKey","getAll","getAllKeys","count"],zv=["put","add","delete","clear"],Oa=new Map;function Qu(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Oa.get(e))return Oa.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=zv.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||jv.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),i&&l.done]))[0]};return Oa.set(e,r),r}Bv(t=>({...t,get:(e,n,s)=>Qu(e,n)||t.get(e,n,s),has:(e,n)=>!!Qu(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gv{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(qv(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function qv(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const pl="@firebase/app",Xu="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sn=new sc("@firebase/app"),Kv="@firebase/app-compat",Yv="@firebase/analytics-compat",Jv="@firebase/analytics",Qv="@firebase/app-check-compat",Xv="@firebase/app-check",Zv="@firebase/auth",eb="@firebase/auth-compat",tb="@firebase/crashlytics",nb="@firebase/database",sb="@firebase/data-connect",ib="@firebase/database-compat",rb="@firebase/functions",ob="@firebase/functions-compat",ab="@firebase/installations",lb="@firebase/installations-compat",cb="@firebase/messaging",ub="@firebase/messaging-compat",db="@firebase/performance",hb="@firebase/performance-compat",fb="@firebase/remote-config",pb="@firebase/remote-config-compat",mb="@firebase/storage",gb="@firebase/storage-compat",_b="@firebase/firestore",yb="@firebase/ai",vb="@firebase/firestore-compat",bb="firebase",wb="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ml="[DEFAULT]",xb={[pl]:"fire-core",[Kv]:"fire-core-compat",[Jv]:"fire-analytics",[Yv]:"fire-analytics-compat",[Xv]:"fire-app-check",[Qv]:"fire-app-check-compat",[Zv]:"fire-auth",[eb]:"fire-auth-compat",[tb]:"fire-cls",[nb]:"fire-rtdb",[sb]:"fire-data-connect",[ib]:"fire-rtdb-compat",[rb]:"fire-fn",[ob]:"fire-fn-compat",[ab]:"fire-iid",[lb]:"fire-iid-compat",[cb]:"fire-fcm",[ub]:"fire-fcm-compat",[db]:"fire-perf",[hb]:"fire-perf-compat",[fb]:"fire-rc",[pb]:"fire-rc-compat",[mb]:"fire-gcs",[gb]:"fire-gcs-compat",[_b]:"fire-fst",[vb]:"fire-fst-compat",[yb]:"fire-vertex","fire-js":"fire-js",[bb]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qi=new Map,Cb=new Map,gl=new Map;function Zu(t,e){try{t.container.addComponent(e)}catch(n){sn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Gs(t){const e=t.name;if(gl.has(e))return sn.debug(`There were multiple attempts to register component ${e}.`),!1;gl.set(e,t);for(const n of Qi.values())Zu(n,t);for(const n of Cb.values())Zu(n,t);return!0}function rc(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Ft(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},mn=new dr("app","Firebase",Sb);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Eb{constructor(e,n,s){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new _s("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw mn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const si=wb;function Jf(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s={name:ml,automaticDataCollectionEnabled:!0,...e},i=s.name;if(typeof i!="string"||!i)throw mn.create("bad-app-name",{appName:String(i)});if(n||(n=Vf()),!n)throw mn.create("no-options");const r=Qi.get(i);if(r)if(gs(n,r.options)){if(gs(s,r.config))return r;throw mn.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(s)})}else throw mn.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(n)});const o=new Rv(i);for(const l of gl.values())o.addComponent(l);const a=new Eb(n,s,o);return Qi.set(i,a),a}function Qf(t=ml){const e=Qi.get(t);if(!e&&t===ml&&Vf())return Jf();if(!e)throw mn.create("no-app",{appName:t});return e}function kb(){return Array.from(Qi.values())}function Ln(t,e,n){let s=xb[t]??t;n&&(s+=`-${n}`);const i=s.match(/\s|\//),r=e.match(/\s|\//);if(i||r){const o=[`Unable to register library "${s}" with version "${e}":`];i&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),sn.warn(o.join(" "));return}Gs(new _s(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ib="firebase-heartbeat-database",Tb=1,Xi="firebase-heartbeat-store";let Da=null;function Xf(){return Da||(Da=Vv(Ib,Tb,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Xi)}catch(n){console.warn(n)}}}}).catch(t=>{throw mn.create("idb-open",{originalErrorMessage:t.message})})),Da}async function Ab(t){try{const n=(await Xf()).transaction(Xi),s=await n.objectStore(Xi).get(Zf(t));return await n.done,s}catch(e){if(e instanceof Cn)sn.warn(e.message);else{const n=mn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});sn.warn(n.message)}}}async function ed(t,e){try{const s=(await Xf()).transaction(Xi,"readwrite");await s.objectStore(Xi).put(e,Zf(t)),await s.done}catch(n){if(n instanceof Cn)sn.warn(n.message);else{const s=mn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});sn.warn(s.message)}}}function Zf(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rb=1024,Pb=30;class Nb{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new Ob(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=td();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>Pb){const o=Db(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){sn.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=td(),{heartbeatsToSend:s,unsentEntries:i}=Mb(this._heartbeatsCache.heartbeats),r=oo(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return sn.warn(n),""}}}function td(){return new Date().toISOString().substring(0,10)}function Mb(t,e=Rb){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),nd(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),nd(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class Ob{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return gv()?_v().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await Ab(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return ed(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return ed(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function nd(t){return oo(JSON.stringify({version:2,heartbeats:t})).length}function Db(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lb(t){Gs(new _s("platform-logger",e=>new Gv(e),"PRIVATE")),Gs(new _s("heartbeat",e=>new Nb(e),"PRIVATE")),Ln(pl,Xu,t),Ln(pl,Xu,"esm2020"),Ln("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _l="firebase-js-sdk-policy",Fb=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Nr,ep=!1;function tp(t){if(!Fb.some(n=>t.startsWith(n)&&(t.length===n.length||t.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${t}`);return t}function $b(){if(Nr===void 0){Nr=null;const t=typeof window<"u"?window.trustedTypes:void 0;if(t!=null&&t.createPolicy)try{Nr=t.createPolicy(_l,{createScriptURL:tp})}catch{ep=!0}}return Nr}function Ub(t,e){tp(e);const n=$b();if(n){t.src=n.createScriptURL(e);return}try{t.src=e}catch(s){throw ep&&sn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${_l}" Trusted Types policy. To fix this, add "${_l}" to the trusted-types directive of the page's Content-Security-Policy.`),s}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Lb("");var Bb="firebase",Hb="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ln(Bb,Hb,"app");function np(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Wb=np,sp=new dr("auth","Firebase",np());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uo=new sc("@firebase/auth");function Di(t,...e){uo.logLevel<=Le.WARN&&uo.warn(`Auth (${si}): ${t}`,...e)}function Wr(t,...e){uo.logLevel<=Le.ERROR&&uo.error(`Auth (${si}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kn(t,...e){throw oc(t,...e)}function Wt(t,...e){return oc(t,...e)}function ho(t,e,n){const s={...Wb(),[e]:n};return new dr("auth","Firebase",s).create(e,{appName:t.name})}function Fn(t){return ho(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function oc(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return sp.create(t,...e)}function se(t,e,...n){if(!t)throw oc(e,...n)}function gn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Wr(e),new Error(e)}function ys(t,e){t||gn(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yl(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function Vb(){return sd()==="http:"||sd()==="https:"}function sd(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jb(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Vb()||fv()||"connection"in navigator)?navigator.onLine:!0}function zb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fr{constructor(e,n){this.shortDelay=e,this.longDelay=n,ys(n>e,"Short delay should be less than long delay!"),this.isMobile=nc()||zf()}get(){return jb()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ac(t,e){ys(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ip{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;gn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;gn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;gn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qb=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Kb=new fr(3e4,6e4),rp=new WeakMap;function Yb(t){return t instanceof Cn?rp.get(t):void 0}function Xo(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function ii(t,e,n,s,i={}){return op(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=ni({...o,key:t.config.apiKey}).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const c={method:e,headers:l,...r};return hv()||(c.referrerPolicy="strict-origin-when-cross-origin"),t.emulatorConfig&&hr(t.emulatorConfig.host)&&(c.credentials="include"),ip.fetch()(await lp(t,t.config.apiHost,n,a),c)})}async function op(t,e,n){t._canInitEmulator=!1;const s={...Gb,...e};try{const i=new Jb(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Mr(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,c]=a.split(" : ");let u;if(l==="FEDERATED_USER_ID_ALREADY_LINKED")u=Mr(t,"credential-already-in-use",o);else if(l==="EMAIL_EXISTS")u=Mr(t,"email-already-in-use",o);else if(l==="USER_DISABLED")u=Mr(t,"user-disabled",o);else{const d=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");u=c?ho(t,d,c):Wt(t,d)}throw r.ok||rp.set(u,r.status),u}}catch(i){if(i instanceof Cn)throw i;Kn(t,"network-request-failed",{message:String(i)})}}async function ap(t,e,n,s,i={}){const r=await ii(t,e,n,s,i);return"mfaPendingCredential"in r&&Kn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function lp(t,e,n,s){const i=`${e}${n}?${s}`,r=t,o=r.config.emulator?ac(t.config,i):`${t.config.apiScheme}://${i}`;return qb.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}class Jb{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Wt(this.auth,"network-request-failed")),Kb.get())})}}function Mr(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=Wt(t,e,s);return i.customData._tokenResponse=n,i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Qb(t,e){return ii(t,"POST","/v1/accounts:delete",e)}async function fo(t,e){return ii(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Li(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Xb(t,e=!1){const n=ut(t),s=await n.getIdToken(e),i=lc(s);se(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:i,token:s,authTime:Li(La(i.auth_time)),issuedAtTime:Li(La(i.iat)),expirationTime:Li(La(i.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function La(t){return Number(t)*1e3}function lc(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Wr("JWT malformed, contained fewer than 3 sections"),null;try{const i=ao(n);return i?JSON.parse(i):(Wr("Failed to decode base64 JWT payload"),null)}catch(i){return Wr("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function id(t){const e=lc(t);return se(e,"internal-error"),se(typeof e.exp<"u","internal-error"),se(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Zi(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw cc(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function cc(t){return t instanceof Cn?t.code==="auth/user-disabled"||t.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zb{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e,n=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const s=this.getInterval(n);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},s)}isRetryableError(e){if(cc(e))return!1;const n=e==null?void 0:e.code;if(n==="auth/network-request-failed"||n==="auth/too-many-requests"||n==="auth/quota-exceeded"||n==="auth/try-again-later")return!0;const s=Yb(e);return s!==void 0&&(s===429||s>=500&&s<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(n){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(n)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vl{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Li(this.lastLoginAt),this.creationTime=Li(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function po(t){var d;const e=t.auth,n=await t.getIdToken(),s=await Zi(t,fo(e,{idToken:n}));se(s==null?void 0:s.users.length,e,"internal-error");const i=s.users[0];t._notifyReloadListener(i);const r=(d=i.providerUserInfo)!=null&&d.length?cp(i.providerUserInfo):[],o=tw(t.providerData,r),a=t.isAnonymous,l=!(t.email&&i.passwordHash)&&!(o!=null&&o.length),c=a?l:!1,u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new vl(i.createdAt,i.lastLoginAt),isAnonymous:c};Object.assign(t,u)}async function ew(t){const e=ut(t);await po(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function tw(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function cp(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nw(t,e){const n=await op(t,{},async()=>{const s=ni({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=await lp(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:s};return t.emulatorConfig&&hr(t.emulatorConfig.host)&&(l.credentials="include"),ip.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function sw(t,e){return ii(t,"POST","/v2/accounts:revokeToken",Xo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fs{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){se(e.idToken,"internal-error"),se(typeof e.idToken<"u","internal-error"),se(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):id(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){se(e.length!==0,"internal-error");const n=id(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(se(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await nw(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Fs;return s&&(se(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(se(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(se(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Fs,this.toJSON())}_performRefresh(){return gn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kn(t,e){se(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Pt{constructor({uid:e,auth:n,stsTokenManager:s,...i}){this.providerId="firebase",this.proactiveRefresh=new Zb(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new vl(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await Zi(this,this.stsTokenManager.getToken(this.auth,e));if(se(n,this.auth,"internal-error"),this.accessToken!==n){this.accessToken=n;try{await this.auth._persistUserIfCurrent(this)}catch(s){Di(`Failed to persist refreshed token: ${s}`)}this.auth._notifyListenersIfCurrent(this)}return n}getIdTokenResult(e){return Xb(this,e)}reload(){return ew(this)}_assign(e){this!==e&&(se(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const n=new Pt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){se(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await po(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ft(this.auth.app))return Promise.reject(Fn(this.auth));const e=await this.getIdToken();return await Zi(this,Qb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const s=n.displayName??void 0,i=n.email??void 0,r=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,l=n._redirectEventId??void 0,c=n.createdAt??void 0,u=n.lastLoginAt??void 0,{uid:d,emailVerified:f,isAnonymous:b,providerData:y,stsTokenManager:_}=n;se(d&&_,e,"internal-error");const x=Fs.fromJSON(this.name,_);se(typeof d=="string",e,"internal-error"),kn(s,e.name),kn(i,e.name),se(typeof f=="boolean",e,"internal-error"),se(typeof b=="boolean",e,"internal-error"),kn(r,e.name),kn(o,e.name),kn(a,e.name),kn(l,e.name),kn(c,e.name),kn(u,e.name);const N=new Pt({uid:d,auth:e,email:i,emailVerified:f,displayName:s,isAnonymous:b,photoURL:o,phoneNumber:r,tenantId:a,stsTokenManager:x,createdAt:c,lastLoginAt:u});return y&&Array.isArray(y)&&(N.providerData=y.map(w=>({...w}))),l&&(N._redirectEventId=l),N}static async _fromIdTokenResponse(e,n,s=!1){const i=new Fs;i.updateFromServerResponse(n);const r=new Pt({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await po(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];se(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?cp(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(r!=null&&r.length),a=new Fs;a.updateFromIdToken(s);const l=new Pt({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),c={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new vl(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(r!=null&&r.length)};return Object.assign(l,c),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rd=new Map;function _n(t){ys(t instanceof Function,"Expected a class definition");let e=rd.get(t);return e?(ys(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,rd.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class up{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}up.type="NONE";const od=up;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vr(t,e,n){return`firebase:${t}:${e}:${n}`}class fs{constructor(e,n,s,i=null){this.persistence=e,this.auth=n,this.userKey=s;const{config:r,name:o}=this.auth;this.fullUserKey=Vr(this.userKey,r.apiKey,o),this.fullPersistenceKey=Vr("persistence",r.apiKey,o),this.initialUser=i,this.boundEventHandler=()=>{Promise.resolve(n._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const n=await this.persistence._setIf(this.fullUserKey,e.toJSON(),i=>typeof i=="object"&&i!==null&&i.uid===e.uid);if(n.persisted)return{persisted:!0};const s=n.existingValue??null;if(!s||typeof s!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:Pt._fromJSON(this.auth,s)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await fo(this.auth,{idToken:e}).catch(()=>{});return n?Pt._fromGetAccountInfoResponse(this.auth,n,e):null}return Pt._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,n,s="authUser"){if(!n.length)return new fs(_n(od),e,s);const i=Vr(s,e.config.apiKey,e.name);let r=null,o=null;const a=new Set;for(const y of n){let _=null;try{_=await y._get(i)}catch{a.add(y);continue}if(_)try{let x;if(typeof _=="string"){const N=await fo(e,{idToken:_}).catch(()=>{});if(!N)break;x=await Pt._fromGetAccountInfoResponse(e,N,_)}else x=Pt._fromJSON(e,_);r=x,o=y;break}catch{}}const l=new Set,c=(await Promise.all(n.map(async y=>{try{if(y._probeAvailability){const{available:_,timedOut:x}=await y._probeAvailability();if(_)return y;x&&(a.add(y),l.add(y));return}if(await y._isAvailable())return y}catch{return}}))).filter(y=>y);let u=c[0]||_n(od),d=null;o&&r&&(o!==u&&(d=r),u=o);const f=l.has(u)?r:null,b=c.filter(y=>y._shouldAllowMigration);return!u._shouldAllowMigration||!b.length&&!l.has(u)?new fs(u,e,s,f):(l.has(u)||(u=b[0],d&&await u._set(i,d.toJSON())),await Promise.all(n.map(async y=>{if(y!==u&&!a.has(y))try{await y._remove(i)}catch{}})),new fs(u,e,s,f))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ad(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(pp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(dp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(gp(e))return"Blackberry";if(_p(e))return"Webos";if(hp(e))return"Safari";if((e.includes("chrome/")||fp(e))&&!e.includes("edge/"))return"Chrome";if(mp(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function dp(t=vt()){return/firefox\//i.test(t)}function hp(t=vt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function fp(t=vt()){return/crios\//i.test(t)}function pp(t=vt()){return/iemobile/i.test(t)}function mp(t=vt()){return/android/i.test(t)}function gp(t=vt()){return/blackberry/i.test(t)}function _p(t=vt()){return/webos/i.test(t)}function uc(t=vt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function iw(t=vt()){var e;return uc(t)&&!!((e=window.navigator)!=null&&e.standalone)}function rw(){return pv()&&document.documentMode===10}function yp(t=vt()){return uc(t)||mp(t)||_p(t)||gp(t)||/windows phone/i.test(t)||pp(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vp(t,e=[]){let n;switch(t){case"Browser":n=ad(vt());break;case"Worker":n=`${ad(vt())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${si}/${s}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ow{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function aw(t,e={}){return ii(t,"GET","/v2/passwordPolicy",Xo(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lw=6;class cw{constructor(e){var s;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??lw,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uw{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new ld(this),this.idTokenSubscription=new ld(this),this.beforeStateQueue=new ow(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=sp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=_n(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted){try{this.persistenceManager=await fs.create(this,e)}catch(o){Di(`Failed to initialize persistence: ${o}`),this.persistenceManager=await fs.create(this,[])}finally{(s=this._resolvePersistenceManagerAvailable)==null||s.call(this)}if(!this._deleted){if((i=this._popupRedirectResolver)!=null&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(n)}catch(o){Di(`Failed to initialize current user: ${o}`)}this.lastNotifiedUid=((r=this.currentUser)==null?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const n=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!n)){if(this.currentUser&&n&&this.currentUser.uid===n.uid){const s=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(n),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){s!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}n&&se(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const n=await fo(this,{idToken:e}),s=await Pt._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var o;if(Ft(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const n=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),s=n?JSON.stringify(n.toJSON()):null;let i=n,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(o=this.redirectUser)==null?void 0:o._redirectEventId,l=i==null?void 0:i._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&(c!=null&&c.user)&&(i=c.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i,i===n?s:null):this.directlySetCurrentUser(null)}return se(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i,!1,i===n):this.reloadAndSetCurrentUserOrClear(i,i===n?s:null)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e,n=null){try{await po(e)}catch(r){if(cc(r))return this.directlySetCurrentUser(null)}const s=n!==null,i=s&&JSON.stringify(e.toJSON())===n;return!s||i?this.directlySetCurrentUser(e,!1,i):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=zb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ft(this.app))return Promise.reject(Fn(this));const n=e?ut(e):null;return n&&se(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&se(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Ft(this.app)?Promise.reject(Fn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ft(this.app)?Promise.reject(Fn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(_n(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await aw(this),n=new cw(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new dr("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await sw(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&_n(e)||this._popupRedirectResolver;se(n,this,"argument-error"),this.redirectPersistenceManager=await fs.create(this,[_n(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)==null?void 0:s._redirectEventId)===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let n;try{n=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(s){const i=(s==null?void 0:s.message)||String(s),r=ho(this,"internal-error",`An internal AuthError has occurred: ${i}`);throw r.customData={originalError:s},r}if(!(this._deleted||e!==this.currentUser)&&!n.persisted){const s=n.storedUser??null;s&&se(this.tenantId===s.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(s,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(se(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}).catch(l=>{if(!o)if(typeof n!="function"&&n.error)n.error(l);else if(s)s(l);else throw l}),typeof n=="function"){const l=e.addObserver(n,s,i);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e,n=!1,s=!1){const i=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!n||s)&&i(),this.persistenceManager&&!s)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(r){const o=(r==null?void 0:r.message)||String(r),a=ho(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:r},a}if(n&&!s){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}i()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return se(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=vp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var i;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((i=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:i.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){var n;if(Ft(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&Di(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function Zo(t){return ut(t)}class ld{constructor(e){this.auth=e,this.observer=null,this.addObserver=Cv(n=>this.observer=n)}get next(){return se(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let dc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function dw(t){dc=t}function hw(t){return dc.loadJS(t)}function fw(){return dc.gapiScript}function pw(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mw(t,e){const n=rc(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(gs(r,e??{}))return i;Kn(i,"already-initialized")}return n.initialize({options:e})}function gw(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(_n);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function _w(t,e,n){const s=Zo(t);se(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=bp(e),{host:o,port:a}=yw(e),l=a===null?"":`:${a}`,c={url:`${r}//${o}${l}/`},u=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){se(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),se(gs(c,s.config.emulator)&&gs(u,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=c,s.emulatorConfig=u,s.settings.appVerificationDisabledForTesting=!0,hr(o)?qf(`${r}//${o}${l}`):vw()}function bp(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function yw(t){const e=bp(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:cd(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:cd(o)}}}function cd(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function vw(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wp{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return gn("not implemented")}_getIdTokenResponse(e){return gn("not implemented")}_linkToIdToken(e,n){return gn("not implemented")}_getReauthenticationResolver(e){return gn("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $s(t,e){return ap(t,"POST","/v1/accounts:signInWithIdp",Xo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bw="http://localhost";class vs extends wp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new vs(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Kn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i,...r}=n;if(!s||!i)return null;const o=new vs(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return $s(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,$s(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,$s(e,n)}buildRequest(){const e={requestUri:bw,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=ni(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xp{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pr extends xp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class An extends pr{constructor(){super("facebook.com")}static credential(e){return vs._fromParams({providerId:An.PROVIDER_ID,signInMethod:An.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return An.credentialFromTaggedObject(e)}static credentialFromError(e){return An.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return An.credential(e.oauthAccessToken)}catch{return null}}}An.FACEBOOK_SIGN_IN_METHOD="facebook.com";An.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rn extends pr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return vs._fromParams({providerId:Rn.PROVIDER_ID,signInMethod:Rn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Rn.credentialFromTaggedObject(e)}static credentialFromError(e){return Rn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return Rn.credential(n,s)}catch{return null}}}Rn.GOOGLE_SIGN_IN_METHOD="google.com";Rn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pn extends pr{constructor(){super("github.com")}static credential(e){return vs._fromParams({providerId:Pn.PROVIDER_ID,signInMethod:Pn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Pn.credentialFromTaggedObject(e)}static credentialFromError(e){return Pn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Pn.credential(e.oauthAccessToken)}catch{return null}}}Pn.GITHUB_SIGN_IN_METHOD="github.com";Pn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nn extends pr{constructor(){super("twitter.com")}static credential(e,n){return vs._fromParams({providerId:Nn.PROVIDER_ID,signInMethod:Nn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Nn.credentialFromTaggedObject(e)}static credentialFromError(e){return Nn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return Nn.credential(n,s)}catch{return null}}}Nn.TWITTER_SIGN_IN_METHOD="twitter.com";Nn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ww(t,e){return ap(t,"POST","/v1/accounts:signUp",Xo(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await Pt._fromIdTokenResponse(e,s,i),o=ud(s);return new Wn({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=ud(s);return new Wn({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function ud(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xw(t){var i;if(Ft(t.app))return Promise.reject(Fn(t));const e=Zo(t);if(await e._initializationPromise,(i=e.currentUser)!=null&&i.isAnonymous)return new Wn({user:e.currentUser,providerId:null,operationType:"signIn"});const n=await ww(e,{returnSecureToken:!0}),s=await Wn._fromIdTokenResponse(e,"signIn",n,!0);return await e._updateCurrentUser(s.user),s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mo extends Cn{constructor(e,n,s,i){super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,mo.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new mo(e,n,s,i)}}function Cp(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?mo._fromErrorAndOperation(t,r,e,s):r})}async function Cw(t,e,n=!1){const s=await Zi(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Wn._forOperation(t,"link",s)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Sw(t,e,n=!1){const{auth:s}=t;if(Ft(s.app))return Promise.reject(Fn(s));const i="reauthenticate";try{const r=await Zi(t,Cp(s,i,e,t),n);se(r.idToken,s,"internal-error");const o=lc(r.idToken);se(o,s,"internal-error");const{sub:a}=o;return se(t.uid===a,s,"user-mismatch"),Wn._forOperation(t,i,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&Kn(s,"user-mismatch"),r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ew(t,e,n=!1){if(Ft(t.app))return Promise.reject(Fn(t));const s="signIn",i=await Cp(t,s,e),r=await Wn._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}function kw(t,e,n,s){return ut(t).onIdTokenChanged(e,n,s)}function Iw(t,e,n){return ut(t).beforeAuthStateChanged(e,n)}function Tw(t,e,n,s){return ut(t).onAuthStateChanged(e,n,s)}const go="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sp{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(go,"1"),this.storage.removeItem(go),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Aw=1e3,Rw=10;class Ep extends Sp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=yp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);rw()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Rw):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},Aw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Ep.type="LOCAL";const Pw=Ep;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kp extends Sp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}kp.type="SESSION";const Ip=kp;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nw(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ea{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new ea(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async c=>c(n.origin,r)),l=await Nw(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ea.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hc(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mw{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const c=hc("",20);i.port1.start();const u=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(d){const f=d;if(f.data.eventId===c)switch(f.data.status){case"ack":clearTimeout(u),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(f.data.response);break;default:clearTimeout(u),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function en(){return window}function Ow(t){en().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tp(){return typeof en().WorkerGlobalScope<"u"&&typeof en().importScripts=="function"}async function Dw(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Lw(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function Fw(){return Tp()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ap="firebaseLocalStorageDb",$w=1,qs="firebaseLocalStorage",_o="fbase_key",dd="firebase:auth:idb",Uw=800,Bw=3,hd=800,mr=2500,Us="DB_TIMEOUT";class gr{constructor(e){this.request=e}toPromise(e=mr){return new Promise((n,s)=>{let i=!1;const r=setTimeout(()=>{var o;if(!i){i=!0;try{(o=this.request.transaction)==null||o.abort()}catch{}s(new Error(Us))}},e);this.request.addEventListener("success",()=>{i||(i=!0,clearTimeout(r),n(this.request.result))}),this.request.addEventListener("error",()=>{i||(i=!0,clearTimeout(r),s(this.request.error))})})}}function ta(t,e){return t.transaction([qs],e?"readwrite":"readonly").objectStore(qs)}function Hw(){const t=indexedDB.deleteDatabase(Ap);return new gr(t).toPromise()}function Rp(){const t=indexedDB.open(Ap,$w);return new Promise((e,n)=>{let s=!1;const i=setTimeout(()=>{s||(s=!0,n(new Error(Us)))},mr);t.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(t.error))}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(qs,{keyPath:_o})}catch(o){s||(s=!0,clearTimeout(i),n(o))}}),t.addEventListener("success",async()=>{const r=t.result;if(s){r.close();return}if(clearTimeout(i),r.objectStoreNames.contains(qs))s=!0,e(r);else{r.close();try{await Hw();const o=await Rp();s=!0,e(o)}catch(o){s||(s=!0,n(o))}}})})}async function Ww(t,e,n,s=mr){const i=ta(t,!0).put({[_o]:e,value:n});return new gr(i).toPromise(s)}async function Vw(t,e){const n=ta(t,!1).get(e),s=await new gr(n).toPromise();return s===void 0?null:s.value}function jw(t,e,n=mr){const s=ta(t,!0).delete(e);return new gr(s).toPromise(n)}function zw(t){return t.error?t.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function fd(t,e){if(t===void 0)return!0;try{return JSON.stringify(t.value)!==JSON.stringify(e)}catch{return!0}}function Fa(t,e,n,s=mr){const i=t.transaction([qs],"readwrite"),r=i.objectStore(qs);return new Promise((o,a)=>{let l=!1,c=!1,u={changed:!0,skipped:!1,existingValue:null};const d=setTimeout(()=>{if(!l){l=!0;try{i.abort()}catch{}a(new Error(Us))}},s),f=y=>{l||(l=!0,clearTimeout(d),o(y))},b=y=>{l||(l=!0,clearTimeout(d),a(y))};try{i.addEventListener("complete",()=>{c&&f(u)}),i.addEventListener("error",()=>b(i.error??new Error("IndexedDB transaction error"))),i.addEventListener("abort",()=>b(zw(i)));const y=r.get(e);y.addEventListener("error",()=>b(y.error)),y.addEventListener("success",()=>{if(!l)try{const _=y.result,x=(_==null?void 0:_.value)??null,{request:N,changed:w}=n(r,_);if(!N){u={changed:!1,skipped:!0,existingValue:x},c=!0;return}u={changed:w,skipped:!1,existingValue:x},N.addEventListener("error",()=>b(N.error)),N.addEventListener("success",()=>{c=!0})}catch(_){try{i.abort()}catch{}b(_)}})}catch(y){b(y)}})}class Pp{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=Rp();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,n=()=>!0){let s=0;for(;;){if(!n())return;let i,r=null;try{const o=this._openDb();return r=this.dbPromise,i=await o,n()?await e(i):void 0}catch(o){if(i)i.close(),r&&this.dbPromise===r&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===r){const l=this.dbPromise;this.dbPromise=null;try{(await l).close()}catch{}}if(o instanceof Error&&o.message===Us||!n()||s++>Bw)throw o}}}async initializeServiceWorkerMessaging(){return Tp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ea._getInstance(Fw()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,s;if(this.activeServiceWorker=await Dw(),!this.activeServiceWorker)return;this.sender=new Mw(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(s=e[0])!=null&&s.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Lw()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await Ww(e,go,"1",hd),await jw(e,go,hd)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Us}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,n){return(await this._withPendingWrite(async()=>{const i=await this._withRetries(r=>Fa(r,e,(o,a)=>({changed:fd(a,n),request:o.put({[_o]:e,value:n})})));return this.localCache[e]=n,i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,n,s){const i=await this._withPendingWrite(async()=>{const r=await this._withRetries(o=>Fa(o,e,(a,l)=>{const c=(l==null?void 0:l.value)??null;return s(c)?{changed:fd(l,n),request:a.put({[_o]:e,value:n})}:{request:null,changed:!1}}));return this.localCache[e]=r.skipped?r.existingValue:n,r});return i.skipped?{persisted:!1,existingValue:i.existingValue}:(i.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const n=await this._withRetries(s=>Vw(s,e));return this.localCache[e]=n,n}catch(n){if(n instanceof Error&&n.message===Us&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw n}}async _remove(e){return(await this._withPendingWrite(async()=>{const s=await this._withRetries(i=>Fa(i,e,(r,o)=>({changed:o!==void 0,request:r.delete(e)})));return delete this.localCache[e],s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const n=await this._withRetries(r=>{const o=ta(r,!1).getAll();return new gr(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!n)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const s=[],i=new Set;if(n.length!==0)for(const{fbase_key:r,value:o}of n)i.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(o)&&(this.notifyListeners(r,o),s.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!i.has(r)&&(this.notifyListeners(r,null),s.push(r));return s}catch(n){return!this.isClosing&&e===this.pollGeneration&&Di(`Firebase Auth cross-tab polling failed with error: ${n}`),[]}}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(dd);return e.onmessage=n=>{var i;const s=(i=n.data)==null?void 0:i.key;typeof s=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,s)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const n=new BroadcastChannel(dd);try{n.postMessage({key:e})}finally{n.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},Uw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}Pp.type="LOCAL";const Gw=Pp;new fr(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qw(t,e){return e?_n(e):(se(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fc extends wp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return $s(e,this._buildIdpRequest())}_linkToIdToken(e,n){return $s(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return $s(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function Kw(t){return Ew(t.auth,new fc(t),t.bypassAuthState)}function Yw(t){const{auth:e,user:n}=t;return se(n,e,"internal-error"),Sw(n,new fc(t),t.bypassAuthState)}async function Jw(t){const{auth:e,user:n}=t;return se(n,e,"internal-error"),Cw(n,new fc(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Np{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let c;try{c=await this.getIdpTask(a)(l)}catch(u){this.reject(u);return}this.resolve(c)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Kw;case"linkViaPopup":case"linkViaRedirect":return Jw;case"reauthViaPopup":case"reauthViaRedirect":return Yw;default:Kn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qw=new fr(2e3,1e4);class rs extends Np{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,this.pollStopped=!1,rs.currentPopupAction&&rs.currentPopupAction.cancel(),rs.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return se(e,this.auth,"internal-error"),e}async onExecution(){ys(this.filter.length===1,"Popup operations only handle one event");const e=hc();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Wt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Wt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,rs.currentPopupAction===this&&(rs.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{var n,s;if(!this.pollStopped){if((s=(n=this.authWindow)==null?void 0:n.window)!=null&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Wt(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Qw.get())}};e()}}rs.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xw="pendingRedirect",jr=new Map;class Zw extends Np{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=jr.get(this.auth._key());if(!e){try{const s=await e0(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}jr.set(this.auth._key(),e)}return this.bypassAuthState||jr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function e0(t,e){const n=s0(e),s=n0(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function t0(t,e){jr.set(t._key(),e)}function n0(t){return _n(t._redirectPersistence)}function s0(t){return Vr(Xw,t.config.apiKey,t.name)}async function i0(t,e,n=!1){if(Ft(t.app))return Promise.reject(Fn(t));const s=Zo(t),i=qw(s,e),o=await new Zw(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const r0=10*60*1e3;class o0{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!a0(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Mp(e)){const i=((s=e.error.code)==null?void 0:s.split("auth/")[1])||"internal-error";n.onError(Wt(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=r0&&this.cachedEventUids.clear(),this.cachedEventUids.has(pd(e))}saveEventToCache(e){this.cachedEventUids.add(pd(e)),this.lastProcessedEventTime=Date.now()}}function pd(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Mp({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function a0(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Mp(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function l0(t,e={}){return ii(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const c0=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,u0=/^https?/;async function d0(t){if(t.config.emulator)return;const{authorizedDomains:e}=await l0(t);for(const n of e)try{if(h0(n))return}catch{}Kn(t,"unauthorized-domain")}function h0(t){const e=yl(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!u0.test(n))return!1;if(c0.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const f0=new fr(3e4,6e4);function md(){const t=en().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function p0(t){return new Promise((e,n)=>{var i,r,o;function s(){md(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{md(),n(Wt(t,"network-request-failed"))},timeout:f0.get()})}if((r=(i=en().gapi)==null?void 0:i.iframes)!=null&&r.Iframe)e(gapi.iframes.getContext());else if((o=en().gapi)!=null&&o.load)s();else{const a=pw("iframefcb");return en()[a]=()=>{gapi.load?s():n(Wt(t,"network-request-failed"))},hw(`${fw()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw zr=null,e})}let zr=null;function m0(t){return zr=zr||p0(t),zr}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g0=new fr(5e3,15e3),_0="__/auth/iframe",y0="emulator/auth/iframe",v0={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},b0=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function w0(t){const e=t.config;se(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?ac(e,y0):`https://${t.config.authDomain}/${_0}`,s={apiKey:e.apiKey,appName:t.name,v:si},i=b0.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${ni(s).slice(1)}`}async function x0(t){const e=await m0(t),n=en().gapi;return se(n,t,"internal-error"),e.open({where:document.body,url:w0(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:v0,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=Wt(t,"network-request-failed"),a=en().setTimeout(()=>{r(o)},g0.get());function l(){en().clearTimeout(a),i(s)}s.ping(l).then(l,()=>{r(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C0={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},S0=500,E0=600,k0="_blank",I0="http://localhost";class gd{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function T0(t,e,n,s=S0,i=E0){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const l={...C0,width:s.toString(),height:i.toString(),top:r,left:o},c=vt().toLowerCase();n&&(a=fp(c)?k0:n),dp(c)&&(e=e||I0,l.scrollbars="yes");const u=Object.entries(l).reduce((f,[b,y])=>`${f}${b}=${y},`,"");if(iw(c)&&a!=="_self")return A0(e||"",a),new gd(null);const d=window.open(e||"",a,u);se(d,t,"popup-blocked");try{d.focus()}catch{}return new gd(d)}function A0(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const R0="__/auth/handler",P0="emulator/auth/handler",N0=encodeURIComponent("fac");async function _d(t,e,n,s,i,r){se(t.config.authDomain,t,"auth-domain-config-required"),se(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:si,eventId:i};if(e instanceof xp){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",lo(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,d]of Object.entries({}))o[u]=d}if(e instanceof pr){const u=e.getScopes().filter(d=>d!=="");u.length>0&&(o.scopes=u.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const u of Object.keys(a))a[u]===void 0&&delete a[u];const l=await t._getAppCheckToken(),c=l?`#${N0}=${encodeURIComponent(l)}`:"";return`${M0(t)}?${ni(a).slice(1)}${c}`}function M0({config:t}){return t.emulator?ac(t,P0):`https://${t.authDomain}/${R0}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $a="webStorageSupport";class O0{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ip,this._completeRedirectFn=i0,this._overrideRedirectResult=t0}async _openPopup(e,n,s,i){var o;ys((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const r=await _d(e,n,s,yl(),i);return T0(e,r,hc())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await _d(e,n,s,yl(),i);return Ow(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(ys(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await x0(e),s=new o0(e);return n.register("authEvent",i=>(se(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send($a,{type:$a},i=>{var o;const r=(o=i==null?void 0:i[0])==null?void 0:o[$a];r!==void 0&&n(!!r),Kn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=d0(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return yp()||hp()||uc()}}const D0=O0;var yd="@firebase/auth",vd="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L0{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){se(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function F0(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function $0(t){Gs(new _s("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;se(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:vp(t)},c=new uw(s,i,r,l);return gw(c,n),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Gs(new _s("auth-internal",e=>{const n=Zo(e.getProvider("auth").getImmediate());return(s=>new L0(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ln(yd,vd,F0(t)),Ln(yd,vd,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U0(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}function B0(t){return new Promise((e,n)=>{const s=document.createElement("script");try{Ub(s,t)}catch(i){n(i);return}s.onload=e,s.onerror=i=>{const r=Wt("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",U0().appendChild(s)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const H0=5*60,W0=jf("authIdTokenMaxAge")||H0;let bd=null;const V0=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>W0)return;const i=n==null?void 0:n.token;bd!==i&&(bd=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function j0(t=Qf()){const e=rc(t,"auth");if(e.isInitialized())return e.getImmediate();const n=mw(t,{popupRedirectResolver:D0,persistence:[Gw,Pw,Ip]}),s=jf("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const o=V0(r.toString());Iw(n,o,()=>o(n.currentUser)),kw(n,a=>o(a))}}const i=Wf("auth");return i&&_w(n,`http://${i}`),n}dw({loadJS:B0,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});$0("Browser");var wd={};const xd="@firebase/database",Cd="1.1.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Op="";function z0(t){Op=t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class G0{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Ze(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:Ji(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q0{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return zt(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dp=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new G0(e)}}catch{}return new q0},ls=Dp("localStorage"),K0=Dp("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bs=new sc("@firebase/database"),Lp=function(){let t=1;return function(){return t++}}(),Fp=function(t){const e=kv(t),n=new xv;n.update(e);const s=n.digest();return ec.encodeByteArray(s)},_r=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=_r.apply(null,s):typeof s=="object"?e+=Ze(s):e+=s,e+=" "}return e};let Fi=null,Sd=!0;const Y0=function(t,e){B(!0,"Can't turn on custom loggers persistently."),Bs.logLevel=Le.VERBOSE,Fi=Bs.log.bind(Bs)},nt=function(...t){if(Sd===!0&&(Sd=!1,Fi===null&&K0.get("logging_enabled")===!0&&Y0()),Fi){const e=_r.apply(null,t);Fi(e)}},yr=function(t){return function(...e){nt(t,...e)}},bl=function(...t){const e="FIREBASE INTERNAL ERROR: "+_r(...t);Bs.error(e)},wn=function(...t){const e=`FIREBASE FATAL ERROR: ${_r(...t)}`;throw Bs.error(e),new Error(e)},yt=function(...t){const e="FIREBASE WARNING: "+_r(...t);Bs.warn(e)},J0=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&yt("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},na=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},Q0=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Ks="[MIN_NAME]",bs="[MAX_NAME]",Ss=function(t,e){if(t===e)return 0;if(t===Ks||e===bs)return-1;if(e===Ks||t===bs)return 1;{const n=Ed(t),s=Ed(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},X0=function(t,e){return t===e?0:t<e?-1:1},fi=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Ze(e))},pc=function(t){if(typeof t!="object"||t===null)return Ze(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=Ze(e[s]),n+=":",n+=pc(t[e[s]]);return n+="}",n},$p=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function st(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const Up=function(t){B(!na(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,a,l;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=a+s,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const c=[];for(l=n;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(i?1:0),c.reverse();const u=c.join("");let d="";for(l=0;l<64;l+=8){let f=parseInt(u.substr(l,8),2).toString(16);f.length===1&&(f="0"+f),d=d+f}return d.toLowerCase()},Z0=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},ex=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},tx=new RegExp("^-?(0*)\\d{1,10}$"),nx=-2147483648,sx=2147483647,Ed=function(t){if(tx.test(t)){const e=Number(t);if(e>=nx&&e<=sx)return e}return null},ri=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw yt("Exception was thrown by user callback.",n),e},Math.floor(0))}},ix=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},$i=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rx{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,Ft(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)==null||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){yt(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ox{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(nt("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',yt(e)}}class Gr{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Gr.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mc="5",Bp="v",Hp="s",Wp="r",Vp="f",jp=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,zp="ls",Gp="p",wl="ac",qp="websocket",Kp="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yp{constructor(e,n,s,i,r=!1,o="",a=!1,l=!1,c=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=ls.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&ls.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function ax(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function Jp(t,e,n){B(typeof e=="string","typeof type must == string"),B(typeof n=="object","typeof params must == object");let s;if(e===qp)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===Kp)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);ax(t)&&(n.ns=t.namespace);const i=[];return st(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lx{constructor(){this.counters_={}}incrementCounter(e,n=1){zt(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return ev(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ua={},Ba={};function gc(t){const e=t.toString();return Ua[e]||(Ua[e]=new lx),Ua[e]}function cx(t,e){const n=t.toString();return Ba[n]||(Ba[n]=e()),Ba[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ux{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&ri(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kd="start",dx="close",hx="pLPCommand",fx="pRTLPCB",Qp="id",Xp="pw",Zp="ser",px="cb",mx="seg",gx="ts",_x="d",yx="dframe",em=1870,tm=30,vx=em-tm,bx=25e3,wx=3e4;class Os{constructor(e,n,s,i,r,o,a){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=yr(e),this.stats_=gc(n),this.urlFn=l=>(this.appCheckToken&&(l[wl]=this.appCheckToken),Jp(n,Kp,l))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new ux(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(wx)),Q0(()=>{if(this.isClosed_)return;this.scriptTagHolder=new _c((...r)=>{const[o,a,l,c,u]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===kd)this.id=a,this.password=l;else if(o===dx)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[kd]="t",s[Zp]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[px]=this.scriptTagHolder.uniqueCallbackIdentifier),s[Bp]=mc,this.transportSessionId&&(s[Hp]=this.transportSessionId),this.lastSessionId&&(s[zp]=this.lastSessionId),this.applicationId&&(s[Gp]=this.applicationId),this.appCheckToken&&(s[wl]=this.appCheckToken),typeof location<"u"&&location.hostname&&jp.test(location.hostname)&&(s[Wp]=Vp);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Os.forceAllow_=!0}static forceDisallow(){Os.forceDisallow_=!0}static isAvailable(){return Os.forceAllow_?!0:!Os.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!Z0()&&!ex()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Ze(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Bf(n),i=$p(s,vx);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[yx]="t",s[Qp]=e,s[Xp]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Ze(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class _c{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=Lp(),window[hx+this.uniqueCallbackIdentifier]=e,window[fx+this.uniqueCallbackIdentifier]=n,this.myIFrame=_c.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){nt("frame writing exception"),a.stack&&nt(a.stack),nt(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||nt("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Qp]=this.myID,e[Xp]=this.myPW,e[Zp]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+tm+s.length<=em;){const o=this.pendingSegs.shift();s=s+"&"+mx+i+"="+o.seg+"&"+gx+i+"="+o.ts+"&"+_x+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(bx)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{nt("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xx=16384,Cx=45e3;let yo=null;typeof MozWebSocket<"u"?yo=MozWebSocket:typeof WebSocket<"u"&&(yo=WebSocket);class $t{constructor(e,n,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=yr(this.connId),this.stats_=gc(n),this.connURL=$t.connectionURL_(n,o,a,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[Bp]=mc,typeof location<"u"&&location.hostname&&jp.test(location.hostname)&&(o[Wp]=Vp),n&&(o[Hp]=n),s&&(o[zp]=s),i&&(o[wl]=i),r&&(o[Gp]=r),Jp(e,qp,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,ls.set("previous_websocket_failure",!0);try{let s;mv(),this.mySock=new yo(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){$t.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&yo!==null&&!$t.forceDisallow_}static previouslyFailed(){return ls.isInMemoryStorage||ls.get("previous_websocket_failure")===!0}markConnectionHealthy(){ls.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=Ji(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(B(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=Ze(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=$p(n,xx);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(Cx))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}$t.responsesRequiredToBeHealthy=2;$t.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class er{static get ALL_TRANSPORTS(){return[Os,$t]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=$t&&$t.isAvailable();let s=n&&!$t.previouslyFailed();if(e.webSocketOnly&&(n||yt("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[$t];else{const i=this.transports_=[];for(const r of er.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);er.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}er.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sx=6e4,Ex=5e3,kx=10*1024,Ix=100*1024,Ha="t",Id="d",Tx="s",Td="r",Ax="e",Ad="o",Rd="a",Pd="n",Nd="p",Rx="h";class Px{constructor(e,n,s,i,r,o,a,l,c,u){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=u,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=yr("c:"+this.id+":"),this.transportManager_=new er(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=$i(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>Ix?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>kx?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Ha in e){const n=e[Ha];n===Rd?this.upgradeIfSecondaryHealthy_():n===Td?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===Ad&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=fi("t",e),s=fi("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Nd,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Rd,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Pd,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=fi("t",e),s=fi("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=fi(Ha,e);if(Id in e){const s=e[Id];if(n===Rx){const i={...s};this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===Pd){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===Tx?this.onConnectionShutdown_(s):n===Td?this.onReset_(s):n===Ax?bl("Server Error: "+s):n===Ad?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):bl("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),mc!==s&&yt("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),$i(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(Sx))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):$i(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(Ex))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Nd,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(ls.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nm{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sm{constructor(e){this.allowedEvents_=e,this.listeners_={},B(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){B(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vo extends sm{static getInstance(){return new vo}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!nc()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return B(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Md=32,Od=768;class Oe{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function ke(){return new Oe("")}function pe(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function Vn(t){return t.pieces_.length-t.pieceNum_}function $e(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new Oe(t.pieces_,e)}function yc(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function Nx(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function tr(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function im(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new Oe(e,0)}function Ge(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof Oe)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new Oe(n,0)}function me(t){return t.pieceNum_>=t.pieces_.length}function gt(t,e){const n=pe(t),s=pe(e);if(n===null)return e;if(n===s)return gt($e(t),$e(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function Mx(t,e){const n=tr(t,0),s=tr(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=Ss(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function vc(t,e){if(Vn(t)!==Vn(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function Nt(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(Vn(t)>Vn(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class Ox{constructor(e,n){this.errorPrefix_=n,this.parts_=tr(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=Qo(this.parts_[s]);rm(this)}}function Dx(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=Qo(e),rm(t)}function Lx(t){const e=t.parts_.pop();t.byteLength_-=Qo(e),t.parts_.length>0&&(t.byteLength_-=1)}function rm(t){if(t.byteLength_>Od)throw new Error(t.errorPrefix_+"has a key path longer than "+Od+" bytes ("+t.byteLength_+").");if(t.parts_.length>Md)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Md+") or object contains a cycle "+ss(t))}function ss(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bc extends sm{static getInstance(){return new bc}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return B(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pi=1e3,Fx=60*5*1e3,Dd=30*1e3,$x=1.3,Ux=3e4,Bx="server_kill",Ld=3;class bn extends nm{constructor(e,n,s,i,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=bn.nextPersistentConnectionId_++,this.log_=yr("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=pi,this.maxReconnectDelay_=Fx,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");bc.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&vo.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(Ze(r)),B(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new Lt,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),B(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),B(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const l=a.d,c=a.s;bn.warnOnListenWarnings_(l,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&zt(e,"w")){const s=ms(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();yt(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||wv(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Dd)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=bv(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),B(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Ze(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):bl("Unrecognized action received from server: "+Ze(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){B(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=pi,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=pi,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>Ux&&(this.reconnectDelay_=pi),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*$x)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+bn.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,s())},c=function(d){B(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(d)};this.realtime_={close:l,sendRequest:c};const u=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[d,f]=await Promise.all([this.authTokenProvider_.getToken(u),this.appCheckTokenProvider_.getToken(u)]);o?nt("getToken() completed but was canceled"):(nt("getToken() completed. Creating connection."),this.authToken_=d&&d.accessToken,this.appCheckToken_=f&&f.token,a=new Px(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,b=>{yt(b+" ("+this.repoInfo_.toString()+")"),this.interrupt(Bx)},r))}catch(d){this.log_("Failed to get token: "+d),o||(this.repoInfo_.nodeAdmin&&yt(d),l())}}}interrupt(e){nt("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){nt("Resuming connection for reason: "+e),delete this.interruptReasons_[e],lo(this.interruptReasons_)&&(this.reconnectDelay_=pi,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>pc(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new Oe(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){nt("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Ld&&(this.reconnectDelay_=Dd,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){nt("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Ld&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+Op.replace(/\./g,"-")]=1,nc()?e["framework.cordova"]=1:zf()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=vo.getInstance().currentlyOnline();return lo(this.interruptReasons_)&&e}}bn.nextPersistentConnectionId_=0;bn.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ge{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new ge(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sa{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new ge(Ks,e),i=new ge(Ks,n);return this.compare(s,i)!==0}minPost(){return ge.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Or;class om extends sa{static get __EMPTY_NODE(){return Or}static set __EMPTY_NODE(e){Or=e}compare(e,n){return Ss(e.name,n.name)}isDefinedOn(e){throw ti("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return ge.MIN}maxPost(){return new ge(bs,Or)}makePost(e,n){return B(typeof e=="string","KeyIndex indexValue must always be a string."),new ge(e,Or)}toString(){return".key"}}const Hs=new om;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dr{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class tt{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??tt.RED,this.left=i??xt.EMPTY_NODE,this.right=r??xt.EMPTY_NODE}copy(e,n,s,i,r){return new tt(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return xt.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return xt.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,tt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,tt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}tt.RED=!0;tt.BLACK=!1;class Hx{copy(e,n,s,i,r){return this}insert(e,n,s){return new tt(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class xt{constructor(e,n=xt.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new xt(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,tt.BLACK,null,null))}remove(e){return new xt(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,tt.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Dr(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new Dr(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new Dr(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new Dr(this.root_,null,this.comparator_,!0,e)}}xt.EMPTY_NODE=new Hx;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wx(t,e){return Ss(t.name,e.name)}function wc(t,e){return Ss(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let xl;function Vx(t){xl=t}const am=function(t){return typeof t=="number"?"number:"+Up(t):"string:"+t},lm=function(t){if(t.isLeafNode()){const e=t.val();B(typeof e=="string"||typeof e=="number"||typeof e=="object"&&zt(e,".sv"),"Priority must be a string or number.")}else B(t===xl||t.isEmpty(),"priority of unexpected type.");B(t===xl||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Fd;class et{static set __childrenNodeConstructor(e){Fd=e}static get __childrenNodeConstructor(){return Fd}constructor(e,n=et.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,B(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),lm(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new et(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:et.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return me(e)?this:pe(e)===".priority"?this.priorityNode_:et.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:et.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=pe(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(B(s!==".priority"||Vn(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,et.__childrenNodeConstructor.EMPTY_NODE.updateChild($e(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+am(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Up(this.value_):e+=this.value_,this.lazyHash_=Fp(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===et.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof et.__childrenNodeConstructor?-1:(B(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=et.VALUE_TYPE_ORDER.indexOf(n),r=et.VALUE_TYPE_ORDER.indexOf(s);return B(i>=0,"Unknown leaf type: "+n),B(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}et.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let cm,um;function jx(t){cm=t}function zx(t){um=t}class Gx extends sa{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?Ss(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return ge.MIN}maxPost(){return new ge(bs,new et("[PRIORITY-POST]",um))}makePost(e,n){const s=cm(e);return new ge(n,new et("[PRIORITY-POST]",s))}toString(){return".priority"}}const We=new Gx;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qx=Math.log(2);class Kx{constructor(e){const n=r=>parseInt(Math.log(r)/qx,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const bo=function(t,e,n,s){t.sort(e);const i=function(l,c){const u=c-l;let d,f;if(u===0)return null;if(u===1)return d=t[l],f=n?n(d):d,new tt(f,d.node,tt.BLACK,null,null);{const b=parseInt(u/2,10)+l,y=i(l,b),_=i(b+1,c);return d=t[b],f=n?n(d):d,new tt(f,d.node,tt.BLACK,y,_)}},r=function(l){let c=null,u=null,d=t.length;const f=function(y,_){const x=d-y,N=d;d-=y;const w=i(x+1,N),L=t[x],j=n?n(L):L;b(new tt(j,L.node,_,null,w))},b=function(y){c?(c.left=y,c=y):(u=y,c=y)};for(let y=0;y<l.count;++y){const _=l.nextBitIsOne(),x=Math.pow(2,l.count-(y+1));_?f(x,tt.BLACK):(f(x,tt.BLACK),f(x,tt.RED))}return u},o=new Kx(t.length),a=r(o);return new xt(s||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Wa;const As={};class yn{static get Default(){return B(As&&We,"ChildrenNode.ts has not been loaded"),Wa=Wa||new yn({".priority":As},{".priority":We}),Wa}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=ms(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof xt?n:null}hasIndex(e){return zt(this.indexSet_,e.toString())}addIndex(e,n){B(e!==Hs,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(ge.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=bo(s,e.getCompare()):a=As;const l=e.toString(),c={...this.indexSet_};c[l]=e;const u={...this.indexes_};return u[l]=a,new yn(u,c)}addToIndexes(e,n){const s=co(this.indexes_,(i,r)=>{const o=ms(this.indexSet_,r);if(B(o,"Missing index implementation for "+r),i===As)if(o.isDefinedOn(e.node)){const a=[],l=n.getIterator(ge.Wrap);let c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),bo(a,o.getCompare())}else return As;else{const a=n.get(e.name);let l=i;return a&&(l=l.remove(new ge(e.name,a))),l.insert(e,e.node)}});return new yn(s,this.indexSet_)}removeFromIndexes(e,n){const s=co(this.indexes_,i=>{if(i===As)return i;{const r=n.get(e.name);return r?i.remove(new ge(e.name,r)):i}});return new yn(s,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let mi;class te{static get EMPTY_NODE(){return mi||(mi=new te(new xt(wc),null,yn.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&lm(this.priorityNode_),this.children_.isEmpty()&&B(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||mi}updatePriority(e){return this.children_.isEmpty()?this:new te(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?mi:n}}getChild(e){const n=pe(e);return n===null?this:this.getImmediateChild(n).getChild($e(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(B(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new ge(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?mi:this.priorityNode_;return new te(i,o,r)}}updateChild(e,n){const s=pe(e);if(s===null)return n;{B(pe(e)!==".priority"||Vn(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild($e(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(We,(o,a)=>{n[o]=a.val(e),s++,r&&te.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+am(this.getPriority().val())+":"),this.forEachChild(We,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":Fp(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new ge(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new ge(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new ge(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,ge.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,ge.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===vr?-1:0}withIndex(e){if(e===Hs||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new te(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===Hs||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(We),i=n.getIterator(We);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===Hs?null:this.indexMap_.get(e.toString())}}te.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class Yx extends te{constructor(){super(new xt(wc),te.EMPTY_NODE,yn.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return te.EMPTY_NODE}isEmpty(){return!1}}const vr=new Yx;Object.defineProperties(ge,{MIN:{value:new ge(Ks,te.EMPTY_NODE)},MAX:{value:new ge(bs,vr)}});om.__EMPTY_NODE=te.EMPTY_NODE;et.__childrenNodeConstructor=te;Vx(vr);zx(vr);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jx=!0;function ze(t,e=null){if(t===null)return te.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),B(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new et(n,ze(e))}if(!(t instanceof Array)&&Jx){const n=[];let s=!1;if(st(t,(o,a)=>{if(o.substring(0,1)!=="."){const l=ze(a);l.isEmpty()||(s=s||!l.getPriority().isEmpty(),n.push(new ge(o,l)))}}),n.length===0)return te.EMPTY_NODE;const r=bo(n,Wx,o=>o.name,wc);if(s){const o=bo(n,We.getCompare());return new te(r,ze(e),new yn({".priority":o},{".priority":We}))}else return new te(r,ze(e),yn.Default)}else{let n=te.EMPTY_NODE;return st(t,(s,i)=>{if(zt(t,s)&&s.substring(0,1)!=="."){const r=ze(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(ze(e))}}jx(ze);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qx extends sa{constructor(e){super(),this.indexPath_=e,B(!me(e)&&pe(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?Ss(e.name,n.name):r}makePost(e,n){const s=ze(e),i=te.EMPTY_NODE.updateChild(this.indexPath_,s);return new ge(n,i)}maxPost(){const e=te.EMPTY_NODE.updateChild(this.indexPath_,vr);return new ge(bs,e)}toString(){return tr(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xx extends sa{compare(e,n){const s=e.node.compareTo(n.node);return s===0?Ss(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return ge.MIN}maxPost(){return ge.MAX}makePost(e,n){const s=ze(e);return new ge(n,s)}toString(){return".value"}}const Zx=new Xx;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dm(t){return{type:"value",snapshotNode:t}}function Ys(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function nr(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function sr(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function e1(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xc{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){B(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(nr(n,a)):B(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(Ys(n,s)):o.trackChildChange(sr(n,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(We,(i,r)=>{n.hasChild(i)||s.trackChildChange(nr(i,r))}),n.isLeafNode()||n.forEachChild(We,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(sr(i,r,o))}else s.trackChildChange(Ys(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?te.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ir{constructor(e){this.indexedFilter_=new xc(e.getIndex()),this.index_=e.getIndex(),this.startPost_=ir.getStartPost_(e),this.endPost_=ir.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new ge(n,s))||(s=te.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=te.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(te.EMPTY_NODE);const r=this;return n.forEachChild(We,(o,a)=>{r.matches(new ge(o,a))||(i=i.updateImmediateChild(o,te.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t1{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new ir(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new ge(n,s))||(s=te.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=te.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=te.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(te.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,te.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const d=this.index_.getCompare();o=(f,b)=>d(b,f)}else o=this.index_.getCompare();const a=e;B(a.numChildren()===this.limit_,"");const l=new ge(n,s),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),u=this.rangedFilter_.matches(l);if(a.hasChild(n)){const d=a.getImmediateChild(n);let f=i.getChildAfterChild(this.index_,c,this.reverse_);for(;f!=null&&(f.name===n||a.hasChild(f.name));)f=i.getChildAfterChild(this.index_,f,this.reverse_);const b=f==null?1:o(f,l);if(u&&!s.isEmpty()&&b>=0)return r!=null&&r.trackChildChange(sr(n,s,d)),a.updateImmediateChild(n,s);{r!=null&&r.trackChildChange(nr(n,d));const _=a.updateImmediateChild(n,te.EMPTY_NODE);return f!=null&&this.rangedFilter_.matches(f)?(r!=null&&r.trackChildChange(Ys(f.name,f.node)),_.updateImmediateChild(f.name,f.node)):_}}else return s.isEmpty()?e:u&&o(c,l)>=0?(r!=null&&(r.trackChildChange(nr(c.name,c.node)),r.trackChildChange(Ys(n,s))),a.updateImmediateChild(n,s).updateImmediateChild(c.name,te.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cc{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=We}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return B(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return B(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Ks}hasEnd(){return this.endSet_}getIndexEndValue(){return B(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return B(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:bs}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return B(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===We}copy(){const e=new Cc;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function n1(t){return t.loadsAllData()?new xc(t.getIndex()):t.hasLimit()?new t1(t):new ir(t)}function $d(t){const e={};if(t.isDefault())return e;let n;if(t.index_===We?n="$priority":t.index_===Zx?n="$value":t.index_===Hs?n="$key":(B(t.index_ instanceof Qx,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Ze(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=Ze(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+Ze(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=Ze(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+Ze(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function Ud(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==We&&(e.i=t.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wo extends nm{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(B(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=yr("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=wo.getListenId_(e,s),a={};this.listens_[o]=a;const l=$d(e._queryParams);this.restRequest_(r+".json",l,(c,u)=>{let d=u;if(c===404&&(d=null,c=null),c===null&&this.onDataUpdate_(r,d,!1,s),ms(this.listens_,o)===a){let f;c?c===401?f="permission_denied":f="rest_error:"+c:f="ok",i(f,null)}})}unlisten(e,n){const s=wo.getListenId_(e,n);delete this.listens_[s]}get(e){const n=$d(e._queryParams),s=e._path.toString(),i=new Lt;return this.restRequest_(s+".json",n,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+ni(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=Ji(a.responseText)}catch{yt("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,l)}else a.status!==401&&a.status!==404&&yt("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s1{constructor(){this.rootNode_=te.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xo(){return{value:null,children:new Map}}function oi(t,e,n){if(me(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=pe(e);t.children.has(s)||t.children.set(s,xo());const i=t.children.get(s);e=$e(e),oi(i,e,n)}}function Cl(t,e){if(me(e))return t.value=null,t.children.clear(),!0;if(t.value!==null){if(t.value.isLeafNode())return!1;{const n=t.value;return t.value=null,n.forEachChild(We,(s,i)=>{oi(t,new Oe(s),i)}),Cl(t,e)}}else if(t.children.size>0){const n=pe(e);return e=$e(e),t.children.has(n)&&Cl(t.children.get(n),e)&&t.children.delete(n),t.children.size===0}else return!0}function Sl(t,e,n){t.value!==null?n(e,t.value):i1(t,(s,i)=>{const r=new Oe(e.toString()+"/"+s);Sl(i,r,n)})}function i1(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class r1{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n={...e};return this.last_&&st(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bd=10*1e3,o1=30*1e3,a1=5*60*1e3;class l1{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new r1(e);const s=Bd+(o1-Bd)*Math.random();$i(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;st(e,(i,r)=>{r>0&&zt(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),$i(this.reportStats_.bind(this),Math.floor(Math.random()*2*a1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ut;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Ut||(Ut={}));function Sc(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Ec(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function kc(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Co{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=Ut.ACK_USER_WRITE,this.source=Sc()}operationForChild(e){if(me(this.path)){if(this.affectedTree.value!=null)return B(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new Oe(e));return new Co(ke(),n,this.revert)}}else return B(pe(this.path)===e,"operationForChild called for unrelated child."),new Co($e(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rr{constructor(e,n){this.source=e,this.path=n,this.type=Ut.LISTEN_COMPLETE}operationForChild(e){return me(this.path)?new rr(this.source,ke()):new rr(this.source,$e(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ws{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=Ut.OVERWRITE}operationForChild(e){return me(this.path)?new ws(this.source,ke(),this.snap.getImmediateChild(e)):new ws(this.source,$e(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Js{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=Ut.MERGE}operationForChild(e){if(me(this.path)){const n=this.children.subtree(new Oe(e));return n.isEmpty()?null:n.value?new ws(this.source,ke(),n.value):new Js(this.source,ke(),n)}else return B(pe(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Js(this.source,$e(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jn{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(me(e))return this.isFullyInitialized()&&!this.filtered_;const n=pe(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class c1{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function u1(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(e1(o.childName,o.snapshotNode))}),gi(t,i,"child_removed",e,s,n),gi(t,i,"child_added",e,s,n),gi(t,i,"child_moved",r,s,n),gi(t,i,"child_changed",e,s,n),gi(t,i,"value",e,s,n),i}function gi(t,e,n,s,i,r){const o=s.filter(a=>a.type===n);o.sort((a,l)=>h1(t,a,l)),o.forEach(a=>{const l=d1(t,a,r);i.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,t.query_))})})}function d1(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function h1(t,e,n){if(e.childName==null||n.childName==null)throw ti("Should only compare child_ events.");const s=new ge(e.childName,e.snapshotNode),i=new ge(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ia(t,e){return{eventCache:t,serverCache:e}}function Ui(t,e,n,s){return ia(new jn(e,n,s),t.serverCache)}function hm(t,e,n,s){return ia(t.eventCache,new jn(e,n,s))}function So(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function xs(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Va;const f1=()=>(Va||(Va=new xt(X0)),Va);class Be{static fromObject(e){let n=new Be(null);return st(e,(s,i)=>{n=n.set(new Oe(s),i)}),n}constructor(e,n=f1()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:ke(),value:this.value};if(me(e))return null;{const s=pe(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue($e(e),n);return r!=null?{path:Ge(new Oe(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(me(e))return this;{const n=pe(e),s=this.children.get(n);return s!==null?s.subtree($e(e)):new Be(null)}}set(e,n){if(me(e))return new Be(n,this.children);{const s=pe(e),r=(this.children.get(s)||new Be(null)).set($e(e),n),o=this.children.insert(s,r);return new Be(this.value,o)}}remove(e){if(me(e))return this.children.isEmpty()?new Be(null):new Be(null,this.children);{const n=pe(e),s=this.children.get(n);if(s){const i=s.remove($e(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new Be(null):new Be(this.value,r)}else return this}}get(e){if(me(e))return this.value;{const n=pe(e),s=this.children.get(n);return s?s.get($e(e)):null}}setTree(e,n){if(me(e))return n;{const s=pe(e),r=(this.children.get(s)||new Be(null)).setTree($e(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new Be(this.value,o)}}fold(e){return this.fold_(ke(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(Ge(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,ke(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(me(e))return null;{const r=pe(e),o=this.children.get(r);return o?o.findOnPath_($e(e),Ge(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,ke(),n)}foreachOnPath_(e,n,s){if(me(e))return this;{this.value&&s(n,this.value);const i=pe(e),r=this.children.get(i);return r?r.foreachOnPath_($e(e),Ge(n,i),s):new Be(null)}}foreach(e){this.foreach_(ke(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(Ge(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vt{constructor(e){this.writeTree_=e}static empty(){return new Vt(new Be(null))}}function Bi(t,e,n){if(me(e))return new Vt(new Be(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=gt(i,e);return r=r.updateChild(o,n),new Vt(t.writeTree_.set(i,r))}else{const i=new Be(n),r=t.writeTree_.setTree(e,i);return new Vt(r)}}}function El(t,e,n){let s=t;return st(n,(i,r)=>{s=Bi(s,Ge(e,i),r)}),s}function Hd(t,e){if(me(e))return Vt.empty();{const n=t.writeTree_.setTree(e,new Be(null));return new Vt(n)}}function kl(t,e){return Es(t,e)!=null}function Es(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(gt(n.path,e)):null}function Wd(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(We,(s,i)=>{e.push(new ge(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new ge(s,i.value))}),e}function $n(t,e){if(me(e))return t;{const n=Es(t,e);return n!=null?new Vt(new Be(n)):new Vt(t.writeTree_.subtree(e))}}function Il(t){return t.writeTree_.isEmpty()}function Qs(t,e){return fm(ke(),t.writeTree_,e)}function fm(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(B(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=fm(Ge(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(Ge(t,".priority"),s)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ra(t,e){return _m(e,t)}function p1(t,e,n,s,i){B(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Bi(t.visibleWrites,e,n)),t.lastWriteId=s}function m1(t,e,n,s){B(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=El(t.visibleWrites,e,n),t.lastWriteId=s}function g1(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function _1(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);B(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&y1(a,s.path)?i=!1:Nt(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return v1(t),!0;if(s.snap)t.visibleWrites=Hd(t.visibleWrites,s.path);else{const a=s.children;st(a,l=>{t.visibleWrites=Hd(t.visibleWrites,Ge(s.path,l))})}return!0}else return!1}function y1(t,e){if(t.snap)return Nt(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&Nt(Ge(t.path,n),e))return!0;return!1}function v1(t){t.visibleWrites=pm(t.allWrites,b1,ke()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function b1(t){return t.visible}function pm(t,e,n){let s=Vt.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let a;if(r.snap)Nt(n,o)?(a=gt(n,o),s=Bi(s,a,r.snap)):Nt(o,n)&&(a=gt(o,n),s=Bi(s,ke(),r.snap.getChild(a)));else if(r.children){if(Nt(n,o))a=gt(n,o),s=El(s,a,r.children);else if(Nt(o,n))if(a=gt(o,n),me(a))s=El(s,ke(),r.children);else{const l=ms(r.children,pe(a));if(l){const c=l.getChild($e(a));s=Bi(s,ke(),c)}}}else throw ti("WriteRecord should have .snap or .children")}}return s}function mm(t,e,n,s,i){if(!s&&!i){const r=Es(t.visibleWrites,e);if(r!=null)return r;{const o=$n(t.visibleWrites,e);if(Il(o))return n;if(n==null&&!kl(o,ke()))return null;{const a=n||te.EMPTY_NODE;return Qs(o,a)}}}else{const r=$n(t.visibleWrites,e);if(!i&&Il(r))return n;if(!i&&n==null&&!kl(r,ke()))return null;{const o=function(c){return(c.visible||i)&&(!s||!~s.indexOf(c.writeId))&&(Nt(c.path,e)||Nt(e,c.path))},a=pm(t.allWrites,o,e),l=n||te.EMPTY_NODE;return Qs(a,l)}}}function w1(t,e,n){let s=te.EMPTY_NODE;const i=Es(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(We,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=$n(t.visibleWrites,e);return n.forEachChild(We,(o,a)=>{const l=Qs($n(r,new Oe(o)),a);s=s.updateImmediateChild(o,l)}),Wd(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=$n(t.visibleWrites,e);return Wd(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function x1(t,e,n,s,i){B(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=Ge(e,n);if(kl(t.visibleWrites,r))return null;{const o=$n(t.visibleWrites,r);return Il(o)?i.getChild(n):Qs(o,i.getChild(n))}}function C1(t,e,n,s){const i=Ge(e,n),r=Es(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=$n(t.visibleWrites,i);return Qs(o,s.getNode().getImmediateChild(n))}else return null}function S1(t,e){return Es(t.visibleWrites,e)}function E1(t,e,n,s,i,r,o){let a;const l=$n(t.visibleWrites,e),c=Es(l,ke());if(c!=null)a=c;else if(n!=null)a=Qs(l,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const u=[],d=o.getCompare(),f=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let b=f.getNext();for(;b&&u.length<i;)d(b,s)!==0&&u.push(b),b=f.getNext();return u}else return[]}function k1(){return{visibleWrites:Vt.empty(),allWrites:[],lastWriteId:-1}}function Eo(t,e,n,s){return mm(t.writeTree,t.treePath,e,n,s)}function Ic(t,e){return w1(t.writeTree,t.treePath,e)}function Vd(t,e,n,s){return x1(t.writeTree,t.treePath,e,n,s)}function ko(t,e){return S1(t.writeTree,Ge(t.treePath,e))}function I1(t,e,n,s,i,r){return E1(t.writeTree,t.treePath,e,n,s,i,r)}function Tc(t,e,n){return C1(t.writeTree,t.treePath,e,n)}function gm(t,e){return _m(Ge(t.treePath,e),t.writeTree)}function _m(t,e){return{treePath:t,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T1{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;B(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),B(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,sr(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,nr(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,Ys(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,sr(s,e.snapshotNode,i.oldSnap));else throw ti("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class A1{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const ym=new A1;class Ac{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new jn(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Tc(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:xs(this.viewCache_),r=I1(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function R1(t){return{filter:t}}function P1(t,e){B(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),B(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function N1(t,e,n,s,i){const r=new T1;let o,a;if(n.type===Ut.OVERWRITE){const c=n;c.source.fromUser?o=Tl(t,e,c.path,c.snap,s,i,r):(B(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!me(c.path),o=Io(t,e,c.path,c.snap,s,i,a,r))}else if(n.type===Ut.MERGE){const c=n;c.source.fromUser?o=O1(t,e,c.path,c.children,s,i,r):(B(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=Al(t,e,c.path,c.children,s,i,a,r))}else if(n.type===Ut.ACK_USER_WRITE){const c=n;c.revert?o=F1(t,e,c.path,s,i,r):o=D1(t,e,c.path,c.affectedTree,s,i,r)}else if(n.type===Ut.LISTEN_COMPLETE)o=L1(t,e,n.path,s,r);else throw ti("Unknown operation type: "+n.type);const l=r.getChanges();return M1(e,o,l),{viewCache:o,changes:l}}function M1(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=So(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(dm(So(e)))}}function vm(t,e,n,s,i,r){const o=e.eventCache;if(ko(s,n)!=null)return e;{let a,l;if(me(n))if(B(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=xs(e),u=c instanceof te?c:te.EMPTY_NODE,d=Ic(s,u);a=t.filter.updateFullNode(e.eventCache.getNode(),d,r)}else{const c=Eo(s,xs(e));a=t.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{const c=pe(n);if(c===".priority"){B(Vn(n)===1,"Can't have a priority with additional path components");const u=o.getNode();l=e.serverCache.getNode();const d=Vd(s,n,u,l);d!=null?a=t.filter.updatePriority(u,d):a=o.getNode()}else{const u=$e(n);let d;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();const f=Vd(s,n,o.getNode(),l);f!=null?d=o.getNode().getImmediateChild(c).updateChild(u,f):d=o.getNode().getImmediateChild(c)}else d=Tc(s,c,e.serverCache);d!=null?a=t.filter.updateChild(o.getNode(),c,d,u,i,r):a=o.getNode()}}return Ui(e,a,o.isFullyInitialized()||me(n),t.filter.filtersNodes())}}function Io(t,e,n,s,i,r,o,a){const l=e.serverCache;let c;const u=o?t.filter:t.filter.getIndexedFilter();if(me(n))c=u.updateFullNode(l.getNode(),s,null);else if(u.filtersNodes()&&!l.isFiltered()){const b=l.getNode().updateChild(n,s);c=u.updateFullNode(l.getNode(),b,null)}else{const b=pe(n);if(!l.isCompleteForPath(n)&&Vn(n)>1)return e;const y=$e(n),x=l.getNode().getImmediateChild(b).updateChild(y,s);b===".priority"?c=u.updatePriority(l.getNode(),x):c=u.updateChild(l.getNode(),b,x,y,ym,null)}const d=hm(e,c,l.isFullyInitialized()||me(n),u.filtersNodes()),f=new Ac(i,d,r);return vm(t,d,n,i,f,a)}function Tl(t,e,n,s,i,r,o){const a=e.eventCache;let l,c;const u=new Ac(i,e,r);if(me(n))c=t.filter.updateFullNode(e.eventCache.getNode(),s,o),l=Ui(e,c,!0,t.filter.filtersNodes());else{const d=pe(n);if(d===".priority")c=t.filter.updatePriority(e.eventCache.getNode(),s),l=Ui(e,c,a.isFullyInitialized(),a.isFiltered());else{const f=$e(n),b=a.getNode().getImmediateChild(d);let y;if(me(f))y=s;else{const _=u.getCompleteChild(d);_!=null?yc(f)===".priority"&&_.getChild(im(f)).isEmpty()?y=_:y=_.updateChild(f,s):y=te.EMPTY_NODE}if(b.equals(y))l=e;else{const _=t.filter.updateChild(a.getNode(),d,y,f,u,o);l=Ui(e,_,a.isFullyInitialized(),t.filter.filtersNodes())}}}return l}function jd(t,e){return t.eventCache.isCompleteForChild(e)}function O1(t,e,n,s,i,r,o){let a=e;return s.foreach((l,c)=>{const u=Ge(n,l);jd(e,pe(u))&&(a=Tl(t,a,u,c,i,r,o))}),s.foreach((l,c)=>{const u=Ge(n,l);jd(e,pe(u))||(a=Tl(t,a,u,c,i,r,o))}),a}function zd(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function Al(t,e,n,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;me(n)?c=s:c=new Be(null).setTree(n,s);const u=e.serverCache.getNode();return c.children.inorderTraversal((d,f)=>{if(u.hasChild(d)){const b=e.serverCache.getNode().getImmediateChild(d),y=zd(t,b,f);l=Io(t,l,new Oe(d),y,i,r,o,a)}}),c.children.inorderTraversal((d,f)=>{const b=!e.serverCache.isCompleteForChild(d)&&f.value===null;if(!u.hasChild(d)&&!b){const y=e.serverCache.getNode().getImmediateChild(d),_=zd(t,y,f);l=Io(t,l,new Oe(d),_,i,r,o,a)}}),l}function D1(t,e,n,s,i,r,o){if(ko(i,n)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(s.value!=null){if(me(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return Io(t,e,n,l.getNode().getChild(n),i,r,a,o);if(me(n)){let c=new Be(null);return l.getNode().forEachChild(Hs,(u,d)=>{c=c.set(new Oe(u),d)}),Al(t,e,n,c,i,r,a,o)}else return e}else{let c=new Be(null);return s.foreach((u,d)=>{const f=Ge(n,u);l.isCompleteForPath(f)&&(c=c.set(u,l.getNode().getChild(f)))}),Al(t,e,n,c,i,r,a,o)}}function L1(t,e,n,s,i){const r=e.serverCache,o=hm(e,r.getNode(),r.isFullyInitialized()||me(n),r.isFiltered());return vm(t,o,n,s,ym,i)}function F1(t,e,n,s,i,r){let o;if(ko(s,n)!=null)return e;{const a=new Ac(s,e,i),l=e.eventCache.getNode();let c;if(me(n)||pe(n)===".priority"){let u;if(e.serverCache.isFullyInitialized())u=Eo(s,xs(e));else{const d=e.serverCache.getNode();B(d instanceof te,"serverChildren would be complete if leaf node"),u=Ic(s,d)}u=u,c=t.filter.updateFullNode(l,u,r)}else{const u=pe(n);let d=Tc(s,u,e.serverCache);d==null&&e.serverCache.isCompleteForChild(u)&&(d=l.getImmediateChild(u)),d!=null?c=t.filter.updateChild(l,u,d,$e(n),a,r):e.eventCache.getNode().hasChild(u)?c=t.filter.updateChild(l,u,te.EMPTY_NODE,$e(n),a,r):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Eo(s,xs(e)),o.isLeafNode()&&(c=t.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||ko(s,ke())!=null,Ui(e,c,o,t.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $1{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new xc(s.getIndex()),r=n1(s);this.processor_=R1(r);const o=n.serverCache,a=n.eventCache,l=i.updateFullNode(te.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(te.EMPTY_NODE,a.getNode(),null),u=new jn(l,o.isFullyInitialized(),i.filtersNodes()),d=new jn(c,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=ia(d,u),this.eventGenerator_=new c1(this.query_)}get query(){return this.query_}}function U1(t){return t.viewCache_.serverCache.getNode()}function B1(t){return So(t.viewCache_)}function H1(t,e){const n=xs(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!me(e)&&!n.getImmediateChild(pe(e)).isEmpty())?n.getChild(e):null}function Gd(t){return t.eventRegistrations_.length===0}function W1(t,e){t.eventRegistrations_.push(e)}function qd(t,e,n){const s=[];if(n){B(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function Kd(t,e,n,s){e.type===Ut.MERGE&&e.source.queryId!==null&&(B(xs(t.viewCache_),"We should always have a full cache before handling merges"),B(So(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=N1(t.processor_,i,e,n,s);return P1(t.processor_,r.viewCache),B(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,bm(t,r.changes,r.viewCache.eventCache.getNode(),null)}function V1(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(We,(r,o)=>{s.push(Ys(r,o))}),n.isFullyInitialized()&&s.push(dm(n.getNode())),bm(t,s,n.getNode(),e)}function bm(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return u1(t.eventGenerator_,e,n,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let To;class wm{constructor(){this.views=new Map}}function j1(t){B(!To,"__referenceConstructor has already been defined"),To=t}function z1(){return B(To,"Reference.ts has not been loaded"),To}function G1(t){return t.views.size===0}function Rc(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return B(r!=null,"SyncTree gave us an op for an invalid query."),Kd(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(Kd(o,e,n,s));return r}}function xm(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let a=Eo(n,i?s:null),l=!1;a?l=!0:s instanceof te?(a=Ic(n,s),l=!1):(a=te.EMPTY_NODE,l=!1);const c=ia(new jn(a,l,!1),new jn(s,i,!1));return new $1(e,c)}return o}function q1(t,e,n,s,i,r){const o=xm(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),W1(o,n),V1(o,n)}function K1(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const a=zn(t);if(i==="default")for(const[l,c]of t.views.entries())o=o.concat(qd(c,n,s)),Gd(c)&&(t.views.delete(l),c.query._queryParams.loadsAllData()||r.push(c.query));else{const l=t.views.get(i);l&&(o=o.concat(qd(l,n,s)),Gd(l)&&(t.views.delete(i),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!zn(t)&&r.push(new(z1())(e._repo,e._path)),{removed:r,events:o}}function Cm(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function Un(t,e){let n=null;for(const s of t.views.values())n=n||H1(s,e);return n}function Sm(t,e){if(e._queryParams.loadsAllData())return oa(t);{const s=e._queryIdentifier;return t.views.get(s)}}function Em(t,e){return Sm(t,e)!=null}function zn(t){return oa(t)!=null}function oa(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ao;function Y1(t){B(!Ao,"__referenceConstructor has already been defined"),Ao=t}function J1(){return B(Ao,"Reference.ts has not been loaded"),Ao}let Q1=1;class Yd{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Be(null),this.pendingWriteTree_=k1(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Pc(t,e,n,s,i){return p1(t.pendingWriteTree_,e,n,s,i),i?ai(t,new ws(Sc(),e,n)):[]}function X1(t,e,n,s){m1(t.pendingWriteTree_,e,n,s);const i=Be.fromObject(n);return ai(t,new Js(Sc(),e,i))}function Mn(t,e,n=!1){const s=g1(t.pendingWriteTree_,e);if(_1(t.pendingWriteTree_,e)){let r=new Be(null);return s.snap!=null?r=r.set(ke(),!0):st(s.children,o=>{r=r.set(new Oe(o),!0)}),ai(t,new Co(s.path,r,n))}else return[]}function br(t,e,n){return ai(t,new ws(Ec(),e,n))}function Z1(t,e,n){const s=Be.fromObject(n);return ai(t,new Js(Ec(),e,s))}function eC(t,e){return ai(t,new rr(Ec(),e))}function tC(t,e,n){const s=Nc(t,n);if(s){const i=Mc(s),r=i.path,o=i.queryId,a=gt(r,e),l=new rr(kc(o),a);return Oc(t,r,l)}else return[]}function Ro(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||Em(o,e))){const l=K1(o,e,n,s);G1(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const c=l.removed;if(a=l.events,!i){const u=c.findIndex(f=>f._queryParams.loadsAllData())!==-1,d=t.syncPointTree_.findOnPath(r,(f,b)=>zn(b));if(u&&!d){const f=t.syncPointTree_.subtree(r);if(!f.isEmpty()){const b=iC(f);for(let y=0;y<b.length;++y){const _=b[y],x=_.query,N=Am(t,_);t.listenProvider_.startListening(Hi(x),or(t,x),N.hashFn,N.onComplete)}}}!d&&c.length>0&&!s&&(u?t.listenProvider_.stopListening(Hi(e),null):c.forEach(f=>{const b=t.queryToTagMap.get(la(f));t.listenProvider_.stopListening(Hi(f),b)}))}rC(t,c)}return a}function km(t,e,n,s){const i=Nc(t,s);if(i!=null){const r=Mc(i),o=r.path,a=r.queryId,l=gt(o,e),c=new ws(kc(a),l,n);return Oc(t,o,c)}else return[]}function nC(t,e,n,s){const i=Nc(t,s);if(i){const r=Mc(i),o=r.path,a=r.queryId,l=gt(o,e),c=Be.fromObject(n),u=new Js(kc(a),l,c);return Oc(t,o,u)}else return[]}function Rl(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(f,b)=>{const y=gt(f,i);r=r||Un(b,y),o=o||zn(b)});let a=t.syncPointTree_.get(i);a?(o=o||zn(a),r=r||Un(a,ke())):(a=new wm,t.syncPointTree_=t.syncPointTree_.set(i,a));let l;r!=null?l=!0:(l=!1,r=te.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((b,y)=>{const _=Un(y,ke());_&&(r=r.updateImmediateChild(b,_))}));const c=Em(a,e);if(!c&&!e._queryParams.loadsAllData()){const f=la(e);B(!t.queryToTagMap.has(f),"View does not exist, but we have a tag");const b=oC();t.queryToTagMap.set(f,b),t.tagToQueryMap.set(b,f)}const u=ra(t.pendingWriteTree_,i);let d=q1(a,e,n,u,r,l);if(!c&&!o&&!s){const f=Sm(a,e);d=d.concat(aC(t,e,f))}return d}function aa(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,a)=>{const l=gt(o,e),c=Un(a,l);if(c)return c});return mm(i,e,r,n,!0)}function sC(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(c,u)=>{const d=gt(c,n);s=s||Un(u,d)});let i=t.syncPointTree_.get(n);i?s=s||Un(i,ke()):(i=new wm,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new jn(s,!0,!1):null,a=ra(t.pendingWriteTree_,e._path),l=xm(i,e,a,r?o.getNode():te.EMPTY_NODE,r);return B1(l)}function ai(t,e){return Im(e,t.syncPointTree_,null,ra(t.pendingWriteTree_,ke()))}function Im(t,e,n,s){if(me(t.path))return Tm(t,e,n,s);{const i=e.get(ke());n==null&&i!=null&&(n=Un(i,ke()));let r=[];const o=pe(t.path),a=t.operationForChild(o),l=e.children.get(o);if(l&&a){const c=n?n.getImmediateChild(o):null,u=gm(s,o);r=r.concat(Im(a,l,c,u))}return i&&(r=r.concat(Rc(i,t,s,n))),r}}function Tm(t,e,n,s){const i=e.get(ke());n==null&&i!=null&&(n=Un(i,ke()));let r=[];return e.children.inorderTraversal((o,a)=>{const l=n?n.getImmediateChild(o):null,c=gm(s,o),u=t.operationForChild(o);u&&(r=r.concat(Tm(u,a,l,c)))}),i&&(r=r.concat(Rc(i,t,s,n))),r}function Am(t,e){const n=e.query,s=or(t,n);return{hashFn:()=>(U1(e)||te.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?tC(t,n._path,s):eC(t,n._path);{const r=lC(i,n);return Ro(t,n,null,r)}}}}function or(t,e){const n=la(e);return t.queryToTagMap.get(n)}function la(t){return t._path.toString()+"$"+t._queryIdentifier}function Nc(t,e){return t.tagToQueryMap.get(e)}function Mc(t){const e=t.indexOf("$");return B(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new Oe(t.substr(0,e))}}function Oc(t,e,n){const s=t.syncPointTree_.get(e);B(s,"Missing sync point for query tag that we're tracking");const i=ra(t.pendingWriteTree_,e);return Rc(s,n,i,null)}function iC(t){return t.fold((e,n,s)=>{if(n&&zn(n))return[oa(n)];{let i=[];return n&&(i=Cm(n)),st(s,(r,o)=>{i=i.concat(o)}),i}})}function Hi(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(J1())(t._repo,t._path):t}function rC(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=la(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function oC(){return Q1++}function aC(t,e,n){const s=e._path,i=or(t,e),r=Am(t,n),o=t.listenProvider_.startListening(Hi(e),i,r.hashFn,r.onComplete),a=t.syncPointTree_.subtree(s);if(i)B(!zn(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((c,u,d)=>{if(!me(c)&&u&&zn(u))return[oa(u).query];{let f=[];return u&&(f=f.concat(Cm(u).map(b=>b.query))),st(d,(b,y)=>{f=f.concat(y)}),f}});for(let c=0;c<l.length;++c){const u=l[c];t.listenProvider_.stopListening(Hi(u),or(t,u))}}return o}function lC(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dc{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Dc(n)}node(){return this.node_}}class Lc{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=Ge(this.path_,e);return new Lc(this.syncTree_,n)}node(){return aa(this.syncTree_,this.path_)}}const cC=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},Jd=function(t,e,n){if(!t||typeof t!="object")return t;if(B(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return uC(t[".sv"],e,n);if(typeof t[".sv"]=="object")return dC(t[".sv"],e);B(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},uC=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:B(!1,"Unexpected server value: "+t)}},dC=function(t,e,n){t.hasOwnProperty("increment")||B(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&B(!1,"Unexpected increment value: "+s);const i=e.node();if(B(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},Rm=function(t,e,n,s){return $c(e,new Lc(n,t),s)},Fc=function(t,e,n){return $c(t,new Dc(e),n)};function $c(t,e,n){const s=t.getPriority().val(),i=Jd(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,a=Jd(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new et(a,ze(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new et(i))),o.forEachChild(We,(a,l)=>{const c=$c(l,e.getImmediateChild(a),n);c!==l&&(r=r.updateImmediateChild(a,c))}),r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uc{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function ca(t,e){let n=e instanceof Oe?e:new Oe(e),s=t,i=pe(n);for(;i!==null;){const r=ms(s.node.children,i)||{children:{},childCount:0};s=new Uc(i,s,r),n=$e(n),i=pe(n)}return s}function ks(t){return t.node.value}function Bc(t,e){t.node.value=e,Pl(t)}function Pm(t){return t.node.childCount>0}function hC(t){return ks(t)===void 0&&!Pm(t)}function ua(t,e){st(t.node.children,(n,s)=>{e(new Uc(n,t,s))})}function Nm(t,e,n,s){n&&e(t),ua(t,i=>{Nm(i,e,!0)})}function fC(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function wr(t){return new Oe(t.parent===null?t.name:wr(t.parent)+"/"+t.name)}function Pl(t){t.parent!==null&&pC(t.parent,t.name,t)}function pC(t,e,n){const s=hC(n),i=zt(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,Pl(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,Pl(t))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mC=/[\[\].#$\/\u0000-\u001F\u007F]/,gC=/[\[\].#$\u0000-\u001F\u007F]/,ja=10*1024*1024,Hc=function(t){return typeof t=="string"&&t.length!==0&&!mC.test(t)},Mm=function(t){return typeof t=="string"&&t.length!==0&&!gC.test(t)},_C=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),Mm(t)},Wc=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!na(t)||t&&typeof t=="object"&&zt(t,".sv")},Po=function(t,e,n,s){s&&e===void 0||xr(zs(t,"value"),e,n)},xr=function(t,e,n){const s=n instanceof Oe?new Ox(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+ss(s));if(typeof e=="function")throw new Error(t+"contains a function "+ss(s)+" with contents = "+e.toString());if(na(e))throw new Error(t+"contains "+e.toString()+" "+ss(s));if(typeof e=="string"&&e.length>ja/3&&Qo(e)>ja)throw new Error(t+"contains a string greater than "+ja+" utf8 bytes "+ss(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(st(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Hc(o)))throw new Error(t+" contains an invalid key ("+o+") "+ss(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);Dx(s,o),xr(t,a,s),Lx(s)}),i&&r)throw new Error(t+' contains ".value" child '+ss(s)+" in addition to actual children.")}},yC=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=tr(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Hc(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(Mx);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&Nt(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},Om=function(t,e,n,s){const i=zs(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];st(e,(o,a)=>{const l=new Oe(o);if(xr(i,a,Ge(n,l)),yc(l)===".priority"&&!Wc(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),yC(i,r)},vC=function(t,e,n){if(na(e))throw new Error(zs(t,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Wc(e))throw new Error(zs(t,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},Dm=function(t,e,n,s){if(!Mm(n))throw new Error(zs(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},bC=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Dm(t,e,n)},cs=function(t,e){if(pe(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},wC=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Hc(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!_C(n))throw new Error(zs(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xC{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function da(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!vc(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function Lm(t,e,n){da(t,n),Fm(t,s=>vc(s,e))}function At(t,e,n){da(t,n),Fm(t,s=>Nt(s,e)||Nt(e,s))}function Fm(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(CC(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function CC(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();Fi&&nt("event: "+n.toString()),ri(s)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const SC="repo_interrupt",EC=25;class kC{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new xC,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=xo(),this.transactionQueueTree_=new Uc,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function IC(t,e,n){if(t.stats_=gc(t.repoInfo_),t.forceRestClient_||ix())t.server_=new wo(t.repoInfo_,(s,i,r,o)=>{Qd(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>Xd(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Ze(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new bn(t.repoInfo_,e,(s,i,r,o)=>{Qd(t,s,i,r,o)},s=>{Xd(t,s)},s=>{TC(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=cx(t.repoInfo_,()=>new l1(t.stats_,t.server_)),t.infoData_=new s1,t.infoSyncTree_=new Yd({startListening:(s,i,r,o)=>{let a=[];const l=t.infoData_.getNode(s._path);return l.isEmpty()||(a=br(t.infoSyncTree_,s._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Vc(t,"connected",!1),t.serverSyncTree_=new Yd({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(a,l)=>{const c=o(a,l);At(t.eventQueue_,s._path,c)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function $m(t){const n=t.infoData_.getNode(new Oe(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function Cr(t){return cC({timestamp:$m(t)})}function Qd(t,e,n,s,i){t.dataUpdateCount++;const r=new Oe(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const l=co(n,c=>ze(c));o=nC(t.serverSyncTree_,r,l,i)}else{const l=ze(n);o=km(t.serverSyncTree_,r,l,i)}else if(s){const l=co(n,c=>ze(c));o=Z1(t.serverSyncTree_,r,l)}else{const l=ze(n);o=br(t.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=Xs(t,r)),At(t.eventQueue_,a,o)}function Xd(t,e){Vc(t,"connected",e),e===!1&&NC(t)}function TC(t,e){st(e,(n,s)=>{Vc(t,n,s)})}function Vc(t,e,n){const s=new Oe("/.info/"+e),i=ze(n);t.infoData_.updateSnapshot(s,i);const r=br(t.infoSyncTree_,s,i);At(t.eventQueue_,s,r)}function ha(t){return t.nextWriteId_++}function AC(t,e,n){const s=sC(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=ze(i).withIndex(e._queryParams.getIndex());Rl(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=br(t.serverSyncTree_,e._path,r);else{const a=or(t.serverSyncTree_,e);o=km(t.serverSyncTree_,e._path,r,a)}return At(t.eventQueue_,e._path,o),Ro(t.serverSyncTree_,e,n,null,!0),r},i=>(li(t,"get for query "+Ze(e)+" failed: "+i),Promise.reject(new Error(i))))}function RC(t,e,n,s,i){li(t,"set",{path:e.toString(),value:n,priority:s});const r=Cr(t),o=ze(n,s),a=aa(t.serverSyncTree_,e),l=Fc(o,a,r),c=ha(t),u=Pc(t.serverSyncTree_,e,l,c,!0);da(t.eventQueue_,u),t.server_.put(e.toString(),o.val(!0),(f,b)=>{const y=f==="ok";y||yt("set at "+e+" failed: "+f);const _=Mn(t.serverSyncTree_,c,!y);At(t.eventQueue_,e,_),Gn(t,i,f,b)});const d=zc(t,e);Xs(t,d),At(t.eventQueue_,d,[])}function PC(t,e,n,s){li(t,"update",{path:e.toString(),value:n});let i=!0;const r=Cr(t),o={};if(st(n,(a,l)=>{i=!1,o[a]=Rm(Ge(e,a),ze(l),t.serverSyncTree_,r)}),i)nt("update() called with empty data.  Don't do anything."),Gn(t,s,"ok",void 0);else{const a=ha(t),l=X1(t.serverSyncTree_,e,o,a);da(t.eventQueue_,l),t.server_.merge(e.toString(),n,(c,u)=>{const d=c==="ok";d||yt("update at "+e+" failed: "+c);const f=Mn(t.serverSyncTree_,a,!d),b=f.length>0?Xs(t,e):e;At(t.eventQueue_,b,f),Gn(t,s,c,u)}),st(n,c=>{const u=zc(t,Ge(e,c));Xs(t,u)}),At(t.eventQueue_,e,[])}}function NC(t){li(t,"onDisconnectEvents");const e=Cr(t),n=xo();Sl(t.onDisconnect_,ke(),(i,r)=>{const o=Rm(i,r,t.serverSyncTree_,e);oi(n,i,o)});let s=[];Sl(n,ke(),(i,r)=>{s=s.concat(br(t.serverSyncTree_,i,r));const o=zc(t,i);Xs(t,o)}),t.onDisconnect_=xo(),At(t.eventQueue_,ke(),s)}function MC(t,e,n){t.server_.onDisconnectCancel(e.toString(),(s,i)=>{s==="ok"&&Cl(t.onDisconnect_,e),Gn(t,n,s,i)})}function Zd(t,e,n,s){const i=ze(n);t.server_.onDisconnectPut(e.toString(),i.val(!0),(r,o)=>{r==="ok"&&oi(t.onDisconnect_,e,i),Gn(t,s,r,o)})}function OC(t,e,n,s,i){const r=ze(n,s);t.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&oi(t.onDisconnect_,e,r),Gn(t,i,o,a)})}function DC(t,e,n,s){if(lo(n)){nt("onDisconnect().update() called with empty data.  Don't do anything."),Gn(t,s,"ok",void 0);return}t.server_.onDisconnectMerge(e.toString(),n,(i,r)=>{i==="ok"&&st(n,(o,a)=>{const l=ze(a);oi(t.onDisconnect_,Ge(e,o),l)}),Gn(t,s,i,r)})}function LC(t,e,n){let s;pe(e._path)===".info"?s=Rl(t.infoSyncTree_,e,n):s=Rl(t.serverSyncTree_,e,n),Lm(t.eventQueue_,e._path,s)}function eh(t,e,n){let s;pe(e._path)===".info"?s=Ro(t.infoSyncTree_,e,n):s=Ro(t.serverSyncTree_,e,n),Lm(t.eventQueue_,e._path,s)}function FC(t){t.persistentConnection_&&t.persistentConnection_.interrupt(SC)}function li(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),nt(n,...e)}function Gn(t,e,n,s){e&&ri(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function $C(t,e,n,s,i,r){li(t,"transaction on "+e);const o={path:e,update:n,onComplete:s,status:null,order:Lp(),applyLocally:r,retryCount:0,unwatcher:i,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=jc(t,e,void 0);o.currentInputSnapshot=a;const l=o.update(a.val());if(l===void 0)o.unwatcher(),o.currentOutputSnapshotRaw=null,o.currentOutputSnapshotResolved=null,o.onComplete&&o.onComplete(null,!1,o.currentInputSnapshot);else{xr("transaction failed: Data returned ",l,o.path),o.status=0;const c=ca(t.transactionQueueTree_,e),u=ks(c)||[];u.push(o),Bc(c,u);let d;typeof l=="object"&&l!==null&&zt(l,".priority")?(d=ms(l,".priority"),B(Wc(d),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):d=(aa(t.serverSyncTree_,e)||te.EMPTY_NODE).getPriority().val();const f=Cr(t),b=ze(l,d),y=Fc(b,a,f);o.currentOutputSnapshotRaw=b,o.currentOutputSnapshotResolved=y,o.currentWriteId=ha(t);const _=Pc(t.serverSyncTree_,e,y,o.currentWriteId,o.applyLocally);At(t.eventQueue_,e,_),fa(t,t.transactionQueueTree_)}}function jc(t,e,n){return aa(t.serverSyncTree_,e,n)||te.EMPTY_NODE}function fa(t,e=t.transactionQueueTree_){if(e||pa(t,e),ks(e)){const n=Bm(t,e);B(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&UC(t,wr(e),n)}else Pm(e)&&ua(e,n=>{fa(t,n)})}function UC(t,e,n){const s=n.map(c=>c.currentWriteId),i=jc(t,e,s);let r=i;const o=i.hash();for(let c=0;c<n.length;c++){const u=n[c];B(u.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),u.status=1,u.retryCount++;const d=gt(e,u.path);r=r.updateChild(d,u.currentOutputSnapshotRaw)}const a=r.val(!0),l=e;t.server_.put(l.toString(),a,c=>{li(t,"transaction put response",{path:l.toString(),status:c});let u=[];if(c==="ok"){const d=[];for(let f=0;f<n.length;f++)n[f].status=2,u=u.concat(Mn(t.serverSyncTree_,n[f].currentWriteId)),n[f].onComplete&&d.push(()=>n[f].onComplete(null,!0,n[f].currentOutputSnapshotResolved)),n[f].unwatcher();pa(t,ca(t.transactionQueueTree_,e)),fa(t,t.transactionQueueTree_),At(t.eventQueue_,e,u);for(let f=0;f<d.length;f++)ri(d[f])}else{if(c==="datastale")for(let d=0;d<n.length;d++)n[d].status===3?n[d].status=4:n[d].status=0;else{yt("transaction at "+l.toString()+" failed: "+c);for(let d=0;d<n.length;d++)n[d].status=4,n[d].abortReason=c}Xs(t,e)}},o)}function Xs(t,e){const n=Um(t,e),s=wr(n),i=Bm(t,n);return BC(t,i,s),s}function BC(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],c=gt(n,l.path);let u=!1,d;if(B(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)u=!0,d=l.abortReason,i=i.concat(Mn(t.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=EC)u=!0,d="maxretry",i=i.concat(Mn(t.serverSyncTree_,l.currentWriteId,!0));else{const f=jc(t,l.path,o);l.currentInputSnapshot=f;const b=e[a].update(f.val());if(b!==void 0){xr("transaction failed: Data returned ",b,l.path);let y=ze(b);typeof b=="object"&&b!=null&&zt(b,".priority")||(y=y.updatePriority(f.getPriority()));const x=l.currentWriteId,N=Cr(t),w=Fc(y,f,N);l.currentOutputSnapshotRaw=y,l.currentOutputSnapshotResolved=w,l.currentWriteId=ha(t),o.splice(o.indexOf(x),1),i=i.concat(Pc(t.serverSyncTree_,l.path,w,l.currentWriteId,l.applyLocally)),i=i.concat(Mn(t.serverSyncTree_,x,!0))}else u=!0,d="nodata",i=i.concat(Mn(t.serverSyncTree_,l.currentWriteId,!0))}At(t.eventQueue_,n,i),i=[],u&&(e[a].status=2,function(f){setTimeout(f,Math.floor(0))}(e[a].unwatcher),e[a].onComplete&&(d==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(d),!1,null))))}pa(t,t.transactionQueueTree_);for(let a=0;a<s.length;a++)ri(s[a]);fa(t,t.transactionQueueTree_)}function Um(t,e){let n,s=t.transactionQueueTree_;for(n=pe(e);n!==null&&ks(s)===void 0;)s=ca(s,n),e=$e(e),n=pe(e);return s}function Bm(t,e){const n=[];return Hm(t,e,n),n.sort((s,i)=>s.order-i.order),n}function Hm(t,e,n){const s=ks(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);ua(e,i=>{Hm(t,i,n)})}function pa(t,e){const n=ks(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,Bc(e,n.length>0?n:void 0)}ua(e,s=>{pa(t,s)})}function zc(t,e){const n=wr(Um(t,e)),s=ca(t.transactionQueueTree_,e);return fC(s,i=>{za(t,i)}),za(t,s),Nm(s,i=>{za(t,i)}),n}function za(t,e){const n=ks(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3?(B(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):n[o].status===1?(B(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):(B(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(Mn(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?Bc(e,void 0):n.length=r+1,At(t.eventQueue_,wr(e),i);for(let o=0;o<s.length;o++)ri(s[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HC(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function WC(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):yt(`Invalid query segment '${n}' in query '${t}'`)}return e}const th=function(t,e){const n=VC(t),s=n.namespace;n.domain==="firebase.com"&&wn(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&wn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||J0();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new Yp(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new Oe(n.pathString)}},VC=function(t){let e="",n="",s="",i="",r="",o=!0,a="https",l=443;if(typeof t=="string"){let c=t.indexOf("//");c>=0&&(a=t.substring(0,c-1),t=t.substring(c+2));let u=t.indexOf("/");u===-1&&(u=t.length);let d=t.indexOf("?");d===-1&&(d=t.length),e=t.substring(0,Math.min(u,d)),u<d&&(i=HC(t.substring(u,d)));const f=WC(t.substring(Math.min(t.length,d)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;const b=e.slice(0,c);if(b.toLowerCase()==="localhost")n="localhost";else if(b.split(".").length<=2)n=b;else{const y=e.indexOf(".");s=e.substring(0,y).toLowerCase(),n=e.substring(y+1),r=s}"ns"in f&&(r=f.ns)}return{host:e,port:l,domain:n,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nh="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",jC=function(){let t=0;const e=[];return function(n){const s=n===t;t=n;let i;const r=new Array(8);for(i=7;i>=0;i--)r[i]=nh.charAt(n%64),n=Math.floor(n/64);B(n===0,"Cannot push at time == 0");let o=r.join("");if(s){for(i=11;i>=0&&e[i]===63;i--)e[i]=0;e[i]++}else for(i=0;i<12;i++)e[i]=Math.floor(Math.random()*64);for(i=0;i<12;i++)o+=nh.charAt(e[i]);return B(o.length===20,"nextPushId: Length should be 20."),o}}();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zC{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Ze(this.snapshot.exportVal())}}class GC{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wm{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return B(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qC{constructor(e,n){this._repo=e,this._path=n}cancel(){const e=new Lt;return MC(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){cs("OnDisconnect.remove",this._path);const e=new Lt;return Zd(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){cs("OnDisconnect.set",this._path),Po("OnDisconnect.set",e,this._path,!1);const n=new Lt;return Zd(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}setWithPriority(e,n){cs("OnDisconnect.setWithPriority",this._path),Po("OnDisconnect.setWithPriority",e,this._path,!1),vC("OnDisconnect.setWithPriority",n);const s=new Lt;return OC(this._repo,this._path,e,n,s.wrapCallback(()=>{})),s.promise}update(e){cs("OnDisconnect.update",this._path),Om("OnDisconnect.update",e,this._path);const n=new Lt;return DC(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gc{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return me(this._path)?null:yc(this._path)}get ref(){return new rn(this._repo,this._path)}get _queryIdentifier(){const e=Ud(this._queryParams),n=pc(e);return n==="{}"?"default":n}get _queryObject(){return Ud(this._queryParams)}isEqual(e){if(e=ut(e),!(e instanceof Gc))return!1;const n=this._repo===e._repo,s=vc(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+Nx(this._path)}}class rn extends Gc{constructor(e,n){super(e,n,new Cc,!1)}get parent(){const e=im(this._path);return e===null?null:new rn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Zs{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new Oe(e),s=ar(this.ref,e);return new Zs(this._node.getChild(n),s,We)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new Zs(i,ar(this.ref,s),We)))}hasChild(e){const n=new Oe(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Ga(t,e){return t=ut(t),t._checkNotDeleted("ref"),e!==void 0?ar(t._root,e):t._root}function ar(t,e){return t=ut(t),pe(t._path)===null?bC("child","path",e):Dm("child","path",e),new rn(t._repo,Ge(t._path,e))}function KC(t){return t=ut(t),new qC(t._repo,t._path)}function sh(t,e){t=ut(t),cs("push",t._path),Po("push",e,t._path,!0);const n=$m(t._repo),s=jC(n),i=ar(t,s),r=ar(t,s);let o;return o=Promise.resolve(r),i.then=o.then.bind(o),i.catch=o.then.bind(o,void 0),i}function Zn(t,e){t=ut(t),cs("set",t._path),Po("set",e,t._path,!1);const n=new Lt;return RC(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function Lr(t,e){Om("update",e,t._path);const n=new Lt;return PC(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function Rs(t){t=ut(t);const e=new Wm(()=>{}),n=new ma(e);return AC(t._repo,t,n).then(s=>new Zs(s,new rn(t._repo,t._path),t._queryParams.getIndex()))}class ma{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new zC("value",this,new Zs(e.snapshotNode,new rn(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new GC(this,e,n):null}matches(e){return e instanceof ma?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function YC(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const l=n,c=(u,d)=>{eh(t._repo,t,a),l(u,d)};c.userCallback=n.userCallback,c.context=n.context,n=c}const o=new Wm(n,r||void 0),a=new ma(o);return LC(t._repo,t,a),()=>eh(t._repo,t,a)}function Nl(t,e,n,s){return YC(t,"value",e,n,s)}j1(rn);Y1(rn);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JC="FIREBASE_DATABASE_EMULATOR_HOST",Ml={};let QC=!1;function XC(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=hr(r);t.repoInfo_=new Yp(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function ZC(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||wn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),nt("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=th(r,i),a=o.repoInfo,l;typeof process<"u"&&wd&&(l=wd[JC]),l?(r=`http://${l}?ns=${a.namespace}`,o=th(r,i),a=o.repoInfo):o.repoInfo.secure;const c=new ox(t.name,t.options,e);wC("Invalid Firebase Database URL",o),me(o.path)||wn("Database URL must point to the root of a Firebase Database (not including a child path).");const u=tS(a,t,c,new rx(t,n));return new nS(u,t)}function eS(t,e){const n=Ml[e];(!n||n[t.key]!==t)&&wn(`Database ${e}(${t.repoInfo_}) has already been deleted.`),FC(t),delete n[t.key]}function tS(t,e,n,s){let i=Ml[e.name];i||(i={},Ml[e.name]=i);let r=i[t.toURLString()];return r&&wn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new kC(t,QC,n,s),i[t.toURLString()]=r,r}class nS{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(IC(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new rn(this._repo,ke())),this._rootInternal}_delete(){return this._rootInternal!==null&&(eS(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&wn("Cannot call "+e+" on a deleted database.")}}function sS(t=Qf(),e){const n=rc(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=uv("database");s&&iS(n,...s)}return n}function iS(t,e,n,s={}){t=ut(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&gs(s,r.repoInfo_.emulatorOptions))return;wn("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&wn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Gr(Gr.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:dv(s.mockUserToken,t.app.options.projectId);o=new Gr(a)}hr(e)&&qf(e),XC(r,i,s,o)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rS(t){z0(si),Gs(new _s("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return ZC(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),Ln(xd,Cd,t),Ln(xd,Cd,"esm2020")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oS={".sv":"timestamp"};function aS(){return oS}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lS{constructor(e,n){this.committed=e,this.snapshot=n}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}}function cS(t,e,n){if(t=ut(t),cs("Reference.transaction",t._path),t.key===".length"||t.key===".keys")throw"Reference.transaction failed: "+t.key+" is a read-only object.";const s=!0,i=new Lt,r=(a,l,c)=>{let u=null;a?i.reject(a):(u=new Zs(c,new rn(t._repo,t._path),We),i.resolve(new lS(l,u)))},o=Nl(t,()=>{});return $C(t._repo,t._path,e,r,o,s),i.promise}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */bn.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};bn.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};rS();const uS={apiKey:"AIzaSyD0HOmZjHOXUNmX-ADjp0lh7AyyEF7quhs",authDomain:"guessmynum.firebaseapp.com",databaseURL:"https://guessmynum-default-rtdb.firebaseio.com",projectId:"guessmynum",storageBucket:"guessmynum.firebasestorage.app",messagingSenderId:"738422329905",appId:"1:738422329905:web:ba1ca8b849ec4c9b6ebb10"},qa="whoamiRooms",Ps={nextSeat:Lf,isGameOver:Ff,shuffle:Jo};let Fr=null,Ka=null;function dS(){Fr||(Fr=kb()[0]??Jf(uS));const t=j0(Fr);return Ka||(Ka=new Promise((e,n)=>{const s=Tw(t,i=>{i&&(s(),e(i.uid))});xw(t).catch(i=>{s(),n(new Pe("no-auth","Could not sign in. Anonymous sign-in may be off for this Firebase project."))})})),{db:sS(Fr),authReady:Ka}}function ih(t){return t?Object.entries(t).sort(([e,n],[s,i])=>(n.at??0)-(i.at??0)||(e<s?-1:1)).map(([,e])=>e):[]}function hS(){const{db:t,authReady:e}=dS();let n=null,s="",i=[];const r=new Map,o=new Set;let a={code:"",status:"lobby",hostId:null,settings:{rounds:4,turnSeconds:0},players:{},progress:{},secrets:{},history:[],chat:[],turn:{seat:0,pending:null},order:[]};const l=x=>Ga(t,`${qa}/${s}${x?`/${x}`:""}`),c=()=>{const x={...a,order:dl(a.players)};a.order=x.order,o.forEach(N=>N(x))};function u(){const x=new Set(Object.keys(a.players).filter(N=>N!==n||a.status==="done"));for(const[N,w]of r)x.has(N)||(w(),r.delete(N));for(const N of x){if(r.has(N))continue;const w=Nl(l(`secrets/${N}`),L=>{L.exists()&&(a.secrets[N]=L.val()),c()},()=>{});r.set(N,w)}}function d(){const x=(N,w)=>Nl(l(N),L=>{w(L.val()),(N==="players"||N==="meta")&&u(),c()});i=[x("meta",N=>{a.status=(N==null?void 0:N.status)??"lobby",a.hostId=(N==null?void 0:N.hostId)??null,a.settings=(N==null?void 0:N.settings)??{rounds:4,turnSeconds:0},a.code=s}),x("players",N=>{a.players=N??{}}),x("progress",N=>{a.progress=N??{}}),x("turn",N=>{a.turn=N??{seat:0,pending:null}}),x("history",N=>{a.history=ih(N)}),x("chat",N=>{a.chat=ih(N)})]}async function f(x,N){var j;n=await e,s=x;const w=await Rs(l("meta"));if(!w.exists())throw new Pe("no-room",`No room with the code ${x}.`);if(w.val().status!=="lobby")throw new Pe("in-progress","That game has already started.");const L=(await Rs(l("players"))).val()??{};if(!L[n]&&Object.keys(L).length>=8)throw new Pe("full","That room is full.");return await Zn(l(`players/${n}`),{name:String(N||"Player").slice(0,14),joinedAt:((j=L[n])==null?void 0:j.joinedAt)??Date.now(),online:!0}),KC(l(`players/${n}/online`)).set(!1),d(),s}async function b(x,{expectSeat:N,expectPending:w}){if(!(await cS(l("turn"),q=>{var D;const ee=q??{seat:0,pending:null};if(ee.seat!==N)return;const T=((D=ee.pending)==null?void 0:D.at)??null;if((w??null)===T)return x.turn})).committed)throw new Pe("out-of-sync","That turn has already been played. Catching up…");const j={"meta/status":x.status};for(const q of Object.keys(x.progress??{}))j[`progress/${q}`]=x.progress[q];const K=x.history.length-a.history.length;if(K>0)for(const q of x.history.slice(-K))j[`history/${sh(l("history")).key}`]=q;await Lr(l(""),j)}const y=()=>{var x;return a.order[((x=a.turn)==null?void 0:x.seat)??-1]},_=()=>a.order[ro(a.order,a.turn.seat)];return{get me(){return n},get code(){return s},subscribe(x){return o.add(x),x({...a}),()=>o.delete(x)},async create(x,N,w){n=await e;for(let L=0;L<6;L++){const j=Of();if(!(await Rs(Ga(t,`${qa}/${j}/meta`))).exists())return s=j,await Zn(l("meta"),{status:"lobby",hostId:n,packs:N??["stars","deep"],settings:w??{rounds:4,turnSeconds:0},createdAt:aS()}),await Zn(l("turn"),{seat:0,pending:null}),await f(s,x),s}throw new Pe("no-code","Could not open a room. Try again.")},join:f,async start(){const x=dl(a.players),w=((await Rs(l("meta/packs"))).val()??["stars","deep"]).flatMap(j=>{var K;return((K=lt[j])==null?void 0:K.cards)??[]}),L=Pf({...a,order:x},w.length?w:lt.all.cards,Ps);await Lr(l(""),{"meta/status":"playing",turn:L.turn,progress:L.progress,secrets:L.secrets})},async ask(x){const N=al({...a,order:a.order},{by:n,question:x,answererUid:_(),at:Date.now()});await Zn(l("turn"),N.turn)},async answer(x){var L;const N=((L=a.turn.pending)==null?void 0:L.at)??null,w=ll({...a},{by:n,answer:x,at:Date.now()},Ps);await b(w,{expectSeat:a.turn.seat,expectPending:N})},async skipAnswer(){const x=Nf({...a},{by:n});await Zn(l("turn"),x.turn)},async guess(x){if(!a.secrets[n]&&!(await Rs(l(`secrets/${n}`))).exists())throw new Pe("no-card","Your card has not been dealt yet.");const w=(await Rs(l(`secrets/${n}/actor`))).val(),L=String(x).trim().toLowerCase()===String(w).toLowerCase(),j=pn({...a},{by:n,type:"guess",guess:x,correct:L,at:Date.now()},Ps);await b(j,{expectSeat:a.turn.seat,expectPending:null})},async kick(x){const N=Mf({...a},{by:n,uid:x},Ps);await Lr(l(""),{[`players/${x}`]:null,[`progress/${x}`]:null,[`secrets/${x}`]:null,turn:N.turn,"meta/status":N.status})},async pass(){const x=pn({...a},{by:n,type:"pass",at:Date.now()},Ps);await b(x,{expectSeat:a.turn.seat,expectPending:null})},async sendChat(x){var w,L;const N=cl({uid:n,name:((L=(w=a.players)==null?void 0:w[n])==null?void 0:L.name)??"",text:x,at:Date.now()});N&&await Zn(Ga(t,`${qa}/${s}/chat/${sh(l("chat")).key}`),N)},async setSettings(x){await Lr(l("meta"),{settings:{...a.settings,...x}})},async showFilm(){const x=pn({...a},{by:n,type:"film",at:Date.now()},Ps);await b(x,{expectSeat:a.turn.seat,expectPending:null})},async leave(){if(n&&s)try{await Zn(l(`players/${n}/online`),!1)}catch{}},destroy(){i.forEach(x=>x()),r.forEach(x=>x()),r.clear(),i=[],o.clear()},get activeUid(){return y()}}}let _i=null,qc=!1;function Vm(t){qc=t}function fS(){if(qc)return null;if(!_i){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;_i=new t}return _i.state==="suspended"&&_i.resume(),_i}function un(t,e=.09,n="triangle",s=.06){const i=fS();if(!i)return;const r=i.createOscillator(),o=i.createGain();r.type=n,r.frequency.setValueAtTime(t,i.currentTime),o.gain.setValueAtTime(1e-4,i.currentTime),o.gain.exponentialRampToValueAtTime(s,i.currentTime+.012),o.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),r.connect(o).connect(i.destination),r.start(),r.stop(i.currentTime+e+.02)}function es(t){qc||navigator.vibrate&&navigator.vibrate(t)}const Ye={tap:()=>{un(520,.05,"square",.035),es(8)},yes:()=>{un(660,.08),es(12)},no:()=>{un(300,.1,"sawtooth",.045),es(18)},maybe:()=>{un(460,.08,"sine",.05),es(10)},reveal:()=>{un(392,.1),setTimeout(()=>un(523,.14),90),es([14,50,20])},solved:()=>{[523,659,784,1047].forEach((t,e)=>setTimeout(()=>un(t,.16),e*85)),es([24,60,24,60,50])},failed:()=>{[330,262,196].forEach((t,e)=>setTimeout(()=>un(t,.2,"sawtooth",.05),e*110)),es([40,70,90])},tick:()=>un(880,.04,"square",.028)},rh="who-am-i:online:v1";let De=null,yi=null;function pS(){try{return new URLSearchParams(location.search).has("demo")}catch{return!1}}function mS(t){const e=`${(t==null?void 0:t.code)??""} ${(t==null?void 0:t.message)??""}`.toLowerCase();return e.includes("permission")||e.includes("permission_denied")}const Sn=If("room",{state:()=>({mode:"online",phase:"home",myName:"",packs:["stars","deep"],room:null,me:null,error:"",tab:"history",chatDraft:"",chatSeen:0,passing:!1,composing:!1,guessing:!1,muted:!1,busy:!1,joinCode:"",demo:!1,demoForced:!1,settings:{rounds:4,turnSeconds:45},now:Date.now(),needsRules:!1}),getters:{connected:t=>!!t.room,code:t=>{var e;return((e=t.room)==null?void 0:e.code)??""},order:t=>{var e;return((e=t.room)==null?void 0:e.order)??[]},players:t=>{var e;return((e=t.room)==null?void 0:e.players)??{}},history:t=>{var e;return((e=t.room)==null?void 0:e.history)??[]},pending:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.turn)==null?void 0:n.pending)??null},activeUid:t=>{var e,n,s,i;return((i=(e=t.room)==null?void 0:e.order)==null?void 0:i[((s=(n=t.room)==null?void 0:n.turn)==null?void 0:s.seat)??-1])??null},isMyTurn(){return this.activeUid===this.me},answererUid(t){return!t.room||t.room.order.length<2?null:t.room.order[ro(t.room.order,t.room.turn.seat)]},iAnswer(t){var e,n;return!!((n=(e=t.room)==null?void 0:e.turn)!=null&&n.pending&&t.room.turn.pending.answererUid===t.me)},myProgress(t){var e;return ps((e=t.room)==null?void 0:e.progress,t.me)},myWorth(t){return t.room?Vy(t.room.progress,t.me):0},secretOf:t=>e=>{var n,s,i;return e===t.me&&((n=t.room)==null?void 0:n.status)!=="done"?null:((i=(s=t.room)==null?void 0:s.secrets)==null?void 0:i[e])??null},myFilms(t){var e;return(((e=t.room)==null?void 0:e.history)??[]).filter(n=>n.uid===t.me&&n.type==="film").map(n=>n.film)},filmsLeft(t){var i,r,o;const n=(r=(i=t.room)==null?void 0:i.secrets)==null?void 0:r[t.me],s=((o=n==null?void 0:n.films)==null?void 0:o.length)??4;return Math.max(0,s-this.myProgress.filmsShown)},standings(t){var e;return[...((e=t.room)==null?void 0:e.order)??[]].map((n,s)=>{var i;return{uid:n,seat:s,name:((i=t.room.players[n])==null?void 0:i.name)??"",...ps(t.room.progress,n)}}).sort((n,s)=>s.score-n.score||n.turns-s.turns||n.seat-s.seat)},podium(t){return t.room?jy(t.room.order,t.room.progress,t.room.players):[]},placesLeft(t){if(!t.room)return 0;const e=t.room.order.filter(n=>{var s,i;return(i=(s=t.room.progress)==null?void 0:s[n])==null?void 0:i.solved}).length;return Math.max(0,Df(t.room.order.length)-e)},packCards(t){return t.packs.flatMap(e=>{var n;return((n=lt[e])==null?void 0:n.cards)??[]})},isHost:t=>!!t.room&&(!t.room.hostId||t.room.hostId===t.me),chat:t=>{var e;return((e=t.room)==null?void 0:e.chat)??[]},unreadChat(t){var e,n;return t.tab==="chat"?0:Math.max(0,(((n=(e=t.room)==null?void 0:e.chat)==null?void 0:n.length)??0)-t.chatSeen)},canSkip(t){var e,n,s;return((e=t.room)==null?void 0:e.status)!=="playing"||(s=(n=t.room)==null?void 0:n.turn)!=null&&s.pending?!1:this.isMyTurn||this.isHost},roundNo:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.turn)==null?void 0:n.round)??1},roundsTotal:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.settings)==null?void 0:n.rounds)??t.settings.rounds},secondsLeft(t){var n,s,i;const e=(s=(n=t.room)==null?void 0:n.turn)==null?void 0:s.deadline;return!e||((i=t.room)==null?void 0:i.status)!=="playing"?null:Math.max(0,Math.ceil((e-t.now)/1e3))}},actions:{init(){try{const t=JSON.parse(localStorage.getItem(rh)??"null");t!=null&&t.myName&&(this.myName=String(t.myName).slice(0,14)),Array.isArray(t==null?void 0:t.packs)&&t.packs.length&&(this.packs=t.packs.filter(e=>lt[e])),typeof(t==null?void 0:t.muted)=="boolean"&&this.setMute(t.muted),t!=null&&t.settings&&(this.settings={...this.settings,...t.settings}),this.startClock()}catch{}},save(){try{localStorage.setItem(rh,JSON.stringify({myName:this.myName,packs:this.packs,muted:this.muted,settings:this.settings}))}catch{}},setMute(t){this.muted=t,Vm(t),this.save()},togglePack(t){const e=this.packs.includes(t)?this.packs.filter(n=>n!==t):[...this.packs,t];e.length&&(this.packs=e,Ye.tap(),this.save())},go(t){this.phase=t},goLocal(){this.teardown(),this.mode="local",Ye.tap()},backToOnline(){this.mode="online",this.phase="home",Ye.tap()},newTransport(){return this.demo=pS()||this.demoForced,this.demo?Jy({myName:this.myName.trim()||"You",packs:this.packs,settings:this.settings}):hS()},async host(){this.save(),this.teardown(),await this.guard(async()=>{De=this.newTransport(),De.subscribe(t=>this.onRoom(t)),this.startClock(),await De.create(this.myName.trim()||"Player",this.packs),this.me=De.me,this.phase="lobby"})},async playDemo(){this.demoForced=!0,this.needsRules=!1,await this.host()},async joinRoom(){const t=Yy(this.joinCode);if(!Ky(t)){this.error="A room code is six letters and numbers.",setTimeout(()=>this.error="",2600);return}this.save(),this.teardown(),await this.guard(async()=>{De=this.newTransport(),De.subscribe(e=>this.onRoom(e)),this.startClock(),await De.join(t,this.myName.trim()||"Player"),this.me=De.me,this.phase="lobby"})},onRoom(t){var n,s;const e=((n=this.room)==null?void 0:n.status)==="playing";this.room=t,t&&(this.tab==="chat"&&(this.chatSeen=((s=t.chat)==null?void 0:s.length)??0),t.status==="playing"&&this.phase==="lobby"&&(this.phase="game"),t.status==="done"&&e&&(this.phase="over",Ye.solved()))},startGame(){return this.guard(()=>De.start())},ask(t){return this.composing=!1,this.guard(async()=>{await De.ask(t),Ye.tap()})},answer(t){return this.guard(async()=>{await De.answer(t),t==="yes"?Ye.yes():Ye.no()})},skipAnswer(){return this.guard(async()=>{await De.skipAnswer(),Ye.maybe()})},guess(t){return this.guessing=!1,this.guard(()=>De.guess(t))},setRounds(t){var e;this.settings={...this.settings,rounds:t},this.save(),((e=this.room)==null?void 0:e.status)==="lobby"&&this.isHost&&this.guard(()=>De.setSettings({rounds:t}))},setTurnSeconds(t){var e;this.settings={...this.settings,turnSeconds:t},this.save(),((e=this.room)==null?void 0:e.status)==="lobby"&&this.isHost&&this.guard(()=>De.setSettings({turnSeconds:t}))},kick(t){return this.guard(()=>De.kick(t))},sendChat(){const t=this.chatDraft.trim();if(t)return this.chatDraft="",this.guard(()=>De.sendChat(t))},openTab(t){this.tab=t,t==="chat"&&(this.chatSeen=this.chat.length),Ye.tap()},skipTurn(){return this.passTurn()},startClock(){yi||(yi=setInterval(()=>{this.now=Date.now(),!(!this.room||this.room.status!=="playing")&&(!this.isMyTurn||this.pending||Gy(this.room,this.now)&&this.passTurn())},1e3))},passTurn(){if(!this.passing)return this.passing=!0,this.guard(()=>De.pass()).finally(()=>this.passing=!1)},showFilm(){return this.guard(async()=>{await De.showFilm(),Ye.maybe()})},async guard(t){try{this.error="",this.busy=!0,await t()}catch(e){mS(e)?(this.needsRules=!0,this.error=""):(this.error=(e==null?void 0:e.message)??"Something went wrong.",setTimeout(()=>this.error="",3200)),Ye.failed()}finally{this.busy=!1}},teardown(){var t;yi&&clearInterval(yi),yi=null,(t=De==null?void 0:De.leave)==null||t.call(De),De==null||De.destroy(),De=null,this.room=null,this.me=null},leave(){this.teardown(),this.phase="home"}}}),jm="who-am-i:prefs:v1";function gS(){try{const t=localStorage.getItem(jm);if(!t)return null;const e=JSON.parse(t);return e&&typeof e=="object"?e:null}catch{return null}}function oh(){return{card:null,answers:[],filmsShown:0,wrongGuesses:0,status:"handoff",solved:!1,gaveUp:!1,timedOut:!1,remaining:0,points:0}}let $r=null;const ci=If("game",{state:()=>({phase:"setup",names:["","",""],deckId:"all",rounds:1,timerSeconds:90,muted:!1,players:[],schedule:[],cursor:0,usedNames:[],turn:oh()}),getters:{deck:t=>lt[t.deckId]??lt.all,slot:t=>t.schedule[t.cursor]??null,currentPlayer(t){return this.slot?t.players[this.slot.player]:null},currentRound(){return this.slot?this.slot.round:0},questionCount:t=>t.turn.answers.length,livePoints:t=>Ql({questions:t.turn.answers.length,wrongGuesses:t.turn.wrongGuesses,filmsShown:t.turn.filmsShown}),filmsLeft:t=>t.turn.card?t.turn.card.f.length-t.turn.filmsShown:0,revealedFilms:t=>t.turn.card?t.turn.card.f.slice(0,t.turn.filmsShown):[],turnNumber:t=>t.cursor+1,turnsTotal:t=>t.schedule.length,isFinalTurn:t=>t.cursor>=t.schedule.length-1,leaderboard:t=>Uy(t.players),gameWinners:t=>By(t.players),validNames:t=>t.names.map(e=>e.trim()).filter(Boolean),canStart(){const t=this.validNames,e=new Set(t.map(n=>n.toLowerCase()));return t.length>=Mi&&t.length<=Oi&&e.size===t.length}},actions:{init(){const t=gS();t&&(Array.isArray(t.names)&&t.names.length&&(this.names=t.names.slice(0,Oi)),lt[t.deckId]&&(this.deckId=t.deckId),[1,2,3].includes(t.rounds)&&(this.rounds=t.rounds),[0,60,90,120].includes(t.timerSeconds)&&(this.timerSeconds=t.timerSeconds),typeof t.muted=="boolean"&&this.setMute(t.muted))},savePrefs(){try{localStorage.setItem(jm,JSON.stringify({names:this.names,deckId:this.deckId,rounds:this.rounds,timerSeconds:this.timerSeconds,muted:this.muted}))}catch{}},setMute(t){this.muted=t,Vm(t),this.savePrefs()},go(t){this.phase=t},addPlayer(){this.names.length<Oi&&this.names.push("")},removePlayer(t){this.names.length>Mi&&this.names.splice(t,1)},startGame(){this.canStart&&(this.savePrefs(),this.players=this.validNames.map(Hu),this.schedule=Bu(this.players.length,this.rounds),this.cursor=0,this.usedNames=[],this.beginTurn(),this.phase="turn")},beginTurn(){this.stopTimer();const[t]=$y(this.deck.cards,1,this.usedNames);this.turn=oh(),this.turn.card=t,this.turn.remaining=this.timerSeconds,t&&this.usedNames.push(t.n)},reveal(){this.turn.status==="live"||this.turn.status==="over"||(this.turn.status="live",Ye.reveal(),this.startTimer())},startTimer(){this.stopTimer(),this.timerSeconds&&($r=setInterval(()=>{if(this.turn.status!=="live")return this.stopTimer();this.turn.remaining-=1,this.turn.remaining<=5&&this.turn.remaining>0&&Ye.tick(),this.turn.remaining<=0&&this.endTurn({solved:!1,timedOut:!0})},1e3))},stopTimer(){$r&&clearInterval($r),$r=null},answer(t){var e;this.turn.status==="live"&&(this.turn.answers.push(t),(e=Ye[t])==null||e.call(Ye))},undoAnswer(){this.turn.status!=="live"||!this.turn.answers.length||(this.turn.answers.pop(),Ye.tap())},revealFilm(){this.turn.status!=="live"||this.filmsLeft<=0||(this.turn.filmsShown+=1,Ye.maybe())},wrongGuess(){this.turn.status==="live"&&(this.turn.wrongGuesses+=1,Ye.no())},solve(){this.endTurn({solved:!0})},giveUp(){this.endTurn({solved:!1,gaveUp:!0})},endTurn({solved:t,gaveUp:e=!1,timedOut:n=!1}){if(this.turn.status==="over")return;this.stopTimer();const s=this.turn;s.status="over",s.solved=t,s.gaveUp=e,s.timedOut=n,s.points=Tf({solved:t,questions:s.answers.length,wrongGuesses:s.wrongGuesses,filmsShown:s.filmsShown});const i=this.currentPlayer;i&&(i.score+=s.points,i.turns+=1,i.questionsAsked+=s.answers.length,t&&(i.solved+=1)),t?Ye.solved():Ye.failed(),this.phase="between"},nextTurn(){if(this.isFinalTurn){this.phase="results";return}this.cursor+=1,this.beginTurn(),this.phase="turn"},playAgain(){this.players=this.players.map(t=>Hu(t.name)),this.schedule=Bu(this.players.length,this.rounds),this.cursor=0,this.usedNames=[],this.beginTurn(),this.phase="turn"},quitToHome(){this.stopTimer(),this.phase="setup"}}}),_S=["width","height"],yS=["d"],vS=["d","stroke-width"],oe={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:24},stroke:{type:Number,default:2.1}},setup(t){const e=t,n={eye:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z|M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z","eye-off":"M3 3l18 18|M10.6 6.1A9.6 9.6 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.9|M6.3 7.9A16.5 16.5 0 0 0 2 12s3.6 6 10 6a9.4 9.4 0 0 0 4-.85|M9.9 9.9a3 3 0 0 0 4.2 4.2",chat:"M21 11.5a8 8 0 0 1-8.5 8 9 9 0 0 1-3.6-.7L4 20.5l1.4-4.2A8 8 0 0 1 12.5 3.5a8 8 0 0 1 8.5 8Z|M9 11h.01|M12 11h.01|M15 11h.01",film:"M3 4.5h18v15H3z|M8 4.5v15|M16 4.5v15|M3 9.5h5|M3 14.5h5|M16 9.5h5|M16 14.5h5",ticket:"M4 8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.2a2.3 2.3 0 0 0 0 4.6v1.2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.2a2.3 2.3 0 0 0 0-4.6Z|M14 6.5v11",book:"M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5Z|M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5Z",clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M12 7.2V12l3 2",users:"M16 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20|M9.5 11.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2|M21 20v-1.8a3.6 3.6 0 0 0-2.7-3.5|M15.5 4.2a3.6 3.6 0 0 1 0 7",bulb:"M9.2 17h5.6|M10 20.5h4|M12 3.5a6 6 0 0 0-3.6 10.8c.5.4.8 1 .8 1.6h5.6c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3.5Z",help:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M9.4 9.3a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.7-2.6 2.7|M12 17h.01",cards:"M5.2 8.6 13 6.3a1.8 1.8 0 0 1 2.2 1.2l2.7 9a1.8 1.8 0 0 1-1.2 2.2l-7.8 2.3a1.8 1.8 0 0 1-2.2-1.2l-2.7-9a1.8 1.8 0 0 1 1.2-2.2Z|M11.6 3.2 18.4 2a1.8 1.8 0 0 1 2.1 1.5l1.3 7.4",play:"M8 5.5v13l10.5-6.5z",exit:"M15 4.5h2.5A2.5 2.5 0 0 1 20 7v10a2.5 2.5 0 0 1-2.5 2.5H15|M10 16l-4-4 4-4|M6 12h10",globe:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M3.4 9.5h17.2|M3.4 14.5h17.2|M12 3a14 14 0 0 1 0 18|M12 3a14 14 0 0 0 0 18",copy:"M9.5 9.5h9a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 8 20v-9A1.5 1.5 0 0 1 9.5 9.5Z|M5 15.5A1.5 1.5 0 0 1 3.5 14V5A1.5 1.5 0 0 1 5 3.5h9A1.5 1.5 0 0 1 15.5 5",check:"M4.5 12.8 9.5 17.5 19.5 6.8",close:"M6 6l12 12M18 6 6 18",chevron:"M6 9.5 12 15.5 18 9.5",volume:"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M15.2 9.2a4 4 0 0 1 0 5.6|M18 6.5a8 8 0 0 1 0 11","volume-x":"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M16 9.5l5 5|M21 9.5l-5 5",sparkle:"M12 3.2 13.9 9l5.8 1.9-5.8 1.9L12 18.6 10.1 12.8 4.3 10.9 10.1 9z"},s={star:"M12 3.4l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.8z",trophy:"M6.6 3h10.8v1.9h3.3v2.4a4.9 4.9 0 0 1-4.1 4.8 5 5 0 0 1-3.4 3v2.6h3.5V21H7.3v-3.3h3.5v-2.6a5 5 0 0 1-3.4-3A4.9 4.9 0 0 1 3.3 7.3V4.9h3.3Zm0 3.8H5.2v.5a3 3 0 0 0 1.4 2.4Zm10.8 0v2.9a3 3 0 0 0 1.4-2.4v-.5Z",medal:"M8.2 2.5h7.6l-2.4 5.1h-2.8ZM12 8.6a5.7 5.7 0 1 0 0 11.4 5.7 5.7 0 0 0 0-11.4Zm0 2.3 1.1 2.2 2.4.4-1.8 1.7.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.8-1.7 2.4-.4Z"},i=de(()=>(n[e.name]??"").split("|").filter(Boolean)),r=de(()=>s[e.name]??null);return(o,a)=>(S(),I("svg",{width:t.size,height:t.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",class:"shrink-0"},[r.value?(S(),I("path",{key:0,d:r.value,fill:"currentColor"},null,8,yS)):ye("",!0),(S(!0),I(Q,null,Ne(i.value,(l,c)=>(S(),I("path",{key:c,d:l,stroke:"currentColor","stroke-width":t.stroke,"stroke-linecap":"round","stroke-linejoin":"round"},null,8,vS))),128))],8,_S))}},Ie={__name:"PopButton",props:{tone:{type:String,default:"grass"},size:{type:String,default:"md"},block:{type:Boolean,default:!1}},setup(t){const e=t,n={grass:"bg-grass text-white [--pop:theme(colors.grass.deep)]",coral:"bg-coral text-white [--pop:theme(colors.coral.deep)]",tangerine:"bg-tangerine text-white [--pop:theme(colors.tangerine.deep)]",sky:"bg-sky text-white [--pop:theme(colors.sky.deep)]",sunny:"bg-sunny text-ink [--pop:theme(colors.sunny.deep)]",violet:"bg-violet-600 text-white [--pop:theme(colors.violet.800)]",lilac:"bg-surface-sink text-violet-700 [--pop:#CFC3EF]",white:"bg-white text-violet-700 [--pop:#D9CFF2]"},s={sm:"px-4 py-2 text-base",md:"px-5 py-3 text-lg",lg:"px-6 py-4 text-2xl"},i=de(()=>["pop",n[e.tone]??n.grass,s[e.size]??s.md,e.block?"w-full":""]);return(r,o)=>(S(),I("button",{class:xe(i.value),type:"button"},[l_(r.$slots,"default")],2))}},bS={viewBox:"0 0 100 100",class:"h-full w-full","aria-hidden":"true"},wS=["fill"],xS=["fill"],CS=["fill"],SS=["fill"],ES=["fill"],kS=["fill"],IS=["fill"],TS=["fill"],AS=["fill"],RS=["fill"],PS=["fill"],NS=["fill"],it={__name:"PlayerAvatar",props:{seed:{type:String,required:!0},size:{type:Number,default:56},ring:{type:String,default:""}},setup(t){const e=t;function n(f){let b=2166136261;for(let y=0;y<f.length;y++)b^=f.charCodeAt(y),b=Math.imul(b,16777619);return Math.abs(b)}const s=["#4FC3E8","#FF4D8D","#2BC24A","#C9B6F5","#FF8A3D","#FFC93C","#7C5CE6","#43C8BE"],i=["#F3C9A0","#E0A878","#C98A5B","#9C6336"],r=["#2A2545","#4A3120","#8C5A2B","#1C1C1C","#5C3A1E"],o=de(()=>n(e.seed)),a=de(()=>s[o.value%s.length]),l=de(()=>i[Math.floor(o.value/7)%i.length]),c=de(()=>r[Math.floor(o.value/31)%r.length]),u=de(()=>Math.floor(o.value/101)%6),d=de(()=>({turn:"outline outline-[3px] outline-offset-0 outline-sunny animate-ring-pulse",done:"outline outline-[3px] outline-offset-0 outline-grass",dim:"opacity-45 grayscale"})[e.ring]??"");return(f,b)=>(S(),I("span",{class:xe(["relative inline-block shrink-0 overflow-hidden rounded-full",d.value]),style:Cs({width:`${t.size}px`,height:`${t.size}px`,background:a.value})},[(S(),I("svg",bS,[b[0]||(b[0]=h("ellipse",{cx:"50",cy:"104",rx:"34",ry:"28",fill:"#FFFFFF",opacity:"0.92"},null,-1)),h("circle",{cx:"50",cy:"52",r:"26",fill:l.value},null,8,wS),u.value===0?(S(),I("path",{key:0,d:"M24 50a26 26 0 0 1 52 0c0-18-12-26-26-26S24 32 24 50Z",fill:c.value},null,8,xS)):u.value===1?(S(),I("path",{key:1,d:"M23 52c0-20 12-30 27-30s27 10 27 30c0-8-6-12-12-10-5-8-25-10-32 0-6-2-10 2-10 10Z",fill:c.value},null,8,CS)):u.value===2?(S(),I(Q,{key:2},[h("circle",{cx:"34",cy:"38",r:"11",fill:c.value},null,8,SS),h("circle",{cx:"50",cy:"31",r:"12",fill:c.value},null,8,ES),h("circle",{cx:"66",cy:"38",r:"11",fill:c.value},null,8,kS)],64)):u.value===3?(S(),I(Q,{key:3},[h("path",{d:"M24 54c-2-22 10-32 26-32s28 10 26 32c-4-4-4-14-10-16-6 6-30 6-34 0-6 2-6 12-8 16Z",fill:c.value},null,8,IS),h("path",{d:"M22 56c-4 10-2 22 4 26-2-12-1-20-4-26Z",fill:c.value},null,8,TS),h("path",{d:"M78 56c4 10 2 22-4 26 2-12 1-20 4-26Z",fill:c.value},null,8,AS)],64)):u.value===4?(S(),I(Q,{key:4},[h("path",{d:"M26 44c6-14 42-14 48 0-6-4-14 2-24 2s-18-6-24-2Z",fill:c.value},null,8,RS),h("path",{d:"M50 20l6 10h-12l6-10Z",fill:c.value},null,8,PS)],64)):(S(),I("path",{key:5,d:"M25 48c0-16 11-26 25-26s25 10 25 26c-3-6-9-9-13-6-6-5-18-5-24 0-4-3-10 0-13 6Z",fill:c.value},null,8,NS)),b[1]||(b[1]=h("circle",{cx:"41",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),b[2]||(b[2]=h("circle",{cx:"59",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),b[3]||(b[3]=h("path",{d:"M42 62q8 7 16 0",stroke:"#2A2545","stroke-width":"3","stroke-linecap":"round",fill:"none"},null,-1))]))],6))}},MS={class:"flex flex-1 flex-col"},OS={class:"relative px-2 pt-1 text-center"},DS={class:"mt-6 flex items-end justify-center"},LS={class:"card mt-7 p-5"},FS={class:"grid grid-cols-3 gap-2 text-center"},$S={class:"mt-2 font-display text-sm font-semibold leading-tight text-ink"},US={class:"mt-0.5 text-xs leading-snug text-ink-soft"},BS={class:"mt-5 block"},HS={class:"mt-3 grid grid-cols-[1fr_auto] gap-2"},WS=["value"],VS={key:0,class:"mt-4 rounded-3xl border-2 border-tangerine/40 bg-tangerine/10 p-4"},jS={class:"flex items-center gap-2 font-display text-base font-bold text-ink"},zS={key:1,class:"mt-2 text-center text-xs text-ink-faint"},GS={class:"mt-6 px-1"},qS={class:"mt-3 grid grid-cols-2 gap-3"},KS=["aria-pressed","onClick"],YS={class:"grid h-9 w-9 place-items-center rounded-xl bg-white/25 text-white"},JS={key:0,class:"absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-white text-grass"},QS={class:"mt-3 font-display text-xl font-bold leading-tight"},XS={class:"mt-1 text-xs leading-snug text-white/85"},ZS={class:"mt-2 inline-block rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-bold"},eE={class:"-mx-4 mt-7"},tE={class:"overflow-hidden bg-ink-deep py-2.5"},nE={class:"flex w-max animate-ticker gap-5 whitespace-nowrap"},sE={class:"bg-ink-deep/90 py-2.5 text-center text-xs font-semibold text-white/45"},ah={__name:"HomeOnline",setup(t){const e=Sn(),n=["fan-a","fan-b","fan-c","fan-d","fan-e"],s=de(()=>{const l=Jo(lt.all.cards).slice(0,20).map(c=>c.n);return[...l,...l]}),i=de(()=>e.packCards.length),r=[{id:"stars",tone:"bg-tangerine",icon:"star"},{id:"deep",tone:"bg-sky",icon:"film"}],o=[{icon:"eye",tone:"bg-sky",t:"Everyone sees",d:"your secret card, except you"},{icon:"chat",tone:"bg-tangerine",t:"Ask yes/no",d:"questions to the room"},{icon:"star",tone:"bg-grass",t:"Guess fast",d:"fewer questions, more points"}],a=de(()=>e.myName.trim().length>=2);return(l,c)=>(S(),I("div",MS,[h("div",OS,[c[8]||(c[8]=$_('<div class="pointer-events-none absolute left-1/2 top-[-20vh] -z-10 h-[64vh] w-[64vh] -translate-x-1/2 rays animate-ray-spin" aria-hidden="true"></div><h1 class="font-display text-[3.5rem] font-bold leading-[0.85] text-white drop-shadow-[0_4px_0_rgba(74,43,166,0.55)]"> WHO<br>AM <span class="text-sunny">I?</span></h1><div class="mt-3 inline-block rounded-full bg-coral px-5 py-1.5 shadow-[0_4px_0_theme(colors.coral.deep)]"><span class="font-display text-sm font-semibold uppercase tracking-wide text-white"> Guess your own identity </span></div>',3)),h("div",DS,[(S(),I(Q,null,Ne(n,(u,d)=>h("div",{key:u,class:xe(["relative -mx-2 rounded-3xl bg-white p-1.5 shadow-float",d===2?"z-10 scale-[1.2] ring-4 ring-sunny animate-bob":"scale-90 opacity-90"])},[h("span",{class:xe(["absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg px-2 py-0.5 font-display text-xs font-bold shadow-[0_2px_0_rgba(0,0,0,0.18)]",d===2?"bg-coral text-white":"bg-sunny text-ink"])},"?",2),O(it,{seed:u,size:d===2?48:42},null,8,["seed","size"])],2)),64))])]),h("div",LS,[h("div",FS,[(S(),I(Q,null,Ne(o,u=>h("div",{key:u.t},[h("span",{class:xe(["mx-auto grid h-11 w-11 place-items-center rounded-2xl text-white shadow-inset",u.tone])},[O(oe,{name:u.icon,size:22},null,8,["name"])],2),h("p",$S,C(u.t),1),h("p",US,C(u.d),1)])),64))]),h("label",BS,[c[9]||(c[9]=h("span",{class:"font-display text-sm font-semibold text-ink-soft"},"Your name",-1)),Si(h("input",{"onUpdate:modelValue":c[0]||(c[0]=u=>m(e).myName=u),type:"text",maxlength:"14",autocomplete:"nickname",spellcheck:"false",placeholder:"What should we call you?",class:"mt-1.5 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"},null,512),[[Pi,m(e).myName]])]),O(Ie,{tone:"grass",size:"lg",block:"",class:"mt-4",disabled:!a.value||m(e).busy,onClick:c[1]||(c[1]=u=>m(e).host())},{default:ve(()=>[O(oe,{name:"play",size:22}),V(" "+C(m(e).busy?"Opening…":"Create a room"),1)]),_:1},8,["disabled"]),c[17]||(c[17]=h("div",{class:"mt-3 flex items-center gap-3"},[h("span",{class:"h-px flex-1 bg-surface-sink"}),h("span",{class:"font-display text-xs font-bold uppercase tracking-wide text-ink-faint"}," or join one "),h("span",{class:"h-px flex-1 bg-surface-sink"})],-1)),h("div",HS,[h("input",{value:m(e).joinCode,type:"text",inputmode:"latin",autocapitalize:"characters",autocomplete:"off",spellcheck:"false",maxlength:"6",placeholder:"ROOM CODE",class:"h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 text-center font-display text-xl font-bold uppercase tracking-[0.25em] text-ink placeholder:tracking-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onInput:c[2]||(c[2]=u=>m(e).joinCode=u.target.value.toUpperCase()),onKeyup:c[3]||(c[3]=Hr(u=>m(e).joinRoom(),["enter"]))},null,40,WS),O(Ie,{tone:"sky",size:"md",disabled:!a.value||m(e).joinCode.length<6||m(e).busy,onClick:c[4]||(c[4]=u=>m(e).joinRoom())},{default:ve(()=>[...c[10]||(c[10]=[V(" Join ",-1)])]),_:1},8,["disabled"])]),m(e).needsRules?(S(),I("div",VS,[h("h3",jS,[O(oe,{name:"help",size:18,class:"text-tangerine"}),c[11]||(c[11]=V(" Online play isn't switched on yet ",-1))]),c[13]||(c[13]=h("p",{class:"mt-1.5 text-sm leading-snug text-ink-soft"}," The database is refusing new rooms because the security rules for this game haven't been published. Everything else is ready and waiting. ",-1)),O(Ie,{tone:"tangerine",size:"md",block:"",class:"mt-3",onClick:c[5]||(c[5]=u=>m(e).playDemo())},{default:ve(()=>[...c[12]||(c[12]=[V(" Play the demo instead ",-1)])]),_:1}),c[14]||(c[14]=h("p",{class:"mt-2 text-center text-xs text-ink-faint"}," The demo fills the room with bots on this device. ",-1))])):ye("",!0),O(Ie,{tone:"lilac",size:"md",block:"",class:"mt-3",onClick:c[6]||(c[6]=u=>m(e).go("howto"))},{default:ve(()=>[O(oe,{name:"book",size:20}),c[15]||(c[15]=V(" How to play ",-1))]),_:1}),h("button",{type:"button",class:"mt-3 flex w-full items-center justify-center gap-2 rounded-2xl py-2 font-display text-sm font-bold text-ink-soft transition hover:text-violet-700",onClick:c[7]||(c[7]=u=>m(e).goLocal())},[O(oe,{name:"users",size:17}),c[16]||(c[16]=V(" No signal? Pass & play on one phone ",-1))]),a.value?ye("",!0):(S(),I("p",zS," Add your name first, then open or join a room. "))]),h("div",GS,[c[18]||(c[18]=h("div",{class:"flex items-baseline justify-between"},[h("h2",{class:"font-display text-lg font-bold text-white"},"Pick your packs"),h("span",{class:"text-xs font-semibold text-white/60"},"Tap to toggle")],-1)),h("div",qS,[(S(),I(Q,null,Ne(r,u=>h("button",{key:u.id,type:"button",class:xe(["relative rounded-3xl p-4 text-left text-white transition-transform active:scale-[0.97]",[u.tone,m(e).packs.includes(u.id)?"shadow-float":"opacity-55 saturate-50"]]),"aria-pressed":m(e).packs.includes(u.id),onClick:d=>m(e).togglePack(u.id)},[h("span",YS,[O(oe,{name:u.icon,size:19},null,8,["name"])]),m(e).packs.includes(u.id)?(S(),I("span",JS,[O(oe,{name:"check",size:15,stroke:3})])):ye("",!0),h("p",QS,C(m(lt)[u.id].name),1),h("p",XS,C(m(lt)[u.id].blurb),1),h("span",ZS,C(m(lt)[u.id].cards.length)+" actors ",1)],10,KS)),64))])]),h("div",eE,[h("div",tE,[h("div",nE,[(S(!0),I(Q,null,Ne(s.value,(u,d)=>(S(),I("span",{key:d,class:"font-display text-sm font-semibold text-white/70"},[V(C(u)+" ",1),O(oe,{name:"star",size:12,class:"inline text-sunny"})]))),128))])]),h("p",sE,C(i.value)+" actors in play · "+C(m(e).packs.length)+" pack"+C(m(e).packs.length>1?"s":"")+" on ",1)])]))}},iE={class:"flex flex-1 flex-col pt-2"},rE={class:"card mt-5 space-y-3 p-4"},oE={class:"font-display text-base font-bold text-ink"},aE={class:"mt-0.5 text-sm leading-snug text-ink-soft"},lE={class:"card mt-4 p-4"},cE={class:"mt-1 text-sm text-ink-soft"},uE={class:"mt-3 space-y-1.5 text-sm font-semibold"},dE={class:"flex justify-between border-b border-surface-sink pb-1.5"},hE={class:"text-coral"},fE={class:"flex justify-between border-b border-surface-sink pb-1.5"},pE={class:"text-coral"},mE={class:"flex justify-between border-b border-surface-sink pb-1.5"},gE={class:"text-coral"},_E={class:"flex justify-between pt-0.5"},yE={class:"text-grass"},vE={class:"mt-auto pb-4 pt-6 safe-b"},bE={__name:"HowToOnline",setup(t){const e=Sn(),n=[{n:"1",tone:"bg-sky",t:"Everyone gets a card",d:"An actor is dealt to each player. Every other phone shows yours. Yours never shows it to you."},{n:"2",tone:"bg-tangerine",t:"One move per turn",d:"Ask a yes/no question, make a guess, or pay to reveal one of your own films. One of the three — not two."},{n:"3",tone:"bg-bubblegum",t:"One person answers",d:"The player to your left answers, and it rotates. If a question cannot honestly be answered, they bounce it back and it costs you nothing."},{n:"4",tone:"bg-grass",t:"Race for the podium",d:"Solve it and you are out of the running order but still answer for everyone else. When the podium fills, the game ends."}];return(s,i)=>(S(),I("div",iE,[i[10]||(i[10]=h("h1",{class:"text-center font-display text-3xl font-bold text-white"},"How to play",-1)),h("div",rE,[(S(),I(Q,null,Ne(n,r=>h("div",{key:r.n,class:"flex gap-3"},[h("span",{class:xe(["grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold text-white shadow-inset",r.tone])},C(r.n),3),h("div",null,[h("h2",oE,C(r.t),1),h("p",aE,C(r.d),1)])])),64))]),h("div",lE,[i[7]||(i[7]=h("h2",{class:"font-display text-base font-bold text-ink"},"The maths",-1)),h("p",cE,[i[1]||(i[1]=V(" Every card starts worth ",-1)),h("strong",null,C(m(mt).BASE),1),i[2]||(i[2]=V(" points. You spend as you go. ",-1))]),h("ul",uE,[h("li",dE,[i[3]||(i[3]=h("span",{class:"text-ink-soft"},"Question answered",-1)),h("span",hE,"−"+C(m(mt).QUESTION),1)]),h("li",fE,[i[4]||(i[4]=h("span",{class:"text-ink-soft"},"Wrong guess",-1)),h("span",pE,"−"+C(m(mt).WRONG),1)]),h("li",mE,[i[5]||(i[5]=h("span",{class:"text-ink-soft"},"Film revealed",-1)),h("span",gE,"−"+C(m(mt).FILM),1)]),h("li",_E,[i[6]||(i[6]=h("span",{class:"text-ink-soft"},"Solve it, keep the rest",-1)),h("span",yE,"min "+C(m(mt).FLOOR),1)])]),i[8]||(i[8]=h("p",{class:"mt-3 text-sm text-ink-soft"}," 3 players race for 2 places. 4 or more race for 3. Ranked by points, so the last to finish can still win. ",-1))]),h("div",vE,[O(Ie,{tone:"grass",size:"lg",block:"",onClick:i[0]||(i[0]=r=>m(e).go("home"))},{default:ve(()=>[...i[9]||(i[9]=[V("Got it",-1)])]),_:1})])]))}},wE={class:"flex flex-1 flex-col pt-2"},xE={class:"card mt-5 p-5 text-center"},CE={class:"mt-1 font-display text-[3.2rem] font-bold leading-none tracking-[0.12em] text-violet-700"},SE={class:"card mt-4 p-5"},EE={class:"flex items-baseline justify-between"},kE={class:"font-display text-sm font-semibold text-ink-faint"},IE={class:"mt-4 space-y-2.5"},TE={class:"flex-1 truncate font-display text-base font-semibold text-ink"},AE={key:0,class:"text-ink-faint"},RE={key:0,class:"rounded-full bg-sunny px-2.5 py-0.5 font-display text-xs font-bold text-ink"},PE=["aria-label","disabled","onClick"],NE={key:0,class:"card mt-4 p-5"},ME={class:"mt-2 grid grid-cols-4 gap-2"},OE=["aria-pressed","onClick"],DE={class:"mt-2 grid grid-cols-4 gap-2"},LE=["aria-pressed","onClick"],FE={key:1,class:"card mt-4 p-4"},$E={class:"text-center text-sm font-semibold text-ink-soft"},UE={class:"mt-auto pb-4 pt-6 safe-b"},BE={key:1,class:"rounded-2xl bg-white/15 px-4 py-3 text-center text-sm font-semibold text-white"},HE={key:2,class:"mt-2 text-center text-sm font-semibold text-white/70"},WE={__name:"LobbyView",setup(t){const e=Sn(),n=as(!1),s=de(()=>{const u=e.order.map(f=>{var b;return{uid:f,name:((b=e.players[f])==null?void 0:b.name)??""}}),d=Math.max(0,Pr-u.length);return{taken:u,empty:d}}),i=de(()=>e.order.length>=Pr),r=de(()=>e.isHost),o=[2,3,4,6],a=[{v:30,l:"30s"},{v:45,l:"45s"},{v:60,l:"60s"},{v:0,l:"Off"}],l=de(()=>{var u;return((u=e.room)==null?void 0:u.settings)??e.settings});async function c(){try{await navigator.clipboard.writeText(e.code),n.value=!0,setTimeout(()=>n.value=!1,1800)}catch{}}return(u,d)=>(S(),I("div",wE,[d[11]||(d[11]=h("h1",{class:"text-center font-display text-3xl font-bold text-white"},"Room open",-1)),d[12]||(d[12]=h("p",{class:"mt-1 text-center text-sm font-semibold text-white/70"}," Share the code. Everyone joins from their own phone. ",-1)),h("div",xE,[d[2]||(d[2]=h("p",{class:"font-display text-sm font-semibold uppercase tracking-wide text-ink-faint"}," Room code ",-1)),h("p",CE,C(m(e).code),1),O(Ie,{tone:"lilac",size:"sm",class:"mt-3",onClick:c},{default:ve(()=>[O(oe,{name:n.value?"check":"copy",size:17},null,8,["name"]),V(" "+C(n.value?"Copied":"Copy code"),1)]),_:1})]),h("div",SE,[h("div",EE,[d[3]||(d[3]=h("h2",{class:"font-display text-lg font-bold text-ink"},"In the room",-1)),h("span",kE,C(m(e).order.length)+" / "+C(m(qy)),1)]),h("ul",IE,[(S(!0),I(Q,null,Ne(s.value.taken,(f,b)=>{var y;return S(),I("li",{key:f.uid,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5 animate-pop-in"},[O(it,{seed:f.uid,size:40},null,8,["seed"]),h("span",TE,[V(C(f.name),1),f.uid===m(e).me?(S(),I("span",AE," (you)")):ye("",!0)]),f.uid===(((y=m(e).room)==null?void 0:y.hostId)??m(e).me)?(S(),I("span",RE,"HOST")):r.value?(S(),I("button",{key:1,type:"button",class:"grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white disabled:opacity-40","aria-label":`Remove ${f.name}`,disabled:m(e).busy,onClick:_=>m(e).kick(f.uid)},[O(oe,{name:"close",size:16,stroke:2.6})],8,PE)):ye("",!0)])}),128)),(S(!0),I(Q,null,Ne(s.value.empty,f=>(S(),I("li",{key:`empty-${f}`,class:"flex items-center gap-3 rounded-2xl border-2 border-dashed border-surface-sink px-3 py-2.5"},[...d[4]||(d[4]=[h("span",{class:"grid h-10 w-10 place-items-center rounded-full bg-surface text-ink-faint"},"?",-1),h("span",{class:"text-sm font-semibold text-ink-faint"},"Waiting for a player…",-1)])]))),128))])]),r.value?(S(),I("div",NE,[d[5]||(d[5]=h("h2",{class:"font-display text-lg font-bold text-ink"},"Match settings",-1)),d[6]||(d[6]=h("p",{class:"mt-0.5 text-xs font-semibold text-ink-faint"}," Only you can change these. ",-1)),d[7]||(d[7]=h("h3",{class:"mt-4 font-display text-sm font-bold text-ink-soft"},[V(" Rounds "),h("span",{class:"font-body font-semibold text-ink-faint"},"— one pass of the table each")],-1)),h("div",ME,[(S(),I(Q,null,Ne(o,f=>h("button",{key:f,type:"button",class:xe(["h-11 rounded-2xl font-display text-lg font-bold transition",l.value.rounds===f?"bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]":"bg-surface text-ink-soft"]),"aria-pressed":l.value.rounds===f,onClick:b=>m(e).setRounds(f)},C(f),11,OE)),64))]),d[8]||(d[8]=h("h3",{class:"mt-4 font-display text-sm font-bold text-ink-soft"},[V(" Turn timer "),h("span",{class:"font-body font-semibold text-ink-faint"},"— to ask or guess")],-1)),h("div",DE,[(S(),I(Q,null,Ne(a,f=>h("button",{key:f.v,type:"button",class:xe(["h-11 rounded-2xl font-display text-base font-bold transition",l.value.turnSeconds===f.v?"bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]":"bg-surface text-ink-soft"]),"aria-pressed":l.value.turnSeconds===f.v,onClick:b=>m(e).setTurnSeconds(f.v)},C(f.l),11,LE)),64))]),d[9]||(d[9]=h("p",{class:"mt-2 text-xs leading-snug text-ink-faint"}," Run out of time and your turn simply passes — it costs you nothing. ",-1))])):(S(),I("div",FE,[h("p",$E,C(l.value.rounds)+" rounds · "+C(l.value.turnSeconds?`${l.value.turnSeconds}s a turn`:"no turn timer"),1)])),h("div",UE,[r.value?(S(),Vs(Ie,{key:0,tone:"grass",size:"lg",block:"",disabled:!i.value||m(e).busy,onClick:d[0]||(d[0]=f=>m(e).startGame())},{default:ve(()=>[...d[10]||(d[10]=[V(" Deal the cards ",-1)])]),_:1},8,["disabled"])):(S(),I("p",BE," Waiting for the host to deal… ")),r.value&&!i.value?(S(),I("p",HE,C(m(Pr)-m(e).order.length)+" more to go — you need at least "+C(m(Pr))+". ",1)):ye("",!0),h("button",{type:"button",class:"mt-3 w-full text-center text-sm font-semibold text-white/55 underline-offset-4 hover:underline",onClick:d[1]||(d[1]=f=>m(e).leave())},C(r.value?"Close the room":"Leave"),1)])]))}},VE={class:"card p-4"},jE=["aria-expanded"],zE={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},GE={class:"flex items-center gap-2"},qE={class:"text-xs font-semibold text-ink-faint"},KE={key:0,class:"mt-3 space-y-1.5"},YE={class:"min-w-0 flex-1 truncate font-display text-sm font-semibold text-ink"},JE={key:0,class:"text-xs font-bold text-tangerine"},QE={key:1,class:"text-xs font-bold text-grass"},XE=["title"],ZE={key:1,class:"flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"},ek={__name:"CardsOnTable",setup(t){const e=Sn(),n=as(!0);return(s,i)=>(S(),I("div",VE,[h("button",{type:"button",class:"flex w-full items-center justify-between gap-2","aria-expanded":n.value,onClick:i[0]||(i[0]=r=>n.value=!n.value)},[h("h3",zE,[O(oe,{name:"cards",size:20,class:"text-violet-600"}),i[1]||(i[1]=V(" Cards on the table ",-1))]),h("span",GE,[h("span",qE,C(n.value?"Hide":"Show"),1),O(oe,{name:"chevron",size:18,class:xe(["text-ink-faint transition-transform duration-200",n.value?"rotate-180":""])},null,8,["class"])])],8,jE),i[3]||(i[3]=h("p",{class:"mt-1 text-xs font-semibold text-ink-faint"}," Who is holding which actor. Yours is the one you cannot see. ",-1)),n.value?(S(),I("ul",KE,[(S(!0),I(Q,null,Ne(m(e).order,r=>{var o,a,l,c,u,d,f;return S(),I("li",{key:r,class:xe(["flex items-center gap-2.5 rounded-2xl px-2.5 py-2",[r===m(e).activeUid?"bg-sunny/25":"bg-surface",(l=(a=(o=m(e).room)==null?void 0:o.progress)==null?void 0:a[r])!=null&&l.solved?"opacity-60":""]])},[O(it,{seed:r,size:32,ring:r===m(e).activeUid?"turn":""},null,8,["seed","ring"]),h("span",YE,[V(C(r===m(e).me?"You":(c=m(e).players[r])==null?void 0:c.name)+" ",1),r===m(e).activeUid?(S(),I("span",JE,"· on turn")):(f=(d=(u=m(e).room)==null?void 0:u.progress)==null?void 0:d[r])!=null&&f.solved?(S(),I("span",QE,"· solved")):ye("",!0)]),m(e).secretOf(r)?(S(),I("span",{key:0,class:"shrink-0 truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white",title:m(e).secretOf(r).actor},C(m(e).secretOf(r).actor),9,XE)):(S(),I("span",ZE,[O(oe,{name:"eye-off",size:15}),i[2]||(i[2]=V(" hidden",-1))]))],2)}),128))])):ye("",!0)]))}},tk={class:"flex flex-1 flex-col pb-24"},nk={class:"-mx-4 overflow-x-auto px-4 no-bar"},sk={class:"flex w-max gap-3 pb-1"},ik={class:"relative"},rk={key:0,class:"absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-sunny px-1.5 py-px font-display text-[0.6rem] font-bold text-ink"},ok={key:1,class:"absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-grass px-1.5 py-px font-display text-[0.6rem] font-bold text-white"},ak={class:"mt-1 w-full truncate text-center font-display text-xs font-semibold text-white"},lk={class:"font-display text-xs font-bold text-sunny"},ck={class:"card mt-4 p-4"},uk={class:"flex items-center justify-between gap-2"},dk={class:"flex items-center gap-2"},hk={class:"pill bg-surface-sink text-violet-700"},fk={key:0,class:"mt-3 rounded-2xl bg-surface px-3 py-2.5 text-sm font-semibold text-ink-soft"},pk={class:"mt-3 grid grid-cols-2 gap-2.5"},mk={class:"grid h-8 w-8 place-items-center rounded-xl bg-white/25"},gk={class:"grid h-8 w-8 place-items-center rounded-xl bg-white/25"},_k=["disabled"],yk={class:"mt-1 text-center text-xs font-semibold text-ink-faint"},vk={class:"flex items-center gap-3"},bk={class:"min-w-0"},wk={class:"truncate font-display text-xl font-bold text-ink"},xk={class:"text-sm font-semibold text-ink-soft"},Ck={class:"mt-3 flex items-center justify-between gap-2 rounded-2xl bg-surface px-3 py-2.5"},Sk={class:"truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},Ek={class:"mt-2 text-xs font-semibold text-ink-faint"},kk={key:0},Ik={key:0,class:"card mt-3 p-4"},Tk={class:"mt-2 flex flex-wrap gap-2"},Ak={class:"flex items-baseline justify-between"},Rk={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},Pk={class:"text-xs font-semibold text-ink-faint"},Nk={key:0,class:"mt-3 divide-y divide-surface-sink"},Mk={class:"min-w-0 flex-1"},Ok={class:"text-xs font-bold text-violet-600"},Dk={class:"font-semibold text-ink-faint"},Lk={key:0,class:"font-display text-base font-semibold text-ink"},Fk={key:1,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink"},$k={key:2,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink"},Uk={key:3,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink-faint"},Bk={key:1,class:"mt-6 text-center text-sm font-semibold text-ink-faint"},Hk={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},Wk={class:"mt-3 space-y-2"},Vk={class:"min-w-0 flex-1"},jk={class:"truncate font-display text-base font-semibold text-ink"},zk={class:"text-xs font-semibold text-ink-faint"},Gk={key:0,class:"shrink-0 rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},qk={key:1,class:"flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"},Kk=["aria-label","disabled","onClick"],Yk={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},Jk={key:0,class:"font-display text-xs font-bold text-violet-600"},Qk={class:"break-words text-sm font-semibold leading-snug"},Xk={key:0,class:"py-6 text-center text-sm font-semibold text-ink-faint"},Zk={class:"mt-3 grid grid-cols-[1fr_auto] gap-2"},eI={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},tI={class:"mt-3 space-y-2"},nI={class:"w-5 font-display text-lg font-bold text-ink-faint"},sI={class:"min-w-0 flex-1 truncate font-display text-base font-semibold text-ink"},iI={key:0,class:"text-xs font-bold text-grass"},rI={class:"font-display text-xl font-bold text-violet-700"},oI={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-ink-deep p-4 pb-6 shadow-float safe-b"},aI={class:"flex items-start gap-3"},lI={class:"min-w-0 flex-1"},cI={class:"text-xs font-bold text-sunny"},uI={class:"mt-0.5 font-display text-lg font-bold leading-snug text-white"},dI={class:"mt-3 flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2.5"},hI={class:"shrink-0 text-xs font-bold uppercase tracking-wide text-white/55"},fI={class:"min-w-0 flex-1 truncate font-display text-xl font-bold text-sunny"},pI={class:"mt-4 grid grid-cols-2 gap-3"},mI={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"},gI={class:"mt-1 text-sm text-ink-soft"},_I={class:"mt-3 grid grid-cols-[1fr_auto] gap-2.5"},yI={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"},vI={class:"mt-1 text-sm text-ink-soft"},bI={class:"mt-3 grid grid-cols-[1fr_auto] gap-2.5"},wI={class:"fixed inset-x-0 bottom-0 z-30 border-t border-surface-sink bg-white/95 backdrop-blur safe-b"},xI={class:"mx-auto flex max-w-[30rem] items-stretch justify-around px-2 pt-2"},CI=["onClick"],SI={class:"relative"},EI={key:0,class:"absolute -right-2 -top-1 grid h-4 min-w-[1rem] place-items-center rounded-full bg-coral px-1 font-display text-[0.6rem] font-bold text-white"},kI={class:"font-display text-xs font-semibold"},II={__name:"GameView",setup(t){const e=Sn(),n=as(""),s=as(""),i=[{id:"players",icon:"users",label:"Players"},{id:"history",icon:"clock",label:"History"},{id:"chat",icon:"chat",label:"Chat"},{id:"board",icon:"trophy",label:"Board"}],r=as(null),o=as(null);Ds(()=>e.tab,async()=>{var y;await Qr(),(y=o.value)==null||y.scrollIntoView({behavior:"smooth",block:"start"})}),Ds(()=>[e.chat.length,e.tab],async()=>{var y;e.tab==="chat"&&(await Qr(),(y=r.value)==null||y.scrollTo({top:r.value.scrollHeight,behavior:"smooth"}))});function a(){e.sendChat()}const l=de(()=>{var y;return((y=e.players[e.activeUid])==null?void 0:y.name)??""}),c=de(()=>{var y;return e.pending?((y=e.players[e.pending.askerUid])==null?void 0:y.name)??"":""}),u=de(()=>[...e.history].reverse());function d(y){if(!y)return"just now";const _=Math.max(0,Math.round((Date.now()-y)/1e3));return _<60?`${_}s ago`:`${Math.round(_/60)}m ago`}function f(){const y=n.value.trim();y&&(e.ask(y),n.value="")}function b(){const y=s.value.trim();y&&(e.guess(y),s.value="")}return(y,_)=>{var x,N;return S(),I("div",tk,[h("div",nk,[h("div",sk,[(S(!0),I(Q,null,Ne(m(e).order,w=>{var L,j,K,q,ee,T,D;return S(),I("div",{key:w,class:"flex w-[72px] flex-col items-center gap-1"},[h("div",ik,[O(it,{seed:w,size:54,ring:(j=(L=m(e).room.progress)==null?void 0:L[w])!=null&&j.solved?"done":w===m(e).activeUid?"turn":""},null,8,["seed","ring"]),w===m(e).activeUid?(S(),I("span",rk,"TURN")):(q=(K=m(e).room.progress)==null?void 0:K[w])!=null&&q.solved?(S(),I("span",ok,"DONE")):ye("",!0)]),h("p",ak,C(w===m(e).me?"You":(ee=m(e).players[w])==null?void 0:ee.name),1),h("p",lk,[O(oe,{name:"star",size:12,class:"inline"}),V(" "+C(((D=(T=m(e).room.progress)==null?void 0:T[w])==null?void 0:D.score)??0),1)])])}),128))])]),h("div",ck,[m(e).isMyTurn?(S(),I(Q,{key:0},[h("div",uk,[_[13]||(_[13]=h("h2",{class:"font-display text-2xl font-bold text-coral"},"Your turn!",-1)),h("div",dk,[m(e).secondsLeft!==null?(S(),I("span",{key:0,class:xe(["pill",m(e).secondsLeft<=10?"bg-coral text-white":"bg-surface-sink text-violet-700"])},[O(oe,{name:"clock",size:14}),V(" "+C(m(e).secondsLeft)+"s ",1)],2)):ye("",!0),h("span",hk,[O(oe,{name:"star",size:14}),V(" "+C(m(e).myWorth),1)])])]),m(e).pending?(S(),I("p",fk," Waiting on "+C((x=m(e).players[m(e).pending.answererUid])==null?void 0:x.name)+" to answer “"+C(m(e).pending.question)+"”… ",1)):(S(),I(Q,{key:1},[h("div",pk,[h("button",{type:"button",class:"rounded-2xl bg-sky p-3 text-left text-white shadow-[0_5px_0_theme(colors.sky.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.sky.deep)]",onClick:_[0]||(_[0]=w=>m(e).composing=!0)},[h("span",mk,[O(oe,{name:"help",size:18})]),_[14]||(_[14]=h("p",{class:"mt-2 font-display text-base font-bold leading-tight"},"Ask question",-1)),_[15]||(_[15]=h("p",{class:"mt-0.5 text-xs leading-snug text-white/85"},"Costs 1 point",-1))]),h("button",{type:"button",class:"rounded-2xl bg-tangerine p-3 text-left text-white shadow-[0_5px_0_theme(colors.tangerine.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.tangerine.deep)]",onClick:_[1]||(_[1]=w=>m(e).guessing=!0)},[h("span",gk,[O(oe,{name:"bulb",size:18})]),_[16]||(_[16]=h("p",{class:"mt-2 font-display text-base font-bold leading-tight"},"Make a guess",-1)),_[17]||(_[17]=h("p",{class:"mt-0.5 text-xs leading-snug text-white/85"},"Wrong costs 2",-1))])]),h("button",{type:"button",class:"mt-2.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-surface py-2.5 font-display text-sm font-bold text-violet-700 disabled:opacity-40",disabled:m(e).filmsLeft<=0,onClick:_[2]||(_[2]=w=>m(e).showFilm())},[O(oe,{name:"film",size:17}),_[18]||(_[18]=V(" Reveal one of my films · costs 3 ",-1))],8,_k),h("button",{type:"button",class:"mt-2 w-full rounded-2xl py-2 font-display text-sm font-bold text-ink-faint transition hover:text-coral",onClick:_[3]||(_[3]=w=>m(e).skipTurn())}," Stuck? Skip my turn — costs nothing "),h("p",yk," Round "+C(m(e).roundNo)+" of "+C(m(e).roundsTotal)+" · "+C(m(e).placesLeft)+" more can still finish ",1)],64))],64)):(S(),I(Q,{key:1},[h("div",vk,[O(it,{seed:m(e).activeUid??"x",size:42,ring:"turn"},null,8,["seed"]),h("div",bk,[h("h2",wk,C(l.value)+"'s turn ",1),h("p",xk,C(m(e).pending?"Question on the table":"Thinking…"),1)])]),h("div",Ck,[_[19]||(_[19]=h("span",{class:"text-sm font-semibold text-ink-soft"},"They are holding",-1)),h("span",Sk,C(((N=m(e).secretOf(m(e).activeUid))==null?void 0:N.actor)??"—"),1)]),m(e).isHost&&m(e).canSkip?(S(),I("button",{key:0,type:"button",class:"mt-2 w-full rounded-2xl bg-surface py-2 font-display text-sm font-bold text-ink-soft transition hover:text-coral",onClick:_[4]||(_[4]=w=>m(e).skipTurn())}," Move it along — skip "+C(l.value)+"'s turn ",1)):ye("",!0),h("p",Ek,[V(" Round "+C(m(e).roundNo)+" of "+C(m(e).roundsTotal)+" · "+C(m(e).placesLeft)+" more can still finish ",1),m(e).secondsLeft!==null?(S(),I("span",kk," · "+C(m(e).secondsLeft)+"s left",1)):ye("",!0)])],64))]),O(ek,{class:"mt-3"}),m(e).myFilms.length?(S(),I("div",Ik,[_[20]||(_[20]=h("h3",{class:"font-display text-sm font-bold uppercase tracking-wide text-ink-faint"}," Films you paid for ",-1)),h("div",Tk,[(S(!0),I(Q,null,Ne(m(e).myFilms,w=>(S(),I("span",{key:w,class:"rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-semibold text-white"},C(w),1))),128))])])):ye("",!0),h("div",{ref_key:"pane",ref:o,class:"card mt-3 flex-1 scroll-mt-4 p-4"},[m(e).tab==="history"?(S(),I(Q,{key:0},[h("div",Ak,[h("h3",Rk,[O(oe,{name:"clock",size:20,class:"text-violet-600"}),_[21]||(_[21]=V(" Question history ",-1))]),h("span",Pk,C(m(e).history.length)+" entr"+C(m(e).history.length===1?"y":"ies"),1)]),u.value.length?(S(),I("ul",Nk,[(S(!0),I(Q,null,Ne(u.value,(w,L)=>(S(),I("li",{key:L,class:"flex items-start gap-3 py-2.5"},[O(it,{seed:w.uid,size:36},null,8,["seed"]),h("div",Mk,[h("p",Ok,[V(C(w.uid===m(e).me?"You":w.name)+" ",1),h("span",Dk,"· "+C(d(w.at)),1)]),w.type==="ask"?(S(),I("p",Lk,C(w.question),1)):w.type==="film"?(S(),I("p",Fk,[O(oe,{name:"film",size:16,class:"text-violet-600"}),V(" Revealed "+C(w.film),1)])):w.type==="guess"?(S(),I("p",$k,[O(oe,{name:"bulb",size:16,class:"text-tangerine"}),V(" Guessed “"+C(w.guess)+"” ",1)])):(S(),I("p",Uk,[O(oe,{name:"clock",size:16}),_[22]||(_[22]=V(" Ran out of time ",-1))]))]),w.type==="ask"?(S(),I("span",{key:0,class:xe(["shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white",w.answer==="yes"?"bg-grass":"bg-coral"])},[O(oe,{name:w.answer==="yes"?"check":"close",size:13,stroke:3},null,8,["name"]),V(" "+C(w.answer==="yes"?"YES":"NO"),1)],2)):w.type==="guess"?(S(),I("span",{key:1,class:xe(["shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white",w.correct?"bg-grass":"bg-coral"])},[O(oe,{name:w.correct?"check":"close",size:13,stroke:3},null,8,["name"]),V(" "+C(w.correct?"GOT IT":"NOPE"),1)],2)):ye("",!0)]))),128))])):(S(),I("p",Bk," Nothing asked yet. The first question is the hardest. "))],64)):m(e).tab==="players"?(S(),I(Q,{key:1},[h("h3",Hk,[O(oe,{name:"users",size:20,class:"text-violet-600"}),_[23]||(_[23]=V(" Players ",-1))]),h("ul",Wk,[(S(!0),I(Q,null,Ne(m(e).order,w=>{var L,j,K,q,ee,T,D,z,re,H,_e;return S(),I("li",{key:w,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"},[O(it,{seed:w,size:40},null,8,["seed"]),h("div",Vk,[h("p",jk,C(w===m(e).me?"You":(L=m(e).players[w])==null?void 0:L.name),1),h("p",zk,C(((K=(j=m(e).room.progress)==null?void 0:j[w])==null?void 0:K.turns)??0)+" turn"+C((((ee=(q=m(e).room.progress)==null?void 0:q[w])==null?void 0:ee.turns)??0)===1?"":"s")+" · "+C(((D=(T=m(e).room.progress)==null?void 0:T[w])==null?void 0:D.questions)??0)+" question"+C((((re=(z=m(e).room.progress)==null?void 0:z[w])==null?void 0:re.questions)??0)===1?"":"s"),1)]),w!==m(e).me?(S(),I("span",Gk,C((H=m(e).secretOf(w))==null?void 0:H.actor),1)):(S(),I("span",qk,[O(oe,{name:"eye-off",size:15}),_[24]||(_[24]=V(" hidden",-1))])),m(e).isHost&&w!==m(e).me?(S(),I("button",{key:2,type:"button",class:"grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white","aria-label":`Remove ${(_e=m(e).players[w])==null?void 0:_e.name}`,disabled:m(e).busy,onClick:He=>m(e).kick(w)},[O(oe,{name:"close",size:15,stroke:2.6})],8,Kk)):ye("",!0)])}),128))])],64)):m(e).tab==="chat"?(S(),I(Q,{key:2},[h("h3",Yk,[O(oe,{name:"chat",size:20,class:"text-violet-600"}),_[25]||(_[25]=V(" Chat ",-1))]),h("div",{ref_key:"chatBox",ref:r,class:"mt-3 max-h-[42vh] space-y-2 overflow-y-auto no-bar"},[(S(!0),I(Q,null,Ne(m(e).chat,(w,L)=>(S(),I("div",{key:L,class:xe(["flex items-end gap-2",w.uid===m(e).me?"flex-row-reverse":""])},[O(it,{seed:w.uid,size:28},null,8,["seed"]),h("div",{class:xe(["max-w-[72%] rounded-2xl px-3 py-2",w.uid===m(e).me?"rounded-br-md bg-violet-600 text-white":"rounded-bl-md bg-surface text-ink"])},[w.uid!==m(e).me?(S(),I("p",Jk,C(w.name),1)):ye("",!0),h("p",Qk,C(w.text),1)],2)],2))),128)),m(e).chat.length?ye("",!0):(S(),I("p",Xk," Nothing said yet. Talk amongst yourselves. "))],512),h("div",Zk,[Si(h("input",{"onUpdate:modelValue":_[5]||(_[5]=w=>m(e).chatDraft=w),type:"text",maxlength:"200",placeholder:"Say something…",class:"h-11 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-sm font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:Hr(a,["enter"])},null,544),[[Pi,m(e).chatDraft]]),O(Ie,{tone:"violet",size:"sm",disabled:!m(e).chatDraft.trim(),onClick:a},{default:ve(()=>[..._[26]||(_[26]=[V(" Send ",-1)])]),_:1},8,["disabled"])])],64)):(S(),I(Q,{key:3},[h("h3",eI,[O(oe,{name:"trophy",size:20,class:"text-sunny"}),_[27]||(_[27]=V(" Leaderboard ",-1))]),h("ol",tI,[(S(!0),I(Q,null,Ne(m(e).standings,(w,L)=>(S(),I("li",{key:w.uid,class:xe(["flex items-center gap-3 rounded-2xl px-3 py-2.5",L===0?"bg-sunny/25":"bg-surface"])},[h("span",nI,C(L+1),1),O(it,{seed:w.uid,size:36},null,8,["seed"]),h("span",sI,C(w.uid===m(e).me?"You":w.name),1),w.solved?(S(),I("span",iI,"SOLVED")):ye("",!0),h("span",rI,C(w.score),1)],2))),128))])],64))],512),O(Ri,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:ve(()=>{var w;return[m(e).iAnswer?(S(),I("div",oI,[_[31]||(_[31]=h("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/25"},null,-1)),h("div",aI,[O(it,{seed:m(e).pending.askerUid,size:44},null,8,["seed"]),h("div",lI,[h("p",cI,C(c.value)+" is asking about their identity ",1),h("p",uI," “"+C(m(e).pending.question)+"” ",1)]),_[28]||(_[28]=h("span",{class:"shrink-0 rounded-lg bg-sunny px-2 py-1 text-center font-display text-xs font-bold leading-tight text-ink"},[V(" YOU"),h("br"),V("ANSWER ")],-1))]),h("div",dI,[h("span",hI,C(c.value)+" is ",1),h("span",fI,C(((w=m(e).secretOf(m(e).pending.askerUid))==null?void 0:w.actor)??"—"),1)]),h("div",pI,[O(Ie,{tone:"grass",size:"lg",onClick:_[6]||(_[6]=L=>m(e).answer("yes"))},{default:ve(()=>[O(oe,{name:"check",size:22,stroke:3}),_[29]||(_[29]=V(" Yes ",-1))]),_:1}),O(Ie,{tone:"coral",size:"lg",onClick:_[7]||(_[7]=L=>m(e).answer("no"))},{default:ve(()=>[O(oe,{name:"close",size:22,stroke:3}),_[30]||(_[30]=V(" No ",-1))]),_:1})]),h("button",{type:"button",class:"mt-3 w-full text-center text-sm font-semibold text-white/50 underline-offset-4 hover:underline",onClick:_[8]||(_[8]=L=>m(e).skipAnswer())}," Can't answer that yes or no — ask again ")])):ye("",!0)]}),_:1}),O(Ri,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:ve(()=>{var w;return[m(e).composing?(S(),I("div",mI,[_[36]||(_[36]=h("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink"},null,-1)),_[37]||(_[37]=h("h3",{class:"font-display text-xl font-bold text-ink"},"Ask the room",-1)),h("p",gI,[_[32]||(_[32]=V(" It has to be answerable with yes or no. ",-1)),h("strong",null,C((w=m(e).players[m(e).answererUid])==null?void 0:w.name),1),_[33]||(_[33]=V(" will answer. ",-1))]),Si(h("input",{"onUpdate:modelValue":_[9]||(_[9]=L=>n.value=L),type:"text",maxlength:"140",placeholder:"Am I still acting?",class:"mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:Hr(f,["enter"])},null,544),[[Pi,n.value]]),h("div",_I,[O(Ie,{tone:"sky",size:"md",disabled:!n.value.trim(),onClick:f},{default:ve(()=>[..._[34]||(_[34]=[V(" Ask it ",-1)])]),_:1},8,["disabled"]),O(Ie,{tone:"lilac",size:"md",onClick:_[10]||(_[10]=L=>m(e).composing=!1)},{default:ve(()=>[..._[35]||(_[35]=[V("Cancel",-1)])]),_:1})])])):ye("",!0)]}),_:1}),O(Ri,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:ve(()=>[m(e).guessing?(S(),I("div",yI,[_[40]||(_[40]=h("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink"},null,-1)),_[41]||(_[41]=h("h3",{class:"font-display text-xl font-bold text-ink"},"Who are you?",-1)),h("p",vI," Right and you bank "+C(m(e).myWorth)+" points. Wrong costs 2 and the turn. ",1),Si(h("input",{"onUpdate:modelValue":_[11]||(_[11]=w=>s.value=w),type:"text",maxlength:"60",placeholder:"Name the actor",class:"mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:Hr(b,["enter"])},null,544),[[Pi,s.value]]),h("div",bI,[O(Ie,{tone:"tangerine",size:"md",disabled:!s.value.trim(),onClick:b},{default:ve(()=>[..._[38]||(_[38]=[V(" That's me ",-1)])]),_:1},8,["disabled"]),O(Ie,{tone:"lilac",size:"md",onClick:_[12]||(_[12]=w=>m(e).guessing=!1)},{default:ve(()=>[..._[39]||(_[39]=[V("Cancel",-1)])]),_:1})])])):ye("",!0)]),_:1}),h("nav",wI,[h("div",xI,[(S(),I(Q,null,Ne(i,w=>h("button",{key:w.id,type:"button",class:xe(["flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 transition",m(e).tab===w.id?"bg-surface text-violet-700":"text-ink-faint"]),onClick:L=>m(e).openTab(w.id)},[h("span",SI,[O(oe,{name:w.icon,size:21},null,8,["name"]),w.id==="chat"&&m(e).unreadChat?(S(),I("span",EI,C(m(e).unreadChat>9?"9+":m(e).unreadChat),1)):ye("",!0)]),h("span",kI,C(w.label),1)],10,CI)),64))])])])}}};var Kc={};(function t(e,n,s,i){var r=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),o=typeof Path2D=="function"&&typeof DOMMatrix=="function",a=function(){if(!e.OffscreenCanvas)return!1;try{var k=new OffscreenCanvas(1,1),v=k.getContext("2d");v.fillRect(0,0,1,1);var G=k.transferToImageBitmap();v.createPattern(G,"no-repeat")}catch{return!1}return!0}();function l(){}function c(k){var v=n.exports.Promise,G=v!==void 0?v:e.Promise;return typeof G=="function"?new G(k):(k(l,l),null)}var u=function(k,v){return{transform:function(G){if(k)return G;if(v.has(G))return v.get(G);var ie=new OffscreenCanvas(G.width,G.height),le=ie.getContext("2d");return le.drawImage(G,0,0),v.set(G,ie),ie},clear:function(){v.clear()}}}(a,new Map),d=function(){var k=Math.floor(16.666666666666668),v,G,ie={},le=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(v=function(he){var ce=Math.random();return ie[ce]=requestAnimationFrame(function Z(fe){le===fe||le+k-1<fe?(le=fe,delete ie[ce],he()):ie[ce]=requestAnimationFrame(Z)}),ce},G=function(he){ie[he]&&cancelAnimationFrame(ie[he])}):(v=function(he){return setTimeout(he,k)},G=function(he){return clearTimeout(he)}),{frame:v,cancel:G}}(),f=function(){var k,v,G={};function ie(le){function he(ce,Z){le.postMessage({options:ce||{},callback:Z})}le.init=function(Z){var fe=Z.transferControlToOffscreen();le.postMessage({canvas:fe},[fe])},le.fire=function(Z,fe,Ee){if(v)return he(Z,null),v;var je=Math.random().toString(36).slice(2);return v=c(function(p){function g(E){E.data.callback===je&&(delete G[je],le.removeEventListener("message",g),v=null,u.clear(),Ee(),p())}le.addEventListener("message",g),he(Z,je),G[je]=g.bind(null,{data:{callback:je}})}),v},le.reset=function(){le.postMessage({reset:!0});for(var Z in G)G[Z](),delete G[Z]}}return function(){if(k)return k;if(!s&&r){var le=["var CONFETTI, SIZE = {}, module = {};","("+t.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{k=new Worker(URL.createObjectURL(new Blob([le])))}catch(he){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",he),null}ie(k)}return k}}(),b={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function y(k,v){return v?v(k):k}function _(k){return k!=null}function x(k,v,G){return y(k&&_(k[v])?k[v]:b[v],G)}function N(k){return k<0?0:Math.floor(k)}function w(k,v){return Math.floor(Math.random()*(v-k))+k}function L(k){return parseInt(k,16)}function j(k){return k.map(K)}function K(k){var v=String(k).replace(/[^0-9a-f]/gi,"");return v.length<6&&(v=v[0]+v[0]+v[1]+v[1]+v[2]+v[2]),{r:L(v.substring(0,2)),g:L(v.substring(2,4)),b:L(v.substring(4,6))}}function q(k){var v=x(k,"origin",Object);return v.x=x(v,"x",Number),v.y=x(v,"y",Number),v}function ee(k){k.width=document.documentElement.clientWidth,k.height=document.documentElement.clientHeight}function T(k){var v=k.getBoundingClientRect();k.width=v.width,k.height=v.height}function D(k){var v=document.createElement("canvas");return v.style.position="fixed",v.style.top="0px",v.style.left="0px",v.style.pointerEvents="none",v.style.zIndex=k,v}function z(k,v,G,ie,le,he,ce,Z,fe){k.save(),k.translate(v,G),k.rotate(he),k.scale(ie,le),k.arc(0,0,1,ce,Z,fe),k.restore()}function re(k){var v=k.angle*(Math.PI/180),G=k.spread*(Math.PI/180);return{x:k.x,y:k.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:k.startVelocity*.5+Math.random()*k.startVelocity,angle2D:-v+(.5*G-Math.random()*G),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:k.color,shape:k.shape,tick:0,totalTicks:k.ticks,decay:k.decay,drift:k.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:k.gravity*3,ovalScalar:.6,scalar:k.scalar,flat:k.flat}}function H(k,v){v.x+=Math.cos(v.angle2D)*v.velocity+v.drift,v.y+=Math.sin(v.angle2D)*v.velocity+v.gravity,v.velocity*=v.decay,v.flat?(v.wobble=0,v.wobbleX=v.x+10*v.scalar,v.wobbleY=v.y+10*v.scalar,v.tiltSin=0,v.tiltCos=0,v.random=1):(v.wobble+=v.wobbleSpeed,v.wobbleX=v.x+10*v.scalar*Math.cos(v.wobble),v.wobbleY=v.y+10*v.scalar*Math.sin(v.wobble),v.tiltAngle+=.1,v.tiltSin=Math.sin(v.tiltAngle),v.tiltCos=Math.cos(v.tiltAngle),v.random=Math.random()+2);var G=v.tick++/v.totalTicks,ie=v.x+v.random*v.tiltCos,le=v.y+v.random*v.tiltSin,he=v.wobbleX+v.random*v.tiltCos,ce=v.wobbleY+v.random*v.tiltSin;if(k.fillStyle="rgba("+v.color.r+", "+v.color.g+", "+v.color.b+", "+(1-G)+")",k.beginPath(),o&&v.shape.type==="path"&&typeof v.shape.path=="string"&&Array.isArray(v.shape.matrix))k.fill(ue(v.shape.path,v.shape.matrix,v.x,v.y,Math.abs(he-ie)*.1,Math.abs(ce-le)*.1,Math.PI/10*v.wobble));else if(v.shape.type==="bitmap"){var Z=Math.PI/10*v.wobble,fe=Math.abs(he-ie)*.1,Ee=Math.abs(ce-le)*.1,je=v.shape.bitmap.width*v.scalar,p=v.shape.bitmap.height*v.scalar,g=new DOMMatrix([Math.cos(Z)*fe,Math.sin(Z)*fe,-Math.sin(Z)*Ee,Math.cos(Z)*Ee,v.x,v.y]);g.multiplySelf(new DOMMatrix(v.shape.matrix));var E=k.createPattern(u.transform(v.shape.bitmap),"no-repeat");E.setTransform(g),k.globalAlpha=1-G,k.fillStyle=E,k.fillRect(v.x-je/2,v.y-p/2,je,p),k.globalAlpha=1}else if(v.shape==="circle")k.ellipse?k.ellipse(v.x,v.y,Math.abs(he-ie)*v.ovalScalar,Math.abs(ce-le)*v.ovalScalar,Math.PI/10*v.wobble,0,2*Math.PI):z(k,v.x,v.y,Math.abs(he-ie)*v.ovalScalar,Math.abs(ce-le)*v.ovalScalar,Math.PI/10*v.wobble,0,2*Math.PI);else if(v.shape==="star")for(var A=Math.PI/2*3,R=4*v.scalar,M=8*v.scalar,F=v.x,$=v.y,U=5,P=Math.PI/U;U--;)F=v.x+Math.cos(A)*M,$=v.y+Math.sin(A)*M,k.lineTo(F,$),A+=P,F=v.x+Math.cos(A)*R,$=v.y+Math.sin(A)*R,k.lineTo(F,$),A+=P;else k.moveTo(Math.floor(v.x),Math.floor(v.y)),k.lineTo(Math.floor(v.wobbleX),Math.floor(le)),k.lineTo(Math.floor(he),Math.floor(ce)),k.lineTo(Math.floor(ie),Math.floor(v.wobbleY));return k.closePath(),k.fill(),v.tick<v.totalTicks}function _e(k,v,G,ie,le){var he=v.slice(),ce=k.getContext("2d"),Z,fe,Ee=c(function(je){function p(){Z=fe=null,ce.clearRect(0,0,ie.width,ie.height),u.clear(),le(),je()}function g(){s&&!(ie.width===i.width&&ie.height===i.height)&&(ie.width=k.width=i.width,ie.height=k.height=i.height),!ie.width&&!ie.height&&(G(k),ie.width=k.width,ie.height=k.height),ce.clearRect(0,0,ie.width,ie.height),he=he.filter(function(E){return H(ce,E)}),he.length?Z=d.frame(g):p()}Z=d.frame(g),fe=p});return{addFettis:function(je){return he=he.concat(je),Ee},canvas:k,promise:Ee,reset:function(){Z&&d.cancel(Z),fe&&fe()}}}function He(k,v){var G=!k,ie=!!x(v||{},"resize"),le=!1,he=x(v,"disableForReducedMotion",Boolean),ce=r&&!!x(v||{},"useWorker"),Z=ce?f():null,fe=G?ee:T,Ee=k&&Z?!!k.__confetti_initialized:!1,je=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,p;function g(A,R,M){for(var F=x(A,"particleCount",N),$=x(A,"angle",Number),U=x(A,"spread",Number),P=x(A,"startVelocity",Number),Y=x(A,"decay",Number),W=x(A,"gravity",Number),J=x(A,"drift",Number),ne=x(A,"colors",j),be=x(A,"ticks",Number),Ae=x(A,"shapes"),Re=x(A,"scalar"),Ke=!!x(A,"flat"),Je=q(A),bt=F,wt=[],Ot=k.width*Je.x,Sr=k.height*Je.y;bt--;)wt.push(re({x:Ot,y:Sr,angle:$,spread:U,startVelocity:P,color:ne[bt%ne.length],shape:Ae[w(0,Ae.length)],ticks:be,decay:Y,gravity:W,drift:J,scalar:Re,flat:Ke}));return p?p.addFettis(wt):(p=_e(k,wt,fe,R,M),p.promise)}function E(A){var R=he||x(A,"disableForReducedMotion",Boolean),M=x(A,"zIndex",Number);if(R&&je)return c(function(P){P()});G&&p?k=p.canvas:G&&!k&&(k=D(M),document.body.appendChild(k)),ie&&!Ee&&fe(k);var F={width:k.width,height:k.height};Z&&!Ee&&Z.init(k),Ee=!0,Z&&(k.__confetti_initialized=!0);function $(){if(Z){var P={getBoundingClientRect:function(){if(!G)return k.getBoundingClientRect()}};fe(P),Z.postMessage({resize:{width:P.width,height:P.height}});return}F.width=F.height=null}function U(){p=null,ie&&(le=!1,e.removeEventListener("resize",$)),G&&k&&(document.body.contains(k)&&document.body.removeChild(k),k=null,Ee=!1)}return ie&&!le&&(le=!0,e.addEventListener("resize",$,!1)),Z?Z.fire(A,F,U):g(A,F,U)}return E.reset=function(){Z&&Z.reset(),p&&p.reset()},E}var dt;function Ce(){return dt||(dt=He(null,{useWorker:!0,resize:!0})),dt}function ue(k,v,G,ie,le,he,ce){var Z=new Path2D(k),fe=new Path2D;fe.addPath(Z,new DOMMatrix(v));var Ee=new Path2D;return Ee.addPath(fe,new DOMMatrix([Math.cos(ce)*le,Math.sin(ce)*le,-Math.sin(ce)*he,Math.cos(ce)*he,G,ie])),Ee}function Te(k){if(!o)throw new Error("path confetti are not supported in this browser");var v,G;typeof k=="string"?v=k:(v=k.path,G=k.matrix);var ie=new Path2D(v),le=document.createElement("canvas"),he=le.getContext("2d");if(!G){for(var ce=1e3,Z=ce,fe=ce,Ee=0,je=0,p,g,E=0;E<ce;E+=2)for(var A=0;A<ce;A+=2)he.isPointInPath(ie,E,A,"nonzero")&&(Z=Math.min(Z,E),fe=Math.min(fe,A),Ee=Math.max(Ee,E),je=Math.max(je,A));p=Ee-Z,g=je-fe;var R=10,M=Math.min(R/p,R/g);G=[M,0,0,M,-Math.round(p/2+Z)*M,-Math.round(g/2+fe)*M]}return{type:"path",path:v,matrix:G}}function on(k){var v,G=1,ie="#000000",le='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof k=="string"?v=k:(v=k.text,G="scalar"in k?k.scalar:G,le="fontFamily"in k?k.fontFamily:le,ie="color"in k?k.color:ie);var he=10*G,ce=""+he+"px "+le,Z=new OffscreenCanvas(he,he),fe=Z.getContext("2d");fe.font=ce;var Ee=fe.measureText(v),je=Math.ceil(Ee.actualBoundingBoxRight+Ee.actualBoundingBoxLeft),p=Math.ceil(Ee.actualBoundingBoxAscent+Ee.actualBoundingBoxDescent),g=2,E=Ee.actualBoundingBoxLeft+g,A=Ee.actualBoundingBoxAscent+g;je+=g+g,p+=g+g,Z=new OffscreenCanvas(je,p),fe=Z.getContext("2d"),fe.font=ce,fe.fillStyle=ie,fe.fillText(v,E,A);var R=1/G;return{type:"bitmap",bitmap:Z.transferToImageBitmap(),matrix:[R,0,0,R,-je*R/2,-p*R/2]}}n.exports=function(){return Ce().apply(this,arguments)},n.exports.reset=function(){Ce().reset()},n.exports.create=He,n.exports.shapeFromPath=Te,n.exports.shapeFromText=on})(function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}}(),Kc,!1);const zm=Kc.exports;Kc.exports.create;const TI={class:"flex flex-1 flex-col pt-2"},AI={key:0,class:"mt-1 text-center text-sm font-semibold text-white/75"},RI={class:"card mt-5 p-4"},PI={class:"space-y-2.5"},NI={class:"min-w-0 flex-1"},MI={class:"truncate font-display text-lg font-bold text-ink"},OI={class:"text-xs font-semibold text-ink-faint"},DI={class:"font-display text-3xl font-bold text-violet-700"},LI={key:1,class:"card mt-4 p-4"},FI={class:"mt-3 space-y-2"},$I={class:"flex-1 truncate font-display text-sm font-semibold text-ink"},UI={class:"rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},BI={class:"mt-auto pb-4 pt-6 safe-b"},HI={__name:"GameOverView",setup(t){const e=Sn(),n=de(()=>e.podium[0]??null),s=de(()=>e.order.filter(r=>{var o,a;return!((a=(o=e.room.progress)==null?void 0:o[r])!=null&&a.solved)}).map(r=>{var o,a;return{uid:r,name:((o=e.players[r])==null?void 0:o.name)??"",actor:(a=e.secretOf(r))==null?void 0:a.actor}})),i=["text-sunny","text-ink-faint","text-tangerine"];return cr(()=>{var o;if((o=window.matchMedia)!=null&&o.call(window,"(prefers-reduced-motion: reduce)").matches)return;const r=a=>zm({particleCount:80,spread:75,origin:{x:a,y:.4},colors:["#FFC93C","#2BC24A","#FF4D8D","#4A7DFF","#FFFFFF"],disableForReducedMotion:!0});r(.2),setTimeout(()=>r(.8),180)}),(r,o)=>(S(),I("div",TI,[o[5]||(o[5]=h("h1",{class:"text-center font-display text-4xl font-bold text-white drop-shadow-[0_3px_0_rgba(74,43,166,0.5)]"}," That's the game! ",-1)),n.value?(S(),I("p",AI,C(n.value.uid===m(e).me?"You":n.value.name)+" took it with "+C(n.value.score)+" points. ",1)):ye("",!0),h("div",RI,[h("ol",PI,[(S(!0),I(Q,null,Ne(m(e).podium,(a,l)=>(S(),I("li",{key:a.uid,class:xe(["flex items-center gap-3 rounded-3xl px-3 py-3 animate-pop-in",l===0?"bg-sunny/30":"bg-surface"]),style:Cs({animationDelay:`${l*90}ms`})},[O(oe,{name:"medal",size:30,class:xe(i[l]??"text-ink-faint")},null,8,["class"]),O(it,{seed:a.uid,size:46,ring:"done"},null,8,["seed"]),h("div",NI,[h("p",MI,C(a.uid===m(e).me?"You":a.name),1),h("p",OI,C(a.turns)+" turn"+C(a.turns===1?"":"s")+" · "+C(a.questions)+" question"+C(a.questions===1?"":"s"),1)]),h("span",DI,C(a.score),1)],6))),128))])]),s.value.length?(S(),I("div",LI,[o[2]||(o[2]=h("h2",{class:"font-display text-base font-bold text-ink"},"And you were…",-1)),h("ul",FI,[(S(!0),I(Q,null,Ne(s.value,a=>(S(),I("li",{key:a.uid,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"},[O(it,{seed:a.uid,size:36},null,8,["seed"]),h("span",$I,C(a.uid===m(e).me?"You":a.name),1),h("span",UI,C(a.actor??"—"),1)]))),128))])])):ye("",!0),h("div",BI,[O(Ie,{tone:"grass",size:"lg",block:"",onClick:o[0]||(o[0]=a=>m(e).host())},{default:ve(()=>[...o[3]||(o[3]=[V("Open a new room",-1)])]),_:1}),O(Ie,{tone:"lilac",size:"md",block:"",class:"mt-2.5",onClick:o[1]||(o[1]=a=>m(e).leave())},{default:ve(()=>[...o[4]||(o[4]=[V(" Back to the start ",-1)])]),_:1})])]))}},WI={class:"flex flex-1 flex-col pt-1"},VI={class:"card mt-5 p-5"},jI={class:"flex items-baseline justify-between"},zI={class:"font-display text-sm font-semibold text-ink-faint"},GI={class:"mt-3 space-y-2"},qI=["onUpdate:modelValue","placeholder"],KI=["disabled","aria-label","onClick"],YI={class:"mt-4"},JI={class:"space-y-2"},QI=["aria-pressed","onClick"],XI={key:0,class:"absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-white text-grass"},ZI={class:"font-display text-xl font-bold leading-tight"},eT={class:"mt-1 pr-8 text-xs leading-snug text-white/85"},tT={class:"mt-2 inline-block rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-bold"},nT={class:"card mt-4 p-5"},sT={class:"mt-2 grid grid-cols-3 gap-2"},iT=["aria-pressed","onClick"],rT={class:"mt-2 grid grid-cols-4 gap-2"},oT=["aria-pressed","onClick"],aT={key:0,class:"mt-4 rounded-2xl bg-coral px-4 py-3 text-center font-display text-sm font-bold text-white",role:"status"},lT={class:"mt-auto pb-4 pt-6 safe-b"},cT={class:"mt-2.5 grid grid-cols-2 gap-2.5"},lh={__name:"SetupLocal",setup(t){const e=ci(),n=Sn(),s=[{v:60,l:"60s"},{v:90,l:"90s"},{v:120,l:"2m"},{v:0,l:"Off"}],i=["bg-tangerine","bg-sky","bg-violet-600"],r=de(()=>e.validNames.length),o=de(()=>{const a=e.validNames.map(l=>l.toLowerCase());if(new Set(a).size!==a.length)return"Two players share a name — make them different.";if(r.value<Mi){const l=Mi-r.value;return`Add ${l} more player${l===1?"":"s"}.`}return""});return(a,l)=>(S(),I("div",WI,[l[13]||(l[13]=h("h1",{class:"text-center font-display text-3xl font-bold text-white"},"Pass & play",-1)),l[14]||(l[14]=h("p",{class:"mt-1 text-center text-sm font-semibold text-white/75"}," One phone, passed around the room. ",-1)),h("div",VI,[h("div",jI,[l[4]||(l[4]=h("h2",{class:"font-display text-lg font-bold text-ink"},"Who's playing?",-1)),h("span",zI,C(r.value)+" / "+C(m(Oi)),1)]),h("div",GI,[(S(!0),I(Q,null,Ne(m(e).names,(c,u)=>(S(),I("div",{key:u,class:"flex items-center gap-2"},[O(it,{seed:`local-${u}`,size:38},null,8,["seed"]),Si(h("input",{"onUpdate:modelValue":d=>m(e).names[u]=d,type:"text",maxlength:"14",autocomplete:"off",autocapitalize:"words",spellcheck:"false",placeholder:`Player ${u+1}`,class:"h-11 w-full rounded-2xl border-2 border-surface-sink bg-surface px-3 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"},null,8,qI),[[Pi,m(e).names[u]]]),h("button",{type:"button",class:"grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white disabled:opacity-30",disabled:m(e).names.length<=m(Mi),"aria-label":`Remove player ${u+1}`,onClick:d=>m(e).removePlayer(u)},[O(oe,{name:"close",size:15,stroke:2.6})],8,KI)]))),128))]),m(e).names.length<m(Oi)?(S(),Vs(Ie,{key:0,tone:"lilac",size:"sm",block:"",class:"mt-3",onClick:l[0]||(l[0]=c=>m(e).addPlayer())},{default:ve(()=>[...l[5]||(l[5]=[V(" + Add player ",-1)])]),_:1})):ye("",!0)]),h("div",YI,[l[6]||(l[6]=h("h2",{class:"mb-2 font-display text-lg font-bold text-white"},"Pick a deck",-1)),h("div",JI,[(S(!0),I(Q,null,Ne(m(Fy),(c,u)=>(S(),I("button",{key:c.id,type:"button",class:xe(["relative block w-full rounded-3xl p-4 text-left text-white transition-transform active:scale-[0.98]",[i[u],m(e).deckId===c.id?"shadow-float":"opacity-55 saturate-50"]]),"aria-pressed":m(e).deckId===c.id,onClick:d=>m(e).deckId=c.id},[m(e).deckId===c.id?(S(),I("span",XI,[O(oe,{name:"check",size:15,stroke:3})])):ye("",!0),h("p",ZI,C(c.name),1),h("p",eT,C(c.blurb),1),h("span",tT,C(c.cards.length)+" actors ",1)],10,QI))),128))])]),h("div",nT,[l[7]||(l[7]=h("h2",{class:"font-display text-lg font-bold text-ink"},"Match settings",-1)),l[8]||(l[8]=h("h3",{class:"mt-3 font-display text-sm font-bold text-ink-soft"},[V(" Rounds "),h("span",{class:"font-body font-semibold text-ink-faint"},"— turns each")],-1)),h("div",sT,[(S(),I(Q,null,Ne([1,2,3],c=>h("button",{key:c,type:"button",class:xe(["h-11 rounded-2xl font-display text-lg font-bold transition",m(e).rounds===c?"bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]":"bg-surface text-ink-soft"]),"aria-pressed":m(e).rounds===c,onClick:u=>m(e).rounds=c},C(c),11,iT)),64))]),l[9]||(l[9]=h("h3",{class:"mt-4 font-display text-sm font-bold text-ink-soft"},"Turn timer",-1)),h("div",rT,[(S(),I(Q,null,Ne(s,c=>h("button",{key:c.v,type:"button",class:xe(["h-11 rounded-2xl font-display text-base font-bold transition",m(e).timerSeconds===c.v?"bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]":"bg-surface text-ink-soft"]),"aria-pressed":m(e).timerSeconds===c.v,onClick:u=>m(e).timerSeconds=c.v},C(c.l),11,oT)),64))])]),o.value?(S(),I("p",aT,C(o.value),1)):ye("",!0),h("div",lT,[O(Ie,{tone:"grass",size:"lg",block:"",disabled:!m(e).canStart,onClick:l[1]||(l[1]=c=>m(e).startGame())},{default:ve(()=>[...l[10]||(l[10]=[V(" Deal the cards ",-1)])]),_:1},8,["disabled"]),h("div",cT,[O(Ie,{tone:"lilac",size:"sm",onClick:l[2]||(l[2]=c=>m(e).go("howto"))},{default:ve(()=>[...l[11]||(l[11]=[V("How to play",-1)])]),_:1}),O(Ie,{tone:"lilac",size:"sm",onClick:l[3]||(l[3]=c=>m(n).backToOnline())},{default:ve(()=>[...l[12]||(l[12]=[V("Back",-1)])]),_:1})])])]))}},uT={class:"flex flex-1 flex-col pt-1"},dT={class:"card mt-5 space-y-3 p-4"},hT={class:"font-display text-base font-bold text-ink"},fT={class:"mt-0.5 text-sm leading-snug text-ink-soft"},pT={class:"card mt-4 p-4"},mT={class:"mt-1 text-sm text-ink-soft"},gT={class:"mt-3 space-y-1.5 text-sm font-semibold"},_T={class:"flex justify-between border-b border-surface-sink pb-1.5"},yT={class:"text-coral"},vT={class:"flex justify-between border-b border-surface-sink pb-1.5"},bT={class:"text-coral"},wT={class:"flex justify-between border-b border-surface-sink pb-1.5"},xT={class:"text-coral"},CT={class:"flex justify-between pt-0.5"},ST={class:"text-grass"},ET={class:"mt-auto pb-4 pt-6 safe-b"},kT={__name:"HowToLocal",setup(t){const e=ci(),n=[{n:"1",tone:"bg-sky",t:"Hold it facing out",d:"On your turn, hold the phone up like a headband. The room reads your actor. You never see it."},{n:"2",tone:"bg-tangerine",t:"Ask yes-or-no questions",d:'"Am I a hero?" "Was I in Baahubali?" The room answers aloud, then taps Yes, No or Sort of.'},{n:"3",tone:"bg-bubblegum",t:"Say the name out loud",d:"The room taps Got it or Wrong. Guessing costs more than asking, so only guess when you mean it."},{n:"4",tone:"bg-grass",t:"Pass it on",d:"Scores go up, the phone goes round. Highest total when the rounds are done wins."}];return(s,i)=>(S(),I("div",uT,[i[10]||(i[10]=h("h1",{class:"text-center font-display text-3xl font-bold text-white"},"How to play",-1)),i[11]||(i[11]=h("p",{class:"mt-1 text-center text-sm font-semibold text-white/75"}," One phone, 3–8 people, no internet needed. ",-1)),h("div",dT,[(S(),I(Q,null,Ne(n,r=>h("div",{key:r.n,class:"flex gap-3"},[h("span",{class:xe(["grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold text-white shadow-inset",r.tone])},C(r.n),3),h("div",null,[h("h2",hT,C(r.t),1),h("p",fT,C(r.d),1)])])),64))]),h("div",pT,[i[7]||(i[7]=h("h2",{class:"font-display text-base font-bold text-ink"},"The maths",-1)),h("p",mT,[i[1]||(i[1]=V(" Every card starts worth ",-1)),h("strong",null,C(m(mt).BASE),1),i[2]||(i[2]=V(" points. ",-1))]),h("ul",gT,[h("li",_T,[i[3]||(i[3]=h("span",{class:"text-ink-soft"},"Question answered",-1)),h("span",yT,"−"+C(m(mt).QUESTION),1)]),h("li",vT,[i[4]||(i[4]=h("span",{class:"text-ink-soft"},"Wrong guess",-1)),h("span",bT,"−"+C(m(mt).WRONG),1)]),h("li",wT,[i[5]||(i[5]=h("span",{class:"text-ink-soft"},"Film revealed",-1)),h("span",xT,"−"+C(m(mt).FILM),1)]),h("li",CT,[i[6]||(i[6]=h("span",{class:"text-ink-soft"},"Solve it, keep the rest",-1)),h("span",ST,"min "+C(m(mt).FLOOR),1)])]),i[8]||(i[8]=h("p",{class:"mt-3 text-sm text-ink-soft"}," Run out of time or give up and you score nothing. ",-1))]),h("div",ET,[O(Ie,{tone:"grass",size:"lg",block:"",onClick:i[0]||(i[0]=r=>m(e).go("setup"))},{default:ve(()=>[...i[9]||(i[9]=[V("Got it",-1)])]),_:1})])]))}},IT={class:"mb-1.5 font-display text-xs font-bold uppercase tracking-wide text-white/60"},TT={key:0},AT={key:0,class:"flex flex-wrap gap-1.5"},RT=["title"],PT={key:1,class:"text-sm font-semibold text-white/55"},NT={__name:"AnswerTrail",props:{answers:{type:Array,required:!0}},setup(t){const e={yes:{text:"Y",cls:"bg-grass text-white"},no:{text:"N",cls:"bg-coral text-white"},maybe:{text:"?",cls:"bg-white text-ink"}};return(n,s)=>(S(),I("div",null,[h("p",IT,[V(" Answers so far — "+C(t.answers.length)+" question",1),t.answers.length!==1?(S(),I("span",TT,"s")):ye("",!0)]),t.answers.length?(S(),I("div",AT,[(S(!0),I(Q,null,Ne(t.answers,(i,r)=>(S(),I("span",{key:r,class:xe(["grid h-8 w-8 place-items-center rounded-xl font-display text-base font-bold shadow-[0_3px_0_rgba(0,0,0,0.18)] animate-pop-in",e[i].cls]),style:Cs({animationDelay:`${Math.min(r,12)*20}ms`}),title:`Question ${r+1}: ${i}`},C(e[i].text),15,RT))),128))])):(S(),I("p",PT,"No questions yet. Start asking."))]))}},MT={key:0,class:"flex flex-1 flex-col justify-center pb-6"},OT={class:"card p-6 text-center"},DT={class:"mt-3 font-display text-sm font-bold uppercase tracking-wide text-violet-600"},LT={class:"mt-1 font-display text-4xl font-bold leading-tight text-ink"},FT={key:1,class:"flex flex-1 flex-col items-center justify-center pb-6 text-center"},$T={class:"font-display text-sm font-bold uppercase tracking-wide text-white/70"},UT={class:"mt-2 max-w-[20rem] text-sm font-semibold text-white/80"},BT={key:2,class:"flex flex-1 flex-col pb-2"},HT={class:"flex items-center justify-between gap-2"},WT={class:"flex items-center gap-2"},VT={class:"font-display text-lg font-bold leading-tight text-white"},jT={class:"flex flex-1 flex-col justify-center"},zT={class:"card mt-4 px-4 py-9 text-center"},GT={key:0,class:"mt-3 space-y-1.5"},qT={class:"mt-4"},KT={class:"space-y-2.5 pb-1 safe-b"},YT={class:"flex items-center justify-between"},JT={class:"pill bg-white/20 text-white"},QT={class:"grid grid-cols-3 gap-2"},XT={class:"grid grid-cols-[1.3fr_1fr] gap-2"},ZT={class:"flex items-center justify-between pt-1 font-display text-xs font-bold text-white/60"},eA=["disabled"],tA=["disabled"],nA={__name:"TurnLocal",setup(t){const e=ci(),n=de(()=>{var a;return((a=e.currentPlayer)==null?void 0:a.name)??""}),s=de(()=>{var a;return`local-${((a=e.slot)==null?void 0:a.player)??0}`}),i=de(()=>{var l;const a=((l=e.turn.card)==null?void 0:l.n.length)??0;return a>22?"text-[1.9rem] leading-[1.1]":a>15?"text-[2.4rem] leading-[1.05]":"text-[3rem] leading-none"}),r=de(()=>{const a=Math.max(0,e.turn.remaining);return`${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}`});function o(){Ye.tap(),e.turn.status="passing"}return(a,l)=>{var c;return m(e).turn.status==="handoff"?(S(),I("div",MT,[h("div",OT,[O(it,{seed:s.value,size:76,class:"mx-auto animate-bob"},null,8,["seed"]),h("p",DT," Round "+C(m(e).currentRound)+" of "+C(m(e).rounds),1),h("h1",LT,C(n.value)+", you're up ",1),l[11]||(l[11]=h("p",{class:"mt-3 text-sm leading-relaxed text-ink-soft"},[V(" Hold the phone "),h("strong",{class:"text-ink"},"facing away from you"),V(" — up at your forehead, screen towards everyone else. Then let someone else tap. ")],-1)),O(Ie,{tone:"grass",size:"lg",block:"",class:"mt-5",onClick:o},{default:ve(()=>[...l[10]||(l[10]=[V(" I'm holding it up ",-1)])]),_:1})])])):m(e).turn.status==="passing"?(S(),I("div",FT,[h("p",$T,C(n.value)+" is holding the phone up ",1),l[12]||(l[12]=h("h1",{class:"mt-2 font-display text-4xl font-bold text-white"},"Everyone else",-1)),h("p",UT," Tap to show "+C(n.value)+"'s actor to the room. Don't read it out loud. ",1),h("button",{type:"button",class:"mt-9 grid h-44 w-44 place-items-center rounded-full bg-coral font-display text-2xl font-bold uppercase tracking-wide text-white shadow-[0_8px_0_theme(colors.coral.deep)] transition active:translate-y-[5px] active:shadow-[0_3px_0_theme(colors.coral.deep)]",onClick:l[0]||(l[0]=u=>m(e).reveal())}," Reveal "),h("button",{type:"button",class:"mt-8 font-display text-sm font-semibold text-white/60 underline-offset-4 hover:underline",onClick:l[1]||(l[1]=u=>m(e).turn.status="handoff")}," Back ")])):(S(),I("div",BT,[h("div",HT,[h("div",WT,[O(it,{seed:s.value,size:36,ring:"turn"},null,8,["seed"]),h("div",null,[l[13]||(l[13]=h("p",{class:"font-display text-xs font-bold uppercase tracking-wide text-white/60"}," Secret actor of ",-1)),h("p",VT,C(n.value),1)])]),m(e).timerSeconds?(S(),I("span",{key:0,class:xe(["pill",m(e).turn.remaining<=10?"bg-coral text-white":"bg-white/20 text-white"])},[O(oe,{name:"clock",size:14}),V(" "+C(r.value),1)],2)):ye("",!0)]),h("div",jT,[h("div",zT,[l[14]||(l[14]=h("p",{class:"font-display text-xs font-bold uppercase tracking-wide text-ink-faint"}," You are ",-1)),h("h2",{class:xe(["mt-2 font-display font-bold text-ink",i.value])},C((c=m(e).turn.card)==null?void 0:c.n),3)]),m(e).revealedFilms.length?(S(),I("div",GT,[l[15]||(l[15]=h("p",{class:"font-display text-xs font-bold uppercase tracking-wide text-white/60"}," You acted in ",-1)),(S(!0),I(Q,null,Ne(m(e).revealedFilms,(u,d)=>(S(),I("p",{key:d,class:"rounded-2xl bg-white/15 px-3 py-2 font-display text-lg font-bold text-white animate-pop-in"},C(u),1))),128))])):ye("",!0),h("div",qT,[O(NT,{answers:m(e).turn.answers},null,8,["answers"])])]),h("div",KT,[h("div",YT,[l[16]||(l[16]=h("span",{class:"font-display text-xs font-bold uppercase tracking-wide text-white/60"}," Room answers ",-1)),h("span",JT,[O(oe,{name:"star",size:13}),V(" worth "+C(m(e).livePoints),1)])]),h("div",QT,[O(Ie,{tone:"grass",size:"sm",onClick:l[2]||(l[2]=u=>m(e).answer("yes"))},{default:ve(()=>[...l[17]||(l[17]=[V("Yes",-1)])]),_:1}),O(Ie,{tone:"coral",size:"sm",onClick:l[3]||(l[3]=u=>m(e).answer("no"))},{default:ve(()=>[...l[18]||(l[18]=[V("No",-1)])]),_:1}),O(Ie,{tone:"white",size:"sm",onClick:l[4]||(l[4]=u=>m(e).answer("maybe"))},{default:ve(()=>[...l[19]||(l[19]=[V("Sort of",-1)])]),_:1})]),h("div",XT,[O(Ie,{tone:"sunny",size:"md",onClick:l[5]||(l[5]=u=>m(e).solve())},{default:ve(()=>[O(oe,{name:"check",size:19,stroke:3}),l[20]||(l[20]=V(" Got it ",-1))]),_:1}),O(Ie,{tone:"violet",size:"md",onClick:l[6]||(l[6]=u=>m(e).wrongGuess())},{default:ve(()=>[O(oe,{name:"close",size:19,stroke:3}),l[21]||(l[21]=V(" Wrong ",-1))]),_:1})]),h("div",ZT,[h("button",{type:"button",class:"transition hover:text-white disabled:opacity-40",disabled:m(e).filmsLeft<=0,onClick:l[7]||(l[7]=u=>m(e).revealFilm())}," Show a film ("+C(m(e).filmsLeft)+") −3 ",9,eA),h("button",{type:"button",class:"transition hover:text-white disabled:opacity-40",disabled:!m(e).turn.answers.length,onClick:l[8]||(l[8]=u=>m(e).undoAnswer())}," Undo ",8,tA),h("button",{type:"button",class:"transition hover:text-coral",onClick:l[9]||(l[9]=u=>m(e).giveUp())}," Give up ")])])]))}}},sA={class:"flex flex-1 flex-col pt-1"},iA={class:"card p-5 text-center"},rA={class:"mt-0.5 text-sm font-semibold text-ink-faint"},oA={class:"mt-4 rounded-3xl bg-surface px-4 py-4"},aA={class:"mt-1 font-display text-2xl font-bold leading-tight text-ink"},lA={class:"mt-3 flex items-center justify-between rounded-3xl bg-violet-600 px-4 py-3"},cA={class:"font-display text-3xl font-bold text-white"},uA={key:0,class:"mt-3 space-y-1 text-left"},dA={class:"text-coral"},hA={key:1,class:"mt-3 text-sm font-semibold text-grass"},fA={class:"space-y-2"},pA={class:"w-4 font-display text-base font-bold text-white/50"},mA={class:"min-w-0 flex-1 truncate font-display text-base font-semibold text-white"},gA={class:"font-display text-xs font-semibold text-white/60"},_A={class:"font-display text-xl font-bold text-sunny"},yA={class:"mt-auto pb-4 pt-6 safe-b"},vA={__name:"BetweenLocal",setup(t){const e=ci(),n=de(()=>e.turn),s=de(()=>{var a;return((a=e.currentPlayer)==null?void 0:a.name)??""}),i=de(()=>{var l;const a=e.schedule[e.cursor+1];return a?(l=e.players[a.player])==null?void 0:l.name:null}),r=de(()=>n.value.solved?{head:"Got it!",tone:"text-grass",icon:"check"}:n.value.timedOut?{head:"Time up.",tone:"text-coral",icon:"clock"}:{head:"Gave up.",tone:"text-coral",icon:"close"}),o=de(()=>[{l:"Questions asked",v:n.value.answers.length,each:1},{l:"Wrong guesses",v:n.value.wrongGuesses,each:2},{l:"Films shown",v:n.value.filmsShown,each:3}].filter(a=>a.v>0));return(a,l)=>{var c;return S(),I("div",sA,[h("div",iA,[h("span",{class:xe(["mx-auto grid h-12 w-12 place-items-center rounded-2xl text-white shadow-inset",n.value.solved?"bg-grass":"bg-coral"])},[O(oe,{name:r.value.icon,size:24,stroke:3},null,8,["name"])],2),h("h1",{class:xe(["mt-3 font-display text-3xl font-bold",r.value.tone])},C(r.value.head),3),h("p",rA,C(s.value)+"'s turn",1),h("div",oA,[l[1]||(l[1]=h("p",{class:"font-display text-xs font-bold uppercase tracking-wide text-ink-faint"}," The actor was ",-1)),h("p",aA,C((c=n.value.card)==null?void 0:c.n),1)]),h("div",lA,[l[2]||(l[2]=h("span",{class:"font-display text-sm font-bold uppercase tracking-wide text-white/80"}," Points this turn ",-1)),h("span",cA,"+"+C(n.value.points),1)]),o.value.length?(S(),I("ul",uA,[(S(!0),I(Q,null,Ne(o.value,u=>(S(),I("li",{key:u.l,class:"flex justify-between text-sm font-semibold text-ink-soft"},[h("span",null,C(u.l)+" × "+C(u.v),1),h("span",dA,"−"+C(u.v*u.each),1)]))),128))])):n.value.solved?(S(),I("p",hA," Straight to it without spending a thing. Showing off. ")):ye("",!0)]),l[3]||(l[3]=h("h2",{class:"mb-2 mt-5 font-display text-lg font-bold text-white"},"Scores so far",-1)),h("ol",fA,[(S(!0),I(Q,null,Ne(m(e).leaderboard,(u,d)=>(S(),I("li",{key:u.name,class:xe(["flex items-center gap-3 rounded-3xl px-3 py-2.5",u.name===s.value?"bg-sunny/30":"bg-white/12"])},[h("span",pA,C(d+1),1),O(it,{seed:`local-${u.seat}`,size:34},null,8,["seed"]),h("span",mA,C(u.name),1),h("span",gA,C(u.solved)+"/"+C(u.turns),1),h("span",_A,C(u.score),1)],2))),128))]),h("div",yA,[O(Ie,{tone:"grass",size:"lg",block:"",onClick:l[0]||(l[0]=u=>m(e).nextTurn())},{default:ve(()=>[V(C(m(e).isFinalTurn?"See who won":`Pass to ${i.value}`),1)]),_:1})])])}}},bA={class:"flex flex-1 flex-col pt-1"},wA={class:"text-center font-display text-sm font-bold uppercase tracking-wide text-white/70"},xA={class:"mt-1 text-center font-display text-4xl font-bold text-white drop-shadow-[0_3px_0_rgba(74,43,166,0.5)]"},CA={class:"card mt-5 p-4"},SA={class:"space-y-2.5"},EA={class:"min-w-0 flex-1"},kA={class:"truncate font-display text-lg font-bold text-ink"},IA={class:"text-xs font-semibold text-ink-faint"},TA={class:"font-display text-3xl font-bold text-violet-700"},AA={class:"mt-auto flex flex-col gap-2.5 pb-4 pt-6 safe-b"},RA={class:"grid grid-cols-2 gap-2.5"},PA={__name:"ResultsLocal",setup(t){const e=ci(),n=Sn(),s=de(()=>e.gameWinners),i=de(()=>s.value.length?s.value.length>1?"It's a tie!":`${s.value[0].name} wins`:"Nobody cracked it"),r=["text-sunny","text-ink-faint","text-tangerine"];cr(()=>{var l;if(!s.value.length||(l=window.matchMedia)!=null&&l.call(window,"(prefers-reduced-motion: reduce)").matches)return;const a=c=>zm({particleCount:80,spread:75,origin:{x:c,y:.4},colors:["#FFC93C","#2BC24A","#FF4D8D","#4A7DFF","#FFFFFF"],disableForReducedMotion:!0});a(.2),setTimeout(()=>a(.8),180)});function o(){var c;const a=e.leaderboard.map((u,d)=>`${d+1}. ${u.name} — ${u.score} pts (${u.solved}/${u.turns})`),l=`Who Am I? — ${e.deck.name}
${a.join(`
`)}`;navigator.share?navigator.share({text:l}).catch(()=>{}):(c=navigator.clipboard)==null||c.writeText(l).catch(()=>{})}return(a,l)=>(S(),I("div",bA,[h("p",wA,C(m(e).deck.name)+" · "+C(m(e).rounds)+" round"+C(m(e).rounds>1?"s":""),1),h("h1",xA,C(i.value),1),h("div",CA,[h("ol",SA,[(S(!0),I(Q,null,Ne(m(e).leaderboard,(c,u)=>(S(),I("li",{key:c.name,class:xe(["flex items-center gap-3 rounded-3xl px-3 py-3 animate-pop-in",u===0&&c.score>0?"bg-sunny/30":"bg-surface"]),style:Cs({animationDelay:`${u*80}ms`})},[h("span",{class:xe(["w-5 font-display text-xl font-bold",r[u]??"text-ink-faint"])},C(u+1),3),O(it,{seed:`local-${c.seat}`,size:42},null,8,["seed"]),h("div",EA,[h("p",kA,C(c.name),1),h("p",IA,C(c.solved)+" of "+C(c.turns)+" solved · "+C(c.questionsAsked)+" question"+C(c.questionsAsked===1?"":"s"),1)]),h("span",TA,C(c.score),1)],6))),128))])]),h("div",AA,[O(Ie,{tone:"grass",size:"lg",block:"",onClick:l[0]||(l[0]=c=>m(e).playAgain())},{default:ve(()=>[...l[3]||(l[3]=[V(" Same crew, go again ",-1)])]),_:1}),h("div",RA,[O(Ie,{tone:"lilac",size:"sm",onClick:l[1]||(l[1]=c=>m(e).go("setup"))},{default:ve(()=>[...l[4]||(l[4]=[V("Change players",-1)])]),_:1}),O(Ie,{tone:"lilac",size:"sm",onClick:o},{default:ve(()=>[...l[5]||(l[5]=[V("Share scores",-1)])]),_:1})]),h("button",{type:"button",class:"pt-1 text-center font-display text-sm font-semibold text-white/55 underline-offset-4 hover:underline",onClick:l[2]||(l[2]=c=>m(n).backToOnline())}," Back to online ")])]))}},NA={class:"mx-auto flex min-h-[100svh] w-full max-w-[30rem] flex-col px-4"},MA={class:"flex items-center justify-between gap-2 py-3"},OA=["aria-label"],DA={key:1,class:"pill bg-white/20 text-white"},LA={key:2,class:"pill bg-white/20 text-white"},FA={key:3,class:"pill bg-white/20 text-white"},$A={key:4,class:"flex min-w-0 flex-1 items-center justify-center gap-2"},UA={class:"pill bg-white/20 text-white"},BA={class:"tracking-widest text-sunny"},HA={class:"pill bg-white/20 text-white"},WA=["aria-pressed","aria-label"],VA={key:0,class:"mb-2 rounded-xl bg-black/20 px-3 py-1.5 text-center text-[0.7rem] font-semibold text-white/70"},jA={class:"flex flex-1 flex-col"},zA={key:0,class:"fixed inset-x-4 bottom-24 z-50 mx-auto max-w-[26rem] rounded-2xl bg-coral px-4 py-3 text-center font-display text-sm font-bold text-white shadow-float",role:"status"},GA={__name:"App",setup(t){const e=Sn(),n=ci(),s={home:ah,howto:bE,lobby:WE,game:II,over:HI},i={setup:lh,howto:kT,turn:nA,between:vA,results:PA},r=de(()=>e.mode==="local"),o=de(()=>r.value?i[n.phase]??lh:s[e.phase]??ah),a=de(()=>r.value?`local-${n.phase}`:e.phase),l=de(()=>!r.value&&["lobby","game","over"].includes(e.phase)),c=de(()=>r.value&&n.phase!=="setup");return cr(()=>{e.init(),n.init()}),Gl(()=>{e.teardown(),n.stopTimer()}),(u,d)=>(S(),I(Q,null,[d[6]||(d[6]=h("div",{class:"sky-bg","aria-hidden":"true"},null,-1)),d[7]||(d[7]=h("div",{class:"sky-dots","aria-hidden":"true"},null,-1)),h("div",NA,[h("header",MA,[l.value||c.value?(S(),I("button",{key:0,type:"button",class:"grid h-10 w-10 place-items-center glass text-lg","aria-label":l.value?"Leave the room":"Back to setup",onClick:d[0]||(d[0]=f=>l.value?m(e).leave():m(n).quitToHome())},[O(oe,{name:"exit",size:20})],8,OA)):r.value?(S(),I("span",DA,[O(oe,{name:"users",size:16}),d[2]||(d[2]=V(" Pass & play ",-1))])):(S(),I("span",LA,[O(oe,{name:"globe",size:16}),d[3]||(d[3]=V(" Online · 3–8 players ",-1))])),c.value?(S(),I("span",FA," Turn "+C(m(n).turnNumber)+" / "+C(m(n).turnsTotal),1)):ye("",!0),l.value?(S(),I("div",$A,[h("span",UA,[d[4]||(d[4]=V(" Room ",-1)),h("strong",BA,C(m(e).code),1)]),h("span",HA,[d[5]||(d[5]=h("span",{class:"h-2 w-2 rounded-full bg-grass"},null,-1)),V(" "+C(m(e).order.length),1)])])):ye("",!0),h("button",{type:"button",class:"grid h-10 w-10 place-items-center glass text-base","aria-pressed":r.value?m(n).muted:m(e).muted,"aria-label":(r.value?m(n).muted:m(e).muted)?"Unmute":"Mute",onClick:d[1]||(d[1]=f=>r.value?m(n).setMute(!m(n).muted):m(e).setMute(!m(e).muted))},[O(oe,{name:(r.value?m(n).muted:m(e).muted)?"volume-x":"volume",size:19},null,8,["name"])],8,WA)]),l.value&&m(e).demo?(S(),I("p",VA," Demo mode — the other players are bots on this device ")):ye("",!0),h("main",jA,[O(Ri,{mode:"out-in","enter-active-class":"transition duration-250 ease-out","enter-from-class":"opacity-0 translate-y-3","leave-active-class":"transition duration-150 ease-in","leave-to-class":"opacity-0 -translate-y-2"},{default:ve(()=>[(S(),Vs(o_(o.value),{key:a.value}))]),_:1})]),O(Ri,{"enter-active-class":"transition duration-200","enter-from-class":"opacity-0 translate-y-2","leave-active-class":"transition duration-200","leave-to-class":"opacity-0"},{default:ve(()=>[m(e).error?(S(),I("p",zA,C(m(e).error),1)):ye("",!0)]),_:1})])],64))}};Ty(GA).use(Py()).mount("#app");
