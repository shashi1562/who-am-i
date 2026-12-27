(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Il(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Pe={},is=[],Xt=()=>{},Jh=()=>!1,So=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Eo=t=>t.startsWith("onUpdate:"),Ye=Object.assign,Tl=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},Rg=Object.prototype.hasOwnProperty,ve=(t,e)=>Rg.call(t,e),J=Array.isArray,Mn=t=>Js(t)==="[object Map]",$r=t=>Js(t)==="[object Set]",Wc=t=>Js(t)==="[object Date]",re=t=>typeof t=="function",$e=t=>typeof t=="string",Et=t=>typeof t=="symbol",Te=t=>t!==null&&typeof t=="object",Qh=t=>(Te(t)||re(t))&&re(t.then)&&re(t.catch),Xh=Object.prototype.toString,Js=t=>Xh.call(t),Pg=t=>Js(t).slice(8,-1),Zh=t=>Js(t)==="[object Object]",Io=t=>$e(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,mi=Il(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Ng=1e4,To=t=>{let e=Object.create(null),n=0;return s=>{const i=e[s];return i!==void 0?i:(++n>Ng&&(e=Object.create(null),n=1),e[s]=t(s))}},Mg=/-\w/g,ft=To(t=>t.replace(Mg,e=>e.slice(1).toUpperCase())),Og=/\B([A-Z])/g,Kn=To(t=>t.replace(Og,"-$1").toLowerCase()),xo=To(t=>t.charAt(0).toUpperCase()+t.slice(1)),aa=To(t=>t?`on${xo(t)}`:""),Jt=(t,e)=>!Object.is(t,e),Pr=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},ed=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},xl=t=>{const e=parseFloat(t);return isNaN(e)?t:e},Dg=t=>{const e=$e(t)?Number(t):NaN;return isNaN(e)?t:e};let Vc;const ko=()=>Vc||(Vc=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function tr(t){if(J(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],i=$e(s)?$g(s):tr(s);if(i)for(const r in i)e[r]=i[r]}return e}else if($e(t)||Te(t))return t}const Lg=/;(?![^(]*\))/g,Fg=/:([^]+)/,Ug=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function $g(t){const e={};return t.replace(Ug,n=>n.startsWith("/*")?"":n).split(Lg).forEach(n=>{if(n){const s=n.split(Fg);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function Ke(t){let e="";if($e(t))e=t;else if(J(t))for(let n=0;n<t.length;n++){const s=Ke(t[n]);s&&(e+=s+" ")}else if(Te(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Bg="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Hg=Il(Bg);function td(t){return!!t||t===""}function Wg(t,e,n){if(t.length!==e.length)return!1;let s=!0;for(let i=0;s&&i<t.length;i++)s=Ao(t[i],e[i],n);return s}function jc(t,e,n){if(t.size!==e.size)return!1;const s=Array.from(e),i=new Uint8Array(s.length);for(const r of t){let o=-1;for(let a=0;a<s.length;a++)if(!i[a]&&Ao(r,s[a],n)){o=a;break}if(o<0)return!1;i[o]=1}return!0}function Vg(t,e,n){let s=Mn(t),i=Mn(e);if(s||i||(s=$r(t),i=$r(e),s||i))return s&&i?jc(t,e,n):!1;const r=Object.keys(t).length,o=Object.keys(e).length;if(r!==o)return!1;for(const a in t){const l=ve(t,a),c=ve(e,a);if(l&&!c||!l&&c||!Ao(t[a],e[a],n))return!1}return Kc(t)===Kc(e)}function zc(t,e,n,s){n||(n=[new Map,new Map]);const[i,r]=n;if(i.has(t)||r.has(e))return i.get(t)===e&&r.get(e)===t;i.set(t,e),r.set(e,t);const o=s(t,e,n);return i.delete(t),r.delete(e),o}function Ao(t,e,n){if(t===e)return!0;let s=Wc(t),i=Wc(e);return s||i?s&&i?t.getTime()===e.getTime():!1:(s=Et(t),i=Et(e),s||i?t===e:(s=J(t),i=J(e),s||i?s&&i?zc(t,e,n,Wg):!1:(s=Te(t),i=Te(e),s||i?!s||!i?!1:zc(t,e,n,Vg):String(t)===String(e))))}function Kc(t){return Object.getPrototypeOf(t)===null&&t[Symbol.toPrimitive]==null&&typeof t.toString!="function"&&typeof t.valueOf!="function"?Js(t):String(t)}const nd=t=>!!(t&&t.__v_isRef===!0),L=t=>$e(t)?t:t==null?"":J(t)||Te(t)&&(t.toString===Xh||!re(t.toString))?nd(t)?L(t.value):JSON.stringify(t,sd,2):String(t),sd=(t,e)=>nd(e)?sd(t,e.value):Mn(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,i],r)=>(n[la(s,r)+" =>"]=i,n),{})}:$r(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>la(n))}:Et(e)?la(e):Te(e)&&!J(e)&&!Zh(e)?String(e):e,la=(t,e="")=>{var n;return Et(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let qe;class kl{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&qe&&(qe.active?(this.parent=qe,this.index=(qe.scopes||(qe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const i=this.scopes.slice();for(e=0,n=i.length;e<n;e++)i[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=qe;try{return qe=this,e()}finally{qe=n}}}on(){++this._on===1&&(this.prevScope=qe,qe=this)}off(){if(this._on>0&&--this._on===0){if(qe===this)qe=this.prevScope;else{let e=qe;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const i=this.scopes.slice();for(n=0,s=i.length;n<s;n++)i[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function id(t){return new kl(t)}function Al(){return qe}function rd(t,e=!1){qe&&(qe.active?qe.cleanups.push(t):t())}let Me;const ca=new WeakSet;class od{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,qe&&(qe.active?qe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,ca.has(this)&&(ca.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||ld(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Gc(this),cd(this);const e=Me,n=Ut;Me=this,Ut=!0;try{return this.fn()}finally{ud(this),Me=e,Ut=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Nl(e);this.deps=this.depsTail=void 0,Gc(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?ca.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Ua(this)&&this.run()}get dirty(){return Ua(this)}}let ad=0,_i,yi;function ld(t,e=!1){if(t.flags|=8,e){t.next=yi,yi=t;return}t.next=_i,_i=t}function Rl(){ad++}function Pl(){if(--ad>0)return;if(yi){let e=yi;for(yi=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;_i;){let e=_i;for(_i=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function cd(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function ud(t){let e,n=t.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),Nl(s),jg(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}t.deps=e,t.depsTail=n}function Ua(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(hd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function hd(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Mi)||(t.globalVersion=Mi,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!Ua(t))))return;t.flags|=2;const e=t.dep,n=Me,s=Ut;Me=t,Ut=!0;try{cd(t);const i=t.fn(t._value);(e.version===0||Jt(i,t._value))&&(t.flags|=128,t._value=i,e.version++)}catch(i){throw e.version++,i}finally{Me=n,Ut=s,ud(t),t.flags&=-3}}function Nl(t,e=!1){const{dep:n,prevSub:s,nextSub:i}=t;if(s&&(s.nextSub=i,t.prevSub=void 0),i&&(i.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Nl(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function jg(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Ut=!0;const dd=[];function en(){dd.push(Ut),Ut=!1}function tn(){const t=dd.pop();Ut=t===void 0?!0:t}function Gc(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Me;Me=void 0;try{e()}finally{Me=n}}}let Mi=0;class zg{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Ml{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Me||!Ut||Me===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Me)n=this.activeLink=new zg(Me,this),Me.deps?(n.prevDep=Me.depsTail,Me.depsTail.nextDep=n,Me.depsTail=n):Me.deps=Me.depsTail=n,fd(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Me.depsTail,n.nextDep=void 0,Me.depsTail.nextDep=n,Me.depsTail=n,Me.deps===n&&(Me.deps=s)}return n}trigger(e){this.version++,Mi++,this.notify(e)}notify(e){Rl();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Pl()}}}function fd(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)fd(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Br=new WeakMap,as=Symbol(""),$a=Symbol(""),$s=Symbol("");function nt(t,e,n){if(Ut&&Me){let s=Br.get(t);s||Br.set(t,s=new Map);let i=s.get(n);i||(s.set(n,i=new Ml),i.map=s,i.key=n),i.track()}}function dn(t,e,n,s,i,r){const o=Br.get(t);if(!o){Mi++;return}const a=l=>{l&&l.trigger()};if(Rl(),e==="clear")o.forEach(a);else{const l=J(t),c=l&&Io(n);if(l&&n==="length"){const u=Number(s);o.forEach((h,d)=>{(d==="length"||d===$s||!Et(d)&&d>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get($s)),e){case"add":l?c&&a(o.get("length")):(a(o.get(as)),Mn(t)&&a(o.get($a)));break;case"delete":l||(a(o.get(as)),Mn(t)&&a(o.get($a)));break;case"set":Mn(t)&&a(o.get(as));break}}Pl()}function Kg(t,e){const n=Br.get(t);return n&&n.get(e)}function Es(t){const e=_e(t);return e===t||(nt(e,"iterate",$s),bt(t))?e:Wt(t)?$t(t)?e.map(n=>$n(It(n))):e.map($n):e.map(It)}function Ro(t){return nt(t=_e(t),"iterate",$s),t}const Gg=t=>$n(It(t));function hn(t){return Wt(t)?$t(t)?Gg:$n:It}const qg={__proto__:null,[Symbol.iterator](){return ua(this,Symbol.iterator,hn(this))},concat(...t){return Es(this).concat(...t.map(e=>J(e)?Es(e):e))},entries(){const t=hn(this);return ua(this,"entries",e=>(e[1]=t(e[1]),e))},every(t,e){return on(this,"every",t,e,void 0,arguments)},filter(t,e){return on(this,"filter",t,e,n=>n.map(hn(this)),arguments)},find(t,e){return on(this,"find",t,e,n=>hn(this)(n),arguments)},findIndex(t,e){return on(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return on(this,"findLast",t,e,n=>hn(this)(n),arguments)},findLastIndex(t,e){return on(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return on(this,"forEach",t,e,void 0,arguments)},includes(...t){return ha(this,"includes",t)},indexOf(...t){return ha(this,"indexOf",t)},join(t){return Es(this).join(t)},lastIndexOf(...t){return ha(this,"lastIndexOf",t)},map(t,e){return on(this,"map",t,e,void 0,arguments)},pop(){return ri(this,"pop")},push(...t){return ri(this,"push",t)},reduce(t,...e){return Yc(this,"reduce",t,e)},reduceRight(t,...e){return Yc(this,"reduceRight",t,e)},shift(){return ri(this,"shift")},some(t,e){return on(this,"some",t,e,void 0,arguments)},splice(...t){return ri(this,"splice",t)},toReversed(){return Es(this).toReversed()},toSorted(t){return Es(this).toSorted(t)},toSpliced(...t){return Es(this).toSpliced(...t)},unshift(...t){return ri(this,"unshift",t)},values(){return ua(this,"values",hn(this))}};function ua(t,e,n){const s=Ro(t),i=s[e],r=i.call(s);if(s!==t&&!bt(t)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>qc(r.next(),n),i!==pd[e]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>qc(r._next(),n)}return r}function qc(t,e){return t.done||(t.value=e(t.value)),t}const pd=Array.prototype;function on(t,e,n,s,i,r){const o=Ro(t),a=o!==t&&!bt(t),l=o[e];if(l!==pd[e]){const h=l.apply(t,r);return a?It(h):h}let c=n;if(o!==t)if(a){const h=hn(t);c=function(d,y){return n.call(this,h(d),y,t)}}else n.length>2&&(c=function(h,d){return n.call(this,h,d,t)});const u=l.call(o,c,s);return a&&i?i(u):u}function Yc(t,e,n,s){const i=Ro(t),r=i!==t&&!bt(t);let o=n,a=!1;if(i!==t)if(r){const c=hn(t);a=s.length===0,o=function(u,h,d){return a&&(a=!1,u=c(u)),n.call(this,u,c(h),d,t)}}else n.length>3&&(o=function(c,u,h){return n.call(this,c,u,h,t)});const l=i[e](o,...s);return a?hn(t)(l):l}function ha(t,e,n){const s=_e(t);nt(s,"iterate",$s);const i=s[e](...n);return(i===-1||i===!1)&&No(n[0])?(n[0]=_e(n[0]),s[e](...n)):i}function ri(t,e,n=[]){en(),Rl();const s=_e(t)[e].apply(t,n);return Pl(),tn(),s}const Yg=Il("__proto__,__v_isRef,__isVue"),gd=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(Et));function Jg(t){Et(t)||(t=String(t));const e=_e(this);return nt(e,"has",t),e.hasOwnProperty(t)}class md{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const i=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return r;if(n==="__v_raw")return s===(i?r?om:bd:r?vd:yd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=J(e);if(!i){let l;if(o&&(l=qg[n]))return l;if(n==="hasOwnProperty")return Jg}const a=Reflect.get(e,n,Ve(e)?e:s);if((Et(n)?gd.has(n):Yg(n))||(i||nt(e,"get",n),r))return a;if(Ve(a)){const l=o&&Io(n)?a:a.value;return i&&Te(l)?Ha(l):l}return Te(a)?i?Ha(a):Po(a):a}}class _d extends md{constructor(e=!1){super(!1,e)}set(e,n,s,i){let r=e[n];const o=J(e)&&Io(n);if(!this._isShallow){const c=Wt(r);if(!bt(s)&&!Wt(s)&&(r=_e(r),s=_e(s)),!o&&Ve(r)&&!Ve(s))return c||(r.value=s),!0}const a=o?Number(n)<e.length:ve(e,n),l=Reflect.set(e,n,s,Ve(e)?e:i);return e===_e(i)&&l&&(a?Jt(s,r)&&dn(e,"set",n,s):dn(e,"add",n,s)),l}deleteProperty(e,n){const s=ve(e,n);e[n];const i=Reflect.deleteProperty(e,n);return i&&s&&dn(e,"delete",n,void 0),i}has(e,n){const s=Reflect.has(e,n);return(!Et(n)||!gd.has(n))&&nt(e,"has",n),s}ownKeys(e){return nt(e,"iterate",J(e)?"length":as),Reflect.ownKeys(e)}}class Qg extends md{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Xg=new _d,Zg=new Qg,em=new _d(!0);const Ba=t=>t,yr=t=>Reflect.getPrototypeOf(t);function tm(t,e,n){return function(...s){const i=this.__v_raw,r=_e(i),o=Mn(r),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=i[t](...s),u=n?Ba:e?$n:It;return!e&&nt(r,"iterate",l?$a:as),Ye(Object.create(c),{next(){const{value:h,done:d}=c.next();return d?{value:h,done:d}:{value:a?[u(h[0]),u(h[1])]:u(h),done:d}}})}}function vr(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function nm(t,e){const n={get(i){const r=this.__v_raw,o=_e(r),a=_e(i);t||(Jt(i,a)&&nt(o,"get",i),nt(o,"get",a));const{has:l}=yr(o),c=e?Ba:t?$n:It;if(l.call(o,i))return c(r.get(i));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(i)},get size(){const i=this.__v_raw;return!t&&nt(_e(i),"iterate",as),i.size},has(i){const r=this.__v_raw,o=_e(r),a=_e(i);return t||(Jt(i,a)&&nt(o,"has",i),nt(o,"has",a)),i===a?r.has(i):r.has(i)||r.has(a)},forEach(i,r){const o=this,a=o.__v_raw,l=_e(a),c=e?Ba:t?$n:It;return!t&&nt(l,"iterate",as),a.forEach((u,h)=>i.call(r,c(u),c(h),o))}};return Ye(n,t?{add:vr("add"),set:vr("set"),delete:vr("delete"),clear:vr("clear")}:{add(i){const r=_e(this),o=yr(r),a=_e(i),l=!e&&!bt(i)&&!Wt(i)?a:i;return o.has.call(r,l)||Jt(i,l)&&o.has.call(r,i)||Jt(a,l)&&o.has.call(r,a)||(r.add(l),dn(r,"add",l,l)),this},set(i,r){!e&&!bt(r)&&!Wt(r)&&(r=_e(r));const o=_e(this),{has:a,get:l}=yr(o);let c=a.call(o,i);c||(i=_e(i),c=a.call(o,i));const u=l.call(o,i);return o.set(i,r),c?Jt(r,u)&&dn(o,"set",i,r):dn(o,"add",i,r),this},delete(i){const r=_e(this),{has:o,get:a}=yr(r);let l=o.call(r,i);l||(i=_e(i),l=o.call(r,i)),a&&a.call(r,i);const c=r.delete(i);return l&&dn(r,"delete",i,void 0),c},clear(){const i=_e(this),r=i.size!==0,o=i.clear();return r&&dn(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=tm(i,t,e)}),n}function Ol(t,e){const n=nm(t,e);return(s,i,r)=>i==="__v_isReactive"?!t:i==="__v_isReadonly"?t:i==="__v_isShallow"?e:i==="__v_raw"?s:Reflect.get(ve(n,i)&&i in s?n:s,i,r)}const sm={get:Ol(!1,!1)},im={get:Ol(!1,!0)},rm={get:Ol(!0,!1)};const yd=new WeakMap,vd=new WeakMap,bd=new WeakMap,om=new WeakMap;function am(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Po(t){return Wt(t)?t:Dl(t,!1,Xg,sm,yd)}function lm(t){return Dl(t,!1,em,im,vd)}function Ha(t){return Dl(t,!0,Zg,rm,bd)}function Dl(t,e,n,s,i){if(!Te(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const r=i.get(t);if(r)return r;const o=am(Pg(t));if(o===0)return t;const a=new Proxy(t,o===2?s:n);return i.set(t,a),a}function $t(t){return Wt(t)?$t(t.__v_raw):!!(t&&t.__v_isReactive)}function Wt(t){return!!(t&&t.__v_isReadonly)}function bt(t){return!!(t&&t.__v_isShallow)}function No(t){return t?!!t.__v_raw:!1}function _e(t){const e=t&&t.__v_raw;return e?_e(e):t}function Ll(t){return!ve(t,"__v_skip")&&Object.isExtensible(t)&&ed(t,"__v_skip",!0),t}const It=t=>Te(t)?Po(t):t,$n=t=>Te(t)?Ha(t):t;function Ve(t){return t?t.__v_isRef===!0:!1}function Oi(t){return cm(t,!1)}function cm(t,e){return Ve(t)?t:new um(t,e)}class um{constructor(e,n){this.dep=new Ml,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:_e(e),this._value=n?e:It(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||bt(e)||Wt(e);e=s?e:_e(e),Jt(e,n)&&(this._rawValue=e,this._value=s?e:It(e),this.dep.trigger())}}function w(t){return Ve(t)?t.value:t}const hm={get:(t,e,n)=>e==="__v_raw"?t:w(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const i=t[e];return Ve(i)&&!Ve(n)?(i.value=n,!0):Reflect.set(t,e,n,s)}};function wd(t){return $t(t)?t:new Proxy(t,hm)}function dm(t){const e=J(t)?new Array(t.length):{};for(const n in t)e[n]=pm(t,n);return e}class fm{constructor(e,n,s){this._object=e,this._defaultValue=s,this.__v_isRef=!0,this._value=void 0,this._key=Et(n)?n:String(n),this._raw=_e(e);let i=!0,r=e;if(!J(e)||Et(this._key)||!Io(this._key))do i=!No(r)||bt(r);while(i&&(r=r.__v_raw));this._shallow=i}get value(){let e=this._object[this._key];return this._shallow&&(e=w(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&Ve(this._raw[this._key])){const n=this._object[this._key];if(Ve(n)){n.value=e;return}}this._object[this._key]=e}get dep(){return Kg(this._raw,this._key)}}function pm(t,e,n){return new fm(t,e,n)}class gm{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Ml(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Mi-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Me!==this)return ld(this,!0),!0}get value(){const e=this.dep.track();return hd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function mm(t,e,n=!1){let s,i;return re(t)?s=t:(s=t.get,i=t.set),new gm(s,i,n)}const br={},Hr=new WeakMap;let Zn;function _m(t,e=!1,n=Zn){if(n){let s=Hr.get(n);s||Hr.set(n,s=[]),s.push(t)}}function ym(t,e,n=Pe){const{immediate:s,deep:i,once:r,scheduler:o,augmentJob:a,call:l,onStop:c}=n,u=A=>i?A:bt(A)||i===!1||i===0?Kt(A,1):Kt(A);let h,d,y,v,_=!1,b=!1;if(Ve(t)?(d=()=>t.value,_=bt(t)):$t(t)?(d=()=>u(t),_=!0):J(t)?(b=!0,_=t.some(A=>$t(A)||bt(A)),d=()=>t.map(A=>{if(Ve(A))return A.value;if($t(A))return u(A);if(re(A))return l?l(A,2):A()})):re(t)?e?d=l?()=>l(t,2):t:d=()=>{if(y){en();try{y()}finally{tn()}}const A=Zn;Zn=h;try{return l?l(t,3,[v]):t(v)}finally{Zn=A}}:d=Xt,e&&i){const A=d,j=i===!0?1/0:i;d=()=>Kt(A(),b?j+1:j)}const k=Al(),U=()=>{h.stop(),k&&k.active&&Tl(k.effects,h)};let W=!1;if(r&&e){const A=e;e=(...j)=>{W=!0;try{return A(...j)}finally{U()}}}let z=b?new Array(t.length).fill(br):br;const G=A=>{if(!(W||!(h.flags&1)||!h.dirty&&!A))if(e){const j=h.run();if(A||i||_||(b?j.some((N,H)=>Jt(N,z[H])):Jt(j,z))){const N=Zn;en();try{y&&y(),Zn=h;const H=[j,z===br?void 0:b&&z[0]===br?[]:z,v];z=j,l?l(e,3,H):e(...H)}finally{Zn=N,tn()}}}else h.run()};return a&&a(G),h=new od(d),h.scheduler=o?()=>o(G,!1):G,v=A=>_m(A,!1,h),y=h.onStop=()=>{const A=Hr.get(h);if(A){if(l)l(A,4);else for(const j of A)j();Hr.delete(h)}},c&&(h.onStop=()=>{y(),c()}),e?s?G(!0):z=h.run():o?o(G.bind(null,!0),!0):h.run(),U.pause=h.pause.bind(h),U.resume=h.resume.bind(h),U.stop=U,U}function Kt(t,e=1/0,n){if(e<=0||!Te(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,Ve(t))Kt(t.value,e,n);else if(J(t))if($t(t)&&!Wt(t)&&!bt(t)){const s=_e(t);nt(s,"iterate",$s);for(let i=0;i<s.length;i++){const r=s[i];Kt(Ve(r)?r:It(r),e,n)}}else for(let s=0;s<t.length;s++)Kt(t[s],e,n);else if($r(t)||Mn(t))t.forEach(s=>{Kt(s,e,n)});else if(Zh(t)){for(const i in t)Kt(t[i],e,n);const s=_e(t);for(const i of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,i)&&Kt(t[i],e,n)}return t}/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function nr(t,e,n,s){try{return s?t(...s):t()}catch(i){Mo(i,e,n)}}function Rt(t,e,n,s){if(re(t)){const i=nr(t,e,n,s);return i&&Qh(i)&&i.catch(r=>{Mo(r,e,n,void 0,!0)}),i}if(J(t)){const i=[];for(let r=0;r<t.length;r++)i.push(Rt(t[r],e,n,s));return i}}function Mo(t,e,n,s=!0,i=!1){const r=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Pe;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!i||l.scope.active)){for(let d=0;d<h.length;d++)if(h[d](t,c,u)===!1)return}l=l.parent}if(o){en(),nr(o,null,10,[t,c,u]),tn();return}}vm(t,n,r,s,a)}function vm(t,e,n,s=!0,i=!1){if(i)throw t;console.error(t)}const ut=[];let Nt=-1;const Gt=[];let xn=null,Rs=0;const Cd=Promise.resolve();let Wr=null;function Sd(t){const e=Wr||Cd;return t?e.then(this?t.bind(this):t):e}function bm(t){let e=Nt+1,n=ut.length;for(;e<n;){const s=e+n>>>1,i=ut[s],r=Di(i);r<t||r===t&&i.flags&2?e=s+1:n=s}return e}function Oo(t){if(!(t.flags&1)){const e=Di(t),n=ut[ut.length-1];!n||!(t.flags&2)&&e>=Di(n)?ut.push(t):ut.splice(bm(e),0,t),t.flags|=1,Ed()}}function Ed(){Wr||(Wr=Cd.then(xd))}function wm(t){if(!J(t))xn&&t.id===-1?xn.splice(Rs+1,0,t):t.flags&1||(Gt.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)Gt.push(t[e]);Ed()}function Id(t,e,n,s=Nt+1){for(;s<ut.length;s++){const i=ut[s];if(i&&i.flags&2){if(t&&i.id!==t.uid||e!==void 0&&!(i.id>=e))continue;ut.splice(s,1),s=t?s-1:Nt,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Td(t,e,n=0){if(Gt.length){let s=Gt,i=0;if(e){s=[];for(let o=0;o<Gt.length;o++){const a=Gt[o];(a.i!==void 0?!a.i||a.i.uid<n:e.has(a))?Gt[i++]=a:s.push(a)}}const r=[...new Set(s)].sort((o,a)=>Di(o)-Di(a));if(Gt.length=i,xn){for(let o=0;o<r.length;o++)xn.push(r[o]);return}for(xn=r,Rs=0;Rs<xn.length;Rs++){const o=xn[Rs];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}xn=null,Rs=0}}let da=!1;function Cm(t,e){if(da){t();return}const n=e===void 0?void 0:new Set(Gt);t(),da=!0;try{Id(void 0,e),Td(void 0,n,e)}finally{da=!1}}const Di=t=>t.id==null?t.flags&2?-1:1/0:t.id;function xd(t){try{for(Nt=0;Nt<ut.length;Nt++){const e=ut[Nt];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),nr(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Nt<ut.length;Nt++){const e=ut[Nt];e&&(e.flags&=-2)}Nt=-1,ut.length=0,Td(),Wr=null,(ut.length||Gt.length)&&xd()}}let st=null,kd=null;function Vr(t){const e=st;return st=t,kd=t&&t.type.__scopeId||null,e}function ze(t,e=st,n){if(!e||t._n)return t;const s=(...i)=>{s._d&&Gr(-1);const r=Vr(e),o=yn.length;let a;try{a=t(...i)}finally{for(let l=yn.length;l>o;l--)Bl();Vr(r),s._d&&Gr(1)}return a};return s._n=!0,s._c=!0,s._d=!0,s}function Wa(t,e){if(st===null)return t;const n=Bo(st),s=t.dirs||(t.dirs=[]);for(let i=0;i<e.length;i++){const r=e[i];let o=r[0];const a=r[1],l=r[2],c=r[3]===void 0?Pe:r[3];o&&(re(o)&&(o={mounted:o,updated:o}),o.deep&&Kt(a),s.push({dir:o,instance:n,value:a,oldValue:void 0,arg:l,modifiers:c}))}return t}function qn(t,e,n,s){let i=t;if(s==="beforeMount")t._mount=t;else if(s==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=t,t._mount=a)}else if(s==="mounted"){const a=t._latest;t._mount=t._latest=void 0,a&&(i=a,a._mount=void 0)}const r=i.dirs,o=e&&e.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:s==="mounted"&&l.oldValue!==void 0&&(l=Ye({},l,{oldValue:void 0}));let c=l.dir[s];c&&(en(),Rt(c,n,8,[t.el,l,i,e]),tn())}}function Sm(t,e){if(ot){let n=ot.provides;const s=ot.parent&&ot.parent.provides;s===n&&(n=ot.provides=Object.create(s)),n[t]=e}}function vi(t,e,n=!1){const s=Hl();if(s||cs){let i=cs?cs._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(i&&t in i)return i[t];if(arguments.length>1)return n&&re(e)?e.call(s&&s.proxy):e}}function Em(){return!!(Hl()||cs)}const Im=Symbol.for("v-scx"),Tm=()=>vi(Im);function Nr(t,e,n){return Ad(t,e,n)}function Ad(t,e,n=Pe){const{immediate:s,deep:i,flush:r,once:o}=n,a=Ye({},n),l=e&&s||!e&&r!=="post";let c;if(Hi){if(r==="sync"){const v=Tm();c=v.__watcherHandles||(v.__watcherHandles=[])}else if(!l){const v=()=>{};return v.stop=Xt,v.resume=Xt,v.pause=Xt,v}}let u=ot,h;if(u&&Al()!==u.scope)if(u.scope.active){const v=u.scope.run(()=>new kl);v.run(()=>rd(()=>Promise.resolve().then(()=>{u=null,h&&(h.i=null)}))),a.onStop=()=>v.stop()}else u=null;a.call=(v,_,b)=>Rt(v,u,_,b);let d=!1;r==="post"?a.scheduler=v=>{v.i=u,ct(v,u&&u.suspense)}:r!=="sync"&&(d=!0,a.scheduler=(v,_)=>{_?v():Oo(v)}),a.augmentJob=v=>{h=v,e&&(v.flags|=4),d&&(v.flags|=2,u&&(v.id=u.uid,v.i=u))};const y=ym(t,e,a);return Hi&&(c?c.push(y):l&&y()),y}function xm(t,e,n){const s=this.proxy,i=$e(t)?t.includes(".")?Rd(s,t):()=>s[t]:t.bind(s,s);let r;re(e)?r=e:(r=e.handler,n=e);const o=sr(this),a=Ad(i,r.bind(s),n);return o(),a}function Rd(t,e){const n=e.split(".");return()=>{let s=t;for(let i=0;i<n.length&&s;i++)s=s[n[i]];return s}}const km=Symbol("_vte"),Do=t=>t.__isTeleport,Ct=Symbol("_leaveCb"),oi=Symbol("_enterCb");function Am(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Fo(()=>{t.isMounted=!0}),Fl(()=>{t.isUnmounting=!0}),t}const xt=[Function,Array],Pd={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:xt,onEnter:xt,onAfterEnter:xt,onEnterCancelled:xt,onBeforeLeave:xt,onLeave:xt,onAfterLeave:xt,onLeaveCancelled:xt,onBeforeAppear:xt,onAppear:xt,onAfterAppear:xt,onAppearCancelled:xt},Rm={name:"BaseTransition",props:Pd,setup(t,{slots:e}){const n=Hl(),s=Am();return()=>{const i=e.default&&Od(e.default(),!0),r=i&&i.length?Nd(i):n.subTree?De():void 0;if(!r)return;const o=_e(t),{mode:a}=o;if(s.isLeaving)return fa(r);const l=jr(r);if(!l)return fa(r);const c=Va(l,o,s,n);l.type!==it&&ls(l,c);let u=n.subTree&&jr(n.subTree);if(u&&u.type!==it&&!ns(u,l)&&Li(n.subTree)){let h=Va(u,o,s,n);if(ls(u,h),a==="out-in"&&l.type!==it)return s.isLeaving=!0,h.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const d=()=>{n.job.flags&8||n.update()};d.i=n,Oo(d)}else n.update();delete h.afterLeave,u=void 0},fa(r);a==="in-out"&&l.type!==it?h.delayLeave=(d,y,v)=>{const _=Md(s,u);_[String(u.key)]=u,d[Ct]=()=>{y(),d[Ct]=void 0,delete c.delayedLeave,delete h.delayLeave,u=void 0},c.delayedLeave=()=>{v(),delete c.delayedLeave,delete h.delayLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function Nd(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==it){e=n;break}}return e}const Pm=Rm;function Md(t,e){const{leavingVNodes:n}=t;let s=n.get(e.type);return s||(s=Object.create(null),n.set(e.type,s)),s}function Va(t,e,n,s){const{appear:i,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:h,onLeave:d,onAfterLeave:y,onLeaveCancelled:v,onBeforeAppear:_,onAppear:b,onAfterAppear:k,onAppearCancelled:U}=e,W=String(t.key),z=Md(n,t),G=(N,H)=>{N&&Rt(N,s,9,H)},A=(N,H)=>{const se=H[1];G(N,H),J(N)?N.every(pe=>pe.length<=1)&&se():N.length<=1&&se()},j={mode:r,persisted:o,beforeEnter(N){let H=a;if(!n.isMounted)if(i)H=_||a;else return;N[Ct]&&N[Ct](!0);const se=z[W];if(se&&ns(t,se)){let pe=se.el[Ct];if(!pe){const B=Li(se);pe=B&&B.el[Ct]}pe&&pe()}G(H,[N])},enter(N){if(N[Ct]){j.delayedLeave&&j.delayedLeave();return}let H=l,se=c,pe=u;if(!n.isMounted)if(i)H=b||l,se=k||c,pe=U||u;else return;let B=!1;N[oi]=Fe=>{B||(B=!0,Fe?G(pe,[N]):G(se,[N]),j.delayedLeave&&j.delayedLeave(),N[oi]=void 0)};const ye=N[oi].bind(null,!1);H?A(H,[N,ye]):ye()},leave(N,H){const se=String(t.key);if(N[oi]&&N[oi](!0),n.isUnmounting)return H();G(h,[N]);let pe=!1;N[Ct]=ye=>{pe||(pe=!0,H(),ye?G(v,[N]):G(y,[N]),N[Ct]=void 0,z[se]===t&&delete z[se])};const B=N[Ct].bind(null,!1);z[se]=t,d?A(d,[N,B]):B()},clone(N){const H=Va(N,e,n,s);return H.afterLeave=()=>{j.afterLeave&&j.afterLeave()},H.delayLeave=(se,pe,B)=>{j.delayLeave?j.delayLeave(se,pe,B):B()},H.delayedLeave=()=>{j.delayedLeave&&j.delayedLeave()},H}};return j}function fa(t){if(Lo(t))return t=Bn(t),t.children=null,t}function jr(t){if(!Lo(t))return Do(t.type)&&t.children?Nd(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&re(n.default))return n.default()}}function ls(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;ls(Do(n.type)&&jr(n)||n,e)}else if(t.shapeFlag&128){const n=t.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&ls(s,e.clone(s))}else t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)}else if(t.transition=e,t.type===ie&&J(t.children)){const n=Vd(t.children,!1);n&&ls(n,e)}}function Od(t,e=!1,n){let s=[],i=0;for(let r=0;r<t.length;r++){let o=t[r];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:r);o.type===ie?(o.patchFlag&128&&i++,s=s.concat(Od(o.children,e,a))):(e||o.type!==it)&&s.push(a!=null?Bn(o,{key:a}):o)}if(i>1)for(let r=0;r<s.length;r++)s[r].patchFlag=-2;return s}function Li(t){if(t.component)return Li(t.component.subTree);if(t.type===ie){const e=J(t.children)&&Vd(t.children,!1);return e?Li(e):void 0}if(t.type!==it)return t}function Dd(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function Jc(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const zr=new WeakMap;function bi(t,e,n,s,i=!1){if(J(t)){t.forEach((_,b)=>bi(_,e&&(J(e)?e[b]:e),n,s,i));return}if(Ms(s)&&!i){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&bi(t,e,n,s.component.subTree);return}const r=s.shapeFlag&4?Bo(s.component):s.el,o=i?null:r,{i:a,r:l}=t,c=e&&e.r,u=a.refs===Pe?a.refs={}:a.refs,h=a.setupState,d=_e(h),y=h===Pe?Jh:_=>Jc(u,_)?!1:ve(d,_),v=(_,b)=>!(b&&Jc(u,b));if(c!=null&&c!==l){if(Qc(e),$e(c))u[c]=null,y(c)&&(h[c]=null);else if(Ve(c)){const _=e;v(c,_.k)&&(c.value=null),_.k&&(u[_.k]=null)}}if(re(l))nr(l,a,12,[o,u]);else{const _=$e(l),b=Ve(l);if(_||b){const k=()=>{if(t.f){const U=_?y(l)?h[l]:u[l]:v()||!t.k?l.value:u[t.k];if(i)J(U)&&Tl(U,r);else if(J(U))U.includes(r)||U.push(r);else if(_)u[l]=[r],y(l)&&(h[l]=u[l]);else{const W=[r];v(l,t.k)&&(l.value=W),t.k&&(u[t.k]=W)}}else _?(u[l]=o,y(l)&&(h[l]=o)):b&&(v(l,t.k)&&(l.value=o),t.k&&(u[t.k]=o))};if(o){const U=()=>{k(),zr.delete(t)};U.id=-1,zr.set(t,U),ct(U,n)}else Qc(t),k()}}}function Qc(t){const e=zr.get(t);e&&(e.flags|=8,zr.delete(t))}ko().requestIdleCallback;ko().cancelIdleCallback;const Ms=t=>!!t.type.__asyncLoader,Lo=t=>t.type.__isKeepAlive;function Nm(t,e){Ld(t,"a",e)}function Mm(t,e){Ld(t,"da",e)}function Ld(t,e,n=ot){const s=t.__wdc||(t.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return t()});if(Fi(e,s,n),n){let i=n.parent;for(;i&&i.parent;)Lo(i.parent.vnode)&&Om(s,e,n,i),i=i.parent}}function Om(t,e,n,s){const i=Fi(e,t,s,!0),r=Fi("um",()=>Tl(s[e],i),n);r.flags=16}function Fi(t,e,n=ot,s=!1){if(n){const i=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{en();const a=sr(n),l=Rt(e,n,t,o);return a(),tn(),l});return s?i.unshift(r):i.push(r),r}}const wn=t=>(e,n=ot)=>{(!Hi||t==="sp")&&Fi(t,(...s)=>e(...s),n)},Dm=wn("bm"),Fo=wn("m"),Lm=wn("bu"),Fm=wn("u"),Fl=wn("bum"),Um=wn("um"),$m=wn("sp"),Bm=wn("rtg"),Hm=wn("rtc");function Wm(t,e=ot){Fi("ec",t,e)}const Vm="components",Fd=Symbol.for("v-ndc");function jm(t){return $e(t)?zm(Vm,t,!1)||t:t||Fd}function zm(t,e,n=!0,s=!1){const i=st||ot;if(i){const r=i.type;{const a=P_(r,!1);if(a&&(a===e||a===ft(e)||a===xo(ft(e))))return r}const o=Xc(i[t]||r[t],e)||Xc(i.appContext[t],e);return!o&&s?r:o}}function Xc(t,e){return t&&(t[e]||t[ft(e)]||t[xo(ft(e))])}function Je(t,e,n,s){let i;const r=n,o=J(t);if(o||$e(t)){const a=o&&$t(t);let l=!1,c=!1;a&&(l=!bt(t),c=Wt(t),t=Ro(t)),i=new Array(t.length);for(let u=0,h=t.length;u<h;u++)i[u]=e(l?c?$n(It(t[u])):It(t[u]):t[u],u,void 0,r)}else if(typeof t=="number")if(!Number.isInteger(t)||t<0)i=[];else{i=new Array(t);for(let a=0;a<t;a++)i[a]=e(a+1,a,void 0,r)}else if(Te(t))if(t[Symbol.iterator])i=Array.from(t,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(t);i=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];i[l]=e(t[u],u,l,r)}}else i=[];return i}function Km(t,e,n,s,i,r){if(n==null&&(n={}),st.ce||st.parent&&Ms(st.parent)&&st.parent.ce){const c=n,u=Object.keys(c).length>0;return R(),$i(ie,null,[$("slot",c,s)],u?-2:64)}let o=t[e];o&&o._c&&(o._d=!1);const a=yn.length;R();let l;try{const c=o&&Ud(o(n)),u=n.key||r||c&&c.key;l=$i(ie,{key:(u&&!Et(u)?u:`_${e}`)+(!c&&s?"_fb":"")},c||(s?s():[]),c&&t._===1?64:-2)}catch(c){for(let u=yn.length;u>a;u--)Bl();throw c}finally{o&&o._c&&(o._d=!0)}return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function Ud(t){return t.some(e=>Bs(e)?!(e.type===it||e.type===ie&&!Ud(e.children)):!0)?t:null}const ja=t=>t?of(t)?Bo(t):ja(t.parent):null,wi=Ye(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>ja(t.parent),$root:t=>ja(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Bd(t),$forceUpdate:t=>t.f||(t.f=()=>{Oo(t.update)}),$nextTick:t=>t.n||(t.n=Sd.bind(t.proxy)),$watch:t=>xm.bind(t)}),pa=(t,e)=>t!==Pe&&!t.__isScriptSetup&&ve(t,e),Gm={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:i,props:r,accessCache:o,type:a,appContext:l}=t;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return s[e];case 2:return i[e];case 4:return n[e];case 3:return r[e]}else{if(pa(s,e))return o[e]=1,s[e];if(i!==Pe&&ve(i,e))return o[e]=2,i[e];if(ve(r,e))return o[e]=3,r[e];if(n!==Pe&&ve(n,e))return o[e]=4,n[e];za&&(o[e]=0)}}const c=wi[e];let u,h;if(c)return e==="$attrs"&&nt(t.attrs,"get",""),c(t);if((u=a.__cssModules)&&(u=u[e]))return u;if(n!==Pe&&ve(n,e))return o[e]=4,n[e];if(h=l.config.globalProperties,ve(h,e))return h[e]},set({_:t},e,n){const{data:s,setupState:i,ctx:r}=t;return pa(i,e)?(i[e]=n,!0):s!==Pe&&ve(s,e)?(s[e]=n,!0):ve(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:i,props:r,type:o}},a){let l;return!!(n[a]||t!==Pe&&a[0]!=="$"&&ve(t,a)||pa(e,a)||ve(r,a)||ve(s,a)||ve(wi,a)||ve(i.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:ve(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function Zc(t){return J(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let za=!0;function qm(t){const e=Bd(t),n=t.proxy,s=t.ctx;za=!1,e.beforeCreate&&eu(e.beforeCreate,t,"bc");const{data:i,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:d,beforeUpdate:y,updated:v,activated:_,deactivated:b,beforeDestroy:k,beforeUnmount:U,destroyed:W,unmounted:z,render:G,renderTracked:A,renderTriggered:j,errorCaptured:N,serverPrefetch:H,expose:se,inheritAttrs:pe,components:B,directives:ye,filters:Fe}=e;if(c&&Ym(c,s,null),o)for(const he in o){const ke=o[he];re(ke)&&(s[he]=ke.bind(n))}if(i){const he=i.call(n,n);Te(he)&&(t.data=Po(he))}if(za=!0,r)for(const he in r){const ke=r[he],rn=re(ke)?ke.bind(n,n):re(ke.get)?ke.get.bind(n,n):Xt,S=!re(ke)&&re(ke.set)?ke.set.bind(n):Xt,m=Le({get:rn,set:S});Object.defineProperty(s,he,{enumerable:!0,configurable:!0,get:()=>m.value,set:K=>m.value=K})}if(a)for(const he in a)$d(a[he],s,n,he);if(l){const he=re(l)?l.call(n):l;Reflect.ownKeys(he).forEach(ke=>{Sm(ke,he[ke])})}u&&eu(u,t,"c");function be(he,ke){J(ke)?ke.forEach(rn=>he(rn.bind(n))):ke&&he(ke.bind(n))}if(be(Dm,h),be(Fo,d),be(Lm,y),be(Fm,v),be(Nm,_),be(Mm,b),be(Wm,N),be(Hm,A),be(Bm,j),be(Fl,U),be(Um,z),be($m,H),J(se))if(se.length){const he=t.exposed||(t.exposed={});se.forEach(ke=>{Object.defineProperty(he,ke,{get:()=>n[ke],set:rn=>n[ke]=rn,enumerable:!0})})}else t.exposed||(t.exposed={});G&&t.render===Xt&&(t.render=G),pe!=null&&(t.inheritAttrs=pe),B&&(t.components=B),ye&&(t.directives=ye),H&&Dd(t)}function Ym(t,e,n=Xt){J(t)&&(t=Ka(t));for(const s in t){const i=t[s];let r;Te(i)?"default"in i?r=vi(i.from||s,i.default,!0):r=vi(i.from||s):r=vi(i),Ve(r)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[s]=r}}function eu(t,e,n){Rt(J(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function $d(t,e,n,s){let i=s.includes(".")?Rd(n,s):()=>n[s];if($e(t)){const r=e[t];re(r)&&Nr(i,r)}else if(re(t))Nr(i,t.bind(n));else if(Te(t))if(J(t))t.forEach(r=>$d(r,e,n,s));else{const r=re(t.handler)?t.handler.bind(n):e[t.handler];re(r)&&Nr(i,r,t)}}function Bd(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:i,optionsCache:r,config:{optionMergeStrategies:o}}=t.appContext,a=r.get(e);let l;return a?l=a:!i.length&&!n&&!s?l=e:(l={},i.length&&i.forEach(c=>Kr(l,c,o,!0)),Kr(l,e,o)),Te(e)&&r.set(e,l),l}function Kr(t,e,n,s=!1){const{mixins:i,extends:r}=e;r&&Kr(t,r,n,!0),i&&i.forEach(o=>Kr(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const a=Jm[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const Jm={data:tu,props:nu,emits:nu,methods:pi,computed:pi,beforeCreate:lt,created:lt,beforeMount:lt,mounted:lt,beforeUpdate:lt,updated:lt,beforeDestroy:lt,beforeUnmount:lt,destroyed:lt,unmounted:lt,activated:lt,deactivated:lt,errorCaptured:lt,serverPrefetch:lt,components:pi,directives:pi,watch:Xm,provide:tu,inject:Qm};function tu(t,e){return e?t?function(){return Ye(re(t)?t.call(this,this):t,re(e)?e.call(this,this):e)}:e:t}function Qm(t,e){return pi(Ka(t),Ka(e))}function Ka(t){if(J(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function lt(t,e){return t?[...new Set([].concat(t,e))]:e}function pi(t,e){return t?Ye(Object.create(null),t,e):e}function nu(t,e){return t?J(t)&&J(e)?[...new Set([...t,...e])]:Ye(Object.create(null),Zc(t),Zc(e??{})):e}function Xm(t,e){if(!t)return e;if(!e)return t;const n=Ye(Object.create(null),t);for(const s in e)n[s]=lt(t[s],e[s]);return n}function Hd(){return{app:null,config:{isNativeTag:Jh,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Zm=0;function e_(t,e){return function(s,i=null){re(s)||(s=Ye({},s)),i!=null&&!Te(i)&&(i=null);const r=Hd(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:Zm++,_component:s,_props:i,_container:null,_context:r,_instance:null,version:O_,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&re(u.install)?(o.add(u),u.install(c,...h)):re(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,d){if(!l){const y=c._ceVNode||$(s,i);return y.appContext=r,d===!0?d="svg":d===!1&&(d=void 0),t(y,u,d),l=!0,c._container=u,u.__vue_app__=c,Bo(y.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Rt(a,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=cs;cs=c;try{return u()}finally{cs=h}}};return c}}let cs=null;const t_=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${ft(e)}Modifiers`]||t[`${Kn(e)}Modifiers`];function n_(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||Pe;let i=n;const r=e.startsWith("update:"),o=r&&t_(s,e.slice(7));o&&(o.trim&&(i=n.map(u=>$e(u)?u.trim():u)),o.number&&(i=i.map(xl)));let a,l=s[a=aa(e)]||s[a=aa(ft(e))];!l&&r&&(l=s[a=aa(Kn(e))]),l&&Rt(l,t,6,i);const c=s[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,Rt(c,t,6,i)}}const s_=new WeakMap;function Wd(t,e,n=!1){const s=n?s_:e.emitsCache,i=s.get(t);if(i!==void 0)return i;const r=t.emits;let o={},a=!1;if(!re(t)){const l=c=>{const u=Wd(c,e,!0);u&&(a=!0,Ye(o,u))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!r&&!a?(Te(t)&&s.set(t,null),null):(J(r)?r.forEach(l=>o[l]=null):Ye(o,r),Te(t)&&s.set(t,o),o)}function Uo(t,e){return!t||!So(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),ve(t,e[0].toLowerCase()+e.slice(1))||ve(t,Kn(e))||ve(t,e))}function su(t){const{type:e,vnode:n,proxy:s,withProxy:i,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:d,setupState:y,ctx:v,inheritAttrs:_}=t,b=Vr(t);let k,U;try{if(n.shapeFlag&4){const z=i||s,G=z;k=qt(c.call(G,z,u,h,y,d,v)),U=a}else{const z=e;k=qt(z.length>1?z(h,{attrs:a,slots:o,emit:l}):z(h,null)),U=e.props?a:i_(a)}}catch(z){yn.length=0,Mo(z,t,1),k=$(it)}let W=k;if(U&&_!==!1){const z=Object.keys(U),{shapeFlag:G}=W;z.length&&G&7&&(r&&z.some(Eo)&&(U=r_(U,r)),W=Bn(W,U,!1,!0))}if(n.dirs&&(W=Bn(W,null,!1,!0),W.dirs=W.dirs?W.dirs.concat(n.dirs):n.dirs),n.transition){const z=Do(W.type)&&jr(W)||W;ls(z,n.transition)}return k=W,Vr(b),k}function Vd(t,e=!0){let n;for(let s=0;s<t.length;s++){const i=t[s];if(Bs(i)){if(i.type!==it||i.children==="v-if"){if(n)return;n=i}}else return}return n}const i_=t=>{let e;for(const n in t)(n==="class"||n==="style"||So(n))&&((e||(e={}))[n]=t[n]);return e},r_=(t,e)=>{const n={};for(const s in t)(!Eo(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function o_(t,e,n){const{props:s,children:i,component:r}=t,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?iu(s,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const d=u[h];if(jd(o,s,d)&&!Uo(c,d))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:s===o?!1:s?o?iu(s,o,c):!0:!!o;return!1}function iu(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let i=0;i<s.length;i++){const r=s[i];if(!ve(t,r)||jd(e,t,r)&&!Uo(n,r))return!0}return!1}function jd(t,e,n){const s=t[n],i=e[n];return n==="style"&&Te(s)&&Te(i)?!Ao(s,i):s!==i}function a_({vnode:t,parent:e,suspense:n},s){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.suspense.vnode.el=i.el=s,t=i),i===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const zd={},Kd=()=>Object.create(zd),Gd=t=>Object.getPrototypeOf(t)===zd;function l_(t,e,n,s=!1){const i={},r=Kd();t.propsDefaults=Object.create(null),qd(t,e,i,r);for(const o in t.propsOptions[0])o in i||(i[o]=void 0);n?t.props=s?i:lm(i):t.type.props?t.props=i:t.props=r,t.attrs=r}function c_(t,e,n,s){const{props:i,attrs:r,vnode:{patchFlag:o}}=t,a=_e(i),[l]=t.propsOptions;let c=!1;if((s||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let h=0;h<u.length;h++){let d=u[h];if(Uo(t.emitsOptions,d))continue;const y=e[d];if(l)if(ve(r,d))y!==r[d]&&(r[d]=y,c=!0);else{const v=ft(d);i[v]=Ga(l,a,v,y,t,!1)}else y!==r[d]&&(r[d]=y,c=!0)}}}else{qd(t,e,i,r)&&(c=!0);let u;for(const h in a)(!e||!ve(e,h)&&((u=Kn(h))===h||!ve(e,u)))&&(l?n&&(n[h]!==void 0||n[u]!==void 0)&&(i[h]=Ga(l,a,h,void 0,t,!0)):delete i[h]);if(r!==a)for(const h in r)(!e||!ve(e,h))&&(delete r[h],c=!0)}c&&dn(t.attrs,"set","")}function qd(t,e,n,s){const[i,r]=t.propsOptions;let o=!1,a;if(e)for(let l in e){if(mi(l))continue;const c=e[l];let u;i&&ve(i,u=ft(l))?!r||!r.includes(u)?n[u]=c:(a||(a={}))[u]=c:Uo(t.emitsOptions,l)||(!(l in s)||c!==s[l])&&(s[l]=c,o=!0)}if(r){const l=_e(n),c=a||Pe;for(let u=0;u<r.length;u++){const h=r[u];n[h]=Ga(i,l,h,c[h],t,!ve(c,h))}}return o}function Ga(t,e,n,s,i,r){const o=t[n];if(o!=null){const a=ve(o,"default");if(a&&s===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&re(l)){const{propsDefaults:c}=i;if(n in c)s=c[n];else{const u=sr(i);s=c[n]=l.call(null,e),u()}}else s=l;i.ce&&i.ce._setProp(n,s)}o[0]&&(r&&!a?s=!1:o[1]&&(s===""||s===Kn(n))&&(s=!0))}return s}const u_=new WeakMap;function Yd(t,e,n=!1){const s=n?u_:e.propsCache,i=s.get(t);if(i)return i;const r=t.props,o={},a=[];let l=!1;if(!re(t)){const u=h=>{l=!0;const[d,y]=Yd(h,e,!0);Ye(o,d),y&&a.push(...y)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!r&&!l)return Te(t)&&s.set(t,is),is;if(J(r))for(let u=0;u<r.length;u++){const h=ft(r[u]);ru(h)&&(o[h]=Pe)}else if(r)for(const u in r){const h=ft(u);if(ru(h)){const d=r[u],y=o[h]=J(d)||re(d)?{type:d}:Ye({},d),v=y.type;let _=!1,b=!0;if(J(v))for(let k=0;k<v.length;++k){const U=v[k],W=re(U)&&U.name;if(W==="Boolean"){_=!0;break}else W==="String"&&(b=!1)}else _=re(v)&&v.name==="Boolean";y[0]=_,y[1]=b,(_||ve(y,"default"))&&a.push(h)}}const c=[o,a];return Te(t)&&s.set(t,c),c}function ru(t){return t[0]!=="$"&&!mi(t)}const Ul=t=>t==="_"||t==="_ctx"||t==="$stable",$l=t=>J(t)?t.map(qt):[qt(t)],h_=(t,e,n)=>{if(e._n)return e;const s=ze((...i)=>$l(e(...i)),n);return s._c=!1,s},Jd=(t,e,n)=>{const s=t._ctx;for(const i in t){if(Ul(i))continue;const r=t[i];if(re(r))e[i]=h_(i,r,s);else if(r!=null){const o=$l(r);e[i]=()=>o}}},Qd=(t,e)=>{const n=$l(e);t.slots.default=()=>n},Xd=(t,e,n)=>{for(const s in e)(n||!Ul(s))&&(t[s]=e[s])},d_=(t,e,n)=>{const s=t.slots=Kd();if(t.vnode.shapeFlag&32){const i=e._;i?(Xd(s,e,n),n&&ed(s,"_",i,!0)):Jd(e,s)}else e&&Qd(t,e)},f_=(t,e,n)=>{const{vnode:s,slots:i}=t;let r=!0,o=Pe;if(s.shapeFlag&32){const a=e._;a?n&&a===1?r=!1:Xd(i,e,n):(r=!e.$stable,Jd(e,i)),o=e}else e&&(Qd(t,e),o={default:1});if(r)for(const a in i)!Ul(a)&&o[a]==null&&delete i[a]},ct=v_;function p_(t){return g_(t)}function g_(t,e){const n=ko();n.__VUE__=!0;const{insert:s,remove:i,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:d,setScopeId:y=Xt,insertStaticContent:v}=t,_=(f,p,C,E=null,I=null,x=null,M=void 0,O=null,D=!!p.dynamicChildren)=>{if(f===p)return;f&&!ns(f,p)&&(E=Q(f),K(f,I,x,!0),f=null),p.patchFlag===-2&&(D=!1,p.dynamicChildren=null),p.dynamicChildren&&f&&f.dynamicChildren&&f.dynamicChildren.hasOnce&&(p.dynamicChildren===is&&(p.dynamicChildren=[]),p.dynamicChildren.hasOnce=!0);const{type:T,ref:q,shapeFlag:V}=p;switch(T){case $o:b(f,p,C,E);break;case it:k(f,p,C,E);break;case Si:f==null&&U(p,C,E,M);break;case ie:B(f,p,C,E,I,x,M,O,D);break;default:V&1?G(f,p,C,E,I,x,M,O,D):V&6?ye(f,p,C,E,I,x,M,O,D):(V&64||V&128)&&T.process(f,p,C,E,I,x,M,O,D,we)}q!=null&&I?bi(q,f&&f.ref,x,p||f,!p):q==null&&f&&f.ref!=null&&bi(f.ref,null,x,f,!0)},b=(f,p,C,E)=>{if(f==null)s(p.el=a(p.children),C,E);else{const I=p.el=f.el;p.children!==f.children&&c(I,p.children)}},k=(f,p,C,E)=>{f==null?s(p.el=l(p.children||""),C,E):p.el=f.el},U=(f,p,C,E)=>{[f.el,f.anchor]=v(f.children,p,C,E,f.el,f.anchor)},W=({el:f,anchor:p},C,E)=>{let I;for(;f&&f!==p;)I=d(f),s(f,C,E),f=I;s(p,C,E)},z=({el:f,anchor:p})=>{let C;for(;f&&f!==p;)C=d(f),i(f),f=C;i(p)},G=(f,p,C,E,I,x,M,O,D)=>{if(p.type==="svg"?M="svg":p.type==="math"&&(M="mathml"),f==null)A(p,C,E,I,x,M,O,D);else{const T=f.el&&f.el._isVueCE?f.el:null;try{T&&T._beginPatch(),H(f,p,I,x,M,O,D)}finally{T&&T._endPatch()}}},A=(f,p,C,E,I,x,M,O)=>{let D,T;const{props:q,shapeFlag:V,transition:Y,dirs:Z}=f;if(D=f.el=o(f.type,x,q&&q.is,q),V&8?u(D,f.children):V&16&&N(f.children,D,null,E,I,ga(f,x),M,O),Z&&qn(f,null,E,"created"),j(D,f,f.scopeId,M,E),q){for(const Se in q)Se!=="value"&&!mi(Se)&&r(D,Se,null,q[Se],x,E);"value"in q&&r(D,"value",null,q.value,x),(T=q.onVnodeBeforeMount)&&zt(T,E,f)}Z&&qn(f,null,E,"beforeMount");const ge=m_(I,Y);ge?Y.beforeEnter(D):Y&&!Y.persisted&&(D[y_]=!0),s(D,p,C),((T=q&&q.onVnodeMounted)||ge||Z)&&ct(()=>{try{T&&zt(T,E,f),ge&&Y.enter(D),Z&&qn(f,null,E,"mounted")}finally{}},I)},j=(f,p,C,E,I)=>{if(C&&y(f,C),E)for(let x=0;x<E.length;x++)y(f,E[x]);if(I){let x=I.subTree;if(p===x||tf(x.type)&&(x.ssContent===p||x.ssFallback===p)){const M=I.vnode;j(f,M,M.scopeId,M.slotScopeIds,I.parent)}}},N=(f,p,C,E,I,x,M,O,D=0)=>{for(let T=D;T<f.length;T++){const q=f[T]=O?Yt(f[T]):qt(f[T]);_(null,q,p,C,E,I,x,M,O)}},H=(f,p,C,E,I,x,M)=>{const O=p.el=f.el;let{patchFlag:D,dynamicChildren:T,dirs:q}=p;D|=f.patchFlag&16;const V=f.props||Pe,Y=p.props||Pe;let Z;if(C&&Yn(C,!1),(Z=Y.onVnodeBeforeUpdate)&&zt(Z,C,p,f),q&&qn(p,f,C,"beforeUpdate"),C&&Yn(C,!0),T&&(!f.dynamicChildren||f.dynamicChildren.length!==T.length)&&(D=0,M=!1,T=null),(V.innerHTML&&Y.innerHTML==null||V.textContent&&Y.textContent==null)&&u(O,""),T?se(f.dynamicChildren,T,O,C,E,ga(p,I),x):M||ke(f,p,O,null,C,E,ga(p,I),x,!1),D>0){if(D&16)pe(O,V,Y,C,I);else if(D&2&&V.class!==Y.class&&r(O,"class",null,Y.class,I),D&4&&r(O,"style",V.style,Y.style,I),D&8){const ge=p.dynamicProps;for(let Se=0;Se<ge.length;Se++){const Ee=ge[Se],je=V[Ee],Ge=Y[Ee];(Ge!==je||Ee==="value")&&r(O,Ee,je,Ge,I,C)}}D&1&&f.children!==p.children&&u(O,p.children)}else!M&&T==null&&pe(O,V,Y,C,I);((Z=Y.onVnodeUpdated)||q)&&ct(()=>{Z&&zt(Z,C,p,f),q&&qn(p,f,C,"updated")},E)},se=(f,p,C,E,I,x,M)=>{for(let O=0;O<p.length;O++){const D=f[O],T=p[O],q=D.el||Ci(D),V=q&&(D.type===ie||!ns(D,T)||D.shapeFlag&198)?h(q):C;_(D,T,V,null,E,I,x,M,!0)}},pe=(f,p,C,E,I)=>{if(p!==C){if(p!==Pe)for(const x in p)!mi(x)&&!(x in C)&&r(f,x,p[x],null,I,E);for(const x in C){if(mi(x))continue;const M=C[x],O=p[x];M!==O&&x!=="value"&&r(f,x,O,M,I,E)}"value"in C&&r(f,"value",p.value,C.value,I)}},B=(f,p,C,E,I,x,M,O,D)=>{const T=p.el=f?f.el:a(""),q=p.anchor=f?f.anchor:a("");let{patchFlag:V,dynamicChildren:Y,slotScopeIds:Z}=p;Z&&(O=O?O.concat(Z):Z),f==null?(s(T,C,E),s(q,C,E),N(p.children||[],C,q,I,x,M,O,D)):V>0&&V&64&&Y&&f.dynamicChildren&&f.dynamicChildren.length===Y.length?(se(f.dynamicChildren,Y,C,I,x,M,O),(p.key!=null||I&&p===I.subTree)&&Zd(f,p,!0)):ke(f,p,C,q,I,x,M,O,D)},ye=(f,p,C,E,I,x,M,O,D)=>{p.slotScopeIds=O,f==null?p.shapeFlag&512?I.ctx.activate(p,C,E,M,D):Fe(p,C,E,I,x,M,D):rt(f,p,D)},Fe=(f,p,C,E,I,x,M)=>{const O=f.component=T_(f,E,I);if(Lo(f)&&(O.ctx.renderer=we),x_(O,!1,M),O.asyncDep){if(I&&I.registerDep(O,be,M,x),!f.el){const D=O.subTree=$(it);k(null,D,p,C),f.placeholder=D.el}}else be(O,f,p,C,I,x,M)},rt=(f,p,C)=>{const E=p.component=f.component;if(o_(f,p,C))if(E.asyncDep&&!E.asyncResolved){p.el=f.el,p.placeholder=f.placeholder,he(E,p,C);return}else E.next=p,E.update();else p.el=f.el,p.placeholder=f.placeholder,E.vnode=p},be=(f,p,C,E,I,x,M)=>{const O=()=>{if(f.isMounted){let{next:V,bu:Y,u:Z,parent:ge,vnode:Se}=f;{const _t=ef(f);if(_t){V&&(V.el=Se.el,he(f,V,M)),_t.asyncDep.then(()=>{const Pt=()=>{f.job.flags&8||(I&&I.pendingBranch?ct(Pt,I):T())};Pt.flags=48,ct(Pt,I)});return}}let Ee=V,je;Yn(f,!1),V?(V.el=Se.el,he(f,V,M)):V=Se,Y&&Pr(Y),(je=V.props&&V.props.onVnodeBeforeUpdate)&&zt(je,ge,V,Se),Yn(f,!0);const Ge=su(f),mt=f.subTree;f.subTree=Ge,_(mt,Ge,h(mt.el||Ci(mt)),Q(mt),f,I,x),V.el=Ge.el,Ee===null&&a_(f,Ge.el),Z&&ct(Z,I),(je=V.props&&V.props.onVnodeUpdated)&&ct(()=>zt(je,ge,V,Se),I)}else{let V;const{el:Y,props:Z}=p,{bm:ge,m:Se,parent:Ee,root:je,type:Ge}=f,mt=Ms(p);Yn(f,!1),ge&&Pr(ge),!mt&&(V=Z&&Z.onVnodeBeforeMount)&&zt(V,Ee,p),Yn(f,!0);{je.ce&&je.ce._hasShadowRoot()&&je.ce._injectChildStyle(Ge,f.parent?f.parent.type:void 0);const _t=f.subTree=su(f);_(null,_t,C,E,f,I,x),p.el=_t.el}if(Se&&ct(Se,I),!mt&&(V=Z&&Z.onVnodeMounted)){const _t=p;ct(()=>zt(V,Ee,_t),I)}(p.shapeFlag&256||Ee&&Ms(Ee.vnode)&&Ee.vnode.shapeFlag&256)&&f.a&&ct(f.a,I),f.isMounted=!0,p=C=E=null}};f.scope.on();const D=f.effect=new od(O);f.scope.off();const T=f.update=D.run.bind(D),q=f.job=D.runIfDirty.bind(D);q.i=f,q.id=f.uid,D.scheduler=()=>Oo(q),Yn(f,!0),T()},he=(f,p,C)=>{p.component=f;const E=f.vnode.props;f.vnode=p,f.next=null,c_(f,p.props,E,C),f_(f,p.children,C),en(),Id(f),tn()},ke=(f,p,C,E,I,x,M,O,D=!1)=>{const T=f&&f.children,q=f?f.shapeFlag:0,V=p.children,{patchFlag:Y,shapeFlag:Z}=p;if(Y>0){if(Y&128){S(T,V,C,E,I,x,M,O,D);return}else if(Y&256){rn(T,V,C,E,I,x,M,O,D);return}}Z&8?(q&16&&ae(T,I,x),V!==T&&u(C,V)):q&16?Z&16?S(T,V,C,E,I,x,M,O,D):ae(T,I,x,!0):(q&8&&u(C,""),Z&16&&N(V,C,E,I,x,M,O,D))},rn=(f,p,C,E,I,x,M,O,D)=>{f=f||is,p=p||is;const T=f.length,q=p.length,V=Math.min(T,q);let Y;for(Y=0;Y<V;Y++){const Z=p[Y]=D?Yt(p[Y]):qt(p[Y]);_(f[Y],Z,C,null,I,x,M,O,D)}T>q?ae(f,I,x,!0,!1,V):N(p,C,E,I,x,M,O,D,V)},S=(f,p,C,E,I,x,M,O,D)=>{let T=0;const q=p.length;let V=f.length-1,Y=q-1;for(;T<=V&&T<=Y;){const Z=f[T],ge=p[T]=D?Yt(p[T]):qt(p[T]);if(ns(Z,ge))_(Z,ge,C,null,I,x,M,O,D);else break;T++}for(;T<=V&&T<=Y;){const Z=f[V],ge=p[Y]=D?Yt(p[Y]):qt(p[Y]);if(ns(Z,ge))_(Z,ge,C,null,I,x,M,O,D);else break;V--,Y--}if(T>V){if(T<=Y){const Z=Y+1,ge=Z<q?p[Z].el:E;for(;T<=Y;)_(null,p[T]=D?Yt(p[T]):qt(p[T]),C,ge,I,x,M,O,D),T++}}else if(T>Y)for(;T<=V;)K(f[T],I,x,!0),T++;else{const Z=T,ge=T,Se=new Map;for(T=ge;T<=Y;T++){const wt=p[T]=D?Yt(p[T]):qt(p[T]);wt.key!=null&&Se.set(wt.key,T)}let Ee,je=0;const Ge=Y-ge+1;let mt=!1,_t=0;const Pt=new Array(Ge);for(T=0;T<Ge;T++)Pt[T]=0;for(T=Z;T<=V;T++){const wt=f[T];if(je>=Ge){K(wt,I,x,!0);continue}let jt;if(wt.key!=null)jt=Se.get(wt.key);else for(Ee=ge;Ee<=Y;Ee++)if(Pt[Ee-ge]===0&&ns(wt,p[Ee])){jt=Ee;break}jt===void 0?K(wt,I,x,!0):(Pt[jt-ge]=T+1,jt>=_t?_t=jt:mt=!0,_(wt,p[jt],C,null,I,x,M,O,D),je++)}const _r=mt?__(Pt):is;for(Ee=_r.length-1,T=Ge-1;T>=0;T--){const wt=ge+T,jt=p[wt],Bc=p[wt+1],Hc=wt+1<q?Bc.el||Ci(Bc):E;Pt[T]===0?_(null,jt,C,Hc,I,x,M,O,D):mt&&(Ee<0||T!==_r[Ee]?m(jt,C,Hc,2):Ee--)}}},m=(f,p,C,E,I=null)=>{const{el:x,type:M,transition:O,children:D,shapeFlag:T}=f;if(T&6){m(f.component.subTree,p,C,E);return}if(T&128){f.suspense.move(p,C,E);return}if(T&64){M.move(f,p,C,we);return}if(M===ie){s(x,p,C);for(let V=0;V<D.length;V++)m(D[V],p,C,E);s(f.anchor,p,C);return}if(M===Si){W(f,p,C);return}if(E!==2&&T&1&&O)if(E===0)O.persisted&&!x[Ct]?s(x,p,C):(O.beforeEnter(x),s(x,p,C),ct(()=>O.enter(x),I));else{const{leave:V,delayLeave:Y,afterLeave:Z}=O,ge=()=>{f.ctx.isUnmounted?i(x):s(x,p,C)},Se=()=>{const Ee=x._isLeaving||!!x[Ct];x._isLeaving&&x[Ct](!0),O.persisted&&!Ee?ge():V(x,()=>{ge(),Z&&Z()})};Y?Y(x,ge,Se):Se()}else s(x,p,C)},K=(f,p,C,E=!1,I=!1)=>{const{type:x,props:M,ref:O,children:D,dynamicChildren:T,shapeFlag:q,patchFlag:V,dirs:Y,cacheIndex:Z,memo:ge}=f;if((V===-2||T&&T.hasOnce)&&(I=!1),O!=null&&(en(),bi(O,null,C,f,!0),tn()),Z!=null&&(!f.ctx||f.ctx===p)&&(p.renderCache[Z]=void 0),q&256&&p.ctx.deactivate(f))return;const Se=q&1&&Y,Ee=!Ms(f);let je;if(Ee&&(je=M&&M.onVnodeBeforeUnmount)&&zt(je,p,f),q&6)le(f.component,C,E);else{if(q&128){f.suspense.unmount(C,E);return}Se&&qn(f,null,p,"beforeUnmount"),q&64?f.type.remove(f,p,C,we,E):T&&!T.hasOnce&&(x!==ie||V>0&&V&64)?ae(T,p,C,!1,!0):(x===ie&&V&384||!I&&q&16)&&ae(D,p,C),E&&te(f)}const Ge=ge!=null&&Z==null;(Ee&&(je=M&&M.onVnodeUnmounted)||Se||Ge)&&ct(()=>{je&&zt(je,p,f),Se&&qn(f,null,p,"unmounted"),Ge&&(f.el=null)},C)},te=f=>{const{type:p,el:C,anchor:E,transition:I}=f,x=p===ie;if(x&&!I){oe(C,E);return}if(p===Si){z(f),I&&!I.persisted&&I.afterLeave&&I.afterLeave();return}const M=x?Li(f):f,O=()=>{x?h(C)&&oe(C,E):i(C),I&&!I.persisted&&I.afterLeave&&I.afterLeave()};if(M&&M.shapeFlag&1&&I&&!I.persisted){const{leave:D,delayLeave:T}=I,q=M.el,V=()=>D(q,O);T?T(q,O,V):V()}else O()},oe=(f,p)=>{let C;for(;f!==p;)C=d(f),i(f),f=C;i(p)},le=(f,p,C)=>{const{bum:E,scope:I,job:x,subTree:M,um:O,m:D,a:T}=f;ou(D),ou(T),E&&Pr(E),I.stop(),x?(x.flags|=8,K(M,f,p,C)):M&&(M.transition=f.vnode.transition,K(M,f,p,C)),O&&ct(O,p);const q=()=>{f.isUnmounted=!0};q.flags=16,ct(q,p)},ae=(f,p,C,E=!1,I=!1,x=0)=>{for(let M=x;M<f.length;M++)K(f[M],p,C,E,I)},Q=f=>{if(f.shapeFlag&6)return Q(f.component.subTree);if(f.shapeFlag&128)return f.suspense.next();const p=d(f.anchor||f.el),C=p&&p[km];return C?d(C):p},ce=(f,p,C)=>{const E=f&&p._vnode?void 0:f&&f.component?f.component.uid:I_();Cm(()=>{f==null?p._vnode&&K(p._vnode,null,null,!0):_(p._vnode||null,f,p,null,null,null,C),p._vnode=f},E)},we={p:_,um:K,m,r:te,mt:Fe,mc:N,pc:ke,pbc:se,n:Q,o:t};return{render:ce,hydrate:void 0,createApp:e_(ce)}}function ga({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Yn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function m_(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Zd(t,e,n=!1){const s=t.children,i=e.children;if(J(s)&&J(i))for(let r=0;r<s.length;r++){const o=s[r];let a=i[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[r]=Yt(i[r]),a.el=o.el),!n&&a.patchFlag!==-2&&Zd(o,a)),a.type===$o&&(a.patchFlag===-1&&(a=i[r]=Yt(a)),a.el=o.el),a.type===Si&&(a=i[r]=Yt(a),a.el=o.el,a.anchor=o.anchor),a.type===it&&!a.el&&(a.el=o.el)}}function __(t){const e=t.slice(),n=[0];let s,i,r,o,a;const l=t.length;for(s=0;s<l;s++){const c=t[s];if(c!==0){if(i=n[n.length-1],t[i]<c){e[s]=i,n.push(s);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,t[n[a]]<c?r=a+1:o=a;c<t[n[r]]&&(r>0&&(e[s]=n[r-1]),n[r]=s)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}function ef(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:ef(e)}function ou(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function Ci(t){if(t.placeholder)return t.placeholder;const e=t.component;if(e)return Ci(e.subTree);const n=t.suspense;return n&&n.activeBranch?Ci(n.activeBranch):null}const tf=t=>t.__isSuspense,y_=Symbol("_deferredEnter");function v_(t,e){e&&e.pendingBranch?J(t)?e.effects.push(...t):e.effects.push(t):wm(t)}const ie=Symbol.for("v-fgt"),$o=Symbol.for("v-txt"),it=Symbol.for("v-cmt"),Si=Symbol.for("v-stc"),yn=[];let St=null;function R(t=!1){yn.push(St=t?null:[])}function Bl(){yn.pop(),St=yn[yn.length-1]||null}let Ui=1;function Gr(t,e=!1){Ui+=t,t<0&&St&&e&&(St.hasOnce=!0)}function nf(t){return t.dynamicChildren=Ui>0?St||is:null,Bl(),Ui>0&&St&&St.push(t),t}function P(t,e,n,s,i,r){return nf(g(t,e,n,s,i,r,!0))}function $i(t,e,n,s,i){return nf($(t,e,n,s,i,!0))}function Bs(t){return t?t.__v_isVNode===!0:!1}function ns(t,e){return t.type===e.type&&t.key===e.key}const sf=({key:t})=>t??null,Mr=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?$e(t)||Ve(t)||re(t)?{i:st,r:t,k:e,f:!!n}:t:null);function g(t,e=null,n=null,s=0,i=null,r=t===ie?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&sf(e),ref:e&&Mr(e),scopeId:kd,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:s,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:st};return a?(qr(l,n),r&128&&t.normalize(l)):n&&(l.shapeFlag|=$e(n)?8:16),Ui>0&&!o&&St&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&St.push(l),l}const $=b_;function b_(t,e=null,n=null,s=0,i=null,r=!1){if((!t||t===Fd)&&(t=it),Bs(t)){const a=Bn(t,e,!0);if(n&&qr(a,n),Ui>0&&!r&&St){const l=a.shapeFlag&6?St.indexOf(t):-1;l>-1?St[l]=a:St.push(a)}return a.patchFlag=-2,a}if(N_(t)&&(t=t.__vccOpts),e){e=w_(e);let{class:a,style:l}=e;a&&!$e(a)&&(e.class=Ke(a)),Te(l)&&(No(l)&&!J(l)&&(l=Ye({},l)),e.style=tr(l))}const o=$e(t)?1:tf(t)?128:Do(t)?64:Te(t)?4:re(t)?2:0;return g(t,e,n,s,i,o,r,!0)}function w_(t){return t?No(t)?Ye({},t):Gd(t)?Ye({},t[lf]||t):t:null}function Bn(t,e,n=!1,s=!1){const{props:i,ref:r,patchFlag:o,children:a,transition:l}=t,c=e?S_(i||{},e):i,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&sf(c),ref:e&&e.ref?n&&r?J(r)?r.concat(Mr(e)):[r,Mr(e)]:Mr(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==ie?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Bn(t.ssContent),ssFallback:t.ssFallback&&Bn(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce,cacheIndex:t.cacheIndex};return l&&s&&ls(u,l.clone(u)),u}function ne(t=" ",e=0){return $($o,null,t,e)}function C_(t,e){const n=$(Si,null,t);return n.staticCount=e,n}function De(t="",e=!1){return e?(R(),$i(it,null,t)):$(it,null,t)}function qt(t){return t==null||typeof t=="boolean"?$(it):J(t)?$(ie,null,t.slice()):Bs(t)?Yt(t):$($o,null,String(t))}function Yt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Bn(t)}function qr(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(J(e))n=16;else if(typeof e=="object")if(s&65){const i=e.default;i&&(i._c&&(i._d=!1),qr(t,i()),i._c&&(i._d=!0));return}else{n=32;const i=e._;!i&&!Gd(e)?e._ctx=st:i===3&&st&&(st.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(re(e)){if(s&65){qr(t,{default:e});return}e={default:e,_ctx:st},n=32}else e=String(e),s&64?(n=16,e=[ne(e)]):n=8;t.children=e,t.shapeFlag|=n}function S_(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const i in s)if(i==="class")e.class!==s.class&&(e.class=Ke([e.class,s.class]));else if(i==="style")e.style=tr([e.style,s.style]);else if(So(i)){const r=e[i],o=s[i];o&&r!==o&&!(J(r)&&r.includes(o))?e[i]=r?[].concat(r,o):o:o==null&&r==null&&!Eo(i)&&(e[i]=o)}else i!==""&&(e[i]=s[i])}return e}function zt(t,e,n,s=null){Rt(t,e,7,[n,s])}const E_=Hd();let rf=0;function I_(){return rf}function T_(t,e,n){const s=t.type,i=(e?e.appContext:t.appContext)||E_,r={uid:rf++,vnode:t,type:s,parent:e,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new kl(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(i.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Yd(s,i),emitsOptions:Wd(s,i),emit:null,emitted:null,propsDefaults:Pe,inheritAttrs:s.inheritAttrs,ctx:Pe,data:Pe,props:Pe,attrs:Pe,slots:Pe,refs:Pe,setupState:Pe,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=n_.bind(null,r),t.ce&&t.ce(r),r}let ot=null;const Hl=()=>ot||st;let Yr,Bi;{const t=ko(),e=(n,s)=>{let i;return(i=t[n])||(i=t[n]=[]),i.push(s),r=>{i.length>1?i.forEach(o=>o(r)):i[0](r)}};Yr=e("__VUE_INSTANCE_SETTERS__",n=>ot=n),Bi=e("__VUE_SSR_SETTERS__",n=>Hi=n)}const sr=t=>{const e=ot;return Yr(t),t.scope.on(),()=>{t.scope.off(),Yr(e)}},au=()=>{ot&&ot.scope.off(),Yr(null)};function of(t){return t.vnode.shapeFlag&4}let Hi=!1;function x_(t,e=!1,n=!1){e&&Bi(e);const{props:s,children:i}=t.vnode,r=of(t);l_(t,s,r,e),d_(t,i,n||e);const o=r?k_(t,e):void 0;return e&&Bi(!1),o}function k_(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,Gm);const{setup:s}=n;if(s){en();const i=t.setupContext=s.length>1?R_(t):null,r=sr(t),o=nr(s,t,0,[t.props,i]),a=Qh(o);if(tn(),r(),(a||t.sp)&&!Ms(t)&&Dd(t),a){if(o.then(au,au),e)return o.then(l=>{Bi(!0);try{lu(t,l,e)}finally{Bi(!1)}}).catch(l=>{Mo(l,t,0,void 0,!0),t.ssrRender=(c,u)=>u("<!---->")});t.asyncDep=o}else lu(t,o)}else af(t)}function lu(t,e,n){re(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:Te(e)&&(t.setupState=wd(e)),af(t)}function af(t,e,n){const s=t.type;t.render||(t.render=s.render||Xt);{const i=sr(t);en();try{qm(t)}finally{tn(),i()}}}const lf=Symbol(),A_={get(t,e){return nt(t,"get",""),e===lf?t:t[e]}};function R_(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,A_),slots:t.slots,emit:t.emit,expose:e}}function Bo(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(wd(Ll(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in wi)return wi[n](t)},has(e,n){return n in e||n in wi}})):t.proxy}function P_(t,e=!0){return re(t)?t.displayName||t.name:t.name||e&&t.__name}function N_(t){return re(t)&&"__vccOpts"in t}const Le=(t,e)=>mm(t,e,Hi);function M_(t,e,n){try{Gr(-1);const s=arguments.length;return s===2?Te(e)&&!J(e)?Bs(e)?$(t,null,[e]):$(t,e):$(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&Bs(n)&&(n=[n]),$(t,e,n))}finally{Gr(1)}}const O_="3.5.48";/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let qa;const cu=typeof window<"u"&&window.trustedTypes;if(cu)try{qa=cu.createPolicy("vue",{createHTML:t=>t})}catch{}const cf=qa?t=>qa.createHTML(t):t=>t,D_="http://www.w3.org/2000/svg",L_="http://www.w3.org/1998/Math/MathML",un=typeof document<"u"?document:null,uu=un&&un.createElement("template"),F_={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const i=e==="svg"?un.createElementNS(D_,t):e==="mathml"?un.createElementNS(L_,t):n?un.createElement(t,{is:n}):un.createElement(t);return t==="select"&&s&&s.multiple!=null&&i.setAttribute("multiple",s.multiple),i},createText:t=>un.createTextNode(t),createComment:t=>un.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>un.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,i,r){const o=n?n.previousSibling:e.lastChild;if(i&&(i===r||i.nextSibling))for(;e.insertBefore(i.cloneNode(!0),n),!(i===r||!(i=i.nextSibling)););else{uu.innerHTML=cf(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const a=uu.content;if(s==="svg"||s==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},Sn="transition",ai="animation",Wi=Symbol("_vtc"),uf={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},U_=Ye({},Pd,uf),$_=t=>(t.displayName="Transition",t.props=U_,t),Ei=$_((t,{slots:e})=>M_(Pm,B_(t),e)),Jn=(t,e=[])=>{J(t)?t.forEach(n=>n(...e)):t&&t(...e)},hu=t=>t?J(t)?t.some(e=>e.length>1):t.length>1:!1;function B_(t){const e={};for(const B in t)B in uf||(e[B]=t[B]);if(t.css===!1)return e;const{name:n="v",type:s,duration:i,enterFromClass:r=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:h=`${n}-leave-from`,leaveActiveClass:d=`${n}-leave-active`,leaveToClass:y=`${n}-leave-to`}=t,v=H_(i),_=v&&v[0],b=v&&v[1],{onBeforeEnter:k,onEnter:U,onEnterCancelled:W,onLeave:z,onLeaveCancelled:G,onBeforeAppear:A=k,onAppear:j=U,onAppearCancelled:N=W}=e,H=(B,ye,Fe,rt)=>{B._enterResolve=void 0,B._enterCancelled=rt,Qn(B,ye?u:a),Qn(B,ye?c:o),Fe&&Fe()},se=(B,ye)=>{B._leaveResolve=void 0,B._isLeaving=!1,Qn(B,h),Qn(B,y),Qn(B,d),ye&&ye()},pe=B=>(ye,Fe)=>{const rt=B?j:U,be=()=>{ye._enterResolve===be&&H(ye,B,Fe)};ye._enterResolve=be,Jn(rt,[ye,be]),du(()=>{Qn(ye,B?l:r),ye._enterResolve===be&&(an(ye,B?u:a),hu(rt)||fu(ye,s,_,be))})};return Ye(e,{onBeforeEnter(B){Jn(k,[B]),an(B,r),an(B,o)},onBeforeAppear(B){Jn(A,[B]),an(B,l),an(B,c)},onEnter:pe(!1),onAppear:pe(!0),onLeave(B,ye){B._isLeaving=!0;const Fe=()=>{B._leaveResolve===Fe&&se(B,ye)};B._leaveResolve=Fe,an(B,h),B._enterCancelled?(an(B,d),mu(B)):(mu(B),an(B,d)),du(()=>{B._leaveResolve===Fe&&(Qn(B,h),an(B,y),hu(z)||fu(B,s,b,Fe))}),Jn(z,[B,Fe])},onEnterCancelled(B){H(B,!1,void 0,!0),Jn(W,[B])},onAppearCancelled(B){H(B,!0,void 0,!0),Jn(N,[B])},onLeaveCancelled(B){se(B),Jn(G,[B])}})}function H_(t){if(t==null)return null;if(Te(t))return[ma(t.enter),ma(t.leave)];{const e=ma(t);return[e,e]}}function ma(t){return Dg(t)}function an(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[Wi]||(t[Wi]=new Set)).add(e)}function Qn(t,e){e.split(/\s+/).forEach(s=>s&&t.classList.remove(s));const n=t[Wi];n&&(n.delete(e),n.size||(t[Wi]=void 0))}function du(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let W_=0;function fu(t,e,n,s){const i=t._endId=++W_,r=()=>{i===t._endId&&s()};if(n!=null)return setTimeout(r,n);const{type:o,timeout:a,propCount:l}=V_(t,e);if(!o)return s();const c=o+"end";let u=0;const h=()=>{t.removeEventListener(c,d),r()},d=y=>{y.target===t&&++u>=l&&h()};setTimeout(()=>{u<l&&h()},a+1),t.addEventListener(c,d)}function V_(t,e){const n=window.getComputedStyle(t),s=v=>(n[v]||"").split(", "),i=s(`${Sn}Delay`),r=s(`${Sn}Duration`),o=pu(i,r),a=s(`${ai}Delay`),l=s(`${ai}Duration`),c=pu(a,l);let u=null,h=0,d=0;e===Sn?o>0&&(u=Sn,h=o,d=r.length):e===ai?c>0&&(u=ai,h=c,d=l.length):(h=Math.max(o,c),u=h>0?o>c?Sn:ai:null,d=u?u===Sn?r.length:l.length:0);const y=u===Sn&&/\b(?:transform|all)(?:,|$)/.test(s(`${Sn}Property`).toString());return{type:u,timeout:h,propCount:d,hasTransform:y}}function pu(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,s)=>gu(n)+gu(t[s])))}function gu(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function mu(t){return(t?t.ownerDocument:document).body.offsetHeight}function j_(t,e,n){const s=t[Wi];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const _u=Symbol("_vod"),z_=Symbol("_vsh"),K_=Symbol(""),G_=/(?:^|;)\s*display\s*:/;function q_(t,e,n){const s=t.style,i=$e(n);let r=!1;if(n&&!i){if(e)if($e(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&gi(s,a,"")}else for(const o in e)n[o]==null&&gi(s,o,"");for(const o in n){o==="display"&&(r=!0);const a=n[o];a!=null?J_(t,o,!$e(e)&&e?e[o]:void 0,a)||gi(s,o,a):gi(s,o,"")}}else if(i){if(e!==n){const o=s[K_];o&&(n+=";"+o),s.cssText=n,r=G_.test(n)}}else e&&t.removeAttribute("style");_u in t&&((!i||e!==n)&&(t[_u]=r?s.display:""),t[z_]&&(s.display="none"))}const wr=/\s*!important$/;function gi(t,e,n){if(J(n))n.forEach(s=>gi(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))wr.test(n)?t.setProperty(e,n.replace(wr,""),"important"):t.setProperty(e,n);else{const s=Y_(t,e);wr.test(n)?t.setProperty(Kn(s),n.replace(wr,""),"important"):t[s]=n}}const yu=["Webkit","Moz","ms"],_a={};function Y_(t,e){const n=_a[e];if(n)return n;let s=ft(e);if(s!=="filter"&&s in t)return _a[e]=s;s=xo(s);for(let i=0;i<yu.length;i++){const r=yu[i]+s;if(r in t)return _a[e]=r}return e}function J_(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&$e(s)&&n===s}const vu="http://www.w3.org/1999/xlink";function bu(t,e,n,s,i,r=Hg(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(vu,e.slice(6,e.length)):t.setAttributeNS(vu,e,n):n==null||r&&!td(n)?t.removeAttribute(e):t.setAttribute(e,r?"":Et(n)?String(n):n)}function wu(t,e,n,s,i){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?cf(n):n);return}const r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=td(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(i||e)}function Ps(t,e,n,s){t.addEventListener(e,n,s)}function Q_(t,e,n,s){t.removeEventListener(e,n,s)}const Cu=Symbol("_vei");function X_(t,e,n,s,i=null){const r=t[Cu]||(t[Cu]={}),o=r[e];if(s&&o)o.value=s;else{const[a,l]=ty(e);if(s){const c=r[e]=iy(s,i);Ps(t,a,c,l)}else o&&(Q_(t,a,o,l),r[e]=void 0)}}const Z_=/(Once|Passive|Capture)$/,ey=/^on:?(?:Once|Passive|Capture)$/;function ty(t){let e,n;for(;(n=t.match(Z_))&&!ey.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):Kn(t.slice(2)),e]}let ya=0;const ny=Promise.resolve(),sy=()=>ya||(ny.then(()=>ya=0),ya=Date.now());function iy(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const i=n.value;if(J(i)){const r=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{r.call(s),s._stopped=!0};const o=i.slice(),a=[s];for(let l=0;l<o.length&&!s._stopped;l++){const c=o[l];c&&Rt(c,e,5,a)}}else Rt(i,e,5,[s])};return n.value=t,n.attached=sy(),n}const Su=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,ry=(t,e,n,s,i,r)=>{const o=i==="svg";e==="class"?j_(t,s,o):e==="style"?q_(t,n,s):So(e)?Eo(e)||X_(t,e,n,s,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):oy(t,e,s,o))?(wu(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&bu(t,e,s,o,r,e!=="value")):t._isVueCE&&(ay(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!$e(s)))?wu(t,ft(e),s,r,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),bu(t,e,s,o))};function oy(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&Su(e)&&re(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const i=t.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return Su(e)&&$e(n)?!1:e in t}function ay(t,e){const n=t._def.props;if(!n)return!1;const s=ft(e);return Array.isArray(n)?n.some(i=>ft(i)===s):Object.keys(n).some(i=>ft(i)===s)}const Eu=t=>{const e=t.props["onUpdate:modelValue"]||!1;return J(e)?n=>Pr(e,n):e};function ly(t){t.target.composing=!0}function Iu(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Cr=Symbol("_assign"),Sr=Symbol("_initialValue");function va(t,e,n){return e&&(t=t.trim()),n&&(t=xl(t)),t}const Ya={created(t,{modifiers:{lazy:e,trim:n,number:s}},i){t.parentNode&&(t.type==="text"?t[Sr]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[Sr]=t.defaultValue.replace(/\r\n?/g,`
`))),t[Cr]=Eu(i);const r=s||i.props&&i.props.type==="number";Ps(t,e?"change":"input",o=>{o.target.composing||t[Cr](va(t.value,n,r))}),(n||r)&&Ps(t,"change",()=>{t.value=va(t.value,n,r)}),e||(Ps(t,"compositionstart",ly),Ps(t,"compositionend",Iu),Ps(t,"change",Iu))},mounted(t,{value:e,modifiers:{trim:n,number:s}}){const i=e??"",r=t[Sr];delete t[Sr],r!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==r?t[Cr](va(t.value,n,s)):t.value=i},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:i,number:r}},o){if(t[Cr]=Eu(o),t.composing)return;const a=(r||t.type==="number")&&!/^0\d/.test(t.value)?xl(t.value):t.value,l=e??"";if(a===l)return;const c=t.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===t&&t.type!=="range"&&(s&&e===n||i&&t.value.trim()===l)||(t.value=l)}},cy={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},Ja=(t,e)=>{const n=t._withKeys||(t._withKeys={}),s=e.join("."),i=n[s];if(i)return i;const r=e.some(o=>o==="left"||o==="right");return n[s]=o=>{if(!("key"in o))return r?t(o):void 0;const a=Kn(o.key);if(e.some(l=>l===a||cy[l]===a))return t(o)}},uy=Ye({patchProp:ry},F_);let Tu;function hy(){return Tu||(Tu=p_(uy))}const dy=(...t)=>{const e=hy().createApp(...t),{mount:n}=e;return e.mount=s=>{const i=py(s);if(!i)return;const r=e._component;!re(r)&&!r.render&&!r.template&&(r.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=n(i,!1,fy(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},e};function fy(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function py(t){return $e(t)?document.querySelector(t):t}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let hf;const Ho=t=>hf=t,df=Symbol();function Qa(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var Ii;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(Ii||(Ii={}));function gy(){const t=id(!0),e=t.run(()=>Oi({}));let n=[],s=[];const i=Ll({install(r){Ho(i),i._a=r,r.provide(df,i),r.config.globalProperties.$pinia=i,s.forEach(o=>n.push(o)),s=[]},use(r){return this._a?n.push(r):s.push(r),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return i}const ff=()=>{};function xu(t,e,n,s=ff){t.push(e);const i=()=>{const r=t.indexOf(e);r>-1&&(t.splice(r,1),s())};return!n&&Al()&&rd(i),i}function Is(t,...e){t.slice().forEach(n=>{n(...e)})}const my=t=>t(),ku=Symbol(),ba=Symbol();function Xa(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,s)=>t.set(s,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const s=e[n],i=t[n];Qa(i)&&Qa(s)&&t.hasOwnProperty(n)&&!Ve(s)&&!$t(s)?t[n]=Xa(i,s):t[n]=s}return t}const _y=Symbol();function yy(t){return!Qa(t)||!t.hasOwnProperty(_y)}const{assign:Tn}=Object;function vy(t){return!!(Ve(t)&&t.effect)}function by(t,e,n,s){const{state:i,actions:r,getters:o}=e,a=n.state.value[t];let l;function c(){a||(n.state.value[t]=i?i():{});const u=dm(n.state.value[t]);return Tn(u,r,Object.keys(o||{}).reduce((h,d)=>(h[d]=Ll(Le(()=>{Ho(n);const y=n._s.get(t);return o[d].call(y,y)})),h),{}))}return l=pf(t,c,e,n,s,!0),l}function pf(t,e,n={},s,i,r){let o;const a=Tn({actions:{}},n),l={deep:!0};let c,u,h=[],d=[],y;const v=s.state.value[t];!r&&!v&&(s.state.value[t]={});let _;function b(N){let H;c=u=!1,typeof N=="function"?(N(s.state.value[t]),H={type:Ii.patchFunction,storeId:t,events:y}):(Xa(s.state.value[t],N),H={type:Ii.patchObject,payload:N,storeId:t,events:y});const se=_=Symbol();Sd().then(()=>{_===se&&(c=!0)}),u=!0,Is(h,H,s.state.value[t])}const k=r?function(){const{state:H}=n,se=H?H():{};this.$patch(pe=>{Tn(pe,se)})}:ff;function U(){o.stop(),h=[],d=[],s._s.delete(t)}const W=(N,H="")=>{if(ku in N)return N[ba]=H,N;const se=function(){Ho(s);const pe=Array.from(arguments),B=[],ye=[];function Fe(he){B.push(he)}function rt(he){ye.push(he)}Is(d,{args:pe,name:se[ba],store:G,after:Fe,onError:rt});let be;try{be=N.apply(this&&this.$id===t?this:G,pe)}catch(he){throw Is(ye,he),he}return be instanceof Promise?be.then(he=>(Is(B,he),he)).catch(he=>(Is(ye,he),Promise.reject(he))):(Is(B,be),be)};return se[ku]=!0,se[ba]=H,se},z={_p:s,$id:t,$onAction:xu.bind(null,d),$patch:b,$reset:k,$subscribe(N,H={}){const se=xu(h,N,H.detached,()=>pe()),pe=o.run(()=>Nr(()=>s.state.value[t],B=>{(H.flush==="sync"?u:c)&&N({storeId:t,type:Ii.direct,events:y},B)},Tn({},l,H)));return se},$dispose:U},G=Po(z);s._s.set(t,G);const j=(s._a&&s._a.runWithContext||my)(()=>s._e.run(()=>(o=id()).run(()=>e({action:W}))));for(const N in j){const H=j[N];if(Ve(H)&&!vy(H)||$t(H))r||(v&&yy(H)&&(Ve(H)?H.value=v[N]:Xa(H,v[N])),s.state.value[t][N]=H);else if(typeof H=="function"){const se=W(H,N);j[N]=se,a.actions[N]=H}}return Tn(G,j),Tn(_e(G),j),Object.defineProperty(G,"$state",{get:()=>s.state.value[t],set:N=>{b(H=>{Tn(H,N)})}}),s._p.forEach(N=>{Tn(G,o.run(()=>N({store:G,app:s._a,pinia:s,options:a})))}),v&&r&&n.hydrate&&n.hydrate(G.$state,v),c=!0,u=!0,G}/*! #__NO_SIDE_EFFECTS__ */function wy(t,e,n){let s,i;const r=typeof e=="function";s=t,i=r?n:e;function o(a,l){const c=Em();return a=a||(c?vi(df,null):null),a&&Ho(a),a=hf,a._s.has(s)||(r?pf(s,e,i,a):by(s,i,a)),a._s.get(s)}return o.$id=s,o}const Au=[{n:"Chiranjeevi",f:["Khaidi","Gharana Mogudu","Indra","Khaidi No. 150"]},{n:"Pawan Kalyan",f:["Tholi Prema","Kushi","Gabbar Singh","Attarintiki Daredi"]},{n:"Nagarjuna",f:["Shiva","Ninne Pelladata","Annamayya","Manmadhudu"]},{n:"Venkatesh",f:["Bobbili Raja","Kshana Kshanam","Malliswari","F2"]},{n:"Balakrishna",f:["Samarasimha Reddy","Narasimha Naidu","Legend","Akhanda"]},{n:"Mahesh Babu",f:["Okkadu","Pokiri","Dookudu","Srimanthudu"]},{n:"Jr NTR",f:["Student No.1","Simhadri","Temper","RRR"]},{n:"Ram Charan",f:["Magadheera","Rangasthalam","RRR","Game Changer"]},{n:"Allu Arjun",f:["Arya","Desamuduru","Ala Vaikunthapurramuloo","Pushpa"]},{n:"Prabhas",f:["Varsham","Mirchi","Baahubali","Salaar"]},{n:"Nani",f:["Eega","Bhale Bhale Magadivoy","Jersey","Dasara"]},{n:"Vijay Deverakonda",f:["Pelli Choopulu","Arjun Reddy","Geetha Govindam","Dear Comrade"]},{n:"Rana Daggubati",f:["Leader","Baahubali","Nene Raju Nene Mantri"]},{n:"Ravi Teja",f:["Idiot","Vikramarkudu","Kick","Krack"]},{n:"Naga Chaitanya",f:["Ye Maaya Chesave","Manam","Majili","Love Story"]},{n:"Nithiin",f:["Jayam","Ishq","A Aa","Bheeshma"]},{n:"Akhil Akkineni",f:["Akhil","Hello","Mr. Majnu","Agent"]},{n:"Varun Tej",f:["Mukunda","Fidaa","Gaddalakonda Ganesh"]},{n:"Sharwanand",f:["Run Raja Run","Shatamanam Bhavati","Mahanubhavudu"]},{n:"Adivi Sesh",f:["Kshanam","Goodachari","Evaru","Major"]},{n:"Nikhil Siddharth",f:["Happy Days","Swamy Ra Ra","Karthikeya"]},{n:"Siddhu Jonnalagadda",f:["Krishna and His Leela","DJ Tillu","Tillu Square"]},{n:"Naveen Polishetty",f:["Agent Sai Srinivasa Athreya","Jathi Ratnalu","Miss Shetty Mr Polishetty"]},{n:"Teja Sajja",f:["Zombie Reddy","HanuMan"]},{n:"Vishwak Sen",f:["Falaknuma Das","HIT","Das Ka Dhamki"]},{n:"NTR",f:["Pathala Bhairavi","Mayabazar","Daana Veera Soora Karna"]},{n:"ANR",f:["Devadasu","Missamma","Prema Nagar"]},{n:"Krishna",f:["Gudachari 116","Alluri Seetharama Raju","Mosagallaku Mosagadu"]},{n:"Savitri",f:["Devadasu","Missamma","Mayabazar","Gundamma Katha"]},{n:"Sridevi",f:["Vetagadu","Jagadeka Veerudu Athiloka Sundari","Kshana Kshanam"]},{n:"Samantha",f:["Ye Maaya Chesave","Eega","Rangasthalam","Oh Baby"]},{n:"Anushka Shetty",f:["Arundhati","Mirchi","Rudhramadevi","Baahubali"]},{n:"Rashmika Mandanna",f:["Chalo","Geetha Govindam","Dear Comrade","Pushpa"]},{n:"Pooja Hegde",f:["Oka Laila Kosam","Duvvada Jagannadham","Ala Vaikunthapurramuloo"]},{n:"Kajal Aggarwal",f:["Magadheera","Darling","Mr. Perfect","Businessman"]},{n:"Tamannaah",f:["Happy Days","100% Love","Racha","Baahubali"]},{n:"Sai Pallavi",f:["Fidaa","Love Story","Shyam Singha Roy","Virata Parvam"]},{n:"Keerthy Suresh",f:["Nenu Sailaja","Mahanati","Sarkaru Vaari Paata","Dasara"]},{n:"Nithya Menen",f:["Ala Modalaindi","Gunde Jaari Gallanthayyinde","Ninnu Kori"]},{n:"Sreeleela",f:["Pelli SandaD","Dhamaka","Bhagavanth Kesari"]},{n:"Mrunal Thakur",f:["Sita Ramam","Hi Nanna","The Family Star"]},{n:"Trisha",f:["Varsham","Athadu","Nuvvostanante Nenoddantana"]},{n:"Ileana",f:["Devadasu","Pokiri","Jalsa","Julayi"]},{n:"Ramya Krishnan",f:["Alluda Majaka","Narasimha Naidu","Baahubali"]},{n:"Brahmanandam",f:["Athadu","Dookudu","Adhurs","Race Gurram"]}],Ru=[{n:"Sai Dharam Tej",f:["Supreme","Chitralahari","Republic"]},{n:"Gopichand",f:["Yagnam","Lakshyam","Gautham Nanda"]},{n:"Nandamuri Kalyan Ram",f:["Athanokkade","Pataas","Bimbisara"]},{n:"Allari Naresh",f:["Allari","Gamyam","Sudigadu","Naandhi"]},{n:"Sundeep Kishan",f:["Routine Love Story","Venkatadri Express","Michael"]},{n:"Raj Tarun",f:["Uyyala Jampala","Cinema Choopista Mava","Kumari 21F"]},{n:"Naga Shaurya",f:["Oohalu Gusagusalade","Chalo"]},{n:"Bellamkonda Sreenivas",f:["Alludu Seenu","Jaya Janaki Nayaka","Rakshasudu"]},{n:"Panja Vaisshnav Tej",f:["Uppena","Kondapolam"]},{n:"Kiran Abbavaram",f:["SR Kalyanamandapam","Dilruba"]},{n:"Satyadev",f:["Bluff Master","Krishna and His Leela","Godse"]},{n:"Sumanth",f:["Satyam","Godavari","Malli Raava"]},{n:"Siddharth",f:["Nuvvostanante Nenoddantana","Bommarillu","Oye"]},{n:"Tarun",f:["Nuvve Kavali","Nuvvu Leka Nenu Lenu"]},{n:"Uday Kiran",f:["Chitram","Nuvvu Nenu","Manasantha Nuvve"]},{n:"Manchu Vishnu",f:["Dhee","Denikaina Ready"]},{n:"Manchu Manoj",f:["Bindaas","Prasthanam"]},{n:"Aadi Saikumar",f:["Prema Kavali","Lovely","Rough"]},{n:"Nivetha Thomas",f:["Gentleman","Ninnu Kori","Jai Lava Kusa","Brochevarevarura"]},{n:"Krithi Shetty",f:["Uppena","Shyam Singha Roy","Bangarraju"]},{n:"Shriya Saran",f:["Nuvvu Nenu","Santosham","Chatrapathi"]},{n:"Genelia",f:["Sye","Bommarillu","Happy"]},{n:"Anjali",f:["Seethamma Vakitlo Sirimalle Chettu","Geethanjali","Vakeel Saab"]},{n:"Raashii Khanna",f:["Bengal Tiger","Supreme","Tholi Prema"]},{n:"Lavanya Tripathi",f:["Andala Rakshasi","Bhale Bhale Magadivoy","Mister"]},{n:"Anupama Parameswaran",f:["A Aa","Rakshasudu","Karthikeya 2"]},{n:"Faria Abdullah",f:["Jathi Ratnalu","Like Share & Subscribe"]},{n:"Hansika",f:["Desamuduru","Kantri","Maska"]},{n:"Payal Rajput",f:["RX 100","Venky Mama","Disco Raja"]},{n:"Nabha Natesh",f:["Nannu Dochukunduvate","iSmart Shankar","Disco Raja"]},{n:"Pragya Jaiswal",f:["Kanche","Akhanda"]},{n:"Eesha Rebba",f:["Bhale Manchi Roju","Ami Thumi","Awe"]},{n:"Ruhani Sharma",f:["Chi La Sow","HIT","Dirty Hari"]},{n:"Meenakshi Chaudhary",f:["Khiladi","HIT 2","Lucky Baskhar"]},{n:"Charmme Kaur",f:["Anukokunda Oka Roju","Mantra"]},{n:"Vijayashanti",f:["Pratighatana","Karthavyam","Osey Ramulamma"]},{n:"Jayaprada",f:["Siri Siri Muvva","Adavi Ramudu","Sagara Sangamam"]},{n:"Jayasudha",f:["Idi Katha Kaadu","Meghasandesam"]},{n:"Soundarya",f:["Ammoru","Annamayya","Raja"]},{n:"SV Ranga Rao",f:["Pathala Bhairavi","Mayabazar","Nartanasala"]},{n:"Krishnam Raju",f:["Bobbili Brahmanna","Tandra Paparayudu"]},{n:"Mohan Babu",f:["Assembly Rowdy","Pedarayudu","Rayalaseema Ramanna Chowdary"]},{n:"Rajendra Prasad",f:["Ladies Tailor","Mayalodu","Aa Naluguru"]},{n:"Jagapathi Babu",f:["Peddarikam","Legend","Srimanthudu"]},{n:"Prakash Raj",f:["Antahpuram","Okkadu","Bommarillu","Attarintiki Daredi"]},{n:"Kota Srinivasa Rao",f:["Gaayam","Money","Aa Naluguru"]},{n:"Jaya Prakash Reddy",f:["Samarasimha Reddy","Narasimha Naidu"]},{n:"Sonu Sood",f:["Arundhati","Dookudu","Julayi"]},{n:"Sunil",f:["Arya","Maryada Ramanna","Poola Rangadu"]},{n:"Vennela Kishore",f:["Vennela","Bhale Bhale Magadivoy","F2"]},{n:"Priyadarshi",f:["Pelli Choopulu","Mallesham","Jathi Ratnalu","Balagam"]},{n:"Rahul Ramakrishna",f:["Arjun Reddy","Jathi Ratnalu"]},{n:"Rao Ramesh",f:["Seethamma Vakitlo Sirimalle Chettu","Rangasthalam","Jersey"]},{n:"Satya",f:["DJ Tillu","Tillu Square"]},{n:"Anasuya",f:["Rangasthalam","Pushpa"]}],yt={stars:{id:"stars",name:"Star Power",blurb:"The names everyone at the table already knows. Start here.",cards:Au},deep:{id:"deep",name:"Deep Cuts",blurb:"Character actors, comedians, veterans and the newer faces. For the film buffs.",cards:Ru},all:{id:"all",name:"Full House",blurb:"Every actor in both decks, shuffled together.",cards:[...Au,...Ru]}};yt.stars,yt.deep,yt.all;const Qt={BASE:15,FLOOR:3,QUESTION:1,WRONG:2,FILM:3};function Wl(t,e=Math.random){const n=[...t];for(let s=n.length-1;s>0;s--){const i=Math.floor(e()*(s+1));[n[s],n[i]]=[n[i],n[s]]}return n}function gf({questions:t=0,wrongGuesses:e=0,filmsShown:n=0}={}){const s=t*Qt.QUESTION+e*Qt.WRONG+n*Qt.FILM;return Math.max(Qt.FLOOR,Qt.BASE-s)}function Cy({solved:t,questions:e=0,wrongGuesses:n=0,filmsShown:s=0}={}){return t?gf({questions:e,wrongGuesses:n,filmsShown:s}):0}const Sy=["ask","guess","film","pass"],Ey=4,mf=["yes","no"];function _f(){return{turns:0,questions:0,wrongGuesses:0,filmsShown:0,solved:!1,score:0}}function hs(t={},e){return{..._f(),...t[e]??{}}}function Iy(t,e){const n=hs(t,e);return gf({questions:n.questions,wrongGuesses:n.wrongGuesses,filmsShown:n.filmsShown})}function Ty(t,e={},n={}){return t.map((s,i)=>{var r;return{uid:s,seat:i,name:((r=n[s])==null?void 0:r.name)??"",...hs(e,s)}}).filter(s=>s.solved).sort((s,i)=>i.score-s.score||s.turns-i.turns||s.seat-i.seat).map((s,i)=>({...s,place:i+1}))}class Ie extends Error{constructor(e,n){super(n),this.code=e}}function xy(t,e){var i,r,o,a;if(!t||t.status!=="playing")throw new Ie("not-playing","The game is not running.");if((i=t.turn)!=null&&i.pending&&e.type!=="ask")throw new Ie("awaiting-answer","Wait for your question to be answered.");const s=(t.order??[])[((r=t.turn)==null?void 0:r.seat)??-1];if(!s)throw new Ie("no-turn","Nobody is on turn.");if(e.by!==s)throw new Ie("not-your-turn","It is not your turn.");if(!Sy.includes(e.type))throw new Ie("bad-action","Unknown action.");if(e.type==="ask"){if(!String(e.question??"").trim())throw new Ie("empty-question","Type the question you asked.");if(!mf.includes(e.answer))throw new Ie("bad-answer","The answer must be yes or no.")}if(e.type!=="pass"&&e.type==="film"){const l=(o=t.secrets)==null?void 0:o[s],c=hs(t.progress,s).filmsShown;if(!l||c>=(((a=l.films)==null?void 0:a.length)??0))throw new Ie("no-films","No films left to reveal.")}}function fn(t,e,n){var U,W,z,G;xy(t,e);const{nextSeat:s,isGameOver:i}=n,r=t.order??[],o=t.turn.seat,a=r[o],l=hs(t.progress,a);e.type!=="pass"&&(l.turns+=1);const c={seat:o,uid:a,name:((W=(U=t.players)==null?void 0:U[a])==null?void 0:W.name)??"",type:e.type,at:e.at??0};if(e.type==="ask"&&(l.questions+=1,c.question=String(e.question).trim().slice(0,140),c.answer=e.answer),e.type==="film"){const A=t.secrets[a].films[l.filmsShown];l.filmsShown+=1,c.film=A}e.type==="guess"&&(c.guess=String(e.guess??"").trim().slice(0,60),c.correct=!!e.correct,e.correct?(l.solved=!0,l.score=Cy({solved:!0,questions:l.questions,wrongGuesses:l.wrongGuesses,filmsShown:l.filmsShown}),c.actor=t.secrets[a].actor):l.wrongGuesses+=1);const u={...t.progress,[a]:l},h=s(r,u,o)??o,d=h<=o,y=((z=t.turn)==null?void 0:z.round)??1,v=d?y+1:y,_=((G=t.settings)==null?void 0:G.rounds)??Ey,b=v>_,k=i(r,u)||b;return{...t,progress:u,history:[...t.history??[],c],status:k?"done":"playing",turn:{seat:k?o:h,pending:null,round:k?y:v,deadline:k?null:Vl(t,e.at)}}}function Vl(t,e=Date.now()){var s;const n=((s=t.settings)==null?void 0:s.turnSeconds)??0;return n>0?(e||Date.now())+n*1e3:null}function ky(t,e=Date.now()){var s;const n=(s=t==null?void 0:t.turn)==null?void 0:s.deadline;return!!n&&e>n&&t.status==="playing"}function yf(t,e,n){const{shuffle:s}=n,i=t.order??[];if(i.length<3)throw new Ie("too-few","You need at least 3 players.");if(i.length>((e==null?void 0:e.length)??0))throw new Ie("deck-too-small","Deck too small.");const r=s(e).slice(0,i.length),o={},a={};return i.forEach((l,c)=>{o[l]={actor:r[c].n,films:[...r[c].f]},a[l]=_f()}),{...t,status:"playing",secrets:o,progress:a,history:[],turn:{seat:0,pending:null,round:1,deadline:Vl(t)}}}function Za(t,{by:e,question:n,answererUid:s,at:i=0}){var a,l;if(!t||t.status!=="playing")throw new Ie("not-playing","The game is not running.");const r=(t.order??[])[((a=t.turn)==null?void 0:a.seat)??-1];if(!r||e!==r)throw new Ie("not-your-turn","It is not your turn.");if((l=t.turn)!=null&&l.pending)throw new Ie("already-asking","You already have a question out.");const o=String(n??"").trim();if(!o)throw new Ie("empty-question","Type the question you asked.");if(!s||s===e)throw new Ie("bad-answerer","Someone else must answer.");return{...t,turn:{...t.turn,pending:{question:o.slice(0,140),askerUid:e,answererUid:s,at:i}}}}function el(t,{by:e,answer:n,at:s=0},i){var a;const r=(a=t==null?void 0:t.turn)==null?void 0:a.pending;if(!r)throw new Ie("nothing-pending","There is no question waiting.");if(e!==r.answererUid)throw new Ie("not-answerer","Someone else is answering.");if(!mf.includes(n))throw new Ie("bad-answer","The answer must be yes or no.");const o={...t,turn:{...t.turn,pending:null}};return fn(o,{by:r.askerUid,type:"ask",question:r.question,answer:n,at:s},i)}function vf(t,{by:e}){var s;const n=(s=t==null?void 0:t.turn)==null?void 0:s.pending;if(!n)throw new Ie("nothing-pending","There is no question waiting.");if(e!==n.answererUid)throw new Ie("not-answerer","Someone else is answering.");return{...t,turn:{...t.turn,pending:null}}}function bf(t,{by:e,uid:n},s){var y,v,_,b,k,U,W,z,G;if(e!==t.hostId)throw new Ie("not-host","Only the host can remove a player.");if(n===t.hostId)throw new Ie("not-self","You cannot remove yourself.");if(!((y=t.players)!=null&&y[n]))throw new Ie("no-player","They have already left.");const i={...t.players};delete i[n];const r=(t.order??[]).filter(A=>A!==n),o={...t.progress};delete o[n];const a={...t.secrets};delete a[n];const l={...t,players:i,order:r,progress:o,secrets:a};if(t.status!=="playing")return l;if(r.length<3)return{...l,status:"done",turn:{...t.turn,pending:null}};const c=((_=t.order)==null?void 0:_[(v=t.turn)==null?void 0:v.seat])===n,u=((k=(b=t.turn)==null?void 0:b.pending)==null?void 0:k.answererUid)===n,h=((W=(U=t.turn)==null?void 0:U.pending)==null?void 0:W.askerUid)===n;let d=((z=t.turn)==null?void 0:z.seat)??0;return(c||d>=r.length)&&(d=s.nextSeat(r,o,Math.min(d,r.length-1)-1)??0),{...l,status:s.isGameOver(r,o)?"done":"playing",turn:{seat:d,pending:c||u||h?null:t.turn.pending,round:((G=t.turn)==null?void 0:G.round)??1,deadline:Vl(t)}}}const tl="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",jl=6,Er=3,Ay=8;function wf(t=Math.random){let e="";for(let n=0;n<jl;n++)e+=tl[Math.floor(t()*tl.length)];return e}function Ry(t){return typeof t!="string"||t.length!==jl?!1:[...t].every(e=>tl.includes(e))}function Py(t){return String(t??"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,jl)}function nl(t={}){return Object.entries(t).map(([e,n])=>({uid:e,joinedAt:(n==null?void 0:n.joinedAt)??0})).sort((e,n)=>e.joinedAt-n.joinedAt||(e.uid<n.uid?-1:1)).map(e=>e.uid)}function Cf(t){return t<=4?t-1:t-2}function Sf(t,e={},n=-1){var i;const s=t.length;for(let r=1;r<=s;r++){const o=(n+r+s)%s;if(!((i=e[t[o]])!=null&&i.solved))return o}return null}function Jr(t,e){return t.length<2?null:(e+1)%t.length}function Ef(t,e={}){return t.filter(s=>{var i;return(i=e[s])==null?void 0:i.solved}).length>=Cf(t.length)?!0:t.every(s=>{var i;return(i=e[s])==null?void 0:i.solved})}const Pu=["Rahul","Priya","Arun","Sneha","Kiran","Divya","Teja"],ln={nextSeat:Sf,isGameOver:Ef,shuffle:Wl},Nu=[{build:(t,e)=>{const n=e[Math.floor(Math.random()*e.length)],s=n.f[Math.floor(Math.random()*n.f.length)];return{question:`Was I in ${s}?`,truth:t.f.includes(s)}}},{build:t=>({question:"Do I have more than two films listed?",truth:t.f.length>2})},{build:t=>({question:"Does my name start with a letter before M?",truth:t.n[0].toUpperCase()<"M"})},{build:t=>({question:"Am I one of the big household names?",truth:yt.stars.cards.some(e=>e.n===t.n)})},{build:t=>({question:"Is my name one word?",truth:!t.n.includes(" ")})}];function Ny({myName:t="You",botCount:e=5,packs:n=["stars","deep"],settings:s={rounds:4,turnSeconds:0},speed:i=1700}={}){const r=new Set;let o=null,a=null,l=!1;const c="u0",u=()=>{const A=n.flatMap(j=>{var N;return((N=yt[j])==null?void 0:N.cards)??[]});return A.length?A:yt.all.cards},h=()=>{const A=y();r.forEach(j=>j(A))};function d(A){o=A,h(),W()}function y(){if(!o)return null;const A=o.status==="done",j={};for(const[N,H]of Object.entries(o.secrets??{}))(N!==c||A)&&(j[N]=H);return{...o,secrets:j}}function v(){const A={[c]:{name:t,joinedAt:Date.now()}};o={code:wf(),status:"lobby",hostId:c,settings:s,players:A,order:[c],progress:{},secrets:{},history:[],turn:{seat:0,pending:null}},h();for(let j=0;j<e;j++)setTimeout(()=>{if(l||!o||o.status!=="lobby")return;const N=`b${j}`,H={...o.players,[N]:{name:Pu[j%Pu.length],joinedAt:Date.now()+j}};d({...o,players:H,order:nl(H)})},600+j*750);return o.code}function _(){d(yf(o,u(),ln))}const b=()=>{var A;return(A=o==null?void 0:o.order)==null?void 0:A[o.turn.seat]},k=()=>{var A;return(A=o==null?void 0:o.order)==null?void 0:A[Jr(o.order,o.turn.seat)]},U={me:c,get code(){return(o==null?void 0:o.code)??""},subscribe(A){return r.add(A),A(y()),()=>r.delete(A)},create:v,join(){throw new Error("Demo mode runs on this device only — drop ?demo=1 to join a real room.")},start:_,ask(A){d(Za(o,{by:c,question:A,answererUid:k(),at:Date.now()}))},answer(A){d(el(o,{by:c,answer:A,at:Date.now()},ln))},skipAnswer(){d(vf(o,{by:c}))},kick(A){d(bf(o,{by:c,uid:A},ln))},pass(){d(fn(o,{by:c,type:"pass",at:Date.now()},ln))},setSettings(A){d({...o,settings:{...o.settings,...A}})},guess(A){const j=String(A).trim().toLowerCase()===o.secrets[c].actor.toLowerCase();d(fn(o,{by:c,type:"guess",guess:A,correct:j,at:Date.now()},ln))},showFilm(){d(fn(o,{by:c,type:"film",at:Date.now()},ln))},leave(){},destroy(){l=!0,clearTimeout(a),r.clear()}};function W(){if(clearTimeout(a),l||!o||o.status!=="playing")return;const A=o.turn.pending;if(A&&A.answererUid!==c){a=setTimeout(()=>z(A),i*.7);return}if(A)return;const j=b();!j||j===c||(a=setTimeout(G,i))}function z(A){var N;if(l||((N=o==null?void 0:o.turn)==null?void 0:N.pending)!==A)return;const j=typeof A.truth=="boolean"?A.truth:Math.random()<.45;d(el(o,{by:A.answererUid,answer:j?"yes":"no",at:Date.now()},ln))}function G(){if(l||(o==null?void 0:o.status)!=="playing")return;const A=b();if(!A||A===c)return;const j=o.secrets[A],N=hs(o.progress,A),H=u(),se=Math.min(.55,.05+N.turns*.12);if(N.turns>=2&&Math.random()<se){const rt=Math.random()<.65,be=H[Math.floor(Math.random()*H.length)].n;d(fn(o,{by:A,type:"guess",guess:rt?j.actor:be,correct:rt,at:Date.now()},ln));return}if(N.filmsShown<j.films.length&&Math.random()<.18){d(fn(o,{by:A,type:"film",at:Date.now()},ln));return}const pe=Nu[Math.floor(Math.random()*Nu.length)],{question:B,truth:ye}=pe.build({n:j.actor,f:j.films},H),Fe=Za(o,{by:A,question:B,answererUid:o.order[Jr(o.order,o.turn.seat)],at:Date.now()});Fe.turn.pending.truth=ye,d(Fe)}return U}const My=()=>{};var Mu={};/**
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
 */const If={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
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
 */const F=function(t,e){if(!t)throw Qs(e)},Qs=function(t){return new Error("Firebase Database ("+If.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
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
 */const Tf=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Oy=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},zl={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,c=l?t[i+2]:0,u=r>>2,h=(r&3)<<4|a>>4;let d=(a&15)<<2|c>>6,y=c&63;l||(y=64,o||(d=64)),s.push(n[u],n[h],n[d],n[y])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Tf(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Oy(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const c=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||c==null||h==null)throw new Dy;const d=r<<2|a>>4;if(s.push(d),c!==64){const y=a<<4&240|c>>2;if(s.push(y),h!==64){const v=c<<6&192|h;s.push(v)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Dy extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const xf=function(t){const e=Tf(t);return zl.encodeByteArray(e,!0)},Qr=function(t){return xf(t).replace(/\./g,"")},Xr=function(t){try{return zl.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Ly(t){return kf(void 0,t)}function kf(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!Fy(n)||(t[n]=kf(t[n],e[n]));return t}function Fy(t){return t!=="__proto__"}/**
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
 */function Uy(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const $y=()=>Uy().__FIREBASE_DEFAULTS__,By=()=>{if(typeof process>"u"||typeof Mu>"u")return;const t=Mu.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Hy=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Wy=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Ou=new Set;function wa(t){Ou.has(t)||(Ou.add(t),console.warn(`[@firebase/util] ${t}`))}function Vy(t){if(typeof t!="string")return!1;const e=Wy.exec(t);if(!e)return!1;const n=Number(e[1]);return n>=1&&n<=65535}function jy(t){var n;if(!t||typeof t!="object"||Array.isArray(t))return;const e=t;if("forceEnvironment"in e&&(wa("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const s=typeof location<"u"&&location?location.hostname:(n=document.location)==null?void 0:n.hostname;if(!s||!Hy.test(s))wa(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${s||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const i of Object.keys(e.emulatorHosts)){const r=e.emulatorHosts[i];Vy(r)||(wa(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const zy=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Xr(t[1]);return e?jy(JSON.parse(e)):void 0},Kl=()=>{try{return My()||$y()||By()||zy()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Af=t=>{var e,n;return(n=(e=Kl())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},Ky=t=>{const e=Af(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},Rf=()=>{var t;return(t=Kl())==null?void 0:t.config},Pf=t=>{var e;return(e=Kl())==null?void 0:e[`_${t}`]};/**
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
 */function Gy(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...t};return[Qr(JSON.stringify(n)),Qr(JSON.stringify(o)),""].join(".")}/**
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
 */function gt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Gl(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(gt())}function qy(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Yy(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Nf(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Jy(){const t=gt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Qy(){return If.NODE_ADMIN===!0}function Xy(){try{return typeof indexedDB=="object"}catch{return!1}}function Zy(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)==null?void 0:r.message)||"")}}catch(n){e(n)}})}/**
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
 */const ev="FirebaseError";class Cn extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=ev,Object.setPrototypeOf(this,Cn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ir.prototype.create)}}class ir{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?tv(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new Cn(i,a,s)}}function tv(t,e){try{let n=0,s="";for(;n<t.length;){const i=t.indexOf("{$",n);if(i===-1){s+=t.substring(n);break}const r=t.indexOf("}",i+2);if(r===-1){s+=t.substring(n);break}const o=t.substring(i+2,r),a=e[o];s+=t.substring(n,i)+(a!=null?String(a):`<${o}?>`),n=r+1}return s}catch{return t}}/**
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
 */function Vi(t){return JSON.parse(t)}function Qe(t){return JSON.stringify(t)}/**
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
 */const Mf=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=Vi(Xr(r[0])||""),n=Vi(Xr(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},nv=function(t){const e=Mf(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},sv=function(t){const e=Mf(t).claims;return typeof e=="object"&&e.admin===!0};/**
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
 */function Vt(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function ds(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function Zr(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function eo(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function fs(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(Du(r)&&Du(o)){if(!fs(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function Du(t){return t!==null&&typeof t=="object"}/**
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
 */function Xs(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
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
 */class iv{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let h=0;h<16;h++)s[h]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let h=0;h<16;h++)s[h]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let h=16;h<80;h++){const d=s[h-3]^s[h-8]^s[h-14]^s[h-16];s[h]=(d<<1|d>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,u;for(let h=0;h<80;h++){h<40?h<20?(c=a^r&(o^a),u=1518500249):(c=r^o^a,u=1859775393):h<60?(c=r&o|a&(r|o),u=2400959708):(c=r^o^a,u=3395469782);const d=(i<<5|i>>>27)+c+l+u+s[h]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=d}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function rv(t,e){const n=new ov(t,e);return n.subscribe.bind(n)}class ov{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");av(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=Ca),i.error===void 0&&(i.error=Ca),i.complete===void 0&&(i.complete=Ca);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function av(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Ca(){}function Hs(t,e){return`${t} failed: ${e} argument `}/**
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
 */const lv=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,F(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Wo=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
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
 */function rr(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Of(t){return(await fetch(t,{credentials:"include"})).ok}class ps{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const es="[DEFAULT]";/**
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
 */class cv{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Ot;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(hv(e))try{this.getOrInitializeService({instanceIdentifier:es})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=es){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=es){return this.instances.has(e)}getOptions(e=es){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){const s=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(s)??new Set;i.add(e),this.onInitCallbacks.set(s,i);const r=this.instances.get(s);return r&&e(r,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:uv(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=es){return this.component?this.component.multipleInstances?e:es:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function uv(t){return t===es?void 0:t}function hv(t){return t.instantiationMode==="EAGER"}/**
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
 */class dv{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new cv(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Lu;(function(t){t.LAZY="LAZY",t.EAGER="EAGER",t.EXPLICIT="EXPLICIT"})(Lu||(Lu={}));var Fu;(function(t){t.PUBLIC="PUBLIC",t.PRIVATE="PRIVATE",t.VERSION="VERSION"})(Fu||(Fu={}));/**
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
 */var Ae;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Ae||(Ae={}));const fv={debug:Ae.DEBUG,verbose:Ae.VERBOSE,info:Ae.INFO,warn:Ae.WARN,error:Ae.ERROR,silent:Ae.SILENT},pv=Ae.INFO,gv={[Ae.DEBUG]:"log",[Ae.VERBOSE]:"log",[Ae.INFO]:"info",[Ae.WARN]:"warn",[Ae.ERROR]:"error"},mv=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=gv[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ql{constructor(e){this.name=e,this._logLevel=pv,this._logHandler=mv,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ae))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?fv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ae.DEBUG,...e),this._logHandler(this,Ae.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ae.VERBOSE,...e),this._logHandler(this,Ae.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ae.INFO,...e),this._logHandler(this,Ae.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ae.WARN,...e),this._logHandler(this,Ae.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ae.ERROR,...e),this._logHandler(this,Ae.ERROR,...e)}}const _v=(t,e)=>e.some(n=>t instanceof n);let Uu,$u;function yv(){return Uu||(Uu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function vv(){return $u||($u=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Df=new WeakMap,sl=new WeakMap,Lf=new WeakMap,Sa=new WeakMap,Yl=new WeakMap;function bv(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(On(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Df.set(n,t)}).catch(()=>{}),Yl.set(e,t),e}function wv(t){if(sl.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});sl.set(t,e)}let il={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return sl.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Lf.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return On(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Cv(t){il=t(il)}function Sv(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Ea(this),e,...n);return Lf.set(s,e.sort?e.sort():[e]),On(s)}:vv().includes(t)?function(...e){return t.apply(Ea(this),e),On(Df.get(this))}:function(...e){return On(t.apply(Ea(this),e))}}function Ev(t){return typeof t=="function"?Sv(t):(t instanceof IDBTransaction&&wv(t),_v(t,yv())?new Proxy(t,il):t)}function On(t){if(t instanceof IDBRequest)return bv(t);if(Sa.has(t))return Sa.get(t);const e=Ev(t);return e!==t&&(Sa.set(t,e),Yl.set(e,t)),e}const Ea=t=>Yl.get(t);function Iv(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=On(o);return s&&o.addEventListener("upgradeneeded",l=>{s(On(o.result),l.oldVersion,l.newVersion,On(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",c=>i(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const Tv=["get","getKey","getAll","getAllKeys","count"],xv=["put","add","delete","clear"],Ia=new Map;function Bu(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Ia.get(e))return Ia.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=xv.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||Tv.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),i&&l.done]))[0]};return Ia.set(e,r),r}Cv(t=>({...t,get:(e,n,s)=>Bu(e,n)||t.get(e,n,s),has:(e,n)=>!!Bu(e,n)||t.has(e,n)}));/**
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
 */class kv{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Av(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Av(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const rl="@firebase/app",Hu="0.16.8";/**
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
 */const nn=new ql("@firebase/app"),Rv="@firebase/app-compat",Pv="@firebase/analytics-compat",Nv="@firebase/analytics",Mv="@firebase/app-check-compat",Ov="@firebase/app-check",Dv="@firebase/auth",Lv="@firebase/auth-compat",Fv="@firebase/crashlytics",Uv="@firebase/database",$v="@firebase/data-connect",Bv="@firebase/database-compat",Hv="@firebase/functions",Wv="@firebase/functions-compat",Vv="@firebase/installations",jv="@firebase/installations-compat",zv="@firebase/messaging",Kv="@firebase/messaging-compat",Gv="@firebase/performance",qv="@firebase/performance-compat",Yv="@firebase/remote-config",Jv="@firebase/remote-config-compat",Qv="@firebase/storage",Xv="@firebase/storage-compat",Zv="@firebase/firestore",eb="@firebase/ai",tb="@firebase/firestore-compat",nb="firebase",sb="13.5.0";/**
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
 */const ol="[DEFAULT]",ib={[rl]:"fire-core",[Rv]:"fire-core-compat",[Nv]:"fire-analytics",[Pv]:"fire-analytics-compat",[Ov]:"fire-app-check",[Mv]:"fire-app-check-compat",[Dv]:"fire-auth",[Lv]:"fire-auth-compat",[Fv]:"fire-cls",[Uv]:"fire-rtdb",[$v]:"fire-data-connect",[Bv]:"fire-rtdb-compat",[Hv]:"fire-fn",[Wv]:"fire-fn-compat",[Vv]:"fire-iid",[jv]:"fire-iid-compat",[zv]:"fire-fcm",[Kv]:"fire-fcm-compat",[Gv]:"fire-perf",[qv]:"fire-perf-compat",[Yv]:"fire-rc",[Jv]:"fire-rc-compat",[Qv]:"fire-gcs",[Xv]:"fire-gcs-compat",[Zv]:"fire-fst",[tb]:"fire-fst-compat",[eb]:"fire-vertex","fire-js":"fire-js",[nb]:"fire-js-all"};/**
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
 */const ji=new Map,rb=new Map,al=new Map;function Wu(t,e){try{t.container.addComponent(e)}catch(n){nn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ws(t){const e=t.name;if(al.has(e))return nn.debug(`There were multiple attempts to register component ${e}.`),!1;al.set(e,t);for(const n of ji.values())Wu(n,t);for(const n of rb.values())Wu(n,t);return!0}function Jl(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Dt(t){return t==null?!1:t.settings!==void 0}/**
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
 */const ob={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},pn=new ir("app","Firebase",ob);/**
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
 */class ab{constructor(e,n,s){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new ps("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw pn.create("app-deleted",{appName:this._name})}}/**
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
 */const Zs=sb;function Ff(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s={name:ol,automaticDataCollectionEnabled:!0,...e},i=s.name;if(typeof i!="string"||!i)throw pn.create("bad-app-name",{appName:String(i)});if(n||(n=Rf()),!n)throw pn.create("no-options");const r=ji.get(i);if(r)if(fs(n,r.options)){if(fs(s,r.config))return r;throw pn.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(s)})}else throw pn.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(n)});const o=new dv(i);for(const l of al.values())o.addComponent(l);const a=new ab(n,s,o);return ji.set(i,a),a}function Uf(t=ol){const e=ji.get(t);if(!e&&t===ol&&Rf())return Ff();if(!e)throw pn.create("no-app",{appName:t});return e}function lb(){return Array.from(ji.values())}function Dn(t,e,n){let s=ib[t]??t;n&&(s+=`-${n}`);const i=s.match(/\s|\//),r=e.match(/\s|\//);if(i||r){const o=[`Unable to register library "${s}" with version "${e}":`];i&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),nn.warn(o.join(" "));return}Ws(new ps(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const cb="firebase-heartbeat-database",ub=1,zi="firebase-heartbeat-store";let Ta=null;function $f(){return Ta||(Ta=Iv(cb,ub,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(zi)}catch(n){console.warn(n)}}}}).catch(t=>{throw pn.create("idb-open",{originalErrorMessage:t.message})})),Ta}async function hb(t){try{const n=(await $f()).transaction(zi),s=await n.objectStore(zi).get(Bf(t));return await n.done,s}catch(e){if(e instanceof Cn)nn.warn(e.message);else{const n=pn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});nn.warn(n.message)}}}async function Vu(t,e){try{const s=(await $f()).transaction(zi,"readwrite");await s.objectStore(zi).put(e,Bf(t)),await s.done}catch(n){if(n instanceof Cn)nn.warn(n.message);else{const s=pn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});nn.warn(s.message)}}}function Bf(t){return`${t.name}!${t.options.appId}`}/**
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
 */const db=1024,fb=30;class pb{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new mb(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=ju();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>fb){const o=_b(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){nn.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=ju(),{heartbeatsToSend:s,unsentEntries:i}=gb(this._heartbeatsCache.heartbeats),r=Qr(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return nn.warn(n),""}}}function ju(){return new Date().toISOString().substring(0,10)}function gb(t,e=db){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),zu(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),zu(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class mb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Xy()?Zy().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await hb(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Vu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Vu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function zu(t){return Qr(JSON.stringify({version:2,heartbeats:t})).length}function _b(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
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
 */function yb(t){Ws(new ps("platform-logger",e=>new kv(e),"PRIVATE")),Ws(new ps("heartbeat",e=>new pb(e),"PRIVATE")),Dn(rl,Hu,t),Dn(rl,Hu,"esm2020"),Dn("fire-js","")}/**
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
 */const ll="firebase-js-sdk-policy",vb=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Ir,Hf=!1;function Wf(t){if(!vb.some(n=>t.startsWith(n)&&(t.length===n.length||t.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${t}`);return t}function bb(){if(Ir===void 0){Ir=null;const t=typeof window<"u"?window.trustedTypes:void 0;if(t!=null&&t.createPolicy)try{Ir=t.createPolicy(ll,{createScriptURL:Wf})}catch{Hf=!0}}return Ir}function wb(t,e){Wf(e);const n=bb();if(n){t.src=n.createScriptURL(e);return}try{t.src=e}catch(s){throw Hf&&nn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${ll}" Trusted Types policy. To fix this, add "${ll}" to the trusted-types directive of the page's Content-Security-Policy.`),s}}/**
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
 */yb("");var Cb="firebase",Sb="13.5.1";/**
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
 */Dn(Cb,Sb,"app");function Vf(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const Eb=Vf,jf=new ir("auth","Firebase",Vf());/**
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
 */const to=new ql("@firebase/auth");function Ti(t,...e){to.logLevel<=Ae.WARN&&to.warn(`Auth (${Zs}): ${t}`,...e)}function Or(t,...e){to.logLevel<=Ae.ERROR&&to.error(`Auth (${Zs}): ${t}`,...e)}/**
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
 */function Gn(t,...e){throw Ql(t,...e)}function Bt(t,...e){return Ql(t,...e)}function no(t,e,n){const s={...Eb(),[e]:n};return new ir("auth","Firebase",s).create(e,{appName:t.name})}function Ln(t){return no(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Ql(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return jf.create(t,...e)}function ee(t,e,...n){if(!t)throw Ql(e,...n)}function gn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Or(e),new Error(e)}function gs(t,e){t||gn(e)}/**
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
 */function cl(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function Ib(){return Ku()==="http:"||Ku()==="https:"}function Ku(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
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
 */function Tb(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Ib()||Yy()||"connection"in navigator)?navigator.onLine:!0}function xb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class or{constructor(e,n){this.shortDelay=e,this.longDelay=n,gs(n>e,"Short delay should be less than long delay!"),this.isMobile=Gl()||Nf()}get(){return Tb()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Xl(t,e){gs(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class zf{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;gn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;gn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;gn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const kb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Ab=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Rb=new or(3e4,6e4),Kf=new WeakMap;function Pb(t){return t instanceof Cn?Kf.get(t):void 0}function Vo(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function ei(t,e,n,s,i={}){return Gf(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=Xs({...o,key:t.config.apiKey}).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const c={method:e,headers:l,...r};return qy()||(c.referrerPolicy="strict-origin-when-cross-origin"),t.emulatorConfig&&rr(t.emulatorConfig.host)&&(c.credentials="include"),zf.fetch()(await Yf(t,t.config.apiHost,n,a),c)})}async function Gf(t,e,n){t._canInitEmulator=!1;const s={...kb,...e};try{const i=new Nb(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Tr(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,c]=a.split(" : ");let u;if(l==="FEDERATED_USER_ID_ALREADY_LINKED")u=Tr(t,"credential-already-in-use",o);else if(l==="EMAIL_EXISTS")u=Tr(t,"email-already-in-use",o);else if(l==="USER_DISABLED")u=Tr(t,"user-disabled",o);else{const h=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");u=c?no(t,h,c):Bt(t,h)}throw r.ok||Kf.set(u,r.status),u}}catch(i){if(i instanceof Cn)throw i;Gn(t,"network-request-failed",{message:String(i)})}}async function qf(t,e,n,s,i={}){const r=await ei(t,e,n,s,i);return"mfaPendingCredential"in r&&Gn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function Yf(t,e,n,s){const i=`${e}${n}?${s}`,r=t,o=r.config.emulator?Xl(t.config,i):`${t.config.apiScheme}://${i}`;return Ab.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}class Nb{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Bt(this.auth,"network-request-failed")),Rb.get())})}}function Tr(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=Bt(t,e,s);return i.customData._tokenResponse=n,i}/**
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
 */async function Mb(t,e){return ei(t,"POST","/v1/accounts:delete",e)}async function so(t,e){return ei(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function xi(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Ob(t,e=!1){const n=at(t),s=await n.getIdToken(e),i=Zl(s);ee(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:i,token:s,authTime:xi(xa(i.auth_time)),issuedAtTime:xi(xa(i.iat)),expirationTime:xi(xa(i.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function xa(t){return Number(t)*1e3}function Zl(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Or("JWT malformed, contained fewer than 3 sections"),null;try{const i=Xr(n);return i?JSON.parse(i):(Or("Failed to decode base64 JWT payload"),null)}catch(i){return Or("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function Gu(t){const e=Zl(t);return ee(e,"internal-error"),ee(typeof e.exp<"u","internal-error"),ee(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Ki(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw ec(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function ec(t){return t instanceof Cn?t.code==="auth/user-disabled"||t.code==="auth/user-token-expired":!1}/**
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
 */class Db{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e,n=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const s=this.getInterval(n);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},s)}isRetryableError(e){if(ec(e))return!1;const n=e==null?void 0:e.code;if(n==="auth/network-request-failed"||n==="auth/too-many-requests"||n==="auth/quota-exceeded"||n==="auth/try-again-later")return!0;const s=Pb(e);return s!==void 0&&(s===429||s>=500&&s<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(n){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(n)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}/**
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
 */class ul{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=xi(this.lastLoginAt),this.creationTime=xi(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function io(t){var h;const e=t.auth,n=await t.getIdToken(),s=await Ki(t,so(e,{idToken:n}));ee(s==null?void 0:s.users.length,e,"internal-error");const i=s.users[0];t._notifyReloadListener(i);const r=(h=i.providerUserInfo)!=null&&h.length?Jf(i.providerUserInfo):[],o=Fb(t.providerData,r),a=t.isAnonymous,l=!(t.email&&i.passwordHash)&&!(o!=null&&o.length),c=a?l:!1,u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new ul(i.createdAt,i.lastLoginAt),isAnonymous:c};Object.assign(t,u)}async function Lb(t){const e=at(t);await io(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Fb(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Jf(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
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
 */async function Ub(t,e){const n=await Gf(t,{},async()=>{const s=Xs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=await Yf(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:s};return t.emulatorConfig&&rr(t.emulatorConfig.host)&&(l.credentials="include"),zf.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function $b(t,e){return ei(t,"POST","/v2/accounts:revokeToken",Vo(t,e))}/**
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
 */class Os{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){ee(e.idToken,"internal-error"),ee(typeof e.idToken<"u","internal-error"),ee(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Gu(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ee(e.length!==0,"internal-error");const n=Gu(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ee(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await Ub(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Os;return s&&(ee(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(ee(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(ee(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Os,this.toJSON())}_performRefresh(){return gn("not implemented")}}/**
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
 */function En(t,e){ee(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class kt{constructor({uid:e,auth:n,stsTokenManager:s,...i}){this.providerId="firebase",this.proactiveRefresh=new Db(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new ul(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await Ki(this,this.stsTokenManager.getToken(this.auth,e));if(ee(n,this.auth,"internal-error"),this.accessToken!==n){this.accessToken=n;try{await this.auth._persistUserIfCurrent(this)}catch(s){Ti(`Failed to persist refreshed token: ${s}`)}this.auth._notifyListenersIfCurrent(this)}return n}getIdTokenResult(e){return Ob(this,e)}reload(){return Lb(this)}_assign(e){this!==e&&(ee(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const n=new kt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){ee(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await io(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Dt(this.auth.app))return Promise.reject(Ln(this.auth));const e=await this.getIdToken();return await Ki(this,Mb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const s=n.displayName??void 0,i=n.email??void 0,r=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,l=n._redirectEventId??void 0,c=n.createdAt??void 0,u=n.lastLoginAt??void 0,{uid:h,emailVerified:d,isAnonymous:y,providerData:v,stsTokenManager:_}=n;ee(h&&_,e,"internal-error");const b=Os.fromJSON(this.name,_);ee(typeof h=="string",e,"internal-error"),En(s,e.name),En(i,e.name),ee(typeof d=="boolean",e,"internal-error"),ee(typeof y=="boolean",e,"internal-error"),En(r,e.name),En(o,e.name),En(a,e.name),En(l,e.name),En(c,e.name),En(u,e.name);const k=new kt({uid:h,auth:e,email:i,emailVerified:d,displayName:s,isAnonymous:y,photoURL:o,phoneNumber:r,tenantId:a,stsTokenManager:b,createdAt:c,lastLoginAt:u});return v&&Array.isArray(v)&&(k.providerData=v.map(U=>({...U}))),l&&(k._redirectEventId=l),k}static async _fromIdTokenResponse(e,n,s=!1){const i=new Os;i.updateFromServerResponse(n);const r=new kt({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await io(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];ee(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?Jf(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(r!=null&&r.length),a=new Os;a.updateFromIdToken(s);const l=new kt({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),c={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new ul(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(r!=null&&r.length)};return Object.assign(l,c),l}}/**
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
 */const qu=new Map;function mn(t){gs(t instanceof Function,"Expected a class definition");let e=qu.get(t);return e?(gs(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,qu.set(t,e),e)}/**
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
 */class Qf{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Qf.type="NONE";const Yu=Qf;/**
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
 */function Dr(t,e,n){return`firebase:${t}:${e}:${n}`}class us{constructor(e,n,s,i=null){this.persistence=e,this.auth=n,this.userKey=s;const{config:r,name:o}=this.auth;this.fullUserKey=Dr(this.userKey,r.apiKey,o),this.fullPersistenceKey=Dr("persistence",r.apiKey,o),this.initialUser=i,this.boundEventHandler=()=>{Promise.resolve(n._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const n=await this.persistence._setIf(this.fullUserKey,e.toJSON(),i=>typeof i=="object"&&i!==null&&i.uid===e.uid);if(n.persisted)return{persisted:!0};const s=n.existingValue??null;if(!s||typeof s!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:kt._fromJSON(this.auth,s)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await so(this.auth,{idToken:e}).catch(()=>{});return n?kt._fromGetAccountInfoResponse(this.auth,n,e):null}return kt._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,n,s="authUser"){if(!n.length)return new us(mn(Yu),e,s);const i=Dr(s,e.config.apiKey,e.name);let r=null,o=null;const a=new Set;for(const v of n){let _=null;try{_=await v._get(i)}catch{a.add(v);continue}if(_)try{let b;if(typeof _=="string"){const k=await so(e,{idToken:_}).catch(()=>{});if(!k)break;b=await kt._fromGetAccountInfoResponse(e,k,_)}else b=kt._fromJSON(e,_);r=b,o=v;break}catch{}}const l=new Set,c=(await Promise.all(n.map(async v=>{try{if(v._probeAvailability){const{available:_,timedOut:b}=await v._probeAvailability();if(_)return v;b&&(a.add(v),l.add(v));return}if(await v._isAvailable())return v}catch{return}}))).filter(v=>v);let u=c[0]||mn(Yu),h=null;o&&r&&(o!==u&&(h=r),u=o);const d=l.has(u)?r:null,y=c.filter(v=>v._shouldAllowMigration);return!u._shouldAllowMigration||!y.length&&!l.has(u)?new us(u,e,s,d):(l.has(u)||(u=y[0],h&&await u._set(i,h.toJSON())),await Promise.all(n.map(async v=>{if(v!==u&&!a.has(v))try{await v._remove(i)}catch{}})),new us(u,e,s,d))}}/**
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
 */function Ju(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(tp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Xf(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(sp(e))return"Blackberry";if(ip(e))return"Webos";if(Zf(e))return"Safari";if((e.includes("chrome/")||ep(e))&&!e.includes("edge/"))return"Chrome";if(np(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Xf(t=gt()){return/firefox\//i.test(t)}function Zf(t=gt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function ep(t=gt()){return/crios\//i.test(t)}function tp(t=gt()){return/iemobile/i.test(t)}function np(t=gt()){return/android/i.test(t)}function sp(t=gt()){return/blackberry/i.test(t)}function ip(t=gt()){return/webos/i.test(t)}function tc(t=gt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Bb(t=gt()){var e;return tc(t)&&!!((e=window.navigator)!=null&&e.standalone)}function Hb(){return Jy()&&document.documentMode===10}function rp(t=gt()){return tc(t)||np(t)||ip(t)||sp(t)||/windows phone/i.test(t)||tp(t)}/**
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
 */function op(t,e=[]){let n;switch(t){case"Browser":n=Ju(gt());break;case"Worker":n=`${Ju(gt())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Zs}/${s}`}/**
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
 */class Wb{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function Vb(t,e={}){return ei(t,"GET","/v2/passwordPolicy",Vo(t,e))}/**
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
 */const jb=6;class zb{constructor(e){var s;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??jb,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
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
 */class Kb{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Qu(this),this.idTokenSubscription=new Qu(this),this.beforeStateQueue=new Wb(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=jf,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=mn(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted){try{this.persistenceManager=await us.create(this,e)}catch(o){Ti(`Failed to initialize persistence: ${o}`),this.persistenceManager=await us.create(this,[])}finally{(s=this._resolvePersistenceManagerAvailable)==null||s.call(this)}if(!this._deleted){if((i=this._popupRedirectResolver)!=null&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(n)}catch(o){Ti(`Failed to initialize current user: ${o}`)}this.lastNotifiedUid=((r=this.currentUser)==null?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const n=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!n)){if(this.currentUser&&n&&this.currentUser.uid===n.uid){const s=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(n),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){s!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}n&&ee(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const n=await so(this,{idToken:e}),s=await kt._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var o;if(Dt(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const n=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),s=n?JSON.stringify(n.toJSON()):null;let i=n,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(o=this.redirectUser)==null?void 0:o._redirectEventId,l=i==null?void 0:i._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&(c!=null&&c.user)&&(i=c.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i,i===n?s:null):this.directlySetCurrentUser(null)}return ee(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i,!1,i===n):this.reloadAndSetCurrentUserOrClear(i,i===n?s:null)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e,n=null){try{await io(e)}catch(r){if(ec(r))return this.directlySetCurrentUser(null)}const s=n!==null,i=s&&JSON.stringify(e.toJSON())===n;return!s||i?this.directlySetCurrentUser(e,!1,i):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=xb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Dt(this.app))return Promise.reject(Ln(this));const n=e?at(e):null;return n&&ee(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ee(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Dt(this.app)?Promise.reject(Ln(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Dt(this.app)?Promise.reject(Ln(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(mn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Vb(this),n=new zb(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ir("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await $b(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&mn(e)||this._popupRedirectResolver;ee(n,this,"argument-error"),this.redirectPersistenceManager=await us.create(this,[mn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)==null?void 0:s._redirectEventId)===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let n;try{n=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(s){const i=(s==null?void 0:s.message)||String(s),r=no(this,"internal-error",`An internal AuthError has occurred: ${i}`);throw r.customData={originalError:s},r}if(!(this._deleted||e!==this.currentUser)&&!n.persisted){const s=n.storedUser??null;s&&ee(this.tenantId===s.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(s,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(ee(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}).catch(l=>{if(!o)if(typeof n!="function"&&n.error)n.error(l);else if(s)s(l);else throw l}),typeof n=="function"){const l=e.addObserver(n,s,i);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e,n=!1,s=!1){const i=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!n||s)&&i(),this.persistenceManager&&!s)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(r){const o=(r==null?void 0:r.message)||String(r),a=no(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:r},a}if(n&&!s){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}i()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ee(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=op(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var i;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((i=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:i.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){var n;if(Dt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&Ti(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function jo(t){return at(t)}class Qu{constructor(e){this.auth=e,this.observer=null,this.addObserver=rv(n=>this.observer=n)}get next(){return ee(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let nc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Gb(t){nc=t}function qb(t){return nc.loadJS(t)}function Yb(){return nc.gapiScript}function Jb(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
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
 */function Qb(t,e){const n=Jl(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(fs(r,e??{}))return i;Gn(i,"already-initialized")}return n.initialize({options:e})}function Xb(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(mn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function Zb(t,e,n){const s=jo(t);ee(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=ap(e),{host:o,port:a}=ew(e),l=a===null?"":`:${a}`,c={url:`${r}//${o}${l}/`},u=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){ee(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),ee(fs(c,s.config.emulator)&&fs(u,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=c,s.emulatorConfig=u,s.settings.appVerificationDisabledForTesting=!0,rr(o)?Of(`${r}//${o}${l}`):tw()}function ap(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function ew(t){const e=ap(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:Xu(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:Xu(o)}}}function Xu(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function tw(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class lp{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return gn("not implemented")}_getIdTokenResponse(e){return gn("not implemented")}_linkToIdToken(e,n){return gn("not implemented")}_getReauthenticationResolver(e){return gn("not implemented")}}/**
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
 */async function Ds(t,e){return qf(t,"POST","/v1/accounts:signInWithIdp",Vo(t,e))}/**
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
 */const nw="http://localhost";class ms extends lp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new ms(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Gn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i,...r}=n;if(!s||!i)return null;const o=new ms(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Ds(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,Ds(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Ds(e,n)}buildRequest(){const e={requestUri:nw,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Xs(n)}return e}}/**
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
 */class cp{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class ar extends cp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class kn extends ar{constructor(){super("facebook.com")}static credential(e){return ms._fromParams({providerId:kn.PROVIDER_ID,signInMethod:kn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return kn.credentialFromTaggedObject(e)}static credentialFromError(e){return kn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return kn.credential(e.oauthAccessToken)}catch{return null}}}kn.FACEBOOK_SIGN_IN_METHOD="facebook.com";kn.PROVIDER_ID="facebook.com";/**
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
 */class An extends ar{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return ms._fromParams({providerId:An.PROVIDER_ID,signInMethod:An.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return An.credentialFromTaggedObject(e)}static credentialFromError(e){return An.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return An.credential(n,s)}catch{return null}}}An.GOOGLE_SIGN_IN_METHOD="google.com";An.PROVIDER_ID="google.com";/**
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
 */class Rn extends ar{constructor(){super("github.com")}static credential(e){return ms._fromParams({providerId:Rn.PROVIDER_ID,signInMethod:Rn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Rn.credentialFromTaggedObject(e)}static credentialFromError(e){return Rn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Rn.credential(e.oauthAccessToken)}catch{return null}}}Rn.GITHUB_SIGN_IN_METHOD="github.com";Rn.PROVIDER_ID="github.com";/**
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
 */class Pn extends ar{constructor(){super("twitter.com")}static credential(e,n){return ms._fromParams({providerId:Pn.PROVIDER_ID,signInMethod:Pn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Pn.credentialFromTaggedObject(e)}static credentialFromError(e){return Pn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return Pn.credential(n,s)}catch{return null}}}Pn.TWITTER_SIGN_IN_METHOD="twitter.com";Pn.PROVIDER_ID="twitter.com";/**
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
 */async function sw(t,e){return qf(t,"POST","/v1/accounts:signUp",Vo(t,e))}/**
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
 */class Hn{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await kt._fromIdTokenResponse(e,s,i),o=Zu(s);return new Hn({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=Zu(s);return new Hn({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function Zu(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */async function iw(t){var i;if(Dt(t.app))return Promise.reject(Ln(t));const e=jo(t);if(await e._initializationPromise,(i=e.currentUser)!=null&&i.isAnonymous)return new Hn({user:e.currentUser,providerId:null,operationType:"signIn"});const n=await sw(e,{returnSecureToken:!0}),s=await Hn._fromIdTokenResponse(e,"signIn",n,!0);return await e._updateCurrentUser(s.user),s}/**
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
 */class ro extends Cn{constructor(e,n,s,i){super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,ro.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new ro(e,n,s,i)}}function up(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?ro._fromErrorAndOperation(t,r,e,s):r})}async function rw(t,e,n=!1){const s=await Ki(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Hn._forOperation(t,"link",s)}/**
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
 */async function ow(t,e,n=!1){const{auth:s}=t;if(Dt(s.app))return Promise.reject(Ln(s));const i="reauthenticate";try{const r=await Ki(t,up(s,i,e,t),n);ee(r.idToken,s,"internal-error");const o=Zl(r.idToken);ee(o,s,"internal-error");const{sub:a}=o;return ee(t.uid===a,s,"user-mismatch"),Hn._forOperation(t,i,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&Gn(s,"user-mismatch"),r}}/**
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
 */async function aw(t,e,n=!1){if(Dt(t.app))return Promise.reject(Ln(t));const s="signIn",i=await up(t,s,e),r=await Hn._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}function lw(t,e,n,s){return at(t).onIdTokenChanged(e,n,s)}function cw(t,e,n){return at(t).beforeAuthStateChanged(e,n)}function uw(t,e,n,s){return at(t).onAuthStateChanged(e,n,s)}const oo="__sak";/**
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
 */class hp{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(oo,"1"),this.storage.removeItem(oo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const hw=1e3,dw=10;class dp extends hp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=rp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);Hb()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,dw):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},hw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}dp.type="LOCAL";const fw=dp;/**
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
 */class fp extends hp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}fp.type="SESSION";const pp=fp;/**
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
 */function pw(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class zo{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new zo(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async c=>c(n.origin,r)),l=await pw(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}zo.receivers=[];/**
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
 */function sc(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class gw{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const c=sc("",20);i.port1.start();const u=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(h){const d=h;if(d.data.eventId===c)switch(d.data.status){case"ack":clearTimeout(u),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(d.data.response);break;default:clearTimeout(u),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Zt(){return window}function mw(t){Zt().location.href=t}/**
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
 */function gp(){return typeof Zt().WorkerGlobalScope<"u"&&typeof Zt().importScripts=="function"}async function _w(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function yw(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function vw(){return gp()?self:null}/**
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
 */const mp="firebaseLocalStorageDb",bw=1,Vs="firebaseLocalStorage",ao="fbase_key",eh="firebase:auth:idb",ww=800,Cw=3,th=800,lr=2500,Ls="DB_TIMEOUT";class cr{constructor(e){this.request=e}toPromise(e=lr){return new Promise((n,s)=>{let i=!1;const r=setTimeout(()=>{var o;if(!i){i=!0;try{(o=this.request.transaction)==null||o.abort()}catch{}s(new Error(Ls))}},e);this.request.addEventListener("success",()=>{i||(i=!0,clearTimeout(r),n(this.request.result))}),this.request.addEventListener("error",()=>{i||(i=!0,clearTimeout(r),s(this.request.error))})})}}function Ko(t,e){return t.transaction([Vs],e?"readwrite":"readonly").objectStore(Vs)}function Sw(){const t=indexedDB.deleteDatabase(mp);return new cr(t).toPromise()}function _p(){const t=indexedDB.open(mp,bw);return new Promise((e,n)=>{let s=!1;const i=setTimeout(()=>{s||(s=!0,n(new Error(Ls)))},lr);t.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(t.error))}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Vs,{keyPath:ao})}catch(o){s||(s=!0,clearTimeout(i),n(o))}}),t.addEventListener("success",async()=>{const r=t.result;if(s){r.close();return}if(clearTimeout(i),r.objectStoreNames.contains(Vs))s=!0,e(r);else{r.close();try{await Sw();const o=await _p();s=!0,e(o)}catch(o){s||(s=!0,n(o))}}})})}async function Ew(t,e,n,s=lr){const i=Ko(t,!0).put({[ao]:e,value:n});return new cr(i).toPromise(s)}async function Iw(t,e){const n=Ko(t,!1).get(e),s=await new cr(n).toPromise();return s===void 0?null:s.value}function Tw(t,e,n=lr){const s=Ko(t,!0).delete(e);return new cr(s).toPromise(n)}function xw(t){return t.error?t.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function nh(t,e){if(t===void 0)return!0;try{return JSON.stringify(t.value)!==JSON.stringify(e)}catch{return!0}}function ka(t,e,n,s=lr){const i=t.transaction([Vs],"readwrite"),r=i.objectStore(Vs);return new Promise((o,a)=>{let l=!1,c=!1,u={changed:!0,skipped:!1,existingValue:null};const h=setTimeout(()=>{if(!l){l=!0;try{i.abort()}catch{}a(new Error(Ls))}},s),d=v=>{l||(l=!0,clearTimeout(h),o(v))},y=v=>{l||(l=!0,clearTimeout(h),a(v))};try{i.addEventListener("complete",()=>{c&&d(u)}),i.addEventListener("error",()=>y(i.error??new Error("IndexedDB transaction error"))),i.addEventListener("abort",()=>y(xw(i)));const v=r.get(e);v.addEventListener("error",()=>y(v.error)),v.addEventListener("success",()=>{if(!l)try{const _=v.result,b=(_==null?void 0:_.value)??null,{request:k,changed:U}=n(r,_);if(!k){u={changed:!1,skipped:!0,existingValue:b},c=!0;return}u={changed:U,skipped:!1,existingValue:b},k.addEventListener("error",()=>y(k.error)),k.addEventListener("success",()=>{c=!0})}catch(_){try{i.abort()}catch{}y(_)}})}catch(v){y(v)}})}class yp{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=_p();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,n=()=>!0){let s=0;for(;;){if(!n())return;let i,r=null;try{const o=this._openDb();return r=this.dbPromise,i=await o,n()?await e(i):void 0}catch(o){if(i)i.close(),r&&this.dbPromise===r&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===r){const l=this.dbPromise;this.dbPromise=null;try{(await l).close()}catch{}}if(o instanceof Error&&o.message===Ls||!n()||s++>Cw)throw o}}}async initializeServiceWorkerMessaging(){return gp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=zo._getInstance(vw()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,s;if(this.activeServiceWorker=await _w(),!this.activeServiceWorker)return;this.sender=new gw(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(s=e[0])!=null&&s.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||yw()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await Ew(e,oo,"1",th),await Tw(e,oo,th)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Ls}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,n){return(await this._withPendingWrite(async()=>{const i=await this._withRetries(r=>ka(r,e,(o,a)=>({changed:nh(a,n),request:o.put({[ao]:e,value:n})})));return this.localCache[e]=n,i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,n,s){const i=await this._withPendingWrite(async()=>{const r=await this._withRetries(o=>ka(o,e,(a,l)=>{const c=(l==null?void 0:l.value)??null;return s(c)?{changed:nh(l,n),request:a.put({[ao]:e,value:n})}:{request:null,changed:!1}}));return this.localCache[e]=r.skipped?r.existingValue:n,r});return i.skipped?{persisted:!1,existingValue:i.existingValue}:(i.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const n=await this._withRetries(s=>Iw(s,e));return this.localCache[e]=n,n}catch(n){if(n instanceof Error&&n.message===Ls&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw n}}async _remove(e){return(await this._withPendingWrite(async()=>{const s=await this._withRetries(i=>ka(i,e,(r,o)=>({changed:o!==void 0,request:r.delete(e)})));return delete this.localCache[e],s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const n=await this._withRetries(r=>{const o=Ko(r,!1).getAll();return new cr(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!n)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const s=[],i=new Set;if(n.length!==0)for(const{fbase_key:r,value:o}of n)i.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(o)&&(this.notifyListeners(r,o),s.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!i.has(r)&&(this.notifyListeners(r,null),s.push(r));return s}catch(n){return!this.isClosing&&e===this.pollGeneration&&Ti(`Firebase Auth cross-tab polling failed with error: ${n}`),[]}}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(eh);return e.onmessage=n=>{var i;const s=(i=n.data)==null?void 0:i.key;typeof s=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,s)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const n=new BroadcastChannel(eh);try{n.postMessage({key:e})}finally{n.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},ww)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}yp.type="LOCAL";const kw=yp;new or(3e4,6e4);/**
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
 */function Aw(t,e){return e?mn(e):(ee(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class ic extends lp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Ds(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Ds(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Ds(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function Rw(t){return aw(t.auth,new ic(t),t.bypassAuthState)}function Pw(t){const{auth:e,user:n}=t;return ee(n,e,"internal-error"),ow(n,new ic(t),t.bypassAuthState)}async function Nw(t){const{auth:e,user:n}=t;return ee(n,e,"internal-error"),rw(n,new ic(t),t.bypassAuthState)}/**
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
 */class vp{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let c;try{c=await this.getIdpTask(a)(l)}catch(u){this.reject(u);return}this.resolve(c)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Rw;case"linkViaPopup":case"linkViaRedirect":return Nw;case"reauthViaPopup":case"reauthViaRedirect":return Pw;default:Gn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const Mw=new or(2e3,1e4);class ss extends vp{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,this.pollStopped=!1,ss.currentPopupAction&&ss.currentPopupAction.cancel(),ss.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ee(e,this.auth,"internal-error"),e}async onExecution(){gs(this.filter.length===1,"Popup operations only handle one event");const e=sc();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Bt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Bt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,ss.currentPopupAction===this&&(ss.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{var n,s;if(!this.pollStopped){if((s=(n=this.authWindow)==null?void 0:n.window)!=null&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Bt(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Mw.get())}};e()}}ss.currentPopupAction=null;/**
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
 */const Ow="pendingRedirect",Lr=new Map;class Dw extends vp{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Lr.get(this.auth._key());if(!e){try{const s=await Lw(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Lr.set(this.auth._key(),e)}return this.bypassAuthState||Lr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Lw(t,e){const n=$w(e),s=Uw(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function Fw(t,e){Lr.set(t._key(),e)}function Uw(t){return mn(t._redirectPersistence)}function $w(t){return Dr(Ow,t.config.apiKey,t.name)}async function Bw(t,e,n=!1){if(Dt(t.app))return Promise.reject(Ln(t));const s=jo(t),i=Aw(s,e),o=await new Dw(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const Hw=10*60*1e3;class Ww{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Vw(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!bp(e)){const i=((s=e.error.code)==null?void 0:s.split("auth/")[1])||"internal-error";n.onError(Bt(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Hw&&this.cachedEventUids.clear(),this.cachedEventUids.has(sh(e))}saveEventToCache(e){this.cachedEventUids.add(sh(e)),this.lastProcessedEventTime=Date.now()}}function sh(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function bp({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Vw(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return bp(t);default:return!1}}/**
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
 */async function jw(t,e={}){return ei(t,"GET","/v1/projects",e)}/**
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
 */const zw=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Kw=/^https?/;async function Gw(t){if(t.config.emulator)return;const{authorizedDomains:e}=await jw(t);for(const n of e)try{if(qw(n))return}catch{}Gn(t,"unauthorized-domain")}function qw(t){const e=cl(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!Kw.test(n))return!1;if(zw.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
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
 */const Yw=new or(3e4,6e4);function ih(){const t=Zt().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Jw(t){return new Promise((e,n)=>{var i,r,o;function s(){ih(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{ih(),n(Bt(t,"network-request-failed"))},timeout:Yw.get()})}if((r=(i=Zt().gapi)==null?void 0:i.iframes)!=null&&r.Iframe)e(gapi.iframes.getContext());else if((o=Zt().gapi)!=null&&o.load)s();else{const a=Jb("iframefcb");return Zt()[a]=()=>{gapi.load?s():n(Bt(t,"network-request-failed"))},qb(`${Yb()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw Fr=null,e})}let Fr=null;function Qw(t){return Fr=Fr||Jw(t),Fr}/**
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
 */const Xw=new or(5e3,15e3),Zw="__/auth/iframe",e0="emulator/auth/iframe",t0={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},n0=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function s0(t){const e=t.config;ee(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Xl(e,e0):`https://${t.config.authDomain}/${Zw}`,s={apiKey:e.apiKey,appName:t.name,v:Zs},i=n0.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${Xs(s).slice(1)}`}async function i0(t){const e=await Qw(t),n=Zt().gapi;return ee(n,t,"internal-error"),e.open({where:document.body,url:s0(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:t0,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=Bt(t,"network-request-failed"),a=Zt().setTimeout(()=>{r(o)},Xw.get());function l(){Zt().clearTimeout(a),i(s)}s.ping(l).then(l,()=>{r(o)})}))}/**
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
 */const r0={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},o0=500,a0=600,l0="_blank",c0="http://localhost";class rh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function u0(t,e,n,s=o0,i=a0){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const l={...r0,width:s.toString(),height:i.toString(),top:r,left:o},c=gt().toLowerCase();n&&(a=ep(c)?l0:n),Xf(c)&&(e=e||c0,l.scrollbars="yes");const u=Object.entries(l).reduce((d,[y,v])=>`${d}${y}=${v},`,"");if(Bb(c)&&a!=="_self")return h0(e||"",a),new rh(null);const h=window.open(e||"",a,u);ee(h,t,"popup-blocked");try{h.focus()}catch{}return new rh(h)}function h0(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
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
 */const d0="__/auth/handler",f0="emulator/auth/handler",p0=encodeURIComponent("fac");async function oh(t,e,n,s,i,r){ee(t.config.authDomain,t,"auth-domain-config-required"),ee(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:Zs,eventId:i};if(e instanceof cp){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",Zr(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,h]of Object.entries({}))o[u]=h}if(e instanceof ar){const u=e.getScopes().filter(h=>h!=="");u.length>0&&(o.scopes=u.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const u of Object.keys(a))a[u]===void 0&&delete a[u];const l=await t._getAppCheckToken(),c=l?`#${p0}=${encodeURIComponent(l)}`:"";return`${g0(t)}?${Xs(a).slice(1)}${c}`}function g0({config:t}){return t.emulator?Xl(t,f0):`https://${t.authDomain}/${d0}`}/**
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
 */const Aa="webStorageSupport";class m0{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=pp,this._completeRedirectFn=Bw,this._overrideRedirectResult=Fw}async _openPopup(e,n,s,i){var o;gs((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const r=await oh(e,n,s,cl(),i);return u0(e,r,sc())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await oh(e,n,s,cl(),i);return mw(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(gs(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await i0(e),s=new Ww(e);return n.register("authEvent",i=>(ee(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Aa,{type:Aa},i=>{var o;const r=(o=i==null?void 0:i[0])==null?void 0:o[Aa];r!==void 0&&n(!!r),Gn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Gw(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return rp()||Zf()||tc()}}const _0=m0;var ah="@firebase/auth",lh="1.13.13";/**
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
 */class y0{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ee(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function v0(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function b0(t){Ws(new ps("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;ee(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:op(t)},c=new Kb(s,i,r,l);return Xb(c,n),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Ws(new ps("auth-internal",e=>{const n=jo(e.getProvider("auth").getImmediate());return(s=>new y0(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Dn(ah,lh,v0(t)),Dn(ah,lh,"esm2020")}/**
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
 */function w0(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}function C0(t){return new Promise((e,n)=>{const s=document.createElement("script");try{wb(s,t)}catch(i){n(i);return}s.onload=e,s.onerror=i=>{const r=Bt("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",w0().appendChild(s)})}/**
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
 */const S0=5*60,E0=Pf("authIdTokenMaxAge")||S0;let ch=null;const I0=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>E0)return;const i=n==null?void 0:n.token;ch!==i&&(ch=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function T0(t=Uf()){const e=Jl(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Qb(t,{popupRedirectResolver:_0,persistence:[kw,fw,pp]}),s=Pf("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const o=I0(r.toString());cw(n,o,()=>o(n.currentUser)),lw(n,a=>o(a))}}const i=Af("auth");return i&&Zb(n,`http://${i}`),n}Gb({loadJS:C0,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});b0("Browser");var uh={};const hh="@firebase/database",dh="1.1.8";/**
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
 */let wp="";function x0(t){wp=t}/**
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
 */class k0{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Qe(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:Vi(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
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
 */class A0{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return Vt(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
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
 */const Cp=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new k0(e)}}catch{}return new A0},rs=Cp("localStorage"),R0=Cp("sessionStorage");/**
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
 */const Fs=new ql("@firebase/database"),Sp=function(){let t=1;return function(){return t++}}(),Ep=function(t){const e=lv(t),n=new iv;n.update(e);const s=n.digest();return zl.encodeByteArray(s)},ur=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=ur.apply(null,s):typeof s=="object"?e+=Qe(s):e+=s,e+=" "}return e};let ki=null,fh=!0;const P0=function(t,e){F(!0,"Can't turn on custom loggers persistently."),Fs.logLevel=Ae.VERBOSE,ki=Fs.log.bind(Fs)},et=function(...t){if(fh===!0&&(fh=!1,ki===null&&R0.get("logging_enabled")===!0&&P0()),ki){const e=ur.apply(null,t);ki(e)}},hr=function(t){return function(...e){et(t,...e)}},hl=function(...t){const e="FIREBASE INTERNAL ERROR: "+ur(...t);Fs.error(e)},bn=function(...t){const e=`FIREBASE FATAL ERROR: ${ur(...t)}`;throw Fs.error(e),new Error(e)},pt=function(...t){const e="FIREBASE WARNING: "+ur(...t);Fs.warn(e)},N0=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&pt("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},Go=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},M0=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},js="[MIN_NAME]",_s="[MAX_NAME]",bs=function(t,e){if(t===e)return 0;if(t===js||e===_s)return-1;if(e===js||t===_s)return 1;{const n=ph(t),s=ph(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},O0=function(t,e){return t===e?0:t<e?-1:1},li=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Qe(e))},rc=function(t){if(typeof t!="object"||t===null)return Qe(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=Qe(e[s]),n+=":",n+=rc(t[e[s]]);return n+="}",n},Ip=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function tt(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const Tp=function(t){F(!Go(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,a,l;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=a+s,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const c=[];for(l=n;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(i?1:0),c.reverse();const u=c.join("");let h="";for(l=0;l<64;l+=8){let d=parseInt(u.substr(l,8),2).toString(16);d.length===1&&(d="0"+d),h=h+d}return h.toLowerCase()},D0=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},L0=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},F0=new RegExp("^-?(0*)\\d{1,10}$"),U0=-2147483648,$0=2147483647,ph=function(t){if(F0.test(t)){const e=Number(t);if(e>=U0&&e<=$0)return e}return null},ti=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw pt("Exception was thrown by user callback.",n),e},Math.floor(0))}},B0=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},Ai=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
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
 */class H0{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,Dt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)==null||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){pt(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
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
 */class W0{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(et("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',pt(e)}}class Ur{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Ur.OWNER="owner";/**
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
 */const oc="5",xp="v",kp="s",Ap="r",Rp="f",Pp=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Np="ls",Mp="p",dl="ac",Op="websocket",Dp="long_polling";/**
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
 */class Lp{constructor(e,n,s,i,r=!1,o="",a=!1,l=!1,c=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=rs.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&rs.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function V0(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function Fp(t,e,n){F(typeof e=="string","typeof type must == string"),F(typeof n=="object","typeof params must == object");let s;if(e===Op)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===Dp)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);V0(t)&&(n.ns=t.namespace);const i=[];return tt(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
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
 */class j0{constructor(){this.counters_={}}incrementCounter(e,n=1){Vt(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return Ly(this.counters_)}}/**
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
 */const Ra={},Pa={};function ac(t){const e=t.toString();return Ra[e]||(Ra[e]=new j0),Ra[e]}function z0(t,e){const n=t.toString();return Pa[n]||(Pa[n]=e()),Pa[n]}/**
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
 */class K0{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&ti(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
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
 */const gh="start",G0="close",q0="pLPCommand",Y0="pRTLPCB",Up="id",$p="pw",Bp="ser",J0="cb",Q0="seg",X0="ts",Z0="d",eC="dframe",Hp=1870,Wp=30,tC=Hp-Wp,nC=25e3,sC=3e4;class Ns{constructor(e,n,s,i,r,o,a){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=hr(e),this.stats_=ac(n),this.urlFn=l=>(this.appCheckToken&&(l[dl]=this.appCheckToken),Fp(n,Dp,l))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new K0(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(sC)),M0(()=>{if(this.isClosed_)return;this.scriptTagHolder=new lc((...r)=>{const[o,a,l,c,u]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===gh)this.id=a,this.password=l;else if(o===G0)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[gh]="t",s[Bp]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[J0]=this.scriptTagHolder.uniqueCallbackIdentifier),s[xp]=oc,this.transportSessionId&&(s[kp]=this.transportSessionId),this.lastSessionId&&(s[Np]=this.lastSessionId),this.applicationId&&(s[Mp]=this.applicationId),this.appCheckToken&&(s[dl]=this.appCheckToken),typeof location<"u"&&location.hostname&&Pp.test(location.hostname)&&(s[Ap]=Rp);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Ns.forceAllow_=!0}static forceDisallow(){Ns.forceDisallow_=!0}static isAvailable(){return Ns.forceAllow_?!0:!Ns.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!D0()&&!L0()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Qe(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=xf(n),i=Ip(s,tC);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[eC]="t",s[Up]=e,s[$p]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Qe(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class lc{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=Sp(),window[q0+this.uniqueCallbackIdentifier]=e,window[Y0+this.uniqueCallbackIdentifier]=n,this.myIFrame=lc.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){et("frame writing exception"),a.stack&&et(a.stack),et(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||et("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Up]=this.myID,e[$p]=this.myPW,e[Bp]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Wp+s.length<=Hp;){const o=this.pendingSegs.shift();s=s+"&"+Q0+i+"="+o.seg+"&"+X0+i+"="+o.ts+"&"+Z0+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(nC)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{et("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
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
 */const iC=16384,rC=45e3;let lo=null;typeof MozWebSocket<"u"?lo=MozWebSocket:typeof WebSocket<"u"&&(lo=WebSocket);class Lt{constructor(e,n,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=hr(this.connId),this.stats_=ac(n),this.connURL=Lt.connectionURL_(n,o,a,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[xp]=oc,typeof location<"u"&&location.hostname&&Pp.test(location.hostname)&&(o[Ap]=Rp),n&&(o[kp]=n),s&&(o[Np]=s),i&&(o[dl]=i),r&&(o[Mp]=r),Fp(e,Op,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,rs.set("previous_websocket_failure",!0);try{let s;Qy(),this.mySock=new lo(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){Lt.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&lo!==null&&!Lt.forceDisallow_}static previouslyFailed(){return rs.isInMemoryStorage||rs.get("previous_websocket_failure")===!0}markConnectionHealthy(){rs.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=Vi(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(F(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=Qe(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Ip(n,iC);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(rC))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Lt.responsesRequiredToBeHealthy=2;Lt.healthyTimeout=3e4;/**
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
 */class Gi{static get ALL_TRANSPORTS(){return[Ns,Lt]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=Lt&&Lt.isAvailable();let s=n&&!Lt.previouslyFailed();if(e.webSocketOnly&&(n||pt("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Lt];else{const i=this.transports_=[];for(const r of Gi.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);Gi.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Gi.globalTransportInitialized_=!1;/**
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
 */const oC=6e4,aC=5e3,lC=10*1024,cC=100*1024,Na="t",mh="d",uC="s",_h="r",hC="e",yh="o",vh="a",bh="n",wh="p",dC="h";class fC{constructor(e,n,s,i,r,o,a,l,c,u){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=u,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=hr("c:"+this.id+":"),this.transportManager_=new Gi(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=Ai(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>cC?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>lC?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Na in e){const n=e[Na];n===vh?this.upgradeIfSecondaryHealthy_():n===_h?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===yh&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=li("t",e),s=li("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:wh,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:vh,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:bh,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=li("t",e),s=li("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=li(Na,e);if(mh in e){const s=e[mh];if(n===dC){const i={...s};this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===bh){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===uC?this.onConnectionShutdown_(s):n===_h?this.onReset_(s):n===hC?hl("Server Error: "+s):n===yh?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):hl("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),oc!==s&&pt("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),Ai(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(oC))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):Ai(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(aC))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:wh,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(rs.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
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
 */class Vp{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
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
 */class jp{constructor(e){this.allowedEvents_=e,this.listeners_={},F(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){F(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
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
 */class co extends jp{static getInstance(){return new co}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!Gl()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return F(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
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
 */const Ch=32,Sh=768;class xe{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function Ce(){return new xe("")}function ue(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function Wn(t){return t.pieces_.length-t.pieceNum_}function Ne(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new xe(t.pieces_,e)}function cc(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function pC(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function qi(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function zp(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new xe(e,0)}function We(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof xe)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new xe(n,0)}function de(t){return t.pieceNum_>=t.pieces_.length}function dt(t,e){const n=ue(t),s=ue(e);if(n===null)return e;if(n===s)return dt(Ne(t),Ne(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function gC(t,e){const n=qi(t,0),s=qi(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=bs(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function uc(t,e){if(Wn(t)!==Wn(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function At(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(Wn(t)>Wn(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class mC{constructor(e,n){this.errorPrefix_=n,this.parts_=qi(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=Wo(this.parts_[s]);Kp(this)}}function _C(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=Wo(e),Kp(t)}function yC(t){const e=t.parts_.pop();t.byteLength_-=Wo(e),t.parts_.length>0&&(t.byteLength_-=1)}function Kp(t){if(t.byteLength_>Sh)throw new Error(t.errorPrefix_+"has a key path longer than "+Sh+" bytes ("+t.byteLength_+").");if(t.parts_.length>Ch)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Ch+") or object contains a cycle "+ts(t))}function ts(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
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
 */class hc extends jp{static getInstance(){return new hc}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return F(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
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
 */const ci=1e3,vC=60*5*1e3,Eh=30*1e3,bC=1.3,wC=3e4,CC="server_kill",Ih=3;class vn extends Vp{constructor(e,n,s,i,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=vn.nextPersistentConnectionId_++,this.log_=hr("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=ci,this.maxReconnectDelay_=vC,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");hc.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&co.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(Qe(r)),F(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new Ot,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),F(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),F(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const l=a.d,c=a.s;vn.warnOnListenWarnings_(l,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&Vt(e,"w")){const s=ds(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();pt(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||sv(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Eh)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=nv(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),F(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Qe(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):hl("Unrecognized action received from server: "+Qe(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){F(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=ci,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=ci,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>wC&&(this.reconnectDelay_=ci),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*bC)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+vn.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,s())},c=function(h){F(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(h)};this.realtime_={close:l,sendRequest:c};const u=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[h,d]=await Promise.all([this.authTokenProvider_.getToken(u),this.appCheckTokenProvider_.getToken(u)]);o?et("getToken() completed but was canceled"):(et("getToken() completed. Creating connection."),this.authToken_=h&&h.accessToken,this.appCheckToken_=d&&d.token,a=new fC(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,y=>{pt(y+" ("+this.repoInfo_.toString()+")"),this.interrupt(CC)},r))}catch(h){this.log_("Failed to get token: "+h),o||(this.repoInfo_.nodeAdmin&&pt(h),l())}}}interrupt(e){et("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){et("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Zr(this.interruptReasons_)&&(this.reconnectDelay_=ci,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>rc(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new xe(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){et("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Ih&&(this.reconnectDelay_=Eh,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){et("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Ih&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+wp.replace(/\./g,"-")]=1,Gl()?e["framework.cordova"]=1:Nf()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=co.getInstance().currentlyOnline();return Zr(this.interruptReasons_)&&e}}vn.nextPersistentConnectionId_=0;vn.nextConnectionId_=0;/**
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
 */class fe{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new fe(e,n)}}/**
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
 */class qo{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new fe(js,e),i=new fe(js,n);return this.compare(s,i)!==0}minPost(){return fe.MIN}}/**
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
 */let xr;class Gp extends qo{static get __EMPTY_NODE(){return xr}static set __EMPTY_NODE(e){xr=e}compare(e,n){return bs(e.name,n.name)}isDefinedOn(e){throw Qs("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return fe.MIN}maxPost(){return new fe(_s,xr)}makePost(e,n){return F(typeof e=="string","KeyIndex indexValue must always be a string."),new fe(e,xr)}toString(){return".key"}}const Us=new Gp;/**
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
 */class kr{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Ze{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Ze.RED,this.left=i??vt.EMPTY_NODE,this.right=r??vt.EMPTY_NODE}copy(e,n,s,i,r){return new Ze(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return vt.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return vt.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Ze.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Ze.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Ze.RED=!0;Ze.BLACK=!1;class SC{copy(e,n,s,i,r){return this}insert(e,n,s){return new Ze(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class vt{constructor(e,n=vt.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new vt(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Ze.BLACK,null,null))}remove(e){return new vt(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Ze.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new kr(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new kr(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new kr(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new kr(this.root_,null,this.comparator_,!0,e)}}vt.EMPTY_NODE=new SC;/**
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
 */function EC(t,e){return bs(t.name,e.name)}function dc(t,e){return bs(t,e)}/**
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
 */let fl;function IC(t){fl=t}const qp=function(t){return typeof t=="number"?"number:"+Tp(t):"string:"+t},Yp=function(t){if(t.isLeafNode()){const e=t.val();F(typeof e=="string"||typeof e=="number"||typeof e=="object"&&Vt(e,".sv"),"Priority must be a string or number.")}else F(t===fl||t.isEmpty(),"priority of unexpected type.");F(t===fl||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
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
 */let Th;class Xe{static set __childrenNodeConstructor(e){Th=e}static get __childrenNodeConstructor(){return Th}constructor(e,n=Xe.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,F(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),Yp(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new Xe(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:Xe.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return de(e)?this:ue(e)===".priority"?this.priorityNode_:Xe.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:Xe.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=ue(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(F(s!==".priority"||Wn(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,Xe.__childrenNodeConstructor.EMPTY_NODE.updateChild(Ne(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+qp(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Tp(this.value_):e+=this.value_,this.lazyHash_=Ep(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===Xe.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof Xe.__childrenNodeConstructor?-1:(F(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=Xe.VALUE_TYPE_ORDER.indexOf(n),r=Xe.VALUE_TYPE_ORDER.indexOf(s);return F(i>=0,"Unknown leaf type: "+n),F(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Xe.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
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
 */let Jp,Qp;function TC(t){Jp=t}function xC(t){Qp=t}class kC extends qo{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?bs(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return fe.MIN}maxPost(){return new fe(_s,new Xe("[PRIORITY-POST]",Qp))}makePost(e,n){const s=Jp(e);return new fe(n,new Xe("[PRIORITY-POST]",s))}toString(){return".priority"}}const Ue=new kC;/**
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
 */const AC=Math.log(2);class RC{constructor(e){const n=r=>parseInt(Math.log(r)/AC,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const uo=function(t,e,n,s){t.sort(e);const i=function(l,c){const u=c-l;let h,d;if(u===0)return null;if(u===1)return h=t[l],d=n?n(h):h,new Ze(d,h.node,Ze.BLACK,null,null);{const y=parseInt(u/2,10)+l,v=i(l,y),_=i(y+1,c);return h=t[y],d=n?n(h):h,new Ze(d,h.node,Ze.BLACK,v,_)}},r=function(l){let c=null,u=null,h=t.length;const d=function(v,_){const b=h-v,k=h;h-=v;const U=i(b+1,k),W=t[b],z=n?n(W):W;y(new Ze(z,W.node,_,null,U))},y=function(v){c?(c.left=v,c=v):(u=v,c=v)};for(let v=0;v<l.count;++v){const _=l.nextBitIsOne(),b=Math.pow(2,l.count-(v+1));_?d(b,Ze.BLACK):(d(b,Ze.BLACK),d(b,Ze.RED))}return u},o=new RC(t.length),a=r(o);return new vt(s||e,a)};/**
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
 */let Ma;const Ts={};class _n{static get Default(){return F(Ts&&Ue,"ChildrenNode.ts has not been loaded"),Ma=Ma||new _n({".priority":Ts},{".priority":Ue}),Ma}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=ds(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof vt?n:null}hasIndex(e){return Vt(this.indexSet_,e.toString())}addIndex(e,n){F(e!==Us,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(fe.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=uo(s,e.getCompare()):a=Ts;const l=e.toString(),c={...this.indexSet_};c[l]=e;const u={...this.indexes_};return u[l]=a,new _n(u,c)}addToIndexes(e,n){const s=eo(this.indexes_,(i,r)=>{const o=ds(this.indexSet_,r);if(F(o,"Missing index implementation for "+r),i===Ts)if(o.isDefinedOn(e.node)){const a=[],l=n.getIterator(fe.Wrap);let c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),uo(a,o.getCompare())}else return Ts;else{const a=n.get(e.name);let l=i;return a&&(l=l.remove(new fe(e.name,a))),l.insert(e,e.node)}});return new _n(s,this.indexSet_)}removeFromIndexes(e,n){const s=eo(this.indexes_,i=>{if(i===Ts)return i;{const r=n.get(e.name);return r?i.remove(new fe(e.name,r)):i}});return new _n(s,this.indexSet_)}}/**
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
 */let ui;class X{static get EMPTY_NODE(){return ui||(ui=new X(new vt(dc),null,_n.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&Yp(this.priorityNode_),this.children_.isEmpty()&&F(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||ui}updatePriority(e){return this.children_.isEmpty()?this:new X(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?ui:n}}getChild(e){const n=ue(e);return n===null?this:this.getImmediateChild(n).getChild(Ne(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(F(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new fe(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?ui:this.priorityNode_;return new X(i,o,r)}}updateChild(e,n){const s=ue(e);if(s===null)return n;{F(ue(e)!==".priority"||Wn(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(Ne(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(Ue,(o,a)=>{n[o]=a.val(e),s++,r&&X.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+qp(this.getPriority().val())+":"),this.forEachChild(Ue,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":Ep(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new fe(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new fe(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new fe(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,fe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,fe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===dr?-1:0}withIndex(e){if(e===Us||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new X(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===Us||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(Ue),i=n.getIterator(Ue);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===Us?null:this.indexMap_.get(e.toString())}}X.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class PC extends X{constructor(){super(new vt(dc),X.EMPTY_NODE,_n.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return X.EMPTY_NODE}isEmpty(){return!1}}const dr=new PC;Object.defineProperties(fe,{MIN:{value:new fe(js,X.EMPTY_NODE)},MAX:{value:new fe(_s,dr)}});Gp.__EMPTY_NODE=X.EMPTY_NODE;Xe.__childrenNodeConstructor=X;IC(dr);xC(dr);/**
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
 */const NC=!0;function He(t,e=null){if(t===null)return X.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),F(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new Xe(n,He(e))}if(!(t instanceof Array)&&NC){const n=[];let s=!1;if(tt(t,(o,a)=>{if(o.substring(0,1)!=="."){const l=He(a);l.isEmpty()||(s=s||!l.getPriority().isEmpty(),n.push(new fe(o,l)))}}),n.length===0)return X.EMPTY_NODE;const r=uo(n,EC,o=>o.name,dc);if(s){const o=uo(n,Ue.getCompare());return new X(r,He(e),new _n({".priority":o},{".priority":Ue}))}else return new X(r,He(e),_n.Default)}else{let n=X.EMPTY_NODE;return tt(t,(s,i)=>{if(Vt(t,s)&&s.substring(0,1)!=="."){const r=He(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(He(e))}}TC(He);/**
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
 */class MC extends qo{constructor(e){super(),this.indexPath_=e,F(!de(e)&&ue(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?bs(e.name,n.name):r}makePost(e,n){const s=He(e),i=X.EMPTY_NODE.updateChild(this.indexPath_,s);return new fe(n,i)}maxPost(){const e=X.EMPTY_NODE.updateChild(this.indexPath_,dr);return new fe(_s,e)}toString(){return qi(this.indexPath_,0).join("/")}}/**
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
 */class OC extends qo{compare(e,n){const s=e.node.compareTo(n.node);return s===0?bs(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return fe.MIN}maxPost(){return fe.MAX}makePost(e,n){const s=He(e);return new fe(n,s)}toString(){return".value"}}const DC=new OC;/**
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
 */function Xp(t){return{type:"value",snapshotNode:t}}function zs(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function Yi(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function Ji(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function LC(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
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
 */class fc{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){F(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(Yi(n,a)):F(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(zs(n,s)):o.trackChildChange(Ji(n,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(Ue,(i,r)=>{n.hasChild(i)||s.trackChildChange(Yi(i,r))}),n.isLeafNode()||n.forEachChild(Ue,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(Ji(i,r,o))}else s.trackChildChange(zs(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?X.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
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
 */class Qi{constructor(e){this.indexedFilter_=new fc(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Qi.getStartPost_(e),this.endPost_=Qi.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new fe(n,s))||(s=X.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=X.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(X.EMPTY_NODE);const r=this;return n.forEachChild(Ue,(o,a)=>{r.matches(new fe(o,a))||(i=i.updateImmediateChild(o,X.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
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
 */class FC{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new Qi(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new fe(n,s))||(s=X.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=X.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=X.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(X.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,X.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const h=this.index_.getCompare();o=(d,y)=>h(y,d)}else o=this.index_.getCompare();const a=e;F(a.numChildren()===this.limit_,"");const l=new fe(n,s),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),u=this.rangedFilter_.matches(l);if(a.hasChild(n)){const h=a.getImmediateChild(n);let d=i.getChildAfterChild(this.index_,c,this.reverse_);for(;d!=null&&(d.name===n||a.hasChild(d.name));)d=i.getChildAfterChild(this.index_,d,this.reverse_);const y=d==null?1:o(d,l);if(u&&!s.isEmpty()&&y>=0)return r!=null&&r.trackChildChange(Ji(n,s,h)),a.updateImmediateChild(n,s);{r!=null&&r.trackChildChange(Yi(n,h));const _=a.updateImmediateChild(n,X.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r!=null&&r.trackChildChange(zs(d.name,d.node)),_.updateImmediateChild(d.name,d.node)):_}}else return s.isEmpty()?e:u&&o(c,l)>=0?(r!=null&&(r.trackChildChange(Yi(c.name,c.node)),r.trackChildChange(zs(n,s))),a.updateImmediateChild(n,s).updateImmediateChild(c.name,X.EMPTY_NODE)):e}}/**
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
 */class pc{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Ue}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return F(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return F(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:js}hasEnd(){return this.endSet_}getIndexEndValue(){return F(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return F(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:_s}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return F(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Ue}copy(){const e=new pc;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function UC(t){return t.loadsAllData()?new fc(t.getIndex()):t.hasLimit()?new FC(t):new Qi(t)}function xh(t){const e={};if(t.isDefault())return e;let n;if(t.index_===Ue?n="$priority":t.index_===DC?n="$value":t.index_===Us?n="$key":(F(t.index_ instanceof MC,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Qe(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=Qe(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+Qe(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=Qe(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+Qe(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function kh(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==Ue&&(e.i=t.index_.toString()),e}/**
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
 */class ho extends Vp{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(F(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=hr("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=ho.getListenId_(e,s),a={};this.listens_[o]=a;const l=xh(e._queryParams);this.restRequest_(r+".json",l,(c,u)=>{let h=u;if(c===404&&(h=null,c=null),c===null&&this.onDataUpdate_(r,h,!1,s),ds(this.listens_,o)===a){let d;c?c===401?d="permission_denied":d="rest_error:"+c:d="ok",i(d,null)}})}unlisten(e,n){const s=ho.getListenId_(e,n);delete this.listens_[s]}get(e){const n=xh(e._queryParams),s=e._path.toString(),i=new Ot;return this.restRequest_(s+".json",n,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+Xs(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=Vi(a.responseText)}catch{pt("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,l)}else a.status!==401&&a.status!==404&&pt("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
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
 */class $C{constructor(){this.rootNode_=X.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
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
 */function fo(){return{value:null,children:new Map}}function ni(t,e,n){if(de(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=ue(e);t.children.has(s)||t.children.set(s,fo());const i=t.children.get(s);e=Ne(e),ni(i,e,n)}}function pl(t,e){if(de(e))return t.value=null,t.children.clear(),!0;if(t.value!==null){if(t.value.isLeafNode())return!1;{const n=t.value;return t.value=null,n.forEachChild(Ue,(s,i)=>{ni(t,new xe(s),i)}),pl(t,e)}}else if(t.children.size>0){const n=ue(e);return e=Ne(e),t.children.has(n)&&pl(t.children.get(n),e)&&t.children.delete(n),t.children.size===0}else return!0}function gl(t,e,n){t.value!==null?n(e,t.value):BC(t,(s,i)=>{const r=new xe(e.toString()+"/"+s);gl(i,r,n)})}function BC(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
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
 */class HC{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n={...e};return this.last_&&tt(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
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
 */const Ah=10*1e3,WC=30*1e3,VC=5*60*1e3;class jC{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new HC(e);const s=Ah+(WC-Ah)*Math.random();Ai(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;tt(e,(i,r)=>{r>0&&Vt(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),Ai(this.reportStats_.bind(this),Math.floor(Math.random()*2*VC))}}/**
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
 */var Ft;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Ft||(Ft={}));function gc(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function mc(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function _c(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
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
 */class po{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=Ft.ACK_USER_WRITE,this.source=gc()}operationForChild(e){if(de(this.path)){if(this.affectedTree.value!=null)return F(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new xe(e));return new po(Ce(),n,this.revert)}}else return F(ue(this.path)===e,"operationForChild called for unrelated child."),new po(Ne(this.path),this.affectedTree,this.revert)}}/**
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
 */class Xi{constructor(e,n){this.source=e,this.path=n,this.type=Ft.LISTEN_COMPLETE}operationForChild(e){return de(this.path)?new Xi(this.source,Ce()):new Xi(this.source,Ne(this.path))}}/**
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
 */class ys{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=Ft.OVERWRITE}operationForChild(e){return de(this.path)?new ys(this.source,Ce(),this.snap.getImmediateChild(e)):new ys(this.source,Ne(this.path),this.snap)}}/**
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
 */class Ks{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=Ft.MERGE}operationForChild(e){if(de(this.path)){const n=this.children.subtree(new xe(e));return n.isEmpty()?null:n.value?new ys(this.source,Ce(),n.value):new Ks(this.source,Ce(),n)}else return F(ue(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new Ks(this.source,Ne(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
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
 */class Vn{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(de(e))return this.isFullyInitialized()&&!this.filtered_;const n=ue(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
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
 */class zC{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function KC(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(LC(o.childName,o.snapshotNode))}),hi(t,i,"child_removed",e,s,n),hi(t,i,"child_added",e,s,n),hi(t,i,"child_moved",r,s,n),hi(t,i,"child_changed",e,s,n),hi(t,i,"value",e,s,n),i}function hi(t,e,n,s,i,r){const o=s.filter(a=>a.type===n);o.sort((a,l)=>qC(t,a,l)),o.forEach(a=>{const l=GC(t,a,r);i.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,t.query_))})})}function GC(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function qC(t,e,n){if(e.childName==null||n.childName==null)throw Qs("Should only compare child_ events.");const s=new fe(e.childName,e.snapshotNode),i=new fe(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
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
 */function Yo(t,e){return{eventCache:t,serverCache:e}}function Ri(t,e,n,s){return Yo(new Vn(e,n,s),t.serverCache)}function Zp(t,e,n,s){return Yo(t.eventCache,new Vn(e,n,s))}function go(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function vs(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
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
 */let Oa;const YC=()=>(Oa||(Oa=new vt(O0)),Oa);class Oe{static fromObject(e){let n=new Oe(null);return tt(e,(s,i)=>{n=n.set(new xe(s),i)}),n}constructor(e,n=YC()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:Ce(),value:this.value};if(de(e))return null;{const s=ue(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(Ne(e),n);return r!=null?{path:We(new xe(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(de(e))return this;{const n=ue(e),s=this.children.get(n);return s!==null?s.subtree(Ne(e)):new Oe(null)}}set(e,n){if(de(e))return new Oe(n,this.children);{const s=ue(e),r=(this.children.get(s)||new Oe(null)).set(Ne(e),n),o=this.children.insert(s,r);return new Oe(this.value,o)}}remove(e){if(de(e))return this.children.isEmpty()?new Oe(null):new Oe(null,this.children);{const n=ue(e),s=this.children.get(n);if(s){const i=s.remove(Ne(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new Oe(null):new Oe(this.value,r)}else return this}}get(e){if(de(e))return this.value;{const n=ue(e),s=this.children.get(n);return s?s.get(Ne(e)):null}}setTree(e,n){if(de(e))return n;{const s=ue(e),r=(this.children.get(s)||new Oe(null)).setTree(Ne(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new Oe(this.value,o)}}fold(e){return this.fold_(Ce(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(We(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,Ce(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(de(e))return null;{const r=ue(e),o=this.children.get(r);return o?o.findOnPath_(Ne(e),We(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,Ce(),n)}foreachOnPath_(e,n,s){if(de(e))return this;{this.value&&s(n,this.value);const i=ue(e),r=this.children.get(i);return r?r.foreachOnPath_(Ne(e),We(n,i),s):new Oe(null)}}foreach(e){this.foreach_(Ce(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(We(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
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
 */class Ht{constructor(e){this.writeTree_=e}static empty(){return new Ht(new Oe(null))}}function Pi(t,e,n){if(de(e))return new Ht(new Oe(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=dt(i,e);return r=r.updateChild(o,n),new Ht(t.writeTree_.set(i,r))}else{const i=new Oe(n),r=t.writeTree_.setTree(e,i);return new Ht(r)}}}function ml(t,e,n){let s=t;return tt(n,(i,r)=>{s=Pi(s,We(e,i),r)}),s}function Rh(t,e){if(de(e))return Ht.empty();{const n=t.writeTree_.setTree(e,new Oe(null));return new Ht(n)}}function _l(t,e){return ws(t,e)!=null}function ws(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(dt(n.path,e)):null}function Ph(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(Ue,(s,i)=>{e.push(new fe(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new fe(s,i.value))}),e}function Fn(t,e){if(de(e))return t;{const n=ws(t,e);return n!=null?new Ht(new Oe(n)):new Ht(t.writeTree_.subtree(e))}}function yl(t){return t.writeTree_.isEmpty()}function Gs(t,e){return eg(Ce(),t.writeTree_,e)}function eg(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(F(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=eg(We(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(We(t,".priority"),s)),n}}/**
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
 */function Jo(t,e){return ig(e,t)}function JC(t,e,n,s,i){F(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Pi(t.visibleWrites,e,n)),t.lastWriteId=s}function QC(t,e,n,s){F(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=ml(t.visibleWrites,e,n),t.lastWriteId=s}function XC(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function ZC(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);F(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&eS(a,s.path)?i=!1:At(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return tS(t),!0;if(s.snap)t.visibleWrites=Rh(t.visibleWrites,s.path);else{const a=s.children;tt(a,l=>{t.visibleWrites=Rh(t.visibleWrites,We(s.path,l))})}return!0}else return!1}function eS(t,e){if(t.snap)return At(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&At(We(t.path,n),e))return!0;return!1}function tS(t){t.visibleWrites=tg(t.allWrites,nS,Ce()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function nS(t){return t.visible}function tg(t,e,n){let s=Ht.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let a;if(r.snap)At(n,o)?(a=dt(n,o),s=Pi(s,a,r.snap)):At(o,n)&&(a=dt(o,n),s=Pi(s,Ce(),r.snap.getChild(a)));else if(r.children){if(At(n,o))a=dt(n,o),s=ml(s,a,r.children);else if(At(o,n))if(a=dt(o,n),de(a))s=ml(s,Ce(),r.children);else{const l=ds(r.children,ue(a));if(l){const c=l.getChild(Ne(a));s=Pi(s,Ce(),c)}}}else throw Qs("WriteRecord should have .snap or .children")}}return s}function ng(t,e,n,s,i){if(!s&&!i){const r=ws(t.visibleWrites,e);if(r!=null)return r;{const o=Fn(t.visibleWrites,e);if(yl(o))return n;if(n==null&&!_l(o,Ce()))return null;{const a=n||X.EMPTY_NODE;return Gs(o,a)}}}else{const r=Fn(t.visibleWrites,e);if(!i&&yl(r))return n;if(!i&&n==null&&!_l(r,Ce()))return null;{const o=function(c){return(c.visible||i)&&(!s||!~s.indexOf(c.writeId))&&(At(c.path,e)||At(e,c.path))},a=tg(t.allWrites,o,e),l=n||X.EMPTY_NODE;return Gs(a,l)}}}function sS(t,e,n){let s=X.EMPTY_NODE;const i=ws(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(Ue,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=Fn(t.visibleWrites,e);return n.forEachChild(Ue,(o,a)=>{const l=Gs(Fn(r,new xe(o)),a);s=s.updateImmediateChild(o,l)}),Ph(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=Fn(t.visibleWrites,e);return Ph(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function iS(t,e,n,s,i){F(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=We(e,n);if(_l(t.visibleWrites,r))return null;{const o=Fn(t.visibleWrites,r);return yl(o)?i.getChild(n):Gs(o,i.getChild(n))}}function rS(t,e,n,s){const i=We(e,n),r=ws(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=Fn(t.visibleWrites,i);return Gs(o,s.getNode().getImmediateChild(n))}else return null}function oS(t,e){return ws(t.visibleWrites,e)}function aS(t,e,n,s,i,r,o){let a;const l=Fn(t.visibleWrites,e),c=ws(l,Ce());if(c!=null)a=c;else if(n!=null)a=Gs(l,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const u=[],h=o.getCompare(),d=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let y=d.getNext();for(;y&&u.length<i;)h(y,s)!==0&&u.push(y),y=d.getNext();return u}else return[]}function lS(){return{visibleWrites:Ht.empty(),allWrites:[],lastWriteId:-1}}function mo(t,e,n,s){return ng(t.writeTree,t.treePath,e,n,s)}function yc(t,e){return sS(t.writeTree,t.treePath,e)}function Nh(t,e,n,s){return iS(t.writeTree,t.treePath,e,n,s)}function _o(t,e){return oS(t.writeTree,We(t.treePath,e))}function cS(t,e,n,s,i,r){return aS(t.writeTree,t.treePath,e,n,s,i,r)}function vc(t,e,n){return rS(t.writeTree,t.treePath,e,n)}function sg(t,e){return ig(We(t.treePath,e),t.writeTree)}function ig(t,e){return{treePath:t,writeTree:e}}/**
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
 */class uS{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;F(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),F(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,Ji(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,Yi(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,zs(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,Ji(s,e.snapshotNode,i.oldSnap));else throw Qs("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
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
 */class hS{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const rg=new hS;class bc{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new Vn(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return vc(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:vs(this.viewCache_),r=cS(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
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
 */function dS(t){return{filter:t}}function fS(t,e){F(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),F(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function pS(t,e,n,s,i){const r=new uS;let o,a;if(n.type===Ft.OVERWRITE){const c=n;c.source.fromUser?o=vl(t,e,c.path,c.snap,s,i,r):(F(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!de(c.path),o=yo(t,e,c.path,c.snap,s,i,a,r))}else if(n.type===Ft.MERGE){const c=n;c.source.fromUser?o=mS(t,e,c.path,c.children,s,i,r):(F(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=bl(t,e,c.path,c.children,s,i,a,r))}else if(n.type===Ft.ACK_USER_WRITE){const c=n;c.revert?o=vS(t,e,c.path,s,i,r):o=_S(t,e,c.path,c.affectedTree,s,i,r)}else if(n.type===Ft.LISTEN_COMPLETE)o=yS(t,e,n.path,s,r);else throw Qs("Unknown operation type: "+n.type);const l=r.getChanges();return gS(e,o,l),{viewCache:o,changes:l}}function gS(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=go(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(Xp(go(e)))}}function og(t,e,n,s,i,r){const o=e.eventCache;if(_o(s,n)!=null)return e;{let a,l;if(de(n))if(F(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=vs(e),u=c instanceof X?c:X.EMPTY_NODE,h=yc(s,u);a=t.filter.updateFullNode(e.eventCache.getNode(),h,r)}else{const c=mo(s,vs(e));a=t.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{const c=ue(n);if(c===".priority"){F(Wn(n)===1,"Can't have a priority with additional path components");const u=o.getNode();l=e.serverCache.getNode();const h=Nh(s,n,u,l);h!=null?a=t.filter.updatePriority(u,h):a=o.getNode()}else{const u=Ne(n);let h;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();const d=Nh(s,n,o.getNode(),l);d!=null?h=o.getNode().getImmediateChild(c).updateChild(u,d):h=o.getNode().getImmediateChild(c)}else h=vc(s,c,e.serverCache);h!=null?a=t.filter.updateChild(o.getNode(),c,h,u,i,r):a=o.getNode()}}return Ri(e,a,o.isFullyInitialized()||de(n),t.filter.filtersNodes())}}function yo(t,e,n,s,i,r,o,a){const l=e.serverCache;let c;const u=o?t.filter:t.filter.getIndexedFilter();if(de(n))c=u.updateFullNode(l.getNode(),s,null);else if(u.filtersNodes()&&!l.isFiltered()){const y=l.getNode().updateChild(n,s);c=u.updateFullNode(l.getNode(),y,null)}else{const y=ue(n);if(!l.isCompleteForPath(n)&&Wn(n)>1)return e;const v=Ne(n),b=l.getNode().getImmediateChild(y).updateChild(v,s);y===".priority"?c=u.updatePriority(l.getNode(),b):c=u.updateChild(l.getNode(),y,b,v,rg,null)}const h=Zp(e,c,l.isFullyInitialized()||de(n),u.filtersNodes()),d=new bc(i,h,r);return og(t,h,n,i,d,a)}function vl(t,e,n,s,i,r,o){const a=e.eventCache;let l,c;const u=new bc(i,e,r);if(de(n))c=t.filter.updateFullNode(e.eventCache.getNode(),s,o),l=Ri(e,c,!0,t.filter.filtersNodes());else{const h=ue(n);if(h===".priority")c=t.filter.updatePriority(e.eventCache.getNode(),s),l=Ri(e,c,a.isFullyInitialized(),a.isFiltered());else{const d=Ne(n),y=a.getNode().getImmediateChild(h);let v;if(de(d))v=s;else{const _=u.getCompleteChild(h);_!=null?cc(d)===".priority"&&_.getChild(zp(d)).isEmpty()?v=_:v=_.updateChild(d,s):v=X.EMPTY_NODE}if(y.equals(v))l=e;else{const _=t.filter.updateChild(a.getNode(),h,v,d,u,o);l=Ri(e,_,a.isFullyInitialized(),t.filter.filtersNodes())}}}return l}function Mh(t,e){return t.eventCache.isCompleteForChild(e)}function mS(t,e,n,s,i,r,o){let a=e;return s.foreach((l,c)=>{const u=We(n,l);Mh(e,ue(u))&&(a=vl(t,a,u,c,i,r,o))}),s.foreach((l,c)=>{const u=We(n,l);Mh(e,ue(u))||(a=vl(t,a,u,c,i,r,o))}),a}function Oh(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function bl(t,e,n,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;de(n)?c=s:c=new Oe(null).setTree(n,s);const u=e.serverCache.getNode();return c.children.inorderTraversal((h,d)=>{if(u.hasChild(h)){const y=e.serverCache.getNode().getImmediateChild(h),v=Oh(t,y,d);l=yo(t,l,new xe(h),v,i,r,o,a)}}),c.children.inorderTraversal((h,d)=>{const y=!e.serverCache.isCompleteForChild(h)&&d.value===null;if(!u.hasChild(h)&&!y){const v=e.serverCache.getNode().getImmediateChild(h),_=Oh(t,v,d);l=yo(t,l,new xe(h),_,i,r,o,a)}}),l}function _S(t,e,n,s,i,r,o){if(_o(i,n)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(s.value!=null){if(de(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return yo(t,e,n,l.getNode().getChild(n),i,r,a,o);if(de(n)){let c=new Oe(null);return l.getNode().forEachChild(Us,(u,h)=>{c=c.set(new xe(u),h)}),bl(t,e,n,c,i,r,a,o)}else return e}else{let c=new Oe(null);return s.foreach((u,h)=>{const d=We(n,u);l.isCompleteForPath(d)&&(c=c.set(u,l.getNode().getChild(d)))}),bl(t,e,n,c,i,r,a,o)}}function yS(t,e,n,s,i){const r=e.serverCache,o=Zp(e,r.getNode(),r.isFullyInitialized()||de(n),r.isFiltered());return og(t,o,n,s,rg,i)}function vS(t,e,n,s,i,r){let o;if(_o(s,n)!=null)return e;{const a=new bc(s,e,i),l=e.eventCache.getNode();let c;if(de(n)||ue(n)===".priority"){let u;if(e.serverCache.isFullyInitialized())u=mo(s,vs(e));else{const h=e.serverCache.getNode();F(h instanceof X,"serverChildren would be complete if leaf node"),u=yc(s,h)}u=u,c=t.filter.updateFullNode(l,u,r)}else{const u=ue(n);let h=vc(s,u,e.serverCache);h==null&&e.serverCache.isCompleteForChild(u)&&(h=l.getImmediateChild(u)),h!=null?c=t.filter.updateChild(l,u,h,Ne(n),a,r):e.eventCache.getNode().hasChild(u)?c=t.filter.updateChild(l,u,X.EMPTY_NODE,Ne(n),a,r):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=mo(s,vs(e)),o.isLeafNode()&&(c=t.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||_o(s,Ce())!=null,Ri(e,c,o,t.filter.filtersNodes())}}/**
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
 */class bS{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new fc(s.getIndex()),r=UC(s);this.processor_=dS(r);const o=n.serverCache,a=n.eventCache,l=i.updateFullNode(X.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(X.EMPTY_NODE,a.getNode(),null),u=new Vn(l,o.isFullyInitialized(),i.filtersNodes()),h=new Vn(c,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=Yo(h,u),this.eventGenerator_=new zC(this.query_)}get query(){return this.query_}}function wS(t){return t.viewCache_.serverCache.getNode()}function CS(t){return go(t.viewCache_)}function SS(t,e){const n=vs(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!de(e)&&!n.getImmediateChild(ue(e)).isEmpty())?n.getChild(e):null}function Dh(t){return t.eventRegistrations_.length===0}function ES(t,e){t.eventRegistrations_.push(e)}function Lh(t,e,n){const s=[];if(n){F(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function Fh(t,e,n,s){e.type===Ft.MERGE&&e.source.queryId!==null&&(F(vs(t.viewCache_),"We should always have a full cache before handling merges"),F(go(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=pS(t.processor_,i,e,n,s);return fS(t.processor_,r.viewCache),F(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,ag(t,r.changes,r.viewCache.eventCache.getNode(),null)}function IS(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(Ue,(r,o)=>{s.push(zs(r,o))}),n.isFullyInitialized()&&s.push(Xp(n.getNode())),ag(t,s,n.getNode(),e)}function ag(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return KC(t.eventGenerator_,e,n,i)}/**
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
 */let vo;class lg{constructor(){this.views=new Map}}function TS(t){F(!vo,"__referenceConstructor has already been defined"),vo=t}function xS(){return F(vo,"Reference.ts has not been loaded"),vo}function kS(t){return t.views.size===0}function wc(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return F(r!=null,"SyncTree gave us an op for an invalid query."),Fh(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(Fh(o,e,n,s));return r}}function cg(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let a=mo(n,i?s:null),l=!1;a?l=!0:s instanceof X?(a=yc(n,s),l=!1):(a=X.EMPTY_NODE,l=!1);const c=Yo(new Vn(a,l,!1),new Vn(s,i,!1));return new bS(e,c)}return o}function AS(t,e,n,s,i,r){const o=cg(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),ES(o,n),IS(o,n)}function RS(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const a=jn(t);if(i==="default")for(const[l,c]of t.views.entries())o=o.concat(Lh(c,n,s)),Dh(c)&&(t.views.delete(l),c.query._queryParams.loadsAllData()||r.push(c.query));else{const l=t.views.get(i);l&&(o=o.concat(Lh(l,n,s)),Dh(l)&&(t.views.delete(i),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!jn(t)&&r.push(new(xS())(e._repo,e._path)),{removed:r,events:o}}function ug(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function Un(t,e){let n=null;for(const s of t.views.values())n=n||SS(s,e);return n}function hg(t,e){if(e._queryParams.loadsAllData())return Qo(t);{const s=e._queryIdentifier;return t.views.get(s)}}function dg(t,e){return hg(t,e)!=null}function jn(t){return Qo(t)!=null}function Qo(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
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
 */let bo;function PS(t){F(!bo,"__referenceConstructor has already been defined"),bo=t}function NS(){return F(bo,"Reference.ts has not been loaded"),bo}let MS=1;class Uh{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Oe(null),this.pendingWriteTree_=lS(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function Cc(t,e,n,s,i){return JC(t.pendingWriteTree_,e,n,s,i),i?si(t,new ys(gc(),e,n)):[]}function OS(t,e,n,s){QC(t.pendingWriteTree_,e,n,s);const i=Oe.fromObject(n);return si(t,new Ks(gc(),e,i))}function Nn(t,e,n=!1){const s=XC(t.pendingWriteTree_,e);if(ZC(t.pendingWriteTree_,e)){let r=new Oe(null);return s.snap!=null?r=r.set(Ce(),!0):tt(s.children,o=>{r=r.set(new xe(o),!0)}),si(t,new po(s.path,r,n))}else return[]}function fr(t,e,n){return si(t,new ys(mc(),e,n))}function DS(t,e,n){const s=Oe.fromObject(n);return si(t,new Ks(mc(),e,s))}function LS(t,e){return si(t,new Xi(mc(),e))}function FS(t,e,n){const s=Sc(t,n);if(s){const i=Ec(s),r=i.path,o=i.queryId,a=dt(r,e),l=new Xi(_c(o),a);return Ic(t,r,l)}else return[]}function wo(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||dg(o,e))){const l=RS(o,e,n,s);kS(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const c=l.removed;if(a=l.events,!i){const u=c.findIndex(d=>d._queryParams.loadsAllData())!==-1,h=t.syncPointTree_.findOnPath(r,(d,y)=>jn(y));if(u&&!h){const d=t.syncPointTree_.subtree(r);if(!d.isEmpty()){const y=BS(d);for(let v=0;v<y.length;++v){const _=y[v],b=_.query,k=mg(t,_);t.listenProvider_.startListening(Ni(b),Zi(t,b),k.hashFn,k.onComplete)}}}!h&&c.length>0&&!s&&(u?t.listenProvider_.stopListening(Ni(e),null):c.forEach(d=>{const y=t.queryToTagMap.get(Zo(d));t.listenProvider_.stopListening(Ni(d),y)}))}HS(t,c)}return a}function fg(t,e,n,s){const i=Sc(t,s);if(i!=null){const r=Ec(i),o=r.path,a=r.queryId,l=dt(o,e),c=new ys(_c(a),l,n);return Ic(t,o,c)}else return[]}function US(t,e,n,s){const i=Sc(t,s);if(i){const r=Ec(i),o=r.path,a=r.queryId,l=dt(o,e),c=Oe.fromObject(n),u=new Ks(_c(a),l,c);return Ic(t,o,u)}else return[]}function wl(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(d,y)=>{const v=dt(d,i);r=r||Un(y,v),o=o||jn(y)});let a=t.syncPointTree_.get(i);a?(o=o||jn(a),r=r||Un(a,Ce())):(a=new lg,t.syncPointTree_=t.syncPointTree_.set(i,a));let l;r!=null?l=!0:(l=!1,r=X.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((y,v)=>{const _=Un(v,Ce());_&&(r=r.updateImmediateChild(y,_))}));const c=dg(a,e);if(!c&&!e._queryParams.loadsAllData()){const d=Zo(e);F(!t.queryToTagMap.has(d),"View does not exist, but we have a tag");const y=WS();t.queryToTagMap.set(d,y),t.tagToQueryMap.set(y,d)}const u=Jo(t.pendingWriteTree_,i);let h=AS(a,e,n,u,r,l);if(!c&&!o&&!s){const d=hg(a,e);h=h.concat(VS(t,e,d))}return h}function Xo(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,a)=>{const l=dt(o,e),c=Un(a,l);if(c)return c});return ng(i,e,r,n,!0)}function $S(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(c,u)=>{const h=dt(c,n);s=s||Un(u,h)});let i=t.syncPointTree_.get(n);i?s=s||Un(i,Ce()):(i=new lg,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new Vn(s,!0,!1):null,a=Jo(t.pendingWriteTree_,e._path),l=cg(i,e,a,r?o.getNode():X.EMPTY_NODE,r);return CS(l)}function si(t,e){return pg(e,t.syncPointTree_,null,Jo(t.pendingWriteTree_,Ce()))}function pg(t,e,n,s){if(de(t.path))return gg(t,e,n,s);{const i=e.get(Ce());n==null&&i!=null&&(n=Un(i,Ce()));let r=[];const o=ue(t.path),a=t.operationForChild(o),l=e.children.get(o);if(l&&a){const c=n?n.getImmediateChild(o):null,u=sg(s,o);r=r.concat(pg(a,l,c,u))}return i&&(r=r.concat(wc(i,t,s,n))),r}}function gg(t,e,n,s){const i=e.get(Ce());n==null&&i!=null&&(n=Un(i,Ce()));let r=[];return e.children.inorderTraversal((o,a)=>{const l=n?n.getImmediateChild(o):null,c=sg(s,o),u=t.operationForChild(o);u&&(r=r.concat(gg(u,a,l,c)))}),i&&(r=r.concat(wc(i,t,s,n))),r}function mg(t,e){const n=e.query,s=Zi(t,n);return{hashFn:()=>(wS(e)||X.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?FS(t,n._path,s):LS(t,n._path);{const r=jS(i,n);return wo(t,n,null,r)}}}}function Zi(t,e){const n=Zo(e);return t.queryToTagMap.get(n)}function Zo(t){return t._path.toString()+"$"+t._queryIdentifier}function Sc(t,e){return t.tagToQueryMap.get(e)}function Ec(t){const e=t.indexOf("$");return F(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new xe(t.substr(0,e))}}function Ic(t,e,n){const s=t.syncPointTree_.get(e);F(s,"Missing sync point for query tag that we're tracking");const i=Jo(t.pendingWriteTree_,e);return wc(s,n,i,null)}function BS(t){return t.fold((e,n,s)=>{if(n&&jn(n))return[Qo(n)];{let i=[];return n&&(i=ug(n)),tt(s,(r,o)=>{i=i.concat(o)}),i}})}function Ni(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(NS())(t._repo,t._path):t}function HS(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=Zo(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function WS(){return MS++}function VS(t,e,n){const s=e._path,i=Zi(t,e),r=mg(t,n),o=t.listenProvider_.startListening(Ni(e),i,r.hashFn,r.onComplete),a=t.syncPointTree_.subtree(s);if(i)F(!jn(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((c,u,h)=>{if(!de(c)&&u&&jn(u))return[Qo(u).query];{let d=[];return u&&(d=d.concat(ug(u).map(y=>y.query))),tt(h,(y,v)=>{d=d.concat(v)}),d}});for(let c=0;c<l.length;++c){const u=l[c];t.listenProvider_.stopListening(Ni(u),Zi(t,u))}}return o}function jS(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}/**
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
 */class Tc{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Tc(n)}node(){return this.node_}}class xc{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=We(this.path_,e);return new xc(this.syncTree_,n)}node(){return Xo(this.syncTree_,this.path_)}}const zS=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},$h=function(t,e,n){if(!t||typeof t!="object")return t;if(F(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return KS(t[".sv"],e,n);if(typeof t[".sv"]=="object")return GS(t[".sv"],e);F(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},KS=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:F(!1,"Unexpected server value: "+t)}},GS=function(t,e,n){t.hasOwnProperty("increment")||F(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&F(!1,"Unexpected increment value: "+s);const i=e.node();if(F(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},_g=function(t,e,n,s){return Ac(e,new xc(n,t),s)},kc=function(t,e,n){return Ac(t,new Tc(e),n)};function Ac(t,e,n){const s=t.getPriority().val(),i=$h(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,a=$h(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new Xe(a,He(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new Xe(i))),o.forEachChild(Ue,(a,l)=>{const c=Ac(l,e.getImmediateChild(a),n);c!==l&&(r=r.updateImmediateChild(a,c))}),r}}/**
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
 */class Rc{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function ea(t,e){let n=e instanceof xe?e:new xe(e),s=t,i=ue(n);for(;i!==null;){const r=ds(s.node.children,i)||{children:{},childCount:0};s=new Rc(i,s,r),n=Ne(n),i=ue(n)}return s}function Cs(t){return t.node.value}function Pc(t,e){t.node.value=e,Cl(t)}function yg(t){return t.node.childCount>0}function qS(t){return Cs(t)===void 0&&!yg(t)}function ta(t,e){tt(t.node.children,(n,s)=>{e(new Rc(n,t,s))})}function vg(t,e,n,s){n&&e(t),ta(t,i=>{vg(i,e,!0)})}function YS(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function pr(t){return new xe(t.parent===null?t.name:pr(t.parent)+"/"+t.name)}function Cl(t){t.parent!==null&&JS(t.parent,t.name,t)}function JS(t,e,n){const s=qS(n),i=Vt(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,Cl(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,Cl(t))}/**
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
 */const QS=/[\[\].#$\/\u0000-\u001F\u007F]/,XS=/[\[\].#$\u0000-\u001F\u007F]/,Da=10*1024*1024,Nc=function(t){return typeof t=="string"&&t.length!==0&&!QS.test(t)},bg=function(t){return typeof t=="string"&&t.length!==0&&!XS.test(t)},ZS=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),bg(t)},Mc=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!Go(t)||t&&typeof t=="object"&&Vt(t,".sv")},Co=function(t,e,n,s){s&&e===void 0||gr(Hs(t,"value"),e,n)},gr=function(t,e,n){const s=n instanceof xe?new mC(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+ts(s));if(typeof e=="function")throw new Error(t+"contains a function "+ts(s)+" with contents = "+e.toString());if(Go(e))throw new Error(t+"contains "+e.toString()+" "+ts(s));if(typeof e=="string"&&e.length>Da/3&&Wo(e)>Da)throw new Error(t+"contains a string greater than "+Da+" utf8 bytes "+ts(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(tt(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Nc(o)))throw new Error(t+" contains an invalid key ("+o+") "+ts(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);_C(s,o),gr(t,a,s),yC(s)}),i&&r)throw new Error(t+' contains ".value" child '+ts(s)+" in addition to actual children.")}},eE=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=qi(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Nc(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(gC);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&At(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},wg=function(t,e,n,s){const i=Hs(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];tt(e,(o,a)=>{const l=new xe(o);if(gr(i,a,We(n,l)),cc(l)===".priority"&&!Mc(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),eE(i,r)},tE=function(t,e,n){if(Go(e))throw new Error(Hs(t,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Mc(e))throw new Error(Hs(t,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},Cg=function(t,e,n,s){if(!bg(n))throw new Error(Hs(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},nE=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Cg(t,e,n)},os=function(t,e){if(ue(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},sE=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Nc(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!ZS(n))throw new Error(Hs(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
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
 */class iE{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function na(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!uc(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function Sg(t,e,n){na(t,n),Eg(t,s=>uc(s,e))}function Tt(t,e,n){na(t,n),Eg(t,s=>At(s,e)||At(e,s))}function Eg(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(rE(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function rE(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();ki&&et("event: "+n.toString()),ti(s)}}}/**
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
 */const oE="repo_interrupt",aE=25;class lE{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new iE,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=fo(),this.transactionQueueTree_=new Rc,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function cE(t,e,n){if(t.stats_=ac(t.repoInfo_),t.forceRestClient_||B0())t.server_=new ho(t.repoInfo_,(s,i,r,o)=>{Bh(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>Hh(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Qe(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new vn(t.repoInfo_,e,(s,i,r,o)=>{Bh(t,s,i,r,o)},s=>{Hh(t,s)},s=>{uE(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=z0(t.repoInfo_,()=>new jC(t.stats_,t.server_)),t.infoData_=new $C,t.infoSyncTree_=new Uh({startListening:(s,i,r,o)=>{let a=[];const l=t.infoData_.getNode(s._path);return l.isEmpty()||(a=fr(t.infoSyncTree_,s._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Oc(t,"connected",!1),t.serverSyncTree_=new Uh({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(a,l)=>{const c=o(a,l);Tt(t.eventQueue_,s._path,c)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function Ig(t){const n=t.infoData_.getNode(new xe(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function mr(t){return zS({timestamp:Ig(t)})}function Bh(t,e,n,s,i){t.dataUpdateCount++;const r=new xe(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const l=eo(n,c=>He(c));o=US(t.serverSyncTree_,r,l,i)}else{const l=He(n);o=fg(t.serverSyncTree_,r,l,i)}else if(s){const l=eo(n,c=>He(c));o=DS(t.serverSyncTree_,r,l)}else{const l=He(n);o=fr(t.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=qs(t,r)),Tt(t.eventQueue_,a,o)}function Hh(t,e){Oc(t,"connected",e),e===!1&&pE(t)}function uE(t,e){tt(e,(n,s)=>{Oc(t,n,s)})}function Oc(t,e,n){const s=new xe("/.info/"+e),i=He(n);t.infoData_.updateSnapshot(s,i);const r=fr(t.infoSyncTree_,s,i);Tt(t.eventQueue_,s,r)}function sa(t){return t.nextWriteId_++}function hE(t,e,n){const s=$S(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=He(i).withIndex(e._queryParams.getIndex());wl(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=fr(t.serverSyncTree_,e._path,r);else{const a=Zi(t.serverSyncTree_,e);o=fg(t.serverSyncTree_,e._path,r,a)}return Tt(t.eventQueue_,e._path,o),wo(t.serverSyncTree_,e,n,null,!0),r},i=>(ii(t,"get for query "+Qe(e)+" failed: "+i),Promise.reject(new Error(i))))}function dE(t,e,n,s,i){ii(t,"set",{path:e.toString(),value:n,priority:s});const r=mr(t),o=He(n,s),a=Xo(t.serverSyncTree_,e),l=kc(o,a,r),c=sa(t),u=Cc(t.serverSyncTree_,e,l,c,!0);na(t.eventQueue_,u),t.server_.put(e.toString(),o.val(!0),(d,y)=>{const v=d==="ok";v||pt("set at "+e+" failed: "+d);const _=Nn(t.serverSyncTree_,c,!v);Tt(t.eventQueue_,e,_),zn(t,i,d,y)});const h=Lc(t,e);qs(t,h),Tt(t.eventQueue_,h,[])}function fE(t,e,n,s){ii(t,"update",{path:e.toString(),value:n});let i=!0;const r=mr(t),o={};if(tt(n,(a,l)=>{i=!1,o[a]=_g(We(e,a),He(l),t.serverSyncTree_,r)}),i)et("update() called with empty data.  Don't do anything."),zn(t,s,"ok",void 0);else{const a=sa(t),l=OS(t.serverSyncTree_,e,o,a);na(t.eventQueue_,l),t.server_.merge(e.toString(),n,(c,u)=>{const h=c==="ok";h||pt("update at "+e+" failed: "+c);const d=Nn(t.serverSyncTree_,a,!h),y=d.length>0?qs(t,e):e;Tt(t.eventQueue_,y,d),zn(t,s,c,u)}),tt(n,c=>{const u=Lc(t,We(e,c));qs(t,u)}),Tt(t.eventQueue_,e,[])}}function pE(t){ii(t,"onDisconnectEvents");const e=mr(t),n=fo();gl(t.onDisconnect_,Ce(),(i,r)=>{const o=_g(i,r,t.serverSyncTree_,e);ni(n,i,o)});let s=[];gl(n,Ce(),(i,r)=>{s=s.concat(fr(t.serverSyncTree_,i,r));const o=Lc(t,i);qs(t,o)}),t.onDisconnect_=fo(),Tt(t.eventQueue_,Ce(),s)}function gE(t,e,n){t.server_.onDisconnectCancel(e.toString(),(s,i)=>{s==="ok"&&pl(t.onDisconnect_,e),zn(t,n,s,i)})}function Wh(t,e,n,s){const i=He(n);t.server_.onDisconnectPut(e.toString(),i.val(!0),(r,o)=>{r==="ok"&&ni(t.onDisconnect_,e,i),zn(t,s,r,o)})}function mE(t,e,n,s,i){const r=He(n,s);t.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&ni(t.onDisconnect_,e,r),zn(t,i,o,a)})}function _E(t,e,n,s){if(Zr(n)){et("onDisconnect().update() called with empty data.  Don't do anything."),zn(t,s,"ok",void 0);return}t.server_.onDisconnectMerge(e.toString(),n,(i,r)=>{i==="ok"&&tt(n,(o,a)=>{const l=He(a);ni(t.onDisconnect_,We(e,o),l)}),zn(t,s,i,r)})}function yE(t,e,n){let s;ue(e._path)===".info"?s=wl(t.infoSyncTree_,e,n):s=wl(t.serverSyncTree_,e,n),Sg(t.eventQueue_,e._path,s)}function Vh(t,e,n){let s;ue(e._path)===".info"?s=wo(t.infoSyncTree_,e,n):s=wo(t.serverSyncTree_,e,n),Sg(t.eventQueue_,e._path,s)}function vE(t){t.persistentConnection_&&t.persistentConnection_.interrupt(oE)}function ii(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),et(n,...e)}function zn(t,e,n,s){e&&ti(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function bE(t,e,n,s,i,r){ii(t,"transaction on "+e);const o={path:e,update:n,onComplete:s,status:null,order:Sp(),applyLocally:r,retryCount:0,unwatcher:i,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=Dc(t,e,void 0);o.currentInputSnapshot=a;const l=o.update(a.val());if(l===void 0)o.unwatcher(),o.currentOutputSnapshotRaw=null,o.currentOutputSnapshotResolved=null,o.onComplete&&o.onComplete(null,!1,o.currentInputSnapshot);else{gr("transaction failed: Data returned ",l,o.path),o.status=0;const c=ea(t.transactionQueueTree_,e),u=Cs(c)||[];u.push(o),Pc(c,u);let h;typeof l=="object"&&l!==null&&Vt(l,".priority")?(h=ds(l,".priority"),F(Mc(h),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):h=(Xo(t.serverSyncTree_,e)||X.EMPTY_NODE).getPriority().val();const d=mr(t),y=He(l,h),v=kc(y,a,d);o.currentOutputSnapshotRaw=y,o.currentOutputSnapshotResolved=v,o.currentWriteId=sa(t);const _=Cc(t.serverSyncTree_,e,v,o.currentWriteId,o.applyLocally);Tt(t.eventQueue_,e,_),ia(t,t.transactionQueueTree_)}}function Dc(t,e,n){return Xo(t.serverSyncTree_,e,n)||X.EMPTY_NODE}function ia(t,e=t.transactionQueueTree_){if(e||ra(t,e),Cs(e)){const n=xg(t,e);F(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&wE(t,pr(e),n)}else yg(e)&&ta(e,n=>{ia(t,n)})}function wE(t,e,n){const s=n.map(c=>c.currentWriteId),i=Dc(t,e,s);let r=i;const o=i.hash();for(let c=0;c<n.length;c++){const u=n[c];F(u.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),u.status=1,u.retryCount++;const h=dt(e,u.path);r=r.updateChild(h,u.currentOutputSnapshotRaw)}const a=r.val(!0),l=e;t.server_.put(l.toString(),a,c=>{ii(t,"transaction put response",{path:l.toString(),status:c});let u=[];if(c==="ok"){const h=[];for(let d=0;d<n.length;d++)n[d].status=2,u=u.concat(Nn(t.serverSyncTree_,n[d].currentWriteId)),n[d].onComplete&&h.push(()=>n[d].onComplete(null,!0,n[d].currentOutputSnapshotResolved)),n[d].unwatcher();ra(t,ea(t.transactionQueueTree_,e)),ia(t,t.transactionQueueTree_),Tt(t.eventQueue_,e,u);for(let d=0;d<h.length;d++)ti(h[d])}else{if(c==="datastale")for(let h=0;h<n.length;h++)n[h].status===3?n[h].status=4:n[h].status=0;else{pt("transaction at "+l.toString()+" failed: "+c);for(let h=0;h<n.length;h++)n[h].status=4,n[h].abortReason=c}qs(t,e)}},o)}function qs(t,e){const n=Tg(t,e),s=pr(n),i=xg(t,n);return CE(t,i,s),s}function CE(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],c=dt(n,l.path);let u=!1,h;if(F(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)u=!0,h=l.abortReason,i=i.concat(Nn(t.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=aE)u=!0,h="maxretry",i=i.concat(Nn(t.serverSyncTree_,l.currentWriteId,!0));else{const d=Dc(t,l.path,o);l.currentInputSnapshot=d;const y=e[a].update(d.val());if(y!==void 0){gr("transaction failed: Data returned ",y,l.path);let v=He(y);typeof y=="object"&&y!=null&&Vt(y,".priority")||(v=v.updatePriority(d.getPriority()));const b=l.currentWriteId,k=mr(t),U=kc(v,d,k);l.currentOutputSnapshotRaw=v,l.currentOutputSnapshotResolved=U,l.currentWriteId=sa(t),o.splice(o.indexOf(b),1),i=i.concat(Cc(t.serverSyncTree_,l.path,U,l.currentWriteId,l.applyLocally)),i=i.concat(Nn(t.serverSyncTree_,b,!0))}else u=!0,h="nodata",i=i.concat(Nn(t.serverSyncTree_,l.currentWriteId,!0))}Tt(t.eventQueue_,n,i),i=[],u&&(e[a].status=2,function(d){setTimeout(d,Math.floor(0))}(e[a].unwatcher),e[a].onComplete&&(h==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(h),!1,null))))}ra(t,t.transactionQueueTree_);for(let a=0;a<s.length;a++)ti(s[a]);ia(t,t.transactionQueueTree_)}function Tg(t,e){let n,s=t.transactionQueueTree_;for(n=ue(e);n!==null&&Cs(s)===void 0;)s=ea(s,n),e=Ne(e),n=ue(e);return s}function xg(t,e){const n=[];return kg(t,e,n),n.sort((s,i)=>s.order-i.order),n}function kg(t,e,n){const s=Cs(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);ta(e,i=>{kg(t,i,n)})}function ra(t,e){const n=Cs(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,Pc(e,n.length>0?n:void 0)}ta(e,s=>{ra(t,s)})}function Lc(t,e){const n=pr(Tg(t,e)),s=ea(t.transactionQueueTree_,e);return YS(s,i=>{La(t,i)}),La(t,s),vg(s,i=>{La(t,i)}),n}function La(t,e){const n=Cs(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3?(F(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):n[o].status===1?(F(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):(F(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(Nn(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?Pc(e,void 0):n.length=r+1,Tt(t.eventQueue_,pr(e),i);for(let o=0;o<s.length;o++)ti(s[o])}}/**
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
 */function SE(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function EE(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):pt(`Invalid query segment '${n}' in query '${t}'`)}return e}const jh=function(t,e){const n=IE(t),s=n.namespace;n.domain==="firebase.com"&&bn(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&bn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||N0();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new Lp(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new xe(n.pathString)}},IE=function(t){let e="",n="",s="",i="",r="",o=!0,a="https",l=443;if(typeof t=="string"){let c=t.indexOf("//");c>=0&&(a=t.substring(0,c-1),t=t.substring(c+2));let u=t.indexOf("/");u===-1&&(u=t.length);let h=t.indexOf("?");h===-1&&(h=t.length),e=t.substring(0,Math.min(u,h)),u<h&&(i=SE(t.substring(u,h)));const d=EE(t.substring(Math.min(t.length,h)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;const y=e.slice(0,c);if(y.toLowerCase()==="localhost")n="localhost";else if(y.split(".").length<=2)n=y;else{const v=e.indexOf(".");s=e.substring(0,v).toLowerCase(),n=e.substring(v+1),r=s}"ns"in d&&(r=d.ns)}return{host:e,port:l,domain:n,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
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
 */const zh="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",TE=function(){let t=0;const e=[];return function(n){const s=n===t;t=n;let i;const r=new Array(8);for(i=7;i>=0;i--)r[i]=zh.charAt(n%64),n=Math.floor(n/64);F(n===0,"Cannot push at time == 0");let o=r.join("");if(s){for(i=11;i>=0&&e[i]===63;i--)e[i]=0;e[i]++}else for(i=0;i<12;i++)e[i]=Math.floor(Math.random()*64);for(i=0;i<12;i++)o+=zh.charAt(e[i]);return F(o.length===20,"nextPushId: Length should be 20."),o}}();/**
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
 */class xE{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Qe(this.snapshot.exportVal())}}class kE{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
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
 */class Ag{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return F(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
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
 */class AE{constructor(e,n){this._repo=e,this._path=n}cancel(){const e=new Ot;return gE(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){os("OnDisconnect.remove",this._path);const e=new Ot;return Wh(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){os("OnDisconnect.set",this._path),Co("OnDisconnect.set",e,this._path,!1);const n=new Ot;return Wh(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}setWithPriority(e,n){os("OnDisconnect.setWithPriority",this._path),Co("OnDisconnect.setWithPriority",e,this._path,!1),tE("OnDisconnect.setWithPriority",n);const s=new Ot;return mE(this._repo,this._path,e,n,s.wrapCallback(()=>{})),s.promise}update(e){os("OnDisconnect.update",this._path),wg("OnDisconnect.update",e,this._path);const n=new Ot;return _E(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}}/**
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
 */class Fc{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return de(this._path)?null:cc(this._path)}get ref(){return new sn(this._repo,this._path)}get _queryIdentifier(){const e=kh(this._queryParams),n=rc(e);return n==="{}"?"default":n}get _queryObject(){return kh(this._queryParams)}isEqual(e){if(e=at(e),!(e instanceof Fc))return!1;const n=this._repo===e._repo,s=uc(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+pC(this._path)}}class sn extends Fc{constructor(e,n){super(e,n,new pc,!1)}get parent(){const e=zp(this._path);return e===null?null:new sn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Ys{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new xe(e),s=er(this.ref,e);return new Ys(this._node.getChild(n),s,Ue)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new Ys(i,er(this.ref,s),Ue)))}hasChild(e){const n=new xe(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Kh(t,e){return t=at(t),t._checkNotDeleted("ref"),e!==void 0?er(t._root,e):t._root}function er(t,e){return t=at(t),ue(t._path)===null?nE("child","path",e):Cg("child","path",e),new sn(t._repo,We(t._path,e))}function RE(t){return t=at(t),new AE(t._repo,t._path)}function PE(t,e){t=at(t),os("push",t._path),Co("push",e,t._path,!0);const n=Ig(t._repo),s=TE(n),i=er(t,s),r=er(t,s);let o;return o=Promise.resolve(r),i.then=o.then.bind(o),i.catch=o.then.bind(o,void 0),i}function xs(t,e){t=at(t),os("set",t._path),Co("set",e,t._path,!1);const n=new Ot;return dE(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function Ar(t,e){wg("update",e,t._path);const n=new Ot;return fE(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function ks(t){t=at(t);const e=new Ag(()=>{}),n=new oa(e);return hE(t._repo,t,n).then(s=>new Ys(s,new sn(t._repo,t._path),t._queryParams.getIndex()))}class oa{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new xE("value",this,new Ys(e.snapshotNode,new sn(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new kE(this,e,n):null}matches(e){return e instanceof oa?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function NE(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const l=n,c=(u,h)=>{Vh(t._repo,t,a),l(u,h)};c.userCallback=n.userCallback,c.context=n.context,n=c}const o=new Ag(n,r||void 0),a=new oa(o);return yE(t._repo,t,a),()=>Vh(t._repo,t,a)}function Sl(t,e,n,s){return NE(t,"value",e,n,s)}TS(sn);PS(sn);/**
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
 */const ME="FIREBASE_DATABASE_EMULATOR_HOST",El={};let OE=!1;function DE(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=rr(r);t.repoInfo_=new Lp(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function LE(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||bn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),et("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=jh(r,i),a=o.repoInfo,l;typeof process<"u"&&uh&&(l=uh[ME]),l?(r=`http://${l}?ns=${a.namespace}`,o=jh(r,i),a=o.repoInfo):o.repoInfo.secure;const c=new W0(t.name,t.options,e);sE("Invalid Firebase Database URL",o),de(o.path)||bn("Database URL must point to the root of a Firebase Database (not including a child path).");const u=UE(a,t,c,new H0(t,n));return new $E(u,t)}function FE(t,e){const n=El[e];(!n||n[t.key]!==t)&&bn(`Database ${e}(${t.repoInfo_}) has already been deleted.`),vE(t),delete n[t.key]}function UE(t,e,n,s){let i=El[e.name];i||(i={},El[e.name]=i);let r=i[t.toURLString()];return r&&bn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new lE(t,OE,n,s),i[t.toURLString()]=r,r}class $E{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(cE(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new sn(this._repo,Ce())),this._rootInternal}_delete(){return this._rootInternal!==null&&(FE(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&bn("Cannot call "+e+" on a deleted database.")}}function BE(t=Uf(),e){const n=Jl(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=Ky("database");s&&HE(n,...s)}return n}function HE(t,e,n,s={}){t=at(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&fs(s,r.repoInfo_.emulatorOptions))return;bn("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&bn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Ur(Ur.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:Gy(s.mockUserToken,t.app.options.projectId);o=new Ur(a)}rr(e)&&Of(e),DE(r,i,s,o)}/**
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
 */function WE(t){x0(Zs),Ws(new ps("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return LE(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),Dn(hh,dh,t),Dn(hh,dh,"esm2020")}/**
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
 */const VE={".sv":"timestamp"};function jE(){return VE}/**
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
 */class zE{constructor(e,n){this.committed=e,this.snapshot=n}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}}function KE(t,e,n){if(t=at(t),os("Reference.transaction",t._path),t.key===".length"||t.key===".keys")throw"Reference.transaction failed: "+t.key+" is a read-only object.";const s=!0,i=new Ot,r=(a,l,c)=>{let u=null;a?i.reject(a):(u=new Ys(c,new sn(t._repo,t._path),Ue),i.resolve(new zE(l,u)))},o=Sl(t,()=>{});return bE(t._repo,t._path,e,r,o,s),i.promise}/**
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
 */vn.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};vn.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};WE();const GE={apiKey:"AIzaSyD0HOmZjHOXUNmX-ADjp0lh7AyyEF7quhs",authDomain:"guessmynum.firebaseapp.com",databaseURL:"https://guessmynum-default-rtdb.firebaseio.com",projectId:"guessmynum",storageBucket:"guessmynum.firebasestorage.app",messagingSenderId:"738422329905",appId:"1:738422329905:web:ba1ca8b849ec4c9b6ebb10"},Gh="whoamiRooms",As={nextSeat:Sf,isGameOver:Ef,shuffle:Wl};let Rr=null,Fa=null;function qE(){Rr||(Rr=lb()[0]??Ff(GE));const t=T0(Rr);return Fa||(Fa=new Promise((e,n)=>{const s=uw(t,i=>{i&&(s(),e(i.uid))});iw(t).catch(i=>{s(),n(new Ie("no-auth","Could not sign in. Anonymous sign-in may be off for this Firebase project."))})})),{db:BE(Rr),authReady:Fa}}function YE(t){return t?Object.entries(t).sort(([e,n],[s,i])=>(n.at??0)-(i.at??0)||(e<s?-1:1)).map(([,e])=>e):[]}function JE(){const{db:t,authReady:e}=qE();let n=null,s="",i=[];const r=new Map,o=new Set;let a={code:"",status:"lobby",hostId:null,settings:{rounds:4,turnSeconds:0},players:{},progress:{},secrets:{},history:[],turn:{seat:0,pending:null},order:[]};const l=b=>Kh(t,`${Gh}/${s}${b?`/${b}`:""}`),c=()=>{const b={...a,order:nl(a.players)};a.order=b.order,o.forEach(k=>k(b))};function u(){const b=new Set(Object.keys(a.players).filter(k=>k!==n||a.status==="done"));for(const[k,U]of r)b.has(k)||(U(),r.delete(k));for(const k of b){if(r.has(k))continue;const U=Sl(l(`secrets/${k}`),W=>{W.exists()&&(a.secrets[k]=W.val()),c()},()=>{});r.set(k,U)}}function h(){const b=(k,U)=>Sl(l(k),W=>{U(W.val()),(k==="players"||k==="meta")&&u(),c()});i=[b("meta",k=>{a.status=(k==null?void 0:k.status)??"lobby",a.hostId=(k==null?void 0:k.hostId)??null,a.settings=(k==null?void 0:k.settings)??{rounds:4,turnSeconds:0},a.code=s}),b("players",k=>{a.players=k??{}}),b("progress",k=>{a.progress=k??{}}),b("turn",k=>{a.turn=k??{seat:0,pending:null}}),b("history",k=>{a.history=YE(k)})]}async function d(b,k){var z;n=await e,s=b;const U=await ks(l("meta"));if(!U.exists())throw new Ie("no-room",`No room with the code ${b}.`);if(U.val().status!=="lobby")throw new Ie("in-progress","That game has already started.");const W=(await ks(l("players"))).val()??{};if(!W[n]&&Object.keys(W).length>=8)throw new Ie("full","That room is full.");return await xs(l(`players/${n}`),{name:String(k||"Player").slice(0,14),joinedAt:((z=W[n])==null?void 0:z.joinedAt)??Date.now(),online:!0}),RE(l(`players/${n}/online`)).set(!1),h(),s}async function y(b,{expectSeat:k,expectPending:U}){if(!(await KE(l("turn"),A=>{var H;const j=A??{seat:0,pending:null};if(j.seat!==k)return;const N=((H=j.pending)==null?void 0:H.at)??null;if((U??null)===N)return b.turn})).committed)throw new Ie("out-of-sync","That turn has already been played. Catching up…");const z={"meta/status":b.status};for(const A of Object.keys(b.progress??{}))z[`progress/${A}`]=b.progress[A];const G=b.history.length-a.history.length;if(G>0)for(const A of b.history.slice(-G))z[`history/${PE(l("history")).key}`]=A;await Ar(l(""),z)}const v=()=>{var b;return a.order[((b=a.turn)==null?void 0:b.seat)??-1]},_=()=>a.order[Jr(a.order,a.turn.seat)];return{get me(){return n},get code(){return s},subscribe(b){return o.add(b),b({...a}),()=>o.delete(b)},async create(b,k,U){n=await e;for(let W=0;W<6;W++){const z=wf();if(!(await ks(Kh(t,`${Gh}/${z}/meta`))).exists())return s=z,await xs(l("meta"),{status:"lobby",hostId:n,packs:k??["stars","deep"],settings:U??{rounds:4,turnSeconds:0},createdAt:jE()}),await xs(l("turn"),{seat:0,pending:null}),await d(s,b),s}throw new Ie("no-code","Could not open a room. Try again.")},join:d,async start(){const b=nl(a.players),U=((await ks(l("meta/packs"))).val()??["stars","deep"]).flatMap(z=>{var G;return((G=yt[z])==null?void 0:G.cards)??[]}),W=yf({...a,order:b},U.length?U:yt.all.cards,As);await Ar(l(""),{"meta/status":"playing",turn:W.turn,progress:W.progress,secrets:W.secrets})},async ask(b){const k=Za({...a,order:a.order},{by:n,question:b,answererUid:_(),at:Date.now()});await xs(l("turn"),k.turn)},async answer(b){var W;const k=((W=a.turn.pending)==null?void 0:W.at)??null,U=el({...a},{by:n,answer:b,at:Date.now()},As);await y(U,{expectSeat:a.turn.seat,expectPending:k})},async skipAnswer(){const b=vf({...a},{by:n});await xs(l("turn"),b.turn)},async guess(b){if(!a.secrets[n]&&!(await ks(l(`secrets/${n}`))).exists())throw new Ie("no-card","Your card has not been dealt yet.");const U=(await ks(l(`secrets/${n}/actor`))).val(),W=String(b).trim().toLowerCase()===String(U).toLowerCase(),z=fn({...a},{by:n,type:"guess",guess:b,correct:W,at:Date.now()},As);await y(z,{expectSeat:a.turn.seat,expectPending:null})},async kick(b){const k=bf({...a},{by:n,uid:b},As);await Ar(l(""),{[`players/${b}`]:null,[`progress/${b}`]:null,[`secrets/${b}`]:null,turn:k.turn,"meta/status":k.status})},async pass(){const b=fn({...a},{by:n,type:"pass",at:Date.now()},As);await y(b,{expectSeat:a.turn.seat,expectPending:null})},async setSettings(b){await Ar(l("meta"),{settings:{...a.settings,...b}})},async showFilm(){const b=fn({...a},{by:n,type:"film",at:Date.now()},As);await y(b,{expectSeat:a.turn.seat,expectPending:null})},async leave(){if(n&&s)try{await xs(l(`players/${n}/online`),!1)}catch{}},destroy(){i.forEach(b=>b()),r.forEach(b=>b()),r.clear(),i=[],o.clear()},get activeUid(){return v()}}}let di=null,Uc=!1;function QE(t){Uc=t}function XE(){if(Uc)return null;if(!di){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;di=new t}return di.state==="suspended"&&di.resume(),di}function cn(t,e=.09,n="triangle",s=.06){const i=XE();if(!i)return;const r=i.createOscillator(),o=i.createGain();r.type=n,r.frequency.setValueAtTime(t,i.currentTime),o.gain.setValueAtTime(1e-4,i.currentTime),o.gain.exponentialRampToValueAtTime(s,i.currentTime+.012),o.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),r.connect(o).connect(i.destination),r.start(),r.stop(i.currentTime+e+.02)}function Xn(t){Uc||navigator.vibrate&&navigator.vibrate(t)}const In={tap:()=>{cn(520,.05,"square",.035),Xn(8)},yes:()=>{cn(660,.08),Xn(12)},no:()=>{cn(300,.1,"sawtooth",.045),Xn(18)},maybe:()=>{cn(460,.08,"sine",.05),Xn(10)},reveal:()=>{cn(392,.1),setTimeout(()=>cn(523,.14),90),Xn([14,50,20])},solved:()=>{[523,659,784,1047].forEach((t,e)=>setTimeout(()=>cn(t,.16),e*85)),Xn([24,60,24,60,50])},failed:()=>{[330,262,196].forEach((t,e)=>setTimeout(()=>cn(t,.2,"sawtooth",.05),e*110)),Xn([40,70,90])},tick:()=>cn(880,.04,"square",.028)},qh="who-am-i:online:v1";let Re=null,fi=null;function ZE(){try{return new URLSearchParams(location.search).has("demo")}catch{return!1}}function eI(t){const e=`${(t==null?void 0:t.code)??""} ${(t==null?void 0:t.message)??""}`.toLowerCase();return e.includes("permission")||e.includes("permission_denied")}const Ss=wy("room",{state:()=>({phase:"home",myName:"",packs:["stars","deep"],room:null,me:null,error:"",tab:"history",passing:!1,composing:!1,guessing:!1,muted:!1,busy:!1,joinCode:"",demo:!1,demoForced:!1,settings:{rounds:4,turnSeconds:45},now:Date.now(),needsRules:!1}),getters:{connected:t=>!!t.room,code:t=>{var e;return((e=t.room)==null?void 0:e.code)??""},order:t=>{var e;return((e=t.room)==null?void 0:e.order)??[]},players:t=>{var e;return((e=t.room)==null?void 0:e.players)??{}},history:t=>{var e;return((e=t.room)==null?void 0:e.history)??[]},pending:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.turn)==null?void 0:n.pending)??null},activeUid:t=>{var e,n,s,i;return((i=(e=t.room)==null?void 0:e.order)==null?void 0:i[((s=(n=t.room)==null?void 0:n.turn)==null?void 0:s.seat)??-1])??null},isMyTurn(){return this.activeUid===this.me},answererUid(t){return!t.room||t.room.order.length<2?null:t.room.order[Jr(t.room.order,t.room.turn.seat)]},iAnswer(t){var e,n;return!!((n=(e=t.room)==null?void 0:e.turn)!=null&&n.pending&&t.room.turn.pending.answererUid===t.me)},myProgress(t){var e;return hs((e=t.room)==null?void 0:e.progress,t.me)},myWorth(t){return t.room?Iy(t.room.progress,t.me):0},secretOf:t=>e=>{var n,s,i;return e===t.me&&((n=t.room)==null?void 0:n.status)!=="done"?null:((i=(s=t.room)==null?void 0:s.secrets)==null?void 0:i[e])??null},myFilms(t){var e;return(((e=t.room)==null?void 0:e.history)??[]).filter(n=>n.uid===t.me&&n.type==="film").map(n=>n.film)},filmsLeft(t){var i,r,o;const n=(r=(i=t.room)==null?void 0:i.secrets)==null?void 0:r[t.me],s=((o=n==null?void 0:n.films)==null?void 0:o.length)??4;return Math.max(0,s-this.myProgress.filmsShown)},standings(t){var e;return[...((e=t.room)==null?void 0:e.order)??[]].map((n,s)=>{var i;return{uid:n,seat:s,name:((i=t.room.players[n])==null?void 0:i.name)??"",...hs(t.room.progress,n)}}).sort((n,s)=>s.score-n.score||n.turns-s.turns||n.seat-s.seat)},podium(t){return t.room?Ty(t.room.order,t.room.progress,t.room.players):[]},placesLeft(t){if(!t.room)return 0;const e=t.room.order.filter(n=>{var s,i;return(i=(s=t.room.progress)==null?void 0:s[n])==null?void 0:i.solved}).length;return Math.max(0,Cf(t.room.order.length)-e)},packCards(t){return t.packs.flatMap(e=>{var n;return((n=yt[e])==null?void 0:n.cards)??[]})},isHost:t=>!!t.room&&(!t.room.hostId||t.room.hostId===t.me),roundNo:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.turn)==null?void 0:n.round)??1},roundsTotal:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.settings)==null?void 0:n.rounds)??t.settings.rounds},secondsLeft(t){var n,s,i;const e=(s=(n=t.room)==null?void 0:n.turn)==null?void 0:s.deadline;return!e||((i=t.room)==null?void 0:i.status)!=="playing"?null:Math.max(0,Math.ceil((e-t.now)/1e3))}},actions:{init(){try{const t=JSON.parse(localStorage.getItem(qh)??"null");t!=null&&t.myName&&(this.myName=String(t.myName).slice(0,14)),Array.isArray(t==null?void 0:t.packs)&&t.packs.length&&(this.packs=t.packs.filter(e=>yt[e])),typeof(t==null?void 0:t.muted)=="boolean"&&this.setMute(t.muted),t!=null&&t.settings&&(this.settings={...this.settings,...t.settings}),this.startClock()}catch{}},save(){try{localStorage.setItem(qh,JSON.stringify({myName:this.myName,packs:this.packs,muted:this.muted,settings:this.settings}))}catch{}},setMute(t){this.muted=t,QE(t),this.save()},togglePack(t){const e=this.packs.includes(t)?this.packs.filter(n=>n!==t):[...this.packs,t];e.length&&(this.packs=e,In.tap(),this.save())},go(t){this.phase=t},newTransport(){return this.demo=ZE()||this.demoForced,this.demo?Ny({myName:this.myName.trim()||"You",packs:this.packs,settings:this.settings}):JE()},async host(){this.save(),this.teardown(),await this.guard(async()=>{Re=this.newTransport(),Re.subscribe(t=>this.onRoom(t)),this.startClock(),await Re.create(this.myName.trim()||"Player",this.packs),this.me=Re.me,this.phase="lobby"})},async playDemo(){this.demoForced=!0,this.needsRules=!1,await this.host()},async joinRoom(){const t=Py(this.joinCode);if(!Ry(t)){this.error="A room code is six letters and numbers.",setTimeout(()=>this.error="",2600);return}this.save(),this.teardown(),await this.guard(async()=>{Re=this.newTransport(),Re.subscribe(e=>this.onRoom(e)),this.startClock(),await Re.join(t,this.myName.trim()||"Player"),this.me=Re.me,this.phase="lobby"})},onRoom(t){var n;const e=((n=this.room)==null?void 0:n.status)==="playing";this.room=t,t&&(t.status==="playing"&&this.phase==="lobby"&&(this.phase="game"),t.status==="done"&&e&&(this.phase="over",In.solved()))},startGame(){return this.guard(()=>Re.start())},ask(t){return this.composing=!1,this.guard(async()=>{await Re.ask(t),In.tap()})},answer(t){return this.guard(async()=>{await Re.answer(t),t==="yes"?In.yes():In.no()})},skipAnswer(){return this.guard(async()=>{await Re.skipAnswer(),In.maybe()})},guess(t){return this.guessing=!1,this.guard(()=>Re.guess(t))},setRounds(t){var e;this.settings={...this.settings,rounds:t},this.save(),((e=this.room)==null?void 0:e.status)==="lobby"&&this.isHost&&this.guard(()=>Re.setSettings({rounds:t}))},setTurnSeconds(t){var e;this.settings={...this.settings,turnSeconds:t},this.save(),((e=this.room)==null?void 0:e.status)==="lobby"&&this.isHost&&this.guard(()=>Re.setSettings({turnSeconds:t}))},kick(t){return this.guard(()=>Re.kick(t))},startClock(){fi||(fi=setInterval(()=>{this.now=Date.now(),!(!this.room||this.room.status!=="playing")&&(!this.isMyTurn||this.pending||ky(this.room,this.now)&&this.passTurn())},1e3))},passTurn(){if(!this.passing)return this.passing=!0,this.guard(()=>Re.pass()).finally(()=>this.passing=!1)},showFilm(){return this.guard(async()=>{await Re.showFilm(),In.maybe()})},async guard(t){try{this.error="",this.busy=!0,await t()}catch(e){eI(e)?(this.needsRules=!0,this.error=""):(this.error=(e==null?void 0:e.message)??"Something went wrong.",setTimeout(()=>this.error="",3200)),In.failed()}finally{this.busy=!1}},teardown(){var t;fi&&clearInterval(fi),fi=null,(t=Re==null?void 0:Re.leave)==null||t.call(Re),Re==null||Re.destroy(),Re=null,this.room=null,this.me=null},leave(){this.teardown(),this.phase="home"}}}),tI=["width","height"],nI=["d"],sI=["d","stroke-width"],me={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:24},stroke:{type:Number,default:2.1}},setup(t){const e=t,n={eye:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z|M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z","eye-off":"M3 3l18 18|M10.6 6.1A9.6 9.6 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.9|M6.3 7.9A16.5 16.5 0 0 0 2 12s3.6 6 10 6a9.4 9.4 0 0 0 4-.85|M9.9 9.9a3 3 0 0 0 4.2 4.2",chat:"M21 11.5a8 8 0 0 1-8.5 8 9 9 0 0 1-3.6-.7L4 20.5l1.4-4.2A8 8 0 0 1 12.5 3.5a8 8 0 0 1 8.5 8Z|M9 11h.01|M12 11h.01|M15 11h.01",film:"M3 4.5h18v15H3z|M8 4.5v15|M16 4.5v15|M3 9.5h5|M3 14.5h5|M16 9.5h5|M16 14.5h5",ticket:"M4 8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.2a2.3 2.3 0 0 0 0 4.6v1.2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.2a2.3 2.3 0 0 0 0-4.6Z|M14 6.5v11",book:"M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5Z|M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5Z",clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M12 7.2V12l3 2",users:"M16 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20|M9.5 11.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2|M21 20v-1.8a3.6 3.6 0 0 0-2.7-3.5|M15.5 4.2a3.6 3.6 0 0 1 0 7",bulb:"M9.2 17h5.6|M10 20.5h4|M12 3.5a6 6 0 0 0-3.6 10.8c.5.4.8 1 .8 1.6h5.6c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3.5Z",help:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M9.4 9.3a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.7-2.6 2.7|M12 17h.01",cards:"M5.2 8.6 13 6.3a1.8 1.8 0 0 1 2.2 1.2l2.7 9a1.8 1.8 0 0 1-1.2 2.2l-7.8 2.3a1.8 1.8 0 0 1-2.2-1.2l-2.7-9a1.8 1.8 0 0 1 1.2-2.2Z|M11.6 3.2 18.4 2a1.8 1.8 0 0 1 2.1 1.5l1.3 7.4",play:"M8 5.5v13l10.5-6.5z",exit:"M15 4.5h2.5A2.5 2.5 0 0 1 20 7v10a2.5 2.5 0 0 1-2.5 2.5H15|M10 16l-4-4 4-4|M6 12h10",globe:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M3.4 9.5h17.2|M3.4 14.5h17.2|M12 3a14 14 0 0 1 0 18|M12 3a14 14 0 0 0 0 18",copy:"M9.5 9.5h9a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 8 20v-9A1.5 1.5 0 0 1 9.5 9.5Z|M5 15.5A1.5 1.5 0 0 1 3.5 14V5A1.5 1.5 0 0 1 5 3.5h9A1.5 1.5 0 0 1 15.5 5",check:"M4.5 12.8 9.5 17.5 19.5 6.8",close:"M6 6l12 12M18 6 6 18",chevron:"M6 9.5 12 15.5 18 9.5",volume:"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M15.2 9.2a4 4 0 0 1 0 5.6|M18 6.5a8 8 0 0 1 0 11","volume-x":"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M16 9.5l5 5|M21 9.5l-5 5",sparkle:"M12 3.2 13.9 9l5.8 1.9-5.8 1.9L12 18.6 10.1 12.8 4.3 10.9 10.1 9z"},s={star:"M12 3.4l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.8z",trophy:"M6.6 3h10.8v1.9h3.3v2.4a4.9 4.9 0 0 1-4.1 4.8 5 5 0 0 1-3.4 3v2.6h3.5V21H7.3v-3.3h3.5v-2.6a5 5 0 0 1-3.4-3A4.9 4.9 0 0 1 3.3 7.3V4.9h3.3Zm0 3.8H5.2v.5a3 3 0 0 0 1.4 2.4Zm10.8 0v2.9a3 3 0 0 0 1.4-2.4v-.5Z",medal:"M8.2 2.5h7.6l-2.4 5.1h-2.8ZM12 8.6a5.7 5.7 0 1 0 0 11.4 5.7 5.7 0 0 0 0-11.4Zm0 2.3 1.1 2.2 2.4.4-1.8 1.7.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.8-1.7 2.4-.4Z"},i=Le(()=>(n[e.name]??"").split("|").filter(Boolean)),r=Le(()=>s[e.name]??null);return(o,a)=>(R(),P("svg",{width:t.size,height:t.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",class:"shrink-0"},[r.value?(R(),P("path",{key:0,d:r.value,fill:"currentColor"},null,8,nI)):De("",!0),(R(!0),P(ie,null,Je(i.value,(l,c)=>(R(),P("path",{key:c,d:l,stroke:"currentColor","stroke-width":t.stroke,"stroke-linecap":"round","stroke-linejoin":"round"},null,8,sI))),128))],8,tI))}},ht={__name:"PopButton",props:{tone:{type:String,default:"grass"},size:{type:String,default:"md"},block:{type:Boolean,default:!1}},setup(t){const e=t,n={grass:"bg-grass text-white [--pop:theme(colors.grass.deep)]",coral:"bg-coral text-white [--pop:theme(colors.coral.deep)]",tangerine:"bg-tangerine text-white [--pop:theme(colors.tangerine.deep)]",sky:"bg-sky text-white [--pop:theme(colors.sky.deep)]",sunny:"bg-sunny text-ink [--pop:theme(colors.sunny.deep)]",violet:"bg-violet-600 text-white [--pop:theme(colors.violet.800)]",lilac:"bg-surface-sink text-violet-700 [--pop:#CFC3EF]",white:"bg-white text-violet-700 [--pop:#D9CFF2]"},s={sm:"px-4 py-2 text-base",md:"px-5 py-3 text-lg",lg:"px-6 py-4 text-2xl"},i=Le(()=>["pop",n[e.tone]??n.grass,s[e.size]??s.md,e.block?"w-full":""]);return(r,o)=>(R(),P("button",{class:Ke(i.value),type:"button"},[Km(r.$slots,"default")],2))}},iI={viewBox:"0 0 100 100",class:"h-full w-full","aria-hidden":"true"},rI=["fill"],oI=["fill"],aI=["fill"],lI=["fill"],cI=["fill"],uI=["fill"],hI=["fill"],dI=["fill"],fI=["fill"],pI=["fill"],gI=["fill"],mI=["fill"],Mt={__name:"PlayerAvatar",props:{seed:{type:String,required:!0},size:{type:Number,default:56},ring:{type:String,default:""}},setup(t){const e=t;function n(d){let y=2166136261;for(let v=0;v<d.length;v++)y^=d.charCodeAt(v),y=Math.imul(y,16777619);return Math.abs(y)}const s=["#4FC3E8","#FF4D8D","#2BC24A","#C9B6F5","#FF8A3D","#FFC93C","#7C5CE6","#43C8BE"],i=["#F3C9A0","#E0A878","#C98A5B","#9C6336"],r=["#2A2545","#4A3120","#8C5A2B","#1C1C1C","#5C3A1E"],o=Le(()=>n(e.seed)),a=Le(()=>s[o.value%s.length]),l=Le(()=>i[Math.floor(o.value/7)%i.length]),c=Le(()=>r[Math.floor(o.value/31)%r.length]),u=Le(()=>Math.floor(o.value/101)%6),h=Le(()=>({turn:"outline outline-[3px] outline-offset-0 outline-sunny animate-ring-pulse",done:"outline outline-[3px] outline-offset-0 outline-grass",dim:"opacity-45 grayscale"})[e.ring]??"");return(d,y)=>(R(),P("span",{class:Ke(["relative inline-block shrink-0 overflow-hidden rounded-full",h.value]),style:tr({width:`${t.size}px`,height:`${t.size}px`,background:a.value})},[(R(),P("svg",iI,[y[0]||(y[0]=g("ellipse",{cx:"50",cy:"104",rx:"34",ry:"28",fill:"#FFFFFF",opacity:"0.92"},null,-1)),g("circle",{cx:"50",cy:"52",r:"26",fill:l.value},null,8,rI),u.value===0?(R(),P("path",{key:0,d:"M24 50a26 26 0 0 1 52 0c0-18-12-26-26-26S24 32 24 50Z",fill:c.value},null,8,oI)):u.value===1?(R(),P("path",{key:1,d:"M23 52c0-20 12-30 27-30s27 10 27 30c0-8-6-12-12-10-5-8-25-10-32 0-6-2-10 2-10 10Z",fill:c.value},null,8,aI)):u.value===2?(R(),P(ie,{key:2},[g("circle",{cx:"34",cy:"38",r:"11",fill:c.value},null,8,lI),g("circle",{cx:"50",cy:"31",r:"12",fill:c.value},null,8,cI),g("circle",{cx:"66",cy:"38",r:"11",fill:c.value},null,8,uI)],64)):u.value===3?(R(),P(ie,{key:3},[g("path",{d:"M24 54c-2-22 10-32 26-32s28 10 26 32c-4-4-4-14-10-16-6 6-30 6-34 0-6 2-6 12-8 16Z",fill:c.value},null,8,hI),g("path",{d:"M22 56c-4 10-2 22 4 26-2-12-1-20-4-26Z",fill:c.value},null,8,dI),g("path",{d:"M78 56c4 10 2 22-4 26 2-12 1-20 4-26Z",fill:c.value},null,8,fI)],64)):u.value===4?(R(),P(ie,{key:4},[g("path",{d:"M26 44c6-14 42-14 48 0-6-4-14 2-24 2s-18-6-24-2Z",fill:c.value},null,8,pI),g("path",{d:"M50 20l6 10h-12l6-10Z",fill:c.value},null,8,gI)],64)):(R(),P("path",{key:5,d:"M25 48c0-16 11-26 25-26s25 10 25 26c-3-6-9-9-13-6-6-5-18-5-24 0-4-3-10 0-13 6Z",fill:c.value},null,8,mI)),y[1]||(y[1]=g("circle",{cx:"41",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),y[2]||(y[2]=g("circle",{cx:"59",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),y[3]||(y[3]=g("path",{d:"M42 62q8 7 16 0",stroke:"#2A2545","stroke-width":"3","stroke-linecap":"round",fill:"none"},null,-1))]))],6))}},_I={class:"flex flex-1 flex-col"},yI={class:"relative px-2 pt-1 text-center"},vI={class:"mt-6 flex items-end justify-center"},bI={class:"card mt-7 p-5"},wI={class:"grid grid-cols-3 gap-2 text-center"},CI={class:"mt-2 font-display text-sm font-semibold leading-tight text-ink"},SI={class:"mt-0.5 text-xs leading-snug text-ink-soft"},EI={class:"mt-5 block"},II={class:"mt-3 grid grid-cols-[1fr_auto] gap-2"},TI=["value"],xI={key:0,class:"mt-4 rounded-3xl border-2 border-tangerine/40 bg-tangerine/10 p-4"},kI={class:"flex items-center gap-2 font-display text-base font-bold text-ink"},AI={key:1,class:"mt-2 text-center text-xs text-ink-faint"},RI={class:"mt-6 px-1"},PI={class:"mt-3 grid grid-cols-2 gap-3"},NI=["aria-pressed","onClick"],MI={class:"grid h-9 w-9 place-items-center rounded-xl bg-white/25 text-white"},OI={key:0,class:"absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-white text-grass"},DI={class:"mt-3 font-display text-xl font-bold leading-tight"},LI={class:"mt-1 text-xs leading-snug text-white/85"},FI={class:"mt-2 inline-block rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-bold"},UI={class:"-mx-4 mt-7"},$I={class:"overflow-hidden bg-ink-deep py-2.5"},BI={class:"flex w-max animate-ticker gap-5 whitespace-nowrap"},HI={class:"bg-ink-deep/90 py-2.5 text-center text-xs font-semibold text-white/45"},Yh={__name:"HomeOnline",setup(t){const e=Ss(),n=["fan-a","fan-b","fan-c","fan-d","fan-e"],s=Le(()=>{const l=Wl(yt.all.cards).slice(0,20).map(c=>c.n);return[...l,...l]}),i=Le(()=>e.packCards.length),r=[{id:"stars",tone:"bg-tangerine",icon:"star"},{id:"deep",tone:"bg-sky",icon:"film"}],o=[{icon:"eye",tone:"bg-sky",t:"Everyone sees",d:"your secret card, except you"},{icon:"chat",tone:"bg-tangerine",t:"Ask yes/no",d:"questions to the room"},{icon:"star",tone:"bg-grass",t:"Guess fast",d:"fewer questions, more points"}],a=Le(()=>e.myName.trim().length>=2);return(l,c)=>(R(),P("div",_I,[g("div",yI,[c[7]||(c[7]=C_('<div class="pointer-events-none absolute left-1/2 top-[-20vh] -z-10 h-[64vh] w-[64vh] -translate-x-1/2 rays animate-ray-spin" aria-hidden="true"></div><h1 class="font-display text-[3.5rem] font-bold leading-[0.85] text-white drop-shadow-[0_4px_0_rgba(74,43,166,0.55)]"> WHO<br>AM <span class="text-sunny">I?</span></h1><div class="mt-3 inline-block rounded-full bg-coral px-5 py-1.5 shadow-[0_4px_0_theme(colors.coral.deep)]"><span class="font-display text-sm font-semibold uppercase tracking-wide text-white"> Guess your own identity </span></div>',3)),g("div",vI,[(R(),P(ie,null,Je(n,(u,h)=>g("div",{key:u,class:Ke(["relative -mx-2 rounded-3xl bg-white p-1.5 shadow-float",h===2?"z-10 scale-[1.2] ring-4 ring-sunny animate-bob":"scale-90 opacity-90"])},[g("span",{class:Ke(["absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg px-2 py-0.5 font-display text-xs font-bold shadow-[0_2px_0_rgba(0,0,0,0.18)]",h===2?"bg-coral text-white":"bg-sunny text-ink"])},"?",2),$(Mt,{seed:u,size:h===2?48:42},null,8,["seed","size"])],2)),64))])]),g("div",bI,[g("div",wI,[(R(),P(ie,null,Je(o,u=>g("div",{key:u.t},[g("span",{class:Ke(["mx-auto grid h-11 w-11 place-items-center rounded-2xl text-white shadow-inset",u.tone])},[$(me,{name:u.icon,size:22},null,8,["name"])],2),g("p",CI,L(u.t),1),g("p",SI,L(u.d),1)])),64))]),g("label",EI,[c[8]||(c[8]=g("span",{class:"font-display text-sm font-semibold text-ink-soft"},"Your name",-1)),Wa(g("input",{"onUpdate:modelValue":c[0]||(c[0]=u=>w(e).myName=u),type:"text",maxlength:"14",autocomplete:"nickname",spellcheck:"false",placeholder:"What should we call you?",class:"mt-1.5 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"},null,512),[[Ya,w(e).myName]])]),$(ht,{tone:"grass",size:"lg",block:"",class:"mt-4",disabled:!a.value||w(e).busy,onClick:c[1]||(c[1]=u=>w(e).host())},{default:ze(()=>[$(me,{name:"play",size:22}),ne(" "+L(w(e).busy?"Opening…":"Create a room"),1)]),_:1},8,["disabled"]),c[15]||(c[15]=g("div",{class:"mt-3 flex items-center gap-3"},[g("span",{class:"h-px flex-1 bg-surface-sink"}),g("span",{class:"font-display text-xs font-bold uppercase tracking-wide text-ink-faint"}," or join one "),g("span",{class:"h-px flex-1 bg-surface-sink"})],-1)),g("div",II,[g("input",{value:w(e).joinCode,type:"text",inputmode:"latin",autocapitalize:"characters",autocomplete:"off",spellcheck:"false",maxlength:"6",placeholder:"ROOM CODE",class:"h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 text-center font-display text-xl font-bold uppercase tracking-[0.25em] text-ink placeholder:tracking-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onInput:c[2]||(c[2]=u=>w(e).joinCode=u.target.value.toUpperCase()),onKeyup:c[3]||(c[3]=Ja(u=>w(e).joinRoom(),["enter"]))},null,40,TI),$(ht,{tone:"sky",size:"md",disabled:!a.value||w(e).joinCode.length<6||w(e).busy,onClick:c[4]||(c[4]=u=>w(e).joinRoom())},{default:ze(()=>[...c[9]||(c[9]=[ne(" Join ",-1)])]),_:1},8,["disabled"])]),w(e).needsRules?(R(),P("div",xI,[g("h3",kI,[$(me,{name:"help",size:18,class:"text-tangerine"}),c[10]||(c[10]=ne(" Online play isn't switched on yet ",-1))]),c[12]||(c[12]=g("p",{class:"mt-1.5 text-sm leading-snug text-ink-soft"}," The database is refusing new rooms because the security rules for this game haven't been published. Everything else is ready and waiting. ",-1)),$(ht,{tone:"tangerine",size:"md",block:"",class:"mt-3",onClick:c[5]||(c[5]=u=>w(e).playDemo())},{default:ze(()=>[...c[11]||(c[11]=[ne(" Play the demo instead ",-1)])]),_:1}),c[13]||(c[13]=g("p",{class:"mt-2 text-center text-xs text-ink-faint"}," The demo fills the room with bots on this device. ",-1))])):De("",!0),$(ht,{tone:"lilac",size:"md",block:"",class:"mt-3",onClick:c[6]||(c[6]=u=>w(e).go("howto"))},{default:ze(()=>[$(me,{name:"book",size:20}),c[14]||(c[14]=ne(" How to play ",-1))]),_:1}),a.value?De("",!0):(R(),P("p",AI," Add your name first, then open or join a room. "))]),g("div",RI,[c[16]||(c[16]=g("div",{class:"flex items-baseline justify-between"},[g("h2",{class:"font-display text-lg font-bold text-white"},"Pick your packs"),g("span",{class:"text-xs font-semibold text-white/60"},"Tap to toggle")],-1)),g("div",PI,[(R(),P(ie,null,Je(r,u=>g("button",{key:u.id,type:"button",class:Ke(["relative rounded-3xl p-4 text-left text-white transition-transform active:scale-[0.97]",[u.tone,w(e).packs.includes(u.id)?"shadow-float":"opacity-55 saturate-50"]]),"aria-pressed":w(e).packs.includes(u.id),onClick:h=>w(e).togglePack(u.id)},[g("span",MI,[$(me,{name:u.icon,size:19},null,8,["name"])]),w(e).packs.includes(u.id)?(R(),P("span",OI,[$(me,{name:"check",size:15,stroke:3})])):De("",!0),g("p",DI,L(w(yt)[u.id].name),1),g("p",LI,L(w(yt)[u.id].blurb),1),g("span",FI,L(w(yt)[u.id].cards.length)+" actors ",1)],10,NI)),64))])]),g("div",UI,[g("div",$I,[g("div",BI,[(R(!0),P(ie,null,Je(s.value,(u,h)=>(R(),P("span",{key:h,class:"font-display text-sm font-semibold text-white/70"},[ne(L(u)+" ",1),$(me,{name:"star",size:12,class:"inline text-sunny"})]))),128))])]),g("p",HI,L(i.value)+" actors in play · "+L(w(e).packs.length)+" pack"+L(w(e).packs.length>1?"s":"")+" on ",1)])]))}},WI={class:"flex flex-1 flex-col pt-2"},VI={class:"card mt-5 space-y-3 p-4"},jI={class:"font-display text-base font-bold text-ink"},zI={class:"mt-0.5 text-sm leading-snug text-ink-soft"},KI={class:"card mt-4 p-4"},GI={class:"mt-1 text-sm text-ink-soft"},qI={class:"mt-3 space-y-1.5 text-sm font-semibold"},YI={class:"flex justify-between border-b border-surface-sink pb-1.5"},JI={class:"text-coral"},QI={class:"flex justify-between border-b border-surface-sink pb-1.5"},XI={class:"text-coral"},ZI={class:"flex justify-between border-b border-surface-sink pb-1.5"},eT={class:"text-coral"},tT={class:"flex justify-between pt-0.5"},nT={class:"text-grass"},sT={class:"mt-auto pb-4 pt-6 safe-b"},iT={__name:"HowToOnline",setup(t){const e=Ss(),n=[{n:"1",tone:"bg-sky",t:"Everyone gets a card",d:"An actor is dealt to each player. Every other phone shows yours. Yours never shows it to you."},{n:"2",tone:"bg-tangerine",t:"One move per turn",d:"Ask a yes/no question, make a guess, or pay to reveal one of your own films. One of the three — not two."},{n:"3",tone:"bg-bubblegum",t:"One person answers",d:"The player to your left answers, and it rotates. If a question cannot honestly be answered, they bounce it back and it costs you nothing."},{n:"4",tone:"bg-grass",t:"Race for the podium",d:"Solve it and you are out of the running order but still answer for everyone else. When the podium fills, the game ends."}];return(s,i)=>(R(),P("div",WI,[i[10]||(i[10]=g("h1",{class:"text-center font-display text-3xl font-bold text-white"},"How to play",-1)),g("div",VI,[(R(),P(ie,null,Je(n,r=>g("div",{key:r.n,class:"flex gap-3"},[g("span",{class:Ke(["grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold text-white shadow-inset",r.tone])},L(r.n),3),g("div",null,[g("h2",jI,L(r.t),1),g("p",zI,L(r.d),1)])])),64))]),g("div",KI,[i[7]||(i[7]=g("h2",{class:"font-display text-base font-bold text-ink"},"The maths",-1)),g("p",GI,[i[1]||(i[1]=ne(" Every card starts worth ",-1)),g("strong",null,L(w(Qt).BASE),1),i[2]||(i[2]=ne(" points. You spend as you go. ",-1))]),g("ul",qI,[g("li",YI,[i[3]||(i[3]=g("span",{class:"text-ink-soft"},"Question answered",-1)),g("span",JI,"−"+L(w(Qt).QUESTION),1)]),g("li",QI,[i[4]||(i[4]=g("span",{class:"text-ink-soft"},"Wrong guess",-1)),g("span",XI,"−"+L(w(Qt).WRONG),1)]),g("li",ZI,[i[5]||(i[5]=g("span",{class:"text-ink-soft"},"Film revealed",-1)),g("span",eT,"−"+L(w(Qt).FILM),1)]),g("li",tT,[i[6]||(i[6]=g("span",{class:"text-ink-soft"},"Solve it, keep the rest",-1)),g("span",nT,"min "+L(w(Qt).FLOOR),1)])]),i[8]||(i[8]=g("p",{class:"mt-3 text-sm text-ink-soft"}," 3 players race for 2 places. 4 or more race for 3. Ranked by points, so the last to finish can still win. ",-1))]),g("div",sT,[$(ht,{tone:"grass",size:"lg",block:"",onClick:i[0]||(i[0]=r=>w(e).go("home"))},{default:ze(()=>[...i[9]||(i[9]=[ne("Got it",-1)])]),_:1})])]))}},rT={class:"flex flex-1 flex-col pt-2"},oT={class:"card mt-5 p-5 text-center"},aT={class:"mt-1 font-display text-[3.2rem] font-bold leading-none tracking-[0.12em] text-violet-700"},lT={class:"card mt-4 p-5"},cT={class:"flex items-baseline justify-between"},uT={class:"font-display text-sm font-semibold text-ink-faint"},hT={class:"mt-4 space-y-2.5"},dT={class:"flex-1 truncate font-display text-base font-semibold text-ink"},fT={key:0,class:"text-ink-faint"},pT={key:0,class:"rounded-full bg-sunny px-2.5 py-0.5 font-display text-xs font-bold text-ink"},gT=["aria-label","disabled","onClick"],mT={key:0,class:"card mt-4 p-5"},_T={class:"mt-2 grid grid-cols-4 gap-2"},yT=["aria-pressed","onClick"],vT={class:"mt-2 grid grid-cols-4 gap-2"},bT=["aria-pressed","onClick"],wT={key:1,class:"card mt-4 p-4"},CT={class:"text-center text-sm font-semibold text-ink-soft"},ST={class:"mt-auto pb-4 pt-6 safe-b"},ET={key:1,class:"rounded-2xl bg-white/15 px-4 py-3 text-center text-sm font-semibold text-white"},IT={key:2,class:"mt-2 text-center text-sm font-semibold text-white/70"},TT={__name:"LobbyView",setup(t){const e=Ss(),n=Oi(!1),s=Le(()=>{const u=e.order.map(d=>{var y;return{uid:d,name:((y=e.players[d])==null?void 0:y.name)??""}}),h=Math.max(0,Er-u.length);return{taken:u,empty:h}}),i=Le(()=>e.order.length>=Er),r=Le(()=>e.isHost),o=[2,3,4,6],a=[{v:30,l:"30s"},{v:45,l:"45s"},{v:60,l:"60s"},{v:0,l:"Off"}],l=Le(()=>{var u;return((u=e.room)==null?void 0:u.settings)??e.settings});async function c(){try{await navigator.clipboard.writeText(e.code),n.value=!0,setTimeout(()=>n.value=!1,1800)}catch{}}return(u,h)=>(R(),P("div",rT,[h[11]||(h[11]=g("h1",{class:"text-center font-display text-3xl font-bold text-white"},"Room open",-1)),h[12]||(h[12]=g("p",{class:"mt-1 text-center text-sm font-semibold text-white/70"}," Share the code. Everyone joins from their own phone. ",-1)),g("div",oT,[h[2]||(h[2]=g("p",{class:"font-display text-sm font-semibold uppercase tracking-wide text-ink-faint"}," Room code ",-1)),g("p",aT,L(w(e).code),1),$(ht,{tone:"lilac",size:"sm",class:"mt-3",onClick:c},{default:ze(()=>[$(me,{name:n.value?"check":"copy",size:17},null,8,["name"]),ne(" "+L(n.value?"Copied":"Copy code"),1)]),_:1})]),g("div",lT,[g("div",cT,[h[3]||(h[3]=g("h2",{class:"font-display text-lg font-bold text-ink"},"In the room",-1)),g("span",uT,L(w(e).order.length)+" / "+L(w(Ay)),1)]),g("ul",hT,[(R(!0),P(ie,null,Je(s.value.taken,(d,y)=>{var v;return R(),P("li",{key:d.uid,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5 animate-pop-in"},[$(Mt,{seed:d.uid,size:40},null,8,["seed"]),g("span",dT,[ne(L(d.name),1),d.uid===w(e).me?(R(),P("span",fT," (you)")):De("",!0)]),d.uid===(((v=w(e).room)==null?void 0:v.hostId)??w(e).me)?(R(),P("span",pT,"HOST")):r.value?(R(),P("button",{key:1,type:"button",class:"grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white disabled:opacity-40","aria-label":`Remove ${d.name}`,disabled:w(e).busy,onClick:_=>w(e).kick(d.uid)},[$(me,{name:"close",size:16,stroke:2.6})],8,gT)):De("",!0)])}),128)),(R(!0),P(ie,null,Je(s.value.empty,d=>(R(),P("li",{key:`empty-${d}`,class:"flex items-center gap-3 rounded-2xl border-2 border-dashed border-surface-sink px-3 py-2.5"},[...h[4]||(h[4]=[g("span",{class:"grid h-10 w-10 place-items-center rounded-full bg-surface text-ink-faint"},"?",-1),g("span",{class:"text-sm font-semibold text-ink-faint"},"Waiting for a player…",-1)])]))),128))])]),r.value?(R(),P("div",mT,[h[5]||(h[5]=g("h2",{class:"font-display text-lg font-bold text-ink"},"Match settings",-1)),h[6]||(h[6]=g("p",{class:"mt-0.5 text-xs font-semibold text-ink-faint"}," Only you can change these. ",-1)),h[7]||(h[7]=g("h3",{class:"mt-4 font-display text-sm font-bold text-ink-soft"},[ne(" Rounds "),g("span",{class:"font-body font-semibold text-ink-faint"},"— one pass of the table each")],-1)),g("div",_T,[(R(),P(ie,null,Je(o,d=>g("button",{key:d,type:"button",class:Ke(["h-11 rounded-2xl font-display text-lg font-bold transition",l.value.rounds===d?"bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]":"bg-surface text-ink-soft"]),"aria-pressed":l.value.rounds===d,onClick:y=>w(e).setRounds(d)},L(d),11,yT)),64))]),h[8]||(h[8]=g("h3",{class:"mt-4 font-display text-sm font-bold text-ink-soft"},[ne(" Turn timer "),g("span",{class:"font-body font-semibold text-ink-faint"},"— to ask or guess")],-1)),g("div",vT,[(R(),P(ie,null,Je(a,d=>g("button",{key:d.v,type:"button",class:Ke(["h-11 rounded-2xl font-display text-base font-bold transition",l.value.turnSeconds===d.v?"bg-violet-600 text-white shadow-[0_4px_0_theme(colors.violet.800)]":"bg-surface text-ink-soft"]),"aria-pressed":l.value.turnSeconds===d.v,onClick:y=>w(e).setTurnSeconds(d.v)},L(d.l),11,bT)),64))]),h[9]||(h[9]=g("p",{class:"mt-2 text-xs leading-snug text-ink-faint"}," Run out of time and your turn simply passes — it costs you nothing. ",-1))])):(R(),P("div",wT,[g("p",CT,L(l.value.rounds)+" rounds · "+L(l.value.turnSeconds?`${l.value.turnSeconds}s a turn`:"no turn timer"),1)])),g("div",ST,[r.value?(R(),$i(ht,{key:0,tone:"grass",size:"lg",block:"",disabled:!i.value||w(e).busy,onClick:h[0]||(h[0]=d=>w(e).startGame())},{default:ze(()=>[...h[10]||(h[10]=[ne(" Deal the cards ",-1)])]),_:1},8,["disabled"])):(R(),P("p",ET," Waiting for the host to deal… ")),r.value&&!i.value?(R(),P("p",IT,L(w(Er)-w(e).order.length)+" more to go — you need at least "+L(w(Er))+". ",1)):De("",!0),g("button",{type:"button",class:"mt-3 w-full text-center text-sm font-semibold text-white/55 underline-offset-4 hover:underline",onClick:h[1]||(h[1]=d=>w(e).leave())},L(r.value?"Close the room":"Leave"),1)])]))}},xT={class:"card p-4"},kT=["aria-expanded"],AT={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},RT={class:"flex items-center gap-2"},PT={class:"text-xs font-semibold text-ink-faint"},NT={key:0,class:"mt-3 space-y-1.5"},MT={class:"min-w-0 flex-1 truncate font-display text-sm font-semibold text-ink"},OT={key:0,class:"text-xs font-bold text-tangerine"},DT={key:1,class:"text-xs font-bold text-grass"},LT=["title"],FT={key:1,class:"flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"},UT={__name:"CardsOnTable",setup(t){const e=Ss(),n=Oi(!0);return(s,i)=>(R(),P("div",xT,[g("button",{type:"button",class:"flex w-full items-center justify-between gap-2","aria-expanded":n.value,onClick:i[0]||(i[0]=r=>n.value=!n.value)},[g("h3",AT,[$(me,{name:"cards",size:20,class:"text-violet-600"}),i[1]||(i[1]=ne(" Cards on the table ",-1))]),g("span",RT,[g("span",PT,L(n.value?"Hide":"Show"),1),$(me,{name:"chevron",size:18,class:Ke(["text-ink-faint transition-transform duration-200",n.value?"rotate-180":""])},null,8,["class"])])],8,kT),i[3]||(i[3]=g("p",{class:"mt-1 text-xs font-semibold text-ink-faint"}," Who is holding which actor. Yours is the one you cannot see. ",-1)),n.value?(R(),P("ul",NT,[(R(!0),P(ie,null,Je(w(e).order,r=>{var o,a,l,c,u,h,d;return R(),P("li",{key:r,class:Ke(["flex items-center gap-2.5 rounded-2xl px-2.5 py-2",[r===w(e).activeUid?"bg-sunny/25":"bg-surface",(l=(a=(o=w(e).room)==null?void 0:o.progress)==null?void 0:a[r])!=null&&l.solved?"opacity-60":""]])},[$(Mt,{seed:r,size:32,ring:r===w(e).activeUid?"turn":""},null,8,["seed","ring"]),g("span",MT,[ne(L(r===w(e).me?"You":(c=w(e).players[r])==null?void 0:c.name)+" ",1),r===w(e).activeUid?(R(),P("span",OT,"· on turn")):(d=(h=(u=w(e).room)==null?void 0:u.progress)==null?void 0:h[r])!=null&&d.solved?(R(),P("span",DT,"· solved")):De("",!0)]),w(e).secretOf(r)?(R(),P("span",{key:0,class:"shrink-0 truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white",title:w(e).secretOf(r).actor},L(w(e).secretOf(r).actor),9,LT)):(R(),P("span",FT,[$(me,{name:"eye-off",size:15}),i[2]||(i[2]=ne(" hidden",-1))]))],2)}),128))])):De("",!0)]))}},$T={class:"flex flex-1 flex-col pb-24"},BT={class:"-mx-4 overflow-x-auto px-4 no-bar"},HT={class:"flex w-max gap-3 pb-1"},WT={class:"relative"},VT={key:0,class:"absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-sunny px-1.5 py-px font-display text-[0.6rem] font-bold text-ink"},jT={key:1,class:"absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-grass px-1.5 py-px font-display text-[0.6rem] font-bold text-white"},zT={class:"mt-1 w-full truncate text-center font-display text-xs font-semibold text-white"},KT={class:"font-display text-xs font-bold text-sunny"},GT={class:"card mt-4 p-4"},qT={class:"flex items-center justify-between gap-2"},YT={class:"flex items-center gap-2"},JT={class:"pill bg-surface-sink text-violet-700"},QT={key:0,class:"mt-3 rounded-2xl bg-surface px-3 py-2.5 text-sm font-semibold text-ink-soft"},XT={class:"mt-3 grid grid-cols-2 gap-2.5"},ZT={class:"grid h-8 w-8 place-items-center rounded-xl bg-white/25"},ex={class:"grid h-8 w-8 place-items-center rounded-xl bg-white/25"},tx=["disabled"],nx={class:"mt-2 text-center text-xs font-semibold text-ink-faint"},sx={class:"flex items-center gap-3"},ix={class:"min-w-0"},rx={class:"truncate font-display text-xl font-bold text-ink"},ox={class:"text-sm font-semibold text-ink-soft"},ax={class:"mt-3 flex items-center justify-between gap-2 rounded-2xl bg-surface px-3 py-2.5"},lx={class:"truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},cx={class:"mt-2 text-xs font-semibold text-ink-faint"},ux={key:0},hx={key:0,class:"card mt-3 p-4"},dx={class:"mt-2 flex flex-wrap gap-2"},fx={class:"card mt-3 flex-1 p-4"},px={class:"flex items-baseline justify-between"},gx={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},mx={class:"text-xs font-semibold text-ink-faint"},_x={key:0,class:"mt-3 divide-y divide-surface-sink"},yx={class:"min-w-0 flex-1"},vx={class:"text-xs font-bold text-violet-600"},bx={class:"font-semibold text-ink-faint"},wx={key:0,class:"font-display text-base font-semibold text-ink"},Cx={key:1,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink"},Sx={key:2,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink"},Ex={key:3,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink-faint"},Ix={key:1,class:"mt-6 text-center text-sm font-semibold text-ink-faint"},Tx={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},xx={class:"mt-3 space-y-2"},kx={class:"min-w-0 flex-1"},Ax={class:"truncate font-display text-base font-semibold text-ink"},Rx={class:"text-xs font-semibold text-ink-faint"},Px={key:0,class:"shrink-0 rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},Nx={key:1,class:"flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"},Mx=["aria-label","disabled","onClick"],Ox={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},Dx={class:"mt-3 space-y-2"},Lx={class:"w-5 font-display text-lg font-bold text-ink-faint"},Fx={class:"min-w-0 flex-1 truncate font-display text-base font-semibold text-ink"},Ux={key:0,class:"text-xs font-bold text-grass"},$x={class:"font-display text-xl font-bold text-violet-700"},Bx={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-ink-deep p-4 pb-6 shadow-float safe-b"},Hx={class:"flex items-start gap-3"},Wx={class:"min-w-0 flex-1"},Vx={class:"text-xs font-bold text-sunny"},jx={class:"mt-0.5 font-display text-lg font-bold leading-snug text-white"},zx={class:"mt-3 flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2.5"},Kx={class:"shrink-0 text-xs font-bold uppercase tracking-wide text-white/55"},Gx={class:"min-w-0 flex-1 truncate font-display text-xl font-bold text-sunny"},qx={class:"mt-4 grid grid-cols-2 gap-3"},Yx={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"},Jx={class:"mt-1 text-sm text-ink-soft"},Qx={class:"mt-3 grid grid-cols-[1fr_auto] gap-2.5"},Xx={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"},Zx={class:"mt-1 text-sm text-ink-soft"},e1={class:"mt-3 grid grid-cols-[1fr_auto] gap-2.5"},t1={class:"fixed inset-x-0 bottom-0 z-30 border-t border-surface-sink bg-white/95 backdrop-blur safe-b"},n1={class:"mx-auto flex max-w-[30rem] items-stretch justify-around px-2 pt-2"},s1=["onClick"],i1={class:"font-display text-xs font-semibold"},r1={__name:"GameView",setup(t){const e=Ss(),n=Oi(""),s=Oi(""),i=[{id:"players",icon:"users",label:"Players"},{id:"history",icon:"clock",label:"History"},{id:"board",icon:"trophy",label:"Leaderboard"}],r=Le(()=>{var h;return((h=e.players[e.activeUid])==null?void 0:h.name)??""}),o=Le(()=>{var h;return e.pending?((h=e.players[e.pending.askerUid])==null?void 0:h.name)??"":""}),a=Le(()=>[...e.history].reverse());function l(h){if(!h)return"just now";const d=Math.max(0,Math.round((Date.now()-h)/1e3));return d<60?`${d}s ago`:`${Math.round(d/60)}m ago`}function c(){const h=n.value.trim();h&&(e.ask(h),n.value="")}function u(){const h=s.value.trim();h&&(e.guess(h),s.value="")}return(h,d)=>{var y,v;return R(),P("div",$T,[g("div",BT,[g("div",HT,[(R(!0),P(ie,null,Je(w(e).order,_=>{var b,k,U,W,z,G,A;return R(),P("div",{key:_,class:"flex w-[72px] flex-col items-center gap-1"},[g("div",WT,[$(Mt,{seed:_,size:54,ring:(k=(b=w(e).room.progress)==null?void 0:b[_])!=null&&k.solved?"done":_===w(e).activeUid?"turn":""},null,8,["seed","ring"]),_===w(e).activeUid?(R(),P("span",VT,"TURN")):(W=(U=w(e).room.progress)==null?void 0:U[_])!=null&&W.solved?(R(),P("span",jT,"DONE")):De("",!0)]),g("p",zT,L(_===w(e).me?"You":(z=w(e).players[_])==null?void 0:z.name),1),g("p",KT,[$(me,{name:"star",size:12,class:"inline"}),ne(" "+L(((A=(G=w(e).room.progress)==null?void 0:G[_])==null?void 0:A.score)??0),1)])])}),128))])]),g("div",GT,[w(e).isMyTurn?(R(),P(ie,{key:0},[g("div",qT,[d[10]||(d[10]=g("h2",{class:"font-display text-2xl font-bold text-coral"},"Your turn!",-1)),g("div",YT,[w(e).secondsLeft!==null?(R(),P("span",{key:0,class:Ke(["pill",w(e).secondsLeft<=10?"bg-coral text-white":"bg-surface-sink text-violet-700"])},[$(me,{name:"clock",size:14}),ne(" "+L(w(e).secondsLeft)+"s ",1)],2)):De("",!0),g("span",JT,[$(me,{name:"star",size:14}),ne(" "+L(w(e).myWorth),1)])])]),w(e).pending?(R(),P("p",QT," Waiting on "+L((y=w(e).players[w(e).pending.answererUid])==null?void 0:y.name)+" to answer “"+L(w(e).pending.question)+"”… ",1)):(R(),P(ie,{key:1},[g("div",XT,[g("button",{type:"button",class:"rounded-2xl bg-sky p-3 text-left text-white shadow-[0_5px_0_theme(colors.sky.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.sky.deep)]",onClick:d[0]||(d[0]=_=>w(e).composing=!0)},[g("span",ZT,[$(me,{name:"help",size:18})]),d[11]||(d[11]=g("p",{class:"mt-2 font-display text-base font-bold leading-tight"},"Ask question",-1)),d[12]||(d[12]=g("p",{class:"mt-0.5 text-xs leading-snug text-white/85"},"Costs 1 point",-1))]),g("button",{type:"button",class:"rounded-2xl bg-tangerine p-3 text-left text-white shadow-[0_5px_0_theme(colors.tangerine.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.tangerine.deep)]",onClick:d[1]||(d[1]=_=>w(e).guessing=!0)},[g("span",ex,[$(me,{name:"bulb",size:18})]),d[13]||(d[13]=g("p",{class:"mt-2 font-display text-base font-bold leading-tight"},"Make a guess",-1)),d[14]||(d[14]=g("p",{class:"mt-0.5 text-xs leading-snug text-white/85"},"Wrong costs 2",-1))])]),g("button",{type:"button",class:"mt-2.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-surface py-2.5 font-display text-sm font-bold text-violet-700 disabled:opacity-40",disabled:w(e).filmsLeft<=0,onClick:d[2]||(d[2]=_=>w(e).showFilm())},[$(me,{name:"film",size:17}),d[15]||(d[15]=ne(" Reveal one of my films · costs 3 ",-1))],8,tx),g("p",nx," Round "+L(w(e).roundNo)+" of "+L(w(e).roundsTotal)+" · "+L(w(e).placesLeft)+" more can still finish ",1)],64))],64)):(R(),P(ie,{key:1},[g("div",sx,[$(Mt,{seed:w(e).activeUid??"x",size:42,ring:"turn"},null,8,["seed"]),g("div",ix,[g("h2",rx,L(r.value)+"'s turn ",1),g("p",ox,L(w(e).pending?"Question on the table":"Thinking…"),1)])]),g("div",ax,[d[16]||(d[16]=g("span",{class:"text-sm font-semibold text-ink-soft"},"They are holding",-1)),g("span",lx,L(((v=w(e).secretOf(w(e).activeUid))==null?void 0:v.actor)??"—"),1)]),g("p",cx,[ne(" Round "+L(w(e).roundNo)+" of "+L(w(e).roundsTotal)+" · "+L(w(e).placesLeft)+" more can still finish ",1),w(e).secondsLeft!==null?(R(),P("span",ux," · "+L(w(e).secondsLeft)+"s left",1)):De("",!0)])],64))]),$(UT,{class:"mt-3"}),w(e).myFilms.length?(R(),P("div",hx,[d[17]||(d[17]=g("h3",{class:"font-display text-sm font-bold uppercase tracking-wide text-ink-faint"}," Films you paid for ",-1)),g("div",dx,[(R(!0),P(ie,null,Je(w(e).myFilms,_=>(R(),P("span",{key:_,class:"rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-semibold text-white"},L(_),1))),128))])])):De("",!0),g("div",fx,[w(e).tab==="history"?(R(),P(ie,{key:0},[g("div",px,[g("h3",gx,[$(me,{name:"clock",size:20,class:"text-violet-600"}),d[18]||(d[18]=ne(" Question history ",-1))]),g("span",mx,L(w(e).history.length)+" entr"+L(w(e).history.length===1?"y":"ies"),1)]),a.value.length?(R(),P("ul",_x,[(R(!0),P(ie,null,Je(a.value,(_,b)=>(R(),P("li",{key:b,class:"flex items-start gap-3 py-2.5"},[$(Mt,{seed:_.uid,size:36},null,8,["seed"]),g("div",yx,[g("p",vx,[ne(L(_.uid===w(e).me?"You":_.name)+" ",1),g("span",bx,"· "+L(l(_.at)),1)]),_.type==="ask"?(R(),P("p",wx,L(_.question),1)):_.type==="film"?(R(),P("p",Cx,[$(me,{name:"film",size:16,class:"text-violet-600"}),ne(" Revealed "+L(_.film),1)])):_.type==="guess"?(R(),P("p",Sx,[$(me,{name:"bulb",size:16,class:"text-tangerine"}),ne(" Guessed “"+L(_.guess)+"” ",1)])):(R(),P("p",Ex,[$(me,{name:"clock",size:16}),d[19]||(d[19]=ne(" Ran out of time ",-1))]))]),_.type==="ask"?(R(),P("span",{key:0,class:Ke(["shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white",_.answer==="yes"?"bg-grass":"bg-coral"])},[$(me,{name:_.answer==="yes"?"check":"close",size:13,stroke:3},null,8,["name"]),ne(" "+L(_.answer==="yes"?"YES":"NO"),1)],2)):_.type==="guess"?(R(),P("span",{key:1,class:Ke(["shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white",_.correct?"bg-grass":"bg-coral"])},[$(me,{name:_.correct?"check":"close",size:13,stroke:3},null,8,["name"]),ne(" "+L(_.correct?"GOT IT":"NOPE"),1)],2)):De("",!0)]))),128))])):(R(),P("p",Ix," Nothing asked yet. The first question is the hardest. "))],64)):w(e).tab==="players"?(R(),P(ie,{key:1},[g("h3",Tx,[$(me,{name:"users",size:20,class:"text-violet-600"}),d[20]||(d[20]=ne(" Players ",-1))]),g("ul",xx,[(R(!0),P(ie,null,Je(w(e).order,_=>{var b,k,U,W,z,G,A,j,N,H,se;return R(),P("li",{key:_,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"},[$(Mt,{seed:_,size:40},null,8,["seed"]),g("div",kx,[g("p",Ax,L(_===w(e).me?"You":(b=w(e).players[_])==null?void 0:b.name),1),g("p",Rx,L(((U=(k=w(e).room.progress)==null?void 0:k[_])==null?void 0:U.turns)??0)+" turn"+L((((z=(W=w(e).room.progress)==null?void 0:W[_])==null?void 0:z.turns)??0)===1?"":"s")+" · "+L(((A=(G=w(e).room.progress)==null?void 0:G[_])==null?void 0:A.questions)??0)+" question"+L((((N=(j=w(e).room.progress)==null?void 0:j[_])==null?void 0:N.questions)??0)===1?"":"s"),1)]),_!==w(e).me?(R(),P("span",Px,L((H=w(e).secretOf(_))==null?void 0:H.actor),1)):(R(),P("span",Nx,[$(me,{name:"eye-off",size:15}),d[21]||(d[21]=ne(" hidden",-1))])),w(e).isHost&&_!==w(e).me?(R(),P("button",{key:2,type:"button",class:"grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white","aria-label":`Remove ${(se=w(e).players[_])==null?void 0:se.name}`,disabled:w(e).busy,onClick:pe=>w(e).kick(_)},[$(me,{name:"close",size:15,stroke:2.6})],8,Mx)):De("",!0)])}),128))])],64)):(R(),P(ie,{key:2},[g("h3",Ox,[$(me,{name:"trophy",size:20,class:"text-sunny"}),d[22]||(d[22]=ne(" Leaderboard ",-1))]),g("ol",Dx,[(R(!0),P(ie,null,Je(w(e).standings,(_,b)=>(R(),P("li",{key:_.uid,class:Ke(["flex items-center gap-3 rounded-2xl px-3 py-2.5",b===0?"bg-sunny/25":"bg-surface"])},[g("span",Lx,L(b+1),1),$(Mt,{seed:_.uid,size:36},null,8,["seed"]),g("span",Fx,L(_.uid===w(e).me?"You":_.name),1),_.solved?(R(),P("span",Ux,"SOLVED")):De("",!0),g("span",$x,L(_.score),1)],2))),128))])],64))]),$(Ei,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:ze(()=>{var _;return[w(e).iAnswer?(R(),P("div",Bx,[d[26]||(d[26]=g("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/25"},null,-1)),g("div",Hx,[$(Mt,{seed:w(e).pending.askerUid,size:44},null,8,["seed"]),g("div",Wx,[g("p",Vx,L(o.value)+" is asking about their identity ",1),g("p",jx," “"+L(w(e).pending.question)+"” ",1)]),d[23]||(d[23]=g("span",{class:"shrink-0 rounded-lg bg-sunny px-2 py-1 text-center font-display text-xs font-bold leading-tight text-ink"},[ne(" YOU"),g("br"),ne("ANSWER ")],-1))]),g("div",zx,[g("span",Kx,L(o.value)+" is ",1),g("span",Gx,L(((_=w(e).secretOf(w(e).pending.askerUid))==null?void 0:_.actor)??"—"),1)]),g("div",qx,[$(ht,{tone:"grass",size:"lg",onClick:d[3]||(d[3]=b=>w(e).answer("yes"))},{default:ze(()=>[$(me,{name:"check",size:22,stroke:3}),d[24]||(d[24]=ne(" Yes ",-1))]),_:1}),$(ht,{tone:"coral",size:"lg",onClick:d[4]||(d[4]=b=>w(e).answer("no"))},{default:ze(()=>[$(me,{name:"close",size:22,stroke:3}),d[25]||(d[25]=ne(" No ",-1))]),_:1})]),g("button",{type:"button",class:"mt-3 w-full text-center text-sm font-semibold text-white/50 underline-offset-4 hover:underline",onClick:d[5]||(d[5]=b=>w(e).skipAnswer())}," Can't answer that yes or no — ask again ")])):De("",!0)]}),_:1}),$(Ei,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:ze(()=>{var _;return[w(e).composing?(R(),P("div",Yx,[d[31]||(d[31]=g("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink"},null,-1)),d[32]||(d[32]=g("h3",{class:"font-display text-xl font-bold text-ink"},"Ask the room",-1)),g("p",Jx,[d[27]||(d[27]=ne(" It has to be answerable with yes or no. ",-1)),g("strong",null,L((_=w(e).players[w(e).answererUid])==null?void 0:_.name),1),d[28]||(d[28]=ne(" will answer. ",-1))]),Wa(g("input",{"onUpdate:modelValue":d[6]||(d[6]=b=>n.value=b),type:"text",maxlength:"140",placeholder:"Am I still acting?",class:"mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:Ja(c,["enter"])},null,544),[[Ya,n.value]]),g("div",Qx,[$(ht,{tone:"sky",size:"md",disabled:!n.value.trim(),onClick:c},{default:ze(()=>[...d[29]||(d[29]=[ne(" Ask it ",-1)])]),_:1},8,["disabled"]),$(ht,{tone:"lilac",size:"md",onClick:d[7]||(d[7]=b=>w(e).composing=!1)},{default:ze(()=>[...d[30]||(d[30]=[ne("Cancel",-1)])]),_:1})])])):De("",!0)]}),_:1}),$(Ei,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:ze(()=>[w(e).guessing?(R(),P("div",Xx,[d[35]||(d[35]=g("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink"},null,-1)),d[36]||(d[36]=g("h3",{class:"font-display text-xl font-bold text-ink"},"Who are you?",-1)),g("p",Zx," Right and you bank "+L(w(e).myWorth)+" points. Wrong costs 2 and the turn. ",1),Wa(g("input",{"onUpdate:modelValue":d[8]||(d[8]=_=>s.value=_),type:"text",maxlength:"60",placeholder:"Name the actor",class:"mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:Ja(u,["enter"])},null,544),[[Ya,s.value]]),g("div",e1,[$(ht,{tone:"tangerine",size:"md",disabled:!s.value.trim(),onClick:u},{default:ze(()=>[...d[33]||(d[33]=[ne(" That's me ",-1)])]),_:1},8,["disabled"]),$(ht,{tone:"lilac",size:"md",onClick:d[9]||(d[9]=_=>w(e).guessing=!1)},{default:ze(()=>[...d[34]||(d[34]=[ne("Cancel",-1)])]),_:1})])])):De("",!0)]),_:1}),g("nav",t1,[g("div",n1,[(R(),P(ie,null,Je(i,_=>g("button",{key:_.id,type:"button",class:Ke(["flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 transition",w(e).tab===_.id?"bg-surface text-violet-700":"text-ink-faint"]),onClick:b=>w(e).tab=_.id},[$(me,{name:_.icon,size:21},null,8,["name"]),g("span",i1,L(_.label),1)],10,s1)),64))])])])}}};var $c={};(function t(e,n,s,i){var r=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),o=typeof Path2D=="function"&&typeof DOMMatrix=="function",a=function(){if(!e.OffscreenCanvas)return!1;try{var S=new OffscreenCanvas(1,1),m=S.getContext("2d");m.fillRect(0,0,1,1);var K=S.transferToImageBitmap();m.createPattern(K,"no-repeat")}catch{return!1}return!0}();function l(){}function c(S){var m=n.exports.Promise,K=m!==void 0?m:e.Promise;return typeof K=="function"?new K(S):(S(l,l),null)}var u=function(S,m){return{transform:function(K){if(S)return K;if(m.has(K))return m.get(K);var te=new OffscreenCanvas(K.width,K.height),oe=te.getContext("2d");return oe.drawImage(K,0,0),m.set(K,te),te},clear:function(){m.clear()}}}(a,new Map),h=function(){var S=Math.floor(16.666666666666668),m,K,te={},oe=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(m=function(le){var ae=Math.random();return te[ae]=requestAnimationFrame(function Q(ce){oe===ce||oe+S-1<ce?(oe=ce,delete te[ae],le()):te[ae]=requestAnimationFrame(Q)}),ae},K=function(le){te[le]&&cancelAnimationFrame(te[le])}):(m=function(le){return setTimeout(le,S)},K=function(le){return clearTimeout(le)}),{frame:m,cancel:K}}(),d=function(){var S,m,K={};function te(oe){function le(ae,Q){oe.postMessage({options:ae||{},callback:Q})}oe.init=function(Q){var ce=Q.transferControlToOffscreen();oe.postMessage({canvas:ce},[ce])},oe.fire=function(Q,ce,we){if(m)return le(Q,null),m;var Be=Math.random().toString(36).slice(2);return m=c(function(f){function p(C){C.data.callback===Be&&(delete K[Be],oe.removeEventListener("message",p),m=null,u.clear(),we(),f())}oe.addEventListener("message",p),le(Q,Be),K[Be]=p.bind(null,{data:{callback:Be}})}),m},oe.reset=function(){oe.postMessage({reset:!0});for(var Q in K)K[Q](),delete K[Q]}}return function(){if(S)return S;if(!s&&r){var oe=["var CONFETTI, SIZE = {}, module = {};","("+t.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{S=new Worker(URL.createObjectURL(new Blob([oe])))}catch(le){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",le),null}te(S)}return S}}(),y={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function v(S,m){return m?m(S):S}function _(S){return S!=null}function b(S,m,K){return v(S&&_(S[m])?S[m]:y[m],K)}function k(S){return S<0?0:Math.floor(S)}function U(S,m){return Math.floor(Math.random()*(m-S))+S}function W(S){return parseInt(S,16)}function z(S){return S.map(G)}function G(S){var m=String(S).replace(/[^0-9a-f]/gi,"");return m.length<6&&(m=m[0]+m[0]+m[1]+m[1]+m[2]+m[2]),{r:W(m.substring(0,2)),g:W(m.substring(2,4)),b:W(m.substring(4,6))}}function A(S){var m=b(S,"origin",Object);return m.x=b(m,"x",Number),m.y=b(m,"y",Number),m}function j(S){S.width=document.documentElement.clientWidth,S.height=document.documentElement.clientHeight}function N(S){var m=S.getBoundingClientRect();S.width=m.width,S.height=m.height}function H(S){var m=document.createElement("canvas");return m.style.position="fixed",m.style.top="0px",m.style.left="0px",m.style.pointerEvents="none",m.style.zIndex=S,m}function se(S,m,K,te,oe,le,ae,Q,ce){S.save(),S.translate(m,K),S.rotate(le),S.scale(te,oe),S.arc(0,0,1,ae,Q,ce),S.restore()}function pe(S){var m=S.angle*(Math.PI/180),K=S.spread*(Math.PI/180);return{x:S.x,y:S.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:S.startVelocity*.5+Math.random()*S.startVelocity,angle2D:-m+(.5*K-Math.random()*K),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:S.color,shape:S.shape,tick:0,totalTicks:S.ticks,decay:S.decay,drift:S.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:S.gravity*3,ovalScalar:.6,scalar:S.scalar,flat:S.flat}}function B(S,m){m.x+=Math.cos(m.angle2D)*m.velocity+m.drift,m.y+=Math.sin(m.angle2D)*m.velocity+m.gravity,m.velocity*=m.decay,m.flat?(m.wobble=0,m.wobbleX=m.x+10*m.scalar,m.wobbleY=m.y+10*m.scalar,m.tiltSin=0,m.tiltCos=0,m.random=1):(m.wobble+=m.wobbleSpeed,m.wobbleX=m.x+10*m.scalar*Math.cos(m.wobble),m.wobbleY=m.y+10*m.scalar*Math.sin(m.wobble),m.tiltAngle+=.1,m.tiltSin=Math.sin(m.tiltAngle),m.tiltCos=Math.cos(m.tiltAngle),m.random=Math.random()+2);var K=m.tick++/m.totalTicks,te=m.x+m.random*m.tiltCos,oe=m.y+m.random*m.tiltSin,le=m.wobbleX+m.random*m.tiltCos,ae=m.wobbleY+m.random*m.tiltSin;if(S.fillStyle="rgba("+m.color.r+", "+m.color.g+", "+m.color.b+", "+(1-K)+")",S.beginPath(),o&&m.shape.type==="path"&&typeof m.shape.path=="string"&&Array.isArray(m.shape.matrix))S.fill(he(m.shape.path,m.shape.matrix,m.x,m.y,Math.abs(le-te)*.1,Math.abs(ae-oe)*.1,Math.PI/10*m.wobble));else if(m.shape.type==="bitmap"){var Q=Math.PI/10*m.wobble,ce=Math.abs(le-te)*.1,we=Math.abs(ae-oe)*.1,Be=m.shape.bitmap.width*m.scalar,f=m.shape.bitmap.height*m.scalar,p=new DOMMatrix([Math.cos(Q)*ce,Math.sin(Q)*ce,-Math.sin(Q)*we,Math.cos(Q)*we,m.x,m.y]);p.multiplySelf(new DOMMatrix(m.shape.matrix));var C=S.createPattern(u.transform(m.shape.bitmap),"no-repeat");C.setTransform(p),S.globalAlpha=1-K,S.fillStyle=C,S.fillRect(m.x-Be/2,m.y-f/2,Be,f),S.globalAlpha=1}else if(m.shape==="circle")S.ellipse?S.ellipse(m.x,m.y,Math.abs(le-te)*m.ovalScalar,Math.abs(ae-oe)*m.ovalScalar,Math.PI/10*m.wobble,0,2*Math.PI):se(S,m.x,m.y,Math.abs(le-te)*m.ovalScalar,Math.abs(ae-oe)*m.ovalScalar,Math.PI/10*m.wobble,0,2*Math.PI);else if(m.shape==="star")for(var E=Math.PI/2*3,I=4*m.scalar,x=8*m.scalar,M=m.x,O=m.y,D=5,T=Math.PI/D;D--;)M=m.x+Math.cos(E)*x,O=m.y+Math.sin(E)*x,S.lineTo(M,O),E+=T,M=m.x+Math.cos(E)*I,O=m.y+Math.sin(E)*I,S.lineTo(M,O),E+=T;else S.moveTo(Math.floor(m.x),Math.floor(m.y)),S.lineTo(Math.floor(m.wobbleX),Math.floor(oe)),S.lineTo(Math.floor(le),Math.floor(ae)),S.lineTo(Math.floor(te),Math.floor(m.wobbleY));return S.closePath(),S.fill(),m.tick<m.totalTicks}function ye(S,m,K,te,oe){var le=m.slice(),ae=S.getContext("2d"),Q,ce,we=c(function(Be){function f(){Q=ce=null,ae.clearRect(0,0,te.width,te.height),u.clear(),oe(),Be()}function p(){s&&!(te.width===i.width&&te.height===i.height)&&(te.width=S.width=i.width,te.height=S.height=i.height),!te.width&&!te.height&&(K(S),te.width=S.width,te.height=S.height),ae.clearRect(0,0,te.width,te.height),le=le.filter(function(C){return B(ae,C)}),le.length?Q=h.frame(p):f()}Q=h.frame(p),ce=f});return{addFettis:function(Be){return le=le.concat(Be),we},canvas:S,promise:we,reset:function(){Q&&h.cancel(Q),ce&&ce()}}}function Fe(S,m){var K=!S,te=!!b(m||{},"resize"),oe=!1,le=b(m,"disableForReducedMotion",Boolean),ae=r&&!!b(m||{},"useWorker"),Q=ae?d():null,ce=K?j:N,we=S&&Q?!!S.__confetti_initialized:!1,Be=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,f;function p(E,I,x){for(var M=b(E,"particleCount",k),O=b(E,"angle",Number),D=b(E,"spread",Number),T=b(E,"startVelocity",Number),q=b(E,"decay",Number),V=b(E,"gravity",Number),Y=b(E,"drift",Number),Z=b(E,"colors",z),ge=b(E,"ticks",Number),Se=b(E,"shapes"),Ee=b(E,"scalar"),je=!!b(E,"flat"),Ge=A(E),mt=M,_t=[],Pt=S.width*Ge.x,_r=S.height*Ge.y;mt--;)_t.push(pe({x:Pt,y:_r,angle:O,spread:D,startVelocity:T,color:Z[mt%Z.length],shape:Se[U(0,Se.length)],ticks:ge,decay:q,gravity:V,drift:Y,scalar:Ee,flat:je}));return f?f.addFettis(_t):(f=ye(S,_t,ce,I,x),f.promise)}function C(E){var I=le||b(E,"disableForReducedMotion",Boolean),x=b(E,"zIndex",Number);if(I&&Be)return c(function(T){T()});K&&f?S=f.canvas:K&&!S&&(S=H(x),document.body.appendChild(S)),te&&!we&&ce(S);var M={width:S.width,height:S.height};Q&&!we&&Q.init(S),we=!0,Q&&(S.__confetti_initialized=!0);function O(){if(Q){var T={getBoundingClientRect:function(){if(!K)return S.getBoundingClientRect()}};ce(T),Q.postMessage({resize:{width:T.width,height:T.height}});return}M.width=M.height=null}function D(){f=null,te&&(oe=!1,e.removeEventListener("resize",O)),K&&S&&(document.body.contains(S)&&document.body.removeChild(S),S=null,we=!1)}return te&&!oe&&(oe=!0,e.addEventListener("resize",O,!1)),Q?Q.fire(E,M,D):p(E,M,D)}return C.reset=function(){Q&&Q.reset(),f&&f.reset()},C}var rt;function be(){return rt||(rt=Fe(null,{useWorker:!0,resize:!0})),rt}function he(S,m,K,te,oe,le,ae){var Q=new Path2D(S),ce=new Path2D;ce.addPath(Q,new DOMMatrix(m));var we=new Path2D;return we.addPath(ce,new DOMMatrix([Math.cos(ae)*oe,Math.sin(ae)*oe,-Math.sin(ae)*le,Math.cos(ae)*le,K,te])),we}function ke(S){if(!o)throw new Error("path confetti are not supported in this browser");var m,K;typeof S=="string"?m=S:(m=S.path,K=S.matrix);var te=new Path2D(m),oe=document.createElement("canvas"),le=oe.getContext("2d");if(!K){for(var ae=1e3,Q=ae,ce=ae,we=0,Be=0,f,p,C=0;C<ae;C+=2)for(var E=0;E<ae;E+=2)le.isPointInPath(te,C,E,"nonzero")&&(Q=Math.min(Q,C),ce=Math.min(ce,E),we=Math.max(we,C),Be=Math.max(Be,E));f=we-Q,p=Be-ce;var I=10,x=Math.min(I/f,I/p);K=[x,0,0,x,-Math.round(f/2+Q)*x,-Math.round(p/2+ce)*x]}return{type:"path",path:m,matrix:K}}function rn(S){var m,K=1,te="#000000",oe='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof S=="string"?m=S:(m=S.text,K="scalar"in S?S.scalar:K,oe="fontFamily"in S?S.fontFamily:oe,te="color"in S?S.color:te);var le=10*K,ae=""+le+"px "+oe,Q=new OffscreenCanvas(le,le),ce=Q.getContext("2d");ce.font=ae;var we=ce.measureText(m),Be=Math.ceil(we.actualBoundingBoxRight+we.actualBoundingBoxLeft),f=Math.ceil(we.actualBoundingBoxAscent+we.actualBoundingBoxDescent),p=2,C=we.actualBoundingBoxLeft+p,E=we.actualBoundingBoxAscent+p;Be+=p+p,f+=p+p,Q=new OffscreenCanvas(Be,f),ce=Q.getContext("2d"),ce.font=ae,ce.fillStyle=te,ce.fillText(m,C,E);var I=1/K;return{type:"bitmap",bitmap:Q.transferToImageBitmap(),matrix:[I,0,0,I,-Be*I/2,-f*I/2]}}n.exports=function(){return be().apply(this,arguments)},n.exports.reset=function(){be().reset()},n.exports.create=Fe,n.exports.shapeFromPath=ke,n.exports.shapeFromText=rn})(function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}}(),$c,!1);const o1=$c.exports;$c.exports.create;const a1={class:"flex flex-1 flex-col pt-2"},l1={key:0,class:"mt-1 text-center text-sm font-semibold text-white/75"},c1={class:"card mt-5 p-4"},u1={class:"space-y-2.5"},h1={class:"min-w-0 flex-1"},d1={class:"truncate font-display text-lg font-bold text-ink"},f1={class:"text-xs font-semibold text-ink-faint"},p1={class:"font-display text-3xl font-bold text-violet-700"},g1={key:1,class:"card mt-4 p-4"},m1={class:"mt-3 space-y-2"},_1={class:"flex-1 truncate font-display text-sm font-semibold text-ink"},y1={class:"rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},v1={class:"mt-auto pb-4 pt-6 safe-b"},b1={__name:"GameOverView",setup(t){const e=Ss(),n=Le(()=>e.podium[0]??null),s=Le(()=>e.order.filter(r=>{var o,a;return!((a=(o=e.room.progress)==null?void 0:o[r])!=null&&a.solved)}).map(r=>{var o,a;return{uid:r,name:((o=e.players[r])==null?void 0:o.name)??"",actor:(a=e.secretOf(r))==null?void 0:a.actor}})),i=["text-sunny","text-ink-faint","text-tangerine"];return Fo(()=>{var o;if((o=window.matchMedia)!=null&&o.call(window,"(prefers-reduced-motion: reduce)").matches)return;const r=a=>o1({particleCount:80,spread:75,origin:{x:a,y:.4},colors:["#FFC93C","#2BC24A","#FF4D8D","#4A7DFF","#FFFFFF"],disableForReducedMotion:!0});r(.2),setTimeout(()=>r(.8),180)}),(r,o)=>(R(),P("div",a1,[o[5]||(o[5]=g("h1",{class:"text-center font-display text-4xl font-bold text-white drop-shadow-[0_3px_0_rgba(74,43,166,0.5)]"}," That's the game! ",-1)),n.value?(R(),P("p",l1,L(n.value.uid===w(e).me?"You":n.value.name)+" took it with "+L(n.value.score)+" points. ",1)):De("",!0),g("div",c1,[g("ol",u1,[(R(!0),P(ie,null,Je(w(e).podium,(a,l)=>(R(),P("li",{key:a.uid,class:Ke(["flex items-center gap-3 rounded-3xl px-3 py-3 animate-pop-in",l===0?"bg-sunny/30":"bg-surface"]),style:tr({animationDelay:`${l*90}ms`})},[$(me,{name:"medal",size:30,class:Ke(i[l]??"text-ink-faint")},null,8,["class"]),$(Mt,{seed:a.uid,size:46,ring:"done"},null,8,["seed"]),g("div",h1,[g("p",d1,L(a.uid===w(e).me?"You":a.name),1),g("p",f1,L(a.turns)+" turn"+L(a.turns===1?"":"s")+" · "+L(a.questions)+" question"+L(a.questions===1?"":"s"),1)]),g("span",p1,L(a.score),1)],6))),128))])]),s.value.length?(R(),P("div",g1,[o[2]||(o[2]=g("h2",{class:"font-display text-base font-bold text-ink"},"And you were…",-1)),g("ul",m1,[(R(!0),P(ie,null,Je(s.value,a=>(R(),P("li",{key:a.uid,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"},[$(Mt,{seed:a.uid,size:36},null,8,["seed"]),g("span",_1,L(a.uid===w(e).me?"You":a.name),1),g("span",y1,L(a.actor??"—"),1)]))),128))])])):De("",!0),g("div",v1,[$(ht,{tone:"grass",size:"lg",block:"",onClick:o[0]||(o[0]=a=>w(e).host())},{default:ze(()=>[...o[3]||(o[3]=[ne("Open a new room",-1)])]),_:1}),$(ht,{tone:"lilac",size:"md",block:"",class:"mt-2.5",onClick:o[1]||(o[1]=a=>w(e).leave())},{default:ze(()=>[...o[4]||(o[4]=[ne(" Back to the start ",-1)])]),_:1})])]))}},w1={class:"mx-auto flex min-h-[100svh] w-full max-w-[30rem] flex-col px-4"},C1={class:"flex items-center justify-between gap-2 py-3"},S1={key:1,class:"pill bg-white/20 text-white"},E1={key:2,class:"flex min-w-0 flex-1 items-center justify-center gap-2"},I1={class:"pill bg-white/20 text-white"},T1={class:"tracking-widest text-sunny"},x1={class:"pill bg-white/20 text-white"},k1=["aria-pressed","aria-label"],A1={key:0,class:"mb-2 rounded-xl bg-black/20 px-3 py-1.5 text-center text-[0.7rem] font-semibold text-white/70"},R1={class:"flex flex-1 flex-col"},P1={key:0,class:"fixed inset-x-4 bottom-24 z-50 mx-auto max-w-[26rem] rounded-2xl bg-coral px-4 py-3 text-center font-display text-sm font-bold text-white shadow-float",role:"status"},N1={__name:"App",setup(t){const e=Ss(),n={home:Yh,howto:iT,lobby:TT,game:r1,over:b1},s=Le(()=>n[e.phase]??Yh),i=Le(()=>["lobby","game","over"].includes(e.phase));return Fo(()=>e.init()),Fl(()=>e.teardown()),(r,o)=>(R(),P(ie,null,[o[5]||(o[5]=g("div",{class:"sky-bg","aria-hidden":"true"},null,-1)),o[6]||(o[6]=g("div",{class:"sky-dots","aria-hidden":"true"},null,-1)),g("div",w1,[g("header",C1,[i.value?(R(),P("button",{key:0,type:"button",class:"grid h-10 w-10 place-items-center glass text-lg","aria-label":"Leave the room",onClick:o[0]||(o[0]=a=>w(e).leave())},[$(me,{name:"exit",size:20})])):(R(),P("span",S1,[$(me,{name:"globe",size:16}),o[2]||(o[2]=ne(" Online · 3–8 players ",-1))])),i.value?(R(),P("div",E1,[g("span",I1,[o[3]||(o[3]=ne(" Room ",-1)),g("strong",T1,L(w(e).code),1)]),g("span",x1,[o[4]||(o[4]=g("span",{class:"h-2 w-2 rounded-full bg-grass"},null,-1)),ne(" "+L(w(e).order.length),1)])])):De("",!0),g("button",{type:"button",class:"grid h-10 w-10 place-items-center glass text-base","aria-pressed":w(e).muted,"aria-label":w(e).muted?"Unmute":"Mute",onClick:o[1]||(o[1]=a=>w(e).setMute(!w(e).muted))},[$(me,{name:w(e).muted?"volume-x":"volume",size:19},null,8,["name"])],8,k1)]),i.value&&w(e).demo?(R(),P("p",A1," Demo mode — the other players are bots on this device ")):De("",!0),g("main",R1,[$(Ei,{mode:"out-in","enter-active-class":"transition duration-250 ease-out","enter-from-class":"opacity-0 translate-y-3","leave-active-class":"transition duration-150 ease-in","leave-to-class":"opacity-0 -translate-y-2"},{default:ze(()=>[(R(),$i(jm(s.value),{key:w(e).phase}))]),_:1})]),$(Ei,{"enter-active-class":"transition duration-200","enter-from-class":"opacity-0 translate-y-2","leave-active-class":"transition duration-200","leave-to-class":"opacity-0"},{default:ze(()=>[w(e).error?(R(),P("p",P1,L(w(e).error),1)):De("",!0)]),_:1})])],64))}};dy(N1).use(gy()).mount("#app");
