(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))s(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&s(o)}).observe(document,{childList:!0,subtree:!0});function n(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function s(i){if(i.ep)return;i.ep=!0;const r=n(i);fetch(i.href,r)}})();/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function El(t){const e=Object.create(null);for(const n of t.split(","))e[n]=1;return n=>n in e}const Ae={},ss=[],Xt=()=>{},qh=()=>!1,wo=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&(t.charCodeAt(2)>122||t.charCodeAt(2)<97),Co=t=>t.startsWith("onUpdate:"),qe=Object.assign,Sl=(t,e)=>{const n=t.indexOf(e);n>-1&&t.splice(n,1)},xm=Object.prototype.hasOwnProperty,ye=(t,e)=>xm.call(t,e),J=Array.isArray,Pn=t=>Ys(t)==="[object Map]",Fr=t=>Ys(t)==="[object Set]",$c=t=>Ys(t)==="[object Date]",ie=t=>typeof t=="function",Fe=t=>typeof t=="string",St=t=>typeof t=="symbol",Ie=t=>t!==null&&typeof t=="object",Yh=t=>(Ie(t)||ie(t))&&ie(t.then)&&ie(t.catch),Jh=Object.prototype.toString,Ys=t=>Jh.call(t),km=t=>Ys(t).slice(8,-1),Qh=t=>Ys(t)==="[object Object]",Eo=t=>Fe(t)&&t!=="NaN"&&t[0]!=="-"&&""+parseInt(t,10)===t,pi=El(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Am=1e4,So=t=>{let e=Object.create(null),n=0;return s=>{const i=e[s];return i!==void 0?i:(++n>Am&&(e=Object.create(null),n=1),e[s]=t(s))}},Rm=/-\w/g,ft=So(t=>t.replace(Rm,e=>e.slice(1).toUpperCase())),Pm=/\B([A-Z])/g,jn=So(t=>t.replace(Pm,"-$1").toLowerCase()),Io=So(t=>t.charAt(0).toUpperCase()+t.slice(1)),ra=So(t=>t?`on${Io(t)}`:""),Jt=(t,e)=>!Object.is(t,e),Ar=(t,...e)=>{for(let n=0;n<t.length;n++)t[n](...e)},Xh=(t,e,n,s=!1)=>{Object.defineProperty(t,e,{configurable:!0,enumerable:!1,writable:s,value:n})},Il=t=>{const e=parseFloat(t);return isNaN(e)?t:e},Nm=t=>{const e=Fe(t)?Number(t):NaN;return isNaN(e)?t:e};let Bc;const To=()=>Bc||(Bc=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Zi(t){if(J(t)){const e={};for(let n=0;n<t.length;n++){const s=t[n],i=Fe(s)?Lm(s):Zi(s);if(i)for(const r in i)e[r]=i[r]}return e}else if(Fe(t)||Ie(t))return t}const Mm=/;(?![^(]*\))/g,Om=/:([^]+)/,Dm=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function Lm(t){const e={};return t.replace(Dm,n=>n.startsWith("/*")?"":n).split(Mm).forEach(n=>{if(n){const s=n.split(Om);s.length>1&&(e[s[0].trim()]=s[1].trim())}}),e}function Ze(t){let e="";if(Fe(t))e=t;else if(J(t))for(let n=0;n<t.length;n++){const s=Ze(t[n]);s&&(e+=s+" ")}else if(Ie(t))for(const n in t)t[n]&&(e+=n+" ");return e.trim()}const Fm="itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly",Um=El(Fm);function Zh(t){return!!t||t===""}function $m(t,e,n){if(t.length!==e.length)return!1;let s=!0;for(let i=0;s&&i<t.length;i++)s=xo(t[i],e[i],n);return s}function Wc(t,e,n){if(t.size!==e.size)return!1;const s=Array.from(e),i=new Uint8Array(s.length);for(const r of t){let o=-1;for(let a=0;a<s.length;a++)if(!i[a]&&xo(r,s[a],n)){o=a;break}if(o<0)return!1;i[o]=1}return!0}function Bm(t,e,n){let s=Pn(t),i=Pn(e);if(s||i||(s=Fr(t),i=Fr(e),s||i))return s&&i?Wc(t,e,n):!1;const r=Object.keys(t).length,o=Object.keys(e).length;if(r!==o)return!1;for(const a in t){const l=ye(t,a),c=ye(e,a);if(l&&!c||!l&&c||!xo(t[a],e[a],n))return!1}return Vc(t)===Vc(e)}function Hc(t,e,n,s){n||(n=[new Map,new Map]);const[i,r]=n;if(i.has(t)||r.has(e))return i.get(t)===e&&r.get(e)===t;i.set(t,e),r.set(e,t);const o=s(t,e,n);return i.delete(t),r.delete(e),o}function xo(t,e,n){if(t===e)return!0;let s=$c(t),i=$c(e);return s||i?s&&i?t.getTime()===e.getTime():!1:(s=St(t),i=St(e),s||i?t===e:(s=J(t),i=J(e),s||i?s&&i?Hc(t,e,n,$m):!1:(s=Ie(t),i=Ie(e),s||i?!s||!i?!1:Hc(t,e,n,Bm):String(t)===String(e))))}function Vc(t){return Object.getPrototypeOf(t)===null&&t[Symbol.toPrimitive]==null&&typeof t.toString!="function"&&typeof t.valueOf!="function"?Ys(t):String(t)}const ed=t=>!!(t&&t.__v_isRef===!0),$=t=>Fe(t)?t:t==null?"":J(t)||Ie(t)&&(t.toString===Jh||!ie(t.toString))?ed(t)?$(t.value):JSON.stringify(t,td,2):String(t),td=(t,e)=>ed(e)?td(t,e.value):Pn(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((n,[s,i],r)=>(n[oa(s,r)+" =>"]=i,n),{})}:Fr(e)?{[`Set(${e.size})`]:[...e.values()].map(n=>oa(n))}:St(e)?oa(e):Ie(e)&&!J(e)&&!Qh(e)?String(e):e,oa=(t,e="")=>{var n;return St(t)?`Symbol(${(n=t.description)!=null?n:e})`:t};/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ge;class Tl{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&Ge&&(Ge.active?(this.parent=Ge,this.index=(Ge.scopes||(Ge.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,n;if(this.scopes){const s=this.scopes.slice();for(e=0,n=s.length;e<n;e++)s[e].pause()}for(e=0,n=this.effects.length;e<n;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,n;if(this.scopes){const i=this.scopes.slice();for(e=0,n=i.length;e<n;e++)i[e].resume()}const s=this.effects.slice();for(e=0,n=s.length;e<n;e++)s[e].resume()}}run(e){if(this._active){const n=Ge;try{return Ge=this,e()}finally{Ge=n}}}on(){++this._on===1&&(this.prevScope=Ge,Ge=this)}off(){if(this._on>0&&--this._on===0){if(Ge===this)Ge=this.prevScope;else{let e=Ge;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let n,s;for(n=0,s=this.effects.length;n<s;n++)this.effects[n].stop();for(this.effects.length=0,n=0,s=this.cleanups.length;n<s;n++)this.cleanups[n]();if(this.cleanups.length=0,this.scopes){const i=this.scopes.slice();for(n=0,s=i.length;n<s;n++)i[n].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const i=this.parent.scopes.pop();i&&i!==this&&(this.parent.scopes[this.index]=i,i.index=this.index)}this.parent=void 0}}}function nd(t){return new Tl(t)}function xl(){return Ge}function sd(t,e=!1){Ge&&(Ge.active?Ge.cleanups.push(t):t())}let Ne;const aa=new WeakSet;class id{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Ge&&(Ge.active?Ge.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,aa.has(this)&&(aa.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||od(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,jc(this),ad(this);const e=Ne,n=Ut;Ne=this,Ut=!0;try{return this.fn()}finally{ld(this),Ne=e,Ut=n,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Rl(e);this.deps=this.depsTail=void 0,jc(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?aa.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){La(this)&&this.run()}get dirty(){return La(this)}}let rd=0,mi,gi;function od(t,e=!1){if(t.flags|=8,e){t.next=gi,gi=t;return}t.next=mi,mi=t}function kl(){rd++}function Al(){if(--rd>0)return;if(gi){let e=gi;for(gi=void 0;e;){const n=e.next;e.next=void 0,e.flags&=-9,e=n}}let t;for(;mi;){let e=mi;for(mi=void 0;e;){const n=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(s){t||(t=s)}e=n}}if(t)throw t}function ad(t){for(let e=t.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function ld(t){let e,n=t.depsTail,s=n;for(;s;){const i=s.prevDep;s.version===-1?(s===n&&(n=i),Rl(s),Wm(s)):e=s,s.dep.activeLink=s.prevActiveLink,s.prevActiveLink=void 0,s=i}t.deps=e,t.depsTail=n}function La(t){for(let e=t.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(cd(e.dep.computed)||e.dep.version!==e.version))return!0;return!!t._dirty}function cd(t){if(t.flags&4&&!(t.flags&16)||(t.flags&=-17,t.globalVersion===Pi)||(t.globalVersion=Pi,!t.isSSR&&t.flags&128&&(!t.deps&&!t._dirty||!La(t))))return;t.flags|=2;const e=t.dep,n=Ne,s=Ut;Ne=t,Ut=!0;try{ad(t);const i=t.fn(t._value);(e.version===0||Jt(i,t._value))&&(t.flags|=128,t._value=i,e.version++)}catch(i){throw e.version++,i}finally{Ne=n,Ut=s,ld(t),t.flags&=-3}}function Rl(t,e=!1){const{dep:n,prevSub:s,nextSub:i}=t;if(s&&(s.nextSub=i,t.prevSub=void 0),i&&(i.prevSub=s,t.nextSub=void 0),n.subs===t&&(n.subs=s,!s&&n.computed)){n.computed.flags&=-5;for(let r=n.computed.deps;r;r=r.nextDep)Rl(r,!0)}!e&&!--n.sc&&n.map&&n.map.delete(n.key)}function Wm(t){const{prevDep:e,nextDep:n}=t;e&&(e.nextDep=n,t.prevDep=void 0),n&&(n.prevDep=e,t.nextDep=void 0)}let Ut=!0;const ud=[];function en(){ud.push(Ut),Ut=!1}function tn(){const t=ud.pop();Ut=t===void 0?!0:t}function jc(t){const{cleanup:e}=t;if(t.cleanup=void 0,e){const n=Ne;Ne=void 0;try{e()}finally{Ne=n}}}let Pi=0;class Hm{constructor(e,n){this.sub=e,this.dep=n,this.version=n.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Pl{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Ne||!Ut||Ne===this.computed)return;let n=this.activeLink;if(n===void 0||n.sub!==Ne)n=this.activeLink=new Hm(Ne,this),Ne.deps?(n.prevDep=Ne.depsTail,Ne.depsTail.nextDep=n,Ne.depsTail=n):Ne.deps=Ne.depsTail=n,hd(n);else if(n.version===-1&&(n.version=this.version,n.nextDep)){const s=n.nextDep;s.prevDep=n.prevDep,n.prevDep&&(n.prevDep.nextDep=s),n.prevDep=Ne.depsTail,n.nextDep=void 0,Ne.depsTail.nextDep=n,Ne.depsTail=n,Ne.deps===n&&(Ne.deps=s)}return n}trigger(e){this.version++,Pi++,this.notify(e)}notify(e){kl();try{for(let n=this.subs;n;n=n.prevSub)n.sub.notify()&&n.sub.dep.notify()}finally{Al()}}}function hd(t){if(t.dep.sc++,t.sub.flags&4){const e=t.dep.computed;if(e&&!t.dep.subs){e.flags|=20;for(let s=e.deps;s;s=s.nextDep)hd(s)}const n=t.dep.subs;n!==t&&(t.prevSub=n,n&&(n.nextSub=t)),t.dep.subs=t}}const Ur=new WeakMap,as=Symbol(""),Fa=Symbol(""),Us=Symbol("");function tt(t,e,n){if(Ut&&Ne){let s=Ur.get(t);s||Ur.set(t,s=new Map);let i=s.get(n);i||(s.set(n,i=new Pl),i.map=s,i.key=n),i.track()}}function hn(t,e,n,s,i,r){const o=Ur.get(t);if(!o){Pi++;return}const a=l=>{l&&l.trigger()};if(kl(),e==="clear")o.forEach(a);else{const l=J(t),c=l&&Eo(n);if(l&&n==="length"){const u=Number(s);o.forEach((h,d)=>{(d==="length"||d===Us||!St(d)&&d>=u)&&a(h)})}else switch((n!==void 0||o.has(void 0))&&a(o.get(n)),c&&a(o.get(Us)),e){case"add":l?c&&a(o.get("length")):(a(o.get(as)),Pn(t)&&a(o.get(Fa)));break;case"delete":l||(a(o.get(as)),Pn(t)&&a(o.get(Fa)));break;case"set":Pn(t)&&a(o.get(as));break}}Al()}function Vm(t,e){const n=Ur.get(t);return n&&n.get(e)}function Ss(t){const e=ge(t);return e===t||(tt(e,"iterate",Us),bt(t))?e:Ht(t)?$t(t)?e.map(n=>Fn(It(n))):e.map(Fn):e.map(It)}function ko(t){return tt(t=ge(t),"iterate",Us),t}const jm=t=>Fn(It(t));function un(t){return Ht(t)?$t(t)?jm:Fn:It}const zm={__proto__:null,[Symbol.iterator](){return la(this,Symbol.iterator,un(this))},concat(...t){return Ss(this).concat(...t.map(e=>J(e)?Ss(e):e))},entries(){const t=un(this);return la(this,"entries",e=>(e[1]=t(e[1]),e))},every(t,e){return on(this,"every",t,e,void 0,arguments)},filter(t,e){return on(this,"filter",t,e,n=>n.map(un(this)),arguments)},find(t,e){return on(this,"find",t,e,n=>un(this)(n),arguments)},findIndex(t,e){return on(this,"findIndex",t,e,void 0,arguments)},findLast(t,e){return on(this,"findLast",t,e,n=>un(this)(n),arguments)},findLastIndex(t,e){return on(this,"findLastIndex",t,e,void 0,arguments)},forEach(t,e){return on(this,"forEach",t,e,void 0,arguments)},includes(...t){return ca(this,"includes",t)},indexOf(...t){return ca(this,"indexOf",t)},join(t){return Ss(this).join(t)},lastIndexOf(...t){return ca(this,"lastIndexOf",t)},map(t,e){return on(this,"map",t,e,void 0,arguments)},pop(){return ii(this,"pop")},push(...t){return ii(this,"push",t)},reduce(t,...e){return Kc(this,"reduce",t,e)},reduceRight(t,...e){return Kc(this,"reduceRight",t,e)},shift(){return ii(this,"shift")},some(t,e){return on(this,"some",t,e,void 0,arguments)},splice(...t){return ii(this,"splice",t)},toReversed(){return Ss(this).toReversed()},toSorted(t){return Ss(this).toSorted(t)},toSpliced(...t){return Ss(this).toSpliced(...t)},unshift(...t){return ii(this,"unshift",t)},values(){return la(this,"values",un(this))}};function la(t,e,n){const s=ko(t),i=s[e],r=i.call(s);if(s!==t&&!bt(t)){if(r[Symbol.toStringTag]==="Array Iterator"){const o=Object.create(Object.getPrototypeOf(r));return o.next=()=>zc(r.next(),n),i!==dd[e]&&Object.defineProperties(o,{return:{get(){const a=r.return;return typeof a=="function"?a.bind(r):a}},throw:{get(){const a=r.throw;return typeof a=="function"?a.bind(r):a}}}),o}r._next=r.next,r.next=()=>zc(r._next(),n)}return r}function zc(t,e){return t.done||(t.value=e(t.value)),t}const dd=Array.prototype;function on(t,e,n,s,i,r){const o=ko(t),a=o!==t&&!bt(t),l=o[e];if(l!==dd[e]){const h=l.apply(t,r);return a?It(h):h}let c=n;if(o!==t)if(a){const h=un(t);c=function(d,v){return n.call(this,h(d),v,t)}}else n.length>2&&(c=function(h,d){return n.call(this,h,d,t)});const u=l.call(o,c,s);return a&&i?i(u):u}function Kc(t,e,n,s){const i=ko(t),r=i!==t&&!bt(t);let o=n,a=!1;if(i!==t)if(r){const c=un(t);a=s.length===0,o=function(u,h,d){return a&&(a=!1,u=c(u)),n.call(this,u,c(h),d,t)}}else n.length>3&&(o=function(c,u,h){return n.call(this,c,u,h,t)});const l=i[e](o,...s);return a?un(t)(l):l}function ca(t,e,n){const s=ge(t);tt(s,"iterate",Us);const i=s[e](...n);return(i===-1||i===!1)&&Ro(n[0])?(n[0]=ge(n[0]),s[e](...n)):i}function ii(t,e,n=[]){en(),kl();const s=ge(t)[e].apply(t,n);return Al(),tn(),s}const Km=El("__proto__,__v_isRef,__isVue"),fd=new Set(Object.getOwnPropertyNames(Symbol).filter(t=>t!=="arguments"&&t!=="caller").map(t=>Symbol[t]).filter(St));function Gm(t){St(t)||(t=String(t));const e=ge(this);return tt(e,"has",t),e.hasOwnProperty(t)}class pd{constructor(e=!1,n=!1){this._isReadonly=e,this._isShallow=n}get(e,n,s){if(n==="__v_skip")return e.__v_skip;const i=this._isReadonly,r=this._isShallow;if(n==="__v_isReactive")return!i;if(n==="__v_isReadonly")return i;if(n==="__v_isShallow")return r;if(n==="__v_raw")return s===(i?r?sg:yd:r?_d:gd).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(s)?e:void 0;const o=J(e);if(!i){let l;if(o&&(l=zm[n]))return l;if(n==="hasOwnProperty")return Gm}const a=Reflect.get(e,n,He(e)?e:s);if((St(n)?fd.has(n):Km(n))||(i||tt(e,"get",n),r))return a;if(He(a)){const l=o&&Eo(n)?a:a.value;return i&&Ie(l)?$a(l):l}return Ie(a)?i?$a(a):Ao(a):a}}class md extends pd{constructor(e=!1){super(!1,e)}set(e,n,s,i){let r=e[n];const o=J(e)&&Eo(n);if(!this._isShallow){const c=Ht(r);if(!bt(s)&&!Ht(s)&&(r=ge(r),s=ge(s)),!o&&He(r)&&!He(s))return c||(r.value=s),!0}const a=o?Number(n)<e.length:ye(e,n),l=Reflect.set(e,n,s,He(e)?e:i);return e===ge(i)&&l&&(a?Jt(s,r)&&hn(e,"set",n,s):hn(e,"add",n,s)),l}deleteProperty(e,n){const s=ye(e,n);e[n];const i=Reflect.deleteProperty(e,n);return i&&s&&hn(e,"delete",n,void 0),i}has(e,n){const s=Reflect.has(e,n);return(!St(n)||!fd.has(n))&&tt(e,"has",n),s}ownKeys(e){return tt(e,"iterate",J(e)?"length":as),Reflect.ownKeys(e)}}class qm extends pd{constructor(e=!1){super(!0,e)}set(e,n){return!0}deleteProperty(e,n){return!0}}const Ym=new md,Jm=new qm,Qm=new md(!0);const Ua=t=>t,gr=t=>Reflect.getPrototypeOf(t);function Xm(t,e,n){return function(...s){const i=this.__v_raw,r=ge(i),o=Pn(r),a=t==="entries"||t===Symbol.iterator&&o,l=t==="keys"&&o,c=i[t](...s),u=n?Ua:e?Fn:It;return!e&&tt(r,"iterate",l?Fa:as),qe(Object.create(c),{next(){const{value:h,done:d}=c.next();return d?{value:h,done:d}:{value:a?[u(h[0]),u(h[1])]:u(h),done:d}}})}}function _r(t){return function(...e){return t==="delete"?!1:t==="clear"?void 0:this}}function Zm(t,e){const n={get(i){const r=this.__v_raw,o=ge(r),a=ge(i);t||(Jt(i,a)&&tt(o,"get",i),tt(o,"get",a));const{has:l}=gr(o),c=e?Ua:t?Fn:It;if(l.call(o,i))return c(r.get(i));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(i)},get size(){const i=this.__v_raw;return!t&&tt(ge(i),"iterate",as),i.size},has(i){const r=this.__v_raw,o=ge(r),a=ge(i);return t||(Jt(i,a)&&tt(o,"has",i),tt(o,"has",a)),i===a?r.has(i):r.has(i)||r.has(a)},forEach(i,r){const o=this,a=o.__v_raw,l=ge(a),c=e?Ua:t?Fn:It;return!t&&tt(l,"iterate",as),a.forEach((u,h)=>i.call(r,c(u),c(h),o))}};return qe(n,t?{add:_r("add"),set:_r("set"),delete:_r("delete"),clear:_r("clear")}:{add(i){const r=ge(this),o=gr(r),a=ge(i),l=!e&&!bt(i)&&!Ht(i)?a:i;return o.has.call(r,l)||Jt(i,l)&&o.has.call(r,i)||Jt(a,l)&&o.has.call(r,a)||(r.add(l),hn(r,"add",l,l)),this},set(i,r){!e&&!bt(r)&&!Ht(r)&&(r=ge(r));const o=ge(this),{has:a,get:l}=gr(o);let c=a.call(o,i);c||(i=ge(i),c=a.call(o,i));const u=l.call(o,i);return o.set(i,r),c?Jt(r,u)&&hn(o,"set",i,r):hn(o,"add",i,r),this},delete(i){const r=ge(this),{has:o,get:a}=gr(r);let l=o.call(r,i);l||(i=ge(i),l=o.call(r,i)),a&&a.call(r,i);const c=r.delete(i);return l&&hn(r,"delete",i,void 0),c},clear(){const i=ge(this),r=i.size!==0,o=i.clear();return r&&hn(i,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(i=>{n[i]=Xm(i,t,e)}),n}function Nl(t,e){const n=Zm(t,e);return(s,i,r)=>i==="__v_isReactive"?!t:i==="__v_isReadonly"?t:i==="__v_isShallow"?e:i==="__v_raw"?s:Reflect.get(ye(n,i)&&i in s?n:s,i,r)}const eg={get:Nl(!1,!1)},tg={get:Nl(!1,!0)},ng={get:Nl(!0,!1)};const gd=new WeakMap,_d=new WeakMap,yd=new WeakMap,sg=new WeakMap;function ig(t){switch(t){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Ao(t){return Ht(t)?t:Ml(t,!1,Ym,eg,gd)}function rg(t){return Ml(t,!1,Qm,tg,_d)}function $a(t){return Ml(t,!0,Jm,ng,yd)}function Ml(t,e,n,s,i){if(!Ie(t)||t.__v_raw&&!(e&&t.__v_isReactive)||t.__v_skip||!Object.isExtensible(t))return t;const r=i.get(t);if(r)return r;const o=ig(km(t));if(o===0)return t;const a=new Proxy(t,o===2?s:n);return i.set(t,a),a}function $t(t){return Ht(t)?$t(t.__v_raw):!!(t&&t.__v_isReactive)}function Ht(t){return!!(t&&t.__v_isReadonly)}function bt(t){return!!(t&&t.__v_isShallow)}function Ro(t){return t?!!t.__v_raw:!1}function ge(t){const e=t&&t.__v_raw;return e?ge(e):t}function Ol(t){return!ye(t,"__v_skip")&&Object.isExtensible(t)&&Xh(t,"__v_skip",!0),t}const It=t=>Ie(t)?Ao(t):t,Fn=t=>Ie(t)?$a(t):t;function He(t){return t?t.__v_isRef===!0:!1}function Ni(t){return og(t,!1)}function og(t,e){return He(t)?t:new ag(t,e)}class ag{constructor(e,n){this.dep=new Pl,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=n?e:ge(e),this._value=n?e:It(e),this.__v_isShallow=n}get value(){return this.dep.track(),this._value}set value(e){const n=this._rawValue,s=this.__v_isShallow||bt(e)||Ht(e);e=s?e:ge(e),Jt(e,n)&&(this._rawValue=e,this._value=s?e:It(e),this.dep.trigger())}}function S(t){return He(t)?t.value:t}const lg={get:(t,e,n)=>e==="__v_raw"?t:S(Reflect.get(t,e,n)),set:(t,e,n,s)=>{const i=t[e];return He(i)&&!He(n)?(i.value=n,!0):Reflect.set(t,e,n,s)}};function vd(t){return $t(t)?t:new Proxy(t,lg)}function cg(t){const e=J(t)?new Array(t.length):{};for(const n in t)e[n]=hg(t,n);return e}class ug{constructor(e,n,s){this._object=e,this._defaultValue=s,this.__v_isRef=!0,this._value=void 0,this._key=St(n)?n:String(n),this._raw=ge(e);let i=!0,r=e;if(!J(e)||St(this._key)||!Eo(this._key))do i=!Ro(r)||bt(r);while(i&&(r=r.__v_raw));this._shallow=i}get value(){let e=this._object[this._key];return this._shallow&&(e=S(e)),this._value=e===void 0?this._defaultValue:e}set value(e){if(this._shallow&&He(this._raw[this._key])){const n=this._object[this._key];if(He(n)){n.value=e;return}}this._object[this._key]=e}get dep(){return Vm(this._raw,this._key)}}function hg(t,e,n){return new ug(t,e,n)}class dg{constructor(e,n,s){this.fn=e,this.setter=n,this._value=void 0,this.dep=new Pl(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=Pi-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!n,this.isSSR=s}notify(){if(this.flags|=16,!(this.flags&8)&&Ne!==this)return od(this,!0),!0}get value(){const e=this.dep.track();return cd(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function fg(t,e,n=!1){let s,i;return ie(t)?s=t:(s=t.get,i=t.set),new dg(s,i,n)}const yr={},$r=new WeakMap;let Xn;function pg(t,e=!1,n=Xn){if(n){let s=$r.get(n);s||$r.set(n,s=[]),s.push(t)}}function mg(t,e,n=Ae){const{immediate:s,deep:i,once:r,scheduler:o,augmentJob:a,call:l,onStop:c}=n,u=F=>i?F:bt(F)||i===!1||i===0?Kt(F,1):Kt(F);let h,d,v,y,_=!1,b=!1;if(He(t)?(d=()=>t.value,_=bt(t)):$t(t)?(d=()=>u(t),_=!0):J(t)?(b=!0,_=t.some(F=>$t(F)||bt(F)),d=()=>t.map(F=>{if(He(F))return F.value;if($t(F))return u(F);if(ie(F))return l?l(F,2):F()})):ie(t)?e?d=l?()=>l(t,2):t:d=()=>{if(v){en();try{v()}finally{tn()}}const F=Xn;Xn=h;try{return l?l(t,3,[y]):t(y)}finally{Xn=F}}:d=Xt,e&&i){const F=d,K=i===!0?1/0:i;d=()=>Kt(F(),b?K+1:K)}const k=xl(),B=()=>{h.stop(),k&&k.active&&Sl(k.effects,h)};let V=!1;if(r&&e){const F=e;e=(...K)=>{V=!0;try{return F(...K)}finally{B()}}}let G=b?new Array(t.length).fill(yr):yr;const A=F=>{if(!(V||!(h.flags&1)||!h.dirty&&!F))if(e){const K=h.run();if(F||i||_||(b?K.some((L,j)=>Jt(L,G[j])):Jt(K,G))){const L=Xn;en();try{v&&v(),Xn=h;const j=[K,G===yr?void 0:b&&G[0]===yr?[]:G,y];G=K,l?l(e,3,j):e(...j)}finally{Xn=L,tn()}}}else h.run()};return a&&a(A),h=new id(d),h.scheduler=o?()=>o(A,!1):A,y=F=>pg(F,!1,h),v=h.onStop=()=>{const F=$r.get(h);if(F){if(l)l(F,4);else for(const K of F)K();$r.delete(h)}},c&&(h.onStop=()=>{v(),c()}),e?s?A(!0):G=h.run():o?o(A.bind(null,!0),!0):h.run(),B.pause=h.pause.bind(h),B.resume=h.resume.bind(h),B.stop=B,B}function Kt(t,e=1/0,n){if(e<=0||!Ie(t)||t.__v_skip||(n=n||new Map,(n.get(t)||0)>=e))return t;if(n.set(t,e),e--,He(t))Kt(t.value,e,n);else if(J(t))if($t(t)&&!Ht(t)&&!bt(t)){const s=ge(t);tt(s,"iterate",Us);for(let i=0;i<s.length;i++){const r=s[i];Kt(He(r)?r:It(r),e,n)}}else for(let s=0;s<t.length;s++)Kt(t[s],e,n);else if(Fr(t)||Pn(t))t.forEach(s=>{Kt(s,e,n)});else if(Qh(t)){for(const i in t)Kt(t[i],e,n);const s=ge(t);for(const i of Object.getOwnPropertySymbols(s))Object.prototype.propertyIsEnumerable.call(s,i)&&Kt(t[i],e,n)}return t}/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function er(t,e,n,s){try{return s?t(...s):t()}catch(i){Po(i,e,n)}}function Rt(t,e,n,s){if(ie(t)){const i=er(t,e,n,s);return i&&Yh(i)&&i.catch(r=>{Po(r,e,n,void 0,!0)}),i}if(J(t)){const i=[];for(let r=0;r<t.length;r++)i.push(Rt(t[r],e,n,s));return i}}function Po(t,e,n,s=!0,i=!1){const r=e?e.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||Ae;if(e){let l=e.parent;const c=e.proxy,u=`https://vuejs.org/error-reference/#runtime-${n}`;for(;l;){const h=l.ec;if(h&&!l.isUnmounted&&(!i||l.scope.active)){for(let d=0;d<h.length;d++)if(h[d](t,c,u)===!1)return}l=l.parent}if(o){en(),er(o,null,10,[t,c,u]),tn();return}}gg(t,n,r,s,a)}function gg(t,e,n,s=!0,i=!1){if(i)throw t;console.error(t)}const ut=[];let Nt=-1;const Gt=[];let In=null,As=0;const bd=Promise.resolve();let Br=null;function wd(t){const e=Br||bd;return t?e.then(this?t.bind(this):t):e}function _g(t){let e=Nt+1,n=ut.length;for(;e<n;){const s=e+n>>>1,i=ut[s],r=Mi(i);r<t||r===t&&i.flags&2?e=s+1:n=s}return e}function No(t){if(!(t.flags&1)){const e=Mi(t),n=ut[ut.length-1];!n||!(t.flags&2)&&e>=Mi(n)?ut.push(t):ut.splice(_g(e),0,t),t.flags|=1,Cd()}}function Cd(){Br||(Br=bd.then(Id))}function yg(t){if(!J(t))In&&t.id===-1?In.splice(As+1,0,t):t.flags&1||(Gt.push(t),t.flags|=1);else for(let e=0;e<t.length;e++)Gt.push(t[e]);Cd()}function Ed(t,e,n,s=Nt+1){for(;s<ut.length;s++){const i=ut[s];if(i&&i.flags&2){if(t&&i.id!==t.uid||e!==void 0&&!(i.id>=e))continue;ut.splice(s,1),s=t?s-1:Nt,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Sd(t,e,n=0){if(Gt.length){let s=Gt,i=0;if(e){s=[];for(let o=0;o<Gt.length;o++){const a=Gt[o];(a.i!==void 0?!a.i||a.i.uid<n:e.has(a))?Gt[i++]=a:s.push(a)}}const r=[...new Set(s)].sort((o,a)=>Mi(o)-Mi(a));if(Gt.length=i,In){for(let o=0;o<r.length;o++)In.push(r[o]);return}for(In=r,As=0;As<In.length;As++){const o=In[As];o.flags&4&&(o.flags&=-2),o.flags&8||o(),o.flags&=-2}In=null,As=0}}let ua=!1;function vg(t,e){if(ua){t();return}const n=e===void 0?void 0:new Set(Gt);t(),ua=!0;try{Ed(void 0,e),Sd(void 0,n,e)}finally{ua=!1}}const Mi=t=>t.id==null?t.flags&2?-1:1/0:t.id;function Id(t){try{for(Nt=0;Nt<ut.length;Nt++){const e=ut[Nt];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),er(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;Nt<ut.length;Nt++){const e=ut[Nt];e&&(e.flags&=-2)}Nt=-1,ut.length=0,Sd(),Br=null,(ut.length||Gt.length)&&Id()}}let st=null,Td=null;function Wr(t){const e=st;return st=t,Td=t&&t.type.__scopeId||null,e}function ze(t,e=st,n){if(!e||t._n)return t;const s=(...i)=>{s._d&&zr(-1);const r=Wr(e),o=gn.length;let a;try{a=t(...i)}finally{for(let l=gn.length;l>o;l--)Ul();Wr(r),s._d&&zr(1)}return a};return s._n=!0,s._c=!0,s._d=!0,s}function Ba(t,e){if(st===null)return t;const n=Uo(st),s=t.dirs||(t.dirs=[]);for(let i=0;i<e.length;i++){const r=e[i];let o=r[0];const a=r[1],l=r[2],c=r[3]===void 0?Ae:r[3];o&&(ie(o)&&(o={mounted:o,updated:o}),o.deep&&Kt(a),s.push({dir:o,instance:n,value:a,oldValue:void 0,arg:l,modifiers:c}))}return t}function Kn(t,e,n,s){let i=t;if(s==="beforeMount")t._mount=t;else if(s==="beforeUpdate"){const a=e&&e._mount;a&&(a._latest=t,t._mount=a)}else if(s==="mounted"){const a=t._latest;t._mount=t._latest=void 0,a&&(i=a,a._mount=void 0)}const r=i.dirs,o=e&&e.dirs;for(let a=0;a<r.length;a++){let l=r[a];o?l.oldValue=o[a].value:s==="mounted"&&l.oldValue!==void 0&&(l=qe({},l,{oldValue:void 0}));let c=l.dir[s];c&&(en(),Rt(c,n,8,[t.el,l,i,e]),tn())}}function bg(t,e){if(rt){let n=rt.provides;const s=rt.parent&&rt.parent.provides;s===n&&(n=rt.provides=Object.create(s)),n[t]=e}}function _i(t,e,n=!1){const s=$l();if(s||cs){let i=cs?cs._context.provides:s?s.parent==null||s.ce?s.vnode.appContext&&s.vnode.appContext.provides:s.parent.provides:void 0;if(i&&t in i)return i[t];if(arguments.length>1)return n&&ie(e)?e.call(s&&s.proxy):e}}function wg(){return!!($l()||cs)}const Cg=Symbol.for("v-scx"),Eg=()=>_i(Cg);function Rr(t,e,n){return xd(t,e,n)}function xd(t,e,n=Ae){const{immediate:s,deep:i,flush:r,once:o}=n,a=qe({},n),l=e&&s||!e&&r!=="post";let c;if($i){if(r==="sync"){const y=Eg();c=y.__watcherHandles||(y.__watcherHandles=[])}else if(!l){const y=()=>{};return y.stop=Xt,y.resume=Xt,y.pause=Xt,y}}let u=rt,h;if(u&&xl()!==u.scope)if(u.scope.active){const y=u.scope.run(()=>new Tl);y.run(()=>sd(()=>Promise.resolve().then(()=>{u=null,h&&(h.i=null)}))),a.onStop=()=>y.stop()}else u=null;a.call=(y,_,b)=>Rt(y,u,_,b);let d=!1;r==="post"?a.scheduler=y=>{y.i=u,ct(y,u&&u.suspense)}:r!=="sync"&&(d=!0,a.scheduler=(y,_)=>{_?y():No(y)}),a.augmentJob=y=>{h=y,e&&(y.flags|=4),d&&(y.flags|=2,u&&(y.id=u.uid,y.i=u))};const v=mg(t,e,a);return $i&&(c?c.push(v):l&&v()),v}function Sg(t,e,n){const s=this.proxy,i=Fe(t)?t.includes(".")?kd(s,t):()=>s[t]:t.bind(s,s);let r;ie(e)?r=e:(r=e.handler,n=e);const o=tr(this),a=xd(i,r.bind(s),n);return o(),a}function kd(t,e){const n=e.split(".");return()=>{let s=t;for(let i=0;i<n.length&&s;i++)s=s[n[i]];return s}}const Ig=Symbol("_vte"),Mo=t=>t.__isTeleport,Ct=Symbol("_leaveCb"),ri=Symbol("_enterCb");function Tg(){const t={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return Do(()=>{t.isMounted=!0}),Dl(()=>{t.isUnmounting=!0}),t}const xt=[Function,Array],Ad={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:xt,onEnter:xt,onAfterEnter:xt,onEnterCancelled:xt,onBeforeLeave:xt,onLeave:xt,onAfterLeave:xt,onLeaveCancelled:xt,onBeforeAppear:xt,onAppear:xt,onAfterAppear:xt,onAppearCancelled:xt},xg={name:"BaseTransition",props:Ad,setup(t,{slots:e}){const n=$l(),s=Tg();return()=>{const i=e.default&&Nd(e.default(),!0),r=i&&i.length?Rd(i):n.subTree?je():void 0;if(!r)return;const o=ge(t),{mode:a}=o;if(s.isLeaving)return ha(r);const l=Hr(r);if(!l)return ha(r);const c=Wa(l,o,s,n);l.type!==it&&ls(l,c);let u=n.subTree&&Hr(n.subTree);if(u&&u.type!==it&&!ts(u,l)&&Oi(n.subTree)){let h=Wa(u,o,s,n);if(ls(u,h),a==="out-in"&&l.type!==it)return s.isLeaving=!0,h.afterLeave=()=>{if(s.isLeaving=!1,!(n.job.flags&8))if(n.effect.flags&2){const d=()=>{n.job.flags&8||n.update()};d.i=n,No(d)}else n.update();delete h.afterLeave,u=void 0},ha(r);a==="in-out"&&l.type!==it?h.delayLeave=(d,v,y)=>{const _=Pd(s,u);_[String(u.key)]=u,d[Ct]=()=>{v(),d[Ct]=void 0,delete c.delayedLeave,delete h.delayLeave,u=void 0},c.delayedLeave=()=>{y(),delete c.delayedLeave,delete h.delayLeave,u=void 0}}:u=void 0}else u&&(u=void 0);return r}}};function Rd(t){let e=t[0];if(t.length>1){for(const n of t)if(n.type!==it){e=n;break}}return e}const kg=xg;function Pd(t,e){const{leavingVNodes:n}=t;let s=n.get(e.type);return s||(s=Object.create(null),n.set(e.type,s)),s}function Wa(t,e,n,s){const{appear:i,mode:r,persisted:o=!1,onBeforeEnter:a,onEnter:l,onAfterEnter:c,onEnterCancelled:u,onBeforeLeave:h,onLeave:d,onAfterLeave:v,onLeaveCancelled:y,onBeforeAppear:_,onAppear:b,onAfterAppear:k,onAppearCancelled:B}=e,V=String(t.key),G=Pd(n,t),A=(L,j)=>{L&&Rt(L,s,9,j)},F=(L,j)=>{const ne=j[1];A(L,j),J(L)?L.every(_e=>_e.length<=1)&&ne():L.length<=1&&ne()},K={mode:r,persisted:o,beforeEnter(L){let j=a;if(!n.isMounted)if(i)j=_||a;else return;L[Ct]&&L[Ct](!0);const ne=G[V];if(ne&&ts(t,ne)){let _e=ne.el[Ct];if(!_e){const U=Oi(ne);_e=U&&U.el[Ct]}_e&&_e()}A(j,[L])},enter(L){if(L[Ct]){K.delayedLeave&&K.delayedLeave();return}let j=l,ne=c,_e=u;if(!n.isMounted)if(i)j=b||l,ne=k||c,_e=B||u;else return;let U=!1;L[ri]=Oe=>{U||(U=!0,Oe?A(_e,[L]):A(ne,[L]),K.delayedLeave&&K.delayedLeave(),L[ri]=void 0)};const pe=L[ri].bind(null,!1);j?F(j,[L,pe]):pe()},leave(L,j){const ne=String(t.key);if(L[ri]&&L[ri](!0),n.isUnmounting)return j();A(h,[L]);let _e=!1;L[Ct]=pe=>{_e||(_e=!0,j(),pe?A(y,[L]):A(v,[L]),L[Ct]=void 0,G[ne]===t&&delete G[ne])};const U=L[Ct].bind(null,!1);G[ne]=t,d?F(d,[L,U]):U()},clone(L){const j=Wa(L,e,n,s);return j.afterLeave=()=>{K.afterLeave&&K.afterLeave()},j.delayLeave=(ne,_e,U)=>{K.delayLeave?K.delayLeave(ne,_e,U):U()},j.delayedLeave=()=>{K.delayedLeave&&K.delayedLeave()},j}};return K}function ha(t){if(Oo(t))return t=Un(t),t.children=null,t}function Hr(t){if(!Oo(t))return Mo(t.type)&&t.children?Rd(t.children):t;if(t.component)return t.component.subTree;const{shapeFlag:e,children:n}=t;if(n){if(e&16)return n[0];if(e&32&&ie(n.default))return n.default()}}function ls(t,e){if(t.shapeFlag&6&&t.component){t.transition=e;const n=t.component.subTree;ls(Mo(n.type)&&Hr(n)||n,e)}else if(t.shapeFlag&128){const n=t.suspense;if(n){const s=n.isHydrating?n.pendingBranch:n.activeBranch;s&&ls(s,e.clone(s))}else t.ssContent.transition=e.clone(t.ssContent),t.ssFallback.transition=e.clone(t.ssFallback)}else if(t.transition=e,t.type===ae&&J(t.children)){const n=Wd(t.children,!1);n&&ls(n,e)}}function Nd(t,e=!1,n){let s=[],i=0;for(let r=0;r<t.length;r++){let o=t[r];const a=n==null?o.key:String(n)+String(o.key!=null?o.key:r);o.type===ae?(o.patchFlag&128&&i++,s=s.concat(Nd(o.children,e,a))):(e||o.type!==it)&&s.push(a!=null?Un(o,{key:a}):o)}if(i>1)for(let r=0;r<s.length;r++)s[r].patchFlag=-2;return s}function Oi(t){if(t.component)return Oi(t.component.subTree);if(t.type===ae){const e=J(t.children)&&Wd(t.children,!1);return e?Oi(e):void 0}if(t.type!==it)return t}function Md(t){t.ids=[t.ids[0]+t.ids[2]+++"-",0,0]}function Gc(t,e){let n;return!!((n=Object.getOwnPropertyDescriptor(t,e))&&!n.configurable)}const Vr=new WeakMap;function yi(t,e,n,s,i=!1){if(J(t)){t.forEach((_,b)=>yi(_,e&&(J(e)?e[b]:e),n,s,i));return}if(Ns(s)&&!i){s.shapeFlag&512&&s.type.__asyncResolved&&s.component.subTree.component&&yi(t,e,n,s.component.subTree);return}const r=s.shapeFlag&4?Uo(s.component):s.el,o=i?null:r,{i:a,r:l}=t,c=e&&e.r,u=a.refs===Ae?a.refs={}:a.refs,h=a.setupState,d=ge(h),v=h===Ae?qh:_=>Gc(u,_)?!1:ye(d,_),y=(_,b)=>!(b&&Gc(u,b));if(c!=null&&c!==l){if(qc(e),Fe(c))u[c]=null,v(c)&&(h[c]=null);else if(He(c)){const _=e;y(c,_.k)&&(c.value=null),_.k&&(u[_.k]=null)}}if(ie(l))er(l,a,12,[o,u]);else{const _=Fe(l),b=He(l);if(_||b){const k=()=>{if(t.f){const B=_?v(l)?h[l]:u[l]:y()||!t.k?l.value:u[t.k];if(i)J(B)&&Sl(B,r);else if(J(B))B.includes(r)||B.push(r);else if(_)u[l]=[r],v(l)&&(h[l]=u[l]);else{const V=[r];y(l,t.k)&&(l.value=V),t.k&&(u[t.k]=V)}}else _?(u[l]=o,v(l)&&(h[l]=o)):b&&(y(l,t.k)&&(l.value=o),t.k&&(u[t.k]=o))};if(o){const B=()=>{k(),Vr.delete(t)};B.id=-1,Vr.set(t,B),ct(B,n)}else qc(t),k()}}}function qc(t){const e=Vr.get(t);e&&(e.flags|=8,Vr.delete(t))}To().requestIdleCallback;To().cancelIdleCallback;const Ns=t=>!!t.type.__asyncLoader,Oo=t=>t.type.__isKeepAlive;function Ag(t,e){Od(t,"a",e)}function Rg(t,e){Od(t,"da",e)}function Od(t,e,n=rt){const s=t.__wdc||(t.__wdc=()=>{let i=n;for(;i;){if(i.isDeactivated)return;i=i.parent}return t()});if(Di(e,s,n),n){let i=n.parent;for(;i&&i.parent;)Oo(i.parent.vnode)&&Pg(s,e,n,i),i=i.parent}}function Pg(t,e,n,s){const i=Di(e,t,s,!0),r=Di("um",()=>Sl(s[e],i),n);r.flags=16}function Di(t,e,n=rt,s=!1){if(n){const i=n[t]||(n[t]=[]),r=e.__weh||(e.__weh=(...o)=>{en();const a=tr(n),l=Rt(e,n,t,o);return a(),tn(),l});return s?i.unshift(r):i.push(r),r}}const vn=t=>(e,n=rt)=>{(!$i||t==="sp")&&Di(t,(...s)=>e(...s),n)},Ng=vn("bm"),Do=vn("m"),Mg=vn("bu"),Og=vn("u"),Dl=vn("bum"),Dg=vn("um"),Lg=vn("sp"),Fg=vn("rtg"),Ug=vn("rtc");function $g(t,e=rt){Di("ec",t,e)}const Bg="components",Dd=Symbol.for("v-ndc");function Wg(t){return Fe(t)?Hg(Bg,t,!1)||t:t||Dd}function Hg(t,e,n=!0,s=!1){const i=st||rt;if(i){const r=i.type;{const a=k_(r,!1);if(a&&(a===e||a===ft(e)||a===Io(ft(e))))return r}const o=Yc(i[t]||r[t],e)||Yc(i.appContext[t],e);return!o&&s?r:o}}function Yc(t,e){return t&&(t[e]||t[ft(e)]||t[Io(ft(e))])}function nt(t,e,n,s){let i;const r=n,o=J(t);if(o||Fe(t)){const a=o&&$t(t);let l=!1,c=!1;a&&(l=!bt(t),c=Ht(t),t=ko(t)),i=new Array(t.length);for(let u=0,h=t.length;u<h;u++)i[u]=e(l?c?Fn(It(t[u])):It(t[u]):t[u],u,void 0,r)}else if(typeof t=="number")if(!Number.isInteger(t)||t<0)i=[];else{i=new Array(t);for(let a=0;a<t;a++)i[a]=e(a+1,a,void 0,r)}else if(Ie(t))if(t[Symbol.iterator])i=Array.from(t,(a,l)=>e(a,l,void 0,r));else{const a=Object.keys(t);i=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];i[l]=e(t[u],u,l,r)}}else i=[];return i}function Vg(t,e,n,s,i,r){if(n==null&&(n={}),st.ce||st.parent&&Ns(st.parent)&&st.parent.ce){const c=n,u=Object.keys(c).length>0;return R(),Fi(ae,null,[W("slot",c,s)],u?-2:64)}let o=t[e];o&&o._c&&(o._d=!1);const a=gn.length;R();let l;try{const c=o&&Ld(o(n)),u=n.key||r||c&&c.key;l=Fi(ae,{key:(u&&!St(u)?u:`_${e}`)+(!c&&s?"_fb":"")},c||(s?s():[]),c&&t._===1?64:-2)}catch(c){for(let u=gn.length;u>a;u--)Ul();throw c}finally{o&&o._c&&(o._d=!0)}return l.scopeId&&(l.slotScopeIds=[l.scopeId+"-s"]),l}function Ld(t){return t.some(e=>$s(e)?!(e.type===it||e.type===ae&&!Ld(e.children)):!0)?t:null}const Ha=t=>t?sf(t)?Uo(t):Ha(t.parent):null,vi=qe(Object.create(null),{$:t=>t,$el:t=>t.vnode.el,$data:t=>t.data,$props:t=>t.props,$attrs:t=>t.attrs,$slots:t=>t.slots,$refs:t=>t.refs,$parent:t=>Ha(t.parent),$root:t=>Ha(t.root),$host:t=>t.ce,$emit:t=>t.emit,$options:t=>Ud(t),$forceUpdate:t=>t.f||(t.f=()=>{No(t.update)}),$nextTick:t=>t.n||(t.n=wd.bind(t.proxy)),$watch:t=>Sg.bind(t)}),da=(t,e)=>t!==Ae&&!t.__isScriptSetup&&ye(t,e),jg={get({_:t},e){if(e==="__v_skip")return!0;const{ctx:n,setupState:s,data:i,props:r,accessCache:o,type:a,appContext:l}=t;if(e[0]!=="$"){const d=o[e];if(d!==void 0)switch(d){case 1:return s[e];case 2:return i[e];case 4:return n[e];case 3:return r[e]}else{if(da(s,e))return o[e]=1,s[e];if(i!==Ae&&ye(i,e))return o[e]=2,i[e];if(ye(r,e))return o[e]=3,r[e];if(n!==Ae&&ye(n,e))return o[e]=4,n[e];Va&&(o[e]=0)}}const c=vi[e];let u,h;if(c)return e==="$attrs"&&tt(t.attrs,"get",""),c(t);if((u=a.__cssModules)&&(u=u[e]))return u;if(n!==Ae&&ye(n,e))return o[e]=4,n[e];if(h=l.config.globalProperties,ye(h,e))return h[e]},set({_:t},e,n){const{data:s,setupState:i,ctx:r}=t;return da(i,e)?(i[e]=n,!0):s!==Ae&&ye(s,e)?(s[e]=n,!0):ye(t.props,e)||e[0]==="$"&&e.slice(1)in t?!1:(r[e]=n,!0)},has({_:{data:t,setupState:e,accessCache:n,ctx:s,appContext:i,props:r,type:o}},a){let l;return!!(n[a]||t!==Ae&&a[0]!=="$"&&ye(t,a)||da(e,a)||ye(r,a)||ye(s,a)||ye(vi,a)||ye(i.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(t,e,n){return n.get!=null?t._.accessCache[e]=0:ye(n,"value")&&this.set(t,e,n.value,null),Reflect.defineProperty(t,e,n)}};function Jc(t){return J(t)?t.reduce((e,n)=>(e[n]=null,e),{}):t}let Va=!0;function zg(t){const e=Ud(t),n=t.proxy,s=t.ctx;Va=!1,e.beforeCreate&&Qc(e.beforeCreate,t,"bc");const{data:i,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:d,beforeUpdate:v,updated:y,activated:_,deactivated:b,beforeDestroy:k,beforeUnmount:B,destroyed:V,unmounted:G,render:A,renderTracked:F,renderTriggered:K,errorCaptured:L,serverPrefetch:j,expose:ne,inheritAttrs:_e,components:U,directives:pe,filters:Oe}=e;if(c&&Kg(c,s,null),o)for(const he in o){const xe=o[he];ie(xe)&&(s[he]=xe.bind(n))}if(i){const he=i.call(n,n);Ie(he)&&(t.data=Ao(he))}if(Va=!0,r)for(const he in r){const xe=r[he],rn=ie(xe)?xe.bind(n,n):ie(xe.get)?xe.get.bind(n,n):Xt,C=!ie(xe)&&ie(xe.set)?xe.set.bind(n):Xt,g=De({get:rn,set:C});Object.defineProperty(s,he,{enumerable:!0,configurable:!0,get:()=>g.value,set:z=>g.value=z})}if(a)for(const he in a)Fd(a[he],s,n,he);if(l){const he=ie(l)?l.call(n):l;Reflect.ownKeys(he).forEach(xe=>{bg(xe,he[xe])})}u&&Qc(u,t,"c");function Ce(he,xe){J(xe)?xe.forEach(rn=>he(rn.bind(n))):xe&&he(xe.bind(n))}if(Ce(Ng,h),Ce(Do,d),Ce(Mg,v),Ce(Og,y),Ce(Ag,_),Ce(Rg,b),Ce($g,L),Ce(Ug,F),Ce(Fg,K),Ce(Dl,B),Ce(Dg,G),Ce(Lg,j),J(ne))if(ne.length){const he=t.exposed||(t.exposed={});ne.forEach(xe=>{Object.defineProperty(he,xe,{get:()=>n[xe],set:rn=>n[xe]=rn,enumerable:!0})})}else t.exposed||(t.exposed={});A&&t.render===Xt&&(t.render=A),_e!=null&&(t.inheritAttrs=_e),U&&(t.components=U),pe&&(t.directives=pe),j&&Md(t)}function Kg(t,e,n=Xt){J(t)&&(t=ja(t));for(const s in t){const i=t[s];let r;Ie(i)?"default"in i?r=_i(i.from||s,i.default,!0):r=_i(i.from||s):r=_i(i),He(r)?Object.defineProperty(e,s,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):e[s]=r}}function Qc(t,e,n){Rt(J(t)?t.map(s=>s.bind(e.proxy)):t.bind(e.proxy),e,n)}function Fd(t,e,n,s){let i=s.includes(".")?kd(n,s):()=>n[s];if(Fe(t)){const r=e[t];ie(r)&&Rr(i,r)}else if(ie(t))Rr(i,t.bind(n));else if(Ie(t))if(J(t))t.forEach(r=>Fd(r,e,n,s));else{const r=ie(t.handler)?t.handler.bind(n):e[t.handler];ie(r)&&Rr(i,r,t)}}function Ud(t){const e=t.type,{mixins:n,extends:s}=e,{mixins:i,optionsCache:r,config:{optionMergeStrategies:o}}=t.appContext,a=r.get(e);let l;return a?l=a:!i.length&&!n&&!s?l=e:(l={},i.length&&i.forEach(c=>jr(l,c,o,!0)),jr(l,e,o)),Ie(e)&&r.set(e,l),l}function jr(t,e,n,s=!1){const{mixins:i,extends:r}=e;r&&jr(t,r,n,!0),i&&i.forEach(o=>jr(t,o,n,!0));for(const o in e)if(!(s&&o==="expose")){const a=Gg[o]||n&&n[o];t[o]=a?a(t[o],e[o]):e[o]}return t}const Gg={data:Xc,props:Zc,emits:Zc,methods:di,computed:di,beforeCreate:lt,created:lt,beforeMount:lt,mounted:lt,beforeUpdate:lt,updated:lt,beforeDestroy:lt,beforeUnmount:lt,destroyed:lt,unmounted:lt,activated:lt,deactivated:lt,errorCaptured:lt,serverPrefetch:lt,components:di,directives:di,watch:Yg,provide:Xc,inject:qg};function Xc(t,e){return e?t?function(){return qe(ie(t)?t.call(this,this):t,ie(e)?e.call(this,this):e)}:e:t}function qg(t,e){return di(ja(t),ja(e))}function ja(t){if(J(t)){const e={};for(let n=0;n<t.length;n++)e[t[n]]=t[n];return e}return t}function lt(t,e){return t?[...new Set([].concat(t,e))]:e}function di(t,e){return t?qe(Object.create(null),t,e):e}function Zc(t,e){return t?J(t)&&J(e)?[...new Set([...t,...e])]:qe(Object.create(null),Jc(t),Jc(e??{})):e}function Yg(t,e){if(!t)return e;if(!e)return t;const n=qe(Object.create(null),t);for(const s in e)n[s]=lt(t[s],e[s]);return n}function $d(){return{app:null,config:{isNativeTag:qh,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Jg=0;function Qg(t,e){return function(s,i=null){ie(s)||(s=qe({},s)),i!=null&&!Ie(i)&&(i=null);const r=$d(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:Jg++,_component:s,_props:i,_container:null,_context:r,_instance:null,version:P_,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&ie(u.install)?(o.add(u),u.install(c,...h)):ie(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,d){if(!l){const v=c._ceVNode||W(s,i);return v.appContext=r,d===!0?d="svg":d===!1&&(d=void 0),t(v,u,d),l=!0,c._container=u,u.__vue_app__=c,Uo(v.component)}},onUnmount(u){a.push(u)},unmount(){l&&(Rt(a,c._instance,16),t(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=cs;cs=c;try{return u()}finally{cs=h}}};return c}}let cs=null;const Xg=(t,e)=>e==="modelValue"||e==="model-value"?t.modelModifiers:t[`${e}Modifiers`]||t[`${ft(e)}Modifiers`]||t[`${jn(e)}Modifiers`];function Zg(t,e,...n){if(t.isUnmounted)return;const s=t.vnode.props||Ae;let i=n;const r=e.startsWith("update:"),o=r&&Xg(s,e.slice(7));o&&(o.trim&&(i=n.map(u=>Fe(u)?u.trim():u)),o.number&&(i=i.map(Il)));let a,l=s[a=ra(e)]||s[a=ra(ft(e))];!l&&r&&(l=s[a=ra(jn(e))]),l&&Rt(l,t,6,i);const c=s[a+"Once"];if(c){if(!t.emitted)t.emitted={};else if(t.emitted[a])return;t.emitted[a]=!0,Rt(c,t,6,i)}}const e_=new WeakMap;function Bd(t,e,n=!1){const s=n?e_:e.emitsCache,i=s.get(t);if(i!==void 0)return i;const r=t.emits;let o={},a=!1;if(!ie(t)){const l=c=>{const u=Bd(c,e,!0);u&&(a=!0,qe(o,u))};!n&&e.mixins.length&&e.mixins.forEach(l),t.extends&&l(t.extends),t.mixins&&t.mixins.forEach(l)}return!r&&!a?(Ie(t)&&s.set(t,null),null):(J(r)?r.forEach(l=>o[l]=null):qe(o,r),Ie(t)&&s.set(t,o),o)}function Lo(t,e){return!t||!wo(e)?!1:(e=e.slice(2),e=e==="Once"?e:e.replace(/Once$/,""),ye(t,e[0].toLowerCase()+e.slice(1))||ye(t,jn(e))||ye(t,e))}function eu(t){const{type:e,vnode:n,proxy:s,withProxy:i,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:d,setupState:v,ctx:y,inheritAttrs:_}=t,b=Wr(t);let k,B;try{if(n.shapeFlag&4){const G=i||s,A=G;k=qt(c.call(A,G,u,h,v,d,y)),B=a}else{const G=e;k=qt(G.length>1?G(h,{attrs:a,slots:o,emit:l}):G(h,null)),B=e.props?a:t_(a)}}catch(G){gn.length=0,Po(G,t,1),k=W(it)}let V=k;if(B&&_!==!1){const G=Object.keys(B),{shapeFlag:A}=V;G.length&&A&7&&(r&&G.some(Co)&&(B=n_(B,r)),V=Un(V,B,!1,!0))}if(n.dirs&&(V=Un(V,null,!1,!0),V.dirs=V.dirs?V.dirs.concat(n.dirs):n.dirs),n.transition){const G=Mo(V.type)&&Hr(V)||V;ls(G,n.transition)}return k=V,Wr(b),k}function Wd(t,e=!0){let n;for(let s=0;s<t.length;s++){const i=t[s];if($s(i)){if(i.type!==it||i.children==="v-if"){if(n)return;n=i}}else return}return n}const t_=t=>{let e;for(const n in t)(n==="class"||n==="style"||wo(n))&&((e||(e={}))[n]=t[n]);return e},n_=(t,e)=>{const n={};for(const s in t)(!Co(s)||!(s.slice(9)in e))&&(n[s]=t[s]);return n};function s_(t,e,n){const{props:s,children:i,component:r}=t,{props:o,children:a,patchFlag:l}=e,c=r.emitsOptions;if(e.dirs||e.transition)return!0;if(n&&l>=0){if(l&1024)return!0;if(l&16)return s?tu(s,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let h=0;h<u.length;h++){const d=u[h];if(Hd(o,s,d)&&!Lo(c,d))return!0}}}else return(i||a)&&(!a||!a.$stable)?!0:s===o?!1:s?o?tu(s,o,c):!0:!!o;return!1}function tu(t,e,n){const s=Object.keys(e);if(s.length!==Object.keys(t).length)return!0;for(let i=0;i<s.length;i++){const r=s[i];if(!ye(t,r)||Hd(e,t,r)&&!Lo(n,r))return!0}return!1}function Hd(t,e,n){const s=t[n],i=e[n];return n==="style"&&Ie(s)&&Ie(i)?!xo(s,i):s!==i}function i_({vnode:t,parent:e,suspense:n},s){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===t&&(i.suspense.vnode.el=i.el=s,t=i),i===t)(t=e.vnode).el=s,e=e.parent;else break}n&&n.activeBranch===t&&(n.vnode.el=s)}const Vd={},jd=()=>Object.create(Vd),zd=t=>Object.getPrototypeOf(t)===Vd;function r_(t,e,n,s=!1){const i={},r=jd();t.propsDefaults=Object.create(null),Kd(t,e,i,r);for(const o in t.propsOptions[0])o in i||(i[o]=void 0);n?t.props=s?i:rg(i):t.type.props?t.props=i:t.props=r,t.attrs=r}function o_(t,e,n,s){const{props:i,attrs:r,vnode:{patchFlag:o}}=t,a=ge(i),[l]=t.propsOptions;let c=!1;if((s||o>0)&&!(o&16)){if(o&8){const u=t.vnode.dynamicProps;for(let h=0;h<u.length;h++){let d=u[h];if(Lo(t.emitsOptions,d))continue;const v=e[d];if(l)if(ye(r,d))v!==r[d]&&(r[d]=v,c=!0);else{const y=ft(d);i[y]=za(l,a,y,v,t,!1)}else v!==r[d]&&(r[d]=v,c=!0)}}}else{Kd(t,e,i,r)&&(c=!0);let u;for(const h in a)(!e||!ye(e,h)&&((u=jn(h))===h||!ye(e,u)))&&(l?n&&(n[h]!==void 0||n[u]!==void 0)&&(i[h]=za(l,a,h,void 0,t,!0)):delete i[h]);if(r!==a)for(const h in r)(!e||!ye(e,h))&&(delete r[h],c=!0)}c&&hn(t.attrs,"set","")}function Kd(t,e,n,s){const[i,r]=t.propsOptions;let o=!1,a;if(e)for(let l in e){if(pi(l))continue;const c=e[l];let u;i&&ye(i,u=ft(l))?!r||!r.includes(u)?n[u]=c:(a||(a={}))[u]=c:Lo(t.emitsOptions,l)||(!(l in s)||c!==s[l])&&(s[l]=c,o=!0)}if(r){const l=ge(n),c=a||Ae;for(let u=0;u<r.length;u++){const h=r[u];n[h]=za(i,l,h,c[h],t,!ye(c,h))}}return o}function za(t,e,n,s,i,r){const o=t[n];if(o!=null){const a=ye(o,"default");if(a&&s===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&ie(l)){const{propsDefaults:c}=i;if(n in c)s=c[n];else{const u=tr(i);s=c[n]=l.call(null,e),u()}}else s=l;i.ce&&i.ce._setProp(n,s)}o[0]&&(r&&!a?s=!1:o[1]&&(s===""||s===jn(n))&&(s=!0))}return s}const a_=new WeakMap;function Gd(t,e,n=!1){const s=n?a_:e.propsCache,i=s.get(t);if(i)return i;const r=t.props,o={},a=[];let l=!1;if(!ie(t)){const u=h=>{l=!0;const[d,v]=Gd(h,e,!0);qe(o,d),v&&a.push(...v)};!n&&e.mixins.length&&e.mixins.forEach(u),t.extends&&u(t.extends),t.mixins&&t.mixins.forEach(u)}if(!r&&!l)return Ie(t)&&s.set(t,ss),ss;if(J(r))for(let u=0;u<r.length;u++){const h=ft(r[u]);nu(h)&&(o[h]=Ae)}else if(r)for(const u in r){const h=ft(u);if(nu(h)){const d=r[u],v=o[h]=J(d)||ie(d)?{type:d}:qe({},d),y=v.type;let _=!1,b=!0;if(J(y))for(let k=0;k<y.length;++k){const B=y[k],V=ie(B)&&B.name;if(V==="Boolean"){_=!0;break}else V==="String"&&(b=!1)}else _=ie(y)&&y.name==="Boolean";v[0]=_,v[1]=b,(_||ye(v,"default"))&&a.push(h)}}const c=[o,a];return Ie(t)&&s.set(t,c),c}function nu(t){return t[0]!=="$"&&!pi(t)}const Ll=t=>t==="_"||t==="_ctx"||t==="$stable",Fl=t=>J(t)?t.map(qt):[qt(t)],l_=(t,e,n)=>{if(e._n)return e;const s=ze((...i)=>Fl(e(...i)),n);return s._c=!1,s},qd=(t,e,n)=>{const s=t._ctx;for(const i in t){if(Ll(i))continue;const r=t[i];if(ie(r))e[i]=l_(i,r,s);else if(r!=null){const o=Fl(r);e[i]=()=>o}}},Yd=(t,e)=>{const n=Fl(e);t.slots.default=()=>n},Jd=(t,e,n)=>{for(const s in e)(n||!Ll(s))&&(t[s]=e[s])},c_=(t,e,n)=>{const s=t.slots=jd();if(t.vnode.shapeFlag&32){const i=e._;i?(Jd(s,e,n),n&&Xh(s,"_",i,!0)):qd(e,s)}else e&&Yd(t,e)},u_=(t,e,n)=>{const{vnode:s,slots:i}=t;let r=!0,o=Ae;if(s.shapeFlag&32){const a=e._;a?n&&a===1?r=!1:Jd(i,e,n):(r=!e.$stable,qd(e,i)),o=e}else e&&(Yd(t,e),o={default:1});if(r)for(const a in i)!Ll(a)&&o[a]==null&&delete i[a]},ct=g_;function h_(t){return d_(t)}function d_(t,e){const n=To();n.__VUE__=!0;const{insert:s,remove:i,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:d,setScopeId:v=Xt,insertStaticContent:y}=t,_=(f,p,w,E=null,I=null,x=null,P=void 0,N=null,M=!!p.dynamicChildren)=>{if(f===p)return;f&&!ts(f,p)&&(E=Q(f),z(f,I,x,!0),f=null),p.patchFlag===-2&&(M=!1,p.dynamicChildren=null),p.dynamicChildren&&f&&f.dynamicChildren&&f.dynamicChildren.hasOnce&&(p.dynamicChildren===ss&&(p.dynamicChildren=[]),p.dynamicChildren.hasOnce=!0);const{type:T,ref:q,shapeFlag:H}=p;switch(T){case Fo:b(f,p,w,E);break;case it:k(f,p,w,E);break;case wi:f==null&&B(p,w,E,P);break;case ae:U(f,p,w,E,I,x,P,N,M);break;default:H&1?A(f,p,w,E,I,x,P,N,M):H&6?pe(f,p,w,E,I,x,P,N,M):(H&64||H&128)&&T.process(f,p,w,E,I,x,P,N,M,ve)}q!=null&&I?yi(q,f&&f.ref,x,p||f,!p):q==null&&f&&f.ref!=null&&yi(f.ref,null,x,f,!0)},b=(f,p,w,E)=>{if(f==null)s(p.el=a(p.children),w,E);else{const I=p.el=f.el;p.children!==f.children&&c(I,p.children)}},k=(f,p,w,E)=>{f==null?s(p.el=l(p.children||""),w,E):p.el=f.el},B=(f,p,w,E)=>{[f.el,f.anchor]=y(f.children,p,w,E,f.el,f.anchor)},V=({el:f,anchor:p},w,E)=>{let I;for(;f&&f!==p;)I=d(f),s(f,w,E),f=I;s(p,w,E)},G=({el:f,anchor:p})=>{let w;for(;f&&f!==p;)w=d(f),i(f),f=w;i(p)},A=(f,p,w,E,I,x,P,N,M)=>{if(p.type==="svg"?P="svg":p.type==="math"&&(P="mathml"),f==null)F(p,w,E,I,x,P,N,M);else{const T=f.el&&f.el._isVueCE?f.el:null;try{T&&T._beginPatch(),j(f,p,I,x,P,N,M)}finally{T&&T._endPatch()}}},F=(f,p,w,E,I,x,P,N)=>{let M,T;const{props:q,shapeFlag:H,transition:Y,dirs:Z}=f;if(M=f.el=o(f.type,x,q&&q.is,q),H&8?u(M,f.children):H&16&&L(f.children,M,null,E,I,fa(f,x),P,N),Z&&Kn(f,null,E,"created"),K(M,f,f.scopeId,P,E),q){for(const Ee in q)Ee!=="value"&&!pi(Ee)&&r(M,Ee,null,q[Ee],x,E);"value"in q&&r(M,"value",null,q.value,x),(T=q.onVnodeBeforeMount)&&zt(T,E,f)}Z&&Kn(f,null,E,"beforeMount");const me=f_(I,Y);me?Y.beforeEnter(M):Y&&!Y.persisted&&(M[m_]=!0),s(M,p,w),((T=q&&q.onVnodeMounted)||me||Z)&&ct(()=>{try{T&&zt(T,E,f),me&&Y.enter(M),Z&&Kn(f,null,E,"mounted")}finally{}},I)},K=(f,p,w,E,I)=>{if(w&&v(f,w),E)for(let x=0;x<E.length;x++)v(f,E[x]);if(I){let x=I.subTree;if(p===x||Zd(x.type)&&(x.ssContent===p||x.ssFallback===p)){const P=I.vnode;K(f,P,P.scopeId,P.slotScopeIds,I.parent)}}},L=(f,p,w,E,I,x,P,N,M=0)=>{for(let T=M;T<f.length;T++){const q=f[T]=N?Yt(f[T]):qt(f[T]);_(null,q,p,w,E,I,x,P,N)}},j=(f,p,w,E,I,x,P)=>{const N=p.el=f.el;let{patchFlag:M,dynamicChildren:T,dirs:q}=p;M|=f.patchFlag&16;const H=f.props||Ae,Y=p.props||Ae;let Z;if(w&&Gn(w,!1),(Z=Y.onVnodeBeforeUpdate)&&zt(Z,w,p,f),q&&Kn(p,f,w,"beforeUpdate"),w&&Gn(w,!0),T&&(!f.dynamicChildren||f.dynamicChildren.length!==T.length)&&(M=0,P=!1,T=null),(H.innerHTML&&Y.innerHTML==null||H.textContent&&Y.textContent==null)&&u(N,""),T?ne(f.dynamicChildren,T,N,w,E,fa(p,I),x):P||xe(f,p,N,null,w,E,fa(p,I),x,!1),M>0){if(M&16)_e(N,H,Y,w,I);else if(M&2&&H.class!==Y.class&&r(N,"class",null,Y.class,I),M&4&&r(N,"style",H.style,Y.style,I),M&8){const me=p.dynamicProps;for(let Ee=0;Ee<me.length;Ee++){const Se=me[Ee],Ve=H[Se],Ke=Y[Se];(Ke!==Ve||Se==="value")&&r(N,Se,Ve,Ke,I,w)}}M&1&&f.children!==p.children&&u(N,p.children)}else!P&&T==null&&_e(N,H,Y,w,I);((Z=Y.onVnodeUpdated)||q)&&ct(()=>{Z&&zt(Z,w,p,f),q&&Kn(p,f,w,"updated")},E)},ne=(f,p,w,E,I,x,P)=>{for(let N=0;N<p.length;N++){const M=f[N],T=p[N],q=M.el||bi(M),H=q&&(M.type===ae||!ts(M,T)||M.shapeFlag&198)?h(q):w;_(M,T,H,null,E,I,x,P,!0)}},_e=(f,p,w,E,I)=>{if(p!==w){if(p!==Ae)for(const x in p)!pi(x)&&!(x in w)&&r(f,x,p[x],null,I,E);for(const x in w){if(pi(x))continue;const P=w[x],N=p[x];P!==N&&x!=="value"&&r(f,x,N,P,I,E)}"value"in w&&r(f,"value",p.value,w.value,I)}},U=(f,p,w,E,I,x,P,N,M)=>{const T=p.el=f?f.el:a(""),q=p.anchor=f?f.anchor:a("");let{patchFlag:H,dynamicChildren:Y,slotScopeIds:Z}=p;Z&&(N=N?N.concat(Z):Z),f==null?(s(T,w,E),s(q,w,E),L(p.children||[],w,q,I,x,P,N,M)):H>0&&H&64&&Y&&f.dynamicChildren&&f.dynamicChildren.length===Y.length?(ne(f.dynamicChildren,Y,w,I,x,P,N),(p.key!=null||I&&p===I.subTree)&&Qd(f,p,!0)):xe(f,p,w,q,I,x,P,N,M)},pe=(f,p,w,E,I,x,P,N,M)=>{p.slotScopeIds=N,f==null?p.shapeFlag&512?I.ctx.activate(p,w,E,P,M):Oe(p,w,E,I,x,P,M):at(f,p,M)},Oe=(f,p,w,E,I,x,P)=>{const N=f.component=E_(f,E,I);if(Oo(f)&&(N.ctx.renderer=ve),S_(N,!1,P),N.asyncDep){if(I&&I.registerDep(N,Ce,P,x),!f.el){const M=N.subTree=W(it);k(null,M,p,w),f.placeholder=M.el}}else Ce(N,f,p,w,I,x,P)},at=(f,p,w)=>{const E=p.component=f.component;if(s_(f,p,w))if(E.asyncDep&&!E.asyncResolved){p.el=f.el,p.placeholder=f.placeholder,he(E,p,w);return}else E.next=p,E.update();else p.el=f.el,p.placeholder=f.placeholder,E.vnode=p},Ce=(f,p,w,E,I,x,P)=>{const N=()=>{if(f.isMounted){let{next:H,bu:Y,u:Z,parent:me,vnode:Ee}=f;{const _t=Xd(f);if(_t){H&&(H.el=Ee.el,he(f,H,P)),_t.asyncDep.then(()=>{const Pt=()=>{f.job.flags&8||(I&&I.pendingBranch?ct(Pt,I):T())};Pt.flags=48,ct(Pt,I)});return}}let Se=H,Ve;Gn(f,!1),H?(H.el=Ee.el,he(f,H,P)):H=Ee,Y&&Ar(Y),(Ve=H.props&&H.props.onVnodeBeforeUpdate)&&zt(Ve,me,H,Ee),Gn(f,!0);const Ke=eu(f),gt=f.subTree;f.subTree=Ke,_(gt,Ke,h(gt.el||bi(gt)),Q(gt),f,I,x),H.el=Ke.el,Se===null&&i_(f,Ke.el),Z&&ct(Z,I),(Ve=H.props&&H.props.onVnodeUpdated)&&ct(()=>zt(Ve,me,H,Ee),I)}else{let H;const{el:Y,props:Z}=p,{bm:me,m:Ee,parent:Se,root:Ve,type:Ke}=f,gt=Ns(p);Gn(f,!1),me&&Ar(me),!gt&&(H=Z&&Z.onVnodeBeforeMount)&&zt(H,Se,p),Gn(f,!0);{Ve.ce&&Ve.ce._hasShadowRoot()&&Ve.ce._injectChildStyle(Ke,f.parent?f.parent.type:void 0);const _t=f.subTree=eu(f);_(null,_t,w,E,f,I,x),p.el=_t.el}if(Ee&&ct(Ee,I),!gt&&(H=Z&&Z.onVnodeMounted)){const _t=p;ct(()=>zt(H,Se,_t),I)}(p.shapeFlag&256||Se&&Ns(Se.vnode)&&Se.vnode.shapeFlag&256)&&f.a&&ct(f.a,I),f.isMounted=!0,p=w=E=null}};f.scope.on();const M=f.effect=new id(N);f.scope.off();const T=f.update=M.run.bind(M),q=f.job=M.runIfDirty.bind(M);q.i=f,q.id=f.uid,M.scheduler=()=>No(q),Gn(f,!0),T()},he=(f,p,w)=>{p.component=f;const E=f.vnode.props;f.vnode=p,f.next=null,o_(f,p.props,E,w),u_(f,p.children,w),en(),Ed(f),tn()},xe=(f,p,w,E,I,x,P,N,M=!1)=>{const T=f&&f.children,q=f?f.shapeFlag:0,H=p.children,{patchFlag:Y,shapeFlag:Z}=p;if(Y>0){if(Y&128){C(T,H,w,E,I,x,P,N,M);return}else if(Y&256){rn(T,H,w,E,I,x,P,N,M);return}}Z&8?(q&16&&oe(T,I,x),H!==T&&u(w,H)):q&16?Z&16?C(T,H,w,E,I,x,P,N,M):oe(T,I,x,!0):(q&8&&u(w,""),Z&16&&L(H,w,E,I,x,P,N,M))},rn=(f,p,w,E,I,x,P,N,M)=>{f=f||ss,p=p||ss;const T=f.length,q=p.length,H=Math.min(T,q);let Y;for(Y=0;Y<H;Y++){const Z=p[Y]=M?Yt(p[Y]):qt(p[Y]);_(f[Y],Z,w,null,I,x,P,N,M)}T>q?oe(f,I,x,!0,!1,H):L(p,w,E,I,x,P,N,M,H)},C=(f,p,w,E,I,x,P,N,M)=>{let T=0;const q=p.length;let H=f.length-1,Y=q-1;for(;T<=H&&T<=Y;){const Z=f[T],me=p[T]=M?Yt(p[T]):qt(p[T]);if(ts(Z,me))_(Z,me,w,null,I,x,P,N,M);else break;T++}for(;T<=H&&T<=Y;){const Z=f[H],me=p[Y]=M?Yt(p[Y]):qt(p[Y]);if(ts(Z,me))_(Z,me,w,null,I,x,P,N,M);else break;H--,Y--}if(T>H){if(T<=Y){const Z=Y+1,me=Z<q?p[Z].el:E;for(;T<=Y;)_(null,p[T]=M?Yt(p[T]):qt(p[T]),w,me,I,x,P,N,M),T++}}else if(T>Y)for(;T<=H;)z(f[T],I,x,!0),T++;else{const Z=T,me=T,Ee=new Map;for(T=me;T<=Y;T++){const wt=p[T]=M?Yt(p[T]):qt(p[T]);wt.key!=null&&Ee.set(wt.key,T)}let Se,Ve=0;const Ke=Y-me+1;let gt=!1,_t=0;const Pt=new Array(Ke);for(T=0;T<Ke;T++)Pt[T]=0;for(T=Z;T<=H;T++){const wt=f[T];if(Ve>=Ke){z(wt,I,x,!0);continue}let jt;if(wt.key!=null)jt=Ee.get(wt.key);else for(Se=me;Se<=Y;Se++)if(Pt[Se-me]===0&&ts(wt,p[Se])){jt=Se;break}jt===void 0?z(wt,I,x,!0):(Pt[jt-me]=T+1,jt>=_t?_t=jt:gt=!0,_(wt,p[jt],w,null,I,x,P,N,M),Ve++)}const mr=gt?p_(Pt):ss;for(Se=mr.length-1,T=Ke-1;T>=0;T--){const wt=me+T,jt=p[wt],Fc=p[wt+1],Uc=wt+1<q?Fc.el||bi(Fc):E;Pt[T]===0?_(null,jt,w,Uc,I,x,P,N,M):gt&&(Se<0||T!==mr[Se]?g(jt,w,Uc,2):Se--)}}},g=(f,p,w,E,I=null)=>{const{el:x,type:P,transition:N,children:M,shapeFlag:T}=f;if(T&6){g(f.component.subTree,p,w,E);return}if(T&128){f.suspense.move(p,w,E);return}if(T&64){P.move(f,p,w,ve);return}if(P===ae){s(x,p,w);for(let H=0;H<M.length;H++)g(M[H],p,w,E);s(f.anchor,p,w);return}if(P===wi){V(f,p,w);return}if(E!==2&&T&1&&N)if(E===0)N.persisted&&!x[Ct]?s(x,p,w):(N.beforeEnter(x),s(x,p,w),ct(()=>N.enter(x),I));else{const{leave:H,delayLeave:Y,afterLeave:Z}=N,me=()=>{f.ctx.isUnmounted?i(x):s(x,p,w)},Ee=()=>{const Se=x._isLeaving||!!x[Ct];x._isLeaving&&x[Ct](!0),N.persisted&&!Se?me():H(x,()=>{me(),Z&&Z()})};Y?Y(x,me,Ee):Ee()}else s(x,p,w)},z=(f,p,w,E=!1,I=!1)=>{const{type:x,props:P,ref:N,children:M,dynamicChildren:T,shapeFlag:q,patchFlag:H,dirs:Y,cacheIndex:Z,memo:me}=f;if((H===-2||T&&T.hasOnce)&&(I=!1),N!=null&&(en(),yi(N,null,w,f,!0),tn()),Z!=null&&(!f.ctx||f.ctx===p)&&(p.renderCache[Z]=void 0),q&256&&p.ctx.deactivate(f))return;const Ee=q&1&&Y,Se=!Ns(f);let Ve;if(Se&&(Ve=P&&P.onVnodeBeforeUnmount)&&zt(Ve,p,f),q&6)le(f.component,w,E);else{if(q&128){f.suspense.unmount(w,E);return}Ee&&Kn(f,null,p,"beforeUnmount"),q&64?f.type.remove(f,p,w,ve,E):T&&!T.hasOnce&&(x!==ae||H>0&&H&64)?oe(T,p,w,!1,!0):(x===ae&&H&384||!I&&q&16)&&oe(M,p,w),E&&te(f)}const Ke=me!=null&&Z==null;(Se&&(Ve=P&&P.onVnodeUnmounted)||Ee||Ke)&&ct(()=>{Ve&&zt(Ve,p,f),Ee&&Kn(f,null,p,"unmounted"),Ke&&(f.el=null)},w)},te=f=>{const{type:p,el:w,anchor:E,transition:I}=f,x=p===ae;if(x&&!I){re(w,E);return}if(p===wi){G(f),I&&!I.persisted&&I.afterLeave&&I.afterLeave();return}const P=x?Oi(f):f,N=()=>{x?h(w)&&re(w,E):i(w),I&&!I.persisted&&I.afterLeave&&I.afterLeave()};if(P&&P.shapeFlag&1&&I&&!I.persisted){const{leave:M,delayLeave:T}=I,q=P.el,H=()=>M(q,N);T?T(q,N,H):H()}else N()},re=(f,p)=>{let w;for(;f!==p;)w=d(f),i(f),f=w;i(p)},le=(f,p,w)=>{const{bum:E,scope:I,job:x,subTree:P,um:N,m:M,a:T}=f;su(M),su(T),E&&Ar(E),I.stop(),x?(x.flags|=8,z(P,f,p,w)):P&&(P.transition=f.vnode.transition,z(P,f,p,w)),N&&ct(N,p);const q=()=>{f.isUnmounted=!0};q.flags=16,ct(q,p)},oe=(f,p,w,E=!1,I=!1,x=0)=>{for(let P=x;P<f.length;P++)z(f[P],p,w,E,I)},Q=f=>{if(f.shapeFlag&6)return Q(f.component.subTree);if(f.shapeFlag&128)return f.suspense.next();const p=d(f.anchor||f.el),w=p&&p[Ig];return w?d(w):p},ce=(f,p,w)=>{const E=f&&p._vnode?void 0:f&&f.component?f.component.uid:C_();vg(()=>{f==null?p._vnode&&z(p._vnode,null,null,!0):_(p._vnode||null,f,p,null,null,null,w),p._vnode=f},E)},ve={p:_,um:z,m:g,r:te,mt:Oe,mc:L,pc:xe,pbc:ne,n:Q,o:t};return{render:ce,hydrate:void 0,createApp:Qg(ce)}}function fa({type:t,props:e},n){return n==="svg"&&t==="foreignObject"||n==="mathml"&&t==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:n}function Gn({effect:t,job:e},n){n?(t.flags|=32,e.flags|=4):(t.flags&=-33,e.flags&=-5)}function f_(t,e){return(!t||t&&!t.pendingBranch)&&e&&!e.persisted}function Qd(t,e,n=!1){const s=t.children,i=e.children;if(J(s)&&J(i))for(let r=0;r<s.length;r++){const o=s[r];let a=i[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[r]=Yt(i[r]),a.el=o.el),!n&&a.patchFlag!==-2&&Qd(o,a)),a.type===Fo&&(a.patchFlag===-1&&(a=i[r]=Yt(a)),a.el=o.el),a.type===wi&&(a=i[r]=Yt(a),a.el=o.el,a.anchor=o.anchor),a.type===it&&!a.el&&(a.el=o.el)}}function p_(t){const e=t.slice(),n=[0];let s,i,r,o,a;const l=t.length;for(s=0;s<l;s++){const c=t[s];if(c!==0){if(i=n[n.length-1],t[i]<c){e[s]=i,n.push(s);continue}for(r=0,o=n.length-1;r<o;)a=r+o>>1,t[n[a]]<c?r=a+1:o=a;c<t[n[r]]&&(r>0&&(e[s]=n[r-1]),n[r]=s)}}for(r=n.length,o=n[r-1];r-- >0;)n[r]=o,o=e[o];return n}function Xd(t){const e=t.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Xd(e)}function su(t){if(t)for(let e=0;e<t.length;e++)t[e].flags|=8}function bi(t){if(t.placeholder)return t.placeholder;const e=t.component;if(e)return bi(e.subTree);const n=t.suspense;return n&&n.activeBranch?bi(n.activeBranch):null}const Zd=t=>t.__isSuspense,m_=Symbol("_deferredEnter");function g_(t,e){e&&e.pendingBranch?J(t)?e.effects.push(...t):e.effects.push(t):yg(t)}const ae=Symbol.for("v-fgt"),Fo=Symbol.for("v-txt"),it=Symbol.for("v-cmt"),wi=Symbol.for("v-stc"),gn=[];let Et=null;function R(t=!1){gn.push(Et=t?null:[])}function Ul(){gn.pop(),Et=gn[gn.length-1]||null}let Li=1;function zr(t,e=!1){Li+=t,t<0&&Et&&e&&(Et.hasOnce=!0)}function ef(t){return t.dynamicChildren=Li>0?Et||ss:null,Ul(),Li>0&&Et&&Et.push(t),t}function O(t,e,n,s,i,r){return ef(m(t,e,n,s,i,r,!0))}function Fi(t,e,n,s,i){return ef(W(t,e,n,s,i,!0))}function $s(t){return t?t.__v_isVNode===!0:!1}function ts(t,e){return t.type===e.type&&t.key===e.key}const tf=({key:t})=>t??null,Pr=({ref:t,ref_key:e,ref_for:n})=>(typeof t=="number"&&(t=""+t),t!=null?Fe(t)||He(t)||ie(t)?{i:st,r:t,k:e,f:!!n}:t:null);function m(t,e=null,n=null,s=0,i=null,r=t===ae?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:t,props:e,key:e&&tf(e),ref:e&&Pr(e),scopeId:Td,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:s,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:st};return a?(Kr(l,n),r&128&&t.normalize(l)):n&&(l.shapeFlag|=Fe(n)?8:16),Li>0&&!o&&Et&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&Et.push(l),l}const W=__;function __(t,e=null,n=null,s=0,i=null,r=!1){if((!t||t===Dd)&&(t=it),$s(t)){const a=Un(t,e,!0);if(n&&Kr(a,n),Li>0&&!r&&Et){const l=a.shapeFlag&6?Et.indexOf(t):-1;l>-1?Et[l]=a:Et.push(a)}return a.patchFlag=-2,a}if(A_(t)&&(t=t.__vccOpts),e){e=y_(e);let{class:a,style:l}=e;a&&!Fe(a)&&(e.class=Ze(a)),Ie(l)&&(Ro(l)&&!J(l)&&(l=qe({},l)),e.style=Zi(l))}const o=Fe(t)?1:Zd(t)?128:Mo(t)?64:Ie(t)?4:ie(t)?2:0;return m(t,e,n,s,i,o,r,!0)}function y_(t){return t?Ro(t)?qe({},t):zd(t)?qe({},t[of]||t):t:null}function Un(t,e,n=!1,s=!1){const{props:i,ref:r,patchFlag:o,children:a,transition:l}=t,c=e?b_(i||{},e):i,u={__v_isVNode:!0,__v_skip:!0,type:t.type,props:c,key:c&&tf(c),ref:e&&e.ref?n&&r?J(r)?r.concat(Pr(e)):[r,Pr(e)]:Pr(e):r,scopeId:t.scopeId,slotScopeIds:t.slotScopeIds,children:a,target:t.target,targetStart:t.targetStart,targetAnchor:t.targetAnchor,staticCount:t.staticCount,shapeFlag:t.shapeFlag,patchFlag:e&&t.type!==ae?o===-1?16:o|16:o,dynamicProps:t.dynamicProps,dynamicChildren:t.dynamicChildren,appContext:t.appContext,dirs:t.dirs,transition:l,component:t.component,suspense:t.suspense,ssContent:t.ssContent&&Un(t.ssContent),ssFallback:t.ssFallback&&Un(t.ssFallback),placeholder:t.placeholder,el:t.el,anchor:t.anchor,ctx:t.ctx,ce:t.ce,cacheIndex:t.cacheIndex};return l&&s&&ls(u,l.clone(u)),u}function se(t=" ",e=0){return W(Fo,null,t,e)}function v_(t,e){const n=W(wi,null,t);return n.staticCount=e,n}function je(t="",e=!1){return e?(R(),Fi(it,null,t)):W(it,null,t)}function qt(t){return t==null||typeof t=="boolean"?W(it):J(t)?W(ae,null,t.slice()):$s(t)?Yt(t):W(Fo,null,String(t))}function Yt(t){return t.el===null&&t.patchFlag!==-1||t.memo?t:Un(t)}function Kr(t,e){let n=0;const{shapeFlag:s}=t;if(e==null)e=null;else if(J(e))n=16;else if(typeof e=="object")if(s&65){const i=e.default;i&&(i._c&&(i._d=!1),Kr(t,i()),i._c&&(i._d=!0));return}else{n=32;const i=e._;!i&&!zd(e)?e._ctx=st:i===3&&st&&(st.slots._===1?e._=1:(e._=2,t.patchFlag|=1024))}else if(ie(e)){if(s&65){Kr(t,{default:e});return}e={default:e,_ctx:st},n=32}else e=String(e),s&64?(n=16,e=[se(e)]):n=8;t.children=e,t.shapeFlag|=n}function b_(...t){const e={};for(let n=0;n<t.length;n++){const s=t[n];for(const i in s)if(i==="class")e.class!==s.class&&(e.class=Ze([e.class,s.class]));else if(i==="style")e.style=Zi([e.style,s.style]);else if(wo(i)){const r=e[i],o=s[i];o&&r!==o&&!(J(r)&&r.includes(o))?e[i]=r?[].concat(r,o):o:o==null&&r==null&&!Co(i)&&(e[i]=o)}else i!==""&&(e[i]=s[i])}return e}function zt(t,e,n,s=null){Rt(t,e,7,[n,s])}const w_=$d();let nf=0;function C_(){return nf}function E_(t,e,n){const s=t.type,i=(e?e.appContext:t.appContext)||w_,r={uid:nf++,vnode:t,type:s,parent:e,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Tl(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(i.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Gd(s,i),emitsOptions:Bd(s,i),emit:null,emitted:null,propsDefaults:Ae,inheritAttrs:s.inheritAttrs,ctx:Ae,data:Ae,props:Ae,attrs:Ae,slots:Ae,refs:Ae,setupState:Ae,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=e?e.root:r,r.emit=Zg.bind(null,r),t.ce&&t.ce(r),r}let rt=null;const $l=()=>rt||st;let Gr,Ui;{const t=To(),e=(n,s)=>{let i;return(i=t[n])||(i=t[n]=[]),i.push(s),r=>{i.length>1?i.forEach(o=>o(r)):i[0](r)}};Gr=e("__VUE_INSTANCE_SETTERS__",n=>rt=n),Ui=e("__VUE_SSR_SETTERS__",n=>$i=n)}const tr=t=>{const e=rt;return Gr(t),t.scope.on(),()=>{t.scope.off(),Gr(e)}},iu=()=>{rt&&rt.scope.off(),Gr(null)};function sf(t){return t.vnode.shapeFlag&4}let $i=!1;function S_(t,e=!1,n=!1){e&&Ui(e);const{props:s,children:i}=t.vnode,r=sf(t);r_(t,s,r,e),c_(t,i,n||e);const o=r?I_(t,e):void 0;return e&&Ui(!1),o}function I_(t,e){const n=t.type;t.accessCache=Object.create(null),t.proxy=new Proxy(t.ctx,jg);const{setup:s}=n;if(s){en();const i=t.setupContext=s.length>1?x_(t):null,r=tr(t),o=er(s,t,0,[t.props,i]),a=Yh(o);if(tn(),r(),(a||t.sp)&&!Ns(t)&&Md(t),a){if(o.then(iu,iu),e)return o.then(l=>{Ui(!0);try{ru(t,l,e)}finally{Ui(!1)}}).catch(l=>{Po(l,t,0,void 0,!0),t.ssrRender=(c,u)=>u("<!---->")});t.asyncDep=o}else ru(t,o)}else rf(t)}function ru(t,e,n){ie(e)?t.type.__ssrInlineRender?t.ssrRender=e:t.render=e:Ie(e)&&(t.setupState=vd(e)),rf(t)}function rf(t,e,n){const s=t.type;t.render||(t.render=s.render||Xt);{const i=tr(t);en();try{zg(t)}finally{tn(),i()}}}const of=Symbol(),T_={get(t,e){return tt(t,"get",""),e===of?t:t[e]}};function x_(t){const e=n=>{t.exposed=n||{}};return{attrs:new Proxy(t.attrs,T_),slots:t.slots,emit:t.emit,expose:e}}function Uo(t){return t.exposed?t.exposeProxy||(t.exposeProxy=new Proxy(vd(Ol(t.exposed)),{get(e,n){if(n in e)return e[n];if(n in vi)return vi[n](t)},has(e,n){return n in e||n in vi}})):t.proxy}function k_(t,e=!0){return ie(t)?t.displayName||t.name:t.name||e&&t.__name}function A_(t){return ie(t)&&"__vccOpts"in t}const De=(t,e)=>fg(t,e,$i);function R_(t,e,n){try{zr(-1);const s=arguments.length;return s===2?Ie(e)&&!J(e)?$s(e)?W(t,null,[e]):W(t,e):W(t,null,e):(s>3?n=Array.prototype.slice.call(arguments,2):s===3&&$s(n)&&(n=[n]),W(t,e,n))}finally{zr(1)}}const P_="3.5.48";/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Ka;const ou=typeof window<"u"&&window.trustedTypes;if(ou)try{Ka=ou.createPolicy("vue",{createHTML:t=>t})}catch{}const af=Ka?t=>Ka.createHTML(t):t=>t,N_="http://www.w3.org/2000/svg",M_="http://www.w3.org/1998/Math/MathML",cn=typeof document<"u"?document:null,au=cn&&cn.createElement("template"),O_={insert:(t,e,n)=>{e.insertBefore(t,n||null)},remove:t=>{const e=t.parentNode;e&&e.removeChild(t)},createElement:(t,e,n,s)=>{const i=e==="svg"?cn.createElementNS(N_,t):e==="mathml"?cn.createElementNS(M_,t):n?cn.createElement(t,{is:n}):cn.createElement(t);return t==="select"&&s&&s.multiple!=null&&i.setAttribute("multiple",s.multiple),i},createText:t=>cn.createTextNode(t),createComment:t=>cn.createComment(t),setText:(t,e)=>{t.nodeValue=e},setElementText:(t,e)=>{t.textContent=e},parentNode:t=>t.parentNode,nextSibling:t=>t.nextSibling,querySelector:t=>cn.querySelector(t),setScopeId(t,e){t.setAttribute(e,"")},insertStaticContent(t,e,n,s,i,r){const o=n?n.previousSibling:e.lastChild;if(i&&(i===r||i.nextSibling))for(;e.insertBefore(i.cloneNode(!0),n),!(i===r||!(i=i.nextSibling)););else{au.innerHTML=af(s==="svg"?`<svg>${t}</svg>`:s==="mathml"?`<math>${t}</math>`:t);const a=au.content;if(s==="svg"||s==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,n)}return[o?o.nextSibling:e.firstChild,n?n.previousSibling:e.lastChild]}},wn="transition",oi="animation",Bi=Symbol("_vtc"),lf={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},D_=qe({},Ad,lf),L_=t=>(t.displayName="Transition",t.props=D_,t),Ci=L_((t,{slots:e})=>R_(kg,F_(t),e)),qn=(t,e=[])=>{J(t)?t.forEach(n=>n(...e)):t&&t(...e)},lu=t=>t?J(t)?t.some(e=>e.length>1):t.length>1:!1;function F_(t){const e={};for(const U in t)U in lf||(e[U]=t[U]);if(t.css===!1)return e;const{name:n="v",type:s,duration:i,enterFromClass:r=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:a=`${n}-enter-to`,appearFromClass:l=r,appearActiveClass:c=o,appearToClass:u=a,leaveFromClass:h=`${n}-leave-from`,leaveActiveClass:d=`${n}-leave-active`,leaveToClass:v=`${n}-leave-to`}=t,y=U_(i),_=y&&y[0],b=y&&y[1],{onBeforeEnter:k,onEnter:B,onEnterCancelled:V,onLeave:G,onLeaveCancelled:A,onBeforeAppear:F=k,onAppear:K=B,onAppearCancelled:L=V}=e,j=(U,pe,Oe,at)=>{U._enterResolve=void 0,U._enterCancelled=at,Yn(U,pe?u:a),Yn(U,pe?c:o),Oe&&Oe()},ne=(U,pe)=>{U._leaveResolve=void 0,U._isLeaving=!1,Yn(U,h),Yn(U,v),Yn(U,d),pe&&pe()},_e=U=>(pe,Oe)=>{const at=U?K:B,Ce=()=>{pe._enterResolve===Ce&&j(pe,U,Oe)};pe._enterResolve=Ce,qn(at,[pe,Ce]),cu(()=>{Yn(pe,U?l:r),pe._enterResolve===Ce&&(an(pe,U?u:a),lu(at)||uu(pe,s,_,Ce))})};return qe(e,{onBeforeEnter(U){qn(k,[U]),an(U,r),an(U,o)},onBeforeAppear(U){qn(F,[U]),an(U,l),an(U,c)},onEnter:_e(!1),onAppear:_e(!0),onLeave(U,pe){U._isLeaving=!0;const Oe=()=>{U._leaveResolve===Oe&&ne(U,pe)};U._leaveResolve=Oe,an(U,h),U._enterCancelled?(an(U,d),fu(U)):(fu(U),an(U,d)),cu(()=>{U._leaveResolve===Oe&&(Yn(U,h),an(U,v),lu(G)||uu(U,s,b,Oe))}),qn(G,[U,Oe])},onEnterCancelled(U){j(U,!1,void 0,!0),qn(V,[U])},onAppearCancelled(U){j(U,!0,void 0,!0),qn(L,[U])},onLeaveCancelled(U){ne(U),qn(A,[U])}})}function U_(t){if(t==null)return null;if(Ie(t))return[pa(t.enter),pa(t.leave)];{const e=pa(t);return[e,e]}}function pa(t){return Nm(t)}function an(t,e){e.split(/\s+/).forEach(n=>n&&t.classList.add(n)),(t[Bi]||(t[Bi]=new Set)).add(e)}function Yn(t,e){e.split(/\s+/).forEach(s=>s&&t.classList.remove(s));const n=t[Bi];n&&(n.delete(e),n.size||(t[Bi]=void 0))}function cu(t){requestAnimationFrame(()=>{requestAnimationFrame(t)})}let $_=0;function uu(t,e,n,s){const i=t._endId=++$_,r=()=>{i===t._endId&&s()};if(n!=null)return setTimeout(r,n);const{type:o,timeout:a,propCount:l}=B_(t,e);if(!o)return s();const c=o+"end";let u=0;const h=()=>{t.removeEventListener(c,d),r()},d=v=>{v.target===t&&++u>=l&&h()};setTimeout(()=>{u<l&&h()},a+1),t.addEventListener(c,d)}function B_(t,e){const n=window.getComputedStyle(t),s=y=>(n[y]||"").split(", "),i=s(`${wn}Delay`),r=s(`${wn}Duration`),o=hu(i,r),a=s(`${oi}Delay`),l=s(`${oi}Duration`),c=hu(a,l);let u=null,h=0,d=0;e===wn?o>0&&(u=wn,h=o,d=r.length):e===oi?c>0&&(u=oi,h=c,d=l.length):(h=Math.max(o,c),u=h>0?o>c?wn:oi:null,d=u?u===wn?r.length:l.length:0);const v=u===wn&&/\b(?:transform|all)(?:,|$)/.test(s(`${wn}Property`).toString());return{type:u,timeout:h,propCount:d,hasTransform:v}}function hu(t,e){for(;t.length<e.length;)t=t.concat(t);return Math.max(...e.map((n,s)=>du(n)+du(t[s])))}function du(t){return t==="auto"?0:Number(t.slice(0,-1).replace(",","."))*1e3}function fu(t){return(t?t.ownerDocument:document).body.offsetHeight}function W_(t,e,n){const s=t[Bi];s&&(e=(e?[e,...s]:[...s]).join(" ")),e==null?t.removeAttribute("class"):n?t.setAttribute("class",e):t.className=e}const pu=Symbol("_vod"),H_=Symbol("_vsh"),V_=Symbol(""),j_=/(?:^|;)\s*display\s*:/;function z_(t,e,n){const s=t.style,i=Fe(n);let r=!1;if(n&&!i){if(e)if(Fe(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();n[a]==null&&fi(s,a,"")}else for(const o in e)n[o]==null&&fi(s,o,"");for(const o in n){o==="display"&&(r=!0);const a=n[o];a!=null?G_(t,o,!Fe(e)&&e?e[o]:void 0,a)||fi(s,o,a):fi(s,o,"")}}else if(i){if(e!==n){const o=s[V_];o&&(n+=";"+o),s.cssText=n,r=j_.test(n)}}else e&&t.removeAttribute("style");pu in t&&((!i||e!==n)&&(t[pu]=r?s.display:""),t[H_]&&(s.display="none"))}const vr=/\s*!important$/;function fi(t,e,n){if(J(n))n.forEach(s=>fi(t,e,s));else if(n==null&&(n=""),e.startsWith("--"))vr.test(n)?t.setProperty(e,n.replace(vr,""),"important"):t.setProperty(e,n);else{const s=K_(t,e);vr.test(n)?t.setProperty(jn(s),n.replace(vr,""),"important"):t[s]=n}}const mu=["Webkit","Moz","ms"],ma={};function K_(t,e){const n=ma[e];if(n)return n;let s=ft(e);if(s!=="filter"&&s in t)return ma[e]=s;s=Io(s);for(let i=0;i<mu.length;i++){const r=mu[i]+s;if(r in t)return ma[e]=r}return e}function G_(t,e,n,s){return t.tagName==="TEXTAREA"&&(e==="width"||e==="height")&&Fe(s)&&n===s}const gu="http://www.w3.org/1999/xlink";function _u(t,e,n,s,i,r=Um(e)){s&&e.startsWith("xlink:")?n==null?t.removeAttributeNS(gu,e.slice(6,e.length)):t.setAttributeNS(gu,e,n):n==null||r&&!Zh(n)?t.removeAttribute(e):t.setAttribute(e,r?"":St(n)?String(n):n)}function yu(t,e,n,s,i){if(e==="innerHTML"||e==="textContent"){n!=null&&(t[e]=e==="innerHTML"?af(n):n);return}const r=t.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?t.getAttribute("value")||"":t.value,l=n==null?t.type==="checkbox"?"on":"":String(n);(a!==l||!("_value"in t))&&(t.value=l),n==null&&t.removeAttribute(e),t._value=n;return}let o=!1;if(n===""||n==null){const a=typeof t[e];a==="boolean"?n=Zh(n):n==null&&a==="string"?(n="",o=!0):a==="number"&&(n=0,o=!0)}try{t[e]=n}catch{}o&&t.removeAttribute(i||e)}function Rs(t,e,n,s){t.addEventListener(e,n,s)}function q_(t,e,n,s){t.removeEventListener(e,n,s)}const vu=Symbol("_vei");function Y_(t,e,n,s,i=null){const r=t[vu]||(t[vu]={}),o=r[e];if(s&&o)o.value=s;else{const[a,l]=X_(e);if(s){const c=r[e]=ty(s,i);Rs(t,a,c,l)}else o&&(q_(t,a,o,l),r[e]=void 0)}}const J_=/(Once|Passive|Capture)$/,Q_=/^on:?(?:Once|Passive|Capture)$/;function X_(t){let e,n;for(;(n=t.match(J_))&&!Q_.test(t);)e||(e={}),t=t.slice(0,t.length-n[1].length),e[n[1].toLowerCase()]=!0;return[t[2]===":"?t.slice(3):jn(t.slice(2)),e]}let ga=0;const Z_=Promise.resolve(),ey=()=>ga||(Z_.then(()=>ga=0),ga=Date.now());function ty(t,e){const n=s=>{if(!s._vts)s._vts=Date.now();else if(s._vts<=n.attached)return;const i=n.value;if(J(i)){const r=s.stopImmediatePropagation;s.stopImmediatePropagation=()=>{r.call(s),s._stopped=!0};const o=i.slice(),a=[s];for(let l=0;l<o.length&&!s._stopped;l++){const c=o[l];c&&Rt(c,e,5,a)}}else Rt(i,e,5,[s])};return n.value=t,n.attached=ey(),n}const bu=t=>t.charCodeAt(0)===111&&t.charCodeAt(1)===110&&t.charCodeAt(2)>96&&t.charCodeAt(2)<123,ny=(t,e,n,s,i,r)=>{const o=i==="svg";e==="class"?W_(t,s,o):e==="style"?z_(t,n,s):wo(e)?Co(e)||Y_(t,e,n,s,r):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):sy(t,e,s,o))?(yu(t,e,s),!t.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&_u(t,e,s,o,r,e!=="value")):t._isVueCE&&(iy(t,e)||t._def.__asyncLoader&&(/[A-Z]/.test(e)||!Fe(s)))?yu(t,ft(e),s,r,e):(e==="true-value"?t._trueValue=s:e==="false-value"&&(t._falseValue=s),_u(t,e,s,o))};function sy(t,e,n,s){if(s)return!!(e==="innerHTML"||e==="textContent"||e in t&&bu(e)&&ie(n));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&t.tagName==="IFRAME"||e==="form"||e==="list"&&t.tagName==="INPUT"||e==="type"&&t.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const i=t.tagName;if(i==="IMG"||i==="VIDEO"||i==="CANVAS"||i==="SOURCE")return!1}return bu(e)&&Fe(n)?!1:e in t}function iy(t,e){const n=t._def.props;if(!n)return!1;const s=ft(e);return Array.isArray(n)?n.some(i=>ft(i)===s):Object.keys(n).some(i=>ft(i)===s)}const wu=t=>{const e=t.props["onUpdate:modelValue"]||!1;return J(e)?n=>Ar(e,n):e};function ry(t){t.target.composing=!0}function Cu(t){const e=t.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const br=Symbol("_assign"),wr=Symbol("_initialValue");function _a(t,e,n){return e&&(t=t.trim()),n&&(t=Il(t)),t}const Ga={created(t,{modifiers:{lazy:e,trim:n,number:s}},i){t.parentNode&&(t.type==="text"?t[wr]=t.defaultValue.replace(/[\r\n]/g,""):t.type==="textarea"&&(t[wr]=t.defaultValue.replace(/\r\n?/g,`
`))),t[br]=wu(i);const r=s||i.props&&i.props.type==="number";Rs(t,e?"change":"input",o=>{o.target.composing||t[br](_a(t.value,n,r))}),(n||r)&&Rs(t,"change",()=>{t.value=_a(t.value,n,r)}),e||(Rs(t,"compositionstart",ry),Rs(t,"compositionend",Cu),Rs(t,"change",Cu))},mounted(t,{value:e,modifiers:{trim:n,number:s}}){const i=e??"",r=t[wr];delete t[wr],r!==void 0&&(t.type==="text"||t.type==="textarea")&&t.value!==r?t[br](_a(t.value,n,s)):t.value=i},beforeUpdate(t,{value:e,oldValue:n,modifiers:{lazy:s,trim:i,number:r}},o){if(t[br]=wu(o),t.composing)return;const a=(r||t.type==="number")&&!/^0\d/.test(t.value)?Il(t.value):t.value,l=e??"";if(a===l)return;const c=t.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===t&&t.type!=="range"&&(s&&e===n||i&&t.value.trim()===l)||(t.value=l)}},oy={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},qa=(t,e)=>{const n=t._withKeys||(t._withKeys={}),s=e.join("."),i=n[s];if(i)return i;const r=e.some(o=>o==="left"||o==="right");return n[s]=o=>{if(!("key"in o))return r?t(o):void 0;const a=jn(o.key);if(e.some(l=>l===a||oy[l]===a))return t(o)}},ay=qe({patchProp:ny},O_);let Eu;function ly(){return Eu||(Eu=h_(ay))}const cy=(...t)=>{const e=ly().createApp(...t),{mount:n}=e;return e.mount=s=>{const i=hy(s);if(!i)return;const r=e._component;!ie(r)&&!r.render&&!r.template&&(r.template=i.innerHTML),i.nodeType===1&&(i.textContent="");const o=n(i,!1,uy(i));return i instanceof Element&&(i.removeAttribute("v-cloak"),i.setAttribute("data-v-app","")),o},e};function uy(t){if(t instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&t instanceof MathMLElement)return"mathml"}function hy(t){return Fe(t)?document.querySelector(t):t}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let cf;const $o=t=>cf=t,uf=Symbol();function Ya(t){return t&&typeof t=="object"&&Object.prototype.toString.call(t)==="[object Object]"&&typeof t.toJSON!="function"}var Ei;(function(t){t.direct="direct",t.patchObject="patch object",t.patchFunction="patch function"})(Ei||(Ei={}));function dy(){const t=nd(!0),e=t.run(()=>Ni({}));let n=[],s=[];const i=Ol({install(r){$o(i),i._a=r,r.provide(uf,i),r.config.globalProperties.$pinia=i,s.forEach(o=>n.push(o)),s=[]},use(r){return this._a?n.push(r):s.push(r),this},_p:n,_a:null,_e:t,_s:new Map,state:e});return i}const hf=()=>{};function Su(t,e,n,s=hf){t.push(e);const i=()=>{const r=t.indexOf(e);r>-1&&(t.splice(r,1),s())};return!n&&xl()&&sd(i),i}function Is(t,...e){t.slice().forEach(n=>{n(...e)})}const fy=t=>t(),Iu=Symbol(),ya=Symbol();function Ja(t,e){t instanceof Map&&e instanceof Map?e.forEach((n,s)=>t.set(s,n)):t instanceof Set&&e instanceof Set&&e.forEach(t.add,t);for(const n in e){if(!e.hasOwnProperty(n))continue;const s=e[n],i=t[n];Ya(i)&&Ya(s)&&t.hasOwnProperty(n)&&!He(s)&&!$t(s)?t[n]=Ja(i,s):t[n]=s}return t}const py=Symbol();function my(t){return!Ya(t)||!t.hasOwnProperty(py)}const{assign:Sn}=Object;function gy(t){return!!(He(t)&&t.effect)}function _y(t,e,n,s){const{state:i,actions:r,getters:o}=e,a=n.state.value[t];let l;function c(){a||(n.state.value[t]=i?i():{});const u=cg(n.state.value[t]);return Sn(u,r,Object.keys(o||{}).reduce((h,d)=>(h[d]=Ol(De(()=>{$o(n);const v=n._s.get(t);return o[d].call(v,v)})),h),{}))}return l=df(t,c,e,n,s,!0),l}function df(t,e,n={},s,i,r){let o;const a=Sn({actions:{}},n),l={deep:!0};let c,u,h=[],d=[],v;const y=s.state.value[t];!r&&!y&&(s.state.value[t]={});let _;function b(L){let j;c=u=!1,typeof L=="function"?(L(s.state.value[t]),j={type:Ei.patchFunction,storeId:t,events:v}):(Ja(s.state.value[t],L),j={type:Ei.patchObject,payload:L,storeId:t,events:v});const ne=_=Symbol();wd().then(()=>{_===ne&&(c=!0)}),u=!0,Is(h,j,s.state.value[t])}const k=r?function(){const{state:j}=n,ne=j?j():{};this.$patch(_e=>{Sn(_e,ne)})}:hf;function B(){o.stop(),h=[],d=[],s._s.delete(t)}const V=(L,j="")=>{if(Iu in L)return L[ya]=j,L;const ne=function(){$o(s);const _e=Array.from(arguments),U=[],pe=[];function Oe(he){U.push(he)}function at(he){pe.push(he)}Is(d,{args:_e,name:ne[ya],store:A,after:Oe,onError:at});let Ce;try{Ce=L.apply(this&&this.$id===t?this:A,_e)}catch(he){throw Is(pe,he),he}return Ce instanceof Promise?Ce.then(he=>(Is(U,he),he)).catch(he=>(Is(pe,he),Promise.reject(he))):(Is(U,Ce),Ce)};return ne[Iu]=!0,ne[ya]=j,ne},G={_p:s,$id:t,$onAction:Su.bind(null,d),$patch:b,$reset:k,$subscribe(L,j={}){const ne=Su(h,L,j.detached,()=>_e()),_e=o.run(()=>Rr(()=>s.state.value[t],U=>{(j.flush==="sync"?u:c)&&L({storeId:t,type:Ei.direct,events:v},U)},Sn({},l,j)));return ne},$dispose:B},A=Ao(G);s._s.set(t,A);const K=(s._a&&s._a.runWithContext||fy)(()=>s._e.run(()=>(o=nd()).run(()=>e({action:V}))));for(const L in K){const j=K[L];if(He(j)&&!gy(j)||$t(j))r||(y&&my(j)&&(He(j)?j.value=y[L]:Ja(j,y[L])),s.state.value[t][L]=j);else if(typeof j=="function"){const ne=V(j,L);K[L]=ne,a.actions[L]=j}}return Sn(A,K),Sn(ge(A),K),Object.defineProperty(A,"$state",{get:()=>s.state.value[t],set:L=>{b(j=>{Sn(j,L)})}}),s._p.forEach(L=>{Sn(A,o.run(()=>L({store:A,app:s._a,pinia:s,options:a})))}),y&&r&&n.hydrate&&n.hydrate(A.$state,y),c=!0,u=!0,A}/*! #__NO_SIDE_EFFECTS__ */function yy(t,e,n){let s,i;const r=typeof e=="function";s=t,i=r?n:e;function o(a,l){const c=wg();return a=a||(c?_i(uf,null):null),a&&$o(a),a=cf,a._s.has(s)||(r?df(s,e,i,a):_y(s,i,a)),a._s.get(s)}return o.$id=s,o}const Tu=[{n:"Chiranjeevi",f:["Khaidi","Gharana Mogudu","Indra","Khaidi No. 150"]},{n:"Pawan Kalyan",f:["Tholi Prema","Kushi","Gabbar Singh","Attarintiki Daredi"]},{n:"Nagarjuna",f:["Shiva","Ninne Pelladata","Annamayya","Manmadhudu"]},{n:"Venkatesh",f:["Bobbili Raja","Kshana Kshanam","Malliswari","F2"]},{n:"Balakrishna",f:["Samarasimha Reddy","Narasimha Naidu","Legend","Akhanda"]},{n:"Mahesh Babu",f:["Okkadu","Pokiri","Dookudu","Srimanthudu"]},{n:"Jr NTR",f:["Student No.1","Simhadri","Temper","RRR"]},{n:"Ram Charan",f:["Magadheera","Rangasthalam","RRR","Game Changer"]},{n:"Allu Arjun",f:["Arya","Desamuduru","Ala Vaikunthapurramuloo","Pushpa"]},{n:"Prabhas",f:["Varsham","Mirchi","Baahubali","Salaar"]},{n:"Nani",f:["Eega","Bhale Bhale Magadivoy","Jersey","Dasara"]},{n:"Vijay Deverakonda",f:["Pelli Choopulu","Arjun Reddy","Geetha Govindam","Dear Comrade"]},{n:"Rana Daggubati",f:["Leader","Baahubali","Nene Raju Nene Mantri"]},{n:"Ravi Teja",f:["Idiot","Vikramarkudu","Kick","Krack"]},{n:"Naga Chaitanya",f:["Ye Maaya Chesave","Manam","Majili","Love Story"]},{n:"Nithiin",f:["Jayam","Ishq","A Aa","Bheeshma"]},{n:"Akhil Akkineni",f:["Akhil","Hello","Mr. Majnu","Agent"]},{n:"Varun Tej",f:["Mukunda","Fidaa","Gaddalakonda Ganesh"]},{n:"Sharwanand",f:["Run Raja Run","Shatamanam Bhavati","Mahanubhavudu"]},{n:"Adivi Sesh",f:["Kshanam","Goodachari","Evaru","Major"]},{n:"Nikhil Siddharth",f:["Happy Days","Swamy Ra Ra","Karthikeya"]},{n:"Siddhu Jonnalagadda",f:["Krishna and His Leela","DJ Tillu","Tillu Square"]},{n:"Naveen Polishetty",f:["Agent Sai Srinivasa Athreya","Jathi Ratnalu","Miss Shetty Mr Polishetty"]},{n:"Teja Sajja",f:["Zombie Reddy","HanuMan"]},{n:"Vishwak Sen",f:["Falaknuma Das","HIT","Das Ka Dhamki"]},{n:"NTR",f:["Pathala Bhairavi","Mayabazar","Daana Veera Soora Karna"]},{n:"ANR",f:["Devadasu","Missamma","Prema Nagar"]},{n:"Krishna",f:["Gudachari 116","Alluri Seetharama Raju","Mosagallaku Mosagadu"]},{n:"Savitri",f:["Devadasu","Missamma","Mayabazar","Gundamma Katha"]},{n:"Sridevi",f:["Vetagadu","Jagadeka Veerudu Athiloka Sundari","Kshana Kshanam"]},{n:"Samantha",f:["Ye Maaya Chesave","Eega","Rangasthalam","Oh Baby"]},{n:"Anushka Shetty",f:["Arundhati","Mirchi","Rudhramadevi","Baahubali"]},{n:"Rashmika Mandanna",f:["Chalo","Geetha Govindam","Dear Comrade","Pushpa"]},{n:"Pooja Hegde",f:["Oka Laila Kosam","Duvvada Jagannadham","Ala Vaikunthapurramuloo"]},{n:"Kajal Aggarwal",f:["Magadheera","Darling","Mr. Perfect","Businessman"]},{n:"Tamannaah",f:["Happy Days","100% Love","Racha","Baahubali"]},{n:"Sai Pallavi",f:["Fidaa","Love Story","Shyam Singha Roy","Virata Parvam"]},{n:"Keerthy Suresh",f:["Nenu Sailaja","Mahanati","Sarkaru Vaari Paata","Dasara"]},{n:"Nithya Menen",f:["Ala Modalaindi","Gunde Jaari Gallanthayyinde","Ninnu Kori"]},{n:"Sreeleela",f:["Pelli SandaD","Dhamaka","Bhagavanth Kesari"]},{n:"Mrunal Thakur",f:["Sita Ramam","Hi Nanna","The Family Star"]},{n:"Trisha",f:["Varsham","Athadu","Nuvvostanante Nenoddantana"]},{n:"Ileana",f:["Devadasu","Pokiri","Jalsa","Julayi"]},{n:"Ramya Krishnan",f:["Alluda Majaka","Narasimha Naidu","Baahubali"]},{n:"Brahmanandam",f:["Athadu","Dookudu","Adhurs","Race Gurram"]}],xu=[{n:"Sai Dharam Tej",f:["Supreme","Chitralahari","Republic"]},{n:"Gopichand",f:["Yagnam","Lakshyam","Gautham Nanda"]},{n:"Nandamuri Kalyan Ram",f:["Athanokkade","Pataas","Bimbisara"]},{n:"Allari Naresh",f:["Allari","Gamyam","Sudigadu","Naandhi"]},{n:"Sundeep Kishan",f:["Routine Love Story","Venkatadri Express","Michael"]},{n:"Raj Tarun",f:["Uyyala Jampala","Cinema Choopista Mava","Kumari 21F"]},{n:"Naga Shaurya",f:["Oohalu Gusagusalade","Chalo"]},{n:"Bellamkonda Sreenivas",f:["Alludu Seenu","Jaya Janaki Nayaka","Rakshasudu"]},{n:"Panja Vaisshnav Tej",f:["Uppena","Kondapolam"]},{n:"Kiran Abbavaram",f:["SR Kalyanamandapam","Dilruba"]},{n:"Satyadev",f:["Bluff Master","Krishna and His Leela","Godse"]},{n:"Sumanth",f:["Satyam","Godavari","Malli Raava"]},{n:"Siddharth",f:["Nuvvostanante Nenoddantana","Bommarillu","Oye"]},{n:"Tarun",f:["Nuvve Kavali","Nuvvu Leka Nenu Lenu"]},{n:"Uday Kiran",f:["Chitram","Nuvvu Nenu","Manasantha Nuvve"]},{n:"Manchu Vishnu",f:["Dhee","Denikaina Ready"]},{n:"Manchu Manoj",f:["Bindaas","Prasthanam"]},{n:"Aadi Saikumar",f:["Prema Kavali","Lovely","Rough"]},{n:"Nivetha Thomas",f:["Gentleman","Ninnu Kori","Jai Lava Kusa","Brochevarevarura"]},{n:"Krithi Shetty",f:["Uppena","Shyam Singha Roy","Bangarraju"]},{n:"Shriya Saran",f:["Nuvvu Nenu","Santosham","Chatrapathi"]},{n:"Genelia",f:["Sye","Bommarillu","Happy"]},{n:"Anjali",f:["Seethamma Vakitlo Sirimalle Chettu","Geethanjali","Vakeel Saab"]},{n:"Raashii Khanna",f:["Bengal Tiger","Supreme","Tholi Prema"]},{n:"Lavanya Tripathi",f:["Andala Rakshasi","Bhale Bhale Magadivoy","Mister"]},{n:"Anupama Parameswaran",f:["A Aa","Rakshasudu","Karthikeya 2"]},{n:"Faria Abdullah",f:["Jathi Ratnalu","Like Share & Subscribe"]},{n:"Hansika",f:["Desamuduru","Kantri","Maska"]},{n:"Payal Rajput",f:["RX 100","Venky Mama","Disco Raja"]},{n:"Nabha Natesh",f:["Nannu Dochukunduvate","iSmart Shankar","Disco Raja"]},{n:"Pragya Jaiswal",f:["Kanche","Akhanda"]},{n:"Eesha Rebba",f:["Bhale Manchi Roju","Ami Thumi","Awe"]},{n:"Ruhani Sharma",f:["Chi La Sow","HIT","Dirty Hari"]},{n:"Meenakshi Chaudhary",f:["Khiladi","HIT 2","Lucky Baskhar"]},{n:"Charmme Kaur",f:["Anukokunda Oka Roju","Mantra"]},{n:"Vijayashanti",f:["Pratighatana","Karthavyam","Osey Ramulamma"]},{n:"Jayaprada",f:["Siri Siri Muvva","Adavi Ramudu","Sagara Sangamam"]},{n:"Jayasudha",f:["Idi Katha Kaadu","Meghasandesam"]},{n:"Soundarya",f:["Ammoru","Annamayya","Raja"]},{n:"SV Ranga Rao",f:["Pathala Bhairavi","Mayabazar","Nartanasala"]},{n:"Krishnam Raju",f:["Bobbili Brahmanna","Tandra Paparayudu"]},{n:"Mohan Babu",f:["Assembly Rowdy","Pedarayudu","Rayalaseema Ramanna Chowdary"]},{n:"Rajendra Prasad",f:["Ladies Tailor","Mayalodu","Aa Naluguru"]},{n:"Jagapathi Babu",f:["Peddarikam","Legend","Srimanthudu"]},{n:"Prakash Raj",f:["Antahpuram","Okkadu","Bommarillu","Attarintiki Daredi"]},{n:"Kota Srinivasa Rao",f:["Gaayam","Money","Aa Naluguru"]},{n:"Jaya Prakash Reddy",f:["Samarasimha Reddy","Narasimha Naidu"]},{n:"Sonu Sood",f:["Arundhati","Dookudu","Julayi"]},{n:"Sunil",f:["Arya","Maryada Ramanna","Poola Rangadu"]},{n:"Vennela Kishore",f:["Vennela","Bhale Bhale Magadivoy","F2"]},{n:"Priyadarshi",f:["Pelli Choopulu","Mallesham","Jathi Ratnalu","Balagam"]},{n:"Rahul Ramakrishna",f:["Arjun Reddy","Jathi Ratnalu"]},{n:"Rao Ramesh",f:["Seethamma Vakitlo Sirimalle Chettu","Rangasthalam","Jersey"]},{n:"Satya",f:["DJ Tillu","Tillu Square"]},{n:"Anasuya",f:["Rangasthalam","Pushpa"]}],yt={stars:{id:"stars",name:"Star Power",blurb:"The names everyone at the table already knows. Start here.",cards:Tu},deep:{id:"deep",name:"Deep Cuts",blurb:"Character actors, comedians, veterans and the newer faces. For the film buffs.",cards:xu},all:{id:"all",name:"Full House",blurb:"Every actor in both decks, shuffled together.",cards:[...Tu,...xu]}};yt.stars,yt.deep,yt.all;const Qt={BASE:15,FLOOR:3,QUESTION:1,WRONG:2,FILM:3};function Bl(t,e=Math.random){const n=[...t];for(let s=n.length-1;s>0;s--){const i=Math.floor(e()*(s+1));[n[s],n[i]]=[n[i],n[s]]}return n}function ff({questions:t=0,wrongGuesses:e=0,filmsShown:n=0}={}){const s=t*Qt.QUESTION+e*Qt.WRONG+n*Qt.FILM;return Math.max(Qt.FLOOR,Qt.BASE-s)}function vy({solved:t,questions:e=0,wrongGuesses:n=0,filmsShown:s=0}={}){return t?ff({questions:e,wrongGuesses:n,filmsShown:s}):0}const by=["ask","guess","film"],pf=["yes","no"];function mf(){return{turns:0,questions:0,wrongGuesses:0,filmsShown:0,solved:!1,score:0}}function hs(t={},e){return{...mf(),...t[e]??{}}}function wy(t,e){const n=hs(t,e);return ff({questions:n.questions,wrongGuesses:n.wrongGuesses,filmsShown:n.filmsShown})}function Cy(t,e={},n={}){return t.map((s,i)=>{var r;return{uid:s,seat:i,name:((r=n[s])==null?void 0:r.name)??"",...hs(e,s)}}).filter(s=>s.solved).sort((s,i)=>i.score-s.score||s.turns-i.turns||s.seat-i.seat).map((s,i)=>({...s,place:i+1}))}class Re extends Error{constructor(e,n){super(n),this.code=e}}function Ey(t,e){var i,r,o,a;if(!t||t.status!=="playing")throw new Re("not-playing","The game is not running.");if((i=t.turn)!=null&&i.pending&&e.type!=="ask")throw new Re("awaiting-answer","Wait for your question to be answered.");const s=(t.order??[])[((r=t.turn)==null?void 0:r.seat)??-1];if(!s)throw new Re("no-turn","Nobody is on turn.");if(e.by!==s)throw new Re("not-your-turn","It is not your turn.");if(!by.includes(e.type))throw new Re("bad-action","Unknown action.");if(e.type==="ask"){if(!String(e.question??"").trim())throw new Re("empty-question","Type the question you asked.");if(!pf.includes(e.answer))throw new Re("bad-answer","The answer must be yes or no.")}if(e.type==="film"){const l=(o=t.secrets)==null?void 0:o[s],c=hs(t.progress,s).filmsShown;if(!l||c>=(((a=l.films)==null?void 0:a.length)??0))throw new Re("no-films","No films left to reveal.")}}function is(t,e,n){var d,v;Ey(t,e);const{nextSeat:s,isGameOver:i}=n,r=t.order??[],o=t.turn.seat,a=r[o],l=hs(t.progress,a);l.turns+=1;const c={seat:o,uid:a,name:((v=(d=t.players)==null?void 0:d[a])==null?void 0:v.name)??"",type:e.type,at:e.at??0};if(e.type==="ask"&&(l.questions+=1,c.question=String(e.question).trim().slice(0,140),c.answer=e.answer),e.type==="film"){const y=t.secrets[a].films[l.filmsShown];l.filmsShown+=1,c.film=y}e.type==="guess"&&(c.guess=String(e.guess??"").trim().slice(0,60),c.correct=!!e.correct,e.correct?(l.solved=!0,l.score=vy({solved:!0,questions:l.questions,wrongGuesses:l.wrongGuesses,filmsShown:l.filmsShown}),c.actor=t.secrets[a].actor):l.wrongGuesses+=1);const u={...t.progress,[a]:l},h=i(r,u);return{...t,progress:u,history:[...t.history??[],c],status:h?"done":"playing",turn:{seat:h?o:s(r,u,o)??o,pending:null}}}function gf(t,e,n){const{shuffle:s}=n,i=t.order??[];if(i.length<3)throw new Re("too-few","You need at least 3 players.");if(i.length>((e==null?void 0:e.length)??0))throw new Re("deck-too-small","Deck too small.");const r=s(e).slice(0,i.length),o={},a={};return i.forEach((l,c)=>{o[l]={actor:r[c].n,films:[...r[c].f]},a[l]=mf()}),{...t,status:"playing",secrets:o,progress:a,history:[],turn:{seat:0,pending:null}}}function Qa(t,{by:e,question:n,answererUid:s,at:i=0}){var a,l;if(!t||t.status!=="playing")throw new Re("not-playing","The game is not running.");const r=(t.order??[])[((a=t.turn)==null?void 0:a.seat)??-1];if(!r||e!==r)throw new Re("not-your-turn","It is not your turn.");if((l=t.turn)!=null&&l.pending)throw new Re("already-asking","You already have a question out.");const o=String(n??"").trim();if(!o)throw new Re("empty-question","Type the question you asked.");if(!s||s===e)throw new Re("bad-answerer","Someone else must answer.");return{...t,turn:{...t.turn,pending:{question:o.slice(0,140),askerUid:e,answererUid:s,at:i}}}}function Xa(t,{by:e,answer:n,at:s=0},i){var a;const r=(a=t==null?void 0:t.turn)==null?void 0:a.pending;if(!r)throw new Re("nothing-pending","There is no question waiting.");if(e!==r.answererUid)throw new Re("not-answerer","Someone else is answering.");if(!pf.includes(n))throw new Re("bad-answer","The answer must be yes or no.");const o={...t,turn:{...t.turn,pending:null}};return is(o,{by:r.askerUid,type:"ask",question:r.question,answer:n,at:s},i)}function _f(t,{by:e}){var s;const n=(s=t==null?void 0:t.turn)==null?void 0:s.pending;if(!n)throw new Re("nothing-pending","There is no question waiting.");if(e!==n.answererUid)throw new Re("not-answerer","Someone else is answering.");return{...t,turn:{...t.turn,pending:null}}}const Za="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Wl=6,Cr=3,Sy=8;function yf(t=Math.random){let e="";for(let n=0;n<Wl;n++)e+=Za[Math.floor(t()*Za.length)];return e}function Iy(t){return typeof t!="string"||t.length!==Wl?!1:[...t].every(e=>Za.includes(e))}function Ty(t){return String(t??"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,Wl)}function el(t={}){return Object.entries(t).map(([e,n])=>({uid:e,joinedAt:(n==null?void 0:n.joinedAt)??0})).sort((e,n)=>e.joinedAt-n.joinedAt||(e.uid<n.uid?-1:1)).map(e=>e.uid)}function vf(t){return t<=3?2:3}function bf(t,e={},n=-1){var i;const s=t.length;for(let r=1;r<=s;r++){const o=(n+r+s)%s;if(!((i=e[t[o]])!=null&&i.solved))return o}return null}function qr(t,e){return t.length<2?null:(e+1)%t.length}function wf(t,e={}){return t.filter(s=>{var i;return(i=e[s])==null?void 0:i.solved}).length>=vf(t.length)?!0:t.every(s=>{var i;return(i=e[s])==null?void 0:i.solved})}const ku=["Rahul","Priya","Arun","Sneha","Kiran","Divya","Teja"],Jn={nextSeat:bf,isGameOver:wf,shuffle:Bl},Au=[{build:(t,e)=>{const n=e[Math.floor(Math.random()*e.length)],s=n.f[Math.floor(Math.random()*n.f.length)];return{question:`Was I in ${s}?`,truth:t.f.includes(s)}}},{build:t=>({question:"Do I have more than two films listed?",truth:t.f.length>2})},{build:t=>({question:"Does my name start with a letter before M?",truth:t.n[0].toUpperCase()<"M"})},{build:t=>({question:"Am I one of the big household names?",truth:yt.stars.cards.some(e=>e.n===t.n)})},{build:t=>({question:"Is my name one word?",truth:!t.n.includes(" ")})}];function xy({myName:t="You",botCount:e=5,packs:n=["stars","deep"],speed:s=1700}={}){const i=new Set;let r=null,o=null,a=!1;const l="u0",c=()=>{const A=n.flatMap(F=>{var K;return((K=yt[F])==null?void 0:K.cards)??[]});return A.length?A:yt.all.cards},u=()=>{const A=d();i.forEach(F=>F(A))};function h(A){r=A,u(),B()}function d(){if(!r)return null;const A=r.status==="done",F={};for(const[K,L]of Object.entries(r.secrets??{}))(K!==l||A)&&(F[K]=L);return{...r,secrets:F}}function v(){const A={[l]:{name:t,joinedAt:Date.now()}};r={code:yf(),status:"lobby",hostId:l,players:A,order:[l],progress:{},secrets:{},history:[],turn:{seat:0,pending:null}},u();for(let F=0;F<e;F++)setTimeout(()=>{if(a||!r||r.status!=="lobby")return;const K=`b${F}`,L={...r.players,[K]:{name:ku[F%ku.length],joinedAt:Date.now()+F}};h({...r,players:L,order:el(L)})},600+F*750);return r.code}function y(){h(gf(r,c(),Jn))}const _=()=>{var A;return(A=r==null?void 0:r.order)==null?void 0:A[r.turn.seat]},b=()=>{var A;return(A=r==null?void 0:r.order)==null?void 0:A[qr(r.order,r.turn.seat)]},k={me:l,get code(){return(r==null?void 0:r.code)??""},subscribe(A){return i.add(A),A(d()),()=>i.delete(A)},create:v,join(){throw new Error("Demo mode runs on this device only — drop ?demo=1 to join a real room.")},start:y,ask(A){h(Qa(r,{by:l,question:A,answererUid:b(),at:Date.now()}))},answer(A){h(Xa(r,{by:l,answer:A,at:Date.now()},Jn))},skipAnswer(){h(_f(r,{by:l}))},guess(A){const F=String(A).trim().toLowerCase()===r.secrets[l].actor.toLowerCase();h(is(r,{by:l,type:"guess",guess:A,correct:F,at:Date.now()},Jn))},showFilm(){h(is(r,{by:l,type:"film",at:Date.now()},Jn))},leave(){},destroy(){a=!0,clearTimeout(o),i.clear()}};function B(){if(clearTimeout(o),a||!r||r.status!=="playing")return;const A=r.turn.pending;if(A&&A.answererUid!==l){o=setTimeout(()=>V(A),s*.7);return}if(A)return;const F=_();!F||F===l||(o=setTimeout(G,s))}function V(A){var K;if(a||((K=r==null?void 0:r.turn)==null?void 0:K.pending)!==A)return;const F=typeof A.truth=="boolean"?A.truth:Math.random()<.45;h(Xa(r,{by:A.answererUid,answer:F?"yes":"no",at:Date.now()},Jn))}function G(){if(a||(r==null?void 0:r.status)!=="playing")return;const A=_();if(!A||A===l)return;const F=r.secrets[A],K=hs(r.progress,A),L=c(),j=Math.min(.55,.05+K.turns*.12);if(K.turns>=2&&Math.random()<j){const Oe=Math.random()<.65,at=L[Math.floor(Math.random()*L.length)].n;h(is(r,{by:A,type:"guess",guess:Oe?F.actor:at,correct:Oe,at:Date.now()},Jn));return}if(K.filmsShown<F.films.length&&Math.random()<.18){h(is(r,{by:A,type:"film",at:Date.now()},Jn));return}const ne=Au[Math.floor(Math.random()*Au.length)],{question:_e,truth:U}=ne.build({n:F.actor,f:F.films},L),pe=Qa(r,{by:A,question:_e,answererUid:r.order[qr(r.order,r.turn.seat)],at:Date.now()});pe.turn.pending.truth=U,h(pe)}return k}const ky=()=>{};var Ru={};/**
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
 */const Cf={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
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
 */const D=function(t,e){if(!t)throw Js(e)},Js=function(t){return new Error("Firebase Database ("+Cf.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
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
 */const Ef=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&s+1<t.length&&(t.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++s)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Ay=function(t){const e=[];let n=0,s=0;for(;n<t.length;){const i=t[n++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){const r=t[n++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){const r=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(r&63)<<12|(o&63)<<6|a&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{const r=t[n++],o=t[n++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|o&63)}}return e.join("")},Hl={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<t.length;i+=3){const r=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,c=l?t[i+2]:0,u=r>>2,h=(r&3)<<4|a>>4;let d=(a&15)<<2|c>>6,v=c&63;l||(v=64,o||(d=64)),s.push(n[u],n[h],n[d],n[v])}return s.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Ef(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Ay(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<t.length;){const r=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const c=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,r==null||a==null||c==null||h==null)throw new Ry;const d=r<<2|a>>4;if(s.push(d),c!==64){const v=a<<4&240|c>>2;if(s.push(v),h!==64){const y=c<<6&192|h;s.push(y)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Ry extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Sf=function(t){const e=Ef(t);return Hl.encodeByteArray(e,!0)},Yr=function(t){return Sf(t).replace(/\./g,"")},Jr=function(t){try{return Hl.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Py(t){return If(void 0,t)}function If(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!Ny(n)||(t[n]=If(t[n],e[n]));return t}function Ny(t){return t!=="__proto__"}/**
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
 */function My(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Oy=()=>My().__FIREBASE_DEFAULTS__,Dy=()=>{if(typeof process>"u"||typeof Ru>"u")return;const t=Ru.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Ly=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Fy=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Pu=new Set;function va(t){Pu.has(t)||(Pu.add(t),console.warn(`[@firebase/util] ${t}`))}function Uy(t){if(typeof t!="string")return!1;const e=Fy.exec(t);if(!e)return!1;const n=Number(e[1]);return n>=1&&n<=65535}function $y(t){var n;if(!t||typeof t!="object"||Array.isArray(t))return;const e=t;if("forceEnvironment"in e&&(va("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const s=typeof location<"u"&&location?location.hostname:(n=document.location)==null?void 0:n.hostname;if(!s||!Ly.test(s))va(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${s||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const i of Object.keys(e.emulatorHosts)){const r=e.emulatorHosts[i];Uy(r)||(va(`Ignoring \`emulatorHosts.${i}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(r)}' is not a loopback host, so '${i}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[i])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const By=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Jr(t[1]);return e?$y(JSON.parse(e)):void 0},Vl=()=>{try{return ky()||Oy()||Dy()||By()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},Tf=t=>{var e,n;return(n=(e=Vl())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},Wy=t=>{const e=Tf(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const s=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),s]:[e.substring(0,n),s]},xf=()=>{var t;return(t=Vl())==null?void 0:t.config},kf=t=>{var e;return(e=Vl())==null?void 0:e[`_${t}`]};/**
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
 */function Hy(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},s=e||"demo-project",i=t.iat||0,r=t.sub||t.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}},...t};return[Yr(JSON.stringify(n)),Yr(JSON.stringify(o)),""].join(".")}/**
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
 */function mt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function jl(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(mt())}function Vy(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function jy(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Af(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function zy(){const t=mt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Ky(){return Cf.NODE_ADMIN===!0}function Gy(){try{return typeof indexedDB=="object"}catch{return!1}}function qy(){return new Promise((t,e)=>{try{let n=!0;const s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(s),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var r;e(((r=i.error)==null?void 0:r.message)||"")}}catch(n){e(n)}})}/**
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
 */const Yy="FirebaseError";class bn extends Error{constructor(e,n,s){super(n),this.code=e,this.customData=s,this.name=Yy,Object.setPrototypeOf(this,bn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,nr.prototype.create)}}class nr{constructor(e,n,s){this.service=e,this.serviceName=n,this.errors=s}create(e,...n){const s=n[0]||{},i=`${this.service}/${e}`,r=this.errors[e],o=r?Jy(r,s):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new bn(i,a,s)}}function Jy(t,e){try{let n=0,s="";for(;n<t.length;){const i=t.indexOf("{$",n);if(i===-1){s+=t.substring(n);break}const r=t.indexOf("}",i+2);if(r===-1){s+=t.substring(n);break}const o=t.substring(i+2,r),a=e[o];s+=t.substring(n,i)+(a!=null?String(a):`<${o}?>`),n=r+1}return s}catch{return t}}/**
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
 */function Wi(t){return JSON.parse(t)}function Ye(t){return JSON.stringify(t)}/**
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
 */const Rf=function(t){let e={},n={},s={},i="";try{const r=t.split(".");e=Wi(Jr(r[0])||""),n=Wi(Jr(r[1])||""),i=r[2],s=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:s,signature:i}},Qy=function(t){const e=Rf(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},Xy=function(t){const e=Rf(t).claims;return typeof e=="object"&&e.admin===!0};/**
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
 */function Vt(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function ds(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function Qr(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Xr(t,e,n){const s={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(s[i]=e.call(n,t[i],i,t));return s}function fs(t,e){if(t===e)return!0;const n=Object.keys(t),s=Object.keys(e);for(const i of n){if(!s.includes(i))return!1;const r=t[i],o=e[i];if(Nu(r)&&Nu(o)){if(!fs(r,o))return!1}else if(r!==o)return!1}for(const i of s)if(!n.includes(i))return!1;return!0}function Nu(t){return t!==null&&typeof t=="object"}/**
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
 */function Qs(t){const e=[];for(const[n,s]of Object.entries(t))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}/**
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
 */class Zy{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const s=this.W_;if(typeof e=="string")for(let h=0;h<16;h++)s[h]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let h=0;h<16;h++)s[h]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let h=16;h<80;h++){const d=s[h-3]^s[h-8]^s[h-14]^s[h-16];s[h]=(d<<1|d>>>31)&4294967295}let i=this.chain_[0],r=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,u;for(let h=0;h<80;h++){h<40?h<20?(c=a^r&(o^a),u=1518500249):(c=r^o^a,u=1859775393):h<60?(c=r&o|a&(r|o),u=2400959708):(c=r^o^a,u=3395469782);const d=(i<<5|i>>>27)+c+l+u+s[h]&4294967295;l=a,a=o,o=(r<<30|r>>>2)&4294967295,r=i,i=d}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+r&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const s=n-this.blockSize;let i=0;const r=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=s;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(r[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}else for(;i<n;)if(r[o]=e[i],++o,++i,o===this.blockSize){this.compress_(r),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let s=0;for(let i=0;i<5;i++)for(let r=24;r>=0;r-=8)e[s]=this.chain_[i]>>r&255,++s;return e}}function ev(t,e){const n=new tv(t,e);return n.subscribe.bind(n)}class tv{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,s){let i;if(e===void 0&&n===void 0&&s===void 0)throw new Error("Missing Observer.");nv(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:s},i.next===void 0&&(i.next=ba),i.error===void 0&&(i.error=ba),i.complete===void 0&&(i.complete=ba);const r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function nv(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function ba(){}function Bs(t,e){return`${t} failed: ${e} argument `}/**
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
 */const sv=function(t){const e=[];let n=0;for(let s=0;s<t.length;s++){let i=t.charCodeAt(s);if(i>=55296&&i<=56319){const r=i-55296;s++,D(s<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(s)-56320;i=65536+(r<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},Bo=function(t){let e=0;for(let n=0;n<t.length;n++){const s=t.charCodeAt(n);s<128?e++:s<2048?e+=2:s>=55296&&s<=56319?(e+=4,n++):e+=3}return e};/**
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
 */function ot(t){return t&&t._delegate?t._delegate:t}/**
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
 */function sr(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Pf(t){return(await fetch(t,{credentials:"include"})).ok}class ps{constructor(e,n,s){this.name=e,this.instanceFactory=n,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Zn="[DEFAULT]";/**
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
 */class iv{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const s=new Ot;if(this.instancesDeferred.set(n,s),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(ov(e))try{this.getOrInitializeService({instanceIdentifier:Zn})}catch{}for(const[n,s]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=Zn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Zn){return this.instances.has(e)}getOptions(e=Zn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:s,options:n});for(const[r,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(r);s===a&&o.resolve(i)}return i}onInit(e,n){const s=this.normalizeInstanceIdentifier(n),i=this.onInitCallbacks.get(s)??new Set;i.add(e),this.onInitCallbacks.set(s,i);const r=this.instances.get(s);return r&&e(r,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const s=this.onInitCallbacks.get(n);if(s)for(const i of s)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:rv(e),options:n}),this.instances.set(e,s),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Zn){return this.component?this.component.multipleInstances?e:Zn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function rv(t){return t===Zn?void 0:t}function ov(t){return t.instantiationMode==="EAGER"}/**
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
 */class av{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new iv(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Mu;(function(t){t.LAZY="LAZY",t.EAGER="EAGER",t.EXPLICIT="EXPLICIT"})(Mu||(Mu={}));var Ou;(function(t){t.PUBLIC="PUBLIC",t.PRIVATE="PRIVATE",t.VERSION="VERSION"})(Ou||(Ou={}));/**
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
 */var ke;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(ke||(ke={}));const lv={debug:ke.DEBUG,verbose:ke.VERBOSE,info:ke.INFO,warn:ke.WARN,error:ke.ERROR,silent:ke.SILENT},cv=ke.INFO,uv={[ke.DEBUG]:"log",[ke.VERBOSE]:"log",[ke.INFO]:"info",[ke.WARN]:"warn",[ke.ERROR]:"error"},hv=(t,e,...n)=>{if(e<t.logLevel)return;const s=new Date().toISOString(),i=uv[e];if(i)console[i](`[${s}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class zl{constructor(e){this.name=e,this._logLevel=cv,this._logHandler=hv,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ke))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?lv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ke.DEBUG,...e),this._logHandler(this,ke.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ke.VERBOSE,...e),this._logHandler(this,ke.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ke.INFO,...e),this._logHandler(this,ke.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ke.WARN,...e),this._logHandler(this,ke.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ke.ERROR,...e),this._logHandler(this,ke.ERROR,...e)}}const dv=(t,e)=>e.some(n=>t instanceof n);let Du,Lu;function fv(){return Du||(Du=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function pv(){return Lu||(Lu=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Nf=new WeakMap,tl=new WeakMap,Mf=new WeakMap,wa=new WeakMap,Kl=new WeakMap;function mv(t){const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("success",r),t.removeEventListener("error",o)},r=()=>{n(Nn(t.result)),i()},o=()=>{s(t.error),i()};t.addEventListener("success",r),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&Nf.set(n,t)}).catch(()=>{}),Kl.set(e,t),e}function gv(t){if(tl.has(t))return;const e=new Promise((n,s)=>{const i=()=>{t.removeEventListener("complete",r),t.removeEventListener("error",o),t.removeEventListener("abort",o)},r=()=>{n(),i()},o=()=>{s(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",r),t.addEventListener("error",o),t.addEventListener("abort",o)});tl.set(t,e)}let nl={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return tl.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Mf.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Nn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function _v(t){nl=t(nl)}function yv(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const s=t.call(Ca(this),e,...n);return Mf.set(s,e.sort?e.sort():[e]),Nn(s)}:pv().includes(t)?function(...e){return t.apply(Ca(this),e),Nn(Nf.get(this))}:function(...e){return Nn(t.apply(Ca(this),e))}}function vv(t){return typeof t=="function"?yv(t):(t instanceof IDBTransaction&&gv(t),dv(t,fv())?new Proxy(t,nl):t)}function Nn(t){if(t instanceof IDBRequest)return mv(t);if(wa.has(t))return wa.get(t);const e=vv(t);return e!==t&&(wa.set(t,e),Kl.set(e,t)),e}const Ca=t=>Kl.get(t);function bv(t,e,{blocked:n,upgrade:s,blocking:i,terminated:r}={}){const o=indexedDB.open(t,e),a=Nn(o);return s&&o.addEventListener("upgradeneeded",l=>{s(Nn(o.result),l.oldVersion,l.newVersion,Nn(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",c=>i(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const wv=["get","getKey","getAll","getAllKeys","count"],Cv=["put","add","delete","clear"],Ea=new Map;function Fu(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Ea.get(e))return Ea.get(e);const n=e.replace(/FromIndex$/,""),s=e!==n,i=Cv.includes(n);if(!(n in(s?IDBIndex:IDBObjectStore).prototype)||!(i||wv.includes(n)))return;const r=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let c=l.store;return s&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),i&&l.done]))[0]};return Ea.set(e,r),r}_v(t=>({...t,get:(e,n,s)=>Fu(e,n)||t.get(e,n,s),has:(e,n)=>!!Fu(e,n)||t.has(e,n)}));/**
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
 */class Ev{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Sv(n)){const s=n.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(n=>n).join(" ")}}function Sv(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const sl="@firebase/app",Uu="0.16.8";/**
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
 */const nn=new zl("@firebase/app"),Iv="@firebase/app-compat",Tv="@firebase/analytics-compat",xv="@firebase/analytics",kv="@firebase/app-check-compat",Av="@firebase/app-check",Rv="@firebase/auth",Pv="@firebase/auth-compat",Nv="@firebase/crashlytics",Mv="@firebase/database",Ov="@firebase/data-connect",Dv="@firebase/database-compat",Lv="@firebase/functions",Fv="@firebase/functions-compat",Uv="@firebase/installations",$v="@firebase/installations-compat",Bv="@firebase/messaging",Wv="@firebase/messaging-compat",Hv="@firebase/performance",Vv="@firebase/performance-compat",jv="@firebase/remote-config",zv="@firebase/remote-config-compat",Kv="@firebase/storage",Gv="@firebase/storage-compat",qv="@firebase/firestore",Yv="@firebase/ai",Jv="@firebase/firestore-compat",Qv="firebase",Xv="13.5.0";/**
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
 */const il="[DEFAULT]",Zv={[sl]:"fire-core",[Iv]:"fire-core-compat",[xv]:"fire-analytics",[Tv]:"fire-analytics-compat",[Av]:"fire-app-check",[kv]:"fire-app-check-compat",[Rv]:"fire-auth",[Pv]:"fire-auth-compat",[Nv]:"fire-cls",[Mv]:"fire-rtdb",[Ov]:"fire-data-connect",[Dv]:"fire-rtdb-compat",[Lv]:"fire-fn",[Fv]:"fire-fn-compat",[Uv]:"fire-iid",[$v]:"fire-iid-compat",[Bv]:"fire-fcm",[Wv]:"fire-fcm-compat",[Hv]:"fire-perf",[Vv]:"fire-perf-compat",[jv]:"fire-rc",[zv]:"fire-rc-compat",[Kv]:"fire-gcs",[Gv]:"fire-gcs-compat",[qv]:"fire-fst",[Jv]:"fire-fst-compat",[Yv]:"fire-vertex","fire-js":"fire-js",[Qv]:"fire-js-all"};/**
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
 */const Hi=new Map,eb=new Map,rl=new Map;function $u(t,e){try{t.container.addComponent(e)}catch(n){nn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ws(t){const e=t.name;if(rl.has(e))return nn.debug(`There were multiple attempts to register component ${e}.`),!1;rl.set(e,t);for(const n of Hi.values())$u(n,t);for(const n of eb.values())$u(n,t);return!0}function Gl(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Dt(t){return t==null?!1:t.settings!==void 0}/**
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
 */const tb={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},dn=new nr("app","Firebase",tb);/**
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
 */class nb{constructor(e,n,s){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new ps("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw dn.create("app-deleted",{appName:this._name})}}/**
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
 */const Xs=Xv;function Of(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const s={name:il,automaticDataCollectionEnabled:!0,...e},i=s.name;if(typeof i!="string"||!i)throw dn.create("bad-app-name",{appName:String(i)});if(n||(n=xf()),!n)throw dn.create("no-options");const r=Hi.get(i);if(r)if(fs(n,r.options)){if(fs(s,r.config))return r;throw dn.create("duplicate-app",{appName:i,mismatchedParam:"config",oldValue:JSON.stringify(r.config),newValue:JSON.stringify(s)})}else throw dn.create("duplicate-app",{appName:i,mismatchedParam:"options",oldValue:JSON.stringify(r.options),newValue:JSON.stringify(n)});const o=new av(i);for(const l of rl.values())o.addComponent(l);const a=new nb(n,s,o);return Hi.set(i,a),a}function Df(t=il){const e=Hi.get(t);if(!e&&t===il&&xf())return Of();if(!e)throw dn.create("no-app",{appName:t});return e}function sb(){return Array.from(Hi.values())}function Mn(t,e,n){let s=Zv[t]??t;n&&(s+=`-${n}`);const i=s.match(/\s|\//),r=e.match(/\s|\//);if(i||r){const o=[`Unable to register library "${s}" with version "${e}":`];i&&o.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&r&&o.push("and"),r&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),nn.warn(o.join(" "));return}Ws(new ps(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const ib="firebase-heartbeat-database",rb=1,Vi="firebase-heartbeat-store";let Sa=null;function Lf(){return Sa||(Sa=bv(ib,rb,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Vi)}catch(n){console.warn(n)}}}}).catch(t=>{throw dn.create("idb-open",{originalErrorMessage:t.message})})),Sa}async function ob(t){try{const n=(await Lf()).transaction(Vi),s=await n.objectStore(Vi).get(Ff(t));return await n.done,s}catch(e){if(e instanceof bn)nn.warn(e.message);else{const n=dn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});nn.warn(n.message)}}}async function Bu(t,e){try{const s=(await Lf()).transaction(Vi,"readwrite");await s.objectStore(Vi).put(e,Ff(t)),await s.done}catch(n){if(n instanceof bn)nn.warn(n.message);else{const s=dn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});nn.warn(s.message)}}}function Ff(t){return`${t.name}!${t.options.appId}`}/**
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
 */const ab=1024,lb=30;class cb{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new hb(n),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Wu();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(o=>o.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>lb){const o=db(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){nn.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Wu(),{heartbeatsToSend:s,unsentEntries:i}=ub(this._heartbeatsCache.heartbeats),r=Yr(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(n){return nn.warn(n),""}}}function Wu(){return new Date().toISOString().substring(0,10)}function ub(t,e=ab){const n=[];let s=t.slice();for(const i of t){const r=n.find(o=>o.agent===i.agent);if(r){if(r.dates.push(i.date),Hu(n)>e){r.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Hu(n)>e){n.pop();break}s=s.slice(1)}return{heartbeatsToSend:n,unsentEntries:s}}class hb{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Gy()?qy().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await ob(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Bu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const s=await this.read();return Bu(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Hu(t){return Yr(JSON.stringify({version:2,heartbeats:t})).length}function db(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let s=1;s<t.length;s++)t[s].date<n&&(n=t[s].date,e=s);return e}/**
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
 */function fb(t){Ws(new ps("platform-logger",e=>new Ev(e),"PRIVATE")),Ws(new ps("heartbeat",e=>new cb(e),"PRIVATE")),Mn(sl,Uu,t),Mn(sl,Uu,"esm2020"),Mn("fire-js","")}/**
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
 */const ol="firebase-js-sdk-policy",pb=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let Er,Uf=!1;function $f(t){if(!pb.some(n=>t.startsWith(n)&&(t.length===n.length||t.charAt(n.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${t}`);return t}function mb(){if(Er===void 0){Er=null;const t=typeof window<"u"?window.trustedTypes:void 0;if(t!=null&&t.createPolicy)try{Er=t.createPolicy(ol,{createScriptURL:$f})}catch{Uf=!0}}return Er}function gb(t,e){$f(e);const n=mb();if(n){t.src=n.createScriptURL(e);return}try{t.src=e}catch(s){throw Uf&&nn.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${ol}" Trusted Types policy. To fix this, add "${ol}" to the trusted-types directive of the page's Content-Security-Policy.`),s}}/**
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
 */fb("");var _b="firebase",yb="13.5.1";/**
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
 */Mn(_b,yb,"app");function Bf(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const vb=Bf,Wf=new nr("auth","Firebase",Bf());/**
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
 */const Zr=new zl("@firebase/auth");function Si(t,...e){Zr.logLevel<=ke.WARN&&Zr.warn(`Auth (${Xs}): ${t}`,...e)}function Nr(t,...e){Zr.logLevel<=ke.ERROR&&Zr.error(`Auth (${Xs}): ${t}`,...e)}/**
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
 */function zn(t,...e){throw ql(t,...e)}function Bt(t,...e){return ql(t,...e)}function eo(t,e,n){const s={...vb(),[e]:n};return new nr("auth","Firebase",s).create(e,{appName:t.name})}function On(t){return eo(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ql(t,...e){if(typeof t!="string"){const n=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=t.name),t._errorFactory.create(n,...s)}return Wf.create(t,...e)}function ee(t,e,...n){if(!t)throw ql(e,...n)}function fn(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Nr(e),new Error(e)}function ms(t,e){t||fn(e)}/**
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
 */function al(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function bb(){return Vu()==="http:"||Vu()==="https:"}function Vu(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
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
 */function wb(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(bb()||jy()||"connection"in navigator)?navigator.onLine:!0}function Cb(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class ir{constructor(e,n){this.shortDelay=e,this.longDelay=n,ms(n>e,"Short delay should be less than long delay!"),this.isMobile=jl()||Af()}get(){return wb()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Yl(t,e){ms(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class Hf{static initialize(e,n,s){this.fetchImpl=e,n&&(this.headersImpl=n),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;fn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;fn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;fn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const Eb={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const Sb=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],Ib=new ir(3e4,6e4),Vf=new WeakMap;function Tb(t){return t instanceof bn?Vf.get(t):void 0}function Wo(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Zs(t,e,n,s,i={}){return jf(t,i,async()=>{let r={},o={};s&&(e==="GET"?o=s:r={body:JSON.stringify(s)});const a=Qs({...o,key:t.config.apiKey}).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const c={method:e,headers:l,...r};return Vy()||(c.referrerPolicy="strict-origin-when-cross-origin"),t.emulatorConfig&&sr(t.emulatorConfig.host)&&(c.credentials="include"),Hf.fetch()(await Kf(t,t.config.apiHost,n,a),c)})}async function jf(t,e,n){t._canInitEmulator=!1;const s={...Eb,...e};try{const i=new xb(t),r=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await r.json();if("needConfirmation"in o)throw Sr(t,"account-exists-with-different-credential",o);if(r.ok&&!("errorMessage"in o))return o;{const a=r.ok?o.errorMessage:o.error.message,[l,c]=a.split(" : ");let u;if(l==="FEDERATED_USER_ID_ALREADY_LINKED")u=Sr(t,"credential-already-in-use",o);else if(l==="EMAIL_EXISTS")u=Sr(t,"email-already-in-use",o);else if(l==="USER_DISABLED")u=Sr(t,"user-disabled",o);else{const h=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");u=c?eo(t,h,c):Bt(t,h)}throw r.ok||Vf.set(u,r.status),u}}catch(i){if(i instanceof bn)throw i;zn(t,"network-request-failed",{message:String(i)})}}async function zf(t,e,n,s,i={}){const r=await Zs(t,e,n,s,i);return"mfaPendingCredential"in r&&zn(t,"multi-factor-auth-required",{_serverResponse:r}),r}async function Kf(t,e,n,s){const i=`${e}${n}?${s}`,r=t,o=r.config.emulator?Yl(t.config,i):`${t.config.apiScheme}://${i}`;return Sb.includes(n)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(o).toString():o}class xb{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,s)=>{this.timer=setTimeout(()=>s(Bt(this.auth,"network-request-failed")),Ib.get())})}}function Sr(t,e,n){const s={appName:t.name};n.email&&(s.email=n.email),n.phoneNumber&&(s.phoneNumber=n.phoneNumber);const i=Bt(t,e,s);return i.customData._tokenResponse=n,i}/**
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
 */async function kb(t,e){return Zs(t,"POST","/v1/accounts:delete",e)}async function to(t,e){return Zs(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ii(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Ab(t,e=!1){const n=ot(t),s=await n.getIdToken(e),i=Jl(s);ee(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const r=typeof i.firebase=="object"?i.firebase:void 0,o=r==null?void 0:r.sign_in_provider;return{claims:i,token:s,authTime:Ii(Ia(i.auth_time)),issuedAtTime:Ii(Ia(i.iat)),expirationTime:Ii(Ia(i.exp)),signInProvider:o||null,signInSecondFactor:(r==null?void 0:r.sign_in_second_factor)||null}}function Ia(t){return Number(t)*1e3}function Jl(t){const[e,n,s]=t.split(".");if(e===void 0||n===void 0||s===void 0)return Nr("JWT malformed, contained fewer than 3 sections"),null;try{const i=Jr(n);return i?JSON.parse(i):(Nr("Failed to decode base64 JWT payload"),null)}catch(i){return Nr("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function ju(t){const e=Jl(t);return ee(e,"internal-error"),ee(typeof e.exp<"u","internal-error"),ee(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function ji(t,e,n=!1){if(n)return e;try{return await e}catch(s){throw Ql(s)&&t.auth.currentUser===t&&await t.auth.signOut(),s}}function Ql(t){return t instanceof bn?t.code==="auth/user-disabled"||t.code==="auth/user-token-expired":!1}/**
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
 */class Rb{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const s=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e,n=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const s=this.getInterval(n);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},s)}isRetryableError(e){if(Ql(e))return!1;const n=e==null?void 0:e.code;if(n==="auth/network-request-failed"||n==="auth/too-many-requests"||n==="auth/quota-exceeded"||n==="auth/try-again-later")return!0;const s=Tb(e);return s!==void 0&&(s===429||s>=500&&s<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(n){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(n)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}/**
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
 */class ll{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ii(this.lastLoginAt),this.creationTime=Ii(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function no(t){var h;const e=t.auth,n=await t.getIdToken(),s=await ji(t,to(e,{idToken:n}));ee(s==null?void 0:s.users.length,e,"internal-error");const i=s.users[0];t._notifyReloadListener(i);const r=(h=i.providerUserInfo)!=null&&h.length?Gf(i.providerUserInfo):[],o=Nb(t.providerData,r),a=t.isAnonymous,l=!(t.email&&i.passwordHash)&&!(o!=null&&o.length),c=a?l:!1,u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:o,metadata:new ll(i.createdAt,i.lastLoginAt),isAnonymous:c};Object.assign(t,u)}async function Pb(t){const e=ot(t);await no(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Nb(t,e){return[...t.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Gf(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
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
 */async function Mb(t,e){const n=await jf(t,{},async()=>{const s=Qs({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=t.config,o=await Kf(t,i,"/v1/token",`key=${r}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:s};return t.emulatorConfig&&sr(t.emulatorConfig.host)&&(l.credentials="include"),Hf.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function Ob(t,e){return Zs(t,"POST","/v2/accounts:revokeToken",Wo(t,e))}/**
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
 */class Ms{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){ee(e.idToken,"internal-error"),ee(typeof e.idToken<"u","internal-error"),ee(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):ju(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ee(e.length!==0,"internal-error");const n=ju(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ee(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:s,refreshToken:i,expiresIn:r}=await Mb(e,n);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,n,s){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,n){const{refreshToken:s,accessToken:i,expirationTime:r}=n,o=new Ms;return s&&(ee(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),i&&(ee(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),r&&(ee(typeof r=="number","internal-error",{appName:e}),o.expirationTime=r),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ms,this.toJSON())}_performRefresh(){return fn("not implemented")}}/**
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
 */function Cn(t,e){ee(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class kt{constructor({uid:e,auth:n,stsTokenManager:s,...i}){this.providerId="firebase",this.proactiveRefresh=new Rb(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new ll(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await ji(this,this.stsTokenManager.getToken(this.auth,e));if(ee(n,this.auth,"internal-error"),this.accessToken!==n){this.accessToken=n;try{await this.auth._persistUserIfCurrent(this)}catch(s){Si(`Failed to persist refreshed token: ${s}`)}this.auth._notifyListenersIfCurrent(this)}return n}getIdTokenResult(e){return Ab(this,e)}reload(){return Pb(this)}_assign(e){this!==e&&(ee(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const n=new kt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){ee(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),n&&await no(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Dt(this.auth.app))return Promise.reject(On(this.auth));const e=await this.getIdToken();return await ji(this,kb(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const s=n.displayName??void 0,i=n.email??void 0,r=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,l=n._redirectEventId??void 0,c=n.createdAt??void 0,u=n.lastLoginAt??void 0,{uid:h,emailVerified:d,isAnonymous:v,providerData:y,stsTokenManager:_}=n;ee(h&&_,e,"internal-error");const b=Ms.fromJSON(this.name,_);ee(typeof h=="string",e,"internal-error"),Cn(s,e.name),Cn(i,e.name),ee(typeof d=="boolean",e,"internal-error"),ee(typeof v=="boolean",e,"internal-error"),Cn(r,e.name),Cn(o,e.name),Cn(a,e.name),Cn(l,e.name),Cn(c,e.name),Cn(u,e.name);const k=new kt({uid:h,auth:e,email:i,emailVerified:d,displayName:s,isAnonymous:v,photoURL:o,phoneNumber:r,tenantId:a,stsTokenManager:b,createdAt:c,lastLoginAt:u});return y&&Array.isArray(y)&&(k.providerData=y.map(B=>({...B}))),l&&(k._redirectEventId=l),k}static async _fromIdTokenResponse(e,n,s=!1){const i=new Ms;i.updateFromServerResponse(n);const r=new kt({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await no(r),r}static async _fromGetAccountInfoResponse(e,n,s){const i=n.users[0];ee(i.localId!==void 0,"internal-error");const r=i.providerUserInfo!==void 0?Gf(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(r!=null&&r.length),a=new Ms;a.updateFromIdToken(s);const l=new kt({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),c={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new ll(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(r!=null&&r.length)};return Object.assign(l,c),l}}/**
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
 */const zu=new Map;function pn(t){ms(t instanceof Function,"Expected a class definition");let e=zu.get(t);return e?(ms(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,zu.set(t,e),e)}/**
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
 */class qf{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}qf.type="NONE";const Ku=qf;/**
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
 */function Mr(t,e,n){return`firebase:${t}:${e}:${n}`}class us{constructor(e,n,s,i=null){this.persistence=e,this.auth=n,this.userKey=s;const{config:r,name:o}=this.auth;this.fullUserKey=Mr(this.userKey,r.apiKey,o),this.fullPersistenceKey=Mr("persistence",r.apiKey,o),this.initialUser=i,this.boundEventHandler=()=>{Promise.resolve(n._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const n=await this.persistence._setIf(this.fullUserKey,e.toJSON(),i=>typeof i=="object"&&i!==null&&i.uid===e.uid);if(n.persisted)return{persisted:!0};const s=n.existingValue??null;if(!s||typeof s!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:kt._fromJSON(this.auth,s)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await to(this.auth,{idToken:e}).catch(()=>{});return n?kt._fromGetAccountInfoResponse(this.auth,n,e):null}return kt._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,n,s="authUser"){if(!n.length)return new us(pn(Ku),e,s);const i=Mr(s,e.config.apiKey,e.name);let r=null,o=null;const a=new Set;for(const y of n){let _=null;try{_=await y._get(i)}catch{a.add(y);continue}if(_)try{let b;if(typeof _=="string"){const k=await to(e,{idToken:_}).catch(()=>{});if(!k)break;b=await kt._fromGetAccountInfoResponse(e,k,_)}else b=kt._fromJSON(e,_);r=b,o=y;break}catch{}}const l=new Set,c=(await Promise.all(n.map(async y=>{try{if(y._probeAvailability){const{available:_,timedOut:b}=await y._probeAvailability();if(_)return y;b&&(a.add(y),l.add(y));return}if(await y._isAvailable())return y}catch{return}}))).filter(y=>y);let u=c[0]||pn(Ku),h=null;o&&r&&(o!==u&&(h=r),u=o);const d=l.has(u)?r:null,v=c.filter(y=>y._shouldAllowMigration);return!u._shouldAllowMigration||!v.length&&!l.has(u)?new us(u,e,s,d):(l.has(u)||(u=v[0],h&&await u._set(i,h.toJSON())),await Promise.all(n.map(async y=>{if(y!==u&&!a.has(y))try{await y._remove(i)}catch{}})),new us(u,e,s,d))}}/**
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
 */function Gu(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Xf(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Yf(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ep(e))return"Blackberry";if(tp(e))return"Webos";if(Jf(e))return"Safari";if((e.includes("chrome/")||Qf(e))&&!e.includes("edge/"))return"Chrome";if(Zf(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=t.match(n);if((s==null?void 0:s.length)===2)return s[1]}return"Other"}function Yf(t=mt()){return/firefox\//i.test(t)}function Jf(t=mt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Qf(t=mt()){return/crios\//i.test(t)}function Xf(t=mt()){return/iemobile/i.test(t)}function Zf(t=mt()){return/android/i.test(t)}function ep(t=mt()){return/blackberry/i.test(t)}function tp(t=mt()){return/webos/i.test(t)}function Xl(t=mt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function Db(t=mt()){var e;return Xl(t)&&!!((e=window.navigator)!=null&&e.standalone)}function Lb(){return zy()&&document.documentMode===10}function np(t=mt()){return Xl(t)||Zf(t)||tp(t)||ep(t)||/windows phone/i.test(t)||Xf(t)}/**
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
 */function sp(t,e=[]){let n;switch(t){case"Browser":n=Gu(mt());break;case"Worker":n=`${Gu(mt())}-${t}`;break;default:n=t}const s=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Xs}/${s}`}/**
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
 */class Fb{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const s=r=>new Promise((o,a)=>{try{const l=e(r);o(l)}catch(l){a(l)}});s.onAbort=n,this.queue.push(s);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const s of this.queue)await s(e),s.onAbort&&n.push(s.onAbort)}catch(s){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s==null?void 0:s.message})}}}/**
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
 */async function Ub(t,e={}){return Zs(t,"GET","/v2/passwordPolicy",Wo(t,e))}/**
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
 */const $b=6;class Bb{constructor(e){var s;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??$b,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((s=e.allowedNonAlphanumericCharacters)==null?void 0:s.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(n.meetsMinPasswordLength=e.length>=s),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,n,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}}/**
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
 */class Wb{constructor(e,n,s,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new qu(this),this.idTokenSubscription=new qu(this),this.beforeStateQueue=new Fb(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Wf,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=pn(n)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted){try{this.persistenceManager=await us.create(this,e)}catch(o){Si(`Failed to initialize persistence: ${o}`),this.persistenceManager=await us.create(this,[])}finally{(s=this._resolvePersistenceManagerAvailable)==null||s.call(this)}if(!this._deleted){if((i=this._popupRedirectResolver)!=null&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(n)}catch(o){Si(`Failed to initialize current user: ${o}`)}this.lastNotifiedUid=((r=this.currentUser)==null?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const n=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!n)){if(this.currentUser&&n&&this.currentUser.uid===n.uid){const s=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(n),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){s!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}n&&ee(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const n=await to(this,{idToken:e}),s=await kt._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(s)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var o;if(Dt(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(l,l))}):this.directlySetCurrentUser(null)}const n=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),s=n?JSON.stringify(n.toJSON()):null;let i=n,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(o=this.redirectUser)==null?void 0:o._redirectEventId,l=i==null?void 0:i._redirectEventId,c=await this.tryRedirectSignIn(e);(!a||a===l)&&(c!=null&&c.user)&&(i=c.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i,i===n?s:null):this.directlySetCurrentUser(null)}return ee(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i,!1,i===n):this.reloadAndSetCurrentUserOrClear(i,i===n?s:null)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e,n=null){try{await no(e)}catch(r){if(Ql(r))return this.directlySetCurrentUser(null)}const s=n!==null,i=s&&JSON.stringify(e.toJSON())===n;return!s||i?this.directlySetCurrentUser(e,!1,i):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=Cb()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Dt(this.app))return Promise.reject(On(this));const n=e?ot(e):null;return n&&ee(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ee(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return Dt(this.app)?Promise.reject(On(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Dt(this.app)?Promise.reject(On(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(pn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await Ub(this),n=new Bb(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new nr("auth","Firebase",e())}onAuthStateChanged(e,n,s){return this.registerStateListener(this.authStateSubscription,e,n,s)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,s){return this.registerStateListener(this.idTokenSubscription,e,n,s)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const s=this.onAuthStateChanged(()=>{s(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(s.tenantId=this.tenantId),await Ob(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const s=await this.getOrInitRedirectPersistenceManager(n);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&pn(e)||this._popupRedirectResolver;ee(n,this,"argument-error"),this.redirectPersistenceManager=await us.create(this,[pn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,s;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((s=this.redirectUser)==null?void 0:s._redirectEventId)===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let n;try{n=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(s){const i=(s==null?void 0:s.message)||String(s),r=eo(this,"internal-error",`An internal AuthError has occurred: ${i}`);throw r.customData={originalError:s},r}if(!(this._deleted||e!==this.currentUser)&&!n.persisted){const s=n.storedUser??null;s&&ee(this.tenantId===s.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(s,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,s,i){if(this._deleted)return()=>{};const r=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(ee(a,this,"internal-error"),a.then(()=>{o||r(this.currentUser)}).catch(l=>{if(!o)if(typeof n!="function"&&n.error)n.error(l);else if(s)s(l);else throw l}),typeof n=="function"){const l=e.addObserver(n,s,i);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e,n=!1,s=!1){const i=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!n||s)&&i(),this.persistenceManager&&!s)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(r){const o=(r==null?void 0:r.message)||String(r),a=eo(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw a.customData={originalError:r},a}if(n&&!s){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}i()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ee(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=sp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var i;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((i=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:i.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const s=await this._getAppCheckToken();return s&&(e["X-Firebase-AppCheck"]=s),e}async _getAppCheckToken(){var n;if(Dt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&Si(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function Ho(t){return ot(t)}class qu{constructor(e){this.auth=e,this.observer=null,this.addObserver=ev(n=>this.observer=n)}get next(){return ee(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Zl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Hb(t){Zl=t}function Vb(t){return Zl.loadJS(t)}function jb(){return Zl.gapiScript}function zb(t){return`__${t}${Math.floor(Math.random()*1e6)}`}/**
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
 */function Kb(t,e){const n=Gl(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),r=n.getOptions();if(fs(r,e??{}))return i;zn(i,"already-initialized")}return n.initialize({options:e})}function Gb(t,e){const n=(e==null?void 0:e.persistence)||[],s=(Array.isArray(n)?n:[n]).map(pn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(s,e==null?void 0:e.popupRedirectResolver)}function qb(t,e,n){const s=Ho(t);ee(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");const i=!1,r=ip(e),{host:o,port:a}=Yb(e),l=a===null?"":`:${a}`,c={url:`${r}//${o}${l}/`},u=Object.freeze({host:o,port:a,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){ee(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),ee(fs(c,s.config.emulator)&&fs(u,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=c,s.emulatorConfig=u,s.settings.appVerificationDisabledForTesting=!0,sr(o)?Pf(`${r}//${o}${l}`):Jb()}function ip(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function Yb(t){const e=ip(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const s=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){const r=i[1];return{host:r,port:Yu(s.substr(r.length+1))}}else{const[r,o]=s.split(":");return{host:r,port:Yu(o)}}}function Yu(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function Jb(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class rp{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return fn("not implemented")}_getIdTokenResponse(e){return fn("not implemented")}_linkToIdToken(e,n){return fn("not implemented")}_getReauthenticationResolver(e){return fn("not implemented")}}/**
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
 */async function Os(t,e){return zf(t,"POST","/v1/accounts:signInWithIdp",Wo(t,e))}/**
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
 */const Qb="http://localhost";class gs extends rp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new gs(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):zn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i,...r}=n;if(!s||!i)return null;const o=new gs(s,i);return o.idToken=r.idToken||void 0,o.accessToken=r.accessToken||void 0,o.secret=r.secret,o.nonce=r.nonce,o.pendingToken=r.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Os(e,n)}_linkToIdToken(e,n){const s=this.buildRequest();return s.idToken=n,Os(e,s)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Os(e,n)}buildRequest(){const e={requestUri:Qb,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Qs(n)}return e}}/**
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
 */class op{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class rr extends op{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Tn extends rr{constructor(){super("facebook.com")}static credential(e){return gs._fromParams({providerId:Tn.PROVIDER_ID,signInMethod:Tn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Tn.credentialFromTaggedObject(e)}static credentialFromError(e){return Tn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Tn.credential(e.oauthAccessToken)}catch{return null}}}Tn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Tn.PROVIDER_ID="facebook.com";/**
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
 */class xn extends rr{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return gs._fromParams({providerId:xn.PROVIDER_ID,signInMethod:xn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return xn.credentialFromTaggedObject(e)}static credentialFromError(e){return xn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:s}=e;if(!n&&!s)return null;try{return xn.credential(n,s)}catch{return null}}}xn.GOOGLE_SIGN_IN_METHOD="google.com";xn.PROVIDER_ID="google.com";/**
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
 */class kn extends rr{constructor(){super("github.com")}static credential(e){return gs._fromParams({providerId:kn.PROVIDER_ID,signInMethod:kn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return kn.credentialFromTaggedObject(e)}static credentialFromError(e){return kn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return kn.credential(e.oauthAccessToken)}catch{return null}}}kn.GITHUB_SIGN_IN_METHOD="github.com";kn.PROVIDER_ID="github.com";/**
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
 */class An extends rr{constructor(){super("twitter.com")}static credential(e,n){return gs._fromParams({providerId:An.PROVIDER_ID,signInMethod:An.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return An.credentialFromTaggedObject(e)}static credentialFromError(e){return An.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:s}=e;if(!n||!s)return null;try{return An.credential(n,s)}catch{return null}}}An.TWITTER_SIGN_IN_METHOD="twitter.com";An.PROVIDER_ID="twitter.com";/**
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
 */async function Xb(t,e){return zf(t,"POST","/v1/accounts:signUp",Wo(t,e))}/**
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
 */class $n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,s,i=!1){const r=await kt._fromIdTokenResponse(e,s,i),o=Ju(s);return new $n({user:r,providerId:o,_tokenResponse:s,operationType:n})}static async _forOperation(e,n,s){await e._updateTokensIfNecessary(s,!0);const i=Ju(s);return new $n({user:e,providerId:i,_tokenResponse:s,operationType:n})}}function Ju(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */async function Zb(t){var i;if(Dt(t.app))return Promise.reject(On(t));const e=Ho(t);if(await e._initializationPromise,(i=e.currentUser)!=null&&i.isAnonymous)return new $n({user:e.currentUser,providerId:null,operationType:"signIn"});const n=await Xb(e,{returnSecureToken:!0}),s=await $n._fromIdTokenResponse(e,"signIn",n,!0);return await e._updateCurrentUser(s.user),s}/**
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
 */class so extends bn{constructor(e,n,s,i){super(n.code,n.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,so.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,n,s,i){return new so(e,n,s,i)}}function ap(t,e,n,s){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?so._fromErrorAndOperation(t,r,e,s):r})}async function ew(t,e,n=!1){const s=await ji(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return $n._forOperation(t,"link",s)}/**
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
 */async function tw(t,e,n=!1){const{auth:s}=t;if(Dt(s.app))return Promise.reject(On(s));const i="reauthenticate";try{const r=await ji(t,ap(s,i,e,t),n);ee(r.idToken,s,"internal-error");const o=Jl(r.idToken);ee(o,s,"internal-error");const{sub:a}=o;return ee(t.uid===a,s,"user-mismatch"),$n._forOperation(t,i,r)}catch(r){throw(r==null?void 0:r.code)==="auth/user-not-found"&&zn(s,"user-mismatch"),r}}/**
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
 */async function nw(t,e,n=!1){if(Dt(t.app))return Promise.reject(On(t));const s="signIn",i=await ap(t,s,e),r=await $n._fromIdTokenResponse(t,s,i);return n||await t._updateCurrentUser(r.user),r}function sw(t,e,n,s){return ot(t).onIdTokenChanged(e,n,s)}function iw(t,e,n){return ot(t).beforeAuthStateChanged(e,n)}function rw(t,e,n,s){return ot(t).onAuthStateChanged(e,n,s)}const io="__sak";/**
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
 */class lp{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(io,"1"),this.storage.removeItem(io),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const ow=1e3,aw=10;class cp extends lp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=np(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const s=this.storage.getItem(n),i=this.localCache[n];s!==i&&e(n,i,s)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const s=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(s);!n&&this.localCache[s]===o||this.notifyListeners(s,o)},r=this.storage.getItem(s);Lb()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,aw):i()}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:s}),!0)})},ow)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}cp.type="LOCAL";const lw=cp;/**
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
 */class up extends lp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}up.type="SESSION";const hp=up;/**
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
 */function cw(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class Vo{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const s=new Vo(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:s,eventType:i,data:r}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:s,eventType:i});const a=Array.from(o).map(async c=>c(n.origin,r)),l=await cw(a);n.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Vo.receivers=[];/**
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
 */function ec(t="",e=10){let n="";for(let s=0;s<e;s++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class uw{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,s=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,o;return new Promise((a,l)=>{const c=ec("",20);i.port1.start();const u=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:i,onMessage(h){const d=h;if(d.data.eventId===c)switch(d.data.status){case"ack":clearTimeout(u),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),a(d.data.response);break;default:clearTimeout(u),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Zt(){return window}function hw(t){Zt().location.href=t}/**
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
 */function dp(){return typeof Zt().WorkerGlobalScope<"u"&&typeof Zt().importScripts=="function"}async function dw(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function fw(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function pw(){return dp()?self:null}/**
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
 */const fp="firebaseLocalStorageDb",mw=1,Hs="firebaseLocalStorage",ro="fbase_key",Qu="firebase:auth:idb",gw=800,_w=3,Xu=800,or=2500,Ds="DB_TIMEOUT";class ar{constructor(e){this.request=e}toPromise(e=or){return new Promise((n,s)=>{let i=!1;const r=setTimeout(()=>{var o;if(!i){i=!0;try{(o=this.request.transaction)==null||o.abort()}catch{}s(new Error(Ds))}},e);this.request.addEventListener("success",()=>{i||(i=!0,clearTimeout(r),n(this.request.result))}),this.request.addEventListener("error",()=>{i||(i=!0,clearTimeout(r),s(this.request.error))})})}}function jo(t,e){return t.transaction([Hs],e?"readwrite":"readonly").objectStore(Hs)}function yw(){const t=indexedDB.deleteDatabase(fp);return new ar(t).toPromise()}function pp(){const t=indexedDB.open(fp,mw);return new Promise((e,n)=>{let s=!1;const i=setTimeout(()=>{s||(s=!0,n(new Error(Ds)))},or);t.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(t.error))}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Hs,{keyPath:ro})}catch(o){s||(s=!0,clearTimeout(i),n(o))}}),t.addEventListener("success",async()=>{const r=t.result;if(s){r.close();return}if(clearTimeout(i),r.objectStoreNames.contains(Hs))s=!0,e(r);else{r.close();try{await yw();const o=await pp();s=!0,e(o)}catch(o){s||(s=!0,n(o))}}})})}async function vw(t,e,n,s=or){const i=jo(t,!0).put({[ro]:e,value:n});return new ar(i).toPromise(s)}async function bw(t,e){const n=jo(t,!1).get(e),s=await new ar(n).toPromise();return s===void 0?null:s.value}function ww(t,e,n=or){const s=jo(t,!0).delete(e);return new ar(s).toPromise(n)}function Cw(t){return t.error?t.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Zu(t,e){if(t===void 0)return!0;try{return JSON.stringify(t.value)!==JSON.stringify(e)}catch{return!0}}function Ta(t,e,n,s=or){const i=t.transaction([Hs],"readwrite"),r=i.objectStore(Hs);return new Promise((o,a)=>{let l=!1,c=!1,u={changed:!0,skipped:!1,existingValue:null};const h=setTimeout(()=>{if(!l){l=!0;try{i.abort()}catch{}a(new Error(Ds))}},s),d=y=>{l||(l=!0,clearTimeout(h),o(y))},v=y=>{l||(l=!0,clearTimeout(h),a(y))};try{i.addEventListener("complete",()=>{c&&d(u)}),i.addEventListener("error",()=>v(i.error??new Error("IndexedDB transaction error"))),i.addEventListener("abort",()=>v(Cw(i)));const y=r.get(e);y.addEventListener("error",()=>v(y.error)),y.addEventListener("success",()=>{if(!l)try{const _=y.result,b=(_==null?void 0:_.value)??null,{request:k,changed:B}=n(r,_);if(!k){u={changed:!1,skipped:!0,existingValue:b},c=!0;return}u={changed:B,skipped:!1,existingValue:b},k.addEventListener("error",()=>v(k.error)),k.addEventListener("success",()=>{c=!0})}catch(_){try{i.abort()}catch{}v(_)}})}catch(y){v(y)}})}class mp{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=pp();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,n=()=>!0){let s=0;for(;;){if(!n())return;let i,r=null;try{const o=this._openDb();return r=this.dbPromise,i=await o,n()?await e(i):void 0}catch(o){if(i)i.close(),r&&this.dbPromise===r&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===r){const l=this.dbPromise;this.dbPromise=null;try{(await l).close()}catch{}}if(o instanceof Error&&o.message===Ds||!n()||s++>_w)throw o}}}async initializeServiceWorkerMessaging(){return dp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Vo._getInstance(pw()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,s;if(this.activeServiceWorker=await dw(),!this.activeServiceWorker)return;this.sender=new uw(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(s=e[0])!=null&&s.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||fw()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await vw(e,io,"1",Xu),await ww(e,io,Xu)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Ds}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,n){return(await this._withPendingWrite(async()=>{const i=await this._withRetries(r=>Ta(r,e,(o,a)=>({changed:Zu(a,n),request:o.put({[ro]:e,value:n})})));return this.localCache[e]=n,i})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,n,s){const i=await this._withPendingWrite(async()=>{const r=await this._withRetries(o=>Ta(o,e,(a,l)=>{const c=(l==null?void 0:l.value)??null;return s(c)?{changed:Zu(l,n),request:a.put({[ro]:e,value:n})}:{request:null,changed:!1}}));return this.localCache[e]=r.skipped?r.existingValue:n,r});return i.skipped?{persisted:!1,existingValue:i.existingValue}:(i.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const n=await this._withRetries(s=>bw(s,e));return this.localCache[e]=n,n}catch(n){if(n instanceof Error&&n.message===Ds&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw n}}async _remove(e){return(await this._withPendingWrite(async()=>{const s=await this._withRetries(i=>Ta(i,e,(r,o)=>({changed:o!==void 0,request:r.delete(e)})));return delete this.localCache[e],s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const n=await this._withRetries(r=>{const o=jo(r,!1).getAll();return new ar(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!n)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const s=[],i=new Set;if(n.length!==0)for(const{fbase_key:r,value:o}of n)i.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(o)&&(this.notifyListeners(r,o),s.push(r));for(const r of Object.keys(this.localCache))this.localCache[r]&&!i.has(r)&&(this.notifyListeners(r,null),s.push(r));return s}catch(n){return!this.isClosing&&e===this.pollGeneration&&Si(`Firebase Auth cross-tab polling failed with error: ${n}`),[]}}notifyListeners(e,n){this.localCache[e]=n;const s=this.listeners[e];if(s)for(const i of Array.from(s))i(n)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(Qu);return e.onmessage=n=>{var i;const s=(i=n.data)==null?void 0:i.key;typeof s=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,s)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const n=new BroadcastChannel(Qu);try{n.postMessage({key:e})}finally{n.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},gw)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}mp.type="LOCAL";const Ew=mp;new ir(3e4,6e4);/**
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
 */function Sw(t,e){return e?pn(e):(ee(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class tc extends rp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Os(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Os(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Os(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function Iw(t){return nw(t.auth,new tc(t),t.bypassAuthState)}function Tw(t){const{auth:e,user:n}=t;return ee(n,e,"internal-error"),tw(n,new tc(t),t.bypassAuthState)}async function xw(t){const{auth:e,user:n}=t;return ee(n,e,"internal-error"),ew(n,new tc(t),t.bypassAuthState)}/**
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
 */class gp{constructor(e,n,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:n,sessionId:s,postBody:i,tenantId:r,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let c;try{c=await this.getIdpTask(a)(l)}catch(u){this.reject(u);return}this.resolve(c)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Iw;case"linkViaPopup":case"linkViaRedirect":return xw;case"reauthViaPopup":case"reauthViaRedirect":return Tw;default:zn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:n}=this.pendingPromise;this.pendingPromise=null,n(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const kw=new ir(2e3,1e4);class ns extends gp{constructor(e,n,s,i,r){super(e,n,i,r),this.provider=s,this.authWindow=null,this.pollId=null,this.pollStopped=!1,ns.currentPopupAction&&ns.currentPopupAction.cancel(),ns.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ee(e,this.auth,"internal-error"),e}async onExecution(){ms(this.filter.length===1,"Popup operations only handle one event");const e=ec();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Bt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Bt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,ns.currentPopupAction===this&&(ns.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{var n,s;if(!this.pollStopped){if((s=(n=this.authWindow)==null?void 0:n.window)!=null&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(Bt(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,kw.get())}};e()}}ns.currentPopupAction=null;/**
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
 */const Aw="pendingRedirect",Or=new Map;class Rw extends gp{constructor(e,n,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,s),this.eventId=null}async execute(){let e=Or.get(this.auth._key());if(!e){try{const s=await Pw(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(n){e=()=>Promise.reject(n)}Or.set(this.auth._key(),e)}return this.bypassAuthState||Or.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Pw(t,e){const n=Ow(e),s=Mw(t);if(!await s._isAvailable())return!1;const i=await s._get(n)==="true";return await s._remove(n),i}function Nw(t,e){Or.set(t._key(),e)}function Mw(t){return pn(t._redirectPersistence)}function Ow(t){return Mr(Aw,t.config.apiKey,t.name)}async function Dw(t,e,n=!1){if(Dt(t.app))return Promise.reject(On(t));const s=Ho(t),i=Sw(s,e),o=await new Rw(s,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}/**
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
 */const Lw=10*60*1e3;class Fw{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(n=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Uw(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var s;if(e.error&&!_p(e)){const i=((s=e.error.code)==null?void 0:s.split("auth/")[1])||"internal-error";n.onError(Bt(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const s=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Lw&&this.cachedEventUids.clear(),this.cachedEventUids.has(eh(e))}saveEventToCache(e){this.cachedEventUids.add(eh(e)),this.lastProcessedEventTime=Date.now()}}function eh(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function _p({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Uw(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return _p(t);default:return!1}}/**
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
 */async function $w(t,e={}){return Zs(t,"GET","/v1/projects",e)}/**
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
 */const Bw=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Ww=/^https?/;async function Hw(t){if(t.config.emulator)return;const{authorizedDomains:e}=await $w(t);for(const n of e)try{if(Vw(n))return}catch{}zn(t,"unauthorized-domain")}function Vw(t){const e=al(),{protocol:n,hostname:s}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&s===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===s}if(!Ww.test(n))return!1;if(Bw.test(t))return s===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}/**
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
 */const jw=new ir(3e4,6e4);function th(){const t=Zt().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function zw(t){return new Promise((e,n)=>{var i,r,o;function s(){th(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{th(),n(Bt(t,"network-request-failed"))},timeout:jw.get()})}if((r=(i=Zt().gapi)==null?void 0:i.iframes)!=null&&r.Iframe)e(gapi.iframes.getContext());else if((o=Zt().gapi)!=null&&o.load)s();else{const a=zb("iframefcb");return Zt()[a]=()=>{gapi.load?s():n(Bt(t,"network-request-failed"))},Vb(`${jb()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw Dr=null,e})}let Dr=null;function Kw(t){return Dr=Dr||zw(t),Dr}/**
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
 */const Gw=new ir(5e3,15e3),qw="__/auth/iframe",Yw="emulator/auth/iframe",Jw={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Qw=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Xw(t){const e=t.config;ee(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Yl(e,Yw):`https://${t.config.authDomain}/${qw}`,s={apiKey:e.apiKey,appName:t.name,v:Xs},i=Qw.get(t.config.apiHost);i&&(s.eid=i);const r=t._getFrameworks();return r.length&&(s.fw=r.join(",")),`${n}?${Qs(s).slice(1)}`}async function Zw(t){const e=await Kw(t),n=Zt().gapi;return ee(n,t,"internal-error"),e.open({where:document.body,url:Xw(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Jw,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});const o=Bt(t,"network-request-failed"),a=Zt().setTimeout(()=>{r(o)},Gw.get());function l(){Zt().clearTimeout(a),i(s)}s.ping(l).then(l,()=>{r(o)})}))}/**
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
 */const e0={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},t0=500,n0=600,s0="_blank",i0="http://localhost";class nh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function r0(t,e,n,s=t0,i=n0){const r=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString();let a="";const l={...e0,width:s.toString(),height:i.toString(),top:r,left:o},c=mt().toLowerCase();n&&(a=Qf(c)?s0:n),Yf(c)&&(e=e||i0,l.scrollbars="yes");const u=Object.entries(l).reduce((d,[v,y])=>`${d}${v}=${y},`,"");if(Db(c)&&a!=="_self")return o0(e||"",a),new nh(null);const h=window.open(e||"",a,u);ee(h,t,"popup-blocked");try{h.focus()}catch{}return new nh(h)}function o0(t,e){const n=document.createElement("a");n.href=t,n.target=e;const s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(s)}/**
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
 */const a0="__/auth/handler",l0="emulator/auth/handler",c0=encodeURIComponent("fac");async function sh(t,e,n,s,i,r){ee(t.config.authDomain,t,"auth-domain-config-required"),ee(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:s,v:Xs,eventId:i};if(e instanceof op){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",Qr(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[u,h]of Object.entries({}))o[u]=h}if(e instanceof rr){const u=e.getScopes().filter(h=>h!=="");u.length>0&&(o.scopes=u.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const u of Object.keys(a))a[u]===void 0&&delete a[u];const l=await t._getAppCheckToken(),c=l?`#${c0}=${encodeURIComponent(l)}`:"";return`${u0(t)}?${Qs(a).slice(1)}${c}`}function u0({config:t}){return t.emulator?Yl(t,l0):`https://${t.authDomain}/${a0}`}/**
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
 */const xa="webStorageSupport";class h0{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=hp,this._completeRedirectFn=Dw,this._overrideRedirectResult=Nw}async _openPopup(e,n,s,i){var o;ms((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const r=await sh(e,n,s,al(),i);return r0(e,r,ec())}async _openRedirect(e,n,s,i){await this._originValidation(e);const r=await sh(e,n,s,al(),i);return hw(r),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:r}=this.eventManagers[n];return i?Promise.resolve(i):(ms(r,"If manager is not set, promise should be"),r)}const s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch(()=>{delete this.eventManagers[n]}),s}async initAndGetManager(e){const n=await Zw(e),s=new Fw(e);return n.register("authEvent",i=>(ee(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=n,s}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(xa,{type:xa},i=>{var o;const r=(o=i==null?void 0:i[0])==null?void 0:o[xa];r!==void 0&&n(!!r),zn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Hw(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return np()||Jf()||Xl()}}const d0=h0;var ih="@firebase/auth",rh="1.13.13";/**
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
 */class f0{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(s=>{e((s==null?void 0:s.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ee(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function p0(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function m0(t){Ws(new ps("auth",(e,{options:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=s.options;ee(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:sp(t)},c=new Wb(s,i,r,l);return Gb(c,n),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,s)=>{e.getProvider("auth-internal").initialize()})),Ws(new ps("auth-internal",e=>{const n=Ho(e.getProvider("auth").getImmediate());return(s=>new f0(s))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Mn(ih,rh,p0(t)),Mn(ih,rh,"esm2020")}/**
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
 */function g0(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}function _0(t){return new Promise((e,n)=>{const s=document.createElement("script");try{gb(s,t)}catch(i){n(i);return}s.onload=e,s.onerror=i=>{const r=Bt("internal-error");r.customData=i,n(r)},s.type="text/javascript",s.charset="UTF-8",g0().appendChild(s)})}/**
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
 */const y0=5*60,v0=kf("authIdTokenMaxAge")||y0;let oh=null;const b0=t=>async e=>{const n=e&&await e.getIdTokenResult(),s=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(s&&s>v0)return;const i=n==null?void 0:n.token;oh!==i&&(oh=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function w0(t=Df()){const e=Gl(t,"auth");if(e.isInitialized())return e.getImmediate();const n=Kb(t,{popupRedirectResolver:d0,persistence:[Ew,lw,hp]}),s=kf("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){const r=new URL(s,location.origin);if(location.origin===r.origin){const o=b0(r.toString());iw(n,o,()=>o(n.currentUser)),sw(n,a=>o(a))}}const i=Tf("auth");return i&&qb(n,`http://${i}`),n}Hb({loadJS:_0,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});m0("Browser");var ah={};const lh="@firebase/database",ch="1.1.8";/**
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
 */let yp="";function C0(t){yp=t}/**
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
 */class E0{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Ye(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:Wi(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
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
 */class S0{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return Vt(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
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
 */const vp=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new E0(e)}}catch{}return new S0},rs=vp("localStorage"),I0=vp("sessionStorage");/**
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
 */const Ls=new zl("@firebase/database"),bp=function(){let t=1;return function(){return t++}}(),wp=function(t){const e=sv(t),n=new Zy;n.update(e);const s=n.digest();return Hl.encodeByteArray(s)},lr=function(...t){let e="";for(let n=0;n<t.length;n++){const s=t[n];Array.isArray(s)||s&&typeof s=="object"&&typeof s.length=="number"?e+=lr.apply(null,s):typeof s=="object"?e+=Ye(s):e+=s,e+=" "}return e};let Ti=null,uh=!0;const T0=function(t,e){D(!0,"Can't turn on custom loggers persistently."),Ls.logLevel=ke.VERBOSE,Ti=Ls.log.bind(Ls)},Xe=function(...t){if(uh===!0&&(uh=!1,Ti===null&&I0.get("logging_enabled")===!0&&T0()),Ti){const e=lr.apply(null,t);Ti(e)}},cr=function(t){return function(...e){Xe(t,...e)}},cl=function(...t){const e="FIREBASE INTERNAL ERROR: "+lr(...t);Ls.error(e)},yn=function(...t){const e=`FIREBASE FATAL ERROR: ${lr(...t)}`;throw Ls.error(e),new Error(e)},pt=function(...t){const e="FIREBASE WARNING: "+lr(...t);Ls.warn(e)},x0=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&pt("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},zo=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},k0=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},Vs="[MIN_NAME]",_s="[MAX_NAME]",bs=function(t,e){if(t===e)return 0;if(t===Vs||e===_s)return-1;if(e===Vs||t===_s)return 1;{const n=hh(t),s=hh(e);return n!==null?s!==null?n-s===0?t.length-e.length:n-s:-1:s!==null?1:t<e?-1:1}},A0=function(t,e){return t===e?0:t<e?-1:1},ai=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Ye(e))},nc=function(t){if(typeof t!="object"||t===null)return Ye(t);const e=[];for(const s in t)e.push(s);e.sort();let n="{";for(let s=0;s<e.length;s++)s!==0&&(n+=","),n+=Ye(e[s]),n+=":",n+=nc(t[e[s]]);return n+="}",n},Cp=function(t,e){const n=t.length;if(n<=e)return[t];const s=[];for(let i=0;i<n;i+=e)i+e>n?s.push(t.substring(i,n)):s.push(t.substring(i,i+e));return s};function et(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const Ep=function(t){D(!zo(t),"Invalid JSON number");const e=11,n=52,s=(1<<e-1)-1;let i,r,o,a,l;t===0?(r=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-s)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),s),r=a+s,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(r=0,o=Math.round(t/Math.pow(2,1-s-n))));const c=[];for(l=n;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(r%2?1:0),r=Math.floor(r/2);c.push(i?1:0),c.reverse();const u=c.join("");let h="";for(l=0;l<64;l+=8){let d=parseInt(u.substr(l,8),2).toString(16);d.length===1&&(d="0"+d),h=h+d}return h.toLowerCase()},R0=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},P0=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"},N0=new RegExp("^-?(0*)\\d{1,10}$"),M0=-2147483648,O0=2147483647,hh=function(t){if(N0.test(t)){const e=Number(t);if(e>=M0&&e<=O0)return e}return null},ei=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw pt("Exception was thrown by user callback.",n),e},Math.floor(0))}},D0=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},xi=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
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
 */class L0{constructor(e,n){this.appCheckProvider=n,this.appName=e.name,Dt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(s=>this.appCheck=s)}getToken(e){if(this.serverAppAppCheckToken){if(e)throw new Error("Attempted reuse of `FirebaseServerApp.appCheckToken` after previous usage failed.");return Promise.resolve({token:this.serverAppAppCheckToken})}return this.appCheck?this.appCheck.getToken(e):new Promise((n,s)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)==null||n.get().then(s=>s.addTokenListener(e))}notifyForInvalidToken(){pt(`Provided AppCheck credentials for the app named "${this.appName}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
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
 */class F0{constructor(e,n,s){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=s,this.auth_=null,this.auth_=s.getImmediate({optional:!0}),this.auth_||s.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(Xe("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,s)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,s):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',pt(e)}}class Lr{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Lr.OWNER="owner";/**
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
 */const sc="5",Sp="v",Ip="s",Tp="r",xp="f",kp=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Ap="ls",Rp="p",ul="ac",Pp="websocket",Np="long_polling";/**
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
 */class Mp{constructor(e,n,s,i,r=!1,o="",a=!1,l=!1,c=null){this.secure=n,this.namespace=s,this.webSocketOnly=i,this.nodeAdmin=r,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this.emulatorOptions=c,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=rs.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&rs.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function U0(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function Op(t,e,n){D(typeof e=="string","typeof type must == string"),D(typeof n=="object","typeof params must == object");let s;if(e===Pp)s=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===Np)s=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);U0(t)&&(n.ns=t.namespace);const i=[];return et(n,(r,o)=>{i.push(r+"="+o)}),s+i.join("&")}/**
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
 */class $0{constructor(){this.counters_={}}incrementCounter(e,n=1){Vt(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return Py(this.counters_)}}/**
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
 */const ka={},Aa={};function ic(t){const e=t.toString();return ka[e]||(ka[e]=new $0),ka[e]}function B0(t,e){const n=t.toString();return Aa[n]||(Aa[n]=e()),Aa[n]}/**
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
 */class W0{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const s=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<s.length;++i)s[i]&&ei(()=>{this.onMessage_(s[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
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
 */const dh="start",H0="close",V0="pLPCommand",j0="pRTLPCB",Dp="id",Lp="pw",Fp="ser",z0="cb",K0="seg",G0="ts",q0="d",Y0="dframe",Up=1870,$p=30,J0=Up-$p,Q0=25e3,X0=3e4;class Ps{constructor(e,n,s,i,r,o,a){this.connId=e,this.repoInfo=n,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=cr(e),this.stats_=ic(n),this.urlFn=l=>(this.appCheckToken&&(l[ul]=this.appCheckToken),Op(n,Np,l))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new W0(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(X0)),k0(()=>{if(this.isClosed_)return;this.scriptTagHolder=new rc((...r)=>{const[o,a,l,c,u]=r;if(this.incrementIncomingBytes_(r),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===dh)this.id=a,this.password=l;else if(o===H0)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...r)=>{const[o,a]=r;this.incrementIncomingBytes_(r),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const s={};s[dh]="t",s[Fp]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(s[z0]=this.scriptTagHolder.uniqueCallbackIdentifier),s[Sp]=sc,this.transportSessionId&&(s[Ip]=this.transportSessionId),this.lastSessionId&&(s[Ap]=this.lastSessionId),this.applicationId&&(s[Rp]=this.applicationId),this.appCheckToken&&(s[ul]=this.appCheckToken),typeof location<"u"&&location.hostname&&kp.test(location.hostname)&&(s[Tp]=xp);const i=this.urlFn(s);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Ps.forceAllow_=!0}static forceDisallow(){Ps.forceDisallow_=!0}static isAvailable(){return Ps.forceAllow_?!0:!Ps.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!R0()&&!P0()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Ye(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Sf(n),i=Cp(s,J0);for(let r=0;r<i.length;r++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[r]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const s={};s[Y0]="t",s[Dp]=e,s[Lp]=n,this.myDisconnFrame.src=this.urlFn(s),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Ye(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class rc{constructor(e,n,s,i){this.onDisconnect=s,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=bp(),window[V0+this.uniqueCallbackIdentifier]=e,window[j0+this.uniqueCallbackIdentifier]=n,this.myIFrame=rc.createIFrame_();let r="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(r='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+r+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){Xe("frame writing exception"),a.stack&&Xe(a.stack),Xe(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||Xe("No IE domain setting required")}catch{const s=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+s+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Dp]=this.myID,e[Lp]=this.myPW,e[Fp]=this.currentSerial;let n=this.urlFn(e),s="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+$p+s.length<=Up;){const o=this.pendingSegs.shift();s=s+"&"+K0+i+"="+o.seg+"&"+G0+i+"="+o.ts+"&"+q0+i+"="+o.d,i++}return n=n+s,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,s){this.pendingSegs.push({seg:e,ts:n,d:s}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const s=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(s,Math.floor(Q0)),r=()=>{clearTimeout(i),s()};this.addTag(e,r)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const s=this.myIFrame.doc.createElement("script");s.type="text/javascript",s.async=!0,s.src=e,s.onload=s.onreadystatechange=function(){const i=s.readyState;(!i||i==="loaded"||i==="complete")&&(s.onload=s.onreadystatechange=null,s.parentNode&&s.parentNode.removeChild(s),n())},s.onerror=()=>{Xe("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(s)}catch{}},Math.floor(1))}}/**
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
 */const Z0=16384,eC=45e3;let oo=null;typeof MozWebSocket<"u"?oo=MozWebSocket:typeof WebSocket<"u"&&(oo=WebSocket);class Lt{constructor(e,n,s,i,r,o,a){this.connId=e,this.applicationId=s,this.appCheckToken=i,this.authToken=r,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=cr(this.connId),this.stats_=ic(n),this.connURL=Lt.connectionURL_(n,o,a,i,s),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,s,i,r){const o={};return o[Sp]=sc,typeof location<"u"&&location.hostname&&kp.test(location.hostname)&&(o[Tp]=xp),n&&(o[Ip]=n),s&&(o[Ap]=s),i&&(o[ul]=i),r&&(o[Rp]=r),Op(e,Pp,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,rs.set("previous_websocket_failure",!0);try{let s;Ky(),this.mySock=new oo(this.connURL,[],s)}catch(s){this.log_("Error instantiating WebSocket.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=s=>{this.handleIncomingFrame(s)},this.mySock.onerror=s=>{this.log_("WebSocket error.  Closing connection.");const i=s.message||s.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){Lt.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,s=navigator.userAgent.match(n);s&&s.length>1&&parseFloat(s[1])<4.4&&(e=!0)}return!e&&oo!==null&&!Lt.forceDisallow_}static previouslyFailed(){return rs.isInMemoryStorage||rs.get("previous_websocket_failure")===!0}markConnectionHealthy(){rs.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const s=Wi(n);this.onMessage(s)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(D(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const s=this.extractFrameCount_(n);s!==null&&this.appendFrame_(s)}}send(e){this.resetKeepAlive();const n=Ye(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const s=Cp(n,Z0);s.length>1&&this.sendString_(String(s.length));for(let i=0;i<s.length;i++)this.sendString_(s[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(eC))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Lt.responsesRequiredToBeHealthy=2;Lt.healthyTimeout=3e4;/**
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
 */class zi{static get ALL_TRANSPORTS(){return[Ps,Lt]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}constructor(e){this.initTransports_(e)}initTransports_(e){const n=Lt&&Lt.isAvailable();let s=n&&!Lt.previouslyFailed();if(e.webSocketOnly&&(n||pt("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),s=!0),s)this.transports_=[Lt];else{const i=this.transports_=[];for(const r of zi.ALL_TRANSPORTS)r&&r.isAvailable()&&i.push(r);zi.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}zi.globalTransportInitialized_=!1;/**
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
 */const tC=6e4,nC=5e3,sC=10*1024,iC=100*1024,Ra="t",fh="d",rC="s",ph="r",oC="e",mh="o",gh="a",_h="n",yh="p",aC="h";class lC{constructor(e,n,s,i,r,o,a,l,c,u){this.id=e,this.repoInfo_=n,this.applicationId_=s,this.appCheckToken_=i,this.authToken_=r,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=u,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=cr("c:"+this.id+":"),this.transportManager_=new zi(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),s=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,s)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=xi(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>iC?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>sC?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Ra in e){const n=e[Ra];n===gh?this.upgradeIfSecondaryHealthy_():n===ph?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===mh&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=ai("t",e),s=ai("d",e);if(n==="c")this.onSecondaryControl_(s);else if(n==="d")this.pendingDataMessages.push(s);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:yh,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:gh,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:_h,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=ai("t",e),s=ai("d",e);n==="c"?this.onControl_(s):n==="d"&&this.onDataMessage_(s)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=ai(Ra,e);if(fh in e){const s=e[fh];if(n===aC){const i={...s};this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===_h){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===rC?this.onConnectionShutdown_(s):n===ph?this.onReset_(s):n===oC?cl("Server Error: "+s):n===mh?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):cl("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,s=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),sc!==s&&pt("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),s=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,s),xi(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(tC))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):xi(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(nC))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:yh,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(rs.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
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
 */class Bp{put(e,n,s,i){}merge(e,n,s,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,s){}onDisconnectMerge(e,n,s){}onDisconnectCancel(e,n){}reportStats(e){}}/**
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
 */class Wp{constructor(e){this.allowedEvents_=e,this.listeners_={},D(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const s=[...this.listeners_[e]];for(let i=0;i<s.length;i++)s[i].callback.apply(s[i].context,n)}}on(e,n,s){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:s});const i=this.getInitialEvent(e);i&&n.apply(s,i)}off(e,n,s){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let r=0;r<i.length;r++)if(i[r].callback===n&&(!s||s===i[r].context)){i.splice(r,1);return}}validateEventType_(e){D(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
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
 */class ao extends Wp{static getInstance(){return new ao}constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!jl()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}getInitialEvent(e){return D(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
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
 */const vh=32,bh=768;class Te{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let s=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[s]=this.pieces_[i],s++);this.pieces_.length=s,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function be(){return new Te("")}function ue(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function Bn(t){return t.pieces_.length-t.pieceNum_}function Pe(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new Te(t.pieces_,e)}function oc(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function cC(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function Ki(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function Hp(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new Te(e,0)}function We(t,e){const n=[];for(let s=t.pieceNum_;s<t.pieces_.length;s++)n.push(t.pieces_[s]);if(e instanceof Te)for(let s=e.pieceNum_;s<e.pieces_.length;s++)n.push(e.pieces_[s]);else{const s=e.split("/");for(let i=0;i<s.length;i++)s[i].length>0&&n.push(s[i])}return new Te(n,0)}function de(t){return t.pieceNum_>=t.pieces_.length}function dt(t,e){const n=ue(t),s=ue(e);if(n===null)return e;if(n===s)return dt(Pe(t),Pe(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function uC(t,e){const n=Ki(t,0),s=Ki(e,0);for(let i=0;i<n.length&&i<s.length;i++){const r=bs(n[i],s[i]);if(r!==0)return r}return n.length===s.length?0:n.length<s.length?-1:1}function ac(t,e){if(Bn(t)!==Bn(e))return!1;for(let n=t.pieceNum_,s=e.pieceNum_;n<=t.pieces_.length;n++,s++)if(t.pieces_[n]!==e.pieces_[s])return!1;return!0}function At(t,e){let n=t.pieceNum_,s=e.pieceNum_;if(Bn(t)>Bn(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[s])return!1;++n,++s}return!0}class hC{constructor(e,n){this.errorPrefix_=n,this.parts_=Ki(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let s=0;s<this.parts_.length;s++)this.byteLength_+=Bo(this.parts_[s]);Vp(this)}}function dC(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=Bo(e),Vp(t)}function fC(t){const e=t.parts_.pop();t.byteLength_-=Bo(e),t.parts_.length>0&&(t.byteLength_-=1)}function Vp(t){if(t.byteLength_>bh)throw new Error(t.errorPrefix_+"has a key path longer than "+bh+" bytes ("+t.byteLength_+").");if(t.parts_.length>vh)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+vh+") or object contains a cycle "+es(t))}function es(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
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
 */class lc extends Wp{static getInstance(){return new lc}constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const s=!document[e];s!==this.visible_&&(this.visible_=s,this.trigger("visible",s))},!1)}getInitialEvent(e){return D(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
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
 */const li=1e3,pC=60*5*1e3,wh=30*1e3,mC=1.3,gC=3e4,_C="server_kill",Ch=3;class _n extends Bp{constructor(e,n,s,i,r,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=s,this.onConnectStatus_=i,this.onServerInfoUpdate_=r,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=_n.nextPersistentConnectionId_++,this.log_=cr("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=li,this.maxReconnectDelay_=pC,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");lc.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&ao.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,s){const i=++this.requestNumber_,r={r:i,a:e,b:n};this.log_(Ye(r)),D(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(r),s&&(this.requestCBHash_[i]=s)}get(e){this.initConnection_();const n=new Ot,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const r=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(r),n.promise}listen(e,n,s,i){this.initConnection_();const r=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+r),this.listens.has(o)||this.listens.set(o,new Map),D(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),D(!this.listens.get(o).has(r),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:s};this.listens.get(o).set(r,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,s=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(s)})}sendListen_(e){const n=e.query,s=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+s+" for "+i);const r={p:s},o="q";e.tag&&(r.q=n._queryObject,r.t=e.tag),r.h=e.hashFn(),this.sendRequest(o,r,a=>{const l=a.d,c=a.s;_n.warnOnListenWarnings_(l,n),(this.listens.get(s)&&this.listens.get(s).get(i))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(s,i),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&Vt(e,"w")){const s=ds(e,"w");if(Array.isArray(s)&&~s.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',r=n._path.toString();pt(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${r} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||Xy(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=wh)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=Qy(e)?"auth":"gauth",s={cred:e};this.authOverride_===null?s.noauth=!0:typeof this.authOverride_=="object"&&(s.authvar=this.authOverride_),this.sendRequest(n,s,i=>{const r=i.s,o=i.d||"error";this.authToken_===e&&(r==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(r,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,s=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,s)})}unlisten(e,n){const s=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+s+" "+i),D(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(s,i)&&this.connected_&&this.sendUnlisten_(s,i,e._queryObject,n)}sendUnlisten_(e,n,s,i){this.log_("Unlisten on "+e+" for "+n);const r={p:e},o="n";i&&(r.q=s,r.t=i),this.sendRequest(o,r)}onDisconnectPut(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:s})}onDisconnectMerge(e,n,s){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,s):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:s})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,s,i){const r={p:n,d:s};this.log_("onDisconnect "+e,r),this.sendRequest(e,r,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,s,i){this.putInternal("p",e,n,s,i)}merge(e,n,s,i){this.putInternal("m",e,n,s,i)}putInternal(e,n,s,i,r){this.initConnection_();const o={p:n,d:s};r!==void 0&&(o.h=r),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,s=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,s,r=>{this.log_(n+" response",r),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(r.s,r.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,s=>{if(s.s!=="ok"){const r=s.d;this.log_("reportStats","Error sending stats: "+r)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Ye(e));const n=e.r,s=this.requestCBHash_[n];s&&(delete this.requestCBHash_[n],s(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):cl("Unrecognized action received from server: "+Ye(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){D(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=li,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=li,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>gC&&(this.reconnectDelay_=li),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=Math.max(0,new Date().getTime()-this.lastConnectionAttemptTime_);let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*mC)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),s=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+_n.nextConnectionId_++,r=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,s())},c=function(h){D(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(h)};this.realtime_={close:l,sendRequest:c};const u=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[h,d]=await Promise.all([this.authTokenProvider_.getToken(u),this.appCheckTokenProvider_.getToken(u)]);o?Xe("getToken() completed but was canceled"):(Xe("getToken() completed. Creating connection."),this.authToken_=h&&h.accessToken,this.appCheckToken_=d&&d.token,a=new lC(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,s,v=>{pt(v+" ("+this.repoInfo_.toString()+")"),this.interrupt(_C)},r))}catch(h){this.log_("Failed to get token: "+h),o||(this.repoInfo_.nodeAdmin&&pt(h),l())}}}interrupt(e){Xe("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){Xe("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Qr(this.interruptReasons_)&&(this.reconnectDelay_=li,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let s;n?s=n.map(r=>nc(r)).join("$"):s="default";const i=this.removeListen_(e,s);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const s=new Te(e).toString();let i;if(this.listens.has(s)){const r=this.listens.get(s);i=r.get(n),r.delete(n),r.size===0&&this.listens.delete(s)}else i=void 0;return i}onAuthRevoked_(e,n){Xe("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=Ch&&(this.reconnectDelay_=wh,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){Xe("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=Ch&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+yp.replace(/\./g,"-")]=1,jl()?e["framework.cordova"]=1:Af()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=ao.getInstance().currentlyOnline();return Qr(this.interruptReasons_)&&e}}_n.nextPersistentConnectionId_=0;_n.nextConnectionId_=0;/**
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
 */class Ko{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const s=new fe(Vs,e),i=new fe(Vs,n);return this.compare(s,i)!==0}minPost(){return fe.MIN}}/**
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
 */let Ir;class jp extends Ko{static get __EMPTY_NODE(){return Ir}static set __EMPTY_NODE(e){Ir=e}compare(e,n){return bs(e.name,n.name)}isDefinedOn(e){throw Js("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return fe.MIN}maxPost(){return new fe(_s,Ir)}makePost(e,n){return D(typeof e=="string","KeyIndex indexValue must always be a string."),new fe(e,Ir)}toString(){return".key"}}const Fs=new jp;/**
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
 */class Tr{constructor(e,n,s,i,r=null){this.isReverse_=i,this.resultGenerator_=r,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?s(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class Qe{constructor(e,n,s,i,r){this.key=e,this.value=n,this.color=s??Qe.RED,this.left=i??vt.EMPTY_NODE,this.right=r??vt.EMPTY_NODE}copy(e,n,s,i,r){return new Qe(e??this.key,n??this.value,s??this.color,i??this.left,r??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,s){let i=this;const r=s(e,i.key);return r<0?i=i.copy(null,null,null,i.left.insert(e,n,s),null):r===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,s)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return vt.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let s,i;if(s=this,n(e,s.key)<0)!s.left.isEmpty()&&!s.left.isRed_()&&!s.left.left.isRed_()&&(s=s.moveRedLeft_()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed_()&&(s=s.rotateRight_()),!s.right.isEmpty()&&!s.right.isRed_()&&!s.right.left.isRed_()&&(s=s.moveRedRight_()),n(e,s.key)===0){if(s.right.isEmpty())return vt.EMPTY_NODE;i=s.right.min_(),s=s.copy(i.key,i.value,null,null,s.right.removeMin_())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,Qe.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,Qe.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}Qe.RED=!0;Qe.BLACK=!1;class yC{copy(e,n,s,i,r){return this}insert(e,n,s){return new Qe(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class vt{constructor(e,n=vt.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new vt(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,Qe.BLACK,null,null))}remove(e){return new vt(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,Qe.BLACK,null,null))}get(e){let n,s=this.root_;for(;!s.isEmpty();){if(n=this.comparator_(e,s.key),n===0)return s.value;n<0?s=s.left:n>0&&(s=s.right)}return null}getPredecessorKey(e){let n,s=this.root_,i=null;for(;!s.isEmpty();)if(n=this.comparator_(e,s.key),n===0){if(s.left.isEmpty())return i?i.key:null;for(s=s.left;!s.right.isEmpty();)s=s.right;return s.key}else n<0?s=s.left:n>0&&(i=s,s=s.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Tr(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new Tr(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new Tr(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new Tr(this.root_,null,this.comparator_,!0,e)}}vt.EMPTY_NODE=new yC;/**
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
 */function vC(t,e){return bs(t.name,e.name)}function cc(t,e){return bs(t,e)}/**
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
 */let hl;function bC(t){hl=t}const zp=function(t){return typeof t=="number"?"number:"+Ep(t):"string:"+t},Kp=function(t){if(t.isLeafNode()){const e=t.val();D(typeof e=="string"||typeof e=="number"||typeof e=="object"&&Vt(e,".sv"),"Priority must be a string or number.")}else D(t===hl||t.isEmpty(),"priority of unexpected type.");D(t===hl||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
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
 */let Eh;class Je{static set __childrenNodeConstructor(e){Eh=e}static get __childrenNodeConstructor(){return Eh}constructor(e,n=Je.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,D(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),Kp(this.priorityNode_)}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new Je(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:Je.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return de(e)?this:ue(e)===".priority"?this.priorityNode_:Je.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:Je.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const s=ue(e);return s===null?n:n.isEmpty()&&s!==".priority"?this:(D(s!==".priority"||Bn(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(s,Je.__childrenNodeConstructor.EMPTY_NODE.updateChild(Pe(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+zp(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Ep(this.value_):e+=this.value_,this.lazyHash_=wp(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===Je.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof Je.__childrenNodeConstructor?-1:(D(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,s=typeof this.value_,i=Je.VALUE_TYPE_ORDER.indexOf(n),r=Je.VALUE_TYPE_ORDER.indexOf(s);return D(i>=0,"Unknown leaf type: "+n),D(r>=0,"Unknown leaf type: "+s),i===r?s==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:r-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}Je.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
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
 */let Gp,qp;function wC(t){Gp=t}function CC(t){qp=t}class EC extends Ko{compare(e,n){const s=e.node.getPriority(),i=n.node.getPriority(),r=s.compareTo(i);return r===0?bs(e.name,n.name):r}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return fe.MIN}maxPost(){return new fe(_s,new Je("[PRIORITY-POST]",qp))}makePost(e,n){const s=Gp(e);return new fe(n,new Je("[PRIORITY-POST]",s))}toString(){return".priority"}}const Le=new EC;/**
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
 */const SC=Math.log(2);class IC{constructor(e){const n=r=>parseInt(Math.log(r)/SC,10),s=r=>parseInt(Array(r+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=s(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const lo=function(t,e,n,s){t.sort(e);const i=function(l,c){const u=c-l;let h,d;if(u===0)return null;if(u===1)return h=t[l],d=n?n(h):h,new Qe(d,h.node,Qe.BLACK,null,null);{const v=parseInt(u/2,10)+l,y=i(l,v),_=i(v+1,c);return h=t[v],d=n?n(h):h,new Qe(d,h.node,Qe.BLACK,y,_)}},r=function(l){let c=null,u=null,h=t.length;const d=function(y,_){const b=h-y,k=h;h-=y;const B=i(b+1,k),V=t[b],G=n?n(V):V;v(new Qe(G,V.node,_,null,B))},v=function(y){c?(c.left=y,c=y):(u=y,c=y)};for(let y=0;y<l.count;++y){const _=l.nextBitIsOne(),b=Math.pow(2,l.count-(y+1));_?d(b,Qe.BLACK):(d(b,Qe.BLACK),d(b,Qe.RED))}return u},o=new IC(t.length),a=r(o);return new vt(s||e,a)};/**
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
 */let Pa;const Ts={};class mn{static get Default(){return D(Ts&&Le,"ChildrenNode.ts has not been loaded"),Pa=Pa||new mn({".priority":Ts},{".priority":Le}),Pa}constructor(e,n){this.indexes_=e,this.indexSet_=n}get(e){const n=ds(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof vt?n:null}hasIndex(e){return Vt(this.indexSet_,e.toString())}addIndex(e,n){D(e!==Fs,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const s=[];let i=!1;const r=n.getIterator(fe.Wrap);let o=r.getNext();for(;o;)i=i||e.isDefinedOn(o.node),s.push(o),o=r.getNext();let a;i?a=lo(s,e.getCompare()):a=Ts;const l=e.toString(),c={...this.indexSet_};c[l]=e;const u={...this.indexes_};return u[l]=a,new mn(u,c)}addToIndexes(e,n){const s=Xr(this.indexes_,(i,r)=>{const o=ds(this.indexSet_,r);if(D(o,"Missing index implementation for "+r),i===Ts)if(o.isDefinedOn(e.node)){const a=[],l=n.getIterator(fe.Wrap);let c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),lo(a,o.getCompare())}else return Ts;else{const a=n.get(e.name);let l=i;return a&&(l=l.remove(new fe(e.name,a))),l.insert(e,e.node)}});return new mn(s,this.indexSet_)}removeFromIndexes(e,n){const s=Xr(this.indexes_,i=>{if(i===Ts)return i;{const r=n.get(e.name);return r?i.remove(new fe(e.name,r)):i}});return new mn(s,this.indexSet_)}}/**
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
 */let ci;class X{static get EMPTY_NODE(){return ci||(ci=new X(new vt(cc),null,mn.Default))}constructor(e,n,s){this.children_=e,this.priorityNode_=n,this.indexMap_=s,this.lazyHash_=null,this.priorityNode_&&Kp(this.priorityNode_),this.children_.isEmpty()&&D(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}isLeafNode(){return!1}getPriority(){return this.priorityNode_||ci}updatePriority(e){return this.children_.isEmpty()?this:new X(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?ci:n}}getChild(e){const n=ue(e);return n===null?this:this.getImmediateChild(n).getChild(Pe(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(D(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const s=new fe(e,n);let i,r;n.isEmpty()?(i=this.children_.remove(e),r=this.indexMap_.removeFromIndexes(s,this.children_)):(i=this.children_.insert(e,n),r=this.indexMap_.addToIndexes(s,this.children_));const o=i.isEmpty()?ci:this.priorityNode_;return new X(i,o,r)}}updateChild(e,n){const s=ue(e);if(s===null)return n;{D(ue(e)!==".priority"||Bn(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(s).updateChild(Pe(e),n);return this.updateImmediateChild(s,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let s=0,i=0,r=!0;if(this.forEachChild(Le,(o,a)=>{n[o]=a.val(e),s++,r&&X.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):r=!1}),!e&&r&&i<2*s){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+zp(this.getPriority().val())+":"),this.forEachChild(Le,(n,s)=>{const i=s.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":wp(e)}return this.lazyHash_}getPredecessorChildName(e,n,s){const i=this.resolveIndex_(s);if(i){const r=i.getPredecessorKey(new fe(e,n));return r?r.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.minKey();return s&&s.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new fe(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const s=n.maxKey();return s&&s.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new fe(n,this.children_.get(n)):null}forEachChild(e,n){const s=this.resolveIndex_(e);return s?s.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,fe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)<0;)i.getNext(),r=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const s=this.resolveIndex_(n);if(s)return s.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,fe.Wrap);let r=i.peek();for(;r!=null&&n.compare(r,e)>0;)i.getNext(),r=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===ur?-1:0}withIndex(e){if(e===Fs||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new X(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===Fs||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const s=this.getIterator(Le),i=n.getIterator(Le);let r=s.getNext(),o=i.getNext();for(;r&&o;){if(r.name!==o.name||!r.node.equals(o.node))return!1;r=s.getNext(),o=i.getNext()}return r===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===Fs?null:this.indexMap_.get(e.toString())}}X.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class TC extends X{constructor(){super(new vt(cc),X.EMPTY_NODE,mn.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return X.EMPTY_NODE}isEmpty(){return!1}}const ur=new TC;Object.defineProperties(fe,{MIN:{value:new fe(Vs,X.EMPTY_NODE)},MAX:{value:new fe(_s,ur)}});jp.__EMPTY_NODE=X.EMPTY_NODE;Je.__childrenNodeConstructor=X;bC(ur);CC(ur);/**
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
 */const xC=!0;function Be(t,e=null){if(t===null)return X.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),D(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new Je(n,Be(e))}if(!(t instanceof Array)&&xC){const n=[];let s=!1;if(et(t,(o,a)=>{if(o.substring(0,1)!=="."){const l=Be(a);l.isEmpty()||(s=s||!l.getPriority().isEmpty(),n.push(new fe(o,l)))}}),n.length===0)return X.EMPTY_NODE;const r=lo(n,vC,o=>o.name,cc);if(s){const o=lo(n,Le.getCompare());return new X(r,Be(e),new mn({".priority":o},{".priority":Le}))}else return new X(r,Be(e),mn.Default)}else{let n=X.EMPTY_NODE;return et(t,(s,i)=>{if(Vt(t,s)&&s.substring(0,1)!=="."){const r=Be(i);(r.isLeafNode()||!r.isEmpty())&&(n=n.updateImmediateChild(s,r))}}),n.updatePriority(Be(e))}}wC(Be);/**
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
 */class kC extends Ko{constructor(e){super(),this.indexPath_=e,D(!de(e)&&ue(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const s=this.extractChild(e.node),i=this.extractChild(n.node),r=s.compareTo(i);return r===0?bs(e.name,n.name):r}makePost(e,n){const s=Be(e),i=X.EMPTY_NODE.updateChild(this.indexPath_,s);return new fe(n,i)}maxPost(){const e=X.EMPTY_NODE.updateChild(this.indexPath_,ur);return new fe(_s,e)}toString(){return Ki(this.indexPath_,0).join("/")}}/**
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
 */class AC extends Ko{compare(e,n){const s=e.node.compareTo(n.node);return s===0?bs(e.name,n.name):s}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return fe.MIN}maxPost(){return fe.MAX}makePost(e,n){const s=Be(e);return new fe(n,s)}toString(){return".value"}}const RC=new AC;/**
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
 */function Yp(t){return{type:"value",snapshotNode:t}}function js(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function Gi(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function qi(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function PC(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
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
 */class uc{constructor(e){this.index_=e}updateChild(e,n,s,i,r,o){D(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(s.getChild(i))&&a.isEmpty()===s.isEmpty()||(o!=null&&(s.isEmpty()?e.hasChild(n)?o.trackChildChange(Gi(n,a)):D(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(js(n,s)):o.trackChildChange(qi(n,s,a))),e.isLeafNode()&&s.isEmpty())?e:e.updateImmediateChild(n,s).withIndex(this.index_)}updateFullNode(e,n,s){return s!=null&&(e.isLeafNode()||e.forEachChild(Le,(i,r)=>{n.hasChild(i)||s.trackChildChange(Gi(i,r))}),n.isLeafNode()||n.forEachChild(Le,(i,r)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(r)||s.trackChildChange(qi(i,r,o))}else s.trackChildChange(js(i,r))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?X.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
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
 */class Yi{constructor(e){this.indexedFilter_=new uc(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Yi.getStartPost_(e),this.endPost_=Yi.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,s=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&s}updateChild(e,n,s,i,r,o){return this.matches(new fe(n,s))||(s=X.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,s,i,r,o)}updateFullNode(e,n,s){n.isLeafNode()&&(n=X.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(X.EMPTY_NODE);const r=this;return n.forEachChild(Le,(o,a)=>{r.matches(new fe(o,a))||(i=i.updateImmediateChild(o,X.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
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
 */class NC{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const s=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?s<=0:s<0},this.withinEndPost=n=>{const s=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?s<=0:s<0},this.rangedFilter_=new Yi(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,s,i,r,o){return this.rangedFilter_.matches(new fe(n,s))||(s=X.EMPTY_NODE),e.getImmediateChild(n).equals(s)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,s,i,r,o):this.fullLimitUpdateChild_(e,n,s,r,o)}updateFullNode(e,n,s){let i;if(n.isLeafNode()||n.isEmpty())i=X.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=X.EMPTY_NODE.withIndex(this.index_);let r;this.reverse_?r=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):r=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;r.hasNext()&&o<this.limit_;){const a=r.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(X.EMPTY_NODE);let r;this.reverse_?r=i.getReverseIterator(this.index_):r=i.getIterator(this.index_);let o=0;for(;r.hasNext();){const a=r.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,X.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,s)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,s,i,r){let o;if(this.reverse_){const h=this.index_.getCompare();o=(d,v)=>h(v,d)}else o=this.index_.getCompare();const a=e;D(a.numChildren()===this.limit_,"");const l=new fe(n,s),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),u=this.rangedFilter_.matches(l);if(a.hasChild(n)){const h=a.getImmediateChild(n);let d=i.getChildAfterChild(this.index_,c,this.reverse_);for(;d!=null&&(d.name===n||a.hasChild(d.name));)d=i.getChildAfterChild(this.index_,d,this.reverse_);const v=d==null?1:o(d,l);if(u&&!s.isEmpty()&&v>=0)return r!=null&&r.trackChildChange(qi(n,s,h)),a.updateImmediateChild(n,s);{r!=null&&r.trackChildChange(Gi(n,h));const _=a.updateImmediateChild(n,X.EMPTY_NODE);return d!=null&&this.rangedFilter_.matches(d)?(r!=null&&r.trackChildChange(js(d.name,d.node)),_.updateImmediateChild(d.name,d.node)):_}}else return s.isEmpty()?e:u&&o(c,l)>=0?(r!=null&&(r.trackChildChange(Gi(c.name,c.node)),r.trackChildChange(js(n,s))),a.updateImmediateChild(n,s).updateImmediateChild(c.name,X.EMPTY_NODE)):e}}/**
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
 */class hc{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=Le}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return D(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return D(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:Vs}hasEnd(){return this.endSet_}getIndexEndValue(){return D(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return D(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:_s}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return D(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===Le}copy(){const e=new hc;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function MC(t){return t.loadsAllData()?new uc(t.getIndex()):t.hasLimit()?new NC(t):new Yi(t)}function Sh(t){const e={};if(t.isDefault())return e;let n;if(t.index_===Le?n="$priority":t.index_===RC?n="$value":t.index_===Fs?n="$key":(D(t.index_ instanceof kC,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Ye(n),t.startSet_){const s=t.startAfterSet_?"startAfter":"startAt";e[s]=Ye(t.indexStartValue_),t.startNameSet_&&(e[s]+=","+Ye(t.indexStartName_))}if(t.endSet_){const s=t.endBeforeSet_?"endBefore":"endAt";e[s]=Ye(t.indexEndValue_),t.endNameSet_&&(e[s]+=","+Ye(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function Ih(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==Le&&(e.i=t.index_.toString()),e}/**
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
 */class co extends Bp{reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(D(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}constructor(e,n,s,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=s,this.appCheckTokenProvider_=i,this.log_=cr("p:rest:"),this.listens_={}}listen(e,n,s,i){const r=e._path.toString();this.log_("Listen called for "+r+" "+e._queryIdentifier);const o=co.getListenId_(e,s),a={};this.listens_[o]=a;const l=Sh(e._queryParams);this.restRequest_(r+".json",l,(c,u)=>{let h=u;if(c===404&&(h=null,c=null),c===null&&this.onDataUpdate_(r,h,!1,s),ds(this.listens_,o)===a){let d;c?c===401?d="permission_denied":d="rest_error:"+c:d="ok",i(d,null)}})}unlisten(e,n){const s=co.getListenId_(e,n);delete this.listens_[s]}get(e){const n=Sh(e._queryParams),s=e._path.toString(),i=new Ot;return this.restRequest_(s+".json",n,(r,o)=>{let a=o;r===404&&(a=null,r=null),r===null?(this.onDataUpdate_(s,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},s){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,r])=>{i&&i.accessToken&&(n.auth=i.accessToken),r&&r.token&&(n.ac=r.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+Qs(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(s&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=Wi(a.responseText)}catch{pt("Failed to parse JSON response for "+o+": "+a.responseText)}s(null,l)}else a.status!==401&&a.status!==404&&pt("Got unsuccessful REST response for "+o+" Status: "+a.status),s(a.status);s=null}},a.open("GET",o,!0),a.send()})}}/**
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
 */class OC{constructor(){this.rootNode_=X.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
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
 */function uo(){return{value:null,children:new Map}}function ti(t,e,n){if(de(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const s=ue(e);t.children.has(s)||t.children.set(s,uo());const i=t.children.get(s);e=Pe(e),ti(i,e,n)}}function dl(t,e){if(de(e))return t.value=null,t.children.clear(),!0;if(t.value!==null){if(t.value.isLeafNode())return!1;{const n=t.value;return t.value=null,n.forEachChild(Le,(s,i)=>{ti(t,new Te(s),i)}),dl(t,e)}}else if(t.children.size>0){const n=ue(e);return e=Pe(e),t.children.has(n)&&dl(t.children.get(n),e)&&t.children.delete(n),t.children.size===0}else return!0}function fl(t,e,n){t.value!==null?n(e,t.value):DC(t,(s,i)=>{const r=new Te(e.toString()+"/"+s);fl(i,r,n)})}function DC(t,e){t.children.forEach((n,s)=>{e(s,n)})}/**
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
 */class LC{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n={...e};return this.last_&&et(this.last_,(s,i)=>{n[s]=n[s]-i}),this.last_=e,n}}/**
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
 */const Th=10*1e3,FC=30*1e3,UC=5*60*1e3;class $C{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new LC(e);const s=Th+(FC-Th)*Math.random();xi(this.reportStats_.bind(this),Math.floor(s))}reportStats_(){const e=this.statsListener_.get(),n={};let s=!1;et(e,(i,r)=>{r>0&&Vt(this.statsToReport_,i)&&(n[i]=r,s=!0)}),s&&this.server_.reportStats(n),xi(this.reportStats_.bind(this),Math.floor(Math.random()*2*UC))}}/**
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
 */var Ft;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(Ft||(Ft={}));function dc(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function fc(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function pc(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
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
 */class ho{constructor(e,n,s){this.path=e,this.affectedTree=n,this.revert=s,this.type=Ft.ACK_USER_WRITE,this.source=dc()}operationForChild(e){if(de(this.path)){if(this.affectedTree.value!=null)return D(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new Te(e));return new ho(be(),n,this.revert)}}else return D(ue(this.path)===e,"operationForChild called for unrelated child."),new ho(Pe(this.path),this.affectedTree,this.revert)}}/**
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
 */class Ji{constructor(e,n){this.source=e,this.path=n,this.type=Ft.LISTEN_COMPLETE}operationForChild(e){return de(this.path)?new Ji(this.source,be()):new Ji(this.source,Pe(this.path))}}/**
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
 */class ys{constructor(e,n,s){this.source=e,this.path=n,this.snap=s,this.type=Ft.OVERWRITE}operationForChild(e){return de(this.path)?new ys(this.source,be(),this.snap.getImmediateChild(e)):new ys(this.source,Pe(this.path),this.snap)}}/**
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
 */class zs{constructor(e,n,s){this.source=e,this.path=n,this.children=s,this.type=Ft.MERGE}operationForChild(e){if(de(this.path)){const n=this.children.subtree(new Te(e));return n.isEmpty()?null:n.value?new ys(this.source,be(),n.value):new zs(this.source,be(),n)}else return D(ue(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new zs(this.source,Pe(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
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
 */class Wn{constructor(e,n,s){this.node_=e,this.fullyInitialized_=n,this.filtered_=s}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(de(e))return this.isFullyInitialized()&&!this.filtered_;const n=ue(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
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
 */class BC{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function WC(t,e,n,s){const i=[],r=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&r.push(PC(o.childName,o.snapshotNode))}),ui(t,i,"child_removed",e,s,n),ui(t,i,"child_added",e,s,n),ui(t,i,"child_moved",r,s,n),ui(t,i,"child_changed",e,s,n),ui(t,i,"value",e,s,n),i}function ui(t,e,n,s,i,r){const o=s.filter(a=>a.type===n);o.sort((a,l)=>VC(t,a,l)),o.forEach(a=>{const l=HC(t,a,r);i.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,t.query_))})})}function HC(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function VC(t,e,n){if(e.childName==null||n.childName==null)throw Js("Should only compare child_ events.");const s=new fe(e.childName,e.snapshotNode),i=new fe(n.childName,n.snapshotNode);return t.index_.compare(s,i)}/**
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
 */function Go(t,e){return{eventCache:t,serverCache:e}}function ki(t,e,n,s){return Go(new Wn(e,n,s),t.serverCache)}function Jp(t,e,n,s){return Go(t.eventCache,new Wn(e,n,s))}function fo(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function vs(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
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
 */let Na;const jC=()=>(Na||(Na=new vt(A0)),Na);class Me{static fromObject(e){let n=new Me(null);return et(e,(s,i)=>{n=n.set(new Te(s),i)}),n}constructor(e,n=jC()){this.value=e,this.children=n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:be(),value:this.value};if(de(e))return null;{const s=ue(e),i=this.children.get(s);if(i!==null){const r=i.findRootMostMatchingPathAndValue(Pe(e),n);return r!=null?{path:We(new Te(s),r.path),value:r.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(de(e))return this;{const n=ue(e),s=this.children.get(n);return s!==null?s.subtree(Pe(e)):new Me(null)}}set(e,n){if(de(e))return new Me(n,this.children);{const s=ue(e),r=(this.children.get(s)||new Me(null)).set(Pe(e),n),o=this.children.insert(s,r);return new Me(this.value,o)}}remove(e){if(de(e))return this.children.isEmpty()?new Me(null):new Me(null,this.children);{const n=ue(e),s=this.children.get(n);if(s){const i=s.remove(Pe(e));let r;return i.isEmpty()?r=this.children.remove(n):r=this.children.insert(n,i),this.value===null&&r.isEmpty()?new Me(null):new Me(this.value,r)}else return this}}get(e){if(de(e))return this.value;{const n=ue(e),s=this.children.get(n);return s?s.get(Pe(e)):null}}setTree(e,n){if(de(e))return n;{const s=ue(e),r=(this.children.get(s)||new Me(null)).setTree(Pe(e),n);let o;return r.isEmpty()?o=this.children.remove(s):o=this.children.insert(s,r),new Me(this.value,o)}}fold(e){return this.fold_(be(),e)}fold_(e,n){const s={};return this.children.inorderTraversal((i,r)=>{s[i]=r.fold_(We(e,i),n)}),n(e,this.value,s)}findOnPath(e,n){return this.findOnPath_(e,be(),n)}findOnPath_(e,n,s){const i=this.value?s(n,this.value):!1;if(i)return i;if(de(e))return null;{const r=ue(e),o=this.children.get(r);return o?o.findOnPath_(Pe(e),We(n,r),s):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,be(),n)}foreachOnPath_(e,n,s){if(de(e))return this;{this.value&&s(n,this.value);const i=ue(e),r=this.children.get(i);return r?r.foreachOnPath_(Pe(e),We(n,i),s):new Me(null)}}foreach(e){this.foreach_(be(),e)}foreach_(e,n){this.children.inorderTraversal((s,i)=>{i.foreach_(We(e,s),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,s)=>{s.value&&e(n,s.value)})}}/**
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
 */class Wt{constructor(e){this.writeTree_=e}static empty(){return new Wt(new Me(null))}}function Ai(t,e,n){if(de(e))return new Wt(new Me(n));{const s=t.writeTree_.findRootMostValueAndPath(e);if(s!=null){const i=s.path;let r=s.value;const o=dt(i,e);return r=r.updateChild(o,n),new Wt(t.writeTree_.set(i,r))}else{const i=new Me(n),r=t.writeTree_.setTree(e,i);return new Wt(r)}}}function pl(t,e,n){let s=t;return et(n,(i,r)=>{s=Ai(s,We(e,i),r)}),s}function xh(t,e){if(de(e))return Wt.empty();{const n=t.writeTree_.setTree(e,new Me(null));return new Wt(n)}}function ml(t,e){return ws(t,e)!=null}function ws(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(dt(n.path,e)):null}function kh(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(Le,(s,i)=>{e.push(new fe(s,i))}):t.writeTree_.children.inorderTraversal((s,i)=>{i.value!=null&&e.push(new fe(s,i.value))}),e}function Dn(t,e){if(de(e))return t;{const n=ws(t,e);return n!=null?new Wt(new Me(n)):new Wt(t.writeTree_.subtree(e))}}function gl(t){return t.writeTree_.isEmpty()}function Ks(t,e){return Qp(be(),t.writeTree_,e)}function Qp(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let s=null;return e.children.inorderTraversal((i,r)=>{i===".priority"?(D(r.value!==null,"Priority writes must always be leaf nodes"),s=r.value):n=Qp(We(t,i),r,n)}),!n.getChild(t).isEmpty()&&s!==null&&(n=n.updateChild(We(t,".priority"),s)),n}}/**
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
 */function qo(t,e){return tm(e,t)}function zC(t,e,n,s,i){D(s>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:s,visible:i}),i&&(t.visibleWrites=Ai(t.visibleWrites,e,n)),t.lastWriteId=s}function KC(t,e,n,s){D(s>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:s,visible:!0}),t.visibleWrites=pl(t.visibleWrites,e,n),t.lastWriteId=s}function GC(t,e){for(let n=0;n<t.allWrites.length;n++){const s=t.allWrites[n];if(s.writeId===e)return s}return null}function qC(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);D(n>=0,"removeWrite called with nonexistent writeId.");const s=t.allWrites[n];t.allWrites.splice(n,1);let i=s.visible,r=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&YC(a,s.path)?i=!1:At(s.path,a.path)&&(r=!0)),o--}if(i){if(r)return JC(t),!0;if(s.snap)t.visibleWrites=xh(t.visibleWrites,s.path);else{const a=s.children;et(a,l=>{t.visibleWrites=xh(t.visibleWrites,We(s.path,l))})}return!0}else return!1}function YC(t,e){if(t.snap)return At(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&At(We(t.path,n),e))return!0;return!1}function JC(t){t.visibleWrites=Xp(t.allWrites,QC,be()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function QC(t){return t.visible}function Xp(t,e,n){let s=Wt.empty();for(let i=0;i<t.length;++i){const r=t[i];if(e(r)){const o=r.path;let a;if(r.snap)At(n,o)?(a=dt(n,o),s=Ai(s,a,r.snap)):At(o,n)&&(a=dt(o,n),s=Ai(s,be(),r.snap.getChild(a)));else if(r.children){if(At(n,o))a=dt(n,o),s=pl(s,a,r.children);else if(At(o,n))if(a=dt(o,n),de(a))s=pl(s,be(),r.children);else{const l=ds(r.children,ue(a));if(l){const c=l.getChild(Pe(a));s=Ai(s,be(),c)}}}else throw Js("WriteRecord should have .snap or .children")}}return s}function Zp(t,e,n,s,i){if(!s&&!i){const r=ws(t.visibleWrites,e);if(r!=null)return r;{const o=Dn(t.visibleWrites,e);if(gl(o))return n;if(n==null&&!ml(o,be()))return null;{const a=n||X.EMPTY_NODE;return Ks(o,a)}}}else{const r=Dn(t.visibleWrites,e);if(!i&&gl(r))return n;if(!i&&n==null&&!ml(r,be()))return null;{const o=function(c){return(c.visible||i)&&(!s||!~s.indexOf(c.writeId))&&(At(c.path,e)||At(e,c.path))},a=Xp(t.allWrites,o,e),l=n||X.EMPTY_NODE;return Ks(a,l)}}}function XC(t,e,n){let s=X.EMPTY_NODE;const i=ws(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(Le,(r,o)=>{s=s.updateImmediateChild(r,o)}),s;if(n){const r=Dn(t.visibleWrites,e);return n.forEachChild(Le,(o,a)=>{const l=Ks(Dn(r,new Te(o)),a);s=s.updateImmediateChild(o,l)}),kh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}else{const r=Dn(t.visibleWrites,e);return kh(r).forEach(o=>{s=s.updateImmediateChild(o.name,o.node)}),s}}function ZC(t,e,n,s,i){D(s||i,"Either existingEventSnap or existingServerSnap must exist");const r=We(e,n);if(ml(t.visibleWrites,r))return null;{const o=Dn(t.visibleWrites,r);return gl(o)?i.getChild(n):Ks(o,i.getChild(n))}}function eE(t,e,n,s){const i=We(e,n),r=ws(t.visibleWrites,i);if(r!=null)return r;if(s.isCompleteForChild(n)){const o=Dn(t.visibleWrites,i);return Ks(o,s.getNode().getImmediateChild(n))}else return null}function tE(t,e){return ws(t.visibleWrites,e)}function nE(t,e,n,s,i,r,o){let a;const l=Dn(t.visibleWrites,e),c=ws(l,be());if(c!=null)a=c;else if(n!=null)a=Ks(l,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const u=[],h=o.getCompare(),d=r?a.getReverseIteratorFrom(s,o):a.getIteratorFrom(s,o);let v=d.getNext();for(;v&&u.length<i;)h(v,s)!==0&&u.push(v),v=d.getNext();return u}else return[]}function sE(){return{visibleWrites:Wt.empty(),allWrites:[],lastWriteId:-1}}function po(t,e,n,s){return Zp(t.writeTree,t.treePath,e,n,s)}function mc(t,e){return XC(t.writeTree,t.treePath,e)}function Ah(t,e,n,s){return ZC(t.writeTree,t.treePath,e,n,s)}function mo(t,e){return tE(t.writeTree,We(t.treePath,e))}function iE(t,e,n,s,i,r){return nE(t.writeTree,t.treePath,e,n,s,i,r)}function gc(t,e,n){return eE(t.writeTree,t.treePath,e,n)}function em(t,e){return tm(We(t.treePath,e),t.writeTree)}function tm(t,e){return{treePath:t,writeTree:e}}/**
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
 */class rE{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,s=e.childName;D(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),D(s!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(s);if(i){const r=i.type;if(n==="child_added"&&r==="child_removed")this.changeMap.set(s,qi(s,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&r==="child_added")this.changeMap.delete(s);else if(n==="child_removed"&&r==="child_changed")this.changeMap.set(s,Gi(s,i.oldSnap));else if(n==="child_changed"&&r==="child_added")this.changeMap.set(s,js(s,e.snapshotNode));else if(n==="child_changed"&&r==="child_changed")this.changeMap.set(s,qi(s,e.snapshotNode,i.oldSnap));else throw Js("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(s,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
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
 */class oE{getCompleteChild(e){return null}getChildAfterChild(e,n,s){return null}}const nm=new oE;class _c{constructor(e,n,s=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=s}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const s=this.optCompleteServerCache_!=null?new Wn(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return gc(this.writes_,e,s)}}getChildAfterChild(e,n,s){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:vs(this.viewCache_),r=iE(this.writes_,i,n,1,s,e);return r.length===0?null:r[0]}}/**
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
 */function aE(t){return{filter:t}}function lE(t,e){D(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),D(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function cE(t,e,n,s,i){const r=new rE;let o,a;if(n.type===Ft.OVERWRITE){const c=n;c.source.fromUser?o=_l(t,e,c.path,c.snap,s,i,r):(D(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!de(c.path),o=go(t,e,c.path,c.snap,s,i,a,r))}else if(n.type===Ft.MERGE){const c=n;c.source.fromUser?o=hE(t,e,c.path,c.children,s,i,r):(D(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=yl(t,e,c.path,c.children,s,i,a,r))}else if(n.type===Ft.ACK_USER_WRITE){const c=n;c.revert?o=pE(t,e,c.path,s,i,r):o=dE(t,e,c.path,c.affectedTree,s,i,r)}else if(n.type===Ft.LISTEN_COMPLETE)o=fE(t,e,n.path,s,r);else throw Js("Unknown operation type: "+n.type);const l=r.getChanges();return uE(e,o,l),{viewCache:o,changes:l}}function uE(t,e,n){const s=e.eventCache;if(s.isFullyInitialized()){const i=s.getNode().isLeafNode()||s.getNode().isEmpty(),r=fo(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!s.getNode().equals(r)||!s.getNode().getPriority().equals(r.getPriority()))&&n.push(Yp(fo(e)))}}function sm(t,e,n,s,i,r){const o=e.eventCache;if(mo(s,n)!=null)return e;{let a,l;if(de(n))if(D(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=vs(e),u=c instanceof X?c:X.EMPTY_NODE,h=mc(s,u);a=t.filter.updateFullNode(e.eventCache.getNode(),h,r)}else{const c=po(s,vs(e));a=t.filter.updateFullNode(e.eventCache.getNode(),c,r)}else{const c=ue(n);if(c===".priority"){D(Bn(n)===1,"Can't have a priority with additional path components");const u=o.getNode();l=e.serverCache.getNode();const h=Ah(s,n,u,l);h!=null?a=t.filter.updatePriority(u,h):a=o.getNode()}else{const u=Pe(n);let h;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();const d=Ah(s,n,o.getNode(),l);d!=null?h=o.getNode().getImmediateChild(c).updateChild(u,d):h=o.getNode().getImmediateChild(c)}else h=gc(s,c,e.serverCache);h!=null?a=t.filter.updateChild(o.getNode(),c,h,u,i,r):a=o.getNode()}}return ki(e,a,o.isFullyInitialized()||de(n),t.filter.filtersNodes())}}function go(t,e,n,s,i,r,o,a){const l=e.serverCache;let c;const u=o?t.filter:t.filter.getIndexedFilter();if(de(n))c=u.updateFullNode(l.getNode(),s,null);else if(u.filtersNodes()&&!l.isFiltered()){const v=l.getNode().updateChild(n,s);c=u.updateFullNode(l.getNode(),v,null)}else{const v=ue(n);if(!l.isCompleteForPath(n)&&Bn(n)>1)return e;const y=Pe(n),b=l.getNode().getImmediateChild(v).updateChild(y,s);v===".priority"?c=u.updatePriority(l.getNode(),b):c=u.updateChild(l.getNode(),v,b,y,nm,null)}const h=Jp(e,c,l.isFullyInitialized()||de(n),u.filtersNodes()),d=new _c(i,h,r);return sm(t,h,n,i,d,a)}function _l(t,e,n,s,i,r,o){const a=e.eventCache;let l,c;const u=new _c(i,e,r);if(de(n))c=t.filter.updateFullNode(e.eventCache.getNode(),s,o),l=ki(e,c,!0,t.filter.filtersNodes());else{const h=ue(n);if(h===".priority")c=t.filter.updatePriority(e.eventCache.getNode(),s),l=ki(e,c,a.isFullyInitialized(),a.isFiltered());else{const d=Pe(n),v=a.getNode().getImmediateChild(h);let y;if(de(d))y=s;else{const _=u.getCompleteChild(h);_!=null?oc(d)===".priority"&&_.getChild(Hp(d)).isEmpty()?y=_:y=_.updateChild(d,s):y=X.EMPTY_NODE}if(v.equals(y))l=e;else{const _=t.filter.updateChild(a.getNode(),h,y,d,u,o);l=ki(e,_,a.isFullyInitialized(),t.filter.filtersNodes())}}}return l}function Rh(t,e){return t.eventCache.isCompleteForChild(e)}function hE(t,e,n,s,i,r,o){let a=e;return s.foreach((l,c)=>{const u=We(n,l);Rh(e,ue(u))&&(a=_l(t,a,u,c,i,r,o))}),s.foreach((l,c)=>{const u=We(n,l);Rh(e,ue(u))||(a=_l(t,a,u,c,i,r,o))}),a}function Ph(t,e,n){return n.foreach((s,i)=>{e=e.updateChild(s,i)}),e}function yl(t,e,n,s,i,r,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;de(n)?c=s:c=new Me(null).setTree(n,s);const u=e.serverCache.getNode();return c.children.inorderTraversal((h,d)=>{if(u.hasChild(h)){const v=e.serverCache.getNode().getImmediateChild(h),y=Ph(t,v,d);l=go(t,l,new Te(h),y,i,r,o,a)}}),c.children.inorderTraversal((h,d)=>{const v=!e.serverCache.isCompleteForChild(h)&&d.value===null;if(!u.hasChild(h)&&!v){const y=e.serverCache.getNode().getImmediateChild(h),_=Ph(t,y,d);l=go(t,l,new Te(h),_,i,r,o,a)}}),l}function dE(t,e,n,s,i,r,o){if(mo(i,n)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(s.value!=null){if(de(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return go(t,e,n,l.getNode().getChild(n),i,r,a,o);if(de(n)){let c=new Me(null);return l.getNode().forEachChild(Fs,(u,h)=>{c=c.set(new Te(u),h)}),yl(t,e,n,c,i,r,a,o)}else return e}else{let c=new Me(null);return s.foreach((u,h)=>{const d=We(n,u);l.isCompleteForPath(d)&&(c=c.set(u,l.getNode().getChild(d)))}),yl(t,e,n,c,i,r,a,o)}}function fE(t,e,n,s,i){const r=e.serverCache,o=Jp(e,r.getNode(),r.isFullyInitialized()||de(n),r.isFiltered());return sm(t,o,n,s,nm,i)}function pE(t,e,n,s,i,r){let o;if(mo(s,n)!=null)return e;{const a=new _c(s,e,i),l=e.eventCache.getNode();let c;if(de(n)||ue(n)===".priority"){let u;if(e.serverCache.isFullyInitialized())u=po(s,vs(e));else{const h=e.serverCache.getNode();D(h instanceof X,"serverChildren would be complete if leaf node"),u=mc(s,h)}u=u,c=t.filter.updateFullNode(l,u,r)}else{const u=ue(n);let h=gc(s,u,e.serverCache);h==null&&e.serverCache.isCompleteForChild(u)&&(h=l.getImmediateChild(u)),h!=null?c=t.filter.updateChild(l,u,h,Pe(n),a,r):e.eventCache.getNode().hasChild(u)?c=t.filter.updateChild(l,u,X.EMPTY_NODE,Pe(n),a,r):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=po(s,vs(e)),o.isLeafNode()&&(c=t.filter.updateFullNode(c,o,r)))}return o=e.serverCache.isFullyInitialized()||mo(s,be())!=null,ki(e,c,o,t.filter.filtersNodes())}}/**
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
 */class mE{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const s=this.query_._queryParams,i=new uc(s.getIndex()),r=MC(s);this.processor_=aE(r);const o=n.serverCache,a=n.eventCache,l=i.updateFullNode(X.EMPTY_NODE,o.getNode(),null),c=r.updateFullNode(X.EMPTY_NODE,a.getNode(),null),u=new Wn(l,o.isFullyInitialized(),i.filtersNodes()),h=new Wn(c,a.isFullyInitialized(),r.filtersNodes());this.viewCache_=Go(h,u),this.eventGenerator_=new BC(this.query_)}get query(){return this.query_}}function gE(t){return t.viewCache_.serverCache.getNode()}function _E(t){return fo(t.viewCache_)}function yE(t,e){const n=vs(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!de(e)&&!n.getImmediateChild(ue(e)).isEmpty())?n.getChild(e):null}function Nh(t){return t.eventRegistrations_.length===0}function vE(t,e){t.eventRegistrations_.push(e)}function Mh(t,e,n){const s=[];if(n){D(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(r=>{const o=r.createCancelEvent(n,i);o&&s.push(o)})}if(e){let i=[];for(let r=0;r<t.eventRegistrations_.length;++r){const o=t.eventRegistrations_[r];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(r+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return s}function Oh(t,e,n,s){e.type===Ft.MERGE&&e.source.queryId!==null&&(D(vs(t.viewCache_),"We should always have a full cache before handling merges"),D(fo(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,r=cE(t.processor_,i,e,n,s);return lE(t.processor_,r.viewCache),D(r.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=r.viewCache,im(t,r.changes,r.viewCache.eventCache.getNode(),null)}function bE(t,e){const n=t.viewCache_.eventCache,s=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(Le,(r,o)=>{s.push(js(r,o))}),n.isFullyInitialized()&&s.push(Yp(n.getNode())),im(t,s,n.getNode(),e)}function im(t,e,n,s){const i=s?[s]:t.eventRegistrations_;return WC(t.eventGenerator_,e,n,i)}/**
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
 */let _o;class rm{constructor(){this.views=new Map}}function wE(t){D(!_o,"__referenceConstructor has already been defined"),_o=t}function CE(){return D(_o,"Reference.ts has not been loaded"),_o}function EE(t){return t.views.size===0}function yc(t,e,n,s){const i=e.source.queryId;if(i!==null){const r=t.views.get(i);return D(r!=null,"SyncTree gave us an op for an invalid query."),Oh(r,e,n,s)}else{let r=[];for(const o of t.views.values())r=r.concat(Oh(o,e,n,s));return r}}function om(t,e,n,s,i){const r=e._queryIdentifier,o=t.views.get(r);if(!o){let a=po(n,i?s:null),l=!1;a?l=!0:s instanceof X?(a=mc(n,s),l=!1):(a=X.EMPTY_NODE,l=!1);const c=Go(new Wn(a,l,!1),new Wn(s,i,!1));return new mE(e,c)}return o}function SE(t,e,n,s,i,r){const o=om(t,e,s,i,r);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),vE(o,n),bE(o,n)}function IE(t,e,n,s){const i=e._queryIdentifier,r=[];let o=[];const a=Hn(t);if(i==="default")for(const[l,c]of t.views.entries())o=o.concat(Mh(c,n,s)),Nh(c)&&(t.views.delete(l),c.query._queryParams.loadsAllData()||r.push(c.query));else{const l=t.views.get(i);l&&(o=o.concat(Mh(l,n,s)),Nh(l)&&(t.views.delete(i),l.query._queryParams.loadsAllData()||r.push(l.query)))}return a&&!Hn(t)&&r.push(new(CE())(e._repo,e._path)),{removed:r,events:o}}function am(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function Ln(t,e){let n=null;for(const s of t.views.values())n=n||yE(s,e);return n}function lm(t,e){if(e._queryParams.loadsAllData())return Yo(t);{const s=e._queryIdentifier;return t.views.get(s)}}function cm(t,e){return lm(t,e)!=null}function Hn(t){return Yo(t)!=null}function Yo(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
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
 */let yo;function TE(t){D(!yo,"__referenceConstructor has already been defined"),yo=t}function xE(){return D(yo,"Reference.ts has not been loaded"),yo}let kE=1;class Dh{constructor(e){this.listenProvider_=e,this.syncPointTree_=new Me(null),this.pendingWriteTree_=sE(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function vc(t,e,n,s,i){return zC(t.pendingWriteTree_,e,n,s,i),i?ni(t,new ys(dc(),e,n)):[]}function AE(t,e,n,s){KC(t.pendingWriteTree_,e,n,s);const i=Me.fromObject(n);return ni(t,new zs(dc(),e,i))}function Rn(t,e,n=!1){const s=GC(t.pendingWriteTree_,e);if(qC(t.pendingWriteTree_,e)){let r=new Me(null);return s.snap!=null?r=r.set(be(),!0):et(s.children,o=>{r=r.set(new Te(o),!0)}),ni(t,new ho(s.path,r,n))}else return[]}function hr(t,e,n){return ni(t,new ys(fc(),e,n))}function RE(t,e,n){const s=Me.fromObject(n);return ni(t,new zs(fc(),e,s))}function PE(t,e){return ni(t,new Ji(fc(),e))}function NE(t,e,n){const s=bc(t,n);if(s){const i=wc(s),r=i.path,o=i.queryId,a=dt(r,e),l=new Ji(pc(o),a);return Cc(t,r,l)}else return[]}function vo(t,e,n,s,i=!1){const r=e._path,o=t.syncPointTree_.get(r);let a=[];if(o&&(e._queryIdentifier==="default"||cm(o,e))){const l=IE(o,e,n,s);EE(o)&&(t.syncPointTree_=t.syncPointTree_.remove(r));const c=l.removed;if(a=l.events,!i){const u=c.findIndex(d=>d._queryParams.loadsAllData())!==-1,h=t.syncPointTree_.findOnPath(r,(d,v)=>Hn(v));if(u&&!h){const d=t.syncPointTree_.subtree(r);if(!d.isEmpty()){const v=DE(d);for(let y=0;y<v.length;++y){const _=v[y],b=_.query,k=fm(t,_);t.listenProvider_.startListening(Ri(b),Qi(t,b),k.hashFn,k.onComplete)}}}!h&&c.length>0&&!s&&(u?t.listenProvider_.stopListening(Ri(e),null):c.forEach(d=>{const v=t.queryToTagMap.get(Qo(d));t.listenProvider_.stopListening(Ri(d),v)}))}LE(t,c)}return a}function um(t,e,n,s){const i=bc(t,s);if(i!=null){const r=wc(i),o=r.path,a=r.queryId,l=dt(o,e),c=new ys(pc(a),l,n);return Cc(t,o,c)}else return[]}function ME(t,e,n,s){const i=bc(t,s);if(i){const r=wc(i),o=r.path,a=r.queryId,l=dt(o,e),c=Me.fromObject(n),u=new zs(pc(a),l,c);return Cc(t,o,u)}else return[]}function vl(t,e,n,s=!1){const i=e._path;let r=null,o=!1;t.syncPointTree_.foreachOnPath(i,(d,v)=>{const y=dt(d,i);r=r||Ln(v,y),o=o||Hn(v)});let a=t.syncPointTree_.get(i);a?(o=o||Hn(a),r=r||Ln(a,be())):(a=new rm,t.syncPointTree_=t.syncPointTree_.set(i,a));let l;r!=null?l=!0:(l=!1,r=X.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((v,y)=>{const _=Ln(y,be());_&&(r=r.updateImmediateChild(v,_))}));const c=cm(a,e);if(!c&&!e._queryParams.loadsAllData()){const d=Qo(e);D(!t.queryToTagMap.has(d),"View does not exist, but we have a tag");const v=FE();t.queryToTagMap.set(d,v),t.tagToQueryMap.set(v,d)}const u=qo(t.pendingWriteTree_,i);let h=SE(a,e,n,u,r,l);if(!c&&!o&&!s){const d=lm(a,e);h=h.concat(UE(t,e,d))}return h}function Jo(t,e,n){const i=t.pendingWriteTree_,r=t.syncPointTree_.findOnPath(e,(o,a)=>{const l=dt(o,e),c=Ln(a,l);if(c)return c});return Zp(i,e,r,n,!0)}function OE(t,e){const n=e._path;let s=null;t.syncPointTree_.foreachOnPath(n,(c,u)=>{const h=dt(c,n);s=s||Ln(u,h)});let i=t.syncPointTree_.get(n);i?s=s||Ln(i,be()):(i=new rm,t.syncPointTree_=t.syncPointTree_.set(n,i));const r=s!=null,o=r?new Wn(s,!0,!1):null,a=qo(t.pendingWriteTree_,e._path),l=om(i,e,a,r?o.getNode():X.EMPTY_NODE,r);return _E(l)}function ni(t,e){return hm(e,t.syncPointTree_,null,qo(t.pendingWriteTree_,be()))}function hm(t,e,n,s){if(de(t.path))return dm(t,e,n,s);{const i=e.get(be());n==null&&i!=null&&(n=Ln(i,be()));let r=[];const o=ue(t.path),a=t.operationForChild(o),l=e.children.get(o);if(l&&a){const c=n?n.getImmediateChild(o):null,u=em(s,o);r=r.concat(hm(a,l,c,u))}return i&&(r=r.concat(yc(i,t,s,n))),r}}function dm(t,e,n,s){const i=e.get(be());n==null&&i!=null&&(n=Ln(i,be()));let r=[];return e.children.inorderTraversal((o,a)=>{const l=n?n.getImmediateChild(o):null,c=em(s,o),u=t.operationForChild(o);u&&(r=r.concat(dm(u,a,l,c)))}),i&&(r=r.concat(yc(i,t,s,n))),r}function fm(t,e){const n=e.query,s=Qi(t,n);return{hashFn:()=>(gE(e)||X.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return s?NE(t,n._path,s):PE(t,n._path);{const r=$E(i,n);return vo(t,n,null,r)}}}}function Qi(t,e){const n=Qo(e);return t.queryToTagMap.get(n)}function Qo(t){return t._path.toString()+"$"+t._queryIdentifier}function bc(t,e){return t.tagToQueryMap.get(e)}function wc(t){const e=t.indexOf("$");return D(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new Te(t.substr(0,e))}}function Cc(t,e,n){const s=t.syncPointTree_.get(e);D(s,"Missing sync point for query tag that we're tracking");const i=qo(t.pendingWriteTree_,e);return yc(s,n,i,null)}function DE(t){return t.fold((e,n,s)=>{if(n&&Hn(n))return[Yo(n)];{let i=[];return n&&(i=am(n)),et(s,(r,o)=>{i=i.concat(o)}),i}})}function Ri(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(xE())(t._repo,t._path):t}function LE(t,e){for(let n=0;n<e.length;++n){const s=e[n];if(!s._queryParams.loadsAllData()){const i=Qo(s),r=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(r)}}}function FE(){return kE++}function UE(t,e,n){const s=e._path,i=Qi(t,e),r=fm(t,n),o=t.listenProvider_.startListening(Ri(e),i,r.hashFn,r.onComplete),a=t.syncPointTree_.subtree(s);if(i)D(!Hn(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((c,u,h)=>{if(!de(c)&&u&&Hn(u))return[Yo(u).query];{let d=[];return u&&(d=d.concat(am(u).map(v=>v.query))),et(h,(v,y)=>{d=d.concat(y)}),d}});for(let c=0;c<l.length;++c){const u=l[c];t.listenProvider_.stopListening(Ri(u),Qi(t,u))}}return o}function $E(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const s=new Error(t+" at "+e._path.toString()+": "+n);return s.code=t.toUpperCase(),s}/**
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
 */class Ec{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Ec(n)}node(){return this.node_}}class Sc{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=We(this.path_,e);return new Sc(this.syncTree_,n)}node(){return Jo(this.syncTree_,this.path_)}}const BE=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},Lh=function(t,e,n){if(!t||typeof t!="object")return t;if(D(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return WE(t[".sv"],e,n);if(typeof t[".sv"]=="object")return HE(t[".sv"],e);D(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},WE=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:D(!1,"Unexpected server value: "+t)}},HE=function(t,e,n){t.hasOwnProperty("increment")||D(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const s=t.increment;typeof s!="number"&&D(!1,"Unexpected increment value: "+s);const i=e.node();if(D(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return s;const o=i.getValue();return typeof o!="number"?s:o+s},pm=function(t,e,n,s){return Tc(e,new Sc(n,t),s)},Ic=function(t,e,n){return Tc(t,new Ec(e),n)};function Tc(t,e,n){const s=t.getPriority().val(),i=Lh(s,e.getImmediateChild(".priority"),n);let r;if(t.isLeafNode()){const o=t,a=Lh(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new Je(a,Be(i)):t}else{const o=t;return r=o,i!==o.getPriority().val()&&(r=r.updatePriority(new Je(i))),o.forEachChild(Le,(a,l)=>{const c=Tc(l,e.getImmediateChild(a),n);c!==l&&(r=r.updateImmediateChild(a,c))}),r}}/**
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
 */class xc{constructor(e="",n=null,s={children:{},childCount:0}){this.name=e,this.parent=n,this.node=s}}function Xo(t,e){let n=e instanceof Te?e:new Te(e),s=t,i=ue(n);for(;i!==null;){const r=ds(s.node.children,i)||{children:{},childCount:0};s=new xc(i,s,r),n=Pe(n),i=ue(n)}return s}function Cs(t){return t.node.value}function kc(t,e){t.node.value=e,bl(t)}function mm(t){return t.node.childCount>0}function VE(t){return Cs(t)===void 0&&!mm(t)}function Zo(t,e){et(t.node.children,(n,s)=>{e(new xc(n,t,s))})}function gm(t,e,n,s){n&&e(t),Zo(t,i=>{gm(i,e,!0)})}function jE(t,e,n){let s=t.parent;for(;s!==null;){if(e(s))return!0;s=s.parent}return!1}function dr(t){return new Te(t.parent===null?t.name:dr(t.parent)+"/"+t.name)}function bl(t){t.parent!==null&&zE(t.parent,t.name,t)}function zE(t,e,n){const s=VE(n),i=Vt(t.node.children,e);s&&i?(delete t.node.children[e],t.node.childCount--,bl(t)):!s&&!i&&(t.node.children[e]=n.node,t.node.childCount++,bl(t))}/**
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
 */const KE=/[\[\].#$\/\u0000-\u001F\u007F]/,GE=/[\[\].#$\u0000-\u001F\u007F]/,Ma=10*1024*1024,Ac=function(t){return typeof t=="string"&&t.length!==0&&!KE.test(t)},_m=function(t){return typeof t=="string"&&t.length!==0&&!GE.test(t)},qE=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),_m(t)},Rc=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!zo(t)||t&&typeof t=="object"&&Vt(t,".sv")},bo=function(t,e,n,s){s&&e===void 0||fr(Bs(t,"value"),e,n)},fr=function(t,e,n){const s=n instanceof Te?new hC(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+es(s));if(typeof e=="function")throw new Error(t+"contains a function "+es(s)+" with contents = "+e.toString());if(zo(e))throw new Error(t+"contains "+e.toString()+" "+es(s));if(typeof e=="string"&&e.length>Ma/3&&Bo(e)>Ma)throw new Error(t+"contains a string greater than "+Ma+" utf8 bytes "+es(s)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,r=!1;if(et(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(r=!0,!Ac(o)))throw new Error(t+" contains an invalid key ("+o+") "+es(s)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);dC(s,o),fr(t,a,s),fC(s)}),i&&r)throw new Error(t+' contains ".value" child '+es(s)+" in addition to actual children.")}},YE=function(t,e){let n,s;for(n=0;n<e.length;n++){s=e[n];const r=Ki(s);for(let o=0;o<r.length;o++)if(!(r[o]===".priority"&&o===r.length-1)){if(!Ac(r[o]))throw new Error(t+"contains an invalid key ("+r[o]+") in path "+s.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(uC);let i=null;for(n=0;n<e.length;n++){if(s=e[n],i!==null&&At(i,s))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+s.toString());i=s}},ym=function(t,e,n,s){const i=Bs(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const r=[];et(e,(o,a)=>{const l=new Te(o);if(fr(i,a,We(n,l)),oc(l)===".priority"&&!Rc(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");r.push(l)}),YE(i,r)},JE=function(t,e,n){if(zo(e))throw new Error(Bs(t,"priority")+"is "+e.toString()+", but must be a valid Firebase priority (a string, finite number, server value, or null).");if(!Rc(e))throw new Error(Bs(t,"priority")+"must be a valid Firebase priority (a string, finite number, server value, or null).")},vm=function(t,e,n,s){if(!_m(n))throw new Error(Bs(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},QE=function(t,e,n,s){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),vm(t,e,n)},os=function(t,e){if(ue(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},XE=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Ac(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!qE(n))throw new Error(Bs(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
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
 */class ZE{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function ea(t,e){let n=null;for(let s=0;s<e.length;s++){const i=e[s],r=i.getPath();n!==null&&!ac(r,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:r}),n.events.push(i)}n&&t.eventLists_.push(n)}function bm(t,e,n){ea(t,n),wm(t,s=>ac(s,e))}function Tt(t,e,n){ea(t,n),wm(t,s=>At(s,e)||At(e,s))}function wm(t,e){t.recursionDepth_++;let n=!0;for(let s=0;s<t.eventLists_.length;s++){const i=t.eventLists_[s];if(i){const r=i.path;e(r)?(eS(t.eventLists_[s]),t.eventLists_[s]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function eS(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const s=n.getEventRunner();Ti&&Xe("event: "+n.toString()),ei(s)}}}/**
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
 */const tS="repo_interrupt",nS=25;class sS{constructor(e,n,s,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=s,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new ZE,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=uo(),this.transactionQueueTree_=new xc,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function iS(t,e,n){if(t.stats_=ic(t.repoInfo_),t.forceRestClient_||D0())t.server_=new co(t.repoInfo_,(s,i,r,o)=>{Fh(t,s,i,r,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>Uh(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Ye(n)}catch(s){throw new Error("Invalid authOverride provided: "+s)}}t.persistentConnection_=new _n(t.repoInfo_,e,(s,i,r,o)=>{Fh(t,s,i,r,o)},s=>{Uh(t,s)},s=>{rS(t,s)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(s=>{t.server_.refreshAuthToken(s)}),t.appCheckProvider_.addTokenChangeListener(s=>{t.server_.refreshAppCheckToken(s.token)}),t.statsReporter_=B0(t.repoInfo_,()=>new $C(t.stats_,t.server_)),t.infoData_=new OC,t.infoSyncTree_=new Dh({startListening:(s,i,r,o)=>{let a=[];const l=t.infoData_.getNode(s._path);return l.isEmpty()||(a=hr(t.infoSyncTree_,s._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Pc(t,"connected",!1),t.serverSyncTree_=new Dh({startListening:(s,i,r,o)=>(t.server_.listen(s,r,i,(a,l)=>{const c=o(a,l);Tt(t.eventQueue_,s._path,c)}),[]),stopListening:(s,i)=>{t.server_.unlisten(s,i)}})}function Cm(t){const n=t.infoData_.getNode(new Te(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function pr(t){return BE({timestamp:Cm(t)})}function Fh(t,e,n,s,i){t.dataUpdateCount++;const r=new Te(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(s){const l=Xr(n,c=>Be(c));o=ME(t.serverSyncTree_,r,l,i)}else{const l=Be(n);o=um(t.serverSyncTree_,r,l,i)}else if(s){const l=Xr(n,c=>Be(c));o=RE(t.serverSyncTree_,r,l)}else{const l=Be(n);o=hr(t.serverSyncTree_,r,l)}let a=r;o.length>0&&(a=Gs(t,r)),Tt(t.eventQueue_,a,o)}function Uh(t,e){Pc(t,"connected",e),e===!1&&cS(t)}function rS(t,e){et(e,(n,s)=>{Pc(t,n,s)})}function Pc(t,e,n){const s=new Te("/.info/"+e),i=Be(n);t.infoData_.updateSnapshot(s,i);const r=hr(t.infoSyncTree_,s,i);Tt(t.eventQueue_,s,r)}function ta(t){return t.nextWriteId_++}function oS(t,e,n){const s=OE(t.serverSyncTree_,e);return s!=null?Promise.resolve(s):t.server_.get(e).then(i=>{const r=Be(i).withIndex(e._queryParams.getIndex());vl(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=hr(t.serverSyncTree_,e._path,r);else{const a=Qi(t.serverSyncTree_,e);o=um(t.serverSyncTree_,e._path,r,a)}return Tt(t.eventQueue_,e._path,o),vo(t.serverSyncTree_,e,n,null,!0),r},i=>(si(t,"get for query "+Ye(e)+" failed: "+i),Promise.reject(new Error(i))))}function aS(t,e,n,s,i){si(t,"set",{path:e.toString(),value:n,priority:s});const r=pr(t),o=Be(n,s),a=Jo(t.serverSyncTree_,e),l=Ic(o,a,r),c=ta(t),u=vc(t.serverSyncTree_,e,l,c,!0);ea(t.eventQueue_,u),t.server_.put(e.toString(),o.val(!0),(d,v)=>{const y=d==="ok";y||pt("set at "+e+" failed: "+d);const _=Rn(t.serverSyncTree_,c,!y);Tt(t.eventQueue_,e,_),Vn(t,i,d,v)});const h=Mc(t,e);Gs(t,h),Tt(t.eventQueue_,h,[])}function lS(t,e,n,s){si(t,"update",{path:e.toString(),value:n});let i=!0;const r=pr(t),o={};if(et(n,(a,l)=>{i=!1,o[a]=pm(We(e,a),Be(l),t.serverSyncTree_,r)}),i)Xe("update() called with empty data.  Don't do anything."),Vn(t,s,"ok",void 0);else{const a=ta(t),l=AE(t.serverSyncTree_,e,o,a);ea(t.eventQueue_,l),t.server_.merge(e.toString(),n,(c,u)=>{const h=c==="ok";h||pt("update at "+e+" failed: "+c);const d=Rn(t.serverSyncTree_,a,!h),v=d.length>0?Gs(t,e):e;Tt(t.eventQueue_,v,d),Vn(t,s,c,u)}),et(n,c=>{const u=Mc(t,We(e,c));Gs(t,u)}),Tt(t.eventQueue_,e,[])}}function cS(t){si(t,"onDisconnectEvents");const e=pr(t),n=uo();fl(t.onDisconnect_,be(),(i,r)=>{const o=pm(i,r,t.serverSyncTree_,e);ti(n,i,o)});let s=[];fl(n,be(),(i,r)=>{s=s.concat(hr(t.serverSyncTree_,i,r));const o=Mc(t,i);Gs(t,o)}),t.onDisconnect_=uo(),Tt(t.eventQueue_,be(),s)}function uS(t,e,n){t.server_.onDisconnectCancel(e.toString(),(s,i)=>{s==="ok"&&dl(t.onDisconnect_,e),Vn(t,n,s,i)})}function $h(t,e,n,s){const i=Be(n);t.server_.onDisconnectPut(e.toString(),i.val(!0),(r,o)=>{r==="ok"&&ti(t.onDisconnect_,e,i),Vn(t,s,r,o)})}function hS(t,e,n,s,i){const r=Be(n,s);t.server_.onDisconnectPut(e.toString(),r.val(!0),(o,a)=>{o==="ok"&&ti(t.onDisconnect_,e,r),Vn(t,i,o,a)})}function dS(t,e,n,s){if(Qr(n)){Xe("onDisconnect().update() called with empty data.  Don't do anything."),Vn(t,s,"ok",void 0);return}t.server_.onDisconnectMerge(e.toString(),n,(i,r)=>{i==="ok"&&et(n,(o,a)=>{const l=Be(a);ti(t.onDisconnect_,We(e,o),l)}),Vn(t,s,i,r)})}function fS(t,e,n){let s;ue(e._path)===".info"?s=vl(t.infoSyncTree_,e,n):s=vl(t.serverSyncTree_,e,n),bm(t.eventQueue_,e._path,s)}function Bh(t,e,n){let s;ue(e._path)===".info"?s=vo(t.infoSyncTree_,e,n):s=vo(t.serverSyncTree_,e,n),bm(t.eventQueue_,e._path,s)}function pS(t){t.persistentConnection_&&t.persistentConnection_.interrupt(tS)}function si(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),Xe(n,...e)}function Vn(t,e,n,s){e&&ei(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let r=i;s&&(r+=": "+s);const o=new Error(r);o.code=i,e(o)}})}function mS(t,e,n,s,i,r){si(t,"transaction on "+e);const o={path:e,update:n,onComplete:s,status:null,order:bp(),applyLocally:r,retryCount:0,unwatcher:i,abortReason:null,currentWriteId:null,currentInputSnapshot:null,currentOutputSnapshotRaw:null,currentOutputSnapshotResolved:null},a=Nc(t,e,void 0);o.currentInputSnapshot=a;const l=o.update(a.val());if(l===void 0)o.unwatcher(),o.currentOutputSnapshotRaw=null,o.currentOutputSnapshotResolved=null,o.onComplete&&o.onComplete(null,!1,o.currentInputSnapshot);else{fr("transaction failed: Data returned ",l,o.path),o.status=0;const c=Xo(t.transactionQueueTree_,e),u=Cs(c)||[];u.push(o),kc(c,u);let h;typeof l=="object"&&l!==null&&Vt(l,".priority")?(h=ds(l,".priority"),D(Rc(h),"Invalid priority returned by transaction. Priority must be a valid string, finite number, server value, or null.")):h=(Jo(t.serverSyncTree_,e)||X.EMPTY_NODE).getPriority().val();const d=pr(t),v=Be(l,h),y=Ic(v,a,d);o.currentOutputSnapshotRaw=v,o.currentOutputSnapshotResolved=y,o.currentWriteId=ta(t);const _=vc(t.serverSyncTree_,e,y,o.currentWriteId,o.applyLocally);Tt(t.eventQueue_,e,_),na(t,t.transactionQueueTree_)}}function Nc(t,e,n){return Jo(t.serverSyncTree_,e,n)||X.EMPTY_NODE}function na(t,e=t.transactionQueueTree_){if(e||sa(t,e),Cs(e)){const n=Sm(t,e);D(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&gS(t,dr(e),n)}else mm(e)&&Zo(e,n=>{na(t,n)})}function gS(t,e,n){const s=n.map(c=>c.currentWriteId),i=Nc(t,e,s);let r=i;const o=i.hash();for(let c=0;c<n.length;c++){const u=n[c];D(u.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),u.status=1,u.retryCount++;const h=dt(e,u.path);r=r.updateChild(h,u.currentOutputSnapshotRaw)}const a=r.val(!0),l=e;t.server_.put(l.toString(),a,c=>{si(t,"transaction put response",{path:l.toString(),status:c});let u=[];if(c==="ok"){const h=[];for(let d=0;d<n.length;d++)n[d].status=2,u=u.concat(Rn(t.serverSyncTree_,n[d].currentWriteId)),n[d].onComplete&&h.push(()=>n[d].onComplete(null,!0,n[d].currentOutputSnapshotResolved)),n[d].unwatcher();sa(t,Xo(t.transactionQueueTree_,e)),na(t,t.transactionQueueTree_),Tt(t.eventQueue_,e,u);for(let d=0;d<h.length;d++)ei(h[d])}else{if(c==="datastale")for(let h=0;h<n.length;h++)n[h].status===3?n[h].status=4:n[h].status=0;else{pt("transaction at "+l.toString()+" failed: "+c);for(let h=0;h<n.length;h++)n[h].status=4,n[h].abortReason=c}Gs(t,e)}},o)}function Gs(t,e){const n=Em(t,e),s=dr(n),i=Sm(t,n);return _S(t,i,s),s}function _S(t,e,n){if(e.length===0)return;const s=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],c=dt(n,l.path);let u=!1,h;if(D(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)u=!0,h=l.abortReason,i=i.concat(Rn(t.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=nS)u=!0,h="maxretry",i=i.concat(Rn(t.serverSyncTree_,l.currentWriteId,!0));else{const d=Nc(t,l.path,o);l.currentInputSnapshot=d;const v=e[a].update(d.val());if(v!==void 0){fr("transaction failed: Data returned ",v,l.path);let y=Be(v);typeof v=="object"&&v!=null&&Vt(v,".priority")||(y=y.updatePriority(d.getPriority()));const b=l.currentWriteId,k=pr(t),B=Ic(y,d,k);l.currentOutputSnapshotRaw=y,l.currentOutputSnapshotResolved=B,l.currentWriteId=ta(t),o.splice(o.indexOf(b),1),i=i.concat(vc(t.serverSyncTree_,l.path,B,l.currentWriteId,l.applyLocally)),i=i.concat(Rn(t.serverSyncTree_,b,!0))}else u=!0,h="nodata",i=i.concat(Rn(t.serverSyncTree_,l.currentWriteId,!0))}Tt(t.eventQueue_,n,i),i=[],u&&(e[a].status=2,function(d){setTimeout(d,Math.floor(0))}(e[a].unwatcher),e[a].onComplete&&(h==="nodata"?s.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):s.push(()=>e[a].onComplete(new Error(h),!1,null))))}sa(t,t.transactionQueueTree_);for(let a=0;a<s.length;a++)ei(s[a]);na(t,t.transactionQueueTree_)}function Em(t,e){let n,s=t.transactionQueueTree_;for(n=ue(e);n!==null&&Cs(s)===void 0;)s=Xo(s,n),e=Pe(e),n=ue(e);return s}function Sm(t,e){const n=[];return Im(t,e,n),n.sort((s,i)=>s.order-i.order),n}function Im(t,e,n){const s=Cs(e);if(s)for(let i=0;i<s.length;i++)n.push(s[i]);Zo(e,i=>{Im(t,i,n)})}function sa(t,e){const n=Cs(e);if(n){let s=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[s]=n[i],s++);n.length=s,kc(e,n.length>0?n:void 0)}Zo(e,s=>{sa(t,s)})}function Mc(t,e){const n=dr(Em(t,e)),s=Xo(t.transactionQueueTree_,e);return jE(s,i=>{Oa(t,i)}),Oa(t,s),gm(s,i=>{Oa(t,i)}),n}function Oa(t,e){const n=Cs(e);if(n){const s=[];let i=[],r=-1;for(let o=0;o<n.length;o++)n[o].status===3?(D(r===o-1,"All SENT_NEEDS_ABORT items should be at beginning of queue."),r=o):n[o].status===1?(D(r===o-1,"All SENT items should be at beginning of queue."),r=o,n[o].status=3,n[o].abortReason="set"):(D(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(Rn(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&s.push(n[o].onComplete.bind(null,new Error("set"),!1,null)));r===-1?kc(e,void 0):n.length=r+1,Tt(t.eventQueue_,dr(e),i);for(let o=0;o<s.length;o++)ei(s[o])}}/**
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
 */function yS(t){let e="";const n=t.split("/");for(let s=0;s<n.length;s++)if(n[s].length>0){let i=n[s];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function vS(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const s=n.split("=");s.length===2?e[decodeURIComponent(s[0])]=decodeURIComponent(s[1]):pt(`Invalid query segment '${n}' in query '${t}'`)}return e}const Wh=function(t,e){const n=bS(t),s=n.namespace;n.domain==="firebase.com"&&yn(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!s||s==="undefined")&&n.domain!=="localhost"&&yn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||x0();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new Mp(n.host,n.secure,s,i,e,"",s!==n.subdomain),path:new Te(n.pathString)}},bS=function(t){let e="",n="",s="",i="",r="",o=!0,a="https",l=443;if(typeof t=="string"){let c=t.indexOf("//");c>=0&&(a=t.substring(0,c-1),t=t.substring(c+2));let u=t.indexOf("/");u===-1&&(u=t.length);let h=t.indexOf("?");h===-1&&(h=t.length),e=t.substring(0,Math.min(u,h)),u<h&&(i=yS(t.substring(u,h)));const d=vS(t.substring(Math.min(t.length,h)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;const v=e.slice(0,c);if(v.toLowerCase()==="localhost")n="localhost";else if(v.split(".").length<=2)n=v;else{const y=e.indexOf(".");s=e.substring(0,y).toLowerCase(),n=e.substring(y+1),r=s}"ns"in d&&(r=d.ns)}return{host:e,port:l,domain:n,subdomain:s,secure:o,scheme:a,pathString:i,namespace:r}};/**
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
 */const Hh="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",wS=function(){let t=0;const e=[];return function(n){const s=n===t;t=n;let i;const r=new Array(8);for(i=7;i>=0;i--)r[i]=Hh.charAt(n%64),n=Math.floor(n/64);D(n===0,"Cannot push at time == 0");let o=r.join("");if(s){for(i=11;i>=0&&e[i]===63;i--)e[i]=0;e[i]++}else for(i=0;i<12;i++)e[i]=Math.floor(Math.random()*64);for(i=0;i<12;i++)o+=Hh.charAt(e[i]);return D(o.length===20,"nextPushId: Length should be 20."),o}}();/**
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
 */class CS{constructor(e,n,s,i){this.eventType=e,this.eventRegistration=n,this.snapshot=s,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Ye(this.snapshot.exportVal())}}class ES{constructor(e,n,s){this.eventRegistration=e,this.error=n,this.path=s}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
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
 */class Tm{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return D(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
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
 */class SS{constructor(e,n){this._repo=e,this._path=n}cancel(){const e=new Ot;return uS(this._repo,this._path,e.wrapCallback(()=>{})),e.promise}remove(){os("OnDisconnect.remove",this._path);const e=new Ot;return $h(this._repo,this._path,null,e.wrapCallback(()=>{})),e.promise}set(e){os("OnDisconnect.set",this._path),bo("OnDisconnect.set",e,this._path,!1);const n=new Ot;return $h(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}setWithPriority(e,n){os("OnDisconnect.setWithPriority",this._path),bo("OnDisconnect.setWithPriority",e,this._path,!1),JE("OnDisconnect.setWithPriority",n);const s=new Ot;return hS(this._repo,this._path,e,n,s.wrapCallback(()=>{})),s.promise}update(e){os("OnDisconnect.update",this._path),ym("OnDisconnect.update",e,this._path);const n=new Ot;return dS(this._repo,this._path,e,n.wrapCallback(()=>{})),n.promise}}/**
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
 */class Oc{constructor(e,n,s,i){this._repo=e,this._path=n,this._queryParams=s,this._orderByCalled=i}get key(){return de(this._path)?null:oc(this._path)}get ref(){return new sn(this._repo,this._path)}get _queryIdentifier(){const e=Ih(this._queryParams),n=nc(e);return n==="{}"?"default":n}get _queryObject(){return Ih(this._queryParams)}isEqual(e){if(e=ot(e),!(e instanceof Oc))return!1;const n=this._repo===e._repo,s=ac(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&s&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+cC(this._path)}}class sn extends Oc{constructor(e,n){super(e,n,new hc,!1)}get parent(){const e=Hp(this._path);return e===null?null:new sn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class qs{constructor(e,n,s){this._node=e,this.ref=n,this._index=s}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new Te(e),s=Xi(this.ref,e);return new qs(this._node.getChild(n),s,Le)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(s,i)=>e(new qs(i,Xi(this.ref,s),Le)))}hasChild(e){const n=new Te(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Vh(t,e){return t=ot(t),t._checkNotDeleted("ref"),e!==void 0?Xi(t._root,e):t._root}function Xi(t,e){return t=ot(t),ue(t._path)===null?QE("child","path",e):vm("child","path",e),new sn(t._repo,We(t._path,e))}function IS(t){return t=ot(t),new SS(t._repo,t._path)}function TS(t,e){t=ot(t),os("push",t._path),bo("push",e,t._path,!0);const n=Cm(t._repo),s=wS(n),i=Xi(t,s),r=Xi(t,s);let o;return o=Promise.resolve(r),i.then=o.then.bind(o),i.catch=o.then.bind(o,void 0),i}function xs(t,e){t=ot(t),os("set",t._path),bo("set",e,t._path,!1);const n=new Ot;return aS(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function jh(t,e){ym("update",e,t._path);const n=new Ot;return lS(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function ks(t){t=ot(t);const e=new Tm(()=>{}),n=new ia(e);return oS(t._repo,t,n).then(s=>new qs(s,new sn(t._repo,t._path),t._queryParams.getIndex()))}class ia{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const s=n._queryParams.getIndex();return new CS("value",this,new qs(e.snapshotNode,new sn(n._repo,n._path),s))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new ES(this,e,n):null}matches(e){return e instanceof ia?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function xS(t,e,n,s,i){let r;if(typeof s=="object"&&(r=void 0,i=s),typeof s=="function"&&(r=s),i&&i.onlyOnce){const l=n,c=(u,h)=>{Bh(t._repo,t,a),l(u,h)};c.userCallback=n.userCallback,c.context=n.context,n=c}const o=new Tm(n,r||void 0),a=new ia(o);return fS(t._repo,t,a),()=>Bh(t._repo,t,a)}function wl(t,e,n,s){return xS(t,"value",e,n,s)}wE(sn);TE(sn);/**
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
 */const kS="FIREBASE_DATABASE_EMULATOR_HOST",Cl={};let AS=!1;function RS(t,e,n,s){const i=e.lastIndexOf(":"),r=e.substring(0,i),o=sr(r);t.repoInfo_=new Mp(e,o,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0,n),s&&(t.authTokenProvider_=s)}function PS(t,e,n,s,i){let r=s||t.options.databaseURL;r===void 0&&(t.options.projectId||yn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),Xe("Using default host for project ",t.options.projectId),r=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=Wh(r,i),a=o.repoInfo,l;typeof process<"u"&&ah&&(l=ah[kS]),l?(r=`http://${l}?ns=${a.namespace}`,o=Wh(r,i),a=o.repoInfo):o.repoInfo.secure;const c=new F0(t.name,t.options,e);XE("Invalid Firebase Database URL",o),de(o.path)||yn("Database URL must point to the root of a Firebase Database (not including a child path).");const u=MS(a,t,c,new L0(t,n));return new OS(u,t)}function NS(t,e){const n=Cl[e];(!n||n[t.key]!==t)&&yn(`Database ${e}(${t.repoInfo_}) has already been deleted.`),pS(t),delete n[t.key]}function MS(t,e,n,s){let i=Cl[e.name];i||(i={},Cl[e.name]=i);let r=i[t.toURLString()];return r&&yn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),r=new sS(t,AS,n,s),i[t.toURLString()]=r,r}class OS{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(iS(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new sn(this._repo,be())),this._rootInternal}_delete(){return this._rootInternal!==null&&(NS(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&yn("Cannot call "+e+" on a deleted database.")}}function DS(t=Df(),e){const n=Gl(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const s=Wy("database");s&&LS(n,...s)}return n}function LS(t,e,n,s={}){t=ot(t),t._checkNotDeleted("useEmulator");const i=`${e}:${n}`,r=t._repoInternal;if(t._instanceStarted){if(i===t._repoInternal.repoInfo_.host&&fs(s,r.repoInfo_.emulatorOptions))return;yn("connectDatabaseEmulator() cannot initialize or alter the emulator configuration after the database instance has started.")}let o;if(r.repoInfo_.nodeAdmin)s.mockUserToken&&yn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),o=new Lr(Lr.OWNER);else if(s.mockUserToken){const a=typeof s.mockUserToken=="string"?s.mockUserToken:Hy(s.mockUserToken,t.app.options.projectId);o=new Lr(a)}sr(e)&&Pf(e),RS(r,i,s,o)}/**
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
 */function FS(t){C0(Xs),Ws(new ps("database",(e,{instanceIdentifier:n})=>{const s=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),r=e.getProvider("app-check-internal");return PS(s,i,r,n)},"PUBLIC").setMultipleInstances(!0)),Mn(lh,ch,t),Mn(lh,ch,"esm2020")}/**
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
 */const US={".sv":"timestamp"};function $S(){return US}/**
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
 */class BS{constructor(e,n){this.committed=e,this.snapshot=n}toJSON(){return{committed:this.committed,snapshot:this.snapshot.toJSON()}}}function WS(t,e,n){if(t=ot(t),os("Reference.transaction",t._path),t.key===".length"||t.key===".keys")throw"Reference.transaction failed: "+t.key+" is a read-only object.";const s=!0,i=new Ot,r=(a,l,c)=>{let u=null;a?i.reject(a):(u=new qs(c,new sn(t._repo,t._path),Le),i.resolve(new BS(l,u)))},o=wl(t,()=>{});return mS(t._repo,t._path,e,r,o,s),i.promise}/**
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
 */_n.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};_n.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};FS();const HS={apiKey:"AIzaSyD0HOmZjHOXUNmX-ADjp0lh7AyyEF7quhs",authDomain:"guessmynum.firebaseapp.com",databaseURL:"https://guessmynum-default-rtdb.firebaseio.com",projectId:"guessmynum",storageBucket:"guessmynum.firebasestorage.app",messagingSenderId:"738422329905",appId:"1:738422329905:web:ba1ca8b849ec4c9b6ebb10"},zh="whoamiRooms",xr={nextSeat:bf,isGameOver:wf,shuffle:Bl};let kr=null,Da=null;function VS(){kr||(kr=sb()[0]??Of(HS));const t=w0(kr);return Da||(Da=new Promise((e,n)=>{const s=rw(t,i=>{i&&(s(),e(i.uid))});Zb(t).catch(i=>{s(),n(new Re("no-auth","Could not sign in. Anonymous sign-in may be off for this Firebase project."))})})),{db:DS(kr),authReady:Da}}function jS(t){return t?Object.entries(t).sort(([e,n],[s,i])=>(n.at??0)-(i.at??0)||(e<s?-1:1)).map(([,e])=>e):[]}function zS(){const{db:t,authReady:e}=VS();let n=null,s="",i=[];const r=new Map,o=new Set;let a={code:"",status:"lobby",hostId:null,players:{},progress:{},secrets:{},history:[],turn:{seat:0,pending:null},order:[]};const l=b=>Vh(t,`${zh}/${s}${b?`/${b}`:""}`),c=()=>{const b={...a,order:el(a.players)};a.order=b.order,o.forEach(k=>k(b))};function u(){const b=new Set(Object.keys(a.players).filter(k=>k!==n||a.status==="done"));for(const[k,B]of r)b.has(k)||(B(),r.delete(k));for(const k of b){if(r.has(k))continue;const B=wl(l(`secrets/${k}`),V=>{V.exists()&&(a.secrets[k]=V.val()),c()},()=>{});r.set(k,B)}}function h(){const b=(k,B)=>wl(l(k),V=>{B(V.val()),(k==="players"||k==="meta")&&u(),c()});i=[b("meta",k=>{a.status=(k==null?void 0:k.status)??"lobby",a.hostId=(k==null?void 0:k.hostId)??null,a.code=s}),b("players",k=>{a.players=k??{}}),b("progress",k=>{a.progress=k??{}}),b("turn",k=>{a.turn=k??{seat:0,pending:null}}),b("history",k=>{a.history=jS(k)})]}async function d(b,k){var G;n=await e,s=b;const B=await ks(l("meta"));if(!B.exists())throw new Re("no-room",`No room with the code ${b}.`);if(B.val().status!=="lobby")throw new Re("in-progress","That game has already started.");const V=(await ks(l("players"))).val()??{};if(!V[n]&&Object.keys(V).length>=8)throw new Re("full","That room is full.");return await xs(l(`players/${n}`),{name:String(k||"Player").slice(0,14),joinedAt:((G=V[n])==null?void 0:G.joinedAt)??Date.now(),online:!0}),IS(l(`players/${n}/online`)).set(!1),h(),s}async function v(b,{expectSeat:k,expectPending:B}){if(!(await WS(l("turn"),F=>{var j;const K=F??{seat:0,pending:null};if(K.seat!==k)return;const L=((j=K.pending)==null?void 0:j.at)??null;if((B??null)===L)return b.turn})).committed)throw new Re("out-of-sync","That turn has already been played. Catching up…");const G={"meta/status":b.status};for(const F of Object.keys(b.progress??{}))G[`progress/${F}`]=b.progress[F];const A=b.history.length-a.history.length;if(A>0)for(const F of b.history.slice(-A))G[`history/${TS(l("history")).key}`]=F;await jh(l(""),G)}const y=()=>{var b;return a.order[((b=a.turn)==null?void 0:b.seat)??-1]},_=()=>a.order[qr(a.order,a.turn.seat)];return{get me(){return n},get code(){return s},subscribe(b){return o.add(b),b({...a}),()=>o.delete(b)},async create(b,k){n=await e;for(let B=0;B<6;B++){const V=yf();if(!(await ks(Vh(t,`${zh}/${V}/meta`))).exists())return s=V,await xs(l("meta"),{status:"lobby",hostId:n,packs:k??["stars","deep"],createdAt:$S()}),await xs(l("turn"),{seat:0,pending:null}),await d(s,b),s}throw new Re("no-code","Could not open a room. Try again.")},join:d,async start(){const b=el(a.players),B=((await ks(l("meta/packs"))).val()??["stars","deep"]).flatMap(G=>{var A;return((A=yt[G])==null?void 0:A.cards)??[]}),V=gf({...a,order:b},B.length?B:yt.all.cards,xr);await jh(l(""),{"meta/status":"playing",turn:V.turn,progress:V.progress,secrets:V.secrets})},async ask(b){const k=Qa({...a,order:a.order},{by:n,question:b,answererUid:_(),at:Date.now()});await xs(l("turn"),k.turn)},async answer(b){var V;const k=((V=a.turn.pending)==null?void 0:V.at)??null,B=Xa({...a},{by:n,answer:b,at:Date.now()},xr);await v(B,{expectSeat:a.turn.seat,expectPending:k})},async skipAnswer(){const b=_f({...a},{by:n});await xs(l("turn"),b.turn)},async guess(b){if(!a.secrets[n]&&!(await ks(l(`secrets/${n}`))).exists())throw new Re("no-card","Your card has not been dealt yet.");const B=(await ks(l(`secrets/${n}/actor`))).val(),V=String(b).trim().toLowerCase()===String(B).toLowerCase(),G=is({...a},{by:n,type:"guess",guess:b,correct:V,at:Date.now()},xr);await v(G,{expectSeat:a.turn.seat,expectPending:null})},async showFilm(){const b=is({...a},{by:n,type:"film",at:Date.now()},xr);await v(b,{expectSeat:a.turn.seat,expectPending:null})},async leave(){if(n&&s)try{await xs(l(`players/${n}/online`),!1)}catch{}},destroy(){i.forEach(b=>b()),r.forEach(b=>b()),r.clear(),i=[],o.clear()},get activeUid(){return y()}}}let hi=null,Dc=!1;function KS(t){Dc=t}function GS(){if(Dc)return null;if(!hi){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;hi=new t}return hi.state==="suspended"&&hi.resume(),hi}function ln(t,e=.09,n="triangle",s=.06){const i=GS();if(!i)return;const r=i.createOscillator(),o=i.createGain();r.type=n,r.frequency.setValueAtTime(t,i.currentTime),o.gain.setValueAtTime(1e-4,i.currentTime),o.gain.exponentialRampToValueAtTime(s,i.currentTime+.012),o.gain.exponentialRampToValueAtTime(1e-4,i.currentTime+e),r.connect(o).connect(i.destination),r.start(),r.stop(i.currentTime+e+.02)}function Qn(t){Dc||navigator.vibrate&&navigator.vibrate(t)}const En={tap:()=>{ln(520,.05,"square",.035),Qn(8)},yes:()=>{ln(660,.08),Qn(12)},no:()=>{ln(300,.1,"sawtooth",.045),Qn(18)},maybe:()=>{ln(460,.08,"sine",.05),Qn(10)},reveal:()=>{ln(392,.1),setTimeout(()=>ln(523,.14),90),Qn([14,50,20])},solved:()=>{[523,659,784,1047].forEach((t,e)=>setTimeout(()=>ln(t,.16),e*85)),Qn([24,60,24,60,50])},failed:()=>{[330,262,196].forEach((t,e)=>setTimeout(()=>ln(t,.2,"sawtooth",.05),e*110)),Qn([40,70,90])},tick:()=>ln(880,.04,"square",.028)},Kh="who-am-i:online:v1";let $e=null;function qS(){try{return new URLSearchParams(location.search).has("demo")}catch{return!1}}function YS(t){const e=`${(t==null?void 0:t.code)??""} ${(t==null?void 0:t.message)??""}`.toLowerCase();return e.includes("permission")||e.includes("permission_denied")}const Es=yy("room",{state:()=>({phase:"home",myName:"",packs:["stars","deep"],room:null,me:null,error:"",tab:"history",composing:!1,guessing:!1,muted:!1,busy:!1,joinCode:"",demo:!1,demoForced:!1,needsRules:!1}),getters:{connected:t=>!!t.room,code:t=>{var e;return((e=t.room)==null?void 0:e.code)??""},order:t=>{var e;return((e=t.room)==null?void 0:e.order)??[]},players:t=>{var e;return((e=t.room)==null?void 0:e.players)??{}},history:t=>{var e;return((e=t.room)==null?void 0:e.history)??[]},pending:t=>{var e,n;return((n=(e=t.room)==null?void 0:e.turn)==null?void 0:n.pending)??null},activeUid:t=>{var e,n,s,i;return((i=(e=t.room)==null?void 0:e.order)==null?void 0:i[((s=(n=t.room)==null?void 0:n.turn)==null?void 0:s.seat)??-1])??null},isMyTurn(){return this.activeUid===this.me},answererUid(t){return!t.room||t.room.order.length<2?null:t.room.order[qr(t.room.order,t.room.turn.seat)]},iAnswer(t){var e,n;return!!((n=(e=t.room)==null?void 0:e.turn)!=null&&n.pending&&t.room.turn.pending.answererUid===t.me)},myProgress(t){var e;return hs((e=t.room)==null?void 0:e.progress,t.me)},myWorth(t){return t.room?wy(t.room.progress,t.me):0},secretOf:t=>e=>{var n,s,i;return e===t.me&&((n=t.room)==null?void 0:n.status)!=="done"?null:((i=(s=t.room)==null?void 0:s.secrets)==null?void 0:i[e])??null},myFilms(t){var e;return(((e=t.room)==null?void 0:e.history)??[]).filter(n=>n.uid===t.me&&n.type==="film").map(n=>n.film)},filmsLeft(t){var i,r,o;const n=(r=(i=t.room)==null?void 0:i.secrets)==null?void 0:r[t.me],s=((o=n==null?void 0:n.films)==null?void 0:o.length)??4;return Math.max(0,s-this.myProgress.filmsShown)},standings(t){var e;return[...((e=t.room)==null?void 0:e.order)??[]].map((n,s)=>{var i;return{uid:n,seat:s,name:((i=t.room.players[n])==null?void 0:i.name)??"",...hs(t.room.progress,n)}}).sort((n,s)=>s.score-n.score||n.turns-s.turns||n.seat-s.seat)},podium(t){return t.room?Cy(t.room.order,t.room.progress,t.room.players):[]},placesLeft(t){if(!t.room)return 0;const e=t.room.order.filter(n=>{var s,i;return(i=(s=t.room.progress)==null?void 0:s[n])==null?void 0:i.solved}).length;return Math.max(0,vf(t.room.order.length)-e)},packCards(t){return t.packs.flatMap(e=>{var n;return((n=yt[e])==null?void 0:n.cards)??[]})}},actions:{init(){try{const t=JSON.parse(localStorage.getItem(Kh)??"null");t!=null&&t.myName&&(this.myName=String(t.myName).slice(0,14)),Array.isArray(t==null?void 0:t.packs)&&t.packs.length&&(this.packs=t.packs.filter(e=>yt[e])),typeof(t==null?void 0:t.muted)=="boolean"&&this.setMute(t.muted)}catch{}},save(){try{localStorage.setItem(Kh,JSON.stringify({myName:this.myName,packs:this.packs,muted:this.muted}))}catch{}},setMute(t){this.muted=t,KS(t),this.save()},togglePack(t){const e=this.packs.includes(t)?this.packs.filter(n=>n!==t):[...this.packs,t];e.length&&(this.packs=e,En.tap(),this.save())},go(t){this.phase=t},newTransport(){return this.demo=qS()||this.demoForced,this.demo?xy({myName:this.myName.trim()||"You",packs:this.packs}):zS()},async host(){this.save(),this.teardown(),await this.guard(async()=>{$e=this.newTransport(),$e.subscribe(t=>this.onRoom(t)),await $e.create(this.myName.trim()||"Player",this.packs),this.me=$e.me,this.phase="lobby"})},async playDemo(){this.demoForced=!0,this.needsRules=!1,await this.host()},async joinRoom(){const t=Ty(this.joinCode);if(!Iy(t)){this.error="A room code is six letters and numbers.",setTimeout(()=>this.error="",2600);return}this.save(),this.teardown(),await this.guard(async()=>{$e=this.newTransport(),$e.subscribe(e=>this.onRoom(e)),await $e.join(t,this.myName.trim()||"Player"),this.me=$e.me,this.phase="lobby"})},onRoom(t){var n;const e=((n=this.room)==null?void 0:n.status)==="playing";this.room=t,t&&(t.status==="playing"&&this.phase==="lobby"&&(this.phase="game"),t.status==="done"&&e&&(this.phase="over",En.solved()))},startGame(){return this.guard(()=>$e.start())},ask(t){return this.composing=!1,this.guard(async()=>{await $e.ask(t),En.tap()})},answer(t){return this.guard(async()=>{await $e.answer(t),t==="yes"?En.yes():En.no()})},skipAnswer(){return this.guard(async()=>{await $e.skipAnswer(),En.maybe()})},guess(t){return this.guessing=!1,this.guard(()=>$e.guess(t))},showFilm(){return this.guard(async()=>{await $e.showFilm(),En.maybe()})},async guard(t){try{this.error="",this.busy=!0,await t()}catch(e){YS(e)?(this.needsRules=!0,this.error=""):(this.error=(e==null?void 0:e.message)??"Something went wrong.",setTimeout(()=>this.error="",3200)),En.failed()}finally{this.busy=!1}},teardown(){var t;(t=$e==null?void 0:$e.leave)==null||t.call($e),$e==null||$e.destroy(),$e=null,this.room=null,this.me=null},leave(){this.teardown(),this.phase="home"}}}),JS=["width","height"],QS=["d"],XS=["d","stroke-width"],we={__name:"Icon",props:{name:{type:String,required:!0},size:{type:[Number,String],default:24},stroke:{type:Number,default:2.1}},setup(t){const e=t,n={eye:"M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z|M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z","eye-off":"M3 3l18 18|M10.6 6.1A9.6 9.6 0 0 1 12 6c6.4 0 10 6 10 6a17 17 0 0 1-3.2 3.9|M6.3 7.9A16.5 16.5 0 0 0 2 12s3.6 6 10 6a9.4 9.4 0 0 0 4-.85|M9.9 9.9a3 3 0 0 0 4.2 4.2",chat:"M21 11.5a8 8 0 0 1-8.5 8 9 9 0 0 1-3.6-.7L4 20.5l1.4-4.2A8 8 0 0 1 12.5 3.5a8 8 0 0 1 8.5 8Z|M9 11h.01|M12 11h.01|M15 11h.01",film:"M3 4.5h18v15H3z|M8 4.5v15|M16 4.5v15|M3 9.5h5|M3 14.5h5|M16 9.5h5|M16 14.5h5",ticket:"M4 8.5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v1.2a2.3 2.3 0 0 0 0 4.6v1.2a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-1.2a2.3 2.3 0 0 0 0-4.6Z|M14 6.5v11",book:"M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5Z|M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5Z",clock:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M12 7.2V12l3 2",users:"M16 20v-1.8a3.6 3.6 0 0 0-3.6-3.6H6.6A3.6 3.6 0 0 0 3 18.2V20|M9.5 11.2a3.6 3.6 0 1 0 0-7.2 3.6 3.6 0 0 0 0 7.2|M21 20v-1.8a3.6 3.6 0 0 0-2.7-3.5|M15.5 4.2a3.6 3.6 0 0 1 0 7",bulb:"M9.2 17h5.6|M10 20.5h4|M12 3.5a6 6 0 0 0-3.6 10.8c.5.4.8 1 .8 1.6h5.6c0-.6.3-1.2.8-1.6A6 6 0 0 0 12 3.5Z",help:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M9.4 9.3a2.7 2.7 0 0 1 5.2.9c0 1.8-2.6 2.7-2.6 2.7|M12 17h.01",cards:"M5.2 8.6 13 6.3a1.8 1.8 0 0 1 2.2 1.2l2.7 9a1.8 1.8 0 0 1-1.2 2.2l-7.8 2.3a1.8 1.8 0 0 1-2.2-1.2l-2.7-9a1.8 1.8 0 0 1 1.2-2.2Z|M11.6 3.2 18.4 2a1.8 1.8 0 0 1 2.1 1.5l1.3 7.4",play:"M8 5.5v13l10.5-6.5z",exit:"M15 4.5h2.5A2.5 2.5 0 0 1 20 7v10a2.5 2.5 0 0 1-2.5 2.5H15|M10 16l-4-4 4-4|M6 12h10",globe:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z|M3.4 9.5h17.2|M3.4 14.5h17.2|M12 3a14 14 0 0 1 0 18|M12 3a14 14 0 0 0 0 18",copy:"M9.5 9.5h9a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 8 20v-9A1.5 1.5 0 0 1 9.5 9.5Z|M5 15.5A1.5 1.5 0 0 1 3.5 14V5A1.5 1.5 0 0 1 5 3.5h9A1.5 1.5 0 0 1 15.5 5",check:"M4.5 12.8 9.5 17.5 19.5 6.8",close:"M6 6l12 12M18 6 6 18",chevron:"M6 9.5 12 15.5 18 9.5",volume:"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M15.2 9.2a4 4 0 0 1 0 5.6|M18 6.5a8 8 0 0 1 0 11","volume-x":"M11 5 6.5 8.8H3.5v6.4h3L11 19z|M16 9.5l5 5|M21 9.5l-5 5",sparkle:"M12 3.2 13.9 9l5.8 1.9-5.8 1.9L12 18.6 10.1 12.8 4.3 10.9 10.1 9z"},s={star:"M12 3.4l2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9L3.5 9.6l5.9-.8z",trophy:"M6.6 3h10.8v1.9h3.3v2.4a4.9 4.9 0 0 1-4.1 4.8 5 5 0 0 1-3.4 3v2.6h3.5V21H7.3v-3.3h3.5v-2.6a5 5 0 0 1-3.4-3A4.9 4.9 0 0 1 3.3 7.3V4.9h3.3Zm0 3.8H5.2v.5a3 3 0 0 0 1.4 2.4Zm10.8 0v2.9a3 3 0 0 0 1.4-2.4v-.5Z",medal:"M8.2 2.5h7.6l-2.4 5.1h-2.8ZM12 8.6a5.7 5.7 0 1 0 0 11.4 5.7 5.7 0 0 0 0-11.4Zm0 2.3 1.1 2.2 2.4.4-1.8 1.7.4 2.4-2.1-1.1-2.1 1.1.4-2.4-1.8-1.7 2.4-.4Z"},i=De(()=>(n[e.name]??"").split("|").filter(Boolean)),r=De(()=>s[e.name]??null);return(o,a)=>(R(),O("svg",{width:t.size,height:t.size,viewBox:"0 0 24 24",fill:"none","aria-hidden":"true",class:"shrink-0"},[r.value?(R(),O("path",{key:0,d:r.value,fill:"currentColor"},null,8,QS)):je("",!0),(R(!0),O(ae,null,nt(i.value,(l,c)=>(R(),O("path",{key:c,d:l,stroke:"currentColor","stroke-width":t.stroke,"stroke-linecap":"round","stroke-linejoin":"round"},null,8,XS))),128))],8,JS))}},ht={__name:"PopButton",props:{tone:{type:String,default:"grass"},size:{type:String,default:"md"},block:{type:Boolean,default:!1}},setup(t){const e=t,n={grass:"bg-grass text-white [--pop:theme(colors.grass.deep)]",coral:"bg-coral text-white [--pop:theme(colors.coral.deep)]",tangerine:"bg-tangerine text-white [--pop:theme(colors.tangerine.deep)]",sky:"bg-sky text-white [--pop:theme(colors.sky.deep)]",sunny:"bg-sunny text-ink [--pop:theme(colors.sunny.deep)]",violet:"bg-violet-600 text-white [--pop:theme(colors.violet.800)]",lilac:"bg-surface-sink text-violet-700 [--pop:#CFC3EF]",white:"bg-white text-violet-700 [--pop:#D9CFF2]"},s={sm:"px-4 py-2 text-base",md:"px-5 py-3 text-lg",lg:"px-6 py-4 text-2xl"},i=De(()=>["pop",n[e.tone]??n.grass,s[e.size]??s.md,e.block?"w-full":""]);return(r,o)=>(R(),O("button",{class:Ze(i.value),type:"button"},[Vg(r.$slots,"default")],2))}},ZS={viewBox:"0 0 100 100",class:"h-full w-full","aria-hidden":"true"},eI=["fill"],tI=["fill"],nI=["fill"],sI=["fill"],iI=["fill"],rI=["fill"],oI=["fill"],aI=["fill"],lI=["fill"],cI=["fill"],uI=["fill"],hI=["fill"],Mt={__name:"PlayerAvatar",props:{seed:{type:String,required:!0},size:{type:Number,default:56},ring:{type:String,default:""}},setup(t){const e=t;function n(d){let v=2166136261;for(let y=0;y<d.length;y++)v^=d.charCodeAt(y),v=Math.imul(v,16777619);return Math.abs(v)}const s=["#4FC3E8","#FF4D8D","#2BC24A","#C9B6F5","#FF8A3D","#FFC93C","#7C5CE6","#43C8BE"],i=["#F3C9A0","#E0A878","#C98A5B","#9C6336"],r=["#2A2545","#4A3120","#8C5A2B","#1C1C1C","#5C3A1E"],o=De(()=>n(e.seed)),a=De(()=>s[o.value%s.length]),l=De(()=>i[Math.floor(o.value/7)%i.length]),c=De(()=>r[Math.floor(o.value/31)%r.length]),u=De(()=>Math.floor(o.value/101)%6),h=De(()=>({turn:"outline outline-[3px] outline-offset-0 outline-sunny animate-ring-pulse",done:"outline outline-[3px] outline-offset-0 outline-grass",dim:"opacity-45 grayscale"})[e.ring]??"");return(d,v)=>(R(),O("span",{class:Ze(["relative inline-block shrink-0 overflow-hidden rounded-full",h.value]),style:Zi({width:`${t.size}px`,height:`${t.size}px`,background:a.value})},[(R(),O("svg",ZS,[v[0]||(v[0]=m("ellipse",{cx:"50",cy:"104",rx:"34",ry:"28",fill:"#FFFFFF",opacity:"0.92"},null,-1)),m("circle",{cx:"50",cy:"52",r:"26",fill:l.value},null,8,eI),u.value===0?(R(),O("path",{key:0,d:"M24 50a26 26 0 0 1 52 0c0-18-12-26-26-26S24 32 24 50Z",fill:c.value},null,8,tI)):u.value===1?(R(),O("path",{key:1,d:"M23 52c0-20 12-30 27-30s27 10 27 30c0-8-6-12-12-10-5-8-25-10-32 0-6-2-10 2-10 10Z",fill:c.value},null,8,nI)):u.value===2?(R(),O(ae,{key:2},[m("circle",{cx:"34",cy:"38",r:"11",fill:c.value},null,8,sI),m("circle",{cx:"50",cy:"31",r:"12",fill:c.value},null,8,iI),m("circle",{cx:"66",cy:"38",r:"11",fill:c.value},null,8,rI)],64)):u.value===3?(R(),O(ae,{key:3},[m("path",{d:"M24 54c-2-22 10-32 26-32s28 10 26 32c-4-4-4-14-10-16-6 6-30 6-34 0-6 2-6 12-8 16Z",fill:c.value},null,8,oI),m("path",{d:"M22 56c-4 10-2 22 4 26-2-12-1-20-4-26Z",fill:c.value},null,8,aI),m("path",{d:"M78 56c4 10 2 22-4 26 2-12 1-20 4-26Z",fill:c.value},null,8,lI)],64)):u.value===4?(R(),O(ae,{key:4},[m("path",{d:"M26 44c6-14 42-14 48 0-6-4-14 2-24 2s-18-6-24-2Z",fill:c.value},null,8,cI),m("path",{d:"M50 20l6 10h-12l6-10Z",fill:c.value},null,8,uI)],64)):(R(),O("path",{key:5,d:"M25 48c0-16 11-26 25-26s25 10 25 26c-3-6-9-9-13-6-6-5-18-5-24 0-4-3-10 0-13 6Z",fill:c.value},null,8,hI)),v[1]||(v[1]=m("circle",{cx:"41",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),v[2]||(v[2]=m("circle",{cx:"59",cy:"52",r:"3.2",fill:"#2A2545"},null,-1)),v[3]||(v[3]=m("path",{d:"M42 62q8 7 16 0",stroke:"#2A2545","stroke-width":"3","stroke-linecap":"round",fill:"none"},null,-1))]))],6))}},dI={class:"flex flex-1 flex-col"},fI={class:"relative px-2 pt-1 text-center"},pI={class:"mt-6 flex items-end justify-center"},mI={class:"card mt-7 p-5"},gI={class:"grid grid-cols-3 gap-2 text-center"},_I={class:"mt-2 font-display text-sm font-semibold leading-tight text-ink"},yI={class:"mt-0.5 text-xs leading-snug text-ink-soft"},vI={class:"mt-5 block"},bI={class:"mt-3 grid grid-cols-[1fr_auto] gap-2"},wI=["value"],CI={key:0,class:"mt-4 rounded-3xl border-2 border-tangerine/40 bg-tangerine/10 p-4"},EI={class:"flex items-center gap-2 font-display text-base font-bold text-ink"},SI={key:1,class:"mt-2 text-center text-xs text-ink-faint"},II={class:"mt-6 px-1"},TI={class:"mt-3 grid grid-cols-2 gap-3"},xI=["aria-pressed","onClick"],kI={class:"grid h-9 w-9 place-items-center rounded-xl bg-white/25 text-white"},AI={key:0,class:"absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-white text-grass"},RI={class:"mt-3 font-display text-xl font-bold leading-tight"},PI={class:"mt-1 text-xs leading-snug text-white/85"},NI={class:"mt-2 inline-block rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-bold"},MI={class:"-mx-4 mt-7"},OI={class:"overflow-hidden bg-ink-deep py-2.5"},DI={class:"flex w-max animate-ticker gap-5 whitespace-nowrap"},LI={class:"bg-ink-deep/90 py-2.5 text-center text-xs font-semibold text-white/45"},Gh={__name:"HomeOnline",setup(t){const e=Es(),n=["fan-a","fan-b","fan-c","fan-d","fan-e"],s=De(()=>{const l=Bl(yt.all.cards).slice(0,20).map(c=>c.n);return[...l,...l]}),i=De(()=>e.packCards.length),r=[{id:"stars",tone:"bg-tangerine",icon:"star"},{id:"deep",tone:"bg-sky",icon:"film"}],o=[{icon:"eye",tone:"bg-sky",t:"Everyone sees",d:"your secret card, except you"},{icon:"chat",tone:"bg-tangerine",t:"Ask yes/no",d:"questions to the room"},{icon:"star",tone:"bg-grass",t:"Guess fast",d:"fewer questions, more points"}],a=De(()=>e.myName.trim().length>=2);return(l,c)=>(R(),O("div",dI,[m("div",fI,[c[7]||(c[7]=v_('<div class="pointer-events-none absolute left-1/2 top-[-20vh] -z-10 h-[64vh] w-[64vh] -translate-x-1/2 rays animate-ray-spin" aria-hidden="true"></div><h1 class="font-display text-[3.5rem] font-bold leading-[0.85] text-white drop-shadow-[0_4px_0_rgba(74,43,166,0.55)]"> WHO<br>AM <span class="text-sunny">I?</span></h1><div class="mt-3 inline-block rounded-full bg-coral px-5 py-1.5 shadow-[0_4px_0_theme(colors.coral.deep)]"><span class="font-display text-sm font-semibold uppercase tracking-wide text-white"> Guess your own identity </span></div>',3)),m("div",pI,[(R(),O(ae,null,nt(n,(u,h)=>m("div",{key:u,class:Ze(["relative -mx-2 rounded-3xl bg-white p-1.5 shadow-float",h===2?"z-10 scale-[1.2] ring-4 ring-sunny animate-bob":"scale-90 opacity-90"])},[m("span",{class:Ze(["absolute -top-3 left-1/2 -translate-x-1/2 rounded-lg px-2 py-0.5 font-display text-xs font-bold shadow-[0_2px_0_rgba(0,0,0,0.18)]",h===2?"bg-coral text-white":"bg-sunny text-ink"])},"?",2),W(Mt,{seed:u,size:h===2?48:42},null,8,["seed","size"])],2)),64))])]),m("div",mI,[m("div",gI,[(R(),O(ae,null,nt(o,u=>m("div",{key:u.t},[m("span",{class:Ze(["mx-auto grid h-11 w-11 place-items-center rounded-2xl text-white shadow-inset",u.tone])},[W(we,{name:u.icon,size:22},null,8,["name"])],2),m("p",_I,$(u.t),1),m("p",yI,$(u.d),1)])),64))]),m("label",vI,[c[8]||(c[8]=m("span",{class:"font-display text-sm font-semibold text-ink-soft"},"Your name",-1)),Ba(m("input",{"onUpdate:modelValue":c[0]||(c[0]=u=>S(e).myName=u),type:"text",maxlength:"14",autocomplete:"nickname",spellcheck:"false",placeholder:"What should we call you?",class:"mt-1.5 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-bold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"},null,512),[[Ga,S(e).myName]])]),W(ht,{tone:"grass",size:"lg",block:"",class:"mt-4",disabled:!a.value||S(e).busy,onClick:c[1]||(c[1]=u=>S(e).host())},{default:ze(()=>[W(we,{name:"play",size:22}),se(" "+$(S(e).busy?"Opening…":"Create a room"),1)]),_:1},8,["disabled"]),c[15]||(c[15]=m("div",{class:"mt-3 flex items-center gap-3"},[m("span",{class:"h-px flex-1 bg-surface-sink"}),m("span",{class:"font-display text-xs font-bold uppercase tracking-wide text-ink-faint"}," or join one "),m("span",{class:"h-px flex-1 bg-surface-sink"})],-1)),m("div",bI,[m("input",{value:S(e).joinCode,type:"text",inputmode:"latin",autocapitalize:"characters",autocomplete:"off",spellcheck:"false",maxlength:"6",placeholder:"ROOM CODE",class:"h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 text-center font-display text-xl font-bold uppercase tracking-[0.25em] text-ink placeholder:tracking-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onInput:c[2]||(c[2]=u=>S(e).joinCode=u.target.value.toUpperCase()),onKeyup:c[3]||(c[3]=qa(u=>S(e).joinRoom(),["enter"]))},null,40,wI),W(ht,{tone:"sky",size:"md",disabled:!a.value||S(e).joinCode.length<6||S(e).busy,onClick:c[4]||(c[4]=u=>S(e).joinRoom())},{default:ze(()=>[...c[9]||(c[9]=[se(" Join ",-1)])]),_:1},8,["disabled"])]),S(e).needsRules?(R(),O("div",CI,[m("h3",EI,[W(we,{name:"help",size:18,class:"text-tangerine"}),c[10]||(c[10]=se(" Online play isn't switched on yet ",-1))]),c[12]||(c[12]=m("p",{class:"mt-1.5 text-sm leading-snug text-ink-soft"}," The database is refusing new rooms because the security rules for this game haven't been published. Everything else is ready and waiting. ",-1)),W(ht,{tone:"tangerine",size:"md",block:"",class:"mt-3",onClick:c[5]||(c[5]=u=>S(e).playDemo())},{default:ze(()=>[...c[11]||(c[11]=[se(" Play the demo instead ",-1)])]),_:1}),c[13]||(c[13]=m("p",{class:"mt-2 text-center text-xs text-ink-faint"}," The demo fills the room with bots on this device. ",-1))])):je("",!0),W(ht,{tone:"lilac",size:"md",block:"",class:"mt-3",onClick:c[6]||(c[6]=u=>S(e).go("howto"))},{default:ze(()=>[W(we,{name:"book",size:20}),c[14]||(c[14]=se(" How to play ",-1))]),_:1}),a.value?je("",!0):(R(),O("p",SI," Add your name first, then open or join a room. "))]),m("div",II,[c[16]||(c[16]=m("div",{class:"flex items-baseline justify-between"},[m("h2",{class:"font-display text-lg font-bold text-white"},"Pick your packs"),m("span",{class:"text-xs font-semibold text-white/60"},"Tap to toggle")],-1)),m("div",TI,[(R(),O(ae,null,nt(r,u=>m("button",{key:u.id,type:"button",class:Ze(["relative rounded-3xl p-4 text-left text-white transition-transform active:scale-[0.97]",[u.tone,S(e).packs.includes(u.id)?"shadow-float":"opacity-55 saturate-50"]]),"aria-pressed":S(e).packs.includes(u.id),onClick:h=>S(e).togglePack(u.id)},[m("span",kI,[W(we,{name:u.icon,size:19},null,8,["name"])]),S(e).packs.includes(u.id)?(R(),O("span",AI,[W(we,{name:"check",size:15,stroke:3})])):je("",!0),m("p",RI,$(S(yt)[u.id].name),1),m("p",PI,$(S(yt)[u.id].blurb),1),m("span",NI,$(S(yt)[u.id].cards.length)+" actors ",1)],10,xI)),64))])]),m("div",MI,[m("div",OI,[m("div",DI,[(R(!0),O(ae,null,nt(s.value,(u,h)=>(R(),O("span",{key:h,class:"font-display text-sm font-semibold text-white/70"},[se($(u)+" ",1),W(we,{name:"star",size:12,class:"inline text-sunny"})]))),128))])]),m("p",LI,$(i.value)+" actors in play · "+$(S(e).packs.length)+" pack"+$(S(e).packs.length>1?"s":"")+" on ",1)])]))}},FI={class:"flex flex-1 flex-col pt-2"},UI={class:"card mt-5 space-y-3 p-4"},$I={class:"font-display text-base font-bold text-ink"},BI={class:"mt-0.5 text-sm leading-snug text-ink-soft"},WI={class:"card mt-4 p-4"},HI={class:"mt-1 text-sm text-ink-soft"},VI={class:"mt-3 space-y-1.5 text-sm font-semibold"},jI={class:"flex justify-between border-b border-surface-sink pb-1.5"},zI={class:"text-coral"},KI={class:"flex justify-between border-b border-surface-sink pb-1.5"},GI={class:"text-coral"},qI={class:"flex justify-between border-b border-surface-sink pb-1.5"},YI={class:"text-coral"},JI={class:"flex justify-between pt-0.5"},QI={class:"text-grass"},XI={class:"mt-auto pb-4 pt-6 safe-b"},ZI={__name:"HowToOnline",setup(t){const e=Es(),n=[{n:"1",tone:"bg-sky",t:"Everyone gets a card",d:"An actor is dealt to each player. Every other phone shows yours. Yours never shows it to you."},{n:"2",tone:"bg-tangerine",t:"One move per turn",d:"Ask a yes/no question, make a guess, or pay to reveal one of your own films. One of the three — not two."},{n:"3",tone:"bg-bubblegum",t:"One person answers",d:"The player to your left answers, and it rotates. If a question cannot honestly be answered, they bounce it back and it costs you nothing."},{n:"4",tone:"bg-grass",t:"Race for the podium",d:"Solve it and you are out of the running order but still answer for everyone else. When the podium fills, the game ends."}];return(s,i)=>(R(),O("div",FI,[i[10]||(i[10]=m("h1",{class:"text-center font-display text-3xl font-bold text-white"},"How to play",-1)),m("div",UI,[(R(),O(ae,null,nt(n,r=>m("div",{key:r.n,class:"flex gap-3"},[m("span",{class:Ze(["grid h-9 w-9 shrink-0 place-items-center rounded-2xl font-display text-lg font-bold text-white shadow-inset",r.tone])},$(r.n),3),m("div",null,[m("h2",$I,$(r.t),1),m("p",BI,$(r.d),1)])])),64))]),m("div",WI,[i[7]||(i[7]=m("h2",{class:"font-display text-base font-bold text-ink"},"The maths",-1)),m("p",HI,[i[1]||(i[1]=se(" Every card starts worth ",-1)),m("strong",null,$(S(Qt).BASE),1),i[2]||(i[2]=se(" points. You spend as you go. ",-1))]),m("ul",VI,[m("li",jI,[i[3]||(i[3]=m("span",{class:"text-ink-soft"},"Question answered",-1)),m("span",zI,"−"+$(S(Qt).QUESTION),1)]),m("li",KI,[i[4]||(i[4]=m("span",{class:"text-ink-soft"},"Wrong guess",-1)),m("span",GI,"−"+$(S(Qt).WRONG),1)]),m("li",qI,[i[5]||(i[5]=m("span",{class:"text-ink-soft"},"Film revealed",-1)),m("span",YI,"−"+$(S(Qt).FILM),1)]),m("li",JI,[i[6]||(i[6]=m("span",{class:"text-ink-soft"},"Solve it, keep the rest",-1)),m("span",QI,"min "+$(S(Qt).FLOOR),1)])]),i[8]||(i[8]=m("p",{class:"mt-3 text-sm text-ink-soft"}," 3 players race for 2 places. 4 or more race for 3. Ranked by points, so the last to finish can still win. ",-1))]),m("div",XI,[W(ht,{tone:"grass",size:"lg",block:"",onClick:i[0]||(i[0]=r=>S(e).go("home"))},{default:ze(()=>[...i[9]||(i[9]=[se("Got it",-1)])]),_:1})])]))}},eT={class:"flex flex-1 flex-col pt-2"},tT={class:"card mt-5 p-5 text-center"},nT={class:"mt-1 font-display text-[3.2rem] font-bold leading-none tracking-[0.12em] text-violet-700"},sT={class:"card mt-4 p-5"},iT={class:"flex items-baseline justify-between"},rT={class:"font-display text-sm font-semibold text-ink-faint"},oT={class:"mt-4 space-y-2.5"},aT={class:"flex-1 truncate font-display text-base font-semibold text-ink"},lT={key:0,class:"text-ink-faint"},cT={key:0,class:"rounded-full bg-sunny px-2.5 py-0.5 font-display text-xs font-bold text-ink"},uT={class:"mt-auto pb-4 pt-6 safe-b"},hT={key:1,class:"rounded-2xl bg-white/15 px-4 py-3 text-center text-sm font-semibold text-white"},dT={key:2,class:"mt-2 text-center text-sm font-semibold text-white/70"},fT={__name:"LobbyView",setup(t){const e=Es(),n=Ni(!1),s=De(()=>{const a=e.order.map(c=>{var u;return{uid:c,name:((u=e.players[c])==null?void 0:u.name)??""}}),l=Math.max(0,Cr-a.length);return{taken:a,empty:l}}),i=De(()=>e.order.length>=Cr),r=De(()=>{var a;return!((a=e.room)!=null&&a.hostId)||e.room.hostId===e.me});async function o(){try{await navigator.clipboard.writeText(e.code),n.value=!0,setTimeout(()=>n.value=!1,1800)}catch{}}return(a,l)=>(R(),O("div",eT,[l[6]||(l[6]=m("h1",{class:"text-center font-display text-3xl font-bold text-white"},"Room open",-1)),l[7]||(l[7]=m("p",{class:"mt-1 text-center text-sm font-semibold text-white/70"}," Share the code. Everyone joins from their own phone. ",-1)),m("div",tT,[l[2]||(l[2]=m("p",{class:"font-display text-sm font-semibold uppercase tracking-wide text-ink-faint"}," Room code ",-1)),m("p",nT,$(S(e).code),1),W(ht,{tone:"lilac",size:"sm",class:"mt-3",onClick:o},{default:ze(()=>[W(we,{name:n.value?"check":"copy",size:17},null,8,["name"]),se(" "+$(n.value?"Copied":"Copy code"),1)]),_:1})]),m("div",sT,[m("div",iT,[l[3]||(l[3]=m("h2",{class:"font-display text-lg font-bold text-ink"},"In the room",-1)),m("span",rT,$(S(e).order.length)+" / "+$(S(Sy)),1)]),m("ul",oT,[(R(!0),O(ae,null,nt(s.value.taken,(c,u)=>(R(),O("li",{key:c.uid,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5 animate-pop-in"},[W(Mt,{seed:c.uid,size:40},null,8,["seed"]),m("span",aT,[se($(c.name),1),c.uid===S(e).me?(R(),O("span",lT," (you)")):je("",!0)]),u===0?(R(),O("span",cT,"HOST")):je("",!0)]))),128)),(R(!0),O(ae,null,nt(s.value.empty,c=>(R(),O("li",{key:`empty-${c}`,class:"flex items-center gap-3 rounded-2xl border-2 border-dashed border-surface-sink px-3 py-2.5"},[...l[4]||(l[4]=[m("span",{class:"grid h-10 w-10 place-items-center rounded-full bg-surface text-ink-faint"},"?",-1),m("span",{class:"text-sm font-semibold text-ink-faint"},"Waiting for a player…",-1)])]))),128))])]),m("div",uT,[r.value?(R(),Fi(ht,{key:0,tone:"grass",size:"lg",block:"",disabled:!i.value||S(e).busy,onClick:l[0]||(l[0]=c=>S(e).startGame())},{default:ze(()=>[...l[5]||(l[5]=[se(" Deal the cards ",-1)])]),_:1},8,["disabled"])):(R(),O("p",hT," Waiting for the host to deal… ")),r.value&&!i.value?(R(),O("p",dT,$(S(Cr)-S(e).order.length)+" more to go — you need at least "+$(S(Cr))+". ",1)):je("",!0),m("button",{type:"button",class:"mt-3 w-full text-center text-sm font-semibold text-white/55 underline-offset-4 hover:underline",onClick:l[1]||(l[1]=c=>S(e).leave())},$(r.value?"Close the room":"Leave"),1)])]))}},pT={class:"card p-4"},mT=["aria-expanded"],gT={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},_T={class:"flex items-center gap-2"},yT={class:"text-xs font-semibold text-ink-faint"},vT={key:0,class:"mt-3 space-y-1.5"},bT={class:"min-w-0 flex-1 truncate font-display text-sm font-semibold text-ink"},wT={key:0,class:"text-xs font-bold text-tangerine"},CT={key:1,class:"text-xs font-bold text-grass"},ET=["title"],ST={key:1,class:"flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"},IT={__name:"CardsOnTable",setup(t){const e=Es(),n=Ni(!0);return(s,i)=>(R(),O("div",pT,[m("button",{type:"button",class:"flex w-full items-center justify-between gap-2","aria-expanded":n.value,onClick:i[0]||(i[0]=r=>n.value=!n.value)},[m("h3",gT,[W(we,{name:"cards",size:20,class:"text-violet-600"}),i[1]||(i[1]=se(" Cards on the table ",-1))]),m("span",_T,[m("span",yT,$(n.value?"Hide":"Show"),1),W(we,{name:"chevron",size:18,class:Ze(["text-ink-faint transition-transform duration-200",n.value?"rotate-180":""])},null,8,["class"])])],8,mT),i[3]||(i[3]=m("p",{class:"mt-1 text-xs font-semibold text-ink-faint"}," Who is holding which actor. Yours is the one you cannot see. ",-1)),n.value?(R(),O("ul",vT,[(R(!0),O(ae,null,nt(S(e).order,r=>{var o,a,l,c,u,h,d;return R(),O("li",{key:r,class:Ze(["flex items-center gap-2.5 rounded-2xl px-2.5 py-2",[r===S(e).activeUid?"bg-sunny/25":"bg-surface",(l=(a=(o=S(e).room)==null?void 0:o.progress)==null?void 0:a[r])!=null&&l.solved?"opacity-60":""]])},[W(Mt,{seed:r,size:32,ring:r===S(e).activeUid?"turn":""},null,8,["seed","ring"]),m("span",bT,[se($(r===S(e).me?"You":(c=S(e).players[r])==null?void 0:c.name)+" ",1),r===S(e).activeUid?(R(),O("span",wT,"· on turn")):(d=(h=(u=S(e).room)==null?void 0:u.progress)==null?void 0:h[r])!=null&&d.solved?(R(),O("span",CT,"· solved")):je("",!0)]),S(e).secretOf(r)?(R(),O("span",{key:0,class:"shrink-0 truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white",title:S(e).secretOf(r).actor},$(S(e).secretOf(r).actor),9,ET)):(R(),O("span",ST,[W(we,{name:"eye-off",size:15}),i[2]||(i[2]=se(" hidden",-1))]))],2)}),128))])):je("",!0)]))}},TT={class:"flex flex-1 flex-col pb-24"},xT={class:"-mx-4 overflow-x-auto px-4 no-bar"},kT={class:"flex w-max gap-3 pb-1"},AT={class:"relative"},RT={key:0,class:"absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-sunny px-1.5 py-px font-display text-[0.6rem] font-bold text-ink"},PT={key:1,class:"absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-grass px-1.5 py-px font-display text-[0.6rem] font-bold text-white"},NT={class:"mt-1 w-full truncate text-center font-display text-xs font-semibold text-white"},MT={class:"font-display text-xs font-bold text-sunny"},OT={class:"card mt-4 p-4"},DT={class:"flex items-center justify-between"},LT={class:"pill bg-surface-sink text-violet-700"},FT={key:0,class:"mt-3 rounded-2xl bg-surface px-3 py-2.5 text-sm font-semibold text-ink-soft"},UT={class:"mt-3 grid grid-cols-2 gap-2.5"},$T={class:"grid h-8 w-8 place-items-center rounded-xl bg-white/25"},BT={class:"grid h-8 w-8 place-items-center rounded-xl bg-white/25"},WT=["disabled"],HT={class:"flex items-center gap-3"},VT={class:"min-w-0"},jT={class:"truncate font-display text-xl font-bold text-ink"},zT={class:"text-sm font-semibold text-ink-soft"},KT={class:"mt-3 flex items-center justify-between gap-2 rounded-2xl bg-surface px-3 py-2.5"},GT={class:"truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},qT={class:"mt-2 text-xs font-semibold text-ink-faint"},YT={key:0,class:"card mt-3 p-4"},JT={class:"mt-2 flex flex-wrap gap-2"},QT={class:"card mt-3 flex-1 p-4"},XT={class:"flex items-baseline justify-between"},ZT={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},ex={class:"text-xs font-semibold text-ink-faint"},tx={key:0,class:"mt-3 divide-y divide-surface-sink"},nx={class:"min-w-0 flex-1"},sx={class:"text-xs font-bold text-violet-600"},ix={class:"font-semibold text-ink-faint"},rx={key:0,class:"font-display text-base font-semibold text-ink"},ox={key:1,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink"},ax={key:2,class:"flex items-center gap-1.5 font-display text-base font-semibold text-ink"},lx={key:1,class:"mt-6 text-center text-sm font-semibold text-ink-faint"},cx={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},ux={class:"mt-3 space-y-2"},hx={class:"min-w-0 flex-1"},dx={class:"truncate font-display text-base font-semibold text-ink"},fx={class:"text-xs font-semibold text-ink-faint"},px={key:0,class:"shrink-0 rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},mx={key:1,class:"flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"},gx={class:"flex items-center gap-2 font-display text-lg font-bold text-ink"},_x={class:"mt-3 space-y-2"},yx={class:"w-5 font-display text-lg font-bold text-ink-faint"},vx={class:"min-w-0 flex-1 truncate font-display text-base font-semibold text-ink"},bx={key:0,class:"text-xs font-bold text-grass"},wx={class:"font-display text-xl font-bold text-violet-700"},Cx={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-ink-deep p-4 pb-6 shadow-float safe-b"},Ex={class:"flex items-start gap-3"},Sx={class:"min-w-0 flex-1"},Ix={class:"text-xs font-bold text-sunny"},Tx={class:"mt-0.5 font-display text-lg font-bold leading-snug text-white"},xx={class:"mt-3 flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2.5"},kx={class:"shrink-0 text-xs font-bold uppercase tracking-wide text-white/55"},Ax={class:"min-w-0 flex-1 truncate font-display text-xl font-bold text-sunny"},Rx={class:"mt-4 grid grid-cols-2 gap-3"},Px={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"},Nx={class:"mt-1 text-sm text-ink-soft"},Mx={class:"mt-3 grid grid-cols-[1fr_auto] gap-2.5"},Ox={key:0,class:"fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"},Dx={class:"mt-1 text-sm text-ink-soft"},Lx={class:"mt-3 grid grid-cols-[1fr_auto] gap-2.5"},Fx={class:"fixed inset-x-0 bottom-0 z-30 border-t border-surface-sink bg-white/95 backdrop-blur safe-b"},Ux={class:"mx-auto flex max-w-[30rem] items-stretch justify-around px-2 pt-2"},$x=["onClick"],Bx={class:"font-display text-xs font-semibold"},Wx={__name:"GameView",setup(t){const e=Es(),n=Ni(""),s=Ni(""),i=[{id:"players",icon:"users",label:"Players"},{id:"history",icon:"clock",label:"History"},{id:"board",icon:"trophy",label:"Leaderboard"}],r=De(()=>{var h;return((h=e.players[e.activeUid])==null?void 0:h.name)??""}),o=De(()=>{var h;return e.pending?((h=e.players[e.pending.askerUid])==null?void 0:h.name)??"":""}),a=De(()=>[...e.history].reverse());function l(h){if(!h)return"just now";const d=Math.max(0,Math.round((Date.now()-h)/1e3));return d<60?`${d}s ago`:`${Math.round(d/60)}m ago`}function c(){const h=n.value.trim();h&&(e.ask(h),n.value="")}function u(){const h=s.value.trim();h&&(e.guess(h),s.value="")}return(h,d)=>{var v,y;return R(),O("div",TT,[m("div",xT,[m("div",kT,[(R(!0),O(ae,null,nt(S(e).order,_=>{var b,k,B,V,G,A,F;return R(),O("div",{key:_,class:"flex w-[72px] flex-col items-center gap-1"},[m("div",AT,[W(Mt,{seed:_,size:54,ring:(k=(b=S(e).room.progress)==null?void 0:b[_])!=null&&k.solved?"done":_===S(e).activeUid?"turn":""},null,8,["seed","ring"]),_===S(e).activeUid?(R(),O("span",RT,"TURN")):(V=(B=S(e).room.progress)==null?void 0:B[_])!=null&&V.solved?(R(),O("span",PT,"DONE")):je("",!0)]),m("p",NT,$(_===S(e).me?"You":(G=S(e).players[_])==null?void 0:G.name),1),m("p",MT,[W(we,{name:"star",size:12,class:"inline"}),se(" "+$(((F=(A=S(e).room.progress)==null?void 0:A[_])==null?void 0:F.score)??0),1)])])}),128))])]),m("div",OT,[S(e).isMyTurn?(R(),O(ae,{key:0},[m("div",DT,[d[10]||(d[10]=m("h2",{class:"font-display text-2xl font-bold text-coral"},"Your turn!",-1)),m("span",LT,[W(we,{name:"star",size:14}),se(" worth "+$(S(e).myWorth),1)])]),S(e).pending?(R(),O("p",FT," Waiting on "+$((v=S(e).players[S(e).pending.answererUid])==null?void 0:v.name)+" to answer “"+$(S(e).pending.question)+"”… ",1)):(R(),O(ae,{key:1},[m("div",UT,[m("button",{type:"button",class:"rounded-2xl bg-sky p-3 text-left text-white shadow-[0_5px_0_theme(colors.sky.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.sky.deep)]",onClick:d[0]||(d[0]=_=>S(e).composing=!0)},[m("span",$T,[W(we,{name:"help",size:18})]),d[11]||(d[11]=m("p",{class:"mt-2 font-display text-base font-bold leading-tight"},"Ask question",-1)),d[12]||(d[12]=m("p",{class:"mt-0.5 text-xs leading-snug text-white/85"},"Costs 1 point",-1))]),m("button",{type:"button",class:"rounded-2xl bg-tangerine p-3 text-left text-white shadow-[0_5px_0_theme(colors.tangerine.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.tangerine.deep)]",onClick:d[1]||(d[1]=_=>S(e).guessing=!0)},[m("span",BT,[W(we,{name:"bulb",size:18})]),d[13]||(d[13]=m("p",{class:"mt-2 font-display text-base font-bold leading-tight"},"Make a guess",-1)),d[14]||(d[14]=m("p",{class:"mt-0.5 text-xs leading-snug text-white/85"},"Wrong costs 2",-1))])]),m("button",{type:"button",class:"mt-2.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-surface py-2.5 font-display text-sm font-bold text-violet-700 disabled:opacity-40",disabled:S(e).filmsLeft<=0,onClick:d[2]||(d[2]=_=>S(e).showFilm())},[W(we,{name:"film",size:17}),d[15]||(d[15]=se(" Reveal one of my films · costs 3 ",-1))],8,WT)],64))],64)):(R(),O(ae,{key:1},[m("div",HT,[W(Mt,{seed:S(e).activeUid??"x",size:42,ring:"turn"},null,8,["seed"]),m("div",VT,[m("h2",jT,$(r.value)+"'s turn ",1),m("p",zT,$(S(e).pending?"Question on the table":"Thinking…"),1)])]),m("div",KT,[d[16]||(d[16]=m("span",{class:"text-sm font-semibold text-ink-soft"},"They are holding",-1)),m("span",GT,$(((y=S(e).secretOf(S(e).activeUid))==null?void 0:y.actor)??"—"),1)]),m("p",qT,$(S(e).placesLeft)+" place"+$(S(e).placesLeft===1?"":"s")+" left on the podium. ",1)],64))]),W(IT,{class:"mt-3"}),S(e).myFilms.length?(R(),O("div",YT,[d[17]||(d[17]=m("h3",{class:"font-display text-sm font-bold uppercase tracking-wide text-ink-faint"}," Films you paid for ",-1)),m("div",JT,[(R(!0),O(ae,null,nt(S(e).myFilms,_=>(R(),O("span",{key:_,class:"rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-semibold text-white"},$(_),1))),128))])])):je("",!0),m("div",QT,[S(e).tab==="history"?(R(),O(ae,{key:0},[m("div",XT,[m("h3",ZT,[W(we,{name:"clock",size:20,class:"text-violet-600"}),d[18]||(d[18]=se(" Question history ",-1))]),m("span",ex,$(S(e).history.length)+" entr"+$(S(e).history.length===1?"y":"ies"),1)]),a.value.length?(R(),O("ul",tx,[(R(!0),O(ae,null,nt(a.value,(_,b)=>(R(),O("li",{key:b,class:"flex items-start gap-3 py-2.5"},[W(Mt,{seed:_.uid,size:36},null,8,["seed"]),m("div",nx,[m("p",sx,[se($(_.uid===S(e).me?"You":_.name)+" ",1),m("span",ix,"· "+$(l(_.at)),1)]),_.type==="ask"?(R(),O("p",rx,$(_.question),1)):_.type==="film"?(R(),O("p",ox,[W(we,{name:"film",size:16,class:"text-violet-600"}),se(" Revealed "+$(_.film),1)])):(R(),O("p",ax,[W(we,{name:"bulb",size:16,class:"text-tangerine"}),se(" Guessed “"+$(_.guess)+"” ",1)]))]),_.type==="ask"?(R(),O("span",{key:0,class:Ze(["shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white",_.answer==="yes"?"bg-grass":"bg-coral"])},[W(we,{name:_.answer==="yes"?"check":"close",size:13,stroke:3},null,8,["name"]),se(" "+$(_.answer==="yes"?"YES":"NO"),1)],2)):_.type==="guess"?(R(),O("span",{key:1,class:Ze(["shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white",_.correct?"bg-grass":"bg-coral"])},[W(we,{name:_.correct?"check":"close",size:13,stroke:3},null,8,["name"]),se(" "+$(_.correct?"GOT IT":"NOPE"),1)],2)):je("",!0)]))),128))])):(R(),O("p",lx," Nothing asked yet. The first question is the hardest. "))],64)):S(e).tab==="players"?(R(),O(ae,{key:1},[m("h3",cx,[W(we,{name:"users",size:20,class:"text-violet-600"}),d[19]||(d[19]=se(" Players ",-1))]),m("ul",ux,[(R(!0),O(ae,null,nt(S(e).order,_=>{var b,k,B,V,G,A,F,K,L,j;return R(),O("li",{key:_,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"},[W(Mt,{seed:_,size:40},null,8,["seed"]),m("div",hx,[m("p",dx,$(_===S(e).me?"You":(b=S(e).players[_])==null?void 0:b.name),1),m("p",fx,$(((B=(k=S(e).room.progress)==null?void 0:k[_])==null?void 0:B.turns)??0)+" turn"+$((((G=(V=S(e).room.progress)==null?void 0:V[_])==null?void 0:G.turns)??0)===1?"":"s")+" · "+$(((F=(A=S(e).room.progress)==null?void 0:A[_])==null?void 0:F.questions)??0)+" question"+$((((L=(K=S(e).room.progress)==null?void 0:K[_])==null?void 0:L.questions)??0)===1?"":"s"),1)]),_!==S(e).me?(R(),O("span",px,$((j=S(e).secretOf(_))==null?void 0:j.actor),1)):(R(),O("span",mx,[W(we,{name:"eye-off",size:15}),d[20]||(d[20]=se(" hidden",-1))]))])}),128))])],64)):(R(),O(ae,{key:2},[m("h3",gx,[W(we,{name:"trophy",size:20,class:"text-sunny"}),d[21]||(d[21]=se(" Leaderboard ",-1))]),m("ol",_x,[(R(!0),O(ae,null,nt(S(e).standings,(_,b)=>(R(),O("li",{key:_.uid,class:Ze(["flex items-center gap-3 rounded-2xl px-3 py-2.5",b===0?"bg-sunny/25":"bg-surface"])},[m("span",yx,$(b+1),1),W(Mt,{seed:_.uid,size:36},null,8,["seed"]),m("span",vx,$(_.uid===S(e).me?"You":_.name),1),_.solved?(R(),O("span",bx,"SOLVED")):je("",!0),m("span",wx,$(_.score),1)],2))),128))])],64))]),W(Ci,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:ze(()=>{var _;return[S(e).iAnswer?(R(),O("div",Cx,[d[25]||(d[25]=m("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/25"},null,-1)),m("div",Ex,[W(Mt,{seed:S(e).pending.askerUid,size:44},null,8,["seed"]),m("div",Sx,[m("p",Ix,$(o.value)+" is asking about their identity ",1),m("p",Tx," “"+$(S(e).pending.question)+"” ",1)]),d[22]||(d[22]=m("span",{class:"shrink-0 rounded-lg bg-sunny px-2 py-1 text-center font-display text-xs font-bold leading-tight text-ink"},[se(" YOU"),m("br"),se("ANSWER ")],-1))]),m("div",xx,[m("span",kx,$(o.value)+" is ",1),m("span",Ax,$(((_=S(e).secretOf(S(e).pending.askerUid))==null?void 0:_.actor)??"—"),1)]),m("div",Rx,[W(ht,{tone:"grass",size:"lg",onClick:d[3]||(d[3]=b=>S(e).answer("yes"))},{default:ze(()=>[W(we,{name:"check",size:22,stroke:3}),d[23]||(d[23]=se(" Yes ",-1))]),_:1}),W(ht,{tone:"coral",size:"lg",onClick:d[4]||(d[4]=b=>S(e).answer("no"))},{default:ze(()=>[W(we,{name:"close",size:22,stroke:3}),d[24]||(d[24]=se(" No ",-1))]),_:1})]),m("button",{type:"button",class:"mt-3 w-full text-center text-sm font-semibold text-white/50 underline-offset-4 hover:underline",onClick:d[5]||(d[5]=b=>S(e).skipAnswer())}," Can't answer that yes or no — ask again ")])):je("",!0)]}),_:1}),W(Ci,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:ze(()=>{var _;return[S(e).composing?(R(),O("div",Px,[d[30]||(d[30]=m("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink"},null,-1)),d[31]||(d[31]=m("h3",{class:"font-display text-xl font-bold text-ink"},"Ask the room",-1)),m("p",Nx,[d[26]||(d[26]=se(" It has to be answerable with yes or no. ",-1)),m("strong",null,$((_=S(e).players[S(e).answererUid])==null?void 0:_.name),1),d[27]||(d[27]=se(" will answer. ",-1))]),Ba(m("input",{"onUpdate:modelValue":d[6]||(d[6]=b=>n.value=b),type:"text",maxlength:"140",placeholder:"Am I still acting?",class:"mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:qa(c,["enter"])},null,544),[[Ga,n.value]]),m("div",Mx,[W(ht,{tone:"sky",size:"md",disabled:!n.value.trim(),onClick:c},{default:ze(()=>[...d[28]||(d[28]=[se(" Ask it ",-1)])]),_:1},8,["disabled"]),W(ht,{tone:"lilac",size:"md",onClick:d[7]||(d[7]=b=>S(e).composing=!1)},{default:ze(()=>[...d[29]||(d[29]=[se("Cancel",-1)])]),_:1})])])):je("",!0)]}),_:1}),W(Ci,{"enter-active-class":"transition duration-300","enter-from-class":"translate-y-full","leave-active-class":"transition duration-200","leave-to-class":"translate-y-full"},{default:ze(()=>[S(e).guessing?(R(),O("div",Ox,[d[34]||(d[34]=m("div",{class:"mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink"},null,-1)),d[35]||(d[35]=m("h3",{class:"font-display text-xl font-bold text-ink"},"Who are you?",-1)),m("p",Dx," Right and you bank "+$(S(e).myWorth)+" points. Wrong costs 2 and the turn. ",1),Ba(m("input",{"onUpdate:modelValue":d[8]||(d[8]=_=>s.value=_),type:"text",maxlength:"60",placeholder:"Name the actor",class:"mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none",onKeyup:qa(u,["enter"])},null,544),[[Ga,s.value]]),m("div",Lx,[W(ht,{tone:"tangerine",size:"md",disabled:!s.value.trim(),onClick:u},{default:ze(()=>[...d[32]||(d[32]=[se(" That's me ",-1)])]),_:1},8,["disabled"]),W(ht,{tone:"lilac",size:"md",onClick:d[9]||(d[9]=_=>S(e).guessing=!1)},{default:ze(()=>[...d[33]||(d[33]=[se("Cancel",-1)])]),_:1})])])):je("",!0)]),_:1}),m("nav",Fx,[m("div",Ux,[(R(),O(ae,null,nt(i,_=>m("button",{key:_.id,type:"button",class:Ze(["flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 transition",S(e).tab===_.id?"bg-surface text-violet-700":"text-ink-faint"]),onClick:b=>S(e).tab=_.id},[W(we,{name:_.icon,size:21},null,8,["name"]),m("span",Bx,$(_.label),1)],10,$x)),64))])])])}}};var Lc={};(function t(e,n,s,i){var r=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),o=typeof Path2D=="function"&&typeof DOMMatrix=="function",a=function(){if(!e.OffscreenCanvas)return!1;try{var C=new OffscreenCanvas(1,1),g=C.getContext("2d");g.fillRect(0,0,1,1);var z=C.transferToImageBitmap();g.createPattern(z,"no-repeat")}catch{return!1}return!0}();function l(){}function c(C){var g=n.exports.Promise,z=g!==void 0?g:e.Promise;return typeof z=="function"?new z(C):(C(l,l),null)}var u=function(C,g){return{transform:function(z){if(C)return z;if(g.has(z))return g.get(z);var te=new OffscreenCanvas(z.width,z.height),re=te.getContext("2d");return re.drawImage(z,0,0),g.set(z,te),te},clear:function(){g.clear()}}}(a,new Map),h=function(){var C=Math.floor(16.666666666666668),g,z,te={},re=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(g=function(le){var oe=Math.random();return te[oe]=requestAnimationFrame(function Q(ce){re===ce||re+C-1<ce?(re=ce,delete te[oe],le()):te[oe]=requestAnimationFrame(Q)}),oe},z=function(le){te[le]&&cancelAnimationFrame(te[le])}):(g=function(le){return setTimeout(le,C)},z=function(le){return clearTimeout(le)}),{frame:g,cancel:z}}(),d=function(){var C,g,z={};function te(re){function le(oe,Q){re.postMessage({options:oe||{},callback:Q})}re.init=function(Q){var ce=Q.transferControlToOffscreen();re.postMessage({canvas:ce},[ce])},re.fire=function(Q,ce,ve){if(g)return le(Q,null),g;var Ue=Math.random().toString(36).slice(2);return g=c(function(f){function p(w){w.data.callback===Ue&&(delete z[Ue],re.removeEventListener("message",p),g=null,u.clear(),ve(),f())}re.addEventListener("message",p),le(Q,Ue),z[Ue]=p.bind(null,{data:{callback:Ue}})}),g},re.reset=function(){re.postMessage({reset:!0});for(var Q in z)z[Q](),delete z[Q]}}return function(){if(C)return C;if(!s&&r){var re=["var CONFETTI, SIZE = {}, module = {};","("+t.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{C=new Worker(URL.createObjectURL(new Blob([re])))}catch(le){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("🎊 Could not load worker",le),null}te(C)}return C}}(),v={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function y(C,g){return g?g(C):C}function _(C){return C!=null}function b(C,g,z){return y(C&&_(C[g])?C[g]:v[g],z)}function k(C){return C<0?0:Math.floor(C)}function B(C,g){return Math.floor(Math.random()*(g-C))+C}function V(C){return parseInt(C,16)}function G(C){return C.map(A)}function A(C){var g=String(C).replace(/[^0-9a-f]/gi,"");return g.length<6&&(g=g[0]+g[0]+g[1]+g[1]+g[2]+g[2]),{r:V(g.substring(0,2)),g:V(g.substring(2,4)),b:V(g.substring(4,6))}}function F(C){var g=b(C,"origin",Object);return g.x=b(g,"x",Number),g.y=b(g,"y",Number),g}function K(C){C.width=document.documentElement.clientWidth,C.height=document.documentElement.clientHeight}function L(C){var g=C.getBoundingClientRect();C.width=g.width,C.height=g.height}function j(C){var g=document.createElement("canvas");return g.style.position="fixed",g.style.top="0px",g.style.left="0px",g.style.pointerEvents="none",g.style.zIndex=C,g}function ne(C,g,z,te,re,le,oe,Q,ce){C.save(),C.translate(g,z),C.rotate(le),C.scale(te,re),C.arc(0,0,1,oe,Q,ce),C.restore()}function _e(C){var g=C.angle*(Math.PI/180),z=C.spread*(Math.PI/180);return{x:C.x,y:C.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:C.startVelocity*.5+Math.random()*C.startVelocity,angle2D:-g+(.5*z-Math.random()*z),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:C.color,shape:C.shape,tick:0,totalTicks:C.ticks,decay:C.decay,drift:C.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:C.gravity*3,ovalScalar:.6,scalar:C.scalar,flat:C.flat}}function U(C,g){g.x+=Math.cos(g.angle2D)*g.velocity+g.drift,g.y+=Math.sin(g.angle2D)*g.velocity+g.gravity,g.velocity*=g.decay,g.flat?(g.wobble=0,g.wobbleX=g.x+10*g.scalar,g.wobbleY=g.y+10*g.scalar,g.tiltSin=0,g.tiltCos=0,g.random=1):(g.wobble+=g.wobbleSpeed,g.wobbleX=g.x+10*g.scalar*Math.cos(g.wobble),g.wobbleY=g.y+10*g.scalar*Math.sin(g.wobble),g.tiltAngle+=.1,g.tiltSin=Math.sin(g.tiltAngle),g.tiltCos=Math.cos(g.tiltAngle),g.random=Math.random()+2);var z=g.tick++/g.totalTicks,te=g.x+g.random*g.tiltCos,re=g.y+g.random*g.tiltSin,le=g.wobbleX+g.random*g.tiltCos,oe=g.wobbleY+g.random*g.tiltSin;if(C.fillStyle="rgba("+g.color.r+", "+g.color.g+", "+g.color.b+", "+(1-z)+")",C.beginPath(),o&&g.shape.type==="path"&&typeof g.shape.path=="string"&&Array.isArray(g.shape.matrix))C.fill(he(g.shape.path,g.shape.matrix,g.x,g.y,Math.abs(le-te)*.1,Math.abs(oe-re)*.1,Math.PI/10*g.wobble));else if(g.shape.type==="bitmap"){var Q=Math.PI/10*g.wobble,ce=Math.abs(le-te)*.1,ve=Math.abs(oe-re)*.1,Ue=g.shape.bitmap.width*g.scalar,f=g.shape.bitmap.height*g.scalar,p=new DOMMatrix([Math.cos(Q)*ce,Math.sin(Q)*ce,-Math.sin(Q)*ve,Math.cos(Q)*ve,g.x,g.y]);p.multiplySelf(new DOMMatrix(g.shape.matrix));var w=C.createPattern(u.transform(g.shape.bitmap),"no-repeat");w.setTransform(p),C.globalAlpha=1-z,C.fillStyle=w,C.fillRect(g.x-Ue/2,g.y-f/2,Ue,f),C.globalAlpha=1}else if(g.shape==="circle")C.ellipse?C.ellipse(g.x,g.y,Math.abs(le-te)*g.ovalScalar,Math.abs(oe-re)*g.ovalScalar,Math.PI/10*g.wobble,0,2*Math.PI):ne(C,g.x,g.y,Math.abs(le-te)*g.ovalScalar,Math.abs(oe-re)*g.ovalScalar,Math.PI/10*g.wobble,0,2*Math.PI);else if(g.shape==="star")for(var E=Math.PI/2*3,I=4*g.scalar,x=8*g.scalar,P=g.x,N=g.y,M=5,T=Math.PI/M;M--;)P=g.x+Math.cos(E)*x,N=g.y+Math.sin(E)*x,C.lineTo(P,N),E+=T,P=g.x+Math.cos(E)*I,N=g.y+Math.sin(E)*I,C.lineTo(P,N),E+=T;else C.moveTo(Math.floor(g.x),Math.floor(g.y)),C.lineTo(Math.floor(g.wobbleX),Math.floor(re)),C.lineTo(Math.floor(le),Math.floor(oe)),C.lineTo(Math.floor(te),Math.floor(g.wobbleY));return C.closePath(),C.fill(),g.tick<g.totalTicks}function pe(C,g,z,te,re){var le=g.slice(),oe=C.getContext("2d"),Q,ce,ve=c(function(Ue){function f(){Q=ce=null,oe.clearRect(0,0,te.width,te.height),u.clear(),re(),Ue()}function p(){s&&!(te.width===i.width&&te.height===i.height)&&(te.width=C.width=i.width,te.height=C.height=i.height),!te.width&&!te.height&&(z(C),te.width=C.width,te.height=C.height),oe.clearRect(0,0,te.width,te.height),le=le.filter(function(w){return U(oe,w)}),le.length?Q=h.frame(p):f()}Q=h.frame(p),ce=f});return{addFettis:function(Ue){return le=le.concat(Ue),ve},canvas:C,promise:ve,reset:function(){Q&&h.cancel(Q),ce&&ce()}}}function Oe(C,g){var z=!C,te=!!b(g||{},"resize"),re=!1,le=b(g,"disableForReducedMotion",Boolean),oe=r&&!!b(g||{},"useWorker"),Q=oe?d():null,ce=z?K:L,ve=C&&Q?!!C.__confetti_initialized:!1,Ue=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,f;function p(E,I,x){for(var P=b(E,"particleCount",k),N=b(E,"angle",Number),M=b(E,"spread",Number),T=b(E,"startVelocity",Number),q=b(E,"decay",Number),H=b(E,"gravity",Number),Y=b(E,"drift",Number),Z=b(E,"colors",G),me=b(E,"ticks",Number),Ee=b(E,"shapes"),Se=b(E,"scalar"),Ve=!!b(E,"flat"),Ke=F(E),gt=P,_t=[],Pt=C.width*Ke.x,mr=C.height*Ke.y;gt--;)_t.push(_e({x:Pt,y:mr,angle:N,spread:M,startVelocity:T,color:Z[gt%Z.length],shape:Ee[B(0,Ee.length)],ticks:me,decay:q,gravity:H,drift:Y,scalar:Se,flat:Ve}));return f?f.addFettis(_t):(f=pe(C,_t,ce,I,x),f.promise)}function w(E){var I=le||b(E,"disableForReducedMotion",Boolean),x=b(E,"zIndex",Number);if(I&&Ue)return c(function(T){T()});z&&f?C=f.canvas:z&&!C&&(C=j(x),document.body.appendChild(C)),te&&!ve&&ce(C);var P={width:C.width,height:C.height};Q&&!ve&&Q.init(C),ve=!0,Q&&(C.__confetti_initialized=!0);function N(){if(Q){var T={getBoundingClientRect:function(){if(!z)return C.getBoundingClientRect()}};ce(T),Q.postMessage({resize:{width:T.width,height:T.height}});return}P.width=P.height=null}function M(){f=null,te&&(re=!1,e.removeEventListener("resize",N)),z&&C&&(document.body.contains(C)&&document.body.removeChild(C),C=null,ve=!1)}return te&&!re&&(re=!0,e.addEventListener("resize",N,!1)),Q?Q.fire(E,P,M):p(E,P,M)}return w.reset=function(){Q&&Q.reset(),f&&f.reset()},w}var at;function Ce(){return at||(at=Oe(null,{useWorker:!0,resize:!0})),at}function he(C,g,z,te,re,le,oe){var Q=new Path2D(C),ce=new Path2D;ce.addPath(Q,new DOMMatrix(g));var ve=new Path2D;return ve.addPath(ce,new DOMMatrix([Math.cos(oe)*re,Math.sin(oe)*re,-Math.sin(oe)*le,Math.cos(oe)*le,z,te])),ve}function xe(C){if(!o)throw new Error("path confetti are not supported in this browser");var g,z;typeof C=="string"?g=C:(g=C.path,z=C.matrix);var te=new Path2D(g),re=document.createElement("canvas"),le=re.getContext("2d");if(!z){for(var oe=1e3,Q=oe,ce=oe,ve=0,Ue=0,f,p,w=0;w<oe;w+=2)for(var E=0;E<oe;E+=2)le.isPointInPath(te,w,E,"nonzero")&&(Q=Math.min(Q,w),ce=Math.min(ce,E),ve=Math.max(ve,w),Ue=Math.max(Ue,E));f=ve-Q,p=Ue-ce;var I=10,x=Math.min(I/f,I/p);z=[x,0,0,x,-Math.round(f/2+Q)*x,-Math.round(p/2+ce)*x]}return{type:"path",path:g,matrix:z}}function rn(C){var g,z=1,te="#000000",re='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof C=="string"?g=C:(g=C.text,z="scalar"in C?C.scalar:z,re="fontFamily"in C?C.fontFamily:re,te="color"in C?C.color:te);var le=10*z,oe=""+le+"px "+re,Q=new OffscreenCanvas(le,le),ce=Q.getContext("2d");ce.font=oe;var ve=ce.measureText(g),Ue=Math.ceil(ve.actualBoundingBoxRight+ve.actualBoundingBoxLeft),f=Math.ceil(ve.actualBoundingBoxAscent+ve.actualBoundingBoxDescent),p=2,w=ve.actualBoundingBoxLeft+p,E=ve.actualBoundingBoxAscent+p;Ue+=p+p,f+=p+p,Q=new OffscreenCanvas(Ue,f),ce=Q.getContext("2d"),ce.font=oe,ce.fillStyle=te,ce.fillText(g,w,E);var I=1/z;return{type:"bitmap",bitmap:Q.transferToImageBitmap(),matrix:[I,0,0,I,-Ue*I/2,-f*I/2]}}n.exports=function(){return Ce().apply(this,arguments)},n.exports.reset=function(){Ce().reset()},n.exports.create=Oe,n.exports.shapeFromPath=xe,n.exports.shapeFromText=rn})(function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}}(),Lc,!1);const Hx=Lc.exports;Lc.exports.create;const Vx={class:"flex flex-1 flex-col pt-2"},jx={key:0,class:"mt-1 text-center text-sm font-semibold text-white/75"},zx={class:"card mt-5 p-4"},Kx={class:"space-y-2.5"},Gx={class:"min-w-0 flex-1"},qx={class:"truncate font-display text-lg font-bold text-ink"},Yx={class:"text-xs font-semibold text-ink-faint"},Jx={class:"font-display text-3xl font-bold text-violet-700"},Qx={key:1,class:"card mt-4 p-4"},Xx={class:"mt-3 space-y-2"},Zx={class:"flex-1 truncate font-display text-sm font-semibold text-ink"},e1={class:"rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"},t1={class:"mt-auto pb-4 pt-6 safe-b"},n1={__name:"GameOverView",setup(t){const e=Es(),n=De(()=>e.podium[0]??null),s=De(()=>e.order.filter(r=>{var o,a;return!((a=(o=e.room.progress)==null?void 0:o[r])!=null&&a.solved)}).map(r=>{var o,a;return{uid:r,name:((o=e.players[r])==null?void 0:o.name)??"",actor:(a=e.secretOf(r))==null?void 0:a.actor}})),i=["text-sunny","text-ink-faint","text-tangerine"];return Do(()=>{var o;if((o=window.matchMedia)!=null&&o.call(window,"(prefers-reduced-motion: reduce)").matches)return;const r=a=>Hx({particleCount:80,spread:75,origin:{x:a,y:.4},colors:["#FFC93C","#2BC24A","#FF4D8D","#4A7DFF","#FFFFFF"],disableForReducedMotion:!0});r(.2),setTimeout(()=>r(.8),180)}),(r,o)=>(R(),O("div",Vx,[o[5]||(o[5]=m("h1",{class:"text-center font-display text-4xl font-bold text-white drop-shadow-[0_3px_0_rgba(74,43,166,0.5)]"}," Podium's full! ",-1)),n.value?(R(),O("p",jx,$(n.value.uid===S(e).me?"You":n.value.name)+" took it with "+$(n.value.score)+" points. ",1)):je("",!0),m("div",zx,[m("ol",Kx,[(R(!0),O(ae,null,nt(S(e).podium,(a,l)=>(R(),O("li",{key:a.uid,class:Ze(["flex items-center gap-3 rounded-3xl px-3 py-3 animate-pop-in",l===0?"bg-sunny/30":"bg-surface"]),style:Zi({animationDelay:`${l*90}ms`})},[W(we,{name:"medal",size:30,class:Ze(i[l]??"text-ink-faint")},null,8,["class"]),W(Mt,{seed:a.uid,size:46,ring:"done"},null,8,["seed"]),m("div",Gx,[m("p",qx,$(a.uid===S(e).me?"You":a.name),1),m("p",Yx,$(a.turns)+" turn"+$(a.turns===1?"":"s")+" · "+$(a.questions)+" question"+$(a.questions===1?"":"s"),1)]),m("span",Jx,$(a.score),1)],6))),128))])]),s.value.length?(R(),O("div",Qx,[o[2]||(o[2]=m("h2",{class:"font-display text-base font-bold text-ink"},"And you were…",-1)),m("ul",Xx,[(R(!0),O(ae,null,nt(s.value,a=>(R(),O("li",{key:a.uid,class:"flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"},[W(Mt,{seed:a.uid,size:36},null,8,["seed"]),m("span",Zx,$(a.uid===S(e).me?"You":a.name),1),m("span",e1,$(a.actor??"—"),1)]))),128))])])):je("",!0),m("div",t1,[W(ht,{tone:"grass",size:"lg",block:"",onClick:o[0]||(o[0]=a=>S(e).host())},{default:ze(()=>[...o[3]||(o[3]=[se("Open a new room",-1)])]),_:1}),W(ht,{tone:"lilac",size:"md",block:"",class:"mt-2.5",onClick:o[1]||(o[1]=a=>S(e).leave())},{default:ze(()=>[...o[4]||(o[4]=[se(" Back to the start ",-1)])]),_:1})])]))}},s1={class:"mx-auto flex min-h-[100svh] w-full max-w-[30rem] flex-col px-4"},i1={class:"flex items-center justify-between gap-2 py-3"},r1={key:1,class:"pill bg-white/20 text-white"},o1={key:2,class:"flex min-w-0 flex-1 items-center justify-center gap-2"},a1={class:"pill bg-white/20 text-white"},l1={class:"tracking-widest text-sunny"},c1={class:"pill bg-white/20 text-white"},u1=["aria-pressed","aria-label"],h1={key:0,class:"mb-2 rounded-xl bg-black/20 px-3 py-1.5 text-center text-[0.7rem] font-semibold text-white/70"},d1={class:"flex flex-1 flex-col"},f1={key:0,class:"fixed inset-x-4 bottom-24 z-50 mx-auto max-w-[26rem] rounded-2xl bg-coral px-4 py-3 text-center font-display text-sm font-bold text-white shadow-float",role:"status"},p1={__name:"App",setup(t){const e=Es(),n={home:Gh,howto:ZI,lobby:fT,game:Wx,over:n1},s=De(()=>n[e.phase]??Gh),i=De(()=>["lobby","game","over"].includes(e.phase));return Do(()=>e.init()),Dl(()=>e.teardown()),(r,o)=>(R(),O(ae,null,[o[5]||(o[5]=m("div",{class:"sky-bg","aria-hidden":"true"},null,-1)),o[6]||(o[6]=m("div",{class:"sky-dots","aria-hidden":"true"},null,-1)),m("div",s1,[m("header",i1,[i.value?(R(),O("button",{key:0,type:"button",class:"grid h-10 w-10 place-items-center glass text-lg","aria-label":"Leave the room",onClick:o[0]||(o[0]=a=>S(e).leave())},[W(we,{name:"exit",size:20})])):(R(),O("span",r1,[W(we,{name:"globe",size:16}),o[2]||(o[2]=se(" Online · 3–8 players ",-1))])),i.value?(R(),O("div",o1,[m("span",a1,[o[3]||(o[3]=se(" Room ",-1)),m("strong",l1,$(S(e).code),1)]),m("span",c1,[o[4]||(o[4]=m("span",{class:"h-2 w-2 rounded-full bg-grass"},null,-1)),se(" "+$(S(e).order.length),1)])])):je("",!0),m("button",{type:"button",class:"grid h-10 w-10 place-items-center glass text-base","aria-pressed":S(e).muted,"aria-label":S(e).muted?"Unmute":"Mute",onClick:o[1]||(o[1]=a=>S(e).setMute(!S(e).muted))},[W(we,{name:S(e).muted?"volume-x":"volume",size:19},null,8,["name"])],8,u1)]),i.value&&S(e).demo?(R(),O("p",h1," Demo mode — the other players are bots on this device ")):je("",!0),m("main",d1,[W(Ci,{mode:"out-in","enter-active-class":"transition duration-250 ease-out","enter-from-class":"opacity-0 translate-y-3","leave-active-class":"transition duration-150 ease-in","leave-to-class":"opacity-0 -translate-y-2"},{default:ze(()=>[(R(),Fi(Wg(s.value),{key:S(e).phase}))]),_:1})]),W(Ci,{"enter-active-class":"transition duration-200","enter-from-class":"opacity-0 translate-y-2","leave-active-class":"transition duration-200","leave-to-class":"opacity-0"},{default:ze(()=>[S(e).error?(R(),O("p",f1,$(S(e).error),1)):je("",!0)]),_:1})])],64))}};cy(p1).use(dy()).mount("#app");
