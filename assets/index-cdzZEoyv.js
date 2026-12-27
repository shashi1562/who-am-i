(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Al(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Ne={},rs=[],Xt=()=>{},ed=()=>!1,xo=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),ko=t=>t.startsWith("onUpdate:"),Je=Object.assign,Rl=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Mg=Object.prototype.hasOwnProperty,be=(t,e)=>Mg.call(t,e),J=Array.isArray,Mn=t=>Xs(t)==="[object Map]",Vr=t=>Xs(t)==="[object Set]",Kc=t=>Xs(t)==="[object Date]",oe=t=>typeof t=="function",$e=t=>typeof t=="string",Et=t=>typeof t=="symbol",xe=t=>t!==null&&typeof t=="object",td=t=>(xe(t)||oe(t))&&oe(t.then)&&oe(t.catch),nd=Object.prototype.toString,Xs=t=>nd.call(t),Og=t=>Xs(t).slice(8,-1),sd=t=>Xs(t)==="[object Object]",Ao=t=>$e(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,yi=Al(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Dg=1e4,Ro=t=>{let e=Object.create(null),n=0;return s=>{const i=e[s];return i!==void 0?i:(++n>Dg&&(e=Object.create(null),n=1),e[s]=t(s))}},Lg=/-\w/g,ft=Ro(t=>t.replace(Lg,e=>e.slice(1).toUpperCase())),Fg=/\B([A-Z])/g,Kn=Ro(t=>t.replace(Fg,"-$1").toLowerCase()),Po=Ro(t=>t.charAt(0).toUpperCase()+t.slice(1)),ha=Ro(t=>t?`on${Po(t)}`:""),Jt=(t,e)=>!Object.is(t,e),Nr=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},id=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},Pl=t=>{const e=parseFloat(t);return isNaN(e)?t:e},Ug=t=>{const e=$e(t)?Number(t):NaN;return isNaN(e)?t:e};let Gc;const No=()=>Gc||(Gc=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function nr(t){if(J(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],i=$e(s)?Vg(s):nr(s);if(i)for(const r in i)e[r]=i[r]}return e}else if($e(t)||xe(t))return t}const $g=/;(?![^(]*\))/g,Bg=/:([^]+)/,Hg=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Vg(t){const e={};return t.replace(Hg,n=>n.startsWith("/*")?"":n).split($g).forEach(n=>{if(n){const s=n.split(Bg);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function He(t){let e="";if($e(t))e=t;else if(J(t))for(let n=0;n<t.length;n++){const s=He(t[n]);s&&(e+=s+" ")}else if(xe(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Wg="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",jg=Al(Wg);function rd(t){return!!t||t===""}function zg(t,e,n){if(t.length!==e.length)return!1;let s=!0;for(let i=0;s&&i<t.length;i++)s=Mo(t[i],e[i],n);return s}function qc(t,e,n){if(t.size!==e.size)return!1;const s=Array.from(e),i=new Uint8Array(s.length);for(const r of t){let o=-1;for(let a=0;a<s.length;a++)if(!i[a]&&Mo(r,s[a],n)){o=a;break}if(o<0)return!1;i[o]=1}return!0}function Kg(t,e,n){let s=Mn(t),i=Mn(e);if(s||i||(s=Vr(t),i=Vr(e),s||i))return s&&i?qc(t,e,n):!1;const r=Object.keys(t).length,o=Object.keys(e).length;if(r!==o)return!1;for(const a in t){const l=be(t,a),c=be(e,a);if(l&&!c||!l&&c||!Mo(t[a],e[a],n))return!1}return Jc(t)===Jc(e)}function Yc(t,e,n,s){n||(n=[new Map,new Map]);const[i,r]=n;if(i.has(t)||r.has(e))return i.get(t)===e&&r.get(e)===t;i.set(t,e),r.set(e,t);const o=s(t,e,n);return i.delete(t),r.delete(e),o}function Mo(t,e,n){if(t===e)return!0;let s=Kc(t),i=Kc(e);return s||i?s&&i?t.getTime()===e.getTime():!1:(s=Et(t),i=Et(e),s||i?t===e:(s=J(t),i=J(e),s||i?s&&i?Yc(t,e,n,zg):!1:(s=xe(t),i=xe(e),s||i?!s||!i?!1:Yc(t,e,n,Kg):String(t)===String(e))))}function Jc(t){return Object.getPrototypeOf(t)===null&&t[Symbol.toPrimitive]==null&&typeof t.toString!="function"&&typeof t.valueOf!="function"?Xs(t):String(t)}const od=t=>!!(t&&t.__v_isRef===!0),D=t=>$e(t)?t:t==null?"":J(t)||xe(t)&&(t.toString===nd||!oe(t.toString))?od(t)?D(t.value):JSON.stringify(t,ad,2):String(t),ad=(t,e)=>od(e)?ad(t,e.value):Mn(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,i],r)=>(n[da(s,r)+" =>"]=i,n),{})}:Vr(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>da(n))}:Et(e)?da(e):xe(e)&&!J(e)&&!sd(e)?String(e):e,da=(t,e="")=>{var n;return Et(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let qe;class Nl{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&qe&&(qe.active?(this.parent=qe,this.index=(qe.scopes||(qe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const i=this.scopes.slice();for(e=0,n=i.length;e<n;e++)i[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=qe;try{return qe=this,e()}finally{qe=n}}}on(){++this._on===1&&(this.prevScope=qe,qe=this)}off(){if(this._on>0&&--this._on===0){if(qe===this)qe=this.prevScope;else{let e=qe;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const i=this.scopes.slice();for(n=0,s=i.length;n<s;n++)i[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function ld(t){return new Nl(t)}function Ml(){return qe}function cd(t,e=!1){qe&&(qe.active?qe.cleanups.push(t):t())}let Oe;const fa=new WeakSet;class ud{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,qe&&(qe.active?qe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,fa.has(this)&&(fa.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||dd(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Qc(this),fd(this);const e=Oe,n=Ut;Oe=this,Ut=!0;try{return this.fn()}finally{pd(this),Oe=e,Ut=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Ll(e);this.deps=this.depsTail=void 0,Qc(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?fa.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ja(this)&&this.run()}get dirty(){return ja(this)}}let hd=0,vi,bi;function dd(t,e=!1){if(t.flags|=8,e){t.next=bi,bi=t;return}t.next=vi,vi=t}function Ol(){hd++}function Dl(){if(--hd>0)return;if(bi){let e=bi;for(bi=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;vi;){let e=vi;for(vi=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function fd(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function pd(t){let e,n=t.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),Ll(s),Gg(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}t.deps=e,t.depsTail=n}function ja(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(gd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function gd(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Di)||(t.globalVersion=Di,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!ja(t))))return;t.flags|=2;const e=t.dep,n=Oe,s=Ut;Oe=t,Ut=!0;try{fd(t);const i=t.fn(t._value);(e.version===0||Jt(i,t._value))&&(t.flags|=128,t._value=i,e.version++)}catch(i){throw e.version++,i}finally{Oe=n,Ut=s,pd(t),t.flags&=-3}}function Ll(t,e=!1){const{dep:n,prevSub:s,nextSub:i}=t;if(s&&(s.nextSub=i,t.prevSub=void 0),i&&(i.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Ll(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Gg(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Ut=!0;const md=[];function en(){md.push(Ut),Ut=!1}function tn(){const t=md.pop();Ut=t===void 0?!0:t}function Qc(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Oe;Oe=void 0;try{e()}finally{Oe=n}}}let Di=0;class qg{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Fl{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Oe||!Ut||Oe===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Oe)n=this.activeLink=new qg(Oe,this),Oe.deps?(n.prevDep=Oe.depsTail,Oe.depsTail.nextDep=n,Oe.depsTail=n):Oe.deps=Oe.depsTail=n,_d(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Oe.depsTail,n.nextDep=void 0,Oe.depsTail.nextDep=n,Oe.depsTail=n,Oe.deps===n&&(Oe.deps=s)}return n}trigger(e){this.version++,Di++,this.notify(e)}notify(e){Ol();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Dl()}}}function _d(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)_d(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Wr=new WeakMap,cs=Symbol(""),za=Symbol(""),Hs=Symbol("");function nt(t,e,n){if(Ut&&Oe){let s=Wr.get(t);s||Wr.set(t,s=new Map);let i=s.get(n);i||(s.set(n,i=new Fl),i.map=s,i.key=n),i.track()}}function fn(t,e,n,s,i,r){const o=Wr.get(t);if(!o){Di++;return}const a=l=>{l&&l.trigger()};if(Ol(),e==="clear")o.forEach(a);else{const l=J(t),c=l&&Ao(n);if(l&&n==="length"){const u=Number(s);o.forEach((h,d)=>{(d==="length"||d===Hs||!Et(d)&&d>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get(Hs)),e){case"add":l?c&&a(o.get("length")):(a(o.get(cs)),Mn(t)&&a(o.get(za)));break;case"delete":l||(a(o.get(cs)),Mn(t)&&a(o.get(za)));break;case"set":Mn(t)&&a(o.get(cs));break}}Dl()}function Yg(t,e){const n=Wr.get(t);return n&&n.get(e)}function Ts(t){const e=ye(t);return e===t||(nt(e,"iterate",Hs),bt(t))?e:Vt(t)?$t(t)?e.map(n=>$n(It(n))):e.map($n):e.map(It)}function Oo(t){return nt(t=ye(t),"iterate",Hs),t}const Jg=t=>$n(It(t));function dn(t){return Vt(t)?$t(t)?Jg:$n:It}const Qg={__proto__:null,[Symbol.iterator](){return pa(this,Symbol.iterator,dn(this))},concat(...t){return Ts(this).concat(...t.map(e=>J(e)?Ts(e):e))},entries(){const t=dn(this);return pa(this,"entries",e=>(e[1]=t(e[1]),e))},every(t,e){return on(this,"every",t,e,void 0,arguments)},filter(t,e){return on(this,"filter",t,e,n=>n.map(dn(this)),arguments)},find(t,e){return on(this,"find",t,e,n=>dn(this)(n),arguments)},findIndex(t,e){return on(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return on(this,"findLast",t,e,n=>dn(this)(n),arguments)},findLastIndex(t,e){return on(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return on(this,"forEach",t,e,void 0,arguments)},includes(...t){return ga(this,"includes",t)},indexOf(...t){return ga(this,"indexOf",t)},join(t){return Ts(this).join(t)},lastIndexOf(...t){return ga(this,"lastIndexOf",t)},map(t,e){return on(this,"map",t,e,void 0,arguments)},pop(){return ai(this,"pop")},push(...t){return ai(this,"push",t)},reduce(t,...e){return Zc(this,"reduce",t,e)},reduceRight(t,...e){return Zc(this,"reduceRight",t,e)},shift(){return ai(this,"shift")},some(t,e){return on(this,"some",t,e,void 0,arguments)},splice(...t){return ai(this,"splice",t)},toReversed(){return Ts(this).toReversed()},toSorted(t){return Ts(this).toSorted(t)},toSpliced(...t){return Ts(this).toSpliced(...t)},unshift(...t){return ai(this,"unshift",t)},values(){return pa(this,"values",dn(this))}};function pa(t,e,n){const s=Oo(t),i=s[e],r=i.call(s);if(s!==t&&!bt(t)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>Xc(r.next(),n),i!==yd[e]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>Xc(r._next(),n)}return r}function Xc(t,e){return t.done||(t.value=e(t.value)),t}const yd=Array.prototype;function on(t,e,n,s,i,r){const o=Oo(t),a=o!==t&&!bt(t),l=o[e];if(l!==yd[e]){const h=l.apply(t,r);return a?It(h):h}let c=n;if(o!==t)if(a){const h=dn(t);c=function(d,v){return n.call(this,h(d),v,t)}}else n.length>2&&(c=function(h,d){return n.call(this,h,d,t)});const u=l.call(o,c,s);return a&&i?i(u):u}function Zc(t,e,n,s){const i=Oo(t),r=i!==t&&!bt(t);let o=n,a=!1;if(i!==t)if(r){const c=dn(t);a=s.length===0,o=function(u,h,d){return a&&(a=!1,u=c(u)),n.call(this,u,c(h),d,t)}}else n.length>3&&(o=function(c,u,h){return n.call(this,c,u,h,t)});const l=i[e](o,...s);return a?dn(t)(l):l}function ga(t,e,n){const s=ye(t);nt(s,"iterate",Hs);const i=s[e](...n);return(i===-1||i===!1)&&Lo(n[0])?(n[0]=ye(n[0]),s[e](...n)):i}function ai(t,e,n=[]){en(),Ol();const s=ye(t)[e].apply(t,n);return Dl(),tn(),s}const Xg=Al("__proto__,__v_isRef,__isVue"),vd=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Et));function Zg(t){Et(t)||(t=String(t));const e=ye(this);return nt(e,"has",t),e.hasOwnProperty(t)}class bd{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const i=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return r;if(n==="__v_raw")return s===(i?r?cm:Ed:r?Sd:Cd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=J(e);if(!i){let l;if(o&&(l=Qg[n]))return l;if(n==="hasOwnProperty")return Zg}const a=Reflect.get(e,n,je(e)?e:s);if((Et(n)?vd.has(n):Xg(n))||(i||nt(e,"get",n),r))return a;if(je(a)){const l=o&&Ao(n)?a:a.value;return i&&xe(l)?Ga(l):l}return xe(a)?i?Ga(a):Do(a):a}}class wd extends bd{constructor(e=!1){super(!1,e)}set(e,n,s,i){let r=e[n];const o=J(e)&&Ao(n);if(!this._isShallow){const c=Vt(r);if(!bt(s)&&!Vt(s)&&(r=ye(r),s=ye(s)),!o&&je(r)&&!je(s))return c||(r.value=s),!0}const a=o?Number(n)<e.length:be(e,n),l=Reflect.set(e,n,s,je(e)?e:i);return e===ye(i)&&l&&(a?Jt(s,r)&&fn(e,"set",n,s):fn(e,"add",n,s)),l}deleteProperty(e,n){const s=be(e,n);e[n];const i=Reflect.deleteProperty(e,n);return i&&s&&fn(e,"delete",n,void 0),i}has(e,n){const s=Reflect.has(e,n);return(!Et(n)||!vd.has(n))&&nt(e,"has",n),s}ownKeys(e){return nt(e,"iterate",J(e)?"length":cs),Reflect.ownKeys(e)}}class em extends bd{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const tm=new wd,nm=new em,sm=new wd(!0);const Ka=t=>t,vr=t=>Reflect.getPrototypeOf(t);function im(t,e,n){return function(...s){const i=this.__v_raw,r=ye(i),o=Mn(r),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=i[t](...s),u=n?Ka:e?$n:It;return!e&&nt(r,"iterate",l?za:cs),Je(Object.create(c),{next(){const{value:h,done:d}=c.next();return d?{value:h,done:d}:{value:a?[u(h[0]),u(h[1])]:u(h),done:d}}})}}function br(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function rm(t,e){const n={get(i){const r=this.__v_raw,o=ye(r),a=ye(i);t||(Jt(i,a)&&nt(o,"get",i),nt(o,"get",a));const{has:l}=vr(o),c=e?Ka:t?$n:It;if(l.call(o,i))return c(r.get(i));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(i)},get size(){const i=this.__v_raw;return!t&&nt(ye(i),"iterate",cs),i.size},has(i){const r=this.__v_raw,o=ye(r),a=ye(i);return t||(Jt(i,a)&&nt(o,"has",i),nt(o,"has",a)),i===a?r.has(i):r.has(i)||r.has(a)},forEach(i,r){const o=this,a=o.__v_raw,l=ye(a),c=e?Ka:t?$n:It;return!t&&nt(l,"iterate",cs),a.forEach((u,h)=>i.call(r,c(u),c(h),o))}};return Je(n,t?{add:br("add"),set:br("set"),delete:br("delete"),clear:br("clear")}:{add(i){const r=ye(this),o=vr(r),a=ye(i),l=!e&&!bt(i)&&!Vt(i)?a:i;return o.has.call(r,l)||Jt(i,l)&&o.has.call(r,i)||Jt(a,l)&&o.has.call(r,a)||(r.add(l),fn(r,"add",l,l)),this},set(i,r){!e&&!bt(r)&&!Vt(r)&&(r=ye(r));const o=ye(this),{has:a,get:l}=vr(o);let c=a.call(o,i);c||(i=ye(i),c=a.call(o,i));const u=l.call(o,i);return o.set(i,r),c?Jt(r,u)&&fn(o,"set",i,r):fn(o,"add",i,r),this},delete(i){const r=ye(this),{has:o,get:a}=vr(r);let l=o.call(r,i);l||(i=ye(i),l=o.call(r,i)),a&&a.call(r,i);const c=r.delete(i);return l&&fn(r,"delete",i,void 0),c},clear(){const i=ye(this),r=i.size!==0,o=i.clear();return r&&fn(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=im(i,t,e)}),n}function Ul(t,e){const n=rm(t,e);return(s,i,r)=>i==="__v_isReactive"?!t:i==="__v_isReadonly"?t:i==="__v_isShallow"?e:i==="__v_raw"?s:Reflect.get(be(n,i)&&i in s?n:s,i,r)}const om={get:Ul(!1,!1)},am={get:Ul(!1,!0)},lm={get:Ul(!0,!1)};const Cd=new WeakMap,Sd=new WeakMap,Ed=new WeakMap,cm=new WeakMap;function um(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Do(t){return Vt(t)?t:$l(t,!1,tm,om,Cd)}function hm(t){return $l(t,!1,sm,am,Sd)}function Ga(t){return $l(t,!0,nm,lm,Ed)}function $l(t,e,n,s,i){if(!xe(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const r=i.get(t);if(r)return r;const o=um(Og(t));if(o===0)return t;const a=new Proxy(t,o===2?s:n);return i.set(t,a),a}function $t(t){return Vt(t)?$t(t.__v_raw):!!(t&&t.__v_isReactive)}function Vt(t){return!!(t&&t.__v_isReadonly)}function bt(t){return!!(t&&t.__v_isShallow)}function Lo(t){return t?!!t.__v_raw:!1}function ye(t){const e=t&&t.__v_raw;return e?ye(e):t}function Bl(t){return!be(t,"__v_skip")&&Object.isExtensible(t)&&id(t,"__v_skip",!0),t}const It=t=>xe(t)?Do(t):t,$n=t=>xe(t)?Ga(t):t;function je(t){return t?t.__v_isRef===!0:!1}function os(t){return dm(t,!1)}function dm(t,e){return je(t)?t:new fm(t,e)}class fm{constructor(e,n){this.dep=new Fl,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:ye(e),this._value=n?e:It(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||bt(e)||Vt(e);e=s?e:ye(e),Jt(e,n)&&(this._rawValue=e,this._value=s?e:It(e),this.dep.trigger())}}function b(t){return je(t)?t.value:t}const pm={get:(t,e,n)=>e==="__v_raw"?t:b(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const i=t[e];return je(i)&&!je(n)?(i.value=n,!0):Reflect.set(t,e,n,s)}};function Id(t){return $t(t)?t:new Proxy(t,pm)}function gm(t){const e=J(t)?new Array(t.length):{};for(const n in t)e[n]=_m(t,n);return e}class mm{constructor(e,n,s){this._object=e,this._defaultValue=s,this.__v_isRef=!0,this._value=void 0,this._key=Et(n)?n:String(n),this._raw=ye(e);let i=!0,r=e;if(!J(e)||Et(this._key)||!Ao(this._key))do i=!Lo(r)||bt(r);while(i&&(r=r.__v_raw));this._shallow=i}get value(){let e=this._object[this._key];return this._shallow&&(e=b(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&je(this._raw[this._key])){const n=this._object[this._key];if(je(n)){n.value=e;return}}this._object[this._key]=e}get dep(){return Yg(this._raw,this._key)}}function _m(t,e,n){return new mm(t,e,n)}class ym{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Fl(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Di-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Oe!==this)return dd(this,!0),!0}get value(){const e=this.dep.track();return gd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function vm(t,e,n=!1){let s,i;return oe(t)?s=t:(s=t.get,i=t.set),new ym(s,i,n)}const wr={},jr=new WeakMap;let es;function bm(t,e=!1,n=es){if(n){let s=jr.get(n);s||jr.set(n,s=[]),s.push(t)}}function wm(t,e,n=Ne){const{immediate:s,deep:i,once:r,scheduler:o,augmentJob:a,call:l,onStop:c}=n,u=K=>i?K:bt(K)||i===!1||i===0?Kt(K,1):Kt(K);let h,d,v,_,m=!1,C=!1;if(je(t)?(d=()=>t.value,m=bt(t)):$t(t)?(d=()=>u(t),m=!0):J(t)?(C=!0,m=t.some(K=>$t(K)||bt(K)),d=()=>t.map(K=>{if(je(K))return K.value;if($t(K))return u(K);if(oe(K))return l?l(K,2):K()})):oe(t)?e?d=l?()=>l(t,2):t:d=()=>{if(v){en();try{v()}finally{tn()}}const K=es;es=h;try{return l?l(t,3,[_]):t(_)}finally{es=K}}:d=Xt,e&&i){const K=d,X=i===!0?1/0:i;d=()=>Kt(K(),C?X+1:X)}const A=Ml(),w=()=>{h.stop(),A&&A.active&&Rl(A.effects,h)};let O=!1;if(r&&e){const K=e;e=(...X)=>{O=!0;try{return K(...X)}finally{w()}}}let W=C?new Array(t.length).fill(wr):wr;const G=K=>{if(!(O||!(h.flags&1)||!h.dirty&&!K))if(e){const X=h.run();if(K||i||m||(C?X.some((I,M)=>Jt(I,W[M])):Jt(X,W))){const I=es;en();try{v&&v(),es=h;const M=[X,W===wr?void 0:C&&W[0]===wr?[]:W,_];W=X,l?l(e,3,M):e(...M)}finally{es=I,tn()}}}else h.run()};return a&&a(G),h=new ud(d),h.scheduler=o?()=>o(G,!1):G,_=K=>bm(K,!1,h),v=h.onStop=()=>{const K=jr.get(h);if(K){if(l)l(K,4);else for(const X of K)X();jr.delete(h)}},c&&(h.onStop=()=>{v(),c()}),e?s?G(!0):W=h.run():o?o(G.bind(null,!0),!0):h.run(),w.pause=h.pause.bind(h),w.resume=h.resume.bind(h),w.stop=w,w}function Kt(t,e=1/0,n){if(e<=0||!xe(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,je(t))Kt(t.value,e,n);else if(J(t))if($t(t)&&!Vt(t)&&!bt(t)){const s=ye(t);nt(s,"iterate",Hs);for(let i=0;i<s.length;i++){const r=s[i];Kt(je(r)?r:It(r),e,n)}}else for(let s=0;s<t.length;s++)Kt(t[s],e,n);else if(Vr(t)||Mn(t))t.forEach(s=>{Kt(s,e,n)});else if(sd(t)){for(const i in t)Kt(t[i],e,n);const s=ye(t);for(const i of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,i)&&Kt(t[i],e,n)}return t}/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function sr(t,e,n,s){try{return s?t(...s):t()}catch(i){Fo(i,e,n)}}function Pt(t,e,n,s){if(oe(t)){const i=sr(t,e,n,s);return i&&td(i)&&i.catch(r=>{Fo(r,e,n,void 0,!0)}),i}if(J(t)){const i=[];for(let r=0;r<t.length;r++)i.push(Pt(t[r],e,n,s));return i}}function Fo(t,e,n,s=!0,i=!1){const r=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Ne;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!i||l.scope.active)){for(let d=0;d<h.length;d++)if(h[d](t,c,u)===!1)return}l=l.parent}if(o){en(),sr(o,null,10,[t,c,u]),tn();return}}Cm(t,n,r,s,a)}function Cm(t,e,n,s=!0,i=!1){if(i)throw t;console.error(t)}const ht=[];let Mt=-1;const Gt=[];let xn=null,Ps=0;const Td=Promise.resolve();let zr=null;function Kr(t){const e=zr||Td;return t?e.then(this?t.bind(this):t):e}function Sm(t){let e=Mt+1,n=ht.length;for(;e<n;){const s=e+n>>>1,i=ht[s],r=Li(i);r<t||r===t&&i.flags&2?e=s+1:n=s}return e}function Uo(t){if(!(t.flags&1)){const e=Li(t),n=ht[ht.length-1];!n||!(t.flags&2)&&e>=Li(n)?ht.push(t):ht.splice(Sm(e),0,t),t.flags|=1,xd()}}function xd(){zr||(zr=Td.then(Rd))}function Em(t){if(!J(t))xn&&t.id===-1?xn.splice(Ps+1,0,t):t.flags&1||(Gt.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)Gt.push(t[e]);xd()}function kd(t,e,n,s=Mt+1){for(;s<ht.length;s++){const i=ht[s];if(i&&i.flags&2){if(t&&i.id!==t.uid||e!==void 0&&!(i.id>=e))continue;ht.splice(s,1),s=t?s-1:Mt,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Ad(t,e,n=0){if(Gt.length){let s=Gt,i=0;if(e){s=[];for(let o=0;o<Gt.length;o++){const a=Gt[o];(a.i!==void 0?!a.i||a.i.uid<n:e.has(a))?Gt[i++]=a:s.push(a)}}const r=[...new Set(s)].sort((o,a)=>Li(o)-Li(a));if(Gt.length=i,xn){for(let o=0;o<r.length;o++)xn.push(r[o]);return}for(xn=r,Ps=0;Ps<xn.length;Ps++){const o=xn[Ps];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}xn=null,Ps=0}}let ma=!1;function Im(t,e){if(ma){t();return}const n=e===void 0?void 0:new Set(Gt);t(),ma=!0;try{kd(void 0,e),Ad(void 0,n,e)}finally{ma=!1}}const Li=t=>t.id==null?t.flags&2?-1:1/0:t.id;function Rd(t){try{for(Mt=0;Mt<ht.length;Mt++){const e=ht[Mt];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),sr(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Mt<ht.length;Mt++){const e=ht[Mt];e&&(e.flags&=-2)}Mt=-1,ht.length=0,Ad(),zr=null,(ht.length||Gt.length)&&Rd()}}let st=null,Pd=null;function Gr(t){const e=st;return st=t,Pd=t&&t.type.__scopeId||null,e}function Ke(t,e=st,n){if(!e||t._n)return t;const s=(...i)=>{s._d&&Qr(-1);const r=Gr(e),o=vn.length;let a;try{a=t(...i)}finally{for(let l=vn.length;l>o;l--)jl();Gr(r),s._d&&Qr(1)}return a};return s._n=!0,s._c=!0,s._d=!0,s}function Mr(t,e){if(st===null)return t;const n=jo(st),s=t.dirs||(t.dirs=[]);for(let i=0;i<e.length;i++){const r=e[i];let o=r[0];const a=r[1],l=r[2],c=r[3]===void 0?Ne:r[3];o&&(oe(o)&&(o={mounted:o,updated:o}),o.deep&&Kt(a),s.push({dir:o,instance:n,value:a,oldValue:void 0,arg:l,modifiers:c}))}return t}function qn(t,e,n,s){let i=t;if(s==="beforeMount")t._mount=t;else if(s==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=t,t._mount=a)}else if(s==="mounted"){const a=t._latest;t._mount=t._latest=void 0,a&&(i=a,a._mount=void 0)}const r=i.dirs,o=e&&e.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:s==="mounted"&&l.oldValue!==void 0&&(l=Je({},l,{oldValue:void 0}));let c=l.dir[s];c&&(en(),Pt(c,n,8,[t.el,l,i,e]),tn())}}function Tm(t,e){if(ot){let n=ot.provides;const s=ot.parent&&ot.parent.provides;s===n&&(n=ot.provides=Object.create(s)),n[t]=e}}function wi(t,e,n=!1){const s=zl();if(s||hs){let i=hs?hs._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(i&&t in i)return i[t];if(arguments.length>1)return n&&oe(e)?e.call(s&&s.proxy):e}}function xm(){return!!(zl()||hs)}const km=Symbol.for("v-scx"),Am=()=>wi(km);function Os(t,e,n){return Nd(t,e,n)}function Nd(t,e,n=Ne){const{immediate:s,deep:i,flush:r,once:o}=n,a=Je({},n),l=e&&s||!e&&r!=="post";let c;if(Vi){if(r==="sync"){const _=Am();c=_.__watcherHandles||(_.__watcherHandles=[])}else if(!l){const _=()=>{};return _.stop=Xt,_.resume=Xt,_.pause=Xt,_}}let u=ot,h;if(u&&Ml()!==u.scope)if(u.scope.active){const _=u.scope.run(()=>new Nl);_.run(()=>cd(()=>Promise.resolve().then(()=>{u=null,h&&(h.i=null)}))),a.onStop=()=>_.stop()}else u=null;a.call=(_,m,C)=>Pt(_,u,m,C);let d=!1;r==="post"?a.scheduler=_=>{_.i=u,ut(_,u&&u.suspense)}:r!=="sync"&&(d=!0,a.scheduler=(_,m)=>{m?_():Uo(_)}),a.augmentJob=_=>{h=_,e&&(_.flags|=4),d&&(_.flags|=2,u&&(_.id=u.uid,_.i=u))};const v=wm(t,e,a);return Vi&&(c?c.push(v):l&&v()),v}function Rm(t,e,n){const s=this.proxy,i=$e(t)?t.includes(".")?Md(s,t):()=>s[t]:t.bind(s,s);let r;oe(e)?r=e:(r=e.handler,n=e);const o=ir(this),a=Nd(i,r.bind(s),n);return o(),a}function Md(t,e){const n=e.split(".");return()=>{let s=t;for(let i=0;i<n.length&&s;i++)s=s[n[i]];return s}}const Pm=Symbol("_vte"),$o=t=>t.__isTeleport,Ct=Symbol("_leaveCb"),li=Symbol("_enterCb");function Nm(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Ho(()=>{t.isMounted=!0}),Hl(()=>{t.isUnmounting=!0}),t}const xt=[Function,Array],Od={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:xt,onEnter:xt,onAfterEnter:xt,onEnterCancelled:xt,onBeforeLeave:xt,onLeave:xt,onAfterLeave:xt,onLeaveCancelled:xt,onBeforeAppear:xt,onAppear:xt,onAfterAppear:xt,onAppearCancelled:xt},Mm={name:"BaseTransition",props:Od,setup(t,{slots:e}){const n=zl(),s=Nm();return()=>{const i=e.default&&Fd(e.default(),!0),r=i&&i.length?Dd(i):n.subTree?ke():void 0;if(!r)return;const o=ye(t),{mode:a}=o;if(s.isLeaving)return _a(r);const l=qr(r);if(!l)return _a(r);const c=qa(l,o,s,n);l.type!==it&&us(l,c);let u=n.subTree&&qr(n.subTree);if(u&&u.type!==it&&!ss(u,l)&&Fi(n.subTree)){let h=qa(u,o,s,n);if(us(u,h),a==="out-in"&&l.type!==it)return s.isLeaving=!0,h.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const d=()=>{n.job.flags&8||n.update()};d.i=n,Uo(d)}else n.update();delete h.afterLeave,u=void 0},_a(r);a==="in-out"&&l.type!==it?h.delayLeave=(d,v,_)=>{const m=Ld(s,u);m[String(u.key)]=u,d[Ct]=()=>{v(),d[Ct]=void 0,delete c.delayedLeave,delete h.delayLeave,u=void 0},c.delayedLeave=()=>{_(),delete c.delayedLeave,delete h.delayLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function Dd(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==it){e=n;break}}return e}const Om=Mm;function Ld(t,e){const{leavingVNodes:n}=t;let s=n.get(e.type);return s||(s=Object.create(null),n.set(e.type,s)),s}function qa(t,e,n,s){const{appear:i,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:h,onLeave:d,onAfterLeave:v,onLeaveCancelled:_,onBeforeAppear:m,onAppear:C,onAfterAppear:A,onAppearCancelled:w}=e,O=String(t.key),W=Ld(n,t),G=(I,M)=>{I&&Pt(I,s,9,M)},K=(I,M)=>{const j=M[1];G(I,M),J(I)?I.every(ie=>ie.length<=1)&&j():I.length<=1&&j()},X={mode:r,persisted:o,beforeEnter(I){let M=a;if(!n.isMounted)if(i)M=m||a;else return;I[Ct]&&I[Ct](!0);const j=W[O];if(j&&ss(t,j)){let ie=j.el[Ct];if(!ie){const B=Fi(j);ie=B&&B.el[Ct]}ie&&ie()}G(M,[I])},enter(I){if(I[Ct]){X.delayedLeave&&X.delayedLeave();return}let M=l,j=c,ie=u;if(!n.isMounted)if(i)M=C||l,j=A||c,ie=w||u;else return;let B=!1;I[li]=Fe=>{B||(B=!0,Fe?G(ie,[I]):G(j,[I]),X.delayedLeave&&X.delayedLeave(),I[li]=void 0)};const ge=I[li].bind(null,!1);M?K(M,[I,ge]):ge()},leave(I,M){const j=String(t.key);if(I[li]&&I[li](!0),n.isUnmounting)return M();G(h,[I]);let ie=!1;I[Ct]=ge=>{ie||(ie=!0,M(),ge?G(_,[I]):G(v,[I]),I[Ct]=void 0,W[j]===t&&delete W[j])};const B=I[Ct].bind(null,!1);W[j]=t,d?K(d,[I,B]):B()},clone(I){const M=qa(I,e,n,s);return M.afterLeave=()=>{X.afterLeave&&X.afterLeave()},M.delayLeave=(j,ie,B)=>{X.delayLeave?X.delayLeave(j,ie,B):B()},M.delayedLeave=()=>{X.delayedLeave&&X.delayedLeave()},M}};return X}function _a(t){if(Bo(t))return t=Bn(t),t.children=null,t}function qr(t){if(!Bo(t))return $o(t.type)&&t.children?Dd(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&oe(n.default))return n.default()}}function us(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;us($o(n.type)&&qr(n)||n,e)}else if(t.shapeFlag&128){const n=t.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&us(s,e.clone(s))}else t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)}else if(t.transition=e,t.type===re&&J(t.children)){const n=Kd(t.children,!1);n&&us(n,e)}}function Fd(t,e=!1,n){let s=[],i=0;for(let r=0;r<t.length;r++){let o=t[r];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:r);o.type===re?(o.patchFlag&128&&i++,s=s.concat(Fd(o.children,e,a))):(e||o.type!==it)&&s.push(a!=null?Bn(o,{key:a}):o)}if(i>1)for(let r=0;r<s.length;r++)s[r].patchFlag=-2;return s}function Fi(t){if(t.component)return Fi(t.component.subTree);if(t.type===re){const e=J(t.children)&&Kd(t.children,!1);return e?Fi(e):void 0}if(t.type!==it)return t}function Ud(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function eu(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const Yr=new WeakMap;function Ci(t,e,n,s,i=!1){if(J(t)){t.forEach((m,C)=>Ci(m,e&&(J(e)?e[C]:e),n,s,i));return}if(Ds(s)&&!i){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&Ci(t,e,n,s.component.subTree);return}const r=s.shapeFlag&4?jo(s.component):s.el,o=i?null:r,{i:a,r:l}=t,c=e&&e.r,u=a.refs===Ne?a.refs={}:a.refs,h=a.setupState,d=ye(h),v=h===Ne?ed:m=>eu(u,m)?!1:be(d,m),_=(m,C)=>!(C&&eu(u,C));if(c!=null&&c!==l){if(tu(e),$e(c))u[c]=null,v(c)&&(h[c]=null);else if(je(c)){const m=e;_(c,m.k)&&(c.value=null),m.k&&(u[m.k]=null)}}if(oe(l))sr(l,a,12,[o,u]);else{const m=$e(l),C=je(l);if(m||C){const A=()=>{if(t.f){const w=m?v(l)?h[l]:u[l]:_()||!t.k?l.value:u[t.k];if(i)J(w)&&Rl(w,r);else if(J(w))w.includes(r)||w.push(r);else if(m)u[l]=[r],v(l)&&(h[l]=u[l]);else{const O=[r];_(l,t.k)&&(l.value=O),t.k&&(u[t.k]=O)}}else m?(u[l]=o,v(l)&&(h[l]=o)):C&&(_(l,t.k)&&(l.value=o),t.k&&(u[t.k]=o))};if(o){const w=()=>{A(),Yr.delete(t)};w.id=-1,Yr.set(t,w),ut(w,n)}else tu(t),A()}}}function tu(t){const e=Yr.get(t);e&&(e.flags|=8,Yr.delete(t))}No().requestIdleCallback;No().cancelIdleCallback;const Ds=t=>!!t.type.__asyncLoader,Bo=t=>t.type.__isKeepAlive;function Dm(t,e){$d(t,"a",e)}function Lm(t,e){$d(t,"da",e)}function $d(t,e,n=ot){const s=t.__wdc||(t.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return t()});if(Ui(e,s,n),n){let i=n.parent;for(;i&&i.parent;)Bo(i.parent.vnode)&&Fm(s,e,n,i),i=i.parent}}function Fm(t,e,n,s){const i=Ui(e,t,s,!0),r=Ui("um",()=>Rl(s[e],i),n);r.flags=16}function Ui(t,e,n=ot,s=!1){if(n){const i=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{en();const a=ir(n),l=Pt(e,n,t,o);return a(),tn(),l});return s?i.unshift(r):i.push(r),r}}const Cn=t=>(e,n=ot)=>{(!Vi||t==="sp")&&Ui(t,(...s)=>e(...s),n)},Um=Cn("bm"),Ho=Cn("m"),$m=Cn("bu"),Bm=Cn("u"),Hl=Cn("bum"),Hm=Cn("um"),Vm=Cn("sp"),Wm=Cn("rtg"),jm=Cn("rtc");function zm(t,e=ot){Ui("ec",t,e)}const Km="components",Bd=Symbol.for("v-ndc");function Gm(t){return $e(t)?qm(Km,t,!1)||t:t||Bd}function qm(t,e,n=!0,s=!1){const i=st||ot;if(i){const r=i.type;{const a=O_(r,!1);if(a&&(a===e||a===ft(e)||a===Po(ft(e))))return r}const o=nu(i[t]||r[t],e)||nu(i.appContext[t],e);return!o&&s?r:o}}function nu(t,e){return t&&(t[e]||t[ft(e)]||t[Po(ft(e))])}function Ye(t,e,n,s){let i;const r=n,o=J(t);if(o||$e(t)){const a=o&&$t(t);let l=!1,c=!1;a&&(l=!bt(t),c=Vt(t),t=Oo(t)),i=new Array(t.length);for(let u=0,h=t.length;u<h;u++)i[u]=e(l?c?$n(It(t[u])):It(t[u]):t[u],u,void 0,r)}else if(typeof t=="number")if(!Number.isInteger(t)||t<0)i=[];else{i=new Array(t);for(let a=0;a<t;a++)i[a]=e(a+1,a,void 0,r)}else if(xe(t))if(t[Symbol.iterator])i=Array.from(t,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(t);i=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];i[l]=e(t[u],u,l,r)}}else i=[];return i}function Ym(t,e,n,s,i,r){if(n==null&&(n={}),st.ce||st.parent&&Ds(st.parent)&&st.parent.ce){const c=n,u=Object.keys(c).length>0;return P(),Bi(re,null,[H("slot",c,s)],u?-2:64)}let o=t[e];o&&o._c&&(o._d=!1);const a=vn.length;P();let l;try{const c=o&&Hd(o(n)),u=n.key||r||c&&c.key;l=Bi(re,{key:(u&&!Et(u)?u:`_${e}`)+(!c&&s?"_fb":"")},c||(s?s():[]),c&&t._===1?64:-2)}catch(c){for(let u=vn.length;u>a;u--)jl();throw c}finally{o&&o._c&&(o._d=!0)}return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function Hd(t){return t.some(e=>Vs(e)?!(e.type===it||e.type===re&&!Hd(e.children)):!0)?t:null}const Ya=t=>t?cf(t)?jo(t):Ya(t.parent):null,Si=Je(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Ya(t.parent),$root:t=>Ya(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Wd(t),$forceUpdate:t=>t.f||(t.f=()=>{Uo(t.update)}),$nextTick:t=>t.n||(t.n=Kr.bind(t.proxy)),$watch:t=>Rm.bind(t)}),ya=(t,e)=>t!==Ne&&!t.__isScriptSetup&&be(t,e),Jm={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:i,props:r,accessCache:o,type:a,appContext:l}=t;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return s[e];case 2:return i[e];case 4:return n[e];case 3:return r[e]}else{if(ya(s,e))return o[e]=1,s[e];if(i!==Ne&&be(i,e))return o[e]=2,i[e];if(be(r,e))return o[e]=3,r[e];if(n!==Ne&&be(n,e))return o[e]=4,n[e];Ja&&(o[e]=0)}}const c=Si[e];let u,h;if(c)return e==="$attrs"&&nt(t.attrs,"get",""),c(t);if((u=a.__cssModules)&&(u=u[e]))return u;if(n!==Ne&&be(n,e))return o[e]=4,n[e];if(h=l.config.globalProperties,be(h,e))return h[e]},set({_:t},e,n){const{data:s,setupState:i,ctx:r}=t;return ya(i,e)?(i[e]=n,!0):s!==Ne&&be(s,e)?(s[e]=n,!0):be(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:i,props:r,type:o}},a){let l;return!!(n[a]||t!==Ne&&a[0]!=="$"&&be(t,a)||ya(e,a)||be(r,a)||be(s,a)||be(Si,a)||be(i.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:be(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function su(t){return J(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let Ja=!0;function Qm(t){const e=Wd(t),n=t.proxy,s=t.ctx;Ja=!1,e.beforeCreate&&iu(e.beforeCreate,t,"bc");const{data:i,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:d,beforeUpdate:v,updated:_,activated:m,deactivated:C,beforeDestroy:A,beforeUnmount:w,destroyed:O,unmounted:W,render:G,renderTracked:K,renderTriggered:X,errorCaptured:I,serverPrefetch:M,expose:j,inheritAttrs:ie,components:B,directives:ge,filters:Fe}=e;if(c&&Xm(c,s,null),o)for(const ce in o){const Se=o[ce];oe(Se)&&(s[ce]=Se.bind(n))}if(i){const ce=i.call(n,n);xe(ce)&&(t.data=Do(ce))}if(Ja=!0,r)for(const ce in r){const Se=r[ce],rn=oe(Se)?Se.bind(n,n):oe(Se.get)?Se.get.bind(n,n):Xt,E=!oe(Se)&&oe(Se.set)?Se.set.bind(n):Xt,y=Le({get:rn,set:E});Object.defineProperty(s,ce,{enumerable:!0,configurable:!0,get:()=>y.value,set:z=>y.value=z})}if(a)for(const ce in a)Vd(a[ce],s,n,ce);if(l){const ce=oe(l)?l.call(n):l;Reflect.ownKeys(ce).forEach(Se=>{Tm(Se,ce[Se])})}u&&iu(u,t,"c");function ve(ce,Se){J(Se)?Se.forEach(rn=>ce(rn.bind(n))):Se&&ce(Se.bind(n))}if(ve(Um,h),ve(Ho,d),ve($m,v),ve(Bm,_),ve(Dm,m),ve(Lm,C),ve(zm,I),ve(jm,K),ve(Wm,X),ve(Hl,w),ve(Hm,W),ve(Vm,M),J(j))if(j.length){const ce=t.exposed||(t.exposed={});j.forEach(Se=>{Object.defineProperty(ce,Se,{get:()=>n[Se],set:rn=>n[Se]=rn,enumerable:!0})})}else t.exposed||(t.exposed={});G&&t.render===Xt&&(t.render=G),ie!=null&&(t.inheritAttrs=ie),B&&(t.components=B),ge&&(t.directives=ge),M&&Ud(t)}function Xm(t,e,n=Xt){J(t)&&(t=Qa(t));for(const s in t){const i=t[s];let r;xe(i)?"default"in i?r=wi(i.from||s,i.default,!0):r=wi(i.from||s):r=wi(i),je(r)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[s]=r}}function iu(t,e,n){Pt(J(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function Vd(t,e,n,s){let i=s.includes(".")?Md(n,s):()=>n[s];if($e(t)){const r=e[t];oe(r)&&Os(i,r)}else if(oe(t))Os(i,t.bind(n));else if(xe(t))if(J(t))t.forEach(r=>Vd(r,e,n,s));else{const r=oe(t.handler)?t.handler.bind(n):e[t.handler];oe(r)&&Os(i,r,t)}}function Wd(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:i,optionsCache:r,config:{optionMergeStrategies:o}}=t.appContext,a=r.get(e);let l;return a?l=a:!i.length&&!n&&!s?l=e:(l={},i.length&&i.forEach(c=>Jr(l,c,o,!0)),Jr(l,e,o)),xe(e)&&r.set(e,l),l}function Jr(t,e,n,s=!1){const{mixins:i,extends:r}=e;r&&Jr(t,r,n,!0),i&&i.forEach(o=>Jr(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const a=Zm[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const Zm={data:ru,props:ou,emits:ou,methods:mi,computed:mi,beforeCreate:ct,created:ct,beforeMount:ct,mounted:ct,beforeUpdate:ct,updated:ct,beforeDestroy:ct,beforeUnmount:ct,destroyed:ct,unmounted:ct,activated:ct,deactivated:ct,errorCaptured:ct,serverPrefetch:ct,components:mi,directives:mi,watch:t_,provide:ru,inject:e_};function ru(t,e){return e?t?function(){return Je(oe(t)?t.call(this,this):t,oe(e)?e.call(this,this):e)}:e:t}function e_(t,e){return mi(Qa(t),Qa(e))}function Qa(t){if(J(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function ct(t,e){return t?[...new Set([].concat(t,e))]:e}function mi(t,e){return t?Je(Object.create(null),t,e):e}function ou(t,e){return t?J(t)&&J(e)?[...new Set([...t,...e])]:Je(Object.create(null),su(t),su(e??{})):e}function t_(t,e){if(!t)return e;if(!e)return t;const n=Je(Object.create(null),t);for(const s in e)n[s]=ct(t[s],e[s]);return n}function jd(){return{app:null,config:{isNativeTag:ed,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let n_=0;function s_(t,e){return function(s,i=null){oe(s)||(s=Je({},s)),i!=null&&!xe(i)&&(i=null);const r=jd(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:n_++,_component:s,_props:i,_container:null,_context:r,_instance:null,version:F_,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&oe(u.install)?(o.add(u),u.install(c,...h)):oe(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,d){if(!l){const v=c._ceVNode||H(s,i);return v.appContext=r,d===!0?d="svg":d===!1&&(d=void 0),t(v,u,d),l=!0,c._container=u,u.__vue_app__=c,jo(v.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Pt(a,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=hs;hs=c;try{return u()}finally{hs=h}}};return c}}let hs=null;const i_=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${ft(e)}Modifiers`]||t[`${Kn(e)}Modifiers`];function r_(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||Ne;let i=n;const r=e.startsWith("update:"),o=r&&i_(s,e.slice(7));o&&(o.trim&&(i=n.map(u=>$e(u)?u.trim():u)),o.number&&(i=i.map(Pl)));let a,l=s[a=ha(e)]||s[a=ha(ft(e))];!l&&r&&(l=s[a=ha(Kn(e))]),l&&Pt(l,t,6,i);const c=s[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,Pt(c,t,6,i)}}const o_=new WeakMap;function zd(t,e,n=!1){const s=n?o_:e.emitsCache,i=s.get(t);if(i!==void 0)return i;const r=t.emits;let o={},a=!1;if(!oe(t)){const l=c=>{const u=zd(c,e,!0);u&&(a=!0,Je(o,u))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!r&&!a?(xe(t)&&s.set(t,null),null):(J(r)?r.forEach(l=>o[l]=null):Je(o,r),xe(t)&&s.set(t,o),o)}function Vo(t,e){return!t||!xo(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),be(t,e[0].toLowerCase()+e.slice(1))||be(t,Kn(e))||be(t,e))}function au(t){const{type:e,vnode:n,proxy:s,withProxy:i,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:d,setupState:v,ctx:_,inheritAttrs:m}=t,C=Gr(t);let A,w;try{if(n.shapeFlag&4){const W=i||s,G=W;A=qt(c.call(G,W,u,h,v,d,_)),w=a}else{const W=e;A=qt(W.length>1?W(h,{attrs:a,slots:o,emit:l}):W(h,null)),w=e.props?a:a_(a)}}catch(W){vn.length=0,Fo(W,t,1),A=H(it)}let O=A;if(w&&m!==!1){const W=Object.keys(w),{shapeFlag:G}=O;W.length&&G&7&&(r&&W.some(ko)&&(w=l_(w,r)),O=Bn(O,w,!1,!0))}if(n.dirs&&(O=Bn(O,null,!1,!0),O.dirs=O.dirs?O.dirs.concat(n.dirs):n.dirs),n.transition){const W=$o(O.type)&&qr(O)||O;us(W,n.transition)}return A=O,Gr(C),A}function Kd(t,e=!0){let n;for(let s=0;s<t.length;s++){const i=t[s];if(Vs(i)){if(i.type!==it||i.children==="v-if"){if(n)return;n=i}}else return}return n}const a_=t=>{let e;for(const n in t)(n==="class"||n==="style"||xo(n))&&((e||(e={}))[n]=t[n]);return e},l_=(t,e)=>{const n={};for(const s in t)(!ko(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function c_(t,e,n){const{props:s,children:i,component:r}=t,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?lu(s,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const d=u[h];if(Gd(o,s,d)&&!Vo(c,d))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:s===o?!1:s?o?lu(s,o,c):!0:!!o;return!1}function lu(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let i=0;i<s.length;i++){const r=s[i];if(!be(t,r)||Gd(e,t,r)&&!Vo(n,r))return!0}return!1}function Gd(t,e,n){const s=t[n],i=e[n];return n==="style"&&xe(s)&&xe(i)?!Mo(s,i):s!==i}function u_({vnode:t,parent:e,suspense:n},s){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.suspense.vnode.el=i.el=s,t=i),i===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const qd={},Yd=()=>Object.create(qd),Jd=t=>Object.getPrototypeOf(t)===qd;function h_(t,e,n,s=!1){const i={},r=Yd();t.propsDefaults=Object.create(null),Qd(t,e,i,r);for(const o in t.propsOptions[0])o in i||(i[o]=void 0);n?t.props=s?i:hm(i):t.type.props?t.props=i:t.props=r,t.attrs=r}function d_(t,e,n,s){const{props:i,attrs:r,vnode:{patchFlag:o}}=t,a=ye(i),[l]=t.propsOptions;let c=!1;if((s||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let h=0;h<u.length;h++){let d=u[h];if(Vo(t.emitsOptions,d))continue;const v=e[d];if(l)if(be(r,d))v!==r[d]&&(r[d]=v,c=!0);else{const _=ft(d);i[_]=Xa(l,a,_,v,t,!1)}else v!==r[d]&&(r[d]=v,c=!0)}}}else{Qd(t,e,i,r)&&(c=!0);let u;for(const h in a)(!e||!be(e,h)&&((u=Kn(h))===h||!be(e,u)))&&(l?n&&(n[h]!==void 0||n[u]!==void 0)&&(i[h]=Xa(l,a,h,void 0,t,!0)):delete i[h]);if(r!==a)for(const h in r)(!e||!be(e,h))&&(delete r[h],c=!0)}c&&fn(t.attrs,"set","")}function Qd(t,e,n,s){const[i,r]=t.propsOptions;let o=!1,a;if(e)for(let l in e){if(yi(l))continue;const c=e[l];let u;i&&be(i,u=ft(l))?!r||!r.includes(u)?n[u]=c:(a||(a={}))[u]=c:Vo(t.emitsOptions,l)||(!(l in s)||c!==s[l])&&(s[l]=c,o=!0)}if(r){const l=ye(n),c=a||Ne;for(let u=0;u<r.length;u++){const h=r[u];n[h]=Xa(i,l,h,c[h],t,!be(c,h))}}return o}function Xa(t,e,n,s,i,r){const o=t[n];if(o!=null){const a=be(o,"default");if(a&&s===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&oe(l)){const{propsDefaults:c}=i;if(n in c)s=c[n];else{const u=ir(i);s=c[n]=l.call(null,e),u()}}else s=l;i.ce&&i.ce._setProp(n,s)}o[0]&&(r&&!a?s=!1:o[1]&&(s===""||s===Kn(n))&&(s=!0))}return s}const f_=new WeakMap;function Xd(t,e,n=!1){const s=n?f_:e.propsCache,i=s.get(t);if(i)return i;const r=t.props,o={},a=[];let l=!1;if(!oe(t)){const u=h=>{l=!0;const[d,v]=Xd(h,e,!0);Je(o,d),v&&a.push(...v)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!r&&!l)return xe(t)&&s.set(t,rs),rs;if(J(r))for(let u=0;u<r.length;u++){const h=ft(r[u]);cu(h)&&(o[h]=Ne)}else if(r)for(const u in r){const h=ft(u);if(cu(h)){const d=r[u],v=o[h]=J(d)||oe(d)?{type:d}:Je({},d),_=v.type;let m=!1,C=!0;if(J(_))for(let A=0;A<_.length;++A){const w=_[A],O=oe(w)&&w.name;if(O==="Boolean"){m=!0;break}else O==="String"&&(C=!1)}else m=oe(_)&&_.name==="Boolean";v[0]=m,v[1]=C,(m||be(v,"default"))&&a.push(h)}}const c=[o,a];return xe(t)&&s.set(t,c),c}function cu(t){return t[0]!=="$"&&!yi(t)}const Vl=t=>t==="_"||t==="_ctx"||t==="$stable",Wl=t=>J(t)?t.map(qt):[qt(t)],p_=(t,e,n)=>{if(e._n)return e;const s=Ke((...i)=>Wl(e(...i)),n);return s._c=!1,s},Zd=(t,e,n)=>{const s=t._ctx;for(const i in t){if(Vl(i))continue;const r=t[i];if(oe(r))e[i]=p_(i,r,s);else if(r!=null){const o=Wl(r);e[i]=()=>o}}},ef=(t,e)=>{const n=Wl(e);t.slots.default=()=>n},tf=(t,e,n)=>{for(const s in e)(n||!Vl(s))&&(t[s]=e[s])},g_=(t,e,n)=>{const s=t.slots=Yd();if(t.vnode.shapeFlag&32){const i=e._;i?(tf(s,e,n),n&&id(s,"_",i,!0)):Zd(e,s)}else e&&ef(t,e)},m_=(t,e,n)=>{const{vnode:s,slots:i}=t;let r=!0,o=Ne;if(s.shapeFlag&32){const a=e._;a?n&&a===1?r=!1:tf(i,e,n):(r=!e.$stable,Zd(e,i)),o=e}else e&&(ef(t,e),o={default:1});if(r)for(const a in i)!Vl(a)&&o[a]==null&&delete i[a]},ut=C_;function __(t){return y_(t)}function y_(t,e){const n=No();n.__VUE__=!0;const{insert:s,remove:i,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:d,setScopeId:v=Xt,insertStaticContent:_}=t,m=(f,p,S,T=null,x=null,R=null,L=void 0,F=null,U=!!p.dynamicChildren)=>{if(f===p)return;f&&!ss(f,p)&&(T=Q(f),z(f,x,R,!0),f=null),p.patchFlag===-2&&(U=!1,p.dynamicChildren=null),p.dynamicChildren&&f&&f.dynamicChildren&&f.dynamicChildren.hasOnce&&(p.dynamicChildren===rs&&(p.dynamicChildren=[]),p.dynamicChildren.hasOnce=!0);const{type:k,ref:q,shapeFlag:V}=p;switch(k){case Wo:C(f,p,S,T);break;case it:A(f,p,S,T);break;case Ii:f==null&&w(p,S,T,L);break;case re:B(f,p,S,T,x,R,L,F,U);break;default:V&1?G(f,p,S,T,x,R,L,F,U):V&6?ge(f,p,S,T,x,R,L,F,U):(V&64||V&128)&&k.process(f,p,S,T,x,R,L,F,U,we)}q!=null&&x?Ci(q,f&&f.ref,R,p||f,!p):q==null&&f&&f.ref!=null&&Ci(f.ref,null,R,f,!0)},C=(f,p,S,T)=>{if(f==null)s(p.el=a(p.children),S,T);else{const x=p.el=f.el;p.children!==f.children&&c(x,p.children)}},A=(f,p,S,T)=>{f==null?s(p.el=l(p.children||""),S,T):p.el=f.el},w=(f,p,S,T)=>{[f.el,f.anchor]=_(f.children,p,S,T,f.el,f.anchor)},O=({el:f,anchor:p},S,T)=>{let x;for(;f&&f!==p;)x=d(f),s(f,S,T),f=x;s(p,S,T)},W=({el:f,anchor:p})=>{let S;for(;f&&f!==p;)S=d(f),i(f),f=S;i(p)},G=(f,p,S,T,x,R,L,F,U)=>{if(p.type==="svg"?L="svg":p.type==="math"&&(L="mathml"),f==null)K(p,S,T,x,R,L,F,U);else{const k=f.el&&f.el._isVueCE?f.el:null;try{k&&k._beginPatch(),M(f,p,x,R,L,F,U)}finally{k&&k._endPatch()}}},K=(f,p,S,T,x,R,L,F)=>{let U,k;const{props:q,shapeFlag:V,transition:Y,dirs:te}=f;if(U=f.el=o(f.type,R,q&&q.is,q),V&8?u(U,f.children):V&16&&I(f.children,U,null,T,x,va(f,R),L,F),te&&qn(f,null,T,"created"),X(U,f,f.scopeId,L,T),q){for(const Ee in q)Ee!=="value"&&!yi(Ee)&&r(U,Ee,null,q[Ee],R,T);"value"in q&&r(U,"value",null,q.value,R),(k=q.onVnodeBeforeMount)&&zt(k,T,f)}te&&qn(f,null,T,"beforeMount");const _e=v_(x,Y);_e?Y.beforeEnter(U):Y&&!Y.persisted&&(U[w_]=!0),s(U,p,S),((k=q&&q.onVnodeMounted)||_e||te)&&ut(()=>{try{k&&zt(k,T,f),_e&&Y.enter(U),te&&qn(f,null,T,"mounted")}finally{}},x)},X=(f,p,S,T,x)=>{if(S&&v(f,S),T)for(let R=0;R<T.length;R++)v(f,T[R]);if(x){let R=x.subTree;if(p===R||rf(R.type)&&(R.ssContent===p||R.ssFallback===p)){const L=x.vnode;X(f,L,L.scopeId,L.slotScopeIds,x.parent)}}},I=(f,p,S,T,x,R,L,F,U=0)=>{for(let k=U;k<f.length;k++){const q=f[k]=F?Yt(f[k]):qt(f[k]);m(null,q,p,S,T,x,R,L,F)}},M=(f,p,S,T,x,R,L)=>{const F=p.el=f.el;let{patchFlag:U,dynamicChildren:k,dirs:q}=p;U|=f.patchFlag&16;const V=f.props||Ne,Y=p.props||Ne;let te;if(S&&Yn(S,!1),(te=Y.onVnodeBeforeUpdate)&&zt(te,S,p,f),q&&qn(p,f,S,"beforeUpdate"),S&&Yn(S,!0),k&&(!f.dynamicChildren||f.dynamicChildren.length!==k.length)&&(U=0,L=!1,k=null),(V.innerHTML&&Y.innerHTML==null||V.textContent&&Y.textContent==null)&&u(F,""),k?j(f.dynamicChildren,k,F,S,T,va(p,x),R):L||Se(f,p,F,null,S,T,va(p,x),R,!1),U>0){if(U&16)ie(F,V,Y,S,x);else if(U&2&&V.class!==Y.class&&r(F,"class",null,Y.class,x),U&4&&r(F,"style",V.style,Y.style,x),U&8){const _e=p.dynamicProps;for(let Ee=0;Ee<_e.length;Ee++){const Ie=_e[Ee],ze=V[Ie],Ge=Y[Ie];(Ge!==ze||Ie==="value")&&r(F,Ie,ze,Ge,x,S)}}U&1&&f.children!==p.children&&u(F,p.children)}else!L&&k==null&&ie(F,V,Y,S,x);((te=Y.onVnodeUpdated)||q)&&ut(()=>{te&&zt(te,S,p,f),q&&qn(p,f,S,"updated")},T)},j=(f,p,S,T,x,R,L)=>{for(let F=0;F<p.length;F++){const U=f[F],k=p[F],q=U.el||Ei(U),V=q&&(U.type===re||!ss(U,k)||U.shapeFlag&198)?h(q):S;m(U,k,V,null,T,x,R,L,!0)}},ie=(f,p,S,T,x)=>{if(p!==S){if(p!==Ne)for(const R in p)!yi(R)&&!(R in S)&&r(f,R,p[R],null,x,T);for(const R in S){if(yi(R))continue;const L=S[R],F=p[R];L!==F&&R!=="value"&&r(f,R,F,L,x,T)}"value"in S&&r(f,"value",p.value,S.value,x)}},B=(f,p,S,T,x,R,L,F,U)=>{const k=p.el=f?f.el:a(""),q=p.anchor=f?f.anchor:a("");let{patchFlag:V,dynamicChildren:Y,slotScopeIds:te}=p;te&&(F=F?F.concat(te):te),f==null?(s(k,S,T),s(q,S,T),I(p.children||[],S,q,x,R,L,F,U)):V>0&&V&64&&Y&&f.dynamicChildren&&f.dynamicChildren.length===Y.length?(j(f.dynamicChildren,Y,S,x,R,L,F),(p.key!=null||x&&p===x.subTree)&&nf(f,p,!0)):Se(f,p,S,q,x,R,L,F,U)},ge=(f,p,S,T,x,R,L,F,U)=>{p.slotScopeIds=F,f==null?p.shapeFlag&512?x.ctx.activate(p,S,T,L,U):Fe(p,S,T,x,R,L,U):lt(f,p,U)},Fe=(f,p,S,T,x,R,L)=>{const F=f.component=A_(f,T,x);if(Bo(f)&&(F.ctx.renderer=we),R_(F,!1,L),F.asyncDep){if(x&&x.registerDep(F,ve,L,R),!f.el){const U=F.subTree=H(it);A(null,U,p,S),f.placeholder=U.el}}else ve(F,f,p,S,x,R,L)},lt=(f,p,S)=>{const T=p.component=f.component;if(c_(f,p,S))if(T.asyncDep&&!T.asyncResolved){p.el=f.el,p.placeholder=f.placeholder,ce(T,p,S);return}else T.next=p,T.update();else p.el=f.el,p.placeholder=f.placeholder,T.vnode=p},ve=(f,p,S,T,x,R,L)=>{const F=()=>{if(f.isMounted){let{next:V,bu:Y,u:te,parent:_e,vnode:Ee}=f;{const _t=sf(f);if(_t){V&&(V.el=Ee.el,ce(f,V,L)),_t.asyncDep.then(()=>{const Nt=()=>{f.job.flags&8||(x&&x.pendingBranch?ut(Nt,x):k())};Nt.flags=48,ut(Nt,x)});return}}let Ie=V,ze;Yn(f,!1),V?(V.el=Ee.el,ce(f,V,L)):V=Ee,Y&&Nr(Y),(ze=V.props&&V.props.onVnodeBeforeUpdate)&&zt(ze,_e,V,Ee),Yn(f,!0);const Ge=au(f),mt=f.subTree;f.subTree=Ge,m(mt,Ge,h(mt.el||Ei(mt)),Q(mt),f,x,R),V.el=Ge.el,Ie===null&&u_(f,Ge.el),te&&ut(te,x),(ze=V.props&&V.props.onVnodeUpdated)&&ut(()=>zt(ze,_e,V,Ee),x)}else{let V;const{el:Y,props:te}=p,{bm:_e,m:Ee,parent:Ie,root:ze,type:Ge}=f,mt=Ds(p);Yn(f,!1),_e&&Nr(_e),!mt&&(V=te&&te.onVnodeBeforeMount)&&zt(V,Ie,p),Yn(f,!0);{ze.ce&&ze.ce._hasShadowRoot()&&ze.ce._injectChildStyle(Ge,f.parent?f.parent.type:void 0);const _t=f.subTree=au(f);m(null,_t,S,T,f,x,R),p.el=_t.el}if(Ee&&ut(Ee,x),!mt&&(V=te&&te.onVnodeMounted)){const _t=p;ut(()=>zt(V,Ie,_t),x)}(p.shapeFlag&256||Ie&&Ds(Ie.vnode)&&Ie.vnode.shapeFlag&256)&&f.a&&ut(f.a,x),f.isMounted=!0,p=S=T=null}};f.scope.on();const U=f.effect=new ud(F);f.scope.off();const k=f.update=U.run.bind(U),q=f.job=U.runIfDirty.bind(U);q.i=f,q.id=f.uid,U.scheduler=()=>Uo(q),Yn(f,!0),k()},ce=(f,p,S)=>{p.component=f;const T=f.vnode.props;f.vnode=p,f.next=null,d_(f,p.props,T,S),m_(f,p.children,S),en(),kd(f),tn()},Se=(f,p,S,T,x,R,L,F,U=!1)=>{const k=f&&f.children,q=f?f.shapeFlag:0,V=p.children,{patchFlag:Y,shapeFlag:te}=p;if(Y>0){if(Y&128){E(k,V,S,T,x,R,L,F,U);return}else if(Y&256){rn(k,V,S,T,x,R,L,F,U);return}}te&8?(q&16&&le(k,x,R),V!==k&&u(S,V)):q&16?te&16?E(k,V,S,T,x,R,L,F,U):le(k,x,R,!0):(q&8&&u(S,""),te&16&&I(V,S,T,x,R,L,F,U))},rn=(f,p,S,T,x,R,L,F,U)=>{f=f||rs,p=p||rs;const k=f.length,q=p.length,V=Math.min(k,q);let Y;for(Y=0;Y<V;Y++){const te=p[Y]=U?Yt(p[Y]):qt(p[Y]);m(f[Y],te,S,null,x,R,L,F,U)}k>q?le(f,x,R,!0,!1,V):I(p,S,T,x,R,L,F,U,V)},E=(f,p,S,T,x,R,L,F,U)=>{let k=0;const q=p.length;let V=f.length-1,Y=q-1;for(;k<=V&&k<=Y;){const te=f[k],_e=p[k]=U?Yt(p[k]):qt(p[k]);if(ss(te,_e))m(te,_e,S,null,x,R,L,F,U);else break;k++}for(;k<=V&&k<=Y;){const te=f[V],_e=p[Y]=U?Yt(p[Y]):qt(p[Y]);if(ss(te,_e))m(te,_e,S,null,x,R,L,F,U);else break;V--,Y--}if(k>V){if(k<=Y){const te=Y+1,_e=te<q?p[te].el:T;for(;k<=Y;)m(null,p[k]=U?Yt(p[k]):qt(p[k]),S,_e,x,R,L,F,U),k++}}else if(k>Y)for(;k<=V;)z(f[k],x,R,!0),k++;else{const te=k,_e=k,Ee=new Map;for(k=_e;k<=Y;k++){const wt=p[k]=U?Yt(p[k]):qt(p[k]);wt.key!=null&&Ee.set(wt.key,k)}let Ie,ze=0;const Ge=Y-_e+1;let mt=!1,_t=0;const Nt=new Array(Ge);for(k=0;k<Ge;k++)Nt[k]=0;for(k=te;k<=V;k++){const wt=f[k];if(ze>=Ge){z(wt,x,R,!0);continue}let jt;if(wt.key!=null)jt=Ee.get(wt.key);else for(Ie=_e;Ie<=Y;Ie++)if(Nt[Ie-_e]===0&&ss(wt,p[Ie])){jt=Ie;break}jt===void 0?z(wt,x,R,!0):(Nt[jt-_e]=k+1,jt>=_t?_t=jt:mt=!0,m(wt,p[jt],S,null,x,R,L,F,U),ze++)}const yr=mt?b_(Nt):rs;for(Ie=yr.length-1,k=Ge-1;k>=0;k--){const wt=_e+k,jt=p[wt],jc=p[wt+1],zc=wt+1<q?jc.el||Ei(jc):T;Nt[k]===0?m(null,jt,S,zc,x,R,L,F,U):mt&&(Ie<0||k!==yr[Ie]?y(jt,S,zc,2):Ie--)}}},y=(f,p,S,T,x=null)=>{const{el:R,type:L,transition:F,children:U,shapeFlag:k}=f;if(k&6){y(f.component.subTree,p,S,T);return}if(k&128){f.suspense.move(p,S,T);return}if(k&64){L.move(f,p,S,we);return}if(L===re){s(R,p,S);for(let V=0;V<U.length;V++)y(U[V],p,S,T);s(f.anchor,p,S);return}if(L===Ii){O(f,p,S);return}if(T!==2&&k&1&&F)if(T===0)F.persisted&&!R[Ct]?s(R,p,S):(F.beforeEnter(R),s(R,p,S),ut(()=>F.enter(R),x));else{const{leave:V,delayLeave:Y,afterLeave:te}=F,_e=()=>{f.ctx.isUnmounted?i(R):s(R,p,S)},Ee=()=>{const Ie=R._isLeaving||!!R[Ct];R._isLeaving&&R[Ct](!0),F.persisted&&!Ie?_e():V(R,()=>{_e(),te&&te()})};Y?Y(R,_e,Ee):Ee()}else s(R,p,S)},z=(f,p,S,T=!1,x=!1)=>{const{type:R,props:L,ref:F,children:U,dynamicChildren:k,shapeFlag:q,patchFlag:V,dirs:Y,cacheIndex:te,memo:_e}=f;if((V===-2||k&&k.hasOnce)&&(x=!1),F!=null&&(en(),Ci(F,null,S,f,!0),tn()),te!=null&&(!f.ctx||f.ctx===p)&&(p.renderCache[te]=void 0),q&256&&p.ctx.deactivate(f))return;const Ee=q&1&&Y,Ie=!Ds(f);let ze;if(Ie&&(ze=L&&L.onVnodeBeforeUnmount)&&zt(ze,p,f),q&6)ue(f.component,S,T);else{if(q&128){f.suspense.unmount(S,T);return}Ee&&qn(f,null,p,"beforeUnmount"),q&64?f.type.remove(f,p,S,we,T):k&&!k.hasOnce&&(R!==re||V>0&&V&64)?le(k,p,S,!1,!0):(R===re&&V&384||!x&&q&16)&&le(U,p,S),T&&se(f)}const Ge=_e!=null&&te==null;(Ie&&(ze=L&&L.onVnodeUnmounted)||Ee||Ge)&&ut(()=>{ze&&zt(ze,p,f),Ee&&qn(f,null,p,"unmounted"),Ge&&(f.el=null)},S)},se=f=>{const{type:p,el:S,anchor:T,transition:x}=f,R=p===re;if(R&&!x){ae(S,T);return}if(p===Ii){W(f),x&&!x.persisted&&x.afterLeave&&x.afterLeave();return}const L=R?Fi(f):f,F=()=>{R?h(S)&&ae(S,T):i(S),x&&!x.persisted&&x.afterLeave&&x.afterLeave()};if(L&&L.shapeFlag&1&&x&&!x.persisted){const{leave:U,delayLeave:k}=x,q=L.el,V=()=>U(q,F);k?k(q,F,V):V()}else F()},ae=(f,p)=>{let S;for(;f!==p;)S=d(f),i(f),f=S;i(p)},ue=(f,p,S)=>{const{bum:T,scope:x,job:R,subTree:L,um:F,m:U,a:k}=f;uu(U),uu(k),T&&Nr(T),x.stop(),R?(R.flags|=8,z(L,f,p,S)):L&&(L.transition=f.vnode.transition,z(L,f,p,S)),F&&ut(F,p);const q=()=>{f.isUnmounted=!0};q.flags=16,ut(q,p)},le=(f,p,S,T=!1,x=!1,R=0)=>{for(let L=R;L<f.length;L++)z(f[L],p,S,T,x)},Q=f=>{if(f.shapeFlag&6)return Q(f.component.subTree);if(f.shapeFlag&128)return f.suspense.next();const p=d(f.anchor||f.el),S=p&&p[Pm];return S?d(S):p},he=(f,p,S)=>{const T=f&&p._vnode?void 0:f&&f.component?f.component.uid:k_();Im(()=>{f==null?p._vnode&&z(p._vnode,null,null,!0):m(p._vnode||null,f,p,null,null,null,S),p._vnode=f},T)},we={p:m,um:z,m:y,r:se,mt:Fe,mc:I,pc:Se,pbc:j,n:Q,o:t};return{render:he,hydrate:void 0,createApp:s_(he)}}function va({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Yn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function v_(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function nf(t,e,n=!1){const s=t.children,i=e.children;if(J(s)&&J(i))for(let r=0;r<s.length;r++){const o=s[r];let a=i[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[r]=Yt(i[r]),a.el=o.el),!n&&a.patchFlag!==-2&&nf(o,a)),a.type===Wo&&(a.patchFlag===-1&&(a=i[r]=Yt(a)),a.el=o.el),a.type===Ii&&(a=i[r]=Yt(a),a.el=o.el,a.anchor=o.anchor),a.type===it&&!a.el&&(a.el=o.el)}}function b_(t){const e=t.slice(),n=[0];let s,i,r,o,a;const l=t.length;for(s=0;s<l;s++){const c=t[s];if(c!==0){if(i=n[n.length-1],t[i]<c){e[s]=i,n.push(s);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,t[n[a]]<c?r=a+1:o=a;c<t[n[r]]&&(r>0&&(e[s]=n[r-1]),n[r]=s)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}function sf(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:sf(e)}function uu(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function Ei(t){if(t.placeholder)return t.placeholder;const e=t.component;if(e)return Ei(e.subTree);const n=t.suspense;return n&&n.activeBranch?Ei(n.activeBranch):null}const rf=t=>t.__isSuspense,w_=Symbol("_deferredEnter");function C_(t,e){e&&e.pendingBranch?J(t)?e.effects.push(...t):e.effects.push(t):Em(t)}const re=Symbol.for("v-fgt"),Wo=Symbol.for("v-txt"),it=Symbol.for("v-cmt"),Ii=Symbol.for("v-stc"),vn=[];let St=null;function P(t=!1){vn.push(St=t?null:[])}function jl(){vn.pop(),St=vn[vn.length-1]||null}let $i=1;function Qr(t,e=!1){$i+=t,t<0&&St&&e&&(St.hasOnce=!0)}function of(t){return t.dynamicChildren=$i>0?St||rs:null,jl(),$i>0&&St&&St.push(t),t}function N(t,e,n,s,i,r){return of(g(t,e,n,s,i,r,!0))}function Bi(t,e,n,s,i){return of(H(t,e,n,s,i,!0))}function Vs(t){return t?t.__v_isVNode===!0:!1}function ss(t,e){return t.type===e.type&&t.key===e.key}const af=({key:t})=>t??null,Or=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?$e(t)||je(t)||oe(t)?{i:st,r:t,k:e,f:!!n}:t:null);function g(t,e=null,n=null,s=0,i=null,r=t===re?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&af(e),ref:e&&Or(e),scopeId:Pd,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:s,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:st};return a?(Xr(l,n),r&128&&t.normalize(l)):n&&(l.shapeFlag|=$e(n)?8:16),$i>0&&!o&&St&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&St.push(l),l}const H=S_;function S_(t,e=null,n=null,s=0,i=null,r=!1){if((!t||t===Bd)&&(t=it),Vs(t)){const a=Bn(t,e,!0);if(n&&Xr(a,n),$i>0&&!r&&St){const l=a.shapeFlag&6?St.indexOf(t):-1;l>-1?St[l]=a:St.push(a)}return a.patchFlag=-2,a}if(D_(t)&&(t=t.__vccOpts),e){e=E_(e);let{class:a,style:l}=e;a&&!$e(a)&&(e.class=He(a)),xe(l)&&(Lo(l)&&!J(l)&&(l=Je({},l)),e.style=nr(l))}const o=$e(t)?1:rf(t)?128:$o(t)?64:xe(t)?4:oe(t)?2:0;return g(t,e,n,s,i,o,r,!0)}function E_(t){return t?Lo(t)?Je({},t):Jd(t)?Je({},t[hf]||t):t:null}function Bn(t,e,n=!1,s=!1){const{props:i,ref:r,patchFlag:o,children:a,transition:l}=t,c=e?T_(i||{},e):i,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&af(c),ref:e&&e.ref?n&&r?J(r)?r.concat(Or(e)):[r,Or(e)]:Or(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==re?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Bn(t.ssContent),ssFallback:t.ssFallback&&Bn(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce,cacheIndex:t.cacheIndex};return l&&s&&us(u,l.clone(u)),u}function Z(t=" ",e=0){return H(Wo,null,t,e)}function I_(t,e){const n=H(Ii,null,t);return n.staticCount=e,n}function ke(t="",e=!1){return e?(P(),Bi(it,null,t)):H(it,null,t)}function qt(t){return t==null||typeof t=="boolean"?H(it):J(t)?H(re,null,t.slice()):Vs(t)?Yt(t):H(Wo,null,String(t))}function Yt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Bn(t)}function Xr(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(J(e))n=16;else if(typeof e=="object")if(s&65){const i=e.default;i&&(i._c&&(i._d=!1),Xr(t,i()),i._c&&(i._d=!0));return}else{n=32;const i=e._;!i&&!Jd(e)?e._ctx=st:i===3&&st&&(st.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(oe(e)){if(s&65){Xr(t,{default:e});return}e={default:e,_ctx:st},n=32}else e=String(e),s&64?(n=16,e=[Z(e)]):n=8;t.children=e,t.shapeFlag|=n}function T_(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const i in s)if(i==="class")e.class!==s.class&&(e.class=He([e.class,s.class]));else if(i==="style")e.style=nr([e.style,s.style]);else if(xo(i)){const r=e[i],o=s[i];o&&r!==o&&!(J(r)&&r.includes(o))?e[i]=r?[].concat(r,o):o:o==null&&r==null&&!ko(i)&&(e[i]=o)}else i!==""&&(e[i]=s[i])}return e}function zt(t,e,n,s=null){Pt(t,e,7,[n,s])}const x_=jd();let lf=0;function k_(){return lf}function A_(t,e,n){const s=t.type,i=(e?e.appContext:t.appContext)||x_,r={uid:lf++,vnode:t,type:s,parent:e,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Nl(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(i.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Xd(s,i),emitsOptions:zd(s,i),emit:null,emitted:null,propsDefaults:Ne,inheritAttrs:s.inheritAttrs,ctx:Ne,data:Ne,props:Ne,attrs:Ne,slots:Ne,refs:Ne,setupState:Ne,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=r_.bind(null,r),t.ce&&t.ce(r),r}let ot=null;const zl=()=>ot||st;let Zr,Hi;{const t=No(),e=(n,s)=>{let i;return(i=t[n])||(i=t[n]=[]),i.push(s),r=>{i.length>1?i.forEach(o=>o(r)):i[0](r)}};Zr=e("__VUE_INSTANCE_SETTERS__",n=>ot=n),Hi=e("__VUE_SSR_SETTERS__",n=>Vi=n)}const ir=t=>{const e=ot;return Zr(t),t.scope.on(),()=>{t.scope.off(),Zr(e)}},hu=()=>{ot&&ot.scope.off(),Zr(null)};function cf(t){return t.vnode.shapeFlag&4}let Vi=!1;function R_(t,e=!1,n=!1){e&&Hi(e);const{props:s,children:i}=t.vnode,r=cf(t);h_(t,s,r,e),g_(t,i,n||e);const o=r?P_(t,e):void 0;return e&&Hi(!1),o}function P_(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Jm);const{setup:s}=n;if(s){en();const i=t.setupContext=s.length>1?M_(t):null,r=ir(t),o=sr(s,t,0,[t.props,i]),a=td(o);if(tn(),r(),(a||t.sp)&&!Ds(t)&&Ud(t),a){if(o.then(hu,hu),e)return o.then(l=>{Hi(!0);try{du(t,l,e)}finally{Hi(!1)}}).catch(l=>{Fo(l,t,0,void 0,!0),t.ssrRender=(c,u)=>u("<!---->")});t.asyncDep=o}else du(t,o)}else uf(t)}function du(t,e,n){oe(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:xe(e)&&(t.setupState=Id(e)),uf(t)}function uf(t,e,n){const s=t.type;t.render||(t.render=s.render||Xt);{const i=ir(t);en();try{Qm(t)}finally{tn(),i()}}}const hf=Symbol(),N_={get(t,e){return nt(t,"get",""),e===hf?t:t[e]}};function M_(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,N_),slots:t.slots,emit:t.emit,expose:e}}function jo(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(Id(Bl(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in Si)return Si[n](t)},has(e,n){return n in e||n in Si}})):t.proxy}function O_(t,e=!0){return oe(t)?t.displayName||t.name:t.name||e&&t.__name}function D_(t){return oe(t)&&"__vccOpts"in t}const Le=(t,e)=>vm(t,e,Vi);function L_(t,e,n){try{Qr(-1);const s=arguments.length;return s===2?xe(e)&&!J(e)?Vs(e)?H(t,null,[e]):H(t,e):H(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&Vs(n)&&(n=[n]),H(t,e,n))}finally{Qr(1)}}const F_="3.5.48";/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Za;const fu=typeof window<"u"&&window.trustedTypes;if(fu)try{Za=fu.createPolicy("vue",{createHTML:t=>t})}catch{}const df=Za?t=>Za.createHTML(t):t=>t,U_="http://www.w3.org/2000/svg",$_="http://www.w3.org/1998/Math/MathML",hn=typeof document<"u"?document:null,pu=hn&&hn.createElement("template"),B_={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const i=e==="svg"?hn.createElementNS(U_,t):e==="mathml"?hn.createElementNS($_,t):n?hn.createElement(t,{is:n}):hn.createElement(t);return t==="select"&&s&&s.multiple!=null&&i.setAttribute("multiple",s.multiple),i},createText:t=>hn.createTextNode(t),createComment:t=>hn.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>hn.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,i,r){const o=n?n.previousSibling:e.lastChild;if(i&&(i===r||i.nextSibling))for(;e.insertBefore(i.cloneNode(!0),n),!(i===r||!(i=i.nextSibling)););else{pu.innerHTML=df(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const a=pu.content;if(s==="svg"||s==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},En="transition",ci="animation",Wi=Symbol("_vtc"),ff={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},H_=Je({},Od,ff),V_=t=>(t.displayName="Transition",t.props=H_,t),Ti=V_((t,{slots:e})=>L_(Om,W_(t),e)),Jn=(t,e=[])=>{J(t)?t.forEach(n=>n(...e)):t&&t(...e)},gu=t=>t?J(t)?t.some(e=>e.length>1):t.length>1:!1;function W_(t){const e={};for(const B in t)B in ff||(e[B]=t[B]);if(t.css===!1)return e;const{name:n="v",type:s,duration:i,enterFromClass:r=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:h=`${n}-leave-from`,leaveActiveClass:d=`${n}-leave-active`,leaveToClass:v=`${n}-leave-to`}=t,_=j_(i),m=_&&_[0],C=_&&_[1],{onBeforeEnter:A,onEnter:w,onEnterCancelled:O,onLeave:W,onLeaveCancelled:G,onBeforeAppear:K=A,onAppear:X=w,onAppearCancelled:I=O}=e,M=(B,ge,Fe,lt)=>{B._enterResolve=void 0,B._enterCancelled=lt,Qn(B,ge?u:a),Qn(B,ge?c:o),Fe&&Fe()},j=(B,ge)=>{B._leaveResolve=void 0,B._isLeaving=!1,Qn(B,h),Qn(B,v),Qn(B,d),ge&&ge()},ie=B=>(ge,Fe)=>{const lt=B?X:w,ve=()=>{ge._enterResolve===ve&&M(ge,B,Fe)};ge._enterResolve=ve,Jn(lt,[ge,ve]),mu(()=>{Qn(ge,B?l:r),ge._enterResolve===ve&&(an(ge,B?u:a),gu(lt)||_u(ge,s,m,ve))})};return Je(e,{onBeforeEnter(B){Jn(A,[B]),an(B,r),an(B,o)},onBeforeAppear(B){Jn(K,[B]),an(B,l),an(B,c)},onEnter:ie(!1),onAppear:ie(!0),onLeave(B,ge){B._isLeaving=!0;const Fe=()=>{B._leaveResolve===Fe&&j(B,ge)};B._leaveResolve=Fe,an(B,h),B._enterCancelled?(an(B,d),bu(B)):(bu(B),an(B,d)),mu(()=>{B._leaveResolve===Fe&&(Qn(B,h),an(B,v),gu(W)||_u(B,s,C,Fe))}),Jn(W,[B,Fe])},onEnterCancelled(B){M(B,!1,void 0,!0),Jn(O,[B])},onAppearCancelled(B){M(B,!0,void 0,!0),Jn(I,[B])},onLeaveCancelled(B){j(B),Jn(G,[B])}})}function j_(t){if(t==null)return null;if(xe(t))return[ba(t.enter),ba(t.leave)];{const e=ba(t);return[e,e]}}function ba(t){return Ug(t)}function an(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[Wi]||(t[Wi]=new Set)).add(e)}function Qn(t,e){e.split(/\s+/).forEach(s=>s&&t.classList.remove(s));const n=t[Wi];n&&(n.delete(e),n.size||(t[Wi]=void 0))}function mu(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let z_=0;function _u(t,e,n,s){const i=t._endId=++z_,r=()=>{i===t._endId&&s()};if(n!=null)return setTimeout(r,n);const{type:o,timeout:a,propCount:l}=K_(t,e);if(!o)return s();const c=o+"end";let u=0;const h=()=>{t.removeEventListener(c,d),r()},d=v=>{v.target===t&&++u>=l&&h()};setTimeout(()=>{u<l&&h()},a+1),t.addEventListener(c,d)}function K_(t,e){const n=window.getComputedStyle(t),s=_=>(n[_]||"").split(", "),i=s(`${En}Delay`),r=s(`${En}Duration`),o=yu(i,r),a=s(`${ci}Delay`),l=s(`${ci}Duration`),c=yu(a,l);let u=null,h=0,d=0;e===En?o>0&&(u=En,h=o,d=r.length):e===ci?c>0&&(u=ci,h=c,d=l.length):(h=Math.max(o,c),u=h>0?o>c?En:ci:null,d=u?u===En?r.length:l.length:0);const v=u===En&&/\b(?:transform|all)(?:,|$)/.test(s(`${En}Property`).toString());return{type:u,timeout:h,propCount:d,hasTransform:v}}function yu(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,s)=>vu(n)+vu(t[s])))}function vu(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function bu(t){return(t?t.ownerDocument:document).body.offsetHeight}function G_(t,e,n){const s=t[Wi];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const wu=Symbol("_vod"),q_=Symbol("_vsh"),Y_=Symbol(""),J_=/(?:^|;)\s*display\s*:/;function Q_(t,e,n){const s=t.style,i=$e(n);let r=!1;if(n&&!i){if(e)if($e(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&_i(s,a,"")}else for(const o in e)n[o]==null&&_i(s,o,"");for(const o in n){o==="display"&&(r=!0);const a=n[o];a!=null?Z_(t,o,!$e(e)&&e?e[o]:void 0,a)||_i(s,o,a):_i(s,o,"")}}else if(i){if(e!==n){const o=s[Y_];o&&(n+=";"+o),s.cssText=n,r=J_.test(n)}}else e&&t.removeAttribute("style");wu in t&&((!i||e!==n)&&(t[wu]=r?s.display:""),t[q_]&&(s.display="none"))}const Cr=/\s*!important$/;function _i(t,e,n){if(J(n))n.forEach(s=>_i(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))Cr.test(n)?t.setProperty(e,n.replace(Cr,""),"important"):t.setProperty(e,n);else{const s=X_(t,e);Cr.test(n)?t.setProperty(Kn(s),n.replace(Cr,""),"important"):t[s]=n}}const Cu=["Webkit","Moz","ms"],wa={};function X_(t,e){const n=wa[e];if(n)return n;let s=ft(e);if(s!=="filter"&&s in t)return wa[e]=s;s=Po(s);for(let i=0;i<Cu.length;i++){const r=Cu[i]+s;if(r in t)return wa[e]=r}return e}function Z_(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&$e(s)&&n===s}const Su="http://www.w3.org/1999/xlink";function Eu(t,e,n,s,i,r=jg(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(Su,e.slice(6,e.length)):t.setAttributeNS(Su,e,n):n==null||r&&!rd(n)?t.removeAttribute(e):t.setAttribute(e,r?"":Et(n)?String(n):n)}function Iu(t,e,n,s,i){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?df(n):n);return}const r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=rd(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(i||e)}function Ns(t,e,n,s){t.addEventListener(e,n,s)}function ey(t,e,n,s){t.removeEventListener(e,n,s)}const Tu=Symbol("_vei");function ty(t,e,n,s,i=null){const r=t[Tu]||(t[Tu]={}),o=r[e];if(s&&o)o.value=s;else{const[a,l]=iy(e);if(s){const c=r[e]=ay(s,i);Ns(t,a,c,l)}else o&&(ey(t,a,o,l),r[e]=void 0)}}const ny=/(Once|Passive|Capture)$/,sy=/^on:?(?:Once|Passive|Capture)$/;function iy(t){let e,n;for(;(n=t.match(ny))&&!sy.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):Kn(t.slice(2)),e]}let Ca=0;const ry=Promise.resolve(),oy=()=>Ca||(ry.then(()=>Ca=0),Ca=Date.now());function ay(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const i=n.value;if(J(i)){const r=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{r.call(s),s._stopped=!0};const o=i.slice(),a=[s];for(let l=0;l<o.length&&!s._stopped;l++){const c=o[l];c&&Pt(c,e,5,a)}}else Pt(i,e,5,[s])};return n.value=t,n.attached=oy(),n}const xu=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,ly=(t,e,n,s,i,r)=>{const o=i==="svg";e==="class"?G_(t,s,o):e==="style"?Q_(t,n,s):xo(e)?ko(e)||ty(t,e,n,s,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):cy(t,e,s,o))?(Iu(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&Eu(t,e,s,o,r,e!=="value")):t._isVueCE&&(uy(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!$e(s)))?Iu(t,ft(e),s,r,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),Eu(t,e,s,o))};function cy(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&xu(e)&&oe(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const i=t.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return xu(e)&&$e(n)?!1:e in t}function uy(t,e){const n=t._def.props;if(!n)return!1;const s=ft(e);return Array.isArray(n)?n.some(i=>ft(i)===s):Object.keys(n).some(i=>ft(i)===s)}const ku=t=>{const e=t.props["onUpdate:modelValue"]||!1;return J(e)?n=>Nr(e,n):e};function hy(t){t.target.composing=!0}function Au(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Sr=Symbol("_assign"),Er=Symbol("_initialValue");function Sa(t,e,n){return e&&(t=t.trim()),n&&(t=Pl(t)),t}const Dr={created(t,{modifiers:{lazy:e,trim:n,number:s}},i){t.parentNode&&(t.type==="text"?t[Er]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[Er]=t.defaultValue.replace(/\r\n?/g,`
`))),t[Sr]=ku(i);const r=s||i.props&&i.props.type==="number";Ns(t,e?"change":"input",o=>{o.target.composing||t[Sr](Sa(t.value,n,r))}),(n||r)&&Ns(t,"change",()=>{t.value=Sa(t.value,n,r)}),e||(Ns(t,"compositionstart",hy),Ns(t,"compositionend",Au),Ns(t,"change",Au))},mounted(t,{value:e,modifiers:{trim:n,number:s}}){const i=e??"",r=t[Er];delete t[Er],r!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==r?t[Sr](Sa(t.value,n,s)):t.value=i},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:i,number:r}},o){if(t[Sr]=ku(o),t.composing)return;const a=(r||t.type==="number")&&!/^0\d/.test(t.value)?Pl(t.value):t.value,l=e??"";if(a===l)return;const c=t.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===t&&t.type!=="range"&&(s&&e===n||i&&t.value.trim()===l)||(t.value=l)}},dy={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Lr=(t,e)=>{const n=t._withKeys||(t._withKeys={}),s=e.join("."),i=n[s];if(i)return i;const r=e.some(o=>o==="left"||o==="right");return n[s]=o=>{if(!("key"in o))return r?t(o):void 0;const a=Kn(o.key);if(e.some(l=>l===a||dy[l]===a))return t(o)}},fy=Je({patchProp:ly},B_);let Ru;function py(){return Ru||(Ru=__(fy))}const gy=(...t)=>{const e=py().createApp(...t),{mount:n}=e;return e.mount=s=>{const i=_y(s);if(!i)return;const r=e._component;!oe(r)&&!r.render&&!r.template&&(r.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=n(i,!1,my(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},e};function my(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function _y(t){return $e(t)?document.querySelector(t):t}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let pf;const zo=t=>pf=t,gf=Symbol();function el(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var xi;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(xi||(xi={}));function yy(){const t=ld(!0),e=t.run(()=>os({}));let n=[],s=[];const i=Bl({install(r){zo(i),i._a=r,r.provide(gf,i),r.config.globalProperties.$pinia=i,s.forEach(o=>n.push(o)),s=[]},use(r){return this._a?n.push(r):s.push(r),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return i}const mf=()=>{};function Pu(t,e,n,s=mf){t.push(e);const i=()=>{const r=t.indexOf(e);r>-1&&(t.splice(r,1),s())};return!n&&Ml()&&cd(i),i}function xs(t,...e){t.slice().forEach(n=>{n(...e)})}const vy=t=>t(),Nu=Symbol(),Ea=Symbol();function tl(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,s)=>t.set(s,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const s=e[n],i=t[n];el(i)&&el(s)&&t.hasOwnProperty(n)&&!je(s)&&!$t(s)?t[n]=tl(i,s):t[n]=s}return t}const by=Symbol();function wy(t){return!el(t)||!t.hasOwnProperty(by)}const{assign:Tn}=Object;function Cy(t){return!!(je(t)&&t.effect)}function Sy(t,e,n,s){const{state:i,actions:r,getters:o}=e,a=n.state.value[t];let l;function c(){a||(n.state.value[t]=i?i():{});const u=gm(n.state.value[t]);return Tn(u,r,Object.keys(o||{}).reduce((h,d)=>(h[d]=Bl(Le(()=>{zo(n);const v=n._s.get(t);return o[d].call(v,v)})),h),{}))}return l=_f(t,c,e,n,s,!0),l}function _f(t,e,n={},s,i,r){let o;const a=Tn({actions:{}},n),l={deep:!0};let c,u,h=[],d=[],v;const _=s.state.value[t];!r&&!_&&(s.state.value[t]={});let m;function C(I){let M;c=u=!1,typeof I=="function"?(I(s.state.value[t]),M={type:xi.patchFunction,storeId:t,events:v}):(tl(s.state.value[t],I),M={type:xi.patchObject,payload:I,storeId:t,events:v});const j=m=Symbol();Kr().then(()=>{m===j&&(c=!0)}),u=!0,xs(h,M,s.state.value[t])}const A=r?function(){const{state:M}=n,j=M?M():{};this.$patch(ie=>{Tn(ie,j)})}:mf;function w(){o.stop(),h=[],d=[],s._s.delete(t)}const O=(I,M="")=>{if(Nu in I)return I[Ea]=M,I;const j=function(){zo(s);const ie=Array.from(arguments),B=[],ge=[];function Fe(ce){B.push(ce)}function lt(ce){ge.push(ce)}xs(d,{args:ie,name:j[Ea],store:G,after:Fe,onError:lt});let ve;try{ve=I.apply(this&&this.$id===t?this:G,ie)}catch(ce){throw xs(ge,ce),ce}return ve instanceof Promise?ve.then(ce=>(xs(B,ce),ce)).catch(ce=>(xs(ge,ce),Promise.reject(ce))):(xs(B,ve),ve)};return j[Nu]=!0,j[Ea]=M,j},W={_p:s,$id:t,$onAction:Pu.bind(null,d),$patch:C,$reset:A,$subscribe(I,M={}){const j=Pu(h,I,M.detached,()=>ie()),ie=o.run(()=>Os(()=>s.state.value[t],B=>{(M.flush==="sync"?u:c)&&I({storeId:t,type:xi.direct,events:v},B)},Tn({},l,M)));return j},$dispose:w},G=Do(W);s._s.set(t,G);const X=(s._a&&s._a.runWithContext||vy)(()=>s._e.run(()=>(o=ld()).run(()=>e({action:O}))));for(const I in X){const M=X[I];if(je(M)&&!Cy(M)||$t(M))r||(_&&wy(M)&&(je(M)?M.value=_[I]:tl(M,_[I])),s.state.value[t][I]=M);else if(typeof M=="function"){const j=O(M,I);X[I]=j,a.actions[I]=M}}return Tn(G,X),Tn(ye(G),X),Object.defineProperty(G,"$state",{get:()=>s.state.value[t],set:I=>{C(M=>{Tn(M,I)})}}),s._p.forEach(I=>{Tn(G,o.run(()=>I({store:G,app:s._a,pinia:s,options:a})))}),_&&r&&n.hydrate&&n.hydrate(G.$state,_),c=!0,u=!0,G}/*! #__NO_SIDE_EFFECTS__ */function Ey(t,e,n){let s,i;const r=typeof e=="function";s=t,i=r?n:e;function o(a,l){const c=xm();return a=a||(c?wi(gf,null):null),a&&zo(a),a=pf,a._s.has(s)||(r?_f(s,e,i,a):Sy(s,i,a)),a._s.get(s)}return o.$id=s,o}const Mu=[{n:"Chiranjeevi",f:["Khaidi","Gharana Mogudu","Indra","Khaidi No. 150"]},{n:"Pawan Kalyan",f:["Tholi Prema","Kushi","Gabbar Singh","Attarintiki Daredi"]},{n:"Nagarjuna",f:["Shiva","Ninne Pelladata","Annamayya","Manmadhudu"]},{n:"Venkatesh",f:["Bobbili Raja","Kshana Kshanam","Malliswari","F2"]},{n:"Balakrishna",f:["Samarasimha Reddy","Narasimha Naidu","Legend","Akhanda"]},{n:"Mahesh Babu",f:["Okkadu","Pokiri","Dookudu","Srimanthudu"]},{n:"Jr NTR",f:["Student No.1","Simhadri","Temper","RRR"]},{n:"Ram Charan",f:["Magadheera","Rangasthalam","RRR","Game Changer"]},{n:"Allu Arjun",f:["Arya","Desamuduru","Ala Vaikunthapurramuloo","Pushpa"]},{n:"Prabhas",f:["Varsham","Mirchi","Baahubali","Salaar"]},{n:"Nani",f:["Eega","Bhale Bhale Magadivoy","Jersey","Dasara"]},{n:"Vijay Deverakonda",f:["Pelli Choopulu","Arjun Reddy","Geetha Govindam","Dear Comrade"]},{n:"Rana Daggubati",f:["Leader","Baahubali","Nene Raju Nene Mantri"]},{n:"Ravi Teja",f:["Idiot","Vikramarkudu","Kick","Krack"]},{n:"Naga Chaitanya",f:["Ye Maaya Chesave","Manam","Majili","Love Story"]},{n:"Nithiin",f:["Jayam","Ishq","A Aa","Bheeshma"]},{n:"Akhil Akkineni",f:["Akhil","Hello","Mr. Majnu","Agent"]},{n:"Varun Tej",f:["Mukunda","Fidaa","Gaddalakonda Ganesh"]},{n:"Sharwanand",f:["Run Raja Run","Shatamanam Bhavati","Mahanubhavudu"]},{n:"Adivi Sesh",f:["Kshanam","Goodachari","Evaru","Major"]},{n:"Nikhil Siddharth",f:["Happy Days","Swamy Ra Ra","Karthikeya"]},{n:"Siddhu Jonnalagadda",f:["Krishna and His Leela","DJ Tillu","Tillu Square"]},{n:"Naveen Polishetty",f:["Agent Sai Srinivasa Athreya","Jathi Ratnalu","Miss Shetty Mr Polishetty"]},{n:"Teja Sajja",f:["Zombie Reddy","HanuMan"]},{n:"Vishwak Sen",f:["Falaknuma Das","HIT","Das Ka Dhamki"]},{n:"NTR",f:["Pathala Bhairavi","Mayabazar","Daana Veera Soora Karna"]},{n:"ANR",f:["Devadasu","Missamma","Prema Nagar"]},{n:"Krishna",f:["Gudachari 116","Alluri Seetharama Raju","Mosagallaku Mosagadu"]},{n:"Savitri",f:["Devadasu","Missamma","Mayabazar","Gundamma Katha"]},{n:"Sridevi",f:["Vetagadu","Jagadeka Veerudu Athiloka Sundari","Kshana Kshanam"]},{n:"Samantha",f:["Ye Maaya Chesave","Eega","Rangasthalam","Oh Baby"]},{n:"Anushka Shetty",f:["Arundhati","Mirchi","Rudhramadevi","Baahubali"]},{n:"Rashmika Mandanna",f:["Chalo","Geetha Govindam","Dear Comrade","Pushpa"]},{n:"Pooja Hegde",f:["Oka Laila Kosam","Duvvada Jagannadham","Ala Vaikunthapurramuloo"]},{n:"Kajal Aggarwal",f:["Magadheera","Darling","Mr. Perfect","Businessman"]},{n:"Tamannaah",f:["Happy Days","100% Love","Racha","Baahubali"]},{n:"Sai Pallavi",f:["Fidaa","Love Story","Shyam Singha Roy","Virata Parvam"]},{n:"Keerthy Suresh",f:["Nenu Sailaja","Mahanati","Sarkaru Vaari Paata","Dasara"]},{n:"Nithya Menen",f:["Ala Modalaindi","Gunde Jaari Gallanthayyinde","Ninnu Kori"]},{n:"Sreeleela",f:["Pelli SandaD","Dhamaka","Bhagavanth Kesari"]},{n:"Mrunal Thakur",f:["Sita Ramam","Hi Nanna","The Family Star"]},{n:"Trisha",f:["Varsham","Athadu","Nuvvostanante Nenoddantana"]},{n:"Ileana",f:["Devadasu","Pokiri","Jalsa","Julayi"]},{n:"Ramya Krishnan",f:["Alluda Majaka","Narasimha Naidu","Baahubali"]},{n:"Brahmanandam",f:["Athadu","Dookudu","Adhurs","Race Gurram"]}],Ou=[{n:"Sai Dharam Tej",f:["Supreme","Chitralahari","Republic"]},{n:"Gopichand",f:["Yagnam","Lakshyam","Gautham Nanda"]},{n:"Nandamuri Kalyan Ram",f:["Athanokkade","Pataas","Bimbisara"]},{n:"Allari Naresh",f:["Allari","Gamyam","Sudigadu","Naandhi"]},{n:"Sundeep Kishan",f:["Routine Love Story","Venkatadri Express","Michael"]},{n:"Raj Tarun",f:["Uyyala Jampala","Cinema Choopista Mava","Kumari 21F"]},{n:"Naga Shaurya",f:["Oohalu Gusagusalade","Chalo"]},{n:"Bellamkonda Sreenivas",f:["Alludu Seenu","Jaya Janaki Nayaka","Rakshasudu"]},{n:"Panja Vaisshnav Tej",f:["Uppena","Kondapolam"]},{n:"Kiran Abbavaram",f:["SR Kalyanamandapam","Dilruba"]},{n:"Satyadev",f:["Bluff Master","Krishna and His Leela","Godse"]},{n:"Sumanth",f:["Satyam","Godavari","Malli Raava"]},{n:"Siddharth",f:["Nuvvostanante Nenoddantana","Bommarillu","Oye"]},{n:"Tarun",f:["Nuvve Kavali","Nuvvu Leka Nenu Lenu"]},{n:"Uday Kiran",f:["Chitram","Nuvvu Nenu","Manasantha Nuvve"]},{n:"Manchu Vishnu",f:["Dhee","Denikaina Ready"]},{n:"Manchu Manoj",f:["Bindaas","Prasthanam"]},{n:"Aadi Saikumar",f:["Prema Kavali","Lovely","Rough"]},{n:"Nivetha Thomas",f:["Gentleman","Ninnu Kori","Jai Lava Kusa","Brochevarevarura"]},{n:"Krithi Shetty",f:["Uppena","Shyam Singha Roy","Bangarraju"]},{n:"Shriya Saran",f:["Nuvvu Nenu","Santosham","Chatrapathi"]},{n:"Genelia",f:["Sye","Bommarillu","Happy"]},{n:"Anjali",f:["Seethamma Vakitlo Sirimalle Chettu","Geethanjali","Vakeel Saab"]},{n:"Raashii Khanna",f:["Bengal Tiger","Supreme","Tholi Prema"]},{n:"Lavanya Tripathi",f:["Andala Rakshasi","Bhale Bhale Magadivoy","Mister"]},{n:"Anupama Parameswaran",f:["A Aa","Rakshasudu","Karthikeya 2"]},{n:"Faria Abdullah",f:["Jathi Ratnalu","Like Share & Subscribe"]},{n:"Hansika",f:["Desamuduru","Kantri","Maska"]},{n:"Payal Rajput",f:["RX 100","Venky Mama","Disco Raja"]},{n:"Nabha Natesh",f:["Nannu Dochukunduvate","iSmart Shankar","Disco Raja"]},{n:"Pragya Jaiswal",f:["Kanche","Akhanda"]},{n:"Eesha Rebba",f:["Bhale Manchi Roju","Ami Thumi","Awe"]},{n:"Ruhani Sharma",f:["Chi La Sow","HIT","Dirty Hari"]},{n:"Meenakshi Chaudhary",f:["Khiladi","HIT 2","Lucky Baskhar"]},{n:"Charmme Kaur",f:["Anukokunda Oka Roju","Mantra"]},{n:"Vijayashanti",f:["Pratighatana","Karthavyam","Osey Ramulamma"]},{n:"Jayaprada",f:["Siri Siri Muvva","Adavi Ramudu","Sagara Sangamam"]},{n:"Jayasudha",f:["Idi Katha Kaadu","Meghasandesam"]},{n:"Soundarya",f:["Ammoru","Annamayya","Raja"]},{n:"SV Ranga Rao",f:["Pathala Bhairavi","Mayabazar","Nartanasala"]},{n:"Krishnam Raju",f:["Bobbili Brahmanna","Tandra Paparayudu"]},{n:"Mohan Babu",f:["Assembly Rowdy","Pedarayudu","Rayalaseema Ramanna Chowdary"]},{n:"Rajendra Prasad",f:["Ladies Tailor","Mayalodu","Aa Naluguru"]},{n:"Jagapathi Babu",f:["Peddarikam","Legend","Srimanthudu"]},{n:"Prakash Raj",f:["Antahpuram","Okkadu","Bommarillu","Attarintiki Daredi"]},{n:"Kota Srinivasa Rao",f:["Gaayam","Money","Aa Naluguru"]},{n:"Jaya Prakash Reddy",f:["Samarasimha Reddy","Narasimha Naidu"]},{n:"Sonu Sood",f:["Arundhati","Dookudu","Julayi"]},{n:"Sunil",f:["Arya","Maryada Ramanna","Poola Rangadu"]},{n:"Vennela Kishore",f:["Vennela","Bhale Bhale Magadivoy","F2"]},{n:"Priyadarshi",f:["Pelli Choopulu","Mallesham","Jathi Ratnalu","Balagam"]},{n:"Rahul Ramakrishna",f:["Arjun Reddy","Jathi Ratnalu"]},{n:"Rao Ramesh",f:["Seethamma Vakitlo Sirimalle Chettu","Rangasthalam","Jersey"]},{n:"Satya",f:["DJ Tillu","Tillu Square"]},{n:"Anasuya",f:["Rangasthalam","Pushpa"]}],yt={stars:{id:"stars",name:"Star Power",blurb:"The names everyone at the table already knows. Start here.",cards:Mu},deep:{id:"deep",name:"Deep Cuts",blurb:"Character actors, comedians, veterans and the newer faces. For the film buffs.",cards:Ou},all:{id:"all",name:"Full House",blurb:"Every actor in both decks, shuffled together.",cards:[...Mu,...Ou]}};yt.stars,yt.deep,yt.all;const Qt={BASE:15,FLOOR:3,QUESTION:1,WRONG:2,FILM:3};function Kl(t,e=Math.random){const n=[...t];for(let s=n.length-1;s>0;s--){const i=Math.floor(e()*(s+1));[n[s],n[i]]=[n[i],n[s]]}return n}function yf({questions:t=0,wrongGuesses:e=0,filmsShown:n=0}={}){const s=t*Qt.QUESTION+e*Qt.WRONG+n*Qt.FILM;return Math.max(Qt.FLOOR,Qt.BASE-s)}function Iy({solved:t,questions:e=0,wrongGuesses:n=0,filmsShown:s=0}={}){return t?yf({questions:e,wrongGuesses:n,filmsShown:s}):0}const Ty=["ask","guess","film","pass"],xy=4,vf=["yes","no"];function bf(){return{turns:0,questions:0,wrongGuesses:0,filmsShown:0,solved:!1,score:0}}function fs(t={},e){return{...bf(),...t[e]??{}}}function ky(t,e){const n=fs(t,e);return yf({questions:n.questions,wrongGuesses:n.wrongGuesses,filmsShown:n.filmsShown})}function Ay(t,e={},n={}){return t.map((s,i)=>{var r;return{uid:s,seat:i,name:((r=n[s])==null?void 0:r.name)??"",...fs(e,s)}}).filter(s=>s.solved).sort((s,i)=>i.score-s.score||s.turns-i.turns||s.seat-i.seat).map((s,i)=>({...s,place:i+1}))}class Te extends Error{constructor(e,n){super(n),this.code=e}}function Ry(t,e){var r,o,a,l;if(!t||t.status!=="playing")throw new Te("not-playing","The game is not running.");if((r=t.turn)!=null&&r.pending&&e.type!=="ask")throw new Te("awaiting-answer","Wait for your question to be answered.");const s=(t.order??[])[((o=t.turn)==null?void 0:o.seat)??-1];if(!s)throw new Te("no-turn","Nobody is on turn.");const i=e.type==="pass"&&e.by===t.hostId;if(e.by!==s&&!i)throw new Te("not-your-turn","It is not your turn.");if(!Ty.includes(e.type))throw new Te("bad-action","Unknown action.");if(e.type==="ask"){if(!String(e.question??"").trim())throw new Te("empty-question","Type the question you asked.");if(!vf.includes(e.answer))throw new Te("bad-answer","The answer must be yes or no.")}if(e.type!=="pass"&&e.type==="film"){const c=(a=t.secrets)==null?void 0:a[s],u=fs(t.progress,s).filmsShown;if(!c||u>=(((l=c.films)==null?void 0:l.length)??0))throw new Te("no-films","No films left to reveal.")}}function pn(t,e,n){var w,O,W,G;Ry(t,e);const{nextSeat:s,isGameOver:i}=n,r=t.order??[],o=t.turn.seat,a=r[o],l=fs(t.progress,a);e.type!=="pass"&&(l.turns+=1);const c={seat:o,uid:a,name:((O=(w=t.players)==null?void 0:w[a])==null?void 0:O.name)??"",type:e.type,at:e.at??0};if(e.type==="ask"&&(l.questions+=1,c.question=String(e.question).trim().slice(0,140),c.answer=e.answer),e.type==="film"){const K=t.secrets[a].films[l.filmsShown];l.filmsShown+=1,c.film=K}e.type==="guess"&&(c.guess=String(e.guess??"").trim().slice(0,60),c.correct=!!e.correct,e.correct?(l.solved=!0,l.score=Iy({solved:!0,questions:l.questions,wrongGuesses:l.wrongGuesses,filmsShown:l.filmsShown}),c.actor=t.secrets[a].actor):l.wrongGuesses+=1);const u={...t.progress,[a]:l},h=s(r,u,o)??o,d=h<=o,v=((W=t.turn)==null?void 0:W.round)??1,_=d?v+1:v,m=((G=t.settings)==null?void 0:G.rounds)??xy,C=_>m,A=i(r,u)||C;return{...t,progress:u,history:[...t.history??[],c],status:A?"done":"playing",turn:{seat:A?o:h,pending:null,round:A?v:_,deadline:A?null:Gl(t,e.at)}}}function Gl(t,e=Date.now()){var s;const n=((s=t.settings)==null?void 0:s.turnSeconds)??0;return n>0?(e||Date.now())+n*1e3:null}function Py(t,e=Date.now()){var s;const n=(s=t==null?void 0:t.turn)==null?void 0:s.deadline;return!!n&&e>n&&t.status==="playing"}function wf(t,e,n){const{shuffle:s}=n,i=t.order??[];if(i.length<3)throw new Te("too-few","You need at least 3 players.");if(i.length>((e==null?void 0:e.length)??0))throw new Te("deck-too-small","Deck too small.");const r=s(e).slice(0,i.length),o={},a={};return i.forEach((l,c)=>{o[l]={actor:r[c].n,films:[...r[c].f]},a[l]=bf()}),{...t,status:"playing",secrets:o,progress:a,history:[],turn:{seat:0,pending:null,round:1,deadline:Gl(t)}}}function nl(t,{by:e,question:n,answererUid:s,at:i=0}){var a,l;if(!t||t.status!=="playing")throw new Te("not-playing","The game is not running.");const r=(t.order??[])[((a=t.turn)==null?void 0:a.seat)??-1];if(!r||e!==r)throw new Te("not-your-turn","It is not your turn.");if((l=t.turn)!=null&&l.pending)throw new Te("already-asking","You already have a question out.");const o=String(n??"").trim();if(!o)throw new Te("empty-question","Type the question you asked.");if(!s||s===e)throw new Te("bad-answerer","Someone else must answer.");return{...t,turn:{...t.turn,pending:{question:o.slice(0,140),askerUid:e,answererUid:s,at:i}}}}function sl(t,{by:e,answer:n,at:s=0},i){var a;const r=(a=t==null?void 0:t.turn)==null?void 0:a.pending;if(!r)throw new Te("nothing-pending","There is no question waiting.");if(e!==r.answererUid)throw new Te("not-answerer","Someone else is answering.");if(!vf.includes(n))throw new Te("bad-answer","The answer must be yes or no.");const o={...t,turn:{...t.turn,pending:null}};return pn(o,{by:r.askerUid,type:"ask",question:r.question,answer:n,at:s},i)}function Cf(t,{by:e}){var s;const n=(s=t==null?void 0:t.turn)==null?void 0:s.pending;if(!n)throw new Te("nothing-pending","There is no question waiting.");if(e!==n.answererUid)throw new Te("not-answerer","Someone else is answering.");return{...t,turn:{...t.turn,pending:null}}}function Sf(t,{by:e,uid:n},s){var v,_,m,C,A,w,O,W,G;if(e!==t.hostId)throw new Te("not-host","Only the host can remove a player.");if(n===t.hostId)throw new Te("not-self","You cannot remove yourself.");if(!((v=t.players)!=null&&v[n]))throw new Te("no-player","They have already left.");const i={...t.players};delete i[n];const r=(t.order??[]).filter(K=>K!==n),o={...t.progress};delete o[n];const a={...t.secrets};delete a[n];const l={...t,players:i,order:r,progress:o,secrets:a};if(t.status!=="playing")return l;if(r.length<3)return{...l,status:"done",turn:{...t.turn,pending:null}};const c=((m=t.order)==null?void 0:m[(_=t.turn)==null?void 0:_.seat])===n,u=((A=(C=t.turn)==null?void 0:C.pending)==null?void 0:A.answererUid)===n,h=((O=(w=t.turn)==null?void 0:w.pending)==null?void 0:O.askerUid)===n;let d=((W=t.turn)==null?void 0:W.seat)??0;return(c||d>=r.length)&&(d=s.nextSeat(r,o,Math.min(d,r.length-1)-1)??0),{...l,status:s.isGameOver(r,o)?"done":"playing",turn:{seat:d,pending:c||u||h?null:t.turn.pending,round:((G=t.turn)==null?void 0:G.round)??1,deadline:Gl(t)}}}function il({uid:t,name:e,text:n,at:s=0}){const i=String(n??"").trim();return i?{uid:t,name:String(e??"").slice(0,14),text:i.slice(0,200),at:s}:null}const rl="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",ql=6,Ir=3,Ny=8;function Ef(t=Math.random){let e="";for(let n=0;n<ql;n++)e+=rl[Math.floor(t()*rl.length)];return e}function My(t){return typeof t!="string"||t.length!==ql?!1:[...t].every(e=>rl.includes(e))}function Oy(t){return String(t??"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,ql)}function ol(t={}){return Object.entries(t).map(([e,n])=>({uid:e,joinedAt:(n==null?void 0:n.joinedAt)??0})).sort((e,n)=>e.joinedAt-n.joinedAt||(e.uid<n.uid?-1:1)).map(e=>e.uid)}function If(t){return t<=4?t-1:t-2}function Tf(t,e={},n=-1){var i;const s=t.length;for(let r=1;r<=s;r++){const o=(n+r+s)%s;if(!((i=e[t[o]])!=null&&i.solved))return o}return null}function eo(t,e){return t.length<2?null:(e+1)%t.length}function xf(t,e={}){return t.filter(s=>{var i;return(i=e[s])==null?void 0:i.solved}).length>=If(t.length)?!0:t.every(s=>{var i;return(i=e[s])==null?void 0:i.solved})}const Du=["Rahul","Priya","Arun","Sneha","Kiran","Divya","Teja"],ln={nextSeat:Tf,isGameOver:xf,shuffle:Kl},Lu=[{build:(t,e)=>{const n=e[Math.floor(Math.random()*e.length)],s=n.f[Math.floor(Math.random()*n.f.length)];return{question:`Was I in ${s}?`,truth:t.f.includes(s)}}},{build:t=>({question:"Do I have more than two films listed?",truth:t.f.length>2})},{build:t=>({question:"Does my name start with a letter before M?",truth:t.n[0].toUpperCase()<"M"})},{build:t=>({question:"Am I one of the big household names?",truth:yt.stars.cards.some(e=>e.n===t.n)})},{build:t=>({question:"Is my name one word?",truth:!t.n.includes(" ")})}];function Dy({myName:t="You",botCount:e=5,packs:n=["stars","deep"],settings:s={rounds:4,turnSeconds:0},speed:i=1700}={}){const r=new Set;let o=null,a=null,l=!1;const c="u0",u=()=>{const I=n.flatMap(M=>{var j;return((j=yt[M])==null?void 0:j.cards)??[]});return I.length?I:yt.all.cards},h=()=>{const I=v();r.forEach(M=>M(I))};function d(I){o=I,h(),O()}function v(){if(!o)return null;const I=o.status==="done",M={};for(const[j,ie]of Object.entries(o.secrets??{}))(j!==c||I)&&(M[j]=ie);return{...o,secrets:M}}function _(){const I={[c]:{name:t,joinedAt:Date.now()}};o={code:Ef(),status:"lobby",hostId:c,settings:s,players:I,order:[c],progress:{},secrets:{},history:[],chat:[],turn:{seat:0,pending:null}},h();for(let M=0;M<e;M++)setTimeout(()=>{if(l||!o||o.status!=="lobby")return;const j=`b${M}`,ie={...o.players,[j]:{name:Du[M%Du.length],joinedAt:Date.now()+M}};d({...o,players:ie,order:ol(ie)})},600+M*750);return o.code}function m(){d(wf(o,u(),ln))}const C=()=>{var I;return(I=o==null?void 0:o.order)==null?void 0:I[o.turn.seat]},A=()=>{var I;return(I=o==null?void 0:o.order)==null?void 0:I[eo(o.order,o.turn.seat)]},w={me:c,get code(){return(o==null?void 0:o.code)??""},subscribe(I){return r.add(I),I(v()),()=>r.delete(I)},create:_,join(){throw new Error("Demo mode runs on this device only — drop ?demo=1 to join a real room.")},start:m,ask(I){d(nl(o,{by:c,question:I,answererUid:A(),at:Date.now()}))},answer(I){d(sl(o,{by:c,answer:I,at:Date.now()},ln))},skipAnswer(){d(Cf(o,{by:c}))},sendChat(I){var j;const M=il({uid:c,name:((j=o.players[c])==null?void 0:j.name)??"You",text:I,at:Date.now()});M&&d({...o,chat:[...o.chat??[],M]})},kick(I){d(Sf(o,{by:c,uid:I},ln))},pass(){d(pn(o,{by:c,type:"pass",at:Date.now()},ln))},setSettings(I){d({...o,settings:{...o.settings,...I}})},guess(I){const M=String(I).trim().toLowerCase()===o.secrets[c].actor.toLowerCase();d(pn(o,{by:c,type:"guess",guess:I,correct:M,at:Date.now()},ln))},showFilm(){d(pn(o,{by:c,type:"film",at:Date.now()},ln))},leave(){},destroy(){l=!0,clearTimeout(a),r.clear()}};function O(){if(clearTimeout(a),l||!o||o.status!=="playing")return;const I=o.turn.pending;if(I&&I.answererUid!==c){a=setTimeout(()=>W(I),i*.7);return}if(I)return;const M=C();!M||M===c||(a=setTimeout(X,i))}function W(I){var j;if(l||((j=o==null?void 0:o.turn)==null?void 0:j.pending)!==I)return;const M=typeof I.truth=="boolean"?I.truth:Math.random()<.45;d(sl(o,{by:I.answererUid,answer:M?"yes":"no",at:Date.now()},ln))}const G=["anyone got a clue?","this one is hard 😅","I think I know it","ask about the films","no way, really?","ok one more question"];function K(){var ie;if(l||!o||o.status!=="playing"||Math.random()>.22)return;const I=o.order.filter(B=>B!==c),M=I[Math.floor(Math.random()*I.length)],j=il({uid:M,name:((ie=o.players[M])==null?void 0:ie.name)??"",text:G[Math.floor(Math.random()*G.length)],at:Date.now()});j&&d({...o,chat:[...o.chat??[],j]})}function X(){if(K(),l||(o==null?void 0:o.status)!=="playing")return;const I=C();if(!I||I===c)return;const M=o.secrets[I],j=fs(o.progress,I),ie=u(),B=Math.min(.55,.05+j.turns*.12);if(j.turns>=2&&Math.random()<B){const ce=Math.random()<.65,Se=ie[Math.floor(Math.random()*ie.length)].n;d(pn(o,{by:I,type:"guess",guess:ce?M.actor:Se,correct:ce,at:Date.now()},ln));return}if(j.filmsShown<M.films.length&&Math.random()<.18){d(pn(o,{by:I,type:"film",at:Date.now()},ln));return}const ge=Lu[Math.floor(Math.random()*Lu.length)],{question:Fe,truth:lt}=ge.build({n:M.actor,f:M.films},ie),ve=nl(o,{by:I,question:Fe,answererUid:o.order[eo(o.order,o.turn.seat)],at:Date.now()});ve.turn.pending.truth=lt,d(ve)}return w}const Ly=()=>{};var Fu={};/**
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
 */const kf={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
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
 */const $=function(t,e){if(!t)throw Zs(e)},Zs=function(t){return new Error("Firebase Database ("+kf.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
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
 */const Af=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Fy=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},Yl={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,c=l?t[i+2]:0,u=r>>2,h=(r&3)<<4|a>>4;let d=(a&15)<<2|c>>6,v=c&63;l||(v=64,o||(d=64)),s.push(n[u],n[h],n[d],n[v])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Af(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Fy(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const c=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||c==null||h==null)throw new Uy;const d=r<<2|a>>4;if(s.push(d),c!==64){const v=a<<4&240|c>>2;if(s.push(v),h!==64){const _=c<<6&192|h;s.push(_)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Uy extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Rf=function(t){const e=Af(t);return Yl.encodeByteArray(e,!0)},to=function(t){return Rf(t).replace(/\./g,"")},no=function(t){try{return Yl.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function $y(t){return Pf(void 0,t)}function Pf(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!By(n)||(t[n]=Pf(t[n],e[n]));return t}function By(t){return t!=="__proto__"}/**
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
 */function Hy(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Vy=()=>Hy().__FIREBASE_DEFAULTS__,Wy=()=>{if(typeof process>"u"||typeof Fu>"u")return;const t=Fu.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},jy=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,zy=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Uu=new Set;function Ia(t){Uu.has(t)||(Uu.add(t),console.warn(`[@firebase/util] ${t}`))}function Ky(t){if(typeof t!="string")return!1;const e=zy.exec(t);if(!e)return!1;const n=Number(e[1]);return n>=1&&n<=65535}function Gy(t){var n;if(!t||typeof t!="object"||Array.isArray(t))return;const e=t;if("forceEnvironment"in e&&(Ia("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const s=typeof location<"u"&&location?location.hostname:(n=document.location)==null?void 0:n.hostname;if(!s||!jy.test(s))Ia(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${s||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const i of Object.keys(e.emulatorHosts)){const r=e.emulatorHosts[i];Ky(r)||(Ia(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const qy=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&no(t[1]);return e?Gy(JSON.parse(e)):void 0},Jl=()=>{try{return Ly()||Vy()||Wy()||qy()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Nf=t=>{var e,n;return(n=(e=Jl())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},Yy=t=>{const e=Nf(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Mf=()=>{var t;return(t=Jl())==null?void 0:t.config},Of=t=>{var e;return(e=Jl())==null?void 0:e[`_${t}`]};/**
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
 */class Ot{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,s)=>{n?this.reject(n):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,s))}}}/**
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
 */function Jy(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...t};return[to(JSON.stringify(n)),to(JSON.stringify(o)),""].join(".")}/**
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
 */function gt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ql(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(gt())}function Qy(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Xy(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Df(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Zy(){const t=gt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function ev(){return kf.NODE_ADMIN===!0}function tv(){try{return typeof indexedDB=="object"}catch{return!1}}function nv(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)==null?void 0:r.message)||"")}}catch(n){e(n)}})}/**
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
 */const sv="FirebaseError";class Sn extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=sv,Object.setPrototypeOf(this,Sn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,rr.prototype.create)}}class rr{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?iv(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new Sn(i,a,s)}}function iv(t,e){try{let n=0,s="";for(;n<t.length;){const i=t.indexOf("{$",n);if(i===-1){s+=t.substring(n);break}const r=t.indexOf("}",i+2);if(r===-1){s+=t.substring(n);break}const o=t.substring(i+2,r),a=e[o];s+=t.substring(n,i)+(a!=null?String(a):`<${o}?>`),n=r+1}return s}catch{return t}}/**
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
 */function ji(t){return JSON.parse(t)}function Qe(t){return JSON.stringify(t)}/**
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
 */const Lf=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=ji(no(r[0])||""),n=ji(no(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},rv=function(t){const e=Lf(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},ov=function(t){const e=Lf(t).claims;return typeof e=="object"&&e.admin===!0};/**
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
 */function Wt(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function ps(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function so(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function io(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function gs(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if($u(r)&&$u(o)){if(!gs(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function $u(t){return t!==null&&typeof t=="object"}/**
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
 */function ei(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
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
 */class av{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let h=0;h<16;h++)s[h]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let h=0;h<16;h++)s[h]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let h=16;h<80;h++){const d=s[h-3]^s[h-8]^s[h-14]^s[h-16];s[h]=(d<<1|d>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,u;for(let h=0;h<80;h++){h<40?h<20?(c=a^r&(o^a),u=1518500249):(c=r^o^a,u=1859775393):h<60?(c=r&o|a&(r|o),u=2400959708):(c=r^o^a,u=3395469782);const d=(i<<5|i>>>27)+c+l+u+s[h]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=d}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function lv(t,e){const n=new cv(t,e);return n.subscribe.bind(n)}class cv{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");uv(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=Ta),i.error===void 0&&(i.error=Ta),i.complete===void 0&&(i.complete=Ta);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function uv(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Ta(){}function Ws(t,e){return`${t} failed: ${e} argument `}/**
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
 */const hv=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,$(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Ko=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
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
 */function at(t){return t&&t._delegate?t._delegate:t}/**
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
 */function or(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Ff(t){return(await fetch(t,{credentials:"include"})).ok}class ms{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const ts="[DEFAULT]";/**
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
 */class dv{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Ot;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(pv(e))try{this.getOrInitializeService({instanceIdentifier:ts})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=ts){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=ts){return this.instances.has(e)}getOptions(e=ts){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){const s=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(s)??new Set;i.add(e),this.onInitCallbacks.set(s,i);const r=this.instances.get(s);return r&&e(r,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:fv(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=ts){return this.component?this.component.multipleInstances?e:ts:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function fv(t){return t===ts?void 0:t}function pv(t){return t.instantiationMode==="EAGER"}/**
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
 */class gv{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new dv(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Bu;(function(t){t.LAZY="LAZY",t.EAGER="EAGER",t.EXPLICIT="EXPLICIT"})(Bu||(Bu={}));var Hu;(function(t){t.PUBLIC="PUBLIC",t.PRIVATE="PRIVATE",t.VERSION="VERSION"})(Hu||(Hu={}));/**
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
 */var Pe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Pe||(Pe={}));const mv={debug:Pe.DEBUG,verbose:Pe.VERBOSE,info:Pe.INFO,warn:Pe.WARN,error:Pe.ERROR,silent:Pe.SILENT},_v=Pe.INFO,yv={[Pe.DEBUG]:"log",[Pe.VERBOSE]:"log",[Pe.INFO]:"info",[Pe.WARN]:"warn",[Pe.ERROR]:"error"},vv=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=yv[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Xl{constructor(e){this.name=e,this._logLevel=_v,this._logHandler=vv,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Pe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?mv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Pe.DEBUG,...e),this._logHandler(this,Pe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Pe.VERBOSE,...e),this._logHandler(this,Pe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Pe.INFO,...e),this._logHandler(this,Pe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Pe.WARN,...e),this._logHandler(this,Pe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Pe.ERROR,...e),this._logHandler(this,Pe.ERROR,...e)}}const bv=(t,e)=>e.some(n=>t instanceof n);let Vu,Wu;function wv(){return Vu||(Vu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Cv(){return Wu||(Wu=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Uf=new WeakMap,al=new WeakMap,$f=new WeakMap,xa=new WeakMap,Zl=new WeakMap;function Sv(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(On(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Uf.set(n,t)}).catch(()=>{}),Zl.set(e,t),e}function Ev(t){if(al.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});al.set(t,e)}let ll={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return al.get(t);if(e==="objectStoreNames")return t.objectStoreNames||$f.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return On(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Iv(t){ll=t(ll)}function Tv(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(ka(this),e,...n);return $f.set(s,e.sort?e.sort():[e]),On(s)}:Cv().includes(t)?function(...e){return t.apply(ka(this),e),On(Uf.get(this))}:function(...e){return On(t.apply(ka(this),e))}}function xv(t){return typeof t=="function"?Tv(t):(t instanceof IDBTransaction&&Ev(t),bv(t,wv())?new Proxy(t,ll):t)}function On(t){if(t instanceof IDBRequest)return Sv(t);if(xa.has(t))return xa.get(t);const e=xv(t);return e!==t&&(xa.set(t,e),Zl.set(e,t)),e}const ka=t=>Zl.get(t);function kv(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=On(o);return s&&o.addEventListener("upgradeneeded",l=>{s(On(o.result),l.oldVersion,l.newVersion,On(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",c=>i(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const Av=["get","getKey","getAll","getAllKeys","count"],Rv=["put","add","delete","clear"],Aa=new Map;function ju(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Aa.get(e))return Aa.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=Rv.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Av.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),i&&l.done]))[0]};return Aa.set(e,r),r}Iv(t=>({...t,get:(e,n,s)=>ju(e,n)||t.get(e,n,s),has:(e,n)=>!!ju(e,n)||t.has(e,n)}));/**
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
 */class Pv{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Nv(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Nv(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const cl="@firebase/app",zu="0.16.8";/**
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
 */const nn=new Xl("@firebase/app"),Mv="@firebase/app-compat",Ov="@firebase/analytics-compat",Dv="@firebase/analytics",Lv="@firebase/app-check-compat",Fv="@firebase/app-check",Uv="@firebase/auth",$v="@firebase/auth-compat",Bv="@firebase/crashlytics",Hv="@firebase/database",Vv="@firebase/data-connect",Wv="@firebase/database-compat",jv="@firebase/functions",zv="@firebase/functions-compat",Kv="@firebase/installations",Gv="@firebase/installations-compat",qv="@firebase/messaging",Yv="@firebase/messaging-compat",Jv="@firebase/performance",Qv="@firebase/performance-compat",Xv="@firebase/remote-config",Zv="@firebase/remote-config-compat",eb="@firebase/storage",tb="@firebase/storage-compat",nb="@firebase/firestore",sb="@firebase/ai",ib="@firebase/firestore-compat",rb="firebase",ob="13.5.0";/**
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
 */const ul="[DEFAULT]",ab={[cl]:"fire-core",[Mv]:"fire-core-compat",[Dv]:"fire-analytics",[Ov]:"fire-analytics-compat",[Fv]:"fire-app-check",[Lv]:"fire-app-check-compat",[Uv]:"fire-auth",[$v]:"fire-auth-compat",[Bv]:"fire-cls",[Hv]:"fire-rtdb",[Vv]:"fire-data-connect",[Wv]:"fire-rtdb-compat",[jv]:"fire-fn",[zv]:"fire-fn-compat",[Kv]:"fire-iid",[Gv]:"fire-iid-compat",[qv]:"fire-fcm",[Yv]:"fire-fcm-compat",[Jv]:"fire-perf",[Qv]:"fire-perf-compat",[Xv]:"fire-rc",[Zv]:"fire-rc-compat",[eb]:"fire-gcs",[tb]:"fire-gcs-compat",[nb]:"fire-fst",[ib]:"fire-fst-compat",[sb]:"fire-vertex","fire-js":"fire-js",[rb]:"fire-js-all"};/**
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
 */const zi=new Map,lb=new Map,hl=new Map;function Ku(t,e){try{t.container.addComponent(e)}catch(n){nn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function js(t){const e=t.name;if(hl.has(e))return nn.debug(`There were multiple attempts to register component ${e}.`),!1;hl.set(e,t);for(const n of zi.values())Ku(n,t);for(const n of lb.values())Ku(n,t);return!0}function ec(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Dt(t){return t==null?!1:t.settings!==void 0}/**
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
 */const cb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},gn=new rr("app","Firebase",cb);/**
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
 */class ub{constructor(e,n,s){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new ms("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw gn.create("app-deleted",{appName:this._name})}}/**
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
 */const ti=ob;function Bf(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s={name:ul,automaticDataCollectionEnabled:!0,...e},i=s.name;if(typeof i!="string"||!i)throw gn.create("bad-app-name",{appName:String(i)});if(n||(n=Mf()),!n)throw gn.create("no-options");const r=zi.get(i);if(r)if(gs(n,r.options)){if(gs(s,r.config))return r;throw gn.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(s)})}else throw gn.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(n)});const o=new gv(i);for(const l of hl.values())o.addComponent(l);const a=new ub(n,s,o);return zi.set(i,a),a}function Hf(t=ul){const e=zi.get(t);if(!e&&t===ul&&Mf())return Bf();if(!e)throw gn.create("no-app",{appName:t});return e}function hb(){return Array.from(zi.values())}function Dn(t,e,n){let s=ab[t]??t;n&&(s+=`-${n}`);const i=s.match(/\s|\//),r=e.match(/\s|\//);if(i||r){const o=[`Unable to register library "${s}" with version "${e}":`];i&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),nn.warn(o.join(" "));return}js(new ms(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const db="firebase-heartbeat-database",fb=1,Ki="firebase-heartbeat-store";let Ra=null;function Vf(){return Ra||(Ra=kv(db,fb,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Ki)}catch(n){console.warn(n)}}}}).catch(t=>{throw gn.create("idb-open",{originalErrorMessage:t.message})})),Ra}async function pb(t){try{const n=(await Vf()).transaction(Ki),s=await n.objectStore(Ki).get(Wf(t));return await n.done,s}catch(e){if(e instanceof Sn)nn.warn(e.message);else{const n=gn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});nn.warn(n.message)}}}async function Gu(t,e){try{const s=(await Vf()).transaction(Ki,"readwrite");await s.objectStore(Ki).put(e,Wf(t)),await s.done}catch(n){if(n instanceof Sn)nn.warn(n.message);else{const s=gn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});nn.warn(s.message)}}}function Wf(t){return`${t.name}!${t.options.appId}`}/**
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
 */const gb=1024,mb=30;class _b{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new vb(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=qu();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>mb){const o=bb(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){nn.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=qu(),{heartbeatsToSend:s,unsentEntries:i}=yb(this._heartbeatsCache.heartbeats),r=to(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return nn.warn(n),""}}}function qu(){return new Date().toISOString().substring(0,10)}function yb(t,e=gb){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),Yu(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Yu(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class vb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return tv()?nv().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await pb(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Gu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Gu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Yu(t){return to(JSON.stringify({version:2,heartbeats:t})).length}function bb(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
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
 */function wb(t){js(new ms("platform-logger",e=>new Pv(e),"PRIVATE")),js(new ms("heartbeat",e=>new _b(e),"PRIVATE")),Dn(cl,zu,t),Dn(cl,zu,"esm2020"),Dn("fire-js","")}/**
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
 */const dl="firebase-js-sdk-policy",Cb=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Tr,jf=!1;function zf(t){if(!Cb.some(n=>t.startsWith(n)&&(t.length===n.length||t.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${t}`);return t}function Sb(){if(Tr===void 0){Tr=null;const t=typeof window<"u"?window.trustedTypes:void 0;if(t!=null&&t.createPolicy)try{Tr=t.createPolicy(dl,{createScriptURL:zf})}catch{jf=!0}}return Tr}function Eb(t,e){zf(e);const n=Sb();if(n){t.src=n.createScriptURL(e);return}try{t.src=e}catch(s){throw jf&&nn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${dl}" Trusted Types policy. To fix this, add "${dl}" to the trusted-types directive of the page's Content-Security-Policy.`),s}}/**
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
 */wb("");var Ib="firebase",Tb="13.5.1";/**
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
 */Dn(Ib,Tb,"app");function Kf(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const xb=Kf,Gf=new rr("auth","Firebase",Kf());/**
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
 */const ro=new Xl("@firebase/auth");function ki(t,...e){ro.logLevel<=Pe.WARN&&ro.warn(`Auth (${ti}): ${t}`,...e)}function Fr(t,...e){ro.logLevel<=Pe.ERROR&&ro.error(`Auth (${ti}): ${t}`,...e)}/**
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
 */function Gn(t,...e){throw tc(t,...e)}function Bt(t,...e){return tc(t,...e)}function oo(t,e,n){const s={...xb(),[e]:n};return new rr("auth","Firebase",s).create(e,{appName:t.name})}function Ln(t){return oo(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function tc(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return Gf.create(t,...e)}function ne(t,e,...n){if(!t)throw tc(e,...n)}function mn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Fr(e),new Error(e)}function _s(t,e){t||mn(e)}/**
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
 */function fl(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function kb(){return Ju()==="http:"||Ju()==="https:"}function Ju(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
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
 */function Ab(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(kb()||Xy()||"connection"in navigator)?navigator.onLine:!0}function Rb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class ar{constructor(e,n){this.shortDelay=e,this.longDelay=n,_s(n>e,"Short delay should be less than long delay!"),this.isMobile=Ql()||Df()}get(){return Ab()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function nc(t,e){_s(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class qf{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;mn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;mn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;mn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Pb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Nb=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Mb=new ar(3e4,6e4),Yf=new WeakMap;function Ob(t){return t instanceof Sn?Yf.get(t):void 0}function Go(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function ni(t,e,n,s,i={}){return Jf(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=ei({...o,key:t.config.apiKey}).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const c={method:e,headers:l,...r};return Qy()||(c.referrerPolicy="strict-origin-when-cross-origin"),t.emulatorConfig&&or(t.emulatorConfig.host)&&(c.credentials="include"),qf.fetch()(await Xf(t,t.config.apiHost,n,a),c)})}async function Jf(t,e,n){t._canInitEmulator=!1;const s={...Pb,...e};try{const i=new Db(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw xr(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,c]=a.split(" : ");let u;if(l==="FEDERATED_USER_ID_ALREADY_LINKED")u=xr(t,"credential-already-in-use",o);else if(l==="EMAIL_EXISTS")u=xr(t,"email-already-in-use",o);else if(l==="USER_DISABLED")u=xr(t,"user-disabled",o);else{const h=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");u=c?oo(t,h,c):Bt(t,h)}throw r.ok||Yf.set(u,r.status),u}}catch(i){if(i instanceof Sn)throw i;Gn(t,"network-request-failed",{message:String(i)})}}async function Qf(t,e,n,s,i={}){const r=await ni(t,e,n,s,i);return"mfaPendingCredential"in r&&Gn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function Xf(t,e,n,s){const i=`${e}${n}?${s}`,r=t,o=r.config.emulator?nc(t.config,i):`${t.config.apiScheme}://${i}`;return Nb.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}class Db{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Bt(this.auth,"network-request-failed")),Mb.get())})}}function xr(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=Bt(t,e,s);return i.customData._tokenResponse=n,i}/**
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
 */async function Lb(t,e){return ni(t,"POST","/v1/accounts:delete",e)}async function ao(t,e){return ni(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ai(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Fb(t,e=!1){const n=at(t),s=await n.getIdToken(e),i=sc(s);ne(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:i,token:s,authTime:Ai(Pa(i.auth_time)),issuedAtTime:Ai(Pa(i.iat)),expirationTime:Ai(Pa(i.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function Pa(t){return Number(t)*1e3}function sc(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Fr("JWT malformed, contained fewer than 3 sections"),null;try{const i=no(n);return i?JSON.parse(i):(Fr("Failed to decode base64 JWT payload"),null)}catch(i){return Fr("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function Qu(t){const e=sc(t);return ne(e,"internal-error"),ne(typeof e.exp<"u","internal-error"),ne(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Gi(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw ic(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function ic(t){return t instanceof Sn?t.code==="auth/user-disabled"||t.code==="auth/user-token-expired":!1}/**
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
 */class Ub{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e,n=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const s=this.getInterval(n);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},s)}isRetryableError(e){if(ic(e))return!1;const n=e==null?void 0:e.code;if(n==="auth/network-request-failed"||n==="auth/too-many-requests"||n==="auth/quota-exceeded"||n==="auth/try-again-later")return!0;const s=Ob(e);return s!==void 0&&(s===429||s>=500&&s<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(n){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(n)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}/**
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
 */class pl{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ai(this.lastLoginAt),this.creationTime=Ai(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function lo(t){var h;const e=t.auth,n=await t.getIdToken(),s=await Gi(t,ao(e,{idToken:n}));ne(s==null?void 0:s.users.length,e,"internal-error");const i=s.users[0];t._notifyReloadListener(i);const r=(h=i.providerUserInfo)!=null&&h.length?Zf(i.providerUserInfo):[],o=Bb(t.providerData,r),a=t.isAnonymous,l=!(t.email&&i.passwordHash)&&!(o!=null&&o.length),c=a?l:!1,u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new pl(i.createdAt,i.lastLoginAt),isAnonymous:c};Object.assign(t,u)}async function $b(t){const e=at(t);await lo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Bb(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Zf(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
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
 */async function Hb(t,e){const n=await Jf(t,{},async()=>{const s=ei({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=await Xf(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:s};return t.emulatorConfig&&or(t.emulatorConfig.host)&&(l.credentials="include"),qf.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Vb(t,e){return ni(t,"POST","/v2/accounts:revokeToken",Go(t,e))}/**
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
 */class Ls{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){ne(e.idToken,"internal-error"),ne(typeof e.idToken<"u","internal-error"),ne(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Qu(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ne(e.length!==0,"internal-error");const n=Qu(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ne(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await Hb(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Ls;return s&&(ne(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(ne(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(ne(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ls,this.toJSON())}_performRefresh(){return mn("not implemented")}}/**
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
 */function In(t,e){ne(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class At{constructor({uid:e,auth:n,stsTokenManager:s,...i}){this.providerId="firebase",this.proactiveRefresh=new Ub(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new pl(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await Gi(this,this.stsTokenManager.getToken(this.auth,e));if(ne(n,this.auth,"internal-error"),this.accessToken!==n){this.accessToken=n;try{await this.auth._persistUserIfCurrent(this)}catch(s){ki(`Failed to persist refreshed token: ${s}`)}this.auth._notifyListenersIfCurrent(this)}return n}getIdTokenResult(e){return Fb(this,e)}reload(){return $b(this)}_assign(e){this!==e&&(ne(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const n=new At({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){ne(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await lo(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Dt(this.auth.app))return Promise.reject(Ln(this.auth));const e=await this.getIdToken();return await Gi(this,Lb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const s=n.displayName??void 0,i=n.email??void 0,r=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,l=n._redirectEventId??void 0,c=n.createdAt??void 0,u=n.lastLoginAt??void 0,{uid:h,emailVerified:d,isAnonymous:v,providerData:_,stsTokenManager:m}=n;ne(h&&m,e,"internal-error");const C=Ls.fromJSON(this.name,m);ne(typeof h=="string",e,"internal-error"),In(s,e.name),In(i,e.name),ne(typeof d=="boolean",e,"internal-error"),ne(typeof v=="boolean",e,"internal-error"),In(r,e.name),In(o,e.name),In(a,e.name),In(l,e.name),In(c,e.name),In(u,e.name);const A=new At({uid:h,auth:e,email:i,emailVerified:d,displayName:s,isAnonymous:v,photoURL:o,phoneNumber:r,tenantId:a,stsTokenManager:C,createdAt:c,lastLoginAt:u});return _&&Array.isArray(_)&&(A.providerData=_.map(w=>({...w}))),l&&(A._redirectEventId=l),A}static async _fromIdTokenResponse(e,n,s=!1){const i=new Ls;i.updateFromServerResponse(n);const r=new At({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await lo(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];ne(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?Zf(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(r!=null&&r.length),a=new Ls;a.updateFromIdToken(s);const l=new At({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),c={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new pl(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(r!=null&&r.length)};return Object.assign(l,c),l}}/**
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
 */const Xu=new Map;function _n(t){_s(t instanceof Function,"Expected a class definition");let e=Xu.get(t);return e?(_s(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Xu.set(t,e),e)}/**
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
 */class ep{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}ep.type="NONE";const Zu=ep;/**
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
 */function Ur(t,e,n){return`firebase:${t}:${e}:${n}`}class ds{constructor(e,n,s,i=null){this.persistence=e,this.auth=n,this.userKey=s;const{config:r,name:o}=this.auth;this.fullUserKey=Ur(this.userKey,r.apiKey,o),this.fullPersistenceKey=Ur("persistence",r.apiKey,o),this.initialUser=i,this.boundEventHandler=()=>{Promise.resolve(n._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const n=await this.persistence._setIf(this.fullUserKey,e.toJSON(),i=>typeof i=="object"&&i!==null&&i.uid===e.uid);if(n.persisted)return{persisted:!0};const s=n.existingValue??null;if(!s||typeof s!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:At._fromJSON(this.auth,s)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await ao(this.auth,{idToken:e}).catch(()=>{});return n?At._fromGetAccountInfoResponse(this.auth,n,e):null}return At._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,n,s="authUser"){if(!n.length)return new ds(_n(Zu),e,s);const i=Ur(s,e.config.apiKey,e.name);let r=null,o=null;const a=new Set;for(const _ of n){let m=null;try{m=await _._get(i)}catch{a.add(_);continue}if(m)try{let C;if(typeof m=="string"){const A=await ao(e,{idToken:m}).catch(()=>{});if(!A)break;C=await At._fromGetAccountInfoResponse(e,A,m)}else C=At._fromJSON(e,m);r=C,o=_;break}catch{}}const l=new Set,c=(await Promise.all(n.map(async _=>{try{if(_._probeAvailability){const{available:m,timedOut:C}=await _._probeAvailability();if(m)return _;C&&(a.add(_),l.add(_));return}if(await _._isAvailable())return _}catch{return}}))).filter(_=>_);let u=c[0]||_n(Zu),h=null;o&&r&&(o!==u&&(h=r),u=o);const d=l.has(u)?r:null,v=c.filter(_=>_._shouldAllowMigration);return!u._shouldAllowMigration||!v.length&&!l.has(u)?new ds(u,e,s,d):(l.has(u)||(u=v[0],h&&await u._set(i,h.toJSON())),await Promise.all(n.map(async _=>{if(_!==u&&!a.has(_))try{await _._remove(i)}catch{}})),new ds(u,e,s,d))}}/**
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
 */function eh(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ip(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(tp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(op(e))return"Blackberry";if(ap(e))return"Webos";if(np(e))return"Safari";if((e.includes("chrome/")||sp(e))&&!e.includes("edge/"))return"Chrome";if(rp(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function tp(t=gt()){return/firefox\//i.test(t)}function np(t=gt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function sp(t=gt()){return/crios\//i.test(t)}function ip(t=gt()){return/iemobile/i.test(t)}function rp(t=gt()){return/android/i.test(t)}function op(t=gt()){return/blackberry/i.test(t)}function ap(t=gt()){return/webos/i.test(t)}function rc(t=gt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Wb(t=gt()){var e;return rc(t)&&!!((e=window.navigator)!=null&&e.standalone)}function jb(){return Zy()&&document.documentMode===10}function lp(t=gt()){return rc(t)||rp(t)||ap(t)||op(t)||/windows phone/i.test(t)||ip(t)}/**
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
 */function cp(t,e=[]){let n;switch(t){case"Browser":n=eh(gt());break;case"Worker":n=`${eh(gt())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${ti}/${s}`}/**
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
 */class zb{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function Kb(t,e={}){return ni(t,"GET","/v2/passwordPolicy",Go(t,e))}/**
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
 */const Gb=6;class qb{constructor(e){var s;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??Gb,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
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
 */class Yb{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new th(this),this.idTokenSubscription=new th(this),this.beforeStateQueue=new zb(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Gf,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=_n(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted){try{this.persistenceManager=await ds.create(this,e)}catch(o){ki(`Failed to initialize persistence: ${o}`),this.persistenceManager=await ds.create(this,[])}finally{(s=this._resolvePersistenceManagerAvailable)==null||s.call(this)}if(!this._deleted){if((i=this._popupRedirectResolver)!=null&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(n)}catch(o){ki(`Failed to initialize current user: ${o}`)}this.lastNotifiedUid=((r=this.currentUser)==null?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const n=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!n)){if(this.currentUser&&n&&this.currentUser.uid===n.uid){const s=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(n),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){s!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}n&&ne(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const n=await ao(this,{idToken:e}),s=await At._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var o;if(Dt(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const n=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),s=n?JSON.stringify(n.toJSON()):null;let i=n,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(o=this.redirectUser)==null?void 0:o._redirectEventId,l=i==null?void 0:i._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&(c!=null&&c.user)&&(i=c.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i,i===n?s:null):this.directlySetCurrentUser(null)}return ne(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i,!1,i===n):this.reloadAndSetCurrentUserOrClear(i,i===n?s:null)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e,n=null){try{await lo(e)}catch(r){if(ic(r))return this.directlySetCurrentUser(null)}const s=n!==null,i=s&&JSON.stringify(e.toJSON())===n;return!s||i?this.directlySetCurrentUser(e,!1,i):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=Rb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Dt(this.app))return Promise.reject(Ln(this));const n=e?at(e):null;return n&&ne(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ne(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Dt(this.app)?Promise.reject(Ln(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Dt(this.app)?Promise.reject(Ln(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(_n(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Kb(this),n=new qb(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new rr("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await Vb(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&_n(e)||this._popupRedirectResolver;ne(n,this,"argument-error"),this.redirectPersistenceManager=await ds.create(this,[_n(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)==null?void 0:s._redirectEventId)===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let n;try{n=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(s){const i=(s==null?void 0:s.message)||String(s),r=oo(this,"internal-error",`An internal AuthError has occurred: ${i}`);throw r.customData={originalError:s},r}if(!(this._deleted||e!==this.currentUser)&&!n.persisted){const s=n.storedUser??null;s&&ne(this.tenantId===s.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(s,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(ne(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}).catch(l=>{if(!o)if(typeof n!="function"&&n.error)n.error(l);else if(s)s(l);else throw l}),typeof n=="function"){const l=e.addObserver(n,s,i);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e,n=!1,s=!1){const i=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!n||s)&&i(),this.persistenceManager&&!s)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(r){const o=(r==null?void 0:r.message)||String(r),a=oo(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:r},a}if(n&&!s){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}i()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ne(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=cp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var i;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((i=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:i.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){var n;if(Dt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&ki(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function qo(t){return at(t)}class th{constructor(e){this.auth=e,this.observer=null,this.addObserver=lv(n=>this.observer=n)}get next(){return ne(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let oc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Jb(t){oc=t}function Qb(t){return oc.loadJS(t)}function Xb(){return oc.gapiScript}function Zb(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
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
 */function ew(t,e){const n=ec(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(gs(r,e??{}))return i;Gn(i,"already-initialized")}return n.initialize({options:e})}function tw(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(_n);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function nw(t,e,n){const s=qo(t);ne(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=up(e),{host:o,port:a}=sw(e),l=a===null?"":`:${a}`,c={url:`${r}//${o}${l}/`},u=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){ne(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),ne(gs(c,s.config.emulator)&&gs(u,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=c,s.emulatorConfig=u,s.settings.appVerificationDisabledForTesting=!0,or(o)?Ff(`${r}//${o}${l}`):iw()}function up(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function sw(t){const e=up(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:nh(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:nh(o)}}}function nh(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function iw(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class hp{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return mn("not implemented")}_getIdTokenResponse(e){return mn("not implemented")}_linkToIdToken(e,n){return mn("not implemented")}_getReauthenticationResolver(e){return mn("not implemented")}}/**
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
 */async function Fs(t,e){return Qf(t,"POST","/v1/accounts:signInWithIdp",Go(t,e))}/**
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
 */const rw="http://localhost";class ys extends hp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new ys(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Gn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i,...r}=n;if(!s||!i)return null;const o=new ys(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Fs(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,Fs(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Fs(e,n)}buildRequest(){const e={requestUri:rw,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=ei(n)}return e}}/**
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
 */class dp{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class lr extends dp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class kn extends lr{constructor(){super("facebook.com")}static credential(e){return ys._fromParams({providerId:kn.PROVIDER_ID,signInMethod:kn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return kn.credentialFromTaggedObject(e)}static credentialFromError(e){return kn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return kn.credential(e.oauthAccessToken)}catch{return null}}}kn.FACEBOOK_SIGN_IN_METHOD="facebook.com";kn.PROVIDER_ID="facebook.com";/**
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
 */class An extends lr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return ys._fromParams({providerId:An.PROVIDER_ID,signInMethod:An.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return An.credentialFromTaggedObject(e)}static credentialFromError(e){return An.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return An.credential(n,s)}catch{return null}}}An.GOOGLE_SIGN_IN_METHOD="google.com";An.PROVIDER_ID="google.com";/**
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
 */class Rn extends lr{constructor(){super("github.com")}static credential(e){return ys._fromParams({providerId:Rn.PROVIDER_ID,signInMethod:Rn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Rn.credentialFromTaggedObject(e)}static credentialFromError(e){return Rn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Rn.credential(e.oauthAccessToken)}catch{return null}}}Rn.GITHUB_SIGN_IN_METHOD="github.com";Rn.PROVIDER_ID="github.com";/**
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
 */class Pn extends lr{constructor(){super("twitter.com")}static credential(e,n){return ys._fromParams({providerId:Pn.PROVIDER_ID,signInMethod:Pn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Pn.credentialFromTaggedObject(e)}static credentialFromError(e){return Pn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return Pn.credential(n,s)}catch{return null}}}Pn.TWITTER_SIGN_IN_METHOD="twitter.com";Pn.PROVIDER_ID="twitter.com";/**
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
 */async function ow(t,e){return Qf(t,"POST","/v1/accounts:signUp",Go(t,e))}/**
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
 */class Hn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await At._fromIdTokenResponse(e,s,i),o=sh(s);return new Hn({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=sh(s);return new Hn({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function sh(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */async function aw(t){var i;if(Dt(t.app))return Promise.reject(Ln(t));const e=qo(t);if(await e._initializationPromise,(i=e.currentUser)!=null&&i.isAnonymous)return new Hn({user:e.currentUser,providerId:null,operationType:"signIn"});const n=await ow(e,{returnSecureToken:!0}),s=await Hn._fromIdTokenResponse(e,"signIn",n,!0);return await e._updateCurrentUser(s.user),s}/**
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
 */class co extends Sn{constructor(e,n,s,i){super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,co.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new co(e,n,s,i)}}function fp(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?co._fromErrorAndOperation(t,r,e,s):r})}async function lw(t,e,n=!1){const s=await Gi(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Hn._forOperation(t,"link",s)}/**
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
 */async function cw(t,e,n=!1){const{auth:s}=t;if(Dt(s.app))return Promise.reject(Ln(s));const i="reauthenticate";try{const r=await Gi(t,fp(s,i,e,t),n);ne(r.idToken,s,"internal-error");const o=sc(r.idToken);ne(o,s,"internal-error");const{sub:a}=o;return ne(t.uid===a,s,"user-mismatch"),Hn._forOperation(t,i,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&Gn(s,"user-mismatch"),r}}/**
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
 */async function uw(t,e,n=!1){if(Dt(t.app))return Promise.reject(Ln(t));const s="signIn",i=await fp(t,s,e),r=await Hn._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}function hw(t,e,n,s){return at(t).onIdTokenChanged(e,n,s)}function dw(t,e,n){return at(t).beforeAuthStateChanged(e,n)}function fw(t,e,n,s){return at(t).onAuthStateChanged(e,n,s)}const uo="__sak";/**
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
 */class pp{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(uo,"1"),this.storage.removeItem(uo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const pw=1e3,gw=10;class gp extends pp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=lp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);jb()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,gw):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},pw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}gp.type="LOCAL";const mw=gp;/**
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
 */class mp extends pp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}mp.type="SESSION";const _p=mp;/**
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
 */function _w(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class Yo{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new Yo(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async c=>c(n.origin,r)),l=await _w(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Yo.receivers=[];/**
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
 */function ac(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class yw{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const c=ac("",20);i.port1.start();const u=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(h){const d=h;if(d.data.eventId===c)switch(d.data.status){case"ack":clearTimeout(u),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(d.data.response);break;default:clearTimeout(u),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Zt(){return window}function vw(t){Zt().location.href=t}/**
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
 */function yp(){return typeof Zt().WorkerGlobalScope<"u"&&typeof Zt().importScripts=="function"}async function bw(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function ww(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function Cw(){return yp()?self:null}/**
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
 */const vp="firebaseLocalStorageDb",Sw=1,zs="firebaseLocalStorage",ho="fbase_key",ih="firebase:auth:idb",Ew=800,Iw=3,rh=800,cr=2500,Us="DB_TIMEOUT";class ur{constructor(e){this.request=e}toPromise(e=cr){return new Promise((n,s)=>{let i=!1;const r=setTimeout(()=>{var o;if(!i){i=!0;try{(o=this.request.transaction)==null||o.abort()}catch{}s(new Error(Us))}},e);this.request.addEventListener("success",()=>{i||(i=!0,clearTimeout(r),n(this.request.result))}),this.request.addEventListener("error",()=>{i||(i=!0,clearTimeout(r),s(this.request.error))})})}}function Jo(t,e){return t.transaction([zs],e?"readwrite":"readonly").objectStore(zs)}function Tw(){const t=indexedDB.deleteDatabase(vp);return new ur(t).toPromise()}function bp(){const t=indexedDB.open(vp,Sw);return new Promise((e,n)=>{let s=!1;const i=setTimeout(()=>{s||(s=!0,n(new Error(Us)))},cr);t.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(t.error))}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(zs,{keyPath:ho})}catch(o){s||(s=!0,clearTimeout(i),n(o))}}),t.addEventListener("success",async()=>{const r=t.result;if(s){r.close();return}if(clearTimeout(i),r.objectStoreNames.contains(zs))s=!0,e(r);else{r.close();try{await Tw();const o=await bp();s=!0,e(o)}catch(o){s||(s=!0,n(o))}}})})}async function xw(t,e,n,s=cr){const i=Jo(t,!0).put({[ho]:e,value:n});return new ur(i).toPromise(s)}async function kw(t,e){const n=Jo(t,!1).get(e),s=await new ur(n).toPromise();return s===void 0?null:s.value}function Aw(t,e,n=cr){const s=Jo(t,!0).delete(e);return new ur(s).toPromise(n)}function Rw(t){return t.error?t.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function oh(t,e){if(t===void 0)return!0;try{return JSON.stringify(t.value)!==JSON.stringify(e)}catch{return!0}}function Na(t,e,n,s=cr){const i=t.transaction([zs],"readwrite"),r=i.objectStore(zs);return new Promise((o,a)=>{let l=!1,c=!1,u={changed:!0,skipped:!1,existingValue:null};const h=setTimeout(()=>{if(!l){l=!0;try{i.abort()}catch{}a(new Error(Us))}},s),d=_=>{l||(l=!0,clearTimeout(h),o(_))},v=_=>{l||(l=!0,clearTimeout(h),a(_))};try{i.addEventListener("complete",()=>{c&&d(u)}),i.addEventListener("error",()=>v(i.error??new Error("IndexedDB transaction error"))),i.addEventListener("abort",()=>v(Rw(i)));const _=r.get(e);_.addEventListener("error",()=>v(_.error)),_.addEventListener("success",()=>{if(!l)try{const m=_.result,C=(m==null?void 0:m.value)??null,{request:A,changed:w}=n(r,m);if(!A){u={changed:!1,skipped:!0,existingValue:C},c=!0;return}u={changed:w,skipped:!1,existingValue:C},A.addEventListener("error",()=>v(A.error)),A.addEventListener("success",()=>{c=!0})}catch(m){try{i.abort()}catch{}v(m)}})}catch(_){v(_)}})}class wp{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=bp();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,n=()=>!0){let s=0;for(;;){if(!n())return;let i,r=null;try{const o=this._openDb();return r=this.dbPromise,i=await o,n()?await e(i):void 0}catch(o){if(i)i.close(),r&&this.dbPromise===r&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===r){const l=this.dbPromise;this.dbPromise=null;try{(await l).close()}catch{}}if(o instanceof Error&&o.message===Us||!n()||s++>Iw)throw o}}}async initializeServiceWorkerMessaging(){return yp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Yo._getInstance(Cw()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,s;if(this.activeServiceWorker=await bw(),!this.activeServiceWorker)return;this.sender=new yw(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(s=e[0])!=null&&s.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||ww()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await xw(e,uo,"1",rh),await Aw(e,uo,rh)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Us}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,n){return(await this._withPendingWrite(async()=>{const i=await this._withRetries(r=>Na(r,e,(o,a)=>({changed:oh(a,n),request:o.put({[ho]:e,value:n})})));return this.localCache[e]=n,i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,n,s){const i=await this._withPendingWrite(async()=>{const r=await this._withRetries(o=>Na(o,e,(a,l)=>{const c=(l==null?void 0:l.value)??null;return s(c)?{changed:oh(l,n),request:a.put({[ho]:e,value:n})}:{request:null,changed:!1}}));return this.localCache[e]=r.skipped?r.existingValue:n,r});return i.skipped?{persisted:!1,existingValue:i.existingValue}:(i.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const n=await this._withRetries(s=>kw(s,e));return this.localCache[e]=n,n}catch(n){if(n instanceof Error&&n.message===Us&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw n}}async _remove(e){return(await this._withPendingWrite(async()=>{const s=await this._withRetries(i=>Na(i,e,(r,o)=>({changed:o!==void 0,request:r.delete(e)})));return delete this.localCache[e],s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const n=await this._withRetries(r=>{const o=Jo(r,!1).getAll();return new ur(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!n)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const s=[],i=new Set;if(n.length!==0)for(const{fbase_key:r,value:o}of n)i.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(o)&&(this.notifyListeners(r,o),s.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!i.has(r)&&(this.notifyListeners(r,null),s.push(r));return s}catch(n){return!this.isClosing&&e===this.pollGeneration&&ki(`Firebase Auth cross-tab polling failed with error: ${n}`),[]}}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(ih);return e.onmessage=n=>{var i;const s=(i=n.data)==null?void 0:i.key;typeof s=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,s)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const n=new BroadcastChannel(ih);try{n.postMessage({key:e})}finally{n.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},Ew)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}wp.type="LOCAL";const Pw=wp;new ar(3e4,6e4);/**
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
 */function Nw(t,e){return e?_n(e):(ne(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class lc extends hp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Fs(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Fs(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Fs(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function Mw(t){return uw(t.auth,new lc(t),t.bypassAuthState)}function Ow(t){const{auth:e,user:n}=t;return ne(n,e,"internal-error"),cw(n,new lc(t),t.bypassAuthState)}async function Dw(t){const{auth:e,user:n}=t;return ne(n,e,"internal-error"),lw(n,new lc(t),t.bypassAuthState)}/**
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
 */class Cp{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let c;try{c=await this.getIdpTask(a)(l)}catch(u){this.reject(u);return}this.resolve(c)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Mw;case"linkViaPopup":case"linkViaRedirect":return Dw;case"reauthViaPopup":case"reauthViaRedirect":return Ow;default:Gn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const Lw=new ar(2e3,1e4);class is extends Cp{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,this.pollStopped=!1,is.currentPopupAction&&is.currentPopupAction.cancel(),is.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ne(e,this.auth,"internal-error"),e}async onExecution(){_s(this.filter.length===1,"Popup operations only handle one event");const e=ac();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Bt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Bt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,is.currentPopupAction===this&&(is.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{var n,s;if(!this.pollStopped){if((s=(n=this.authWindow)==null?void 0:n.window)!=null&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Bt(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Lw.get())}};e()}}is.currentPopupAction=null;/**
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
 */const Fw="pendingRedirect",$r=new Map;class Uw extends Cp{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=$r.get(this.auth._key());if(!e){try{const s=await $w(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}$r.set(this.auth._key(),e)}return this.bypassAuthState||$r.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function $w(t,e){const n=Vw(e),s=Hw(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function Bw(t,e){$r.set(t._key(),e)}function Hw(t){return _n(t._redirectPersistence)}function Vw(t){return Ur(Fw,t.config.apiKey,t.name)}async function Ww(t,e,n=!1){if(Dt(t.app))return Promise.reject(Ln(t));const s=qo(t),i=Nw(s,e),o=await new Uw(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const jw=10*60*1e3;class zw{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Kw(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!Sp(e)){const i=((s=e.error.code)==null?void 0:s.split("auth/")[1])||"internal-error";n.onError(Bt(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=jw&&this.cachedEventUids.clear(),this.cachedEventUids.has(ah(e))}saveEventToCache(e){this.cachedEventUids.add(ah(e)),this.lastProcessedEventTime=Date.now()}}function ah(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Sp({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Kw(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Sp(t);default:return!1}}/**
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
 */async function Gw(t,e={}){return ni(t,"GET","/v1/projects",e)}/**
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
 */const qw=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Yw=/^https?/;async function Jw(t){if(t.config.emulator)return;const{authorizedDomains:e}=await Gw(t);for(const n of e)try{if(Qw(n))return}catch{}Gn(t,"unauthorized-domain")}function Qw(t){const e=fl(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!Yw.test(n))return!1;if(qw.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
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
 */const Xw=new ar(3e4,6e4);function lh(){const t=Zt().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Zw(t){return new Promise((e,n)=>{var i,r,o;function s(){lh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{lh(),n(Bt(t,"network-request-failed"))},timeout:Xw.get()})}if((r=(i=Zt().gapi)==null?void 0:i.iframes)!=null&&r.Iframe)e(gapi.iframes.getContext());else if((o=Zt().gapi)!=null&&o.load)s();else{const a=Zb("iframefcb");return Zt()[a]=()=>{gapi.load?s():n(Bt(t,"network-request-failed"))},Qb(`${Xb()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw Br=null,e})}let Br=null;function e0(t){return Br=Br||Zw(t),Br}/**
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
 */const t0=new ar(5e3,15e3),n0="__/auth/iframe",s0="emulator/auth/iframe",i0={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},r0=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function o0(t){const e=t.config;ne(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?nc(e,s0):`https://${t.config.authDomain}/${n0}`,s={apiKey:e.apiKey,appName:t.name,v:ti},i=r0.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${ei(s).slice(1)}`}async function a0(t){const e=await e0(t),n=Zt().gapi;return ne(n,t,"internal-error"),e.open({where:document.body,url:o0(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:i0,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=Bt(t,"network-request-failed"),a=Zt().setTimeout(()=>{r(o)},t0.get());function l(){Zt().clearTimeout(a),i(s)}s.ping(l).then(l,()=>{r(o)})}))}/**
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
 */const l0={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},c0=500,u0=600,h0="_blank",d0="http://localhost";class ch{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function f0(t,e,n,s=c0,i=u0){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const l={...l0,width:s.toString(),height:i.toString(),top:r,left:o},c=gt().toLowerCase();n&&(a=sp(c)?h0:n),tp(c)&&(e=e||d0,l.scrollbars="yes");const u=Object.entries(l).reduce((d,[v,_])=>`${d}${v}=${_},`,"");if(Wb(c)&&a!=="_self")return p0(e||"",a),new ch(null);const h=window.open(e||"",a,u);ne(h,t,"popup-blocked");try{h.focus()}catch{}return new ch(h)}function p0(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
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
 */const g0="__/auth/handler",m0="emulator/auth/handler",_0=encodeURIComponent("fac");async function uh(t,e,n,s,i,r){ne(t.config.authDomain,t,"auth-domain-config-required"),ne(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:ti,eventId:i};if(e instanceof dp){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",so(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,h]of Object.entries({}))o[u]=h}if(e instanceof lr){const u=e.getScopes().filter(h=>h!=="");u.length>0&&(o.scopes=u.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const u of Object.keys(a))a[u]===void 0&&delete a[u];const l=await t._getAppCheckToken(),c=l?`#${_0}=${encodeURIComponent(l)}`:"";return`${y0(t)}?${ei(a).slice(1)}${c}`}function y0({config:t}){return t.emulator?nc(t,m0):`https://${t.authDomain}/${g0}`}/**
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
 */const Ma="webStorageSupport";class v0{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=_p,this._completeRedirectFn=Ww,this._overrideRedirectResult=Bw}async _openPopup(e,n,s,i){var o;_s((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const r=await uh(e,n,s,fl(),i);return f0(e,r,ac())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await uh(e,n,s,fl(),i);return vw(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(_s(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await a0(e),s=new zw(e);return n.register("authEvent",i=>(ne(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Ma,{type:Ma},i=>{var o;const r=(o=i==null?void 0:i[0])==null?void 0:o[Ma];r!==void 0&&n(!!r),Gn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Jw(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return lp()||np()||rc()}}const b0=v0;var hh="@firebase/auth",dh="1.13.13";/**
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
 */class w0{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ne(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function C0(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function S0(t){js(new ms("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;ne(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:cp(t)},c=new Yb(s,i,r,l);return tw(c,n),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),js(new ms("auth-internal",e=>{const n=qo(e.getProvider("auth").getImmediate());return(s=>new w0(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Dn(hh,dh,C0(t)),Dn(hh,dh,"esm2020")}/**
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
 */function E0(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}function I0(t){return new Promise((e,n)=>{const s=document.createElement("script");try{Eb(s,t)}catch(i){n(i);return}s.onload=e,s.onerror=i=>{const r=Bt("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",E0().appendChild(s)})}/**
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
 */const T0=5*60,x0=Of("authIdTokenMaxAge")||T0;let fh=null;const k0=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>x0)return;const i=n==null?void 0:n.token;fh!==i&&(fh=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function A0(t=Hf()){const e=ec(t,"auth");if(e.isInitialized())return e.getImmediate();const n=ew(t,{popupRedirectResolver:b0,persistence:[Pw,mw,_p]}),s=Of("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const o=k0(r.toString());dw(n,o,()=>o(n.currentUser)),hw(n,a=>o(a))}}const i=Nf("auth");return i&&nw(n,`http://${i}`),n}Jb({loadJS:I0,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});S0("Browser");var ph={};const gh="@firebase/database",mh="1.1.8";/**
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
 */let Ep="";function R0(t){Ep=t}/**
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
 */class P0{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Qe(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:ji(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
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
 */class N0{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return Wt(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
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
 */const Ip=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new P0(e)}}catch{}return new N0},as=Ip("localStorage"),M0=Ip("sessionStorage");/**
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
 */const $s=new Xl("@firebase/database"),Tp=function(){let t=1;return function(){return t++}}(),xp=function(t){const e=hv(t),n=new av;n.update(e);const s=n.digest();return Yl.encodeByteArray(s)},hr=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=hr.apply(null,s):typeof s=="object"?e+=Qe(s):e+=s,e+=" "}return e};let Ri=null,_h=!0;const O0=function(t,e){$(!0,"Can't turn on custom loggers persistently."),$s.logLevel=Pe.VERBOSE,Ri=$s.log.bind($s)},et=function(...t){if(_h===!0&&(_h=!1,Ri===null&&M0.get("logging_enabled")===!0&&O0()),Ri){const e=hr.apply(null,t);Ri(e)}},dr=function(t){return function(...e){et(t,...e)}},gl=function(...t){const e="FIREBASE INTERNAL ERROR: "+hr(...t);$s.error(e)},wn=function(...t){const e=`FIREBASE FATAL ERROR: ${hr(...t)}`;throw $s.error(e),new Error(e)},pt=function(...t){const e="FIREBASE WARNING: "+hr(...t);$s.warn(e)},D0=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&pt("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},Qo=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},L0=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Ks="[MIN_NAME]",vs="[MAX_NAME]",Cs=function(t,e){if(t===e)return 0;if(t===Ks||e===vs)return-1;if(e===Ks||t===vs)return 1;{const n=yh(t),s=yh(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},F0=function(t,e){return t===e?0:t<e?-1:1},ui=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Qe(e))},cc=function(t){if(typeof t!="object"||t===null)return Qe(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=Qe(e[s]),n+=":",n+=cc(t[e[s]]);return n+="}",n},kp=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function tt(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const Ap=function(t){$(!Qo(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,a,l;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=a+s,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const c=[];for(l=n;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(i?1:0),c.reverse();const u=c.join("");let h="";for(l=0;l<64;l+=8){let d=parseInt(u.substr(l,8),2).toString(16);d.length===1&&(d="0"+d),h=h+d}return h.toLowerCase()},U0=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},$0=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},B0=new RegExp("^-?(0*)\\d{1,10}$"),H0=-2147483648,V0=2147483647,yh=function(t){if(B0.test(t)){const e=Number(t);if(e>=H0&&e<=V0)return e}return null},si=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw pt("Exception was thrown by user callback.",n),e},Math.floor(0))}},W0=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Pi=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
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
 */class j0{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,Dt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)==null||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){pt(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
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
 */class z0{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(et("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',pt(e)}}class Hr{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Hr.OWNER="owner";/**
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
 */const uc="5",Rp="v",Pp="s",Np="r",Mp="f",Op=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Dp="ls",Lp="p",ml="ac",Fp="websocket",Up="long_polling";/**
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
 */class $p{constructor(e,n,s,i,r=!1,o="",a=!1,l=!1,c=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=as.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&as.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function K0(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function Bp(t,e,n){$(typeof e=="string","typeof type must == string"),$(typeof n=="object","typeof params must == object");let s;if(e===Fp)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===Up)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);K0(t)&&(n.ns=t.namespace);const i=[];return tt(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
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
 */class G0{constructor(){this.counters_={}}incrementCounter(e,n=1){Wt(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return $y(this.counters_)}}/**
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
 */const Oa={},Da={};function hc(t){const e=t.toString();return Oa[e]||(Oa[e]=new G0),Oa[e]}function q0(t,e){const n=t.toString();return Da[n]||(Da[n]=e()),Da[n]}/**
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
 */class Y0{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&si(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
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
 */const vh="start",J0="close",Q0="pLPCommand",X0="pRTLPCB",Hp="id",Vp="pw",Wp="ser",Z0="cb",eC="seg",tC="ts",nC="d",sC="dframe",jp=1870,zp=30,iC=jp-zp,rC=25e3,oC=3e4;class Ms{constructor(e,n,s,i,r,o,a){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=dr(e),this.stats_=hc(n),this.urlFn=l=>(this.appCheckToken&&(l[ml]=this.appCheckToken),Bp(n,Up,l))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new Y0(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(oC)),L0(()=>{if(this.isClosed_)return;this.scriptTagHolder=new dc((...r)=>{const[o,a,l,c,u]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===vh)this.id=a,this.password=l;else if(o===J0)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[vh]="t",s[Wp]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[Z0]=this.scriptTagHolder.uniqueCallbackIdentifier),s[Rp]=uc,this.transportSessionId&&(s[Pp]=this.transportSessionId),this.lastSessionId&&(s[Dp]=this.lastSessionId),this.applicationId&&(s[Lp]=this.applicationId),this.appCheckToken&&(s[ml]=this.appCheckToken),typeof location<"u"&&location.hostname&&Op.test(location.hostname)&&(s[Np]=Mp);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Ms.forceAllow_=!0}static forceDisallow(){Ms.forceDisallow_=!0}static isAvailable(){return Ms.forceAllow_?!0:!Ms.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!U0()&&!$0()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Qe(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Rf(n),i=kp(s,iC);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[sC]="t",s[Hp]=e,s[Vp]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Qe(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class dc{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=Tp(),window[Q0+this.uniqueCallbackIdentifier]=e,window[X0+this.uniqueCallbackIdentifier]=n,this.myIFrame=dc.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){et("frame writing exception"),a.stack&&et(a.stack),et(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||et("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Hp]=this.myID,e[Vp]=this.myPW,e[Wp]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+zp+s.length<=jp;){const o=this.pendingSegs.shift();s=s+"&"+eC+i+"="+o.seg+"&"+tC+i+"="+o.ts+"&"+nC+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(rC)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{et("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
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
 */const aC=16384,lC=45e3;let fo=null;typeof MozWebSocket<"u"?fo=MozWebSocket:typeof WebSocket<"u"&&(fo=WebSocket);class Lt{constructor(e,n,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=dr(this.connId),this.stats_=hc(n),this.connURL=Lt.connectionURL_(n,o,a,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[Rp]=uc,typeof location<"u"&&location.hostname&&Op.test(location.hostname)&&(o[Np]=Mp),n&&(o[Pp]=n),s&&(o[Dp]=s),i&&(o[ml]=i),r&&(o[Lp]=r),Bp(e,Fp,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,as.set("previous_websocket_failure",!0);try{let s;ev(),this.mySock=new fo(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){Lt.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&fo!==null&&!Lt.forceDisallow_}static previouslyFailed(){return as.isInMemoryStorage||as.get("previous_websocket_failure")===!0}markConnectionHealthy(){as.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=ji(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if($(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=Qe(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=kp(n,aC);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(lC))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Lt.responsesRequiredToBeHealthy=2;Lt.healthyTimeout=3e4;/**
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
 */class qi{static get ALL_TRANSPORTS(){return[Ms,Lt]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=Lt&&Lt.isAvailable();let s=n&&!Lt.previouslyFailed();if(e.webSocketOnly&&(n||pt("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Lt];else{const i=this.transports_=[];for(const r of qi.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);qi.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}qi.globalTransportInitialized_=!1;/**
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
 */const cC=6e4,uC=5e3,hC=10*1024,dC=100*1024,La="t",bh="d",fC="s",wh="r",pC="e",Ch="o",Sh="a",Eh="n",Ih="p",gC="h";class mC{constructor(e,n,s,i,r,o,a,l,c,u){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=u,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=dr("c:"+this.id+":"),this.transportManager_=new qi(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=Pi(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>dC?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>hC?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(La in e){const n=e[La];n===Sh?this.upgradeIfSecondaryHealthy_():n===wh?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===Ch&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=ui("t",e),s=ui("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Ih,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:Sh,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Eh,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=ui("t",e),s=ui("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=ui(La,e);if(bh in e){const s=e[bh];if(n===gC){const i={...s};this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===Eh){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===fC?this.onConnectionShutdown_(s):n===wh?this.onReset_(s):n===pC?gl("Server Error: "+s):n===Ch?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):gl("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),uc!==s&&pt("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),Pi(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(cC))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Pi(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(uC))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Ih,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(as.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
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
 */class Kp{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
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
 */class Gp{constructor(e){this.allowedEvents_=e,this.listeners_={},$(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){$(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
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
 */class po extends Gp{static getInstance(){return new po}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!Ql()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return $(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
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
 */const Th=32,xh=768;class Ae{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function Ce(){return new Ae("")}function de(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function Vn(t){return t.pieces_.length-t.pieceNum_}function Me(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new Ae(t.pieces_,e)}function fc(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function _C(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function Yi(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function qp(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new Ae(e,0)}function We(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof Ae)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new Ae(n,0)}function fe(t){return t.pieceNum_>=t.pieces_.length}function dt(t,e){const n=de(t),s=de(e);if(n===null)return e;if(n===s)return dt(Me(t),Me(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function yC(t,e){const n=Yi(t,0),s=Yi(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=Cs(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function pc(t,e){if(Vn(t)!==Vn(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function Rt(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(Vn(t)>Vn(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class vC{constructor(e,n){this.errorPrefix_=n,this.parts_=Yi(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=Ko(this.parts_[s]);Yp(this)}}function bC(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=Ko(e),Yp(t)}function wC(t){const e=t.parts_.pop();t.byteLength_-=Ko(e),t.parts_.length>0&&(t.byteLength_-=1)}function Yp(t){if(t.byteLength_>xh)throw new Error(t.errorPrefix_+"has a key path longer than "+xh+" bytes ("+t.byteLength_+").");if(t.parts_.length>Th)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Th+") or object contains a cycle "+ns(t))}function ns(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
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
 */class gc extends Gp{static getInstance(){return new gc}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return $(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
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
 */const hi=1e3,CC=60*5*1e3,kh=30*1e3,SC=1.3,EC=3e4,IC="server_kill",Ah=3;class bn extends Kp{constructor(e,n,s,i,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=bn.nextPersistentConnectionId_++,this.log_=dr("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=hi,this.maxReconnectDelay_=CC,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");gc.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&po.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(Qe(r)),$(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new Ot,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),$(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),$(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const l=a.d,c=a.s;bn.warnOnListenWarnings_(l,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&Wt(e,"w")){const s=ps(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();pt(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||ov(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=kh)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=rv(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),$(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Qe(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):gl("Unrecognized action received from server: "+Qe(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){$(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=hi,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=hi,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>EC&&(this.reconnectDelay_=hi),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*SC)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+bn.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,s())},c=function(h){$(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(h)};this.realtime_={close:l,sendRequest:c};const u=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[h,d]=await Promise.all([this.authTokenProvider_.getToken(u),this.appCheckTokenProvider_.getToken(u)]);o?et("getToken() completed but was canceled"):(et("getToken() completed. Creating connection."),this.authToken_=h&&h.accessToken,this.appCheckToken_=d&&d.token,a=new mC(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,v=>{pt(v+" ("+this.repoInfo_.toString()+")"),this.interrupt(IC)},r))}catch(h){this.log_("Failed to get token: "+h),o||(this.repoInfo_.nodeAdmin&&pt(h),l())}}}interrupt(e){et("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){et("Resuming connection for reason: "+e),delete this.interruptReasons_[e],so(this.interruptReasons_)&&(this.reconnectDelay_=hi,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>cc(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new Ae(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){et("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Ah&&(this.reconnectDelay_=kh,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){et("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Ah&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+Ep.replace(/\./g,"-")]=1,Ql()?e["framework.cordova"]=1:Df()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=po.getInstance().currentlyOnline();return so(this.interruptReasons_)&&e}}bn.nextPersistentConnectionId_=0;bn.nextConnectionId_=0;/**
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
 */class pe{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new pe(e,n)}}/**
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
 */class Xo{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new pe(Ks,e),i=new pe(Ks,n);return this.compare(s,i)!==0}minPost(){return pe.MIN}}/**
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
 */let kr;class Jp extends Xo{static get __EMPTY_NODE(){return kr}static set __EMPTY_NODE(e){kr=e}compare(e,n){return Cs(e.name,n.name)}isDefinedOn(e){throw Zs("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return pe.MIN}maxPost(){return new pe(vs,kr)}makePost(e,n){return $(typeof e=="string","KeyIndex indexValue must always be a string."),new pe(e,kr)}toString(){return".key"}}const Bs=new Jp;/**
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
 */class Ar{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Ze{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Ze.RED,this.left=i??vt.EMPTY_NODE,this.right=r??vt.EMPTY_NODE}copy(e,n,s,i,r){return new Ze(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return vt.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return vt.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Ze.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Ze.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Ze.RED=!0;Ze.BLACK=!1;class TC{copy(e,n,s,i,r){return this}insert(e,n,s){return new Ze(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class vt{constructor(e,n=vt.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new vt(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Ze.BLACK,null,null))}remove(e){return new vt(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Ze.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Ar(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new Ar(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new Ar(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new Ar(this.root_,null,this.comparator_,!0,e)}}vt.EMPTY_NODE=new TC;/**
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
 */function xC(t,e){return Cs(t.name,e.name)}function mc(t,e){return Cs(t,e)}/**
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
 */let _l;function kC(t){_l=t}const Qp=function(t){return typeof t=="number"?"number:"+Ap(t):"string:"+t},Xp=function(t){if(t.isLeafNode()){const e=t.val();$(typeof e=="string"||typeof e=="number"||typeof e=="object"&&Wt(e,".sv"),"Priority must be a string or number.")}else $(t===_l||t.isEmpty(),"priority of unexpected type.");$(t===_l||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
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
 */let Rh;class Xe{static set __childrenNodeConstructor(e){Rh=e}static get __childrenNodeConstructor(){return Rh}constructor(e,n=Xe.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,$(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),Xp(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new Xe(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:Xe.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return fe(e)?this:de(e)===".priority"?this.priorityNode_:Xe.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:Xe.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=de(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:($(s!==".priority"||Vn(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,Xe.__childrenNodeConstructor.EMPTY_NODE.updateChild(Me(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+Qp(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Ap(this.value_):e+=this.value_,this.lazyHash_=xp(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===Xe.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof Xe.__childrenNodeConstructor?-1:($(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=Xe.VALUE_TYPE_ORDER.indexOf(n),r=Xe.VALUE_TYPE_ORDER.indexOf(s);return $(i>=0,"Unknown leaf type: "+n),$(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Xe.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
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
 */let Zp,eg;function AC(t){Zp=t}function RC(t){eg=t}class PC extends Xo{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?Cs(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return pe.MIN}maxPost(){return new pe(vs,new Xe("[PRIORITY-POST]",eg))}makePost(e,n){const s=Zp(e);return new pe(n,new Xe("[PRIORITY-POST]",s))}toString(){return".priority"}}const Ue=new PC;/**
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
 */const NC=Math.log(2);class MC{constructor(e){const n=r=>parseInt(Math.log(r)/NC,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const go=function(t,e,n,s){t.sort(e);const i=function(l,c){const u=c-l;let h,d;if(u===0)return null;if(u===1)return h=t[l],d=n?n(h):h,new Ze(d,h.node,Ze.BLACK,null,null);{const v=parseInt(u/2,10)+l,_=i(l,v),m=i(v+1,c);return h=t[v],d=n?n(h):h,new Ze(d,h.node,Ze.BLACK,_,m)}},r=function(l){let c=null,u=null,h=t.length;const d=function(_,m){const C=h-_,A=h;h-=_;const w=i(C+1,A),O=t[C],W=n?n(O):O;v(new Ze(W,O.node,m,null,w))},v=function(_){c?(c.left=_,c=_):(u=_,c=_)};for(let _=0;_<l.count;++_){const m=l.nextBitIsOne(),C=Math.pow(2,l.count-(_+1));m?d(C,Ze.BLACK):(d(C,Ze.BLACK),d(C,Ze.RED))}return u},o=new MC(t.length),a=r(o);return new vt(s||e,a)};/**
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
 */let Fa;const ks={};class yn{static get Default(){return $(ks&&Ue,"ChildrenNode.ts has not been loaded"),Fa=Fa||new yn({".priority":ks},{".priority":Ue}),Fa}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=ps(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof vt?n:null}hasIndex(e){return Wt(this.indexSet_,e.toString())}addIndex(e,n){$(e!==Bs,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(pe.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=go(s,e.getCompare()):a=ks;const l=e.toString(),c={...this.indexSet_};c[l]=e;const u={...this.indexes_};return u[l]=a,new yn(u,c)}addToIndexes(e,n){const s=io(this.indexes_,(i,r)=>{const o=ps(this.indexSet_,r);if($(o,"Missing index implementation for "+r),i===ks)if(o.isDefinedOn(e.node)){const a=[],l=n.getIterator(pe.Wrap);let c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),go(a,o.getCompare())}else return ks;else{const a=n.get(e.name);let l=i;return a&&(l=l.remove(new pe(e.name,a))),l.insert(e,e.node)}});return new yn(s,this.indexSet_)}removeFromIndexes(e,n){const s=io(this.indexes_,i=>{if(i===ks)return i;{const r=n.get(e.name);return r?i.remove(new pe(e.name,r)):i}});return new yn(s,this.indexSet_)}}/**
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
 */let di;class ee{static get EMPTY_NODE(){return di||(di=new ee(new vt(mc),null,yn.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&Xp(this.priorityNode_),this.children_.isEmpty()&&$(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||di}updatePriority(e){return this.children_.isEmpty()?this:new ee(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?di:n}}getChild(e){const n=de(e);return n===null?this:this.getImmediateChild(n).getChild(Me(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if($(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new pe(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?di:this.priorityNode_;return new ee(i,o,r)}}updateChild(e,n){const s=de(e);if(s===null)return n;{$(de(e)!==".priority"||Vn(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(Me(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(Ue,(o,a)=>{n[o]=a.val(e),s++,r&&ee.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+Qp(this.getPriority().val())+":"),this.forEachChild(Ue,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":xp(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new pe(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new pe(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new pe(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,pe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,pe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===fr?-1:0}withIndex(e){if(e===Bs||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new ee(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===Bs||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(Ue),i=n.getIterator(Ue);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===Bs?null:this.indexMap_.get(e.toString())}}ee.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class OC extends ee{constructor(){super(new vt(mc),ee.EMPTY_NODE,yn.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return ee.EMPTY_NODE}isEmpty(){return!1}}const fr=new OC;Object.defineProperties(pe,{MIN:{value:new pe(Ks,ee.EMPTY_NODE)},MAX:{value:new pe(vs,fr)}});Jp.__EMPTY_NODE=ee.EMPTY_NODE;Xe.__childrenNodeConstructor=ee;kC(fr);RC(fr);/**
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
 */const DC=!0;function Ve(t,e=null){if(t===null)return ee.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),$(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new Xe(n,Ve(e))}if(!(t instanceof Array)&&DC){const n=[];let s=!1;if(tt(t,(o,a)=>{if(o.substring(0,1)!=="."){const l=Ve(a);l.isEmpty()||(s=s||!l.getPriority().isEmpty(),n.push(new pe(o,l)))}}),n.length===0)return ee.EMPTY_NODE;const r=go(n,xC,o=>o.name,mc);if(s){const o=go(n,Ue.getCompare());return new ee(r,Ve(e),new yn({".priority":o},{".priority":Ue}))}else return new ee(r,Ve(e),yn.Default)}else{let n=ee.EMPTY_NODE;return tt(t,(s,i)=>{if(Wt(t,s)&&s.substring(0,1)!=="."){const r=Ve(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(Ve(e))}}AC(Ve);/**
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
 */class LC extends Xo{constructor(e){super(),this.indexPath_=e,$(!fe(e)&&de(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?Cs(e.name,n.name):r}makePost(e,n){const s=Ve(e),i=ee.EMPTY_NODE.updateChild(this.indexPath_,s);return new pe(n,i)}maxPost(){const e=ee.EMPTY_NODE.updateChild(this.indexPath_,fr);return new pe(vs,e)}toString(){return Yi(this.indexPath_,0).join("/")}}/**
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
 */class FC extends Xo{compare(e,n){const s=e.node.compareTo(n.node);return s===0?Cs(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return pe.MIN}maxPost(){return pe.MAX}makePost(e,n){const s=Ve(e);return new pe(n,s)}toString(){return".value"}}const UC=new FC;/**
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
 */function tg(t){return{type:"value",snapshotNode:t}}function Gs(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function Ji(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function Qi(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function $C(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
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
 */class _c{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){$(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(Ji(n,a)):$(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(Gs(n,s)):o.trackChildChange(Qi(n,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(Ue,(i,r)=>{n.hasChild(i)||s.trackChildChange(Ji(i,r))}),n.isLeafNode()||n.forEachChild(Ue,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(Qi(i,r,o))}else s.trackChildChange(Gs(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?ee.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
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
 */class Xi{constructor(e){this.indexedFilter_=new _c(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Xi.getStartPost_(e),this.endPost_=Xi.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new pe(n,s))||(s=ee.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=ee.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(ee.EMPTY_NODE);const r=this;return n.forEachChild(Ue,(o,a)=>{r.matches(new pe(o,a))||(i=i.updateImmediateChild(o,ee.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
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
 */class BC{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new Xi(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new pe(n,s))||(s=ee.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=ee.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=ee.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(ee.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,ee.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const h=this.index_.getCompare();o=(d,v)=>h(v,d)}else o=this.index_.getCompare();const a=e;$(a.numChildren()===this.limit_,"");const l=new pe(n,s),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),u=this.rangedFilter_.matches(l);if(a.hasChild(n)){const h=a.getImmediateChild(n);let d=i.getChildAfterChild(this.index_,c,this.reverse_);for(;d!=null&&(d.name===n||a.hasChild(d.name));)d=i.getChildAfterChild(this.index_,d,this.reverse_);const v=d==null?1:o(d,l);if(u&&!s.isEmpty()&&v>=0)return r!=null&&r.trackChildChange(Qi(n,s,h)),a.updateImmediateChild(n,s);{r!=null&&r.trackChildChange(Ji(n,h));const m=a.updateImmediateChild(n,ee.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r!=null&&r.trackChildChange(Gs(d.name,d.node)),m.updateImmediateChild(d.name,d.node)):m}}else return s.isEmpty()?e:u&&o(c,l)>=0?(r!=null&&(r.trackChildChange(Ji(c.name,c.node)),r.trackChildChange(Gs(n,s))),a.updateImmediateChild(n,s).updateImmediateChild(c.name,ee.EMPTY_NODE)):e}}/**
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
 */class yc{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Ue}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return $(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return $(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Ks}hasEnd(){return this.endSet_}getIndexEndValue(){return $(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return $(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:vs}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return $(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Ue}copy(){const e=new yc;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function HC(t){return t.loadsAllData()?new _c(t.getIndex()):t.hasLimit()?new BC(t):new Xi(t)}function Ph(t){const e={};if(t.isDefault())return e;let n;if(t.index_===Ue?n="$priority":t.index_===UC?n="$value":t.index_===Bs?n="$key":($(t.index_ instanceof LC,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Qe(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=Qe(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+Qe(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=Qe(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+Qe(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function Nh(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==Ue&&(e.i=t.index_.toString()),e}/**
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
 */class mo extends Kp{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:($(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=dr("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=mo.getListenId_(e,s),a={};this.listens_[o]=a;const l=Ph(e._queryParams);this.restRequest_(r+".json",l,(c,u)=>{let h=u;if(c===404&&(h=null,c=null),c===null&&this.onDataUpdate_(r,h,!1,s),ps(this.listens_,o)===a){let d;c?c===401?d="permission_denied":d="rest_error:"+c:d="ok",i(d,null)}})}unlisten(e,n){const s=mo.getListenId_(e,n);delete this.listens_[s]}get(e){const n=Ph(e._queryParams),s=e._path.toString(),i=new Ot;return this.restRequest_(s+".json",n,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+ei(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=ji(a.responseText)}catch{pt("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,l)}else a.status!==401&&a.status!==404&&pt("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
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
 */class VC{constructor(){this.rootNode_=ee.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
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
 */function _o(){return{value:null,children:new Map}}function ii(t,e,n){if(fe(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=de(e);t.children.has(s)||t.children.set(s,_o());const i=t.children.get(s);e=Me(e),ii(i,e,n)}}function yl(t,e){if(fe(e))return t.value=null,t.children.clear(),!0;if(t.value!==null){if(t.value.isLeafNode())return!1;{const n=t.value;return t.value=null,n.forEachChild(Ue,(s,i)=>{ii(t,new Ae(s),i)}),yl(t,e)}}else if(t.children.size>0){const n=de(e);return e=Me(e),t.children.has(n)&&yl(t.children.get(n),e)&&t.children.delete(n),t.children.size===0}else return!0}function vl(t,e,n){t.value!==null?n(e,t.value):WC(t,(s,i)=>{const r=new Ae(e.toString()+"/"+s);vl(i,r,n)})}function WC(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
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
 */class jC{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n={...e};return this.last_&&tt(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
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
 */const Mh=10*1e3,zC=30*1e3,KC=5*60*1e3;class GC{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new jC(e);const s=Mh+(zC-Mh)*Math.random();Pi(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;tt(e,(i,r)=>{r>0&&Wt(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),Pi(this.reportStats_.bind(this),Math.floor(Math.random()*2*KC))}}/**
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
 */var Ft;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Ft||(Ft={}));function vc(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function bc(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function wc(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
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
 */class yo{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=Ft.ACK_USER_WRITE,this.source=vc()}operationForChild(e){if(fe(this.path)){if(this.affectedTree.value!=null)return $(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new Ae(e));return new yo(Ce(),n,this.revert)}}else return $(de(this.path)===e,"operationForChild called for unrelated child."),new yo(Me(this.path),this.affectedTree,this.revert)}}/**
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
 */class Zi{constructor(e,n){this.source=e,this.path=n,this.type=Ft.LISTEN_COMPLETE}operationForChild(e){return fe(this.path)?new Zi(this.source,Ce()):new Zi(this.source,Me(this.path))}}/**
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
 */class bs{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=Ft.OVERWRITE}operationForChild(e){return fe(this.path)?new bs(this.source,Ce(),this.snap.getImmediateChild(e)):new bs(this.source,Me(this.path),this.snap)}}/**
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
 */class qs{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=Ft.MERGE}operationForChild(e){if(fe(this.path)){const n=this.children.subtree(new Ae(e));return n.isEmpty()?null:n.value?new bs(this.source,Ce(),n.value):new qs(this.source,Ce(),n)}else return $(de(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new qs(this.source,Me(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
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
 */class Wn{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(fe(e))return this.isFullyInitialized()&&!this.filtered_;const n=de(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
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
 */class qC{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function YC(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push($C(o.childName,o.snapshotNode))}),fi(t,i,"child_removed",e,s,n),fi(t,i,"child_added",e,s,n),fi(t,i,"child_moved",r,s,n),fi(t,i,"child_changed",e,s,n),fi(t,i,"value",e,s,n),i}function fi(t,e,n,s,i,r){const o=s.filter(a=>a.type===n);o.sort((a,l)=>QC(t,a,l)),o.forEach(a=>{const l=JC(t,a,r);i.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,t.query_))})})}function JC(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function QC(t,e,n){if(e.childName==null||n.childName==null)throw Zs("Should only compare child_ events.");const s=new pe(e.childName,e.snapshotNode),i=new pe(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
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
 */function Zo(t,e){return{eventCache:t,serverCache:e}}function Ni(t,e,n,s){return Zo(new Wn(e,n,s),t.serverCache)}function ng(t,e,n,s){return Zo(t.eventCache,new Wn(e,n,s))}function vo(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function ws(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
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
 */let Ua;const XC=()=>(Ua||(Ua=new vt(F0)),Ua);class De{static fromObject(e){let n=new De(null);return tt(e,(s,i)=>{n=n.set(new Ae(s),i)}),n}constructor(e,n=XC()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:Ce(),value:this.value};if(fe(e))return null;{const s=de(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(Me(e),n);return r!=null?{path:We(new Ae(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(fe(e))return this;{const n=de(e),s=this.children.get(n);return s!==null?s.subtree(Me(e)):new De(null)}}set(e,n){if(fe(e))return new De(n,this.children);{const s=de(e),r=(this.children.get(s)||new De(null)).set(Me(e),n),o=this.children.insert(s,r);return new De(this.value,o)}}remove(e){if(fe(e))return this.children.isEmpty()?new De(null):new De(null,this.children);{const n=de(e),s=this.children.get(n);if(s){const i=s.remove(Me(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new De(null):new De(this.value,r)}else return this}}get(e){if(fe(e))return this.value;{const n=de(e),s=this.children.get(n);return s?s.get(Me(e)):null}}setTree(e,n){if(fe(e))return n;{const s=de(e),r=(this.children.get(s)||new De(null)).setTree(Me(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new De(this.value,o)}}fold(e){return this.fold_(Ce(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(We(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,Ce(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(fe(e))return null;{const r=de(e),o=this.children.get(r);return o?o.findOnPath_(Me(e),We(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,Ce(),n)}foreachOnPath_(e,n,s){if(fe(e))return this;{this.value&&s(n,this.value);const i=de(e),r=this.children.get(i);return r?r.foreachOnPath_(Me(e),We(n,i),s):new De(null)}}foreach(e){this.foreach_(Ce(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(We(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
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
 */class Ht{constructor(e){this.writeTree_=e}static empty(){return new Ht(new De(null))}}function Mi(t,e,n){if(fe(e))return new Ht(new De(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=dt(i,e);return r=r.updateChild(o,n),new Ht(t.writeTree_.set(i,r))}else{const i=new De(n),r=t.writeTree_.setTree(e,i);return new Ht(r)}}}function bl(t,e,n){let s=t;return tt(n,(i,r)=>{s=Mi(s,We(e,i),r)}),s}function Oh(t,e){if(fe(e))return Ht.empty();{const n=t.writeTree_.setTree(e,new De(null));return new Ht(n)}}function wl(t,e){return Ss(t,e)!=null}function Ss(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(dt(n.path,e)):null}function Dh(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(Ue,(s,i)=>{e.push(new pe(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new pe(s,i.value))}),e}function Fn(t,e){if(fe(e))return t;{const n=Ss(t,e);return n!=null?new Ht(new De(n)):new Ht(t.writeTree_.subtree(e))}}function Cl(t){return t.writeTree_.isEmpty()}function Ys(t,e){return sg(Ce(),t.writeTree_,e)}function sg(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?($(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=sg(We(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(We(t,".priority"),s)),n}}/**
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
 */function ea(t,e){return ag(e,t)}function ZC(t,e,n,s,i){$(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Mi(t.visibleWrites,e,n)),t.lastWriteId=s}function eS(t,e,n,s){$(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=bl(t.visibleWrites,e,n),t.lastWriteId=s}function tS(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function nS(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);$(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&sS(a,s.path)?i=!1:Rt(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return iS(t),!0;if(s.snap)t.visibleWrites=Oh(t.visibleWrites,s.path);else{const a=s.children;tt(a,l=>{t.visibleWrites=Oh(t.visibleWrites,We(s.path,l))})}return!0}else return!1}function sS(t,e){if(t.snap)return Rt(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&Rt(We(t.path,n),e))return!0;return!1}function iS(t){t.visibleWrites=ig(t.allWrites,rS,Ce()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function rS(t){return t.visible}function ig(t,e,n){let s=Ht.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let a;if(r.snap)Rt(n,o)?(a=dt(n,o),s=Mi(s,a,r.snap)):Rt(o,n)&&(a=dt(o,n),s=Mi(s,Ce(),r.snap.getChild(a)));else if(r.children){if(Rt(n,o))a=dt(n,o),s=bl(s,a,r.children);else if(Rt(o,n))if(a=dt(o,n),fe(a))s=bl(s,Ce(),r.children);else{const l=ps(r.children,de(a));if(l){const c=l.getChild(Me(a));s=Mi(s,Ce(),c)}}}else throw Zs("WriteRecord should have .snap or .children")}}return s}function rg(t,e,n,s,i){if(!s&&!i){const r=Ss(t.visibleWrites,e);if(r!=null)return r;{const o=Fn(t.visibleWrites,e);if(Cl(o))return n;if(n==null&&!wl(o,Ce()))return null;{const a=n||ee.EMPTY_NODE;return Ys(o,a)}}}else{const r=Fn(t.visibleWrites,e);if(!i&&Cl(r))return n;if(!i&&n==null&&!wl(r,Ce()))return null;{const o=function(c){return(c.visible||i)&&(!s||!~s.indexOf(c.writeId))&&(Rt(c.path,e)||Rt(e,c.path))},a=ig(t.allWrites,o,e),l=n||ee.EMPTY_NODE;return Ys(a,l)}}}function oS(t,e,n){let s=ee.EMPTY_NODE;const i=Ss(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(Ue,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=Fn(t.visibleWrites,e);return n.forEachChild(Ue,(o,a)=>{const l=Ys(Fn(r,new Ae(o)),a);s=s.updateImmediateChild(o,l)}),Dh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=Fn(t.visibleWrites,e);return Dh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function aS(t,e,n,s,i){$(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=We(e,n);if(wl(t.visibleWrites,r))return null;{const o=Fn(t.visibleWrites,r);return Cl(o)?i.getChild(n):Ys(o,i.getChild(n))}}function lS(t,e,n,s){const i=We(e,n),r=Ss(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=Fn(t.visibleWrites,i);return Ys(o,s.getNode().getImmediateChild(n))}else return null}function cS(t,e){return Ss(t.visibleWrites,e)}function uS(t,e,n,s,i,r,o){let a;const l=Fn(t.visibleWrites,e),c=Ss(l,Ce());if(c!=null)a=c;else if(n!=null)a=Ys(l,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const u=[],h=o.getCompare(),d=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let v=d.getNext();for(;v&&u.length<i;)h(v,s)!==0&&u.push(v),v=d.getNext();return u}else return[]}function hS(){return{visibleWrites:Ht.empty(),allWrites:[],lastWriteId:-1}}function bo(t,e,n,s){return rg(t.writeTree,t.treePath,e,n,s)}function Cc(t,e){return oS(t.writeTree,t.treePath,e)}function Lh(t,e,n,s){return aS(t.writeTree,t.treePath,e,n,s)}function wo(t,e){return cS(t.writeTree,We(t.treePath,e))}function dS(t,e,n,s,i,r){return uS(t.writeTree,t.treePath,e,n,s,i,r)}function Sc(t,e,n){return lS(t.writeTree,t.treePath,e,n)}function og(t,e){return ag(We(t.treePath,e),t.writeTree)}function ag(t,e){return{treePath:t,writeTree:e}}/**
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
 */class fS{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;$(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),$(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,Qi(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,Ji(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,Gs(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,Qi(s,e.snapshotNode,i.oldSnap));else throw Zs("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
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
 */class pS{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const lg=new pS;class Ec{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new Wn(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Sc(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:ws(this.viewCache_),r=dS(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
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
 */function gS(t){return{filter:t}}function mS(t,e){$(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),$(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function _S(t,e,n,s,i){const r=new fS;let o,a;if(n.type===Ft.OVERWRITE){const c=n;c.source.fromUser?o=Sl(t,e,c.path,c.snap,s,i,r):($(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!fe(c.path),o=Co(t,e,c.path,c.snap,s,i,a,r))}else if(n.type===Ft.MERGE){const c=n;c.source.fromUser?o=vS(t,e,c.path,c.children,s,i,r):($(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=El(t,e,c.path,c.children,s,i,a,r))}else if(n.type===Ft.ACK_USER_WRITE){const c=n;c.revert?o=CS(t,e,c.path,s,i,r):o=bS(t,e,c.path,c.affectedTree,s,i,r)}else if(n.type===Ft.LISTEN_COMPLETE)o=wS(t,e,n.path,s,r);else throw Zs("Unknown operation type: "+n.type);const l=r.getChanges();return yS(e,o,l),{viewCache:o,changes:l}}function yS(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=vo(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(tg(vo(e)))}}function cg(t,e,n,s,i,r){const o=e.eventCache;if(wo(s,n)!=null)return e;{let a,l;if(fe(n))if($(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=ws(e),u=c instanceof ee?c:ee.EMPTY_NODE,h=Cc(s,u);a=t.filter.updateFullNode(e.eventCache.getNode(),h,r)}else{const c=bo(s,ws(e));a=t.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{const c=de(n);if(c===".priority"){$(Vn(n)===1,"Can't have a priority with additional path components");const u=o.getNode();l=e.serverCache.getNode();const h=Lh(s,n,u,l);h!=null?a=t.filter.updatePriority(u,h):a=o.getNode()}else{const u=Me(n);let h;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();const d=Lh(s,n,o.getNode(),l);d!=null?h=o.getNode().getImmediateChild(c).updateChild(u,d):h=o.getNode().getImmediateChild(c)}else h=Sc(s,c,e.serverCache);h!=null?a=t.filter.updateChild(o.getNode(),c,h,u,i,r):a=o.getNode()}}return Ni(e,a,o.isFullyInitialized()||fe(n),t.filter.filtersNodes())}}function Co(t,e,n,s,i,r,o,a){const l=e.serverCache;let c;const u=o?t.filter:t.filter.getIndexedFilter();if(fe(n))c=u.updateFullNode(l.getNode(),s,null);else if(u.filtersNodes()&&!l.isFiltered()){const v=l.getNode().updateChild(n,s);c=u.updateFullNode(l.getNode(),v,null)}else{const v=de(n);if(!l.isCompleteForPath(n)&&Vn(n)>1)return e;const _=Me(n),C=l.getNode().getImmediateChild(v).updateChild(_,s);v===".priority"?c=u.updatePriority(l.getNode(),C):c=u.updateChild(l.getNode(),v,C,_,lg,null)}const h=ng(e,c,l.isFullyInitialized()||fe(n),u.filtersNodes()),d=new Ec(i,h,r);return cg(t,h,n,i,d,a)}function Sl(t,e,n,s,i,r,o){const a=e.eventCache;let l,c;const u=new Ec(i,e,r);if(fe(n))c=t.filter.updateFullNode(e.eventCache.getNode(),s,o),l=Ni(e,c,!0,t.filter.filtersNodes());else{const h=de(n);if(h===".priority")c=t.filter.updatePriority(e.eventCache.getNode(),s),l=Ni(e,c,a.isFullyInitialized(),a.isFiltered());else{const d=Me(n),v=a.getNode().getImmediateChild(h);let _;if(fe(d))_=s;else{const m=u.getCompleteChild(h);m!=null?fc(d)===".priority"&&m.getChild(qp(d)).isEmpty()?_=m:_=m.updateChild(d,s):_=ee.EMPTY_NODE}if(v.equals(_))l=e;else{const m=t.filter.updateChild(a.getNode(),h,_,d,u,o);l=Ni(e,m,a.isFullyInitialized(),t.filter.filtersNodes())}}}return l}function Fh(t,e){return t.eventCache.isCompleteForChild(e)}function vS(t,e,n,s,i,r,o){let a=e;return s.foreach((l,c)=>{const u=We(n,l);Fh(e,de(u))&&(a=Sl(t,a,u,c,i,r,o))}),s.foreach((l,c)=>{const u=We(n,l);Fh(e,de(u))||(a=Sl(t,a,u,c,i,r,o))}),a}function Uh(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function El(t,e,n,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;fe(n)?c=s:c=new De(null).setTree(n,s);const u=e.serverCache.getNode();return c.children.inorderTraversal((h,d)=>{if(u.hasChild(h)){const v=e.serverCache.getNode().getImmediateChild(h),_=Uh(t,v,d);l=Co(t,l,new Ae(h),_,i,r,o,a)}}),c.children.inorderTraversal((h,d)=>{const v=!e.serverCache.isCompleteForChild(h)&&d.value===null;if(!u.hasChild(h)&&!v){const _=e.serverCache.getNode().getImmediateChild(h),m=Uh(t,_,d);l=Co(t,l,new Ae(h),m,i,r,o,a)}}),l}function bS(t,e,n,s,i,r,o){if(wo(i,n)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(s.value!=null){if(fe(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return Co(t,e,n,l.getNode().getChild(n),i,r,a,o);if(fe(n)){let c=new De(null);return l.getNode().forEachChild(Bs,(u,h)=>{c=c.set(new Ae(u),h)}),El(t,e,n,c,i,r,a,o)}else return e}else{let c=new De(null);return s.foreach((u,h)=>{const d=We(n,u);l.isCompleteForPath(d)&&(c=c.set(u,l.getNode().getChild(d)))}),El(t,e,n,c,i,r,a,o)}}function wS(t,e,n,s,i){const r=e.serverCache,o=ng(e,r.getNode(),r.isFullyInitialized()||fe(n),r.isFiltered());return cg(t,o,n,s,lg,i)}function CS(t,e,n,s,i,r){let o;if(wo(s,n)!=null)return e;{const a=new Ec(s,e,i),l=e.eventCache.getNode();let c;if(fe(n)||de(n)===".priority"){let u;if(e.serverCache.isFullyInitialized())u=bo(s,ws(e));else{const h=e.serverCache.getNode();$(h instanceof ee,"serverChildren would be complete if leaf node"),u=Cc(s,h)}u=u,c=t.filter.updateFullNode(l,u,r)}else{const u=de(n);let h=Sc(s,u,e.serverCache);h==null&&e.serverCache.isCompleteForChild(u)&&(h=l.getImmediateChild(u)),h!=null?c=t.filter.updateChild(l,u,h,Me(n),a,r):e.eventCache.getNode().hasChild(u)?c=t.filter.updateChild(l,u,ee.EMPTY_NODE,Me(n),a,r):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=bo(s,ws(e)),o.isLeafNode()&&(c=t.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||wo(s,Ce())!=null,Ni(e,c,o,t.filter.filtersNodes())}}/**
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
 */class SS{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new _c(s.getIndex()),r=HC(s);this.processor_=gS(r);const o=n.serverCache,a=n.eventCache,l=i.updateFullNode(ee.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(ee.EMPTY_NODE,a.getNode(),null),u=new Wn(l,o.isFullyInitialized(),i.filtersNodes()),h=new Wn(c,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=Zo(h,u),this.eventGenerator_=new qC(this.query_)}get query(){return this.query_}}function ES(t){return t.viewCache_.serverCache.getNode()}function IS(t){return vo(t.viewCache_)}function TS(t,e){const n=ws(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!fe(e)&&!n.getImmediateChild(de(e)).isEmpty())?n.getChild(e):null}function $h(t){return t.eventRegistrations_.length===0}function xS(t,e){t.eventRegistrations_.push(e)}function Bh(t,e,n){const s=[];if(n){$(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function Hh(t,e,n,s){e.type===Ft.MERGE&&e.source.queryId!==null&&($(ws(t.viewCache_),"We should always have a full cache before handling merges"),$(vo(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=_S(t.processor_,i,e,n,s);return mS(t.processor_,r.viewCache),$(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,ug(t,r.changes,r.viewCache.eventCache.getNode(),null)}function kS(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(Ue,(r,o)=>{s.push(Gs(r,o))}),n.isFullyInitialized()&&s.push(tg(n.getNode())),ug(t,s,n.getNode(),e)}function ug(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return YC(t.eventGenerator_,e,n,i)}/**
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
 */let So;class hg{constructor(){this.views=new Map}}function AS(t){$(!So,"__referenceConstructor has already been defined"),So=t}function RS(){return $(So,"Reference.ts has not been loaded"),So}function PS(t){return t.views.size===0}function Ic(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return $(r!=null,"SyncTree gave us an op for an invalid query."),Hh(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(Hh(o,e,n,s));return r}}function dg(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let a=bo(n,i?s:null),l=!1;a?l=!0:s instanceof ee?(a=Cc(n,s),l=!1):(a=ee.EMPTY_NODE,l=!1);const c=Zo(new Wn(a,l,!1),new Wn(s,i,!1));return new SS(e,c)}return o}function NS(t,e,n,s,i,r){const o=dg(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),xS(o,n),kS(o,n)}function MS(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const a=jn(t);if(i==="default")for(const[l,c]of t.views.entries())o=o.concat(Bh(c,n,s)),$h(c)&&(t.views.delete(l),c.query._queryParams.loadsAllData()||r.push(c.query));else{const l=t.views.get(i);l&&(o=o.concat(Bh(l,n,s)),$h(l)&&(t.views.delete(i),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!jn(t)&&r.push(new(RS())(e._repo,e._path)),{removed:r,events:o}}function fg(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function Un(t,e){let n=null;for(const s of t.views.values())n=n||TS(s,e);return n}function pg(t,e){if(e._queryParams.loadsAllData())return ta(t);{const s=e._queryIdentifier;return t.views.get(s)}}function gg(t,e){return pg(t,e)!=null}function jn(t){return ta(t)!=null}function ta(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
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
 */let Eo;function OS(t){$(!Eo,"__referenceConstructor has already been defined"),Eo=t}function DS(){return $(Eo,"Reference.ts has not been loaded"),Eo}let LS=1;class Vh{constructor(e){this.listenProvider_=e,this.syncPointTree_=new De(null),this.pendingWriteTree_=hS(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Tc(t,e,n,s,i){return ZC(t.pendingWriteTree_,e,n,s,i),i?ri(t,new bs(vc(),e,n)):[]}function FS(t,e,n,s){eS(t.pendingWriteTree_,e,n,s);const i=De.fromObject(n);return ri(t,new qs(vc(),e,i))}function Nn(t,e,n=!1){const s=tS(t.pendingWriteTree_,e);if(nS(t.pendingWriteTree_,e)){let r=new De(null);return s.snap!=null?r=r.set(Ce(),!0):tt(s.children,o=>{r=r.set(new Ae(o),!0)}),ri(t,new yo(s.path,r,n))}else return[]}function pr(t,e,n){return ri(t,new bs(bc(),e,n))}function US(t,e,n){const s=De.fromObject(n);return ri(t,new qs(bc(),e,s))}function $S(t,e){return ri(t,new Zi(bc(),e))}function BS(t,e,n){const s=xc(t,n);if(s){const i=kc(s),r=i.path,o=i.queryId,a=dt(r,e),l=new Zi(wc(o),a);return Ac(t,r,l)}else return[]}function Io(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||gg(o,e))){const l=MS(o,e,n,s);PS(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const c=l.removed;if(a=l.events,!i){const u=c.findIndex(d=>d._queryParams.loadsAllData())!==-1,h=t.syncPointTree_.findOnPath(r,(d,v)=>jn(v));if(u&&!h){const d=t.syncPointTree_.subtree(r);if(!d.isEmpty()){const v=WS(d);for(let _=0;_<v.length;++_){const m=v[_],C=m.query,A=vg(t,m);t.listenProvider_.startListening(Oi(C),er(t,C),A.hashFn,A.onComplete)}}}!h&&c.length>0&&!s&&(u?t.listenProvider_.stopListening(Oi(e),null):c.forEach(d=>{const v=t.queryToTagMap.get(sa(d));t.listenProvider_.stopListening(Oi(d),v)}))}jS(t,c)}return a}function mg(t,e,n,s){const i=xc(t,s);if(i!=null){const r=kc(i),o=r.path,a=r.queryId,l=dt(o,e),c=new bs(wc(a),l,n);return Ac(t,o,c)}else return[]}function HS(t,e,n,s){const i=xc(t,s);if(i){const r=kc(i),o=r.path,a=r.queryId,l=dt(o,e),c=De.fromObject(n),u=new qs(wc(a),l,c);return Ac(t,o,u)}else return[]}function Il(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(d,v)=>{const _=dt(d,i);r=r||Un(v,_),o=o||jn(v)});let a=t.syncPointTree_.get(i);a?(o=o||jn(a),r=r||Un(a,Ce())):(a=new hg,t.syncPointTree_=t.syncPointTree_.set(i,a));let l;r!=null?l=!0:(l=!1,r=ee.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((v,_)=>{const m=Un(_,Ce());m&&(r=r.updateImmediateChild(v,m))}));const c=gg(a,e);if(!c&&!e._queryParams.loadsAllData()){const d=sa(e);$(!t.queryToTagMap.has(d),"View does not exist, but we have a tag");const v=zS();t.queryToTagMap.set(d,v),t.tagToQueryMap.set(v,d)}const u=ea(t.pendingWriteTree_,i);let h=NS(a,e,n,u,r,l);if(!c&&!o&&!s){const d=pg(a,e);h=h.concat(KS(t,e,d))}return h}function na(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,a)=>{const l=dt(o,e),c=Un(a,l);if(c)return c});return rg(i,e,r,n,!0)}function VS(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(c,u)=>{const h=dt(c,n);s=s||Un(u,h)});let i=t.syncPointTree_.get(n);i?s=s||Un(i,Ce()):(i=new hg,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new Wn(s,!0,!1):null,a=ea(t.pendingWriteTree_,e._path),l=dg(i,e,a,r?o.getNode():ee.EMPTY_NODE,r);return IS(l)}function ri(t,e){return _g(e,t.syncPointTree_,null,ea(t.pendingWriteTree_,Ce()))}function _g(t,e,n,s){if(fe(t.path))return yg(t,e,n,s);{const i=e.get(Ce());n==null&&i!=null&&(n=Un(i,Ce()));let r=[];const o=de(t.path),a=t.operationForChild(o),l=e.children.get(o);if(l&&a){const c=n?n.getImmediateChild(o):null,u=og(s,o);r=r.concat(_g(a,l,c,u))}return i&&(r=r.concat(Ic(i,t,s,n))),r}}function yg(t,e,n,s){const i=e.get(Ce());n==null&&i!=null&&(n=Un(i,Ce()));let r=[];return e.children.inorderTraversal((o,a)=>{const l=n?n.getImmediateChild(o):null,c=og(s,o),u=t.operationForChild(o);u&&(r=r.concat(yg(u,a,l,c)))}),i&&(r=r.concat(Ic(i,t,s,n))),r}function vg(t,e){const n=e.query,s=er(t,n);return{hashFn:()=>(ES(e)||ee.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?BS(t,n._path,s):$S(t,n._path);{const r=GS(i,n);return Io(t,n,null,r)}}}}function er(t,e){const n=sa(e);return t.queryToTagMap.get(n)}function sa(t){return t._path.toString()+"$"+t._queryIdentifier}function xc(t,e){return t.tagToQueryMap.get(e)}function kc(t){const e=t.indexOf("$");return $(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new Ae(t.substr(0,e))}}function Ac(t,e,n){const s=t.syncPointTree_.get(e);$(s,"Missing sync point for query tag that we're tracking");const i=ea(t.pendingWriteTree_,e);return Ic(s,n,i,null)}function WS(t){return t.fold((e,n,s)=>{if(n&&jn(n))return[ta(n)];{let i=[];return n&&(i=fg(n)),tt(s,(r,o)=>{i=i.concat(o)}),i}})}function Oi(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(DS())(t._repo,t._path):t}function jS(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=sa(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function zS(){return LS++}function KS(t,e,n){const s=e._path,i=er(t,e),r=vg(t,n),o=t.listenProvider_.startListening(Oi(e),i,r.hashFn,r.onComplete),a=t.syncPointTree_.subtree(s);if(i)$(!jn(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((c,u,h)=>{if(!fe(c)&&u&&jn(u))return[ta(u).query];{let d=[];return u&&(d=d.concat(fg(u).map(v=>v.query))),tt(h,(v,_)=>{d=d.concat(_)}),d}});for(let c=0;c<l.length;++c){const u=l[c];t.listenProvider_.stopListening(Oi(u),er(t,u))}}return o}function GS(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}/**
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
 */class Rc{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Rc(n)}node(){return this.node_}}class Pc{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=We(this.path_,e);return new Pc(this.syncTree_,n)}node(){return na(this.syncTree_,this.path_)}}const qS=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},Wh=function(t,e,n){if(!t||typeof t!="object")return t;if($(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return YS(t[".sv"],e,n);if(typeof t[".sv"]=="object")return JS(t[".sv"],e);$(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},YS=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:$(!1,"Unexpected server value: "+t)}},JS=function(t,e,n){t.hasOwnProperty("increment")||$(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&$(!1,"Unexpected increment value: "+s);const i=e.node();if($(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},bg=function(t,e,n,s){return Mc(e,new Pc(n,t),s)},Nc=function(t,e,n){return Mc(t,new Rc(e),n)};function Mc(t,e,n){const s=t.getPriority().val(),i=Wh(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,a=Wh(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new Xe(a,Ve(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new Xe(i))),o.forEachChild(Ue,(a,l)=>{const c=Mc(l,e.getImmediateChild(a),n);c!==l&&(r=r.updateImmediateChild(a,c))}),r}}/**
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
 */class Oc{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function ia(t,e){let n=e instanceof Ae?e:new Ae(e),s=t,i=de(n);for(;i!==null;){const r=ps(s.node.children,i)||{children:{},childCount:0};s=new Oc(i,s,r),n=Me(n),i=de(n)}return s}function Es(t){return t.node.value}function Dc(t,e){t.node.value=e,Tl(t)}function wg(t){return t.node.childCount>0}function QS(t){return Es(t)===void 0&&!wg(t)}function ra(t,e){tt(t.node.children,(n,s)=>{e(new Oc(n,t,s))})}function Cg(t,e,n,s){n&&e(t),ra(t,i=>{Cg(i,e,!0)})}function XS(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function gr(t){return new Ae(t.parent===null?t.name:gr(t.parent)+"/"+t.name)}function Tl(t){t.parent!==null&&ZS(t.parent,t.name,t)}function ZS(t,e,n){const s=QS(n),i=Wt(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,Tl(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,Tl(t))}/**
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
 */const eE=/[\[\].#$\/\u0000-\u001F\u007F]/,tE=/[\[\].#$\u0000-\u001F\u007F]/,$a=10*1024*1024,Lc=function(t){return typeof t=="string"&&t.length!==0&&!eE.test(t)},Sg=function(t){return typeof t=="string"&&t.length!==0&&!tE.test(t)},nE=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),Sg(t)},Fc=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!Qo(t)||t&&typeof t=="object"&&Wt(t,".sv")},To=function(t,e,n,s){s&&e===void 0||mr(Ws(t,"value"),e,n)},mr=function(t,e,n){const s=n instanceof Ae?new vC(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+ns(s));if(typeof e=="function")throw new Error(t+"contains a function "+ns(s)+" with contents = "+e.toString());if(Qo(e))throw new Error(t+"contains "+e.toString()+" "+ns(s));if(typeof e=="string"&&e.length>$a/3&&Ko(e)>$a)throw new Error(t+"contains a string greater than "+$a+" utf8 bytes "+ns(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(tt(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Lc(o)))throw new Error(t+" contains an invalid key ("+o+") "+ns(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);bC(s,o),mr(t,a,s),wC(s)}),i&&r)throw new Error(t+' contains ".value" child '+ns(s)+" in addition to actual children.")}},sE=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=Yi(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Lc(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(yC);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&Rt(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},Eg=function(t,e,n,s){const i=Ws(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];tt(e,(o,a)=>{const l=new Ae(o);if(mr(i,a,We(n,l)),fc(l)===".priority"&&!Fc(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),sE(i,r)},iE=function(t,e,n){if(Qo(e))throw new Error(Ws(t,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Fc(e))throw new Error(Ws(t,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},Ig=function(t,e,n,s){if(!Sg(n))throw new Error(Ws(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},rE=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Ig(t,e,n)},ls=function(t,e){if(de(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},oE=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Lc(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!nE(n))throw new Error(Ws(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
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
 */class aE{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function oa(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!pc(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function Tg(t,e,n){oa(t,n),xg(t,s=>pc(s,e))}function Tt(t,e,n){oa(t,n),xg(t,s=>Rt(s,e)||Rt(e,s))}function xg(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(lE(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function lE(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();Ri&&et("event: "+n.toString()),si(s)}}}/**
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
 */const cE="repo_interrupt",uE=25;class hE{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new aE,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=_o(),this.transactionQueueTree_=new Oc,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function dE(t,e,n){if(t.stats_=hc(t.repoInfo_),t.forceRestClient_||W0())t.server_=new mo(t.repoInfo_,(s,i,r,o)=>{jh(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>zh(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Qe(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new bn(t.repoInfo_,e,(s,i,r,o)=>{jh(t,s,i,r,o)},s=>{zh(t,s)},s=>{fE(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=q0(t.repoInfo_,()=>new GC(t.stats_,t.server_)),t.infoData_=new VC,t.infoSyncTree_=new Vh({startListening:(s,i,r,o)=>{let a=[];const l=t.infoData_.getNode(s._path);return l.isEmpty()||(a=pr(t.infoSyncTree_,s._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Uc(t,"connected",!1),t.serverSyncTree_=new Vh({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(a,l)=>{const c=o(a,l);Tt(t.eventQueue_,s._path,c)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function kg(t){const n=t.infoData_.getNode(new Ae(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function _r(t){return qS({timestamp:kg(t)})}function jh(t,e,n,s,i){t.dataUpdateCount++;const r=new Ae(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const l=io(n,c=>Ve(c));o=HS(t.serverSyncTree_,r,l,i)}else{const l=Ve(n);o=mg(t.serverSyncTree_,r,l,i)}else if(s){const l=io(n,c=>Ve(c));o=US(t.serverSyncTree_,r,l)}else{const l=Ve(n);o=pr(t.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=Js(t,r)),Tt(t.eventQueue_,a,o)}function zh(t,e){Uc(t,"connected",e),e===!1&&_E(t)}function fE(t,e){tt(e,(n,s)=>{Uc(t,n,s)})}function Uc(t,e,n){const s=new Ae("/.info/"+e),i=Ve(n);t.infoData_.updateSnapshot(s,i);const r=pr(t.infoSyncTree_,s,i);Tt(t.eventQueue_,s,r)}function aa(t){return t.nextWriteId_++}function pE(t,e,n){const s=VS(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=Ve(i).withIndex(e._queryParams.getIndex());Il(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=pr(t.serverSyncTree_,e._path,r);else{const a=er(t.serverSyncTree_,e);o=mg(t.serverSyncTree_,e._path,r,a)}return Tt(t.eventQueue_,e._path,o),Io(t.serverSyncTree_,e,n,null,!0),r},i=>(oi(t,"get for query "+Qe(e)+" failed: "+i),Promise.reject(new Error(i))))}function gE(t,e,n,s,i){oi(t,"set",{path:e.toString(),value:n,priority:s});const r=_r(t),o=Ve(n,s),a=na(t.serverSyncTree_,e),l=Nc(o,a,r),c=aa(t),u=Tc(t.serverSyncTree_,e,l,c,!0);oa(t.eventQueue_,u),t.server_.put(e.toString(),o.val(!0),(d,v)=>{const _=d==="ok";_||pt("set at "+e+" failed: "+d);const m=Nn(t.serverSyncTree_,c,!_);Tt(t.eventQueue_,e,m),zn(t,i,d,v)});const h=Bc(t,e);Js(t,h),Tt(t.eventQueue_,h,[])}function mE(t,e,n,s){oi(t,"update",{path:e.toString(),value:n});let i=!0;const r=_r(t),o={};if(tt(n,(a,l)=>{i=!1,o[a]=bg(We(e,a),Ve(l),t.serverSyncTree_,r)}),i)et("update() called with empty data.  Don't do anything."),zn(t,s,"ok",void 0);else{const a=aa(t),l=FS(t.serverSyncTree_,e,o,a);oa(t.eventQueue_,l),t.server_.merge(e.toString(),n,(c,u)=>{const h=c==="ok";h||pt("update at "+e+" failed: "+c);const d=Nn(t.serverSyncTree_,a,!h),v=d.length>0?Js(t,e):e;Tt(t.eventQueue_,v,d),zn(t,s,c,u)}),tt(n,c=>{const u=Bc(t,We(e,c));Js(t,u)}),Tt(t.eventQueue_,e,[])}}function _E(t){oi(t,"onDisconnectEvents");const e=_r(t),n=_o();vl(t.onDisconnect_,Ce(),(i,r)=>{const o=bg(i,r,t.serverSyncTree_,e);ii(n,i,o)});let s=[];vl(n,Ce(),(i,r)=>{s=s.concat(pr(t.serverSyncTree_,i,r));const o=Bc(t,i);Js(t,o)}),t.onDisconnect_=_o(),Tt(t.eventQueue_,Ce(),s)}function yE(t,e,n){t.server_.onDisconnectCancel(e.toString(),(s,i)=>{s==="ok"&&yl(t.onDisconnect_,e),zn(t,n,s,i)})}function Kh(t,e,n,s){const i=Ve(n);t.server_.onDisconnectPut(e.toString(),i.val(!0),(r,o)=>{r==="ok"&&ii(t.onDisconnect_,e,i),zn(t,s,r,o)})}function vE(t,e,n,s,i){const r=Ve(n,s);t.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&ii(t.onDisconnect_,e,r),zn(t,i,o,a)})}function bE(t,e,n,s){if(so(n)){et("onDisconnect().update() called with empty data.  Don't do anything."),zn(t,s,"ok",void 0);return}t.server_.onDisconnectMerge(e.toString(),n,(i,r)=>{i==="ok"&&tt(n,(o,a)=>{const l=Ve(a);ii(t.onDisconnect_,We(e,o),l)}),zn(t,s,i,r)})}function wE(t,e,n){let s;de(e._path)===".info"?s=Il(t.infoSyncTree_,e,n):s=Il(t.serverSyncTree_,e,n),Tg(t.eventQueue_,e._path,s)}function Gh(t,e,n){let s;de(e._path)===".info"?s=Io(t.infoSyncTree_,e,n):s=Io(t.serverSyncTree_,e,n),Tg(t.eventQueue_,e._path,s)}function CE(t){t.persistentConnection_&&t.persistentConnection_.interrupt(cE)}function oi(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),et(n,...e)}function zn(t,e,n,s){e&&si(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function SE(t,e,n,s,i,r){oi(t,"transaction on "+e);const o={path:e,update:n,onComplete:s,status:null,order:Tp(),applyLocally:r,retryCount:0,unwatcher:i,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=$c(t,e,void 0);o.currentInputSnapshot=a;const l=o.update(a.val());if(l===void 0)o.unwatcher(),o.currentOutputSnapshotRaw=null,o.currentOutputSnapshotResolved=null,o.onComplete&&o.onComplete(null,!1,o.currentInputSnapshot);else{mr("transaction failed: Data returned ",l,o.path),o.status=0;const c=ia(t.transactionQueueTree_,e),u=Es(c)||[];u.push(o),Dc(c,u);let h;typeof l=="object"&&l!==null&&Wt(l,".priority")?(h=ps(l,".priority"),$(Fc(h),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):h=(na(t.serverSyncTree_,e)||ee.EMPTY_NODE).getPriority().val();const d=_r(t),v=Ve(l,h),_=Nc(v,a,d);o.currentOutputSnapshotRaw=v,o.currentOutputSnapshotResolved=_,o.currentWriteId=aa(t);const m=Tc(t.serverSyncTree_,e,_,o.currentWriteId,o.applyLocally);Tt(t.eventQueue_,e,m),la(t,t.transactionQueueTree_)}}function $c(t,e,n){return na(t.serverSyncTree_,e,n)||ee.EMPTY_NODE}function la(t,e=t.transactionQueueTree_){if(e||ca(t,e),Es(e)){const n=Rg(t,e);$(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&EE(t,gr(e),n)}else wg(e)&&ra(e,n=>{la(t,n)})}function EE(t,e,n){const s=n.map(c=>c.currentWriteId),i=$c(t,e,s);let r=i;const o=i.hash();for(let c=0;c<n.length;c++){const u=n[c];$(u.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),u.status=1,u.retryCount++;const h=dt(e,u.path);r=r.updateChild(h,u.currentOutputSnapshotRaw)}const a=r.val(!0),l=e;t.server_.put(l.toString(),a,c=>{oi(t,"transaction put response",{path:l.toString(),status:c});let u=[];if(c==="ok"){const h=[];for(let d=0;d<n.length;d++)n[d].status=2,u=u.concat(Nn(t.serverSyncTree_,n[d].currentWriteId)),n[d].onComplete&&h.push(()=>n[d].onComplete(null,!0,n[d].currentOutputSnapshotResolved)),n[d].unwatcher();ca(t,ia(t.transactionQueueTree_,e)),la(t,t.transactionQueueTree_),Tt(t.eventQueue_,e,u);for(let d=0;d<h.length;d++)si(h[d])}else{if(c==="datastale")for(let h=0;h<n.length;h++)n[h].status===3?n[h].status=4:n[h].status=0;else{pt("transaction at "+l.toString()+" failed: "+c);for(let h=0;h<n.length;h++)n[h].status=4,n[h].abortReason=c}Js(t,e)}},o)}function Js(t,e){const n=Ag(t,e),s=gr(n),i=Rg(t,n);return IE(t,i,s),s}function IE(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],c=dt(n,l.path);let u=!1,h;if($(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)u=!0,h=l.abortReason,i=i.concat(Nn(t.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=uE)u=!0,h="maxretry",i=i.concat(Nn(t.serverSyncTree_,l.currentWriteId,!0));else{const d=$c(t,l.path,o);l.currentInputSnapshot=d;const v=e[a].update(d.val());if(v!==void 0){mr("transaction failed: Data returned ",v,l.path);let _=Ve(v);typeof v=="object"&&v!=null&&Wt(v,".priority")||(_=_.updatePriority(d.getPriority()));const C=l.currentWriteId,A=_r(t),w=Nc(_,d,A);l.currentOutputSnapshotRaw=_,l.currentOutputSnapshotResolved=w,l.currentWriteId=aa(t),o.splice(o.indexOf(C),1),i=i.concat(Tc(t.serverSyncTree_,l.path,w,l.currentWriteId,l.applyLocally)),i=i.concat(Nn(t.serverSyncTree_,C,!0))}else u=!0,h="nodata",i=i.concat(Nn(t.serverSyncTree_,l.currentWriteId,!0))}Tt(t.eventQueue_,n,i),i=[],u&&(e[a].status=2,function(d){setTimeout(d,Math.floor(0))}(e[a].unwatcher),e[a].onComplete&&(h==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(h),!1,null))))}ca(t,t.transactionQueueTree_);for(let a=0;a<s.length;a++)si(s[a]);la(t,t.transactionQueueTree_)}function Ag(t,e){let n,s=t.transactionQueueTree_;for(n=de(e);n!==null&&Es(s)===void 0;)s=ia(s,n),e=Me(e),n=de(e);return s}function Rg(t,e){const n=[];return Pg(t,e,n),n.sort((s,i)=>s.order-i.order),n}function Pg(t,e,n){const s=Es(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);ra(e,i=>{Pg(t,i,n)})}function ca(t,e){const n=Es(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,Dc(e,n.length>0?n:void 0)}ra(e,s=>{ca(t,s)})}function Bc(t,e){const n=gr(Ag(t,e)),s=ia(t.transactionQueueTree_,e);return XS(s,i=>{Ba(t,i)}),Ba(t,s),Cg(s,i=>{Ba(t,i)}),n}function Ba(t,e){const n=Es(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3?($(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):n[o].status===1?($(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):($(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(Nn(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?Dc(e,void 0):n.length=r+1,Tt(t.eventQueue_,gr(e),i);for(let o=0;o<s.length;o++)si(s[o])}}/**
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
 */function TE(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function xE(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):pt(`Invalid query segment '${n}' in query '${t}'`)}return e}const qh=function(t,e){const n=kE(t),s=n.namespace;n.domain==="firebase.com"&&wn(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&wn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||D0();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new $p(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new Ae(n.pathString)}},kE=function(t){let e="",n="",s="",i="",r="",o=!0,a="https",l=443;if(typeof t=="string"){let c=t.indexOf("//");c>=0&&(a=t.substring(0,c-1),t=t.substring(c+2));let u=t.indexOf("/");u===-1&&(u=t.length);let h=t.indexOf("?");h===-1&&(h=t.length),e=t.substring(0,Math.min(u,h)),u<h&&(i=TE(t.substring(u,h)));const d=xE(t.substring(Math.min(t.length,h)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;const v=e.slice(0,c);if(v.toLowerCase()==="localhost")n="localhost";else if(v.split(".").length<=2)n=v;else{const _=e.indexOf(".");s=e.substring(0,_).toLowerCase(),n=e.substring(_+1),r=s}"ns"in d&&(r=d.ns)}return{host:e,port:l,domain:n,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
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
 */const Yh="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",AE=function(){let t=0;const e=[];return function(n){const s=n===t;t=n;let i;const r=new Array(8);for(i=7;i>=0;i--)r[i]=Yh.charAt(n%64),n=Math.floor(n/64);$(n===0,"Cannot push at time == 0");let o=r.join("");if(s){for(i=11;i>=0&&e[i]===63;i--)e[i]=0;e[i]++}else for(i=0;i<12;i++)e[i]=Math.floor(Math.random()*64);for(i=0;i<12;i++)o+=Yh.charAt(e[i]);return $(o.length===20,"nextPushId: Length should be 20."),o}}();/**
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
 */class RE{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Qe(this.snapshot.exportVal())}}class PE{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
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
 */class Ng{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return $(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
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
 */class NE{constructor(e,n){this._repo=e,this._path=n}cancel(){const e=new Ot;return yE(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){ls("OnDisconnect.remove",this._path);const e=new Ot;return Kh(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){ls("OnDisconnect.set",this._path),To("OnDisconnect.set",e,this._path,!1);const n=new Ot;return Kh(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}setWithPriority(e,n){ls("OnDisconnect.setWithPriority",this._path),To("OnDisconnect.setWithPriority",e,this._path,!1),iE("OnDisconnect.setWithPriority",n);const s=new Ot;return vE(this._repo,this._path,e,n,s.wrapCallback(()=>{})),s.promise}update(e){ls("OnDisconnect.update",this._path),Eg("OnDisconnect.update",e,this._path);const n=new Ot;return bE(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}}/**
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
 */class Hc{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return fe(this._path)?null:fc(this._path)}get ref(){return new sn(this._repo,this._path)}get _queryIdentifier(){const e=Nh(this._queryParams),n=cc(e);return n==="{}"?"default":n}get _queryObject(){return Nh(this._queryParams)}isEqual(e){if(e=at(e),!(e instanceof Hc))return!1;const n=this._repo===e._repo,s=pc(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+_C(this._path)}}class sn extends Hc{constructor(e,n){super(e,n,new yc,!1)}get parent(){const e=qp(this._path);return e===null?null:new sn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Qs{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new Ae(e),s=tr(this.ref,e);return new Qs(this._node.getChild(n),s,Ue)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new Qs(i,tr(this.ref,s),Ue)))}hasChild(e){const n=new Ae(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Ha(t,e){return t=at(t),t._checkNotDeleted("ref"),e!==void 0?tr(t._root,e):t._root}function tr(t,e){return t=at(t),de(t._path)===null?rE("child","path",e):Ig("child","path",e),new sn(t._repo,We(t._path,e))}function ME(t){return t=at(t),new NE(t._repo,t._path)}function Jh(t,e){t=at(t),ls("push",t._path),To("push",e,t._path,!0);const n=kg(t._repo),s=AE(n),i=tr(t,s),r=tr(t,s);let o;return o=Promise.resolve(r),i.then=o.then.bind(o),i.catch=o.then.bind(o,void 0),i}function Xn(t,e){t=at(t),ls("set",t._path),To("set",e,t._path,!1);const n=new Ot;return gE(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function Rr(t,e){Eg("update",e,t._path);const n=new Ot;return mE(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function As(t){t=at(t);const e=new Ng(()=>{}),n=new ua(e);return pE(t._repo,t,n).then(s=>new Qs(s,new sn(t._repo,t._path),t._queryParams.getIndex()))}class ua{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new RE("value",this,new Qs(e.snapshotNode,new sn(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new PE(this,e,n):null}matches(e){return e instanceof ua?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function OE(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const l=n,c=(u,h)=>{Gh(t._repo,t,a),l(u,h)};c.userCallback=n.userCallback,c.context=n.context,n=c}const o=new Ng(n,r||void 0),a=new ua(o);return wE(t._repo,t,a),()=>Gh(t._repo,t,a)}function xl(t,e,n,s){return OE(t,"value",e,n,s)}AS(sn);OS(sn);/**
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
 */const DE="FIREBASE_DATABASE_EMULATOR_HOST",kl={};let LE=!1;function FE(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=or(r);t.repoInfo_=new $p(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function UE(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||wn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),et("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=qh(r,i),a=o.repoInfo,l;typeof process<"u"&&ph&&(l=ph[DE]),l?(r=`http://${l}?ns=${a.namespace}`,o=qh(r,i),a=o.repoInfo):o.repoInfo.secure;const c=new z0(t.name,t.options,e);oE("Invalid Firebase Database URL",o),fe(o.path)||wn("Database URL must point to the root of a Firebase Database (not including a child path).");const u=BE(a,t,c,new j0(t,n));return new HE(u,t)}function $E(t,e){const n=kl[e];(!n||n[t.key]!==t)&&wn(`Database ${e}(${t.repoInfo_}) has already been deleted.`),CE(t),delete n[t.key]}function BE(t,e,n,s){let i=kl[e.name];i||(i={},kl[e.name]=i);let r=i[t.toURLString()];return r&&wn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new hE(t,LE,n,s),i[t.toURLString()]=r,r}class HE{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(dE(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new sn(this._repo,Ce())),this._rootInternal}_delete(){return this._rootInternal!==null&&($E(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&wn("Cannot call "+e+" on a deleted database.")}}function VE(t=Hf(),e){const n=ec(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=Yy("database");s&&WE(n,...s)}return n}function WE(t,e,n,s={}){t=at(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&gs(s,r.repoInfo_.emulatorOptions))return;wn("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&wn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Hr(Hr.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:Jy(s.mockUserToken,t.app.options.projectId);o=new Hr(a)}or(e)&&Ff(e),FE(r,i,s,o)}/**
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
 */function jE(t){R0(ti),js(new ms("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return UE(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),Dn(gh,mh,t),Dn(gh,mh,"esm2020")}/**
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
 */const zE={".sv":"timestamp"};function KE(){return zE}/**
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
 */class GE{constructor(e,n){this.committed=e,this.snapshot=n}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}}function qE(t,e,n){if(t=at(t),ls("Reference.transaction",t._path),t.key===".length"||t.key===".keys")throw"Reference.transaction failed: "+t.key+" is a read-only object.";const s=!0,i=new Ot,r=(a,l,c)=>{let u=null;a?i.reject(a):(u=new Qs(c,new sn(t._repo,t._path),Ue),i.resolve(new GE(l,u)))},o=xl(t,()=>{});return SE(t._repo,t._path,e,r,o,s),i.promise}/**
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
 */bn.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};bn.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};jE();const YE={apiKey:"AIzaSyD0HOmZjHOXUNmX-ADjp0lh7AyyEF7quhs",authDomain:"guessmynum.firebaseapp.com",databaseURL:"https://guessmynum-default-rtdb.firebaseio.com",projectId:"guessmynum",storageBucket:"guessmynum.firebasestorage.app",messagingSenderId:"738422329905",appId:"1:738422329905:web:ba1ca8b849ec4c9b6ebb10"},Va="whoamiRooms",Rs={nextSeat:Tf,isGameOver:xf,shuffle:Kl};let Pr=null,Wa=null;function JE(){Pr||(Pr=hb()[0]??Bf(YE));const t=A0(Pr);return Wa||(Wa=new Promise((e,n)=>{const s=fw(t,i=>{i&&(s(),e(i.uid))});aw(t).catch(i=>{s(),n(new Te("no-auth","Could not sign in. Anonymous sign-in may be off for this Firebase project."))})})),{db:VE(Pr),authReady:Wa}}function Qh(t){return t?Object.entries(t).sort(([e,n],[s,i])=>(n.at??0)-(i.at??0)||(e<s?-1:1)).map(([,e])=>e):[]}function QE(){const{db:t,authReady:e}=JE();let n=null,s="",i=[];const r=new Map,o=new Set;let a={code:"",status:"lobby",hostId:null,settings:{rounds:4,turnSeconds:0},players:{},progress:{},secrets:{},history:[],chat:[],turn:{seat:0,pending:null},order:[]};const l=C=>Ha(t,`${Va}/${s}${C?`/${C}`:""}`),c=()=>{const C={...a,order:ol(a.players)};a.order=C.order,o.forEach(A=>A(C))};function u(){const C=new Set(Object.keys(a.players).filter(A=>A!==n||a.status==="done"));for(const[A,w]of r)C.has(A)||(w(),r.delete(A));for(const A of C){if(r.has(A))continue;const w=xl(l(`secrets/${A}`),O=>{O.exists()&&(a.secrets[A]=O.val()),c()},()=>{});r.set(A,w)}}function h(){const C=(A,w)=>xl(l(A),O=>{w(O.val()),(A==="players"||A==="meta")&&u(),c()});i=[C("meta",A=>{a.status=(A==null?void 0:A.status)??"lobby",a.hostId=(A==null?void 0:A.hostId)??null,a.settings=(A==null?void 0:A.settings)??{rounds:4,turnSeconds:0},a.code=s}),C("players",A=>{a.players=A??{}}),C("progress",A=>{a.progress=A??{}}),C("turn",A=>{a.turn=A??{seat:0,pending:null}}),C("history",A=>{a.history=Qh(A)}),C("chat",A=>{a.chat=Qh(A)})]}async function d(C,A){var W;n=await e,s=C;const w=await As(l("meta"));if(!w.exists())throw new Te("no-room",`No room with the code ${C}.`);if(w.val().status!=="lobby")throw new Te("in-progress","That game has already started.");const O=(await As(l("players"))).val()??{};if(!O[n]&&Object.keys(O).length>=8)throw new Te("full","That room is full.");return await Xn(l(`players/${n}`),{name:String(A||"Player").slice(0,14),joinedAt:((W=O[n])==null?void 0:W.joinedAt)??Date.now(),online:!0}),ME(l(`players/${n}/online`)).set(!1),h(),s}async function v(C,{expectSeat:A,expectPending:w}){if(!(await qE(l("turn"),K=>{var M;const X=K??{seat:0,pending:null};if(X.seat!==A)return;const I=((M=X.pending)==null?void 0:M.at)??null;if((w??null)===I)return C.turn})).committed)throw new Te("out-of-sync","That turn has already been played. Catching up…");const W={"meta/status":C.status};for(const K of Object.keys(C.progress??{}))W[`progress/${K}`]=C.progress[K];const G=C.history.length-a.history.length;if(G>0)for(const K of C.history.slice(-G))W[`history/${Jh(l("history")).key}`]=K;await Rr(l(""),W)}const _=()=>{var C;return a.order[((C=a.turn)==null?void 0:C.seat)??-1]},m=()=>a.order[eo(a.order,a.turn.seat)];return{get me(){return n},get code(){return s},subscribe(C){return o.add(C),C({...a}),()=>o.delete(C)},async create(C,A,w){n=await e;for(let O=0;O<6;O++){const W=Ef();if(!(await As(Ha(t,`${Va}/${W}/meta`))).exists())return s=W,await Xn(l("meta"),{status:"lobby",hostId:n,packs:A??["stars","deep"],settings:w??{rounds:4,turnSeconds:0},createdAt:KE()}),await Xn(l("turn"),{seat:0,pending:null}),await d(s,C),s}throw new Te("no-code","Could not open a room. Try again.")},join:d,async start(){const C=ol(a.players),w=((await As(l("meta/packs"))).val()??["stars","deep"]).flatMap(W=>{var G;return((G=yt[W])==null?void 0:G.cards)??[]}),O=wf({...a,order:C},w.length?w:yt.all.cards,Rs);await Rr(l(""),{"meta/status":"playing",turn:O.turn,progress:O.progress,secrets:O.secrets})},async ask(C){const A=nl({...a,order:a.order},{by:n,question:C,answererUid:m(),at:Date.now()});await Xn(l("turn"),A.turn)},async answer(C){var O;const A=((O=a.turn.pending)==null?void 0:O.at)??null,w=sl({...a},{by:n,answer:C,at:Date.now()},Rs);await v(w,{expectSeat:a.turn.seat,expectPending:A})},async skipAnswer(){const C=Cf({...a},{by:n});await Xn(l("turn"),C.turn)},async guess(C){if(!a.secrets[n]&&!(await As(l(`secrets/${n}`))).exists())throw new Te("no-card","Your card has not been dealt yet.");const w=(await As(l(`secrets/${n}/actor`))).val(),O=String(C).trim().toLowerCase()===String(w).toLowerCase(),W=pn({...a},{by:n,type:"guess",guess:C,correct:O,at:Date.now()},Rs);await v(W,{expectSeat:a.turn.seat,expectPending:null})},async kick(C){const A=Sf({...a},{by:n,uid:C},Rs);await Rr(l(""),{[`players/${C}`]:null,[`progress/${C}`]:null,[`secrets/${C}`]:null,turn:A.turn,"meta/status":A.status})},async pass(){const C=pn({...a},{by:n,type:"pass",at:Date.now()},Rs);await v(C,{expectSeat:a.turn.seat,expectPending:null})},async sendChat(C){var w,O;const A=il({uid:n,name:((O=(w=a.players)==null?void 0:w[n])==null?void 0:O.name)??"",text:C,at:Date.now()});A&&await Xn(Ha(t,`${Va}/${s}/chat/${Jh(l("chat")).key}`),A)},async setSettings(C){await Rr(l("meta"),{settings:{...a.settings,...C}})},async showFilm(){const C=pn({...a},{by:n,type:"film",at:Date.now()},Rs);await v(C,{expectSeat:a.turn.seat,expectPending:null})},async leave(){if(n&&s)try{await Xn(l(`players/${n}/online`),!1)}catch{}},destroy(){i.forEach(C=>C()),r.forEach(C=>C()),r.clear(),i=[],o.clear()},get activeUid(){return _()}}}let pi=null,Vc=!1;function XE(t){Vc=t}function ZE(){if(Vc)return null;if(!pi){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;pi=new t}return pi.state==="suspended"&&pi.resume(),pi}function cn(t,e=.09,n="triangle",s=.06){const i=ZE();if(!i)return;const r=i.createOscillator(),o=i.createGain();r.type=n,r.frequency.setValueAtTime(t,i.currentTime),o.gain.setValueAtTime(1e-4,i.currentTime),o.gain.exponentialRampToValueAtTime(s,i.currentTime+.012),o.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),r.connect(o).connect(i.destination),r.start(),r.stop(i.currentTime+e+.02)}function Zn(t){Vc||navigator.vibrate&&navigator.vibrate(t)}const un={tap:()=>{cn(520,.05,"square",.035),Zn(8)},yes:()=>{cn(660,.08),Zn(12)},no:()=>{cn(300,.1,"sawtooth",.045),Zn(18)},maybe:()=>{cn(460,.08,"sine",.05),Zn(10)},reveal:()=>{cn(392,.1),setTimeout(()=>cn(523,.14),90),Zn([14,50,20])},solved:()=>{[523,659,784,1047].forEach((t,e)=>setTimeout(()=>cn(t,.16),e*85)),Zn([24,60,24,60,50])},failed:()=>{[330,262,196].forEach((t,e)=>setTimeout(()=>cn(t,.2,"sawtooth",.05),e*110)),Zn([40,70,90])},tick:()=>cn(880,.04,"square",.028)},Xh="who-am-i:online:v1";let Re=null,gi=null;function eI(){try{return new URLSearchParams(location.search).has("demo")}catch{return!1}}function tI(t){const e=`${(t==null?void 0:t.code)??""} ${(t==null?void 0:t.message)??""}`.toLowerCase();return e.includes("permission")||e.includes("permission_denied")}const Is=Ey("room",{state:()=>({phase:"home",myName:"",packs:["stars","deep"],room:null,me:null,error:"",tab:"history",chatDraft:"",chatSeen:0,passing:!1,composing:!1,guessing:!1,muted:!1,busy:!1,joinCode:"",demo:!1,demoForced:!1,settings:{rounds:4,turnSeconds:45},now:Date.now(),needsRules:!1}),getters:{connected:t=>!!t.room,code:t=>{var e;return((e=t.room)==null?void 0:e.code)??""},order:t=>{var e;return((e=t.room)==null?void 0:e.order)??[]},players:t=>{var e;return((e=t.room)==null?void 0:e.players)??{}},history:t=>{var e;return((e=t.room)==null?void 0:e.history)??[]},pending:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.turn)==null?void 0:n.pending)??null},activeUid:t=>{var e,n,s,i;return((i=(e=t.room)==null?void 0:e.order)==null?void 0:i[((s=(n=t.room)==null?void 0:n.turn)==null?void 0:s.seat)??-1])??null},isMyTurn(){return this.activeUid===this.me},answererUid(t){return!t.room||t.room.order.length<2?null:t.room.order[eo(t.room.order,t.room.turn.seat)]},iAnswer(t){var e,n;return!!((n=(e=t.room)==null?void 0:e.turn)!=null&&n.pending&&t.room.turn.pending.answererUid===t.me)},myProgress(t){var e;return fs((e=t.room)==null?void 0:e.progress,t.me)},myWorth(t){return t.room?ky(t.room.progress,t.me):0},secretOf:t=>e=>{var n,s,i;return e===t.me&&((n=t.room)==null?void 0:n.status)!=="done"?null:((i=(s=t.room)==null?void 0:s.secrets)==null?void 0:i[e])??null},myFilms(t){var e;return(((e=t.room)==null?void 0:e.history)??[]).filter(n=>n.uid===t.me&&n.type==="film").map(n=>n.film)},filmsLeft(t){var i,r,o;const n=(r=(i=t.room)==null?void 0:i.secrets)==null?void 0:r[t.me],s=((o=n==null?void 0:n.films)==null?void 0:o.length)??4;return Math.max(0,s-this.myProgress.filmsShown)},standings(t){var e;return[...((e=t.room)==null?void 0:e.order)??[]].map((n,s)=>{var i;return{uid:n,seat:s,name:((i=t.room.players[n])==null?void 0:i.name)??"",...fs(t.room.progress,n)}}).sort((n,s)=>s.score-n.score||n.turns-s.turns||n.seat-s.seat)},podium(t){return t.room?Ay(t.room.order,t.room.progress,t.room.players):[]},placesLeft(t){if(!t.room)return 0;const e=t.room.order.filter(n=>{var s,i;return(i=(s=t.room.progress)==null?void 0:s[n])==null?void 0:i.solved}).length;return Math.max(0,If(t.room.order.length)-e)},packCards(t){return t.packs.flatMap(e=>{var n;return((n=yt[e])==null?void 0:n.cards)??[]})},isHost:t=>!!t.room&&(!t.room.hostId||t.room.hostId===t.me),chat:t=>{var e;return((e=t.room)==null?void 0:e.chat)??[]},unreadChat(t){var e,n;return t.tab==="chat"?0:Math.max(0,(((n=(e=t.room)==null?void 0:e.chat)==null?void 0:n.length)??0)-t.chatSeen)},canSkip(t){var e,n,s;return((e=t.room)==null?void 0:e.status)!=="playing"||(s=(n=t.room)==null?void 0:n.turn)!=null&&s.pending?!1:this.isMyTurn||this.isHost},roundNo:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.turn)==null?void 0:n.round)??1},roundsTotal:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.settings)==null?void 0:n.rounds)??t.settings.rounds},secondsLeft(t){var n,s,i;const e=(s=(n=t.room)==null?void 0:n.turn)==null?void 0:s.deadline;return!e||((i=t.room)==null?void 0:i.status)!=="playing"?null:Math.max(0,Math.ceil((e-t.now)/1e3))}},actions:{init(){try{const t=JSON.parse(localStorage.getItem(Xh)??"null");t!=null&&t.myName&&(this.myName=String(t.myName).slice(0,14)),Array.isArray(t==null?void 0:t.packs)&&t.packs.length&&(this.packs=t.packs.filter(e=>yt[e])),typeof(t==null?void 0:t.muted)=="boolean"&&this.setMute(t.muted),t!=null&&t.settings&&(this.settings={...this.settings,...t.settings}),this.startClock()}catch{}},save(){try{localStorage.setItem(Xh,JSON.stringify({myName:this.myName,packs:this.packs,muted:this.muted,settings:this.settings}))}catch{}},setMute(t){this.muted=t,XE(t),this.save()},togglePack(t){const e=this.packs.includes(t)?this.packs.filter(n=>n!==t):[...this.packs,t];e.length&&(this.packs=e,un.tap(),this.save())},go(t){this.phase=t},newTransport(){return this.demo=eI()||this.demoForced,this.demo?Dy({myName:this.myName.trim()||"You",packs:this.packs,settings:this.settings}):QE()},async host(){this.save(),this.teardown(),await this.guard(async()=>{Re=this.newTransport(),Re.subscribe(t=>this.onRoom(t)),this.startClock(),await Re.create(this.myName.trim()||"Player",this.packs),this.me=Re.me,this.phase="lobby"})},async playDemo(){this.demoForced=!0,this.needsRules=!1,await this.host()},async joinRoom(){const t=Oy(this.joinCode);if(!My(t)){this.error="A room code is six letters and numbers.",setTimeout(()=>this.error="",2600);return}this.save(),this.teardown(),await this.guard(async()=>{Re=this.newTransport(),Re.subscribe(e=>this.onRoom(e)),this.startClock(),await Re.join(t,this.myName.trim()||"Player"),this.me=Re.me,this.phase="lobby"})},onRoom(t){var n,s;const e=((n=this.room)==null?void 0:n.status)==="playing";this.room=t,t&&(this.tab==="chat"&&(this.chatSeen=((s=t.chat)==null?void 0:s.length)??0),t.status==="playing"&&this.phase==="lobby"&&(this.phase="game"),t.status==="done"&&e&&(this.phase="over",un.solved()))},startGame(){return this.guard(()=>Re.start())},ask(t){return this.composing=!1,this.guard(async()=>{await Re.ask(t),un.tap()})},answer(t){return this.guard(async()=>{await Re.answer(t),t==="yes"?un.yes():un.no()})},skipAnswer(){return this.guard(async()=>{await Re.skipAnswer(),un.maybe()})},guess(t){return this.guessing=!1,this.guard(()=>Re.guess(t))},setRounds(t){var e;this.settings={...this.settings,rounds:t},this.save(),((e=this.room)==null?void 0:e.status)==="lobby"&&this.isHost&&this.guard(()=>Re.setSettings({rounds:t}))},setTurnSeconds(t){var e;this.settings={...this.settings,turnSeconds:t},this.save(),((e=this.room)==null?void 0:e.status)==="lobby"&&this.isHost&&this.guard(()=>Re.setSettings({turnSeconds:t}))},kick(t){return this.guard(()=>Re.kick(t))},sendChat(){const t=this.chatDraft.trim();if(t)return this.chatDraft="",this.guard(()=>Re.sendChat(t))},openTab(t){this.tab=t,t==="chat"&&(this.chatSeen=this.chat.length),un.tap()},skipTurn(){return this.passTurn()},startClock(){gi||(gi=setInterval(()=>{this.now=Date.now(),!(!this.room||this.room.status!=="playing")&&(!this.isMyTurn||this.pending||Py(this.room,this.now)&&this.passTurn())},1e3))},passTurn(){if(!this.passing)return this.passing=!0,this.guard(()=>Re.pass()).finally(()=>this.passing=!1)},showFilm(){return this.guard(async()=>{await Re.showFilm(),un.maybe()})},async guard(t){try{this.error="",this.busy=!0,await t()}catch(e){tI(e)?(this.needsRules=!0,this.error=""):(this.error=(e==null?void 0:e.message)??"Something went wrong.",setTimeout(()=>this.error="",3200)),un.failed()}finally{this.busy=!1}},teardown(){var t;gi&&clearInterval(gi),gi=null,(t=Re==null?void 0:Re.leave)==null||t.call(Re),Re==null||Re.destroy(),Re=null,this.room=null,this.me=null},leave(){this.teardown(),this.phase="home"}}}),nI=["width","height"],sI=["d"],iI=["d","stroke-width"],me={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:24},stroke:{type:Number,default:2.1}},setup(t){const e=t,n={eye:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z|M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z","eye-off":"M3 3l18 18|M10.6 6.1A9.6 9.6 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.9|M6.3 7.9A16.5 16.5 0 0 0 2 12s3.6 6 10 6a9.4 9.4 0 0 0 4-.85|M9.9 9.9a3 3 0 0 0 4.2 4.2",chat:"M21 11.5a8 8 0 0 1-8.5 8 9 9 0 0 1-3.6-.7L4 20.5l1.4-4.2A8 8 0 0 1 12.5 3.5a8 8 0 0 1 8.5 8Z|M9 11h.01|M12 11h.01|M15 11h.01",film:"M3 4.5h18v15H3z|M8 4.5v15|M16 4.5v15|M3 9.5h5|M3 14.5h5|M16 9.5h5|M16 14.5h5",ticket:"M4 8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.2a2.3 2.3 0 0 0 0 4.6v1.2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.2a2.3 2.3 0 0 0 0-4.6Z|M14 6.5v11",book:"M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5Z|M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5Z",clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M12 7.2V12l3 2",users:"M16 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20|M9.5 11.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2|M21 20v-1.8a3.6 3.6 0 0 0-2.7-3.5|M15.5 4.2a3.6 3.6 0 0 1 0 7",bulb:"M9.2 17h5.6|M10 20.5h4|M12 3.5a6 6 0 0 0-3.6 10.8c.5.4.8 1 .8 1.6h5.6c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3.5Z",help:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M9.4 9.3a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.7-2.6 2.7|M12 17h.01",cards:"M5.2 8.6 13 6.3a1.8 1.8 0 0 1 2.2 1.2l2.7 9a1.8 1.8 0 0 1-1.2 2.2l-7.8 2.3a1.8 1.8 0 0 1-2.2-1.2l-2.7-9a1.8 1.8 0 0 1 1.2-2.2Z|M11.6 3.2 18.4 2a1.8 1.8 0 0 1 2.1 1.5l1.3 7.4",play:"M8 5.5v13l10.5-6.5z",exit:"M15 4.5h2.5A2.5 2.5 0 0 1 20 7v10a2.5 2.5 0 0 1-2.5 2.5H15|M10 16l-4-4 4-4|M6 12h10",globe:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M3.4 9.5h17.2|M3.4 14.5h17.2|M12 3a14 14 0 0 1 0 18|M12 3a14 14 0 0 0 0 18",copy:"M9.5 9.5h9a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 8 20v-9A1.5 1.5 0 0 1 9.5 9.5Z|M5 15.5A1.5 1.5 0 0 1 3.5 14V5A1.5 1.5 0 0 1 5 3.5h9A1.5 1.5 0 0 1 15.5 5",check:"M4.5 12.8 9.5 17.5 19.5 6.8",close:"M6 6l12 12M18 6 6 18",chevron:"M6 9.5 12 15.5 18 9.5",volume:"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M15.2 9.2a4 4 0 0 1 0 5.6|M18 6.5a8 8 0 0 1 0 11","volume-x":"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M16 9.5l5 5|M21 9.5l-5 5",sparkle:"M12 3.2 13.9 9l5.8 1.9-5.8 1.9L12 18.6 10.1 12.8 4.3 10.9 10.1 9z"},s={star:"M12 3.4l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.8z",trophy:"M6.6 3h10.8v1.9h3.3v2.4a4.9 4.9 0 0 1-4.1 4.8 5 5 0 0 1-3.4 3v2.6h3.5V21H7.3v-3.3h3.5v-2.6a5 5 0 0 1-3.4-3A4.9 4.9 0 0 1 3.3 7.3V4.9h3.3Zm0 3.8H5.2v.5a3 3 0 0 0 1.4 2.4Zm10.8 0v2.9a3 3 0 0 0 1.4-2.4v-.5Z",medal:"M8.2 2.5h7.6l-2.4 5.1h-2.8ZM12 8.6a5.7 5.7 0 1 0 0 11.4 5.7 5.7 0 0 0 0-11.4Zm0 2.3 1.1 2.2 2.4.4-1.8 1.7.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.8-1.7 2.4-.4Z"},i=Le(()=>(n[e.name]??"").split("|").filter(Boolean)),r=Le(()=>s[e.name]??null);return(o,a)=>(P(),N("svg",{width:t.size,height:t.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",class:"shrink-0"},[r.value?(P(),N("path",{key:0,d:r.value,fill:"currentColor"},null,8,sI)):ke("",!0),(P(!0),N(re,null,Ye(i.value,(l,c)=>(P(),N("path",{key:c,d:l,stroke:"currentColor","stroke-width":t.stroke,"stroke-linecap":"round","stroke-linejoin":"round"},null,8,iI))),128))],8,nI))}},rt={__name:"PopButton",props:{tone:{type:String,default:"grass"},size:{type:String,default:"md"},block:{type:Boolean,default:!1}},setup(t){const e=t,n={grass:"bg-grass text-white [--pop:theme(colors.grass.deep)]",coral:"bg-coral text-white [--pop:theme(colors.coral.deep)]",tangerine:"bg-tangerine text-white [--pop:theme(colors.tangerine.deep)]",sky:"bg-sky text-white [--pop:theme(colors.sky.deep)]",sunny:"bg-sunny text-ink [--pop:theme(colors.sunny.deep)]",violet:"bg-violet-600 text-white [--pop:theme(colors.violet.800)]",lilac:"bg-surface-sink text-violet-700 [--pop:#CFC3EF]",white:"bg-white text-violet-700 [--pop:#D9CFF2]"},s={sm:"px-4 py-2 text-base",md:"px-5 py-3 text-lg",lg:"px-6 py-4 text-2xl"},i=Le(()=>["pop",n[e.tone]??n.grass,s[e.size]??s.md,e.block?"w-full":""]);return(r,o)=>(P(),N("button",{class:He(i.value),type:"button"},[Ym(r.$slots,"default")],2))}},rI={viewBox:"0 0 100 100",class:"h-full w-full","aria-hidden":"true"},oI=["fill"],aI=["fill"],lI=["fill"],cI=["fill"],uI=["fill"],hI=["fill"],dI=["fill"],fI=["fill"],pI=["fill"],gI=["fill"],mI=["fill"],_I=["fill"],kt={__name:"PlayerAvatar",props:{seed:{type:String,required:!0},size:{type:Number,default:56},ring:{type:String,default:""}},setup(t){const e=t;function n(d){let v=2166136261;for(let _=0;_<d.length;_++)v^=d.charCodeAt(_),v=Math.imul(v,16777619);return Math.abs(v)}const s=["#4FC3E8","#FF4D8D","#2BC24A","#C9B6F5","#FF8A3D","#FFC93C","#7C5CE6","#43C8BE"],i=["#F3C9A0","#E0A878","#C98A5B","#9C6336"],r=["#2A2545","#4A3120","#8C5A2B","#1C1C1C","#5C3A1E"],o=Le(()=>n(e.seed)),a=Le(()=>s[o.value%s.length]),l=Le(()=>i[Math.floor(o.value/7)%i.length]),c=Le(()=>r[Math.floor(o.value/31)%r.length]),u=Le(()=>Math.floor(o.value/101)%6),h=Le(()=>({turn:"outline outline-[3px] outline-offset-0 outline-sunny animate-ring-pulse",done:"outline outline-[3px] outline-offset-0 outline-grass",dim:"opacity-45 grayscale"})[e.ring]??"");return(d,v)=>(P(),N("span",{class:He(["relative inline-block shrink-0 overflow-hidden rounded-full",h.value]),style:nr({width:`${t.size}px`,height:`${t.size}px`,background:a.value})},[(P(),N("svg",rI,[v[0]||(v[0]=g("ellipse",{cx:"50",cy:"104",rx:"34",ry:"28",fill:"#FFFFFF",opacity:"0.92"},null,-1)),g("circle",{cx:"50",cy:"52",r:"26",fill:l.value},null,8,oI),u.value===0?(P(),N("path",{key:0,d:"M24 50a26 26 0 0 1 52 0c0-18-12-26-26-26S24 32 24 50Z",fill:c.value},null,8,aI)):u.value===1?(P(),N("path",{key:1,d:"M23 52c0-20 12-30 27-30s27 10 27 30c0-8-6-12-12-10-5-8-25-10-32 0-6-2-10 2-10 10Z",fill:c.value},null,8,lI)):u.value===2?(P(),N(re,{key:2},[g("circle",{cx:"34",cy:"38",r:"11",fill:c.value},null,8,cI),g("circle",{cx:"50",cy:"31",r:"12",fill:c.value},null,8,uI),g("circle",{cx:"66",cy:"38",r:"11",fill:c.value},null,8,hI)],64)):u.value===3?(P(),N(re,{key:3},[g("path",{d:"M24 54c-2-22 10-32 26-32s28 10 26 32c-4-4-4-14-10-16-6 6-30 6-34 0-6 2-6 12-8 16Z",fill:c.value},null,8,dI),g("path",{d:"M22 56c-4 10-2 22 4 26-2-12-1-20-4-26Z",fill:c.value},null,8,fI),g("path",{d:"M78 56c4 10 2 22-4 26 2-12 1-20 4-26Z",fill:c.value},null,8,pI)],64)):u.value===4?(P(),N(re,{key:4},[g("path",{d:"M26 44c6-14 42-14 48 0-6-4-14 2-24 2s-18-6-24-2Z",fill:c.value},null,8,gI),g("path",{d:"M50 20l6 10h-12l6-10Z",fill:c.value},null,8,mI)],64)):(P(),N("path",{key:5,d:"M25 48c0-16 11-26 25-26s25 10 25 26c-3-6-9-9-13-6-6-5-18-5-24 0-4-3-10 0-13 6Z",fill:c.value},null,8,_I)),v[1]||(v[1]=g("circle",{cx:"41",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),v[2]||(v[2]=g("circle",{cx:"59",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),v[3]||(v[3]=g("path",{d:"M42 62q8 7 16 0",stroke:"#2A2545","stroke-width":"3","stroke-linecap":"round",fill:"none"},null,-1))]))],6))}},yI={class:"flex flex-1 flex-col"},vI={class:"relative px-2 pt-1 text-center"},bI={class:"mt-6 flex items-end justify-center"},wI={class:"card mt-7 p-5"},CI={class:"grid grid-cols-3 gap-2 text-center"},SI={class:"mt-2 font-display text-sm font-semibold leading-tight text-ink"},EI={class:"mt-0.5 text-xs leading-snug text-ink-soft"},II={class:"mt-5 block"},TI={class:"mt-3 grid grid-cols-[1fr_auto] gap-2"},xI=["value"],kI={key:0,class:"mt-4 rounded-3xl border-2 border-tangerine/40 bg-tangerine/10 p-4"},AI={class:"flex items-center gap-2 font-display text-base font-bold text-ink"},RI={key:1,class:"mt-2 text-center text-xs text-ink-faint"},PI={class:"mt-6 px-1"},NI={class:"mt-3 grid grid-cols-2 gap-3"},MI=["aria-pressed","onClick"],OI={class:"grid h-9 w-9 place-items-center rounded-xl bg-white/25 text-white"},DI={key:0,class:"absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-white text-grass"},LI={class:"mt-3 font-display text-xl font-bold leading-tight"},FI={class:"mt-1 text-xs leading-snug text-white/85"},UI={class:"mt-2 inline-block rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-bold"},$I={class:"-mx-4 mt-7"},BI={class:"overflow-hidden bg-ink-deep py-2.5"},HI={class:"flex w-max animate-ticker gap-5 whitespace-nowrap"},VI={class:"bg-ink-deep/90 py-2.5 text-center text-xs font-semibold text-white/45"},Zh={__name:"HomeOnline",setup(t){const e=Is(),n=["fan-a","fan-b","fan-c","fan-d","fan-e"],s=Le(()=>{const l=Kl(yt.all.cards).slice(0,20).map(c=>c.n);return[...l,...l]}),i=Le(()=>e.packCards.length),r=[{id:"stars",tone:"bg-tangerine",icon:"star"},{id:"deep",tone:"bg-sky",icon:"film"}],o=[{icon:"eye",tone:"bg-sky",t:"Everyone sees",d:"your secret card, except you"},{icon:"chat",tone:"bg-tangerine",t:"Ask yes/no",d:"questions to the room"},{icon:"star",tone:"bg-grass",t:"Guess fast",d:"fewer questions, more points"}],a=Le(()=>e.myName.trim().length>=2);return(l,c)=>(P(),N("div",yI,[g("div",vI,[c[7]||(c[7]=I_('<div class="pointer-events-none absolute left-1/2 top-[-20vh] -z-10 h-[64vh] w-[64vh] -translate-x-1/2 rays animate-ray-spin" aria-hidden="true"></div><h1 class="font-display text-[3.5rem] font-bold leading-[0.85] text-white drop-shadow-[0_4px_0_rgba(74,43,166,0.55)]"> WHO<br>AM <span class="text-sunny">I?</span></h1><div class="mt-3 inline-block rounded-full bg-coral px-5 py-1.5 shadow-[0_4px_0_theme(colors.coral.deep)]"><span class="font-display text-sm font-semibold uppercase tracking-wide text-white"> Guess your own identity </span></div>',3)),g("div",bI,[(P(),N(re,null,Ye(n,(u,h)=>g("div",{key:u,class:He(["relative -mx-2 rounded-3xl bg-white p-1.5 shadow-float",h===2?"z-10 scale-[1.2] ring-4 ring-sunny animate-bob":"scale-90 opacity-90"])},[g("span",{class:He(["absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg px-2 py-0.5 font-display text-xs font-bold shadow-[0_2px_0_rgba(0,0,0,0.18)]",h===2?"bg-coral text-white":"bg-sunny text-ink"])},"?",2),H(kt,{seed:u,size:h===2?48:42},null,8,["seed","size"])],2)),64))])]),g("div",wI,[g("div",CI,[(P(),N(re,null,Ye(o,u=>g("div",{key:u.t},[g("span",{class:He(["mx-auto grid h-11 w-11 place-items-center rounded-2xl text-white shadow-inset",u.tone])},[H(me,{name:u.icon,size:22},null,8,["name"])],2),g("p",SI,D(u.t),1),g("p",EI,D(u.d),1)])),64))]),g("label",II,[c[8]||(c[8]=g("span",{class:"font-display text-sm font-semibold text-ink-soft"},"Your name",-1)),Mr(g("input",{"onUpdate:modelValue":c[0]||(c[0]=u=>b(e).myName=u),type:"text",maxlength:"14",autocomplete:"nickname",spellcheck:"false",placeholder:"What should we call you?",class:"mt-1.5 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"},null,512),[[Dr,b(e).myName]])]),H(rt,{tone:"grass",size:"lg",block:"",class:"mt-4",disabled:!a.value||b(e).busy,onClick:c[1]||(c[1]=u=>b(e).host())},{default:Ke(()=>[H(me,{name:"play",size:22}),Z(" "+D(b(e).busy?"Opening…":"Create a room"),1)]),_:1},8,["disabled"]),c[15]||(c[15]=g("div",{class:"mt-3 flex items-center gap-3"},[g("span",{class:"h-px flex-1 bg-surface-sink"}),g("span",{class:"font-display text-xs font-bold uppercase tracking-wide text-ink-faint"}," or join one "),g("span",{class:"h-px flex-1 bg-surface-sink"})],-1)),g("div",TI,[g("input",{value:b(e).joinCode,type:"text",inputmode:"latin",autocapitalize:"characters",autocomplete:"off",spellcheck:"false",maxlength:"6",placeholder:"ROOM CODE",class:"h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 text-center font-display text-xl font-bold uppercase tracking-[0.25em] text-ink placeholder:tracking-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onInput:c[2]||(c[2]=u=>b(e).joinCode=u.target.value.toUpperCase()),onKeyup:c[3]||(c[3]=Lr(u=>b(e).joinRoom(),["enter"]))},null,40,xI),H(rt,{tone:"sky",size:"md",disabled:!a.value||b(e).joinCode.length<6||b(e).busy,onClick:c[4]||(c[4]=u=>b(e).joinRoom())},{default:Ke(()=>[...c[9]||(c[9]=[Z(" Join ",-1)])]),_:1},8,["disabled"])]),b(e).needsRules?(P(),N("div",kI,[g("h3",AI,[H(me,{name:"help",size:18,class:"text-tangerine"}),c[10]||(c[10]=Z(" Online play isn't switched on yet ",-1))]),c[12]||(c[12]=g("p",{class:"mt-1.5 text-sm leading-snug text-ink-soft"}," The database is refusing new rooms because the security rules for this game haven't been published. Everything else is ready and waiting. ",-1)),H(rt,{tone:"tangerine",size:"md",block:"",class:"mt-3",onClick:c[5]||(c[5]=u=>b(e).playDemo())},{default:Ke(()=>[...c[11]||(c[11]=[Z(" Play the demo instead ",-1)])]),_:1}),c[13]||(c[13]=g("p",{class:"mt-2 text-center text-xs text-ink-faint"}," The demo fills the room with bots on this device. ",-1))])):ke("",!0),H(rt,{tone:"lilac",size:"md",block:"",class:"mt-3",onClick:c[6]||(c[6]=u=>b(e).go("howto"))},{default:Ke(()=>[H(me,{name:"book",size:20}),c[14]||(c[14]=Z(" How to play ",-1))]),_:1}),a.value?ke("",!0):(P(),N("p",RI," Add your name first, then open or join a room. "))]),g("div",PI,[c[16]||(c[16]=g("div",{class:"flex items-baseline justify-between"},[g("h2",{class:"font-display text-lg font-bold text-white"},"Pick your packs"),g("span",{class:"text-xs font-semibold text-white/60"},"Tap to toggle")],-1)),g("div",NI,[(P(),N(re,null,Ye(r,u=>g("button",{key:u.id,type:"button",class:He(["relative rounded-3xl p-4 text-left text-white transition-transform active:scale-[0.97]",[u.tone,b(e).packs.includes(u.id)?"shadow-float":"opacity-55 saturate-50"]]),"aria-pressed":b(e).packs.includes(u.id),onClick:h=>b(e).togglePack(u.id)},[g("span",OI,[H(me,{name:u.icon,size:19},null,8,["name"])]),b(e).packs.includes(u.id)?(P(),N("span",DI,[H(me,{name:"check",size:15,stroke:3})])):ke("",!0),g("p",LI,D(b(yt)[u.id].name),1),g("p",FI,D(b(yt)[u.id].blurb),1),g("span",UI,D(b(yt)[u.id].cards.length)+" actors ",1)],10,MI)),64))])]),g("div",$I,[g("div",BI,[g("div",HI,[(P(!0),N(re,null,Ye(s.value,(u,h)=>(P(),N("span",{key:h,class:"font-display text-sm font-semibold text-white/70"},[Z(D(u)+" ",1),H(me,{name:"star",size:12,class:"inline text-sunny"})]))),128))])]),g("p",VI,D(i.value)+" actors in play · "+D(b(e).packs.length)+" pack"+D(b(e).packs.length>1?"s":"")+" on ",1)])]))}},WI={class:"flex flex-1 flex-col pt-2"},jI={class:"card mt-5 space-y-3 p-4"},zI={class:"font-display text-base font-bold text-ink"},KI={class:"mt-0.5 text-sm leading-snug text-ink-soft"},GI={class:"card mt-4 p-4"},qI={class:"mt-1 text-sm text-ink-soft"},YI={class:"mt-3 space-y-1.5 text-sm font-semibold"},JI={class:"flex justify-between border-b border-surface-sink pb-1.5"},QI={class:"text-coral"},XI={class:"flex justify-between border-b border-surface-sink pb-1.5"},ZI={class:"text-coral"},eT={class:"flex justify-between border-b border-surface-sink pb-1.5"},tT={class:"text-coral"},nT={class:"flex justify-between pt-0.5"},sT={class:"text-grass"},iT={class:"mt-auto pb-4 pt-6 safe-b"},rT={__name:"HowToOnline",setup(t){const e=Is(),n=[{n:"1",tone:"bg-sky",t:"Everyone gets a card",d:"An actor is dealt to each player. Every other phone shows yours. Yours never shows it to you."},{n:"2",tone:"bg-tangerine",t:"One move per turn",d:"Ask a yes/no question, make a guess, or pay to reveal one of your own films. One of the three — not two."},{n:"3",tone:"bg-bubblegum",t:"One person answers",d:"The player to your left answers, and it rotates. If a question cannot honestly be answered, they bounce it back and it costs you nothing."},{n:"4",tone:"bg-grass",t:"Race for the podium",d:"Solve it and you are out of the running order but still answer for everyone else. When the podium fills, the game ends."}];return(s,i)=>(P(),N("div",WI,[i[10]||(i[10]=g("h1",{class:"text-center font-display text-3xl font-bold text-white"},"How to play",-1)),g("div",jI,[(P(),N(re,null,Ye(n,r=>g("div",{key:r.n,class:"flex gap-3"},[g("span",{class:He(["grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold text-white shadow-inset",r.tone])},D(r.n),3),g("div",null,[g("h2",zI,D(r.t),1),g("p",KI,D(r.d),1)])])),64))]),g("div",GI,[i[7]||(i[7]=g("h2",{class:"font-display text-base font-bold text-ink"},"The maths",-1)),g("p",qI,[i[1]||(i[1]=Z(" Every card starts worth ",-1)),g("strong",null,D(b(Qt).BASE),1),i[2]||(i[2]=Z(" points. You spend as you go. ",-1))]),g("ul",YI,[g("li",JI,[i[3]||(i[3]=g("span",{class:"text-ink-soft"},"Question answered",-1)),g("span",QI,"−"+D(b(Qt).QUESTION),1)]),g("li",XI,[i[4]||(i[4]=g("span",{class:"text-ink-soft"},"Wrong guess",-1)),g("span",ZI,"−"+D(b(Qt).WRONG),1)]),g("li",eT,[i[5]||(i[5]=g("span",{class:"text-ink-soft"},"Film revealed",-1)),g("span",tT,"−"+D(b(Qt).FILM),1)]),g("li",nT,[i[6]||(i[6]=g("span",{class:"text-ink-soft"},"Solve it, keep the rest",-1)),g("span",sT,"min "+D(b(Qt).FLOOR),1)])]),i[8]||(i[8]=g("p",{class:"mt-3 text-sm text-ink-soft"}," 3 players race for 2 places. 4 or more race for 3. Ranked by points, so the last to finish can still win. ",-1))]),g("div",iT,[H(rt,{tone:"grass",size:"lg",block:"",onClick:i[0]||(i[0]=r=>b(e).go("home"))},{default:Ke(()=>[...i[9]||(i[9]=[Z("Got it",-1)])]),_:1})])]))}},oT={class:"flex flex-1 flex-col pt-2"},aT={class:"card mt-5 p-5 text-center"},lT={class:"mt-1 font-display text-[3.2rem] font-bold leading-none tracking-[0.12em] text-violet-700"},cT={class:"card mt-4 p-5"},uT={class:"flex items-baseline justify-between"},hT={class:"font-display text-sm font-semibold text-ink-faint"},dT={class:"mt-4 space-y-2.5"},fT={class:"flex-1 truncate font-display text-base font-semibold text-ink"},pT={key:0,class:"text-ink-faint"},gT={key:0,class:"rounded-full bg-sunny px-2.5 py-0.5 font-display text-xs font-bold text-ink"},mT=["aria-label","disabled","onClick"],_T={key:0,class:"card mt-4 p-5"},yT={class:"mt-2 grid grid-cols-4 gap-2"},vT=["aria-pressed","onClick"],bT={class:"mt-2 grid grid-cols-4 gap-2"},wT=["aria-pressed","onClick"],CT={key:1,class:"card mt-4 p-4"},ST={class:"text-center text-sm font-semibold text-ink-soft"},ET={class:"mt-auto pb-4 pt-6 safe-b"},IT={key:1,class:"rounded-2xl bg-white/15 px-4 py-3 text-center text-sm font-semibold text-white"},TT={key:2,class:"mt-2 text-center text-sm font-semibold text-white/70"},xT={__name:"LobbyView",setup(t){const e=Is(),n=os(!1),s=Le(()=>{const u=e.order.map(d=>{var v;return{uid:d,name:((v=e.players[d])==null?void 0:v.name)??""}}),h=Math.max(0,Ir-u.length);return{taken:u,empty:h}}),i=Le(()=>e.order.length>=Ir),r=Le(()=>e.isHost),o=[2,3,4,6],a=[{v:30,l:"30s"},{v:45,l:"45s"},{v:60,l:"60s"},{v:0,l:"Off"}],l=Le(()=>{var u;return((u=e.room)==null?void 0:u.settings)??e.settings});async function c(){try{await navigator.clipboard.writeText(e.code),n.value=!0,setTimeout(()=>n.value=!1,1800)}catch{}}return(u,h)=>(P(),N("div",oT,[h[11]||(h[11]=g("h1",{class:"text-center font-display text-3xl font-bold text-white"},"Room open",-1)),h[12]||(h[12]=g("p",{class:"mt-1 text-center text-sm font-semibold text-white/70"}," Share the code. Everyone joins from their own phone. ",-1)),g("div",aT,[h[2]||(h[2]=g("p",{class:"font-display text-sm font-semibold uppercase tracking-wide text-ink-faint"}," Room code ",-1)),g("p",lT,D(b(e).code),1),H(rt,{tone:"lilac",size:"sm",class:"mt-3",onClick:c},{default:Ke(()=>[H(me,{name:n.value?"check":"copy",size:17},null,8,["name"]),Z(" "+D(n.value?"Copied":"Copy code"),1)]),_:1})]),g("div",cT,[g("div",uT,[h[3]||(h[3]=g("h2",{class:"font-display text-lg font-bold text-ink"},"In the room",-1)),g("span",hT,D(b(e).order.length)+" / "+D(b(Ny)),1)]),g("ul",dT,[(P(!0),N(re,null,Ye(s.value.taken,(d,v)=>{var _;return P(),N("li",{key:d.uid,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5 animate-pop-in"},[H(kt,{seed:d.uid,size:40},null,8,["seed"]),g("span",fT,[Z(D(d.name),1),d.uid===b(e).me?(P(),N("span",pT," (you)")):ke("",!0)]),d.uid===(((_=b(e).room)==null?void 0:_.hostId)??b(e).me)?(P(),N("span",gT,"HOST")):r.value?(P(),N("button",{key:1,type:"button",class:"grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white disabled:opacity-40","aria-label":`Remove ${d.name}`,disabled:b(e).busy,onClick:m=>b(e).kick(d.uid)},[H(me,{name:"close",size:16,stroke:2.6})],8,mT)):ke("",!0)])}),128)),(P(!0),N(re,null,Ye(s.value.empty,d=>(P(),N("li",{key:`empty-${d}`,class:"flex items-center gap-3 rounded-2xl border-2 border-dashed border-surface-sink px-3 py-2.5"},[...h[4]||(h[4]=[g("span",{class:"grid h-10 w-10 place-items-center rounded-full bg-surface text-ink-faint"},"?",-1),g("span",{class:"text-sm font-semibold text-ink-faint"},"Waiting for a player…",-1)])]))),128))])]),r.value?(P(),N("div",_T,[h[5]||(h[5]=g("h2",{class:"font-display text-lg font-bold text-ink"},"Match settings",-1)),h[6]||(h[6]=g("p",{class:"mt-0.5 text-xs font-semibold text-ink-faint"}," Only you can change these. ",-1)),h[7]||(h[7]=g("h3",{class:"mt-4 font-display text-sm font-bold text-ink-soft"},[Z(" Rounds "),g("span",{class:"font-body font-semibold text-ink-faint"},"— one pass of the table each")],-1)),g("div",yT,[(P(),N(re,null,Ye(o,d=>g("button",{key:d,type:"button",class:He(["h-11 rounded-2xl font-display text-lg font-bold transition",l.value.rounds===d?"bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]":"bg-surface text-ink-soft"]),"aria-pressed":l.value.rounds===d,onClick:v=>b(e).setRounds(d)},D(d),11,vT)),64))]),h[8]||(h[8]=g("h3",{class:"mt-4 font-display text-sm font-bold text-ink-soft"},[Z(" Turn timer "),g("span",{class:"font-body font-semibold text-ink-faint"},"— to ask or guess")],-1)),g("div",bT,[(P(),N(re,null,Ye(a,d=>g("button",{key:d.v,type:"button",class:He(["h-11 rounded-2xl font-display text-base font-bold transition",l.value.turnSeconds===d.v?"bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]":"bg-surface text-ink-soft"]),"aria-pressed":l.value.turnSeconds===d.v,onClick:v=>b(e).setTurnSeconds(d.v)},D(d.l),11,wT)),64))]),h[9]||(h[9]=g("p",{class:"mt-2 text-xs leading-snug text-ink-faint"}," Run out of time and your turn simply passes — it costs you nothing. ",-1))])):(P(),N("div",CT,[g("p",ST,D(l.value.rounds)+" rounds · "+D(l.value.turnSeconds?`${l.value.turnSeconds}s a turn`:"no turn timer"),1)])),g("div",ET,[r.value?(P(),Bi(rt,{key:0,tone:"grass",size:"lg",block:"",disabled:!i.value||b(e).busy,onClick:h[0]||(h[0]=d=>b(e).startGame())},{default:Ke(()=>[...h[10]||(h[10]=[Z(" Deal the cards ",-1)])]),_:1},8,["disabled"])):(P(),N("p",IT," Waiting for the host to deal… ")),r.value&&!i.value?(P(),N("p",TT,D(b(Ir)-b(e).order.length)+" more to go — you need at least "+D(b(Ir))+". ",1)):ke("",!0),g("button",{type:"button",class:"mt-3 w-full text-center text-sm font-semibold text-white/55 underline-offset-4 hover:underline",onClick:h[1]||(h[1]=d=>b(e).leave())},D(r.value?"Close the room":"Leave"),1)])]))}},kT={class:"card p-4"},AT=["aria-expanded"],RT={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},PT={class:"flex items-center gap-2"},NT={class:"text-xs font-semibold text-ink-faint"},MT={key:0,class:"mt-3 space-y-1.5"},OT={class:"min-w-0 flex-1 truncate font-display text-sm font-semibold text-ink"},DT={key:0,class:"text-xs font-bold text-tangerine"},LT={key:1,class:"text-xs font-bold text-grass"},FT=["title"],UT={key:1,class:"flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"},$T={__name:"CardsOnTable",setup(t){const e=Is(),n=os(!0);return(s,i)=>(P(),N("div",kT,[g("button",{type:"button",class:"flex w-full items-center justify-between gap-2","aria-expanded":n.value,onClick:i[0]||(i[0]=r=>n.value=!n.value)},[g("h3",RT,[H(me,{name:"cards",size:20,class:"text-violet-600"}),i[1]||(i[1]=Z(" Cards on the table ",-1))]),g("span",PT,[g("span",NT,D(n.value?"Hide":"Show"),1),H(me,{name:"chevron",size:18,class:He(["text-ink-faint transition-transform duration-200",n.value?"rotate-180":""])},null,8,["class"])])],8,AT),i[3]||(i[3]=g("p",{class:"mt-1 text-xs font-semibold text-ink-faint"}," Who is holding which actor. Yours is the one you cannot see. ",-1)),n.value?(P(),N("ul",MT,[(P(!0),N(re,null,Ye(b(e).order,r=>{var o,a,l,c,u,h,d;return P(),N("li",{key:r,class:He(["flex items-center gap-2.5 rounded-2xl px-2.5 py-2",[r===b(e).activeUid?"bg-sunny/25":"bg-surface",(l=(a=(o=b(e).room)==null?void 0:o.progress)==null?void 0:a[r])!=null&&l.solved?"opacity-60":""]])},[H(kt,{seed:r,size:32,ring:r===b(e).activeUid?"turn":""},null,8,["seed","ring"]),g("span",OT,[Z(D(r===b(e).me?"You":(c=b(e).players[r])==null?void 0:c.name)+" ",1),r===b(e).activeUid?(P(),N("span",DT,"· on turn")):(d=(h=(u=b(e).room)==null?void 0:u.progress)==null?void 0:h[r])!=null&&d.solved?(P(),N("span",LT,"· solved")):ke("",!0)]),b(e).secretOf(r)?(P(),N("span",{key:0,class:"shrink-0 truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white",title:b(e).secretOf(r).actor},D(b(e).secretOf(r).actor),9,FT)):(P(),N("span",UT,[H(me,{name:"eye-off",size:15}),i[2]||(i[2]=Z(" hidden",-1))]))],2)}),128))])):ke("",!0)]))}},BT={class:"flex flex-1 flex-col pb-24"},HT={class:"-mx-4 overflow-x-auto px-4 no-bar"},VT={class:"flex w-max gap-3 pb-1"},WT={class:"relative"},jT={key:0,class:"absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-sunny px-1.5 py-px font-display text-[0.6rem] font-bold text-ink"},zT={key:1,class:"absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-grass px-1.5 py-px font-display text-[0.6rem] font-bold text-white"},KT={class:"mt-1 w-full truncate text-center font-display text-xs font-semibold text-white"},GT={class:"font-display text-xs font-bold text-sunny"},qT={class:"card mt-4 p-4"},YT={class:"flex items-center justify-between gap-2"},JT={class:"flex items-center gap-2"},QT={class:"pill bg-surface-sink text-violet-700"},XT={key:0,class:"mt-3 rounded-2xl bg-surface px-3 py-2.5 text-sm font-semibold text-ink-soft"},ZT={class:"mt-3 grid grid-cols-2 gap-2.5"},ex={class:"grid h-8 w-8 place-items-center rounded-xl bg-white/25"},tx={class:"grid h-8 w-8 place-items-center rounded-xl bg-white/25"},nx=["disabled"],sx={class:"mt-1 text-center text-xs font-semibold text-ink-faint"},ix={class:"flex items-center gap-3"},rx={class:"min-w-0"},ox={class:"truncate font-display text-xl font-bold text-ink"},ax={class:"text-sm font-semibold text-ink-soft"},lx={class:"mt-3 flex items-center justify-between gap-2 rounded-2xl bg-surface px-3 py-2.5"},cx={class:"truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},ux={class:"mt-2 text-xs font-semibold text-ink-faint"},hx={key:0},dx={key:0,class:"card mt-3 p-4"},fx={class:"mt-2 flex flex-wrap gap-2"},px={class:"flex items-baseline justify-between"},gx={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},mx={class:"text-xs font-semibold text-ink-faint"},_x={key:0,class:"mt-3 divide-y divide-surface-sink"},yx={class:"min-w-0 flex-1"},vx={class:"text-xs font-bold text-violet-600"},bx={class:"font-semibold text-ink-faint"},wx={key:0,class:"font-display text-base font-semibold text-ink"},Cx={key:1,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink"},Sx={key:2,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink"},Ex={key:3,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink-faint"},Ix={key:1,class:"mt-6 text-center text-sm font-semibold text-ink-faint"},Tx={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},xx={class:"mt-3 space-y-2"},kx={class:"min-w-0 flex-1"},Ax={class:"truncate font-display text-base font-semibold text-ink"},Rx={class:"text-xs font-semibold text-ink-faint"},Px={key:0,class:"shrink-0 rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},Nx={key:1,class:"flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"},Mx=["aria-label","disabled","onClick"],Ox={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},Dx={key:0,class:"font-display text-xs font-bold text-violet-600"},Lx={class:"break-words text-sm font-semibold leading-snug"},Fx={key:0,class:"py-6 text-center text-sm font-semibold text-ink-faint"},Ux={class:"mt-3 grid grid-cols-[1fr_auto] gap-2"},$x={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},Bx={class:"mt-3 space-y-2"},Hx={class:"w-5 font-display text-lg font-bold text-ink-faint"},Vx={class:"min-w-0 flex-1 truncate font-display text-base font-semibold text-ink"},Wx={key:0,class:"text-xs font-bold text-grass"},jx={class:"font-display text-xl font-bold text-violet-700"},zx={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-ink-deep p-4 pb-6 shadow-float safe-b"},Kx={class:"flex items-start gap-3"},Gx={class:"min-w-0 flex-1"},qx={class:"text-xs font-bold text-sunny"},Yx={class:"mt-0.5 font-display text-lg font-bold leading-snug text-white"},Jx={class:"mt-3 flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2.5"},Qx={class:"shrink-0 text-xs font-bold uppercase tracking-wide text-white/55"},Xx={class:"min-w-0 flex-1 truncate font-display text-xl font-bold text-sunny"},Zx={class:"mt-4 grid grid-cols-2 gap-3"},ek={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"},tk={class:"mt-1 text-sm text-ink-soft"},nk={class:"mt-3 grid grid-cols-[1fr_auto] gap-2.5"},sk={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"},ik={class:"mt-1 text-sm text-ink-soft"},rk={class:"mt-3 grid grid-cols-[1fr_auto] gap-2.5"},ok={class:"fixed inset-x-0 bottom-0 z-30 border-t border-surface-sink bg-white/95 backdrop-blur safe-b"},ak={class:"mx-auto flex max-w-[30rem] items-stretch justify-around px-2 pt-2"},lk=["onClick"],ck={class:"relative"},uk={key:0,class:"absolute -right-2 -top-1 grid h-4 min-w-[1rem] place-items-center rounded-full bg-coral px-1 font-display text-[0.6rem] font-bold text-white"},hk={class:"font-display text-xs font-semibold"},dk={__name:"GameView",setup(t){const e=Is(),n=os(""),s=os(""),i=[{id:"players",icon:"users",label:"Players"},{id:"history",icon:"clock",label:"History"},{id:"chat",icon:"chat",label:"Chat"},{id:"board",icon:"trophy",label:"Board"}],r=os(null),o=os(null);Os(()=>e.tab,async()=>{var _;await Kr(),(_=o.value)==null||_.scrollIntoView({behavior:"smooth",block:"start"})}),Os(()=>[e.chat.length,e.tab],async()=>{var _;e.tab==="chat"&&(await Kr(),(_=r.value)==null||_.scrollTo({top:r.value.scrollHeight,behavior:"smooth"}))});function a(){e.sendChat()}const l=Le(()=>{var _;return((_=e.players[e.activeUid])==null?void 0:_.name)??""}),c=Le(()=>{var _;return e.pending?((_=e.players[e.pending.askerUid])==null?void 0:_.name)??"":""}),u=Le(()=>[...e.history].reverse());function h(_){if(!_)return"just now";const m=Math.max(0,Math.round((Date.now()-_)/1e3));return m<60?`${m}s ago`:`${Math.round(m/60)}m ago`}function d(){const _=n.value.trim();_&&(e.ask(_),n.value="")}function v(){const _=s.value.trim();_&&(e.guess(_),s.value="")}return(_,m)=>{var C,A;return P(),N("div",BT,[g("div",HT,[g("div",VT,[(P(!0),N(re,null,Ye(b(e).order,w=>{var O,W,G,K,X,I,M;return P(),N("div",{key:w,class:"flex w-[72px] flex-col items-center gap-1"},[g("div",WT,[H(kt,{seed:w,size:54,ring:(W=(O=b(e).room.progress)==null?void 0:O[w])!=null&&W.solved?"done":w===b(e).activeUid?"turn":""},null,8,["seed","ring"]),w===b(e).activeUid?(P(),N("span",jT,"TURN")):(K=(G=b(e).room.progress)==null?void 0:G[w])!=null&&K.solved?(P(),N("span",zT,"DONE")):ke("",!0)]),g("p",KT,D(w===b(e).me?"You":(X=b(e).players[w])==null?void 0:X.name),1),g("p",GT,[H(me,{name:"star",size:12,class:"inline"}),Z(" "+D(((M=(I=b(e).room.progress)==null?void 0:I[w])==null?void 0:M.score)??0),1)])])}),128))])]),g("div",qT,[b(e).isMyTurn?(P(),N(re,{key:0},[g("div",YT,[m[13]||(m[13]=g("h2",{class:"font-display text-2xl font-bold text-coral"},"Your turn!",-1)),g("div",JT,[b(e).secondsLeft!==null?(P(),N("span",{key:0,class:He(["pill",b(e).secondsLeft<=10?"bg-coral text-white":"bg-surface-sink text-violet-700"])},[H(me,{name:"clock",size:14}),Z(" "+D(b(e).secondsLeft)+"s ",1)],2)):ke("",!0),g("span",QT,[H(me,{name:"star",size:14}),Z(" "+D(b(e).myWorth),1)])])]),b(e).pending?(P(),N("p",XT," Waiting on "+D((C=b(e).players[b(e).pending.answererUid])==null?void 0:C.name)+" to answer “"+D(b(e).pending.question)+"”… ",1)):(P(),N(re,{key:1},[g("div",ZT,[g("button",{type:"button",class:"rounded-2xl bg-sky p-3 text-left text-white shadow-[0_5px_0_theme(colors.sky.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.sky.deep)]",onClick:m[0]||(m[0]=w=>b(e).composing=!0)},[g("span",ex,[H(me,{name:"help",size:18})]),m[14]||(m[14]=g("p",{class:"mt-2 font-display text-base font-bold leading-tight"},"Ask question",-1)),m[15]||(m[15]=g("p",{class:"mt-0.5 text-xs leading-snug text-white/85"},"Costs 1 point",-1))]),g("button",{type:"button",class:"rounded-2xl bg-tangerine p-3 text-left text-white shadow-[0_5px_0_theme(colors.tangerine.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.tangerine.deep)]",onClick:m[1]||(m[1]=w=>b(e).guessing=!0)},[g("span",tx,[H(me,{name:"bulb",size:18})]),m[16]||(m[16]=g("p",{class:"mt-2 font-display text-base font-bold leading-tight"},"Make a guess",-1)),m[17]||(m[17]=g("p",{class:"mt-0.5 text-xs leading-snug text-white/85"},"Wrong costs 2",-1))])]),g("button",{type:"button",class:"mt-2.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-surface py-2.5 font-display text-sm font-bold text-violet-700 disabled:opacity-40",disabled:b(e).filmsLeft<=0,onClick:m[2]||(m[2]=w=>b(e).showFilm())},[H(me,{name:"film",size:17}),m[18]||(m[18]=Z(" Reveal one of my films · costs 3 ",-1))],8,nx),g("button",{type:"button",class:"mt-2 w-full rounded-2xl py-2 font-display text-sm font-bold text-ink-faint transition hover:text-coral",onClick:m[3]||(m[3]=w=>b(e).skipTurn())}," Stuck? Skip my turn — costs nothing "),g("p",sx," Round "+D(b(e).roundNo)+" of "+D(b(e).roundsTotal)+" · "+D(b(e).placesLeft)+" more can still finish ",1)],64))],64)):(P(),N(re,{key:1},[g("div",ix,[H(kt,{seed:b(e).activeUid??"x",size:42,ring:"turn"},null,8,["seed"]),g("div",rx,[g("h2",ox,D(l.value)+"'s turn ",1),g("p",ax,D(b(e).pending?"Question on the table":"Thinking…"),1)])]),g("div",lx,[m[19]||(m[19]=g("span",{class:"text-sm font-semibold text-ink-soft"},"They are holding",-1)),g("span",cx,D(((A=b(e).secretOf(b(e).activeUid))==null?void 0:A.actor)??"—"),1)]),b(e).isHost&&b(e).canSkip?(P(),N("button",{key:0,type:"button",class:"mt-2 w-full rounded-2xl bg-surface py-2 font-display text-sm font-bold text-ink-soft transition hover:text-coral",onClick:m[4]||(m[4]=w=>b(e).skipTurn())}," Move it along — skip "+D(l.value)+"'s turn ",1)):ke("",!0),g("p",ux,[Z(" Round "+D(b(e).roundNo)+" of "+D(b(e).roundsTotal)+" · "+D(b(e).placesLeft)+" more can still finish ",1),b(e).secondsLeft!==null?(P(),N("span",hx," · "+D(b(e).secondsLeft)+"s left",1)):ke("",!0)])],64))]),H($T,{class:"mt-3"}),b(e).myFilms.length?(P(),N("div",dx,[m[20]||(m[20]=g("h3",{class:"font-display text-sm font-bold uppercase tracking-wide text-ink-faint"}," Films you paid for ",-1)),g("div",fx,[(P(!0),N(re,null,Ye(b(e).myFilms,w=>(P(),N("span",{key:w,class:"rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-semibold text-white"},D(w),1))),128))])])):ke("",!0),g("div",{ref_key:"pane",ref:o,class:"card mt-3 flex-1 scroll-mt-4 p-4"},[b(e).tab==="history"?(P(),N(re,{key:0},[g("div",px,[g("h3",gx,[H(me,{name:"clock",size:20,class:"text-violet-600"}),m[21]||(m[21]=Z(" Question history ",-1))]),g("span",mx,D(b(e).history.length)+" entr"+D(b(e).history.length===1?"y":"ies"),1)]),u.value.length?(P(),N("ul",_x,[(P(!0),N(re,null,Ye(u.value,(w,O)=>(P(),N("li",{key:O,class:"flex items-start gap-3 py-2.5"},[H(kt,{seed:w.uid,size:36},null,8,["seed"]),g("div",yx,[g("p",vx,[Z(D(w.uid===b(e).me?"You":w.name)+" ",1),g("span",bx,"· "+D(h(w.at)),1)]),w.type==="ask"?(P(),N("p",wx,D(w.question),1)):w.type==="film"?(P(),N("p",Cx,[H(me,{name:"film",size:16,class:"text-violet-600"}),Z(" Revealed "+D(w.film),1)])):w.type==="guess"?(P(),N("p",Sx,[H(me,{name:"bulb",size:16,class:"text-tangerine"}),Z(" Guessed “"+D(w.guess)+"” ",1)])):(P(),N("p",Ex,[H(me,{name:"clock",size:16}),m[22]||(m[22]=Z(" Ran out of time ",-1))]))]),w.type==="ask"?(P(),N("span",{key:0,class:He(["shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white",w.answer==="yes"?"bg-grass":"bg-coral"])},[H(me,{name:w.answer==="yes"?"check":"close",size:13,stroke:3},null,8,["name"]),Z(" "+D(w.answer==="yes"?"YES":"NO"),1)],2)):w.type==="guess"?(P(),N("span",{key:1,class:He(["shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white",w.correct?"bg-grass":"bg-coral"])},[H(me,{name:w.correct?"check":"close",size:13,stroke:3},null,8,["name"]),Z(" "+D(w.correct?"GOT IT":"NOPE"),1)],2)):ke("",!0)]))),128))])):(P(),N("p",Ix," Nothing asked yet. The first question is the hardest. "))],64)):b(e).tab==="players"?(P(),N(re,{key:1},[g("h3",Tx,[H(me,{name:"users",size:20,class:"text-violet-600"}),m[23]||(m[23]=Z(" Players ",-1))]),g("ul",xx,[(P(!0),N(re,null,Ye(b(e).order,w=>{var O,W,G,K,X,I,M,j,ie,B,ge;return P(),N("li",{key:w,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"},[H(kt,{seed:w,size:40},null,8,["seed"]),g("div",kx,[g("p",Ax,D(w===b(e).me?"You":(O=b(e).players[w])==null?void 0:O.name),1),g("p",Rx,D(((G=(W=b(e).room.progress)==null?void 0:W[w])==null?void 0:G.turns)??0)+" turn"+D((((X=(K=b(e).room.progress)==null?void 0:K[w])==null?void 0:X.turns)??0)===1?"":"s")+" · "+D(((M=(I=b(e).room.progress)==null?void 0:I[w])==null?void 0:M.questions)??0)+" question"+D((((ie=(j=b(e).room.progress)==null?void 0:j[w])==null?void 0:ie.questions)??0)===1?"":"s"),1)]),w!==b(e).me?(P(),N("span",Px,D((B=b(e).secretOf(w))==null?void 0:B.actor),1)):(P(),N("span",Nx,[H(me,{name:"eye-off",size:15}),m[24]||(m[24]=Z(" hidden",-1))])),b(e).isHost&&w!==b(e).me?(P(),N("button",{key:2,type:"button",class:"grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white","aria-label":`Remove ${(ge=b(e).players[w])==null?void 0:ge.name}`,disabled:b(e).busy,onClick:Fe=>b(e).kick(w)},[H(me,{name:"close",size:15,stroke:2.6})],8,Mx)):ke("",!0)])}),128))])],64)):b(e).tab==="chat"?(P(),N(re,{key:2},[g("h3",Ox,[H(me,{name:"chat",size:20,class:"text-violet-600"}),m[25]||(m[25]=Z(" Chat ",-1))]),g("div",{ref_key:"chatBox",ref:r,class:"mt-3 max-h-[42vh] space-y-2 overflow-y-auto no-bar"},[(P(!0),N(re,null,Ye(b(e).chat,(w,O)=>(P(),N("div",{key:O,class:He(["flex items-end gap-2",w.uid===b(e).me?"flex-row-reverse":""])},[H(kt,{seed:w.uid,size:28},null,8,["seed"]),g("div",{class:He(["max-w-[72%] rounded-2xl px-3 py-2",w.uid===b(e).me?"rounded-br-md bg-violet-600 text-white":"rounded-bl-md bg-surface text-ink"])},[w.uid!==b(e).me?(P(),N("p",Dx,D(w.name),1)):ke("",!0),g("p",Lx,D(w.text),1)],2)],2))),128)),b(e).chat.length?ke("",!0):(P(),N("p",Fx," Nothing said yet. Talk amongst yourselves. "))],512),g("div",Ux,[Mr(g("input",{"onUpdate:modelValue":m[5]||(m[5]=w=>b(e).chatDraft=w),type:"text",maxlength:"200",placeholder:"Say something…",class:"h-11 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-sm font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:Lr(a,["enter"])},null,544),[[Dr,b(e).chatDraft]]),H(rt,{tone:"violet",size:"sm",disabled:!b(e).chatDraft.trim(),onClick:a},{default:Ke(()=>[...m[26]||(m[26]=[Z(" Send ",-1)])]),_:1},8,["disabled"])])],64)):(P(),N(re,{key:3},[g("h3",$x,[H(me,{name:"trophy",size:20,class:"text-sunny"}),m[27]||(m[27]=Z(" Leaderboard ",-1))]),g("ol",Bx,[(P(!0),N(re,null,Ye(b(e).standings,(w,O)=>(P(),N("li",{key:w.uid,class:He(["flex items-center gap-3 rounded-2xl px-3 py-2.5",O===0?"bg-sunny/25":"bg-surface"])},[g("span",Hx,D(O+1),1),H(kt,{seed:w.uid,size:36},null,8,["seed"]),g("span",Vx,D(w.uid===b(e).me?"You":w.name),1),w.solved?(P(),N("span",Wx,"SOLVED")):ke("",!0),g("span",jx,D(w.score),1)],2))),128))])],64))],512),H(Ti,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:Ke(()=>{var w;return[b(e).iAnswer?(P(),N("div",zx,[m[31]||(m[31]=g("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/25"},null,-1)),g("div",Kx,[H(kt,{seed:b(e).pending.askerUid,size:44},null,8,["seed"]),g("div",Gx,[g("p",qx,D(c.value)+" is asking about their identity ",1),g("p",Yx," “"+D(b(e).pending.question)+"” ",1)]),m[28]||(m[28]=g("span",{class:"shrink-0 rounded-lg bg-sunny px-2 py-1 text-center font-display text-xs font-bold leading-tight text-ink"},[Z(" YOU"),g("br"),Z("ANSWER ")],-1))]),g("div",Jx,[g("span",Qx,D(c.value)+" is ",1),g("span",Xx,D(((w=b(e).secretOf(b(e).pending.askerUid))==null?void 0:w.actor)??"—"),1)]),g("div",Zx,[H(rt,{tone:"grass",size:"lg",onClick:m[6]||(m[6]=O=>b(e).answer("yes"))},{default:Ke(()=>[H(me,{name:"check",size:22,stroke:3}),m[29]||(m[29]=Z(" Yes ",-1))]),_:1}),H(rt,{tone:"coral",size:"lg",onClick:m[7]||(m[7]=O=>b(e).answer("no"))},{default:Ke(()=>[H(me,{name:"close",size:22,stroke:3}),m[30]||(m[30]=Z(" No ",-1))]),_:1})]),g("button",{type:"button",class:"mt-3 w-full text-center text-sm font-semibold text-white/50 underline-offset-4 hover:underline",onClick:m[8]||(m[8]=O=>b(e).skipAnswer())}," Can't answer that yes or no — ask again ")])):ke("",!0)]}),_:1}),H(Ti,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:Ke(()=>{var w;return[b(e).composing?(P(),N("div",ek,[m[36]||(m[36]=g("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink"},null,-1)),m[37]||(m[37]=g("h3",{class:"font-display text-xl font-bold text-ink"},"Ask the room",-1)),g("p",tk,[m[32]||(m[32]=Z(" It has to be answerable with yes or no. ",-1)),g("strong",null,D((w=b(e).players[b(e).answererUid])==null?void 0:w.name),1),m[33]||(m[33]=Z(" will answer. ",-1))]),Mr(g("input",{"onUpdate:modelValue":m[9]||(m[9]=O=>n.value=O),type:"text",maxlength:"140",placeholder:"Am I still acting?",class:"mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:Lr(d,["enter"])},null,544),[[Dr,n.value]]),g("div",nk,[H(rt,{tone:"sky",size:"md",disabled:!n.value.trim(),onClick:d},{default:Ke(()=>[...m[34]||(m[34]=[Z(" Ask it ",-1)])]),_:1},8,["disabled"]),H(rt,{tone:"lilac",size:"md",onClick:m[10]||(m[10]=O=>b(e).composing=!1)},{default:Ke(()=>[...m[35]||(m[35]=[Z("Cancel",-1)])]),_:1})])])):ke("",!0)]}),_:1}),H(Ti,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:Ke(()=>[b(e).guessing?(P(),N("div",sk,[m[40]||(m[40]=g("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink"},null,-1)),m[41]||(m[41]=g("h3",{class:"font-display text-xl font-bold text-ink"},"Who are you?",-1)),g("p",ik," Right and you bank "+D(b(e).myWorth)+" points. Wrong costs 2 and the turn. ",1),Mr(g("input",{"onUpdate:modelValue":m[11]||(m[11]=w=>s.value=w),type:"text",maxlength:"60",placeholder:"Name the actor",class:"mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:Lr(v,["enter"])},null,544),[[Dr,s.value]]),g("div",rk,[H(rt,{tone:"tangerine",size:"md",disabled:!s.value.trim(),onClick:v},{default:Ke(()=>[...m[38]||(m[38]=[Z(" That's me ",-1)])]),_:1},8,["disabled"]),H(rt,{tone:"lilac",size:"md",onClick:m[12]||(m[12]=w=>b(e).guessing=!1)},{default:Ke(()=>[...m[39]||(m[39]=[Z("Cancel",-1)])]),_:1})])])):ke("",!0)]),_:1}),g("nav",ok,[g("div",ak,[(P(),N(re,null,Ye(i,w=>g("button",{key:w.id,type:"button",class:He(["flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 transition",b(e).tab===w.id?"bg-surface text-violet-700":"text-ink-faint"]),onClick:O=>b(e).openTab(w.id)},[g("span",ck,[H(me,{name:w.icon,size:21},null,8,["name"]),w.id==="chat"&&b(e).unreadChat?(P(),N("span",uk,D(b(e).unreadChat>9?"9+":b(e).unreadChat),1)):ke("",!0)]),g("span",hk,D(w.label),1)],10,lk)),64))])])])}}};var Wc={};(function t(e,n,s,i){var r=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),o=typeof Path2D=="function"&&typeof DOMMatrix=="function",a=function(){if(!e.OffscreenCanvas)return!1;try{var E=new OffscreenCanvas(1,1),y=E.getContext("2d");y.fillRect(0,0,1,1);var z=E.transferToImageBitmap();y.createPattern(z,"no-repeat")}catch{return!1}return!0}();function l(){}function c(E){var y=n.exports.Promise,z=y!==void 0?y:e.Promise;return typeof z=="function"?new z(E):(E(l,l),null)}var u=function(E,y){return{transform:function(z){if(E)return z;if(y.has(z))return y.get(z);var se=new OffscreenCanvas(z.width,z.height),ae=se.getContext("2d");return ae.drawImage(z,0,0),y.set(z,se),se},clear:function(){y.clear()}}}(a,new Map),h=function(){var E=Math.floor(16.666666666666668),y,z,se={},ae=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(y=function(ue){var le=Math.random();return se[le]=requestAnimationFrame(function Q(he){ae===he||ae+E-1<he?(ae=he,delete se[le],ue()):se[le]=requestAnimationFrame(Q)}),le},z=function(ue){se[ue]&&cancelAnimationFrame(se[ue])}):(y=function(ue){return setTimeout(ue,E)},z=function(ue){return clearTimeout(ue)}),{frame:y,cancel:z}}(),d=function(){var E,y,z={};function se(ae){function ue(le,Q){ae.postMessage({options:le||{},callback:Q})}ae.init=function(Q){var he=Q.transferControlToOffscreen();ae.postMessage({canvas:he},[he])},ae.fire=function(Q,he,we){if(y)return ue(Q,null),y;var Be=Math.random().toString(36).slice(2);return y=c(function(f){function p(S){S.data.callback===Be&&(delete z[Be],ae.removeEventListener("message",p),y=null,u.clear(),we(),f())}ae.addEventListener("message",p),ue(Q,Be),z[Be]=p.bind(null,{data:{callback:Be}})}),y},ae.reset=function(){ae.postMessage({reset:!0});for(var Q in z)z[Q](),delete z[Q]}}return function(){if(E)return E;if(!s&&r){var ae=["var CONFETTI, SIZE = {}, module = {};","("+t.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{E=new Worker(URL.createObjectURL(new Blob([ae])))}catch(ue){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",ue),null}se(E)}return E}}(),v={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function _(E,y){return y?y(E):E}function m(E){return E!=null}function C(E,y,z){return _(E&&m(E[y])?E[y]:v[y],z)}function A(E){return E<0?0:Math.floor(E)}function w(E,y){return Math.floor(Math.random()*(y-E))+E}function O(E){return parseInt(E,16)}function W(E){return E.map(G)}function G(E){var y=String(E).replace(/[^0-9a-f]/gi,"");return y.length<6&&(y=y[0]+y[0]+y[1]+y[1]+y[2]+y[2]),{r:O(y.substring(0,2)),g:O(y.substring(2,4)),b:O(y.substring(4,6))}}function K(E){var y=C(E,"origin",Object);return y.x=C(y,"x",Number),y.y=C(y,"y",Number),y}function X(E){E.width=document.documentElement.clientWidth,E.height=document.documentElement.clientHeight}function I(E){var y=E.getBoundingClientRect();E.width=y.width,E.height=y.height}function M(E){var y=document.createElement("canvas");return y.style.position="fixed",y.style.top="0px",y.style.left="0px",y.style.pointerEvents="none",y.style.zIndex=E,y}function j(E,y,z,se,ae,ue,le,Q,he){E.save(),E.translate(y,z),E.rotate(ue),E.scale(se,ae),E.arc(0,0,1,le,Q,he),E.restore()}function ie(E){var y=E.angle*(Math.PI/180),z=E.spread*(Math.PI/180);return{x:E.x,y:E.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:E.startVelocity*.5+Math.random()*E.startVelocity,angle2D:-y+(.5*z-Math.random()*z),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:E.color,shape:E.shape,tick:0,totalTicks:E.ticks,decay:E.decay,drift:E.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:E.gravity*3,ovalScalar:.6,scalar:E.scalar,flat:E.flat}}function B(E,y){y.x+=Math.cos(y.angle2D)*y.velocity+y.drift,y.y+=Math.sin(y.angle2D)*y.velocity+y.gravity,y.velocity*=y.decay,y.flat?(y.wobble=0,y.wobbleX=y.x+10*y.scalar,y.wobbleY=y.y+10*y.scalar,y.tiltSin=0,y.tiltCos=0,y.random=1):(y.wobble+=y.wobbleSpeed,y.wobbleX=y.x+10*y.scalar*Math.cos(y.wobble),y.wobbleY=y.y+10*y.scalar*Math.sin(y.wobble),y.tiltAngle+=.1,y.tiltSin=Math.sin(y.tiltAngle),y.tiltCos=Math.cos(y.tiltAngle),y.random=Math.random()+2);var z=y.tick++/y.totalTicks,se=y.x+y.random*y.tiltCos,ae=y.y+y.random*y.tiltSin,ue=y.wobbleX+y.random*y.tiltCos,le=y.wobbleY+y.random*y.tiltSin;if(E.fillStyle="rgba("+y.color.r+", "+y.color.g+", "+y.color.b+", "+(1-z)+")",E.beginPath(),o&&y.shape.type==="path"&&typeof y.shape.path=="string"&&Array.isArray(y.shape.matrix))E.fill(ce(y.shape.path,y.shape.matrix,y.x,y.y,Math.abs(ue-se)*.1,Math.abs(le-ae)*.1,Math.PI/10*y.wobble));else if(y.shape.type==="bitmap"){var Q=Math.PI/10*y.wobble,he=Math.abs(ue-se)*.1,we=Math.abs(le-ae)*.1,Be=y.shape.bitmap.width*y.scalar,f=y.shape.bitmap.height*y.scalar,p=new DOMMatrix([Math.cos(Q)*he,Math.sin(Q)*he,-Math.sin(Q)*we,Math.cos(Q)*we,y.x,y.y]);p.multiplySelf(new DOMMatrix(y.shape.matrix));var S=E.createPattern(u.transform(y.shape.bitmap),"no-repeat");S.setTransform(p),E.globalAlpha=1-z,E.fillStyle=S,E.fillRect(y.x-Be/2,y.y-f/2,Be,f),E.globalAlpha=1}else if(y.shape==="circle")E.ellipse?E.ellipse(y.x,y.y,Math.abs(ue-se)*y.ovalScalar,Math.abs(le-ae)*y.ovalScalar,Math.PI/10*y.wobble,0,2*Math.PI):j(E,y.x,y.y,Math.abs(ue-se)*y.ovalScalar,Math.abs(le-ae)*y.ovalScalar,Math.PI/10*y.wobble,0,2*Math.PI);else if(y.shape==="star")for(var T=Math.PI/2*3,x=4*y.scalar,R=8*y.scalar,L=y.x,F=y.y,U=5,k=Math.PI/U;U--;)L=y.x+Math.cos(T)*R,F=y.y+Math.sin(T)*R,E.lineTo(L,F),T+=k,L=y.x+Math.cos(T)*x,F=y.y+Math.sin(T)*x,E.lineTo(L,F),T+=k;else E.moveTo(Math.floor(y.x),Math.floor(y.y)),E.lineTo(Math.floor(y.wobbleX),Math.floor(ae)),E.lineTo(Math.floor(ue),Math.floor(le)),E.lineTo(Math.floor(se),Math.floor(y.wobbleY));return E.closePath(),E.fill(),y.tick<y.totalTicks}function ge(E,y,z,se,ae){var ue=y.slice(),le=E.getContext("2d"),Q,he,we=c(function(Be){function f(){Q=he=null,le.clearRect(0,0,se.width,se.height),u.clear(),ae(),Be()}function p(){s&&!(se.width===i.width&&se.height===i.height)&&(se.width=E.width=i.width,se.height=E.height=i.height),!se.width&&!se.height&&(z(E),se.width=E.width,se.height=E.height),le.clearRect(0,0,se.width,se.height),ue=ue.filter(function(S){return B(le,S)}),ue.length?Q=h.frame(p):f()}Q=h.frame(p),he=f});return{addFettis:function(Be){return ue=ue.concat(Be),we},canvas:E,promise:we,reset:function(){Q&&h.cancel(Q),he&&he()}}}function Fe(E,y){var z=!E,se=!!C(y||{},"resize"),ae=!1,ue=C(y,"disableForReducedMotion",Boolean),le=r&&!!C(y||{},"useWorker"),Q=le?d():null,he=z?X:I,we=E&&Q?!!E.__confetti_initialized:!1,Be=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,f;function p(T,x,R){for(var L=C(T,"particleCount",A),F=C(T,"angle",Number),U=C(T,"spread",Number),k=C(T,"startVelocity",Number),q=C(T,"decay",Number),V=C(T,"gravity",Number),Y=C(T,"drift",Number),te=C(T,"colors",W),_e=C(T,"ticks",Number),Ee=C(T,"shapes"),Ie=C(T,"scalar"),ze=!!C(T,"flat"),Ge=K(T),mt=L,_t=[],Nt=E.width*Ge.x,yr=E.height*Ge.y;mt--;)_t.push(ie({x:Nt,y:yr,angle:F,spread:U,startVelocity:k,color:te[mt%te.length],shape:Ee[w(0,Ee.length)],ticks:_e,decay:q,gravity:V,drift:Y,scalar:Ie,flat:ze}));return f?f.addFettis(_t):(f=ge(E,_t,he,x,R),f.promise)}function S(T){var x=ue||C(T,"disableForReducedMotion",Boolean),R=C(T,"zIndex",Number);if(x&&Be)return c(function(k){k()});z&&f?E=f.canvas:z&&!E&&(E=M(R),document.body.appendChild(E)),se&&!we&&he(E);var L={width:E.width,height:E.height};Q&&!we&&Q.init(E),we=!0,Q&&(E.__confetti_initialized=!0);function F(){if(Q){var k={getBoundingClientRect:function(){if(!z)return E.getBoundingClientRect()}};he(k),Q.postMessage({resize:{width:k.width,height:k.height}});return}L.width=L.height=null}function U(){f=null,se&&(ae=!1,e.removeEventListener("resize",F)),z&&E&&(document.body.contains(E)&&document.body.removeChild(E),E=null,we=!1)}return se&&!ae&&(ae=!0,e.addEventListener("resize",F,!1)),Q?Q.fire(T,L,U):p(T,L,U)}return S.reset=function(){Q&&Q.reset(),f&&f.reset()},S}var lt;function ve(){return lt||(lt=Fe(null,{useWorker:!0,resize:!0})),lt}function ce(E,y,z,se,ae,ue,le){var Q=new Path2D(E),he=new Path2D;he.addPath(Q,new DOMMatrix(y));var we=new Path2D;return we.addPath(he,new DOMMatrix([Math.cos(le)*ae,Math.sin(le)*ae,-Math.sin(le)*ue,Math.cos(le)*ue,z,se])),we}function Se(E){if(!o)throw new Error("path confetti are not supported in this browser");var y,z;typeof E=="string"?y=E:(y=E.path,z=E.matrix);var se=new Path2D(y),ae=document.createElement("canvas"),ue=ae.getContext("2d");if(!z){for(var le=1e3,Q=le,he=le,we=0,Be=0,f,p,S=0;S<le;S+=2)for(var T=0;T<le;T+=2)ue.isPointInPath(se,S,T,"nonzero")&&(Q=Math.min(Q,S),he=Math.min(he,T),we=Math.max(we,S),Be=Math.max(Be,T));f=we-Q,p=Be-he;var x=10,R=Math.min(x/f,x/p);z=[R,0,0,R,-Math.round(f/2+Q)*R,-Math.round(p/2+he)*R]}return{type:"path",path:y,matrix:z}}function rn(E){var y,z=1,se="#000000",ae='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof E=="string"?y=E:(y=E.text,z="scalar"in E?E.scalar:z,ae="fontFamily"in E?E.fontFamily:ae,se="color"in E?E.color:se);var ue=10*z,le=""+ue+"px "+ae,Q=new OffscreenCanvas(ue,ue),he=Q.getContext("2d");he.font=le;var we=he.measureText(y),Be=Math.ceil(we.actualBoundingBoxRight+we.actualBoundingBoxLeft),f=Math.ceil(we.actualBoundingBoxAscent+we.actualBoundingBoxDescent),p=2,S=we.actualBoundingBoxLeft+p,T=we.actualBoundingBoxAscent+p;Be+=p+p,f+=p+p,Q=new OffscreenCanvas(Be,f),he=Q.getContext("2d"),he.font=le,he.fillStyle=se,he.fillText(y,S,T);var x=1/z;return{type:"bitmap",bitmap:Q.transferToImageBitmap(),matrix:[x,0,0,x,-Be*x/2,-f*x/2]}}n.exports=function(){return ve().apply(this,arguments)},n.exports.reset=function(){ve().reset()},n.exports.create=Fe,n.exports.shapeFromPath=Se,n.exports.shapeFromText=rn})(function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}}(),Wc,!1);const fk=Wc.exports;Wc.exports.create;const pk={class:"flex flex-1 flex-col pt-2"},gk={key:0,class:"mt-1 text-center text-sm font-semibold text-white/75"},mk={class:"card mt-5 p-4"},_k={class:"space-y-2.5"},yk={class:"min-w-0 flex-1"},vk={class:"truncate font-display text-lg font-bold text-ink"},bk={class:"text-xs font-semibold text-ink-faint"},wk={class:"font-display text-3xl font-bold text-violet-700"},Ck={key:1,class:"card mt-4 p-4"},Sk={class:"mt-3 space-y-2"},Ek={class:"flex-1 truncate font-display text-sm font-semibold text-ink"},Ik={class:"rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},Tk={class:"mt-auto pb-4 pt-6 safe-b"},xk={__name:"GameOverView",setup(t){const e=Is(),n=Le(()=>e.podium[0]??null),s=Le(()=>e.order.filter(r=>{var o,a;return!((a=(o=e.room.progress)==null?void 0:o[r])!=null&&a.solved)}).map(r=>{var o,a;return{uid:r,name:((o=e.players[r])==null?void 0:o.name)??"",actor:(a=e.secretOf(r))==null?void 0:a.actor}})),i=["text-sunny","text-ink-faint","text-tangerine"];return Ho(()=>{var o;if((o=window.matchMedia)!=null&&o.call(window,"(prefers-reduced-motion: reduce)").matches)return;const r=a=>fk({particleCount:80,spread:75,origin:{x:a,y:.4},colors:["#FFC93C","#2BC24A","#FF4D8D","#4A7DFF","#FFFFFF"],disableForReducedMotion:!0});r(.2),setTimeout(()=>r(.8),180)}),(r,o)=>(P(),N("div",pk,[o[5]||(o[5]=g("h1",{class:"text-center font-display text-4xl font-bold text-white drop-shadow-[0_3px_0_rgba(74,43,166,0.5)]"}," That's the game! ",-1)),n.value?(P(),N("p",gk,D(n.value.uid===b(e).me?"You":n.value.name)+" took it with "+D(n.value.score)+" points. ",1)):ke("",!0),g("div",mk,[g("ol",_k,[(P(!0),N(re,null,Ye(b(e).podium,(a,l)=>(P(),N("li",{key:a.uid,class:He(["flex items-center gap-3 rounded-3xl px-3 py-3 animate-pop-in",l===0?"bg-sunny/30":"bg-surface"]),style:nr({animationDelay:`${l*90}ms`})},[H(me,{name:"medal",size:30,class:He(i[l]??"text-ink-faint")},null,8,["class"]),H(kt,{seed:a.uid,size:46,ring:"done"},null,8,["seed"]),g("div",yk,[g("p",vk,D(a.uid===b(e).me?"You":a.name),1),g("p",bk,D(a.turns)+" turn"+D(a.turns===1?"":"s")+" · "+D(a.questions)+" question"+D(a.questions===1?"":"s"),1)]),g("span",wk,D(a.score),1)],6))),128))])]),s.value.length?(P(),N("div",Ck,[o[2]||(o[2]=g("h2",{class:"font-display text-base font-bold text-ink"},"And you were…",-1)),g("ul",Sk,[(P(!0),N(re,null,Ye(s.value,a=>(P(),N("li",{key:a.uid,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"},[H(kt,{seed:a.uid,size:36},null,8,["seed"]),g("span",Ek,D(a.uid===b(e).me?"You":a.name),1),g("span",Ik,D(a.actor??"—"),1)]))),128))])])):ke("",!0),g("div",Tk,[H(rt,{tone:"grass",size:"lg",block:"",onClick:o[0]||(o[0]=a=>b(e).host())},{default:Ke(()=>[...o[3]||(o[3]=[Z("Open a new room",-1)])]),_:1}),H(rt,{tone:"lilac",size:"md",block:"",class:"mt-2.5",onClick:o[1]||(o[1]=a=>b(e).leave())},{default:Ke(()=>[...o[4]||(o[4]=[Z(" Back to the start ",-1)])]),_:1})])]))}},kk={class:"mx-auto flex min-h-[100svh] w-full max-w-[30rem] flex-col px-4"},Ak={class:"flex items-center justify-between gap-2 py-3"},Rk={key:1,class:"pill bg-white/20 text-white"},Pk={key:2,class:"flex min-w-0 flex-1 items-center justify-center gap-2"},Nk={class:"pill bg-white/20 text-white"},Mk={class:"tracking-widest text-sunny"},Ok={class:"pill bg-white/20 text-white"},Dk=["aria-pressed","aria-label"],Lk={key:0,class:"mb-2 rounded-xl bg-black/20 px-3 py-1.5 text-center text-[0.7rem] font-semibold text-white/70"},Fk={class:"flex flex-1 flex-col"},Uk={key:0,class:"fixed inset-x-4 bottom-24 z-50 mx-auto max-w-[26rem] rounded-2xl bg-coral px-4 py-3 text-center font-display text-sm font-bold text-white shadow-float",role:"status"},$k={__name:"App",setup(t){const e=Is(),n={home:Zh,howto:rT,lobby:xT,game:dk,over:xk},s=Le(()=>n[e.phase]??Zh),i=Le(()=>["lobby","game","over"].includes(e.phase));return Ho(()=>e.init()),Hl(()=>e.teardown()),(r,o)=>(P(),N(re,null,[o[5]||(o[5]=g("div",{class:"sky-bg","aria-hidden":"true"},null,-1)),o[6]||(o[6]=g("div",{class:"sky-dots","aria-hidden":"true"},null,-1)),g("div",kk,[g("header",Ak,[i.value?(P(),N("button",{key:0,type:"button",class:"grid h-10 w-10 place-items-center glass text-lg","aria-label":"Leave the room",onClick:o[0]||(o[0]=a=>b(e).leave())},[H(me,{name:"exit",size:20})])):(P(),N("span",Rk,[H(me,{name:"globe",size:16}),o[2]||(o[2]=Z(" Online · 3–8 players ",-1))])),i.value?(P(),N("div",Pk,[g("span",Nk,[o[3]||(o[3]=Z(" Room ",-1)),g("strong",Mk,D(b(e).code),1)]),g("span",Ok,[o[4]||(o[4]=g("span",{class:"h-2 w-2 rounded-full bg-grass"},null,-1)),Z(" "+D(b(e).order.length),1)])])):ke("",!0),g("button",{type:"button",class:"grid h-10 w-10 place-items-center glass text-base","aria-pressed":b(e).muted,"aria-label":b(e).muted?"Unmute":"Mute",onClick:o[1]||(o[1]=a=>b(e).setMute(!b(e).muted))},[H(me,{name:b(e).muted?"volume-x":"volume",size:19},null,8,["name"])],8,Dk)]),i.value&&b(e).demo?(P(),N("p",Lk," Demo mode — the other players are bots on this device ")):ke("",!0),g("main",Fk,[H(Ti,{mode:"out-in","enter-active-class":"transition duration-250 ease-out","enter-from-class":"opacity-0 translate-y-3","leave-active-class":"transition duration-150 ease-in","leave-to-class":"opacity-0 -translate-y-2"},{default:Ke(()=>[(P(),Bi(Gm(s.value),{key:b(e).phase}))]),_:1})]),H(Ti,{"enter-active-class":"transition duration-200","enter-from-class":"opacity-0 translate-y-2","leave-active-class":"transition duration-200","leave-to-class":"opacity-0"},{default:Ke(()=>[b(e).error?(P(),N("p",Uk,D(b(e).error),1)):ke("",!0)]),_:1})])],64))}};gy($k).use(yy()).mount("#app");
