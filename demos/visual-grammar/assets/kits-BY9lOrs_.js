var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var n=`http://www.w3.org/1999/xhtml`,r={svg:`http://www.w3.org/2000/svg`,xhtml:n,xlink:`http://www.w3.org/1999/xlink`,xml:`http://www.w3.org/XML/1998/namespace`,xmlns:`http://www.w3.org/2000/xmlns/`};function i(e){var t=e+=``,n=t.indexOf(`:`);return n>=0&&(t=e.slice(0,n))!==`xmlns`&&(e=e.slice(n+1)),r.hasOwnProperty(t)?{space:r[t],local:e}:e}function a(e){return function(){var t=this.ownerDocument,r=this.namespaceURI;return r===n&&t.documentElement.namespaceURI===n?t.createElement(e):t.createElementNS(r,e)}}function o(e){return function(){return this.ownerDocument.createElementNS(e.space,e.local)}}function s(e){var t=i(e);return(t.local?o:a)(t)}function c(){}function l(e){return e==null?c:function(){return this.querySelector(e)}}function u(){return[]}function d(e){return e==null?u:function(){return this.querySelectorAll(e)}}function f(e){return function(){return this.matches(e)}}function p(e){return function(t){return t.matches(e)}}var m=Array.prototype.find;function h(){return this.firstElementChild}var g=Array.prototype.filter;function _(){return Array.from(this.children)}function v(e){return Array(e.length)}function y(e,t){this.ownerDocument=e.ownerDocument,this.namespaceURI=e.namespaceURI,this._next=null,this._parent=e,this.__data__=t}y.prototype={constructor:y,appendChild:function(e){return this._parent.insertBefore(e,this._next)},insertBefore:function(e,t){return this._parent.insertBefore(e,t)},querySelector:function(e){return this._parent.querySelector(e)},querySelectorAll:function(e){return this._parent.querySelectorAll(e)}};function b(e,t,n,r,i,a){for(var o=0,s,c=t.length,l=a.length;o<l;++o)(s=t[o])?(s.__data__=a[o],r[o]=s):n[o]=new y(e,a[o]);for(;o<c;++o)(s=t[o])&&(i[o]=s)}function x(e,t,n,r,i,a,o){var s,c,l=new Map,u=t.length,d=a.length,f=Array(u),p;for(s=0;s<u;++s)(c=t[s])&&(f[s]=p=o.call(c,c.__data__,s,t)+``,l.has(p)?i[s]=c:l.set(p,c));for(s=0;s<d;++s)p=o.call(e,a[s],s,a)+``,(c=l.get(p))?(r[s]=c,c.__data__=a[s],l.delete(p)):n[s]=new y(e,a[s]);for(s=0;s<u;++s)(c=t[s])&&l.get(f[s])===c&&(i[s]=c)}function S(e){return e.__data__}function C(e){return typeof e==`object`&&`length`in e?e:Array.from(e)}function w(e,t){return e<t?-1:e>t?1:e>=t?0:NaN}function T(e){return function(){this.removeAttribute(e)}}function E(e){return function(){this.removeAttributeNS(e.space,e.local)}}function ee(e,t){return function(){this.setAttribute(e,t)}}function te(e,t){return function(){this.setAttributeNS(e.space,e.local,t)}}function ne(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttribute(e):this.setAttribute(e,n)}}function re(e,t){return function(){var n=t.apply(this,arguments);n==null?this.removeAttributeNS(e.space,e.local):this.setAttributeNS(e.space,e.local,n)}}function ie(e){return e.ownerDocument&&e.ownerDocument.defaultView||e.document&&e||e.defaultView}function ae(e){return function(){this.style.removeProperty(e)}}function oe(e,t,n){return function(){this.style.setProperty(e,t,n)}}function se(e,t,n){return function(){var r=t.apply(this,arguments);r==null?this.style.removeProperty(e):this.style.setProperty(e,r,n)}}function ce(e,t){return e.style.getPropertyValue(t)||ie(e).getComputedStyle(e,null).getPropertyValue(t)}function le(e){return function(){delete this[e]}}function ue(e,t){return function(){this[e]=t}}function de(e,t){return function(){var n=t.apply(this,arguments);n==null?delete this[e]:this[e]=n}}function fe(e){return e.trim().split(/^|\s+/)}function pe(e){return e.classList||new me(e)}function me(e){this._node=e,this._names=fe(e.getAttribute(`class`)||``)}me.prototype={add:function(e){this._names.indexOf(e)<0&&(this._names.push(e),this._node.setAttribute(`class`,this._names.join(` `)))},remove:function(e){var t=this._names.indexOf(e);t>=0&&(this._names.splice(t,1),this._node.setAttribute(`class`,this._names.join(` `)))},contains:function(e){return this._names.indexOf(e)>=0}};function he(e,t){for(var n=pe(e),r=-1,i=t.length;++r<i;)n.add(t[r])}function ge(e,t){for(var n=pe(e),r=-1,i=t.length;++r<i;)n.remove(t[r])}function _e(e){return function(){he(this,e)}}function ve(e){return function(){ge(this,e)}}function ye(e,t){return function(){(t.apply(this,arguments)?he:ge)(this,e)}}function be(){this.textContent=``}function xe(e){return function(){this.textContent=e}}function Se(e){return function(){var t=e.apply(this,arguments);this.textContent=t??``}}function Ce(){this.innerHTML=``}function we(e){return function(){this.innerHTML=e}}function Te(e){return function(){var t=e.apply(this,arguments);this.innerHTML=t??``}}function Ee(){this.nextSibling&&this.parentNode.appendChild(this)}function et(){this.previousSibling&&this.parentNode.insertBefore(this,this.parentNode.firstChild)}function tt(){return null}function nt(){var e=this.parentNode;e&&e.removeChild(this)}function rt(){var e=this.cloneNode(!1),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function it(){var e=this.cloneNode(!0),t=this.parentNode;return t?t.insertBefore(e,this.nextSibling):e}function at(e){return function(){var t=this.__on;if(t){for(var n=0,r=-1,i=t.length,a;n<i;++n)a=t[n],(!e.type||a.type===e.type)&&a.name===e.name?this.removeEventListener(a.type,a.listener,a.options):t[++r]=a;++r?t.length=r:delete this.__on}}}function ot(e,t,n){return function(){var r=this.__on,i,a=function(e){return function(t){e.call(this,t,this.__data__)}}(t);if(r){for(var o=0,s=r.length;o<s;++o)if((i=r[o]).type===e.type&&i.name===e.name){this.removeEventListener(i.type,i.listener,i.options),this.addEventListener(i.type,i.listener=a,i.options=n),i.value=t;return}}this.addEventListener(e.type,a,n),i={type:e.type,name:e.name,value:t,listener:a,options:n},r?r.push(i):this.__on=[i]}}function st(e,t,n){var r=ie(e),i=r.CustomEvent;typeof i==`function`?i=new i(t,n):(i=r.document.createEvent(`Event`),n?(i.initEvent(t,n.bubbles,n.cancelable),i.detail=n.detail):i.initEvent(t,!1,!1)),e.dispatchEvent(i)}function ct(e,t){return function(){return st(this,e,t)}}function lt(e,t){return function(){return st(this,e,t.apply(this,arguments))}}var ut=[null];function dt(e,t){this._groups=e,this._parents=t}function ft(){return new dt([[document.documentElement]],ut)}dt.prototype=ft.prototype={constructor:dt,select:function(e){typeof e!=`function`&&(e=l(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=Array(o),c,u,d=0;d<o;++d)(c=a[d])&&(u=e.call(c,c.__data__,d,a))&&(`__data__`in c&&(u.__data__=c.__data__),s[d]=u);return new dt(r,this._parents)},selectAll:function(e){e=typeof e==`function`?function(e){return function(){var t=e.apply(this,arguments);return t==null?[]:Array.isArray(t)?t:Array.from(t)}}(e):d(e);for(var t=this._groups,n=t.length,r=[],i=[],a=0;a<n;++a)for(var o=t[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&(r.push(e.call(c,c.__data__,l,o)),i.push(c));return new dt(r,i)},selectChild:function(e){return this.select(e==null?h:function(e){return function(){return m.call(this.children,e)}}(typeof e==`function`?e:p(e)))},selectChildren:function(e){return this.selectAll(e==null?_:function(e){return function(){return g.call(this.children,e)}}(typeof e==`function`?e:p(e)))},filter:function(e){typeof e!=`function`&&(e=f(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new dt(r,this._parents)},data:function(e,t){if(!arguments.length)return Array.from(this,S);var n=t?x:b,r=this._parents,i=this._groups;typeof e!=`function`&&(e=function(e){return function(){return e}}(e));for(var a=i.length,o=Array(a),s=Array(a),c=Array(a),l=0;l<a;++l){var u=r[l],d=i[l],f=d.length,p=C(e.call(u,u&&u.__data__,l,r)),m=p.length,h=s[l]=Array(m),g=o[l]=Array(m);n(u,d,h,g,c[l]=Array(f),p,t);for(var _=0,v=0,y,w;_<m;++_)if(y=h[_]){for(_>=v&&(v=_+1);!(w=g[v])&&++v<m;);y._next=w||null}}return o=new dt(o,r),o._enter=s,o._exit=c,o},enter:function(){return new dt(this._enter||this._groups.map(v),this._parents)},exit:function(){return new dt(this._exit||this._groups.map(v),this._parents)},join:function(e,t,n){var r=this.enter(),i=this,a=this.exit();return typeof e==`function`?(r=e(r),r&&=r.selection()):r=r.append(e+``),t!=null&&(i=t(i),i&&=i.selection()),n==null?a.remove():n(a),r&&i?r.merge(i).order():i},merge:function(e){for(var t=e.selection?e.selection():e,n=this._groups,r=t._groups,i=n.length,a=r.length,o=Math.min(i,a),s=Array(i),c=0;c<o;++c)for(var l=n[c],u=r[c],d=l.length,f=s[c]=Array(d),p,m=0;m<d;++m)(p=l[m]||u[m])&&(f[m]=p);for(;c<i;++c)s[c]=n[c];return new dt(s,this._parents)},selection:function(){return this},order:function(){for(var e=this._groups,t=-1,n=e.length;++t<n;)for(var r=e[t],i=r.length-1,a=r[i],o;--i>=0;)(o=r[i])&&(a&&o.compareDocumentPosition(a)^4&&a.parentNode.insertBefore(o,a),a=o);return this},sort:function(e){e||=w;function t(t,n){return t&&n?e(t.__data__,n.__data__):!t-!n}for(var n=this._groups,r=n.length,i=Array(r),a=0;a<r;++a){for(var o=n[a],s=o.length,c=i[a]=Array(s),l,u=0;u<s;++u)(l=o[u])&&(c[u]=l);c.sort(t)}return new dt(i,this._parents).order()},call:function(){var e=arguments[0];return arguments[0]=this,e.apply(null,arguments),this},nodes:function(){return Array.from(this)},node:function(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length;i<a;++i){var o=r[i];if(o)return o}return null},size:function(){let e=0;for(let t of this)++e;return e},empty:function(){return!this.node()},each:function(e){for(var t=this._groups,n=0,r=t.length;n<r;++n)for(var i=t[n],a=0,o=i.length,s;a<o;++a)(s=i[a])&&e.call(s,s.__data__,a,i);return this},attr:function(e,t){var n=i(e);if(arguments.length<2){var r=this.node();return n.local?r.getAttributeNS(n.space,n.local):r.getAttribute(n)}return this.each((t==null?n.local?E:T:typeof t==`function`?n.local?re:ne:n.local?te:ee)(n,t))},style:function(e,t,n){return arguments.length>1?this.each((t==null?ae:typeof t==`function`?se:oe)(e,t,n??``)):ce(this.node(),e)},property:function(e,t){return arguments.length>1?this.each((t==null?le:typeof t==`function`?de:ue)(e,t)):this.node()[e]},classed:function(e,t){var n=fe(e+``);if(arguments.length<2){for(var r=pe(this.node()),i=-1,a=n.length;++i<a;)if(!r.contains(n[i]))return!1;return!0}return this.each((typeof t==`function`?ye:t?_e:ve)(n,t))},text:function(e){return arguments.length?this.each(e==null?be:(typeof e==`function`?Se:xe)(e)):this.node().textContent},html:function(e){return arguments.length?this.each(e==null?Ce:(typeof e==`function`?Te:we)(e)):this.node().innerHTML},raise:function(){return this.each(Ee)},lower:function(){return this.each(et)},append:function(e){var t=typeof e==`function`?e:s(e);return this.select(function(){return this.appendChild(t.apply(this,arguments))})},insert:function(e,t){var n=typeof e==`function`?e:s(e),r=t==null?tt:typeof t==`function`?t:l(t);return this.select(function(){return this.insertBefore(n.apply(this,arguments),r.apply(this,arguments)||null)})},remove:function(){return this.each(nt)},clone:function(e){return this.select(e?it:rt)},datum:function(e){return arguments.length?this.property(`__data__`,e):this.node().__data__},on:function(e,t,n){var r=(e+``).trim().split(/^|\s+/).map(function(e){var t=``,n=e.indexOf(`.`);return n>=0&&(t=e.slice(n+1),e=e.slice(0,n)),{type:e,name:t}}),i,a=r.length,o;if(arguments.length<2){var s=this.node().__on;if(s){for(var c=0,l=s.length,u;c<l;++c)for(i=0,u=s[c];i<a;++i)if((o=r[i]).type===u.type&&o.name===u.name)return u.value}}else{for(s=t?ot:at,i=0;i<a;++i)this.each(s(r[i],t,n));return this}},dispatch:function(e,t){return this.each((typeof t==`function`?lt:ct)(e,t))},[Symbol.iterator]:function*(){for(var e=this._groups,t=0,n=e.length;t<n;++t)for(var r=e[t],i=0,a=r.length,o;i<a;++i)(o=r[i])&&(yield o)}};function D(e){return typeof e==`string`?new dt([[document.querySelector(e)]],[document.documentElement]):new dt([[e]],ut)}var pt=0;function mt(){this._=`@`+(++pt).toString(36)}mt.prototype=function(){return new mt}.prototype={constructor:mt,get:function(e){for(var t=this._;!(t in e);)if(!(e=e.parentNode))return;return e[t]},set:function(e,t){return e[this._]=t},remove:function(e){return this._ in e&&delete e[this._]},toString:function(){return this._}};function ht(e){let t;for(;t=e.sourceEvent;)e=t;return e}function gt(e,t){if(e=ht(e),t===void 0&&(t=e.currentTarget),t){var n=t.ownerSVGElement||t;if(n.createSVGPoint){var r=n.createSVGPoint();return r.x=e.clientX,r.y=e.clientY,r=r.matrixTransform(t.getScreenCTM().inverse()),[r.x,r.y]}if(t.getBoundingClientRect){var i=t.getBoundingClientRect();return[e.clientX-i.left-t.clientLeft,e.clientY-i.top-t.clientTop]}}return[e.pageX,e.pageY]}var _t={value:()=>{}};function vt(){for(var e=0,t=arguments.length,n={},r;e<t;++e){if(!(r=arguments[e]+``)||r in n||/[\s.]/.test(r))throw Error(`illegal type: `+r);n[r]=[]}return new yt(n)}function yt(e){this._=e}function bt(e,t){return e.trim().split(/^|\s+/).map(function(e){var n=``,r=e.indexOf(`.`);if(r>=0&&(n=e.slice(r+1),e=e.slice(0,r)),e&&!t.hasOwnProperty(e))throw Error(`unknown type: `+e);return{type:e,name:n}})}yt.prototype=vt.prototype={constructor:yt,on:function(e,t){var n=this._,r=bt(e+``,n),i,a=-1,o=r.length;if(arguments.length<2){for(;++a<o;)if((i=(e=r[a]).type)&&(i=xt(n[i],e.name)))return i}else{if(t!=null&&typeof t!=`function`)throw Error(`invalid callback: `+t);for(;++a<o;)if(i=(e=r[a]).type)n[i]=St(n[i],e.name,t);else if(t==null)for(i in n)n[i]=St(n[i],e.name,null);return this}},copy:function(){var e={},t=this._;for(var n in t)e[n]=t[n].slice();return new yt(e)},call:function(e,t){if((i=arguments.length-2)>0)for(var n=Array(i),r=0,i,a;r<i;++r)n[r]=arguments[r+2];if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(a=this._[e],r=0,i=a.length;r<i;++r)a[r].value.apply(t,n)},apply:function(e,t,n){if(!this._.hasOwnProperty(e))throw Error(`unknown type: `+e);for(var r=this._[e],i=0,a=r.length;i<a;++i)r[i].value.apply(t,n)}};function xt(e,t){for(var n=0,r=e.length,i;n<r;++n)if((i=e[n]).name===t)return i.value}function St(e,t,n){for(var r=0,i=e.length;r<i;++r)if(e[r].name===t){e[r]=_t,e=e.slice(0,r).concat(e.slice(r+1));break}return n!=null&&e.push({name:t,value:n}),e}var Ct=0,wt=0,Tt=0,Et=1e3,en,tn,nn=0,rn=0,an=0,on=typeof performance==`object`&&performance.now?performance:Date,sn=typeof window==`object`&&window.requestAnimationFrame?window.requestAnimationFrame.bind(window):function(e){setTimeout(e,17)};function cn(){return rn||=(sn(ln),on.now()+an)}function ln(){rn=0}function un(){this._call=this._time=this._next=null}un.prototype=dn.prototype={constructor:un,restart:function(e,t,n){if(typeof e!=`function`)throw TypeError(`callback is not a function`);n=(n==null?cn():+n)+(t==null?0:+t),!this._next&&tn!==this&&(tn?tn._next=this:en=this,tn=this),this._call=e,this._time=n,gn()},stop:function(){this._call&&(this._call=null,this._time=1/0,gn())}};function dn(e,t,n){var r=new un;return r.restart(e,t,n),r}function fn(){cn(),++Ct;for(var e=en,t;e;)(t=rn-e._time)>=0&&e._call.call(void 0,t),e=e._next;--Ct}function pn(){rn=(nn=on.now())+an,Ct=wt=0;try{fn()}finally{Ct=0,hn(),rn=0}}function mn(){var e=on.now(),t=e-nn;t>Et&&(an-=t,nn=e)}function hn(){for(var e,t=en,n,r=1/0;t;)t._call?(r>t._time&&(r=t._time),e=t,t=t._next):(n=t._next,t._next=null,t=e?e._next=n:en=n);tn=e,gn(r)}function gn(e){Ct||(wt&&=clearTimeout(wt),e-rn>24?(e<1/0&&(wt=setTimeout(pn,Math.ceil(e-on.now()-an)+1)),Tt&&=clearInterval(Tt)):(Tt||=(nn=on.now(),setInterval(mn,Et)),Ct=1,sn(pn)))}function _n(e,t,n){var r=new un;return t=t==null?0:+t,r.restart(n=>{r.stop(),e(n+t)},t,n),r}function vn(e,t,n){e.prototype=t.prototype=n,n.constructor=e}function yn(e,t){var n=Object.create(e.prototype);for(var r in t)n[r]=t[r];return n}function bn(){}var xn=.7,Sn=1/xn,Cn=`\\s*([+-]?\\d+)\\s*`,wn=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*`,Tn=`\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*`,En=/^#([0-9a-f]{3,8})$/,er=RegExp(`^rgb\\(${Cn},${Cn},${Cn}\\)$`),tr=RegExp(`^rgb\\(${Tn},${Tn},${Tn}\\)$`),nr=RegExp(`^rgba\\(${Cn},${Cn},${Cn},${wn}\\)$`),rr=RegExp(`^rgba\\(${Tn},${Tn},${Tn},${wn}\\)$`),ir=RegExp(`^hsl\\(${wn},${Tn},${Tn}\\)$`),ar=RegExp(`^hsla\\(${wn},${Tn},${Tn},${wn}\\)$`),or={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32};vn(bn,lr,{copy(e){return Object.assign(new this.constructor,this,e)},displayable(){return this.rgb().displayable()},hex:sr,formatHex:sr,formatHex8:function(){return this.rgb().formatHex8()},formatHsl:function(){return xr(this).formatHsl()},formatRgb:cr,toString:cr});function sr(){return this.rgb().formatHex()}function cr(){return this.rgb().formatRgb()}function lr(e){var t,n;return e=(e+``).trim().toLowerCase(),(t=En.exec(e))?(n=t[1].length,t=parseInt(t[1],16),n===6?ur(t):n===3?new mr(t>>8&15|t>>4&240,t>>4&15|t&240,(t&15)<<4|t&15,1):n===8?dr(t>>24&255,t>>16&255,t>>8&255,(t&255)/255):n===4?dr(t>>12&15|t>>8&240,t>>8&15|t>>4&240,t>>4&15|t&240,((t&15)<<4|t&15)/255):null):(t=er.exec(e))?new mr(t[1],t[2],t[3],1):(t=tr.exec(e))?new mr(t[1]*255/100,t[2]*255/100,t[3]*255/100,1):(t=nr.exec(e))?dr(t[1],t[2],t[3],t[4]):(t=rr.exec(e))?dr(t[1]*255/100,t[2]*255/100,t[3]*255/100,t[4]):(t=ir.exec(e))?br(t[1],t[2]/100,t[3]/100,1):(t=ar.exec(e))?br(t[1],t[2]/100,t[3]/100,t[4]):or.hasOwnProperty(e)?ur(or[e]):e===`transparent`?new mr(NaN,NaN,NaN,0):null}function ur(e){return new mr(e>>16&255,e>>8&255,e&255,1)}function dr(e,t,n,r){return r<=0&&(e=t=n=NaN),new mr(e,t,n,r)}function fr(e){return e instanceof bn||(e=lr(e)),e?(e=e.rgb(),new mr(e.r,e.g,e.b,e.opacity)):new mr}function pr(e,t,n,r){return arguments.length===1?fr(e):new mr(e,t,n,r??1)}function mr(e,t,n,r){this.r=+e,this.g=+t,this.b=+n,this.opacity=+r}vn(mr,pr,yn(bn,{brighter(e){return e=e==null?Sn:Sn**+e,new mr(this.r*e,this.g*e,this.b*e,this.opacity)},darker(e){return e=e==null?xn:xn**+e,new mr(this.r*e,this.g*e,this.b*e,this.opacity)},rgb(){return this},clamp(){return new mr(vr(this.r),vr(this.g),vr(this.b),_r(this.opacity))},displayable(){return-.5<=this.r&&this.r<255.5&&-.5<=this.g&&this.g<255.5&&-.5<=this.b&&this.b<255.5&&0<=this.opacity&&this.opacity<=1},hex:hr,formatHex:hr,formatHex8:function(){return`#${yr(this.r)}${yr(this.g)}${yr(this.b)}${yr((isNaN(this.opacity)?1:this.opacity)*255)}`},formatRgb:gr,toString:gr}));function hr(){return`#${yr(this.r)}${yr(this.g)}${yr(this.b)}`}function gr(){let e=_r(this.opacity);return`${e===1?`rgb(`:`rgba(`}${vr(this.r)}, ${vr(this.g)}, ${vr(this.b)}${e===1?`)`:`, ${e})`}`}function _r(e){return isNaN(e)?1:Math.max(0,Math.min(1,e))}function vr(e){return Math.max(0,Math.min(255,Math.round(e)||0))}function yr(e){return((e=vr(e))<16?`0`:``)+e.toString(16)}function br(e,t,n,r){return r<=0?e=t=n=NaN:n<=0||n>=1?e=t=NaN:t<=0&&(e=NaN),new Sr(e,t,n,r)}function xr(e){if(e instanceof Sr)return new Sr(e.h,e.s,e.l,e.opacity);if(e instanceof bn||(e=lr(e)),!e)return new Sr;if(e instanceof Sr)return e;e=e.rgb();var t=e.r/255,n=e.g/255,r=e.b/255,i=Math.min(t,n,r),a=Math.max(t,n,r),o=NaN,s=a-i,c=(a+i)/2;return s?(o=t===a?(n-r)/s+(n<r)*6:n===a?(r-t)/s+2:(t-n)/s+4,s/=c<.5?a+i:2-a-i,o*=60):s=c>0&&c<1?0:o,new Sr(o,s,c,e.opacity)}function Sr(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}vn(Sr,function(e,t,n,r){return arguments.length===1?xr(e):new Sr(e,t,n,r??1)},yn(bn,{brighter(e){return e=e==null?Sn:Sn**+e,new Sr(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?xn:xn**+e,new Sr(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=this.h%360+(this.h<0)*360,t=isNaN(e)||isNaN(this.s)?0:this.s,n=this.l,r=n+(n<.5?n:1-n)*t,i=2*n-r;return new mr(Tr(e>=240?e-240:e+120,i,r),Tr(e,i,r),Tr(e<120?e+240:e-120,i,r),this.opacity)},clamp(){return new Sr(Cr(this.h),wr(this.s),wr(this.l),_r(this.opacity))},displayable(){return(0<=this.s&&this.s<=1||isNaN(this.s))&&0<=this.l&&this.l<=1&&0<=this.opacity&&this.opacity<=1},formatHsl(){let e=_r(this.opacity);return`${e===1?`hsl(`:`hsla(`}${Cr(this.h)}, ${wr(this.s)*100}%, ${wr(this.l)*100}%${e===1?`)`:`, ${e})`}`}}));function Cr(e){return(e=(e||0)%360)<0?e+360:e}function wr(e){return Math.max(0,Math.min(1,e||0))}function Tr(e,t,n){return(e<60?t+(n-t)*e/60:e<180?n:e<240?t+(n-t)*(240-e)/60:t)*255}var Er=Math.PI/180,ei=180/Math.PI,ti=18,ni=.96422,ri=1,ii=.82521,ai=4/29,oi=6/29,si=3*oi*oi,ci=oi*oi*oi;function li(e){if(e instanceof ui)return new ui(e.l,e.a,e.b,e.opacity);if(e instanceof gi)return _i(e);e instanceof mr||(e=fr(e));var t=mi(e.r),n=mi(e.g),r=mi(e.b),i=di((.2225045*t+.7168786*n+.0606169*r)/ri),a,o;return t===n&&n===r?a=o=i:(a=di((.4360747*t+.3850649*n+.1430804*r)/ni),o=di((.0139322*t+.0971045*n+.7141733*r)/ii)),new ui(116*i-16,500*(a-i),200*(i-o),e.opacity)}function ui(e,t,n,r){this.l=+e,this.a=+t,this.b=+n,this.opacity=+r}vn(ui,function(e,t,n,r){return arguments.length===1?li(e):new ui(e,t,n,r??1)},yn(bn,{brighter(e){return new ui(this.l+ti*(e??1),this.a,this.b,this.opacity)},darker(e){return new ui(this.l-ti*(e??1),this.a,this.b,this.opacity)},rgb(){var e=(this.l+16)/116,t=isNaN(this.a)?e:e+this.a/500,n=isNaN(this.b)?e:e-this.b/200;return t=ni*fi(t),e=ri*fi(e),n=ii*fi(n),new mr(pi(3.1338561*t-1.6168667*e-.4906146*n),pi(-.9787684*t+1.9161415*e+.033454*n),pi(.0719453*t-.2289914*e+1.4052427*n),this.opacity)}}));function di(e){return e>ci?e**(1/3):e/si+ai}function fi(e){return e>oi?e*e*e:si*(e-ai)}function pi(e){return 255*(e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055)}function mi(e){return(e/=255)<=.04045?e/12.92:((e+.055)/1.055)**2.4}function hi(e){if(e instanceof gi)return new gi(e.h,e.c,e.l,e.opacity);if(e instanceof ui||(e=li(e)),e.a===0&&e.b===0)return new gi(NaN,0<e.l&&e.l<100?0:NaN,e.l,e.opacity);var t=Math.atan2(e.b,e.a)*ei;return new gi(t<0?t+360:t,Math.sqrt(e.a*e.a+e.b*e.b),e.l,e.opacity)}function gi(e,t,n,r){this.h=+e,this.c=+t,this.l=+n,this.opacity=+r}function _i(e){if(isNaN(e.h))return new ui(e.l,0,0,e.opacity);var t=e.h*Er;return new ui(e.l,Math.cos(t)*e.c,Math.sin(t)*e.c,e.opacity)}vn(gi,function(e,t,n,r){return arguments.length===1?hi(e):new gi(e,t,n,r??1)},yn(bn,{brighter(e){return new gi(this.h,this.c,this.l+ti*(e??1),this.opacity)},darker(e){return new gi(this.h,this.c,this.l-ti*(e??1),this.opacity)},rgb(){return _i(this).rgb()}}));var vi=-.14861,yi=1.78277,bi=-.29227,xi=-.90649,Si=1.97294,Ci=Si*xi,wi=Si*yi,Ti=yi*bi-xi*vi;function Ei(e){if(e instanceof ta)return new ta(e.h,e.s,e.l,e.opacity);e instanceof mr||(e=fr(e));var t=e.r/255,n=e.g/255,r=e.b/255,i=(Ti*r+Ci*t-wi*n)/(Ti+Ci-wi),a=r-i,o=(Si*(n-i)-bi*a)/xi,s=Math.sqrt(o*o+a*a)/(Si*i*(1-i)),c=s?Math.atan2(o,a)*ei-120:NaN;return new ta(c<0?c+360:c,s,i,e.opacity)}function ea(e,t,n,r){return arguments.length===1?Ei(e):new ta(e,t,n,r??1)}function ta(e,t,n,r){this.h=+e,this.s=+t,this.l=+n,this.opacity=+r}vn(ta,ea,yn(bn,{brighter(e){return e=e==null?Sn:Sn**+e,new ta(this.h,this.s,this.l*e,this.opacity)},darker(e){return e=e==null?xn:xn**+e,new ta(this.h,this.s,this.l*e,this.opacity)},rgb(){var e=isNaN(this.h)?0:(this.h+120)*Er,t=+this.l,n=isNaN(this.s)?0:this.s*t*(1-t),r=Math.cos(e),i=Math.sin(e);return new mr(255*(t+n*(vi*r+yi*i)),255*(t+n*(bi*r+xi*i)),255*(t+Si*r*n),this.opacity)}}));var na=e=>()=>e;function ra(e,t){return function(n){return e+n*t}}function ia(e){return(e=+e)==1?aa:function(t,n){return n-t?function(e,t,n){return e**=+n,t=t**+n-e,n=1/n,function(r){return(e+r*t)**+n}}(t,n,e):na(isNaN(t)?n:t)}}function aa(e,t){var n=t-e;return n?ra(e,n):na(isNaN(e)?t:e)}var oa=(function e(t){var n=ia(t);function r(e,t){var r=n((e=pr(e)).r,(t=pr(t)).r),i=n(e.g,t.g),a=n(e.b,t.b),o=aa(e.opacity,t.opacity);return function(t){return e.r=r(t),e.g=i(t),e.b=a(t),e.opacity=o(t),e+``}}return r.gamma=e,r})(1);function sa(e,t){t||=[];var n=e?Math.min(t.length,e.length):0,r=t.slice(),i;return function(a){for(i=0;i<n;++i)r[i]=e[i]*(1-a)+t[i]*a;return r}}function ca(e,t){for(var n=t?t.length:0,r=e?Math.min(n,e.length):0,i=Array(r),a=Array(n),o=0;o<r;++o)i[o]=ha(e[o],t[o]);for(;o<n;++o)a[o]=t[o];return function(e){for(o=0;o<r;++o)a[o]=i[o](e);return a}}function la(e,t){var n=new Date;return e=+e,t=+t,function(r){return n.setTime(e*(1-r)+t*r),n}}function ua(e,t){return e=+e,t=+t,function(n){return e*(1-n)+t*n}}function da(e,t){var n={},r={},i;for(i in typeof e==`object`&&e||(e={}),typeof t==`object`&&t||(t={}),t)i in e?n[i]=ha(e[i],t[i]):r[i]=t[i];return function(e){for(i in n)r[i]=n[i](e);return r}}var fa=/[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,pa=new RegExp(fa.source,`g`);function ma(e,t){var n=fa.lastIndex=pa.lastIndex=0,r,i,a,o=-1,s=[],c=[];for(e+=``,t+=``;(r=fa.exec(e))&&(i=pa.exec(t));)(a=i.index)>n&&(a=t.slice(n,a),s[o]?s[o]+=a:s[++o]=a),(r=r[0])===(i=i[0])?s[o]?s[o]+=i:s[++o]=i:(s[++o]=null,c.push({i:o,x:ua(r,i)})),n=pa.lastIndex;return n<t.length&&(a=t.slice(n),s[o]?s[o]+=a:s[++o]=a),s.length<2?c[0]?function(e){return function(t){return e(t)+``}}(c[0].x):function(e){return function(){return e}}(t):(t=c.length,function(e){for(var n=0,r;n<t;++n)s[(r=c[n]).i]=r.x(e);return s.join(``)})}function ha(e,t){var n,r=typeof t,i;return t==null||r===`boolean`?na(t):(r===`number`?ua:r===`string`?(i=lr(t))?(t=i,oa):ma:t instanceof lr?oa:t instanceof Date?la:(n=t,ArrayBuffer.isView(n)&&!(n instanceof DataView)?sa:Array.isArray(t)?ca:typeof t.valueOf!=`function`&&typeof t.toString!=`function`||isNaN(t)?da:ua))(e,t)}function ga(e,t){return e=+e,t=+t,function(n){return Math.round(e*(1-n)+t*n)}}var _a=180/Math.PI,va={translateX:0,translateY:0,rotate:0,skewX:0,scaleX:1,scaleY:1};function ya(e,t,n,r,i,a){var o,s,c;return(o=Math.sqrt(e*e+t*t))&&(e/=o,t/=o),(c=e*n+t*r)&&(n-=e*c,r-=t*c),(s=Math.sqrt(n*n+r*r))&&(n/=s,r/=s,c/=s),e*r<t*n&&(e=-e,t=-t,c=-c,o=-o),{translateX:i,translateY:a,rotate:Math.atan2(t,e)*_a,skewX:Math.atan(c)*_a,scaleX:o,scaleY:s}}var ba;function xa(e,t,n,r){function i(e){return e.length?e.pop()+` `:``}function a(e,r,i,a,o,s){if(e!==i||r!==a){var c=o.push(`translate(`,null,t,null,n);s.push({i:c-4,x:ua(e,i)},{i:c-2,x:ua(r,a)})}else(i||a)&&o.push(`translate(`+i+t+a+n)}function o(e,t,n,a){e===t?t&&n.push(i(n)+`rotate(`+t+r):(e-t>180?t+=360:t-e>180&&(e+=360),a.push({i:n.push(i(n)+`rotate(`,null,r)-2,x:ua(e,t)}))}function s(e,t,n,a){e===t?t&&n.push(i(n)+`skewX(`+t+r):a.push({i:n.push(i(n)+`skewX(`,null,r)-2,x:ua(e,t)})}function c(e,t,n,r,a,o){if(e!==n||t!==r){var s=a.push(i(a)+`scale(`,null,`,`,null,`)`);o.push({i:s-4,x:ua(e,n)},{i:s-2,x:ua(t,r)})}else(n!==1||r!==1)&&a.push(i(a)+`scale(`+n+`,`+r+`)`)}return function(t,n){var r=[],i=[];return t=e(t),n=e(n),a(t.translateX,t.translateY,n.translateX,n.translateY,r,i),o(t.rotate,n.rotate,r,i),s(t.skewX,n.skewX,r,i),c(t.scaleX,t.scaleY,n.scaleX,n.scaleY,r,i),t=n=null,function(e){for(var t=-1,n=i.length,a;++t<n;)r[(a=i[t]).i]=a.x(e);return r.join(``)}}}var Sa=xa(function(e){let t=new(typeof DOMMatrix==`function`?DOMMatrix:WebKitCSSMatrix)(e+``);return t.isIdentity?va:ya(t.a,t.b,t.c,t.d,t.e,t.f)},`px, `,`px)`,`deg)`),Ca=xa(function(e){return e==null||((ba||=document.createElementNS(`http://www.w3.org/2000/svg`,`g`)).setAttribute(`transform`,e),!(e=ba.transform.baseVal.consolidate()))?va:(e=e.matrix,ya(e.a,e.b,e.c,e.d,e.e,e.f))},`, `,`)`,`)`),wa=1e-12;function Ta(e){return((e=Math.exp(e))+1/e)/2}(function e(t,n,r){function i(e,i){var a=e[0],o=e[1],s=e[2],c=i[0],l=i[1],u=i[2],d=c-a,f=l-o,p=d*d+f*f,m,h;if(p<wa)h=Math.log(u/s)/t,m=function(e){return[a+e*d,o+e*f,s*Math.exp(t*e*h)]};else{var g=Math.sqrt(p),_=(u*u-s*s+r*p)/(2*s*n*g),v=(u*u-s*s-r*p)/(2*u*n*g),y=Math.log(Math.sqrt(_*_+1)-_);h=(Math.log(Math.sqrt(v*v+1)-v)-y)/t,m=function(e){var r=e*h,i=Ta(y),c=s/(n*g)*(i*function(e){return((e=Math.exp(2*e))-1)/(e+1)}(t*r+y)-function(e){return((e=Math.exp(e))-1/e)/2}(y));return[a+c*d,o+c*f,s*i/Ta(t*r+y)]}}return m.duration=Math.abs(h)*1e3*t/Math.SQRT2,m}return i.rho=function(t){var n=Math.max(.001,+t),r=n*n;return e(n,r,r*r)},i})(Math.SQRT2,2,4);function Ea(e){return(function t(n){n=+n;function r(t,r){var i=e((t=ea(t)).h,(r=ea(r)).h),a=aa(t.s,r.s),o=aa(t.l,r.l),s=aa(t.opacity,r.opacity);return function(e){return t.h=i(e),t.s=a(e),t.l=o(e**+n),t.opacity=s(e),t+``}}return r.gamma=t,r})(1)}Ea(function(e,t){var n=t-e;return n?ra(e,n>180||n<-180?n-360*Math.round(n/360):n):na(isNaN(e)?t:e)}),Ea(aa);function eo(e){return((e*=2)<=1?e*e*e:(e-=2)*e*e+2)/2}(function e(t){t=+t;function n(e){return e**+t}return n.exponent=e,n})(3),(function e(t){t=+t;function n(e){return 1-(1-e)**t}return n.exponent=e,n})(3),(function e(t){t=+t;function n(e){return((e*=2)<=1?e**+t:2-(2-e)**t)/2}return n.exponent=e,n})(3);function to(e){return(2**(-10*e)-.0009765625)*1.0009775171065494}var no=4/11;1/no/no;var ro=1.70158;(function e(t){t=+t;function n(e){return(e=+e)*e*(t*(e-1)+e)}return n.overshoot=e,n})(ro),(function e(t){t=+t;function n(e){return--e*e*((e+1)*t+e)+1}return n.overshoot=e,n})(ro),(function e(t){t=+t;function n(e){return((e*=2)<1?e*e*((t+1)*e-t):(e-=2)*e*((t+1)*e+t)+2)/2}return n.overshoot=e,n})(ro);var io=2*Math.PI,ao=.3;(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=io);function i(e){return t*to(- --e)*Math.sin((r-e)/n)}return i.amplitude=function(t){return e(t,n*io)},i.period=function(n){return e(t,n)},i})(1,ao),(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=io);function i(e){return 1-t*to(e=+e)*Math.sin((e+r)/n)}return i.amplitude=function(t){return e(t,n*io)},i.period=function(n){return e(t,n)},i})(1,ao),(function e(t,n){var r=Math.asin(1/(t=Math.max(1,t)))*(n/=io);function i(e){return((e=e*2-1)<0?t*to(-e)*Math.sin((r-e)/n):2-t*to(e)*Math.sin((r+e)/n))/2}return i.amplitude=function(t){return e(t,n*io)},i.period=function(n){return e(t,n)},i})(1,ao);var oo=vt(`start`,`end`,`cancel`,`interrupt`),so=[],co=0,lo=1,uo=2,fo=3,po=4,mo=5,ho=6;function go(e,t,n,r,i,a){var o=e.__transition;if(!o)e.__transition={};else if(n in o)return;bo(e,n,{name:t,index:r,group:i,on:oo,tween:so,time:a.time,delay:a.delay,duration:a.duration,ease:a.ease,timer:null,state:co})}function _o(e,t){var n=yo(e,t);if(n.state>co)throw Error(`too late; already scheduled`);return n}function vo(e,t){var n=yo(e,t);if(n.state>fo)throw Error(`too late; already running`);return n}function yo(e,t){var n=e.__transition;if(!n||!(n=n[t]))throw Error(`transition not found`);return n}function bo(e,t,n){var r=e.__transition,i;r[t]=n,n.timer=dn(function(e){n.state=lo,n.timer.restart(a,n.delay,n.time),n.delay<=e&&a(e-n.delay)},0,n.time);function a(c){var l,u,d,f;if(n.state!==lo)return s();for(l in r)if((f=r[l]).name===n.name){if(f.state===fo)return _n(a);f.state===po?(f.state=ho,f.timer.stop(),f.on.call(`interrupt`,e,e.__data__,f.index,f.group),delete r[l]):+l<t&&(f.state=ho,f.timer.stop(),f.on.call(`cancel`,e,e.__data__,f.index,f.group),delete r[l])}if(_n(function(){n.state===fo&&(n.state=po,n.timer.restart(o,n.delay,n.time),o(c))}),n.state=uo,n.on.call(`start`,e,e.__data__,n.index,n.group),n.state===uo){for(n.state=fo,i=Array(d=n.tween.length),l=0,u=-1;l<d;++l)(f=n.tween[l].value.call(e,e.__data__,n.index,n.group))&&(i[++u]=f);i.length=u+1}}function o(t){for(var r=t<n.duration?n.ease.call(null,t/n.duration):(n.timer.restart(s),n.state=mo,1),a=-1,o=i.length;++a<o;)i[a].call(e,r);n.state===mo&&(n.on.call(`end`,e,e.__data__,n.index,n.group),s())}function s(){for(var i in n.state=ho,n.timer.stop(),delete r[t],r)return;delete e.__transition}}function xo(e,t){var n=e.__transition,r,i,a=!0,o;if(n){for(o in t=t==null?null:t+``,n)(r=n[o]).name===t?(i=r.state>uo&&r.state<mo,r.state=ho,r.timer.stop(),r.on.call(i?`interrupt`:`cancel`,e,e.__data__,r.index,r.group),delete n[o]):a=!1;a&&delete e.__transition}}function So(e,t){var n,r;return function(){var i=vo(this,e),a=i.tween;if(a!==n){r=n=a;for(var o=0,s=r.length;o<s;++o)if(r[o].name===t){(r=r.slice()).splice(o,1);break}}i.tween=r}}function Co(e,t,n){var r,i;if(typeof n!=`function`)throw Error();return function(){var a=vo(this,e),o=a.tween;if(o!==r){i=(r=o).slice();for(var s={name:t,value:n},c=0,l=i.length;c<l;++c)if(i[c].name===t){i[c]=s;break}c===l&&i.push(s)}a.tween=i}}function wo(e,t,n){var r=e._id;return e.each(function(){var e=vo(this,r);(e.value||={})[t]=n.apply(this,arguments)}),function(e){return yo(e,r).value[t]}}function To(e,t){var n;return(typeof t==`number`?ua:t instanceof lr?oa:(n=lr(t))?(t=n,oa):ma)(e,t)}function Eo(e){return function(){this.removeAttribute(e)}}function es(e){return function(){this.removeAttributeNS(e.space,e.local)}}function ts(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttribute(e);return o===i?null:o===r?a:a=t(r=o,n)}}function ns(e,t,n){var r,i=n+``,a;return function(){var o=this.getAttributeNS(e.space,e.local);return o===i?null:o===r?a:a=t(r=o,n)}}function rs(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttribute(e):(o=this.getAttribute(e),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function is(e,t,n){var r,i,a;return function(){var o,s=n(this),c;return s==null?void this.removeAttributeNS(e.space,e.local):(o=this.getAttributeNS(e.space,e.local),c=s+``,o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s)))}}function as(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&function(e,t){return function(n){this.setAttributeNS(e.space,e.local,t.call(this,n))}}(e,i)),n}return i._value=t,i}function os(e,t){var n,r;function i(){var i=t.apply(this,arguments);return i!==r&&(n=(r=i)&&function(e,t){return function(n){this.setAttribute(e,t.call(this,n))}}(e,i)),n}return i._value=t,i}function ss(e,t){return function(){_o(this,e).delay=+t.apply(this,arguments)}}function cs(e,t){return t=+t,function(){_o(this,e).delay=t}}function ls(e,t){return function(){vo(this,e).duration=+t.apply(this,arguments)}}function us(e,t){return t=+t,function(){vo(this,e).duration=t}}function ds(e,t){if(typeof t!=`function`)throw Error();return function(){vo(this,e).ease=t}}function fs(e,t){return function(){var n=t.apply(this,arguments);if(typeof n!=`function`)throw Error();vo(this,e).ease=n}}function ps(e,t,n){var r,i,a=(t+``).trim().split(/^|\s+/).every(function(e){var t=e.indexOf(`.`);return t>=0&&(e=e.slice(0,t)),!e||e===`start`})?_o:vo;return function(){var o=a(this,e),s=o.on;s!==r&&(i=(r=s).copy()).on(t,n),o.on=i}}function ms(e){return function(){var t=this.parentNode;for(var n in this.__transition)if(+n!==e)return;t&&t.removeChild(this)}}var hs=ft.prototype.constructor;function gs(e,t){var n,r,i;return function(){var a=ce(this,e),o=(this.style.removeProperty(e),ce(this,e));return a===o?null:a===n&&o===r?i:i=t(n=a,r=o)}}function _s(e){return function(){this.style.removeProperty(e)}}function vs(e,t,n){var r,i=n+``,a;return function(){var o=ce(this,e);return o===i?null:o===r?a:a=t(r=o,n)}}function ys(e,t,n){var r,i,a;return function(){var o=ce(this,e),s=n(this),c=s+``;return s??(c=s=(this.style.removeProperty(e),ce(this,e))),o===c?null:o===r&&c===i?a:(i=c,a=t(r=o,s))}}function bs(e,t){var n,r,i,a=`style.`+t,o=`end.`+a,s;return function(){var c=vo(this,e),l=c.on,u=c.value[a]==null?s||=_s(t):void 0;(l!==n||i!==u)&&(r=(n=l).copy()).on(o,i=u),c.on=r}}function xs(e,t,n){var r,i;function a(){var a=t.apply(this,arguments);return a!==i&&(r=(i=a)&&function(e,t,n){return function(r){this.style.setProperty(e,t.call(this,r),n)}}(e,a,n)),r}return a._value=t,a}function Ss(e){var t,n;function r(){var r=e.apply(this,arguments);return r!==n&&(t=(n=r)&&function(e){return function(t){this.textContent=e.call(this,t)}}(r)),t}return r._value=e,r}var Cs=0;function ws(e,t,n,r){this._groups=e,this._parents=t,this._name=n,this._id=r}function Ts(){return++Cs}var Es=ft.prototype;ws.prototype={constructor:ws,select:function(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=l(e));for(var r=this._groups,i=r.length,a=Array(i),o=0;o<i;++o)for(var s=r[o],c=s.length,u=a[o]=Array(c),d,f,p=0;p<c;++p)(d=s[p])&&(f=e.call(d,d.__data__,p,s))&&(`__data__`in d&&(f.__data__=d.__data__),u[p]=f,go(u[p],t,n,p,u,yo(d,n)));return new ws(a,this._parents,t,n)},selectAll:function(e){var t=this._name,n=this._id;typeof e!=`function`&&(e=d(e));for(var r=this._groups,i=r.length,a=[],o=[],s=0;s<i;++s)for(var c=r[s],l=c.length,u,f=0;f<l;++f)if(u=c[f]){for(var p=e.call(u,u.__data__,f,c),m,h=yo(u,n),g=0,_=p.length;g<_;++g)(m=p[g])&&go(m,t,n,g,p,h);a.push(p),o.push(u)}return new ws(a,o,t,n)},selectChild:Es.selectChild,selectChildren:Es.selectChildren,filter:function(e){typeof e!=`function`&&(e=f(e));for(var t=this._groups,n=t.length,r=Array(n),i=0;i<n;++i)for(var a=t[i],o=a.length,s=r[i]=[],c,l=0;l<o;++l)(c=a[l])&&e.call(c,c.__data__,l,a)&&s.push(c);return new ws(r,this._parents,this._name,this._id)},merge:function(e){if(e._id!==this._id)throw Error();for(var t=this._groups,n=e._groups,r=t.length,i=n.length,a=Math.min(r,i),o=Array(r),s=0;s<a;++s)for(var c=t[s],l=n[s],u=c.length,d=o[s]=Array(u),f,p=0;p<u;++p)(f=c[p]||l[p])&&(d[p]=f);for(;s<r;++s)o[s]=t[s];return new ws(o,this._parents,this._name,this._id)},selection:function(){return new hs(this._groups,this._parents)},transition:function(){for(var e=this._name,t=this._id,n=Ts(),r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)if(c=o[l]){var u=yo(c,t);go(c,e,n,l,o,{time:u.time+u.delay+u.duration,delay:0,duration:u.duration,ease:u.ease})}return new ws(r,this._parents,e,n)},call:Es.call,nodes:Es.nodes,node:Es.node,size:Es.size,empty:Es.empty,each:Es.each,on:function(e,t){var n=this._id;return arguments.length<2?yo(this.node(),n).on.on(e):this.each(ps(n,e,t))},attr:function(e,t){var n=i(e),r=n===`transform`?Ca:To;return this.attrTween(e,typeof t==`function`?(n.local?is:rs)(n,r,wo(this,`attr.`+e,t)):t==null?(n.local?es:Eo)(n):(n.local?ns:ts)(n,r,t))},attrTween:function(e,t){var n=`attr.`+e;if(arguments.length<2)return(n=this.tween(n))&&n._value;if(t==null)return this.tween(n,null);if(typeof t!=`function`)throw Error();var r=i(e);return this.tween(n,(r.local?as:os)(r,t))},style:function(e,t,n){var r=(e+=``)==`transform`?Sa:To;return t==null?this.styleTween(e,gs(e,r)).on(`end.style.`+e,_s(e)):typeof t==`function`?this.styleTween(e,ys(e,r,wo(this,`style.`+e,t))).each(bs(this._id,e)):this.styleTween(e,vs(e,r,t),n).on(`end.style.`+e,null)},styleTween:function(e,t,n){var r=`style.`+(e+=``);if(arguments.length<2)return(r=this.tween(r))&&r._value;if(t==null)return this.tween(r,null);if(typeof t!=`function`)throw Error();return this.tween(r,xs(e,t,n??``))},text:function(e){return this.tween(`text`,typeof e==`function`?function(e){return function(){var t=e(this);this.textContent=t??``}}(wo(this,`text`,e)):function(e){return function(){this.textContent=e}}(e==null?``:e+``))},textTween:function(e){var t=`text`;if(arguments.length<1)return(t=this.tween(t))&&t._value;if(e==null)return this.tween(t,null);if(typeof e!=`function`)throw Error();return this.tween(t,Ss(e))},remove:function(){return this.on(`end.remove`,ms(this._id))},tween:function(e,t){var n=this._id;if(e+=``,arguments.length<2){for(var r=yo(this.node(),n).tween,i=0,a=r.length,o;i<a;++i)if((o=r[i]).name===e)return o.value;return null}return this.each((t==null?So:Co)(n,e,t))},delay:function(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?ss:cs)(t,e)):yo(this.node(),t).delay},duration:function(e){var t=this._id;return arguments.length?this.each((typeof e==`function`?ls:us)(t,e)):yo(this.node(),t).duration},ease:function(e){var t=this._id;return arguments.length?this.each(ds(t,e)):yo(this.node(),t).ease},easeVarying:function(e){if(typeof e!=`function`)throw Error();return this.each(fs(this._id,e))},end:function(){var e,t,n=this,r=n._id,i=n.size();return new Promise(function(a,o){var s={value:o},c={value:function(){--i===0&&a()}};n.each(function(){var n=vo(this,r),i=n.on;i!==e&&((t=(e=i).copy())._.cancel.push(s),t._.interrupt.push(s),t._.end.push(c)),n.on=t}),i===0&&a()})},[Symbol.iterator]:Es[Symbol.iterator]};var ec={time:null,delay:0,duration:250,ease:eo};function tc(e,t){for(var n;!(n=e.__transition)||!(n=n[t]);)if(!(e=e.parentNode))throw Error(`transition ${t} not found`);return n}ft.prototype.interrupt=function(e){return this.each(function(){xo(this,e)})},ft.prototype.transition=function(e){var t,n;e instanceof ws?(t=e._id,e=e._name):(t=Ts(),(n=ec).time=cn(),e=e==null?null:e+``);for(var r=this._groups,i=r.length,a=0;a<i;++a)for(var o=r[a],s=o.length,c,l=0;l<s;++l)(c=o[l])&&go(c,e,t,l,o,n||tc(c,t));return new ws(r,this._parents,e,t)};function nc(e,t){return e==null||t==null?NaN:e<t?-1:e>t?1:e>=t?0:NaN}function rc(e,t){return e==null||t==null?NaN:t<e?-1:t>e?1:t>=e?0:NaN}function ic(e){let t,n,r;e.length===2?(t=e===nc||e===rc?e:ac,r=n=e):(t=nc,n=(t,n)=>nc(e(t),n),r=(t,n)=>e(t)-n);function i(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<0?i=t+1:a=t}while(i<a)}return i}return{left:i,center:function(e,t,n=0,a=e.length){let o=i(e,t,n,a-1);return o>n&&r(e[o-1],t)>-r(e[o],t)?o-1:o},right:function(e,r,i=0,a=e.length){if(i<a){if(t(r,r)!==0)return a;do{let t=i+a>>>1;n(e[t],r)<=0?i=t+1:a=t}while(i<a)}return i}}}function ac(){return 0}var oc=ic(nc),sc=oc.right;oc.left,ic(function(e){return e===null?NaN:+e}).center;var cc=class extends Map{constructor(e,t=fc){if(super(),Object.defineProperties(this,{_intern:{value:new Map},_key:{value:t}}),e!=null)for(let[t,n]of e)this.set(t,n)}get(e){return super.get(lc(this,e))}has(e){return super.has(lc(this,e))}set(e,t){return super.set(uc(this,e),t)}delete(e){return super.delete(dc(this,e))}};function lc({_intern:e,_key:t},n){let r=t(n);return e.has(r)?e.get(r):n}function uc({_intern:e,_key:t},n){let r=t(n);return e.has(r)?e.get(r):(e.set(r,n),n)}function dc({_intern:e,_key:t},n){let r=t(n);return e.has(r)&&(n=e.get(r),e.delete(r)),n}function fc(e){return typeof e==`object`&&e?e.valueOf():e}var pc=Math.sqrt(50),mc=Math.sqrt(10),hc=Math.sqrt(2);function gc(e,t,n){let r=(t-e)/Math.max(0,n),i=Math.floor(Math.log10(r)),a=r/10**i,o=a>=pc?10:a>=mc?5:a>=hc?2:1,s,c,l;return i<0?(l=10**-i/o,s=Math.round(e*l),c=Math.round(t*l),s/l<e&&++s,c/l>t&&--c,l=-l):(l=10**i*o,s=Math.round(e/l),c=Math.round(t/l),s*l<e&&++s,c*l>t&&--c),c<s&&.5<=n&&n<2?gc(e,t,n*2):[s,c,l]}function _c(e,t,n){if(t=+t,e=+e,!((n=+n)>0))return[];if(e===t)return[e];let r=t<e,[i,a,o]=r?gc(t,e,n):gc(e,t,n);if(!(a>=i))return[];let s=a-i+1,c=Array(s);if(r){if(o<0)for(let e=0;e<s;++e)c[e]=(a-e)/-o;else for(let e=0;e<s;++e)c[e]=(a-e)*o}else if(o<0)for(let e=0;e<s;++e)c[e]=(i+e)/-o;else for(let e=0;e<s;++e)c[e]=(i+e)*o;return c}function vc(e,t,n){return t=+t,e=+e,n=+n,gc(e,t,n)[2]}function yc(e,t){let n;if(t===void 0)for(let t of e)t!=null&&(n<t||n===void 0&&t>=t)&&(n=t);else{let r=-1;for(let i of e)(i=t(i,++r,e))!=null&&(n<i||n===void 0&&i>=i)&&(n=i)}return n}function bc(e,t){let n;if(t===void 0)for(let t of e)t!=null&&(n>t||n===void 0&&t>=t)&&(n=t);else{let r=-1;for(let i of e)(i=t(i,++r,e))!=null&&(n>i||n===void 0&&i>=i)&&(n=i)}return n}function xc(e,t){let n=0,r=0;if(t===void 0)for(let t of e)t!=null&&(t=+t)>=t&&(++n,r+=t);else{let i=-1;for(let a of e)(a=t(a,++i,e))!=null&&(a=+a)>=a&&(++n,r+=a)}if(n)return r/n}function Sc(e,t,n){e=+e,t=+t,n=(i=arguments.length)<2?(t=e,e=0,1):i<3?1:+n;for(var r=-1,i=Math.max(0,Math.ceil((t-e)/n))|0,a=Array(i);++r<i;)a[r]=e+r*n;return a}function Cc(e){return e}var wc=1,Tc=2,Ec=3,el=4,tl=1e-6;function nl(e){return`translate(`+e+`,0)`}function rl(e){return`translate(0,`+e+`)`}function il(e){return t=>+e(t)}function al(e,t){return t=Math.max(0,e.bandwidth()-t*2)/2,e.round()&&(t=Math.round(t)),n=>+e(n)+t}function ol(){return!this.__axis}function sl(e,t){var n=[],r=null,i=null,a=6,o=6,s=3,c=typeof window<`u`&&window.devicePixelRatio>1?0:.5,l=e===wc||e===el?-1:1,u=e===el||e===Tc?`x`:`y`,d=e===wc||e===Ec?nl:rl;function f(f){var p=r??(t.ticks?t.ticks.apply(t,n):t.domain()),m=i??(t.tickFormat?t.tickFormat.apply(t,n):Cc),h=Math.max(a,0)+s,g=t.range(),_=+g[0]+c,v=+g[g.length-1]+c,y=(t.bandwidth?al:il)(t.copy(),c),b=f.selection?f.selection():f,x=b.selectAll(`.domain`).data([null]),S=b.selectAll(`.tick`).data(p,t).order(),C=S.exit(),w=S.enter().append(`g`).attr(`class`,`tick`),T=S.select(`line`),E=S.select(`text`);x=x.merge(x.enter().insert(`path`,`.tick`).attr(`class`,`domain`).attr(`stroke`,`currentColor`)),S=S.merge(w),T=T.merge(w.append(`line`).attr(`stroke`,`currentColor`).attr(u+`2`,l*a)),E=E.merge(w.append(`text`).attr(`fill`,`currentColor`).attr(u,l*h).attr(`dy`,e===wc?`0em`:e===Ec?`0.71em`:`0.32em`)),f!==b&&(x=x.transition(f),S=S.transition(f),T=T.transition(f),E=E.transition(f),C=C.transition(f).attr(`opacity`,tl).attr(`transform`,function(e){return isFinite(e=y(e))?d(e+c):this.getAttribute(`transform`)}),w.attr(`opacity`,tl).attr(`transform`,function(e){var t=this.parentNode.__axis;return d((t&&isFinite(t=t(e))?t:y(e))+c)})),C.remove(),x.attr(`d`,e===el||e===Tc?o?`M`+l*o+`,`+_+`H`+c+`V`+v+`H`+l*o:`M`+c+`,`+_+`V`+v:o?`M`+_+`,`+l*o+`V`+c+`H`+v+`V`+l*o:`M`+_+`,`+c+`H`+v),S.attr(`opacity`,1).attr(`transform`,function(e){return d(y(e)+c)}),T.attr(u+`2`,l*a),E.attr(u,l*h).text(m),b.filter(ol).attr(`fill`,`none`).attr(`font-size`,10).attr(`font-family`,`sans-serif`).attr(`text-anchor`,e===Tc?`start`:e===el?`end`:`middle`),b.each(function(){this.__axis=y})}return f.scale=function(e){return arguments.length?(t=e,f):t},f.ticks=function(){return n=Array.from(arguments),f},f.tickArguments=function(e){return arguments.length?(n=e==null?[]:Array.from(e),f):n.slice()},f.tickValues=function(e){return arguments.length?(r=e==null?null:Array.from(e),f):r&&r.slice()},f.tickFormat=function(e){return arguments.length?(i=e,f):i},f.tickSize=function(e){return arguments.length?(a=o=+e,f):a},f.tickSizeInner=function(e){return arguments.length?(a=+e,f):a},f.tickSizeOuter=function(e){return arguments.length?(o=+e,f):o},f.tickPadding=function(e){return arguments.length?(s=+e,f):s},f.offset=function(e){return arguments.length?(c=+e,f):c},f}function cl(e){return sl(Ec,e)}function ll(e){return sl(el,e)}var ul=Math.PI,dl=2*ul,fl=1e-6,pl=dl-fl;function ml(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function hl(e){let t=Math.floor(e);if(!(t>=0))throw Error(`invalid digits: ${e}`);if(t>15)return ml;let n=10**t;return function(e){this._+=e[0];for(let t=1,r=e.length;t<r;++t)this._+=Math.round(arguments[t]*n)/n+e[t]}}function gl(e,t,n,r){return e===n&&t===r}function _l(e){let t=Math.floor(e);if(!(t<=15))return gl;let n=10**t,r=function(e){return Math.round(e*n)};return function(e,t,n,i){return r(e)===r(n)&&r(t)===r(i)}}var vl=class{constructor(e){this._x0=this._y0=this._x1=this._y1=null,this._=``,this._append=e==null?ml:hl(e),this._equal=e==null?gl:_l(e)}moveTo(e,t){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+t}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(e,t){this._append`L${this._x1=+e},${this._y1=+t}`}quadraticCurveTo(e,t,n,r){this._append`Q${+e},${+t},${this._x1=+n},${this._y1=+r}`}bezierCurveTo(e,t,n,r,i,a){this._append`C${+e},${+t},${+n},${+r},${this._x1=+i},${this._y1=+a}`}arcTo(e,t,n,r,i){if(e=+e,t=+t,n=+n,r=+r,(i=+i)<0)throw Error(`negative radius: ${i}`);let a=this._x1,o=this._y1,s=n-e,c=r-t,l=a-e,u=o-t,d=l*l+u*u;if(this._x1===null)this._append`M${this._x1=e},${this._y1=t}`;else if(d>fl){if(!(Math.abs(u*s-c*l)>fl)||!i)this._append`L${this._x1=e},${this._y1=t}`;else{let f=n-a,p=r-o,m=s*s+c*c,h=f*f+p*p,g=Math.sqrt(m),_=Math.sqrt(d),v=i*Math.tan((ul-Math.acos((m+d-h)/(2*g*_)))/2),y=v/_,b=v/g;Math.abs(y-1)>fl&&this._append`L${e+y*l},${t+y*u}`,this._append`A${i},${i},0,0,${+(u*f>l*p)},${this._x1=e+b*s},${this._y1=t+b*c}`}}}arc(e,t,n,r,i,a){if(e=+e,t=+t,n=+n,a=!!a,n<0)throw Error(`negative radius: ${n}`);let o=n*Math.cos(r),s=n*Math.sin(r),c=e+o,l=t+s,u=1^a,d=a?r-i:i-r;if(this._x1===null?this._append`M${c},${l}`:(Math.abs(this._x1-c)>fl||Math.abs(this._y1-l)>fl)&&this._append`L${c},${l}`,n){if(d<0&&(d=d%dl+dl),d>pl)this._append`A${n},${n},0,1,${u},${e-o},${t-s}A${n},${n},0,1,${u},${this._x1=c},${this._y1=l}`;else if(d>fl){let a=e+n*Math.cos(i),o=t+n*Math.sin(i);if(d>=ul&&this._equal(c,l,a,o)){d/=2;let i=r+d;this._append`A${n},${n},0,${+(d>=ul)},${u},${e+n*Math.cos(i)},${t+n*Math.sin(i)}`}this._append`A${n},${n},0,${+(d>=ul)},${u},${this._x1=a},${this._y1=o}`}}}rect(e,t,n,r){this._append`M${this._x0=this._x1=+e},${this._y0=this._y1=+t}h${n=+n}v${+r}h${-n}Z`}toString(){return this._}};vl.prototype;function yl(e,t){if(!isFinite(e)||e===0)return null;var n=(e=t?e.toExponential(t-1):e.toExponential()).indexOf(`e`),r=e.slice(0,n);return[r.length>1?r[0]+r.slice(2):r,+e.slice(n+1)]}function bl(e){return(e=yl(Math.abs(e)))?e[1]:NaN}function xl(e,t){return function(n,r){for(var i=n.length,a=[],o=0,s=e[0],c=0;i>0&&s>0&&(c+s+1>r&&(s=Math.max(1,r-c)),a.push(n.substring(i-=s,i+s)),!((c+=s+1)>r));)s=e[o=(o+1)%e.length];return a.reverse().join(t)}}var Sl=/^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;function Cl(e){if(!(t=Sl.exec(e)))throw Error(`invalid format: `+e);var t;return new wl({fill:t[1],align:t[2],sign:t[3],symbol:t[4],zero:t[5],width:t[6],comma:t[7],precision:t[8]&&t[8].slice(1),trim:t[9],type:t[10]})}Cl.prototype=wl.prototype;function wl(e){this.fill=e.fill===void 0?` `:e.fill+``,this.align=e.align===void 0?`>`:e.align+``,this.sign=e.sign===void 0?`-`:e.sign+``,this.symbol=e.symbol===void 0?``:e.symbol+``,this.zero=!!e.zero,this.width=e.width===void 0?void 0:+e.width,this.comma=!!e.comma,this.precision=e.precision===void 0?void 0:+e.precision,this.trim=!!e.trim,this.type=e.type===void 0?``:e.type+``}wl.prototype.toString=function(){return this.fill+this.align+this.sign+this.symbol+(this.zero?`0`:``)+(this.width===void 0?``:Math.max(1,this.width|0))+(this.comma?`,`:``)+(this.precision===void 0?``:`.`+Math.max(0,this.precision|0))+(this.trim?`~`:``)+this.type};function Tl(e){e:for(var t=e.length,n=1,r=-1,i;n<t;++n)switch(e[n]){case`.`:r=i=n;break;case`0`:r===0&&(r=n),i=n;break;default:if(!+e[n])break e;r>0&&(r=0)}return r>0?e.slice(0,r)+e.slice(i+1):e}var El;function eu(e,t){var n=yl(e,t);if(!n)return e+``;var r=n[0],i=n[1];return i<0?`0.`+Array(-i).join(`0`)+r:r.length>i+1?r.slice(0,i+1)+`.`+r.slice(i+1):r+Array(i-r.length+2).join(`0`)}var tu={"%":(e,t)=>(e*100).toFixed(t),b:e=>Math.round(e).toString(2),c:e=>e+``,d:function(e){return Math.abs(e=Math.round(e))>=1e21?e.toLocaleString(`en`).replace(/,/g,``):e.toString(10)},e:(e,t)=>e.toExponential(t),f:(e,t)=>e.toFixed(t),g:(e,t)=>e.toPrecision(t),o:e=>Math.round(e).toString(8),p:(e,t)=>eu(e*100,t),r:eu,s:function(e,t){var n=yl(e,t);if(!n)return El=void 0,e.toPrecision(t);var r=n[0],i=n[1],a=i-(El=Math.max(-8,Math.min(8,Math.floor(i/3)))*3)+1,o=r.length;return a===o?r:a>o?r+Array(a-o+1).join(`0`):a>0?r.slice(0,a)+`.`+r.slice(a):`0.`+Array(1-a).join(`0`)+yl(e,Math.max(0,t+a-1))[0]},X:e=>Math.round(e).toString(16).toUpperCase(),x:e=>Math.round(e).toString(16)};function nu(e){return e}var ru=Array.prototype.map,iu=[`y`,`z`,`a`,`f`,`p`,`n`,`µ`,`m`,``,`k`,`M`,`G`,`T`,`P`,`E`,`Z`,`Y`],au=function(e){var t=e.grouping===void 0||e.thousands===void 0?nu:xl(ru.call(e.grouping,Number),e.thousands+``),n=e.currency===void 0?``:e.currency[0]+``,r=e.currency===void 0?``:e.currency[1]+``,i=e.decimal===void 0?`.`:e.decimal+``,a=e.numerals===void 0?nu:function(e){return function(t){return t.replace(/[0-9]/g,function(t){return e[+t]})}}(ru.call(e.numerals,String)),o=e.percent===void 0?`%`:e.percent+``,s=e.minus===void 0?`−`:e.minus+``,c=e.nan===void 0?`NaN`:e.nan+``;function l(e,l){e=Cl(e);var u=e.fill,d=e.align,f=e.sign,p=e.symbol,m=e.zero,h=e.width,g=e.comma,_=e.precision,v=e.trim,y=e.type;y===`n`?(g=!0,y=`g`):tu[y]||(_===void 0&&(_=12),v=!0,y=`g`),(m||u===`0`&&d===`=`)&&(m=!0,u=`0`,d=`=`);var b=(l&&l.prefix!==void 0?l.prefix:``)+(p===`$`?n:p===`#`&&/[boxX]/.test(y)?`0`+y.toLowerCase():``),x=(p===`$`?r:/[%p]/.test(y)?o:``)+(l&&l.suffix!==void 0?l.suffix:``),S=tu[y],C=/[defgprs%]/.test(y);_=_===void 0?6:/[gprs]/.test(y)?Math.max(1,Math.min(21,_)):Math.max(0,Math.min(20,_));function w(e){var n=b,r=x,o,l,p;if(y===`c`)r=S(e)+r,e=``;else{e=+e;var w=e<0||1/e<0;if(e=isNaN(e)?c:S(Math.abs(e),_),v&&(e=Tl(e)),w&&+e==0&&f!==`+`&&(w=!1),n=(w?f===`(`?f:s:f===`-`||f===`(`?``:f)+n,r=(y===`s`&&!isNaN(e)&&El!==void 0?iu[8+El/3]:``)+r+(w&&f===`(`?`)`:``),C){for(o=-1,l=e.length;++o<l;)if(p=e.charCodeAt(o),48>p||p>57){r=(p===46?i+e.slice(o+1):e.slice(o))+r,e=e.slice(0,o);break}}}g&&!m&&(e=t(e,1/0));var T=n.length+e.length+r.length,E=T<h?Array(h-T+1).join(u):``;switch(g&&m&&(e=t(E+e,E.length?h-r.length:1/0),E=``),d){case`<`:e=n+e+r+E;break;case`=`:e=n+E+e+r;break;case`^`:e=E.slice(0,T=E.length>>1)+n+e+r+E.slice(T);break;default:e=E+n+e+r}return a(e)}return w.toString=function(){return e+``},w}return{format:l,formatPrefix:function(e,t){var n=Math.max(-8,Math.min(8,Math.floor(bl(t)/3)))*3,r=10**-n,i=l((e=Cl(e),e.type=`f`,e),{suffix:iu[8+n/3]});return function(e){return i(r*e)}}}}({thousands:`,`,grouping:[3],currency:[`$`,``]}),ou=au.format,su=au.formatPrefix;function cu(e){return Math.max(0,-bl(Math.abs(e)))}function lu(e,t){return Math.max(0,Math.max(-8,Math.min(8,Math.floor(bl(t)/3)))*3-bl(Math.abs(e)))}function uu(e,t){return e=Math.abs(e),t=Math.abs(t)-e,Math.max(0,bl(t)-bl(e))+1}function du(e){var t=0,n=e.children,r=n&&n.length;if(!r)t=1;else for(;--r>=0;)t+=n[r].value;e.value=t}function fu(e,t){if(e===t)return e;var n=e.ancestors(),r=t.ancestors(),i=null;for(e=n.pop(),t=r.pop();e===t;)i=e,e=n.pop(),t=r.pop();return i}function pu(e,t){e instanceof Map?(e=[void 0,e],t===void 0&&(t=hu)):t===void 0&&(t=mu);for(var n=new vu(e),r,i=[n],a,o,s,c;r=i.pop();)if((o=t(r.data))&&(c=(o=Array.from(o)).length))for(r.children=o,s=c-1;s>=0;--s)i.push(a=o[s]=new vu(o[s])),a.parent=r,a.depth=r.depth+1;return n.eachBefore(_u)}function mu(e){return e.children}function hu(e){return Array.isArray(e)?e[1]:null}function gu(e){e.data.value!==void 0&&(e.value=e.data.value),e.data=e.data.data}function _u(e){var t=0;do e.height=t;while((e=e.parent)&&e.height<++t)}function vu(e){this.data=e,this.depth=this.height=0,this.parent=null}vu.prototype=pu.prototype={constructor:vu,count:function(){return this.eachAfter(du)},each:function(e,t){let n=-1;for(let r of this)e.call(t,r,++n,this);return this},eachAfter:function(e,t){for(var n=this,r=[n],i=[],a,o,s,c=-1;n=r.pop();)if(i.push(n),a=n.children)for(o=0,s=a.length;o<s;++o)r.push(a[o]);for(;n=i.pop();)e.call(t,n,++c,this);return this},eachBefore:function(e,t){for(var n=this,r=[n],i,a,o=-1;n=r.pop();)if(e.call(t,n,++o,this),i=n.children)for(a=i.length-1;a>=0;--a)r.push(i[a]);return this},find:function(e,t){let n=-1;for(let r of this)if(e.call(t,r,++n,this))return r},sum:function(e){return this.eachAfter(function(t){for(var n=+e(t.data)||0,r=t.children,i=r&&r.length;--i>=0;)n+=r[i].value;t.value=n})},sort:function(e){return this.eachBefore(function(t){t.children&&t.children.sort(e)})},path:function(e){for(var t=this,n=fu(t,e),r=[t];t!==n;)t=t.parent,r.push(t);for(var i=r.length;e!==n;)r.splice(i,0,e),e=e.parent;return r},ancestors:function(){for(var e=this,t=[e];e=e.parent;)t.push(e);return t},descendants:function(){return Array.from(this)},leaves:function(){var e=[];return this.eachBefore(function(t){t.children||e.push(t)}),e},links:function(){var e=this,t=[];return e.each(function(n){n!==e&&t.push({source:n.parent,target:n})}),t},copy:function(){return pu(this).eachBefore(gu)},[Symbol.iterator]:function*(){var e=this,t,n=[e],r,i,a;do for(t=n.reverse(),n=[];e=t.pop();)if(yield e,r=e.children)for(i=0,a=r.length;i<a;++i)n.push(r[i]);while(n.length)}};function yu(){return 0}function bu(e){return function(){return e}}function xu(e){e.x0=Math.round(e.x0),e.y0=Math.round(e.y0),e.x1=Math.round(e.x1),e.y1=Math.round(e.y1)}function Su(e,t,n,r,i){for(var a=e.children,o,s=-1,c=a.length,l=e.value&&(r-t)/e.value;++s<c;)o=a[s],o.y0=n,o.y1=i,o.x0=t,o.x1=t+=o.value*l}Object.create(vu.prototype);function Cu(e,t,n,r,i){for(var a=e.children,o,s=-1,c=a.length,l=e.value&&(i-n)/e.value;++s<c;)o=a[s],o.x0=t,o.x1=r,o.y0=n,o.y1=n+=o.value*l}var wu=(1+Math.sqrt(5))/2;function Tu(e,t,n,r,i,a){for(var o=[],s=t.children,c,l,u=0,d=0,f=s.length,p,m,h=t.value,g,_,v,y,b,x,S;u<f;){p=i-n,m=a-r;do g=s[d++].value;while(!g&&d<f);for(_=v=g,x=Math.max(m/p,p/m)/(h*e),S=g*g*x,b=Math.max(v/S,S/_);d<f;++d){if(g+=l=s[d].value,l<_&&(_=l),l>v&&(v=l),S=g*g*x,(y=Math.max(v/S,S/_))>b){g-=l;break}b=y}o.push(c={value:g,dice:p<m,children:s.slice(u,d)}),c.dice?Su(c,n,r,i,h?r+=m*g/h:a):Cu(c,n,r,h?n+=p*g/h:i,a),h-=g,u=d}return o}var Eu=(function e(t){function n(e,n,r,i,a){Tu(t,e,n,r,i,a)}return n.ratio=function(t){return e((t=+t)>1?t:1)},n})(wu);function ed(){var e=Eu,t=!1,n=1,r=1,i=[0],a=yu,o=yu,s=yu,c=yu,l=yu;function u(e){return e.x0=e.y0=0,e.x1=n,e.y1=r,e.eachBefore(d),i=[0],t&&e.eachBefore(xu),e}function d(t){var n=i[t.depth],r=t.x0+n,u=t.y0+n,d=t.x1-n,f=t.y1-n;d<r&&(r=d=(r+d)/2),f<u&&(u=f=(u+f)/2),t.x0=r,t.y0=u,t.x1=d,t.y1=f,t.children&&(n=i[t.depth+1]=a(t)/2,r+=l(t)-n,u+=o(t)-n,d-=s(t)-n,f-=c(t)-n,d<r&&(r=d=(r+d)/2),f<u&&(u=f=(u+f)/2),e(t,r,u,d,f))}return u.round=function(e){return arguments.length?(t=!!e,u):t},u.size=function(e){return arguments.length?(n=+e[0],r=+e[1],u):[n,r]},u.tile=function(t){return arguments.length?(e=function(e){if(typeof e!=`function`)throw Error();return e}(t),u):e},u.padding=function(e){return arguments.length?u.paddingInner(e).paddingOuter(e):u.paddingInner()},u.paddingInner=function(e){return arguments.length?(a=typeof e==`function`?e:bu(+e),u):a},u.paddingOuter=function(e){return arguments.length?u.paddingTop(e).paddingRight(e).paddingBottom(e).paddingLeft(e):u.paddingTop()},u.paddingTop=function(e){return arguments.length?(o=typeof e==`function`?e:bu(+e),u):o},u.paddingRight=function(e){return arguments.length?(s=typeof e==`function`?e:bu(+e),u):s},u.paddingBottom=function(e){return arguments.length?(c=typeof e==`function`?e:bu(+e),u):c},u.paddingLeft=function(e){return arguments.length?(l=typeof e==`function`?e:bu(+e),u):l},u}(function e(t){function n(e,n,r,i,a){if((o=e._squarify)&&o.ratio===t)for(var o,s,c,l,u=-1,d,f=o.length,p=e.value;++u<f;){for(s=o[u],c=s.children,l=s.value=0,d=c.length;l<d;++l)s.value+=c[l].value;s.dice?Su(s,n,r,i,p?r+=(a-r)*s.value/p:a):Cu(s,n,r,p?n+=(i-n)*s.value/p:i,a),p-=s.value}else e._squarify=o=Tu(t,e,n,r,i,a),o.ratio=t}return n.ratio=function(t){return e((t=+t)>1?t:1)},n})(wu);function td(e,t){switch(arguments.length){case 0:break;case 1:this.range(e);break;default:this.range(t).domain(e)}return this}var nd=Symbol(`implicit`);function rd(){var e=new cc,t=[],n=[],r=nd;function i(i){let a=e.get(i);if(a===void 0){if(r!==nd)return r;e.set(i,a=t.push(i)-1)}return n[a%n.length]}return i.domain=function(n){if(!arguments.length)return t.slice();t=[],e=new cc;for(let r of n)e.has(r)||e.set(r,t.push(r)-1);return i},i.range=function(e){return arguments.length?(n=Array.from(e),i):n.slice()},i.unknown=function(e){return arguments.length?(r=e,i):r},i.copy=function(){return rd(t,n).unknown(r)},td.apply(i,arguments),i}function id(){var e=rd().unknown(void 0),t=e.domain,n=e.range,r=0,i=1,a,o,s=!1,c=0,l=0,u=.5;delete e.unknown;function d(){var e=t().length,d=i<r,f=d?i:r,p=d?r:i;a=(p-f)/Math.max(1,e-c+l*2),s&&(a=Math.floor(a)),f+=(p-f-a*(e-c))*u,o=a*(1-c),s&&(f=Math.round(f),o=Math.round(o));var m=Sc(e).map(function(e){return f+a*e});return n(d?m.reverse():m)}return e.domain=function(e){return arguments.length?(t(e),d()):t()},e.range=function(e){return arguments.length?([r,i]=e,r=+r,i=+i,d()):[r,i]},e.rangeRound=function(e){return[r,i]=e,r=+r,i=+i,s=!0,d()},e.bandwidth=function(){return o},e.step=function(){return a},e.round=function(e){return arguments.length?(s=!!e,d()):s},e.padding=function(e){return arguments.length?(c=Math.min(1,l=+e),d()):c},e.paddingInner=function(e){return arguments.length?(c=Math.min(1,e),d()):c},e.paddingOuter=function(e){return arguments.length?(l=+e,d()):l},e.align=function(e){return arguments.length?(u=Math.max(0,Math.min(1,e)),d()):u},e.copy=function(){return id(t(),[r,i]).round(s).paddingInner(c).paddingOuter(l).align(u)},td.apply(d(),arguments)}function ad(e){var t=e.copy;return e.padding=e.paddingOuter,delete e.paddingInner,delete e.paddingOuter,e.copy=function(){return ad(t())},e}function od(){return ad(id.apply(null,arguments).paddingInner(1))}function sd(e){return+e}var cd=[0,1];function ld(e){return e}function ud(e,t){return(t-=e=+e)?function(n){return(n-e)/t}:function(e){return function(){return e}}(isNaN(t)?NaN:.5)}function dd(e,t,n){var r=e[0],i=e[1],a=t[0],o=t[1];return i<r?(r=ud(i,r),a=n(o,a)):(r=ud(r,i),a=n(a,o)),function(e){return a(r(e))}}function fd(e,t,n){var r=Math.min(e.length,t.length)-1,i=Array(r),a=Array(r),o=-1;for(e[r]<e[0]&&(e=e.slice().reverse(),t=t.slice().reverse());++o<r;)i[o]=ud(e[o],e[o+1]),a[o]=n(t[o],t[o+1]);return function(t){var n=sc(e,t,1,r)-1;return a[n](i[n](t))}}function pd(){var e=cd,t=cd,n=ha,r,i,a,o=ld,s,c,l;function u(){var n=Math.min(e.length,t.length);return o!==ld&&(o=function(e,t){var n;return e>t&&(n=e,e=t,t=n),function(n){return Math.max(e,Math.min(t,n))}}(e[0],e[n-1])),s=n>2?fd:dd,c=l=null,d}function d(i){return i==null||isNaN(i=+i)?a:(c||=s(e.map(r),t,n))(r(o(i)))}return d.invert=function(n){return o(i((l||=s(t,e.map(r),ua))(n)))},d.domain=function(t){return arguments.length?(e=Array.from(t,sd),u()):e.slice()},d.range=function(e){return arguments.length?(t=Array.from(e),u()):t.slice()},d.rangeRound=function(e){return t=Array.from(e),n=ga,u()},d.clamp=function(e){return arguments.length?(o=e?!0:ld,u()):o!==ld},d.interpolate=function(e){return arguments.length?(n=e,u()):n},d.unknown=function(e){return arguments.length?(a=e,d):a},function(e,t){return r=e,i=t,u()}}function md(e,t,n,r){var i=function(e,t,n){t=+t,e=+e,n=+n;let r=t<e,i=r?vc(t,e,n):vc(e,t,n);return(r?-1:1)*(i<0?1/-i:i)}(e,t,n),a;switch((r=Cl(r??`,f`)).type){case`s`:var o=Math.max(Math.abs(e),Math.abs(t));return r.precision==null&&!isNaN(a=lu(i,o))&&(r.precision=a),su(r,o);case``:case`e`:case`g`:case`p`:case`r`:r.precision==null&&!isNaN(a=uu(i,Math.max(Math.abs(e),Math.abs(t))))&&(r.precision=a-(r.type===`e`));break;case`f`:case`%`:r.precision==null&&!isNaN(a=cu(i))&&(r.precision=a-(r.type===`%`)*2)}return ou(r)}function hd(e){var t=e.domain;return e.ticks=function(e){var n=t();return _c(n[0],n[n.length-1],e??10)},e.tickFormat=function(e,n){var r=t();return md(r[0],r[r.length-1],e??10,n)},e.nice=function(n){n??=10;var r=t(),i=0,a=r.length-1,o=r[i],s=r[a],c,l,u=10;for(s<o&&(l=o,o=s,s=l,l=i,i=a,a=l);u-->0;){if((l=vc(o,s,n))===c)return r[i]=o,r[a]=s,t(r);if(l>0)o=Math.floor(o/l)*l,s=Math.ceil(s/l)*l;else if(l<0)o=Math.ceil(o*l)/l,s=Math.floor(s*l)/l;else break;c=l}return e},e}function O(){var e=pd()(ld,ld);return e.copy=function(){return function(e,t){return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown())}(e,O())},td.apply(e,arguments),hd(e)}function k(e){return function(){return e}}var gd=Math.cos,_d=Math.sin,vd=Math.sqrt,yd=1e-12,bd=Math.PI;bd/2;var xd=2*bd;function Sd(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{let e=Math.floor(n);if(!(e>=0))throw RangeError(`invalid digits: ${n}`);t=e}return e},()=>new vl(t)}function Cd(e){return typeof e==`object`&&`length`in e?e:Array.from(e)}function wd(e){this._context=e}wd.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t)}}};function Td(e){return new wd(e)}function Ed(e){return e[0]}function ef(e){return e[1]}function tf(e,t){var n=k(!0),r=null,i=Td,a=null,o=Sd(s);e=typeof e==`function`?e:e===void 0?Ed:k(e),t=typeof t==`function`?t:t===void 0?ef:k(t);function s(s){var c,l=(s=Cd(s)).length,u,d=!1,f;for(r??(a=i(f=o())),c=0;c<=l;++c)!(c<l&&n(u=s[c],c,s))===d&&((d=!d)?a.lineStart():a.lineEnd()),d&&a.point(+e(u,c,s),+t(u,c,s));if(f)return a=null,f+``||null}return s.x=function(t){return arguments.length?(e=typeof t==`function`?t:k(+t),s):e},s.y=function(e){return arguments.length?(t=typeof e==`function`?e:k(+e),s):t},s.defined=function(e){return arguments.length?(n=typeof e==`function`?e:k(!!e),s):n},s.curve=function(e){return arguments.length?(i=e,r!=null&&(a=i(r)),s):i},s.context=function(e){return arguments.length?(e==null?r=a=null:a=i(r=e),s):r},s}function nf(e,t,n){var r=null,i=k(!0),a=null,o=Td,s=null,c=Sd(l);e=typeof e==`function`?e:e===void 0?Ed:k(+e),t=typeof t==`function`?t:k(t===void 0?0:+t),n=typeof n==`function`?n:n===void 0?ef:k(+n);function l(l){var u,d,f,p=(l=Cd(l)).length,m,h=!1,g,_=Array(p),v=Array(p);for(a??(s=o(g=c())),u=0;u<=p;++u){if(!(u<p&&i(m=l[u],u,l))===h){if(h=!h)d=u,s.areaStart(),s.lineStart();else{for(s.lineEnd(),s.lineStart(),f=u-1;f>=d;--f)s.point(_[f],v[f]);s.lineEnd(),s.areaEnd()}}h&&(_[u]=+e(m,u,l),v[u]=+t(m,u,l),s.point(r?+r(m,u,l):_[u],n?+n(m,u,l):v[u]))}if(g)return s=null,g+``||null}function u(){return tf().defined(i).curve(o).context(a)}return l.x=function(t){return arguments.length?(e=typeof t==`function`?t:k(+t),r=null,l):e},l.x0=function(t){return arguments.length?(e=typeof t==`function`?t:k(+t),l):e},l.x1=function(e){return arguments.length?(r=e==null?null:typeof e==`function`?e:k(+e),l):r},l.y=function(e){return arguments.length?(t=typeof e==`function`?e:k(+e),n=null,l):t},l.y0=function(e){return arguments.length?(t=typeof e==`function`?e:k(+e),l):t},l.y1=function(e){return arguments.length?(n=e==null?null:typeof e==`function`?e:k(+e),l):n},l.lineX0=l.lineY0=function(){return u().x(e).y(t)},l.lineY1=function(){return u().x(e).y(n)},l.lineX1=function(){return u().x(r).y(t)},l.defined=function(e){return arguments.length?(i=typeof e==`function`?e:k(!!e),l):i},l.curve=function(e){return arguments.length?(o=e,a!=null&&(s=o(a)),l):o},l.context=function(e){return arguments.length?(e==null?a=s=null:s=o(a=e),l):a},l}(function(e){function t(t){return new rf(e(t))}return t._curve=e,t})(Td);function rf(e){this._curve=e}rf.prototype={areaStart:function(){this._curve.areaStart()},areaEnd:function(){this._curve.areaEnd()},lineStart:function(){this._curve.lineStart()},lineEnd:function(){this._curve.lineEnd()},point:function(e,t){this._curve.point(t*Math.sin(e),t*-Math.cos(e))}},vd(3);var af={draw(e,t){let n=vd(t/bd);e.moveTo(n,0),e.arc(0,0,n,0,xd)}},of=vd(1/3),sf=of*2,cf={draw(e,t){let n=vd(t/sf),r=n*of;e.moveTo(0,-n),e.lineTo(r,0),e.lineTo(0,n),e.lineTo(-r,0),e.closePath()}},lf={draw(e,t){let n=vd(t),r=-n/2;e.rect(r,r,n,n)}},uf=_d(bd/10)/_d(7*bd/10);_d(xd/10)*uf,-gd(xd/10)*uf;var df=vd(3),ff={draw(e,t){let n=-vd(t/(df*3));e.moveTo(0,n*2),e.lineTo(-df*n,-n),e.lineTo(df*n,-n),e.closePath()}};vd(3),vd(3)/2,(1/vd(12)/2+1)*3;function pf(e,t){let n=null,r=Sd(i);e=typeof e==`function`?e:k(e||af),t=typeof t==`function`?t:k(t===void 0?64:+t);function i(){let i;if(n||=i=r(),e.apply(this,arguments).draw(n,+t.apply(this,arguments)),i)return n=null,i+``||null}return i.type=function(t){return arguments.length?(e=typeof t==`function`?t:k(t),i):e},i.size=function(e){return arguments.length?(t=typeof e==`function`?e:k(+e),i):t},i.context=function(e){return arguments.length?(n=e??null,i):n},i}function mf(){}function hf(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function gf(e){this._context=e}gf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:hf(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1)}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:hf(this,e,t)}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function _f(e,t){this._basis=new gf(e),this._beta=t}_f.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var r=e[0],i=t[0],a=e[n]-r,o=t[n]-i,s=-1,c;++s<=n;)c=s/n,this._basis.point(this._beta*e[s]+(1-this._beta)*(r+c*a),this._beta*t[s]+(1-this._beta)*(i+c*o));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}},(function e(t){function n(e){return t===1?new gf(e):new _f(e,t)}return n.beta=function(t){return e(+t)},n})(.85);function vf(e,t,n){e._context.bezierCurveTo(e._x1+e._k*(e._x2-e._x0),e._y1+e._k*(e._y2-e._y0),e._x2+e._k*(e._x1-t),e._y2+e._k*(e._y1-n),e._x2,e._y2)}function yf(e,t){this._context=e,this._k=(1-t)/6}yf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:vf(this,this._x1,this._y1)}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2,this._x1=e,this._y1=t;break;case 2:this._point=3;default:vf(this,e,t)}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}},(function e(t){function n(e){return new yf(e,t)}return n.tension=function(t){return e(+t)},n})(0);function bf(e,t){this._context=e,this._k=(1-t)/6}bf.prototype={areaStart:mf,areaEnd:mf,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:this._context.moveTo(this._x3,this._y3),this._context.closePath();break;case 2:this._context.lineTo(this._x3,this._y3),this._context.closePath();break;case 3:this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5)}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:vf(this,e,t)}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}},(function e(t){function n(e){return new bf(e,t)}return n.tension=function(t){return e(+t)},n})(0);function xf(e,t){this._context=e,this._k=(1-t)/6}xf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:vf(this,e,t)}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}},(function e(t){function n(e){return new xf(e,t)}return n.tension=function(t){return e(+t)},n})(0);function Sf(e,t,n){var r=e._x1,i=e._y1,a=e._x2,o=e._y2;if(e._l01_a>yd){var s=2*e._l01_2a+3*e._l01_a*e._l12_a+e._l12_2a,c=3*e._l01_a*(e._l01_a+e._l12_a);r=(r*s-e._x0*e._l12_2a+e._x2*e._l01_2a)/c,i=(i*s-e._y0*e._l12_2a+e._y2*e._l01_2a)/c}if(e._l23_a>yd){var l=2*e._l23_2a+3*e._l23_a*e._l12_a+e._l12_2a,u=3*e._l23_a*(e._l23_a+e._l12_a);a=(a*l+e._x1*e._l23_2a-t*e._l12_2a)/u,o=(o*l+e._y1*e._l23_2a-n*e._l12_2a)/u}e._context.bezierCurveTo(r,i,a,o,e._x2,e._y2)}function Cf(e,t){this._context=e,this._alpha=t}Cf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2)}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=(n*n+r*r)**+this._alpha)}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3;default:Sf(this,e,t)}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}},(function e(t){function n(e){return t?new Cf(e,t):new yf(e,0)}return n.alpha=function(t){return e(+t)},n})(.5);function wf(e,t){this._context=e,this._alpha=t}wf.prototype={areaStart:mf,areaEnd:mf,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:this._context.moveTo(this._x3,this._y3),this._context.closePath();break;case 2:this._context.lineTo(this._x3,this._y3),this._context.closePath();break;case 3:this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5)}},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=(n*n+r*r)**+this._alpha)}switch(this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:Sf(this,e,t)}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}},(function e(t){function n(e){return t?new wf(e,t):new bf(e,0)}return n.alpha=function(t){return e(+t)},n})(.5);function Tf(e,t){this._context=e,this._alpha=t}Tf.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,r=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=(n*n+r*r)**+this._alpha)}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Sf(this,e,t)}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}},(function e(t){function n(e){return t?new Tf(e,t):new xf(e,0)}return n.alpha=function(t){return e(+t)},n})(.5);function Ef(e){return e<0?-1:1}function ep(e,t,n){var r=e._x1-e._x0,i=t-e._x1,a=(e._y1-e._y0)/(r||i<0&&-0),o=(n-e._y1)/(i||r<0&&-0),s=(a*i+o*r)/(r+i);return(Ef(a)+Ef(o))*Math.min(Math.abs(a),Math.abs(o),.5*Math.abs(s))||0}function tp(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function np(e,t,n){var r=e._x0,i=e._y0,a=e._x1,o=e._y1,s=(a-r)/3;e._context.bezierCurveTo(r+s,i+s*t,a-s,o-s*n,a,o)}function rp(e){this._context=e}rp.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:np(this,this._t0,tp(this,this._t0))}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,e!==this._x1||t!==this._y1){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,np(this,tp(this,n=ep(this,e,t)),n);break;default:np(this,this._t0,n=ep(this,e,t))}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}},Object.create(rp.prototype).point=function(e,t){rp.prototype.point.call(this,t,e)};function ip(e,t){this._context=e,this._t=t}ip.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}}this._x=e,this._y=t}};function ap(e){return new ip(e,1)}function op(e,t){if((o=e.length)>1)for(var n=1,r,i,a=e[t[0]],o,s=a.length;n<o;++n)for(i=a,a=e[t[n]],r=0;r<s;++r)a[r][1]+=a[r][0]=isNaN(i[r][1])?i[r][0]:i[r][1]}function sp(e){for(var t=e.length,n=Array(t);--t>=0;)n[t]=t;return n}function cp(e,t){return e[t]}function lp(e){let t=[];return t.key=e,t}function up(){var e=k([]),t=sp,n=op,r=cp;function i(i){var a=Array.from(e.apply(this,arguments),lp),o,s=a.length,c=-1,l;for(let e of i)for(o=0,++c;o<s;++o)(a[o][c]=[0,+r(e,a[o].key,c,i)]).data=e;for(o=0,l=Cd(t(a));o<s;++o)a[l[o]].index=o;return n(a,l),a}return i.keys=function(t){return arguments.length?(e=typeof t==`function`?t:k(Array.from(t)),i):e},i.value=function(e){return arguments.length?(r=typeof e==`function`?e:k(+e),i):r},i.order=function(e){return arguments.length?(t=e==null?sp:typeof e==`function`?e:k(Array.from(e)),i):t},i.offset=function(e){return arguments.length?(n=e??op,i):n},i}var dp=1e-9;function fp(e){let t=e.trim().split(/\r?\n/),n=t.shift()?.split(`,`).map(e=>e.trim());if(!n||n.join()!==`branch,eligible_before,completed_before,eligible_after,completed_after`)throw Error(`Unexpected CSV header: ${n?.join()}`);let r=new Set;return t.map((e,t)=>{let n=e.split(`,`).map(e=>e.trim());if(n.length!==5)throw Error(`Row ${t+2}: expected 5 cells, got ${n.length}`);let[i,...a]=n;if(!i)throw Error(`Row ${t+2}: empty branch`);if(r.has(i))throw Error(`Row ${t+2}: duplicate branch ${i}`);r.add(i);let[o,s,c,l]=a.map(e=>{if(e===``)return null;let n=Number(e);if(!Number.isInteger(n)||n<0)throw Error(`Row ${t+2}: "${e}" is not a non-negative integer`);return n});return{branch:i,eligibleBefore:o,completedBefore:s,eligibleAfter:c,completedAfter:l}})}function pp(e,t){if(e===null||t===null)return{eligible:e,completed:t,rate:null,status:`missing`};if(t>e)throw Error(`completed (${t}) exceeds eligible (${e})`);return e===0?{eligible:e,completed:t,rate:null,status:`zero-denominator`}:{eligible:e,completed:t,rate:t/e,status:`ok`}}var mp=e=>Math.abs(e)<1e-9?0:Math.sign(e);function hp(e){let t=pp(e.eligibleBefore,e.completedBefore),n=pp(e.eligibleAfter,e.completedAfter),r=t.rate!==null&&n.rate!==null?(n.rate-t.rate)*100:null,i=t.completed!==null&&n.completed!==null?n.completed-t.completed:null,a=t.eligible!==null&&n.eligible!==null?n.eligible-t.eligible:null,o=r!==null&&i!==null&&mp(r)*mp(i)===-1;return{branch:e.branch,before:t,after:n,changePts:r,changeCompleted:i,changeEligible:a,reversal:o}}var gp=e=>e.map(hp);function _p(e,t){switch(t){case`final-rate`:return e.after.rate;case`pts-change`:return e.changePts;case`completions-change`:return e.changeCompleted;case`branch`:return null}}var vp=(e,t)=>e.branch<t.branch?-1:+(e.branch>t.branch);function yp(e,t){let n=t.direction===`desc`?-1:1;return[...e].sort((e,r)=>{if(t.key===`branch`)return n*vp(e,r);let i=_p(e,t.key),a=_p(r,t.key);return i===null&&a===null?vp(e,r):i===null?1:a===null?-1:Math.abs(i-a)<1e-9?vp(e,r):n*(i-a)})}function bp(e,t){let n=e.flatMap(e=>{let n=_p(e,t);return n===null?[]:[{branch:e.branch,v:n}]});if(n.length===0)return null;let r=Math.max(...n.map(e=>e.v));return{criterion:t,branches:n.filter(e=>Math.abs(e.v-r)<dp).map(e=>e.branch).sort(),value:r}}function xp(e){let t=(t,n)=>e.reduce((e,r)=>r[t].status===`ok`?e+r[t][n]:e,0),n=t(`before`,`eligible`),r=t(`before`,`completed`),i=t(`after`,`eligible`),a=t(`after`,`completed`);return{eligibleBefore:n,completedBefore:r,eligibleAfter:i,completedAfter:a,rateBefore:n>0?r/n:null,rateAfter:i>0?a/i:null}}function Sp(e,t){if(t.length===0)return e;let n=new Set(t);return e.filter(e=>n.has(e.branch))}var Cp=`−`,wp=e=>Math.abs(e-Math.round(e))<dp,Tp=e=>wp(e)?String(Math.round(e)):e.toFixed(1),Ep=(e,t)=>mp(e)>0?`+${t}`:mp(e)<0?`${Cp}${t}`:t;function A(e){return e===null?`—`:`${Tp(e*100)}%`}function j(e){return e===null?`—`:`${Ep(e,Tp(Math.abs(e)))} pts`}function M(e){return e===null?`—`:e.toLocaleString(`en-US`)}function em(e){return e===null?`—`:Ep(e,Math.abs(e).toLocaleString(`en-US`))}var tm=e=>j(Math.abs(e)).replace(/^\+/,``),nm=e=>M(Math.abs(e));function rm(e){return e.length<=1?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`}var im=e=>e.status===`zero-denominator`?`zero denominator`:`missing`;function am(e){let t=e.before.rate===null,n=e.after.rate===null;return!t&&!n?null:t&&n?`${e.branch} has no rate for either quarter (${im(e.before)} earlier, ${im(e.after)} later).`:t?`${e.branch} has no rate for the earlier quarter (${im(e.before)}).`:`${e.branch} has no rate for the later quarter (${im(e.after)}).`}function om(e){let t=[],n=e.filter(e=>e.reversal);for(let e of n){let n=e.changeCompleted>0,r=e.changePts,i=e.changeEligible,a=i===null||i===0?`eligible cases stayed at ${M(e.after.eligible)}`:`eligible cases ${i>0?`rose`:`fell`} from ${M(e.before.eligible)} to ${M(e.after.eligible)}`;t.push(`${e.branch} completed ${nm(e.changeCompleted)} ${n?`more`:`fewer`} cases (${M(e.before.completed)} → ${M(e.after.completed)}) but its rate ${r>0?`rose`:`fell`} ${tm(r)} (${A(e.before.rate)} → ${A(e.after.rate)}) because ${a}.`)}n.length===0&&t.push(`No branch moved in opposite directions on count and rate.`);for(let n of e){let e=am(n);e&&t.push(e)}return t.join(` `)}var sm={"pts-change":`pts change`,"final-rate":`final rate`,"completions-change":`completions change`,branch:`branch name`},cm={rate:`completion rate (completed ÷ eligible)`,count:`completed cases`,eligible:`eligible cases`},lm=e=>`sorted by ${sm[e.sort.key]}, ${e.sort.direction===`desc`?`highest`:`lowest`} first`,um=(e,t)=>t===`rate`?A(e.after.rate):M(t===`count`?e.after.completed:e.after.eligible);function dm(e,t,n){let r=yp(n.filter.branches.length?t.filter(e=>n.filter.branches.includes(e.branch)):t,n.sort),i=r.length,a=cm[n.unit],o=bp(r,`pts-change`),s=r.filter(e=>e.changePts!==null&&e.changePts<-1e-9),c=lm(n);switch(e){case`dumbbell`:return`Dumbbell chart of ${a} for ${i} branches, hollow circle earlier quarter and filled circle later quarter on a common 0–100% scale, ${c}. ${o&&o.value>1e-9?(()=>{let e=r.find(e=>e.branch===o.branches[0]);return`${rm(o.branches)} rose most (${j(o.value)}, ${A(e.before.rate)} → ${A(e.after.rate)})`})():`No branch rose`}${s.length?`; ${rm(s.map(e=>`${e.branch} fell (${j(e.changePts)})`))}`:``}.`;case`dot-plot`:{let e=bp(r,`final-rate`);return`Dot plot of the later-quarter ${a} for ${i} branches, ${c}. ${e?`${rm(e.branches)} finished highest at ${A(e.value)}.`:`No branch has a final rate.`} Values: ${r.map(e=>`${e.branch} ${um(e,n.unit)}`).join(`, `)}.`}case`diverging-bar`:{let e=n.unit===`count`?r.map(e=>`${e.branch} ${em(e.changeCompleted)}`).join(`, `):r.map(e=>`${e.branch} ${j(e.changePts)}`).join(`, `);return`Diverging bar chart of the signed change in ${n.unit===`count`?`completed cases`:`completion rate (pts)`} for ${i} branches, ${c}, bars right of zero rose and left of zero fell. ${e}.`}case`count-change-bar`:{let e=bp(r,`completions-change`),t=e&&r.find(t=>t.branch===e.branches[0]);return`Bar chart of additional completed cases for ${i} branches from zero, ${c}. ${e&&t?`${rm(e.branches)} added the most completions: ${em(e.value)} (${M(t.before.completed)} → ${M(t.after.completed)}).`:`No branch has a completions change.`}`}case`table`:return`Table of the original counts and derived ${a} for ${i} branches, ${c}. Columns show eligible and completed cases for each quarter, the rate for each quarter and the change.`}}var fm=e=>t=>`${e[t].completed} of ${e[t].eligible}`;function pm(e,t){let n=bp(t,e);if(!n)return`No branch has a defined value for ${e.replace(`-`,` `)}.`;let r=rm(n.branches),i=n.branches.length>1,a=n.branches.map(e=>t.find(t=>t.branch===e)),o=e=>i?`(${a.map(t=>`${t.branch} ${e(t)}`).join(`; `)})`:`(${e(a[0])})`;switch(e){case`final-rate`:return`${r} ${i?`tie for`:`has`} the highest final rate: ${A(n.value)} ${o(e=>fm(e)(`after`))}.`;case`pts-change`:return`${r} ${i?`tie for the most improvement`:`improved most`}: ${j(n.value)} ${o(e=>`${A(e.before.rate)} → ${A(e.after.rate)}`)}.`;case`completions-change`:return`${r} ${i?`tie for`:`added`} the most completions: ${em(n.value)} ${o(e=>`${M(e.before.completed)} → ${M(e.after.completed)}`)}.`}}var N={bg:`#ffffff`,ink:`#111111`,mute:`#767676`,textMute:`#595959`,grid:`#e6e6e6`,axisLine:`#bdbdbd`,gain:`#00836f`,loss:`#b5441f`,sans:`'Schibsted Grotesk', system-ui, sans-serif`,mono:`'IBM Plex Mono', ui-monospace, monospace`};function P(e,t={}){return e.attr(`font-family`,t.mono?N.mono:N.sans).attr(`font-size`,t.size??13).attr(`font-weight`,t.weight??400).attr(`fill`,t.fill??N.ink).attr(`text-anchor`,t.anchor??`start`),t.mono&&e.attr(`style`,`font-variant-numeric: tabular-nums`),e}var mm=0;function F(e,t,n){let r=D(e);e.dataset.vgMeta||(e.dataset.vgMeta=String(++mm));let i=e.dataset.vgMeta;r.selectAll(`:scope > title, :scope > desc`).remove(),r.insert(`title`,`:first-child`).attr(`id`,`vg-title-${i}`).text(t),r.insert(`desc`,`title + *`).attr(`id`,`vg-desc-${i}`).text(n),r.attr(`role`,`img`).attr(`aria-labelledby`,`vg-title-${i} vg-desc-${i}`)}function hm(e,t,n,r){let i=e.cloneNode(!0);i.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`);let a=i.getAttribute(`viewBox`)?.split(/[\s,]+/).map(Number),o=i.getAttribute(`width`)??String(a?.[2]??600),s=i.getAttribute(`height`)??String(a?.[3]??400);i.setAttribute(`width`,o),i.setAttribute(`height`,s),i.setAttribute(`viewBox`,i.getAttribute(`viewBox`)??`0 0 ${o} ${s}`),i.removeAttribute(`data-vg-meta`),i.querySelectorAll(`:scope > title, :scope > desc, :scope > rect.vg-bg`).forEach(e=>e.remove()),i.querySelectorAll(`[tabindex]`).forEach(e=>e.removeAttribute(`tabindex`));let c=i.ownerDocument,l=`http://www.w3.org/2000/svg`,u=c.createElementNS(l,`rect`);u.setAttribute(`class`,`vg-bg`),u.setAttribute(`width`,`100%`),u.setAttribute(`height`,`100%`),u.setAttribute(`fill`,N.bg);let d=c.createElementNS(l,`title`);d.setAttribute(`id`,`svg-title`),d.textContent=t;let f=c.createElementNS(l,`desc`);if(f.setAttribute(`id`,`svg-desc`),f.textContent=n,i.insertBefore(u,i.firstChild),i.insertBefore(f,i.firstChild),i.insertBefore(d,i.firstChild),i.setAttribute(`role`,`img`),i.setAttribute(`aria-labelledby`,`svg-title svg-desc`),i.querySelectorAll(`rect.ring`).forEach(e=>{e.setAttribute(`stroke`,`none`),e.setAttribute(`fill-opacity`,`0`)}),r!==void 0){let[e,n,a,d]=(i.getAttribute(`viewBox`)??`0 0 ${o} ${s}`).split(/[\s,]+/).map(Number),f=Math.max(20,Math.floor(a/8.5)),p=(e,t)=>e.split(` `).reduce((e,n)=>{let r=e[e.length-1];return r!==void 0&&(r+` `+n).length<=t?e[e.length-1]=r+` `+n:e.push(n),e},[]),m=p(t,f),h=r?p(r,Math.floor(a/6.2)):[],g=12+m.length*20+10,_=h.length?10+h.length*15:0,v=c.createElementNS(l,`g`);v.setAttribute(`transform`,`translate(0,${g})`),[...i.childNodes].filter(e=>!(e instanceof Element&&[`title`,`desc`].includes(e.tagName))&&e!==u).forEach(e=>v.appendChild(e)),i.appendChild(v);let y=(t,n,r,a,o,s)=>{let u=c.createElementNS(l,`text`);u.setAttribute(`x`,String(e)),u.setAttribute(`font-family`,N.sans),u.setAttribute(`font-size`,String(a)),u.setAttribute(`font-weight`,String(o)),u.setAttribute(`fill`,s),t.forEach((t,i)=>{let a=c.createElementNS(l,`tspan`);a.setAttribute(`x`,String(e)),a.setAttribute(`y`,String(n+i*r)),a.textContent=t,u.appendChild(a)}),i.appendChild(u)};y(m,n+26,20,16,700,N.ink),h.length&&y(h,n+g+d+18,15,11,400,N.textMute),i.setAttribute(`viewBox`,`${e} ${n} ${a} ${d+g+_}`),i.setAttribute(`height`,String(Number(s)+g+_))}return new XMLSerializer().serializeToString(i)}var gm=e=>e.status===`missing`?`not reported`:e.status===`zero-denominator`?`no eligible cases`:``,_m=e=>e.eligible!==null&&e.completed!==null?`${M(e.completed)} of ${M(e.eligible)} completed`:`counts not reported`;function vm(e){return e.status===`ok`?`${A(e.rate)} (${_m(e)})`:`rate undefined, ${gm(e)}`}var ym=e=>M(Math.abs(e)),bm=e=>j(Math.abs(e)).replace(/^\+/,``).replace(` pts`,``);function xm(e){let t=e.changePts===null?`rate change undefined`:e.changePts===0?`rate unchanged`:`rate ${e.changePts>0?`up`:`down`} ${bm(e.changePts)} percentage points`,n=e.changeCompleted===null?`completions change undefined`:e.changeCompleted===0?`completions unchanged`:`completions ${e.changeCompleted>0?`up`:`down`} ${ym(e.changeCompleted)}`;return`${e.branch}. Earlier: ${vm(e.before)}. Later: ${vm(e.after)}. ${t}; ${n}.${e.reversal?` Rate and completions moved in opposite directions.`:``}`}function Sm(e){let t=(e,t)=>`${e}: ${M(t.completed)} / ${M(t.eligible)} completed · ${A(t.rate)}${t.status===`ok`?``:` (${gm(t)})`}`,n=[t(`Earlier`,e.before),t(`Later`,e.after),`Change: ${j(e.changePts)} · ${em(e.changeCompleted)} completions`];return e.reversal&&n.push(`Rate and count moved in opposite directions.`),n}var Cm=new WeakMap;function wm(e){let t=Cm.get(e);if(t)return t;let n=e.parentElement;if(!n)return null;getComputedStyle(n).position===`static`&&(n.style.position=`relative`);let r=document.createElement(`div`);return r.setAttribute(`role`,`tooltip`),r.className=`vg-tooltip`,r.style.cssText=`position:absolute;display:none;pointer-events:none;z-index:10;max-width:280px;padding:8px 10px;background:${N.bg};color:${N.ink};border:1px solid ${N.ink};border-radius:4px;font:12px/1.45 ${N.mono};box-shadow:0 2px 8px rgba(0,0,0,.12)`,n.appendChild(r),Cm.set(e,r),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&(r.style.display=`none`)}),r}function Tm(e,t,n,r){let i=wm(e);if(!i)return;i.replaceChildren();let a=document.createElement(`div`);a.style.cssText=`font:600 13px ${N.sans};margin-bottom:2px`,a.textContent=t.branch,i.appendChild(a);for(let e of Sm(t)){let t=document.createElement(`div`);t.textContent=e,i.appendChild(t)}i.style.display=`block`;let o=i.parentElement.getBoundingClientRect(),s=n.getBoundingClientRect(),c=(r&&r.clientX?r.clientX-o.left:s.left-o.left+60)+12;c=Math.max(0,Math.min(c,o.width-i.offsetWidth-4)),i.style.left=`${c}px`,i.style.top=`${s.bottom-o.top+4}px`}function Em(e){let t=Cm.get(e);t&&(t.style.display=`none`)}function eh(e){return e.duration===void 0?typeof window<`u`&&window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches?0:450:e.duration}function I(e,t,n=``){return t===0?e:e.transition(n).duration(t).ease(eo)}function th(e,t,n,r){let i=r.width<520;return{svg:e,rows:yp(Sp(t,n.filter.branches),n.sort),state:n,width:r.width,dur:eh(r),hl:new Set(r.highlight??[]),compact:i,labelW:Math.min(i?116:170,Math.max(i?58:92,Math.ceil(Math.max(0,...t.map(e=>e.branch.length))*(i?6.8:7.8))+10)),rowH:i?44:40}}var nh=(e,t)=>e.hl.size===0||e.hl.has(t),rh=(e,t)=>nh(e,t)?N.ink:N.mute,ih=(e,t)=>nh(e,t)?N.ink:N.textMute,ah=(e,t)=>e.hl.size>0&&e.hl.has(t)?700:500;function oh(e,t){return t===`rate`?e.rate:t===`count`?e.completed:e.eligible}var sh=(e,t)=>t===`rate`?A(e):M(e),ch=(e,t)=>{let n=Math.floor((e.labelW-10)/(e.compact?6.8:7.8));return t.length>n?t.slice(0,Math.max(1,n-1))+`…`:t};function lh(e,t){let n=D(e),r=n.select(`:scope > g.${t}`);return r.empty()&&(r=n.append(`g`).attr(`class`,t)),r}function uh(e,t){D(e.svg).attr(`width`,e.width).attr(`height`,t).attr(`viewBox`,`0 0 ${e.width} ${t}`).attr(`xmlns`,`http://www.w3.org/2000/svg`).attr(`font-family`,N.sans).style(`overflow`,`visible`)}function dh(e,t,n){if(e===`rate`)return O().domain([0,1]).range(n);let r=yc(t.filter(e=>e!==null))??1;return O().domain([0,r||1]).range(n).nice(5)}function fh(e,t,n=6.4){let r=Math.max(8,Math.floor(t/n));return e.split(/\s+/).filter(Boolean).reduce((e,t)=>{let n=e[e.length-1];return n!==void 0&&(n+` `+t).length<=r?e[e.length-1]=n+` `+t:e.push(t),e},[])}function ph(e,t,n=6.4,r=13){let i=fh(e.node().textContent??``,t,n),a=e.attr(`x`);return e.text(null),i.forEach((t,n)=>e.append(`tspan`).attr(`x`,a).attr(`dy`,n===0?0:r).text(t)),i.length}function mh(e,t,n,r,i,a,o){let s=lh(e.svg,`axis`);I(s,e.dur,`pos`).attr(`transform`,`translate(0,${r})`),cl(t).tickValues(o??t.ticks(e.compact?4:5)).tickFormat(i).tickSize(-(r-n)).tickSizeOuter(0).tickPadding(10)(e.dur===0?s:s.transition().duration(e.dur).ease(eo)),s.select(`.domain`).attr(`stroke`,N.axisLine),s.selectAll(`.tick line`).attr(`stroke`,N.grid),P(s.selectAll(`.tick text`),{size:11,mono:!0,fill:N.textMute,anchor:`middle`});let c=lh(e.svg,`caption`).selectAll(`text`).data([a]).join(`text`);P(c,{size:11,fill:N.textMute}).text(e=>e),c.attr(`x`,t.range()[0]).attr(`y`,r+38);let l=ph(c,e.width-t.range()[0]-4);if(l>1){let t=Number(D(e.svg).attr(`height`))+(l-1)*13;D(e.svg).attr(`height`,t).attr(`viewBox`,`0 0 ${e.width} ${t}`)}}function hh(e,t,n){let r=lh(e.svg,`rows`).attr(`role`,`list`).attr(`aria-label`,`Branches`).selectAll(`g.row`).data(e.rows,e=>e.branch),i=(n,r)=>`translate(0,${t+r*e.rowH+e.rowH/2})`,a=r.exit();(e.dur===0?a:a.transition().duration(e.dur).attr(`opacity`,0)).remove();let o=r.enter().append(`g`).attr(`class`,`row`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`).attr(`transform`,i).attr(`opacity`,+(e.dur===0));o.append(`rect`).attr(`class`,`ring`).attr(`rx`,4).attr(`fill`,N.bg).attr(`fill-opacity`,0).attr(`pointer-events`,`all`).attr(`stroke`,`none`),o.call(n);let s=o.merge(r).order();return s.attr(`aria-label`,e=>xm(e)),s.select(`rect.ring`).attr(`x`,-4).attr(`y`,-e.rowH/2+1).attr(`width`,e.width+8).attr(`height`,e.rowH-2),I(s,e.dur,`pos`).attr(`transform`,i),e.dur>0&&s.transition(`fade`).duration(e.dur).attr(`opacity`,1),s.on(`mouseenter focus`,function(t,n){D(this).select(`rect.ring`).attr(`stroke`,t.type===`focus`?N.ink:`none`).attr(`stroke-width`,2),D(this).select(`rect.ring`).attr(`fill-opacity`,t.type===`mouseenter`?.04:0).attr(`fill`,N.ink),Tm(e.svg,n,this,t instanceof MouseEvent?t:void 0)}).on(`mouseleave blur`,function(){D(this).select(`rect.ring`).attr(`stroke`,`none`).attr(`fill-opacity`,0),Em(e.svg)}),s}function gh(e,t){t.append(`text`).attr(`class`,`name`).attr(`x`,0).attr(`y`,0).attr(`dy`,`0.35em`)}function _h(e,t){t.select(`text.name`).each(function(t){P(D(this),{size:e.compact?12:13,weight:ah(e,t.branch),fill:ih(e,t.branch)}),D(this).text(ch(e,t.branch))})}var vh=e=>e.compact?70:84;function yh(e,t,n,r){let i=th(e,t,n,r),a=n.unit,o=34+i.rows.length*i.rowH+6,s=dh(a,i.rows.flatMap(e=>[oh(e.before,a),oh(e.after,a)]),[i.labelW+10,i.width-vh(i)-12]);uh(i,o+48),F(e,`Dumbbell plot of ${a===`rate`?`completion rate`:a===`count`?`completed cases`:`eligible cases`} by branch, earlier and later`,`One row per branch (${i.rows.map(e=>e.branch).join(`, `)}). ${n.showEndpoints?`Hollow circle is the earlier period, filled circle the later period.`:`Endpoint symbols hidden; only connectors shown.`} Signed change at right.`),mh(i,s,34,o,a===`rate`?e=>`${Math.round(e*100)}%`:e=>M(e),r.axisLabel??(a===`rate`?`Completion rate (completed ÷ eligible)`:a===`count`?`Completed cases`:`Eligible cases`),a===`rate`?[0,.25,.5,.75,1]:void 0);let c=hh(i,34,e=>{gh(i,e),e.append(`line`).attr(`class`,`conn`).attr(`y1`,0).attr(`y2`,0).attr(`stroke-linecap`,`round`),e.append(`text`).attr(`class`,`chg`).attr(`dy`,`0.35em`)});_h(i,c);let l=e=>[oh(e.before,a),oh(e.after,a)];c.each(function(e){let[t,r]=l(e),a=t!==null&&r!==null,o=D(this).select(`line.conn`);o.attr(`display`,a?null:`none`).attr(`stroke`,rh(i,e.branch)).attr(`stroke-width`,n.showEndpoints?1.5:3),a?I(o,i.dur).attr(`x1`,s(t)).attr(`x2`,s(r)):o.attr(`x1`,0).attr(`x2`,0);let c=n.showEndpoints?[{k:`before`,v:t},{k:`after`,v:r}].flatMap(e=>e.v===null?[]:[{k:e.k,v:e.v}]):[],u=D(this).selectAll(`circle.end`).data(c,e=>e.k),d=u.exit();(i.dur===0?d:d.transition().duration(i.dur/2).attr(`opacity`,0)).remove();let f=u.enter().append(`circle`).attr(`class`,e=>`end ${e.k}`).attr(`r`,6).attr(`cy`,0).attr(`cx`,e=>s(e.v)).attr(`opacity`,+(i.dur===0)).merge(u);f.attr(`stroke`,rh(i,e.branch)).attr(`stroke-width`,2).attr(`fill`,t=>t.k===`after`?rh(i,e.branch):N.bg),I(f,i.dur).attr(`cx`,e=>s(e.v)).attr(`opacity`,1)}),c.select(`text.chg`).each(function(e){let t=D(this);P(t,{size:i.compact?11:12,weight:ah(i,e.branch),mono:!0,fill:ih(i,e.branch),anchor:`end`}),t.attr(`x`,i.width-2).text(n.showEndpoints?function(e,t){return t===`rate`?j(e.changePts):em(t===`count`?e.changeCompleted:e.changeEligible)}(e,a):``)});let u=i.rows.findIndex(e=>l(e)[0]!==null&&l(e)[1]!==null),d=n.showEndpoints&&n.showPeriodLabels&&u>=0?(()=>{let e=i.rows[u],[t,n]=l(e),r=34+u*i.rowH+i.rowH/2-14;return[{k:`earlier`,x:s(t)+(t<=n?-3:3),anchor:t<=n?`end`:`start`,y:r},{k:`later`,x:s(n)+(t<=n?3:-3),anchor:t<=n?`start`:`end`,y:r}]})():[],f=lh(e,`periods`).attr(`aria-hidden`,`true`).selectAll(`text`).data(d,e=>e.k),p=f.exit();(i.dur===0?p:p.transition().duration(i.dur/2).attr(`opacity`,0)).remove();let m=f.enter().append(`text`).attr(`opacity`,+(i.dur===0)).text(e=>e.k).merge(f);P(m,{size:11,weight:600,fill:N.textMute}),m.attr(`text-anchor`,e=>e.anchor).attr(`y`,e=>e.y),I(m,i.dur).attr(`x`,e=>e.x).attr(`opacity`,1)}function bh(e,t,n,r){let i=th(e,t,n,r),a=n.unit,o=12+i.rows.length*i.rowH+6,s=i.compact?52:64,c=dh(a,i.rows.map(e=>oh(e.after,a)),[i.labelW+10,i.width-s-12]);uh(i,o+48),F(e,`Dot plot of later ${a===`rate`?`completion rate`:a===`count`?`completed cases`:`eligible cases`} by branch`,`One filled dot per branch (${i.rows.map(e=>e.branch).join(`, `)}) at its later value, sorted.`),mh(i,c,12,o,a===`rate`?e=>`${Math.round(e*100)}%`:e=>M(e),a===`rate`?`Later completion rate (completed ÷ eligible)`:a===`count`?`Later completed cases`:`Later eligible cases`,a===`rate`?[0,.25,.5,.75,1]:void 0);let l=hh(i,12,e=>{gh(i,e),e.append(`line`).attr(`class`,`lead`).attr(`y1`,0).attr(`y2`,0).attr(`stroke-dasharray`,`1 3`).attr(`stroke-linecap`,`round`),e.append(`circle`).attr(`class`,`end after`).attr(`r`,6).attr(`cy`,0),e.append(`text`).attr(`class`,`val`).attr(`dy`,`0.35em`)});_h(i,l),l.each(function(e){let t=oh(e.after,a),n=D(this),r=rh(i,e.branch);n.select(`line.lead`).attr(`stroke`,r).attr(`stroke-width`,1).attr(`x1`,c(0)).attr(`display`,t===null?`none`:null),I(n.select(`line.lead`),i.dur).attr(`x2`,c(t===null?0:t)),n.select(`circle.end`).attr(`fill`,r).attr(`stroke`,r).attr(`display`,t===null?`none`:null),I(n.select(`circle.end`),i.dur).attr(`cx`,c(t===null?0:t));let o=n.select(`text.val`);P(o,{size:i.compact?11:12,weight:ah(i,e.branch),mono:!0,fill:ih(i,e.branch)}),o.text(sh(t,a)),I(o,i.dur).attr(`x`,c(t===null?0:t)+(t===null?8:12))})}function xh(e,t,n,r,i){let a=th(e,t,n,r),o=12+a.rows.length*a.rowH+6,s=a.compact?64:76,c=a.rows.map(i.value).filter(e=>e!==null),l=Math.min(0,...c),u=Math.max(0,...c),d=Math.max(Math.abs(l),Math.abs(u))||1,f=i.symmetric?[-d,d]:[l===u?0:l,u===0&&l===0?1:u],p=a.labelW+(l<0||i.symmetric?s:10),m=O().domain(f).range([p,a.width-s]).nice(4);uh(a,o+48),F(e,i.title,i.desc+` Branches: ${a.rows.map(e=>e.branch).join(`, `)}. Bars grow from a zero line; sign is also in each label.`),mh(a,m,12,o,i.tick,i.caption);let h=D(e).selectAll(`line.zero`).data([0]).join(`line`).attr(`class`,`zero`).attr(`stroke`,N.ink).attr(`stroke-width`,1).attr(`y1`,12).attr(`y2`,o);I(h,a.dur).attr(`x1`,m(0)).attr(`x2`,m(0)),e.appendChild(h.node());let g=hh(a,12,e=>{gh(a,e),e.append(`rect`).attr(`class`,`bar`).attr(`height`,14).attr(`y`,-7).attr(`rx`,1),e.append(`text`).attr(`class`,`val`).attr(`dy`,`0.35em`)});_h(a,g),g.each(function(e){let t=i.value(e),n=D(this),r=m(0),o=t===null?r:m(t),s=i.bySign?t===null||t===0?N.mute:t>0?N.gain:N.loss:rh(a,e.branch);n.select(`rect.bar`).attr(`fill`,s).attr(`opacity`,i.bySign&&!nh(a,e.branch)?.5:1),I(n.select(`rect.bar`),a.dur).attr(`x`,Math.min(r,o)).attr(`width`,Math.abs(o-r));let c=n.select(`text.val`),l=t!==null&&t<0;P(c,{size:a.compact?11:12,weight:ah(a,e.branch),mono:!0,fill:ih(a,e.branch),anchor:l?`end`:`start`}),c.text(i.label(t)),I(c,a.dur).attr(`x`,o+(l?-7:7))})}function Sh(e,t,n,r){let i=n.unit===`rate`;xh(e,t,n,r,{title:i?`Diverging bar chart of change in completion rate by branch`:`Diverging bar chart of change in completed cases by branch`,desc:i?`Change in percentage points, later minus earlier. Teal-green bars to the right are gains, red bars to the left are losses.`:`Change in completions, later minus earlier. Teal-green bars to the right are gains, red bars to the left are losses.`,caption:i?`Change in completion rate (percentage points)`:`Change in completed cases`,value:e=>i?e.changePts:e.changeCompleted,label:e=>i?j(e):em(e),tick:e=>e===0?`0`:i?j(e).replace(` pts`,``):em(e),symmetric:i,bySign:!0})}function Ch(e,t,n,r){xh(e,t,n,r,{title:`Bar chart of additional completions by branch`,desc:`Completed cases later minus earlier, one bar per branch from zero.`,caption:`Additional completed cases`,value:e=>e.changeCompleted,label:e=>em(e),tick:e=>M(e),symmetric:!1,bySign:!1})}var wh=e=>e.status===`missing`?`not reported`:e.status===`zero-denominator`?`zero eligible cases`:null,Th=e=>M(e),Eh=[{id:`branch`,label:`Branch`,sort:`branch`,text:e=>e.branch},{id:`eb`,label:`Eligible, earlier`,text:e=>Th(e.before.eligible)},{id:`cb`,label:`Completed, earlier`,text:e=>Th(e.before.completed)},{id:`rb`,label:`Rate, earlier`,text:e=>A(e.before.rate),undef:e=>wh(e.before)},{id:`ea`,label:`Eligible, later`,text:e=>Th(e.after.eligible)},{id:`ca`,label:`Completed, later`,text:e=>Th(e.after.completed)},{id:`ra`,label:`Rate, later`,sort:`final-rate`,text:e=>A(e.after.rate),undef:e=>wh(e.after)},{id:`pts`,label:`Change (pts)`,sort:`pts-change`,text:e=>j(e.changePts),undef:e=>e.changePts===null?`rate undefined`:null},{id:`cc`,label:`Change (completions)`,sort:`completions-change`,text:e=>em(e.changeCompleted)}],eg={branch:`branch name`,"final-rate":`later rate`,"pts-change":`change in percentage points`,"completions-change":`change in completions`};function tg(e,t,n){let r=yp(Sp(t,n.filter.branches),n.sort),i=D(e);e.style.overflowX=`auto`;let a=i.selectAll(`table.vg-table`).data([null]).join(`table`).attr(`class`,`vg-table`);a.style(`border-collapse`,`collapse`).style(`width`,`100%`).style(`font-family`,N.sans).style(`font-size`,`13px`).style(`color`,N.ink).style(`background`,N.bg),a.selectAll(`caption`).data([0]).join(`caption`).style(`text-align`,`left`).style(`font-weight`,`600`).style(`padding`,`0 0 8px`).text(`Completed cases and completion rate by branch, earlier and later period. Sorted by ${eg[n.sort.key]}, ${n.sort.direction===`desc`?`highest first`:n.sort.key===`branch`?`A to Z`:`lowest first`}.`),a.selectAll(`thead`).data([0]).join(`thead`).selectAll(`tr`).data([0]).join(`tr`).selectAll(`th`).data(Eh,e=>e.id).join(`th`).attr(`scope`,`col`).style(`text-align`,e=>e.id===`branch`?`left`:`right`).style(`padding`,`6px 8px`).style(`border-bottom`,`2px solid ${N.ink}`).style(`font-weight`,`600`).style(`vertical-align`,`bottom`).each(function(t){let r=D(this);if(!t.sort){r.attr(`aria-sort`,null).text(t.label);return}let i=n.sort.key===t.sort;r.attr(`aria-sort`,i?n.sort.direction===`asc`?`ascending`:`descending`:`none`),r.selectAll(`button`).data([t]).join(`button`).attr(`type`,`button`).style(`all`,`unset`).style(`cursor`,`pointer`).style(`font-weight`,`600`).style(`text-align`,t.id===`branch`?`left`:`right`).style(`text-decoration`,`underline`).style(`text-decoration-color`,N.axisLine).style(`text-underline-offset`,`3px`).text(`${t.label}${i?n.sort.direction===`asc`?` ▲`:` ▼`:``}`).on(`focus`,function(){this.style.outline=`2px solid ${N.ink}`,this.style.outlineOffset=`2px`}).on(`blur`,function(){this.style.outline=`none`}).on(`click`,function(){let r={key:t.sort,direction:i?n.sort.direction===`desc`?`asc`:`desc`:t.sort===`branch`?`asc`:`desc`};e.dispatchEvent(new CustomEvent(`sortchange`,{detail:r,bubbles:!0}))}).attr(`tabindex`,0)});let o=a.selectAll(`tbody`).data([0]).join(`tbody`).selectAll(`tr`).data(r,e=>e.branch).join(`tr`).order();o.style(`border-bottom`,`1px solid ${N.grid}`),o.selectAll(`td`).data(e=>Eh.map(t=>({c:t,d:e})),e=>e.c.id).join(`td`).style(`padding`,`6px 8px`).style(`white-space`,`nowrap`).style(`text-align`,e=>e.c.id===`branch`?`left`:`right`).style(`font-family`,e=>e.c.id===`branch`?N.sans:N.mono).style(`font-weight`,e=>e.c.id===`branch`?`600`:`400`).style(`font-variant-numeric`,`tabular-nums`).each(function(e){let t=e.c.undef?.(e.d)??null,n=D(this);n.text(e.c.text(e.d)),t?(n.attr(`title`,`undefined: ${t}`),n.append(`span`).text(` (undefined: ${t})`).style(`position`,`absolute`).style(`width`,`1px`).style(`height`,`1px`).style(`overflow`,`hidden`).style(`clip`,`rect(0 0 0 0)`).style(`white-space`,`nowrap`)):n.attr(`title`,null)})}var ng=`branch,eligible_before,completed_before,eligible_after,completed_after
Alder,100,90,100,95
Birch,40,20,40,32
Cedar,1000,700,1200,900
Dune,80,64,100,75
`,rg=[`branch`,`eligible_before`,`completed_before`,`eligible_after`,`completed_after`],ig=e=>e===null?``:String(e);function ag(e){let t=[...rg,`rate_before`,`rate_after`,`change_pts`,`change_completed`,`change_eligible`,`status_before`,`status_after`,`reversal`],n=e.map(e=>[e.branch,ig(e.before.eligible),ig(e.before.completed),ig(e.after.eligible),ig(e.after.completed),ig(e.before.rate),ig(e.after.rate),ig(e.changePts),ig(e.changeCompleted),ig(e.changeEligible),e.before.status,e.after.status,String(e.reversal)].join(`,`));return[t.join(`,`),...n].join(`
`)+`
`}var og={dumbbell:[`rate`,`count`,`eligible`],"dot-plot":[`rate`,`count`],"diverging-bar":[`rate`,`count`],"count-change-bar":[`count`],table:[`rate`,`count`,`eligible`]},sg={branches:[],unit:`rate`,sort:`default`},cg=new Set,lg=()=>sg;function ug(e){Object.assign(sg,e),cg.forEach(e=>e())}function dg(e){return cg.add(e),()=>cg.delete(e)}var fg={dumbbell:`pts-change`,"dot-plot":`final-rate`,"diverging-bar":`pts-change`,"count-change-bar":`completions-change`,table:`branch`};function L(e,t={},n){let r=og[e],i=r.includes(sg.unit)?sg.unit:r[0],a=sg.sort==="default"?n??fg[e]:sg.sort;return e!==`diverging-bar`&&e!==`dumbbell`||sg.sort!=="default"||n||(a=i===`count`?`completions-change`:`pts-change`),{dataset:`branches-quarterly`,question:`who-changed`,chart:e,unit:i,sort:{key:a,direction:a===`branch`?`asc`:`desc`},filter:{branches:sg.branches},showEndpoints:!0,showPeriodLabels:!0,...t}}var R=gp(fp(ng)),pg=R.map(e=>e.branch);function mg(e){let t=e.querySelector(`:scope > svg`);return t||(t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`),e.replaceChildren(t)),t}var hg=()=>{let e=lg().branches;return R.filter(t=>!e.length||e.includes(t.branch))},gg=e=>Math.min(e,560);function _g(e,t){let n=xp(t),r=e.querySelector(`table`);if(!r)return;let i=r.querySelectorAll(`thead tr:last-child th`).length,a=[`All branches (pooled)`,M(n.eligibleBefore),M(n.completedBefore),A(n.rateBefore),M(n.eligibleAfter),M(n.completedAfter),A(n.rateAfter),j(n.rateAfter!==null&&n.rateBefore!==null?(n.rateAfter-n.rateBefore)*100:null),em(n.completedAfter-n.completedBefore)],o=document.createElement(`tfoot`),s=document.createElement(`tr`);a.slice(0,i).forEach(e=>{let t=document.createElement(`td`);t.textContent=e,s.appendChild(t)}),o.appendChild(s),r.querySelector(`tfoot`)?.remove(),r.appendChild(o);let c=document.createElement(`p`);c.className=`alt-text`,c.textContent=`Pooled rate = Σ completed ÷ Σ eligible: ${M(n.completedAfter)} ÷ ${M(n.eligibleAfter)} = ${A(n.rateAfter)}. Averaging the four branch percentages would give ${A(t.reduce((e,t)=>e+(t.after.rate??0),0)/t.length)}, which weights Birch's 40 cases the same as Cedar's 1,200.`,e.querySelector(`p.alt-text`)?.remove(),e.appendChild(c)}function vg(){let e=document.createElement(`div`);e.className=`seg`,e.setAttribute(`role`,`group`),e.setAttribute(`aria-label`,`Unit`);let t=[`rate`,`count`].map(t=>{let n=document.createElement(`button`);return n.type=`button`,n.dataset.unit=t,n.textContent=t===`rate`?`Rates`:`Counts`,n.addEventListener(`click`,()=>ug({unit:t})),e.appendChild(n),n}),n=()=>t.forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.unit===lg().unit)));return dg(n),n(),e}var yg=()=>[{label:`Data (CSV, raw)`,filename:`branches-quarterly.csv`,mime:`text/csv`,content:()=>ng},{label:`Data + derived (CSV)`,filename:`branches-quarterly-derived.csv`,mime:`text/csv`,content:()=>ag(R)}],bg=0;function xg(){let e=++bg,t=document.createElement(`div`);t.className=`statebar`,t.setAttribute(`aria-label`,`Filters shared by every branch chart`);let n=document.createElement(`fieldset`);n.className=`chips`,n.innerHTML=`<legend>Branches</legend>`;let r=pg.map(e=>{let t=document.createElement(`label`);t.className=`chip`;let i=document.createElement(`input`);i.type=`checkbox`,i.value=e,i.checked=!0,i.addEventListener(`change`,()=>{let e=r.filter(e=>e.checked).map(e=>e.value);e.length===0?i.checked=!0:ug({branches:e.length===pg.length?[]:e})});let a=document.createElement(`span`);return a.textContent=e,t.append(i,a),n.appendChild(t),i}),i=document.createElement(`div`);i.className=`seg`,i.setAttribute(`role`,`group`),i.setAttribute(`aria-label`,`Unit for every branch chart`);let a=[`rate`,`count`].map(e=>{let t=document.createElement(`button`);return t.type=`button`,t.dataset.unit=e,t.textContent=e===`rate`?`Rates`:`Counts`,t.addEventListener(`click`,()=>ug({unit:e})),i.appendChild(t),t}),o=document.createElement(`div`);o.className=`statebar-sort`,o.innerHTML=`<label for="sort-key-${e}">Sort</label>
    <select id="sort-key-${e}">
      <option value="default">each chart’s default</option>
      <option value="pts-change">by change in rate</option>
      <option value="final-rate">by final rate</option>
      <option value="completions-change">by additional completions</option>
      <option value="branch">by name</option>
    </select>`;let s=o.querySelector(`select`);s.addEventListener(`change`,()=>ug({sort:s.value}));let c=document.createElement(`p`);c.className=`statebar-note`,c.setAttribute(`aria-live`,`polite`);let l=()=>{let e=lg();r.forEach(t=>t.checked=e.branches.length===0||e.branches.includes(t.value)),a.forEach(t=>t.setAttribute(`aria-pressed`,String(t.dataset.unit===e.unit))),s.value=e.sort,c.textContent=function(){let e=sg.sort===`final-rate`||sg.sort===`pts-change`;return sg.unit===`count`&&e?`Showing counts but sorting by a rate: rows follow a field the charts are not drawing.`:sg.unit===`rate`&&sg.sort===`completions-change`?`Showing rates but sorting by additional completions: rows follow a field the charts are not drawing.`:sg.branches.length===1?`Only one branch selected: rankings and winners compare nothing.`:``}()};return dg(l),l(),t.append(n,i,o,c),t}var Sg=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Ranked table of counts, rates and changes by branch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 960px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.85rem; }
  th, td { border: 1px solid #ccc; padding: 0.2rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Counts, rates and changes by branch</h1>
<p>Synthetic data. Every rate sits beside the counts it comes from, and the total row adds counts instead of averaging rates.</p>
<svg id="chart"></svg>
<p id="finding"></p>
<table id="data-table"></table>

<!-- To use other data, replace the contents of this block with a CSV in the same columns. An empty cell is missing, not zero. -->
<script type="text/csv" id="data">
branch,eligible_before,completed_before,eligible_after,completed_after
Alder,100,90,100,95
Birch,40,20,40,32
Cedar,1000,700,1200,900
Dune,80,64,100,75
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const EPS = 1e-9, MINUS = "−", DASH = "—";
const INK = "#111111", MUTE = "#767676", TEXT_MUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd", GAIN = "#00836f", LOSS = "#b5441f";
const SANS = "'Schibsted Grotesk', system-ui, sans-serif", MONO = "'IBM Plex Mono', ui-monospace, monospace";

const fixed = (x, dp = 1) => {
  const s = (Math.abs(x) < EPS ? 0 : x).toFixed(dp);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\\.$/, "") : s;
};

function setup(svg, w, h, title, desc) {
  svg.selectAll("*").remove();
  svg.attr("viewBox", \`0 0 \${w} \${h}\`).attr("width", w).attr("height", h).attr("role", "img")
    .attr("font-family", SANS).attr("font-size", 13);
  svg.append("title").text(title);
  svg.append("desc").text(desc);
  svg.append("rect").attr("width", w).attr("height", h).attr("fill", "#fff");
  return svg;
}
function label(parent, x, y, s, o = {}) {
  return parent.append("text").attr("x", x).attr("y", y).attr("font-size", o.size ?? 13).attr("fill", o.fill ?? INK)
    .attr("text-anchor", o.anchor ?? "start").attr("font-weight", o.weight ?? 400)
    .attr("font-family", o.mono ? MONO : SANS).attr("dominant-baseline", o.middle ? "middle" : null).text(s);
}
function hline(parent, x1, y1, x2, y2, stroke = GRID, width = 1, dash = null) {
  return parent.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2)
    .attr("stroke", stroke).attr("stroke-width", width).attr("stroke-dasharray", dash);
}
function rowGroup(parent, key, aria) {
  return parent.append("g").attr("class", "row").attr("data-branch", key).attr("tabindex", 0).attr("aria-label", aria);
}
function spread(ys, gap = 15) {
  const pos = [];
  let prev = null;
  d3.range(ys.length).sort((a, b) => ys[a] - ys[b]).forEach((i) => {
    pos[i] = prev === null ? ys[i] : Math.max(ys[i], prev + gap);
    prev = pos[i];
  });
  return pos;
}

const num = (s) => (s == null || s.trim() === "" ? null : +s);
function period(eligible, completed) {
  if (eligible === null || completed === null) return { eligible, completed, rate: null, why: "missing" };
  if (eligible === 0) return { eligible, completed, rate: null, why: "zero denominator" };
  return { eligible, completed, rate: completed / eligible, why: "ok" };
}
function toRows(text) {
  return d3.csvParse(text.trim()).map((r) => ({
    branch: r.branch.trim(),
    before: period(num(r.eligible_before), num(r.completed_before)),
    after: period(num(r.eligible_after), num(r.completed_after)),
  }));
}
const fmtRate = (r) => (r === null ? DASH : fixed(r * 100) + "%");
const fmtPts = (p) => (p === null ? DASH : Math.abs(p) < EPS ? "0 pts" : (p > 0 ? "+" : MINUS) + fixed(Math.abs(p)) + " pts");
const fmtCount = (n) => (n === null ? DASH : n.toLocaleString("en-US"));
const changePts = (d) => (d.before.rate === null || d.after.rate === null ? null : (d.after.rate - d.before.rate) * 100);
// Highest first on the unrounded value; undefined last; ties alphabetical.
function sortBy(rows, key) {
  return rows.slice().sort((a, b) => {
    const ka = key(a), kb = key(b);
    if (ka === null || kb === null) return (ka === null) - (kb === null) || d3.ascending(a.branch, b.branch);
    return Math.abs(ka - kb) < EPS ? d3.ascending(a.branch, b.branch) : kb - ka;
  });
}
function drawTable(table, rows) {
  const head = ["Branch", "Eligible (earlier)", "Completed (earlier)", "Rate (earlier)", "Eligible (later)", "Completed (later)", "Rate (later)"];
  table.selectAll("*").remove();
  table.append("caption").text("Original counts and derived rates (completed ÷ eligible)").style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(head).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td")
    .data((d) => [d.branch, fmtCount(d.before.eligible), fmtCount(d.before.completed), fmtRate(d.before.rate),
      fmtCount(d.after.eligible), fmtCount(d.after.completed), fmtRate(d.after.rate)])
    .join("td").text((v) => v);
}
function pooled(rows, which) {
  const ok = rows.map((d) => d[which]).filter((p) => p.rate !== null);
  const eligible = d3.sum(ok, (p) => p.eligible), completed = d3.sum(ok, (p) => p.completed);
  return { eligible, completed, rate: eligible ? completed / eligible : null };
}

function drawRankedTable(svg, input) {
  const rows = input.slice().sort((a, b) => d3.ascending(a.branch, b.branch));
  const cols = [["Branch", 20, "start"], ["Eligible", 190, "end"], ["Completed", 280, "end"], ["Rate", 350, "end"],
    ["Eligible", 440, "end"], ["Completed", 530, "end"], ["Rate", 600, "end"], ["Change, pts", 700, "end"], ["Change, completions", 840, "end"]];
  const width = 880, top = 62, rowH = 30;
  const pb = pooled(rows, "before"), pa = pooled(rows, "after");
  const y = top + rowH * rows.length;
  const rates = rows.map((d) => d.after.rate).filter((r) => r !== null);
  const mean = rates.length ? d3.mean(rates) * 100 : null;
  let finding = \`Pooled later rate \${fmtRate(pa.rate)} (\${fmtCount(pa.completed)} of \${fmtCount(pa.eligible)}) from summed counts\`;
  if (mean !== null) finding += \` (a plain average of the branch rates would give \${fixed(mean, 2)}%, which is not the pooled rate).\`;
  const s = setup(svg, width, y + 84, "Ranked table of eligible cases, completed cases, rates and changes by branch",
    \`Table with one row per branch and a pooled total row. Later quarter: \${fmtCount(pa.completed)} of \${fmtCount(pa.eligible)} completed, \${fmtRate(pa.rate)} pooled. Synthetic teaching data; every rate is completed divided by eligible.\`);
  label(s, 270, 22, "Earlier quarter", { size: 12, fill: TEXT_MUTE, anchor: "middle", weight: 600 });
  label(s, 555, 22, "Later quarter", { size: 12, fill: TEXT_MUTE, anchor: "middle", weight: 600 });
  label(s, 770, 22, "Signed change", { size: 12, fill: TEXT_MUTE, anchor: "middle", weight: 600 });
  hline(s, 110, 28, 360, 28, AXIS); hline(s, 450, 28, 610, 28, AXIS); hline(s, 640, 28, 850, 28, AXIS);
  cols.forEach(([h, x, a]) => label(s, x, top - 14, h, { size: 12, fill: TEXT_MUTE, anchor: a, weight: 600 }));
  hline(s, 10, top - 6, width - 10, top - 6, AXIS);
  const cells = (d) => {
    const dc = d.before.completed === null || d.after.completed === null ? null : d.after.completed - d.before.completed;
    return [d.branch, fmtCount(d.before.eligible), fmtCount(d.before.completed), fmtRate(d.before.rate),
      fmtCount(d.after.eligible), fmtCount(d.after.completed), fmtRate(d.after.rate), fmtPts(changePts(d)),
      dc === null ? DASH : (dc > 0 ? "+" : dc < 0 ? MINUS : "") + fmtCount(Math.abs(dc))];
  };
  rows.forEach((d, i) => {
    const g = rowGroup(s, d.branch, \`\${d.branch}. Earlier \${fmtCount(d.before.completed)} of \${fmtCount(d.before.eligible)} eligible, \${fmtRate(d.before.rate)}. \` +
      \`Later \${fmtCount(d.after.completed)} of \${fmtCount(d.after.eligible)} eligible, \${fmtRate(d.after.rate)}. Change \${fmtPts(changePts(d))}.\`);
    g.append("rect").attr("x", 10).attr("y", top + rowH * i).attr("width", width - 20).attr("height", rowH).attr("fill", i % 2 === 0 ? "#f6f6f6" : "#fff");
    cells(d).forEach((v, c) => label(g, cols[c][1], top + rowH * i + 20, v, { anchor: cols[c][2], mono: c > 0 }));
  });
  hline(s, 10, y, width - 10, y, INK, 1.5);
  const dpts = pb.rate === null || pa.rate === null ? null : (pa.rate - pb.rate) * 100;
  const tot = ["Pooled total", fmtCount(pb.eligible), fmtCount(pb.completed), fmtRate(pb.rate), fmtCount(pa.eligible), fmtCount(pa.completed), fmtRate(pa.rate), fmtPts(dpts), DASH];
  const gt = rowGroup(s, "Pooled total", \`Pooled total. Later \${fmtCount(pa.completed)} of \${fmtCount(pa.eligible)} eligible, \${fmtRate(pa.rate)}.\`);
  tot.forEach((v, c) => label(gt, cols[c][1], y + 22, v, { anchor: cols[c][2], weight: 700, mono: c > 0 }));
  label(s, 20, y + 52, "Pooled rate = summed completed ÷ summed eligible over branches with a defined rate in that period.", { size: 11, fill: TEXT_MUTE });
  label(s, 20, y + 68, "Branch rates are never averaged. A dash means no rate (missing or zero denominator).", { size: 11, fill: TEXT_MUTE });
  return finding;
}
const rows = toRows(document.getElementById("data").textContent);
document.getElementById("finding").textContent = drawRankedTable(d3.select("#chart"), rows);
drawTable(d3.select("#data-table"), rows);
<\/script>
</body>
</html>
`,Cg=`#!/usr/bin/env python3
"""Ranked table of counts, rates and changes by branch, with a pooled total row. Standard library only.

Usage: python3 ranked-table.py <input.csv> <output.svg>
Input columns: branch, eligible_before, completed_before, eligible_after, completed_after
(empty cell = missing; eligible 0 = zero denominator; both give an undefined rate, shown as a dash).
"""
import csv
import sys
from xml.sax.saxutils import escape

EPS = 1e-9
MINUS = "−"
DASH = "—"
INK, MUTE, TEXT_MUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"
GAIN, LOSS = "#00836f", "#b5441f"
SANS = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"


def fixed(x, dp=1):
    s = "%.*f" % (dp, abs(x) if abs(x) < EPS else x)
    return s.rstrip("0").rstrip(".") if "." in s else s


def esc(s):
    return escape(str(s), {'"': "&quot;"})


def text(x, y, s, size=13, fill=INK, anchor="start", weight=400, mono=False, baseline=None):
    extra = ' dominant-baseline="%s"' % baseline if baseline else ""
    return '<text x="%s" y="%s" font-size="%s" fill="%s" text-anchor="%s" font-weight="%s" font-family="%s"%s>%s</text>' % (
        fixed(x, 2), fixed(y, 2), size, fill, anchor, weight, esc(MONO if mono else SANS), extra, esc(s))


def svg_doc(width, height, title, desc, body):
    return ('<?xml version="1.0" encoding="UTF-8"?>\\n'
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" role="img" '
            'font-family="%s" font-size="13"><title>%s</title><desc>%s</desc>'
            '<rect width="%d" height="%d" fill="#ffffff"/>%s</svg>\\n'
            % (width, height, width, height, esc(SANS), esc(title), esc(desc), width, height, body))


def group(label, inner, **attrs):
    extra = "".join(' %s="%s"' % (k.replace("_", "-"), esc(v)) for k, v in attrs.items())
    return '<g class="row"%s tabindex="0" aria-label="%s">%s</g>' % (extra, esc(label), inner)


def line(x1, y1, x2, y2, stroke=GRID, width=1, dash=None):
    d = ' stroke-dasharray="%s"' % dash if dash else ""
    return '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>' % (
        fixed(x1, 2), fixed(y1, 2), fixed(x2, 2), fixed(y2, 2), stroke, width, d)


def run(draw):
    if len(sys.argv) < 3:
        sys.exit("usage: python3 %s <input.csv> <output.svg>" % sys.argv[0])
    svg, finding = draw(sys.argv[1], *sys.argv[3:])
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(svg)
    print(finding)


def num(cell):
    cell = (cell or "").strip()
    return None if cell == "" else int(cell)


def period(eligible, completed):
    if eligible is None or completed is None:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "missing"}
    if eligible == 0:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "zero denominator"}
    return {"eligible": eligible, "completed": completed, "rate": completed / eligible, "why": "ok"}


def read_rows(path):
    rows = []
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            rows.append({
                "branch": r["branch"].strip(),
                "before": period(num(r["eligible_before"]), num(r["completed_before"])),
                "after": period(num(r["eligible_after"]), num(r["completed_after"])),
            })
    return rows


def fmt_rate(rate):
    return DASH if rate is None else fixed(rate * 100) + "%"


def fmt_pts(p):
    if p is None:
        return DASH
    return "0 pts" if abs(p) < EPS else ("+" if p > 0 else MINUS) + fixed(abs(p)) + " pts"


def fmt_count(n):
    return DASH if n is None else "{:,}".format(n)


def change_pts(d):
    b, a = d["before"]["rate"], d["after"]["rate"]
    return None if b is None or a is None else (a - b) * 100


def sort_by(rows, key):
    """Highest first on the unrounded value; undefined last; ties alphabetical."""
    return sorted(rows, key=lambda d: (key(d) is None, 0 if key(d) is None else -round(key(d), 9), d["branch"]))


def pooled(rows, which):
    """Summed completed / summed eligible over branches whose rate is defined in this period."""
    ok = [d[which] for d in rows if d[which]["rate"] is not None]
    e, c = sum(p["eligible"] for p in ok), sum(p["completed"] for p in ok)
    return {"eligible": e, "completed": c, "rate": c / e if e else None}


def draw(path, *_):
    rows = sorted(read_rows(path), key=lambda d: d["branch"])
    cols = [("Branch", 20, "start"), ("Eligible", 190, "end"), ("Completed", 280, "end"), ("Rate", 350, "end"),
            ("Eligible", 440, "end"), ("Completed", 530, "end"), ("Rate", 600, "end"),
            ("Change, pts", 700, "end"), ("Change, completions", 840, "end")]
    width, top, row_h = 880, 62, 30
    pb, pa = pooled(rows, "before"), pooled(rows, "after")
    body = [text(190 + 80, 22, "Earlier quarter", 12, TEXT_MUTE, "middle", 600), text(530 + 25, 22, "Later quarter", 12, TEXT_MUTE, "middle", 600),
            text(770, 22, "Signed change", 12, TEXT_MUTE, "middle", 600),
            line(110, 28, 360, 28, AXIS), line(450, 28, 610, 28, AXIS), line(640, 28, 850, 28, AXIS)]
    for label, x, anchor in cols:
        body.append(text(x, top - 14, label, 12, TEXT_MUTE, anchor, 600))
    body.append(line(10, top - 6, width - 10, top - 6, AXIS))
    for i, d in enumerate(rows):
        y = top + row_h * i
        b, a = d["before"], d["after"]
        pts = change_pts(d)
        dc = None if b["completed"] is None or a["completed"] is None else a["completed"] - b["completed"]
        cells = [d["branch"], fmt_count(b["eligible"]), fmt_count(b["completed"]), fmt_rate(b["rate"]),
                 fmt_count(a["eligible"]), fmt_count(a["completed"]), fmt_rate(a["rate"]), fmt_pts(pts),
                 DASH if dc is None else ("+" if dc > 0 else MINUS if dc < 0 else "") + fmt_count(abs(dc))]
        inner = '<rect x="10" y="%d" width="%d" height="%d" fill="%s"/>' % (y, width - 20, row_h, "#f6f6f6" if i % 2 == 0 else "#ffffff")
        for (label, x, anchor), v in zip(cols, cells):
            inner += text(x, y + 20, v, 13, INK, anchor, 400, mono=(label != "Branch"))
        why = "; ".join("%s: no rate (%s)" % (n, p["why"]) for n, p in (("earlier", b), ("later", a)) if p["rate"] is None)
        body.append(group("%s. Earlier %s of %s eligible, %s. Later %s of %s eligible, %s. Change %s.%s" % (
            d["branch"], fmt_count(b["completed"]), fmt_count(b["eligible"]), fmt_rate(b["rate"]),
            fmt_count(a["completed"]), fmt_count(a["eligible"]), fmt_rate(a["rate"]), fmt_pts(pts), " " + why if why else ""),
            inner, data_branch=d["branch"]))
    y = top + row_h * len(rows)
    body.append(line(10, y, width - 10, y, INK, 1.5))
    dpts = None if pb["rate"] is None or pa["rate"] is None else (pa["rate"] - pb["rate"]) * 100
    tot = ["Pooled total", fmt_count(pb["eligible"]), fmt_count(pb["completed"]), fmt_rate(pb["rate"]),
           fmt_count(pa["eligible"]), fmt_count(pa["completed"]), fmt_rate(pa["rate"]), fmt_pts(dpts), DASH]
    inner = "".join(text(x, y + 22, v, 13, INK, anchor, 700, mono=(label != "Branch")) for (label, x, anchor), v in zip(cols, tot))
    body.append(group("Pooled total. Later %s of %s eligible, %s." % (fmt_count(pa["completed"]), fmt_count(pa["eligible"]), fmt_rate(pa["rate"])),
                      inner, data_branch="Pooled total"))
    rates = [d["after"]["rate"] for d in rows if d["after"]["rate"] is not None]
    mean = sum(rates) / len(rates) * 100 if rates else None
    body.append(text(20, y + 52, "Pooled rate = summed completed ÷ summed eligible over branches with a defined rate in that period.", 11, TEXT_MUTE))
    body.append(text(20, y + 68, "Branch rates are never averaged. A dash means no rate (missing or zero denominator).", 11, TEXT_MUTE))
    height = y + 84
    finding = "Pooled later rate %s (%s of %s) from summed counts" % (fmt_rate(pa["rate"]), fmt_count(pa["completed"]), fmt_count(pa["eligible"]))
    if mean is not None:
        finding += " (a plain average of the branch rates would give %s%%, which is not the pooled rate)." % fixed(mean, 2)
    title = "Ranked table of eligible cases, completed cases, rates and changes by branch"
    desc = ("Table with one row per branch and a pooled total row. Later quarter: %s of %s completed, %s pooled. "
            "Synthetic teaching data; every rate is completed divided by eligible." % (fmt_count(pa["completed"]), fmt_count(pa["eligible"]), fmt_rate(pa["rate"])))
    return svg_doc(width, height, title, desc, "".join(body)), finding


if __name__ == "__main__":
    run(draw)
`,wg='# Ranked table in Excel\n\nA table is not a chart, so there is no native chart here: this is an Excel Table with formulas, formatting and a pooled total row. Do not look for a chart type.\n\n1. Paste `branches-quarterly.csv` into a sheet (Data > From Text/CSV keeps numbers as numbers). Columns: A `branch`, B `eligible_before`, C `completed_before`, D `eligible_after`, E `completed_after`. Leave missing cells empty. Select the range and press Ctrl+T to make it an Excel Table.\n2. Rate columns. In F `rate_before`: `=IF(OR(B2="",C2="",B2=0),NA(),C2/B2)`. In G `rate_after`: `=IF(OR(D2="",E2="",D2=0),NA(),E2/D2)`. A zero denominator or an empty cell gives `#N/A`, which means "no rate", never 0.\n3. Change columns. H `change_pts`: `=IF(OR(ISNA(F2),ISNA(G2)),NA(),(G2-F2)*100)`. I `change_completed`: `=IF(OR(C2="",E2=""),NA(),E2-C2)`.\n4. Format F and G as `0.0%`, H as `+0.0;−0.0;0` followed by ` "pts"`, I as `+#,##0;−#,##0;0`. Put every number column in a right-aligned font with tabular figures (for example Consolas).\n5. Show `#N/A` as a dash: keep F:I as the numeric source and build the printed table from display cells such as `=IFERROR(F2,"—")` (format `0.0%`), so a missing rate reads as a dash and not as an error code.\n6. Pooled total row, one row below the data (row 6 here). Only branches with a defined rate in that period count:\n   - Eligible later: `=SUMPRODUCT(--ISNUMBER($G$2:$G$5),D2:D5)`; completed later: `=SUMPRODUCT(--ISNUMBER($G$2:$G$5),E2:E5)`.\n   - Eligible earlier and completed earlier: the same with `$F$2:$F$5` as the test and columns B and C.\n   - Pooled rate later: `=IF(D6=0,NA(),E6/D6)`; earlier: `=IF(B6=0,NA(),C6/B6)`.\n   - Never use `=AVERAGE(G2:G5)` for the total row: it averages percentages and ignores that Cedar has 1,200 eligible cases and Birch 40 (81.25% against the true 76.5%).\n7. Sort with Data > Sort on any column; put `#N/A` rows last and break ties by `branch` ascending (add it as a second sort level).\n8. Add a header row above the columns that groups "Earlier quarter" (B:C:F), "Later quarter" (D:E:G) and "Change" (H:I) with Merge & Center or Center Across Selection.\n9. Alt text and caption: right-click the table > Table > Alt Text, and add a note under it: "Synthetic data. Rates are completed ÷ eligible; the total row adds counts."\n\n## What Excel cannot do natively\n\n- It cannot keep the pooled row pinned when you sort, unless the total row is outside the Table range (as in step 6) or you use the Table\'s built-in Total Row with `SUBTOTAL`.\n- It does not mark a missing rate with a reason ("missing" or "zero denominator"); add a helper column `why`: `=IF(OR(B2="",C2=""),"missing",IF(B2=0,"zero denominator",""))`.\n',Tg=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Sorted dot plot: later completion rate by branch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 960px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.85rem; }
  th, td { border: 1px solid #ccc; padding: 0.2rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Later completion rate by branch</h1>
<p>Synthetic data. One unjoined dot per branch on a 0–100% scale; the order is a sort, not a sequence.</p>
<svg id="chart"></svg>
<p id="finding"></p>
<table id="data-table"></table>

<!-- To use other data, replace the contents of this block with a CSV in the same columns. An empty cell is missing, not zero. -->
<script type="text/csv" id="data">
branch,eligible_before,completed_before,eligible_after,completed_after
Alder,100,90,100,95
Birch,40,20,40,32
Cedar,1000,700,1200,900
Dune,80,64,100,75
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const EPS = 1e-9, MINUS = "−", DASH = "—";
const INK = "#111111", MUTE = "#767676", TEXT_MUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd", GAIN = "#00836f", LOSS = "#b5441f";
const SANS = "'Schibsted Grotesk', system-ui, sans-serif", MONO = "'IBM Plex Mono', ui-monospace, monospace";

const fixed = (x, dp = 1) => {
  const s = (Math.abs(x) < EPS ? 0 : x).toFixed(dp);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\\.$/, "") : s;
};

function setup(svg, w, h, title, desc) {
  svg.selectAll("*").remove();
  svg.attr("viewBox", \`0 0 \${w} \${h}\`).attr("width", w).attr("height", h).attr("role", "img")
    .attr("font-family", SANS).attr("font-size", 13);
  svg.append("title").text(title);
  svg.append("desc").text(desc);
  svg.append("rect").attr("width", w).attr("height", h).attr("fill", "#fff");
  return svg;
}
function label(parent, x, y, s, o = {}) {
  return parent.append("text").attr("x", x).attr("y", y).attr("font-size", o.size ?? 13).attr("fill", o.fill ?? INK)
    .attr("text-anchor", o.anchor ?? "start").attr("font-weight", o.weight ?? 400)
    .attr("font-family", o.mono ? MONO : SANS).attr("dominant-baseline", o.middle ? "middle" : null).text(s);
}
function hline(parent, x1, y1, x2, y2, stroke = GRID, width = 1, dash = null) {
  return parent.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2)
    .attr("stroke", stroke).attr("stroke-width", width).attr("stroke-dasharray", dash);
}
function rowGroup(parent, key, aria) {
  return parent.append("g").attr("class", "row").attr("data-branch", key).attr("tabindex", 0).attr("aria-label", aria);
}
function spread(ys, gap = 15) {
  const pos = [];
  let prev = null;
  d3.range(ys.length).sort((a, b) => ys[a] - ys[b]).forEach((i) => {
    pos[i] = prev === null ? ys[i] : Math.max(ys[i], prev + gap);
    prev = pos[i];
  });
  return pos;
}

const num = (s) => (s == null || s.trim() === "" ? null : +s);
function period(eligible, completed) {
  if (eligible === null || completed === null) return { eligible, completed, rate: null, why: "missing" };
  if (eligible === 0) return { eligible, completed, rate: null, why: "zero denominator" };
  return { eligible, completed, rate: completed / eligible, why: "ok" };
}
function toRows(text) {
  return d3.csvParse(text.trim()).map((r) => ({
    branch: r.branch.trim(),
    before: period(num(r.eligible_before), num(r.completed_before)),
    after: period(num(r.eligible_after), num(r.completed_after)),
  }));
}
const fmtRate = (r) => (r === null ? DASH : fixed(r * 100) + "%");
const fmtPts = (p) => (p === null ? DASH : Math.abs(p) < EPS ? "0 pts" : (p > 0 ? "+" : MINUS) + fixed(Math.abs(p)) + " pts");
const fmtCount = (n) => (n === null ? DASH : n.toLocaleString("en-US"));
const changePts = (d) => (d.before.rate === null || d.after.rate === null ? null : (d.after.rate - d.before.rate) * 100);
// Highest first on the unrounded value; undefined last; ties alphabetical.
function sortBy(rows, key) {
  return rows.slice().sort((a, b) => {
    const ka = key(a), kb = key(b);
    if (ka === null || kb === null) return (ka === null) - (kb === null) || d3.ascending(a.branch, b.branch);
    return Math.abs(ka - kb) < EPS ? d3.ascending(a.branch, b.branch) : kb - ka;
  });
}
function drawTable(table, rows) {
  const head = ["Branch", "Eligible (earlier)", "Completed (earlier)", "Rate (earlier)", "Eligible (later)", "Completed (later)", "Rate (later)"];
  table.selectAll("*").remove();
  table.append("caption").text("Original counts and derived rates (completed ÷ eligible)").style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(head).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td")
    .data((d) => [d.branch, fmtCount(d.before.eligible), fmtCount(d.before.completed), fmtRate(d.before.rate),
      fmtCount(d.after.eligible), fmtCount(d.after.completed), fmtRate(d.after.rate)])
    .join("td").text((v) => v);
}
function drawSortedDotPlot(svg, input) {
  const rows = sortBy(input, (d) => d.after.rate);
  const left = 110, plotW = 400, right = 110, top = 24, rowH = 36;
  const width = left + plotW + right, axisY = top + rowH * rows.length + 4;
  const x = d3.scaleLinear().domain([0, 1]).range([left, left + plotW]);
  const defined = rows.filter((d) => d.after.rate !== null);
  const lead = defined[0];
  let finding = "No branch has a defined later rate.";
  if (lead) {
    const lastRate = defined[defined.length - 1].after.rate;
    const ties = defined.slice(1).filter((d) => Math.abs(d.after.rate - lastRate) < EPS).map((d) => d.branch);
    finding = \`\${lead.branch} leads at \${fmtRate(lead.after.rate)} (\${fmtCount(lead.after.completed)} of \${fmtCount(lead.after.eligible)})\` +
      (ties.length > 1 ? \`; \${ties.join(" and ")} tie at \${fmtRate(lastRate)}.\` : ".");
  }
  const s = setup(svg, width, axisY + 48, "Later completion rate by branch, sorted dot plot",
    \`Sorted dot plot of later-quarter completion rate (completed ÷ eligible) by branch, one unjoined dot per branch, sorted highest first with ties alphabetical, on a 0-100% scale. \${finding} Synthetic teaching data.\`);
  [0, 25, 50, 75, 100].forEach((t) => {
    hline(s, x(t / 100), top - 8, x(t / 100), axisY);
    label(s, x(t / 100), axisY + 18, t + "%", { size: 12, fill: TEXT_MUTE, anchor: "middle", mono: true });
  });
  hline(s, left, top - 8, left, axisY, AXIS);
  hline(s, left, axisY, left + plotW, axisY, AXIS);
  label(s, left + plotW / 2, axisY + 38, "Later quarter: completed ÷ eligible, axis from 0%", { size: 12, fill: TEXT_MUTE, anchor: "middle" });
  rows.forEach((d, i) => {
    const cy = top + rowH * i + rowH / 2, a = d.after, isLead = d === lead;
    const g = rowGroup(s, d.branch, a.rate === null ? \`\${d.branch}: no rate (\${a.why})\`
      : \`\${d.branch}: \${fmtRate(a.rate)}, \${fmtCount(a.completed)} of \${fmtCount(a.eligible)} eligible cases\`);
    label(g, left - 12, cy, d.branch, { anchor: "end", weight: isLead ? 600 : 400, middle: true });
    if (a.rate === null) { label(g, left + 12, cy, \`no rate (\${a.why})\`, { size: 12, fill: TEXT_MUTE, middle: true }); return; }
    hline(g, left, cy, left + plotW, cy);
    g.append("circle").attr("cx", x(a.rate)).attr("cy", cy).attr("r", 6).attr("fill", isLead ? INK : MUTE);
    label(g, x(a.rate) + 14, cy, fmtRate(a.rate), { weight: isLead ? 600 : 400, mono: true, middle: true });
  });
  return finding;
}
const rows = toRows(document.getElementById("data").textContent);
document.getElementById("finding").textContent = drawSortedDotPlot(d3.select("#chart"), rows);
drawTable(d3.select("#data-table"), rows);
<\/script>
</body>
</html>
`,Eg=`#!/usr/bin/env python3
"""Sorted dot plot of the later quarter's completion rate by branch on a 0-100% scale. Standard library only.

Usage: python3 sorted-dot-plot.py <input.csv> <output.svg>
Input columns: branch, eligible_before, completed_before, eligible_after, completed_after
(empty cell = missing; eligible 0 = zero denominator; both give an undefined rate: no mark, a dash and the reason).
"""
import csv
import sys
from xml.sax.saxutils import escape

EPS = 1e-9
MINUS = "−"
DASH = "—"
INK, MUTE, TEXT_MUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"
GAIN, LOSS = "#00836f", "#b5441f"
SANS = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"


def fixed(x, dp=1):
    s = "%.*f" % (dp, abs(x) if abs(x) < EPS else x)
    return s.rstrip("0").rstrip(".") if "." in s else s


def esc(s):
    return escape(str(s), {'"': "&quot;"})


def text(x, y, s, size=13, fill=INK, anchor="start", weight=400, mono=False, baseline=None):
    extra = ' dominant-baseline="%s"' % baseline if baseline else ""
    return '<text x="%s" y="%s" font-size="%s" fill="%s" text-anchor="%s" font-weight="%s" font-family="%s"%s>%s</text>' % (
        fixed(x, 2), fixed(y, 2), size, fill, anchor, weight, esc(MONO if mono else SANS), extra, esc(s))


def svg_doc(width, height, title, desc, body):
    return ('<?xml version="1.0" encoding="UTF-8"?>\\n'
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" role="img" '
            'font-family="%s" font-size="13"><title>%s</title><desc>%s</desc>'
            '<rect width="%d" height="%d" fill="#ffffff"/>%s</svg>\\n'
            % (width, height, width, height, esc(SANS), esc(title), esc(desc), width, height, body))


def group(label, inner, **attrs):
    extra = "".join(' %s="%s"' % (k.replace("_", "-"), esc(v)) for k, v in attrs.items())
    return '<g class="row"%s tabindex="0" aria-label="%s">%s</g>' % (extra, esc(label), inner)


def line(x1, y1, x2, y2, stroke=GRID, width=1, dash=None):
    d = ' stroke-dasharray="%s"' % dash if dash else ""
    return '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>' % (
        fixed(x1, 2), fixed(y1, 2), fixed(x2, 2), fixed(y2, 2), stroke, width, d)


def run(draw):
    if len(sys.argv) < 3:
        sys.exit("usage: python3 %s <input.csv> <output.svg>" % sys.argv[0])
    svg, finding = draw(sys.argv[1], *sys.argv[3:])
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(svg)
    print(finding)


def num(cell):
    cell = (cell or "").strip()
    return None if cell == "" else int(cell)


def period(eligible, completed):
    if eligible is None or completed is None:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "missing"}
    if eligible == 0:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "zero denominator"}
    return {"eligible": eligible, "completed": completed, "rate": completed / eligible, "why": "ok"}


def read_rows(path):
    rows = []
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            rows.append({
                "branch": r["branch"].strip(),
                "before": period(num(r["eligible_before"]), num(r["completed_before"])),
                "after": period(num(r["eligible_after"]), num(r["completed_after"])),
            })
    return rows


def fmt_rate(rate):
    return DASH if rate is None else fixed(rate * 100) + "%"


def fmt_pts(p):
    if p is None:
        return DASH
    return "0 pts" if abs(p) < EPS else ("+" if p > 0 else MINUS) + fixed(abs(p)) + " pts"


def fmt_count(n):
    return DASH if n is None else "{:,}".format(n)


def change_pts(d):
    b, a = d["before"]["rate"], d["after"]["rate"]
    return None if b is None or a is None else (a - b) * 100


def sort_by(rows, key):
    """Highest first on the unrounded value; undefined last; ties alphabetical."""
    return sorted(rows, key=lambda d: (key(d) is None, 0 if key(d) is None else -round(key(d), 9), d["branch"]))


def draw(path, *_):
    rows = sort_by(read_rows(path), lambda d: d["after"]["rate"])
    left, plot_w, right, top, row_h = 110, 400, 110, 24, 36
    width = left + plot_w + right
    axis_y = top + row_h * len(rows) + 4
    height = axis_y + 48
    x = lambda r: left + r * plot_w
    body = []
    for t in (0, 25, 50, 75, 100):
        body.append(line(x(t / 100), top - 8, x(t / 100), axis_y, GRID))
        body.append(text(x(t / 100), axis_y + 18, "%d%%" % t, 12, TEXT_MUTE, "middle", mono=True))
    body.append(line(left, top - 8, left, axis_y, AXIS))
    body.append(line(left, axis_y, left + plot_w, axis_y, AXIS))
    body.append(text(left + plot_w / 2, axis_y + 38, "Later quarter: completed ÷ eligible, axis from 0%", 12, TEXT_MUTE, "middle"))
    defined = [d for d in rows if d["after"]["rate"] is not None]
    for i, d in enumerate(rows):
        cy = top + row_h * i + row_h / 2
        a = d["after"]
        lead = bool(defined) and d is defined[0]
        inner = text(left - 12, cy, d["branch"], 13, INK, "end", 600 if lead else 400, baseline="middle")
        if a["rate"] is None:
            inner += text(left + 12, cy, "no rate (%s)" % a["why"], 12, TEXT_MUTE, baseline="middle")
            lab = "%s: no rate (%s)" % (d["branch"], a["why"])
        else:
            inner += line(left, cy, left + plot_w, cy, GRID)
            inner += '<circle cx="%s" cy="%s" r="6" fill="%s"/>' % (fixed(x(a["rate"]), 2), fixed(cy, 2), INK if lead else MUTE)
            inner += text(x(a["rate"]) + 14, cy, fmt_rate(a["rate"]), 13, INK, "start", 600 if lead else 400, mono=True, baseline="middle")
            lab = "%s: %s, %s of %s eligible cases" % (d["branch"], fmt_rate(a["rate"]), fmt_count(a["completed"]), fmt_count(a["eligible"]))
        body.append(group(lab, inner, data_branch=d["branch"]))
    if defined:
        lead = defined[0]
        finding = "%s leads at %s (%s of %s)" % (lead["branch"], fmt_rate(lead["after"]["rate"]), fmt_count(lead["after"]["completed"]), fmt_count(lead["after"]["eligible"]))
        ties = [d["branch"] for d in defined[1:] if abs(d["after"]["rate"] - defined[-1]["after"]["rate"]) < EPS]
        finding += ("; %s tie at %s." % (" and ".join(ties), fmt_rate(defined[-1]["after"]["rate"]))) if len(ties) > 1 else "."
    else:
        finding = "No branch has a defined later rate."
    title = "Later completion rate by branch, sorted dot plot"
    desc = ("Sorted dot plot of later-quarter completion rate (completed ÷ eligible) by branch, one unjoined dot per branch, sorted highest first with ties alphabetical, on a 0-100% scale. " + finding +
            " Synthetic teaching data.")
    return svg_doc(width, height, title, desc, "".join(body)), finding


if __name__ == "__main__":
    run(draw)
`,e_='# Sorted dot plot in Excel (native chart)\n\nExcel has no dot plot type. Build it from a scatter chart with markers only: x is the rate, y is the row position. Do not join the markers with a line.\n\n1. Paste `branches-quarterly.csv` into a sheet. Columns: A `branch`, B `eligible_before`, C `completed_before`, D `eligible_after`, E `completed_after`. Leave missing cells empty.\n2. F `rate_after`: `=IF(OR(D2="",E2="",D2=0),NA(),E2/D2)`. A zero denominator or an empty cell gives `#N/A`, so Excel skips the point instead of plotting 0.\n3. Sort the table by `rate_after` descending (Data > Sort; `#N/A` rows go last), then by `branch` ascending for ties. Excel sorts on the unrounded value, so ties stay ties.\n4. G `row_pos`: `=ROWS($A$2:$A$5)-ROW()+ROW($A$2)` so the first row gets the highest number and plots at the top.\n5. H `label`: `=IF(ISNA(F2),"— (no rate)",TEXT(F2,"0%"))`.\n6. Select F2:F5 and G2:G5, Insert > Scatter (markers only). Series X values = `F2:F5`, Y values = `G2:G5`. Markers: circle, size 10, solid dark gray, no line (Format Data Series > Line > No line).\n7. Axes: horizontal minimum 0, maximum 1, major unit 0.25, number format `0%`, title "Later quarter: completed ÷ eligible". Vertical axis: minimum 0.5, maximum `branches + 0.5`, no labels, no line; keep horizontal gridlines off and add light vertical gridlines only.\n8. Branch names: Add Data Labels > Value From Cells > `A2:A5`, position Left, untick Y Value. Rates: add a second series with the same X and Y, no marker, and data labels from `H2:H5`, position Right.\n9. Add a chart title and alt text (right-click the chart > Edit Alt Text). Keep the counts visible: put the columns `eligible_after` and `completed_after` in a table next to the chart.\n\n## What Excel cannot do natively\n\n- It does not re-sort when the data changes; re-sort the table by hand.\n- A missing rate is a hidden point, not a labelled gap: the "— (no rate)" text comes from the helper column and needs a point to attach to. If it does not show, put it in a cell next to the chart.\n- The branch labels come from "Value From Cells" (Excel 2013 or later).\n';function t_(e,t){let n=document.createElement(`table`);n.className=`data-table`,n.innerHTML=`<caption>Rates only, counts removed</caption><thead><tr><th scope="col">Branch</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Change</th></tr></thead>`;let r=document.createElement(`tbody`);for(let e of yp(t,{key:`final-rate`,direction:`desc`})){let t=document.createElement(`tr`);for(let n of[e.branch,A(e.before.rate),A(e.after.rate),j(e.changePts)]){let e=document.createElement(`td`);e.textContent=n,t.appendChild(e)}r.appendChild(t)}let i=t.reduce((e,t)=>e+(t.after.rate??0),0)/t.length,a=document.createElement(`tfoot`);a.innerHTML=`<tr><td>Average</td><td></td><td>${A(i)}</td><td></td></tr>`,n.append(r,a),e.replaceChildren(n)}var n_=ng,r_=gp(fp(ng)),i_=`http://www.w3.org/2000/svg`;function a_(e){let t=e.querySelector(`:scope > svg.vg`);return t||((t=document.createElementNS(i_,`svg`)).setAttribute(`class`,`vg`),e.replaceChildren(t)),t}var o_=()=>({dataset:`branches-quarterly`,question:`who-leads`,chart:`dot-plot`,unit:`rate`,sort:{key:`final-rate`,direction:`desc`},filter:{branches:[]},showEndpoints:!0,showPeriodLabels:!0});function s_(e,t,n,r){let i=th(e,t,n,r),a=n.unit===`count`?`count`:`rate`,o=a===`rate`?r.baseline??0:0,s=12+i.rows.length*i.rowH+6,c=i.compact?54:66,l=i.rows.map(e=>oh(e.after,a)).filter(e=>e!==null),u=O().domain(a===`rate`?[o,1]:[0,yc(l)||1]).range([i.labelW+10,i.width-c-6]);a===`count`&&u.nice(5),uh(i,s+48);let d=o>0;F(e,a===`rate`?`Bar chart of later completion rate by branch`:`Bar chart of later completed cases by branch`,`One horizontal bar per branch (${i.rows.map(e=>e.branch).join(`, `)}), sorted. ${d?`The axis is cropped and starts at ${A(o)}.`:`Every bar starts at zero.`}`);let f=a===`rate`?d?[.7,.8,.9,1].filter(e=>e>=o-1e-9):[0,.25,.5,.75,1]:void 0;mh(i,u,12,s,a===`rate`?e=>`${Math.round(e*100)}%`:e=>M(e),r.axisLabel??(a===`rate`?`Later completion rate (completed ÷ eligible)`:`Later completed cases`),f);let p=hh(i,12,e=>{gh(i,e),e.append(`rect`).attr(`class`,`bar`).attr(`height`,16).attr(`y`,-8).attr(`rx`,1),e.append(`text`).attr(`class`,`val`).attr(`dy`,`0.35em`)});_h(i,p),p.each(function(e){let t=oh(e.after,a),n=D(this),r=u(o),s=t===null?r:u(t);n.select(`rect.bar`).attr(`fill`,rh(i,e.branch)).attr(`display`,t===null?`none`:null),I(n.select(`rect.bar`),i.dur).attr(`x`,r).attr(`width`,Math.max(0,s-r));let c=n.select(`text.val`);P(c,{size:i.compact?11:12,weight:ah(i,e.branch),mono:!0,fill:ih(i,e.branch)}),c.text(a===`rate`?A(t):M(t)),I(c,i.dur).attr(`x`,s+7)});let m=D(e).selectAll(`line.base`).data([0]).join(`line`).attr(`class`,`base`).attr(`stroke`,N.ink).attr(`stroke-width`,1).attr(`y1`,12).attr(`y2`,s);I(m,i.dur).attr(`x1`,u(o)).attr(`x2`,u(o)),e.appendChild(m.node())}function c_(e,t){let n=a_(e);bh(n,r_,o_(),{width:t.width,duration:0});let r=[...n.querySelectorAll(`g.row`)].flatMap(e=>{let t=/translate\(\s*[-\d.]+[ ,]\s*([-\d.]+)\)/.exec(e.getAttribute(`transform`)??``)?.[1],n=e.querySelector(`circle.end`)?.getAttribute(`cx`);return t===void 0||n==null?[]:[[Number(n),Number(t)]]});lh(n,`joined`).attr(`aria-hidden`,`true`).selectAll(`path`).data([r]).join(`path`).attr(`fill`,`none`).attr(`stroke`,N.ink).attr(`stroke-width`,1.75).attr(`stroke-linejoin`,`round`).attr(`d`,e=>tf()(e)),F(n,`Dot plot of later completion rate with a line joining the dots`,`Same dots as the sorted dot plot, with a line drawn from the top branch down to the bottom branch, as if the branches were points in time.`)}function l_(e,t,n){let r=yp(Sp(t,n.filter.branches),n.sort),i=xp(r),a=document.createElement(`table`);a.className=`data-table`;let o=document.createElement(`caption`);o.textContent=`Later quarter: completed cases, eligible cases and completion rate (completed ÷ eligible) by branch. The last row pools the branches shown by summing counts.`;let s=document.createElement(`thead`);s.innerHTML=`<tr><th scope="col">Branch</th><th scope="col">Completed</th><th scope="col">Eligible</th><th scope="col">Completion rate</th></tr>`;let c=document.createElement(`tbody`),l=(e,t)=>{let n=document.createElement(`tr`);for(let e of t){let t=document.createElement(`td`);t.textContent=e,n.appendChild(t)}e.appendChild(n)};for(let e of r)l(c,[e.branch,M(e.after.completed),M(e.after.eligible),A(e.after.rate)]);let u=document.createElement(`tfoot`);l(u,[`All shown (pooled)`,M(i.completedAfter),M(i.eligibleAfter),A(i.rateAfter)]),a.append(o,s,c,u),e.replaceChildren(a)}var u_=t({default:()=>f_}),d_=e=>e?0:void 0,f_={chapter:1,slug:`who-leads`,entries:[{slug:`ranked-table`,renderMain(e){e.classList.add(`table-scroll`),tg(e,R,L(`table`)),_g(e,hg()),e.dataset.sortBound||(e.dataset.sortBound=`1`,e.addEventListener(`sortchange`,e=>ug({sort:e.detail.key})))},renderFlawed(e){e.classList.add(`table-scroll`),t_(e,hg())},renderFixed(e){e.classList.add(`table-scroll`),tg(e,R,L(`table`)),_g(e,hg())},flawedCaption:`Percentages only, counts removed: a branch with 40 cases and one with 1,200 look equally solid, and averaging them looks harmless.`,fixedCaption:`Counts beside every rate, and a pooled total that divides summed completions by summed eligible cases.`,altText:()=>dm(`table`,hg(),L(`table`)),renderTable(e){e.classList.add(`table-scroll`),tg(e,R,L(`table`))},downloads:[...yg(),{label:`D3 example (HTML)`,filename:`ranked-table-d3.html`,mime:`text/html`,content:()=>Sg},{label:`Python example`,filename:`ranked-table.py`,mime:`text/x-python`,content:()=>Cg},{label:`Excel steps`,filename:`excel-steps.md`,mime:`text/markdown`,content:()=>wg}]},{slug:`sorted-dot-plot`,controls:()=>[vg()],renderMain(e,t){bh(mg(e),R,L(`dot-plot`),{width:t.width,duration:d_(t.static)})},renderFlawed(e,t){c_(e,{width:gg(t.width)})},renderFixed(e,t){bh(mg(e),R,L(`dot-plot`),{width:gg(t.width),duration:0})},flawedCaption:`A line drawn through ranked branches turns a ranking into a trend: steps of 15, 5 and 0 points that describe no change over time.`,fixedCaption:`Separate dots on a 0–100% scale: each branch is its own value, and the order is only a sort.`,altText:()=>dm(`dot-plot`,hg(),L(`dot-plot`)),renderTable(e){tg(e,R,L(`table`))},downloads:[...yg(),{label:`D3 example (HTML)`,filename:`sorted-dot-plot-d3.html`,mime:`text/html`,content:()=>Tg},{label:`Python example`,filename:`sorted-dot-plot.py`,mime:`text/x-python`,content:()=>Eg},{label:`Excel steps`,filename:`excel-steps.md`,mime:`text/markdown`,content:()=>e_}]}],stateBar:()=>xg()},p_=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Horizontal bar chart: later completion rate by branch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 960px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.85rem; }
  th, td { border: 1px solid #ccc; padding: 0.2rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Later completion rate by branch</h1>
<p>Synthetic data. Every bar starts at 0% on a fixed 0–100% axis, so bar length is the rate.</p>
<svg id="chart"></svg>
<p id="finding"></p>
<table id="data-table"></table>

<!-- To use other data, replace the contents of this block with a CSV in the same columns. An empty cell is missing, not zero. -->
<script type="text/csv" id="data">
branch,eligible_before,completed_before,eligible_after,completed_after
Alder,100,90,100,95
Birch,40,20,40,32
Cedar,1000,700,1200,900
Dune,80,64,100,75
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const EPS = 1e-9, MINUS = "−", DASH = "—";
const INK = "#111111", MUTE = "#767676", TEXT_MUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd", GAIN = "#00836f", LOSS = "#b5441f";
const SANS = "'Schibsted Grotesk', system-ui, sans-serif", MONO = "'IBM Plex Mono', ui-monospace, monospace";

const fixed = (x, dp = 1) => {
  const s = (Math.abs(x) < EPS ? 0 : x).toFixed(dp);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\\.$/, "") : s;
};

function setup(svg, w, h, title, desc) {
  svg.selectAll("*").remove();
  svg.attr("viewBox", \`0 0 \${w} \${h}\`).attr("width", w).attr("height", h).attr("role", "img")
    .attr("font-family", SANS).attr("font-size", 13);
  svg.append("title").text(title);
  svg.append("desc").text(desc);
  svg.append("rect").attr("width", w).attr("height", h).attr("fill", "#fff");
  return svg;
}
function label(parent, x, y, s, o = {}) {
  return parent.append("text").attr("x", x).attr("y", y).attr("font-size", o.size ?? 13).attr("fill", o.fill ?? INK)
    .attr("text-anchor", o.anchor ?? "start").attr("font-weight", o.weight ?? 400)
    .attr("font-family", o.mono ? MONO : SANS).attr("dominant-baseline", o.middle ? "middle" : null).text(s);
}
function hline(parent, x1, y1, x2, y2, stroke = GRID, width = 1, dash = null) {
  return parent.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2)
    .attr("stroke", stroke).attr("stroke-width", width).attr("stroke-dasharray", dash);
}
function rowGroup(parent, key, aria) {
  return parent.append("g").attr("class", "row").attr("data-branch", key).attr("tabindex", 0).attr("aria-label", aria);
}
function spread(ys, gap = 15) {
  const pos = [];
  let prev = null;
  d3.range(ys.length).sort((a, b) => ys[a] - ys[b]).forEach((i) => {
    pos[i] = prev === null ? ys[i] : Math.max(ys[i], prev + gap);
    prev = pos[i];
  });
  return pos;
}

const num = (s) => (s == null || s.trim() === "" ? null : +s);
function period(eligible, completed) {
  if (eligible === null || completed === null) return { eligible, completed, rate: null, why: "missing" };
  if (eligible === 0) return { eligible, completed, rate: null, why: "zero denominator" };
  return { eligible, completed, rate: completed / eligible, why: "ok" };
}
function toRows(text) {
  return d3.csvParse(text.trim()).map((r) => ({
    branch: r.branch.trim(),
    before: period(num(r.eligible_before), num(r.completed_before)),
    after: period(num(r.eligible_after), num(r.completed_after)),
  }));
}
const fmtRate = (r) => (r === null ? DASH : fixed(r * 100) + "%");
const fmtPts = (p) => (p === null ? DASH : Math.abs(p) < EPS ? "0 pts" : (p > 0 ? "+" : MINUS) + fixed(Math.abs(p)) + " pts");
const fmtCount = (n) => (n === null ? DASH : n.toLocaleString("en-US"));
const changePts = (d) => (d.before.rate === null || d.after.rate === null ? null : (d.after.rate - d.before.rate) * 100);
// Highest first on the unrounded value; undefined last; ties alphabetical.
function sortBy(rows, key) {
  return rows.slice().sort((a, b) => {
    const ka = key(a), kb = key(b);
    if (ka === null || kb === null) return (ka === null) - (kb === null) || d3.ascending(a.branch, b.branch);
    return Math.abs(ka - kb) < EPS ? d3.ascending(a.branch, b.branch) : kb - ka;
  });
}
function drawTable(table, rows) {
  const head = ["Branch", "Eligible (earlier)", "Completed (earlier)", "Rate (earlier)", "Eligible (later)", "Completed (later)", "Rate (later)"];
  table.selectAll("*").remove();
  table.append("caption").text("Original counts and derived rates (completed ÷ eligible)").style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(head).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td")
    .data((d) => [d.branch, fmtCount(d.before.eligible), fmtCount(d.before.completed), fmtRate(d.before.rate),
      fmtCount(d.after.eligible), fmtCount(d.after.completed), fmtRate(d.after.rate)])
    .join("td").text((v) => v);
}
function drawHorizontalBar(svg, input) {
  const rows = sortBy(input, (d) => d.after.rate);
  const left = 110, plotW = 400, right = 110, top = 24, rowH = 36;
  const width = left + plotW + right, axisY = top + rowH * rows.length + 4;
  const x = d3.scaleLinear().domain([0, 1]).range([left, left + plotW]);
  const defined = rows.filter((d) => d.after.rate !== null);
  const lead = defined[0];
  let finding = "No branch has a defined later rate.";
  if (lead) {
    const low = d3.least(defined, (d) => d.after.rate), lowAll = defined.filter((d) => Math.abs(d.after.rate - low.after.rate) < EPS)[0];
    finding = \`\${lead.branch} leads at \${fmtRate(lead.after.rate)}\` +
      (lowAll !== lead ? \`; measured from 0%, its bar is \${fixed(lead.after.rate / lowAll.after.rate, 2)} times as long as \${lowAll.branch}'s (\${fmtRate(lowAll.after.rate)}).\` : ".");
  }
  const s = setup(svg, width, axisY + 48, "Later completion rate by branch, bars from zero",
    \`Horizontal bar chart of later-quarter completion rate (completed ÷ eligible) by branch, every bar starting at 0%, sorted highest first with ties alphabetical, on a 0-100% scale. \${finding} Synthetic teaching data.\`);
  [0, 25, 50, 75, 100].forEach((t) => {
    hline(s, x(t / 100), top - 8, x(t / 100), axisY);
    label(s, x(t / 100), axisY + 18, t + "%", { size: 12, fill: TEXT_MUTE, anchor: "middle", mono: true });
  });
  hline(s, left, top - 8, left, axisY, AXIS);
  hline(s, left, axisY, left + plotW, axisY, AXIS);
  label(s, left + plotW / 2, axisY + 38, "Later quarter: completed ÷ eligible, axis from 0%", { size: 12, fill: TEXT_MUTE, anchor: "middle" });
  rows.forEach((d, i) => {
    const cy = top + rowH * i + rowH / 2, a = d.after, isLead = d === lead;
    const g = rowGroup(s, d.branch, a.rate === null ? \`\${d.branch}: no rate (\${a.why})\`
      : \`\${d.branch}: \${fmtRate(a.rate)}, \${fmtCount(a.completed)} of \${fmtCount(a.eligible)} eligible cases\`);
    label(g, left - 12, cy, d.branch, { anchor: "end", weight: isLead ? 600 : 400, middle: true });
    if (a.rate === null) { label(g, left + 12, cy, \`no rate (\${a.why})\`, { size: 12, fill: TEXT_MUTE, middle: true }); return; }
    g.append("rect").attr("x", left).attr("y", cy - 7).attr("width", x(a.rate) - left).attr("height", 14).attr("fill", isLead ? INK : MUTE);
    label(g, x(a.rate) + 8, cy, fmtRate(a.rate), { weight: isLead ? 600 : 400, mono: true, middle: true });
  });
  return finding;
}
const rows = toRows(document.getElementById("data").textContent);
document.getElementById("finding").textContent = drawHorizontalBar(d3.select("#chart"), rows);
drawTable(d3.select("#data-table"), rows);
<\/script>
</body>
</html>
`,m_=`#!/usr/bin/env python3
"""Horizontal bar chart of the later quarter's completion rate by branch on a 0-100% scale. Standard library only.

Usage: python3 horizontal-bar.py <input.csv> <output.svg>
Input columns: branch, eligible_before, completed_before, eligible_after, completed_after
(empty cell = missing; eligible 0 = zero denominator; both give an undefined rate: no mark, a dash and the reason).
"""
import csv
import sys
from xml.sax.saxutils import escape

EPS = 1e-9
MINUS = "−"
DASH = "—"
INK, MUTE, TEXT_MUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"
GAIN, LOSS = "#00836f", "#b5441f"
SANS = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"


def fixed(x, dp=1):
    s = "%.*f" % (dp, abs(x) if abs(x) < EPS else x)
    return s.rstrip("0").rstrip(".") if "." in s else s


def esc(s):
    return escape(str(s), {'"': "&quot;"})


def text(x, y, s, size=13, fill=INK, anchor="start", weight=400, mono=False, baseline=None):
    extra = ' dominant-baseline="%s"' % baseline if baseline else ""
    return '<text x="%s" y="%s" font-size="%s" fill="%s" text-anchor="%s" font-weight="%s" font-family="%s"%s>%s</text>' % (
        fixed(x, 2), fixed(y, 2), size, fill, anchor, weight, esc(MONO if mono else SANS), extra, esc(s))


def svg_doc(width, height, title, desc, body):
    return ('<?xml version="1.0" encoding="UTF-8"?>\\n'
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" role="img" '
            'font-family="%s" font-size="13"><title>%s</title><desc>%s</desc>'
            '<rect width="%d" height="%d" fill="#ffffff"/>%s</svg>\\n'
            % (width, height, width, height, esc(SANS), esc(title), esc(desc), width, height, body))


def group(label, inner, **attrs):
    extra = "".join(' %s="%s"' % (k.replace("_", "-"), esc(v)) for k, v in attrs.items())
    return '<g class="row"%s tabindex="0" aria-label="%s">%s</g>' % (extra, esc(label), inner)


def line(x1, y1, x2, y2, stroke=GRID, width=1, dash=None):
    d = ' stroke-dasharray="%s"' % dash if dash else ""
    return '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>' % (
        fixed(x1, 2), fixed(y1, 2), fixed(x2, 2), fixed(y2, 2), stroke, width, d)


def run(draw):
    if len(sys.argv) < 3:
        sys.exit("usage: python3 %s <input.csv> <output.svg>" % sys.argv[0])
    svg, finding = draw(sys.argv[1], *sys.argv[3:])
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(svg)
    print(finding)


def num(cell):
    cell = (cell or "").strip()
    return None if cell == "" else int(cell)


def period(eligible, completed):
    if eligible is None or completed is None:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "missing"}
    if eligible == 0:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "zero denominator"}
    return {"eligible": eligible, "completed": completed, "rate": completed / eligible, "why": "ok"}


def read_rows(path):
    rows = []
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            rows.append({
                "branch": r["branch"].strip(),
                "before": period(num(r["eligible_before"]), num(r["completed_before"])),
                "after": period(num(r["eligible_after"]), num(r["completed_after"])),
            })
    return rows


def fmt_rate(rate):
    return DASH if rate is None else fixed(rate * 100) + "%"


def fmt_pts(p):
    if p is None:
        return DASH
    return "0 pts" if abs(p) < EPS else ("+" if p > 0 else MINUS) + fixed(abs(p)) + " pts"


def fmt_count(n):
    return DASH if n is None else "{:,}".format(n)


def change_pts(d):
    b, a = d["before"]["rate"], d["after"]["rate"]
    return None if b is None or a is None else (a - b) * 100


def sort_by(rows, key):
    """Highest first on the unrounded value; undefined last; ties alphabetical."""
    return sorted(rows, key=lambda d: (key(d) is None, 0 if key(d) is None else -round(key(d), 9), d["branch"]))


def draw(path, *_):
    rows = sort_by(read_rows(path), lambda d: d["after"]["rate"])
    left, plot_w, right, top, row_h = 110, 400, 110, 24, 36
    width = left + plot_w + right
    axis_y = top + row_h * len(rows) + 4
    height = axis_y + 48
    x = lambda r: left + r * plot_w
    body = []
    for t in (0, 25, 50, 75, 100):
        body.append(line(x(t / 100), top - 8, x(t / 100), axis_y, GRID))
        body.append(text(x(t / 100), axis_y + 18, "%d%%" % t, 12, TEXT_MUTE, "middle", mono=True))
    body.append(line(left, top - 8, left, axis_y, AXIS))
    body.append(line(left, axis_y, left + plot_w, axis_y, AXIS))
    body.append(text(left + plot_w / 2, axis_y + 38, "Later quarter: completed ÷ eligible, axis from 0%", 12, TEXT_MUTE, "middle"))
    defined = [d for d in rows if d["after"]["rate"] is not None]
    for i, d in enumerate(rows):
        cy = top + row_h * i + row_h / 2
        a = d["after"]
        lead = bool(defined) and d is defined[0]
        inner = text(left - 12, cy, d["branch"], 13, INK, "end", 600 if lead else 400, baseline="middle")
        if a["rate"] is None:
            inner += text(left + 12, cy, "no rate (%s)" % a["why"], 12, TEXT_MUTE, baseline="middle")
            lab = "%s: no rate (%s)" % (d["branch"], a["why"])
        else:
            inner += '<rect x="%d" y="%s" width="%s" height="14" fill="%s"/>' % (left, fixed(cy - 7, 2), fixed(a["rate"] * plot_w, 2), INK if lead else MUTE)
            inner += text(x(a["rate"]) + 8, cy, fmt_rate(a["rate"]), 13, INK, "start", 600 if lead else 400, mono=True, baseline="middle")
            lab = "%s: %s, %s of %s eligible cases" % (d["branch"], fmt_rate(a["rate"]), fmt_count(a["completed"]), fmt_count(a["eligible"]))
        body.append(group(lab, inner, data_branch=d["branch"]))
    if defined:
        lead = defined[0]
        low = min(defined, key=lambda d: (round(d["after"]["rate"], 9), d["branch"]))
        finding = "%s leads at %s" % (lead["branch"], fmt_rate(lead["after"]["rate"]))
        if low is not lead and low["after"]["rate"]:
            finding += "; measured from 0%%, its bar is %s times as long as %s's (%s)." % (
                fixed(lead["after"]["rate"] / low["after"]["rate"], 2), low["branch"], fmt_rate(low["after"]["rate"]))
        else:
            finding += "."
    else:
        finding = "No branch has a defined later rate."
    title = "Later completion rate by branch, bars from zero"
    desc = ("Horizontal bar chart of later-quarter completion rate (completed ÷ eligible) by branch, every bar starting at 0%, sorted highest first with ties alphabetical, on a 0-100% scale. " + finding +
            " Synthetic teaching data.")
    return svg_doc(width, height, title, desc, "".join(body)), finding


if __name__ == "__main__":
    run(draw)
`,h_='# Horizontal bar chart in Excel (native chart)\n\nExcel has a native bar chart. The one thing to control is the axis: it must start at 0 and stay fixed at 100%.\n\n1. Paste `branches-quarterly.csv` into a sheet. Columns: A `branch`, B `eligible_before`, C `completed_before`, D `eligible_after`, E `completed_after`. Leave missing cells empty.\n2. F `rate_after`: `=IF(OR(D2="",E2="",D2=0),NA(),E2/D2)`. `NA()` makes Excel draw no bar for an empty cell or a zero denominator instead of a bar of length 0.\n3. Sort the table by `rate_after` descending (Data > Sort; `#N/A` rows last), then `branch` ascending for ties.\n4. Select A1:A5 and F1:F5 (branch and rate_after), Insert > Bar > Clustered Bar.\n5. The first row would sit at the bottom: Format the vertical (category) axis > tick "Categories in reverse order". The horizontal axis then moves to the top; set Horizontal axis crosses = "At maximum category" to keep it at the bottom.\n6. Horizontal (value) axis: Minimum 0, Maximum 1, Major unit 0.25, number format `0%`. Fixed values, not Auto. This is the whole point of the chart: if the minimum is anything but 0, the bars lie.\n7. Format the series: one colour (dark gray), Gap Width 150% for thin bars, no legend, no gridlines except light vertical ones.\n8. Bar-end labels: Add Data Labels > Outside End, number format `0%`. For a missing rate the label text must come from a helper column: G `label`: `=IF(ISNA(F2),"— (no rate)",TEXT(F2,"0%"))`, then Data Labels > Value From Cells > `G2:G5` and untick Value.\n9. Axis title: "Later quarter: completed ÷ eligible". Add a chart title and alt text (right-click > Edit Alt Text).\n10. Beside the chart add a table of `completed_after`, `eligible_after`, `rate_after`, and a pooled row: eligible `=SUMPRODUCT(--ISNUMBER(F2:F5),D2:D5)`, completed `=SUMPRODUCT(--ISNUMBER(F2:F5),E2:E5)`, rate `=IF(D6=0,NA(),E6/D6)`. Do not average the rates.\n\n## What Excel cannot do natively\n\n- It cannot re-sort the bars when the data changes; re-sort the table by hand.\n- It cannot label a missing bar with a dash on its own; the label comes from the helper column in step 8.\n- It will happily let you set the axis minimum to 70%, which makes Alder\'s bar five times as long as Cedar\'s. Check step 6 every time.\n',g_=`branch,eligible_before,completed_before,eligible_after,completed_after
University Hospitals Birmingham NHS Foundation Trust,32656,18831,34366,19714
Mid and South Essex NHS Foundation Trust,28759,20824,29676,18786
University Hospitals Sussex NHS Foundation Trust,21306,11685,25328,16012
Barts Health NHS Trust,23379,12011,25265,13597
Northern Care Alliance NHS Foundation Trust,24552,14332,25192,14807
Royal Free London NHS Foundation Trust,18315,10873,24636,14940
Manchester University NHS Foundation Trust,23565,12497,24296,13668
Frimley Health NHS Foundation Trust,21666,12873,21751,12098
`,__=`#!/usr/bin/env python3
"""Fetch NHS England A&E monthly CSVs (April 2024, April 2025) and write nhs_ae_type1_april.csv.
Standard library only. Run from anywhere: python3 fetch_and_clean.py"""
import csv, hashlib, os, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "raw")
OUT = os.path.join(HERE, "nhs_ae_type1_april.csv")
BASE = "https://www.england.nhs.uk/statistics/wp-content/uploads/sites/2/"
SOURCES = {  # name: (url, sha256)
    "before": (BASE + "2024/05/Monthly-AE-April-2024.csv",
               "542a02accdec74b09b1f304f124b96a3190df57332f06050654e1108a2f67ce0"),
    "after": (BASE + "2025/05/Monthly-AE-April-2025.csv",
              "3265454f3b1e2689aa7f3c6d394c1f2e97f202d500a394351409dc583b0bd16b"),
}
N_UNITS = 8  # the N trusts with most Type 1 attendances in the "after" month
HEADER = ["branch", "eligible_before", "completed_before", "eligible_after", "completed_after"]


def fetch(key):
    url, want = SOURCES[key]
    path = os.path.join(RAW, url.rsplit("/", 1)[1])
    if not os.path.exists(path):
        os.makedirs(RAW, exist_ok=True)
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (dataset-fetch)"})
        with urllib.request.urlopen(req, timeout=60) as r, open(path, "wb") as f:
            f.write(r.read())
    got = hashlib.sha256(open(path, "rb").read()).hexdigest()
    if got != want:
        sys.exit(f"SHA-256 mismatch for {path}\\n expected {want}\\n got      {got}\\nSource changed; refusing to continue.")
    return path


def tidy(n):
    return n.title().replace(" Nhs ", " NHS ").replace(" And ", " and ")


def load(path):
    d = {}
    with open(path, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            if r["Org Code"] == "TOTAL":
                continue
            att = int(r["A&E attendances Type 1"] or 0)
            over = int(r["Attendances over 4hrs Type 1"] or 0)
            d[r["Org Code"]] = (tidy(r["Org name"]), att, att - over)
    return d


def main():
    before, after = load(fetch("before")), load(fetch("after"))
    both = [k for k in after if k in before and before[k][1] > 0]
    top = sorted(both, key=lambda k: (-after[k][1], k))[:N_UNITS]
    with open(OUT, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\\n")
        w.writerow(HEADER)
        for k in top:
            w.writerow([after[k][0], before[k][1], before[k][2], after[k][1], after[k][2]])
    print("wrote", OUT)


if __name__ == "__main__":
    main()
`;function v_(e){return yp(e,{key:`final-rate`,direction:`desc`}).filter(e=>e.after.rate!==null)}function y_(e){let t=v_(e),n=[];for(let e of t){let r=n[n.length-1],i=r&&t.find(e=>e.branch===r[r.length-1]);r&&i&&Math.abs(i.after.rate-e.after.rate)<1e-9?r.push(e.branch):n.push([e.branch])}return n.filter(e=>e.length>1)}var b_=(e,t)=>t===`count`?e.after.completed:t===`eligible`?e.after.eligible:e.after.rate,x_=e=>e.length<=1?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`,S_=(e,t)=>t===`rate`?A(e):M(e);function C_(e,t){let n=t===`rate`?v_(e):[...e].sort((e,n)=>(b_(n,t)??-1)-(b_(e,t)??-1)||e.branch.localeCompare(n.branch)),r=t===`rate`?`later-quarter completion rate`:`later-quarter completed cases`,i=n.map(e=>`${e.branch} ${S_(b_(e,t),t)}`);return`A horizontal bar chart of ${r}, every bar starting at ${t===`rate`?`0% on a 0–100% scale`:`zero`}, lists ${x_(i)}.`}function w_(e){let t=v_(e);if(t.length===0)return`No branch has a defined later-quarter rate.`;let n=t[0],r=t.filter(e=>Math.abs(e.after.rate-n.after.rate)<dp).map(e=>e.branch),i=[`${x_(r)} ${r.length>1?`lead`:`leads`} at ${A(n.after.rate)}.`];for(let r of y_(e))r.includes(n.branch)||i.push(`${x_(r)} tie at ${A(t.find(e=>e.branch===r[0]).after.rate)} and are listed alphabetically.`);let a=xp(t);return i.push(`Together the branches shown completed ${M(a.completedAfter)} of ${M(a.eligibleAfter)} eligible cases (${A(a.rateAfter)}), a pooled total and not the average of the branch percentages.`),i.join(` `)}var T_=t({default:()=>u1}),E_=()=>L(`dot-plot`,{question:`who-leads`}),e1=()=>Sp(r_,lg().branches),t1=new WeakMap;function n1(e,t,n){let r=t1.get(e);if(r)r.opts=t;else{let r={opts:t};if(t1.set(e,r),!t.static){let t=!1,i=dg(()=>{e.isConnected?(t=!0,n(e,r.opts)):t&&i()})}}n(e,t)}function r1(e,t){s_(a_(e),r_,E_(),{width:t.width,duration:t.static?0:void 0})}var i1={slug:`horizontal-bar`,renderMain:(e,t)=>n1(e,t,r1),renderFlawed:(e,t)=>function(e,t){s_(a_(e),r_,o_(),{width:t.width,duration:0,baseline:.7})}(e,t),renderFixed:(e,t)=>function(e,t){s_(a_(e),r_,o_(),{width:t.width,duration:0})}(e,t),flawedCaption:`The same four rates on an axis that starts at 70%: Alder's bar is five times as long as Cedar's.`,fixedCaption:`Bars start at 0% on a 0–100% scale: Alder's bar is about a quarter longer than Cedar's, which is what 95% against 75% means.`,altText:()=>C_(yp(e1(),E_().sort),E_().unit),summary:()=>w_(e1()),renderTable:e=>l_(e,r_,E_()),downloads:[{label:`Data (CSV, raw)`,filename:`branches-quarterly.csv`,mime:`text/csv`,content:()=>n_},{label:`Chart (SVG)`,filename:`horizontal-bar.svg`,mime:`image/svg+xml`,content:function(){let e=document.createElement(`div`);return s_(a_(e),r_,E_(),{width:720,duration:0}),hm(a_(e),`Later completion rate by branch, bars from zero`,C_(e1(),E_().unit),`Synthetic teaching data (branches-quarterly.csv). Rate = completed ÷ eligible, later quarter.`)}},{label:`D3 example (HTML)`,filename:`horizontal-bar-d3.html`,mime:`text/html`,content:()=>p_},{label:`Python example`,filename:`horizontal-bar.py`,mime:`text/x-python`,content:()=>m_},{label:`Excel steps`,filename:`excel-steps.md`,mime:`text/markdown`,content:()=>h_}]},a1={"University Hospitals Birmingham NHS Foundation Trust":`UH Birmingham`,"Mid and South Essex NHS Foundation Trust":`Mid & S Essex`,"University Hospitals Sussex NHS Foundation Trust":`UH Sussex`,"Barts Health NHS Trust":`Barts Health`,"Northern Care Alliance NHS Foundation Trust":`Northern Care`,"Royal Free London NHS Foundation Trust":`Royal Free`,"Manchester University NHS Foundation Trust":`Manchester`,"Frimley Health NHS Foundation Trust":`Frimley`},o1=gp(fp(g_)),s1=o1.map(e=>({...e,branch:a1[e.branch]??e.branch})),c1=()=>({...E_(),question:`who-leads`,unit:`rate`,sort:{key:`final-rate`,direction:`desc`},filter:{branches:[]}}),l1=`Seen within 4 hours, April 2025 (Type 1 A&E)`,u1={chapter:1,slug:`who-leads`,entries:[i1],real:{title:`Does it happen with real numbers?`,lede:`How often eight large English hospital trusts saw Type 1 A&E patients within four hours in April 2025.`,renderMain:(e,t)=>s_(a_(e),s1,c1(),{width:t.width,duration:t.static?0:void 0,axisLabel:l1}),altText:()=>`A horizontal bar chart from 0 to 100% of the share of Type 1 A&E patients seen within four hours in April 2025, lists ${[...o1].sort((e,t)=>t.after.rate-e.after.rate).map(e=>`${a1[e.branch]} ${A(e.after.rate)}`).join(`, `)}.`,finding(){let e=[...o1].sort((e,t)=>t.after.rate-e.after.rate),t=e[0],n=e[1],r=e[e.length-1],i=t.after.rate/r.after.rate,a=(t.after.rate-.5)/(r.after.rate-.5);return`${t.branch.replace(` NHS Foundation Trust`,``)} was highest at ${A(t.after.rate)} (${M(t.after.completed)} of ${M(t.after.eligible)}), only a hair ahead of ${n.branch.replace(` NHS Foundation Trust`,``)} at ${A(n.after.rate)}. ${r.branch.replace(` NHS Trust`,``)} was lowest at ${A(r.after.rate)}. Drawn from zero, the top bar is ${i.toFixed(2)} times the bottom bar; on an axis that starts at 50% it would look ${a.toFixed(1)} times as long.`},source:{Dataset:`A&amp;E Attendances and Emergency Admissions, monthly provider-level CSV, NHS England`,Source:`<a href="https://www.england.nhs.uk/statistics/statistical-work-areas/ae-waiting-times-and-activity/">england.nhs.uk A&amp;E waiting times and activity</a>`,Retrieved:`18 December 2026`,Licence:`<a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a>. Contains public sector information licensed under the Open Government Licence v3.0. Source: NHS England, A&amp;E Attendances and Emergency Admissions, April 2024 and April 2025.`,Fields:`Eligible = Type 1 A&amp;E attendances. Completed = attendances seen within 4 hours (attendances minus attendances over 4 hours). Rate = completed ÷ eligible. Type 1 = major consultant-led 24-hour departments.`,Selection:`The 8 trusts with the most Type 1 attendances in April 2025. This chapter draws April 2025 only; the shared file also holds April 2024 for chapter 2.`,Cleaning:`<code>data/real/fetch_and_clean.py</code> downloads both files, checks their SHA-256 and rebuilds the CSV byte for byte.`,Caveat:`Type 1 counts depend on how each trust reports, and sites or reporting can change between years. Trusts differ in size and case mix, so a rank here is not a verdict on quality.`},downloads:[{label:`Data (CSV, cleaned)`,filename:`nhs_ae_type1_april.csv`,mime:`text/csv`,content:()=>g_},{label:`Cleaning script (Python)`,filename:`fetch_and_clean.py`,mime:`text/x-python`,content:()=>__}]}},d1=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Diverging change bar: change in completion rate</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 960px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.85rem; }
  th, td { border: 1px solid #ccc; padding: 0.2rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Change in completion rate, percentage points</h1>
<p>Synthetic data. Bars start at a zero line; change is later rate minus earlier rate in percentage points.</p>
<svg id="chart"></svg>
<p id="finding"></p>
<table id="data-table"></table>

<!-- To use other data, replace the contents of this block with a CSV in the same columns. An empty cell is missing, not zero. -->
<script type="text/csv" id="data">
branch,eligible_before,completed_before,eligible_after,completed_after
Alder,100,90,100,95
Birch,40,20,40,32
Cedar,1000,700,1200,900
Dune,80,64,100,75
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const EPS = 1e-9, MINUS = "−", DASH = "—";
const INK = "#111111", MUTE = "#767676", TEXT_MUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd", GAIN = "#00836f", LOSS = "#b5441f";
const SANS = "'Schibsted Grotesk', system-ui, sans-serif", MONO = "'IBM Plex Mono', ui-monospace, monospace";

const fixed = (x, dp = 1) => {
  const s = (Math.abs(x) < EPS ? 0 : x).toFixed(dp);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\\.$/, "") : s;
};

function setup(svg, w, h, title, desc) {
  svg.selectAll("*").remove();
  svg.attr("viewBox", \`0 0 \${w} \${h}\`).attr("width", w).attr("height", h).attr("role", "img")
    .attr("font-family", SANS).attr("font-size", 13);
  svg.append("title").text(title);
  svg.append("desc").text(desc);
  svg.append("rect").attr("width", w).attr("height", h).attr("fill", "#fff");
  return svg;
}
function label(parent, x, y, s, o = {}) {
  return parent.append("text").attr("x", x).attr("y", y).attr("font-size", o.size ?? 13).attr("fill", o.fill ?? INK)
    .attr("text-anchor", o.anchor ?? "start").attr("font-weight", o.weight ?? 400)
    .attr("font-family", o.mono ? MONO : SANS).attr("dominant-baseline", o.middle ? "middle" : null).text(s);
}
function hline(parent, x1, y1, x2, y2, stroke = GRID, width = 1, dash = null) {
  return parent.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2)
    .attr("stroke", stroke).attr("stroke-width", width).attr("stroke-dasharray", dash);
}
function rowGroup(parent, key, aria) {
  return parent.append("g").attr("class", "row").attr("data-branch", key).attr("tabindex", 0).attr("aria-label", aria);
}
function spread(ys, gap = 15) {
  const pos = [];
  let prev = null;
  d3.range(ys.length).sort((a, b) => ys[a] - ys[b]).forEach((i) => {
    pos[i] = prev === null ? ys[i] : Math.max(ys[i], prev + gap);
    prev = pos[i];
  });
  return pos;
}

const num = (s) => (s == null || s.trim() === "" ? null : +s);
function period(eligible, completed) {
  if (eligible === null || completed === null) return { eligible, completed, rate: null, why: "missing" };
  if (eligible === 0) return { eligible, completed, rate: null, why: "zero denominator" };
  return { eligible, completed, rate: completed / eligible, why: "ok" };
}
function toRows(text) {
  return d3.csvParse(text.trim()).map((r) => ({
    branch: r.branch.trim(),
    before: period(num(r.eligible_before), num(r.completed_before)),
    after: period(num(r.eligible_after), num(r.completed_after)),
  }));
}
const fmtRate = (r) => (r === null ? DASH : fixed(r * 100) + "%");
const fmtPts = (p) => (p === null ? DASH : Math.abs(p) < EPS ? "0 pts" : (p > 0 ? "+" : MINUS) + fixed(Math.abs(p)) + " pts");
const fmtCount = (n) => (n === null ? DASH : n.toLocaleString("en-US"));
const changePts = (d) => (d.before.rate === null || d.after.rate === null ? null : (d.after.rate - d.before.rate) * 100);
// Highest first on the unrounded value; undefined last; ties alphabetical.
function sortBy(rows, key) {
  return rows.slice().sort((a, b) => {
    const ka = key(a), kb = key(b);
    if (ka === null || kb === null) return (ka === null) - (kb === null) || d3.ascending(a.branch, b.branch);
    return Math.abs(ka - kb) < EPS ? d3.ascending(a.branch, b.branch) : kb - ka;
  });
}
function drawTable(table, rows) {
  const head = ["Branch", "Eligible (earlier)", "Completed (earlier)", "Rate (earlier)", "Eligible (later)", "Completed (later)", "Rate (later)"];
  table.selectAll("*").remove();
  table.append("caption").text("Original counts and derived rates (completed ÷ eligible)").style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(head).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td")
    .data((d) => [d.branch, fmtCount(d.before.eligible), fmtCount(d.before.completed), fmtRate(d.before.rate),
      fmtCount(d.after.eligible), fmtCount(d.after.completed), fmtRate(d.after.rate)])
    .join("td").text((v) => v);
}
function drawDivergingChangeBar(svg, input) {
  const rows = sortBy(input, changePts);
  const vals = rows.map(changePts).filter((p) => p !== null).map((p) => +Math.abs(p).toFixed(9));
  const m = Math.max(10, Math.ceil(d3.max(vals) / 10) * 10 || 10);
  const labW = 100, plotW = 440, top = 40, rowH = 38;
  const x0 = labW + 40 + plotW / 2, axisY = top + rowH * rows.length + 4;
  const x = d3.scaleLinear().domain([-m, m]).range([x0 - plotW / 2, x0 + plotW / 2]);
  const defined = rows.filter((d) => changePts(d) !== null);
  let finding = "No branch has a rate in both quarters, so no change is drawn.";
  if (defined.length) {
    const t = defined[0], down = defined.filter((d) => changePts(d) < -EPS).map((d) => d.branch);
    finding = \`\${t.branch} changed most, \${fmtPts(changePts(t))} (\${fmtRate(t.before.rate)} → \${fmtRate(t.after.rate)})\` +
      (down.length ? \`; \${down.join(" and ")} fell below zero.\` : "; no branch fell.");
  }
  const s = setup(svg, labW + 40 + plotW + 290, axisY + 48, "Change in completion rate by branch, percentage points",
    \`Diverging bars from a zero line, sorted by change in percentage points, highest first, ties alphabetical. \${finding} Synthetic teaching data.\`);
  label(s, x0 + 340, top - 16, "Earlier → later rate", { size: 12, fill: TEXT_MUTE, weight: 600 });
  [-m, -m / 2, 0, m / 2, m].forEach((t) => {
    hline(s, x(t), top - 8, x(t), axisY, t === 0 ? INK : GRID, t === 0 ? 1.5 : 1);
    label(s, x(t), axisY + 18, (t > 0 ? "+" : t < 0 ? MINUS : "") + fixed(Math.abs(t)), { size: 12, fill: TEXT_MUTE, anchor: "middle", mono: true });
  });
  label(s, x0, axisY + 38, "Change in completion rate, percentage points (later minus earlier)", { size: 12, fill: TEXT_MUTE, anchor: "middle" });
  rows.forEach((d, i) => {
    const cy = top + rowH * i + rowH / 2, pts = changePts(d);
    const g = rowGroup(s, d.branch, pts === null ? \`\${d.branch}: no change, rate undefined (\${d.before.rate === null ? d.before.why : d.after.why})\`
      : \`\${d.branch}: \${fmtPts(pts)}, from \${fmtRate(d.before.rate)} to \${fmtRate(d.after.rate)}\`);
    label(g, labW, cy, d.branch, { anchor: "end", middle: true });
    if (pts === null) { label(g, x0 + 8, cy, \`\${DASH} no change (\${d.before.rate === null ? d.before.why : d.after.why})\`, { size: 12, fill: TEXT_MUTE, middle: true }); return; }
    const col = pts > EPS ? GAIN : pts < -EPS ? LOSS : MUTE;
    g.append("rect").attr("x", Math.min(x(0), x(pts))).attr("y", cy - 7).attr("width", Math.abs(x(pts) - x(0))).attr("height", 14).attr("fill", col);
    label(g, x(pts) + (pts < -EPS ? -8 : 8), cy, fmtPts(pts), { anchor: pts < -EPS ? "end" : "start", weight: 600, mono: true, middle: true });
    label(g, x0 + 340, cy, \`\${fmtRate(d.before.rate)} → \${fmtRate(d.after.rate)}\`, { size: 12, fill: TEXT_MUTE, mono: true, middle: true });
  });
  return finding;
}
const rows = toRows(document.getElementById("data").textContent);
document.getElementById("finding").textContent = drawDivergingChangeBar(d3.select("#chart"), rows);
drawTable(d3.select("#data-table"), rows);
<\/script>
</body>
</html>
`,f1=`#!/usr/bin/env python3
"""Diverging bar chart of signed change in completion rate (percentage points) by branch. Standard library only.

Usage: python3 diverging-change-bar.py <input.csv> <output.svg>
Input columns: branch, eligible_before, completed_before, eligible_after, completed_after
(empty cell = missing; eligible 0 = zero denominator; both give an undefined rate: no bar, a dash and the reason).
Change is (later rate - earlier rate) x 100, never a relative percentage.
"""
import csv
import sys
from xml.sax.saxutils import escape

EPS = 1e-9
MINUS = "−"
DASH = "—"
INK, MUTE, TEXT_MUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"
GAIN, LOSS = "#00836f", "#b5441f"
SANS = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"


def fixed(x, dp=1):
    s = "%.*f" % (dp, abs(x) if abs(x) < EPS else x)
    return s.rstrip("0").rstrip(".") if "." in s else s


def esc(s):
    return escape(str(s), {'"': "&quot;"})


def text(x, y, s, size=13, fill=INK, anchor="start", weight=400, mono=False, baseline=None):
    extra = ' dominant-baseline="%s"' % baseline if baseline else ""
    return '<text x="%s" y="%s" font-size="%s" fill="%s" text-anchor="%s" font-weight="%s" font-family="%s"%s>%s</text>' % (
        fixed(x, 2), fixed(y, 2), size, fill, anchor, weight, esc(MONO if mono else SANS), extra, esc(s))


def svg_doc(width, height, title, desc, body):
    return ('<?xml version="1.0" encoding="UTF-8"?>\\n'
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" role="img" '
            'font-family="%s" font-size="13"><title>%s</title><desc>%s</desc>'
            '<rect width="%d" height="%d" fill="#ffffff"/>%s</svg>\\n'
            % (width, height, width, height, esc(SANS), esc(title), esc(desc), width, height, body))


def group(label, inner, **attrs):
    extra = "".join(' %s="%s"' % (k.replace("_", "-"), esc(v)) for k, v in attrs.items())
    return '<g class="row"%s tabindex="0" aria-label="%s">%s</g>' % (extra, esc(label), inner)


def line(x1, y1, x2, y2, stroke=GRID, width=1, dash=None):
    d = ' stroke-dasharray="%s"' % dash if dash else ""
    return '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>' % (
        fixed(x1, 2), fixed(y1, 2), fixed(x2, 2), fixed(y2, 2), stroke, width, d)


def run(draw):
    if len(sys.argv) < 3:
        sys.exit("usage: python3 %s <input.csv> <output.svg>" % sys.argv[0])
    svg, finding = draw(sys.argv[1], *sys.argv[3:])
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(svg)
    print(finding)


def num(cell):
    cell = (cell or "").strip()
    return None if cell == "" else int(cell)


def period(eligible, completed):
    if eligible is None or completed is None:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "missing"}
    if eligible == 0:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "zero denominator"}
    return {"eligible": eligible, "completed": completed, "rate": completed / eligible, "why": "ok"}


def read_rows(path):
    rows = []
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            rows.append({
                "branch": r["branch"].strip(),
                "before": period(num(r["eligible_before"]), num(r["completed_before"])),
                "after": period(num(r["eligible_after"]), num(r["completed_after"])),
            })
    return rows


def fmt_rate(rate):
    return DASH if rate is None else fixed(rate * 100) + "%"


def fmt_pts(p):
    if p is None:
        return DASH
    return "0 pts" if abs(p) < EPS else ("+" if p > 0 else MINUS) + fixed(abs(p)) + " pts"


def fmt_count(n):
    return DASH if n is None else "{:,}".format(n)


def change_pts(d):
    b, a = d["before"]["rate"], d["after"]["rate"]
    return None if b is None or a is None else (a - b) * 100


def sort_by(rows, key):
    """Highest first on the unrounded value; undefined last; ties alphabetical."""
    return sorted(rows, key=lambda d: (key(d) is None, 0 if key(d) is None else -round(key(d), 9), d["branch"]))


def draw(path, *_):
    rows = sort_by(read_rows(path), change_pts)
    vals = [round(abs(change_pts(d)), 9) for d in rows if change_pts(d) is not None]
    m = max(10, -(-max(vals, default=0) // 10) * 10)
    lab_w, plot_w, top, row_h = 100, 440, 40, 38
    x0 = lab_w + 40 + plot_w / 2
    width, axis_y = lab_w + 40 + plot_w + 290, top + row_h * len(rows) + 4
    height = axis_y + 48
    x = lambda p: x0 + p / m * plot_w / 2
    body = [text(x0 + 340, top - 16, "Earlier → later rate", 12, TEXT_MUTE, "start", 600)]
    for t in (-m, -m / 2, 0, m / 2, m):
        body.append(line(x(t), top - 8, x(t), axis_y, INK if t == 0 else GRID, 1.5 if t == 0 else 1))
        body.append(text(x(t), axis_y + 18, ("+" if t > 0 else MINUS if t < 0 else "") + fixed(abs(t)), 12, TEXT_MUTE, "middle", mono=True))
    body.append(text(x0, axis_y + 38, "Change in completion rate, percentage points (later minus earlier)", 12, TEXT_MUTE, "middle"))
    for i, d in enumerate(rows):
        cy = top + row_h * i + row_h / 2
        pts, b, a = change_pts(d), d["before"], d["after"]
        inner = text(lab_w, cy, d["branch"], 13, INK, "end", baseline="middle")
        if pts is None:
            why = b["why"] if b["rate"] is None else a["why"]
            inner += text(x0 + 8, cy, "%s no change (%s)" % (DASH, why), 12, TEXT_MUTE, baseline="middle")
            lab = "%s: no change, rate undefined (%s)" % (d["branch"], why)
        else:
            col = GAIN if pts > EPS else LOSS if pts < -EPS else MUTE
            x1, x2 = sorted((x(0), x(pts)))
            inner += '<rect x="%s" y="%s" width="%s" height="14" fill="%s"/>' % (fixed(x1, 2), fixed(cy - 7, 2), fixed(max(x2 - x1, 0), 2), col)
            if pts < -EPS:
                inner += text(x(pts) - 8, cy, fmt_pts(pts), 13, INK, "end", 600, mono=True, baseline="middle")
            else:
                inner += text(x(pts) + 8, cy, fmt_pts(pts), 13, INK, "start", 600, mono=True, baseline="middle")
            inner += text(x0 + 340, cy, "%s → %s" % (fmt_rate(b["rate"]), fmt_rate(a["rate"])), 12, TEXT_MUTE, baseline="middle", mono=True)
            lab = "%s: %s, from %s to %s" % (d["branch"], fmt_pts(pts), fmt_rate(b["rate"]), fmt_rate(a["rate"]))
        body.append(group(lab, inner, data_branch=d["branch"]))
    defined = [d for d in rows if change_pts(d) is not None]
    if defined:
        top_d = defined[0]
        down = [d["branch"] for d in defined if change_pts(d) < -EPS]
        finding = "%s changed most, %s (%s → %s)" % (top_d["branch"], fmt_pts(change_pts(top_d)), fmt_rate(top_d["before"]["rate"]), fmt_rate(top_d["after"]["rate"]))
        finding += "; %s fell below zero." % " and ".join(down) if down else "; no branch fell."
    else:
        finding = "No branch has a rate in both quarters, so no change is drawn."
    title = "Change in completion rate by branch, percentage points"
    desc = "Diverging bars from a zero line, sorted by change in percentage points, highest first, ties alphabetical. " + finding + " Synthetic teaching data."
    return svg_doc(width, height, title, desc, "".join(body)), finding


if __name__ == "__main__":
    run(draw)
`,p1='# Diverging change bar in Excel (native chart)\n\nExcel\'s clustered bar chart draws negative values to the left of zero, so a diverging bar is native. Plot percentage points, not relative change.\n\n1. Paste `branches-quarterly.csv` into a sheet. Columns: A `branch`, B `eligible_before`, C `completed_before`, D `eligible_after`, E `completed_after`. Leave missing cells empty.\n2. F `rate_before`: `=IF(OR(B2="",C2="",B2=0),NA(),C2/B2)`. G `rate_after`: `=IF(OR(D2="",E2="",D2=0),NA(),E2/D2)`.\n3. H `change_pts`: `=IF(OR(ISNA(F2),ISNA(G2)),NA(),(G2-F2)*100)`. This is points, not `G2/F2-1`. A relative change of +60% for Birch hides that it started at 50%, and ranks Cedar above Alder although both gained 5 points.\n4. Sort the table by `change_pts` descending (Data > Sort; `#N/A` last), then `branch` ascending.\n5. Select A1:A5 and H1:H5, Insert > Bar > Clustered Bar. Format the vertical axis with "Categories in reverse order" so the largest change is on top, and set Label Position to "Low" so branch names stay at the left edge, away from the bars.\n6. Horizontal axis: Minimum `-m`, Maximum `m` with the same magnitude on both sides (for this data −40 to +40), Major unit 10, number format `+0;−0;0`. A symmetric axis puts the zero line in the middle.\n7. Format the series: Invert if Negative turned on, positive fill green, negative fill orange-red (set both under Fill > Solid fill). Gap Width 150%.\n8. Labels: I `label`: `=IF(ISNA(H2),"— (no change)",TEXT(H2,"+0.0;−0.0;0")&" pts")`. Add Data Labels > Value From Cells > `I2:I5`, position Outside End, untick Value.\n9. Starting and ending rates under each bar: J `from_to`: `=IF(ISNA(H2),"",TEXT(F2,"0%")&" → "&TEXT(G2,"0%"))`. Show it in the table beside the chart, or append it to the label in column I.\n10. Axis title "Change in completion rate, percentage points (later minus earlier)". Add a chart title and alt text.\n11. For the completions version, add K `change_completed`: `=IF(OR(C2="",E2=""),NA(),E2-C2)` and chart that column instead; print `eligible_after` beside it, because counts depend on volume.\n\n## What Excel cannot do natively\n\n- It cannot re-sort when the data changes.\n- It cannot draw a missing change as a labelled gap; `NA()` removes the bar and the label comes from the helper column.\n- The symmetric axis is not automatic: if you leave it on Auto, the zero line moves off centre.\n',m1=`#!/usr/bin/env python3
"""Dumbbell plot of completed / eligible by branch. Standard library only.

Usage: python3 dumbbell.py <input.csv> <output.svg>
Input columns: branch, eligible_before, completed_before, eligible_after, completed_after
(empty cell = missing; eligible 0 = zero denominator; both give an undefined rate).
"""
import csv
import sys
from functools import cmp_to_key
from xml.sax.saxutils import escape

EPS = 1e-9
MINUS = "−"


def num(cell):
    cell = cell.strip()
    return None if cell == "" else int(cell)


def period(eligible, completed):
    if eligible is None or completed is None:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "missing"}
    if eligible == 0:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "zero denominator"}
    return {"eligible": eligible, "completed": completed, "rate": completed / eligible, "why": "ok"}


def read_rows(path):
    rows = []
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            b = period(num(r["eligible_before"]), num(r["completed_before"]))
            a = period(num(r["eligible_after"]), num(r["completed_after"]))
            pts = None if b["rate"] is None or a["rate"] is None else (a["rate"] - b["rate"]) * 100
            dc = None if b["completed"] is None or a["completed"] is None else a["completed"] - b["completed"]
            de = None if b["eligible"] is None or a["eligible"] is None else a["eligible"] - b["eligible"]
            rows.append({"branch": r["branch"].strip(), "before": b, "after": a, "pts": pts, "dc": dc, "de": de})
    return rows


def sort_rows(rows):
    def cmp(x, y):
        if x["pts"] is None or y["pts"] is None:
            if x["pts"] is None and y["pts"] is None:
                return (x["branch"] > y["branch"]) - (x["branch"] < y["branch"])
            return 1 if x["pts"] is None else -1
        if abs(x["pts"] - y["pts"]) < EPS:
            return (x["branch"] > y["branch"]) - (x["branch"] < y["branch"])
        return -1 if x["pts"] > y["pts"] else 1

    return sorted(rows, key=cmp_to_key(cmp))


def fixed(x):
    return str(round(x)) if abs(x - round(x)) < EPS else "%.1f" % x


def fmt_rate(rate):
    return "—" if rate is None else fixed(rate * 100) + "%"


def fmt_pts(pts, signed=True):
    if pts is None:
        return "—"
    if abs(pts) < EPS:
        return "0 pts"
    sign = ("+" if pts > 0 else MINUS) if signed else ""
    return "%s%s pts" % (sign, fixed(abs(pts)))


def fmt_count(n):
    return "—" if n is None else "{:,}".format(n)


def sign(x):
    return 0 if abs(x) < EPS else (1 if x > 0 else -1)


def reversal_summary(rows):
    out = []
    reversals = [d for d in rows if d["pts"] is not None and d["dc"] is not None and sign(d["pts"]) * sign(d["dc"]) == -1]
    for d in reversals:
        b, a = d["before"], d["after"]
        if d["de"] in (None, 0):
            elig = "eligible cases stayed at " + fmt_count(a["eligible"])
        else:
            elig = "eligible cases %s from %s to %s" % (
                "rose" if d["de"] > 0 else "fell", fmt_count(b["eligible"]), fmt_count(a["eligible"]))
        out.append("%s completed %s %s cases (%s → %s) but its rate %s %s (%s → %s) because %s." % (
            d["branch"], fmt_count(abs(d["dc"])), "more" if d["dc"] > 0 else "fewer",
            fmt_count(b["completed"]), fmt_count(a["completed"]),
            "rose" if d["pts"] > 0 else "fell", fmt_pts(d["pts"], signed=False),
            fmt_rate(b["rate"]), fmt_rate(a["rate"]), elig))
    if not reversals:
        out.append("No branch moved in opposite directions on count and rate.")
    for d in rows:
        nb, na = d["before"]["rate"] is None, d["after"]["rate"] is None
        if nb and na:
            out.append("%s has no rate for either quarter (%s earlier, %s later)." % (
                d["branch"], d["before"]["why"], d["after"]["why"]))
        elif nb:
            out.append("%s has no rate for the earlier quarter (%s)." % (d["branch"], d["before"]["why"]))
        elif na:
            out.append("%s has no rate for the later quarter (%s)." % (d["branch"], d["after"]["why"]))
    return " ".join(out)


def alt_text(rows):
    scored = [d for d in rows if d["pts"] is not None]
    text = "Dumbbell chart of completion rate (completed ÷ eligible) for %d branches, hollow circle earlier quarter and filled circle later quarter on a common 0–100%% scale, sorted by pts change, highest first." % len(rows)
    if scored and scored[0]["pts"] > EPS:
        top = scored[0]
        text += " %s rose most (%s, %s → %s)" % (
            top["branch"], fmt_pts(top["pts"]), fmt_rate(top["before"]["rate"]), fmt_rate(top["after"]["rate"]))
        fell = ["%s fell (%s)" % (d["branch"], fmt_pts(d["pts"])) for d in scored if d["pts"] < -EPS]
        text += ("; " + ", ".join(fell) if fell else "") + "."
    undefined = [d["branch"] for d in rows if d["pts"] is None]
    if undefined:
        text += " No rate change for " + ", ".join(undefined) + "."
    return text


def render(rows):
    left, plot_w, right = 110, 400, 120
    top, row_h = 56, 36
    width = left + plot_w + right
    axis_y = top + row_h * len(rows) + 4
    height = axis_y + 44
    x = lambda rate: left + rate * plot_w
    o = []
    o.append('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" '
             'role="img" font-family="sans-serif" font-size="13">' % (width, height, width, height))
    o.append("<title>Completion rate by branch, earlier vs later quarter</title>")
    o.append("<desc>%s</desc>" % escape(alt_text(rows)))
    o.append('<rect width="%d" height="%d" fill="#fff"/>' % (width, height))
    o.append('<text x="%d" y="24" fill="#222">○ earlier quarter   ● later quarter</text>' % left)
    for t in (0, 25, 50, 75, 100):
        gx = x(t / 100)
        o.append('<line x1="%g" y1="%d" x2="%g" y2="%d" stroke="#ddd"/>' % (gx, top - 8, gx, axis_y))
        o.append('<text x="%g" y="%d" text-anchor="middle" fill="#555">%d%%</text>' % (gx, axis_y + 18, t))
    o.append('<line x1="%d" y1="%d" x2="%d" y2="%d" stroke="#555"/>' % (left, axis_y, left + plot_w, axis_y))
    o.append('<text x="%g" y="%d" text-anchor="middle" fill="#555">Completed ÷ eligible</text>' % (left + plot_w / 2, axis_y + 36))
    for i, d in enumerate(rows):
        cy = top + row_h * i + row_h / 2
        b, a = d["before"]["rate"], d["after"]["rate"]
        o.append('<g class="row" data-branch="%s">' % escape(d["branch"], {'"': "&quot;"}))
        o.append('<text x="%d" y="%g" text-anchor="end" dominant-baseline="middle" fill="#222">%s</text>' % (left - 12, cy, escape(d["branch"])))
        if b is not None and a is not None:
            o.append('<line x1="%g" y1="%g" x2="%g" y2="%g" stroke="#888" stroke-width="2"/>' % (x(b), cy, x(a), cy))
        if b is not None:
            o.append('<circle class="before" cx="%g" cy="%g" r="6" fill="#fff" stroke="#1f4e79" stroke-width="2"/>' % (x(b), cy))
        if a is not None:
            o.append('<circle class="after" cx="%g" cy="%g" r="6" fill="#1f4e79" stroke="#1f4e79" stroke-width="2"/>' % (x(a), cy))
        if b is None or a is None:
            o.append('<text x="%g" y="%g" text-anchor="middle" dominant-baseline="middle" fill="#777" font-size="11">no rate (%s)</text>' % (
                left + plot_w / 2, cy, escape(d["before"]["why"] if b is None else d["after"]["why"])))
        o.append('<text class="change" x="%d" y="%g" dominant-baseline="middle" fill="#222">%s</text>' % (
            left + plot_w + 16, cy, fmt_pts(d["pts"])))
        o.append("</g>")
    o.append("</svg>")
    return "\\n".join(o) + "\\n"


def main(argv):
    if len(argv) != 3:
        sys.stderr.write("usage: dumbbell.py <input.csv> <output.svg>\\n")
        return 2
    rows = sort_rows(read_rows(argv[1]))
    with open(argv[2], "w", encoding="utf-8") as f:
        f.write(render(rows))
    print(reversal_summary(rows))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
`,h1=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Dumbbell plot: completion rate by branch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 680px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Completion rate by branch</h1>
<p>Synthetic data. Each quarter is a separate cohort of eligible cases.</p>
<svg id="chart"></svg>
<p id="reversals"></p>
<table id="counts"></table>

<script type="text/csv" id="data">
branch,eligible_before,completed_before,eligible_after,completed_after
Alder,100,90,100,95
Birch,40,20,40,32
Cedar,1000,700,1200,900
Dune,80,64,100,75
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const EPS = 1e-9;
const MINUS = "−";
const DASH = "—";

const num = (s) => (s === "" ? null : +s);
function period(eligible, completed) {
  if (eligible === null || completed === null) return { eligible, completed, rate: null, why: "missing" };
  if (eligible === 0) return { eligible, completed, rate: null, why: "zero denominator" };
  return { eligible, completed, rate: completed / eligible, why: "ok" };
}
function toRows(text) {
  return d3.csvParse(text.trim()).map((r) => {
    const before = period(num(r.eligible_before), num(r.completed_before));
    const after = period(num(r.eligible_after), num(r.completed_after));
    return {
      branch: r.branch, before, after,
      pts: before.rate === null || after.rate === null ? null : (after.rate - before.rate) * 100,
      dc: before.completed === null || after.completed === null ? null : after.completed - before.completed,
      de: before.eligible === null || after.eligible === null ? null : after.eligible - before.eligible,
    };
  }).sort((a, b) => {
    if (a.pts === null || b.pts === null) return (a.pts === null) - (b.pts === null) || d3.ascending(a.branch, b.branch);
    return Math.abs(a.pts - b.pts) < EPS ? d3.ascending(a.branch, b.branch) : b.pts - a.pts;
  });
}

const fixed = (x) => (Math.abs(x - Math.round(x)) < EPS ? String(Math.round(x)) : x.toFixed(1));
const fmtRate = (r) => (r === null ? DASH : fixed(r * 100) + "%");
const fmtPts = (p, signed = true) =>
  p === null ? DASH : Math.abs(p) < EPS ? "0 pts" : (signed ? (p > 0 ? "+" : MINUS) : "") + fixed(Math.abs(p)) + " pts";
const fmtCount = (n) => (n === null ? DASH : n.toLocaleString("en-US"));
const sign = (x) => (Math.abs(x) < EPS ? 0 : Math.sign(x));

function reversalSummary(rows) {
  const out = [];
  const reversals = rows.filter((d) => d.pts !== null && d.dc !== null && sign(d.pts) * sign(d.dc) === -1);
  for (const d of reversals) {
    const elig = !d.de
      ? "eligible cases stayed at " + fmtCount(d.after.eligible)
      : \`eligible cases \${d.de > 0 ? "rose" : "fell"} from \${fmtCount(d.before.eligible)} to \${fmtCount(d.after.eligible)}\`;
    out.push(\`\${d.branch} completed \${fmtCount(Math.abs(d.dc))} \${d.dc > 0 ? "more" : "fewer"} cases \` +
      \`(\${fmtCount(d.before.completed)} → \${fmtCount(d.after.completed)}) but its rate \${d.pts > 0 ? "rose" : "fell"} \` +
      \`\${fmtPts(d.pts, false)} (\${fmtRate(d.before.rate)} → \${fmtRate(d.after.rate)}) because \${elig}.\`);
  }
  if (!reversals.length) out.push("No branch moved in opposite directions on count and rate.");
  for (const d of rows) {
    const nb = d.before.rate === null, na = d.after.rate === null;
    if (nb && na) out.push(\`\${d.branch} has no rate for either quarter (\${d.before.why} earlier, \${d.after.why} later).\`);
    else if (nb) out.push(\`\${d.branch} has no rate for the earlier quarter (\${d.before.why}).\`);
    else if (na) out.push(\`\${d.branch} has no rate for the later quarter (\${d.after.why}).\`);
  }
  return out.join(" ");
}

function drawDumbbell(svg, rows) {
  const left = 110, plotW = 400, right = 120, top = 56, rowH = 36;
  const width = left + plotW + right;
  const axisY = top + rowH * rows.length + 4;
  const height = axisY + 44;
  const x = d3.scaleLinear().domain([0, 1]).range([left, left + plotW]);
  const s = svg.attr("viewBox", \`0 0 \${width} \${height}\`).attr("width", width).attr("height", height)
    .attr("role", "img").attr("font-family", "sans-serif").attr("font-size", 13);
  s.selectAll("*").remove();
  s.append("title").text("Completion rate by branch, earlier vs later quarter");
  const top1 = rows[0];
  const fell = rows.filter((d) => d.pts !== null && d.pts < -EPS).map((d) => \`\${d.branch} fell (\${fmtPts(d.pts)})\`);
  s.append("desc").text(
    \`Dumbbell chart of completion rate (completed ÷ eligible) for \${rows.length} branches, hollow circle earlier quarter \` +
    \`and filled circle later quarter on a common 0–100% scale, sorted by pts change, highest first.\` +
    (top1 && top1.pts !== null && top1.pts > EPS
      ? \` \${top1.branch} rose most (\${fmtPts(top1.pts)}, \${fmtRate(top1.before.rate)} → \${fmtRate(top1.after.rate)})\` +
        (fell.length ? "; " + fell.join(", ") : "") + "."
      : ""));
  s.append("text").attr("x", left).attr("y", 24).attr("fill", "#222").text("○ earlier quarter   ● later quarter");
  for (const t of [0, 25, 50, 75, 100]) {
    s.append("line").attr("x1", x(t / 100)).attr("x2", x(t / 100)).attr("y1", top - 8).attr("y2", axisY).attr("stroke", "#ddd");
    s.append("text").attr("x", x(t / 100)).attr("y", axisY + 18).attr("text-anchor", "middle").attr("fill", "#555").text(t + "%");
  }
  s.append("line").attr("x1", left).attr("x2", left + plotW).attr("y1", axisY).attr("y2", axisY).attr("stroke", "#555");
  s.append("text").attr("x", left + plotW / 2).attr("y", axisY + 36).attr("text-anchor", "middle").attr("fill", "#555")
    .text("Completed ÷ eligible");
  const g = s.selectAll("g.row").data(rows).join("g").attr("class", "row").attr("data-branch", (d) => d.branch)
    .attr("transform", (d, i) => \`translate(0,\${top + rowH * i + rowH / 2})\`);
  g.append("text").attr("x", left - 12).attr("text-anchor", "end").attr("dominant-baseline", "middle").attr("fill", "#222").text((d) => d.branch);
  g.filter((d) => d.pts !== null).append("line").attr("x1", (d) => x(d.before.rate)).attr("x2", (d) => x(d.after.rate))
    .attr("stroke", "#888").attr("stroke-width", 2);
  g.filter((d) => d.before.rate !== null).append("circle").attr("class", "before").attr("cx", (d) => x(d.before.rate)).attr("r", 6)
    .attr("fill", "#fff").attr("stroke", "#1f4e79").attr("stroke-width", 2);
  g.filter((d) => d.after.rate !== null).append("circle").attr("class", "after").attr("cx", (d) => x(d.after.rate)).attr("r", 6)
    .attr("fill", "#1f4e79").attr("stroke", "#1f4e79").attr("stroke-width", 2);
  g.filter((d) => d.pts === null).append("text").attr("x", left + plotW / 2).attr("text-anchor", "middle")
    .attr("dominant-baseline", "middle").attr("fill", "#777").attr("font-size", 11)
    .text((d) => \`no rate (\${d.before.rate === null ? d.before.why : d.after.why})\`);
  g.append("text").attr("class", "change").attr("x", left + plotW + 16).attr("dominant-baseline", "middle").attr("fill", "#222")
    .text((d) => fmtPts(d.pts));
}

function drawTable(table, rows) {
  const head = ["Branch", "Eligible (earlier)", "Completed (earlier)", "Eligible (later)", "Completed (later)"];
  table.append("caption").text("Original counts").style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(head).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td")
    .data((d) => [d.branch, d.before.eligible, d.before.completed, d.after.eligible, d.after.completed])
    .join("td").text((v) => (typeof v === "number" ? fmtCount(v) : v === null ? DASH : v));
}

const rows = toRows(document.getElementById("data").textContent);
drawDumbbell(d3.select("#chart"), rows);
document.getElementById("reversals").textContent = reversalSummary(rows);
drawTable(d3.select("#counts"), rows);
<\/script>
</body>
</html>
`,g1='# Dumbbell plot in Excel (native charts)\n\nExcel has no dumbbell chart. Build it from a scatter chart: one row per branch, an open marker for the earlier quarter, a filled marker for the later quarter, and a horizontal error bar as the connector.\n\n1. Paste the CSV into a sheet. Columns: A `branch`, B `eligible_before`, C `completed_before`, D `eligible_after`, E `completed_after`. Leave missing cells empty.\n2. Add helper columns:\n   - F `rate_before`: `=IF(OR(B2="",C2="",B2=0),NA(),C2/B2)`\n   - G `rate_after`: `=IF(OR(D2="",E2="",D2=0),NA(),E2/D2)`\n   - H `change_pts`: `=IF(OR(ISNA(F2),ISNA(G2)),NA(),(G2-F2)*100)`\n\n   The short form for a complete row is `=IF(B2=0,NA(),C2/B2)`. `NA()` makes Excel skip the point instead of plotting a zero.\n3. Sort the table by `change_pts` descending (Data > Sort; put rows with `#N/A` last). Break ties by branch name ascending.\n4. Add `row_pos` in column I: `=COUNTA($A$2:$A$5)-ROW()+2` so the first row gets the highest number and plots at the top.\n5. Add `connector` in column J: `=IF(ISNA(H2),NA(),G2-F2)`.\n6. Select `F` and `I`, then Insert > Scatter (markers only). This is the earlier series. Rename it "Earlier quarter".\n7. Select Chart Design > Select Data > Add: name "Later quarter", X = `G2:G5`, Y = `I2:I5`.\n8. Format "Earlier quarter" markers: circle, size 10, fill white, border dark blue. Format "Later quarter": circle, size 10, fill and border dark blue.\n9. Connectors: on "Earlier quarter", add Error Bars > More Options > Horizontal, Direction Plus, End Style No Cap, Error Amount Custom, Positive Error Value `=Sheet1!$J$2:$J$5`. Set the line to thin gray. A negative value draws the connector leftward; if your Excel version rejects negative values, use the high-low alternative below.\n10. Axes: Horizontal axis, Minimum 0, Maximum 1, Major unit 0.25, number format `0%`. Vertical axis: Minimum 0.5, Maximum `branches + 0.5`, delete the axis labels and gridlines.\n11. Branch names: select "Earlier quarter" > Add Data Labels > Value From Cells > `A2:A5`, position Left, and untick Y Value.\n12. Change labels: add a helper column K `label`: `=IF(ISNA(H2),"—",TEXT(H2,"+0.0;−0.0;0")&" pts")` and add them to "Later quarter" as Value From Cells `K2:K5`, position Right.\n13. Legend at top. Add a chart title and alt text (right-click chart > Edit Alt Text).\n\n## High-low alternative\n\nIf custom error bars misbehave, use a Line chart with `rate_before` and `rate_after` as two series and add Chart Design > Add Chart Element > Lines > High-Low Lines, then hide both series lines. This draws a vertical dumbbell only; Excel cannot rotate it, so use the scatter method for the horizontal chart.\n\n## What Excel cannot do natively\n\n- It cannot label each row with a signed change computed on the chart. The label must come from a helper column (step 12) and "Value From Cells" (Excel 2013 or later).\n- It cannot draw a missing rate as a labeled gap: `NA()` hides the point, so the "—" label has to come from the helper column.\n- Re-sorting does not happen when the data changes; re-sort the table by hand.\n',_1={"University Hospitals Birmingham NHS Foundation Trust":`UH Birmingham`,"Mid and South Essex NHS Foundation Trust":`Mid & S Essex`,"University Hospitals Sussex NHS Foundation Trust":`UH Sussex`,"Barts Health NHS Trust":`Barts Health`,"Northern Care Alliance NHS Foundation Trust":`Northern Care`,"Royal Free London NHS Foundation Trust":`Royal Free`,"Manchester University NHS Foundation Trust":`Manchester`,"Frimley Health NHS Foundation Trust":`Frimley`},v1={Dataset:`A&amp;E Attendances and Emergency Admissions, monthly provider-level CSV, NHS England`,Source:`<a href="https://www.england.nhs.uk/statistics/statistical-work-areas/ae-waiting-times-and-activity/">england.nhs.uk A&amp;E waiting times and activity</a>`,Retrieved:`18 December 2026`,Licence:`<a href="https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/">Open Government Licence v3.0</a>. Contains public sector information licensed under the Open Government Licence v3.0. Source: NHS England, A&amp;E Attendances and Emergency Admissions, April 2024 and April 2025.`,Fields:`Eligible = Type 1 A&amp;E attendances. Completed = Type 1 attendances admitted, transferred or discharged within 4 hours (attendances minus attendances over 4 hours). Type 1 = major consultant-led 24-hour departments.`,Selection:`The 8 trusts with the most Type 1 attendances in April 2025. Before = April 2024, after = April 2025; separate cohorts of patients.`,Cleaning:`<code>data/real/fetch_and_clean.py</code> downloads both files, checks their SHA-256 and rebuilds the CSV byte for byte.`,Caveat:`Sussex (+19%) and Royal Free (+35%) attendances rose far faster than England overall. The reason was not investigated and may be a change in sites or reporting.`},y1=ng,b1=gp(fp(ng)),x1=(e,t)=>e[t].rate;function S1(e,t){let n=e.filter(e=>x1(e,t)!==null).sort((e,n)=>{let r=x1(e,t),i=x1(n,t);return Math.abs(r-i)<1e-9?e.branch.localeCompare(n.branch):i-r}),r=new Map(e.map(e=>[e.branch,null]));return n.forEach((e,t)=>r.set(e.branch,t+1)),r}function C1(e,t){let n=S1(e,t),r=e.filter(e=>n.get(e.branch)!==null).sort((e,t)=>n.get(e.branch)-n.get(t.branch)),i=[],a;for(let e of r)a&&Math.abs(x1(a,t)-x1(e,t))<1e-9?i[i.length-1].push(e.branch):i.push([e.branch]),a=e;return i.filter(e=>e.length>1)}var w1=e=>`${e}${[`th`,`st`,`nd`,`rd`][e%100>10&&e%100<14?0:e%10<4?e%10:0]}`;function T1(e){let t=e.before.rate,n=e.after.rate;return t===null||n===null||t===0?null:(n/t-1)*100}function E1(e){if(e===null)return`—`;let t=Math.abs(e),n=Math.abs(t-Math.round(t))<1e-9?String(Math.round(t)):t.toFixed(2).replace(/0$/,``);return e>1e-9?`+${n}%`:e<-1e-9?`−${n}%`:`0%`}var e0=e=>e.length<=1?e.join(``):`${e.slice(0,-1).join(`, `)} and ${e[e.length-1]}`,t0=(e,t)=>t===`rate`?A(e.rate):M(t===`count`?e.completed:e.eligible),n0=(e,t)=>t===`rate`?j(e.changePts):em(t===`count`?e.changeCompleted:e.changeEligible);function r0(e,t){let n=t===`rate`?`completion rate`:t===`count`?`completed cases`:`eligible cases`,r=e.map(e=>`${e.branch} from ${t0(e.before,t)} to ${t0(e.after,t)} (${n0(e,t)})`);return`A slopegraph of ${n}, one line per branch from the earlier quarter on the left to the later quarter on the right on one common ${t===`rate`?`0–100%`:`zero-based`} scale: ${e0(r)}.`}function i0(e){let t=S1(e,`before`),n=S1(e,`after`),r=e.map(e=>{let r=t.get(e.branch)&&n.get(e.branch)?`, ${t.get(e.branch)===n.get(e.branch)?`stays ${w1(n.get(e.branch))}`:`${w1(t.get(e.branch))} to ${w1(n.get(e.branch))}`}`:``;return e.changePts===null?`${e.branch} has an undefined rate in one quarter and is not drawn as a line.`:`${e.branch} ${A(e.before.rate)} to ${A(e.after.rate)} (${j(e.changePts)}${r}).`});for(let t of[`before`,`after`])for(let n of C1(e,t))r.push(`${e0(n)} tie at ${A(e.find(e=>e.branch===n[0])[t].rate)} in the ${t===`before`?`earlier`:`later`} quarter; a rank list would split them alphabetically.`);return r.join(` `)}var a0=`http://www.w3.org/2000/svg`;function o0(e){let t=e.querySelector(`:scope > svg.vg`);return t||((t=document.createElementNS(a0,`svg`)).setAttribute(`class`,`vg`),e.replaceChildren(t)),t}var s0=(e=`dumbbell`)=>({dataset:`branches-quarterly`,question:`who-changed`,chart:e,unit:`rate`,sort:{key:`pts-change`,direction:`desc`},filter:{branches:[]},showEndpoints:!0,showPeriodLabels:!0});function c0(e,t,n,r){let i=e.map((e,t)=>t).sort((t,n)=>e[t]-e[n]),a=[...e],o=n-t;for(let n of i)a[n]=Math.max(e[n],o+t),o=a[n];let s=r;for(let e of[...i].reverse())a[e]=Math.min(a[e],s),s=a[e]-t;return a}var l0=(e,t,n,r,i)=>{e.selectAll(`tspan`).remove(),t.forEach((t,a)=>{e.append(`tspan`).text(t.s).attr(`dx`,a?5:null).attr(`font-family`,t.mono?N.mono:N.sans).attr(`font-size`,n).attr(`font-weight`,t.mono?400:r).attr(`fill`,i)})};function u0(e,t){let n=t.width<520,r=t.width<340,i=t.ticks.length?n?30:36:0,a=r?70:n?80:112,o=i+a+8,s=Math.max(o+40,t.width-a-8),c=n?11:12,l=Math.max(3,Math.floor((a-36)/(c*.56))),u=e=>e.length>l?e.slice(0,l-1)+`…`:e,d=t.notDrawn.length,f=t.key?.length?18:0,p=t.bottom+46+f+d*16;uh({svg:e,width:t.width},p),F(e,t.title,t.desc);let m=lh(e,`heads`).attr(`aria-hidden`,`true`).selectAll(`text`).data(t.headings).join(`text`);P(m,{size:12,weight:600,fill:N.ink,anchor:`middle`}),m.attr(`x`,(e,t)=>t?s:o).attr(`y`,t.top-16).text(e=>e);let h=lh(e,`grid`).attr(`aria-hidden`,`true`);I(h.selectAll(`line.g`).data(t.ticks,e=>e.v).join(`line`).attr(`class`,`g`).attr(`stroke`,N.grid).attr(`x1`,i+4).attr(`x2`,s),t.dur).attr(`y1`,e=>t.y(e.v)).attr(`y2`,e=>t.y(e.v));let g=h.selectAll(`text.t`).data(t.ticks,e=>e.v).join(`text`).attr(`class`,`t`);P(g,{size:10,mono:!0,fill:N.textMute,anchor:`end`}),g.attr(`x`,i).attr(`dy`,`0.35em`).text(e=>e.text),I(g,t.dur).attr(`y`,e=>t.y(e.v)),h.selectAll(`line.col`).data([o,s]).join(`line`).attr(`class`,`col`).attr(`stroke`,N.axisLine).attr(`y1`,t.top-6).attr(`y2`,t.bottom+6).attr(`x1`,e=>e).attr(`x2`,e=>e);let _=lh(e,`caption`).selectAll(`text`).data([t.caption]).join(`text`);P(_,{size:11,fill:N.textMute}).text(e=>e),_.attr(`x`,i).attr(`y`,t.bottom+30);let v=(ph(_,t.width-i-4)-1)*13;v>0&&uh({svg:e,width:t.width},p+v);let y=lh(e,`key`).attr(`aria-hidden`,`true`).selectAll(`g.k`).data(t.key??[]).join(`g`).attr(`class`,`k`);y.selectAll(`circle`).data(e=>[e]).join(`circle`).attr(`r`,4).attr(`cy`,-4).attr(`cx`,4).attr(`fill`,e=>e.color===N.ink?`none`:e.color).attr(`stroke`,e=>e.color===N.ink?e.color:`none`).attr(`stroke-width`,1.5),P(y.selectAll(`text`).data(e=>[e]).join(`text`).attr(`x`,13).text(e=>e.text),{size:11,fill:N.textMute});let b=i;y.each(function(e){D(this).attr(`transform`,`translate(${b},${t.bottom+48+v})`),b+=13+e.text.length*6+16});let x=lh(e,`undrawn`).selectAll(`text`).data(t.notDrawn).join(`text`);P(x,{size:11,fill:N.textMute}),x.attr(`x`,i).attr(`y`,(e,n)=>t.bottom+48+f+v+n*16).text(e=>e);let S=n?13:15,C=e=>{let n=t.items.map((t,n)=>t[e]===null?-1:n).filter(e=>e>=0),r=c0(n.map(n=>t.y(t.items[n][e])),S,t.top,t.bottom);return new Map(n.map((e,t)=>[e,r[t]]))},w=C(`l`),T=C(`r`),E=new Map(t.items.map((e,t)=>[e.d.branch,t])),ee=lh(e,`rows`).attr(`role`,`list`).attr(`aria-label`,`Branches`).selectAll(`g.row`).data(t.items,e=>e.d.branch),te=ee.exit();(t.dur===0?te:te.transition().duration(t.dur).attr(`opacity`,0)).remove();let ne=ee.enter().append(`g`).attr(`class`,`row`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`).attr(`opacity`,+(t.dur===0));ne.append(`rect`).attr(`class`,`ring`).attr(`rx`,4).attr(`fill`,N.ink).attr(`fill-opacity`,0).attr(`stroke`,`none`).attr(`pointer-events`,`all`),ne.append(`line`).attr(`class`,`slope`).attr(`stroke-linecap`,`round`),ne.append(`circle`).attr(`class`,`end l`).attr(`r`,4),ne.append(`circle`).attr(`class`,`end r`).attr(`r`,4),ne.append(`text`).attr(`class`,`lt`).attr(`dy`,`0.35em`),ne.append(`text`).attr(`class`,`rt`).attr(`dy`,`0.35em`);let re=ne.merge(ee).order();re.attr(`aria-label`,e=>e.aria),t.dur>0&&re.transition(`fade`).duration(t.dur).attr(`opacity`,1),re.each(function(e){let n=D(this),r=E.get(e.d.branch),i=e.l!==null&&e.r!==null,a=e.l===null?t.y(0):t.y(e.l),l=e.r===null?t.y(0):t.y(e.r);n.select(`line.slope`).attr(`stroke`,e.color).attr(`stroke-width`,2).attr(`x1`,o).attr(`x2`,s).attr(`display`,i?null:`none`),I(n.select(`line.slope`),t.dur).attr(`y1`,a).attr(`y2`,l);let d=n=>{let i=e[n];return i!==null&&t.items.findIndex(e=>e[n]===i)<r},f=(t,n)=>d(n)?t.attr(`r`,7).attr(`fill`,`none`).attr(`stroke`,e.color).attr(`stroke-width`,2):t.attr(`r`,4).attr(`fill`,e.color).attr(`stroke`,`none`);n.select(`circle.l`).call(f,`l`).attr(`cx`,o).attr(`display`,e.l===null?`none`:null),I(n.select(`circle.l`),t.dur).attr(`cy`,a),n.select(`circle.r`).call(f,`r`).attr(`cx`,s).attr(`display`,e.r===null?`none`:null),I(n.select(`circle.r`),t.dur).attr(`cy`,l);let p=e=>e.attr(`stroke`,N.bg).attr(`stroke-width`,3).attr(`paint-order`,`stroke`).attr(`stroke-linejoin`,`round`),m=n.select(`text.lt`);m.attr(`text-anchor`,`end`).attr(`x`,o-9).attr(`display`,e.l===null?`none`:null).call(p),l0(m,[{s:u(e.d.branch),mono:!1},{s:e.lVal,mono:!0}],c,500,N.ink),I(m,t.dur).attr(`y`,w.get(r)??0);let h=n.select(`text.rt`);h.attr(`text-anchor`,`start`).attr(`x`,s+9).attr(`display`,e.r===null?`none`:null).call(p),l0(h,[{s:e.rVal,mono:!0},{s:u(e.d.branch),mono:!1}],c,500,N.ink),I(h,t.dur).attr(`y`,T.get(r)??0);let g=[e.l,e.r].filter(e=>e!==null).map(e=>t.y(e)),_=Math.min(...g,w.get(r)??1/0,T.get(r)??1/0)-9,v=Math.max(...g,w.get(r)??-1/0,T.get(r)??-1/0)+9;n.select(`rect.ring`).attr(`x`,2).attr(`width`,t.width-4).attr(`y`,_).attr(`height`,v-_)}),re.on(`mouseenter focus`,function(n,r){let i=D(this);i.select(`line.slope`).attr(`stroke-width`,3.5),i.select(`rect.ring`).attr(`stroke`,n.type===`focus`?N.ink:`none`).attr(`stroke-width`,2).attr(`fill-opacity`,n.type===`mouseenter`?.04:0),t.tooltips&&Tm(e,r.d,this,n instanceof MouseEvent?n:void 0)}).on(`mouseleave blur`,function(){let t=D(this);t.select(`line.slope`).attr(`stroke-width`,2),t.select(`rect.ring`).attr(`stroke`,`none`).attr(`fill-opacity`,0),Em(e)})}var d0=e=>e===null||Math.abs(e)<1e-9?N.mute:e>0?N.gain:N.loss,f0=(e,t)=>t===`rate`?A(e.rate):M(t===`count`?e.completed:e.eligible),p0=(e,t)=>t===`rate`?e.rate:t===`count`?e.completed:e.eligible;function m0(e,t,n,r){let i=n.unit,a=yp(Sp(t,n.filter.branches),n.sort),o=38+(r.width<520?300:340),s=a.flatMap(e=>[p0(e.before,i),p0(e.after,i)]).filter(e=>e!==null),c=(i===`rate`?O().domain([0,1]):O().domain([0,yc(s)||1]).nice(4)).range([o,42]),l=(i===`rate`?[0,.25,.5,.75,1]:c.ticks(4)).map(e=>({v:e,text:i===`rate`?`${Math.round(e*100)}%`:M(e)})),u=i===`rate`?`completion rate`:i===`count`?`completed cases`:`eligible cases`,d=a.filter(e=>p0(e.before,i)===null||p0(e.after,i)===null);u0(e,{items:a.map(e=>{let t=p0(e.before,i),n=p0(e.after,i),r=i===`rate`?e.changePts:i===`count`?e.changeCompleted:e.changeEligible;return{d:e,l:t,r:n,lVal:t===null?`—`:f0(e.before,i),rVal:n===null?`—`:f0(e.after,i),color:d0(r),aria:xm(e)}}),y:c,top:38,bottom:o,ticks:l,headings:[`Earlier quarter`,`Later quarter`],key:[...new Set(a.map(e=>d0(i===`rate`?e.changePts:i===`count`?e.changeCompleted:e.changeEligible)))].map(e=>({color:e,text:e===N.gain?`Rose`:e===N.loss?`Fell`:`Unchanged`})).concat(a.some((e,t)=>a.findIndex(t=>p0(t.after,i)===p0(e.after,i))<t)?[{color:N.ink,text:`Ring: same value as another branch`}]:[]),caption:`${i===`rate`?`Completion rate (completed ÷ eligible)`:i===`count`?`Completed cases`:`Eligible cases`}, one scale for both quarters`,title:`Slopegraph of ${u} by branch, earlier and later`,desc:`One line per branch (${a.map(e=>e.branch).join(`, `)}) from the earlier quarter on the left to the later quarter on the right, on one common scale starting at zero. Green lines rose, the orange-red line fell, gray lines are flat.`,width:r.width,dur:eh(r),tooltips:!0,notDrawn:d.map(e=>`${e.branch}: no line drawn, a period is not reported or has no eligible cases.`)})}function h0(e,t){let n=o0(e),r=b1,i=S1(r,`before`),a=S1(r,`after`),o=r.length,s=t.width<520?66:74,c=O().domain([1,o]).range([56,56+(o-1)*s]);u0(n,{items:yp(r,{key:`final-rate`,direction:`desc`}).map(e=>{let t=i.get(e.branch)??null,n=a.get(e.branch)??null,r=t!==null&&n!==null?t-n:0;return{d:e,l:t,r:n,lVal:t===null?`—`:w1(t),rVal:n===null?`—`:w1(n),color:r>0?N.gain:r<0?N.loss:N.mute,aria:`${e.branch}. Ranked ${t===null?`unranked`:w1(t)} earlier and ${n===null?`unranked`:w1(n)} later. Rank only; no values shown.`}}),y:c,top:38,bottom:56+(o-1)*s+18,ticks:[],headings:[`Earlier rank`,`Later rank`],caption:`Rank by completion rate, 1st highest. Gaps between places are equal; ties are split alphabetically.`,title:`Rank-only slopegraph of branches, earlier and later`,desc:`A line per branch between its earlier rank and its later rank, with no rates or changes shown. Places are evenly spaced.`,width:t.width,dur:0,notDrawn:[],tooltips:!1})}function g0(e,t,n){let r={...th(e,n.order,s0(`diverging-bar`),{width:t,duration:0}),rows:n.order},i=n.sub?r.rowH+6:r.rowH;r.rowH=i;let a=12+r.rows.length*i+6,o=r.compact?64:86,s=Math.max(...r.rows.map(e=>Math.abs(n.value(e)??0)),1e-9),c=O().domain([-s,s]).range([r.labelW+o,t-o]).nice(4);uh(r,a+48),F(e,n.title,n.desc),mh(r,c,12,a,n.tick,n.caption);let l=D(e).selectAll(`line.zero`).data([0]).join(`line`).attr(`class`,`zero`).attr(`stroke`,N.ink).attr(`y1`,12).attr(`y2`,a).attr(`x1`,c(0)).attr(`x2`,c(0));e.appendChild(l.node());let u=hh(r,12,e=>{gh(r,e),e.append(`rect`).attr(`class`,`bar`).attr(`height`,14).attr(`y`,-7).attr(`rx`,1),e.append(`text`).attr(`class`,`val`),e.append(`text`).attr(`class`,`sub`)});_h(r,u),u.attr(`aria-label`,e=>n.aria(e)),u.each(function(e){let t=n.value(e),i=D(this),a=c(t===null?0:t);i.select(`rect.bar`).attr(`fill`,t===null||Math.abs(t)<1e-9?N.mute:t>0?N.gain:N.loss).attr(`x`,Math.min(c(0),a)).attr(`width`,Math.abs(a-c(0)));let o=t!==null&&t<0,s=i.select(`text.val`);P(s,{size:r.compact?11:12,weight:ah(r,e.branch),mono:!0,fill:ih(r,e.branch),anchor:o?`end`:`start`}),s.attr(`x`,a+(o?-7:7)).attr(`y`,n.sub?-6:0).attr(`dy`,n.sub?0:`0.35em`).text(n.label(e));let l=i.select(`text.sub`);P(l,{size:10,mono:!0,fill:N.textMute,anchor:o?`end`:`start`}),l.attr(`x`,a+(o?-7:7)).attr(`y`,9).text(n.sub?n.sub(e):``)})}var _0=e=>[...b1].sort((t,n)=>{let r=(e(n)??-1/0)-(e(t)??-1/0);return Math.abs(r)<1e-9||Number.isNaN(r)?t.branch.localeCompare(n.branch):r});function v0(e,t){g0(o0(e),t.width,{title:`Diverging bar chart of change in completion rate, in percent`,desc:`Signed bars from zero, one per branch, labelled in percent. The percentages are relative to each branch's own earlier rate.`,caption:`Change in completion rate (%)`,order:_0(T1),value:T1,label:e=>E1(T1(e)),tick:e=>e===0?`0`:`${e>0?`+`:`−`}${Math.abs(e)}%`,aria:e=>`${e.branch}. Completion rate ${T1(e)>=0?`up`:`down`} ${E1(Math.abs(T1(e))).replace(`+`,``)} relative to its earlier rate.`})}function y0(e,t){g0(o0(e),t.width,{title:`Diverging bar chart of change in completion rate, in percentage points`,desc:`Signed bars from zero, one per branch, in percentage points of completion rate (later minus earlier), with the earlier and later rate under each label.`,caption:`Change in completion rate (percentage points)`,order:_0(e=>e.changePts),value:e=>e.changePts,label:e=>j(e.changePts),sub:e=>`${A(e.before.rate)} → ${A(e.after.rate)}`,tick:e=>e===0?`0`:j(e).replace(` pts`,``),aria:e=>xm(e)})}function b0(e,t,n){let r=yp(Sp(t,n.filter.branches),n.sort),i=S1(t,`before`),a=S1(t,`after`),o=document.createElement(`table`);o.className=`data-table`;let s=document.createElement(`caption`);s.textContent=`Completed and eligible cases in the earlier and later quarter, completion rate (completed ÷ eligible), change in percentage points, and rank by rate (ties alphabetical).`;let c=document.createElement(`thead`);c.innerHTML=`<tr><th scope="col">Branch</th><th scope="col">Completed, earlier</th><th scope="col">Eligible, earlier</th><th scope="col">Rate, earlier</th><th scope="col">Completed, later</th><th scope="col">Eligible, later</th><th scope="col">Rate, later</th><th scope="col">Change (pts)</th><th scope="col">Rank, earlier → later</th></tr>`;let l=document.createElement(`tbody`);for(let e of r){let t=document.createElement(`tr`),n=i.get(e.branch),r=a.get(e.branch);for(let i of[e.branch,M(e.before.completed),M(e.before.eligible),A(e.before.rate),M(e.after.completed),M(e.after.eligible),A(e.after.rate),j(e.changePts),n&&r?`${w1(n)} → ${w1(r)}`:`—`]){let e=document.createElement(`td`);e.textContent=i,t.appendChild(e)}l.appendChild(t)}o.append(s,c,l),e.replaceChildren(o)}var x0=t({default:()=>iv}),S0=e=>e?0:void 0,C0=`http://www.w3.org/2000/svg`,w0=!0,T0=`rate`;function E0(e){let t=R.find(e=>e.branch===`Dune`);return e===`rate`?`Rate: ${A(t.before.rate)} → ${A(t.after.rate)} (${j(t.changePts)}). The filled dot sits left of the hollow one.`:`Completions: ${t.before.completed} → ${t.after.completed} (${em(t.changeCompleted)}). The filled dot sits right of the hollow one, because eligible cases rose from ${t.before.eligible} to ${t.after.eligible}.`}var ev={slug:`dumbbell-plot`,controls(e){let t=document.createElement(`button`);return t.type=`button`,t.className=`btn`,t.setAttribute(`aria-pressed`,`false`),t.textContent=`Hide direction cues`,t.addEventListener(`click`,()=>{w0=!w0,t.setAttribute(`aria-pressed`,String(!w0)),t.textContent=w0?`Hide direction cues`:`Restore direction cues`,e()}),[vg(),t]},renderMain(e,t){let n=L(`dumbbell`,{showEndpoints:w0,showPeriodLabels:w0});yh(mg(e),R,n,{width:t.width,duration:S0(t.static)})},renderFlawed:function(e,t){let n=gg(t.width),r=L(`dumbbell`),i=e.querySelector(`:scope > svg.flawed-main`),a=e.querySelector(`.dune-box svg`),o=e.querySelector(`.dune-box figcaption`);if(!i){e.replaceChildren(),(i=document.createElementNS(C0,`svg`)).classList.add(`flawed-main`);let n=document.createElement(`div`);if(n.className=`dune-box`,n.innerHTML=`<h3>Watch Dune reverse</h3>`,t.static)n.insertAdjacentHTML(`beforeend`,`<p class="small">${E0(`rate`)}</p><p class="small">${E0(`count`)}</p>`);else{let e=document.createElement(`div`);e.className=`seg`,e.setAttribute(`role`,`group`),e.setAttribute(`aria-label`,`Dune: unit`);for(let[t,n]of[[`rate`,`Rate`],[`count`,`Completions`]]){let r=document.createElement(`button`);r.type=`button`,r.textContent=n,r.setAttribute(`aria-pressed`,String(t===T0)),r.addEventListener(`click`,()=>{T0=t,e.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===r))),s()}),e.appendChild(r)}let t=document.createElement(`figure`);t.className=`chart-figure`;let r=document.createElement(`div`);r.className=`chart-wrap`,a=document.createElementNS(C0,`svg`),r.appendChild(a),o=document.createElement(`figcaption`),t.append(r,o),n.append(e,t)}e.append(i,n)}let s=()=>{if(!a||!o)return;let e=Math.max(300,Math.round(a.parentElement.getBoundingClientRect().width));yh(a,R,L(`dumbbell`,{unit:T0,filter:{branches:[`Dune`]}}),{width:Math.min(e,n)}),o.textContent=E0(T0)};yh(i,R,{...r,unit:`rate`,showEndpoints:!1,showPeriodLabels:!1},{width:n,duration:S0(t.static)}),s()},renderFixed(e,t){let n=L(`dumbbell`);yh(mg(e),R,{...n,unit:`rate`,showEndpoints:!0,showPeriodLabels:!0},{width:gg(t.width),duration:S0(t.static)})},flawedCaption:`Endpoint symbols and signed labels removed: every line reads left to right, so Dune looks like a gain.`,fixedCaption:`Hollow = earlier quarter, filled = later quarter, periods labelled, signed change at right.`,altText:()=>dm(`dumbbell`,hg(),L(`dumbbell`,{showEndpoints:w0,showPeriodLabels:w0})),summary(){let e=L(`dumbbell`,{showEndpoints:w0,showPeriodLabels:w0}),t=e.filter.branches,n=e.unit===`count`&&(t.length===0||t.includes(`Cedar`))?`Counts: Cedar’s 900 completions set the scale, so the small branches bunch near zero. Untick Cedar in the bar above to watch Dune move right while its rate moved left.`:w0?``:`Endpoint symbols hidden. Which way did Dune move? Restore the symbols to check.`;return`Reversals: ${om(R)}${n?` `+n:``}`},renderTable(e){tg(e,R,L(`table`))},downloads:[...yg(),{label:`D3 example (HTML)`,filename:`dumbbell-d3.html`,mime:`text/html`,content:()=>h1},{label:`Python example`,filename:`dumbbell.py`,mime:`text/x-python`,content:()=>m1},{label:`Excel steps`,filename:`excel-steps.md`,mime:`text/markdown`,content:()=>g1}]},tv={slug:`diverging-change-bar`,controls:()=>[vg()],renderMain(e,t){Sh(mg(e),R,L(`diverging-bar`),{width:t.width,duration:S0(t.static)})},renderFlawed(e,t){v0(e,{width:gg(t.width)})},renderFixed(e,t){y0(e,{width:gg(t.width)})},flawedCaption:`Relative change: Birch +60% looks twelve times Alder’s +5.56%, and the percentages hide where each branch started.`,fixedCaption:`Change in percentage points, labelled with start and end rates: Birch +30 pts (50% → 80%), Dune −5 pts (80% → 75%).`,altText:()=>dm(`diverging-bar`,hg(),L(`diverging-bar`)),summary:()=>`Reversals: ${om(R)}`,renderTable(e){tg(e,R,L(`table`))},downloads:[...yg(),{label:`D3 example (HTML)`,filename:`diverging-change-bar-d3.html`,mime:`text/html`,content:()=>d1},{label:`Python example`,filename:`diverging-change-bar.py`,mime:`text/x-python`,content:()=>f1},{label:`Excel steps`,filename:`excel-steps.md`,mime:`text/markdown`,content:()=>p1}]},nv=gp(fp(g_).map(e=>({...e,branch:_1[e.branch]??e.branch}))),rv=()=>({...L(`dumbbell`),dataset:`nhs-ae-type1-april`,unit:`rate`,sort:{key:`pts-change`,direction:`desc`},filter:{branches:[]}}),iv={chapter:2,slug:`who-changed`,entries:[ev,tv],real:{title:`Does it happen with real numbers?`,lede:`A&E patients seen within four hours at eight large English hospital trusts, April 2024 against April 2025.`,renderMain(e,t){yh(mg(e),nv,rv(),{width:t.width,duration:S0(t.static),axisLabel:`Share of Type 1 A&E attendances seen within 4 hours`})},altText:()=>`${dm(`dumbbell`,nv,rv())} Reversals: ${om(nv)}`,finding(){let e=nv.find(e=>e.branch===`Mid & S Essex`),t=nv.find(e=>e.branch===`UH Sussex`);return`Mid & South Essex finished April 2025 with the highest rate, ${A(e.after.rate)}, yet had the worst change of the eight, ${j(e.changePts)}. UH Sussex sits just behind it at ${A(t.after.rate)} and improved most, ${j(t.changePts)}, while also adding the most completions. Two of the three criteria agree here, so the real data names two winners rather than three. The dumbbell shows the level and the move together, which is the only way to see both facts at once.`},source:v1,downloads:[{label:`Cleaned data (CSV)`,filename:`nhs_ae_type1_april.csv`,mime:`text/csv`,content:()=>g_},{label:`Cleaning script (Python)`,filename:`fetch_and_clean.py`,mime:`text/x-python`,content:()=>__}]},stateBar:()=>xg()},av=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Slopegraph: completion rate by branch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 960px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.85rem; }
  th, td { border: 1px solid #ccc; padding: 0.2rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Completion rate, earlier to later quarter</h1>
<p>Synthetic data. Both axes are the same 0–100% scale, so line steepness is the size of the change.</p>
<svg id="chart"></svg>
<p id="finding"></p>
<table id="data-table"></table>

<!-- To use other data, replace the contents of this block with a CSV in the same columns. An empty cell is missing, not zero. -->
<script type="text/csv" id="data">
branch,eligible_before,completed_before,eligible_after,completed_after
Alder,100,90,100,95
Birch,40,20,40,32
Cedar,1000,700,1200,900
Dune,80,64,100,75
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const EPS = 1e-9, MINUS = "−", DASH = "—";
const INK = "#111111", MUTE = "#767676", TEXT_MUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd", GAIN = "#00836f", LOSS = "#b5441f";
const SANS = "'Schibsted Grotesk', system-ui, sans-serif", MONO = "'IBM Plex Mono', ui-monospace, monospace";

const fixed = (x, dp = 1) => {
  const s = (Math.abs(x) < EPS ? 0 : x).toFixed(dp);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\\.$/, "") : s;
};

function setup(svg, w, h, title, desc) {
  svg.selectAll("*").remove();
  svg.attr("viewBox", \`0 0 \${w} \${h}\`).attr("width", w).attr("height", h).attr("role", "img")
    .attr("font-family", SANS).attr("font-size", 13);
  svg.append("title").text(title);
  svg.append("desc").text(desc);
  svg.append("rect").attr("width", w).attr("height", h).attr("fill", "#fff");
  return svg;
}
function label(parent, x, y, s, o = {}) {
  return parent.append("text").attr("x", x).attr("y", y).attr("font-size", o.size ?? 13).attr("fill", o.fill ?? INK)
    .attr("text-anchor", o.anchor ?? "start").attr("font-weight", o.weight ?? 400)
    .attr("font-family", o.mono ? MONO : SANS).attr("dominant-baseline", o.middle ? "middle" : null).text(s);
}
function hline(parent, x1, y1, x2, y2, stroke = GRID, width = 1, dash = null) {
  return parent.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2)
    .attr("stroke", stroke).attr("stroke-width", width).attr("stroke-dasharray", dash);
}
function rowGroup(parent, key, aria) {
  return parent.append("g").attr("class", "row").attr("data-branch", key).attr("tabindex", 0).attr("aria-label", aria);
}
function spread(ys, gap = 15) {
  const pos = [];
  let prev = null;
  d3.range(ys.length).sort((a, b) => ys[a] - ys[b]).forEach((i) => {
    pos[i] = prev === null ? ys[i] : Math.max(ys[i], prev + gap);
    prev = pos[i];
  });
  return pos;
}

const num = (s) => (s == null || s.trim() === "" ? null : +s);
function period(eligible, completed) {
  if (eligible === null || completed === null) return { eligible, completed, rate: null, why: "missing" };
  if (eligible === 0) return { eligible, completed, rate: null, why: "zero denominator" };
  return { eligible, completed, rate: completed / eligible, why: "ok" };
}
function toRows(text) {
  return d3.csvParse(text.trim()).map((r) => ({
    branch: r.branch.trim(),
    before: period(num(r.eligible_before), num(r.completed_before)),
    after: period(num(r.eligible_after), num(r.completed_after)),
  }));
}
const fmtRate = (r) => (r === null ? DASH : fixed(r * 100) + "%");
const fmtPts = (p) => (p === null ? DASH : Math.abs(p) < EPS ? "0 pts" : (p > 0 ? "+" : MINUS) + fixed(Math.abs(p)) + " pts");
const fmtCount = (n) => (n === null ? DASH : n.toLocaleString("en-US"));
const changePts = (d) => (d.before.rate === null || d.after.rate === null ? null : (d.after.rate - d.before.rate) * 100);
// Highest first on the unrounded value; undefined last; ties alphabetical.
function sortBy(rows, key) {
  return rows.slice().sort((a, b) => {
    const ka = key(a), kb = key(b);
    if (ka === null || kb === null) return (ka === null) - (kb === null) || d3.ascending(a.branch, b.branch);
    return Math.abs(ka - kb) < EPS ? d3.ascending(a.branch, b.branch) : kb - ka;
  });
}
function drawTable(table, rows) {
  const head = ["Branch", "Eligible (earlier)", "Completed (earlier)", "Rate (earlier)", "Eligible (later)", "Completed (later)", "Rate (later)"];
  table.selectAll("*").remove();
  table.append("caption").text("Original counts and derived rates (completed ÷ eligible)").style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(head).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td")
    .data((d) => [d.branch, fmtCount(d.before.eligible), fmtCount(d.before.completed), fmtRate(d.before.rate),
      fmtCount(d.after.eligible), fmtCount(d.after.completed), fmtRate(d.after.rate)])
    .join("td").text((v) => v);
}
function drawSlopegraph(svg, input) {
  const rows = input.slice().sort((a, b) => d3.ascending(a.branch, b.branch));
  const drawn = rows.filter((d) => d.before.rate !== null && d.after.rate !== null);
  const skipped = rows.filter((d) => !drawn.includes(d));
  const lx = 190, rx = 520, top = 56, plotH = 320;
  const y = d3.scaleLinear().domain([0, 1]).range([top + plotH, top]);
  let finding = "No branch has a rate in both quarters, so no lines are drawn.";
  if (drawn.length) {
    const big = drawn.slice().sort((a, b) => Math.abs(changePts(b)) - Math.abs(changePts(a)) || d3.ascending(a.branch, b.branch))[0];
    finding = \`\${big.branch} moved most, \${fmtRate(big.before.rate)} to \${fmtRate(big.after.rate)} (\${fmtPts(changePts(big))})\`;
    const ties = d3.groups(drawn, (d) => d.after.rate.toFixed(9)).map(([, v]) => v).filter((v) => v.length > 1);
    finding += ties.length ? \`; \${ties[0].map((d) => d.branch).join(" and ")} end tied at \${fmtRate(ties[0][0].after.rate)}.\` : ".";
  }
  const s = setup(svg, rx + 190, top + plotH + 60 + 16 * skipped.length, "Slopegraph of completion rate by branch, earlier and later quarter",
    \`Slopegraph on a common 0-100% scale, one line per branch from earlier to later quarter; green rises, orange-red falls. \${finding} Synthetic teaching data.\`);
  label(s, lx, 28, "Earlier quarter", { fill: TEXT_MUTE, anchor: "middle", weight: 600 });
  label(s, rx, 28, "Later quarter", { fill: TEXT_MUTE, anchor: "middle", weight: 600 });
  [0, 25, 50, 75, 100].forEach((t) => {
    hline(s, lx, y(t / 100), rx, y(t / 100));
    label(s, (lx + rx) / 2, y(t / 100) - 3, t + "%", { size: 10, fill: MUTE, anchor: "middle", mono: true });
  });
  hline(s, lx, top, lx, top + plotH, AXIS);
  hline(s, rx, top, rx, top + plotH, AXIS);
  const leftY = spread(drawn.map((d) => y(d.before.rate))), rightY = spread(drawn.map((d) => y(d.after.rate)));
  drawn.forEach((d, i) => {
    const pts = changePts(d), col = pts > EPS ? GAIN : pts < -EPS ? LOSS : MUTE;
    const g = rowGroup(s, d.branch, \`\${d.branch}: \${fmtRate(d.before.rate)} to \${fmtRate(d.after.rate)}, \${fmtPts(pts)}\`);
    hline(g, lx, y(d.before.rate), rx, y(d.after.rate), col, 2);
    g.append("circle").attr("cx", lx).attr("cy", y(d.before.rate)).attr("r", 4).attr("fill", col);
    g.append("circle").attr("cx", rx).attr("cy", y(d.after.rate)).attr("r", 4).attr("fill", col);
    label(g, lx - 12, leftY[i], \`\${d.branch}  \${fmtRate(d.before.rate)}\`, { anchor: "end", middle: true });
    label(g, rx + 12, rightY[i], \`\${fmtRate(d.after.rate)}  \${d.branch}  (\${fmtPts(pts)})\`, { middle: true });
  });
  skipped.forEach((d, i) => label(s, 20, top + plotH + 44 + 16 * i,
    \`\${d.branch}: no line, rate undefined (\${d.before.rate === null ? d.before.why : d.after.why}).\`, { size: 12, fill: TEXT_MUTE }));
  return finding;
}
const rows = toRows(document.getElementById("data").textContent);
document.getElementById("finding").textContent = drawSlopegraph(d3.select("#chart"), rows);
drawTable(d3.select("#data-table"), rows);
<\/script>
</body>
</html>
`,ov=`#!/usr/bin/env python3
"""Slopegraph of completion rate, earlier quarter to later quarter, by branch. Standard library only.

Usage: python3 slopegraph.py <input.csv> <output.svg>
Input columns: branch, eligible_before, completed_before, eligible_after, completed_after
(empty cell = missing; eligible 0 = zero denominator; both give an undefined rate: that branch gets no line and a note).
Both axes are the same 0-100% scale, so line steepness is the size of the change.
"""
import csv
import sys
from xml.sax.saxutils import escape

EPS = 1e-9
MINUS = "−"
DASH = "—"
INK, MUTE, TEXT_MUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"
GAIN, LOSS = "#00836f", "#b5441f"
SANS = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"


def fixed(x, dp=1):
    s = "%.*f" % (dp, abs(x) if abs(x) < EPS else x)
    return s.rstrip("0").rstrip(".") if "." in s else s


def esc(s):
    return escape(str(s), {'"': "&quot;"})


def text(x, y, s, size=13, fill=INK, anchor="start", weight=400, mono=False, baseline=None):
    extra = ' dominant-baseline="%s"' % baseline if baseline else ""
    return '<text x="%s" y="%s" font-size="%s" fill="%s" text-anchor="%s" font-weight="%s" font-family="%s"%s>%s</text>' % (
        fixed(x, 2), fixed(y, 2), size, fill, anchor, weight, esc(MONO if mono else SANS), extra, esc(s))


def svg_doc(width, height, title, desc, body):
    return ('<?xml version="1.0" encoding="UTF-8"?>\\n'
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" role="img" '
            'font-family="%s" font-size="13"><title>%s</title><desc>%s</desc>'
            '<rect width="%d" height="%d" fill="#ffffff"/>%s</svg>\\n'
            % (width, height, width, height, esc(SANS), esc(title), esc(desc), width, height, body))


def group(label, inner, **attrs):
    extra = "".join(' %s="%s"' % (k.replace("_", "-"), esc(v)) for k, v in attrs.items())
    return '<g class="row"%s tabindex="0" aria-label="%s">%s</g>' % (extra, esc(label), inner)


def line(x1, y1, x2, y2, stroke=GRID, width=1, dash=None):
    d = ' stroke-dasharray="%s"' % dash if dash else ""
    return '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>' % (
        fixed(x1, 2), fixed(y1, 2), fixed(x2, 2), fixed(y2, 2), stroke, width, d)


def run(draw):
    if len(sys.argv) < 3:
        sys.exit("usage: python3 %s <input.csv> <output.svg>" % sys.argv[0])
    svg, finding = draw(sys.argv[1], *sys.argv[3:])
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(svg)
    print(finding)


def num(cell):
    cell = (cell or "").strip()
    return None if cell == "" else int(cell)


def period(eligible, completed):
    if eligible is None or completed is None:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "missing"}
    if eligible == 0:
        return {"eligible": eligible, "completed": completed, "rate": None, "why": "zero denominator"}
    return {"eligible": eligible, "completed": completed, "rate": completed / eligible, "why": "ok"}


def read_rows(path):
    rows = []
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            rows.append({
                "branch": r["branch"].strip(),
                "before": period(num(r["eligible_before"]), num(r["completed_before"])),
                "after": period(num(r["eligible_after"]), num(r["completed_after"])),
            })
    return rows


def fmt_rate(rate):
    return DASH if rate is None else fixed(rate * 100) + "%"


def fmt_pts(p):
    if p is None:
        return DASH
    return "0 pts" if abs(p) < EPS else ("+" if p > 0 else MINUS) + fixed(abs(p)) + " pts"


def fmt_count(n):
    return DASH if n is None else "{:,}".format(n)


def change_pts(d):
    b, a = d["before"]["rate"], d["after"]["rate"]
    return None if b is None or a is None else (a - b) * 100


def sort_by(rows, key):
    """Highest first on the unrounded value; undefined last; ties alphabetical."""
    return sorted(rows, key=lambda d: (key(d) is None, 0 if key(d) is None else -round(key(d), 9), d["branch"]))


def spread(ys, gap=15):
    """Label positions: keep order, push apart to at least \`gap\`, then re-centre on the targets."""
    order = sorted(range(len(ys)), key=lambda i: ys[i])
    pos = {}
    prev = None
    for i in order:
        pos[i] = ys[i] if prev is None else max(ys[i], prev + gap)
        prev = pos[i]
    shift = (sum(ys) - sum(pos.values())) / len(ys) if ys else 0
    return [pos[i] + shift for i in range(len(ys))]


def draw(path, *_):
    rows = sorted(read_rows(path), key=lambda d: d["branch"])
    drawn = [d for d in rows if d["before"]["rate"] is not None and d["after"]["rate"] is not None]
    skipped = [d for d in rows if d not in drawn]
    lx, rx, top, plot_h = 190, 520, 56, 320
    width, height = rx + 190, top + plot_h + 60 + 16 * len(skipped)
    y = lambda r: top + (1 - r) * plot_h
    body = [text(lx, 28, "Earlier quarter", 13, TEXT_MUTE, "middle", 600), text(rx, 28, "Later quarter", 13, TEXT_MUTE, "middle", 600)]
    for t in (0, 25, 50, 75, 100):
        body.append(line(lx, y(t / 100), rx, y(t / 100), GRID))
        body.append(text((lx + rx) / 2, y(t / 100) - 3, "%d%%" % t, 10, MUTE, "middle", mono=True))
    body.append(line(lx, top, lx, top + plot_h, AXIS))
    body.append(line(rx, top, rx, top + plot_h, AXIS))
    left_y = spread([y(d["before"]["rate"]) for d in drawn])
    right_y = spread([y(d["after"]["rate"]) for d in drawn])
    for d, ly, ry in zip(drawn, left_y, right_y):
        b, a, pts = d["before"]["rate"], d["after"]["rate"], change_pts(d)
        col = GAIN if pts > EPS else LOSS if pts < -EPS else MUTE
        inner = line(lx, y(b), rx, y(a), col, 2)
        inner += '<circle cx="%d" cy="%s" r="4" fill="%s"/><circle cx="%d" cy="%s" r="4" fill="%s"/>' % (lx, fixed(y(b), 2), col, rx, fixed(y(a), 2), col)
        inner += text(lx - 12, ly, "%s  %s" % (d["branch"], fmt_rate(b)), 13, INK, "end", baseline="middle")
        inner += text(rx + 12, ry, "%s  %s  (%s)" % (fmt_rate(a), d["branch"], fmt_pts(pts)), 13, INK, "start", baseline="middle")
        body.append(group("%s: %s to %s, %s" % (d["branch"], fmt_rate(b), fmt_rate(a), fmt_pts(pts)), inner, data_branch=d["branch"]))
    for i, d in enumerate(skipped):
        why = d["before"]["why"] if d["before"]["rate"] is None else d["after"]["why"]
        body.append(text(20, top + plot_h + 44 + 16 * i, "%s: no line, rate undefined (%s)." % (d["branch"], why), 12, TEXT_MUTE))
    if drawn:
        big = max(drawn, key=lambda d: (round(abs(change_pts(d)), 9), -ord(d["branch"][0])))
        finding = "%s moved most, %s to %s (%s)" % (big["branch"], fmt_rate(big["before"]["rate"]), fmt_rate(big["after"]["rate"]), fmt_pts(change_pts(big)))
        ends = {}
        for d in drawn:
            ends.setdefault(round(d["after"]["rate"], 9), []).append(d["branch"])
        ties = [v for v in ends.values() if len(v) > 1]
        finding += "; %s end tied at %s." % (" and ".join(ties[0]), fmt_rate(next(d["after"]["rate"] for d in drawn if d["branch"] == ties[0][0]))) if ties else "."
    else:
        finding = "No branch has a rate in both quarters, so no lines are drawn."
    title = "Slopegraph of completion rate by branch, earlier and later quarter"
    desc = "Slopegraph on a common 0-100% scale, one line per branch from earlier to later quarter; green rises, orange-red falls. " + finding + " Synthetic teaching data."
    return svg_doc(width, height, title, desc, "".join(body)), finding


if __name__ == "__main__":
    run(draw)
`,sv='# Slopegraph in Excel (native chart)\n\nExcel has no slopegraph type, but a line chart with two categories and one series per branch is one. Both points sit on one 0–100% axis.\n\n1. Paste `branches-quarterly.csv` into a sheet. Columns: A `branch`, B `eligible_before`, C `completed_before`, D `eligible_after`, E `completed_after`. Leave missing cells empty.\n2. F `rate_before`: `=IF(OR(B2="",C2="",B2=0),NA(),C2/B2)`. G `rate_after`: `=IF(OR(D2="",E2="",D2=0),NA(),E2/D2)`. `NA()` for an empty cell or a zero denominator, never 0.\n3. H `change_pts`: `=IF(OR(ISNA(F2),ISNA(G2)),NA(),(G2-F2)*100)`.\n4. Arrange the chart data in a second block with the two quarters as rows and the branches as columns: J1 empty, K1:N1 the branch names (`=A2` ... `=A5`), J2 "Earlier quarter", J3 "Later quarter", K2 `=F2`, K3 `=G2`, L2 `=F3`, L3 `=G3`, and so on (or paste F:G with Paste Special > Transpose).\n5. Select J1:N3, Insert > Line with Markers. Excel plots each column as one series, which is one line per branch.\n6. Value axis: Minimum 0, Maximum 1, Major unit 0.25, number format `0%`. The same axis serves both quarters, so line steepness is the size of the change. Category axis: Axis Position "On tick marks" so the points sit at the plot edges.\n7. Colour by direction by hand per series: green for a positive `change_pts`, orange-red for a negative, gray for zero. Excel cannot colour a line from a formula. Delete the legend.\n8. Direct labels: on the first point of each series Add Data Label > Left, on the last point > Right, with Value From Cells pointing to helper cells such as `=A2&"  "&TEXT(F2,"0%")` for the left and `=TEXT(G2,"0%")&"  "&A2&"  ("&TEXT(H2,"+0;−0;0")&" pts)"` for the right.\n9. Where two labels collide (Cedar and Dune both end at 75%), drag one label up or down by hand; Excel has no automatic label separation.\n10. A branch with `#N/A` in either quarter draws no line. Say so in a note under the chart: "Birch: no line, rate undefined (zero denominator)." Add a chart title and alt text.\n\n## What Excel cannot do natively\n\n- It cannot move colliding labels apart; step 9 is manual.\n- It cannot colour a line by the sign of its change; step 7 is manual and must be redone when the data changes.\n- It cannot draw a labelled gap for a missing rate; `NA()` simply removes the line.\n',cv=t({default:()=>mv}),lv=()=>L(`dumbbell`,{question:`who-changed`}),uv=()=>yp(Sp(b1,lg().branches),lv().sort),dv=new WeakMap;function fv(e,t,n){let r=dv.get(e);if(r)r.opts=t;else{let r={opts:t};if(dv.set(e,r),!t.static){let t=!1,i=dg(()=>{e.isConnected?(t=!0,n(e,r.opts)):t&&i()})}}n(e,t)}var pv=(e,t)=>m0(o0(e),b1,lv(),{width:t.width,duration:t.static?0:void 0}),mv={chapter:2,slug:`who-changed`,entries:[{slug:`slopegraph`,renderMain:(e,t)=>fv(e,t,pv),renderFlawed:(e,t)=>h0(e,t),renderFixed:(e,t)=>m0(o0(e),b1,{...lv(),unit:`rate`,filter:{branches:[]}},{width:t.width,duration:0}),flawedCaption:`Ranks only: Birch climbs two places and Dune falls two, Alder and Cedar sit still, and Cedar and Dune's tie at 75% is split alphabetically.`,fixedCaption:`The same branches with their rates on one 0–100% scale: Birch's climb is six times Alder's, Dune's fall is small, Alder and Cedar rise the same five points.`,altText:()=>r0(uv(),lv().unit),summary:()=>i0(uv()),renderTable:e=>b0(e,b1,lv()),downloads:[{label:`Data (CSV, raw)`,filename:`branches-quarterly.csv`,mime:`text/csv`,content:()=>y1},{label:`Chart (SVG)`,filename:`slopegraph.svg`,mime:`image/svg+xml`,content:function(){let e=document.createElement(`div`);return m0(o0(e),b1,lv(),{width:720,duration:0}),hm(o0(e),`Slopegraph of completion rate by branch, earlier and later quarter`,r0(uv(),lv().unit),`Synthetic teaching data (branches-quarterly.csv). Rate = completed ÷ eligible; earlier and later are separate quarters.`)}},{label:`D3 example (HTML)`,filename:`slopegraph-d3.html`,mime:`text/html`,content:()=>av},{label:`Python example`,filename:`slopegraph.py`,mime:`text/x-python`,content:()=>ov},{label:`Excel steps`,filename:`excel-steps.md`,mime:`text/markdown`,content:()=>sv}]}]},hv=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Line chart: daily completed cases by branch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 960px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.85rem; }
  th, td { border: 1px solid #ccc; padding: 0.2rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Daily completed cases by branch</h1>
<p>Synthetic data. A day with no report is a gap in the line, never a zero.</p>
<svg id="chart"></svg>
<p id="finding"></p>
<table id="data-table"></table>

<!-- To use other data, replace the contents of this block with a CSV in the same columns. An empty cell is missing, not zero. -->
<script type="text/csv" id="data">
date,Alder,Birch,Cedar,Dune
2026-01-05,47,9,97,23
2026-01-06,44,13,106,19
2026-01-07,49,13,110,32
2026-01-08,44,10,116,25
2026-01-09,39,13,110,14
2026-01-10,9,6,35,11
2026-01-11,14,5,32,7
2026-01-12,39,9,107,30
2026-01-13,43,16,110,31
2026-01-14,39,15,115,35
2026-01-15,47,17,115,32
2026-01-16,34,12,102,23
2026-01-17,16,6,33,10
2026-01-18,13,4,29,10
2026-01-19,38,13,111,20
2026-01-20,42,16,111,25
2026-01-21,43,18,89,25
2026-01-22,45,12,100,31
2026-01-23,33,14,81,17
2026-01-24,18,8,43,12
2026-01-25,4,4,33,7
2026-01-26,34,8,96,20
2026-01-27,44,11,94,20
2026-01-28,43,10,90,35
2026-01-29,41,17,94,30
2026-01-30,38,11,87,21
2026-01-31,18,3,45,8
2026-02-01,11,9,35,9
2026-02-02,49,12,96,27
2026-02-03,37,14,104,24
2026-02-04,42,16,100,33
2026-02-05,46,11,100,37
2026-02-06,36,11,92,28
2026-02-07,12,5,30,12
2026-02-08,11,2,22,8
2026-02-09,41,6,120,27
2026-02-10,37,8,109,34
2026-02-11,37,18,109,32
2026-02-12,33,12,105,23
2026-02-13,44,12,100,21
2026-02-14,11,4,49,15
2026-02-15,17,5,35,7
2026-02-16,40,15,92,27
2026-02-17,50,18,102,27
2026-02-18,5,1,17,6
2026-02-19,61,18,133,40
2026-02-20,33,18,101,30
2026-02-21,14,3,37,7
2026-02-22,15,6,30,7
2026-02-23,43,7,117,27
2026-02-24,55,13,95,24
2026-02-25,40,13,99,36
2026-02-26,36,16,84,25
2026-02-27,36,8,97,25
2026-02-28,19,4,40,9
2026-03-01,12,8,24,5
2026-03-02,40,9,98,23
2026-03-03,39,17,108,24
2026-03-04,48,13,97,23
2026-03-05,51,13,102,23
2026-03-06,37,13,92,27
2026-03-07,17,8,39,12
2026-03-08,8,5,31,5
2026-03-09,39,10,95,28
2026-03-10,37,8,113,25
2026-03-11,55,15,,36
2026-03-12,40,8,89,26
2026-03-13,40,16,95,20
2026-03-14,16,7,43,8
2026-03-15,10,4,36,9
2026-03-16,35,16,102,29
2026-03-17,48,10,115,35
2026-03-18,39,17,107,22
2026-03-19,43,11,101,29
2026-03-20,36,16,84,30
2026-03-21,14,6,46,6
2026-03-22,16,3,36,7
2026-03-23,35,9,92,24
2026-03-24,41,15,97,28
2026-03-25,34,15,106,27
2026-03-26,41,16,109,26
2026-03-27,34,11,98,21
2026-03-28,16,4,34,17
2026-03-29,9,1,31,10
2026-03-30,34,11,105,25
2026-03-31,48,16,101,30
2026-04-01,37,10,108,32
2026-04-02,46,10,112,27
2026-04-03,31,10,89,21
2026-04-04,18,3,29,8
2026-04-05,11,3,31,3
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const EPS = 1e-9, MINUS = "−", DASH = "—";
const INK = "#111111", MUTE = "#767676", TEXT_MUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd", GAIN = "#00836f", LOSS = "#b5441f";
const SANS = "'Schibsted Grotesk', system-ui, sans-serif", MONO = "'IBM Plex Mono', ui-monospace, monospace";

const fixed = (x, dp = 1) => {
  const s = (Math.abs(x) < EPS ? 0 : x).toFixed(dp);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\\.$/, "") : s;
};

function setup(svg, w, h, title, desc) {
  svg.selectAll("*").remove();
  svg.attr("viewBox", \`0 0 \${w} \${h}\`).attr("width", w).attr("height", h).attr("role", "img")
    .attr("font-family", SANS).attr("font-size", 13);
  svg.append("title").text(title);
  svg.append("desc").text(desc);
  svg.append("rect").attr("width", w).attr("height", h).attr("fill", "#fff");
  return svg;
}
function label(parent, x, y, s, o = {}) {
  return parent.append("text").attr("x", x).attr("y", y).attr("font-size", o.size ?? 13).attr("fill", o.fill ?? INK)
    .attr("text-anchor", o.anchor ?? "start").attr("font-weight", o.weight ?? 400)
    .attr("font-family", o.mono ? MONO : SANS).attr("dominant-baseline", o.middle ? "middle" : null).text(s);
}
function hline(parent, x1, y1, x2, y2, stroke = GRID, width = 1, dash = null) {
  return parent.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2)
    .attr("stroke", stroke).attr("stroke-width", width).attr("stroke-dasharray", dash);
}
function rowGroup(parent, key, aria) {
  return parent.append("g").attr("class", "row").attr("data-branch", key).attr("tabindex", 0).attr("aria-label", aria);
}
function spread(ys, gap = 15) {
  const pos = [];
  let prev = null;
  d3.range(ys.length).sort((a, b) => ys[a] - ys[b]).forEach((i) => {
    pos[i] = prev === null ? ys[i] : Math.max(ys[i], prev + gap);
    prev = pos[i];
  });
  return pos;
}

const RAMP = ["#d3ebe4", "#9ad0c3", "#56a898", "#1b7f6b", "#00493c"];
const parseDate = d3.utcParse("%Y-%m-%d"), fmtDay = d3.utcFormat("%-d %b");
const weekdayOf = (d) => (d.getUTCDay() + 6) % 7; // Monday = 0
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// An empty cell is null (missing), never 0.
function toDaily(text) {
  const rows = d3.csvParse(text.trim());
  const names = rows.columns.slice(1);
  return {
    names,
    dates: rows.map((r) => parseDate(r.date.trim())),
    vals: Object.fromEntries(names.map((n) => [n, rows.map((r) => (r[n] == null || r[n].trim() === "" ? null : +r[n]))])),
  };
}
const reported = (s) => s.filter((v) => v !== null);
const niceMax = (m) => { const step = m > 40 ? 20 : 5; return Math.max(step, Math.ceil(m / step) * step); };
// The day with the lowest total over days on which every branch reported.
function outageIndex(d) {
  const full = d3.range(d.dates.length).filter((i) => d.names.every((k) => d.vals[k][i] !== null));
  return full.length ? d3.least(full, (i) => d3.sum(d.names, (k) => d.vals[k][i])) : null;
}
function typicalSameWeekday(d, idx) {
  const t = d3.range(d.dates.length)
    .filter((i) => i !== idx && weekdayOf(d.dates[i]) === weekdayOf(d.dates[idx]) && d.names.every((k) => d.vals[k][i] !== null))
    .map((i) => d3.sum(d.names, (k) => d.vals[k][i]));
  return t.length ? d3.mean(t) : null;
}
const monthTicks = (dates) => d3.range(dates.length).filter((i) => i === 0 || dates[i].getUTCDate() === 1);
const missingDays = (d) => d.names.flatMap((k) => d.vals[k].map((v, i) => (v === null ? { k, i } : null)).filter(Boolean));

// Draw one branch's line: it breaks at every missing day (defined), and a lone point gets a dot.
function drawLine(g, s, x, y, color, width = 1.6) {
  const path = d3.line().defined((i) => s[i] !== null).x(x).y((i) => y(s[i]));
  g.append("path").attr("d", path(d3.range(s.length))).attr("fill", "none").attr("stroke", color)
    .attr("stroke-width", width).attr("stroke-linejoin", "round");
  d3.range(s.length).filter((i) => s[i] !== null && (i === 0 || s[i - 1] === null) && (i === s.length - 1 || s[i + 1] === null))
    .forEach((i) => g.append("circle").attr("cx", x(i)).attr("cy", y(s[i])).attr("r", 2).attr("fill", color));
}
// Dashed guide at every missing day, with a hollow dot at each end of the broken line.
function drawGaps(g, s, x, y, top, base) {
  s.forEach((v, i) => {
    if (v !== null) return;
    hline(g, x(i), top, x(i), base, LOSS, 1.2, "4 3");
    [i - 1, i + 1].filter((j) => j >= 0 && j < s.length && s[j] !== null).forEach((j) =>
      g.append("circle").attr("cx", x(j)).attr("cy", y(s[j])).attr("r", 3.5).attr("fill", "#fff").attr("stroke", LOSS).attr("stroke-width", 1.5));
  });
}
function drawAxisTicks(g, d, x, base, size = 11) {
  monthTicks(d.dates).forEach((i) => {
    hline(g, x(i), base, x(i), base + 4, AXIS);
    label(g, x(i), base + size + 7, fmtDay(d.dates[i]), { size, fill: TEXT_MUTE, anchor: i === 0 ? "start" : "middle", mono: true });
  });
}
function dailyTable(table, d) {
  table.selectAll("*").remove();
  table.append("caption").text("Daily completed cases (synthetic). “no report” is a day with no number, not a zero.").style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(["Date", ...d.names]).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(d3.range(d.dates.length)).join("tr").selectAll("td")
    .data((i) => [fmtDay(d.dates[i]), ...d.names.map((k) => (d.vals[k][i] === null ? "no report" : d.vals[k][i]))])
    .join("td").text((v) => v);
}
function drawLineChart(svg, d) {
  const n = d.dates.length, left = 56, plotW = 760, right = 90, top = 50, plotH = 280, base = top + plotH;
  const ymax = niceMax(d3.max(d.names, (k) => d3.max(reported(d.vals[k]))));
  const x = (i) => left + (i / Math.max(n - 1, 1)) * plotW;
  const y = d3.scaleLinear().domain([0, ymax]).range([base, top]);
  const gaps = missingDays(d), oi = outageIndex(d);
  let finding = gaps.length
    ? \`\${gaps[0].k} has no report on \${fmtDay(d.dates[gaps[0].i])}, so the line breaks there instead of dropping to 0 (\${reported(d.vals[gaps[0].k]).length} of \${n} days reported).\`
    : "Every branch reported every day.";
  if (oi !== null) {
    const typ = typicalSameWeekday(d, oi);
    finding += \` Outage on \${fmtDay(d.dates[oi])}: \${d3.sum(d.names, (k) => d.vals[k][oi])} cases across all branches\` +
      (typ ? \` against about \${Math.round(typ)} on a typical \${WEEKDAYS[weekdayOf(d.dates[oi])]}.\` : ".");
  }
  const s = setup(svg, left + plotW + right, base + 56, "Daily completed cases by branch, line chart",
    \`Line chart of daily completed cases, \${fmtDay(d.dates[0])} to \${fmtDay(d.dates[n - 1])}, vertical axis from zero, one line per branch labelled at its right end. \${finding} Synthetic data.\`);
  d3.range(0, ymax + 1, ymax / 4).forEach((t) => {
    hline(s, left, y(t), left + plotW, y(t), t === 0 ? AXIS : GRID);
    label(s, left - 8, y(t), t, { size: 11, fill: TEXT_MUTE, anchor: "end", mono: true, middle: true });
  });
  drawAxisTicks(s, d, x, base);
  label(s, left, base + 42, "Completed cases per day · synthetic data · the axis starts at zero", { size: 12, fill: TEXT_MUTE });
  if (oi !== null) {
    hline(s, x(oi), top, x(oi), base, MUTE, 1, "1 3");
    label(s, x(oi) + 5, top + 8, \`Outage, \${fmtDay(d.dates[oi])}\`, { size: 11, fill: TEXT_MUTE });
  }
  const lasts = Object.fromEntries(d.names.map((k) => [k, d3.max(d3.range(n).filter((i) => d.vals[k][i] !== null))]));
  const labelY = spread(d.names.map((k) => y(d.vals[k][lasts[k]])));
  d.names.forEach((k, j) => {
    const sr = d.vals[k], col = gaps.some((g) => g.k === k) ? INK : MUTE, r = reported(sr);
    const miss = d3.range(n).filter((i) => sr[i] === null).map((i) => fmtDay(d.dates[i]));
    const g = rowGroup(s, k, \`\${k}: \${r.length} of \${n} days reported, from \${d3.min(r)} to \${d3.max(r)} cases a day\${miss.length ? "; no report on " + miss.join(", ") : ""}\`);
    drawLine(g, sr, x, y, col);
    drawGaps(g, sr, x, y, top, base);
    label(g, x(lasts[k]) + 8, labelY[j], k, { weight: col === INK ? 600 : 400, fill: col, middle: true });
  });
  gaps.forEach((g) => label(s, x(g.i), top - 8, \`No report: \${g.k}, \${fmtDay(d.dates[g.i])}\`, { size: 11, fill: LOSS, anchor: "middle", weight: 600 }));
  return finding;
}
const data = toDaily(document.getElementById("data").textContent);
document.getElementById("finding").textContent = drawLineChart(d3.select("#chart"), data);
dailyTable(d3.select("#data-table"), data);
<\/script>
</body>
</html>
`,gv=`#!/usr/bin/env python3
"""Line chart of daily completed cases per branch; a missing day is a gap, never a zero. Standard library only.

Usage: python3 line-chart.py <input.csv> <output.svg>
Input columns: date (yyyy-mm-dd), then one column per branch. An empty cell is a day with no report:
the line breaks there and a dashed "No report" guide marks the date.
"""
import csv
import sys
from xml.sax.saxutils import escape

EPS = 1e-9
MINUS = "−"
DASH = "—"
INK, MUTE, TEXT_MUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"
GAIN, LOSS = "#00836f", "#b5441f"
SANS = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"


def fixed(x, dp=1):
    s = "%.*f" % (dp, abs(x) if abs(x) < EPS else x)
    return s.rstrip("0").rstrip(".") if "." in s else s


def esc(s):
    return escape(str(s), {'"': "&quot;"})


def text(x, y, s, size=13, fill=INK, anchor="start", weight=400, mono=False, baseline=None):
    extra = ' dominant-baseline="%s"' % baseline if baseline else ""
    return '<text x="%s" y="%s" font-size="%s" fill="%s" text-anchor="%s" font-weight="%s" font-family="%s"%s>%s</text>' % (
        fixed(x, 2), fixed(y, 2), size, fill, anchor, weight, esc(MONO if mono else SANS), extra, esc(s))


def svg_doc(width, height, title, desc, body):
    return ('<?xml version="1.0" encoding="UTF-8"?>\\n'
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" role="img" '
            'font-family="%s" font-size="13"><title>%s</title><desc>%s</desc>'
            '<rect width="%d" height="%d" fill="#ffffff"/>%s</svg>\\n'
            % (width, height, width, height, esc(SANS), esc(title), esc(desc), width, height, body))


def group(label, inner, **attrs):
    extra = "".join(' %s="%s"' % (k.replace("_", "-"), esc(v)) for k, v in attrs.items())
    return '<g class="row"%s tabindex="0" aria-label="%s">%s</g>' % (extra, esc(label), inner)


def line(x1, y1, x2, y2, stroke=GRID, width=1, dash=None):
    d = ' stroke-dasharray="%s"' % dash if dash else ""
    return '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>' % (
        fixed(x1, 2), fixed(y1, 2), fixed(x2, 2), fixed(y2, 2), stroke, width, d)


def run(draw):
    if len(sys.argv) < 3:
        sys.exit("usage: python3 %s <input.csv> <output.svg>" % sys.argv[0])
    svg, finding = draw(sys.argv[1], *sys.argv[3:])
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(svg)
    print(finding)
import datetime

RAMP = ["#d3ebe4", "#9ad0c3", "#56a898", "#1b7f6b", "#00493c"]


def read_daily(path):
    """dates, names, values: an empty cell is None (missing), never 0."""
    with open(path, newline="", encoding="utf-8") as f:
        rd = csv.DictReader(f)
        names = [n for n in rd.fieldnames if n != "date"]
        dates, vals = [], {n: [] for n in names}
        for r in rd:
            dates.append(datetime.date.fromisoformat(r["date"].strip()))
            for n in names:
                c = (r[n] or "").strip()
                vals[n].append(None if c == "" else int(float(c)))
    return dates, names, vals


def fmt_day(d):
    return "%d %s" % (d.day, d.strftime("%b"))


def reported(s):
    return [v for v in s if v is not None]


def segments(s):
    """Runs of consecutive reported indices: the line breaks wherever a day has no report."""
    out, cur = [], []
    for i, v in enumerate(s):
        if v is None:
            if cur:
                out.append(cur)
            cur = []
        else:
            cur.append(i)
    if cur:
        out.append(cur)
    return out


def outage_index(names, vals):
    """The day with the lowest total over days on which every branch reported (None if no such day)."""
    n = len(vals[names[0]])
    full = [i for i in range(n) if all(vals[k][i] is not None for k in names)]
    return min(full, key=lambda i: sum(vals[k][i] for k in names)) if full else None


def typical_same_weekday(dates, names, vals, idx):
    """Mean all-branch total on the other days with the same weekday where every branch reported."""
    t = [sum(vals[k][i] for k in names) for i in range(len(dates))
         if i != idx and dates[i].weekday() == dates[idx].weekday() and all(vals[k][i] is not None for k in names)]
    return sum(t) / len(t) if t else None


def month_ticks(dates):
    return [i for i, d in enumerate(dates) if i == 0 or d.day == 1]


def nice_max(m):
    step = 20 if m > 40 else 5
    return max(step, -(-m // step) * step)


def line_paths(s, x, y, color, width=1.6):
    out = ""
    for seg in segments(s):
        if len(seg) == 1:
            out += '<circle cx="%s" cy="%s" r="2" fill="%s"/>' % (fixed(x(seg[0]), 2), fixed(y(s[seg[0]]), 2), color)
        else:
            d = "M" + "L".join("%s,%s" % (fixed(x(i), 2), fixed(y(s[i]), 2)) for i in seg)
            out += '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linejoin="round"/>' % (d, color, width)
    return out


def gap_marks(s, x, y, top, base, label=True, size=11):
    """Dashed guide at every missing day, with a dot at each end of the broken line."""
    out = ""
    for i, v in enumerate(s):
        if v is None:
            out += line(x(i), top, x(i), base, LOSS, 1.2, "4 3")
            if label:
                out += text(x(i), top - 6, "No report", size, LOSS, "middle", 600)
            for j in (i - 1, i + 1):
                if 0 <= j < len(s) and s[j] is not None:
                    out += '<circle cx="%s" cy="%s" r="3.5" fill="#ffffff" stroke="%s" stroke-width="1.5"/>' % (fixed(x(j), 2), fixed(y(s[j]), 2), LOSS)
    return out


def spread(ys, gap=15):
    """End-label positions: keep the order, push apart to at least \`gap\`."""
    pos, prev = {}, None
    for i in sorted(range(len(ys)), key=lambda i: ys[i]):
        pos[i] = ys[i] if prev is None else max(ys[i], prev + gap)
        prev = pos[i]
    return [pos[i] for i in range(len(ys))]


def draw(path, *_):
    dates, names, vals = read_daily(path)
    n = len(dates)
    left, right, top, plot_h, plot_w = 56, 90, 50, 280, 760
    width, base = left + plot_w + right, top + plot_h
    ymax = nice_max(max(max(reported(vals[k]), default=0) for k in names))
    x = lambda i: left + i / max(n - 1, 1) * plot_w
    y = lambda v: base - v / ymax * plot_h
    body = []
    for t in range(0, ymax + 1, ymax // 4):
        body.append(line(left, y(t), left + plot_w, y(t), AXIS if t == 0 else GRID))
        body.append(text(left - 8, y(t), str(t), 11, TEXT_MUTE, "end", mono=True, baseline="middle"))
    for i in month_ticks(dates):
        body.append(line(x(i), base, x(i), base + 5, AXIS))
        body.append(text(x(i), base + 20, fmt_day(dates[i]), 11, TEXT_MUTE, "start" if i == 0 else "middle", mono=True))
    body.append(text(left, base + 42, "Completed cases per day · synthetic data · the axis starts at zero", 12, TEXT_MUTE))
    oi = outage_index(names, vals)
    if oi is not None:
        body.append(line(x(oi), top, x(oi), base, MUTE, 1, "1 3"))
        body.append(text(x(oi) + 5, top + 8, "Outage, %s" % fmt_day(dates[oi]), 11, TEXT_MUTE, "start"))
    gaps = [(k, i) for k in names for i, v in enumerate(vals[k]) if v is None]
    lasts = {k: max(i for i, v in enumerate(vals[k]) if v is not None) for k in names}
    label_y = dict(zip(names, spread([y(vals[k][lasts[k]]) for k in names])))
    for k in names:
        s = vals[k]
        col = INK if any(g[0] == k for g in gaps) else MUTE
        inner = line_paths(s, x, y, col) + gap_marks(s, x, y, top, base, label=False)
        inner += text(x(lasts[k]) + 8, label_y[k], k, 13, col, "start", 600 if col == INK else 400, baseline="middle")
        r = reported(s)
        body.append(group("%s: %d of %d days reported, from %d to %d cases a day%s" % (
            k, len(r), n, min(r), max(r), "; no report on " + ", ".join(fmt_day(dates[i]) for i in range(n) if s[i] is None) if len(r) < n else ""),
            inner, data_branch=k))
    for k, i in gaps:
        body.append(text(x(i), top - 8, "No report: %s, %s" % (k, fmt_day(dates[i])), 11, LOSS, "middle", 600))
    if gaps:
        k, i = gaps[0]
        finding = "%s has no report on %s, so the line breaks there instead of dropping to 0 (%d of %d days reported)." % (k, fmt_day(dates[i]), len(reported(vals[k])), n)
    else:
        finding = "Every branch reported every day."
    if oi is not None:
        tot = sum(vals[k][oi] for k in names)
        typ = typical_same_weekday(dates, names, vals, oi)
        finding += " Outage on %s: %d cases across all branches%s." % (fmt_day(dates[oi]), tot, " against about %d on a typical %s" % (round(typ), dates[oi].strftime("%A")) if typ else "")
    title = "Daily completed cases by branch, line chart"
    desc = "Line chart of daily completed cases, %s to %s, vertical axis from zero, one line per branch labelled at its right end. %s Synthetic data." % (fmt_day(dates[0]), fmt_day(dates[-1]), finding)
    return svg_doc(left + plot_w + right, base + 56, title, desc, "".join(body)), finding


if __name__ == "__main__":
    run(draw)
`,_v='# Line chart in Excel (native chart)\n\nExcel has a native line chart. The one setting that decides whether a missing day is honest is "Hidden and Empty Cells".\n\n1. Paste `daily-cases.csv` into a sheet. Columns: A `date`, B `Alder`, C `Birch`, D `Cedar`, E `Dune`. Leave the missing cell (Cedar, 2026-03-11) empty. Do not type 0 and do not fill it down.\n2. Make column A real dates: select A2:A92, Data > Text to Columns > Finish, or format as Short Date.\n3. Select A1:E92, Insert > Line (the plain Line, not Stacked). Excel treats the dates as a time axis.\n4. Right-click the chart > Select Data > Hidden and Empty Cells > choose **Gaps** (not "Zero", not "Connect data points with line"). The line now breaks at 11 Mar.\n5. If a cell contains a formula, return `NA()` instead of `""` for a missing value: `=IF(B2="",NA(),B2)`. An empty string is plotted as zero. A `#N/A` is skipped; in Excel 365 also tick "Show #N/A as an empty cell" in the same dialog so it breaks the line.\n6. Vertical axis: Minimum 0, Maximum 140 (fixed), Major unit 20. Horizontal axis: Date axis, Major unit 1 month, number format `d mmm`.\n7. Formatting: one thin line per series, Cedar dark, the others gray. Delete the legend and label the line ends: click the last point of a series > Add Data Label > Series Name, position Right.\n8. Missing-day marker. Add a helper column F `no_report`: `=IF(D2="",MAX($B$2:$E$92),NA())`. Add it as a series (Select Data > Add), change its type to **Column** (Combo chart), set gap width to 0 and its fill to none with a dashed orange-red outline, or use a Scatter series with an error bar down to zero. Label it "No report" with one data label (Value From Cells > a cell that contains `No report: Cedar, 11 Mar`).\n9. Outage annotation: add a text box on the chart ("Outage, 18 Feb"), or a second helper series `outage`: `=IF(A2=DATE(2026,2,18),MAX($B$2:$E$92),NA())` drawn as a column with a dotted outline.\n10. Weekly view: add `week_start` `=A2-WEEKDAY(A2,3)` and build a PivotTable with `week_start` as rows and the **Average** of each branch as values. Excel\'s Average ignores empty cells, so the missing day is left out of the average. Add a count: **Count** of Cedar gives the days reported per week (6 for the week of 9 Mar). Chart the PivotChart as a line.\n11. Axis title "Completed cases per day (synthetic)". Add a chart title and alt text.\n\n## What Excel cannot do natively\n\n- A dashed vertical guide with a text label at a missing day needs the helper series in step 8; Excel does not draw one for gaps on its own.\n- The gap setting is per chart, so if you copy the chart to a new workbook check Hidden and Empty Cells again; some chart types default to Zero.\n',vv=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Small multiples: daily completed cases by branch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 960px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.85rem; }
  th, td { border: 1px solid #ccc; padding: 0.2rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Daily completed cases, one panel per branch</h1>
<p>Synthetic data. Every panel shares one vertical scale from zero; a missing day is a gap.</p>
<svg id="chart"></svg>
<p id="finding"></p>
<table id="data-table"></table>

<!-- To use other data, replace the contents of this block with a CSV in the same columns. An empty cell is missing, not zero. -->
<script type="text/csv" id="data">
date,Alder,Birch,Cedar,Dune
2026-01-05,47,9,97,23
2026-01-06,44,13,106,19
2026-01-07,49,13,110,32
2026-01-08,44,10,116,25
2026-01-09,39,13,110,14
2026-01-10,9,6,35,11
2026-01-11,14,5,32,7
2026-01-12,39,9,107,30
2026-01-13,43,16,110,31
2026-01-14,39,15,115,35
2026-01-15,47,17,115,32
2026-01-16,34,12,102,23
2026-01-17,16,6,33,10
2026-01-18,13,4,29,10
2026-01-19,38,13,111,20
2026-01-20,42,16,111,25
2026-01-21,43,18,89,25
2026-01-22,45,12,100,31
2026-01-23,33,14,81,17
2026-01-24,18,8,43,12
2026-01-25,4,4,33,7
2026-01-26,34,8,96,20
2026-01-27,44,11,94,20
2026-01-28,43,10,90,35
2026-01-29,41,17,94,30
2026-01-30,38,11,87,21
2026-01-31,18,3,45,8
2026-02-01,11,9,35,9
2026-02-02,49,12,96,27
2026-02-03,37,14,104,24
2026-02-04,42,16,100,33
2026-02-05,46,11,100,37
2026-02-06,36,11,92,28
2026-02-07,12,5,30,12
2026-02-08,11,2,22,8
2026-02-09,41,6,120,27
2026-02-10,37,8,109,34
2026-02-11,37,18,109,32
2026-02-12,33,12,105,23
2026-02-13,44,12,100,21
2026-02-14,11,4,49,15
2026-02-15,17,5,35,7
2026-02-16,40,15,92,27
2026-02-17,50,18,102,27
2026-02-18,5,1,17,6
2026-02-19,61,18,133,40
2026-02-20,33,18,101,30
2026-02-21,14,3,37,7
2026-02-22,15,6,30,7
2026-02-23,43,7,117,27
2026-02-24,55,13,95,24
2026-02-25,40,13,99,36
2026-02-26,36,16,84,25
2026-02-27,36,8,97,25
2026-02-28,19,4,40,9
2026-03-01,12,8,24,5
2026-03-02,40,9,98,23
2026-03-03,39,17,108,24
2026-03-04,48,13,97,23
2026-03-05,51,13,102,23
2026-03-06,37,13,92,27
2026-03-07,17,8,39,12
2026-03-08,8,5,31,5
2026-03-09,39,10,95,28
2026-03-10,37,8,113,25
2026-03-11,55,15,,36
2026-03-12,40,8,89,26
2026-03-13,40,16,95,20
2026-03-14,16,7,43,8
2026-03-15,10,4,36,9
2026-03-16,35,16,102,29
2026-03-17,48,10,115,35
2026-03-18,39,17,107,22
2026-03-19,43,11,101,29
2026-03-20,36,16,84,30
2026-03-21,14,6,46,6
2026-03-22,16,3,36,7
2026-03-23,35,9,92,24
2026-03-24,41,15,97,28
2026-03-25,34,15,106,27
2026-03-26,41,16,109,26
2026-03-27,34,11,98,21
2026-03-28,16,4,34,17
2026-03-29,9,1,31,10
2026-03-30,34,11,105,25
2026-03-31,48,16,101,30
2026-04-01,37,10,108,32
2026-04-02,46,10,112,27
2026-04-03,31,10,89,21
2026-04-04,18,3,29,8
2026-04-05,11,3,31,3
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const EPS = 1e-9, MINUS = "−", DASH = "—";
const INK = "#111111", MUTE = "#767676", TEXT_MUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd", GAIN = "#00836f", LOSS = "#b5441f";
const SANS = "'Schibsted Grotesk', system-ui, sans-serif", MONO = "'IBM Plex Mono', ui-monospace, monospace";

const fixed = (x, dp = 1) => {
  const s = (Math.abs(x) < EPS ? 0 : x).toFixed(dp);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\\.$/, "") : s;
};

function setup(svg, w, h, title, desc) {
  svg.selectAll("*").remove();
  svg.attr("viewBox", \`0 0 \${w} \${h}\`).attr("width", w).attr("height", h).attr("role", "img")
    .attr("font-family", SANS).attr("font-size", 13);
  svg.append("title").text(title);
  svg.append("desc").text(desc);
  svg.append("rect").attr("width", w).attr("height", h).attr("fill", "#fff");
  return svg;
}
function label(parent, x, y, s, o = {}) {
  return parent.append("text").attr("x", x).attr("y", y).attr("font-size", o.size ?? 13).attr("fill", o.fill ?? INK)
    .attr("text-anchor", o.anchor ?? "start").attr("font-weight", o.weight ?? 400)
    .attr("font-family", o.mono ? MONO : SANS).attr("dominant-baseline", o.middle ? "middle" : null).text(s);
}
function hline(parent, x1, y1, x2, y2, stroke = GRID, width = 1, dash = null) {
  return parent.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2)
    .attr("stroke", stroke).attr("stroke-width", width).attr("stroke-dasharray", dash);
}
function rowGroup(parent, key, aria) {
  return parent.append("g").attr("class", "row").attr("data-branch", key).attr("tabindex", 0).attr("aria-label", aria);
}
function spread(ys, gap = 15) {
  const pos = [];
  let prev = null;
  d3.range(ys.length).sort((a, b) => ys[a] - ys[b]).forEach((i) => {
    pos[i] = prev === null ? ys[i] : Math.max(ys[i], prev + gap);
    prev = pos[i];
  });
  return pos;
}

const RAMP = ["#d3ebe4", "#9ad0c3", "#56a898", "#1b7f6b", "#00493c"];
const parseDate = d3.utcParse("%Y-%m-%d"), fmtDay = d3.utcFormat("%-d %b");
const weekdayOf = (d) => (d.getUTCDay() + 6) % 7; // Monday = 0
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// An empty cell is null (missing), never 0.
function toDaily(text) {
  const rows = d3.csvParse(text.trim());
  const names = rows.columns.slice(1);
  return {
    names,
    dates: rows.map((r) => parseDate(r.date.trim())),
    vals: Object.fromEntries(names.map((n) => [n, rows.map((r) => (r[n] == null || r[n].trim() === "" ? null : +r[n]))])),
  };
}
const reported = (s) => s.filter((v) => v !== null);
const niceMax = (m) => { const step = m > 40 ? 20 : 5; return Math.max(step, Math.ceil(m / step) * step); };
// The day with the lowest total over days on which every branch reported.
function outageIndex(d) {
  const full = d3.range(d.dates.length).filter((i) => d.names.every((k) => d.vals[k][i] !== null));
  return full.length ? d3.least(full, (i) => d3.sum(d.names, (k) => d.vals[k][i])) : null;
}
function typicalSameWeekday(d, idx) {
  const t = d3.range(d.dates.length)
    .filter((i) => i !== idx && weekdayOf(d.dates[i]) === weekdayOf(d.dates[idx]) && d.names.every((k) => d.vals[k][i] !== null))
    .map((i) => d3.sum(d.names, (k) => d.vals[k][i]));
  return t.length ? d3.mean(t) : null;
}
const monthTicks = (dates) => d3.range(dates.length).filter((i) => i === 0 || dates[i].getUTCDate() === 1);
const missingDays = (d) => d.names.flatMap((k) => d.vals[k].map((v, i) => (v === null ? { k, i } : null)).filter(Boolean));

// Draw one branch's line: it breaks at every missing day (defined), and a lone point gets a dot.
function drawLine(g, s, x, y, color, width = 1.6) {
  const path = d3.line().defined((i) => s[i] !== null).x(x).y((i) => y(s[i]));
  g.append("path").attr("d", path(d3.range(s.length))).attr("fill", "none").attr("stroke", color)
    .attr("stroke-width", width).attr("stroke-linejoin", "round");
  d3.range(s.length).filter((i) => s[i] !== null && (i === 0 || s[i - 1] === null) && (i === s.length - 1 || s[i + 1] === null))
    .forEach((i) => g.append("circle").attr("cx", x(i)).attr("cy", y(s[i])).attr("r", 2).attr("fill", color));
}
// Dashed guide at every missing day, with a hollow dot at each end of the broken line.
function drawGaps(g, s, x, y, top, base) {
  s.forEach((v, i) => {
    if (v !== null) return;
    hline(g, x(i), top, x(i), base, LOSS, 1.2, "4 3");
    [i - 1, i + 1].filter((j) => j >= 0 && j < s.length && s[j] !== null).forEach((j) =>
      g.append("circle").attr("cx", x(j)).attr("cy", y(s[j])).attr("r", 3.5).attr("fill", "#fff").attr("stroke", LOSS).attr("stroke-width", 1.5));
  });
}
function drawAxisTicks(g, d, x, base, size = 11) {
  monthTicks(d.dates).forEach((i) => {
    hline(g, x(i), base, x(i), base + 4, AXIS);
    label(g, x(i), base + size + 7, fmtDay(d.dates[i]), { size, fill: TEXT_MUTE, anchor: i === 0 ? "start" : "middle", mono: true });
  });
}
function dailyTable(table, d) {
  table.selectAll("*").remove();
  table.append("caption").text("Daily completed cases (synthetic). “no report” is a day with no number, not a zero.").style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(["Date", ...d.names]).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(d3.range(d.dates.length)).join("tr").selectAll("td")
    .data((i) => [fmtDay(d.dates[i]), ...d.names.map((k) => (d.vals[k][i] === null ? "no report" : d.vals[k][i]))])
    .join("td").text((v) => v);
}
function drawSmallMultiples(svg, d) {
  const n = d.dates.length, cols = 2, pw = 360, ph = 150, gx = 60, gy = 64, left = 48, top = 84;
  const ymax = niceMax(d3.max(d.names, (k) => d3.max(reported(d.vals[k]))));
  const rowsN = Math.ceil(d.names.length / cols), oi = outageIndex(d);
  const peak = (k) => d3.max(reported(d.vals[k]));
  const big = d3.greatest(d.names, peak), small = d3.least(d.names, peak);
  let finding = \`On one 0 to \${ymax} scale, \${big} reaches \${peak(big)} cases a day and \${small} only \${peak(small)}.\`;
  missingDays(d).forEach((g) => { finding += \` \${g.k} has no report on \${fmtDay(d.dates[g.i])} (\${reported(d.vals[g.k]).length} of \${n} days), shown as a gap.\`; });
  const s = setup(svg, left + cols * pw + (cols - 1) * gx + 20, top + rowsN * (ph + gy) + 8, "Daily completed cases, one small chart per branch, shared scale",
    \`Small multiples, \${d.names.length} panels with the same dates and the same vertical scale from zero. \${finding} Synthetic data.\`);
  label(s, left, 22, \`Same scale on every panel: 0 to \${ymax} completed cases per day · synthetic data\`, { size: 12, fill: TEXT_MUTE });
  d.names.forEach((k, p) => {
    const ox = left + (p % cols) * (pw + gx), oy = top + Math.floor(p / cols) * (ph + gy), sr = d.vals[k], r = reported(sr);
    const x = (i) => ox + (i / Math.max(n - 1, 1)) * pw, y = d3.scaleLinear().domain([0, ymax]).range([oy + ph, oy]);
    const miss = d3.range(n).filter((i) => sr[i] === null);
    const g = rowGroup(s, k, \`\${k}: \${r.length} of \${n} days reported, from \${d3.min(r)} to \${d3.max(r)} cases a day\${miss.length ? "; no report on " + miss.map((i) => fmtDay(d.dates[i])).join(", ") : ""}\`);
    label(g, ox, oy - 22, k, { size: 14, weight: 700 });
    label(g, ox + pw, oy - 22, \`\${r.length} of \${n} days reported\`, { size: 12, fill: TEXT_MUTE, anchor: "end" });
    [0, ymax / 2, ymax].forEach((t) => {
      hline(g, ox, y(t), ox + pw, y(t), t === 0 ? AXIS : GRID);
      label(g, ox - 6, y(t), t, { size: 10, fill: TEXT_MUTE, anchor: "end", mono: true, middle: true });
    });
    drawAxisTicks(g, d, x, oy + ph, 10);
    if (oi !== null) hline(g, x(oi), oy, x(oi), oy + ph, MUTE, 1, "1 3");
    drawLine(g, sr, x, y, INK, 1.4);
    drawGaps(g, sr, x, y, oy, oy + ph);
    miss.forEach((i) => label(g, x(i), oy - 6, \`No report, \${fmtDay(d.dates[i])}\`, { size: 11, fill: LOSS, anchor: "middle", weight: 600 }));
  });
  return finding;
}
const data = toDaily(document.getElementById("data").textContent);
document.getElementById("finding").textContent = drawSmallMultiples(d3.select("#chart"), data);
dailyTable(d3.select("#data-table"), data);
<\/script>
</body>
</html>
`,yv=`#!/usr/bin/env python3
"""Small multiples: one line chart per branch, all on the same scale from zero. Standard library only.

Usage: python3 small-multiples.py <input.csv> <output.svg>
Input columns: date (yyyy-mm-dd), then one column per branch. An empty cell is a day with no report:
the line breaks there and a dashed guide marks the date. Every panel shares one vertical scale starting at 0.
"""
import csv
import sys
from xml.sax.saxutils import escape

EPS = 1e-9
MINUS = "−"
DASH = "—"
INK, MUTE, TEXT_MUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"
GAIN, LOSS = "#00836f", "#b5441f"
SANS = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"


def fixed(x, dp=1):
    s = "%.*f" % (dp, abs(x) if abs(x) < EPS else x)
    return s.rstrip("0").rstrip(".") if "." in s else s


def esc(s):
    return escape(str(s), {'"': "&quot;"})


def text(x, y, s, size=13, fill=INK, anchor="start", weight=400, mono=False, baseline=None):
    extra = ' dominant-baseline="%s"' % baseline if baseline else ""
    return '<text x="%s" y="%s" font-size="%s" fill="%s" text-anchor="%s" font-weight="%s" font-family="%s"%s>%s</text>' % (
        fixed(x, 2), fixed(y, 2), size, fill, anchor, weight, esc(MONO if mono else SANS), extra, esc(s))


def svg_doc(width, height, title, desc, body):
    return ('<?xml version="1.0" encoding="UTF-8"?>\\n'
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" role="img" '
            'font-family="%s" font-size="13"><title>%s</title><desc>%s</desc>'
            '<rect width="%d" height="%d" fill="#ffffff"/>%s</svg>\\n'
            % (width, height, width, height, esc(SANS), esc(title), esc(desc), width, height, body))


def group(label, inner, **attrs):
    extra = "".join(' %s="%s"' % (k.replace("_", "-"), esc(v)) for k, v in attrs.items())
    return '<g class="row"%s tabindex="0" aria-label="%s">%s</g>' % (extra, esc(label), inner)


def line(x1, y1, x2, y2, stroke=GRID, width=1, dash=None):
    d = ' stroke-dasharray="%s"' % dash if dash else ""
    return '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>' % (
        fixed(x1, 2), fixed(y1, 2), fixed(x2, 2), fixed(y2, 2), stroke, width, d)


def run(draw):
    if len(sys.argv) < 3:
        sys.exit("usage: python3 %s <input.csv> <output.svg>" % sys.argv[0])
    svg, finding = draw(sys.argv[1], *sys.argv[3:])
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(svg)
    print(finding)
import datetime

RAMP = ["#d3ebe4", "#9ad0c3", "#56a898", "#1b7f6b", "#00493c"]


def read_daily(path):
    """dates, names, values: an empty cell is None (missing), never 0."""
    with open(path, newline="", encoding="utf-8") as f:
        rd = csv.DictReader(f)
        names = [n for n in rd.fieldnames if n != "date"]
        dates, vals = [], {n: [] for n in names}
        for r in rd:
            dates.append(datetime.date.fromisoformat(r["date"].strip()))
            for n in names:
                c = (r[n] or "").strip()
                vals[n].append(None if c == "" else int(float(c)))
    return dates, names, vals


def fmt_day(d):
    return "%d %s" % (d.day, d.strftime("%b"))


def reported(s):
    return [v for v in s if v is not None]


def segments(s):
    """Runs of consecutive reported indices: the line breaks wherever a day has no report."""
    out, cur = [], []
    for i, v in enumerate(s):
        if v is None:
            if cur:
                out.append(cur)
            cur = []
        else:
            cur.append(i)
    if cur:
        out.append(cur)
    return out


def outage_index(names, vals):
    """The day with the lowest total over days on which every branch reported (None if no such day)."""
    n = len(vals[names[0]])
    full = [i for i in range(n) if all(vals[k][i] is not None for k in names)]
    return min(full, key=lambda i: sum(vals[k][i] for k in names)) if full else None


def typical_same_weekday(dates, names, vals, idx):
    """Mean all-branch total on the other days with the same weekday where every branch reported."""
    t = [sum(vals[k][i] for k in names) for i in range(len(dates))
         if i != idx and dates[i].weekday() == dates[idx].weekday() and all(vals[k][i] is not None for k in names)]
    return sum(t) / len(t) if t else None


def month_ticks(dates):
    return [i for i, d in enumerate(dates) if i == 0 or d.day == 1]


def nice_max(m):
    step = 20 if m > 40 else 5
    return max(step, -(-m // step) * step)


def line_paths(s, x, y, color, width=1.6):
    out = ""
    for seg in segments(s):
        if len(seg) == 1:
            out += '<circle cx="%s" cy="%s" r="2" fill="%s"/>' % (fixed(x(seg[0]), 2), fixed(y(s[seg[0]]), 2), color)
        else:
            d = "M" + "L".join("%s,%s" % (fixed(x(i), 2), fixed(y(s[i]), 2)) for i in seg)
            out += '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linejoin="round"/>' % (d, color, width)
    return out


def gap_marks(s, x, y, top, base, label=True, size=11):
    """Dashed guide at every missing day, with a dot at each end of the broken line."""
    out = ""
    for i, v in enumerate(s):
        if v is None:
            out += line(x(i), top, x(i), base, LOSS, 1.2, "4 3")
            if label:
                out += text(x(i), top - 6, "No report", size, LOSS, "middle", 600)
            for j in (i - 1, i + 1):
                if 0 <= j < len(s) and s[j] is not None:
                    out += '<circle cx="%s" cy="%s" r="3.5" fill="#ffffff" stroke="%s" stroke-width="1.5"/>' % (fixed(x(j), 2), fixed(y(s[j]), 2), LOSS)
    return out


def draw(path, *_):
    dates, names, vals = read_daily(path)
    n = len(dates)
    cols = 2
    pw, ph, gx, gy, left, top = 360, 150, 60, 64, 48, 84
    ymax = nice_max(max(max(reported(vals[k]), default=0) for k in names))
    rows_n = -(-len(names) // cols)
    width = left + cols * pw + (cols - 1) * gx + 20
    height = top + rows_n * (ph + gy) + 8
    oi = outage_index(names, vals)
    body = [text(left, 22, "Same scale on every panel: 0 to %d completed cases per day · synthetic data" % ymax, 12, TEXT_MUTE)]
    for p, k in enumerate(names):
        ox = left + (p % cols) * (pw + gx)
        oy = top + (p // cols) * (ph + gy)
        s = vals[k]
        x = lambda i, ox=ox: ox + i / max(n - 1, 1) * pw
        y = lambda v, oy=oy: oy + ph - v / ymax * ph
        r = reported(s)
        inner = text(ox, oy - 22, k, 14, INK, "start", 700) + text(ox + pw, oy - 22, "%d of %d days reported" % (len(r), n), 12, TEXT_MUTE, "end")
        for t in (0, ymax // 2, ymax):
            inner += line(ox, y(t), ox + pw, y(t), AXIS if t == 0 else GRID)
            inner += text(ox - 6, y(t), str(t), 10, TEXT_MUTE, "end", mono=True, baseline="middle")
        for i in month_ticks(dates):
            inner += text(x(i), oy + ph + 14, fmt_day(dates[i]), 10, TEXT_MUTE, "start" if i == 0 else "middle", mono=True)
        if oi is not None:
            inner += line(x(oi), oy, x(oi), oy + ph, MUTE, 1, "1 3")
        inner += line_paths(s, x, y, INK, 1.4) + gap_marks(s, x, y, oy, oy + ph, label=False)
        for i, v in enumerate(s):
            if v is None:
                inner += text(x(i), oy - 6, "No report, %s" % fmt_day(dates[i]), 11, LOSS, "middle", 600)
        miss = [fmt_day(dates[i]) for i in range(n) if s[i] is None]
        body.append(group("%s: %d of %d days reported, from %d to %d cases a day%s" % (k, len(r), n, min(r), max(r), "; no report on " + ", ".join(miss) if miss else ""),
                          inner, data_branch=k))
    big = max(names, key=lambda k: max(reported(vals[k])))
    small = min(names, key=lambda k: max(reported(vals[k])))
    finding = "On one 0 to %d scale, %s reaches %d cases a day and %s only %d." % (ymax, big, max(reported(vals[big])), small, max(reported(vals[small])))
    for k in names:
        for i, v in enumerate(vals[k]):
            if v is None:
                finding += " %s has no report on %s (%d of %d days), shown as a gap." % (k, fmt_day(dates[i]), len(reported(vals[k])), n)
    title = "Daily completed cases, one small chart per branch, shared scale"
    desc = "Small multiples, %d panels with the same dates and the same vertical scale from zero. %s Synthetic data." % (len(names), finding)
    return svg_doc(width, height, title, desc, "".join(body)), finding


if __name__ == "__main__":
    run(draw)
`,bv='# Small multiples in Excel (native charts)\n\nExcel has no facet or trellis chart. Build four line charts, one per branch, and make them identical except for the data. The things that must match are the date axis and the vertical scale.\n\n1. Paste `daily-cases.csv` into a sheet. Columns: A `date`, B `Alder`, C `Birch`, D `Cedar`, E `Dune`. Leave the missing cell (Cedar, 2026-03-11) empty, not 0.\n2. Make column A real dates (format Short Date).\n3. Days reported per branch, for the panel titles. In H2:H5 write the branch names, and in I2:I5: `=COUNT(B2:B92)` (copy across for C, D, E). `COUNT` ignores empty cells, so Cedar gives 90. Title cell J2: `=H2&" — "&I2&" of "&ROWS($A$2:$A$92)&" days reported"`.\n4. Select A1:B92 and Insert > Line. Right-click the chart > Select Data > Hidden and Empty Cells > **Gaps**. Chart title: link it to `J2` (click the title, type `=` in the formula bar, click J2).\n5. Vertical axis: Minimum 0 and Maximum 140 (fixed, not Auto). Major unit 70. The maximum is the largest value of all four branches (133) rounded up. Use the same number on every chart: this is what makes the panels comparable.\n6. Delete the legend and gridlines except light horizontal ones. One thin dark line. Horizontal axis: Date axis, Major unit 1 month, number format `d mmm`.\n7. Copy the finished chart three times (Ctrl+C, Ctrl+V) and for each copy use Select Data > Edit to change the series values to `C2:C92` (Birch), `D2:D92` (Cedar) and `E2:E92` (Dune); re-link the title to `J3`, `J4`, `J5`. Check the vertical axis still says 0 to 140 on all four.\n8. Arrange the four charts in a 2 by 2 grid with the same width and height (Format > Size; Align Top / Align Left from the Shape Format tab).\n9. Cedar\'s missing day. Add a helper series `no_report`: `=IF(D2="",140,NA())` on Cedar\'s chart only, as a Column with a dashed orange-red outline and no fill, and a data label reading "No report, 11 Mar". Optionally add the same for the outage date (18 Feb) in a gray dotted outline on all four.\n10. Variant with each panel on its own scale: set each chart\'s maximum to that branch\'s own maximum, but keep the minimum at 0 and write the maximum in the title: `=H2&" (own scale 0–"&MAX(B2:B92)&")"`. Do not compare heights across panels in this variant.\n11. Add a note under the grid: "Same vertical scale on every panel. Synthetic data." Add alt text to each chart.\n\n## What Excel cannot do natively\n\n- It cannot share an axis between charts: the shared scale in step 5 is four settings that must be kept equal by hand, and Excel will not warn you if one drifts.\n- It cannot make one chart from a column and repeat it for every branch; step 7 is copy and edit. Excel 365\'s chart "Series by" options still draw one chart.\n- Pivot charts cannot produce a panel grid.\n',xv=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Calendar heatmap: Cedar daily completed cases</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 960px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.85rem; }
  th, td { border: 1px solid #ccc; padding: 0.2rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Cedar: daily completed cases by weekday and week</h1>
<p>Synthetic data. Five equal-width bins from zero, set for this branch. A missing day is hatched, not the lightest colour.</p>
<svg id="chart"></svg>
<p id="finding"></p>
<table id="data-table"></table>

<!-- To use other data, replace the contents of this block with a CSV in the same columns. An empty cell is missing, not zero. -->
<script type="text/csv" id="data">
date,Alder,Birch,Cedar,Dune
2026-01-05,47,9,97,23
2026-01-06,44,13,106,19
2026-01-07,49,13,110,32
2026-01-08,44,10,116,25
2026-01-09,39,13,110,14
2026-01-10,9,6,35,11
2026-01-11,14,5,32,7
2026-01-12,39,9,107,30
2026-01-13,43,16,110,31
2026-01-14,39,15,115,35
2026-01-15,47,17,115,32
2026-01-16,34,12,102,23
2026-01-17,16,6,33,10
2026-01-18,13,4,29,10
2026-01-19,38,13,111,20
2026-01-20,42,16,111,25
2026-01-21,43,18,89,25
2026-01-22,45,12,100,31
2026-01-23,33,14,81,17
2026-01-24,18,8,43,12
2026-01-25,4,4,33,7
2026-01-26,34,8,96,20
2026-01-27,44,11,94,20
2026-01-28,43,10,90,35
2026-01-29,41,17,94,30
2026-01-30,38,11,87,21
2026-01-31,18,3,45,8
2026-02-01,11,9,35,9
2026-02-02,49,12,96,27
2026-02-03,37,14,104,24
2026-02-04,42,16,100,33
2026-02-05,46,11,100,37
2026-02-06,36,11,92,28
2026-02-07,12,5,30,12
2026-02-08,11,2,22,8
2026-02-09,41,6,120,27
2026-02-10,37,8,109,34
2026-02-11,37,18,109,32
2026-02-12,33,12,105,23
2026-02-13,44,12,100,21
2026-02-14,11,4,49,15
2026-02-15,17,5,35,7
2026-02-16,40,15,92,27
2026-02-17,50,18,102,27
2026-02-18,5,1,17,6
2026-02-19,61,18,133,40
2026-02-20,33,18,101,30
2026-02-21,14,3,37,7
2026-02-22,15,6,30,7
2026-02-23,43,7,117,27
2026-02-24,55,13,95,24
2026-02-25,40,13,99,36
2026-02-26,36,16,84,25
2026-02-27,36,8,97,25
2026-02-28,19,4,40,9
2026-03-01,12,8,24,5
2026-03-02,40,9,98,23
2026-03-03,39,17,108,24
2026-03-04,48,13,97,23
2026-03-05,51,13,102,23
2026-03-06,37,13,92,27
2026-03-07,17,8,39,12
2026-03-08,8,5,31,5
2026-03-09,39,10,95,28
2026-03-10,37,8,113,25
2026-03-11,55,15,,36
2026-03-12,40,8,89,26
2026-03-13,40,16,95,20
2026-03-14,16,7,43,8
2026-03-15,10,4,36,9
2026-03-16,35,16,102,29
2026-03-17,48,10,115,35
2026-03-18,39,17,107,22
2026-03-19,43,11,101,29
2026-03-20,36,16,84,30
2026-03-21,14,6,46,6
2026-03-22,16,3,36,7
2026-03-23,35,9,92,24
2026-03-24,41,15,97,28
2026-03-25,34,15,106,27
2026-03-26,41,16,109,26
2026-03-27,34,11,98,21
2026-03-28,16,4,34,17
2026-03-29,9,1,31,10
2026-03-30,34,11,105,25
2026-03-31,48,16,101,30
2026-04-01,37,10,108,32
2026-04-02,46,10,112,27
2026-04-03,31,10,89,21
2026-04-04,18,3,29,8
2026-04-05,11,3,31,3
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const EPS = 1e-9, MINUS = "−", DASH = "—";
const INK = "#111111", MUTE = "#767676", TEXT_MUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd", GAIN = "#00836f", LOSS = "#b5441f";
const SANS = "'Schibsted Grotesk', system-ui, sans-serif", MONO = "'IBM Plex Mono', ui-monospace, monospace";

const fixed = (x, dp = 1) => {
  const s = (Math.abs(x) < EPS ? 0 : x).toFixed(dp);
  return s.includes(".") ? s.replace(/0+$/, "").replace(/\\.$/, "") : s;
};

function setup(svg, w, h, title, desc) {
  svg.selectAll("*").remove();
  svg.attr("viewBox", \`0 0 \${w} \${h}\`).attr("width", w).attr("height", h).attr("role", "img")
    .attr("font-family", SANS).attr("font-size", 13);
  svg.append("title").text(title);
  svg.append("desc").text(desc);
  svg.append("rect").attr("width", w).attr("height", h).attr("fill", "#fff");
  return svg;
}
function label(parent, x, y, s, o = {}) {
  return parent.append("text").attr("x", x).attr("y", y).attr("font-size", o.size ?? 13).attr("fill", o.fill ?? INK)
    .attr("text-anchor", o.anchor ?? "start").attr("font-weight", o.weight ?? 400)
    .attr("font-family", o.mono ? MONO : SANS).attr("dominant-baseline", o.middle ? "middle" : null).text(s);
}
function hline(parent, x1, y1, x2, y2, stroke = GRID, width = 1, dash = null) {
  return parent.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2)
    .attr("stroke", stroke).attr("stroke-width", width).attr("stroke-dasharray", dash);
}
function rowGroup(parent, key, aria) {
  return parent.append("g").attr("class", "row").attr("data-branch", key).attr("tabindex", 0).attr("aria-label", aria);
}
function spread(ys, gap = 15) {
  const pos = [];
  let prev = null;
  d3.range(ys.length).sort((a, b) => ys[a] - ys[b]).forEach((i) => {
    pos[i] = prev === null ? ys[i] : Math.max(ys[i], prev + gap);
    prev = pos[i];
  });
  return pos;
}

const RAMP = ["#d3ebe4", "#9ad0c3", "#56a898", "#1b7f6b", "#00493c"];
const parseDate = d3.utcParse("%Y-%m-%d"), fmtDay = d3.utcFormat("%-d %b");
const weekdayOf = (d) => (d.getUTCDay() + 6) % 7; // Monday = 0
const WEEKDAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// An empty cell is null (missing), never 0.
function toDaily(text) {
  const rows = d3.csvParse(text.trim());
  const names = rows.columns.slice(1);
  return {
    names,
    dates: rows.map((r) => parseDate(r.date.trim())),
    vals: Object.fromEntries(names.map((n) => [n, rows.map((r) => (r[n] == null || r[n].trim() === "" ? null : +r[n]))])),
  };
}
const reported = (s) => s.filter((v) => v !== null);
const niceMax = (m) => { const step = m > 40 ? 20 : 5; return Math.max(step, Math.ceil(m / step) * step); };
// The day with the lowest total over days on which every branch reported.
function outageIndex(d) {
  const full = d3.range(d.dates.length).filter((i) => d.names.every((k) => d.vals[k][i] !== null));
  return full.length ? d3.least(full, (i) => d3.sum(d.names, (k) => d.vals[k][i])) : null;
}
function typicalSameWeekday(d, idx) {
  const t = d3.range(d.dates.length)
    .filter((i) => i !== idx && weekdayOf(d.dates[i]) === weekdayOf(d.dates[idx]) && d.names.every((k) => d.vals[k][i] !== null))
    .map((i) => d3.sum(d.names, (k) => d.vals[k][i]));
  return t.length ? d3.mean(t) : null;
}
const monthTicks = (dates) => d3.range(dates.length).filter((i) => i === 0 || dates[i].getUTCDate() === 1);
const missingDays = (d) => d.names.flatMap((k) => d.vals[k].map((v, i) => (v === null ? { k, i } : null)).filter(Boolean));

// Draw one branch's line: it breaks at every missing day (defined), and a lone point gets a dot.
function drawLine(g, s, x, y, color, width = 1.6) {
  const path = d3.line().defined((i) => s[i] !== null).x(x).y((i) => y(s[i]));
  g.append("path").attr("d", path(d3.range(s.length))).attr("fill", "none").attr("stroke", color)
    .attr("stroke-width", width).attr("stroke-linejoin", "round");
  d3.range(s.length).filter((i) => s[i] !== null && (i === 0 || s[i - 1] === null) && (i === s.length - 1 || s[i + 1] === null))
    .forEach((i) => g.append("circle").attr("cx", x(i)).attr("cy", y(s[i])).attr("r", 2).attr("fill", color));
}
// Dashed guide at every missing day, with a hollow dot at each end of the broken line.
function drawGaps(g, s, x, y, top, base) {
  s.forEach((v, i) => {
    if (v !== null) return;
    hline(g, x(i), top, x(i), base, LOSS, 1.2, "4 3");
    [i - 1, i + 1].filter((j) => j >= 0 && j < s.length && s[j] !== null).forEach((j) =>
      g.append("circle").attr("cx", x(j)).attr("cy", y(s[j])).attr("r", 3.5).attr("fill", "#fff").attr("stroke", LOSS).attr("stroke-width", 1.5));
  });
}
function drawAxisTicks(g, d, x, base, size = 11) {
  monthTicks(d.dates).forEach((i) => {
    hline(g, x(i), base, x(i), base + 4, AXIS);
    label(g, x(i), base + size + 7, fmtDay(d.dates[i]), { size, fill: TEXT_MUTE, anchor: i === 0 ? "start" : "middle", mono: true });
  });
}
function dailyTable(table, d) {
  table.selectAll("*").remove();
  table.append("caption").text("Daily completed cases (synthetic). “no report” is a day with no number, not a zero.").style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(["Date", ...d.names]).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(d3.range(d.dates.length)).join("tr").selectAll("td")
    .data((i) => [fmtDay(d.dates[i]), ...d.names.map((k) => (d.vals[k][i] === null ? "no report" : d.vals[k][i]))])
    .join("td").text((v) => v);
}
const binEdges = (s, bins = 5) => { const step = Math.max(1, Math.ceil(d3.max(reported(s)) / bins / 5) * 5); return d3.range(1, bins + 1).map((i) => i * step); };
const binOf = (v, edges) => { const i = edges.findIndex((e) => v < e); return i === -1 ? edges.length - 1 : i; };
const binLabel = (edges, i) => \`\${i === 0 ? 0 : edges[i - 1]}–\${edges[i] - 1}\`;

function drawCalendarHeatmap(svg, d, branch = "Cedar") {
  const s0 = d.vals[branch];
  if (!s0) throw new Error("unknown branch " + branch);
  const edges = binEdges(s0), cell = 40, left = 44, top = 70, n = d.dates.length;
  const weeks = Math.ceil((n + weekdayOf(d.dates[0])) / 7);
  const width = Math.max(left + weeks * cell + 20, 720), height = top + 7 * cell + 90;
  const lowWeekdays = [], missing = [];
  d.dates.forEach((dt, i) => {
    if (s0[i] === null) missing.push(dt);
    else if (binOf(s0[i], edges) === 0 && weekdayOf(dt) < 5) lowWeekdays.push([dt, s0[i]]);
  });
  let finding = \`\${branch}: \${reported(s0).length} of \${n} days reported\`;
  if (missing.length) finding += \`; no report on \${missing.map(fmtDay).join(", ")} (hatched, not 0)\`;
  finding += lowWeekdays.length ? \`. Weekdays in the lowest bin: \${lowWeekdays.map(([dt, v]) => \`\${fmtDay(dt)} (\${v} cases)\`).join(", ")}.\` : ". No weekday falls in the lowest bin.";
  const s = setup(svg, width, height, \`Calendar heatmap of \${branch} daily completed cases\`,
    \`Calendar heatmap, \${weeks} week columns by Monday-to-Sunday rows, five bins of equal width from zero (\${edges.map((_, i) => binLabel(edges, i)).join(", ")}). \${finding} Synthetic data.\`);
  const defs = s.append("defs").append("pattern").attr("id", "nr").attr("width", 6).attr("height", 6)
    .attr("patternUnits", "userSpaceOnUse").attr("patternTransform", "rotate(45)");
  defs.append("rect").attr("width", 6).attr("height", 6).attr("fill", "#fff");
  defs.append("line").attr("x1", 0).attr("y1", 0).attr("x2", 0).attr("y2", 6).attr("stroke", TEXT_MUTE).attr("stroke-width", 2);
  label(s, left, 24, \`\${branch}: completed cases per day, one column per week (weeks start on Monday)\`, { size: 12, fill: TEXT_MUTE });
  WEEKDAYS.forEach((w, r) => label(s, left - 8, top + r * cell + cell / 2, w.slice(0, 3), { size: 11, fill: TEXT_MUTE, anchor: "end", middle: true }));
  d3.range(weeks).filter((w) => w % 2 === 0).forEach((w) => {
    const i = w * 7 - weekdayOf(d.dates[0]);
    if (i >= 0 && i < n) label(s, left + w * cell + cell / 2, top - 10, fmtDay(d.dates[i]), { size: 10, fill: TEXT_MUTE, anchor: "middle", mono: true });
  });
  d.dates.forEach((dt, i) => {
    const w = Math.floor((i + weekdayOf(d.dates[0])) / 7), r = weekdayOf(dt), cx = left + w * cell, cy = top + r * cell, v = s0[i];
    const day = \`\${WEEKDAYS[r].slice(0, 3)} \${fmtDay(dt)}\`;
    const g = s.append("g").attr("class", "row").attr("data-date", d3.utcFormat("%Y-%m-%d")(dt)).attr("tabindex", 0)
      .attr("aria-label", v === null ? \`\${day}: no report\` : \`\${day}: \${v} cases, bin \${binLabel(edges, binOf(v, edges))}\`);
    if (v === null) {
      g.append("rect").attr("x", cx).attr("y", cy).attr("width", cell - 2).attr("height", cell - 2).attr("fill", "url(#nr)").attr("stroke", TEXT_MUTE);
    } else {
      const b = binOf(v, edges);
      g.append("rect").attr("x", cx).attr("y", cy).attr("width", cell - 2).attr("height", cell - 2).attr("fill", RAMP[b]);
      label(g, cx + (cell - 2) / 2, cy + (cell - 2) / 2, v, { size: 10, fill: b >= 3 ? "#fff" : INK, anchor: "middle", mono: true, middle: true });
    }
  });
  const ly = top + 7 * cell + 30;
  edges.forEach((_, i) => {
    s.append("rect").attr("x", left + i * 100).attr("y", ly).attr("width", 22).attr("height", 16).attr("fill", RAMP[i]);
    label(s, left + i * 100 + 28, ly + 12, binLabel(edges, i), { size: 11, mono: true });
  });
  s.append("rect").attr("x", left + 500).attr("y", ly).attr("width", 22).attr("height", 16).attr("fill", "url(#nr)").attr("stroke", TEXT_MUTE);
  label(s, left + 528, ly + 12, "no report", { size: 11 });
  label(s, left, ly + 40, "Bins are set for this branch. Colours mean reported days only; a missing day is hatched, never the lightest colour. Synthetic data.", { size: 11, fill: TEXT_MUTE });
  return finding;
}

function calendarTable(table, d, branch) {
  const s0 = d.vals[branch], edges = binEdges(s0), off = weekdayOf(d.dates[0]);
  table.selectAll("*").remove();
  table.append("caption").text(\`\${branch}: daily completed cases (synthetic), weeks as rows. Colour bins: \${edges.map((_, i) => \`\${i + 1} = \${binLabel(edges, i)}\`).join(", ")}. “no report” is a missing day, not zero.\`).style("text-align", "left");
  table.append("thead").append("tr").selectAll("th").data(["Week starting", ...WEEKDAYS.map((w) => w.slice(0, 3))]).join("th").text((h) => h);
  table.append("tbody").selectAll("tr").data(d3.range(Math.ceil((d.dates.length + off) / 7))).join("tr").selectAll("td")
    .data((w) => [fmtDay(d.dates[Math.max(0, w * 7 - off)]), ...d3.range(7).map((r) => {
      const i = w * 7 + r - off;
      return i < 0 || i >= d.dates.length ? "" : s0[i] === null ? "no report" : s0[i];
    })])
    .join("td").text((v) => v);
}
const BRANCH = "Cedar"; // calendar heatmap: change this to Alder, Birch or Dune
const data = toDaily(document.getElementById("data").textContent);
document.getElementById("finding").textContent = drawCalendarHeatmap(d3.select("#chart"), data, BRANCH);
calendarTable(d3.select("#data-table"), data, BRANCH);
<\/script>
</body>
</html>
`,Sv=`#!/usr/bin/env python3
"""Calendar heatmap of one branch's daily completed cases; a missing day is a hatched cell. Standard library only.

Usage: python3 calendar-heatmap.py <input.csv> <output.svg> [branch]
Input columns: date (yyyy-mm-dd, starting on a Monday), then one column per branch. Branch defaults to Cedar.
Five equal-width bins from zero, set for this branch; an empty cell is "no report" and is never coloured as a bin.
"""
import csv
import sys
from xml.sax.saxutils import escape

EPS = 1e-9
MINUS = "−"
DASH = "—"
INK, MUTE, TEXT_MUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"
GAIN, LOSS = "#00836f", "#b5441f"
SANS = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"


def fixed(x, dp=1):
    s = "%.*f" % (dp, abs(x) if abs(x) < EPS else x)
    return s.rstrip("0").rstrip(".") if "." in s else s


def esc(s):
    return escape(str(s), {'"': "&quot;"})


def text(x, y, s, size=13, fill=INK, anchor="start", weight=400, mono=False, baseline=None):
    extra = ' dominant-baseline="%s"' % baseline if baseline else ""
    return '<text x="%s" y="%s" font-size="%s" fill="%s" text-anchor="%s" font-weight="%s" font-family="%s"%s>%s</text>' % (
        fixed(x, 2), fixed(y, 2), size, fill, anchor, weight, esc(MONO if mono else SANS), extra, esc(s))


def svg_doc(width, height, title, desc, body):
    return ('<?xml version="1.0" encoding="UTF-8"?>\\n'
            '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" role="img" '
            'font-family="%s" font-size="13"><title>%s</title><desc>%s</desc>'
            '<rect width="%d" height="%d" fill="#ffffff"/>%s</svg>\\n'
            % (width, height, width, height, esc(SANS), esc(title), esc(desc), width, height, body))


def group(label, inner, **attrs):
    extra = "".join(' %s="%s"' % (k.replace("_", "-"), esc(v)) for k, v in attrs.items())
    return '<g class="row"%s tabindex="0" aria-label="%s">%s</g>' % (extra, esc(label), inner)


def line(x1, y1, x2, y2, stroke=GRID, width=1, dash=None):
    d = ' stroke-dasharray="%s"' % dash if dash else ""
    return '<line x1="%s" y1="%s" x2="%s" y2="%s" stroke="%s" stroke-width="%s"%s/>' % (
        fixed(x1, 2), fixed(y1, 2), fixed(x2, 2), fixed(y2, 2), stroke, width, d)


def run(draw):
    if len(sys.argv) < 3:
        sys.exit("usage: python3 %s <input.csv> <output.svg>" % sys.argv[0])
    svg, finding = draw(sys.argv[1], *sys.argv[3:])
    with open(sys.argv[2], "w", encoding="utf-8") as f:
        f.write(svg)
    print(finding)
import datetime

RAMP = ["#d3ebe4", "#9ad0c3", "#56a898", "#1b7f6b", "#00493c"]


def read_daily(path):
    """dates, names, values: an empty cell is None (missing), never 0."""
    with open(path, newline="", encoding="utf-8") as f:
        rd = csv.DictReader(f)
        names = [n for n in rd.fieldnames if n != "date"]
        dates, vals = [], {n: [] for n in names}
        for r in rd:
            dates.append(datetime.date.fromisoformat(r["date"].strip()))
            for n in names:
                c = (r[n] or "").strip()
                vals[n].append(None if c == "" else int(float(c)))
    return dates, names, vals


def fmt_day(d):
    return "%d %s" % (d.day, d.strftime("%b"))


def reported(s):
    return [v for v in s if v is not None]


def segments(s):
    """Runs of consecutive reported indices: the line breaks wherever a day has no report."""
    out, cur = [], []
    for i, v in enumerate(s):
        if v is None:
            if cur:
                out.append(cur)
            cur = []
        else:
            cur.append(i)
    if cur:
        out.append(cur)
    return out


def outage_index(names, vals):
    """The day with the lowest total over days on which every branch reported (None if no such day)."""
    n = len(vals[names[0]])
    full = [i for i in range(n) if all(vals[k][i] is not None for k in names)]
    return min(full, key=lambda i: sum(vals[k][i] for k in names)) if full else None


def typical_same_weekday(dates, names, vals, idx):
    """Mean all-branch total on the other days with the same weekday where every branch reported."""
    t = [sum(vals[k][i] for k in names) for i in range(len(dates))
         if i != idx and dates[i].weekday() == dates[idx].weekday() and all(vals[k][i] is not None for k in names)]
    return sum(t) / len(t) if t else None


def month_ticks(dates):
    return [i for i, d in enumerate(dates) if i == 0 or d.day == 1]


def nice_max(m):
    step = 20 if m > 40 else 5
    return max(step, -(-m // step) * step)


def line_paths(s, x, y, color, width=1.6):
    out = ""
    for seg in segments(s):
        if len(seg) == 1:
            out += '<circle cx="%s" cy="%s" r="2" fill="%s"/>' % (fixed(x(seg[0]), 2), fixed(y(s[seg[0]]), 2), color)
        else:
            d = "M" + "L".join("%s,%s" % (fixed(x(i), 2), fixed(y(s[i]), 2)) for i in seg)
            out += '<path d="%s" fill="none" stroke="%s" stroke-width="%s" stroke-linejoin="round"/>' % (d, color, width)
    return out


def gap_marks(s, x, y, top, base, label=True, size=11):
    """Dashed guide at every missing day, with a dot at each end of the broken line."""
    out = ""
    for i, v in enumerate(s):
        if v is None:
            out += line(x(i), top, x(i), base, LOSS, 1.2, "4 3")
            if label:
                out += text(x(i), top - 6, "No report", size, LOSS, "middle", 600)
            for j in (i - 1, i + 1):
                if 0 <= j < len(s) and s[j] is not None:
                    out += '<circle cx="%s" cy="%s" r="3.5" fill="#ffffff" stroke="%s" stroke-width="1.5"/>' % (fixed(x(j), 2), fixed(y(s[j]), 2), LOSS)
    return out


def bin_edges(s, bins=5):
    step = max(1, -(-max(reported(s)) // (bins * 5)) * 5)
    return [(i + 1) * step for i in range(bins)]


def bin_of(v, edges):
    for i, e in enumerate(edges):
        if v < e:
            return i
    return len(edges) - 1


def bin_label(edges, i):
    return "%d–%d" % (0 if i == 0 else edges[i - 1], edges[i] - 1)


def draw(path, branch="Cedar", *_):
    dates, names, vals = read_daily(path)
    if branch not in vals:
        sys.exit("unknown branch %r; choose one of %s" % (branch, ", ".join(names)))
    s = vals[branch]
    edges = bin_edges(s)
    cell, left, top = 40, 44, 70
    weeks = -(-len(dates) // 7)
    width, height = max(left + weeks * cell + 20, 720), top + 7 * cell + 90
    pat = ('<defs><pattern id="nr" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
           '<rect width="6" height="6" fill="#ffffff"/><line x1="0" y1="0" x2="0" y2="6" stroke="%s" stroke-width="2"/></pattern></defs>' % TEXT_MUTE)
    body = [pat, text(left, 24, "%s: completed cases per day, one column per week (weeks start on Monday)" % branch, 12, TEXT_MUTE)]
    for r, nm in enumerate(("Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun")):
        body.append(text(left - 8, top + r * cell + cell / 2, nm, 11, TEXT_MUTE, "end", baseline="middle"))
    for w in range(weeks):
        if w % 2 == 0:
            body.append(text(left + w * cell + cell / 2, top - 10, fmt_day(dates[w * 7]), 10, TEXT_MUTE, "middle", mono=True))
    weekday_low, missing = [], []
    for i, d in enumerate(dates):
        # place by weekday so a file that does not start on Monday still lines up
        w, r = (i + dates[0].weekday()) // 7, d.weekday()
        cx, cy = left + w * cell, top + r * cell
        v = s[i]
        if v is None:
            missing.append(d)
            inner = '<rect x="%d" y="%d" width="%d" height="%d" fill="url(#nr)" stroke="%s" stroke-width="1"/>' % (cx, cy, cell - 2, cell - 2, TEXT_MUTE)
            lab = "%s %s: no report" % (d.strftime("%a"), fmt_day(d))
        else:
            b = bin_of(v, edges)
            inner = '<rect x="%d" y="%d" width="%d" height="%d" fill="%s"/>' % (cx, cy, cell - 2, cell - 2, RAMP[b])
            inner += text(cx + (cell - 2) / 2, cy + (cell - 2) / 2, str(v), 10, "#ffffff" if b >= 3 else INK, "middle", mono=True, baseline="middle")
            lab = "%s %s: %d cases, bin %s" % (d.strftime("%a"), fmt_day(d), v, bin_label(edges, b))
            if b == 0 and d.weekday() < 5:
                weekday_low.append((d, v))
        body.append(group(lab, inner, data_date=d.isoformat()))
    ly = top + 7 * cell + 30
    lx = left
    for i, e in enumerate(edges):
        body.append('<rect x="%d" y="%d" width="22" height="16" fill="%s"/>' % (lx, ly, RAMP[i]))
        body.append(text(lx + 28, ly + 12, bin_label(edges, i), 11, INK, "start", mono=True))
        lx += 100
    body.append('<rect x="%d" y="%d" width="22" height="16" fill="url(#nr)" stroke="%s"/>' % (lx, ly, TEXT_MUTE))
    body.append(text(lx + 28, ly + 12, "no report", 11, INK))
    body.append(text(left, ly + 40, "Bins are set for this branch. Colours mean reported days only; a missing day is hatched, never the lightest colour. Synthetic data.", 11, TEXT_MUTE))
    r = reported(s)
    finding = "%s: %d of %d days reported" % (branch, len(r), len(dates))
    if missing:
        finding += "; no report on %s (hatched, not 0)" % ", ".join(fmt_day(d) for d in missing)
    if weekday_low:
        finding += ". Weekdays in the lowest bin: %s." % ", ".join("%s (%d cases)" % (fmt_day(d), v) for d, v in weekday_low)
    else:
        finding += ". No weekday falls in the lowest bin."
    title = "Calendar heatmap of %s daily completed cases" % branch
    desc = "Calendar heatmap, %d week columns by Monday-to-Sunday rows, five bins of equal width from zero (%s). %s Synthetic data." % (
        weeks, ", ".join(bin_label(edges, i) for i in range(5)), finding)
    return svg_doc(width, height, title, desc, "".join(body)), finding


if __name__ == "__main__":
    run(draw)
`,Cv='# Calendar heatmap in Excel (conditional formatting, not a chart)\n\nExcel has no calendar heatmap chart. The heatmap is a grid of cells coloured by Conditional Formatting. There is nothing to insert from the Charts group.\n\n1. Paste `daily-cases.csv` into a sheet (A `date`, B `Alder`, C `Birch`, D `Cedar`, E `Dune`). Leave the missing cell (Cedar, 2026-03-11) empty. The quarter starts on a Monday (5 Jan 2026) and runs 13 whole weeks.\n2. Lay out a 7 by 13 grid on a second sheet, Monday to Sunday down the rows (A2:A8) and week starts across the columns (B1:N1: `=Data!A2`, then `=B1+7`, ...). Format B1:N1 as `d mmm`.\n3. Fill the grid with one branch (Cedar). Cell B2: `=IF(INDEX(Data!$D$2:$D$92,(COLUMN()-2)*7+ROW()-1)="","no report",INDEX(Data!$D$2:$D$92,(COLUMN()-2)*7+ROW()-1))`. Copy to B2:N8. Without the `=""` test, `INDEX` returns 0 for an empty cell, which would colour a missing day as the lowest value.\n4. Bins: five equal-width bins from zero, set for this branch. In P1 compute the step: `=CEILING(MAX(Data!D2:D92)/5,5)` (30 for Cedar). The edges are P2:P6 `=P$1*1` ... `=P$1*5` (30, 60, 90, 120, 150). Bin ranges for the legend: 0–29, 30–59, 60–89, 90–119, 120–149.\n5. Colours. Select B2:N8, Home > Conditional Formatting > New Rule > Use a formula, one rule per bin, in this order, each with a fill from light to dark in one hue (`#d3ebe4`, `#9ad0c3`, `#56a898`, `#1b7f6b`, `#00493c`):\n   - `=AND(ISNUMBER(B2),B2<$P$1)` lightest\n   - `=AND(ISNUMBER(B2),B2>=$P$1,B2<2*$P$1)`\n   - `=AND(ISNUMBER(B2),B2>=2*$P$1,B2<3*$P$1)`\n   - `=AND(ISNUMBER(B2),B2>=3*$P$1,B2<4*$P$1)`\n   - `=AND(ISNUMBER(B2),B2>=4*$P$1)` darkest (set white font)\n   Use the formula rules rather than a built-in colour scale: a colour scale blends smoothly instead of five bins, and cannot be told to skip text.\n6. The missing day. Add a sixth rule: `=B2="no report"`, with a pattern fill (Format > Fill > Pattern Style "thin diagonal stripe", pattern colour gray) and a gray border. Its fill is not one of the five colours.\n7. Make the cells square (column width about 5, row height 30), the font small, and the numbers visible in the cells. Gridlines off, white borders between cells.\n8. Legend: in P8:P13 type the five bin ranges and "no report", and fill each cell with the matching colour or pattern by hand (or reuse the conditional rules). Write beside it: "Bins are set for this branch."\n9. To switch branch, change the column in step 3 (`$D` to `$B`, `$C` or `$E`) or use `INDEX(Data!$B$2:$E$92, n, MATCH($R$1, Data!$B$1:$E$1, 0))` with the branch name typed in R1; the step in P1 then recomputes the bins.\n10. Add a title cell and alt text (right-click the shape or the grid in Camera view). A column of text next to the grid with the weekday and week start is the data table.\n\n## What Excel cannot do natively\n\n- It cannot draw a heatmap as a chart: this is formatting on a grid and it does not scale or print as a figure unless you paste it as a picture.\n- It cannot show hatching in a legend swatch from a rule; draw the swatch by hand.\n- Conditional formatting rules do not recolour themselves when the step in P1 changes unless the rules refer to `$P$1`, as in step 5.\n',wv=`date,Alder,Birch,Cedar,Dune
2026-01-05,47,9,97,23
2026-01-06,44,13,106,19
2026-01-07,49,13,110,32
2026-01-08,44,10,116,25
2026-01-09,39,13,110,14
2026-01-10,9,6,35,11
2026-01-11,14,5,32,7
2026-01-12,39,9,107,30
2026-01-13,43,16,110,31
2026-01-14,39,15,115,35
2026-01-15,47,17,115,32
2026-01-16,34,12,102,23
2026-01-17,16,6,33,10
2026-01-18,13,4,29,10
2026-01-19,38,13,111,20
2026-01-20,42,16,111,25
2026-01-21,43,18,89,25
2026-01-22,45,12,100,31
2026-01-23,33,14,81,17
2026-01-24,18,8,43,12
2026-01-25,4,4,33,7
2026-01-26,34,8,96,20
2026-01-27,44,11,94,20
2026-01-28,43,10,90,35
2026-01-29,41,17,94,30
2026-01-30,38,11,87,21
2026-01-31,18,3,45,8
2026-02-01,11,9,35,9
2026-02-02,49,12,96,27
2026-02-03,37,14,104,24
2026-02-04,42,16,100,33
2026-02-05,46,11,100,37
2026-02-06,36,11,92,28
2026-02-07,12,5,30,12
2026-02-08,11,2,22,8
2026-02-09,41,6,120,27
2026-02-10,37,8,109,34
2026-02-11,37,18,109,32
2026-02-12,33,12,105,23
2026-02-13,44,12,100,21
2026-02-14,11,4,49,15
2026-02-15,17,5,35,7
2026-02-16,40,15,92,27
2026-02-17,50,18,102,27
2026-02-18,5,1,17,6
2026-02-19,61,18,133,40
2026-02-20,33,18,101,30
2026-02-21,14,3,37,7
2026-02-22,15,6,30,7
2026-02-23,43,7,117,27
2026-02-24,55,13,95,24
2026-02-25,40,13,99,36
2026-02-26,36,16,84,25
2026-02-27,36,8,97,25
2026-02-28,19,4,40,9
2026-03-01,12,8,24,5
2026-03-02,40,9,98,23
2026-03-03,39,17,108,24
2026-03-04,48,13,97,23
2026-03-05,51,13,102,23
2026-03-06,37,13,92,27
2026-03-07,17,8,39,12
2026-03-08,8,5,31,5
2026-03-09,39,10,95,28
2026-03-10,37,8,113,25
2026-03-11,55,15,,36
2026-03-12,40,8,89,26
2026-03-13,40,16,95,20
2026-03-14,16,7,43,8
2026-03-15,10,4,36,9
2026-03-16,35,16,102,29
2026-03-17,48,10,115,35
2026-03-18,39,17,107,22
2026-03-19,43,11,101,29
2026-03-20,36,16,84,30
2026-03-21,14,6,46,6
2026-03-22,16,3,36,7
2026-03-23,35,9,92,24
2026-03-24,41,15,97,28
2026-03-25,34,15,106,27
2026-03-26,41,16,109,26
2026-03-27,34,11,98,21
2026-03-28,16,4,34,17
2026-03-29,9,1,31,10
2026-03-30,34,11,105,25
2026-03-31,48,16,101,30
2026-04-01,37,10,108,32
2026-04-02,46,10,112,27
2026-04-03,31,10,89,21
2026-04-04,18,3,29,8
2026-04-05,11,3,31,3
`,Tv=`date,wind_ms
2023-04-01,2.2
2023-04-02,4.1
2023-04-03,2.0
2023-04-04,0.8
2023-04-05,3.8
2023-04-06,1.4
2023-04-07,3.6
2023-04-08,1.5
2023-04-09,1.9
2023-04-10,2.3
2023-04-11,2.6
2023-04-12,2.5
2023-04-13,2.5
2023-04-14,1.5
2023-04-15,1.6
2023-04-16,1.3
2023-04-17,2.6
2023-04-18,3.2
2023-04-19,2.6
2023-04-20,1.2
2023-04-21,2.3
2023-04-22,3.2
2023-04-23,2.5
2023-04-24,1.8
2023-04-25,1.1
2023-04-26,1.1
2023-04-27,1.4
2023-04-28,3.0
2023-04-29,3.8
2023-04-30,3.1
2023-05-01,3.1
2023-05-02,2.0
2023-05-03,1.4
2023-05-04,1.7
2023-05-05,0.9
2023-05-06,1.3
2023-05-07,1.3
2023-05-08,2.1
2023-05-09,1.3
2023-05-10,0.9
2023-05-11,1.7
2023-05-12,1.3
2023-05-13,1.3
2023-05-14,2.8
2023-05-15,1.7
2023-05-16,2.3
2023-05-17,2.6
2023-05-18,1.9
2023-05-19,1.0
2023-05-20,1.3
2023-05-21,2.1
2023-05-22,
2023-05-23,1.3
2023-05-24,1.2
2023-05-25,3.3
2023-05-26,1.5
2023-05-27,1.5
2023-05-28,1.0
2023-05-29,2.4
2023-05-30,2.2
2023-05-31,1.0
2023-06-01,0.8
2023-06-02,0.9
2023-06-03,3.4
2023-06-04,2.6
2023-06-05,1.3
2023-06-06,1.7
2023-06-07,2.2
2023-06-08,1.2
2023-06-09,1.7
2023-06-10,1.7
2023-06-11,0.4
2023-06-12,1.3
2023-06-13,2.2
2023-06-14,1.7
2023-06-15,2.3
2023-06-16,1.2
2023-06-17,2.0
2023-06-18,2.0
2023-06-19,1.7
2023-06-20,2.4
2023-06-21,4.7
2023-06-22,3.9
2023-06-23,1.4
2023-06-24,0.3
2023-06-25,0.7
2023-06-26,1.8
2023-06-27,0.7
2023-06-28,1.7
2023-06-29,1.1
2023-06-30,0.8
`,Ev=`#!/usr/bin/env python3
"""Rebuild nyc_central_park_wind_2023q2.csv from NOAA GHCN-Daily station USW00094728 (NY City Central Park).
Standard library only. Run from anywhere: python3 -I fetch_and_clean.py
The by_station file grows daily, so the exact bytes retrieved on 2026-12-18 are kept in raw/ and pinned by SHA-256;
if raw/ is empty the script downloads the file and stops if it differs from the pin."""
import csv, datetime as dt, gzip, hashlib, io, os, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "raw")
NAME = "USW00094728.csv.gz"
URL = "https://www.ncei.noaa.gov/pub/data/ghcn/daily/by_station/" + NAME
SHA256 = "ec30ce3122a2c4c9eb9b1364783fb8d751c873f332a1359b0aaba66380ef14ba"
OUT = os.path.join(HERE, "nyc_central_park_wind_2023q2.csv")
START, END = dt.date(2023, 4, 1), dt.date(2023, 6, 30)  # 91 days
ELEMENT = "AWND"  # average daily wind speed, tenths of metres per second


def fetch():
    path = os.path.join(RAW, NAME)
    if not os.path.exists(path):
        os.makedirs(RAW, exist_ok=True)
        req = urllib.request.Request(URL, headers={"User-Agent": "dataset-fetch"})
        with urllib.request.urlopen(req, timeout=120) as r, open(path, "wb") as f:
            f.write(r.read())
    got = hashlib.sha256(open(path, "rb").read()).hexdigest()
    if got != SHA256:
        sys.exit(f"SHA-256 mismatch for {path}\\n expected {SHA256}\\n got      {got}\\nSource changed; refusing to continue.")
    return path


def main():
    vals = {}
    with gzip.open(fetch(), "rt", encoding="utf-8", newline="") as f:
        for r in csv.reader(f):  # ID, DATE, ELEMENT, VALUE, MFLAG, QFLAG, SFLAG, OBS_TIME
            if r[2] == ELEMENT and r[5] == "":  # a quality-flagged value is treated as missing
                vals[r[1]] = int(r[3])
    out = io.StringIO()
    w = csv.writer(out, lineterminator="\\n")
    w.writerow(["date", "wind_ms"])
    d = START
    while d <= END:
        v = vals.get(d.strftime("%Y%m%d"))
        w.writerow([d.isoformat(), "" if v is None else f"{v / 10:.1f}"])  # empty = not reported
        d += dt.timedelta(1)
    with open(OUT, "w", encoding="utf-8", newline="") as f:
        f.write(out.getvalue())
    print("wrote", OUT)


if __name__ == "__main__":
    main()
`;function ey(e){let t=e.trim().split(/\r?\n/),n=t[0].split(`,`).slice(1),r=[],i=Object.fromEntries(n.map(e=>[e,[]]));for(let e of t.slice(1)){let t=e.split(`,`);r.push(t[0]),n.forEach((e,n)=>i[e].push(t[n+1]===void 0||t[n+1]===``?null:Number(t[n+1])))}return{dates:r,names:n,values:i}}var ty=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],ny=[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],ry=e=>(new Date(e+`T00:00:00Z`).getUTCDay()+6)%7,iy=e=>ny[ry(e)],ay=e=>`${iy(e)} ${Number(e.slice(8))} ${ty[Number(e.slice(5,7))-1]}`,oy=e=>`${Number(e.slice(8))} ${ty[Number(e.slice(5,7))-1]}`,sy=e=>e.filter(e=>e!==null),cy=(e,t)=>e.dates.filter((n,r)=>e.values[t][r]===null);function ly(e,t){let n=[];return e.forEach((e,r)=>{(ry(e)===0||n.length===0)&&n.push({start:e,vals:[]}),n[n.length-1].vals.push(t[r])}),n.map(({start:e,vals:t})=>{let n=sy(t),r=n.length?n.reduce((e,t)=>e+t,0):null;return{start:e,days:t.length,n:n.length,total:r,mean:r===null?null:r/n.length,partial:n.length<t.length}})}function uy(e){let t=sy(e),n=t.reduce((e,t)=>e+t,0);return{total:n,n:t.length,mean:t.length?n/t.length:null}}function dy(e,t=5){let n=Math.max(...sy(e)),r=Math.max(1,Math.ceil(n/t/5)*5);return Array.from({length:t},(e,t)=>(t+1)*r)}function fy(e,t){if(e===null)return null;let n=t.findIndex(t=>e<t);return n===-1?t.length-1:n}var py=(e,t)=>`${t===0?0:e[t-1]}–${e[t]-1}`,my=(e,t=0)=>{let n=10**t;return Math.sign(e)*Math.round(Math.abs(e)*n+1e-9)/n},hy=(e,t=0)=>e===null?`—`:my(e,t).toLocaleString(`en-US`,{minimumFractionDigits:t,maximumFractionDigits:t}),gy=`http://www.w3.org/2000/svg`,_y=[`#d3ebe4`,`#9ad0c3`,`#56a898`,`#1b7f6b`,`#00493c`];function vy(e,t,n,r){let i=e.querySelector(`:scope > svg.${t}`);return i||(e.replaceChildren(),(i=document.createElementNS(gy,`svg`)).setAttribute(`class`,t),e.appendChild(i)),D(i).attr(`width`,n).attr(`height`,r).attr(`viewBox`,`0 0 ${n} ${r}`).attr(`xmlns`,gy).attr(`font-family`,N.sans).style(`max-width`,`100%`).style(`overflow`,`visible`)}function yy(e,t){let n=e.select(`:scope > g.${t}`);return n.empty()&&(n=e.append(`g`).attr(`class`,t)),n}var by=e=>(e.selectAll(`*`).remove(),e),z=(e,t,n,r,i)=>P(e.append(`text`),t).attr(`x`,n).attr(`y`,r).text(i);function xy(e,t,n,r){let i=e.map((e,t)=>({y:e,i:t})).sort((e,t)=>e.y-t.y);i.forEach((e,n)=>{n>0&&(e.y=Math.max(e.y,i[n-1].y+t))});for(let e=i.length-1;e>=0;e--)i[e].y>r&&(i[e].y=r),e<i.length-1&&(i[e].y=Math.min(i[e].y,i[e+1].y-t));i.forEach(e=>e.y=Math.max(n,e.y));let a=e.slice();return i.forEach(e=>a[e.i]=e.y),a}var Sy=[{stroke:`#111111`,dash:``,sym:af},{stroke:`#767676`,dash:`6 3`,sym:lf},{stroke:`#444444`,dash:`1.5 3`,sym:ff},{stroke:`#595959`,dash:`8 3 2 3`,sym:cf}],Cy=`separate synthetic daily series, not the quarterly table`,wy=e=>e.slice(0,4),Ty=(e,t)=>t===0?`${oy(e[t])} ${wy(e[t])}`:oy(e[t]),Ey=e=>e.map((e,t)=>t===0||e.slice(8)===`01`?t:-1).filter(e=>e>=0);function e2(e,t){let n=e.d,r=n.names.flatMap(e=>cy(n,e).map(t=>`${e} on ${ay(t)}`));return`Line chart, ${t.grain===`week`?`average per reported day by week`:`daily`} ${e.unit}${n.names.length>1?` for ${n.names.join(`, `)}`:``}, ${ay(n.dates[0])} to ${ay(n.dates.at(-1))}. ${r.length?t.mode===`zero`?`Not reported: ${r.join(`; `)}, drawn as zero.`:`No report: ${r.join(`; `)}, shown as a gap.`:`No missing days.`}${e.synthetic?` Synthetic data.`:``}`}function t2(e,t,n){let{d:r}=t,i=n.width<520,a=r.names.length>1,o=i?38:46,s=a?i?62:76:14,c=i?210:270,l=n.static?0:38,u=n.width-o-s,d=fh(`${n.grain===`day`&&t.axis?t.axis:n.grain===`week`?`Average ${t.unit} per reported day, Monday–Sunday weeks`:`${t.unit[0].toUpperCase()}${t.unit.slice(1)} per day`}${t.synthetic?` · ${Cy}`:``}`,n.width-o-4),f=44+c+64+l+(d.length-1)*13,p=vy(e,`vg3-line`,n.width,f);F(p.node(),t.title,e2(t,n));let m=r.dates.length,h=n.grain===`week`?r.names.map(e=>ly(r.dates,r.values[e])):[],g=n.grain===`week`?h[0]?.length??0:m,_=e=>n.grain===`week`?Math.min(m-1,e*7+3):e,v=O().domain([0,m-1]).range([o,o+u]),y=(e,t)=>{if(n.grain===`week`)return h[r.names.indexOf(e)][t].mean;let i=r.values[e][t];return i===null&&n.mode===`zero`?0:i},b=r.names.flatMap(e=>Array.from({length:g},(t,n)=>y(e,n))).filter(e=>e!==null),x=O().domain([0,yc(b)??1]).nice(5).domain()[1],S=O().domain([0,x]).range([44+c,44]),C=44+c,w=by(yy(p,`grid`));for(let e of S.ticks(i?4:5))w.append(`line`).attr(`x1`,o).attr(`x2`,o+u).attr(`y1`,S(e)).attr(`y2`,S(e)).attr(`stroke`,e===0?N.axisLine:N.grid),z(w,{size:11,mono:!0,fill:N.textMute,anchor:`end`},o-8,S(e)+4,hy(e,+(t.dp>0&&x<=10)));for(let e of Ey(r.dates)){w.append(`line`).attr(`x1`,v(e)).attr(`x2`,v(e)).attr(`y1`,C).attr(`y2`,C+4).attr(`stroke`,N.axisLine);let t=z(w,{size:11,mono:!0,fill:N.textMute,anchor:e===0?`start`:`middle`},v(e),C+18,oy(r.dates[e]));e===0&&t.append(`tspan`).attr(`x`,v(e)).attr(`dy`,12).text(wy(r.dates[0]))}let T=z(w,{size:11,fill:N.textMute},o,C+50,``);d.forEach((e,t)=>T.append(`tspan`).attr(`x`,o).attr(`dy`,t?13:0).text(e));let E=by(yy(p,`guides`));if(t.event){let e=v(r.dates.indexOf(t.event.date));E.append(`line`).attr(`x1`,e).attr(`x2`,e).attr(`y1`,38).attr(`y2`,C).attr(`stroke`,N.mute).attr(`stroke-dasharray`,`1 3`),z(E,{size:11,fill:N.textMute,anchor:`end`},e-5,20,t.event.label).append(`tspan`).attr(`x`,e-5).attr(`dy`,13).text(oy(t.event.date))}if(n.mode===`gap`&&n.grain===`day`)for(let e of r.names)for(let t of cy(r,e)){let n=v(r.dates.indexOf(t));E.append(`line`).attr(`x1`,n).attr(`x2`,n).attr(`y1`,38).attr(`y2`,C).attr(`stroke`,N.loss).attr(`stroke-dasharray`,`4 3`).attr(`stroke-width`,1.2),z(E,{size:11,weight:600,fill:N.loss,anchor:`middle`},n,20,`No report`).append(`tspan`).attr(`x`,n).attr(`dy`,13).attr(`font-weight`,400).text(`${a?e+`, `:``}${oy(t)}`)}let ee=yy(p,`series`).attr(`role`,`list`).selectAll(`g.series`).data(r.names,e=>e).join(`g`).attr(`class`,`series`),te=tf().defined(e=>y(ne,e)!==null).x(e=>v(_(e))).y(e=>S(y(ne,e))),ne=``,re=[],ie=[];if(ee.each(function(e){ne=e;let t=by(D(this)),i=r.values[e],o=uy(i),s=Math.min(...sy(i)),c=Math.max(...sy(i)),l=cy(r,e),u=`${e}. ${o.n} of ${m} days reported, lowest ${s} on ${ay(r.dates[i.indexOf(s)])}, highest ${c} on ${ay(r.dates[i.indexOf(c)])}.${l.length?` No report on ${l.map(ay).join(`, `)}${n.mode===`zero`?`; drawn as zero in this view`:`; shown as a gap`}.`:``}`;t.attr(`role`,`listitem`).attr(`tabindex`,0).attr(`aria-label`,u);let d=Array.from({length:g},(e,t)=>t),f=a?Sy[r.names.indexOf(e)%Sy.length]:{stroke:N.ink,dash:``,sym:af};if(t.append(`path`).attr(`d`,te(d)).attr(`fill`,`none`).attr(`stroke`,f.stroke).attr(`stroke-width`,1.75).attr(`stroke-dasharray`,f.dash||null).attr(`stroke-linejoin`,`round`),a)for(let r of d){let i=y(e,r);i!==null&&(n.grain===`week`||r%7==0)&&t.append(`path`).attr(`d`,pf().type(f.sym).size(26)()).attr(`transform`,`translate(${v(_(r))},${S(i)})`).attr(`fill`,f.stroke)}if(n.grain===`week`){let n=h[r.names.indexOf(e)];d.forEach(e=>{let r=n[e];if(r.mean===null)return;let i=t.append(`circle`).attr(`cx`,v(_(e))).attr(`cy`,S(r.mean)).attr(`r`,r.partial?4.5:2.5);r.partial?(i.attr(`fill`,N.bg).attr(`stroke`,N.loss).attr(`stroke-width`,1.8),z(t,{size:11,weight:600,fill:N.loss,anchor:`middle`},v(_(e)),S(r.mean)-10,`${r.n} of ${r.days} days`)):i.attr(`fill`,f.stroke)})}else n.mode===`gap`&&i.forEach((e,n)=>{e!==null&&(i[n-1]===null||i[n+1]===null)&&t.append(`circle`).attr(`cx`,v(n)).attr(`cy`,S(e)).attr(`r`,2.5).attr(`fill`,f.stroke)});let p=y(e,g-1),b=sy(i).slice(-7);ie.push(p===null?C:S(p)),re.push(S(xc(b)??0))}),a){let e=xy(re,14,48,C),t=by(yy(p,`ends`));r.names.forEach((n,r)=>{let i=Sy[r%Sy.length],a=o+u;Math.abs(e[r]-ie[r])>2&&t.append(`polyline`).attr(`points`,`${a+2},${ie[r]} ${a+7},${ie[r]} ${a+12},${e[r]}`).attr(`fill`,`none`).attr(`stroke`,i.stroke).attr(`stroke-width`,1),z(t,{size:12,weight:600},a+15,e[r]+4,n)})}let ae=by(yy(p,`hover`));if(!n.static&&n.grain===`day`){let e=ae.append(`line`).attr(`y1`,38).attr(`y2`,C).attr(`stroke`,N.ink).attr(`stroke-width`,1).attr(`display`,`none`).attr(`pointer-events`,`none`),t=P(ae.append(`text`),{size:11,mono:!0}).attr(`x`,o).attr(`y`,C+70).attr(`pointer-events`,`none`),n=t.append(`tspan`).attr(`x`,o).attr(`font-weight`,600),i=t.append(`tspan`).attr(`x`,o).attr(`dy`,14),a=t=>{e.attr(`display`,null).attr(`x1`,v(t)).attr(`x2`,v(t)),n.text(ay(r.dates[t])),i.text(r.names.map(e=>`${e} ${r.values[e][t]===null?`no report`:r.values[e][t]}`).join(` · `))};ae.append(`rect`).attr(`x`,o).attr(`y`,38).attr(`width`,u).attr(`height`,c+6).attr(`fill`,`none`).attr(`pointer-events`,`all`).on(`pointermove`,e=>a(Math.max(0,Math.min(m-1,Math.round(v.invert(gt(e)[0])))))).on(`pointerleave`,()=>{e.attr(`display`,`none`),n.text(``),i.text(``)})}}function n2(e,t){let n=e.d,r=t===`shared`?`all on one scale from zero`:t===`free`?`each on its own scale from zero, maximum printed in each title`:`each stretched to fill its own height, with no scale shown`;return`Four small line charts, one per branch (${n.names.join(`, `)}), daily ${e.unit}, ${r}. ${n.names.flatMap(e=>cy(n,e).map(t=>`${e} has no report on ${ay(t)}, shown as a gap.`)).join(` `)}${e.synthetic?` Synthetic data.`:``}`}function r2(e,t,n){let{d:r}=t,i=n.width<520,a=n.width>=620?2:1,o=(n.width-22*(a-1))/a,s=i?96:118,c=Math.ceil(r.names.length/a),l=fh(`${t.unit[0].toUpperCase()}${t.unit.slice(1)} per day${t.synthetic?` · ${Cy}`:``}`,n.width),u=c*(20+s+24)+(c-1)*10+22+l.length*14+(n.scale===`cropped`?16:0),d=vy(e,`vg3-panels`,n.width,u);F(d.node(),t.title,n2(t,n.scale));let f=r.dates.length,p=n.scale===`cropped`?6:34,m=O().domain([0,f-1]).range([p,o-6]),h=O().domain([0,yc(r.names.flatMap(e=>sy(r.values[e])))??1]).nice(3).domain()[1];yy(d,`panels`).attr(`role`,`list`).selectAll(`g.panel`).data(r.names,e=>e).join(`g`).attr(`class`,`panel`).each(function(e,i){let c=by(D(this)),l=i%a,u=Math.floor(i/a);c.attr(`transform`,`translate(${l*(o+22)},${u*(20+s+24+10)})`).attr(`role`,`listitem`).attr(`tabindex`,0);let d=r.values[e],g=sy(d),_=Math.min(...g),v=Math.max(...g),y=O().domain([0,v]).nice(3).domain()[1],b=n.scale===`shared`?[0,h]:n.scale===`free`?[0,y]:[_,v],x=O().domain(b).range([20+s,24]),S=cy(r,e);c.attr(`aria-label`,`${e}. ${g.length} of ${f} days reported, from ${_} to ${v} cases a day.${S.length?` No report on ${S.map(ay).join(`, `)}, shown as a gap.`:``} ${n.scale===`shared`?`Scale 0 to ${h}, the same on every panel.`:n.scale===`free`?`Own scale 0 to ${y}.`:`Scale stretched to this panel's own lowest and highest day, not shown.`}`);let C=z(c,{size:13,weight:700},0,12,e);if(n.scale===`free`&&C.append(`tspan`).attr(`font-weight`,400).attr(`fill`,N.textMute).attr(`font-size`,11).text(`  own scale 0–${y}`),S.length&&z(c,{size:11,weight:600,fill:N.loss,anchor:`end`},o-6,12,`${g.length} of ${f} days reported`),n.scale!==`cropped`)for(let e of n.scale===`shared`?_c(0,h,3):[0,y])c.append(`line`).attr(`x1`,p).attr(`x2`,o-6).attr(`y1`,x(e)).attr(`y2`,x(e)).attr(`stroke`,e===0?N.axisLine:N.grid),z(c,{size:10,mono:!0,fill:N.textMute,anchor:`end`},p-6,x(e)+3.5,String(e));for(let e of Ey(r.dates))z(c,{size:10,mono:!0,fill:N.textMute,anchor:e===0?`start`:`middle`},m(e),20+s+15,Ty(r.dates,e));if(t.event){let e=m(r.dates.indexOf(t.event.date));c.append(`line`).attr(`x1`,e).attr(`x2`,e).attr(`y1`,20).attr(`y2`,20+s).attr(`stroke`,N.mute).attr(`stroke-dasharray`,`1 3`),i===0&&z(c,{size:10,fill:N.textMute,anchor:`end`},e-4,30,`${t.event.label.toLowerCase()}, ${oy(t.event.date)}`)}for(let e of S){let t=m(r.dates.indexOf(e));c.append(`line`).attr(`x1`,t).attr(`x2`,t).attr(`y1`,20).attr(`y2`,20+s).attr(`stroke`,N.loss).attr(`stroke-dasharray`,`4 3`),z(c,{size:10,weight:600,fill:N.loss,anchor:`end`},t-4,30,`No report, ${oy(e)}`)}let w=tf().defined(e=>d[e]!==null).x(e=>m(e)).y(e=>x(d[e]));c.append(`path`).attr(`d`,w(r.dates.map((e,t)=>t))).attr(`fill`,`none`).attr(`stroke`,N.ink).attr(`stroke-width`,1.5).attr(`stroke-linejoin`,`round`),d.forEach((e,t)=>{e!==null&&(d[t-1]===null||d[t+1]===null)&&c.append(`circle`).attr(`cx`,m(t)).attr(`cy`,x(e)).attr(`r`,2.5).attr(`fill`,N.ink)})});let g=by(yy(d,`note`)),_=u-4-(l.length-1)*14;n.scale===`cropped`&&z(g,{size:11,fill:N.textMute},0,_-14,`Each panel is stretched from its own lowest to its own highest day. No scale is shown.`);let v=z(g,{size:11,fill:N.textMute},0,_,``);l.forEach((e,t)=>v.append(`tspan`).attr(`x`,0).attr(`dy`,t?14:0).text(e))}var i2=0;function a2(e,t,n){let r=e.d,i=cy(r,t);return`Calendar heatmap of daily ${e.unit} for ${t}, ${r.dates.length/7} weeks as columns and Monday to Sunday as rows, one blue-green hue from light (low) to dark (high). ${i.length?n===`hatched`?`No report on ${i.map(ay).join(`, `)}, shown as a hatched cell.`:`No report on ${i.map(ay).join(`, `)}, coloured like the lowest bin.`:`No missing days.`}${e.synthetic?` Synthetic data.`:``}`}function o2(e,t,n){let{d:r}=t,i=r.values[n.name],a=dy(i),o=Math.ceil(r.dates.length/7),s=Math.max(14,Math.min(56,Math.floor((n.width-34-4)/o))),c=s-2,l=s>=30,u=a.map((e,t)=>({text:py(a,t),fill:_y[t]})),d=i.some(e=>e===null);n.missing===`hatched`&&d&&u.push({text:`no report`,fill:N.bg,hatch:!0});let f=e=>28+e.text.length*6.8+10,p=[[]],m=0;for(let e of u)m+f(e)>n.width-34&&p.at(-1).length&&(p.push([]),m=0),p.at(-1).push(e),m+=f(e);let h=24+7*s+16,g=wy(r.dates[0]),_=fh(`${t.unit[0].toUpperCase()}${t.unit.slice(1)} per day, ${n.name}, ${oy(r.dates[0])} to ${oy(r.dates.at(-1))} ${g}${t.synthetic?` (${Cy})`:``}; bins set for this branch`,n.width-34-4),v=(_.length-1)*13,y=h+30+v+p.length*22+6,b=vy(e,`vg3-cal`,n.width,y);F(b.node(),t.title,a2(t,n.name,n.missing));let x=`vg3-hatch-${++i2}`,S=by(yy(b,`defs`)).append(`defs`).append(`pattern`).attr(`id`,x).attr(`patternUnits`,`userSpaceOnUse`).attr(`width`,5).attr(`height`,5).attr(`patternTransform`,`rotate(45)`);S.append(`rect`).attr(`width`,5).attr(`height`,5).attr(`fill`,N.bg),S.append(`line`).attr(`x1`,0).attr(`x2`,0).attr(`y1`,0).attr(`y2`,5).attr(`stroke`,N.textMute).attr(`stroke-width`,1.6);let C=by(yy(b,`axes`));[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`].forEach((e,t)=>{(s>=22||t%2==0)&&z(C,{size:11,fill:N.textMute,anchor:`end`},28,24+t*s+s/2+4,e)});let w=``;for(let e=0;e<o;e++){let t=r.dates[e*7],n=t.slice(5,7);n!==w&&z(C,{size:11,fill:N.textMute},34+e*s,16,oy(t).split(` `)[1]+(e===0?` ${wy(t)}`:``)),w=n}let T=r.dates[o*7-1]??r.dates.at(-1);T.slice(5,7)!==w&&z(C,{size:11,fill:N.textMute},34+(o-1)*s,16,oy(T).split(` `)[1]);let E=Math.ceil(42/s);z(C,{size:10,fill:N.textMute,anchor:`end`},28,24+7*s+13,`Week`);for(let e=0;e<o;e+=E)z(C,{size:10,mono:!0,fill:N.textMute},34+e*s,24+7*s+13,oy(r.dates[e*7]));yy(b,`weeks`).attr(`role`,`list`).selectAll(`g.week`).data(Array.from({length:o},(e,t)=>t),e=>e).join(`g`).attr(`class`,`week`).each(function(e){let t=by(D(this)),o=Array.from({length:7},(t,n)=>e*7+n).filter(e=>e<r.dates.length);t.attr(`role`,`listitem`).attr(`tabindex`,0).attr(`aria-label`,`Week of ${oy(r.dates[o[0]])}: ${o.map(e=>`${iy(r.dates[e])} ${i[e]===null?`no report`:i[e]}`).join(`, `)}.`);for(let u of o){let d=i[u],f=o.indexOf(u),p=fy(d,a),m=d===null,h=m&&n.missing===`hatched`,g=h?`url(#${x})`:_y[p??0],_=34+e*s,v=24+f*s,y=t.append(`rect`).attr(`x`,_).attr(`y`,v).attr(`width`,c).attr(`height`,c).attr(`rx`,2).attr(`fill`,g);h?y.attr(`stroke`,N.textMute).attr(`stroke-width`,1):y.attr(`stroke`,`#000`).attr(`stroke-opacity`,.14).attr(`stroke-width`,.75),y.append(`title`).text(`${ay(r.dates[u])}: ${m?h?`no report`:`no report (coloured as the lowest bin)`:d}`),l&&!h&&z(t,{size:10,mono:!0,fill:(p??0)>=3?`#ffffff`:N.ink,anchor:`middle`},_+c/2,v+c/2+3.5,m?`0`:String(d)).attr(`pointer-events`,`none`)}});let ee=by(yy(b,`legend`)),te=z(ee,{size:11,fill:N.textMute},34,h+20,``);_.forEach((e,t)=>te.append(`tspan`).attr(`x`,34).attr(`dy`,t?13:0).text(e)),p.forEach((e,t)=>{let n=34;for(let r of e){let e=ee.append(`rect`).attr(`x`,n).attr(`y`,h+28+v+t*22).attr(`width`,18).attr(`height`,14).attr(`rx`,2).attr(`fill`,r.hatch?`url(#${x})`:r.fill);r.hatch?e.attr(`stroke`,N.textMute):e.attr(`stroke`,`#000`).attr(`stroke-opacity`,.14).attr(`stroke-width`,.75),z(ee,{size:11,mono:!0},n+24,h+39+v+t*22,r.text),n+=f(r)}})}var s2=t({default:()=>e4}),B=ey(wv),c2={d:B,unit:`completed cases`,dp:0,synthetic:!0,event:{date:`2026-02-18`,label:`System outage`},title:`Daily completed cases by branch, synthetic, 5 Jan to 5 Apr 2026`},l2=`day`,u2=`shared`,d2=`Cedar`;function f2(e,t,n,r,i){let a=document.createElement(`div`);a.className=`seg`,a.setAttribute(`role`,`group`),a.setAttribute(`aria-label`,e);let o=t.map(([e,a])=>{let s=document.createElement(`button`);return s.type=`button`,s.textContent=a,s.setAttribute(`aria-pressed`,String(n()===e)),s.addEventListener(`click`,()=>{r(e),o.forEach((n,r)=>n.setAttribute(`aria-pressed`,String(t[r][0]===e))),i()}),s});return a.append(...o),a}var p2=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`);function m2(e,t,n,r,i){let a=(e,t=!1)=>`<tr>${e.map((e,n)=>t?`<th scope="col">${e}</th>`:n===0?`<th scope="row">${e}</th>`:`<td>${e}</td>`).join(``)}</tr>`;e.innerHTML=`<div class="table-scroll"><table class="data-table"><caption>${p2(t)}</caption><thead>${a(n,!0)}</thead><tbody>${r.map(e=>a(e)).join(``)}</tbody>${i?`<tfoot>${i.map(e=>`<tr>${e.map((e,t)=>t===0?`<th scope="row">${e}</th>`:`<td>${e}</td>`).join(``)}</tr>`).join(``)}</tfoot>`:``}</table></div>`}function h2(e,t,n,r){let i=document.createElement(`div`);return e(i,{width:960,static:!0}),hm(i.querySelector(`svg`),t,n,r)}var g2={label:`Data (CSV, raw)`,filename:`daily-cases.csv`,mime:`text/csv`,content:()=>wv},_2=`Synthetic data invented for teaching: daily completed cases for four branches, Mon 5 Jan to Sun 5 Apr 2026. One missing report (Cedar, 11 Mar) and one system outage (18 Feb). This is a separate synthetic daily series, not the quarterly branch table used in other chapters.`,v2=(e,t)=>t2(e,c2,{width:t.width,static:t.static,mode:`gap`,grain:l2}),y2={slug:`line-chart`,renderMain:v2,renderFlawed:(e,t)=>t2(e,c2,{width:t.width,static:t.static,mode:`zero`,grain:`day`}),renderFixed:(e,t)=>t2(e,c2,{width:t.width,static:t.static,mode:`gap`,grain:`day`}),flawedCaption:`The missing Cedar report on 11 Mar is drawn as 0, so Cedar appears to crash to nothing, a deeper fall than the real outage on 18 Feb.`,fixedCaption:`The line breaks at the missing day and a dashed marker says “No report”. The real outage on 18 Feb stays the only fall.`,controls:e=>[f2(`Time step`,[[`day`,`Daily`],[`week`,`Weekly average`]],()=>l2,e=>l2=e,e)],altText:()=>e2(c2,{mode:`gap`,grain:l2}),summary:()=>`Cedar did not report on Wed 11 Mar, so it has 90 days of numbers in a 91-day quarter. The gap is left open. In the weekly view the week of 9 Mar is averaged over the 6 days that were reported and is flagged “6 of 7 days”.`,renderTable(e){let t=Object.fromEntries(B.names.map(e=>[e,ly(B.dates,B.values[e])])),n=t[B.names[0]].map((e,n)=>[oy(e.start),...B.names.map(e=>{let r=t[e][n];return`${hy(r.mean,1)}${r.partial?` <small>(${r.n} of ${r.days} days)</small>`:``}`})]),r=B.names.map(e=>{let t=uy(B.values[e]);return`${hy(t.mean,1)} <small>(${t.n} days)</small>`});m2(e,`Average completed cases per reported day, by week starting Monday (synthetic). A day with no report is left out of the average, not counted as zero; “n of 7 days” shows how many days stand behind a figure.`,[`Week starting`,...B.names],n,[[`Whole quarter`,...r]])},downloads:[g2,{label:`Chart (SVG)`,filename:`line-chart.svg`,mime:`image/svg+xml`,content:()=>h2(v2,c2.title,e2(c2,{mode:`gap`,grain:l2}),_2)},{label:`D3 example (HTML)`,filename:`line-chart-d3.html`,mime:`text/html`,content:()=>hv},{label:`Python example`,filename:`line-chart.py`,mime:`text/x-python`,content:()=>gv},{label:`Excel steps`,filename:`excel-steps.md`,mime:`text/markdown`,content:()=>_v}]},b2=(e,t)=>r2(e,c2,{width:t.width,static:t.static,scale:u2}),x2={slug:`small-multiples`,renderMain:b2,renderFlawed:(e,t)=>r2(e,c2,{width:t.width,static:t.static,scale:`cropped`}),renderFixed:(e,t)=>r2(e,c2,{width:t.width,static:t.static,scale:`shared`}),flawedCaption:`Each panel is stretched from its own lowest to its own highest day with no scale shown, so Birch, at 1 to 18 cases a day, swings as wildly as Cedar, at 17 to 133.`,fixedCaption:`One scale from zero on every panel: Cedar is plainly the big branch, and Birch’s smaller swings look as small as they are.`,controls:e=>[f2(`Scale`,[[`shared`,`Same scale`],[`free`,`Own scale from zero`]],()=>u2,e=>u2=e,e)],altText:()=>n2(c2,u2),summary:()=>`Four panels, one per branch, share the same dates. On the shared scale Cedar reaches 133 cases in a day and Birch 18, so Birch’s line sits low and flat. With each panel on its own scale from zero, the maximum is printed in each title so the reader can still compare sizes.`,renderTable(e){m2(e,`Daily completed cases per branch, 5 Jan to 5 Apr 2026 (synthetic). Averages and totals use reported days only.`,[`Branch`,`Days reported`,`Lowest day`,`Highest day`,`Average per reported day`,`Total, reported days`],B.names.map(e=>{let t=B.values[e],n=uy(t),r=sy(t);return[e,`${n.n} of ${B.dates.length}`,String(Math.min(...r)),String(Math.max(...r)),hy(n.mean,1),hy(n.total)]}))},downloads:[g2,{label:`Chart (SVG)`,filename:`small-multiples.svg`,mime:`image/svg+xml`,content:()=>h2(b2,c2.title,n2(c2,u2),_2)},{label:`D3 example (HTML)`,filename:`small-multiples-d3.html`,mime:`text/html`,content:()=>vv},{label:`Python example`,filename:`small-multiples.py`,mime:`text/x-python`,content:()=>yv},{label:`Excel steps`,filename:`excel-steps.md`,mime:`text/markdown`,content:()=>bv}]},S2=(e,t)=>o2(e,c2,{width:t.width,static:t.static,missing:`hatched`,name:d2}),C2={slug:`calendar-heatmap`,renderMain:S2,renderFlawed:(e,t)=>o2(e,c2,{width:t.width,static:t.static,missing:`lowest`,name:`Cedar`}),renderFixed:(e,t)=>o2(e,c2,{width:t.width,static:t.static,missing:`hatched`,name:`Cedar`}),flawedCaption:`Cedar’s missing Wednesday 11 Mar is coloured with the lowest bin and printed as 0, so it looks like a second outage on a weekday.`,fixedCaption:`The same day is a hatched cell with its own “no report” entry in the legend. Of the weekdays, only 18 Feb is in the lowest bin.`,controls:e=>[f2(`Branch`,B.names.map(e=>[e,e]),()=>d2,e=>d2=e,e)],altText:()=>a2(c2,d2,`hatched`),summary:()=>{let e=cy(B,d2);return`${d2}: ${uy(B.values[d2]).n} of ${B.dates.length} days reported${e.length?`; no report on ${e.map(ay).join(`, `)}, shown hatched`:``}. Colour bins are set per branch and listed in the legend.`},renderTable(e){let t=B.values[d2],n=dy(t),r=Array.from({length:B.dates.length/7},(e,t)=>t).map(e=>[oy(B.dates[e*7]),...Array.from({length:7},(r,i)=>t[e*7+i]===null?`no report`:`${t[e*7+i]} <small>(bin ${fy(t[e*7+i],n)+1})</small>`)]);m2(e,`${d2}: daily completed cases (synthetic), weeks as rows. Colour bins for this branch: ${n.map((e,t)=>`${t+1} = ${py(n,t)}`).join(`, `)}.`,[`Week starting`,`Mon`,`Tue`,`Wed`,`Thu`,`Fri`,`Sat`,`Sun`],r)},downloads:[g2,{label:`Chart (SVG)`,filename:`calendar-heatmap.svg`,mime:`image/svg+xml`,content:()=>h2(S2,c2.title,a2(c2,d2,`hatched`),_2)},{label:`D3 example (HTML)`,filename:`calendar-heatmap-d3.html`,mime:`text/html`,content:()=>xv},{label:`Python example`,filename:`calendar-heatmap.py`,mime:`text/x-python`,content:()=>Sv},{label:`Excel steps`,filename:`excel-steps.md`,mime:`text/markdown`,content:()=>Cv}]},w2=ey(Tv),T2={d:w2,unit:`wind speed`,dp:1,synthetic:!1,title:`Daily average wind speed, NYC Central Park, 1 Apr to 30 Jun 2023`,axis:`Daily average wind speed, metres per second · NOAA GHCN-Daily, Central Park`};function E2(){let e=w2.values.wind_ms,t=e.indexOf(null),n=uy(e),r=Math.min(...sy(e));return{s:e,i:t,t:n,lo:r,loDate:w2.dates[e.indexOf(r)],hi:Math.max(...sy(e)),hiDate:w2.dates[e.indexOf(Math.max(...sy(e)))],meanIfZero:n.total/w2.dates.length}}var e4={chapter:3,slug:`when-did-it-happen`,entries:[y2,x2,C2],real:{title:`Does it happen with real numbers?`,lede:`Daily average wind speed at New York’s Central Park weather station for April to June 2023, with one day the station did not report.`,renderMain:(e,t)=>t2(e,T2,{width:t.width,static:t.static,mode:`gap`,grain:`day`}),altText:()=>e2({...T2,unit:`average wind speed in metres per second`},{mode:`gap`,grain:`day`}),finding(){let e=E2();return`The station reported 90 of the 91 days from 1 April to 30 June 2023; ${ay(w2.dates[e.i])} has no value. Reported days average ${hy(e.t.mean,2)} m/s, between ${hy(e.lo,1)} m/s on ${ay(e.loDate)} and ${hy(e.hi,1)} m/s on ${ay(e.hiDate)}. The days either side read ${hy(e.s[e.i-1],1)} and ${hy(e.s[e.i+1],1)} m/s. Read as zero, the missing day would be a dead calm, lower than every day that was reported, and would pull the average down to ${hy(e.meanIfZero,2)} m/s.`},source:{Dataset:`Global Historical Climatology Network daily (GHCN-Daily), station USW00094728, NY City Central Park, element AWND (average daily wind speed)`,Source:`<a href="https://www.ncei.noaa.gov/pub/data/ghcn/daily/by_station/USW00094728.csv.gz">NOAA NCEI GHCN-Daily, by-station file</a>; documentation: <a href="https://www.ncei.noaa.gov/products/land-based-station/global-historical-climatology-network-daily">GHCN-Daily overview</a>`,Retrieved:`18 December 2026`,Licence:`US government data, in the public domain and free to reuse (NOAA NCEI states there are no restrictions on GHCN-Daily). Attribution requested: Menne, M.J., I. Durre, R.S. Vose, B.E. Gleason and T.G. Houston, 2012: An overview of the Global Historical Climatology Network-Daily database. J. Atmos. Oceanic Technol., 29, 897-910.`,Fields:`date (ISO yyyy-mm-dd); wind_ms = average daily wind speed in metres per second, one decimal (source unit is tenths of m/s). An empty cell means the station reported nothing that day.`,Selection:`1 April to 30 June 2023 (91 days), one station, one element. A window with exactly one missing day was chosen on purpose, to show what a gap looks like in real data.`,Cleaning:`<code>chapters/3-when-did-it-happen/real/fetch_and_clean.py</code> checks the pinned SHA-256 of the raw file, keeps AWND values with no quality flag, writes every calendar day, and leaves absent days empty. It rebuilds the CSV byte for byte.`,Caveat:`The source file grows daily, so the exact bytes retrieved on 18 December 2026 are kept in raw/ and pinned. Why 22 May 2023 has no value was not investigated. Wind speed can be low but is never exactly zero over a day, so zero would be a wrong fill for a missing day.`},downloads:[{label:`Cleaned data (CSV)`,filename:`nyc_central_park_wind_2023q2.csv`,mime:`text/csv`,content:()=>Tv},{label:`Cleaning script (Python)`,filename:`fetch_and_clean.py`,mime:`text/x-python`,content:()=>Ev}]}},t4=`case_id,branch,days_to_complete
C001,Cedar,5.0
C002,Cedar,5.2
C003,Cedar,26.8
C004,Cedar,20.6
C005,Cedar,5.0
C006,Cedar,2.2
C007,Cedar,2.8
C008,Cedar,5.3
C009,Cedar,26.9
C010,Cedar,15.0
C011,Cedar,26.5
C012,Cedar,5.1
C013,Cedar,5.0
C014,Cedar,15.5
C015,Cedar,4.9
C016,Cedar,5.6
C017,Cedar,33.8
C018,Cedar,3.6
C019,Cedar,4.7
C020,Cedar,12.3
C021,Cedar,4.8
C022,Cedar,10.1
C023,Cedar,4.9
C024,Cedar,4.8
C025,Cedar,4.9
C026,Cedar,5.3
C027,Cedar,36.6
C028,Cedar,53.4
C029,Cedar,12.9
C030,Cedar,5.0
C031,Cedar,7.9
C032,Cedar,9.7
C033,Cedar,19.6
C034,Cedar,12.4
C035,Cedar,13.9
C036,Cedar,13.4
C037,Cedar,15.3
C038,Cedar,8.6
C039,Cedar,25.8
C040,Cedar,4.9
C041,Cedar,15.9
C042,Cedar,5.0
C043,Cedar,4.9
C044,Cedar,5.1
C045,Cedar,23.0
C046,Cedar,34.9
C047,Cedar,19.5
C048,Cedar,27.1
C049,Cedar,4.9
C050,Cedar,4.7
C051,Cedar,22.0
C052,Cedar,5.0
C053,Cedar,20.1
C054,Cedar,18.4
C055,Cedar,4.9
C056,Cedar,20.4
C057,Cedar,27.2
C058,Cedar,28.6
C059,Cedar,5.0
C060,Cedar,63.2
C061,Cedar,8.4
C062,Cedar,9.7
C063,Cedar,15.6
C064,Cedar,12.7
C065,Cedar,7.1
C066,Cedar,3.0
C067,Cedar,4.9
C068,Cedar,22.4
C069,Cedar,4.7
C070,Cedar,11.4
C071,Cedar,6.0
C072,Cedar,3.6
C073,Cedar,31.2
C074,Cedar,6.1
C075,Cedar,5.1
C076,Cedar,60.1
C077,Cedar,69.8
C078,Cedar,5.0
C079,Cedar,4.9
C080,Cedar,39.6
C081,Cedar,10.0
C082,Cedar,6.2
C083,Cedar,5.1
C084,Cedar,5.0
C085,Cedar,1.9
C086,Cedar,6.1
C087,Cedar,9.6
C088,Cedar,17.8
C089,Cedar,4.9
C090,Cedar,5.5
C091,Cedar,12.4
C092,Cedar,4.9
C093,Cedar,5.8
C094,Cedar,9.0
C095,Cedar,14.9
C096,Cedar,14.0
C097,Cedar,9.8
C098,Cedar,13.6
C099,Cedar,5.2
C100,Cedar,5.0
C101,Cedar,55.9
C102,Cedar,7.1
C103,Cedar,4.9
C104,Cedar,16.4
C105,Cedar,10.9
C106,Cedar,10.9
C107,Cedar,66.2
C108,Cedar,4.8
C109,Cedar,6.2
C110,Cedar,5.0
C111,Cedar,5.2
C112,Cedar,4.8
C113,Cedar,20.0
C114,Cedar,16.4
C115,Cedar,40.5
C116,Cedar,19.0
C117,Cedar,4.7
C118,Cedar,4.7
C119,Cedar,4.9
C120,Cedar,5.0
C121,Cedar,3.3
C122,Cedar,47.4
C123,Cedar,4.8
C124,Cedar,12.8
C125,Cedar,18.3
C126,Cedar,3.8
C127,Cedar,39.8
C128,Cedar,35.5
C129,Cedar,18.5
C130,Cedar,15.3
C131,Cedar,6.9
C132,Cedar,6.0
C133,Cedar,5.8
C134,Cedar,14.7
C135,Cedar,5.1
C136,Cedar,5.1
C137,Cedar,32.9
C138,Cedar,4.9
C139,Cedar,12.2
C140,Cedar,5.0
C141,Cedar,5.0
C142,Cedar,6.8
C143,Cedar,3.4
C144,Cedar,16.8
C145,Cedar,5.1
C146,Cedar,33.4
C147,Cedar,2.0
C148,Cedar,4.9
C149,Cedar,24.5
C150,Cedar,6.6
C151,Cedar,37.5
C152,Cedar,64.1
C153,Cedar,10.0
C154,Cedar,5.3
C155,Cedar,29.6
C156,Cedar,38.3
C157,Cedar,4.9
C158,Cedar,5.0
C159,Cedar,19.8
C160,Cedar,11.8
C161,Cedar,14.9
C162,Cedar,5.1
C163,Cedar,8.3
C164,Cedar,5.0
C165,Cedar,26.8
C166,Cedar,38.8
C167,Cedar,5.0
C168,Cedar,5.1
C169,Cedar,4.6
C170,Cedar,9.4
C171,Cedar,4.2
C172,Cedar,4.9
C173,Cedar,7.7
C174,Cedar,2.5
C175,Cedar,23.5
C176,Cedar,5.1
C177,Cedar,11.7
C178,Cedar,5.2
C179,Cedar,13.1
C180,Cedar,4.7
C181,Cedar,20.1
C182,Cedar,9.6
C183,Cedar,7.9
C184,Cedar,4.9
C185,Cedar,13.4
C186,Cedar,13.3
C187,Cedar,5.0
C188,Cedar,4.7
C189,Cedar,4.9
C190,Cedar,4.9
C191,Cedar,6.5
C192,Cedar,4.9
C193,Cedar,24.1
C194,Cedar,5.0
C195,Cedar,20.6
C196,Cedar,5.9
C197,Cedar,2.7
C198,Cedar,4.7
C199,Cedar,38.1
C200,Cedar,6.5
C201,Cedar,20.7
C202,Cedar,12.3
C203,Cedar,5.0
C204,Cedar,21.9
C205,Cedar,4.8
C206,Cedar,27.5
C207,Cedar,13.5
C208,Cedar,6.9
C209,Cedar,19.1
C210,Cedar,13.7
C211,Cedar,10.8
C212,Cedar,35.2
C213,Cedar,6.0
C214,Cedar,10.4
C215,Cedar,12.6
C216,Cedar,5.0
C217,Cedar,31.9
C218,Cedar,44.0
C219,Cedar,4.9
C220,Cedar,3.0
C221,Cedar,4.8
C222,Cedar,5.6
C223,Cedar,7.7
C224,Cedar,52.9
C225,Cedar,7.9
C226,Cedar,16.0
C227,Cedar,12.6
C228,Cedar,5.1
C229,Cedar,11.3
C230,Cedar,7.4
C231,Cedar,10.8
C232,Cedar,16.9
C233,Cedar,2.0
C234,Cedar,14.5
C235,Cedar,26.7
C236,Cedar,61.1
C237,Cedar,4.9
C238,Cedar,4.9
C239,Cedar,5.0
C240,Cedar,17.2
`,n4=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Strip plot: days to complete, one dot per case</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 800px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; }
  caption { text-align: left; font-size: 0.9rem; color: #444; padding-bottom: 0.3rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Strip plot: days to complete, one dot per case</h1>
<p>Synthetic data: 240 invented days-to-complete values for one branch. Replace the contents of the <code>&lt;script type="text/csv" id="data"&gt;</code> block to use other data (columns case_id, branch, days_to_complete).</p>
<svg id="chart"></svg>
<table id="summary"></table>

<script type="text/csv" id="data">
case_id,branch,days_to_complete
C001,Cedar,5.0
C002,Cedar,5.2
C003,Cedar,26.8
C004,Cedar,20.6
C005,Cedar,5.0
C006,Cedar,2.2
C007,Cedar,2.8
C008,Cedar,5.3
C009,Cedar,26.9
C010,Cedar,15.0
C011,Cedar,26.5
C012,Cedar,5.1
C013,Cedar,5.0
C014,Cedar,15.5
C015,Cedar,4.9
C016,Cedar,5.6
C017,Cedar,33.8
C018,Cedar,3.6
C019,Cedar,4.7
C020,Cedar,12.3
C021,Cedar,4.8
C022,Cedar,10.1
C023,Cedar,4.9
C024,Cedar,4.8
C025,Cedar,4.9
C026,Cedar,5.3
C027,Cedar,36.6
C028,Cedar,53.4
C029,Cedar,12.9
C030,Cedar,5.0
C031,Cedar,7.9
C032,Cedar,9.7
C033,Cedar,19.6
C034,Cedar,12.4
C035,Cedar,13.9
C036,Cedar,13.4
C037,Cedar,15.3
C038,Cedar,8.6
C039,Cedar,25.8
C040,Cedar,4.9
C041,Cedar,15.9
C042,Cedar,5.0
C043,Cedar,4.9
C044,Cedar,5.1
C045,Cedar,23.0
C046,Cedar,34.9
C047,Cedar,19.5
C048,Cedar,27.1
C049,Cedar,4.9
C050,Cedar,4.7
C051,Cedar,22.0
C052,Cedar,5.0
C053,Cedar,20.1
C054,Cedar,18.4
C055,Cedar,4.9
C056,Cedar,20.4
C057,Cedar,27.2
C058,Cedar,28.6
C059,Cedar,5.0
C060,Cedar,63.2
C061,Cedar,8.4
C062,Cedar,9.7
C063,Cedar,15.6
C064,Cedar,12.7
C065,Cedar,7.1
C066,Cedar,3.0
C067,Cedar,4.9
C068,Cedar,22.4
C069,Cedar,4.7
C070,Cedar,11.4
C071,Cedar,6.0
C072,Cedar,3.6
C073,Cedar,31.2
C074,Cedar,6.1
C075,Cedar,5.1
C076,Cedar,60.1
C077,Cedar,69.8
C078,Cedar,5.0
C079,Cedar,4.9
C080,Cedar,39.6
C081,Cedar,10.0
C082,Cedar,6.2
C083,Cedar,5.1
C084,Cedar,5.0
C085,Cedar,1.9
C086,Cedar,6.1
C087,Cedar,9.6
C088,Cedar,17.8
C089,Cedar,4.9
C090,Cedar,5.5
C091,Cedar,12.4
C092,Cedar,4.9
C093,Cedar,5.8
C094,Cedar,9.0
C095,Cedar,14.9
C096,Cedar,14.0
C097,Cedar,9.8
C098,Cedar,13.6
C099,Cedar,5.2
C100,Cedar,5.0
C101,Cedar,55.9
C102,Cedar,7.1
C103,Cedar,4.9
C104,Cedar,16.4
C105,Cedar,10.9
C106,Cedar,10.9
C107,Cedar,66.2
C108,Cedar,4.8
C109,Cedar,6.2
C110,Cedar,5.0
C111,Cedar,5.2
C112,Cedar,4.8
C113,Cedar,20.0
C114,Cedar,16.4
C115,Cedar,40.5
C116,Cedar,19.0
C117,Cedar,4.7
C118,Cedar,4.7
C119,Cedar,4.9
C120,Cedar,5.0
C121,Cedar,3.3
C122,Cedar,47.4
C123,Cedar,4.8
C124,Cedar,12.8
C125,Cedar,18.3
C126,Cedar,3.8
C127,Cedar,39.8
C128,Cedar,35.5
C129,Cedar,18.5
C130,Cedar,15.3
C131,Cedar,6.9
C132,Cedar,6.0
C133,Cedar,5.8
C134,Cedar,14.7
C135,Cedar,5.1
C136,Cedar,5.1
C137,Cedar,32.9
C138,Cedar,4.9
C139,Cedar,12.2
C140,Cedar,5.0
C141,Cedar,5.0
C142,Cedar,6.8
C143,Cedar,3.4
C144,Cedar,16.8
C145,Cedar,5.1
C146,Cedar,33.4
C147,Cedar,2.0
C148,Cedar,4.9
C149,Cedar,24.5
C150,Cedar,6.6
C151,Cedar,37.5
C152,Cedar,64.1
C153,Cedar,10.0
C154,Cedar,5.3
C155,Cedar,29.6
C156,Cedar,38.3
C157,Cedar,4.9
C158,Cedar,5.0
C159,Cedar,19.8
C160,Cedar,11.8
C161,Cedar,14.9
C162,Cedar,5.1
C163,Cedar,8.3
C164,Cedar,5.0
C165,Cedar,26.8
C166,Cedar,38.8
C167,Cedar,5.0
C168,Cedar,5.1
C169,Cedar,4.6
C170,Cedar,9.4
C171,Cedar,4.2
C172,Cedar,4.9
C173,Cedar,7.7
C174,Cedar,2.5
C175,Cedar,23.5
C176,Cedar,5.1
C177,Cedar,11.7
C178,Cedar,5.2
C179,Cedar,13.1
C180,Cedar,4.7
C181,Cedar,20.1
C182,Cedar,9.6
C183,Cedar,7.9
C184,Cedar,4.9
C185,Cedar,13.4
C186,Cedar,13.3
C187,Cedar,5.0
C188,Cedar,4.7
C189,Cedar,4.9
C190,Cedar,4.9
C191,Cedar,6.5
C192,Cedar,4.9
C193,Cedar,24.1
C194,Cedar,5.0
C195,Cedar,20.6
C196,Cedar,5.9
C197,Cedar,2.7
C198,Cedar,4.7
C199,Cedar,38.1
C200,Cedar,6.5
C201,Cedar,20.7
C202,Cedar,12.3
C203,Cedar,5.0
C204,Cedar,21.9
C205,Cedar,4.8
C206,Cedar,27.5
C207,Cedar,13.5
C208,Cedar,6.9
C209,Cedar,19.1
C210,Cedar,13.7
C211,Cedar,10.8
C212,Cedar,35.2
C213,Cedar,6.0
C214,Cedar,10.4
C215,Cedar,12.6
C216,Cedar,5.0
C217,Cedar,31.9
C218,Cedar,44.0
C219,Cedar,4.9
C220,Cedar,3.0
C221,Cedar,4.8
C222,Cedar,5.6
C223,Cedar,7.7
C224,Cedar,52.9
C225,Cedar,7.9
C226,Cedar,16.0
C227,Cedar,12.6
C228,Cedar,5.1
C229,Cedar,11.3
C230,Cedar,7.4
C231,Cedar,10.8
C232,Cedar,16.9
C233,Cedar,2.0
C234,Cedar,14.5
C235,Cedar,26.7
C236,Cedar,61.1
C237,Cedar,4.9
C238,Cedar,4.9
C239,Cedar,5.0
C240,Cedar,17.2
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const FONT = "'Schibsted Grotesk', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const INK = "#111111", MUTE = "#767676", TEXTMUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd";

// Round half up like the book (toFixed); drop a trailing .0 when strip is true.
const fmt = (x, dp = 1, strip = true) => { const s = x.toFixed(dp); return strip && dp === 1 ? s.replace(/\\.0$/, "") : s; };

function T(g, x, y, s, o = {}) {
  const t = g.append("text").attr("x", x).attr("y", y).attr("font-family", o.mono ? MONO : FONT)
    .attr("font-size", o.size || 12).attr("font-weight", o.weight || 400).attr("fill", o.fill || INK)
    .attr("text-anchor", o.anchor || "start").text(s);
  if (o.halo) t.attr("stroke", "#ffffff").attr("stroke-width", 4).attr("paint-order", "stroke");
  return t;
}
function L(g, x1, y1, x2, y2, stroke = INK, sw = 1, dash) {
  const l = g.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2).attr("stroke", stroke).attr("stroke-width", sw);
  if (dash) l.attr("stroke-dasharray", dash);
  return l;
}
function C(g, x, y, r, fill = INK, op = 1, stroke = "none", sw = 1) {
  return g.append("circle").attr("cx", x).attr("cy", y).attr("r", r).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw);
}
function R(g, x, y, w, h, fill = INK, op = 1) {
  return g.append("rect").attr("x", x).attr("y", y).attr("width", w).attr("height", h).attr("fill", fill).attr("fill-opacity", op);
}
function P(g, d, fill = "none", stroke = INK, sw = 1, op = 1) {
  return g.append("path").attr("d", d).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw).attr("stroke-linejoin", "round");
}
function note(g, x, y, s, maxChars, size = 11, fill = TEXTMUTE) {
  const lines = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && cur.length + 1 + w.length > maxChars) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  lines.push(cur);
  lines.forEach((ln, i) => T(g, x, y + i * 15, ln, { size, fill }));
}
// A fresh svg inside #chart with title and desc for assistive technology.
function newSvg(W, H, title, desc) {
  const svg = d3.select("#chart").attr("width", W).attr("height", H).attr("viewBox", \`0 0 \${W} \${H}\`)
    .attr("role", "img").attr("aria-labelledby", "svg-title svg-desc").attr("font-family", FONT);
  svg.selectAll("*").remove();
  svg.append("title").attr("id", "svg-title").text(title);
  svg.append("desc").attr("id", "svg-desc").text(desc);
  svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#ffffff");
  return svg;
}
function fillTable(sel, caption, head, rows) {
  const t = d3.select(sel);
  t.selectAll("*").remove();
  t.append("caption").text(caption);
  t.append("thead").append("tr").selectAll("th").data(head).join("th").attr("scope", "col").text((d) => d);
  t.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td").data((r) => r).join("td").text((d) => d);
}

const X_MAX = 70;
const WINDOW = [4.5, 5.4]; // the batch window used throughout chapter 4, inclusive
const SYN = "Synthetic: 240 invented days-to-complete values for one branch (Cedar)";

// Fixed pseudo-random number in [0, 1) from an integer: the same jitter as the book and the Python example.
function hash01(i) {
  let h = Math.imul(i + 1, 2654435761);
  h ^= h >>> 15; h = Math.imul(h, 2246822519);
  h ^= h >>> 13; h = Math.imul(h, 3266489917);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
const readDays = (text) => d3.csvParse(text.trim()).filter((r) => r.days_to_complete !== "").map((r) => +r.days_to_complete);
function quantile(sorted, p) {
  const h = (sorted.length - 1) * p, lo = Math.floor(h), hi = Math.ceil(h);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (h - lo);
}
function summarize(vals) {
  const s = [...vals].sort((a, b) => a - b);
  return { n: s.length, mean: d3.mean(s), median: quantile(s, 0.5), q1: quantile(s, 0.25), q3: quantile(s, 0.75), min: s[0], max: s[s.length - 1] };
}
// Left-closed bins [lo, hi) of equal width, empty bins included.
function histogram(vals, width, origin) {
  const idx = (x) => Math.floor(Math.round(((x - origin) / width) * 1e9) / 1e9);
  const first = idx(d3.min(vals)), last = idx(d3.max(vals));
  const bins = d3.range(first, last + 1).map((k) => ({ lo: +(k * width + origin).toFixed(6), hi: +((k + 1) * width + origin).toFixed(6), count: 0 }));
  for (const x of vals) bins[idx(x) - first].count++;
  return bins;
}
const shareAtOrBelow = (vals, x) => vals.filter((v) => v <= x).length / vals.length;
const inWindow = (vals) => vals.filter((v) => v >= WINDOW[0] && v <= WINDOW[1]);

function xAxis(g, sx, y, yTop, title, grid = true) {
  L(g, sx(0), y, sx(X_MAX), y, AXIS);
  for (const t of d3.range(0, X_MAX + 1, 10)) {
    if (grid) L(g, sx(t), yTop, sx(t), y, GRID);
    T(g, sx(t), y + 16, t, { size: 11, anchor: "middle", fill: TEXTMUTE, mono: true });
  }
  T(g, sx(0), y + 35, title, { size: 12, fill: TEXTMUTE });
}
function markerLines(g, sx, s, y0, y1) {
  L(g, sx(s.median), y0, sx(s.median), y1, INK, 1.5);
  L(g, sx(s.mean), y0 + 16, sx(s.mean), y1, INK, 1.5, "5 3");
  T(g, sx(s.median) - 5, y0 + 10, \`Median \${fmt(s.median)} days\`, { weight: 600, anchor: "end" });
  T(g, sx(s.mean) + 5, y0 + 26, \`Mean \${fmt(s.mean)} days\`, { weight: 600 });
}
function summaryTable(vals) {
  const s = summarize(vals), win = inWindow(vals);
  fillTable("#summary", \`\${SYN}. Summary of days to complete, all \${s.n} cases.\`, ["Measure", "Days"], [
    ["Cases", s.n], ["Mean (sum of days / cases)", fmt(s.mean, 2)], ["Median (middle case)", fmt(s.median)],
    ["First quartile", fmt(s.q1)], ["Third quartile", fmt(s.q3, 2)], ["Shortest / longest", \`\${fmt(s.min)} / \${fmt(s.max)}\`],
    [\`Cases from \${WINDOW[0]} to \${WINDOW[1]} days\`, \`\${win.length} (\${fmt((win.length / s.n) * 100)}%)\`],
  ]);
}

function drawStripPlot(csvText) {
  const vals = readDays(csvText), s = summarize(vals), win = inWindow(vals);
  const W = 760, ml = 14, mr = 16;
  const sx = d3.scaleLinear().domain([0, X_MAX]).range([ml, W - mr]);
  const top = 50, bandH = 124, bandBottom = top + bandH, bracketY = bandBottom + 10, axisY = bracketY + 34;
  const svg = newSvg(W, axisY + 76, "Strip plot of days to complete, jittered, with median, mean and the cluster counted",
    \`\${SYN}. \${s.n} cases; median \${fmt(s.median)} days, mean \${fmt(s.mean)} days; \${win.length} cases between \${fmt(d3.min(win))} and \${fmt(d3.max(win))} days. Dots are spread up and down and semi-transparent so overlapping cases darken.\`);
  xAxis(svg, sx, axisY, top, "Days to complete (one dot per case)");
  svg.append("g").attr("aria-hidden", "true").selectAll("circle").data(vals).join("circle")
    .attr("cx", (v) => sx(v)).attr("cy", (v, i) => top + 6 + hash01(i * 7 + 3) * (bandH - 12))
    .attr("r", 3.2).attr("fill", INK).attr("fill-opacity", 0.28);
  markerLines(svg, sx, s, 14, bandBottom);
  const x0 = sx(d3.min(win)), x1 = sx(d3.max(win));
  P(svg, \`M\${x0},\${bracketY - 4}V\${bracketY}H\${x1}V\${bracketY - 4}\`, "none", INK, 1.5);
  T(svg, (x0 + x1) / 2, bracketY + 16, \`\${win.length} cases (\${fmt((win.length / s.n) * 100)}%) between \${fmt(d3.min(win))} and \${fmt(d3.max(win))} days\`, { weight: 600, anchor: "middle" });
  note(svg, ml, axisY + 52, \`\${SYN}. Dots are jittered up and down by a fixed pattern and drawn 28% opaque, so darker means more cases.\`, 120);
  summaryTable(vals);
}

drawStripPlot(document.getElementById("data").textContent);
<\/script>
</body>
</html>
`,r4=`#!/usr/bin/env python3
"""Strip plot of days to complete: one jittered, semi-transparent dot per case, median and mean marked, the 5-day cluster counted. Standard library only.

Usage: python3 strip-plot.py <input.csv> <output.svg>
Input columns: case_id, branch, days_to_complete (empty days_to_complete = missing, row dropped).
Writes a standalone SVG with <title> and <desc>, and prints a one-line finding.
"""
import csv
import math
import sys
from decimal import Decimal, ROUND_HALF_UP
from xml.sax.saxutils import escape

FONT = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"
INK, MUTE, TEXTMUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"


def fmt(x, dp=1, strip=True):
    """Round half up (like JavaScript toFixed); strip a trailing .0 when strip is True."""
    s = str(Decimal(repr(round(x, 9))).quantize(Decimal(1).scaleb(-dp), rounding=ROUND_HALF_UP))
    return s[:-2] if strip and dp == 1 and s.endswith(".0") else s


class Svg:
    """Tiny SVG writer. Presentation attributes only, so the file stands alone."""

    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc, self.parts = w, h, title, desc, []

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{stroke}" stroke-width="{sw}"{d}/>')

    def rect(self, x, y, w, h, fill=INK, op=1, stroke="none", sw=1, cls=""):
        c = f' class="{cls}"' if cls else ""
        self.parts.append(f'<rect{c} x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def circle(self, x, y, r, fill=INK, op=1, stroke="none", sw=1):
        self.parts.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def path(self, d, fill="none", stroke=INK, sw=1, op=1):
        self.parts.append(f'<path d="{d}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')

    def text(self, x, y, s, size=12, anchor="start", fill=INK, weight=400, mono=False, halo=False):
        h = f' stroke="#ffffff" stroke-width="4" paint-order="stroke"' if halo else ""
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}" font-family="{MONO if mono else FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{h}>{escape(str(s))}</text>')

    def wrapped(self, x, y, s, max_chars, size=11, fill=TEXTMUTE):
        lines, cur = [], ""
        for w in s.split():
            if cur and len(cur) + 1 + len(w) > max_chars:
                lines.append(cur)
                cur = w
            else:
                cur = f"{cur} {w}".strip()
        lines.append(cur)
        for i, ln in enumerate(lines):
            self.text(x, y + i * 15, ln, size=size, fill=fill)

    def save(self, path):
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" '
                f'role="img" aria-labelledby="svg-title svg-desc" font-family="{FONT}">'
                f'<title id="svg-title">{escape(self.title)}</title><desc id="svg-desc">{escape(self.desc)}</desc>'
                f'<rect width="{self.w}" height="{self.h}" fill="#ffffff"/>')
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + "\\n" + "\\n".join(self.parts) + "\\n</svg>\\n")


X_MAX = 70
WINDOW = (4.5, 5.4)  # the batch window used throughout chapter 4, inclusive
SYN = "Synthetic: 240 invented days-to-complete values for one branch (Cedar)"


def imul(a, b):
    return (a * b) & 0xFFFFFFFF


def hash01(i):
    """Fixed pseudo-random number in [0, 1) from an integer (same as the book's jitter)."""
    h = imul(i + 1, 2654435761)
    h ^= h >> 15
    h = imul(h, 2246822519)
    h ^= h >> 13
    h = imul(h, 3266489917)
    h ^= h >> 16
    return h / 4294967296


def read_days(path):
    with open(path, newline="", encoding="utf-8") as f:
        return [float(r["days_to_complete"]) for r in csv.DictReader(f) if r["days_to_complete"].strip() != ""]


def quantile(sorted_vals, p):
    h = (len(sorted_vals) - 1) * p
    lo, hi = math.floor(h), math.ceil(h)
    return sorted_vals[lo] + (sorted_vals[hi] - sorted_vals[lo]) * (h - lo)


def summarize(vals):
    s = sorted(vals)
    return {"n": len(s), "mean": sum(s) / len(s), "median": quantile(s, 0.5), "q1": quantile(s, 0.25),
            "q3": quantile(s, 0.75), "min": s[0], "max": s[-1]}


def histogram(vals, width, origin):
    """Left-closed bins [lo, hi) of equal width, empty bins included. Returns [(lo, hi, count)]."""
    idx = lambda x: math.floor(round((x - origin) / width * 1e9) / 1e9)
    first, last = idx(min(vals)), idx(max(vals))
    counts = [0] * (last - first + 1)
    for x in vals:
        counts[idx(x) - first] += 1
    return [(round(k * width + origin, 6), round((k + 1) * width + origin, 6), counts[k - first]) for k in range(first, last + 1)]


def share_at_or_below(vals, x):
    return sum(1 for v in vals if v <= x) / len(vals)


def in_window(vals):
    return [v for v in vals if WINDOW[0] <= v <= WINDOW[1]]


def x_axis(svg, sx, y, y_top, title, ticks=range(0, X_MAX + 1, 10), grid=True):
    svg.line(sx(0), y, sx(X_MAX), y, AXIS)
    for t in ticks:
        if grid:
            svg.line(sx(t), y_top, sx(t), y, GRID)
        svg.text(sx(t), y + 16, t, size=11, anchor="middle", fill=TEXTMUTE, mono=True)
    svg.text(sx(0), y + 35, title, size=12, fill=TEXTMUTE)


def marker_lines(svg, sx, s, y0, y1):
    svg.line(sx(s["median"]), y0, sx(s["median"]), y1, INK, 1.5)
    svg.line(sx(s["mean"]), y0 + 16, sx(s["mean"]), y1, INK, 1.5, "5 3")
    svg.text(sx(s["median"]) - 5, y0 + 10, f"Median {fmt(s['median'])} days", 12, "end", INK, 600)
    svg.text(sx(s["mean"]) + 5, y0 + 26, f"Mean {fmt(s['mean'])} days", 12, "start", INK, 600)


def draw(vals, out):
    s = summarize(vals)
    win = in_window(vals)
    W, ml, mr = 760, 14, 16
    sx = lambda v: ml + v / X_MAX * (W - ml - mr)
    top, band_h = 50, 124
    band_bottom = top + band_h
    bracket_y = band_bottom + 10
    axis_y = bracket_y + 34
    H = axis_y + 76
    svg = Svg(W, H, "Strip plot of days to complete, jittered, with median, mean and the cluster counted",
              f"{SYN}. {s['n']} cases; median {fmt(s['median'])} days, mean {fmt(s['mean'])} days; {len(win)} cases between "
              f"{fmt(min(win))} and {fmt(max(win))} days. Dots are spread up and down and semi-transparent so overlapping cases darken.")
    x_axis(svg, sx, axis_y, top, "Days to complete (one dot per case)")
    for i, v in enumerate(vals):
        svg.circle(sx(v), top + 6 + hash01(i * 7 + 3) * (band_h - 12), 3.2, INK, 0.28)
    marker_lines(svg, sx, s, 14, band_bottom)
    x0, x1 = sx(min(win)), sx(max(win))
    svg.path(f"M{x0:.2f},{bracket_y - 4}V{bracket_y}H{x1:.2f}V{bracket_y - 4}", sw=1.5)
    svg.text((x0 + x1) / 2, bracket_y + 16, f"{len(win)} cases ({fmt(len(win) / s['n'] * 100)}%) between {fmt(min(win))} and {fmt(max(win))} days",
             12, "middle", INK, 600)
    svg.wrapped(ml, axis_y + 52, f"{SYN}. Dots are jittered up and down by a fixed pattern and drawn 28% opaque, so darker means more cases.", 120)
    svg.save(out)
    near = sum(1 for v in vals if abs(v - s["mean"]) <= 2)
    print(f"{s['n']} cases: median {fmt(s['median'])} days, mean {fmt(s['mean'])} days; {fmt(share_at_or_below(vals, s['mean']) * 100)}% finish by the mean; "
          f"{len(win)} cases ({fmt(len(win) / s['n'] * 100)}%) finish between {fmt(min(win))} and {fmt(max(win))} days; longest {fmt(s['max'])} days.")


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    draw(read_days(sys.argv[1]), sys.argv[2])


if __name__ == "__main__":
    main()
`,i4='# Strip plot in Excel (native scatter chart)\n\nExcel has no strip plot. Build it from a scatter chart: days on the horizontal axis, a random vertical offset on the other.\n\n1. Paste `days-to-complete.csv` into a sheet. Columns: A `case_id`, B `branch`, C `days_to_complete`. Leave missing days empty and delete those rows before charting.\n2. Add a jitter column D `jitter`: `=RAND()`. Then copy D and use Paste Special > Values, because `RAND()` recalculates on every edit and the dots would move each time. Excel cannot seed `RAND()`, so your jitter will differ from the book\'s fixed pattern; the picture is the same but the dots are not in the same places.\n3. Select C and D (days first, jitter second) and choose Insert > Scatter (markers only).\n4. Format the series: circle markers, size 6, fill dark gray with 70% transparency, no border. The transparency is what makes crowded places darker, so do not skip it.\n5. Horizontal axis: Minimum 0, Maximum 70, Major unit 10, title "Days to complete (one dot per case)". Vertical axis: Minimum 0, Maximum 1; delete the axis labels and gridlines, since the vertical position means nothing.\n6. Median and mean: in F1 put `=MEDIAN(C2:C241)`, in F2 put `=AVERAGE(C2:C241)`. Add a series "Median" with X = `F1,F1` (two cells, both holding the median) and Y = 0 and 1, drawn as a solid line with no markers; add "Mean" the same way with a dashed line. Label each series\' top point with its name and value (Data Labels > Value From Cells).\n7. Cluster count: in F4 put `=COUNTIFS(C2:C241,">=4.5",C2:C241,"<=5.4")` (80) and in F5 `=F4/COUNT(C2:C241)` (33.3%). Put them in the chart title or a text box.\n8. Add a chart title, a note "Synthetic data" and alt text (right-click chart > Edit Alt Text).\n\n## What Excel cannot do natively\n\n- It cannot seed `RAND()`, so jitter cannot be reproduced; paste values to freeze it.\n- It cannot bracket a range of dots; draw a rectangle shape by hand or use the labelled count from step 7.\n- The median and mean lines do not move with the data unless the helper cells they use are formulas (step 6 uses formulas, so they do).\n',a4=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Histogram: days to complete, 2-day bins</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 800px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; }
  caption { text-align: left; font-size: 0.9rem; color: #444; padding-bottom: 0.3rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Histogram: days to complete, 2-day bins</h1>
<p>Synthetic data: 240 invented days-to-complete values for one branch. Replace the contents of the <code>&lt;script type="text/csv" id="data"&gt;</code> block to use other data (columns case_id, branch, days_to_complete).</p>
<svg id="chart"></svg>
<table id="summary"></table>
<table id="bins"></table>

<script type="text/csv" id="data">
case_id,branch,days_to_complete
C001,Cedar,5.0
C002,Cedar,5.2
C003,Cedar,26.8
C004,Cedar,20.6
C005,Cedar,5.0
C006,Cedar,2.2
C007,Cedar,2.8
C008,Cedar,5.3
C009,Cedar,26.9
C010,Cedar,15.0
C011,Cedar,26.5
C012,Cedar,5.1
C013,Cedar,5.0
C014,Cedar,15.5
C015,Cedar,4.9
C016,Cedar,5.6
C017,Cedar,33.8
C018,Cedar,3.6
C019,Cedar,4.7
C020,Cedar,12.3
C021,Cedar,4.8
C022,Cedar,10.1
C023,Cedar,4.9
C024,Cedar,4.8
C025,Cedar,4.9
C026,Cedar,5.3
C027,Cedar,36.6
C028,Cedar,53.4
C029,Cedar,12.9
C030,Cedar,5.0
C031,Cedar,7.9
C032,Cedar,9.7
C033,Cedar,19.6
C034,Cedar,12.4
C035,Cedar,13.9
C036,Cedar,13.4
C037,Cedar,15.3
C038,Cedar,8.6
C039,Cedar,25.8
C040,Cedar,4.9
C041,Cedar,15.9
C042,Cedar,5.0
C043,Cedar,4.9
C044,Cedar,5.1
C045,Cedar,23.0
C046,Cedar,34.9
C047,Cedar,19.5
C048,Cedar,27.1
C049,Cedar,4.9
C050,Cedar,4.7
C051,Cedar,22.0
C052,Cedar,5.0
C053,Cedar,20.1
C054,Cedar,18.4
C055,Cedar,4.9
C056,Cedar,20.4
C057,Cedar,27.2
C058,Cedar,28.6
C059,Cedar,5.0
C060,Cedar,63.2
C061,Cedar,8.4
C062,Cedar,9.7
C063,Cedar,15.6
C064,Cedar,12.7
C065,Cedar,7.1
C066,Cedar,3.0
C067,Cedar,4.9
C068,Cedar,22.4
C069,Cedar,4.7
C070,Cedar,11.4
C071,Cedar,6.0
C072,Cedar,3.6
C073,Cedar,31.2
C074,Cedar,6.1
C075,Cedar,5.1
C076,Cedar,60.1
C077,Cedar,69.8
C078,Cedar,5.0
C079,Cedar,4.9
C080,Cedar,39.6
C081,Cedar,10.0
C082,Cedar,6.2
C083,Cedar,5.1
C084,Cedar,5.0
C085,Cedar,1.9
C086,Cedar,6.1
C087,Cedar,9.6
C088,Cedar,17.8
C089,Cedar,4.9
C090,Cedar,5.5
C091,Cedar,12.4
C092,Cedar,4.9
C093,Cedar,5.8
C094,Cedar,9.0
C095,Cedar,14.9
C096,Cedar,14.0
C097,Cedar,9.8
C098,Cedar,13.6
C099,Cedar,5.2
C100,Cedar,5.0
C101,Cedar,55.9
C102,Cedar,7.1
C103,Cedar,4.9
C104,Cedar,16.4
C105,Cedar,10.9
C106,Cedar,10.9
C107,Cedar,66.2
C108,Cedar,4.8
C109,Cedar,6.2
C110,Cedar,5.0
C111,Cedar,5.2
C112,Cedar,4.8
C113,Cedar,20.0
C114,Cedar,16.4
C115,Cedar,40.5
C116,Cedar,19.0
C117,Cedar,4.7
C118,Cedar,4.7
C119,Cedar,4.9
C120,Cedar,5.0
C121,Cedar,3.3
C122,Cedar,47.4
C123,Cedar,4.8
C124,Cedar,12.8
C125,Cedar,18.3
C126,Cedar,3.8
C127,Cedar,39.8
C128,Cedar,35.5
C129,Cedar,18.5
C130,Cedar,15.3
C131,Cedar,6.9
C132,Cedar,6.0
C133,Cedar,5.8
C134,Cedar,14.7
C135,Cedar,5.1
C136,Cedar,5.1
C137,Cedar,32.9
C138,Cedar,4.9
C139,Cedar,12.2
C140,Cedar,5.0
C141,Cedar,5.0
C142,Cedar,6.8
C143,Cedar,3.4
C144,Cedar,16.8
C145,Cedar,5.1
C146,Cedar,33.4
C147,Cedar,2.0
C148,Cedar,4.9
C149,Cedar,24.5
C150,Cedar,6.6
C151,Cedar,37.5
C152,Cedar,64.1
C153,Cedar,10.0
C154,Cedar,5.3
C155,Cedar,29.6
C156,Cedar,38.3
C157,Cedar,4.9
C158,Cedar,5.0
C159,Cedar,19.8
C160,Cedar,11.8
C161,Cedar,14.9
C162,Cedar,5.1
C163,Cedar,8.3
C164,Cedar,5.0
C165,Cedar,26.8
C166,Cedar,38.8
C167,Cedar,5.0
C168,Cedar,5.1
C169,Cedar,4.6
C170,Cedar,9.4
C171,Cedar,4.2
C172,Cedar,4.9
C173,Cedar,7.7
C174,Cedar,2.5
C175,Cedar,23.5
C176,Cedar,5.1
C177,Cedar,11.7
C178,Cedar,5.2
C179,Cedar,13.1
C180,Cedar,4.7
C181,Cedar,20.1
C182,Cedar,9.6
C183,Cedar,7.9
C184,Cedar,4.9
C185,Cedar,13.4
C186,Cedar,13.3
C187,Cedar,5.0
C188,Cedar,4.7
C189,Cedar,4.9
C190,Cedar,4.9
C191,Cedar,6.5
C192,Cedar,4.9
C193,Cedar,24.1
C194,Cedar,5.0
C195,Cedar,20.6
C196,Cedar,5.9
C197,Cedar,2.7
C198,Cedar,4.7
C199,Cedar,38.1
C200,Cedar,6.5
C201,Cedar,20.7
C202,Cedar,12.3
C203,Cedar,5.0
C204,Cedar,21.9
C205,Cedar,4.8
C206,Cedar,27.5
C207,Cedar,13.5
C208,Cedar,6.9
C209,Cedar,19.1
C210,Cedar,13.7
C211,Cedar,10.8
C212,Cedar,35.2
C213,Cedar,6.0
C214,Cedar,10.4
C215,Cedar,12.6
C216,Cedar,5.0
C217,Cedar,31.9
C218,Cedar,44.0
C219,Cedar,4.9
C220,Cedar,3.0
C221,Cedar,4.8
C222,Cedar,5.6
C223,Cedar,7.7
C224,Cedar,52.9
C225,Cedar,7.9
C226,Cedar,16.0
C227,Cedar,12.6
C228,Cedar,5.1
C229,Cedar,11.3
C230,Cedar,7.4
C231,Cedar,10.8
C232,Cedar,16.9
C233,Cedar,2.0
C234,Cedar,14.5
C235,Cedar,26.7
C236,Cedar,61.1
C237,Cedar,4.9
C238,Cedar,4.9
C239,Cedar,5.0
C240,Cedar,17.2
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const FONT = "'Schibsted Grotesk', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const INK = "#111111", MUTE = "#767676", TEXTMUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd";

// Round half up like the book (toFixed); drop a trailing .0 when strip is true.
const fmt = (x, dp = 1, strip = true) => { const s = x.toFixed(dp); return strip && dp === 1 ? s.replace(/\\.0$/, "") : s; };

function T(g, x, y, s, o = {}) {
  const t = g.append("text").attr("x", x).attr("y", y).attr("font-family", o.mono ? MONO : FONT)
    .attr("font-size", o.size || 12).attr("font-weight", o.weight || 400).attr("fill", o.fill || INK)
    .attr("text-anchor", o.anchor || "start").text(s);
  if (o.halo) t.attr("stroke", "#ffffff").attr("stroke-width", 4).attr("paint-order", "stroke");
  return t;
}
function L(g, x1, y1, x2, y2, stroke = INK, sw = 1, dash) {
  const l = g.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2).attr("stroke", stroke).attr("stroke-width", sw);
  if (dash) l.attr("stroke-dasharray", dash);
  return l;
}
function C(g, x, y, r, fill = INK, op = 1, stroke = "none", sw = 1) {
  return g.append("circle").attr("cx", x).attr("cy", y).attr("r", r).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw);
}
function R(g, x, y, w, h, fill = INK, op = 1) {
  return g.append("rect").attr("x", x).attr("y", y).attr("width", w).attr("height", h).attr("fill", fill).attr("fill-opacity", op);
}
function P(g, d, fill = "none", stroke = INK, sw = 1, op = 1) {
  return g.append("path").attr("d", d).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw).attr("stroke-linejoin", "round");
}
function note(g, x, y, s, maxChars, size = 11, fill = TEXTMUTE) {
  const lines = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && cur.length + 1 + w.length > maxChars) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  lines.push(cur);
  lines.forEach((ln, i) => T(g, x, y + i * 15, ln, { size, fill }));
}
// A fresh svg inside #chart with title and desc for assistive technology.
function newSvg(W, H, title, desc) {
  const svg = d3.select("#chart").attr("width", W).attr("height", H).attr("viewBox", \`0 0 \${W} \${H}\`)
    .attr("role", "img").attr("aria-labelledby", "svg-title svg-desc").attr("font-family", FONT);
  svg.selectAll("*").remove();
  svg.append("title").attr("id", "svg-title").text(title);
  svg.append("desc").attr("id", "svg-desc").text(desc);
  svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#ffffff");
  return svg;
}
function fillTable(sel, caption, head, rows) {
  const t = d3.select(sel);
  t.selectAll("*").remove();
  t.append("caption").text(caption);
  t.append("thead").append("tr").selectAll("th").data(head).join("th").attr("scope", "col").text((d) => d);
  t.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td").data((r) => r).join("td").text((d) => d);
}

const X_MAX = 70;
const WINDOW = [4.5, 5.4]; // the batch window used throughout chapter 4, inclusive
const SYN = "Synthetic: 240 invented days-to-complete values for one branch (Cedar)";

// Fixed pseudo-random number in [0, 1) from an integer: the same jitter as the book and the Python example.
function hash01(i) {
  let h = Math.imul(i + 1, 2654435761);
  h ^= h >>> 15; h = Math.imul(h, 2246822519);
  h ^= h >>> 13; h = Math.imul(h, 3266489917);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
const readDays = (text) => d3.csvParse(text.trim()).filter((r) => r.days_to_complete !== "").map((r) => +r.days_to_complete);
function quantile(sorted, p) {
  const h = (sorted.length - 1) * p, lo = Math.floor(h), hi = Math.ceil(h);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (h - lo);
}
function summarize(vals) {
  const s = [...vals].sort((a, b) => a - b);
  return { n: s.length, mean: d3.mean(s), median: quantile(s, 0.5), q1: quantile(s, 0.25), q3: quantile(s, 0.75), min: s[0], max: s[s.length - 1] };
}
// Left-closed bins [lo, hi) of equal width, empty bins included.
function histogram(vals, width, origin) {
  const idx = (x) => Math.floor(Math.round(((x - origin) / width) * 1e9) / 1e9);
  const first = idx(d3.min(vals)), last = idx(d3.max(vals));
  const bins = d3.range(first, last + 1).map((k) => ({ lo: +(k * width + origin).toFixed(6), hi: +((k + 1) * width + origin).toFixed(6), count: 0 }));
  for (const x of vals) bins[idx(x) - first].count++;
  return bins;
}
const shareAtOrBelow = (vals, x) => vals.filter((v) => v <= x).length / vals.length;
const inWindow = (vals) => vals.filter((v) => v >= WINDOW[0] && v <= WINDOW[1]);

function xAxis(g, sx, y, yTop, title, grid = true) {
  L(g, sx(0), y, sx(X_MAX), y, AXIS);
  for (const t of d3.range(0, X_MAX + 1, 10)) {
    if (grid) L(g, sx(t), yTop, sx(t), y, GRID);
    T(g, sx(t), y + 16, t, { size: 11, anchor: "middle", fill: TEXTMUTE, mono: true });
  }
  T(g, sx(0), y + 35, title, { size: 12, fill: TEXTMUTE });
}
function markerLines(g, sx, s, y0, y1) {
  L(g, sx(s.median), y0, sx(s.median), y1, INK, 1.5);
  L(g, sx(s.mean), y0 + 16, sx(s.mean), y1, INK, 1.5, "5 3");
  T(g, sx(s.median) - 5, y0 + 10, \`Median \${fmt(s.median)} days\`, { weight: 600, anchor: "end" });
  T(g, sx(s.mean) + 5, y0 + 26, \`Mean \${fmt(s.mean)} days\`, { weight: 600 });
}
function summaryTable(vals) {
  const s = summarize(vals), win = inWindow(vals);
  fillTable("#summary", \`\${SYN}. Summary of days to complete, all \${s.n} cases.\`, ["Measure", "Days"], [
    ["Cases", s.n], ["Mean (sum of days / cases)", fmt(s.mean, 2)], ["Median (middle case)", fmt(s.median)],
    ["First quartile", fmt(s.q1)], ["Third quartile", fmt(s.q3, 2)], ["Shortest / longest", \`\${fmt(s.min)} / \${fmt(s.max)}\`],
    [\`Cases from \${WINDOW[0]} to \${WINDOW[1]} days\`, \`\${win.length} (\${fmt((win.length / s.n) * 100)}%)\`],
  ]);
}

const SPECS = { narrow: [2, 0], default: [5, 0], shifted: [5, 2.5] };

function drawHistogram(csvText) {
  const vals = readDays(csvText), s = summarize(vals), win = inWindow(vals);
  const bins = histogram(vals, ...SPECS.narrow);
  const W = 760, ml = 58, mr = 16, top = 48, plotH = 210, base = top + plotH;
  const sx = d3.scaleLinear().domain([0, X_MAX]).range([ml, W - mr]);
  const tallest = bins.reduce((a, b) => (b.count > a.count ? b : a));
  const ymax = Math.ceil(tallest.count / 20) * 20;
  const sy = d3.scaleLinear().domain([0, ymax]).range([base, top]);
  const stripTop = base + 14, stripH = 40, axisY = stripTop + stripH + 6;
  const svg = newSvg(W, axisY + 100, "Histogram of days to complete, 2-day bins",
    \`\${SYN}. Bins are 2 days wide with edges at 0, 2, 4, ... days, each bin including its left edge. Tallest bin \${fmt(tallest.lo)} to \${fmt(tallest.hi)} days with \${tallest.count} of \${s.n} cases. Median \${fmt(s.median)} days, mean \${fmt(s.mean)} days.\`);
  for (const t of d3.range(0, ymax + 1, 20)) {
    L(svg, ml, sy(t), W - mr, sy(t), t === 0 ? AXIS : GRID);
    T(svg, ml - 8, sy(t) + 4, t, { size: 11, anchor: "end", fill: TEXTMUTE, mono: true });
  }
  T(svg, 0, 0, "Cases per bin", { fill: TEXTMUTE, anchor: "middle" }).attr("transform", \`translate(12,\${(top + base) / 2}) rotate(-90)\`).attr("x", null).attr("y", null);
  svg.append("g").selectAll("rect").data(bins).join("rect")
    .attr("x", (b) => sx(b.lo) + 0.5).attr("width", (b) => Math.max(1, sx(b.hi) - sx(b.lo) - 1))
    .attr("y", (b) => sy(b.count)).attr("height", (b) => base - sy(b.count))
    .attr("fill", (b) => (win.some((d) => d >= b.lo && d < b.hi) ? INK : MUTE));
  svg.append("g").attr("aria-hidden", "true").selectAll("circle").data(vals).join("circle")
    .attr("cx", (v) => sx(v)).attr("cy", (v, i) => stripTop + 4 + hash01(i * 7 + 3) * (stripH - 8))
    .attr("r", 2.2).attr("fill", INK).attr("fill-opacity", 0.28);
  xAxis(svg, sx, axisY, axisY, "Days to complete", false);
  T(svg, W - mr, stripTop + stripH / 2 - 18, "each dot is one case", { size: 11, anchor: "end", fill: TEXTMUTE });
  markerLines(svg, sx, s, 4, stripTop + stripH);
  const lx = Math.min(Math.max(ml + 4, sx(tallest.lo)), W - mr - 90);
  T(svg, lx, sy(tallest.count) - 6, \`\${tallest.count} cases\`, { weight: 600, halo: true });
  T(svg, lx, sy(tallest.count) - 20, \`\${fmt(tallest.lo)}-\${fmt(tallest.hi)} days\`, { size: 11, fill: TEXTMUTE, halo: true });
  note(svg, ml, axisY + 54, \`\${SYN}. Bins are 2 days wide, edges at 0, 2, 4, 6, ... days; a case on an edge goes in the bin to its right.\`, 110);
  summaryTable(vals);
  const rows = Object.entries(SPECS).map(([id, spec]) => [id === "narrow" ? "2-day bins" : id === "default" ? "5-day bins from 0" : "5-day bins from 2.5", histogram(vals, ...spec).reduce((a, b) => (b.count > a.count ? b : a))]);
  fillTable("#bins", "Tallest bin under each binning (left edge included)", ["Binning", "Tallest bin (days)", "Cases"],
    rows.map(([name, b]) => [name, \`\${fmt(b.lo)} to under \${fmt(b.hi)}\`, b.count]));
}

drawHistogram(document.getElementById("data").textContent);
<\/script>
</body>
</html>
`,o4=`#!/usr/bin/env python3
"""Histogram of days to complete with 2-day bins, dots underneath and median and mean marked. Standard library only.

Usage: python3 histogram.py <input.csv> <output.svg>
Input columns: case_id, branch, days_to_complete (empty days_to_complete = missing, row dropped).
Writes a standalone SVG with <title> and <desc>, and prints a one-line finding.
"""
import csv
import math
import sys
from decimal import Decimal, ROUND_HALF_UP
from xml.sax.saxutils import escape

FONT = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"
INK, MUTE, TEXTMUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"


def fmt(x, dp=1, strip=True):
    """Round half up (like JavaScript toFixed); strip a trailing .0 when strip is True."""
    s = str(Decimal(repr(round(x, 9))).quantize(Decimal(1).scaleb(-dp), rounding=ROUND_HALF_UP))
    return s[:-2] if strip and dp == 1 and s.endswith(".0") else s


class Svg:
    """Tiny SVG writer. Presentation attributes only, so the file stands alone."""

    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc, self.parts = w, h, title, desc, []

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{stroke}" stroke-width="{sw}"{d}/>')

    def rect(self, x, y, w, h, fill=INK, op=1, stroke="none", sw=1, cls=""):
        c = f' class="{cls}"' if cls else ""
        self.parts.append(f'<rect{c} x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def circle(self, x, y, r, fill=INK, op=1, stroke="none", sw=1):
        self.parts.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def path(self, d, fill="none", stroke=INK, sw=1, op=1):
        self.parts.append(f'<path d="{d}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')

    def text(self, x, y, s, size=12, anchor="start", fill=INK, weight=400, mono=False, halo=False):
        h = f' stroke="#ffffff" stroke-width="4" paint-order="stroke"' if halo else ""
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}" font-family="{MONO if mono else FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{h}>{escape(str(s))}</text>')

    def wrapped(self, x, y, s, max_chars, size=11, fill=TEXTMUTE):
        lines, cur = [], ""
        for w in s.split():
            if cur and len(cur) + 1 + len(w) > max_chars:
                lines.append(cur)
                cur = w
            else:
                cur = f"{cur} {w}".strip()
        lines.append(cur)
        for i, ln in enumerate(lines):
            self.text(x, y + i * 15, ln, size=size, fill=fill)

    def save(self, path):
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" '
                f'role="img" aria-labelledby="svg-title svg-desc" font-family="{FONT}">'
                f'<title id="svg-title">{escape(self.title)}</title><desc id="svg-desc">{escape(self.desc)}</desc>'
                f'<rect width="{self.w}" height="{self.h}" fill="#ffffff"/>')
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + "\\n" + "\\n".join(self.parts) + "\\n</svg>\\n")


X_MAX = 70
WINDOW = (4.5, 5.4)  # the batch window used throughout chapter 4, inclusive
SYN = "Synthetic: 240 invented days-to-complete values for one branch (Cedar)"


def imul(a, b):
    return (a * b) & 0xFFFFFFFF


def hash01(i):
    """Fixed pseudo-random number in [0, 1) from an integer (same as the book's jitter)."""
    h = imul(i + 1, 2654435761)
    h ^= h >> 15
    h = imul(h, 2246822519)
    h ^= h >> 13
    h = imul(h, 3266489917)
    h ^= h >> 16
    return h / 4294967296


def read_days(path):
    with open(path, newline="", encoding="utf-8") as f:
        return [float(r["days_to_complete"]) for r in csv.DictReader(f) if r["days_to_complete"].strip() != ""]


def quantile(sorted_vals, p):
    h = (len(sorted_vals) - 1) * p
    lo, hi = math.floor(h), math.ceil(h)
    return sorted_vals[lo] + (sorted_vals[hi] - sorted_vals[lo]) * (h - lo)


def summarize(vals):
    s = sorted(vals)
    return {"n": len(s), "mean": sum(s) / len(s), "median": quantile(s, 0.5), "q1": quantile(s, 0.25),
            "q3": quantile(s, 0.75), "min": s[0], "max": s[-1]}


def histogram(vals, width, origin):
    """Left-closed bins [lo, hi) of equal width, empty bins included. Returns [(lo, hi, count)]."""
    idx = lambda x: math.floor(round((x - origin) / width * 1e9) / 1e9)
    first, last = idx(min(vals)), idx(max(vals))
    counts = [0] * (last - first + 1)
    for x in vals:
        counts[idx(x) - first] += 1
    return [(round(k * width + origin, 6), round((k + 1) * width + origin, 6), counts[k - first]) for k in range(first, last + 1)]


def share_at_or_below(vals, x):
    return sum(1 for v in vals if v <= x) / len(vals)


def in_window(vals):
    return [v for v in vals if WINDOW[0] <= v <= WINDOW[1]]


def x_axis(svg, sx, y, y_top, title, ticks=range(0, X_MAX + 1, 10), grid=True):
    svg.line(sx(0), y, sx(X_MAX), y, AXIS)
    for t in ticks:
        if grid:
            svg.line(sx(t), y_top, sx(t), y, GRID)
        svg.text(sx(t), y + 16, t, size=11, anchor="middle", fill=TEXTMUTE, mono=True)
    svg.text(sx(0), y + 35, title, size=12, fill=TEXTMUTE)


def marker_lines(svg, sx, s, y0, y1):
    svg.line(sx(s["median"]), y0, sx(s["median"]), y1, INK, 1.5)
    svg.line(sx(s["mean"]), y0 + 16, sx(s["mean"]), y1, INK, 1.5, "5 3")
    svg.text(sx(s["median"]) - 5, y0 + 10, f"Median {fmt(s['median'])} days", 12, "end", INK, 600)
    svg.text(sx(s["mean"]) + 5, y0 + 26, f"Mean {fmt(s['mean'])} days", 12, "start", INK, 600)


SPECS = {"narrow": (2, 0), "default": (5, 0), "shifted": (5, 2.5)}


def draw(vals, out):
    s = summarize(vals)
    win = in_window(vals)
    width, origin = SPECS["narrow"]
    bins = histogram(vals, width, origin)
    W, ml, mr = 760, 58, 16
    sx = lambda v: ml + v / X_MAX * (W - ml - mr)
    top, plot_h = 48, 210
    base = top + plot_h
    ymax = math.ceil(max(b[2] for b in bins) / 20) * 20
    sy = lambda c: base - c / ymax * plot_h
    strip_top, strip_h = base + 14, 40
    axis_y = strip_top + strip_h + 6
    H = axis_y + 100
    tallest = max(bins, key=lambda b: b[2])
    svg = Svg(W, H, "Histogram of days to complete, 2-day bins",
              f"{SYN}. Bins are 2 days wide with edges at 0, 2, 4, ... days, each bin including its left edge. Tallest bin "
              f"{fmt(tallest[0])} to {fmt(tallest[1])} days with {tallest[2]} of {s['n']} cases. Median {fmt(s['median'])} days, mean {fmt(s['mean'])} days.")
    for t in range(0, ymax + 1, 20):
        svg.line(ml, sy(t), W - mr, sy(t), AXIS if t == 0 else GRID)
        svg.text(ml - 8, sy(t) + 4, t, 11, "end", TEXTMUTE, mono=True)
    svg.parts.append(f'<text transform="translate(12,{(top + base) / 2}) rotate(-90)" font-family="{FONT}" font-size="12" fill="{TEXTMUTE}" text-anchor="middle">Cases per bin</text>')
    for lo, hi, c in bins:
        has = any(lo <= d < hi for d in win)
        svg.rect(sx(lo) + 0.5, sy(c), max(1, sx(hi) - sx(lo) - 1), base - sy(c), INK if has else MUTE)
    for i, v in enumerate(vals):
        svg.circle(sx(v), strip_top + 4 + hash01(i * 7 + 3) * (strip_h - 8), 2.2, INK, 0.28)
    x_axis(svg, sx, axis_y, axis_y, "Days to complete", grid=False)
    svg.text(W - mr, strip_top + strip_h / 2 - 18, "each dot is one case", 11, "end", TEXTMUTE)
    marker_lines(svg, sx, s, 4, strip_top + strip_h)
    lx = min(max(ml + 4, sx(tallest[0])), W - mr - 90)
    svg.text(lx, sy(tallest[2]) - 6, f"{tallest[2]} cases", 12, "start", INK, 600, halo=True)
    svg.text(lx, sy(tallest[2]) - 20, f"{fmt(tallest[0])}-{fmt(tallest[1])} days", 11, "start", TEXTMUTE, halo=True)
    svg.wrapped(ml, axis_y + 54, f"{SYN}. Bins are 2 days wide, edges at 0, 2, 4, 6, ... days; a case on an edge goes in the bin to its right.", 110)
    svg.save(out)
    d5 = {(lo, hi): c for lo, hi, c in histogram(vals, *SPECS["default"])}
    sh = histogram(vals, *SPECS["shifted"])
    top_sh = max(sh, key=lambda b: b[2])
    print(f"{s['n']} cases: 2-day bins put {tallest[2]} cases in {fmt(tallest[0])}-{fmt(tallest[1])} days; "
          f"5-day bins from 0 split them {d5[(0, 5)]} / {d5[(5, 10)]}; 5-day bins from 2.5 put {top_sh[2]} in {fmt(top_sh[0])}-{fmt(top_sh[1])} days; "
          f"{len(win)} cases between {fmt(min(win))} and {fmt(max(win))} days.")


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    draw(read_days(sys.argv[1]), sys.argv[2])


if __name__ == "__main__":
    main()
`,s4='# Histogram in Excel (native chart)\n\nExcel has a native Histogram chart, but it chooses its own bin edges and may close bins on the right. Use `FREQUENCY` with a column chart when the edges must be stated and fixed.\n\n1. Paste `days-to-complete.csv` into a sheet. Columns: A `case_id`, B `branch`, C `days_to_complete` (rows 2 to 241).\n2. Choose the bins. In E2 put the bin width (`2`) and in E3 the origin (`0`). Fill G2:G36 with the right edges: G2 `=E3+E2`, G3 `=G2+$E$2`, and so on down to 72 (past the longest case).\n3. In H2 enter `=FREQUENCY($C$2:$C$241,$G$2:$G$36-0.000001)`. In Excel 365 it spills; in older versions select H2:H37 and confirm with Ctrl+Shift+Enter. `FREQUENCY` counts values at or below each edge, so subtracting a tiny amount makes each bin left-closed, `[lo, hi)`, like the book. Without it a case sitting exactly on an edge would go to the bin on its left.\n4. Add a label column F: `=TEXT(G2-$E$2,"0")&"-"&TEXT(G2,"0")`.\n5. Select F and H and choose Insert > Clustered Column. Set Gap Width to 0%, bar fill gray, and a thin white border so bins stay distinct. Vertical axis starts at 0; title "Cases per bin"; horizontal axis title "Days to complete (2-day bins, left edge included)".\n6. Highlight the cluster bin: click the tallest bar twice and change its fill to near-black. With 2-day bins it is the 4-6 bar, 87 cases.\n7. Median and mean: `=MEDIAN(C2:C241)` and `=AVERAGE(C2:C241)` in helper cells; state them in the title or a text box.\n8. To see the trap, change E2 to 5 and E3 to 2.5 and watch the tall bar split or move. Document the edges in the chart caption, as the book does.\n\n## The built-in alternative\n\nSelect column C > Insert > Statistics > Histogram, then Format Axis > Bins. Pick "Bin width" 2 and "Overflow/Underflow" off. Excel closes bins on the right (a value on an edge goes left), which differs from this book\'s left-closed bins, so a few counts may differ by a case or two; check against your `FREQUENCY` table.\n\n## What Excel cannot do natively\n\n- It cannot draw the dot strip under the bars; add a scatter series on a secondary axis only if you need it.\n- It cannot label the tallest bar automatically; use Data Labels on that point only.\n- It cannot lock the bin edges in the built-in Histogram chart to the left-closed rule.\n',c4=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Cumulative distribution (ECDF): days to complete</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 800px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; }
  caption { text-align: left; font-size: 0.9rem; color: #444; padding-bottom: 0.3rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Cumulative distribution (ECDF): days to complete</h1>
<p>Synthetic data: 240 invented days-to-complete values for one branch. Replace the contents of the <code>&lt;script type="text/csv" id="data"&gt;</code> block to use other data (columns case_id, branch, days_to_complete).</p>
<svg id="chart"></svg>
<table id="summary"></table>
<table id="bins"></table>

<script type="text/csv" id="data">
case_id,branch,days_to_complete
C001,Cedar,5.0
C002,Cedar,5.2
C003,Cedar,26.8
C004,Cedar,20.6
C005,Cedar,5.0
C006,Cedar,2.2
C007,Cedar,2.8
C008,Cedar,5.3
C009,Cedar,26.9
C010,Cedar,15.0
C011,Cedar,26.5
C012,Cedar,5.1
C013,Cedar,5.0
C014,Cedar,15.5
C015,Cedar,4.9
C016,Cedar,5.6
C017,Cedar,33.8
C018,Cedar,3.6
C019,Cedar,4.7
C020,Cedar,12.3
C021,Cedar,4.8
C022,Cedar,10.1
C023,Cedar,4.9
C024,Cedar,4.8
C025,Cedar,4.9
C026,Cedar,5.3
C027,Cedar,36.6
C028,Cedar,53.4
C029,Cedar,12.9
C030,Cedar,5.0
C031,Cedar,7.9
C032,Cedar,9.7
C033,Cedar,19.6
C034,Cedar,12.4
C035,Cedar,13.9
C036,Cedar,13.4
C037,Cedar,15.3
C038,Cedar,8.6
C039,Cedar,25.8
C040,Cedar,4.9
C041,Cedar,15.9
C042,Cedar,5.0
C043,Cedar,4.9
C044,Cedar,5.1
C045,Cedar,23.0
C046,Cedar,34.9
C047,Cedar,19.5
C048,Cedar,27.1
C049,Cedar,4.9
C050,Cedar,4.7
C051,Cedar,22.0
C052,Cedar,5.0
C053,Cedar,20.1
C054,Cedar,18.4
C055,Cedar,4.9
C056,Cedar,20.4
C057,Cedar,27.2
C058,Cedar,28.6
C059,Cedar,5.0
C060,Cedar,63.2
C061,Cedar,8.4
C062,Cedar,9.7
C063,Cedar,15.6
C064,Cedar,12.7
C065,Cedar,7.1
C066,Cedar,3.0
C067,Cedar,4.9
C068,Cedar,22.4
C069,Cedar,4.7
C070,Cedar,11.4
C071,Cedar,6.0
C072,Cedar,3.6
C073,Cedar,31.2
C074,Cedar,6.1
C075,Cedar,5.1
C076,Cedar,60.1
C077,Cedar,69.8
C078,Cedar,5.0
C079,Cedar,4.9
C080,Cedar,39.6
C081,Cedar,10.0
C082,Cedar,6.2
C083,Cedar,5.1
C084,Cedar,5.0
C085,Cedar,1.9
C086,Cedar,6.1
C087,Cedar,9.6
C088,Cedar,17.8
C089,Cedar,4.9
C090,Cedar,5.5
C091,Cedar,12.4
C092,Cedar,4.9
C093,Cedar,5.8
C094,Cedar,9.0
C095,Cedar,14.9
C096,Cedar,14.0
C097,Cedar,9.8
C098,Cedar,13.6
C099,Cedar,5.2
C100,Cedar,5.0
C101,Cedar,55.9
C102,Cedar,7.1
C103,Cedar,4.9
C104,Cedar,16.4
C105,Cedar,10.9
C106,Cedar,10.9
C107,Cedar,66.2
C108,Cedar,4.8
C109,Cedar,6.2
C110,Cedar,5.0
C111,Cedar,5.2
C112,Cedar,4.8
C113,Cedar,20.0
C114,Cedar,16.4
C115,Cedar,40.5
C116,Cedar,19.0
C117,Cedar,4.7
C118,Cedar,4.7
C119,Cedar,4.9
C120,Cedar,5.0
C121,Cedar,3.3
C122,Cedar,47.4
C123,Cedar,4.8
C124,Cedar,12.8
C125,Cedar,18.3
C126,Cedar,3.8
C127,Cedar,39.8
C128,Cedar,35.5
C129,Cedar,18.5
C130,Cedar,15.3
C131,Cedar,6.9
C132,Cedar,6.0
C133,Cedar,5.8
C134,Cedar,14.7
C135,Cedar,5.1
C136,Cedar,5.1
C137,Cedar,32.9
C138,Cedar,4.9
C139,Cedar,12.2
C140,Cedar,5.0
C141,Cedar,5.0
C142,Cedar,6.8
C143,Cedar,3.4
C144,Cedar,16.8
C145,Cedar,5.1
C146,Cedar,33.4
C147,Cedar,2.0
C148,Cedar,4.9
C149,Cedar,24.5
C150,Cedar,6.6
C151,Cedar,37.5
C152,Cedar,64.1
C153,Cedar,10.0
C154,Cedar,5.3
C155,Cedar,29.6
C156,Cedar,38.3
C157,Cedar,4.9
C158,Cedar,5.0
C159,Cedar,19.8
C160,Cedar,11.8
C161,Cedar,14.9
C162,Cedar,5.1
C163,Cedar,8.3
C164,Cedar,5.0
C165,Cedar,26.8
C166,Cedar,38.8
C167,Cedar,5.0
C168,Cedar,5.1
C169,Cedar,4.6
C170,Cedar,9.4
C171,Cedar,4.2
C172,Cedar,4.9
C173,Cedar,7.7
C174,Cedar,2.5
C175,Cedar,23.5
C176,Cedar,5.1
C177,Cedar,11.7
C178,Cedar,5.2
C179,Cedar,13.1
C180,Cedar,4.7
C181,Cedar,20.1
C182,Cedar,9.6
C183,Cedar,7.9
C184,Cedar,4.9
C185,Cedar,13.4
C186,Cedar,13.3
C187,Cedar,5.0
C188,Cedar,4.7
C189,Cedar,4.9
C190,Cedar,4.9
C191,Cedar,6.5
C192,Cedar,4.9
C193,Cedar,24.1
C194,Cedar,5.0
C195,Cedar,20.6
C196,Cedar,5.9
C197,Cedar,2.7
C198,Cedar,4.7
C199,Cedar,38.1
C200,Cedar,6.5
C201,Cedar,20.7
C202,Cedar,12.3
C203,Cedar,5.0
C204,Cedar,21.9
C205,Cedar,4.8
C206,Cedar,27.5
C207,Cedar,13.5
C208,Cedar,6.9
C209,Cedar,19.1
C210,Cedar,13.7
C211,Cedar,10.8
C212,Cedar,35.2
C213,Cedar,6.0
C214,Cedar,10.4
C215,Cedar,12.6
C216,Cedar,5.0
C217,Cedar,31.9
C218,Cedar,44.0
C219,Cedar,4.9
C220,Cedar,3.0
C221,Cedar,4.8
C222,Cedar,5.6
C223,Cedar,7.7
C224,Cedar,52.9
C225,Cedar,7.9
C226,Cedar,16.0
C227,Cedar,12.6
C228,Cedar,5.1
C229,Cedar,11.3
C230,Cedar,7.4
C231,Cedar,10.8
C232,Cedar,16.9
C233,Cedar,2.0
C234,Cedar,14.5
C235,Cedar,26.7
C236,Cedar,61.1
C237,Cedar,4.9
C238,Cedar,4.9
C239,Cedar,5.0
C240,Cedar,17.2
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const FONT = "'Schibsted Grotesk', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const INK = "#111111", MUTE = "#767676", TEXTMUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd";

// Round half up like the book (toFixed); drop a trailing .0 when strip is true.
const fmt = (x, dp = 1, strip = true) => { const s = x.toFixed(dp); return strip && dp === 1 ? s.replace(/\\.0$/, "") : s; };

function T(g, x, y, s, o = {}) {
  const t = g.append("text").attr("x", x).attr("y", y).attr("font-family", o.mono ? MONO : FONT)
    .attr("font-size", o.size || 12).attr("font-weight", o.weight || 400).attr("fill", o.fill || INK)
    .attr("text-anchor", o.anchor || "start").text(s);
  if (o.halo) t.attr("stroke", "#ffffff").attr("stroke-width", 4).attr("paint-order", "stroke");
  return t;
}
function L(g, x1, y1, x2, y2, stroke = INK, sw = 1, dash) {
  const l = g.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2).attr("stroke", stroke).attr("stroke-width", sw);
  if (dash) l.attr("stroke-dasharray", dash);
  return l;
}
function C(g, x, y, r, fill = INK, op = 1, stroke = "none", sw = 1) {
  return g.append("circle").attr("cx", x).attr("cy", y).attr("r", r).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw);
}
function R(g, x, y, w, h, fill = INK, op = 1) {
  return g.append("rect").attr("x", x).attr("y", y).attr("width", w).attr("height", h).attr("fill", fill).attr("fill-opacity", op);
}
function P(g, d, fill = "none", stroke = INK, sw = 1, op = 1) {
  return g.append("path").attr("d", d).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw).attr("stroke-linejoin", "round");
}
function note(g, x, y, s, maxChars, size = 11, fill = TEXTMUTE) {
  const lines = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && cur.length + 1 + w.length > maxChars) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  lines.push(cur);
  lines.forEach((ln, i) => T(g, x, y + i * 15, ln, { size, fill }));
}
// A fresh svg inside #chart with title and desc for assistive technology.
function newSvg(W, H, title, desc) {
  const svg = d3.select("#chart").attr("width", W).attr("height", H).attr("viewBox", \`0 0 \${W} \${H}\`)
    .attr("role", "img").attr("aria-labelledby", "svg-title svg-desc").attr("font-family", FONT);
  svg.selectAll("*").remove();
  svg.append("title").attr("id", "svg-title").text(title);
  svg.append("desc").attr("id", "svg-desc").text(desc);
  svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#ffffff");
  return svg;
}
function fillTable(sel, caption, head, rows) {
  const t = d3.select(sel);
  t.selectAll("*").remove();
  t.append("caption").text(caption);
  t.append("thead").append("tr").selectAll("th").data(head).join("th").attr("scope", "col").text((d) => d);
  t.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td").data((r) => r).join("td").text((d) => d);
}

const X_MAX = 70;
const WINDOW = [4.5, 5.4]; // the batch window used throughout chapter 4, inclusive
const SYN = "Synthetic: 240 invented days-to-complete values for one branch (Cedar)";

// Fixed pseudo-random number in [0, 1) from an integer: the same jitter as the book and the Python example.
function hash01(i) {
  let h = Math.imul(i + 1, 2654435761);
  h ^= h >>> 15; h = Math.imul(h, 2246822519);
  h ^= h >>> 13; h = Math.imul(h, 3266489917);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
const readDays = (text) => d3.csvParse(text.trim()).filter((r) => r.days_to_complete !== "").map((r) => +r.days_to_complete);
function quantile(sorted, p) {
  const h = (sorted.length - 1) * p, lo = Math.floor(h), hi = Math.ceil(h);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (h - lo);
}
function summarize(vals) {
  const s = [...vals].sort((a, b) => a - b);
  return { n: s.length, mean: d3.mean(s), median: quantile(s, 0.5), q1: quantile(s, 0.25), q3: quantile(s, 0.75), min: s[0], max: s[s.length - 1] };
}
// Left-closed bins [lo, hi) of equal width, empty bins included.
function histogram(vals, width, origin) {
  const idx = (x) => Math.floor(Math.round(((x - origin) / width) * 1e9) / 1e9);
  const first = idx(d3.min(vals)), last = idx(d3.max(vals));
  const bins = d3.range(first, last + 1).map((k) => ({ lo: +(k * width + origin).toFixed(6), hi: +((k + 1) * width + origin).toFixed(6), count: 0 }));
  for (const x of vals) bins[idx(x) - first].count++;
  return bins;
}
const shareAtOrBelow = (vals, x) => vals.filter((v) => v <= x).length / vals.length;
const inWindow = (vals) => vals.filter((v) => v >= WINDOW[0] && v <= WINDOW[1]);

function xAxis(g, sx, y, yTop, title, grid = true) {
  L(g, sx(0), y, sx(X_MAX), y, AXIS);
  for (const t of d3.range(0, X_MAX + 1, 10)) {
    if (grid) L(g, sx(t), yTop, sx(t), y, GRID);
    T(g, sx(t), y + 16, t, { size: 11, anchor: "middle", fill: TEXTMUTE, mono: true });
  }
  T(g, sx(0), y + 35, title, { size: 12, fill: TEXTMUTE });
}
function markerLines(g, sx, s, y0, y1) {
  L(g, sx(s.median), y0, sx(s.median), y1, INK, 1.5);
  L(g, sx(s.mean), y0 + 16, sx(s.mean), y1, INK, 1.5, "5 3");
  T(g, sx(s.median) - 5, y0 + 10, \`Median \${fmt(s.median)} days\`, { weight: 600, anchor: "end" });
  T(g, sx(s.mean) + 5, y0 + 26, \`Mean \${fmt(s.mean)} days\`, { weight: 600 });
}
function summaryTable(vals) {
  const s = summarize(vals), win = inWindow(vals);
  fillTable("#summary", \`\${SYN}. Summary of days to complete, all \${s.n} cases.\`, ["Measure", "Days"], [
    ["Cases", s.n], ["Mean (sum of days / cases)", fmt(s.mean, 2)], ["Median (middle case)", fmt(s.median)],
    ["First quartile", fmt(s.q1)], ["Third quartile", fmt(s.q3, 2)], ["Shortest / longest", \`\${fmt(s.min)} / \${fmt(s.max)}\`],
    [\`Cases from \${WINDOW[0]} to \${WINDOW[1]} days\`, \`\${win.length} (\${fmt((win.length / s.n) * 100)}%)\`],
  ]);
}

function drawEcdf(csvText) {
  const vals = readDays(csvText), s = summarize(vals), win = inWindow(vals), n = vals.length;
  const W = 760, ml = 56, mr = 16, top = 14, plotH = 280, base = top + plotH;
  const sx = d3.scaleLinear().domain([0, X_MAX]).range([ml, W - mr]);
  const sy = d3.scaleLinear().domain([0, 1]).range([base, top]);
  const fMean = shareAtOrBelow(vals, s.mean), f0 = shareAtOrBelow(vals, WINDOW[0] - 0.01), f1 = shareAtOrBelow(vals, WINDOW[1]), jump = f1 - f0;
  const svg = newSvg(W, base + 100, "Empirical cumulative distribution of days to complete, as a step curve",
    \`\${SYN}. The curve shows the share of cases finished by each day. It rises \${fmt(jump * 100)}% in one near-vertical step between \${fmt(d3.min(win))} and \${fmt(d3.max(win))} days. Median \${fmt(s.median)} days is the 50% point; mean \${fmt(s.mean)} days sits at \${fmt(fMean * 100)}%.\`);
  for (const t of [0, 0.25, 0.5, 0.75, 1]) {
    L(svg, ml, sy(t), W - mr, sy(t), t === 0 ? AXIS : GRID);
    T(svg, ml - 8, sy(t) + 4, \`\${fmt(t * 100, 0)}%\`, { size: 11, anchor: "end", fill: TEXTMUTE, mono: true });
  }
  T(svg, 0, 0, "Share of cases finished by this day", { fill: TEXTMUTE, anchor: "middle" }).attr("transform", \`translate(12,\${(top + base) / 2}) rotate(-90)\`).attr("x", null).attr("y", null);
  for (const t of d3.range(0, X_MAX + 1, 10)) {
    L(svg, sx(t), top, sx(t), base, GRID);
    T(svg, sx(t), base + 16, t, { size: 11, anchor: "middle", fill: TEXTMUTE, mono: true });
  }
  T(svg, ml, base + 34, "Days to complete", { fill: TEXTMUTE });
  // one step per distinct value; curveStepAfter holds each value until the next case
  const counts = d3.rollup(vals, (v) => v.length, (v) => v);
  let run = 0;
  const pts = [[0, 0], ...[...counts.keys()].sort((a, b) => a - b).map((x) => [x, (run += counts.get(x)) / n]), [X_MAX, 1]];
  P(svg, d3.line().x((p) => sx(p[0])).y((p) => sy(p[1])).curve(d3.curveStepAfter)(pts), "none", INK, 1.75);
  const x0 = sx(WINDOW[0]), x1 = sx(WINDOW[1]);
  R(svg, x0 - 3, sy(f1), x1 - x0 + 6, sy(f0) - sy(f1), INK, 0.08);
  L(svg, x1 + 3, sy((f0 + f1) / 2), x1 + 10, sy(0.3) - 4, INK, 1);
  note(svg, x1 + 14, sy(0.3) + 4, \`Step: \${win.length} cases (\${fmt(jump * 100)}%) finish between \${fmt(d3.min(win))} and \${fmt(d3.max(win))} days.\`, 34, 12, INK);
  L(svg, ml, sy(0.5), sx(s.median), sy(0.5), INK, 1, "2 3");
  L(svg, ml, sy(fMean), sx(s.mean), sy(fMean), INK, 1, "2 3");
  C(svg, sx(s.median), sy(0.5), 5.5, "#ffffff", 1, INK, 2);
  const diamond = (x, y) => P(svg, \`M\${x},\${y - 6}L\${x + 6},\${y}L\${x},\${y + 6}L\${x - 6},\${y}Z\`, INK, INK, 1);
  diamond(sx(s.mean), sy(fMean));
  const lx = Math.max(ml + 4, sx(14)), ly = sy(0.12);
  C(svg, lx + 5, ly - 4, 5, "#ffffff", 1, INK, 2);
  T(svg, lx + 16, ly, \`Median \${fmt(s.median)} days (50% done)\`, { weight: 600 });
  diamond(lx + 5, ly + 16);
  T(svg, lx + 16, ly + 20, \`Mean \${fmt(s.mean)} days (\${fmt(fMean * 100)}% done)\`, { weight: 600 });
  note(svg, ml, base + 54, \`\${SYN}. Each step up is one or more cases; the curve is not smoothed.\`, 110);
  summaryTable(vals);
  const days = [2, 4, 5, 6, 8, 10, 15, 20, 30, 50, 70];
  const meanRow = [\`\${fmt(s.mean)} (mean)\`, vals.filter((v) => v <= s.mean).length, \`\${fmt(fMean * 100)}%\`];
  const medianRow = [\`\${fmt(s.median)} (median)\`, vals.filter((v) => v <= s.median).length, \`\${fmt(shareAtOrBelow(vals, s.median) * 100)}%\`];
  fillTable("#bins", "Share of cases finished by day X (cases with days to complete <= X)", ["By day", "Cases finished", "Share"],
    [...days.map((d) => [d, vals.filter((v) => v <= d).length, \`\${fmt(shareAtOrBelow(vals, d) * 100)}%\`]), medianRow, meanRow]);
}

drawEcdf(document.getElementById("data").textContent);
<\/script>
</body>
</html>
`,l4=`#!/usr/bin/env python3
"""Empirical cumulative distribution (step curve) of days to complete with median and mean marked. Standard library only.

Usage: python3 ecdf.py <input.csv> <output.svg>
Input columns: case_id, branch, days_to_complete (empty days_to_complete = missing, row dropped).
Writes a standalone SVG with <title> and <desc>, and prints a one-line finding.
"""
import csv
import math
import sys
from decimal import Decimal, ROUND_HALF_UP
from xml.sax.saxutils import escape

FONT = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"
INK, MUTE, TEXTMUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"


def fmt(x, dp=1, strip=True):
    """Round half up (like JavaScript toFixed); strip a trailing .0 when strip is True."""
    s = str(Decimal(repr(round(x, 9))).quantize(Decimal(1).scaleb(-dp), rounding=ROUND_HALF_UP))
    return s[:-2] if strip and dp == 1 and s.endswith(".0") else s


class Svg:
    """Tiny SVG writer. Presentation attributes only, so the file stands alone."""

    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc, self.parts = w, h, title, desc, []

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{stroke}" stroke-width="{sw}"{d}/>')

    def rect(self, x, y, w, h, fill=INK, op=1, stroke="none", sw=1, cls=""):
        c = f' class="{cls}"' if cls else ""
        self.parts.append(f'<rect{c} x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def circle(self, x, y, r, fill=INK, op=1, stroke="none", sw=1):
        self.parts.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def path(self, d, fill="none", stroke=INK, sw=1, op=1):
        self.parts.append(f'<path d="{d}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')

    def text(self, x, y, s, size=12, anchor="start", fill=INK, weight=400, mono=False, halo=False):
        h = f' stroke="#ffffff" stroke-width="4" paint-order="stroke"' if halo else ""
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}" font-family="{MONO if mono else FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{h}>{escape(str(s))}</text>')

    def wrapped(self, x, y, s, max_chars, size=11, fill=TEXTMUTE):
        lines, cur = [], ""
        for w in s.split():
            if cur and len(cur) + 1 + len(w) > max_chars:
                lines.append(cur)
                cur = w
            else:
                cur = f"{cur} {w}".strip()
        lines.append(cur)
        for i, ln in enumerate(lines):
            self.text(x, y + i * 15, ln, size=size, fill=fill)

    def save(self, path):
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" '
                f'role="img" aria-labelledby="svg-title svg-desc" font-family="{FONT}">'
                f'<title id="svg-title">{escape(self.title)}</title><desc id="svg-desc">{escape(self.desc)}</desc>'
                f'<rect width="{self.w}" height="{self.h}" fill="#ffffff"/>')
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + "\\n" + "\\n".join(self.parts) + "\\n</svg>\\n")


X_MAX = 70
WINDOW = (4.5, 5.4)  # the batch window used throughout chapter 4, inclusive
SYN = "Synthetic: 240 invented days-to-complete values for one branch (Cedar)"


def imul(a, b):
    return (a * b) & 0xFFFFFFFF


def hash01(i):
    """Fixed pseudo-random number in [0, 1) from an integer (same as the book's jitter)."""
    h = imul(i + 1, 2654435761)
    h ^= h >> 15
    h = imul(h, 2246822519)
    h ^= h >> 13
    h = imul(h, 3266489917)
    h ^= h >> 16
    return h / 4294967296


def read_days(path):
    with open(path, newline="", encoding="utf-8") as f:
        return [float(r["days_to_complete"]) for r in csv.DictReader(f) if r["days_to_complete"].strip() != ""]


def quantile(sorted_vals, p):
    h = (len(sorted_vals) - 1) * p
    lo, hi = math.floor(h), math.ceil(h)
    return sorted_vals[lo] + (sorted_vals[hi] - sorted_vals[lo]) * (h - lo)


def summarize(vals):
    s = sorted(vals)
    return {"n": len(s), "mean": sum(s) / len(s), "median": quantile(s, 0.5), "q1": quantile(s, 0.25),
            "q3": quantile(s, 0.75), "min": s[0], "max": s[-1]}


def histogram(vals, width, origin):
    """Left-closed bins [lo, hi) of equal width, empty bins included. Returns [(lo, hi, count)]."""
    idx = lambda x: math.floor(round((x - origin) / width * 1e9) / 1e9)
    first, last = idx(min(vals)), idx(max(vals))
    counts = [0] * (last - first + 1)
    for x in vals:
        counts[idx(x) - first] += 1
    return [(round(k * width + origin, 6), round((k + 1) * width + origin, 6), counts[k - first]) for k in range(first, last + 1)]


def share_at_or_below(vals, x):
    return sum(1 for v in vals if v <= x) / len(vals)


def in_window(vals):
    return [v for v in vals if WINDOW[0] <= v <= WINDOW[1]]


def x_axis(svg, sx, y, y_top, title, ticks=range(0, X_MAX + 1, 10), grid=True):
    svg.line(sx(0), y, sx(X_MAX), y, AXIS)
    for t in ticks:
        if grid:
            svg.line(sx(t), y_top, sx(t), y, GRID)
        svg.text(sx(t), y + 16, t, size=11, anchor="middle", fill=TEXTMUTE, mono=True)
    svg.text(sx(0), y + 35, title, size=12, fill=TEXTMUTE)


def marker_lines(svg, sx, s, y0, y1):
    svg.line(sx(s["median"]), y0, sx(s["median"]), y1, INK, 1.5)
    svg.line(sx(s["mean"]), y0 + 16, sx(s["mean"]), y1, INK, 1.5, "5 3")
    svg.text(sx(s["median"]) - 5, y0 + 10, f"Median {fmt(s['median'])} days", 12, "end", INK, 600)
    svg.text(sx(s["mean"]) + 5, y0 + 26, f"Mean {fmt(s['mean'])} days", 12, "start", INK, 600)


def draw(vals, out):
    s = summarize(vals)
    win = in_window(vals)
    n = len(vals)
    W, ml, mr = 760, 56, 16
    sx = lambda v: ml + v / X_MAX * (W - ml - mr)
    top, plot_h = 14, 280
    base = top + plot_h
    sy = lambda f: base - f * plot_h
    f_mean = share_at_or_below(vals, s["mean"])
    f0 = share_at_or_below(vals, WINDOW[0] - 0.01)
    f1 = share_at_or_below(vals, WINDOW[1])
    jump = f1 - f0
    svg = Svg(W, base + 100, "Empirical cumulative distribution of days to complete, as a step curve",
              f"{SYN}. The curve shows the share of cases finished by each day. It rises {fmt(jump * 100)}% in one near-vertical step between "
              f"{fmt(min(win))} and {fmt(max(win))} days. Median {fmt(s['median'])} days is the 50% point; mean {fmt(s['mean'])} days sits at {fmt(f_mean * 100)}%.")
    for t in (0, 0.25, 0.5, 0.75, 1):
        svg.line(ml, sy(t), W - mr, sy(t), AXIS if t == 0 else GRID)
        svg.text(ml - 8, sy(t) + 4, f"{fmt(t * 100, 0)}%", 11, "end", TEXTMUTE, mono=True)
    svg.parts.append(f'<text transform="translate(12,{(top + base) / 2}) rotate(-90)" font-family="{FONT}" font-size="12" fill="{TEXTMUTE}" text-anchor="middle">Share of cases finished by this day</text>')
    for t in range(0, X_MAX + 1, 10):
        svg.line(sx(t), top, sx(t), base, GRID)
        svg.text(sx(t), base + 16, t, 11, "middle" if False else "middle", TEXTMUTE, mono=True)
    svg.text(ml, base + 34, "Days to complete", 12, "start", TEXTMUTE)
    # step curve: one step per distinct value, horizontal then vertical (curveStepAfter)
    d, prev = f"M{sx(0):.2f},{sy(0):.2f}", None
    counts = {}
    for v in sorted(vals):
        counts[v] = counts.get(v, 0) + 1
    run = 0
    for x in sorted(counts):
        run += counts[x]
        d += f"H{sx(x):.2f}V{sy(run / n):.2f}"
    d += f"H{sx(X_MAX):.2f}"
    svg.path(d, sw=1.75)
    x0, x1 = sx(WINDOW[0]), sx(WINDOW[1])
    svg.rect(x0 - 3, sy(f1), x1 - x0 + 6, sy(f0) - sy(f1), INK, 0.08)
    svg.line(x1 + 3, sy((f0 + f1) / 2), x1 + 10, sy(0.3) - 4, INK, 1)
    svg.wrapped(x1 + 14, sy(0.3) + 4, f"Step: {len(win)} cases ({fmt(jump * 100)}%) finish between {fmt(min(win))} and {fmt(max(win))} days.", 34, 12, INK)
    svg.line(ml, sy(0.5), sx(s["median"]), sy(0.5), INK, 1, "2 3")
    svg.line(ml, sy(f_mean), sx(s["mean"]), sy(f_mean), INK, 1, "2 3")
    svg.circle(sx(s["median"]), sy(0.5), 5.5, "#ffffff", 1, INK, 2)
    mx, my = sx(s["mean"]), sy(f_mean)
    svg.path(f"M{mx:.2f},{my - 6:.2f}L{mx + 6:.2f},{my:.2f}L{mx:.2f},{my + 6:.2f}L{mx - 6:.2f},{my:.2f}Z", INK, INK, 1)
    lx, ly = max(ml + 4, sx(14)), sy(0.12)
    svg.circle(lx + 5, ly - 4, 5, "#ffffff", 1, INK, 2)
    svg.text(lx + 16, ly, f"Median {fmt(s['median'])} days ({fmt(50, 0)}% done)", 12, "start", INK, 600)
    svg.path(f"M{lx + 5:.2f},{ly + 10:.2f}L{lx + 11:.2f},{ly + 16:.2f}L{lx + 5:.2f},{ly + 22:.2f}L{lx - 1:.2f},{ly + 16:.2f}Z", INK, INK, 1)
    svg.text(lx + 16, ly + 20, f"Mean {fmt(s['mean'])} days ({fmt(f_mean * 100)}% done)", 12, "start", INK, 600)
    svg.wrapped(ml, base + 54, f"{SYN}. Each step up is one or more cases; the curve is not smoothed.", 110)
    svg.save(out)
    print(f"{n} cases: median {fmt(s['median'])} days is the 50% point; by the mean, {fmt(s['mean'])} days, {fmt(f_mean * 100)}% are done; "
          f"{fmt(share_at_or_below(vals, 4.99) * 100)}% finish before day 5; one step takes {len(win)} cases ({fmt(jump * 100)}%) between {fmt(min(win))} and {fmt(max(win))} days.")


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    draw(read_days(sys.argv[1]), sys.argv[2])


if __name__ == "__main__":
    main()
`,u4='# ECDF (cumulative distribution) in Excel\n\nExcel has no ECDF chart. Build a step curve from a sorted table and a scatter chart with straight lines.\n\n1. Paste `days-to-complete.csv` into a sheet (A `case_id`, B `branch`, C `days_to_complete`, rows 2 to 241).\n2. Sort a copy of column C ascending into column E (`=SORT(C2:C241)` in Excel 365, or Data > Sort on a copied column). E2 is the smallest value.\n3. Share finished, column F: `=COUNTIF($C$2:$C$241,"<="&E2)/COUNT($C$2:$C$241)`. Tied values get the same share, which is what the ECDF should do.\n4. Make it step. A line chart through (x, F) draws diagonals between points; to get steps, add two helper columns: G `x_step` and H `f_step`. Start G2 `=E2`, H2 `=0`. For each case i, write two rows: first the point (x_i, previous share) then (x_i, share). In Excel 365: `=LET(x,E2:E241,f,F2:F241,p,VSTACK(0,f),HSTACK(TOCOL(HSTACK(x,x)),TOCOL(HSTACK(DROP(p,-1),f))))`. In older Excel, interleave by hand: G(2k) = x_k, H(2k) = F(k-1); G(2k+1) = x_k, H(2k+1) = F(k).\n5. Select G and H and choose Insert > Scatter with Straight Lines (no markers). Horizontal axis 0 to 70, major unit 10, title "Days to complete". Vertical axis 0 to 1, number format `0%`, major unit 0.25, title "Share of cases finished by this day".\n6. Median and mean: `=MEDIAN(C2:C241)` and `=AVERAGE(C2:C241)`. Share at the mean: `=COUNTIF(C2:C241,"<="&AVERAGE(C2:C241))/COUNT(C2:C241)` (67.1%). Add a one-point series for each: median at (median, 0.5) as a hollow circle, mean at (mean, share at the mean) as a diamond, each with a data label from cells.\n7. The 5-day step: `=COUNTIFS(C2:C241,">=4.5",C2:C241,"<=5.4")/COUNT(C2:C241)` is 33.3%; put it in a text box beside the steep rise. Add a chart title and alt text.\n\n## What Excel cannot do natively\n\n- It cannot draw a step curve from the raw column; the doubled-up helper columns in step 4 are the workaround.\n- It cannot shade the step or draw the leader line to its label; add shapes by hand.\n- A smoothed line option exists (Format Data Series > Smoothed line); leave it off, because smoothing hides the 5-day step.\n',d4=`species,island,year,body_mass_g
Adelie,Torgersen,2007,3750
Adelie,Torgersen,2007,3800
Adelie,Torgersen,2007,3250
Adelie,Torgersen,2007,3450
Adelie,Torgersen,2007,3650
Adelie,Torgersen,2007,3625
Adelie,Torgersen,2007,4675
Adelie,Torgersen,2007,3475
Adelie,Torgersen,2007,4250
Adelie,Torgersen,2007,3300
Adelie,Torgersen,2007,3700
Adelie,Torgersen,2007,3200
Adelie,Torgersen,2007,3800
Adelie,Torgersen,2007,4400
Adelie,Torgersen,2007,3700
Adelie,Torgersen,2007,3450
Adelie,Torgersen,2007,4500
Adelie,Torgersen,2007,3325
Adelie,Torgersen,2007,4200
Adelie,Biscoe,2007,3400
Adelie,Biscoe,2007,3600
Adelie,Biscoe,2007,3800
Adelie,Biscoe,2007,3950
Adelie,Biscoe,2007,3800
Adelie,Biscoe,2007,3800
Adelie,Biscoe,2007,3550
Adelie,Biscoe,2007,3200
Adelie,Biscoe,2007,3150
Adelie,Biscoe,2007,3950
Adelie,Dream,2007,3250
Adelie,Dream,2007,3900
Adelie,Dream,2007,3300
Adelie,Dream,2007,3900
Adelie,Dream,2007,3325
Adelie,Dream,2007,4150
Adelie,Dream,2007,3950
Adelie,Dream,2007,3550
Adelie,Dream,2007,3300
Adelie,Dream,2007,4650
Adelie,Dream,2007,3150
Adelie,Dream,2007,3900
Adelie,Dream,2007,3100
Adelie,Dream,2007,4400
Adelie,Dream,2007,3000
Adelie,Dream,2007,4600
Adelie,Dream,2007,3425
Adelie,Dream,2007,2975
Adelie,Dream,2007,3450
Adelie,Dream,2007,4150
Adelie,Biscoe,2008,3500
Adelie,Biscoe,2008,4300
Adelie,Biscoe,2008,3450
Adelie,Biscoe,2008,4050
Adelie,Biscoe,2008,2900
Adelie,Biscoe,2008,3700
Adelie,Biscoe,2008,3550
Adelie,Biscoe,2008,3800
Adelie,Biscoe,2008,2850
Adelie,Biscoe,2008,3750
Adelie,Biscoe,2008,3150
Adelie,Biscoe,2008,4400
Adelie,Biscoe,2008,3600
Adelie,Biscoe,2008,4050
Adelie,Biscoe,2008,2850
Adelie,Biscoe,2008,3950
Adelie,Biscoe,2008,3350
Adelie,Biscoe,2008,4100
Adelie,Torgersen,2008,3050
Adelie,Torgersen,2008,4450
Adelie,Torgersen,2008,3600
Adelie,Torgersen,2008,3900
Adelie,Torgersen,2008,3550
Adelie,Torgersen,2008,4150
Adelie,Torgersen,2008,3700
Adelie,Torgersen,2008,4250
Adelie,Torgersen,2008,3700
Adelie,Torgersen,2008,3900
Adelie,Torgersen,2008,3550
Adelie,Torgersen,2008,4000
Adelie,Torgersen,2008,3200
Adelie,Torgersen,2008,4700
Adelie,Torgersen,2008,3800
Adelie,Torgersen,2008,4200
Adelie,Dream,2008,3350
Adelie,Dream,2008,3550
Adelie,Dream,2008,3800
Adelie,Dream,2008,3500
Adelie,Dream,2008,3950
Adelie,Dream,2008,3600
Adelie,Dream,2008,3550
Adelie,Dream,2008,4300
Adelie,Dream,2008,3400
Adelie,Dream,2008,4450
Adelie,Dream,2008,3300
Adelie,Dream,2008,4300
Adelie,Dream,2008,3700
Adelie,Dream,2008,4350
Adelie,Dream,2008,2900
Adelie,Dream,2008,4100
Adelie,Biscoe,2009,3725
Adelie,Biscoe,2009,4725
Adelie,Biscoe,2009,3075
Adelie,Biscoe,2009,4250
Adelie,Biscoe,2009,2925
Adelie,Biscoe,2009,3550
Adelie,Biscoe,2009,3750
Adelie,Biscoe,2009,3900
Adelie,Biscoe,2009,3175
Adelie,Biscoe,2009,4775
Adelie,Biscoe,2009,3825
Adelie,Biscoe,2009,4600
Adelie,Biscoe,2009,3200
Adelie,Biscoe,2009,4275
Adelie,Biscoe,2009,3900
Adelie,Biscoe,2009,4075
Adelie,Torgersen,2009,2900
Adelie,Torgersen,2009,3775
Adelie,Torgersen,2009,3350
Adelie,Torgersen,2009,3325
Adelie,Torgersen,2009,3150
Adelie,Torgersen,2009,3500
Adelie,Torgersen,2009,3450
Adelie,Torgersen,2009,3875
Adelie,Torgersen,2009,3050
Adelie,Torgersen,2009,4000
Adelie,Torgersen,2009,3275
Adelie,Torgersen,2009,4300
Adelie,Torgersen,2009,3050
Adelie,Torgersen,2009,4000
Adelie,Torgersen,2009,3325
Adelie,Torgersen,2009,3500
Adelie,Dream,2009,3500
Adelie,Dream,2009,4475
Adelie,Dream,2009,3425
Adelie,Dream,2009,3900
Adelie,Dream,2009,3175
Adelie,Dream,2009,3975
Adelie,Dream,2009,3400
Adelie,Dream,2009,4250
Adelie,Dream,2009,3400
Adelie,Dream,2009,3475
Adelie,Dream,2009,3050
Adelie,Dream,2009,3725
Adelie,Dream,2009,3000
Adelie,Dream,2009,3650
Adelie,Dream,2009,4250
Adelie,Dream,2009,3475
Adelie,Dream,2009,3450
Adelie,Dream,2009,3750
Adelie,Dream,2009,3700
Adelie,Dream,2009,4000
Gentoo,Biscoe,2007,4500
Gentoo,Biscoe,2007,5700
Gentoo,Biscoe,2007,4450
Gentoo,Biscoe,2007,5700
Gentoo,Biscoe,2007,5400
Gentoo,Biscoe,2007,4550
Gentoo,Biscoe,2007,4800
Gentoo,Biscoe,2007,5200
Gentoo,Biscoe,2007,4400
Gentoo,Biscoe,2007,5150
Gentoo,Biscoe,2007,4650
Gentoo,Biscoe,2007,5550
Gentoo,Biscoe,2007,4650
Gentoo,Biscoe,2007,5850
Gentoo,Biscoe,2007,4200
Gentoo,Biscoe,2007,5850
Gentoo,Biscoe,2007,4150
Gentoo,Biscoe,2007,6300
Gentoo,Biscoe,2007,4800
Gentoo,Biscoe,2007,5350
Gentoo,Biscoe,2007,5700
Gentoo,Biscoe,2007,5000
Gentoo,Biscoe,2007,4400
Gentoo,Biscoe,2007,5050
Gentoo,Biscoe,2007,5000
Gentoo,Biscoe,2007,5100
Gentoo,Biscoe,2007,4100
Gentoo,Biscoe,2007,5650
Gentoo,Biscoe,2007,4600
Gentoo,Biscoe,2007,5550
Gentoo,Biscoe,2007,5250
Gentoo,Biscoe,2007,4700
Gentoo,Biscoe,2007,5050
Gentoo,Biscoe,2007,6050
Gentoo,Biscoe,2008,5150
Gentoo,Biscoe,2008,5400
Gentoo,Biscoe,2008,4950
Gentoo,Biscoe,2008,5250
Gentoo,Biscoe,2008,4350
Gentoo,Biscoe,2008,5350
Gentoo,Biscoe,2008,3950
Gentoo,Biscoe,2008,5700
Gentoo,Biscoe,2008,4300
Gentoo,Biscoe,2008,4750
Gentoo,Biscoe,2008,5550
Gentoo,Biscoe,2008,4900
Gentoo,Biscoe,2008,4200
Gentoo,Biscoe,2008,5400
Gentoo,Biscoe,2008,5100
Gentoo,Biscoe,2008,5300
Gentoo,Biscoe,2008,4850
Gentoo,Biscoe,2008,5300
Gentoo,Biscoe,2008,4400
Gentoo,Biscoe,2008,5000
Gentoo,Biscoe,2008,4900
Gentoo,Biscoe,2008,5050
Gentoo,Biscoe,2008,4300
Gentoo,Biscoe,2008,5000
Gentoo,Biscoe,2008,4450
Gentoo,Biscoe,2008,5550
Gentoo,Biscoe,2008,4200
Gentoo,Biscoe,2008,5300
Gentoo,Biscoe,2008,4400
Gentoo,Biscoe,2008,5650
Gentoo,Biscoe,2008,4700
Gentoo,Biscoe,2008,5700
Gentoo,Biscoe,2008,4650
Gentoo,Biscoe,2008,5800
Gentoo,Biscoe,2008,4700
Gentoo,Biscoe,2008,5550
Gentoo,Biscoe,2008,4750
Gentoo,Biscoe,2008,5000
Gentoo,Biscoe,2008,5100
Gentoo,Biscoe,2008,5200
Gentoo,Biscoe,2008,4700
Gentoo,Biscoe,2008,5800
Gentoo,Biscoe,2008,4600
Gentoo,Biscoe,2008,6000
Gentoo,Biscoe,2008,4750
Gentoo,Biscoe,2008,5950
Gentoo,Biscoe,2009,4625
Gentoo,Biscoe,2009,5450
Gentoo,Biscoe,2009,4725
Gentoo,Biscoe,2009,5350
Gentoo,Biscoe,2009,4750
Gentoo,Biscoe,2009,5600
Gentoo,Biscoe,2009,4600
Gentoo,Biscoe,2009,5300
Gentoo,Biscoe,2009,4875
Gentoo,Biscoe,2009,5550
Gentoo,Biscoe,2009,4950
Gentoo,Biscoe,2009,5400
Gentoo,Biscoe,2009,4750
Gentoo,Biscoe,2009,5650
Gentoo,Biscoe,2009,4850
Gentoo,Biscoe,2009,5200
Gentoo,Biscoe,2009,4925
Gentoo,Biscoe,2009,4875
Gentoo,Biscoe,2009,4625
Gentoo,Biscoe,2009,5250
Gentoo,Biscoe,2009,4850
Gentoo,Biscoe,2009,5600
Gentoo,Biscoe,2009,4975
Gentoo,Biscoe,2009,5500
Gentoo,Biscoe,2009,4725
Gentoo,Biscoe,2009,5500
Gentoo,Biscoe,2009,4700
Gentoo,Biscoe,2009,5500
Gentoo,Biscoe,2009,4575
Gentoo,Biscoe,2009,5500
Gentoo,Biscoe,2009,5000
Gentoo,Biscoe,2009,5950
Gentoo,Biscoe,2009,4650
Gentoo,Biscoe,2009,5500
Gentoo,Biscoe,2009,4375
Gentoo,Biscoe,2009,5850
Gentoo,Biscoe,2009,4875
Gentoo,Biscoe,2009,6000
Gentoo,Biscoe,2009,4925
Gentoo,Biscoe,2009,4850
Gentoo,Biscoe,2009,5750
Gentoo,Biscoe,2009,5200
Gentoo,Biscoe,2009,5400
Chinstrap,Dream,2007,3500
Chinstrap,Dream,2007,3900
Chinstrap,Dream,2007,3650
Chinstrap,Dream,2007,3525
Chinstrap,Dream,2007,3725
Chinstrap,Dream,2007,3950
Chinstrap,Dream,2007,3250
Chinstrap,Dream,2007,3750
Chinstrap,Dream,2007,4150
Chinstrap,Dream,2007,3700
Chinstrap,Dream,2007,3800
Chinstrap,Dream,2007,3775
Chinstrap,Dream,2007,3700
Chinstrap,Dream,2007,4050
Chinstrap,Dream,2007,3575
Chinstrap,Dream,2007,4050
Chinstrap,Dream,2007,3300
Chinstrap,Dream,2007,3700
Chinstrap,Dream,2007,3450
Chinstrap,Dream,2007,4400
Chinstrap,Dream,2007,3600
Chinstrap,Dream,2007,3400
Chinstrap,Dream,2007,2900
Chinstrap,Dream,2007,3800
Chinstrap,Dream,2007,3300
Chinstrap,Dream,2007,4150
Chinstrap,Dream,2008,3400
Chinstrap,Dream,2008,3800
Chinstrap,Dream,2008,3700
Chinstrap,Dream,2008,4550
Chinstrap,Dream,2008,3200
Chinstrap,Dream,2008,4300
Chinstrap,Dream,2008,3350
Chinstrap,Dream,2008,4100
Chinstrap,Dream,2008,3600
Chinstrap,Dream,2008,3900
Chinstrap,Dream,2008,3850
Chinstrap,Dream,2008,4800
Chinstrap,Dream,2008,2700
Chinstrap,Dream,2008,4500
Chinstrap,Dream,2008,3950
Chinstrap,Dream,2008,3650
Chinstrap,Dream,2008,3550
Chinstrap,Dream,2008,3500
Chinstrap,Dream,2009,3675
Chinstrap,Dream,2009,4450
Chinstrap,Dream,2009,3400
Chinstrap,Dream,2009,4300
Chinstrap,Dream,2009,3250
Chinstrap,Dream,2009,3675
Chinstrap,Dream,2009,3325
Chinstrap,Dream,2009,3950
Chinstrap,Dream,2009,3600
Chinstrap,Dream,2009,4050
Chinstrap,Dream,2009,3350
Chinstrap,Dream,2009,3450
Chinstrap,Dream,2009,3250
Chinstrap,Dream,2009,4050
Chinstrap,Dream,2009,3800
Chinstrap,Dream,2009,3525
Chinstrap,Dream,2009,3950
Chinstrap,Dream,2009,3650
Chinstrap,Dream,2009,3650
Chinstrap,Dream,2009,4000
Chinstrap,Dream,2009,3400
Chinstrap,Dream,2009,3775
Chinstrap,Dream,2009,4100
Chinstrap,Dream,2009,3775
`,f4=`#!/usr/bin/env python3
"""Fetch the Palmer Penguins CSV and write penguins_body_mass.csv. Standard library only.
Run from anywhere: python3 -I fetch_and_clean.py"""
import csv, hashlib, os, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "raw")
OUT = os.path.join(HERE, "penguins_body_mass.csv")
URL = "https://raw.githubusercontent.com/allisonhorst/palmerpenguins/main/inst/extdata/penguins.csv"
SHA256 = "f204db2c753b0937caac3cb35258562c14f073e4bbc76be24b4c51ce22767a93"
HEADER = ["species", "island", "year", "body_mass_g"]


def fetch():
    path = os.path.join(RAW, "penguins.csv")
    if not os.path.exists(path):
        os.makedirs(RAW, exist_ok=True)
        req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0 (dataset-fetch)"})
        with urllib.request.urlopen(req, timeout=60) as r, open(path, "wb") as f:
            f.write(r.read())
    got = hashlib.sha256(open(path, "rb").read()).hexdigest()
    if got != SHA256:
        sys.exit(f"SHA-256 mismatch for {path}\\n expected {SHA256}\\n got      {got}\\nSource changed; refusing to continue.")
    return path


def main():
    rows = []
    with open(fetch(), encoding="utf-8", newline="") as f:
        for r in csv.DictReader(f):
            if r["body_mass_g"] in ("", "NA"):  # missing mass: dropped, never filled in
                continue
            rows.append([r["species"], r["island"], r["year"], str(int(r["body_mass_g"]))])
    with open(OUT, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\\n")
        w.writerow(HEADER)
        w.writerows(rows)
    print("wrote", OUT, len(rows), "rows")


if __name__ == "__main__":
    main()
`;function p4(e,t){let[n,...r]=e.trim().split(/\r?\n/),i=n.split(`,`),a=e=>i.indexOf(e),o=a(t.value),s=a(t.group),c=t.id?a(t.id):-1;if(o<0||s<0)throw Error(`missing column`);let l=[];return r.forEach((e,t)=>{let n=e.split(`,`);n[o]!==void 0&&n[o]!==``&&l.push({id:c>=0?n[c]:String(t+1),group:n[s],value:Number(n[o])})}),l}var m4=e=>p4(e,{id:`case_id`,group:`branch`,value:`days_to_complete`});function h4(e,t){let n=(e.length-1)*t,r=Math.floor(n),i=Math.ceil(n);return e[r]+(e[i]-e[r])*(n-r)}function g4(e){let t=[...e].sort((e,t)=>e-t),n=t.reduce((e,t)=>e+t,0)/t.length;return{n:t.length,mean:n,median:h4(t,.5),q1:h4(t,.25),q3:h4(t,.75),min:t[0],max:t[t.length-1]}}function _4(e,t,n){let r=e=>Math.floor(Math.round((e-n)/t*1e9)/1e9),i=r(Math.min(...e)),a=r(Math.max(...e)),o=[];for(let e=i;e<=a;e++)o.push({lo:+(e*t+n).toFixed(6),hi:+((e+1)*t+n).toFixed(6),count:0});for(let t of e)o[r(t)-i].count++;return o}var v4=(e,t,n)=>e.filter(e=>e>=t&&e<=n);function y4(e){let t=[...e].sort((e,t)=>e-t),n=[];return t.forEach((e,r)=>{let i=n[n.length-1];i&&i.x===e?(i.f=(r+1)/t.length,i.n++):n.push({x:e,f:(r+1)/t.length,n:1})}),n}var b4=(e,t)=>e.filter(e=>e<=t).length/e.length;function x4(e,t,n){let r=0;for(let i of e)r+=S4((n-i)/t);return r/e.length}function S4(e){let t=e<0?-1:1,n=Math.abs(e)/Math.SQRT2,r=1/(1+.3275911*n);return .5*(1+t*(1-((((1.061405429*r-1.453152027)*r+1.421413741)*r-.284496736)*r+.254829592)*r*Math.exp(-n*n)))}function C4(e){let t=Math.imul(e+1,0x9e3779b1);return t^=t>>>15,t=Math.imul(t,0x85ebca77),t^=t>>>13,t=Math.imul(t,0xc2b2ae3d),((t^=t>>>16)>>>0)/4294967296}var V=(e,t=1)=>{let n=e.toFixed(t);return(t>0?n.replace(/\.0+$/,``):n).replace(/\B(?=(\d{3})+(?!\d))/g,`,`)},H=e=>`${V(e)} days`,U=e=>`${V(e*100,Math.abs(e*100-Math.round(e*100))<1e-9?0:1)}%`,w4=[{id:`narrow`,width:2,origin:0,label:`2-day bins`},{id:`default`,width:5,origin:0,label:`5-day bins from 0`},{id:`shifted`,width:5,origin:2.5,label:`5-day bins from 2.5`}],T4=e=>w4.find(t=>t.id===e),W={lo:4.5,hi:5.4},E4=`http://www.w3.org/2000/svg`,e3=70,t3=`Synthetic cases (240 invented days-to-complete values, one branch)`;function n3(e,t,n){let r=e.querySelector(`:scope > svg`);return r||(r=document.createElementNS(E4,`svg`),e.appendChild(r)),D(r).attr(`width`,t).attr(`height`,n).attr(`viewBox`,`0 0 ${t} ${n}`).attr(`xmlns`,E4).attr(`font-family`,N.sans).style(`overflow`,`visible`).style(`max-width`,`100%`),r}function G(e,t,n=!0){let r=D(e),i=r.select(`:scope > g.${t}`);return i.empty()&&(i=r.append(`g`).attr(`class`,t)),n&&i.selectAll(`*`).remove(),i}function K(e,t,n,r,i={}){return P(e.append(`text`).attr(`x`,n).attr(`y`,r).text(t),{size:11,fill:N.textMute,...i})}function r3(e,t){return e.split(` `).reduce((e,n)=>{let r=e[e.length-1];return r!==void 0&&(r+` `+n).length<=t?e[e.length-1]=r+` `+n:e.push(n),e},[])}function i3(e,t,n,r,i,a={}){let o=r3(t,Math.max(12,i));return o.forEach((t,i)=>K(e,t,n,r+i*14,a)),o.length}function a3(e,t,n){let r=e.append(`g`).attr(`tabindex`,0).attr(`role`,`img`).attr(`aria-label`,t).style(`outline`,`none`);r.append(`title`).text(t);let i=r.append(`rect`).attr(`class`,`ring`).attr(`rx`,4).attr(`fill`,N.ink).attr(`fill-opacity`,0).attr(`stroke`,`none`).attr(`pointer-events`,`all`).attr(`x`,n.x).attr(`y`,n.y).attr(`width`,n.w).attr(`height`,n.h);return r.on(`focus`,()=>i.attr(`stroke`,N.ink).attr(`stroke-width`,2)).on(`blur`,()=>i.attr(`stroke`,`none`)),r.on(`mouseenter`,()=>i.attr(`fill-opacity`,.05)).on(`mouseleave`,()=>i.attr(`fill-opacity`,0)),r}function o3(e,t,n,r,i,a){let o=Sc(0,71,10);e.append(`line`).attr(`x1`,t(0)).attr(`x2`,t(e3)).attr(`y1`,n).attr(`y2`,n).attr(`stroke`,N.axisLine);for(let i of o)e.append(`line`).attr(`x1`,t(i)).attr(`x2`,t(i)).attr(`y1`,r).attr(`y2`,n).attr(`stroke`,N.grid),K(e,String(i),t(i),n+16,{mono:!0,anchor:`middle`});K(e,a,t(0),n+34,{size:i?11:12})}function s3(e,t,n,r,i,a){e.append(`line`).attr(`x1`,t(n.median)).attr(`x2`,t(n.median)).attr(`y1`,r).attr(`y2`,i).attr(`stroke`,N.ink).attr(`stroke-width`,1.5),e.append(`line`).attr(`x1`,t(n.mean)).attr(`x2`,t(n.mean)).attr(`y1`,r+16).attr(`y2`,i).attr(`stroke`,N.ink).attr(`stroke-width`,1.5).attr(`stroke-dasharray`,`5 3`),K(e,`Median ${H(n.median)}`,t(n.median)+5,r+11,{weight:600,fill:N.ink,size:a?11:12}),K(e,`Mean ${H(n.mean)}`,t(n.mean)+5,r+27,{weight:600,fill:N.ink,size:a?11:12})}function c3(e,t,n,r,i,a){G(e,`dots`,!1).attr(`aria-hidden`,`true`).selectAll(`circle`).data(t,e=>e.id).join(`circle`).attr(`r`,i).attr(`fill`,a.fill).attr(`fill-opacity`,a.opacity).attr(`cx`,n).attr(`cy`,(e,t)=>r(e,t))}function l3(e){let t=e.map(e=>e.value),n=g4(t),r=v4(t,W.lo,W.hi);return`${n.n} cases; median ${H(n.median)}, mean ${H(n.mean)}, middle half ${V(n.q1)} to ${V(n.q3)} days; ${r.length} cases between ${V(Math.min(...r))} and ${V(Math.max(...r))} days.`}function u3(e,t,n,r){let i=n.width,a=i<520,o=r===`good`,s=t.map(e=>e.value),c=g4(s),l=v4(s,W.lo,W.hi),u={l:14,r:16},d=O().domain([0,e3]).range([u.l,i-u.r]),f=o?50:14,p=o?a?100:124:56,m=f+p,h=m+10,g=o?h+34:m+10,_=n3(e,i,g+76);F(_,o?`Strip plot of days to complete, jittered, with median, mean and the cluster counted`:`Strip plot of days to complete with every dot on one line`,`${t3}. ${l3(t)}${o?` Dots are spread up and down and semi-transparent so overlapping cases darken.`:` All dots sit on one line, so cases at the same time are drawn on top of each other.`}`),o3(G(_,`chrome`),d,g,f,a,`Days to complete (one dot per case)`),c3(_,t,e=>d(e.value),(e,t)=>o?f+6+C4(t*7+3)*(p-12):f+p/2,a?2.6:3.2,o?{fill:N.ink,opacity:.28}:{fill:N.mute,opacity:1});let v=G(_,`notes`),y=G(_,`focus`);if(a3(y,`All ${c.n} cases as dots on a 0 to ${e3} day axis. ${o?`Dots overlap where cases share a time, so dark patches are crowded.`:`Every dot sits on the same line.`} Longest case ${H(c.max)}.`,{x:u.l-4,y:f-4,w:i-u.l-u.r+8,h:p+8}),o){s3(v,d,c,4,m,a);let e=d(Math.min(...l)),t=d(Math.max(...l));v.append(`path`).attr(`d`,`M${e},${h-4}V${h}H${t}V${h-4}`).attr(`fill`,`none`).attr(`stroke`,N.ink).attr(`stroke-width`,1.5),K(v,`${l.length} cases at ${V(Math.min(...l))}–${V(Math.max(...l))} days (${U(l.length/s.length)})`,Math.max(u.l,e-6),h+17,{weight:600,fill:N.ink,size:a?11:12}),a3(y,`Cluster: ${l.length} of ${c.n} cases finished between ${V(Math.min(...l))} and ${V(Math.max(...l))} days.`,{x:e-6,y:f-2,w:t-e+12,h:p+4}),a3(y,`Median ${H(c.median)}: half of the cases finished by then.`,{x:d(c.median)-5,y:0,w:10,h:m}),a3(y,`Mean ${H(c.mean)}: pulled up by the long tail; only ${U(b4(s,c.mean))} of cases finished by then.`,{x:d(c.mean)-5,y:16,w:10,h:m-16})}i3(G(_,`caption`),o?`${t3}. Dots are jittered up and down by a fixed pattern and drawn 28% opaque, so darker means more cases.`:`${t3}. Dots are opaque and all on one line.`,u.l,g+52,Math.floor((i-u.l-u.r)/6.1))}function d3(e,t,n,r){let i=n.width,a=i<520,{spec:o,strip:s,marks:c}=r,l=t.map(e=>e.value),u=g4(l),d=_4(l,o.width,o.origin),f=v4(l,W.lo,W.hi),p={l:a?46:58,r:16},m=O().domain([0,e3]).range([p.l,i-p.r]),h=yc(d,e=>e.count),g=c?48:18,_=a?170:210,v=g+_,y=O().domain([0,h]).nice(4).range([v,g]),b=v+14,x=s?40:0,S=s?b+x+6:v,C=n3(e,i,S+100),w=d.reduce((e,t)=>t.count>e.count?t:e);F(C,`Histogram of days to complete, ${o.label}`,`${t3}. Bins are ${V(o.width)} days wide with edges at ${[0,1,2].map(e=>V(o.origin+e*o.width)).join(`, `)} … days, each bin including its left edge. Tallest bin ${V(w.lo)} to ${V(w.hi)} days with ${w.count} of ${u.n} cases. ${l3(t)}`);let T=G(C,`chrome`);for(let e of y.ticks(4))T.append(`line`).attr(`x1`,p.l).attr(`x2`,i-p.r).attr(`y1`,y(e)).attr(`y2`,y(e)).attr(`stroke`,e===0?N.axisLine:N.grid),K(T,String(e),p.l-8,y(e)+4,{mono:!0,anchor:`end`});T.append(`text`).attr(`transform`,`translate(12,${(g+v)/2}) rotate(-90)`).text(`Cases per bin`).call(e=>P(e,{size:a?11:12,fill:N.textMute,anchor:`middle`}));for(let e of Sc(0,71,10))T.append(`line`).attr(`x1`,m(e)).attr(`x2`,m(e)).attr(`y1`,S).attr(`y2`,S+4).attr(`stroke`,N.axisLine),K(T,String(e),m(e),S+17,{mono:!0,anchor:`middle`});T.append(`line`).attr(`x1`,p.l).attr(`x2`,i-p.r).attr(`y1`,S).attr(`y2`,S).attr(`stroke`,N.axisLine),K(T,`Days to complete`,p.l,S+35,{size:a?11:12});let E=G(C,`bars`,!1),ee=e=>f.some(t=>t>=e.lo&&t<e.hi),te=d.filter(ee),ne=c;E.selectAll(`rect`).data(d,e=>e.lo).join(`rect`).attr(`x`,e=>m(e.lo)+.5).attr(`width`,e=>Math.max(1,m(e.hi)-m(e.lo)-1)).attr(`y`,e=>y(e.count)).attr(`height`,e=>v-y(e.count)).attr(`fill`,e=>ne&&ee(e)?N.ink:N.mute),G(C,`dots`,!1).attr(`aria-hidden`,`true`).selectAll(`circle`).data(s?t:[],e=>e.id).join(`circle`).attr(`r`,2.2).attr(`fill`,N.ink).attr(`fill-opacity`,.28).attr(`cx`,e=>m(e.value)).attr(`cy`,(e,t)=>b+4+C4(t*7+3)*(x-8));let re=G(C,`notes`);c&&s3(re,m,u,4,s?b+x:v,a),(e=>{let t=Math.min(Math.max(p.l+4,m(e.lo)),i-p.r-140),n=e=>e.attr(`stroke`,N.bg).attr(`stroke-width`,4).attr(`paint-order`,`stroke`);n(K(re,`${e.count} cases`,t,y(e.count)-6,{weight:600,fill:N.ink,size:a?11:12})),n(K(re,`${V(e.lo)}–${V(e.hi)} days, tallest bin`,t,y(e.count)-20,{fill:N.textMute,size:11}))})(w),s&&K(re,`each dot is one case`,i-p.r,b+x/2-4-14,{anchor:`end`,size:11});let ie=G(C,`focus`);if(a3(ie,`Histogram: ${d.length} bins of ${V(o.width)} days, edges at ${V(o.origin)} plus multiples of ${V(o.width)}. Tallest bin ${V(w.lo)} to ${V(w.hi)} days holds ${w.count} of ${u.n} cases.`,{x:p.l-2,y:g-4,w:i-p.l-p.r+4,h:_+6}),c&&te.length){let e=te[0].lo,t=te[te.length-1].hi;a3(ie,`${f.length} cases fall between ${V(Math.min(...f))} and ${V(Math.max(...f))} days, inside the bin${te.length>1?`s`:``} ${V(e)} to ${V(t)} days.`,{x:m(e),y:g,w:m(t)-m(e),h:_})}i3(G(C,`caption`),`${t3}. Bins are ${V(o.width)} days wide, edges at ${[0,1,2,3].map(e=>V(o.origin+e*o.width)).join(`, `)}, … days; a case on an edge goes in the bin to its right.`,p.l,S+54,Math.floor((i-p.l-p.r)/6.1))}function f3(e,t,n,r){let i=n.width,a=i<520,o=r===`step`,s=t.map(e=>e.value),c=g4(s),l=v4(s,W.lo,W.hi),u={l:a?44:56,r:16},d=O().domain([0,e3]).range([u.l,i-u.r]),f=a?230:280,p=14+f,m=O().domain([0,1]).range([p,14]),h=n3(e,i,p+100),g=b4(s,c.mean),_=b4(s,W.hi)-b4(s,W.lo-.01);F(h,o?`Empirical cumulative distribution of days to complete, as a step curve`:`Smoothed cumulative curve of days to complete`,`${t3}. The curve shows the share of cases finished by each day. ${o?`It rises ${U(_)} in one near-vertical step between ${V(Math.min(...l))} and ${V(Math.max(...l))} days. Median ${H(c.median)} is the 50% point; mean ${H(c.mean)} sits at ${U(g)}.`:`The 4-day smoothing removes the step at 5 days. A single mark labels the mean, ${H(c.mean)}, as the typical case.`}`);let v=G(h,`chrome`);for(let e of[0,.25,.5,.75,1])v.append(`line`).attr(`x1`,u.l).attr(`x2`,i-u.r).attr(`y1`,m(e)).attr(`y2`,m(e)).attr(`stroke`,e===0?N.axisLine:N.grid),K(v,`${e*100}%`,u.l-8,m(e)+4,{mono:!0,anchor:`end`});v.append(`text`).attr(`transform`,`translate(12,${(14+p)/2}) rotate(-90)`).text(`Share of cases finished by this day`).call(e=>P(e,{size:a?11:12,fill:N.textMute,anchor:`middle`}));for(let e of Sc(0,71,10))v.append(`line`).attr(`x1`,d(e)).attr(`x2`,d(e)).attr(`y1`,14).attr(`y2`,p).attr(`stroke`,N.grid),K(v,String(e),d(e),p+16,{mono:!0,anchor:`middle`});K(v,`Days to complete`,u.l,p+34,{size:a?11:12});let y=G(h,`curve`),b=o?[[0,0],...y4(s).map(e=>[e.x,e.f]),[e3,1]]:Sc(0,70.01,.5).map(e=>[e,x4(s,4,e)]),x=tf().x(e=>d(e[0])).y(e=>m(e[1]));o&&x.curve(ap),y.append(`path`).attr(`d`,x(b)).attr(`fill`,`none`).attr(`stroke`,N.ink).attr(`stroke-width`,1.75).attr(`stroke-linejoin`,`round`);let S=G(h,`notes`),C=G(h,`focus`),w=d(W.lo),T=d(W.hi),E=Math.max(u.l+4,d(14)),ee=Math.min(E,i-u.r-205),te=l.length;if(o){let e=b4(s,W.lo-.01),t=b4(s,W.hi);S.append(`rect`).attr(`x`,w-3).attr(`y`,m(t)).attr(`width`,T-w+6).attr(`height`,m(e)-m(t)).attr(`fill`,N.ink).attr(`fill-opacity`,.08);let n=`Step: ${te} cases (${U(_)}) finish between ${V(Math.min(...l))} and ${V(Math.max(...l))} days.`,r=m(.3),o=T+14;S.append(`line`).attr(`x1`,T+3).attr(`x2`,o-4).attr(`y1`,m((e+t)/2)).attr(`y2`,r-4).attr(`stroke`,N.ink).attr(`stroke-width`,1),i3(S,n,o,r+4,Math.floor((i-u.r-o)/6.4),{weight:600,fill:N.ink,size:a?11:12}),S.append(`line`).attr(`x1`,u.l).attr(`x2`,d(c.median)).attr(`y1`,m(.5)).attr(`y2`,m(.5)).attr(`stroke`,N.ink).attr(`stroke-dasharray`,`2 3`),S.append(`line`).attr(`x1`,u.l).attr(`x2`,d(c.mean)).attr(`y1`,m(g)).attr(`y2`,m(g)).attr(`stroke`,N.ink).attr(`stroke-dasharray`,`2 3`),S.append(`circle`).attr(`cx`,d(c.median)).attr(`cy`,m(.5)).attr(`r`,5.5).attr(`fill`,N.bg).attr(`stroke`,N.ink).attr(`stroke-width`,2),S.append(`path`).attr(`d`,pf(cf,90)()).attr(`transform`,`translate(${d(c.mean)},${m(g)})`).attr(`fill`,N.ink);for(let[e,t]of[[c.median,``],[c.mean,`2 2`]])S.append(`line`).attr(`x1`,d(e)).attr(`x2`,d(e)).attr(`y1`,p).attr(`y2`,p-9).attr(`stroke`,N.ink).attr(`stroke-width`,2.5).attr(`stroke-dasharray`,t);let h=m(.12);S.append(`circle`).attr(`cx`,ee+5).attr(`cy`,h-4).attr(`r`,5).attr(`fill`,N.bg).attr(`stroke`,N.ink).attr(`stroke-width`,2),K(S,`Median ${H(c.median)} (${U(.5)} done)`,ee+16,h,{fill:N.ink,weight:600,size:a?11:12}),S.append(`path`).attr(`d`,pf(cf,90)()).attr(`transform`,`translate(${ee+5},${h+16})`).attr(`fill`,N.ink),K(S,`Mean ${H(c.mean)} (${U(g)} done)`,ee+16,h+20,{fill:N.ink,weight:600,size:a?11:12}),a3(C,`Step curve: share of cases finished by each day, rising from 0% to 100% over ${H(c.max)}.`,{x:u.l,y:14,w:i-u.l-u.r,h:f}),a3(C,`Step at 5 days: ${te} cases, ${U(_)} of all cases, finish between ${V(Math.min(...l))} and ${V(Math.max(...l))} days.`,{x:w-6,y:m(t),w:T-w+12,h:m(e)-m(t)}),a3(C,`Median ${H(c.median)}: the 50% point. Mean ${H(c.mean)}: by then ${U(g)} of cases are done.`,{x:d(c.median)-8,y:m(g)-8,w:d(c.mean)-d(c.median)+16,h:m(.5)-m(g)+16})}else{let e=x4(s,4,c.mean);S.append(`line`).attr(`x1`,d(c.mean)).attr(`x2`,d(c.mean)).attr(`y1`,p).attr(`y2`,m(e)).attr(`stroke`,N.ink).attr(`stroke-width`,1.5),S.append(`path`).attr(`d`,pf(cf,90)()).attr(`transform`,`translate(${d(c.mean)},${m(e)})`).attr(`fill`,N.ink);let t=m(.3),n=d(c.mean)+14;i3(S,`Average, ${H(c.mean)}: the typical case`,n,t,Math.floor((i-u.r-n)/6.4),{weight:600,fill:N.ink,size:a?11:12}),a3(C,`Smoothed curve of the share of cases finished by each day, with no visible step. The average, ${H(c.mean)}, is labelled the typical case.`,{x:u.l,y:14,w:i-u.l-u.r,h:f})}i3(G(h,`caption`),`${t3}. ${o?`Each step up is one or more cases; the curve is not smoothed.`:`The curve is smoothed with a 4-day Gaussian kernel, which spreads the 5-day batch over about ten days.`}`,u.l,p+54,Math.floor((i-u.l-u.r)/6.1))}function p3(e,t,n){let r=n.width,i=r<520,a=[...[...new Set(t.map(e=>e.group))].sort(),`All`],o=g4(t.map(e=>e.value)),s={l:i?74:104,r:16},c=O().domain([2500,6500]).range([s.l,r-s.r]),l=i?56:64,u=34+a.length*l,d=r3(`Body mass in grams (axis starts at 2,500 g; dots, not bars)`,(r-s.l-4)/6.4),f=n3(e,r,u+70+(d.length-1)*13);F(f,`Strip plot of penguin body mass by species, with the overall mean and median`,`Real data: ${o.n} penguins from the Palmer Archipelago, one dot each. Overall mean ${V(o.mean,0)} g, median ${V(o.median,0)} g. Adelie and Chinstrap cluster near 3,700 g and Gentoo near 5,000 g, so few penguins weigh what the mean says.`);let p=G(f,`chrome`);for(let e of Sc(2500,6501,i?1e3:500))p.append(`line`).attr(`x1`,c(e)).attr(`x2`,c(e)).attr(`y1`,34).attr(`y2`,u).attr(`stroke`,N.grid),K(p,V(e,0),c(e),u+16,{mono:!0,anchor:`middle`});p.append(`line`).attr(`x1`,s.l).attr(`x2`,r-s.r).attr(`y1`,u).attr(`y2`,u).attr(`stroke`,N.axisLine),d.forEach((e,t)=>K(p,e,s.l,u+34+t*13,{size:i?11:12})),a.forEach((e,n)=>{let r=34+n*l+l/2,a=e===`All`?o.n:t.filter(t=>t.group===e).length;K(p,e===`All`?`All penguins`:e,0,r-2,{size:i?12:13,fill:N.ink,weight:e===`All`?700:500}),K(p,`n = ${a}`,0,r+13,{size:11,mono:!0})});let m=G(f,`dots`,!1).attr(`aria-hidden`,`true`),h=t.flatMap((e,t)=>[{key:`${t}-g`,o:e,i:t,row:a.indexOf(e.group)},{key:`${t}-a`,o:e,i:t,row:a.length-1}]);m.selectAll(`circle`).data(h,e=>e.key).join(`circle`).attr(`r`,i?2.4:3).attr(`fill`,N.ink).attr(`fill-opacity`,.3).attr(`cx`,e=>c(e.o.value)).attr(`cy`,e=>34+e.row*l+6+C4(e.i*5+1)*(l-12));let g=G(f,`notes`),_=t.filter(e=>Math.abs(e.value-o.mean)<=250).length;g.append(`line`).attr(`x1`,c(o.median)).attr(`x2`,c(o.median)).attr(`y1`,14).attr(`y2`,u).attr(`stroke`,N.ink).attr(`stroke-width`,1.5),g.append(`line`).attr(`x1`,c(o.mean)).attr(`x2`,c(o.mean)).attr(`y1`,14).attr(`y2`,u).attr(`stroke`,N.ink).attr(`stroke-width`,1.5).attr(`stroke-dasharray`,`5 3`),K(g,`All penguins: median ${V(o.median,0)} g`,c(o.median)-5,11,{anchor:`end`,weight:600,fill:N.ink,size:i?11:12}),K(g,`All penguins: mean ${V(o.mean,0)} g`,c(o.mean)+5,11,{weight:600,fill:N.ink,size:i?11:12});let v=G(f,`focus`);a3(v,`Overall mean ${V(o.mean,0)} g and median ${V(o.median,0)} g. Only ${_} of ${o.n} penguins are within 250 g of the mean.`,{x:c(o.median)-6,y:0,w:c(o.mean)-c(o.median)+12,h:u}),a3(v,`One row of dots per species and one for all penguins, body mass in grams from ${V(o.min,0)} to ${V(o.max,0)}.`,{x:0,y:34,w:r,h:a.length*l}),i3(G(f,`caption`),`Real data: Palmer Penguins (CC0), 342 penguins with a recorded body mass. Dots are jittered up and down by a fixed pattern.`,s.l,u+52+(d.length-1)*13,Math.floor((r-s.l-s.r)/6.1))}var m3=t({default:()=>o6}),h3=m4(t4),g3=h3.map(e=>e.value),q=g4(g3),_3=v4(g3,W.lo,W.hi),v3=`Synthetic: 240 invented days-to-complete values for one branch (Cedar), not derived from any branch totals.`;function y3(e,t={},n){let r=document.createElement(e);for(let[e,n]of Object.entries(t))r.setAttribute(e,n);return n!==void 0&&(r.textContent=n),r}function b3(e,t,n){let r=y3(`table`);r.appendChild(y3(`caption`,{},e));let i=y3(`tr`);t.forEach(e=>i.appendChild(y3(`th`,{scope:`col`},e))),r.appendChild(y3(`thead`)).appendChild(i);let a=r.appendChild(y3(`tbody`));for(let e of n){let t=a.appendChild(y3(`tr`));e.forEach((e,n)=>t.appendChild(y3(n===0?`th`:`td`,n===0?{scope:`row`}:{},String(e))))}return r}function x3(){return b3(`${v3} Summary of days to complete, all ${q.n} cases.`,[`Measure`,`Days`],[[`Cases`,q.n],[`Mean (sum of days ÷ cases)`,V(q.mean,2)],[`Median (middle case)`,V(q.median,1)],[`First quartile`,V(q.q1,1)],[`Third quartile`,V(q.q3,2)],[`Shortest / longest`,`${V(q.min)} / ${V(q.max)}`],[`Cases from ${V(W.lo)} to ${V(W.hi)} days`,`${_3.length} (${U(_3.length/q.n)})`]])}var S3={label:`Data (CSV, synthetic cases)`,filename:`days-to-complete.csv`,mime:`text/csv`,content:()=>t4};function C3(e){return _4(g3,e.width,e.origin).map(e=>[`${V(e.lo)} to under ${V(e.hi)}`,e.count])}function w3(){return`${q.n} synthetic cases: median ${H(q.median)}, mean ${H(q.mean)}. ${_3.length} cases (${U(_3.length/q.n)}) finished between ${V(Math.min(..._3))} and ${V(Math.max(..._3))} days.`}var T3={slug:`strip-plot`,renderMain:(e,t)=>u3(e,h3,t,`good`),renderFlawed:(e,t)=>u3(e,h3,t,`flawed`),renderFixed:(e,t)=>u3(e,h3,t,`good`),flawedCaption:`Every dot on one line and fully opaque: the 80 cases at about 5 days look like one dot.`,fixedCaption:`Dots spread up and down and semi-transparent, with the cluster counted (${_3.length} cases) and median and mean marked.`,altText:()=>`A strip plot of 240 synthetic days-to-complete values on a 0 to 70 day axis. ${_3.length} semi-transparent dots pile up between ${V(Math.min(..._3))} and ${V(Math.max(..._3))} days, the median is ${H(q.median)}, the mean ${H(q.mean)}, and a thin tail reaches ${H(q.max)}.`,summary:()=>`${w3()} Only ${U(b4(g3,q.mean))} of cases finished by the mean, and ${U(g3.filter(e=>Math.abs(e-q.mean)<=2).length/q.n)} of cases fall within 2 days of it, so the mean does not describe a typical case.`,renderTable(e){e.replaceChildren(x3());let t=y3(`details`);t.appendChild(y3(`summary`,{},`All ${q.n} cases (synthetic)`)),t.appendChild(b3(`Individual cases, days to complete`,[`Case`,`Branch`,`Days`],h3.map(e=>[e.id,e.group,V(e.value)]))),e.appendChild(t)},downloads:[S3,{label:`D3 example (HTML)`,filename:`strip-plot-d3.html`,mime:`text/html`,content:()=>n4},{label:`Python example`,filename:`strip-plot.py`,mime:`text/x-python`,content:()=>r4},{label:`Excel steps`,filename:`strip-plot-excel-steps.md`,mime:`text/markdown`,content:()=>i4}]},E3=`narrow`,e6=!0,t6={slug:`histogram`,renderMain:(e,t)=>d3(e,h3,t,{spec:T4(E3),strip:e6,marks:!0}),renderFlawed:(e,t)=>d3(e,h3,t,{spec:T4(`default`),strip:!1,marks:!1}),renderFixed:(e,t)=>d3(e,h3,t,{spec:T4(`narrow`),strip:!0,marks:!0}),flawedCaption:`Five-day bins from 0: the 5-day edge cuts the cluster in half and the chart shows only a gentle hump.`,fixedCaption:`Two-day bins with the dots underneath and the edges stated: the cluster is one tall bar.`,controls(e){let t=w4.map(n=>{let r=y3(`button`,{type:`button`,"aria-pressed":String(n.id===E3),"data-bins":n.id},n.label);return r.addEventListener(`click`,()=>{E3=n.id,t.forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.bins===E3))),e()}),r}),n=y3(`button`,{type:`button`,"aria-pressed":String(e6)},`Dots under the bars`);return n.addEventListener(`click`,()=>{e6=!e6,n.setAttribute(`aria-pressed`,String(e6)),e()}),[...t,n]},altText:()=>{let e=T4(E3),t=_4(g3,e.width,e.origin).reduce((e,t)=>t.count>e.count?t:e);return`A histogram of 240 synthetic days-to-complete values with ${e.label}: the tallest bar, from ${V(t.lo)} to under ${V(t.hi)} days, holds ${t.count} cases, and the median is ${H(q.median)} against a mean of ${H(q.mean)}.`},summary:()=>{let e=_4(g3,5,0),t=_4(g3,5,2.5),n=e=>Math.max(...e.map(e=>e.count));return`With 5-day bins from 0 the tallest bar holds ${n(e)} cases. Moving the edges to 2.5, 7.5, 12.5 days puts the whole cluster in one bar of ${n(t)}. The cluster is ${_3.length} cases, ${U(_3.length/q.n)} of the total, whichever bins are used.`},renderTable(e){e.replaceChildren(x3());let t=y3(`div`);for(let e of w4)t.appendChild(b3(`Cases per bin, ${e.label} (left edge included)`,[`Days`,`Cases`],C3(e)));e.appendChild(t)},downloads:[S3,{label:`D3 example (HTML)`,filename:`histogram-d3.html`,mime:`text/html`,content:()=>a4},{label:`Python example`,filename:`histogram.py`,mime:`text/x-python`,content:()=>o4},{label:`Excel steps`,filename:`histogram-excel-steps.md`,mime:`text/markdown`,content:()=>s4}]},n6={slug:`ecdf`,renderMain:(e,t)=>f3(e,h3,t,`step`),renderFlawed:(e,t)=>f3(e,h3,t,`smooth`),renderFixed:(e,t)=>f3(e,h3,t,`step`),flawedCaption:`A smoothed curve with the average labelled as the typical case: the step at 5 days is gone.`,fixedCaption:`The step ECDF with the median at 50% and the mean at its own, higher, height.`,altText:()=>`An empirical cumulative distribution of 240 synthetic days-to-complete values: the curve climbs ${U(_3.length/q.n)} in one step between ${V(Math.min(..._3))} and ${V(Math.max(..._3))} days, crosses 50% at the median of ${H(q.median)}, and is at ${U(b4(g3,q.mean))} at the mean of ${H(q.mean)}.`,summary:()=>`${w3()} Half the cases are done by ${H(q.median)}; by the mean, ${H(q.mean)}, ${U(b4(g3,q.mean))} are done. ${U(b4(g3,4.99))} finish before day 5 and ${U(b4(g3,W.hi))} by day ${V(W.hi)}.`,renderTable(e){e.replaceChildren(x3()),e.appendChild(b3(`Share of cases finished by day X (cases with days to complete ≤ X)`,[`By day`,`Cases finished`,`Share`],[2,4,5,6,8,10,15,20,30,50,70].map(e=>[e,g3.filter(t=>t<=e).length,U(b4(g3,e))]))),e.appendChild(b3(`Largest single steps of the curve (cases sharing one value)`,[`Days`,`Cases at exactly this value`,`Share of all cases`],[...y4(g3)].sort((e,t)=>t.n-e.n||e.x-t.x).slice(0,5).map(e=>[V(e.x),e.n,U(e.n/q.n)])))},downloads:[S3,{label:`D3 example (HTML)`,filename:`ecdf-d3.html`,mime:`text/html`,content:()=>c4},{label:`Python example`,filename:`ecdf.py`,mime:`text/x-python`,content:()=>l4},{label:`Excel steps`,filename:`ecdf-excel-steps.md`,mime:`text/markdown`,content:()=>u4}]},r6=p4(d4,{group:`species`,value:`body_mass_g`}),i6=g4(r6.map(e=>e.value)),a6=e=>g4(r6.filter(t=>t.group===e).map(e=>e.value)),o6={chapter:4,slug:`how-typical-is-the-average`,entries:[T3,t6,n6],real:{title:`Does it happen with real numbers?`,lede:`Body mass of 342 wild penguins at Palmer Station, Antarctica, one dot per bird, split by species.`,renderMain:(e,t)=>p3(e,r6,t),altText:()=>`A strip plot of body mass in grams for 342 penguins in three species rows and one row for all penguins. Adelie and Chinstrap dots gather near 3,700 g and Gentoo near 5,000 g; the overall mean of ${V(i6.mean,0)} g sits in the thin gap between.`,finding(){let e=r6.filter(e=>Math.abs(e.value-i6.mean)<=250).length,t=a6(`Adelie`),n=a6(`Gentoo`);return`The mean body mass of all ${i6.n} penguins is ${V(i6.mean,0)} g and the median is ${V(i6.median,0)} g. Only ${e} birds (${U(e/i6.n)}) weigh within 250 g of the mean, because the group is really two kinds of penguin: Adelie average ${V(t.mean,0)} g and Gentoo average ${V(n.mean,0)} g. Reporting one average hides that.`},source:{Dataset:`Palmer Penguins (<code>penguins.csv</code>): measurements of Adelie, Chinstrap and Gentoo penguins at Palmer Station, Antarctica, 2007 to 2009.`,Source:`<a href="https://github.com/allisonhorst/palmerpenguins">github.com/allisonhorst/palmerpenguins</a> (data collected by Kristen Gorman and the Palmer Station LTER, part of the US LTER Network)`,Retrieved:`18 December 2026`,Licence:`CC0 1.0 Universal (public domain dedication), as stated in the package licence. Attribution is not required; credit given anyway: Gorman KB, Williams TD, Fraser WR (2014), PLoS ONE 9(3): e90081.`,Fields:`species (Adelie, Chinstrap, Gentoo), island, year (2007 to 2009) and body_mass_g (whole grams; every value is a multiple of 25).`,Selection:`All penguins with a recorded body mass. Two penguins have no body mass and were dropped, not filled in.`,Cleaning:`<code>chapters/4-how-typical-is-the-average/real/fetch_and_clean.py</code> downloads the file, checks its SHA-256 and rebuilds the CSV byte for byte.`,Caveat:`A convenience sample from one research station, not every penguin; body mass is recorded to whole grams.`},downloads:[{label:`Data (CSV, cleaned)`,filename:`penguins_body_mass.csv`,mime:`text/csv`,content:()=>d4},{label:`Cleaning script (Python)`,filename:`fetch_and_clean.py`,mime:`text/x-python`,content:()=>f4}]}},s6=`branch,opening_backlog,new_cases,reopened,completed,withdrawn,transfers_net,closing_backlog
Alder,90,100,5,95,15,25,110
Birch,60,40,3,32,11,-10,50
Cedar,460,1200,72,900,172,-40,620
Dune,90,100,10,75,20,25,130
`,c6=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Waterfall chart: quarterly open-case backlog bridge</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.9rem; width: 100%; }
  caption { text-align: left; font-size: 0.9rem; color: #444; padding-bottom: 0.35rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.55rem; text-align: right; font-variant-numeric: tabular-nums; }
  th:first-child, td:first-child { text-align: left; }
  tfoot td { font-weight: 600; background: #f7f7f7; }
</style>
</head>
<body>
<h1>Waterfall chart: quarterly open-case backlog bridge</h1>
<p>Synthetic branch backlog fixture: stocks are anchored at zero while quarterly flows float between balances. Replace the contents of the <code>&lt;script type="text/csv" id="data"&gt;</code> block to use other data (columns <code>branch,opening_backlog,new_cases,reopened,completed,withdrawn,transfers_net,closing_backlog</code>).</p>
<svg id="chart"></svg>
<table id="summary"></table>

<script type="text/csv" id="data">
branch,opening_backlog,new_cases,reopened,completed,withdrawn,transfers_net,closing_backlog
Alder,90,100,5,95,15,25,110
Birch,60,40,3,32,11,-10,50
Cedar,460,1200,72,900,172,-40,620
Dune,90,100,10,75,20,25,130
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const FONT = "'Schibsted Grotesk', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const INK = "#111111", MUTE = "#767676", TEXTMUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd";
const GAIN = "#00836f", LOSS = "#b5441f";
const MINUS = "\\u2212";
const SYN = "Synthetic branch backlog fixture (backlog-flows.csv)";

const fmtInt = (n) => Math.round(n).toLocaleString("en-US");
const fmtSigned = (n) => (n > 0 ? \`+\${fmtInt(n)}\` : n < 0 ? \`\${MINUS}\${fmtInt(Math.abs(n))}\` : "0");
const fmtPct = (x) => {
  const p = x * 100;
  return Math.abs(p - Math.round(p)) < 1e-9 ? \`\${Math.round(p)}%\` : \`\${p.toFixed(1)}%\`;
};

function parseBacklog(csvText) {
  const parseIntStrict = (raw, col, branch, allowNeg) => {
    const s = String(raw ?? "").trim();
    if (s === "") throw new Error(\`Missing value in \${col} for \${branch}\`);
    const n = Number(s);
    if (!Number.isInteger(n) || (!allowNeg && n < 0)) throw new Error(\`Invalid integer "\${s}" in \${col} for \${branch}\`);
    return n;
  };
  return d3.csvParse(csvText.trim()).map((r) => {
    const branch = r.branch.trim();
    const rec = {
      branch,
      opening: parseIntStrict(r.opening_backlog, "opening_backlog", branch, false),
      newCases: parseIntStrict(r.new_cases, "new_cases", branch, false),
      reopened: parseIntStrict(r.reopened, "reopened", branch, false),
      completed: parseIntStrict(r.completed, "completed", branch, false),
      withdrawn: parseIntStrict(r.withdrawn, "withdrawn", branch, false),
      transfersNet: parseIntStrict(r.transfers_net, "transfers_net", branch, true),
      closing: parseIntStrict(r.closing_backlog, "closing_backlog", branch, false),
    };
    const check = rec.opening + rec.newCases + rec.reopened - rec.completed - rec.withdrawn + rec.transfersNet;
    if (check !== rec.closing) {
      throw new Error(\`Stock-flow mismatch for \${branch}: expected closing \${check}, got \${rec.closing}\`);
    }
    return rec;
  });
}

function drawWaterfall(csvText) {
  const rows = parseBacklog(csvText);
  const sum = (fn) => d3.sum(rows, fn);
  const opening = sum((r) => r.opening);
  const newCases = sum((r) => r.newCases);
  const reopened = sum((r) => r.reopened);
  const completed = sum((r) => r.completed);
  const withdrawn = sum((r) => r.withdrawn);
  const transfersNet = sum((r) => r.transfersNet);
  const closing = sum((r) => r.closing);
  const totalInflows = newCases + reopened;
  const totalOutflows = completed + withdrawn;
  const netChange = closing - opening;

  const steps = [{ id: "opening", label: ["Opening", "backlog"], kind: "stock", delta: opening, start: 0, end: opening }];
  let running = opening;
  const pushFlow = (id, label, delta) => {
    const start = running;
    running += delta;
    steps.push({ id, label, kind: delta >= 0 ? "inflow" : "outflow", delta, start, end: running });
  };
  pushFlow("new_cases", ["New", "cases"], newCases);
  pushFlow("reopened", ["Reopened"], reopened);
  pushFlow("completed", ["Completed"], -completed);
  pushFlow("withdrawn", ["Withdrawn"], -withdrawn);
  if (transfersNet !== 0) pushFlow("transfers_net", ["Net", "transfers"], transfersNet);
  steps.push({ id: "closing", label: ["Closing", "backlog"], kind: "stock", delta: closing, start: 0, end: closing });

  const W = 760, ml = 56, mr = 18, top = 46, plotH = 260, bottom = 74;
  const H = top + plotH + bottom;
  const maxVal = Math.max(1, d3.max(steps, (s) => Math.max(s.start, s.end)));
  const y = d3.scaleLinear().domain([0, maxVal * 1.12]).range([top + plotH, top]).nice(5);
  const x = d3.scaleBand().domain(steps.map((s) => s.id)).range([ml, W - mr]).paddingInner(0.3).paddingOuter(0.14);

  const svg = d3.select("#chart").attr("width", W).attr("height", H).attr("viewBox", \`0 0 \${W} \${H}\`)
    .attr("role", "img").attr("aria-labelledby", "svg-title svg-desc").attr("font-family", FONT);
  svg.selectAll("*").remove();
  svg.append("title").attr("id", "svg-title").text("Waterfall chart of open-case backlog and quarterly flows");
  svg.append("desc").attr("id", "svg-desc").text(
    \`\${SYN}. Opening backlog \${fmtInt(opening)} cases plus \${fmtInt(totalInflows)} inflows minus \${fmtInt(totalOutflows)} outflows equals closing backlog \${fmtInt(closing)} cases (\${fmtSigned(netChange)} net). Stocks are anchored at zero; flows float between running balances.\`,
  );
  svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#ffffff");

  // Legend
  const legendItems = [
    { label: "Stock (anchored at 0)", fill: INK },
    { label: "Inflow (+)", fill: GAIN },
    { label: \`Outflow (\${MINUS})\`, fill: LOSS },
  ];
  let lx = ml;
  for (const it of legendItems) {
    svg.append("rect").attr("x", lx).attr("y", 9).attr("width", 10).attr("height", 10).attr("rx", 1.5).attr("fill", it.fill);
    svg.append("text").attr("x", lx + 14).attr("y", 18).attr("font-size", 11.5).attr("fill", TEXTMUTE).text(it.label);
    lx += 14 + it.label.length * 6.6 + 18;
  }

  // Horizontal gridlines and Y-axis ticks
  for (const t of y.ticks(5)) {
    svg.append("line").attr("x1", ml).attr("x2", W - mr).attr("y1", y(t)).attr("y2", y(t)).attr("stroke", GRID);
    svg.append("text").attr("x", ml - 8).attr("y", y(t)).attr("dy", "0.35em").attr("text-anchor", "end")
      .attr("font-family", MONO).attr("font-size", 11).attr("fill", TEXTMUTE).text(fmtInt(t));
  }
  svg.append("line").attr("x1", ml).attr("x2", W - mr).attr("y1", y(0)).attr("y2", y(0)).attr("stroke", AXIS).attr("stroke-width", 1.2);

  // Dashed connector lines between consecutive running balances
  for (let i = 0; i < steps.length - 1; i++) {
    const a = steps[i], b = steps[i + 1];
    svg.append("line")
      .attr("x1", x(a.id) + x.bandwidth()).attr("x2", x(b.id))
      .attr("y1", y(a.end)).attr("y2", y(a.end))
      .attr("stroke", MUTE).attr("stroke-width", 1).attr("stroke-dasharray", "3,3");
  }

  // Bars and labels
  const fillFor = (kind) => (kind === "stock" ? INK : kind === "inflow" ? GAIN : LOSS);
  const bw = x.bandwidth();
  for (const s of steps) {
    const bx = x(s.id);
    const yTop = y(Math.max(s.start, s.end));
    const yBot = y(Math.min(s.start, s.end));
    const bh = Math.max(2, yBot - yTop);
    const color = fillFor(s.kind);

    svg.append("rect").attr("x", bx).attr("y", yTop).attr("width", bw).attr("height", bh).attr("rx", 2).attr("fill", color);

    const valTxt = s.kind === "stock" ? fmtInt(s.end) : fmtSigned(s.delta);
    const valY = s.kind === "outflow" && bh < 18 && yBot + 14 < top + plotH ? yBot + 14 : Math.max(top - 4, yTop - 6);
    svg.append("text").attr("x", bx + bw / 2).attr("y", valY).attr("text-anchor", "middle")
      .attr("font-family", MONO).attr("font-size", 11).attr("font-weight", s.kind === "stock" ? 600 : 500)
      .attr("fill", color).text(valTxt);

    const lbl = svg.append("text").attr("x", bx + bw / 2).attr("y", y(0) + 16).attr("text-anchor", "middle")
      .attr("font-size", 11.5).attr("font-weight", s.kind === "stock" ? 600 : 400).attr("fill", INK);
    s.label.forEach((line, idx) => {
      lbl.append("tspan").attr("x", bx + bw / 2).attr("dy", idx === 0 ? 0 : 14).text(line);
    });
  }

  svg.append("text").attr("x", ml).attr("y", H - 10).attr("font-size", 11).attr("fill", TEXTMUTE)
    .text(\`Cases (\${SYN} · \${fmtInt(opening)} + \${fmtInt(totalInflows)} \${MINUS} \${fmtInt(totalOutflows)} = \${fmtInt(closing)}; \${fmtSigned(netChange)}, \${opening > 0 ? \`+\${fmtPct(netChange / opening)}\` : "0%"})\`);

  // Summary table separating stocks and flows
  const table = d3.select("#summary");
  table.selectAll("*").remove();
  table.append("caption").text(
    \`\${SYN}. Identity: Opening (stock) + New + Reopened \${MINUS} Completed \${MINUS} Withdrawn + Net transfers = Closing (stock).\`,
  );
  const cols = ["Branch", "Opening (stock)", "New (inflow)", "Reopened (inflow)", "Completed (outflow)", "Withdrawn (outflow)", "Net transfers", "Closing (stock)", "Net change"];
  table.append("thead").append("tr").selectAll("th").data(cols).join("th").attr("scope", "col").text((d) => d);
  table.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td")
    .data((r) => [r.branch, fmtInt(r.opening), fmtSigned(r.newCases), fmtSigned(r.reopened), fmtSigned(-r.completed), fmtSigned(-r.withdrawn), fmtSigned(r.transfersNet), fmtInt(r.closing), fmtSigned(r.closing - r.opening)])
    .join("td").text((d) => d);
  table.append("tfoot").append("tr").selectAll("td")
    .data([\`Total (\${rows.length})\`, fmtInt(opening), fmtSigned(newCases), fmtSigned(reopened), fmtSigned(-completed), fmtSigned(-withdrawn), fmtSigned(transfersNet), fmtInt(closing), fmtSigned(netChange)])
    .join("td").text((d) => d);
}

drawWaterfall(document.getElementById("data").textContent);
<\/script>
</body>
</html>
`,l6=`#!/usr/bin/env python3
"""Waterfall chart of open-case backlog and quarterly flows: stocks anchored at zero, flows floating between running balances. Standard library only.

Usage: python3 waterfall.py <input.csv> <output.svg>
Input columns: branch, opening_backlog, new_cases, reopened, completed, withdrawn, transfers_net, closing_backlog.
Writes a standalone SVG with <title> and <desc>, and prints a one-line finding.
"""
import csv
import math
import sys
from decimal import Decimal, ROUND_HALF_UP
from xml.sax.saxutils import escape

FONT = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"
INK, MUTE, TEXTMUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"
GAIN, LOSS = "#00836f", "#b5441f"
MINUS = "\\u2212"
SYN = "Synthetic branch backlog fixture (backlog-flows.csv)"


def fmt_int(n):
    return f"{round(n):,}"


def fmt_signed(n):
    if n > 0:
        return f"+{fmt_int(n)}"
    if n < 0:
        return f"{MINUS}{fmt_int(abs(n))}"
    return "0"


def fmt_pct(x):
    p = x * 100
    if abs(p - round(p)) < 1e-9:
        return f"{round(p)}%"
    s = str(Decimal(repr(round(p, 9))).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP))
    return f"{s}%"


def fmt_signed_pct(x):
    if x > 0:
        return f"+{fmt_pct(x)}"
    if x < 0:
        return f"{MINUS}{fmt_pct(abs(x))}"
    return "0%"


def nice_upper(max_val, target_ticks=5):
    raw_step = max_val / max(1, target_ticks)
    mag = 10 ** math.floor(math.log10(max(raw_step, 1e-9)))
    norm = raw_step / mag
    step = (1 if norm <= 1 else 2 if norm <= 2 else 5 if norm <= 5 else 10) * mag
    top = math.ceil(max_val / step) * step
    ticks = []
    v = 0
    while v <= top + 1e-9:
        ticks.append(round(v))
        v += step
    return top, ticks


class Svg:
    """Tiny SVG writer using presentation attributes so the file stands alone."""

    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc, self.parts = w, h, title, desc, []

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(
            f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{stroke}" stroke-width="{sw}"{d}/>'
        )

    def rect(self, x, y, w, h, fill=INK, rx=0, stroke="none", sw=1):
        r = f' rx="{rx}"' if rx else ""
        self.parts.append(
            f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}"{r} fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
        )

    def text(self, x, y, s, size=12, anchor="start", fill=INK, weight=400, mono=False, dy=None):
        dy_attr = f' dy="{dy}"' if dy else ""
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}"{dy_attr} font-family="{MONO if mono else FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{escape(str(s))}</text>'
        )

    def multiline_text(self, x, y, lines, size=11.5, anchor="middle", fill=INK, weight=400, line_h=14):
        spans = "".join(
            f'<tspan x="{x:.2f}" dy="{0 if i == 0 else line_h}">{escape(line)}</tspan>'
            for i, line in enumerate(lines)
        )
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}" font-family="{FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{spans}</text>'
        )

    def save(self, path):
        head = (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" '
            f'role="img" aria-labelledby="svg-title svg-desc" font-family="{FONT}">'
            f'<title id="svg-title">{escape(self.title)}</title><desc id="svg-desc">{escape(self.desc)}</desc>'
            f'<rect width="{self.w}" height="{self.h}" fill="#ffffff"/>'
        )
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + "\\n" + "\\n".join(self.parts) + "\\n</svg>\\n")


def parse_int_cell(raw, col, branch, allow_neg=False):
    s = (raw or "").strip()
    if s == "":
        raise ValueError(f"Missing value in {col} for {branch}")
    n = int(s)
    if not allow_neg and n < 0:
        raise ValueError(f"Negative value {n} in {col} for {branch}")
    return n


def read_backlog(path):
    rows = []
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            branch = r["branch"].strip()
            rec = {
                "branch": branch,
                "opening": parse_int_cell(r["opening_backlog"], "opening_backlog", branch),
                "new_cases": parse_int_cell(r["new_cases"], "new_cases", branch),
                "reopened": parse_int_cell(r["reopened"], "reopened", branch),
                "completed": parse_int_cell(r["completed"], "completed", branch),
                "withdrawn": parse_int_cell(r["withdrawn"], "withdrawn", branch),
                "transfers_net": parse_int_cell(r["transfers_net"], "transfers_net", branch, allow_neg=True),
                "closing": parse_int_cell(r["closing_backlog"], "closing_backlog", branch),
            }
            expected_close = (
                rec["opening"] + rec["new_cases"] + rec["reopened"]
                - rec["completed"] - rec["withdrawn"] + rec["transfers_net"]
            )
            if expected_close != rec["closing"]:
                raise ValueError(f"Stock-flow mismatch for {branch}: expected {expected_close}, got {rec['closing']}")
            rows.append(rec)
    if not rows:
        raise ValueError("Input CSV has no data rows")
    return rows


def draw(rows, out):
    opening = sum(r["opening"] for r in rows)
    new_cases = sum(r["new_cases"] for r in rows)
    reopened = sum(r["reopened"] for r in rows)
    completed = sum(r["completed"] for r in rows)
    withdrawn = sum(r["withdrawn"] for r in rows)
    transfers_net = sum(r["transfers_net"] for r in rows)
    closing = sum(r["closing"] for r in rows)
    total_inflows = new_cases + reopened
    total_outflows = completed + withdrawn
    net_change = closing - opening
    peak = opening + total_inflows

    steps = [{"id": "opening", "label": ["Opening", "backlog"], "kind": "stock", "delta": opening, "start": 0, "end": opening}]
    running = opening
    for sid, label, delta in [
        ("new_cases", ["New", "cases"], new_cases),
        ("reopened", ["Reopened"], reopened),
        ("completed", ["Completed"], -completed),
        ("withdrawn", ["Withdrawn"], -withdrawn),
    ]:
        start = running
        running += delta
        steps.append({"id": sid, "label": label, "kind": "inflow" if delta >= 0 else "outflow", "delta": delta, "start": start, "end": running})
    if transfers_net != 0:
        start = running
        running += transfers_net
        steps.append({"id": "transfers_net", "label": ["Net", "transfers"], "kind": "inflow" if transfers_net >= 0 else "outflow", "delta": transfers_net, "start": start, "end": running})
    assert running == closing, f"Running balance {running} != closing {closing}"
    steps.append({"id": "closing", "label": ["Closing", "backlog"], "kind": "stock", "delta": closing, "start": 0, "end": closing})

    W, ml, mr, top, plot_h, bottom = 760, 56, 18, 46, 260, 74
    H = top + plot_h + bottom
    max_val = max(1, max(max(s["start"], s["end"]) for s in steps))
    y_max, ticks = nice_upper(max_val * 1.12, 5)
    sy = lambda v: top + plot_h - (v / y_max) * plot_h

    n = len(steps)
    plot_w = W - ml - mr
    pad_inner, pad_outer = 0.30, 0.14
    step_span = plot_w / (n - pad_inner + 2 * pad_outer)
    bw = step_span * (1 - pad_inner)
    sx = lambda i: ml + pad_outer * step_span + i * step_span

    svg = Svg(
        W, H,
        "Waterfall chart of open-case backlog and quarterly flows",
        f"{SYN}. Opening backlog {fmt_int(opening)} cases rises by {fmt_int(total_inflows)} inflows and falls by {fmt_int(total_outflows)} outflows to closing backlog {fmt_int(closing)} cases ({fmt_signed(net_change)} net). Opening and closing stocks are anchored at zero.",
    )

    # Legend
    lx = ml
    for label, fill in [("Stock (anchored at 0)", INK), ("Inflow (+)", GAIN), (f"Outflow ({MINUS})", LOSS)]:
        svg.rect(lx, 9, 10, 10, fill=fill, rx=1.5)
        svg.text(lx + 14, 18, label, size=11.5, fill=TEXTMUTE)
        lx += 14 + len(label) * 6.6 + 18

    # Gridlines & Y-axis
    for t in ticks:
        svg.line(ml, sy(t), W - mr, sy(t), GRID)
        svg.text(ml - 8, sy(t), fmt_int(t), size=11, anchor="end", fill=TEXTMUTE, mono=True, dy="0.35em")
    svg.line(ml, sy(0), W - mr, sy(0), AXIS, sw=1.2)

    # Dashed connector lines
    for i in range(n - 1):
        svg.line(sx(i) + bw, sy(steps[i]["end"]), sx(i + 1), sy(steps[i]["end"]), MUTE, sw=1, dash="3,3")

    # Bars and labels
    for i, s in enumerate(steps):
        bx = sx(i)
        y_top = sy(max(s["start"], s["end"]))
        y_bot = sy(min(s["start"], s["end"]))
        bh = max(2.0, y_bot - y_top)
        color = INK if s["kind"] == "stock" else (GAIN if s["kind"] == "inflow" else LOSS)
        svg.rect(bx, y_top, bw, bh, fill=color, rx=2)

        val_txt = fmt_int(s["end"]) if s["kind"] == "stock" else fmt_signed(s["delta"])
        val_y = y_bot + 14 if (s["kind"] == "outflow" and bh < 18 and y_bot + 14 < top + plot_h) else max(top - 4, y_top - 6)
        svg.text(bx + bw / 2, val_y, val_txt, size=11, anchor="middle", fill=color, weight=600 if s["kind"] == "stock" else 500, mono=True)
        svg.multiline_text(bx + bw / 2, sy(0) + 16, s["label"], size=11.5, anchor="middle", fill=INK, weight=600 if s["kind"] == "stock" else 400)

    pct_str = fmt_signed_pct(net_change / opening) if opening > 0 else "0%"
    eq = f"{fmt_int(opening)} + {fmt_int(total_inflows)} {MINUS} {fmt_int(total_outflows)}"
    if transfers_net != 0:
        eq += f" {fmt_signed(transfers_net)}"
    eq += f" = {fmt_int(closing)}"
    svg.text(ml, H - 10, f"Cases ({SYN} · {eq}; {fmt_signed(net_change)}, {pct_str})", size=11, fill=TEXTMUTE)
    svg.save(out)

    print(
        f"{len(rows)} branches: {eq} open cases ({fmt_signed(net_change)}, {pct_str}; "
        f"peak running balance {fmt_int(peak)}; inflows +{fmt_int(new_cases)} new, +{fmt_int(reopened)} reopened; "
        f"outflows {MINUS}{fmt_int(completed)} completed, {MINUS}{fmt_int(withdrawn)} withdrawn; net transfers {fmt_signed(transfers_net)})."
    )


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    draw(read_backlog(sys.argv[1]), sys.argv[2])


if __name__ == "__main__":
    main()
`,u6="# Waterfall chart in Excel (native chart, Excel 2016+)\n\nExcel 2016 and later include a built-in Waterfall chart, but it floats every bar by default until you mark the opening and closing balances as totals.\n\n1. Paste `backlog-flows.csv` into rows 1 to 5 (columns A to H: `branch`, `opening_backlog`, `new_cases`, `reopened`, `completed`, `withdrawn`, `transfers_net`, `closing_backlog`). Leave no blank cells; verify each row reconciles with a check column `=B2+C2+D2-E2-F2+G2-H2` (every row must return `0`).\n2. Build a two-column bridge table below the raw data (say A8:B14) that sums across the branches you want to show, with outflows entered as negative numbers:\n   - `Opening backlog` | `=SUM(B2:B5)` (`700`)\n   - `New cases` | `=SUM(C2:C5)` (`1440`)\n   - `Reopened` | `=SUM(D2:D5)` (`90`)\n   - `Completed` | `=-SUM(E2:E5)` (`-1102`)\n   - `Withdrawn` | `=-SUM(F2:F5)` (`-218`)\n   - `Closing backlog` | `=SUM(H2:H5)` (`910`) — if you filter to a branch subset where `SUM(G2:G5)` is not zero, insert a `Net transfers` row `=SUM(G2:G5)` right before `Closing backlog`.\n3. Select the bridge table (`A8:B14`) and choose **Insert > Waterfall, Funnel, Stock, Surface, or Radar Chart > Waterfall**.\n4. **Set the closing bar (and opening bar) as totals — do not skip this step.** Click the `Closing backlog` bar once to select the series, then click it a second time so only that bar is selected. Right-click it and choose **Set as Total** (or open **Format Data Point > Series Options** and check **Set as total**). Repeat for `Opening backlog`. Without **Set as Total** on `Closing backlog`, Excel floats `910` on top of the running balance and falsely displays `1,820`.\n5. Format the colors to separate stocks from flows: under **Format Data Series**, set **Total** (stocks) to dark charcoal (`#111111`), **Increase** (inflows) to teal (`#00836f`), and **Decrease** (outflows) to rust (`#b5441f`). Keep **Show connector lines** checked.\n6. Format the vertical axis: lock **Minimum** to `0`, add a clear axis title (`Cases`), and keep data labels visible above each bar.\n7. Add a descriptive title stating the reconciliation (`Quarterly backlog bridge: 700 + 1,530 − 1,320 = 910 open cases`), a note stating `Synthetic data`, and alt text (right-click chart > **Edit Alt Text**).\n\n## What Excel cannot do natively\n\n- It does not automatically detect which rows are stocks versus flows; you must manually mark `Opening backlog` and `Closing backlog` with **Set as Total** every time you build a new bridge.\n- It cannot switch between vertical columns and horizontal bars automatically on narrow screens.\n- It does not validate the stock-flow identity on its own; keep the check column from step 1 so a broken reconciliation is caught before charting.\n",d6=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Stacked bar chart: quarterly outflows by branch (completed + withdrawn)</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.9rem; width: 100%; }
  caption { text-align: left; font-size: 0.9rem; color: #444; padding-bottom: 0.35rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.55rem; text-align: right; font-variant-numeric: tabular-nums; }
  th:first-child, td:first-child { text-align: left; }
  tfoot td { font-weight: 600; background: #f7f7f7; }
</style>
</head>
<body>
<h1>Stacked bar chart: quarterly outflows by branch</h1>
<p>Synthetic branch backlog fixture: each horizontal bar stacks mutually exclusive same-period outflows (completed plus withdrawn) from zero, sorted descending. Never stack opening and closing backlog stocks. Replace the contents of the <code>&lt;script type="text/csv" id="data"&gt;</code> block to use other data.</p>
<svg id="chart"></svg>
<table id="summary"></table>

<script type="text/csv" id="data">
branch,opening_backlog,new_cases,reopened,completed,withdrawn,transfers_net,closing_backlog
Alder,90,100,5,95,15,25,110
Birch,60,40,3,32,11,-10,50
Cedar,460,1200,72,900,172,-40,620
Dune,90,100,10,75,20,25,130
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const FONT = "'Schibsted Grotesk', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const INK = "#111111", TEXTMUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd", LOSS = "#b5441f";
const SYN = "Synthetic branch backlog fixture (backlog-flows.csv)";

const fmtInt = (n) => Math.round(n).toLocaleString("en-US");
const fmtPct = (x) => {
  const p = x * 100;
  return Math.abs(p - Math.round(p)) < 1e-9 ? \`\${Math.round(p)}%\` : \`\${p.toFixed(1)}%\`;
};

function parseBacklog(csvText) {
  const parseIntStrict = (raw, col, branch, allowNeg) => {
    const s = String(raw ?? "").trim();
    if (s === "") throw new Error(\`Missing value in \${col} for \${branch}\`);
    const n = Number(s);
    if (!Number.isInteger(n) || (!allowNeg && n < 0)) throw new Error(\`Invalid integer "\${s}" in \${col} for \${branch}\`);
    return n;
  };
  return d3.csvParse(csvText.trim()).map((r) => {
    const branch = r.branch.trim();
    const rec = {
      branch,
      opening: parseIntStrict(r.opening_backlog, "opening_backlog", branch, false),
      newCases: parseIntStrict(r.new_cases, "new_cases", branch, false),
      reopened: parseIntStrict(r.reopened, "reopened", branch, false),
      completed: parseIntStrict(r.completed, "completed", branch, false),
      withdrawn: parseIntStrict(r.withdrawn, "withdrawn", branch, false),
      transfersNet: parseIntStrict(r.transfers_net, "transfers_net", branch, true),
      closing: parseIntStrict(r.closing_backlog, "closing_backlog", branch, false),
    };
    const check = rec.opening + rec.newCases + rec.reopened - rec.completed - rec.withdrawn + rec.transfersNet;
    if (check !== rec.closing) {
      throw new Error(\`Stock-flow mismatch for \${branch}: expected closing \${check}, got \${rec.closing}\`);
    }
    return rec;
  });
}

function drawStackedBar(csvText) {
  const raw = parseBacklog(csvText);
  const rows = raw
    .map((r) => ({
      branch: r.branch,
      completed: r.completed,
      withdrawn: r.withdrawn,
      total: r.completed + r.withdrawn,
    }))
    .sort((a, b) => (b.total !== a.total ? b.total - a.total : a.branch.localeCompare(b.branch)));

  const totalCompleted = d3.sum(rows, (r) => r.completed);
  const totalWithdrawn = d3.sum(rows, (r) => r.withdrawn);
  const totalAll = d3.sum(rows, (r) => r.total);

  const W = 760, top = 36, rowH = 42, labelW = 68, totalW = 66;
  const xLeft = labelW + 6, xRight = W - totalW - 6;
  const yBottom = top + rows.length * rowH + 6;
  const H = yBottom + 48;

  const maxTotal = Math.max(1, d3.max(rows, (r) => r.total));
  const x = d3.scaleLinear().domain([0, maxTotal * 1.06]).range([xLeft, xRight]).nice(5);

  const svg = d3.select("#chart").attr("width", W).attr("height", H).attr("viewBox", \`0 0 \${W} \${H}\`)
    .attr("role", "img").attr("aria-labelledby", "svg-title svg-desc").attr("font-family", FONT);
  svg.selectAll("*").remove();
  svg.append("title").attr("id", "svg-title").text("Horizontal stacked bar chart of quarterly outflows by branch (completed + withdrawn)");
  svg.append("desc").attr("id", "svg-desc").text(
    \`\${SYN}. Bars start at zero and stack mutually exclusive quarterly outflows summing to \${fmtInt(totalAll)} closed cases: \${rows.map((r) => \`\${r.branch} \${fmtInt(r.total)}\`).join(", ")}.\`,
  );
  svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#ffffff");

  // Legend
  const legendItems = [
    { label: "Completed (flow out)", fill: INK },
    { label: "Withdrawn (flow out)", fill: LOSS },
  ];
  let lx = xLeft;
  for (const it of legendItems) {
    svg.append("rect").attr("x", lx).attr("y", 6).attr("width", 10).attr("height", 10).attr("rx", 1.5).attr("fill", it.fill);
    svg.append("text").attr("x", lx + 14).attr("y", 15).attr("font-size", 11.5).attr("fill", TEXTMUTE).text(it.label);
    lx += 14 + it.label.length * 6.4 + 16;
  }

  // Vertical gridlines and X-axis
  for (const t of x.ticks(5)) {
    svg.append("line").attr("x1", x(t)).attr("x2", x(t)).attr("y1", top).attr("y2", yBottom).attr("stroke", GRID);
    svg.append("text").attr("x", x(t)).attr("y", yBottom + 18).attr("text-anchor", "middle")
      .attr("font-family", MONO).attr("font-size", 11).attr("fill", TEXTMUTE).text(fmtInt(t));
  }
  svg.append("line").attr("x1", xLeft).attr("x2", xRight).attr("y1", yBottom).attr("y2", yBottom).attr("stroke", AXIS);

  // Stacked bars
  rows.forEach((r, i) => {
    const cy = top + i * rowH + rowH / 2;
    svg.append("text").attr("x", 0).attr("y", cy).attr("dy", "0.35em")
      .attr("font-size", 13).attr("font-weight", 600).attr("fill", INK).text(r.branch);

    const segs = [
      { value: r.completed, start: 0, end: r.completed, color: INK },
      { value: r.withdrawn, start: r.completed, end: r.total, color: LOSS },
    ];
    for (const s of segs) {
      const sx0 = x(s.start);
      const sw = Math.max(0, x(s.end) - sx0 - 1);
      svg.append("rect").attr("x", sx0).attr("y", cy - 10).attr("width", sw).attr("height", 20).attr("rx", 1.5).attr("fill", s.color);
      if (x(s.end) - sx0 >= 44) {
        svg.append("text").attr("x", (sx0 + x(s.end)) / 2).attr("y", cy).attr("dy", "0.35em")
          .attr("text-anchor", "middle").attr("font-family", MONO).attr("font-size", 10.5).attr("font-weight", 600)
          .attr("fill", "#ffffff").text(fmtInt(s.value));
      }
    }

    svg.append("text").attr("x", W - 2).attr("y", cy).attr("dy", "0.35em").attr("text-anchor", "end")
      .attr("font-family", MONO).attr("font-size", 12.5).attr("font-weight", 600).attr("fill", INK).text(fmtInt(r.total));
  });

  svg.append("text").attr("x", xLeft).attr("y", H - 8).attr("font-size", 11).attr("fill", TEXTMUTE)
    .text(\`Cases closed during quarter (\${SYN} · sum = \${fmtInt(totalAll)} · same-period outflows only)\`);

  // Summary table
  const table = d3.select("#summary");
  table.selectAll("*").remove();
  table.append("caption").text(
    \`\${SYN}. Quarterly outflows by branch (completed + withdrawn). Opening and closing stocks are excluded from stacking so every bar length equals a real flow total.\`,
  );
  const cols = ["Branch", "Completed", "Withdrawn", "Total outflows", "Share of outflows", "Withdrawn share"];
  table.append("thead").append("tr").selectAll("th").data(cols).join("th").attr("scope", "col").text((d) => d);
  table.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td")
    .data((r) => [r.branch, fmtInt(r.completed), fmtInt(r.withdrawn), fmtInt(r.total), fmtPct(r.total / totalAll), fmtPct(r.withdrawn / r.total)])
    .join("td").text((d) => d);
  table.append("tfoot").append("tr").selectAll("td")
    .data([\`Total (\${rows.length})\`, fmtInt(totalCompleted), fmtInt(totalWithdrawn), fmtInt(totalAll), "100%", fmtPct(totalWithdrawn / totalAll)])
    .join("td").text((d) => d);
}

drawStackedBar(document.getElementById("data").textContent);
<\/script>
</body>
</html>
`,f6=`#!/usr/bin/env python3
"""Horizontal stacked bar chart of quarterly outflows (completed + withdrawn) by branch, starting at zero and sorted descending. Standard library only.

Usage: python3 stacked-bar.py <input.csv> <output.svg>
Input columns: branch, opening_backlog, new_cases, reopened, completed, withdrawn, transfers_net, closing_backlog.
Writes a standalone SVG with <title> and <desc>, and prints a one-line finding.
"""
import csv
import math
import sys
from decimal import Decimal, ROUND_HALF_UP
from xml.sax.saxutils import escape

FONT = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"
INK, TEXTMUTE, GRID, AXIS, LOSS = "#111111", "#595959", "#e6e6e6", "#bdbdbd", "#b5441f"
SYN = "Synthetic branch backlog fixture (backlog-flows.csv)"


def fmt_int(n):
    return f"{round(n):,}"


def fmt_pct(x):
    p = x * 100
    if abs(p - round(p)) < 1e-9:
        return f"{round(p)}%"
    s = str(Decimal(repr(round(p, 9))).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP))
    return f"{s}%"


def nice_upper(max_val, target_ticks=5):
    raw_step = max_val / max(1, target_ticks)
    mag = 10 ** math.floor(math.log10(max(raw_step, 1e-9)))
    norm = raw_step / mag
    step = (1 if norm <= 1 else 2 if norm <= 2 else 5 if norm <= 5 else 10) * mag
    top = math.ceil(max_val / step) * step
    ticks = []
    v = 0
    while v <= top + 1e-9:
        ticks.append(round(v))
        v += step
    return top, ticks


class Svg:
    """Tiny SVG writer using presentation attributes so the file stands alone."""

    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc, self.parts = w, h, title, desc, []

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1):
        self.parts.append(
            f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{stroke}" stroke-width="{sw}"/>'
        )

    def rect(self, x, y, w, h, fill=INK, rx=0):
        r = f' rx="{rx}"' if rx else ""
        self.parts.append(f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}"{r} fill="{fill}"/>')

    def text(self, x, y, s, size=12, anchor="start", fill=INK, weight=400, mono=False, dy=None):
        dy_attr = f' dy="{dy}"' if dy else ""
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}"{dy_attr} font-family="{MONO if mono else FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{escape(str(s))}</text>'
        )

    def save(self, path):
        head = (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" '
            f'role="img" aria-labelledby="svg-title svg-desc" font-family="{FONT}">'
            f'<title id="svg-title">{escape(self.title)}</title><desc id="svg-desc">{escape(self.desc)}</desc>'
            f'<rect width="{self.w}" height="{self.h}" fill="#ffffff"/>'
        )
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + "\\n" + "\\n".join(self.parts) + "\\n</svg>\\n")


def parse_int_cell(raw, col, branch, allow_neg=False):
    s = (raw or "").strip()
    if s == "":
        raise ValueError(f"Missing value in {col} for {branch}")
    n = int(s)
    if not allow_neg and n < 0:
        raise ValueError(f"Negative value {n} in {col} for {branch}")
    return n


def read_backlog(path):
    rows = []
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            branch = r["branch"].strip()
            rec = {
                "branch": branch,
                "opening": parse_int_cell(r["opening_backlog"], "opening_backlog", branch),
                "new_cases": parse_int_cell(r["new_cases"], "new_cases", branch),
                "reopened": parse_int_cell(r["reopened"], "reopened", branch),
                "completed": parse_int_cell(r["completed"], "completed", branch),
                "withdrawn": parse_int_cell(r["withdrawn"], "withdrawn", branch),
                "transfers_net": parse_int_cell(r["transfers_net"], "transfers_net", branch, allow_neg=True),
                "closing": parse_int_cell(r["closing_backlog"], "closing_backlog", branch),
            }
            expected_close = (
                rec["opening"] + rec["new_cases"] + rec["reopened"]
                - rec["completed"] - rec["withdrawn"] + rec["transfers_net"]
            )
            if expected_close != rec["closing"]:
                raise ValueError(f"Stock-flow mismatch for {branch}: expected {expected_close}, got {rec['closing']}")
            rec["total_outflows"] = rec["completed"] + rec["withdrawn"]
            rows.append(rec)
    if not rows:
        raise ValueError("Input CSV has no data rows")
    return rows


def draw(rows, out):
    ordered = sorted(rows, key=lambda r: (-r["total_outflows"], r["branch"]))
    total_completed = sum(r["completed"] for r in ordered)
    total_withdrawn = sum(r["withdrawn"] for r in ordered)
    total_all = sum(r["total_outflows"] for r in ordered)

    W, top, row_h, label_w, total_w = 760, 36, 42, 68, 66
    x_left = label_w + 6
    x_right = W - total_w - 6
    y_bottom = top + len(ordered) * row_h + 6
    H = y_bottom + 48

    max_total = max(1, max(r["total_outflows"] for r in ordered))
    x_max, ticks = nice_upper(max_total * 1.06, 5)
    sx = lambda v: x_left + (v / x_max) * (x_right - x_left)

    desc_parts = ", ".join(f"{r['branch']} {fmt_int(r['total_outflows'])}" for r in ordered)
    svg = Svg(
        W, H,
        "Horizontal stacked bar chart of quarterly outflows by branch (completed + withdrawn)",
        f"{SYN}. Bars start at zero and stack same-direction quarterly outflows summing to {fmt_int(total_all)} closed cases: {desc_parts}.",
    )

    # Legend
    lx = x_left
    for label, fill in [("Completed (flow out)", INK), ("Withdrawn (flow out)", LOSS)]:
        svg.rect(lx, 6, 10, 10, fill=fill, rx=1.5)
        svg.text(lx + 14, 15, label, size=11.5, fill=TEXTMUTE)
        lx += 14 + len(label) * 6.4 + 16

    # Gridlines & X-axis
    for t in ticks:
        svg.line(sx(t), top, sx(t), y_bottom, GRID)
        svg.text(sx(t), y_bottom + 18, fmt_int(t), size=11, anchor="middle", fill=TEXTMUTE, mono=True)
    svg.line(x_left, y_bottom, x_right, y_bottom, AXIS)

    # Stacked horizontal bars
    for i, r in enumerate(ordered):
        cy = top + i * row_h + row_h / 2
        svg.text(0, cy, r["branch"], size=13, fill=INK, weight=600, dy="0.35em")
        for start, end, val, fill in [
            (0, r["completed"], r["completed"], INK),
            (r["completed"], r["total_outflows"], r["withdrawn"], LOSS),
        ]:
            x0, x1 = sx(start), sx(end)
            svg.rect(x0, cy - 10, max(0.0, x1 - x0 - 1), 20, fill=fill, rx=1.5)
            if x1 - x0 >= 44:
                svg.text((x0 + x1) / 2, cy, fmt_int(val), size=10.5, anchor="middle", fill="#ffffff", weight=600, mono=True, dy="0.35em")
        svg.text(W - 2, cy, fmt_int(r["total_outflows"]), size=12.5, anchor="end", fill=INK, weight=600, mono=True, dy="0.35em")

    svg.text(x_left, H - 8, f"Cases closed during quarter ({SYN} · sum = {fmt_int(total_all)} · same-period outflows only)", size=11, fill=TEXTMUTE)
    svg.save(out)

    parts = ", ".join(
        f"{r['branch']} {fmt_int(r['total_outflows'])} ({fmt_pct(r['total_outflows'] / total_all)}, {fmt_pct(r['withdrawn'] / r['total_outflows'])} withdrawn)"
        for r in ordered
    )
    print(f"{len(ordered)} branches: {fmt_int(total_all)} closed cases ({fmt_int(total_completed)} completed, {fmt_int(total_withdrawn)} withdrawn); {parts}.")


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    draw(read_backlog(sys.argv[1]), sys.argv[2])


if __name__ == "__main__":
    main()
`,p6="# Stacked bar chart in Excel (native chart, Excel 2016+)\n\nExcel's native 2-D Stacked Bar chart works cleanly for same-period flows (`completed` + `withdrawn`), as long as you never stack two stock snapshots (`opening_backlog` and `closing_backlog`).\n\n1. Paste `backlog-flows.csv` into rows 1 to 5 (columns A to H: `branch`, `opening_backlog`, `new_cases`, `reopened`, `completed`, `withdrawn`, `transfers_net`, `closing_backlog`).\n2. Add a helper column I `total_outflows` with `=E2+F2` (`completed + withdrawn`) and copy it down to row 5. Sort rows 2 to 5 descending by `total_outflows`, then ascending by `branch` for ties (order: Cedar `1,072`, Alder `110`, Dune `95`, Birch `43`).\n3. Select only `branch` (A1:A5) and the two same-direction outflow columns `completed` and `withdrawn` (E1:F5 — hold Ctrl or Cmd to select non-adjacent columns). Choose **Insert > Insert Column or Bar Chart > 2-D Stacked Bar**.\n4. Reverse the vertical category axis so the largest branch (Cedar) sits at the top: right-click the vertical axis > **Format Axis** > check **Categories in reverse order**, and set **Horizontal axis crosses** to **At maximum category** so the numbers stay along the bottom.\n5. Lock the horizontal axis **Minimum** to `0` and add an axis title (`Cases closed during quarter`). Place `Completed` first (left, against zero) in dark charcoal (`#111111`) and `Withdrawn` second in rust (`#b5441f`).\n6. Add bar totals on the right without distorting the stack: add `total_outflows` (I1:I5) as a third series, set its Fill to **No fill** and Border to **No line**, add Data Labels set to **Inside Base**, and delete that helper series from the legend.\n7. Add a descriptive title (`Quarterly outflows by branch: 1,320 closed cases (1,102 completed, 218 withdrawn)`), a `Synthetic data` note, and alt text (right-click chart > **Edit Alt Text**).\n\n## Comparing opening and closing stocks instead\n\nNever select `opening_backlog` and `closing_backlog` in a Stacked Bar chart — stacking them invents phantom totals (Cedar `1,080`, network `1,610`) and hides Birch's drop from `60` to `50`. To compare two stock snapshots, select `branch`, `opening_backlog`, and `closing_backlog` and insert a **2-D Clustered Bar** chart so both stocks start from zero side by side.\n\n## What Excel cannot do natively\n\n- It does not provide a built-in toggle to switch the same chart between outflows (`completed + withdrawn`) and inflows (`new_cases + reopened`); build a second chart or drive the series from a helper table with `IF` formulas.\n- It does not display the total at the end of a stacked bar without the invisible total-series workaround in step 6.\n",m6=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Treemap: closing backlog stock by branch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 820px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; font-size: 0.9rem; width: 100%; }
  caption { text-align: left; font-size: 0.9rem; color: #444; padding-bottom: 0.35rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.55rem; text-align: right; font-variant-numeric: tabular-nums; }
  th:first-child, td:first-child { text-align: left; }
  tfoot td { font-weight: 600; background: #f7f7f7; }
</style>
</head>
<body>
<h1>Treemap: closing backlog stock by branch</h1>
<p>Synthetic branch backlog fixture: the outer rectangle holds one coherent measure only — end-of-quarter closing backlog (910 open cases) — so every tile area is a true share of a real whole. Never combine stocks and flows inside one treemap. Replace the contents of the <code>&lt;script type="text/csv" id="data"&gt;</code> block to use other data.</p>
<svg id="chart"></svg>
<table id="summary"></table>

<script type="text/csv" id="data">
branch,opening_backlog,new_cases,reopened,completed,withdrawn,transfers_net,closing_backlog
Alder,90,100,5,95,15,25,110
Birch,60,40,3,32,11,-10,50
Cedar,460,1200,72,900,172,-40,620
Dune,90,100,10,75,20,25,130
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const FONT = "'Schibsted Grotesk', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const INK = "#111111", TEXTMUTE = "#595959", GRID = "#e6e6e6";
const MINUS = "\\u2212";
const SYN = "Synthetic branch backlog fixture (backlog-flows.csv)";

const fmtInt = (n) => Math.round(n).toLocaleString("en-US");
const fmtSigned = (n) => (n > 0 ? \`+\${fmtInt(n)}\` : n < 0 ? \`\${MINUS}\${fmtInt(Math.abs(n))}\` : "0");
const fmtPct = (x) => {
  const p = x * 100;
  return Math.abs(p - Math.round(p)) < 1e-9 ? \`\${Math.round(p)}%\` : \`\${p.toFixed(1)}%\`;
};

function parseBacklog(csvText) {
  const parseIntStrict = (raw, col, branch, allowNeg) => {
    const s = String(raw ?? "").trim();
    if (s === "") throw new Error(\`Missing value in \${col} for \${branch}\`);
    const n = Number(s);
    if (!Number.isInteger(n) || (!allowNeg && n < 0)) throw new Error(\`Invalid integer "\${s}" in \${col} for \${branch}\`);
    return n;
  };
  return d3.csvParse(csvText.trim()).map((r) => {
    const branch = r.branch.trim();
    const rec = {
      branch,
      opening: parseIntStrict(r.opening_backlog, "opening_backlog", branch, false),
      newCases: parseIntStrict(r.new_cases, "new_cases", branch, false),
      reopened: parseIntStrict(r.reopened, "reopened", branch, false),
      completed: parseIntStrict(r.completed, "completed", branch, false),
      withdrawn: parseIntStrict(r.withdrawn, "withdrawn", branch, false),
      transfersNet: parseIntStrict(r.transfers_net, "transfers_net", branch, true),
      closing: parseIntStrict(r.closing_backlog, "closing_backlog", branch, false),
    };
    const check = rec.opening + rec.newCases + rec.reopened - rec.completed - rec.withdrawn + rec.transfersNet;
    if (check !== rec.closing) {
      throw new Error(\`Stock-flow mismatch for \${branch}: expected closing \${check}, got \${rec.closing}\`);
    }
    return rec;
  });
}

function drawTreemap(csvText) {
  const raw = parseBacklog(csvText);
  const rows = [...raw].sort((a, b) => (b.closing !== a.closing ? b.closing - a.closing : a.branch.localeCompare(b.branch)));
  const totalClosing = d3.sum(rows, (r) => r.closing);
  const totalOpening = d3.sum(rows, (r) => r.opening);

  const W = 760, top = 30, mapH = 290, footH = 26;
  const H = top + mapH + footH;

  const root = d3.hierarchy({
    name: "Closing backlog",
    children: rows.map((r) => ({ name: r.branch, value: r.closing, share: r.closing / totalClosing })),
  }).sum((d) => d.value || 0).sort((a, b) => (b.value - a.value) || a.data.name.localeCompare(b.data.name));

  d3.treemap().tile(d3.treemapSquarify).size([W, mapH]).paddingOuter(2).paddingInner(3).round(true)(root);

  const svg = d3.select("#chart").attr("width", W).attr("height", H).attr("viewBox", \`0 0 \${W} \${H}\`)
    .attr("role", "img").attr("aria-labelledby", "svg-title svg-desc").attr("font-family", FONT);
  svg.selectAll("*").remove();
  svg.append("title").attr("id", "svg-title").text("Treemap of closing backlog stock by branch");
  svg.append("desc").attr("id", "svg-desc").text(
    \`\${SYN}. Total area represents \${fmtInt(totalClosing)} open cases at quarter end (one stock snapshot): \${rows.map((r) => \`\${r.branch} \${fmtInt(r.closing)} (\${fmtPct(r.closing / totalClosing)})\`).join(", ")}.\`,
  );
  svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#ffffff");

  // Header naming the exact whole
  svg.append("text").attr("x", 0).attr("y", 16).attr("font-size", 13.5).attr("font-weight", 600).attr("fill", INK)
    .text(\`Closing backlog: \${fmtInt(totalClosing)} open cases (end-of-quarter stock)\`);

  const mapG = svg.append("g").attr("transform", \`translate(0,\${top})\`);
  const smallNotes = [];

  root.leaves().forEach((leaf, idx) => {
    const tw = Math.max(0, leaf.x1 - leaf.x0);
    const th = Math.max(0, leaf.y1 - leaf.y0);
    const fill = idx === 0 ? INK : idx === 1 ? GRID : "#ffffff";
    const textFill = idx === 0 ? "#ffffff" : INK;

    mapG.append("rect").attr("x", leaf.x0).attr("y", leaf.y0).attr("width", tw).attr("height", th)
      .attr("fill", fill).attr("stroke", INK).attr("stroke-width", 1);

    const valLine = \`\${fmtInt(leaf.value)} (\${fmtPct(leaf.data.share)})\`;
    if (tw >= 88 && th >= 44) {
      mapG.append("text").attr("x", leaf.x0 + 7).attr("y", leaf.y0 + 18).attr("font-size", 12).attr("font-weight", 600).attr("fill", textFill).text(leaf.data.name);
      mapG.append("text").attr("x", leaf.x0 + 7).attr("y", leaf.y0 + 35).attr("font-family", MONO).attr("font-size", 11).attr("fill", textFill).text(valLine);
    } else if (tw >= 52 && th >= 32) {
      mapG.append("text").attr("x", leaf.x0 + 5).attr("y", leaf.y0 + 14).attr("font-size", 10).attr("font-weight", 600).attr("fill", textFill).text(leaf.data.name);
      mapG.append("text").attr("x", leaf.x0 + 5).attr("y", leaf.y0 + 27).attr("font-family", MONO).attr("font-size", 10).attr("fill", textFill).text(fmtInt(leaf.value));
    } else if (tw >= 32 && th >= 18) {
      mapG.append("text").attr("x", leaf.x0 + 4).attr("y", leaf.y0 + 13).attr("font-family", MONO).attr("font-size", 9.5).attr("fill", textFill).text(fmtInt(leaf.value));
      smallNotes.push(\`\${leaf.data.name} \${valLine}\`);
    } else {
      smallNotes.push(\`\${leaf.data.name} \${valLine}\`);
    }
  });

  const footText = smallNotes.length > 0
    ? \`Small tiles: \${smallNotes.join("; ")}.\`
    : \`\${SYN} · total area = \${fmtInt(totalClosing)} open cases (one stock measure only; never mix stocks and flows).\`;
  svg.append("text").attr("x", 0).attr("y", top + mapH + 18).attr("font-size", 10.5).attr("fill", TEXTMUTE).text(footText);

  // Summary table
  const table = d3.select("#summary");
  table.selectAll("*").remove();
  table.append("caption").text(
    \`\${SYN}. Closing backlog by branch (\${fmtInt(totalClosing)} open cases). One point-in-time stock snapshot so shares sum to 100%.\`,
  );
  const cols = ["Branch", "Closing backlog (stock)", "Share of closing backlog", "Opening backlog (stock)", "Net change"];
  table.append("thead").append("tr").selectAll("th").data(cols).join("th").attr("scope", "col").text((d) => d);
  table.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td")
    .data((r) => [r.branch, fmtInt(r.closing), fmtPct(r.closing / totalClosing), fmtInt(r.opening), fmtSigned(r.closing - r.opening)])
    .join("td").text((d) => d);
  table.append("tfoot").append("tr").selectAll("td")
    .data([\`Total (\${rows.length})\`, fmtInt(totalClosing), "100%", fmtInt(totalOpening), fmtSigned(totalClosing - totalOpening)])
    .join("td").text((d) => d);
}

drawTreemap(document.getElementById("data").textContent);
<\/script>
</body>
</html>
`,h6=`#!/usr/bin/env python3
"""Squarified treemap of closing backlog stock by branch (one coherent stock measure only, never mixing stocks and flows). Standard library only.

Usage: python3 treemap.py <input.csv> <output.svg>
Input columns: branch, opening_backlog, new_cases, reopened, completed, withdrawn, transfers_net, closing_backlog.
Writes a standalone SVG with <title> and <desc>, and prints a one-line finding.
"""
import csv
import sys
from decimal import Decimal, ROUND_HALF_UP
from xml.sax.saxutils import escape

FONT = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"
INK, TEXTMUTE, GRID = "#111111", "#595959", "#e6e6e6"
SYN = "Synthetic branch backlog fixture (backlog-flows.csv)"


def fmt_int(n):
    return f"{round(n):,}"


def fmt_pct(x):
    p = x * 100
    if abs(p - round(p)) < 1e-9:
        return f"{round(p)}%"
    s = str(Decimal(repr(round(p, 9))).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP))
    return f"{s}%"


class Svg:
    """Tiny SVG writer using presentation attributes so the file stands alone."""

    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc, self.parts = w, h, title, desc, []

    def rect(self, x, y, w, h, fill=INK, stroke="none", sw=1):
        self.parts.append(
            f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
        )

    def text(self, x, y, s, size=12, anchor="start", fill=INK, weight=400, mono=False):
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}" font-family="{MONO if mono else FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}">{escape(str(s))}</text>'
        )

    def save(self, path):
        head = (
            f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" '
            f'role="img" aria-labelledby="svg-title svg-desc" font-family="{FONT}">'
            f'<title id="svg-title">{escape(self.title)}</title><desc id="svg-desc">{escape(self.desc)}</desc>'
            f'<rect width="{self.w}" height="{self.h}" fill="#ffffff"/>'
        )
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + "\\n" + "\\n".join(self.parts) + "\\n</svg>\\n")


def parse_int_cell(raw, col, branch, allow_neg=False):
    s = (raw or "").strip()
    if s == "":
        raise ValueError(f"Missing value in {col} for {branch}")
    n = int(s)
    if not allow_neg and n < 0:
        raise ValueError(f"Negative value {n} in {col} for {branch}")
    return n


def read_backlog(path):
    rows = []
    with open(path, newline="", encoding="utf-8") as f:
        for r in csv.DictReader(f):
            branch = r["branch"].strip()
            rec = {
                "branch": branch,
                "opening": parse_int_cell(r["opening_backlog"], "opening_backlog", branch),
                "new_cases": parse_int_cell(r["new_cases"], "new_cases", branch),
                "reopened": parse_int_cell(r["reopened"], "reopened", branch),
                "completed": parse_int_cell(r["completed"], "completed", branch),
                "withdrawn": parse_int_cell(r["withdrawn"], "withdrawn", branch),
                "transfers_net": parse_int_cell(r["transfers_net"], "transfers_net", branch, allow_neg=True),
                "closing": parse_int_cell(r["closing_backlog"], "closing_backlog", branch),
            }
            expected_close = (
                rec["opening"] + rec["new_cases"] + rec["reopened"]
                - rec["completed"] - rec["withdrawn"] + rec["transfers_net"]
            )
            if expected_close != rec["closing"]:
                raise ValueError(f"Stock-flow mismatch for {branch}: expected {expected_close}, got {rec['closing']}")
            rows.append(rec)
    if not rows:
        raise ValueError("Input CSV has no data rows")
    return rows


def squarify(items, x, y, w, h):
    """Squarified treemap layout (Bruls, Huizing, van Wijk). Items must be positive and sorted descending."""
    total = sum(it["value"] for it in items)
    if total <= 0 or w <= 0 or h <= 0:
        return []
    scale = (w * h) / total
    remaining = [{"item": it, "area": it["value"] * scale} for it in items]
    rects = []

    def worst(row, side):
        s = sum(r["area"] for r in row)
        if s <= 0 or side <= 0:
            return float("inf")
        side2 = side * side
        return max(max((side2 * r["area"]) / (s * s), (s * s) / (side2 * r["area"])) for r in row)

    def place(row, rx, ry, rw, rh):
        s = sum(r["area"] for r in row)
        if rw >= rh:
            col_w = s / rh if rh > 0 else 0
            cy = ry
            for r in row:
                bh = r["area"] / col_w if col_w > 0 else 0
                rects.append((r["item"], rx, cy, col_w, bh))
                cy += bh
            return rx + col_w, ry, rw - col_w, rh
        row_h = s / rw if rw > 0 else 0
        cx = rx
        for r in row:
            bw = r["area"] / row_h if row_h > 0 else 0
            rects.append((r["item"], cx, ry, bw, row_h))
            cx += bw
        return rx, ry + row_h, rw, rh - row_h

    rx, ry, rw, rh = x, y, w, h
    while remaining:
        side = min(rw, rh)
        row = [remaining.pop(0)]
        while remaining:
            cand = row + [remaining[0]]
            if worst(cand, side) <= worst(row, side):
                row = cand
                remaining.pop(0)
            else:
                break
        rx, ry, rw, rh = place(row, rx, ry, rw, rh)
    return rects


def draw(rows, out):
    ordered = sorted(rows, key=lambda r: (-r["closing"], r["branch"]))
    total = sum(r["closing"] for r in ordered)
    items = [{"name": r["branch"], "value": r["closing"], "share": r["closing"] / total} for r in ordered]

    W, top, map_h, foot_h = 760, 30, 290, 26
    H = top + map_h + foot_h
    pad_outer, pad_inner = 2, 3
    half_gap = pad_inner / 2

    desc_parts = ", ".join(f"{it['name']} {fmt_int(it['value'])} ({fmt_pct(it['share'])})" for it in items)
    svg = Svg(
        W, H,
        "Treemap of closing backlog stock by branch",
        f"{SYN}. Total area represents {fmt_int(total)} open cases at quarter end (one stock snapshot): {desc_parts}.",
    )

    svg.text(0, 16, f"Closing backlog: {fmt_int(total)} open cases (end-of-quarter stock)", size=13.5, fill=INK, weight=600)

    tiles = squarify(items, pad_outer, top + pad_outer, W - 2 * pad_outer, map_h - 2 * pad_outer)
    small_notes = []
    for idx, (it, tx, ty, tw, th) in enumerate(tiles):
        x0 = round(tx + half_gap)
        y0 = round(ty + half_gap)
        x1 = round(tx + tw - half_gap)
        y1 = round(ty + th - half_gap)
        bw = max(0, x1 - x0)
        bh = max(0, y1 - y0)

        fill = INK if idx == 0 else (GRID if idx == 1 else "#ffffff")
        text_fill = "#ffffff" if idx == 0 else INK
        svg.rect(x0, y0, bw, bh, fill=fill, stroke=INK, sw=1)

        val_line = f"{fmt_int(it['value'])} ({fmt_pct(it['share'])})"
        if bw >= 88 and bh >= 44:
            svg.text(x0 + 7, y0 + 18, it["name"], size=12, fill=text_fill, weight=600)
            svg.text(x0 + 7, y0 + 35, val_line, size=11, fill=text_fill, mono=True)
        elif bw >= 52 and bh >= 32:
            svg.text(x0 + 5, y0 + 14, it["name"], size=10, fill=text_fill, weight=600)
            svg.text(x0 + 5, y0 + 27, fmt_int(it["value"]), size=10, fill=text_fill, mono=True)
        elif bw >= 32 and bh >= 18:
            svg.text(x0 + 4, y0 + 13, fmt_int(it["value"]), size=9.5, fill=text_fill, mono=True)
            small_notes.append(f"{it['name']} {val_line}")
        else:
            small_notes.append(f"{it['name']} {val_line}")

    foot = (
        f"Small tiles: {'; '.join(small_notes)}."
        if small_notes
        else f"{SYN} · total area = {fmt_int(total)} open cases (one stock measure only; never mix stocks and flows)."
    )
    svg.text(0, top + map_h + 18, foot, size=10.5, fill=TEXTMUTE)
    svg.save(out)

    print(f"{len(items)} branches: closing backlog {fmt_int(total)} open cases (one stock snapshot); {desc_parts}.")


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    draw(read_backlog(sys.argv[1]), sys.argv[2])


if __name__ == "__main__":
    main()
`,g6="# Treemap in Excel (native chart, Excel 2016+)\n\nExcel 2016 and later include a built-in Treemap chart under Hierarchy Charts. Because the outer rectangle represents 100% of one total, the treemap **must use one measure only** (`closing_backlog`, 910 open cases) — never combine stocks and flows inside the same table.\n\n1. Paste `backlog-flows.csv` into rows 1 to 5 (columns A to H: `branch`, `opening_backlog`, `new_cases`, `reopened`, `completed`, `withdrawn`, `transfers_net`, `closing_backlog`).\n2. Copy only two columns into a clean two-column range (or select them directly): `branch` (A1:A5) and `closing_backlog` (H1:H5). Do **not** include `opening_backlog`, `new_cases`, `reopened`, `completed`, `withdrawn`, or `transfers_net` in the treemap — mixing them invents a meaningless 4,460 total.\n3. Sort the two-column table descending by `closing_backlog`, breaking ties alphabetically (Cedar `620`, Dune `130`, Alder `110`, Birch `50`; sum `=SUM(H2:H5)` is `910`).\n4. Select the two columns (`branch` and `closing_backlog`) and choose **Insert > Insert Hierarchy Chart > Treemap**.\n5. Format data labels so readers can check counts without estimating rectangle areas: click the tiles, choose **Chart Elements (+) > Data Labels > More Options**, check **Category Name** and **Value**, and set **Separator** to **(New Line)**. (Optional: add a helper column with `=H2/$H$6` formatted as `0.0%` and include it via **Value From Cells** so tiles show Cedar `68.1%`, Dune `14.3%`, Alder `12.1%`, Birch `5.5%`.)\n6. Set a restrained neutral palette so color does not fight area: dark charcoal (`#111111`, white text) for the largest tile (Cedar), light gray (`#e6e6e6`, dark text) for Dune, and white with dark borders for Alder and Birch. Delete the redundant legend since every tile is directly labelled.\n7. Title the chart with the exact whole and quantity type (`Closing backlog by branch: 910 open cases (end-of-quarter stock)`), add a `Synthetic data` note, and add alt text (right-click chart > **Edit Alt Text**).\n\n## Showing quarterly outflows instead (separate treemap)\n\nIf you want a treemap of quarterly outflows (`1,320` closed cases) instead of closing backlog, build a **separate** treemap from a three-column table (`branch`, `outcome` = `Completed` or `Withdrawn`, `cases`) containing only those two outflow types. Never put closing stock and quarterly outflows into the same treemap.\n\n## What Excel cannot do natively\n\n- It does not print percentage shares in Treemap data labels without a helper column linked via **Value From Cells**.\n- It cannot automatically move overflowing labels from tiny tiles into a footnote below the chart; check small tiles visually and keep a summary table next to the graphic.\n- It cannot plot negative numbers (such as `transfers_net`), which is another reason to use a Waterfall chart whenever flows move in both directions.\n",_6=`#!/usr/bin/env python3
"""Fetch U.S. Daily Treasury Statement (2025-04-30, Tables I & II) CSVs from Fiscal Data
and write us_treasury_tga_april_2025.csv (stock-and-flow bridge in $ millions).
Standard library only. Run from anywhere: python3 -I fetch_and_clean.py"""
import csv
import hashlib
import os
import sys
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "raw")
OUT = os.path.join(HERE, "us_treasury_tga_april_2025.csv")

BASE = "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/dts/"
SOURCES = {
    "table1": (
        BASE + "operating_cash_balance?filter=record_date:eq:2025-04-30&format=csv",
        "dts_operating_cash_balance_2025-04-30.csv",
        "1ffac892515b716824909afc242ebd43a5d511da3f7e07f09c8c8696f8cfdbce",
    ),
    "table2": (
        BASE + "deposits_withdrawals_operating_cash?filter=record_date:eq:2025-04-30&page%5Bsize%5D=500&format=csv",
        "dts_deposits_withdrawals_2025-04-30.csv",
        "8533a9c122395ab67ab2e5f006f6f40cae4a3179341e4769c17b8d309fca928f",
    ),
}

HEADER = ["step_id", "label", "kind", "amount_millions"]


def fetch(key):
    url, filename, want = SOURCES[key]
    path = os.path.join(RAW, filename)
    if not os.path.exists(path):
        os.makedirs(RAW, exist_ok=True)
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (dataset-fetch)"})
        with urllib.request.urlopen(req, timeout=60) as r, open(path, "wb") as f:
            f.write(r.read())
    got = hashlib.sha256(open(path, "rb").read()).hexdigest()
    if got != want:
        sys.exit(
            f"SHA-256 mismatch for {path}\\n expected {want}\\n got      {got}\\nSource changed; refusing to continue."
        )
    return path


def load_table1(path):
    out = {}
    with open(path, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            out[r["account_type"]] = int(r["open_month_bal"])
    return out


def load_table2(path):
    deposits = []
    withdrawals = []
    with open(path, encoding="utf-8-sig", newline="") as f:
        for r in csv.DictReader(f):
            cat = r["transaction_catg"]
            if cat == "null":
                continue
            amt = int(r["transaction_mtd_amt"])
            if r["transaction_type"] == "Deposits":
                deposits.append((cat, amt))
            elif r["transaction_type"] == "Withdrawals":
                withdrawals.append((cat, amt))
    return deposits, withdrawals


def main():
    t1 = load_table1(fetch("table1"))
    deposits, withdrawals = load_table2(fetch("table2"))

    opening = t1["Treasury General Account (TGA) Opening Balance"]
    total_deposits = t1["Total TGA Deposits (Table II)"]
    total_withdrawals = t1["Total TGA Withdrawals (Table II) (-)"]
    closing = t1["Treasury General Account (TGA) Closing Balance"]

    debt_issues = sum(a for c, a in deposits if "Public Debt" in c)
    tax_deposits = sum(a for c, a in deposits if c.startswith("Taxes -"))
    # Residual keeps Table I reconciliation exact ($1M rounding across 79 rounded Table II lines)
    other_deposits = total_deposits - debt_issues - tax_deposits

    debt_redemptions = sum(a for c, a in withdrawals if "Public Debt" in c)
    benefits_health = sum(a for c, a in withdrawals if any(c.startswith(p) for p in ("SSA -", "HHS -", "VA -")))
    tax_refunds_and_other = total_withdrawals - debt_redemptions - benefits_health

    reconciled = (
        opening
        + debt_issues
        + tax_deposits
        + other_deposits
        - debt_redemptions
        - benefits_health
        - tax_refunds_and_other
    )
    if reconciled != closing:
        sys.exit(f"Reconciliation failed: computed {reconciled}, expected {closing}")

    rows = [
        ("opening", "Opening cash (Apr 1)", "stock", opening),
        ("debt_issues", "Public debt issues", "inflow", debt_issues),
        ("tax_deposits", "Tax deposits", "inflow", tax_deposits),
        ("other_deposits", "Other deposits", "inflow", other_deposits),
        ("debt_redemptions", "Public debt redemptions", "outflow", -debt_redemptions),
        ("benefits_health", "Social Security, HHS & VA", "outflow", -benefits_health),
        ("other_withdrawals", "Refunds & other outlays", "outflow", -tax_refunds_and_other),
        ("closing", "Closing cash (Apr 30)", "stock", closing),
    ]

    with open(OUT, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\\n")
        w.writerow(HEADER)
        for row in rows:
            w.writerow(row)
    print("wrote", OUT)


if __name__ == "__main__":
    main()
`,v6=`step_id,label,kind,amount_millions
opening,Opening cash (Apr 1),stock,405786
debt_issues,Public debt issues,inflow,2597762
tax_deposits,Tax deposits,inflow,903436
other_deposits,Other deposits,inflow,80196
debt_redemptions,Public debt redemptions,outflow,-2636495
benefits_health,"Social Security, HHS & VA",outflow,-322426
other_withdrawals,Refunds & other outlays,outflow,-350602
closing,Closing cash (Apr 30),stock,677657
`,y6=1e-9,b6=[`branch`,`opening_backlog`,`new_cases`,`reopened`,`completed`,`withdrawn`,`transfers_net`,`closing_backlog`];function x6(e,t,n,r){if(e===``)throw Error(`Row ${t}: missing value in ${n}`);let i=Number(e);if(!Number.isInteger(i)||!r&&i<0)throw Error(`Row ${t}: "${e}" in ${n} is not a valid ${r?`integer`:`non-negative integer`}`);return i}function S6(e,t){if(t.length===0)return e;let n=new Set(t);return e.filter(e=>n.has(e.branch))}function C6(e){let t=t=>e.reduce((e,n)=>e+t(n),0),n=t(e=>e.openingBacklog),r=t(e=>e.newCases),i=t(e=>e.reopened),a=r+i,o=t(e=>e.completed),s=t(e=>e.withdrawn),c=o+s,l=t(e=>e.transfersNet),u=t(e=>e.closingBacklog),d=u-n;return{openingBacklog:n,newCases:r,reopened:i,totalInflows:a,completed:o,withdrawn:s,totalOutflows:c,transfersNet:l,closingBacklog:u,netChange:d,netChangePct:n>0?d/n:null,peakRunningBalance:n+r+i,reconciles:n+r+i-o-s+l===u}}function w6(e){let t=C6(e);return e.map(e=>{let n=e.newCases+e.reopened,r=e.completed+e.withdrawn,i=e.closingBacklog-e.openingBacklog,a=n-r;return{...e,totalInflows:n,totalOutflows:r,netChange:i,netChangeBeforeTransfers:a,closingShare:t.closingBacklog>0?e.closingBacklog/t.closingBacklog:null,outflowShare:t.totalOutflows>0?r/t.totalOutflows:null,inflowShare:t.totalInflows>0?n/t.totalInflows:null,withdrawnShareOfOutflows:r>0?e.withdrawn/r:null,flawedStackedStocks:e.openingBacklog+e.closingBacklog}})}function T6(e,t={}){let n=C6(e),r=[],i=n.openingBacklog;r.push({id:`opening`,label:`Opening backlog`,shortLabel:`Opening`,kind:`stock`,delta:n.openingBacklog,start:0,end:i});let a=(e,t,n,a)=>{let o=i;i+=a,r.push({id:e,label:t,shortLabel:n,kind:a>=0?`inflow`:`outflow`,delta:a,start:o,end:i})};return a(`new_cases`,`New cases`,`New`,n.newCases),a(`reopened`,`Reopened`,`Reopened`,n.reopened),a(`completed`,`Completed`,`Completed`,-n.completed),a(`withdrawn`,`Withdrawn`,`Withdrawn`,-n.withdrawn),(n.transfersNet!==0||t.includeZeroTransfers)&&a(`transfers_net`,`Net transfers`,`Transfers`,n.transfersNet),r.push({id:`closing`,label:`Closing backlog`,shortLabel:`Closing`,kind:`stock`,delta:n.closingBacklog,start:0,end:n.closingBacklog}),r}var E6=(e,t)=>Math.abs(e.total-t.total)<1e-9?e.branch<t.branch?-1:+(e.branch>t.branch):t.total-e.total;function eb(e,t){return e.map(e=>{if(t===`outflows`){let t=e.completed+e.withdrawn;return{branch:e.branch,total:t,segments:[{key:`completed`,label:`Completed`,value:e.completed,share:t>0?e.completed/t:null},{key:`withdrawn`,label:`Withdrawn`,value:e.withdrawn,share:t>0?e.withdrawn/t:null}]}}let n=e.newCases+e.reopened;return{branch:e.branch,total:n,segments:[{key:`new_cases`,label:`New cases`,value:e.newCases,share:n>0?e.newCases/n:null},{key:`reopened`,label:`Reopened`,value:e.reopened,share:n>0?e.reopened/n:null}]}}).sort(E6)}function tb(e){return e.map(e=>{let t=e.openingBacklog+e.closingBacklog;return{branch:e.branch,total:t,segments:[{key:`opening`,label:`Opening backlog (stock)`,value:e.openingBacklog,share:t>0?e.openingBacklog/t:null},{key:`closing`,label:`Closing backlog (stock)`,value:e.closingBacklog,share:t>0?e.closingBacklog/t:null}]}}).sort(E6)}function nb(e,t){let n=C6(e);if(t===`closing`){let t=n.closingBacklog;return{total:t,title:`Closing backlog by branch (end-of-quarter stock)`,unitLabel:`open cases`,items:[...e].sort((e,t)=>Math.abs(e.closingBacklog-t.closingBacklog)<1e-9?e.branch.localeCompare(t.branch):t.closingBacklog-e.closingBacklog).map(e=>({id:e.branch,label:e.branch,group:e.branch,kind:`stock`,value:e.closingBacklog,share:t>0?e.closingBacklog/t:null}))}}let r=n.totalOutflows,i=[],a=[...e].sort((e,t)=>{let n=e.completed+e.withdrawn,r=t.completed+t.withdrawn;return Math.abs(n-r)<1e-9?e.branch.localeCompare(t.branch):r-n});for(let e of a)i.push({id:`${e.branch}-completed`,label:`Completed`,group:e.branch,kind:`outflow`,value:e.completed,share:r>0?e.completed/r:null}),i.push({id:`${e.branch}-withdrawn`,label:`Withdrawn`,group:e.branch,kind:`outflow`,value:e.withdrawn,share:r>0?e.withdrawn/r:null});return{total:r,title:`Quarterly outflows by branch and outcome (flows out)`,unitLabel:`closed cases`,items:i}}function rb(e){let t=C6(e),n=[{id:`new_cases`,label:`New cases (inflow)`,group:`Inflows`,kind:`inflow`,value:t.newCases},{id:`completed`,label:`Completed (outflow)`,group:`Outflows`,kind:`outflow`,value:t.completed},{id:`closing_backlog`,label:`Closing backlog (stock)`,group:`Stocks`,kind:`stock`,value:t.closingBacklog},{id:`opening_backlog`,label:`Opening backlog (stock)`,group:`Stocks`,kind:`stock`,value:t.openingBacklog},{id:`withdrawn`,label:`Withdrawn (outflow)`,group:`Outflows`,kind:`outflow`,value:t.withdrawn},{id:`reopened`,label:`Reopened (inflow)`,group:`Inflows`,kind:`inflow`,value:t.reopened}],r=n.reduce((e,t)=>e+t.value,0);return{total:r,items:n.map(e=>({...e,share:r>0?e.value/r:null})).sort((e,t)=>Math.abs(e.value-t.value)<1e-9?e.id.localeCompare(t.id):t.value-e.value)}}function ib(e){let t=[],n=``,r=!1;for(let i=0;i<e.length;i++){let a=e[i];r?a===`"`&&e[i+1]===`"`?(n+=`"`,i++):a===`"`?r=!1:n+=a:a===`"`?r=!0:a===`,`?(t.push(n.trim()),n=``):n+=a}return t.push(n.trim()),t}var ab={opening:`Apr 1 cash`,debt_issues:`Debt issues`,tax_deposits:`Tax deposits`,other_deposits:`Other in`,debt_redemptions:`Debt redemp.`,benefits_health:`SSA/HHS/VA`,other_withdrawals:`Refunds/other`,closing:`Apr 30 cash`},ob=`−`,sb=e=>Math.abs(e)<1e-9?0:Math.sign(e),cb=e=>Math.abs(e-Math.round(e))<y6,lb=e=>cb(e)?String(Math.round(e)):e.toFixed(1);function J(e){return e===null?`—`:Math.round(e).toLocaleString(`en-US`)}function Y(e){if(e===null)return`—`;let t=sb(e),n=Math.abs(Math.round(e)).toLocaleString(`en-US`);return t>0?`+${n}`:t<0?`${ob}${n}`:`0`}function ub(e){return e===null?`—`:`${lb(e*100)}%`}function db(e){let t=Math.abs(e)/1e3,n=t>=1e3?t.toLocaleString(`en-US`,{minimumFractionDigits:1,maximumFractionDigits:1}):t.toFixed(1);return`${e<0?ob:``}$${n}B`}function fb(e){let t=sb(e),n=Math.abs(e)/1e3,r=n>=1e3?n.toLocaleString(`en-US`,{minimumFractionDigits:1,maximumFractionDigits:1}):n.toFixed(1);return t>0?`+$${r}B`:t<0?`${ob}$${r}B`:`$0.0B`}var pb=new WeakMap;function mb(e){let t=e.querySelector(`:scope > svg`);return t||(e.replaceChildren(),t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`),e.appendChild(t)),t}function hb(e,t,n){return D(e).attr(`width`,t).attr(`height`,n).attr(`viewBox`,`0 0 ${t} ${n}`).attr(`xmlns`,`http://www.w3.org/2000/svg`).attr(`font-family`,N.sans).style(`overflow`,`visible`)}function X(e,t){let n=D(e),r=n.select(`:scope > g.${t}`);return r.empty()&&(r=n.append(`g`).attr(`class`,t)),r}function gb(e,t,n,r,i){let a=e.parentElement;if(!a)return;let o=pb.get(e);o||(typeof getComputedStyle==`function`&&getComputedStyle(a).position===`static`&&(a.style.position=`relative`),(o=document.createElement(`div`)).setAttribute(`role`,`tooltip`),o.className=`vg-tooltip`,o.style.cssText=`position:absolute;display:none;pointer-events:none;z-index:10;max-width:280px;padding:8px 10px;background:${N.bg};color:${N.ink};border:1px solid ${N.ink};border-radius:4px;font:12px/1.45 ${N.mono};box-shadow:0 2px 8px rgba(0,0,0,.12)`,a.appendChild(o),pb.set(e,o),e.addEventListener(`keydown`,e=>{e.key===`Escape`&&o&&(o.style.display=`none`)})),o.replaceChildren();let s=document.createElement(`div`);s.style.cssText=`font:600 13px ${N.sans};margin-bottom:2px`,s.textContent=t,o.appendChild(s);for(let e of n){let t=document.createElement(`div`);t.textContent=e,o.appendChild(t)}o.style.display=`block`;let c=a.getBoundingClientRect(),l=r.getBoundingClientRect(),u=(i&&i.clientX?i.clientX-c.left:l.left-c.left+40)+12;u=Math.max(0,Math.min(u,Math.max(0,c.width-(o.offsetWidth||220)-4))),o.style.left=`${u}px`,o.style.top=`${Math.max(0,l.bottom-c.top+4)}px`}function _b(e){let t=pb.get(e);t&&(t.style.display=`none`)}function vb(e){return e===`stock`?N.ink:e===`inflow`?N.gain:N.loss}function yb(e){return e===`stock`?`stock`:e===`inflow`?`inflow`:`outflow`}function bb(e){if(e.length<=10||!e.includes(` `))return[e];let t=e.split(` `);if(t.length===2)return[t[0],t[1]];let n=Math.ceil(t.length/2);return[t.slice(0,n).join(` `),t.slice(n).join(` `)]}function xb(e,t,n,r){let i=mb(e),a=Math.max(300,Math.round(n.width)),o=a>=r.verticalMinWidth,s=Math.max(1,...t.map(e=>Math.max(e.start,e.end))),c=i.dataset.ch5Orient,l=o?`v`:`h`;c&&c!==l&&D(i).selectAll(`*`).remove(),i.dataset.ch5Orient=l,F(i,r.title,r.desc),o?Cb(i,t,a,s,n,r):wb(i,t,a,s,n,r)}function Sb(e,t,n,r){let i=[{label:r?`Stock (from 0)`:`Stock (anchored at 0)`,fill:N.ink},{label:`Inflow (+)`,fill:N.gain},{label:`Outflow (−)`,fill:N.loss}],a=X(e,`legend`).attr(`aria-hidden`,`true`);a.selectAll(`*`).remove();let o=t;for(let e of i)a.append(`rect`).attr(`x`,o).attr(`y`,n-9).attr(`width`,10).attr(`height`,10).attr(`rx`,1.5).attr(`fill`,e.fill),P(a.append(`text`).attr(`x`,o+14).attr(`y`,n).text(e.label),{size:r?10.5:11.5,fill:N.textMute}),o+=14+e.label.length*(r?6:6.6)+(r?12:18)}function Cb(e,t,n,r,i,a){let o=n<560,s=a.flawedBanner?58:42,c=o?225:265,l=s+c+68,u=n>=660&&r>=1e5?64:52;hb(e,n,l);let d=O().domain([0,r*1.12]).range([s+c,s]).nice(5),f=id().domain(t.map(e=>e.id)).range([u,n-14]).paddingInner(o?.24:.3).paddingOuter(.14);Sb(e,u,16,o);let p=o?a.compactFlawedBanner??a.flawedBanner:a.flawedBanner;P(X(e,`banner`).selectAll(`text`).data(p?[p]:[]).join(`text`),{size:11.5,weight:600,fill:N.loss}).attr(`x`,u).attr(`y`,36).text(e=>e);let m=X(e,`yaxis`).attr(`transform`,`translate(${u},0)`);ll(d).ticks(5).tickFormat(e=>a.fmtTick(Number(e))).tickSize(-(n-u-14)).tickSizeOuter(0).tickPadding(8)(m),m.select(`.domain`).attr(`stroke`,`none`),m.selectAll(`.tick line`).attr(`stroke`,N.grid),P(m.selectAll(`.tick text`),{size:11,mono:!0,fill:N.textMute,anchor:`end`}),X(e,`baseline`).selectAll(`line`).data([0]).join(`line`).attr(`x1`,u).attr(`x2`,n-14).attr(`y1`,d(0)).attr(`y2`,d(0)).attr(`stroke`,N.axisLine).attr(`stroke-width`,1.2);let h=t.slice(0,-1).map((e,n)=>({id:`${e.id}-${t[n+1].id}`,x1:(f(e.id)??0)+f.bandwidth(),x2:f(t[n+1].id)??0,y:d(e.end)}));X(e,`connectors`).attr(`aria-hidden`,`true`).selectAll(`line`).data(h,e=>e.id).join(`line`).attr(`x1`,e=>e.x1).attr(`x2`,e=>e.x2).attr(`y1`,e=>e.y).attr(`y2`,e=>e.y).attr(`stroke`,N.mute).attr(`stroke-width`,1).attr(`stroke-dasharray`,`3,3`);let g=X(e,`steps`).attr(`role`,`list`).attr(`aria-label`,a.title),_=f.bandwidth(),v=g.selectAll(`g.step`).data(t,e=>e.id);v.exit().remove();let y=v.enter().append(`g`).attr(`class`,`step`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`);y.append(`rect`).attr(`class`,`ring`).attr(`rx`,4).attr(`fill`,N.ink).attr(`fill-opacity`,0).attr(`stroke`,`none`),y.append(`rect`).attr(`class`,`bar`).attr(`rx`,2),y.append(`text`).attr(`class`,`val`),y.append(`text`).attr(`class`,`lbl`);let b=y.merge(v).order();b.attr(`aria-label`,e=>e.flawedClosing?`${e.label}: erroneously added on top of running balance from ${a.fmtVal(e.start)} to ${a.fmtVal(e.end)}.`:e.kind===`stock`?`${e.label} (stock): ${a.fmtVal(e.end)} ${a.unitWord}, anchored at zero.`:`${e.label} (${yb(e.kind)}): ${a.fmtDelta(e.delta)} ${a.unitWord}, running balance moves from ${a.fmtVal(e.start)} to ${a.fmtVal(e.end)}.`),b.each(function(e){let t=D(this),n=f(e.id)??0,r=d(Math.max(e.start,e.end)),i=d(Math.min(e.start,e.end)),l=Math.max(2,i-r);t.select(`rect.ring`).attr(`x`,n-4).attr(`y`,s-16).attr(`width`,_+8).attr(`height`,c+54);let u=t.select(`rect.bar`).attr(`x`,n).attr(`y`,r).attr(`width`,_).attr(`height`,l).attr(`fill`,e.flawedClosing?N.loss:vb(e.kind));e.flawedClosing?u.attr(`stroke`,N.ink).attr(`stroke-width`,1.5).attr(`stroke-dasharray`,`4,2`):u.attr(`stroke`,`none`).attr(`stroke-dasharray`,null);let p=e.flawedClosing?`${a.fmtDelta(e.delta)}→${a.fmtVal(e.end)}`:e.kind===`stock`?a.fmtVal(e.end):a.fmtDelta(e.delta),m=e.kind===`outflow`&&l<18&&i+14<s+c?i+14:Math.max(s-4,r-6);P(t.select(`text.val`).attr(`x`,n+_/2).attr(`y`,m).text(p),{size:o?10:11,weight:e.kind===`stock`||e.flawedClosing?600:500,mono:!0,fill:e.flawedClosing?N.loss:e.kind===`stock`?N.ink:vb(e.kind),anchor:`middle`});let h=bb(o?e.shortLabel:e.label),g=t.select(`text.lbl`);g.selectAll(`tspan`).remove(),P(g,{size:o?10:11.5,weight:e.kind===`stock`?600:400,fill:e.flawedClosing?N.loss:N.ink,anchor:`middle`}),g.attr(`x`,n+_/2).attr(`y`,d(0)+16),h.forEach((e,t)=>{g.append(`tspan`).attr(`x`,n+_/2).attr(`dy`,t===0?0:13).text(e)})}),i.static||b.on(`mouseenter focus`,function(t,n){D(this).select(`rect.ring`).attr(`stroke`,t.type===`focus`?N.ink:`none`).attr(`stroke-width`,2).attr(`fill-opacity`,t.type===`mouseenter`?.04:0);let r=n.flawedClosing?[`Type: Stock misread as flow`,`Floated: ${a.fmtVal(n.start)} → ${a.fmtVal(n.end)}`,`Double-counts the closing stock`]:n.kind===`stock`?[`Type: Stock (point-in-time balance)`,`Level: ${a.fmtVal(n.end)} ${a.unitWord}`]:[`Type: ${n.kind===`inflow`?`Inflow`:`Outflow`}`,`Change: ${a.fmtDelta(n.delta)} ${a.unitWord}`,`Running total: ${a.fmtVal(n.start)} → ${a.fmtVal(n.end)}`];gb(e,n.label,r,this,t instanceof MouseEvent?t:void 0)}).on(`mouseleave blur`,function(){D(this).select(`rect.ring`).attr(`stroke`,`none`).attr(`fill-opacity`,0),_b(e)});let x=o?a.compactCaption:a.axisCaption;P(X(e,`caption`).selectAll(`text`).data([x]).join(`text`),{size:11,fill:N.textMute}).attr(`x`,u).attr(`y`,l-10).text(e=>e)}function wb(e,t,n,r,i,a){let o=a.flawedBanner?52:34,s=Math.min(118,Math.max(88,Math.round(n*.3))),c=r>=1e5?78:66,l=s+6,u=n-c-6,d=o+t.length*38+6,f=d+48;hb(e,n,f),Sb(e,0,14,!0);let p=a.compactFlawedBanner??a.flawedBanner;P(X(e,`banner`).selectAll(`text`).data(p?[p]:[]).join(`text`),{size:10.5,weight:600,fill:N.loss}).attr(`x`,0).attr(`y`,34).text(e=>e);let m=O().domain([0,r*1.08]).range([l,u]).nice(4),h=u-l,g=X(e,`xaxis`).attr(`transform`,`translate(0,${d})`);cl(m).ticks(h<210?2:h<280?3:4).tickFormat(e=>a.fmtTick(Number(e))).tickSize(-(d-o)).tickSizeOuter(0).tickPadding(8)(g),g.select(`.domain`).attr(`stroke`,N.axisLine),g.selectAll(`.tick line`).attr(`stroke`,N.grid),P(g.selectAll(`.tick text`),{size:10.5,mono:!0,fill:N.textMute,anchor:`middle`}),X(e,`baseline`).selectAll(`line`).data([0]).join(`line`).attr(`x1`,m(0)).attr(`x2`,m(0)).attr(`y1`,o).attr(`y2`,d).attr(`stroke`,N.axisLine).attr(`stroke-width`,1.2);let _=t.slice(0,-1).map((e,n)=>({id:`${e.id}-${t[n+1].id}`,x:m(e.end),y1:o+n*38+19+10,y2:o+(n+1)*38+19-10}));X(e,`connectors`).attr(`aria-hidden`,`true`).selectAll(`line`).data(_,e=>e.id).join(`line`).attr(`x1`,e=>e.x).attr(`x2`,e=>e.x).attr(`y1`,e=>e.y1).attr(`y2`,e=>e.y2).attr(`stroke`,N.mute).attr(`stroke-width`,1).attr(`stroke-dasharray`,`3,3`);let v=X(e,`steps`).attr(`role`,`list`).attr(`aria-label`,a.title).selectAll(`g.step`).data(t,e=>e.id);v.exit().remove();let y=v.enter().append(`g`).attr(`class`,`step`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`);y.append(`rect`).attr(`class`,`ring`).attr(`rx`,4).attr(`fill`,N.ink).attr(`fill-opacity`,0).attr(`stroke`,`none`),y.append(`text`).attr(`class`,`lbl`).attr(`dy`,`0.35em`),y.append(`rect`).attr(`class`,`bar`).attr(`rx`,2),y.append(`text`).attr(`class`,`val`).attr(`dy`,`0.35em`);let b=y.merge(v).order();b.attr(`transform`,(e,t)=>`translate(0,${o+t*38+19})`),b.attr(`aria-label`,e=>e.flawedClosing?`${e.label}: erroneously added from ${a.fmtVal(e.start)} to ${a.fmtVal(e.end)}.`:e.kind===`stock`?`${e.label} (stock): ${a.fmtVal(e.end)} ${a.unitWord}.`:`${e.label} (${yb(e.kind)}): ${a.fmtDelta(e.delta)} ${a.unitWord}, from ${a.fmtVal(e.start)} to ${a.fmtVal(e.end)}.`),b.each(function(e){let t=D(this),r=m(Math.min(e.start,e.end)),i=m(Math.max(e.start,e.end)),o=Math.max(2,i-r);t.select(`rect.ring`).attr(`x`,-2).attr(`y`,-17).attr(`width`,n+4).attr(`height`,34),P(t.select(`text.lbl`).attr(`x`,0).attr(`y`,0).text(e.shortLabel),{size:11.5,weight:e.kind===`stock`?600:400,fill:e.flawedClosing?N.loss:N.ink});let s=t.select(`rect.bar`).attr(`x`,r).attr(`y`,-9).attr(`width`,o).attr(`height`,18).attr(`fill`,e.flawedClosing?N.loss:vb(e.kind));e.flawedClosing?s.attr(`stroke`,N.ink).attr(`stroke-width`,1.5).attr(`stroke-dasharray`,`4,2`):s.attr(`stroke`,`none`).attr(`stroke-dasharray`,null);let c=e.flawedClosing||e.kind===`stock`?a.fmtVal(e.end):a.fmtDelta(e.delta);P(t.select(`text.val`).attr(`x`,n-2).attr(`y`,0).text(c),{size:11,weight:e.kind===`stock`||e.flawedClosing?600:500,mono:!0,fill:e.flawedClosing?N.loss:e.kind===`stock`?N.ink:vb(e.kind),anchor:`end`})}),i.static||b.on(`mouseenter focus`,function(t,n){D(this).select(`rect.ring`).attr(`stroke`,t.type===`focus`?N.ink:`none`).attr(`stroke-width`,2).attr(`fill-opacity`,t.type===`mouseenter`?.04:0);let r=n.flawedClosing?[`Type: Stock misread as flow`,`Floated: ${a.fmtVal(n.start)} → ${a.fmtVal(n.end)}`]:n.kind===`stock`?[`Type: Stock`,`Level: ${a.fmtVal(n.end)} ${a.unitWord}`]:[`Type: ${n.kind===`inflow`?`Inflow`:`Outflow`}`,`Change: ${a.fmtDelta(n.delta)} ${a.unitWord}`,`Running total: ${a.fmtVal(n.start)} → ${a.fmtVal(n.end)}`];gb(e,n.label,r,this,t instanceof MouseEvent?t:void 0)}).on(`mouseleave blur`,function(){D(this).select(`rect.ring`).attr(`stroke`,`none`).attr(`fill-opacity`,0),_b(e)}),P(X(e,`caption`).selectAll(`text`).data([a.compactCaption]).join(`text`),{size:10.5,fill:N.textMute}).attr(`x`,0).attr(`y`,f-8).text(e=>e)}function Tb(e,t,n){let r=T6(t),i=C6(t),a=t.length===4?`All 4 branches`:t.map(e=>e.branch).join(`, `);xb(e,r,n,{title:`Waterfall chart of open-case backlog and quarterly flows (${a})`,desc:`Opening backlog ${J(i.openingBacklog)} cases rises through inflows (+${J(i.totalInflows)}) and falls through outflows (${Y(-i.totalOutflows)}) to closing backlog ${J(i.closingBacklog)} cases.`,axisCaption:`Cases over one quarter (synthetic fixture · ${a} · stocks anchored at 0, flows float between balances)`,compactCaption:`Cases, one quarter (synthetic · ${a} · stocks from 0)`,unitWord:`cases`,fmtVal:J,fmtDelta:Y,fmtTick:J,verticalMinWidth:420})}function Eb(e,t,n){let r=function(e){let t=T6(e),n=C6(e);return t.map(e=>e.id===`closing`?{...e,label:`Closing (added as flow)`,shortLabel:`Closing*`,kind:`inflow`,delta:n.closingBacklog,start:n.closingBacklog,end:n.closingBacklog*2}:e)}(t).map(e=>({...e,flawedClosing:e.id===`closing`})),i=C6(t);xb(e,r,n,{title:`Flawed waterfall adding closing stock onto the running balance`,desc:`Closing backlog (${J(i.closingBacklog)}) is floated as a positive flow on top of the running balance, inflating the ending height to ${J(i.closingBacklog*2)}.`,axisCaption:`Cases (flawed: closing stock not anchored at zero, creating a double-counted 1,820 total)`,compactCaption:`Cases (flawed: closing stock floated to 1,820)`,unitWord:`cases`,fmtVal:J,fmtDelta:Y,fmtTick:J,verticalMinWidth:420,flawedBanner:`Error: closing stock (${J(i.closingBacklog)}) added onto balance → ${J(i.closingBacklog*2)}`,compactFlawedBanner:`Error: closing (${J(i.closingBacklog)}) floated → ${J(i.closingBacklog*2)}`})}function e8(e,t,n){let r=t.map(e=>({id:e.stepId,label:e.label,shortLabel:e.shortLabel,kind:e.kind,delta:e.amountMillions,start:e.start,end:e.end})),i=t[0]?.amountMillions??0,a=t[t.length-1]?.amountMillions??0;xb(e,r,n,{title:`U.S. Treasury General Account operating cash waterfall, April 2025`,desc:`Opening cash balance ${db(i)} on April 1 rises with debt issues, tax deposits, and other deposits, then falls with debt redemptions, benefits, and other outlays to ${db(a)} on April 30.`,axisCaption:`USD billions (U.S. Treasury Daily Treasury Statement, April 1–30, 2025 · cash basis)`,compactCaption:`USD billions (U.S. Treasury DTS, Apr 2025)`,unitWord:``,fmtVal:db,fmtDelta:fb,fmtTick:e=>`$${Math.round(e/1e3).toLocaleString(`en-US`)}B`,verticalMinWidth:640})}function t8(e,t,n,r){let i=mb(e),a=Math.max(300,Math.round(r.width)),o=a<480,s=eb(t,n),c=C6(t),l=n===`outflows`?c.totalOutflows:c.totalInflows,u=o?44:42,d=o?54:68,f=o?54:66,p=d+6,m=a-f-6,h=36+s.length*u+6,g=h+48;hb(i,a,g);let _=n===`outflows`?[N.ink,N.loss]:[N.gain,N.mute],v=n===`outflows`?[`Completed (flow out)`,`Withdrawn (flow out)`]:[`New cases (flow in)`,`Reopened (flow in)`],y=n===`outflows`?`Quarterly outflows by branch (completed + withdrawn)`:`Quarterly inflows by branch (new + reopened)`;F(i,`Horizontal stacked bar chart of ${y.toLowerCase()}`,`Bars start at zero and stack same-direction quarterly flows summing to ${J(l)} cases across ${s.length} branch(es): ${s.map(e=>`${e.branch} ${J(e.total)}`).join(`, `)}.`);let b=X(i,`legend`).attr(`aria-hidden`,`true`);b.selectAll(`*`).remove();let x=p;v.forEach((e,t)=>{b.append(`rect`).attr(`x`,x).attr(`y`,6).attr(`width`,10).attr(`height`,10).attr(`rx`,1.5).attr(`fill`,_[t]),P(b.append(`text`).attr(`x`,x+14).attr(`y`,15).text(e),{size:o?10.5:11.5,fill:N.textMute}),x+=14+e.length*(o?6:6.4)+16});let S=Math.max(1,...s.map(e=>e.total)),C=O().domain([0,S*1.06]).range([p,m]).nice(4),w=X(i,`xaxis`).attr(`transform`,`translate(0,${h})`);cl(C).ticks(o?4:5).tickFormat(e=>J(Number(e))).tickSize(-(h-36)).tickSizeOuter(0).tickPadding(8)(w),w.select(`.domain`).attr(`stroke`,N.axisLine),w.selectAll(`.tick line`).attr(`stroke`,N.grid),P(w.selectAll(`.tick text`),{size:11,mono:!0,fill:N.textMute,anchor:`middle`});let T=X(i,`rows`).attr(`role`,`list`).attr(`aria-label`,y).selectAll(`g.bar-row`).data(s,e=>e.branch);T.exit().remove();let E=T.enter().append(`g`).attr(`class`,`bar-row`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`);E.append(`rect`).attr(`class`,`ring`).attr(`rx`,4).attr(`fill`,N.ink).attr(`fill-opacity`,0).attr(`stroke`,`none`),E.append(`text`).attr(`class`,`name`).attr(`dy`,`0.35em`),E.append(`g`).attr(`class`,`segs`),E.append(`text`).attr(`class`,`tot`).attr(`dy`,`0.35em`);let ee=E.merge(T).order();ee.attr(`transform`,(e,t)=>`translate(0,${36+t*u+u/2})`),ee.attr(`aria-label`,e=>{let t=e.segments.map(e=>`${e.label} ${J(e.value)} (${ub(e.share)})`).join(`, `);return`${e.branch}: total ${J(e.total)} ${n===`outflows`?`closed`:`entering`} cases (${t}).`}),ee.each(function(e){let t=D(this);t.select(`rect.ring`).attr(`x`,-2).attr(`y`,-u/2+2).attr(`width`,a+4).attr(`height`,u-4),P(t.select(`text.name`).attr(`x`,0).attr(`y`,0).text(e.branch),{size:o?12:13,weight:600,fill:N.ink});let n=0,r=e.segments.map((e,t)=>{let r=n;return n+=e.value,{...e,start:r,end:n,color:_[t]}}),i=t.select(`g.segs`);i.selectAll(`rect.seg`).data(r,e=>e.key).join(`rect`).attr(`class`,`seg`).attr(`x`,e=>C(e.start)).attr(`y`,-10).attr(`width`,e=>Math.max(0,C(e.end)-C(e.start)-1)).attr(`height`,20).attr(`rx`,1.5).attr(`fill`,e=>e.color),i.selectAll(`text.seg-val`).data(r.filter(e=>C(e.end)-C(e.start)>=26),e=>e.key).join(`text`).attr(`class`,`seg-val`).attr(`x`,e=>(C(e.start)+C(e.end))/2).attr(`y`,0).attr(`dy`,`0.35em`).text(e=>J(e.value)).call(e=>P(e,{size:10.5,weight:600,mono:!0,fill:N.bg,anchor:`middle`}));let s=r.filter(e=>C(e.end)-C(e.start)<26&&e.value>0);if(t.selectAll(`text.seg-out`).remove(),s.length){let e=e=>{let t=v[e].split(` `)[0].toLowerCase();return o?`${t.slice(0,4)}.`:t};P(t.append(`text`).attr(`class`,`seg-out`).attr(`x`,C(n)+6).attr(`y`,0).attr(`dy`,`0.35em`).text(s.map(t=>`${J(t.value)} ${e(r.indexOf(t))}`).join(`, `)),{size:o?10:10.5,mono:!0,fill:N.textMute})}P(t.select(`text.tot`).attr(`x`,a-2).attr(`y`,0).text(J(e.total)),{size:o?11.5:12.5,weight:600,mono:!0,fill:N.ink,anchor:`end`})}),P(X(i,`tot-head`).attr(`aria-hidden`,`true`).selectAll(`text`).data([n===`outflows`?`Closed`:`Entering`]).join(`text`).attr(`x`,a-2).attr(`y`,30).text(e=>e),{size:10.5,weight:600,fill:N.textMute,anchor:`end`}),r.static||ee.on(`mouseenter focus`,function(e,t){D(this).select(`rect.ring`).attr(`stroke`,e.type===`focus`?N.ink:`none`).attr(`stroke-width`,2).attr(`fill-opacity`,e.type===`mouseenter`?.04:0);let r=[`Total ${n}: ${J(t.total)} cases`,...t.segments.map(e=>`${e.label}: ${J(e.value)} (${ub(e.share)})`)];gb(i,t.branch,r,this,e instanceof MouseEvent?e:void 0)}).on(`mouseleave blur`,function(){D(this).select(`rect.ring`).attr(`stroke`,`none`).attr(`fill-opacity`,0),_b(i)}),P(X(i,`caption`).selectAll(`text`).data([o?n===`outflows`?`Closed cases (synthetic · sum = ${J(l)})`:`Entering cases (synthetic · sum = ${J(l)})`:n===`outflows`?`Cases closed during quarter (synthetic · sum = ${J(l)} · same-period flows)`:`Cases entering during quarter (synthetic · sum = ${J(l)} · same-period flows)`]).join(`text`),{size:o?10.5:11,fill:N.textMute}).attr(`x`,o?0:p).attr(`y`,g-8).text(e=>e)}function n8(e,t,n){let r=mb(e),i=Math.max(300,Math.round(n.width)),a=i<440,o=tb(t),s=o.reduce((e,t)=>e+t.total,0),c=a?50:62,l=a?58:66,u=c+6,d=i-l-6,f=52+o.length*42+6,p=f+48;hb(r,i,p),F(r,`Flawed stacked bar chart stacking opening and closing backlog snapshots`,`Opening and closing stocks are stacked together per branch (Cedar ${J(o[0]?.total??0)}, total ${J(s)}), producing meaningless bar heights and hiding Birch's decline.`);let m=a?`Stacked sum: ${J(s)} (double-counts cases)`:`Meaningless stacked sum: ${J(s)} (double-counts lingering cases)`;P(X(r,`banner`).selectAll(`text`).data([m]).join(`text`),{size:a?10.5:11,weight:600,fill:N.loss}).attr(`x`,0).attr(`y`,14).text(e=>e);let h=X(r,`legend`).attr(`aria-hidden`,`true`);h.selectAll(`*`).remove();let g=[{label:`Opening stock`,fill:N.mute},{label:`Closing stock`,fill:N.ink}],_=u;for(let e of g)h.append(`rect`).attr(`x`,_).attr(`y`,25).attr(`width`,10).attr(`height`,10).attr(`rx`,1.5).attr(`fill`,e.fill),P(h.append(`text`).attr(`x`,_+14).attr(`y`,34).text(e.label),{size:11,fill:N.textMute}),_+=14+e.label.length*6.4+16;let v=Math.max(1,...o.map(e=>e.total)),y=O().domain([0,v*1.06]).range([u,d]).nice(4),b=X(r,`xaxis`).attr(`transform`,`translate(0,${f})`);cl(y).ticks(4).tickFormat(e=>J(Number(e))).tickSize(-(f-52)).tickSizeOuter(0).tickPadding(8)(b),b.select(`.domain`).attr(`stroke`,N.axisLine),b.selectAll(`.tick line`).attr(`stroke`,N.grid),P(b.selectAll(`.tick text`),{size:10.5,mono:!0,fill:N.textMute,anchor:`middle`});let x=X(r,`rows`).attr(`role`,`list`).attr(`aria-label`,`Flawed stacked stock snapshots`).selectAll(`g.bar-row`).data(o,e=>e.branch);x.exit().remove();let S=x.enter().append(`g`).attr(`class`,`bar-row`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`);S.append(`rect`).attr(`class`,`ring`).attr(`rx`,4).attr(`fill`,N.ink).attr(`fill-opacity`,0).attr(`stroke`,`none`),S.append(`text`).attr(`class`,`name`).attr(`dy`,`0.35em`),S.append(`rect`).attr(`class`,`seg-open`).attr(`rx`,1.5),S.append(`rect`).attr(`class`,`seg-close`).attr(`rx`,1.5),S.append(`text`).attr(`class`,`tot`).attr(`dy`,`0.35em`);let C=S.merge(x).order();C.attr(`transform`,(e,t)=>`translate(0,${52+t*42+21})`),C.attr(`aria-label`,e=>{let t=e.segments[0].value,n=e.segments[1].value;return`${e.branch}: opening stock ${J(t)} stacked with closing stock ${J(n)}, producing a meaningless combined height of ${J(e.total)}.`}),C.each(function(e){let t=D(this),n=e.segments[0].value,r=e.segments[1].value;t.select(`rect.ring`).attr(`x`,-2).attr(`y`,-19).attr(`width`,i+4).attr(`height`,38),P(t.select(`text.name`).attr(`x`,0).attr(`y`,0).text(e.branch),{size:12,weight:600,fill:N.ink}),t.select(`rect.seg-open`).attr(`x`,y(0)).attr(`y`,-10).attr(`width`,Math.max(0,y(n)-y(0)-1)).attr(`height`,20).attr(`fill`,N.mute),t.select(`rect.seg-close`).attr(`x`,y(n)).attr(`y`,-10).attr(`width`,Math.max(0,y(n+r)-y(n))).attr(`height`,20).attr(`fill`,N.ink),P(t.select(`text.tot`).attr(`x`,i-2).attr(`y`,0).text(`${J(e.total)}?`),{size:11.5,weight:600,mono:!0,fill:N.loss,anchor:`end`})}),P(X(r,`caption`).selectAll(`text`).data([a?`Opening + closing stacked (invalid sum)`:`Opening + closing backlog stacked (two snapshots added together)`]).join(`text`),{size:10.5,fill:N.loss}).attr(`x`,0).attr(`y`,p-8).text(e=>e)}function r8(e,t,n){let r=mb(e),i=Math.max(300,Math.round(n.width)),a=i<440,o=w6(t).sort((e,t)=>t.closingBacklog===e.closingBacklog?e.branch.localeCompare(t.branch):t.closingBacklog-e.closingBacklog),s=a?50:62,c=a?54:62,l=s+6,u=i-c-6,d=46+o.length*44+6,f=d+48;hb(r,i,f),F(r,`Unstacked side-by-side bars comparing opening and closing backlog by branch`,`Each branch shows opening backlog (hollow bar) beside closing backlog (solid bar) from a shared zero baseline. Birch fell from 60 to 50 (−10); Cedar rose from 460 to 620 (+160).`);let p=X(r,`legend`).attr(`aria-hidden`,`true`);p.selectAll(`*`).remove(),p.append(`rect`).attr(`x`,l).attr(`y`,10).attr(`width`,10).attr(`height`,10).attr(`rx`,1.5).attr(`fill`,N.bg).attr(`stroke`,N.ink).attr(`stroke-width`,1.5),P(p.append(`text`).attr(`x`,l+14).attr(`y`,19).text(`Opening stock`),{size:11,fill:N.textMute});let m=l+114;p.append(`rect`).attr(`x`,m).attr(`y`,10).attr(`width`,10).attr(`height`,10).attr(`rx`,1.5).attr(`fill`,N.ink),P(p.append(`text`).attr(`x`,m+14).attr(`y`,19).text(`Closing stock`),{size:11,fill:N.textMute});let h=Math.max(1,...o.flatMap(e=>[e.openingBacklog,e.closingBacklog])),g=O().domain([0,h*1.1]).range([l,u]).nice(4),_=X(r,`xaxis`).attr(`transform`,`translate(0,${d})`);cl(g).ticks(4).tickFormat(e=>J(Number(e))).tickSize(-(d-46)).tickSizeOuter(0).tickPadding(8)(_),_.select(`.domain`).attr(`stroke`,N.axisLine),_.selectAll(`.tick line`).attr(`stroke`,N.grid),P(_.selectAll(`.tick text`),{size:10.5,mono:!0,fill:N.textMute,anchor:`middle`});let v=X(r,`rows`).attr(`role`,`list`).attr(`aria-label`,`Opening vs closing backlog by branch`).selectAll(`g.bar-row`).data(o,e=>e.branch);v.exit().remove();let y=v.enter().append(`g`).attr(`class`,`bar-row`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`);y.append(`rect`).attr(`class`,`ring`).attr(`rx`,4).attr(`fill`,N.ink).attr(`fill-opacity`,0).attr(`stroke`,`none`),y.append(`text`).attr(`class`,`name`).attr(`dy`,`0.35em`),y.append(`rect`).attr(`class`,`b-open`).attr(`rx`,1.5),y.append(`rect`).attr(`class`,`b-close`).attr(`rx`,1.5),y.append(`text`).attr(`class`,`chg`).attr(`dy`,`0.35em`);let b=y.merge(v).order();b.attr(`transform`,(e,t)=>`translate(0,${46+t*44+22})`),b.attr(`aria-label`,e=>`${e.branch}: opening backlog ${J(e.openingBacklog)}, closing backlog ${J(e.closingBacklog)}, net change ${Y(e.netChange)} cases.`),b.each(function(e){let t=D(this);t.select(`rect.ring`).attr(`x`,-2).attr(`y`,-20).attr(`width`,i+4).attr(`height`,40),P(t.select(`text.name`).attr(`x`,0).attr(`y`,0).text(e.branch),{size:12,weight:600,fill:N.ink}),t.select(`rect.b-open`).attr(`x`,g(0)).attr(`y`,-12).attr(`width`,Math.max(2,g(e.openingBacklog)-g(0))).attr(`height`,10).attr(`fill`,N.bg).attr(`stroke`,N.ink).attr(`stroke-width`,1.5),t.select(`rect.b-close`).attr(`x`,g(0)).attr(`y`,2).attr(`width`,Math.max(2,g(e.closingBacklog)-g(0))).attr(`height`,10).attr(`fill`,N.ink),P(t.select(`text.chg`).attr(`x`,i-2).attr(`y`,0).text(Y(e.netChange)),{size:11.5,weight:600,mono:!0,fill:e.netChange<0?N.gain:N.loss,anchor:`end`})}),P(X(r,`caption`).selectAll(`text`).data([a?`Open cases per snapshot (net change at right)`:`Open cases at each snapshot (unstacked · net change at right)`]).join(`text`),{size:10.5,fill:N.textMute}).attr(`x`,0).attr(`y`,f-8).text(e=>e)}function i8(e,t,n,r){let i=mb(e),a=Math.max(300,Math.round(r.width)),o=a<460,s=nb(t,n),c=n===`outflows`?44:30,l=o?250:290,u=n===`outflows`?52:24;if(hb(i,a,c+l+u),D(i).selectAll(`*`).remove(),F(i,`Treemap of ${s.title.toLowerCase()}`,`Total rectangle area represents ${J(s.total)} ${s.unitLabel}. Every tile is the same kind of quantity so areas sum to 100% of a real total.`),P(X(i,`hdr`).append(`text`).attr(`x`,0).attr(`y`,16).text(`${n===`outflows`?`Quarterly outflows`:`Closing backlog`}: ${J(s.total)} ${s.unitLabel}`),{size:o?12.5:13.5,weight:600,fill:N.ink}),n===`outflows`){let e=X(i,`legend`).attr(`aria-hidden`,`true`);e.append(`rect`).attr(`x`,0).attr(`y`,25).attr(`width`,10).attr(`height`,10).attr(`rx`,1.5).attr(`fill`,N.grid).attr(`stroke`,N.axisLine).attr(`stroke-width`,1),P(e.append(`text`).attr(`x`,14).attr(`y`,34).text(`Completed`),{size:11,fill:N.textMute}),e.append(`rect`).attr(`x`,92).attr(`y`,25).attr(`width`,10).attr(`height`,10).attr(`rx`,1.5).attr(`fill`,N.loss),P(e.append(`text`).attr(`x`,106).attr(`y`,34).text(`Withdrawn`),{size:11,fill:N.textMute})}let d=pu(n===`closing`?{id:`root`,name:`Closing backlog`,children:s.items.map(e=>({id:e.id,name:e.label,group:e.group,kind:e.kind,value:e.value,share:e.share}))}:{id:`root`,name:`Outflows`,children:[...new Set(s.items.map(e=>e.group))].map(e=>({id:e,name:e,children:s.items.filter(t=>t.group===e).map(e=>({id:e.id,name:e.label,group:e.group,kind:e.kind,value:e.value,share:e.share}))}))}).sum(e=>e.value??0).sort((e,t)=>(t.value??0)-(e.value??0)||e.data.name.localeCompare(t.data.name)),f=ed().size([a,l]).paddingOuter(2).paddingInner(n===`outflows`?2:3).paddingTop(e=>n===`outflows`&&e.depth===1?18:0).round(!0)(d),p=X(i,`treemap`).attr(`transform`,`translate(0,${c})`);if(n===`outflows`){let e=f.children??[];for(let t of e){let e=t.x1-t.x0,n=t.y1-t.y0,r=p.append(`g`).attr(`class`,`branch-group`);if(r.append(`rect`).attr(`x`,t.x0).attr(`y`,t.y0).attr(`width`,Math.max(0,e)).attr(`height`,Math.max(0,n)).attr(`fill`,N.bg).attr(`stroke`,N.ink).attr(`stroke-width`,1.2),e>=42){let n=s.total>0?(t.value??0)/s.total:null,i=e>=120?`${t.data.name} · ${J(t.value??0)} (${ub(n)})`:e>=64?`${t.data.name} ${ub(n)}`:t.data.name;P(r.append(`text`).attr(`x`,t.x0+5).attr(`y`,t.y0+13).text(i),{size:10.5,weight:700,fill:N.ink})}}}let m=f.leaves(),h=p.append(`g`).attr(`role`,`list`).attr(`aria-label`,s.title),g=[];m.forEach((e,t)=>{let a=Math.max(0,e.x1-e.x0),o=Math.max(0,e.y1-e.y0),c=e.data.name===`Withdrawn`,l=n===`closing`?t===0?N.ink:t===1?N.grid:N.bg:c?N.loss:N.grid,u=n===`closing`?t===0?N.bg:N.ink:c?N.bg:N.ink,d=n===`closing`?N.ink:c?N.loss:N.axisLine,f=h.append(`g`).attr(`class`,`tile`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`).attr(`aria-label`,n===`closing`?`${e.data.name}: ${J(e.value??0)} open cases (${ub(e.data.share??null)} of closing backlog).`:`${e.data.group} — ${e.data.name}: ${J(e.value??0)} cases (${ub(e.data.share??null)} of quarterly outflows).`);f.append(`rect`).attr(`x`,e.x0).attr(`y`,e.y0).attr(`width`,a).attr(`height`,o).attr(`fill`,l).attr(`stroke`,d).attr(`stroke-width`,1),f.append(`rect`).attr(`class`,`ring`).attr(`x`,e.x0+1).attr(`y`,e.y0+1).attr(`width`,Math.max(0,a-2)).attr(`height`,Math.max(0,o-2)).attr(`fill`,N.ink).attr(`fill-opacity`,0).attr(`stroke`,`none`);let p=e.data.name===`Completed`?`Comp.`:e.data.name===`Withdrawn`?`Withd.`:e.data.name,m=`${J(e.value??0)} (${ub(e.data.share??null)})`;a>=88&&o>=44?(P(f.append(`text`).attr(`x`,e.x0+7).attr(`y`,e.y0+18).text(e.data.name),{size:12,weight:600,fill:u}),P(f.append(`text`).attr(`x`,e.x0+7).attr(`y`,e.y0+35).text(m),{size:11,mono:!0,fill:u})):a>=52&&o>=32?(P(f.append(`text`).attr(`x`,e.x0+5).attr(`y`,e.y0+14).text(p),{size:10,weight:600,fill:u}),P(f.append(`text`).attr(`x`,e.x0+5).attr(`y`,e.y0+27).text(J(e.value??0)),{size:10,mono:!0,fill:u})):(a>=32&&o>=18&&P(f.append(`text`).attr(`x`,e.x0+4).attr(`y`,e.y0+13).text(J(e.value??0)),{size:9.5,mono:!0,fill:u}),g.push(n===`closing`?`${e.data.name} ${J(e.value??0)} (${ub(e.data.share??null)})`:`${e.data.group} ${e.data.name.toLowerCase()} ${J(e.value??0)}`)),r.static||f.on(`mouseenter focus`,function(t){D(this).select(`rect.ring`).attr(`stroke`,t.type===`focus`?N.ink:`none`).attr(`stroke-width`,2).attr(`fill-opacity`,t.type===`mouseenter`?.08:0);let r=n===`closing`?e.data.name:`${e.data.group} · ${e.data.name}`;gb(i,r,[`Count: ${J(e.value??0)} ${s.unitLabel}`,`Share: ${ub(e.data.share??null)} of ${J(s.total)}`],this,t instanceof MouseEvent?t:void 0)}).on(`mouseleave blur`,function(){D(this).select(`rect.ring`).attr(`stroke`,`none`).attr(`fill-opacity`,0),_b(i)})});let _=g.length>0?o?`Small tiles: ${g.slice(0,2).join(`; `)}${g.length>2?` (+${g.length-2} in table)`:``}.`:`Small tiles: ${g.slice(0,3).join(`; `)}${g.length>3?` (+${g.length-3} more in table)`:``}.`:o?`Synthetic · area = ${J(s.total)} ${s.unitLabel}.`:`Synthetic fixture · total area = ${J(s.total)} ${s.unitLabel} (single quantity type).`,v=X(i,`caption`);P(v.append(`text`).attr(`x`,0).attr(`y`,c+l+18).text(_),{size:10.5,fill:N.textMute}),n===`outflows`&&P(v.append(`text`).attr(`x`,0).attr(`y`,c+l+34).text(`% = share of all ${J(s.total)} closed cases, not of the branch. Synthetic data.`),{size:10.5,fill:N.textMute})}function a8(e,t,n){let r=mb(e),i=Math.max(300,Math.round(n.width)),a=rb(t),o=i<440?225:250;hb(r,i,44+o+28),D(r).selectAll(`*`).remove(),F(r,`Flawed treemap mixing stock snapshots and quarterly flows in one rectangle`,`Opening backlog (700), closing backlog (910), inflows (1,530), and outflows (1,320) are tiled together into a meaningless ${J(a.total)} total.`),P(X(r,`hdr`).append(`text`).attr(`x`,0).attr(`y`,15).text(`Mixed total: ${J(a.total)} (stocks + inflows + outflows)`),{size:12,weight:700,fill:N.loss});let s=X(r,`legend`).attr(`aria-hidden`,`true`),c=[{label:`Stock`,fill:N.ink},{label:`Inflow`,fill:N.gain},{label:`Outflow`,fill:N.loss}],l=0;for(let e of c)s.append(`rect`).attr(`x`,l).attr(`y`,24).attr(`width`,10).attr(`height`,10).attr(`rx`,1.5).attr(`fill`,e.fill),P(s.append(`text`).attr(`x`,l+14).attr(`y`,33).text(e.label),{size:10.5,fill:N.textMute}),l+=14+e.label.length*6.5+14;let u=pu({id:`root`,name:`Mixed`,children:a.items.map(e=>({id:e.id,name:e.label,kind:e.kind,value:e.value,share:e.share}))}).sum(e=>e.value??0).sort((e,t)=>(t.value??0)-(e.value??0)),d=ed().size([i,o]).padding(2).round(!0)(u),f=X(r,`treemap`).attr(`transform`,`translate(0,44)`).attr(`role`,`list`).attr(`aria-label`,`Mixed stocks and flows`);for(let e of d.leaves()){let t=Math.max(0,e.x1-e.x0),n=Math.max(0,e.y1-e.y0),r=vb(e.data.kind??`stock`),i=e.data.name.replace(/\s*\([^)]+\)/,``),o=f.append(`g`).attr(`class`,`tile`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`).attr(`aria-label`,`${e.data.name}: ${J(e.value??0)}, shown as a meaningless ${ub(e.data.share??null)} of ${J(a.total)}.`);o.append(`rect`).attr(`x`,e.x0).attr(`y`,e.y0).attr(`width`,t).attr(`height`,n).attr(`fill`,r);let s=i.replace(` backlog`,``).replace(` cases`,``);t>=106&&n>=42?(P(o.append(`text`).attr(`x`,e.x0+6).attr(`y`,e.y0+17).text(i),{size:11,weight:600,fill:N.bg}),P(o.append(`text`).attr(`x`,e.x0+6).attr(`y`,e.y0+33).text(`${J(e.value??0)} (${ub(e.data.share??null)}?)`),{size:10.5,mono:!0,fill:N.bg})):t>=58&&n>=42?(P(o.append(`text`).attr(`x`,e.x0+5).attr(`y`,e.y0+16).text(s),{size:10.5,weight:600,fill:N.bg}),P(o.append(`text`).attr(`x`,e.x0+5).attr(`y`,e.y0+30).text(J(e.value??0)),{size:10,mono:!0,fill:N.bg}),P(o.append(`text`).attr(`x`,e.x0+5).attr(`y`,e.y0+42).text(`${ub(e.data.share??null)}?`),{size:9.5,mono:!0,fill:N.bg})):t>=32&&n>=22&&P(o.append(`text`).attr(`x`,e.x0+4).attr(`y`,e.y0+14).text(J(e.value??0)),{size:10,mono:!0,fill:N.bg})}P(X(r,`caption`).append(`text`).attr(`x`,0).attr(`y`,44+o+17).text(i<440?`Bogus shares: stocks + flows mixed (4,460)`:`Bogus shares: every tile mixes stocks and flows into one 4,460 box`),{size:10.5,fill:N.loss})}function o8(e,t){let n=C6(t),r=w6(t),i=document.createElement(`div`);i.className=`table-scroll`;let a=document.createElement(`table`);a.className=`data-table`,a.innerHTML=`
    <caption>
      Synthetic branch backlog &amp; quarterly flows (<code>backlog-flows.csv</code>).
      Accounting identity: Opening (stock) + New + Reopened − Completed − Withdrawn + Net transfers = Closing (stock).
    </caption>
    <thead>
      <tr>
        <th scope="col">Branch</th>
        <th scope="col">Opening<br><span style="font-weight:400;color:#595959">stock</span></th>
        <th scope="col">New cases<br><span style="font-weight:400;color:#595959">inflow</span></th>
        <th scope="col">Reopened<br><span style="font-weight:400;color:#595959">inflow</span></th>
        <th scope="col">Completed<br><span style="font-weight:400;color:#595959">outflow</span></th>
        <th scope="col">Withdrawn<br><span style="font-weight:400;color:#595959">outflow</span></th>
        <th scope="col">Net transfers<br><span style="font-weight:400;color:#595959">signed flow</span></th>
        <th scope="col">Closing<br><span style="font-weight:400;color:#595959">stock</span></th>
        <th scope="col">Net change<br><span style="font-weight:400;color:#595959">close − open</span></th>
      </tr>
    </thead>
    <tbody>
      ${r.map(e=>`<tr>
        <td>${e.branch}</td>
        <td>${J(e.openingBacklog)}</td>
        <td>${Y(e.newCases)}</td>
        <td>${Y(e.reopened)}</td>
        <td>${Y(-e.completed)}</td>
        <td>${Y(-e.withdrawn)}</td>
        <td>${Y(e.transfersNet)}</td>
        <td>${J(e.closingBacklog)}</td>
        <td>${Y(e.netChange)}</td>
      </tr>`).join(``)}
    </tbody>
    <tfoot>
      <tr>
        <td>Selected total (${r.length})</td>
        <td>${J(n.openingBacklog)}</td>
        <td>${Y(n.newCases)}</td>
        <td>${Y(n.reopened)}</td>
        <td>${Y(-n.completed)}</td>
        <td>${Y(-n.withdrawn)}</td>
        <td>${Y(n.transfersNet)}</td>
        <td>${J(n.closingBacklog)}</td>
        <td>${Y(n.netChange)}</td>
      </tr>
    </tfoot>
  `,i.appendChild(a),e.replaceChildren(i)}var s8=t({default:()=>rx}),c8=function(e){let t=e.trim().split(/\r?\n/).filter(e=>e.trim().length>0),n=t.shift()?.split(`,`).map(e=>e.trim());if(!n||n.join()!==b6.join())throw Error(`Unexpected CSV header: ${n?.join()}`);let r=new Set;return t.map((e,t)=>{let n=t+2,i=e.split(`,`).map(e=>e.trim());if(i.length!==8)throw Error(`Row ${n}: expected 8 cells, got ${i.length}`);let[a,o,s,c,l,u,d,f]=i;if(!a)throw Error(`Row ${n}: empty branch`);if(r.has(a))throw Error(`Row ${n}: duplicate branch ${a}`);r.add(a);let p={branch:a,openingBacklog:x6(o,n,`opening_backlog`,!1),newCases:x6(s,n,`new_cases`,!1),reopened:x6(c,n,`reopened`,!1),completed:x6(l,n,`completed`,!1),withdrawn:x6(u,n,`withdrawn`,!1),transfersNet:x6(d,n,`transfers_net`,!0),closingBacklog:x6(f,n,`closing_backlog`,!1)},m=p.openingBacklog+p.newCases+p.reopened-p.completed-p.withdrawn+p.transfersNet;if(m!==p.closingBacklog)throw Error(`Row ${n} (${a}): stock-flow mismatch — expected closing ${m}, got ${p.closingBacklog}`);return p})}(s6),l8=c8.map(e=>e.branch),u8=function(e){let t=e.trim().split(/\r?\n/).filter(e=>e.trim().length>0),n=ib(t.shift()??``);if(n.join()!==`step_id,label,kind,amount_millions`)throw Error(`Unexpected real CSV header: ${n.join()}`);let r=[],i=0;for(let e=0;e<t.length;e++){let[n,a,o,s]=ib(t[e]);if(!n||!a||!o||s===void 0)throw Error(`Row ${e+2}: malformed real CSV row`);if(o!==`stock`&&o!==`inflow`&&o!==`outflow`)throw Error(`Row ${e+2}: invalid kind "${o}"`);let c=Number(s);if(!Number.isInteger(c))throw Error(`Row ${e+2}: invalid integer "${s}"`);let l=ab[n]??a;if(o===`stock`){if(r.length===0)i=c;else if(i!==c)throw Error(`Real CSV reconciliation mismatch: running ${i} != closing ${c}`);r.push({stepId:n,label:a,shortLabel:l,kind:o,amountMillions:c,start:0,end:c})}else{let e=i;i+=c,r.push({stepId:n,label:a,shortLabel:l,kind:o,amountMillions:c,start:e,end:i})}}return r}(v6),d8=`Synthetic teaching fixture (chapters/5-where-did-the-total-go/data/backlog-flows.csv). Stocks are point-in-time open-case balances; flows are quarterly movements.`,f8={branches:[]};function p8(){return S6(c8,f8.branches)}function m8(e,t,n,r,i){let a=document.createElement(`div`);a.className=`seg`,a.setAttribute(`role`,`group`),a.setAttribute(`aria-label`,e);let o=[];for(let e of t){let t=document.createElement(`button`);t.type=`button`,t.textContent=e.label,t.setAttribute(`aria-pressed`,String(n()===e.value)),t.addEventListener(`click`,()=>{if(n()!==e.value){r(e.value);for(let e of o)e.setAttribute(`aria-pressed`,String(e===t));i()}}),o.push(t),a.appendChild(t)}return a}function h8(e,t,n){let r=document.createElement(`div`);e(r,{width:800,static:!0});let i=r.querySelector(`svg`);return i?hm(i,t,n,d8):``}var g8={slug:`waterfall`,renderMain(e,t){Tb(e,p8(),t)},renderFlawed(e,t){Eb(e,c8,t)},renderFixed(e,t){Tb(e,c8,t)},flawedCaption:`Closing backlog (910) is floated as an extra inflow on top of the running balance, falsely doubling the ending total to 1,820.`,fixedCaption:`Opening (700) and closing (910) stocks are anchored at zero in solid ink; only quarterly inflows and outflows float between them.`,altText(){let e=p8(),t=C6(e),n=e.length===4?`all four branches`:e.map(e=>e.branch).join(`, `),r=t.transfersNet===0?``:` and ${Y(t.transfersNet)} net transfers`;return`A waterfall chart for ${n} starts at an opening backlog stock of ${J(t.openingBacklog)} cases, adds ${J(t.newCases)} new cases and ${J(t.reopened)} reopened cases (peaking at ${J(t.peakRunningBalance)}), subtracts ${J(t.completed)} completed and ${J(t.withdrawn)} withdrawn cases${r}, and lands on a grounded closing backlog stock of ${J(t.closingBacklog)} cases (${Y(t.netChange)} net).`},summary(){let e=p8(),t=C6(e);return e.length===4?`Across all four branches, internal transfers cancel to 0 (+25 Alder, +25 Dune, −10 Birch, −40 Cedar). Opening backlog of ${J(t.openingBacklog)} rose by ${Y(t.netChange)} (+30%) to ${J(t.closingBacklog)} because ${J(t.totalInflows)} inflows exceeded ${J(t.totalOutflows)} outflows.`:`For ${e.map(e=>e.branch).join(`, `)}, opening backlog of ${J(t.openingBacklog)} moved by ${Y(t.netChange)} to ${J(t.closingBacklog)} (${J(t.totalInflows)} inflows, ${J(t.totalOutflows)} outflows, ${Y(t.transfersNet)} net transfers).`},renderTable(e){o8(e,p8())},downloads:[{label:`Data (CSV, raw)`,filename:`backlog-flows.csv`,mime:`text/csv;charset=utf-8`,content:()=>s6},{label:`Chart (SVG)`,filename:`waterfall-backlog-flows.svg`,mime:`image/svg+xml;charset=utf-8`,content:()=>h8((e,t)=>Tb(e,p8(),t),`Waterfall chart: quarterly open-case backlog bridge`,g8.altText())},{label:`D3 example (HTML)`,filename:`waterfall-d3.html`,mime:`text/html`,content:()=>c6},{label:`Python example`,filename:`waterfall.py`,mime:`text/x-python`,content:()=>l6},{label:`Excel steps`,filename:`waterfall-excel-steps.md`,mime:`text/markdown`,content:()=>u6}]},_8=`outflows`,v8={slug:`stacked-bar`,controls(e){return[m8(`Flow direction`,[{value:`outflows`,label:`Outflows (closed)`},{value:`inflows`,label:`Inflows (entering)`}],()=>_8,e=>{_8=e},e)]},renderMain(e,t){t8(e,p8(),_8,t)},renderFlawed(e,t){n8(e,c8,t)},renderFixed(e,t){r8(e,c8,t)},flawedCaption:`Stacking opening and closing backlog snapshots produces phantom sums (Cedar 1,080; network 1,610) and hides Birch's drop.`,fixedCaption:`Unstacking the two snapshots onto a shared zero baseline shows Cedar growing (+160) and Birch shrinking (−10) without inventing a sum.`,altText(){let e=eb(p8(),_8),t=e.reduce((e,t)=>e+t.total,0),n=_8===`outflows`?`quarterly outflows (completed plus withdrawn)`:`quarterly inflows (new plus reopened)`,r=e.map(e=>`${e.branch} ${J(e.total)}`).join(`, `);return`A horizontal stacked bar chart of ${n}, starting at zero and sorted descending, sums to ${J(t)} cases: ${r}.`},summary(){let e=eb(p8(),_8),t=e.reduce((e,t)=>e+t.total,0),n=e[0];if(!n)return``;let r=t>0?n.total/t:null;return _8===`outflows`?`Every bar stacks mutually exclusive outflows during the same quarter (completed + withdrawn = ${J(t)} closed cases). ${n.branch} accounts for ${ub(r)} of selected outflows (${J(n.total)}).`:`Every bar stacks mutually exclusive inflows during the same quarter (new + reopened = ${J(t)} entering cases). ${n.branch} accounts for ${ub(r)} of selected inflows (${J(n.total)}).`},renderTable(e){o8(e,p8())},downloads:[{label:`Data (CSV, raw)`,filename:`backlog-flows.csv`,mime:`text/csv;charset=utf-8`,content:()=>s6},{label:`Chart (SVG)`,filename:`stacked-bar-backlog-flows.svg`,mime:`image/svg+xml;charset=utf-8`,content:()=>h8((e,t)=>t8(e,p8(),_8,t),`Stacked bar chart: quarterly ${_8} by branch`,v8.altText())},{label:`D3 example (HTML)`,filename:`stacked-bar-d3.html`,mime:`text/html`,content:()=>d6},{label:`Python example`,filename:`stacked-bar.py`,mime:`text/x-python`,content:()=>f6},{label:`Excel steps`,filename:`stacked-bar-excel-steps.md`,mime:`text/markdown`,content:()=>p6}]},y8=`outflows`,b8={slug:`treemap`,controls(e){return[m8(`Whole to partition`,[{value:`outflows`,label:`Outflows (1,320)`},{value:`closing`,label:`Closing stock (910)`}],()=>y8,e=>{y8=e},e)]},renderMain(e,t){i8(e,p8(),y8,t)},renderFlawed(e,t){a8(e,c8,t)},renderFixed(e,t){(function(e,t,n){i8(e,t,`closing`,n)})(e,c8,t)},flawedCaption:`Mixing opening stock, closing stock, inflows, and outflows in one treemap invents a 4,460-case whole with nonsensical shares.`,fixedCaption:`Restricting the treemap to one end-of-quarter stock snapshot (910 open cases) makes every tile a true share of a real whole.`,altText(){let e=nb(p8(),y8);if(y8===`closing`){let t=e.items.map(e=>`${e.label} ${J(e.value)} (${ub(e.share)})`).join(`, `);return`A treemap of closing backlog stock (${J(e.total)} open cases) partitions the rectangle by branch: ${t}.`}let t=new Map;for(let n of e.items)t.set(n.group,(t.get(n.group)??0)+n.value);let n=[...t.entries()].map(([t,n])=>`${t} ${J(n)} (${ub(e.total>0?n/e.total:null)})`).join(`, `);return`A two-level treemap of quarterly outflows (${J(e.total)} closed cases, split into completed and withdrawn) partitions the rectangle by branch: ${n}.`},summary(){let e=nb(p8(),y8);if(y8===`closing`){let t=e.items[0];return`Total area equals ${J(e.total)} open cases at quarter end (a single stock snapshot). ${t?`${t.label} holds ${ub(t.share)} (${J(t.value)}) of the selected closing backlog.`:``}`}return`Total area equals ${J(e.total)} closed cases during the quarter (completed plus withdrawn outflows only). Every tile is a flow out, so areas add up to 100% of quarterly closures.`},renderTable(e){o8(e,p8())},downloads:[{label:`Data (CSV, raw)`,filename:`backlog-flows.csv`,mime:`text/csv;charset=utf-8`,content:()=>s6},{label:`Chart (SVG)`,filename:`treemap-backlog-flows.svg`,mime:`image/svg+xml;charset=utf-8`,content:()=>h8((e,t)=>i8(e,p8(),y8,t),`Treemap: ${y8===`closing`?`closing backlog stock`:`quarterly outflows`}`,b8.altText())},{label:`D3 example (HTML)`,filename:`treemap-d3.html`,mime:`text/html`,content:()=>m6},{label:`Python example`,filename:`treemap.py`,mime:`text/x-python`,content:()=>h6},{label:`Excel steps`,filename:`treemap-excel-steps.md`,mime:`text/markdown`,content:()=>g6}]},x8=u8[0].amountMillions,S8=u8[u8.length-1].amountMillions,C8=u8.find(e=>e.stepId===`debt_issues`).amountMillions,w8=u8.find(e=>e.stepId===`tax_deposits`).amountMillions,T8=u8.find(e=>e.stepId===`other_deposits`).amountMillions,E8=Math.abs(u8.find(e=>e.stepId===`debt_redemptions`).amountMillions),ex=C8+w8+T8,tx=u8.filter(e=>e.kind===`outflow`).reduce((e,t)=>e+Math.abs(t.amountMillions),0),nx=S8-x8,rx={chapter:5,slug:`where-did-the-total-go`,entries:[g8,v8,b8],real:{title:`Does it happen with real numbers?`,lede:`U.S. Treasury General Account operating cash balance and monthly cash flows in April 2025 ($ billions), where trillions in debt turnover dwarf the net change in cash.`,renderMain(e,t){e8(e,u8,t)},altText(){return`A waterfall chart of the U.S. Treasury General Account in April 2025 starts at ${db(x8)} on April 1, rises by ${fb(C8)} in public debt issues, ${fb(w8)} in tax deposits, and ${fb(T8)} in other deposits, falls by ${fb(-E8)} in public debt redemptions plus benefits and other outlays totaling ${db(tx)} in withdrawals, and finishes at a grounded closing balance of ${db(S8)} on April 30 (${fb(nx)} net).`},finding(){return`In April 2025, the U.S. Treasury started the month with ${db(x8)} in its operating cash account, took in ${db(ex)} in gross deposits, paid out ${db(tx)} in gross withdrawals, and closed at ${db(S8)} — a net cash gain of ${fb(nx)} (+67%). Nearly three-quarters of those gross flows were maturing public debt rolling over (${db(C8)} issued versus ${db(E8)} redeemed), while ${db(w8)} in April tax deposits financed federal outlays and rebuilt the cash buffer. Treating gross deposits as cash on hand, or stacking April 1 and April 30 balances with monthly flows, would distort the federal cash position by trillions of dollars.`},source:{Dataset:`Daily Treasury Statement (Tables I & II: Operating Cash Balance; Deposits and Withdrawals of Operating Cash), April 30, 2025 (MTD)`,Source:`<a href="https://fiscaldata.treasury.gov/datasets/daily-treasury-statement/operating-cash-balance">fiscaldata.treasury.gov — Daily Treasury Statement</a>`,Retrieved:`18 December 2026`,Licence:`U.S. Federal Government Public Domain (17 U.S.C. § 105). Source: U.S. Department of the Treasury, Bureau of the Fiscal Service, Daily Treasury Statement (April 30, 2025), via Fiscal Data.`,Fields:`Stocks = TGA Opening Balance (April 1) and Closing Balance (April 30) from Table I. Flows = month-to-date Deposits (public debt issues, tax deposits, other deposits) and Withdrawals (public debt redemptions, SSA/HHS/VA benefits, refunds and other outlays) from Table II, in $ millions.`,Selection:`April 2025 (April 1–30, 2025), the U.S. individual and corporate tax-filing month when tax inflows peak alongside routine short-term Treasury debt rollovers.`,Cleaning:`<code>chapters/5-where-did-the-total-go/real/fetch_and_clean.py</code> downloads both CSVs, verifies pinned SHA-256 hashes, groups Table II categories, checks exact reconciliation, and writes <code>us_treasury_tga_april_2025.csv</code> byte for byte.`,Caveat:`Cash-basis operating account movements, not the federal budget deficit/surplus (which excludes debt principal turnover). Individual Table II deposit lines are rounded to $1M and sum to $3,581,393M versus Table I's published $3,581,394M; Other deposits absorbs that $1M published rounding residual so the bridge reconciles exactly.`},downloads:[{label:`Real data (CSV, cleaned)`,filename:`us_treasury_tga_april_2025.csv`,mime:`text/csv;charset=utf-8`,content:()=>v6},{label:`Cleaning script (Python)`,filename:`fetch_and_clean.py`,mime:`text/x-python;charset=utf-8`,content:()=>_6}]},stateBar:function(e){let t=document.createElement(`div`);t.className=`statebar`;let n=document.createElement(`fieldset`);n.className=`chips`;let r=document.createElement(`legend`);r.textContent=`Branches`,n.appendChild(r);let i=document.createElement(`p`);i.className=`statebar-note`,i.setAttribute(`aria-live`,`polite`);let a=[];for(let t of l8){let r=document.createElement(`label`);r.className=`chip`;let o=document.createElement(`input`);o.type=`checkbox`,o.checked=f8.branches.length===0||f8.branches.includes(t);let s=document.createElement(`span`);s.textContent=t,o.addEventListener(`change`,()=>{let t=a.filter(e=>e.checked).map(e=>e.dataset.branch);if(t.length===0){o.checked=!0,i.textContent=`Keep at least one branch selected.`;return}f8.branches=t.length===l8.length?[]:t;let n=C6(p8());i.textContent=n.transfersNet===0?``:`Subset selected (${t.join(`, `)}): Net transfers (${Y(n.transfersNet)}) no longer cancel to zero, so the waterfall adds a Net transfers step.`,e()}),o.dataset.branch=t,a.push(o),r.appendChild(o),r.appendChild(s),n.appendChild(r)}return t.appendChild(n),t.appendChild(i),t}},ix=`respondent_id,branch,score
S0001,Alder,5
S0002,Alder,10
S0003,Alder,8
S0004,Alder,8
S0005,Alder,7
S0006,Alder,10
S0007,Alder,5
S0008,Alder,8
S0009,Alder,8
S0010,Alder,9
S0011,Alder,10
S0012,Alder,6
S0013,Alder,8
S0014,Alder,7
S0015,Alder,7
S0016,Alder,9
S0017,Alder,9
S0018,Alder,7
S0019,Alder,7
S0020,Alder,10
S0021,Alder,6
S0022,Alder,7
S0023,Alder,7
S0024,Alder,7
S0025,Alder,10
S0026,Alder,8
S0027,Alder,10
S0028,Alder,6
S0029,Alder,6
S0030,Alder,9
S0031,Alder,3
S0032,Alder,5
S0033,Alder,6
S0034,Alder,9
S0035,Alder,8
S0036,Alder,7
S0037,Alder,9
S0038,Alder,8
S0039,Alder,5
S0040,Alder,9
S0041,Alder,9
S0042,Alder,8
S0043,Alder,4
S0044,Alder,5
S0045,Alder,9
S0046,Alder,5
S0047,Alder,10
S0048,Alder,10
S0049,Alder,7
S0050,Alder,5
S0051,Alder,4
S0052,Alder,8
S0053,Alder,8
S0054,Alder,10
S0055,Alder,6
S0056,Alder,9
S0057,Alder,10
S0058,Alder,9
S0059,Alder,10
S0060,Alder,7
S0061,Alder,6
S0062,Alder,5
S0063,Alder,7
S0064,Alder,9
S0065,Alder,5
S0066,Alder,8
S0067,Alder,10
S0068,Alder,7
S0069,Alder,6
S0070,Alder,7
S0071,Alder,10
S0072,Alder,7
S0073,Alder,8
S0074,Alder,9
S0075,Alder,7
S0076,Alder,8
S0077,Alder,8
S0078,Alder,8
S0079,Alder,7
S0080,Alder,8
S0081,Alder,4
S0082,Alder,8
S0083,Alder,9
S0084,Alder,7
S0085,Alder,9
S0086,Alder,5
S0087,Alder,9
S0088,Alder,10
S0089,Alder,10
S0090,Alder,6
S0091,Alder,7
S0092,Alder,4
S0093,Alder,8
S0094,Alder,9
S0095,Alder,7
S0096,Alder,8
S0097,Alder,8
S0098,Alder,8
S0099,Alder,9
S0100,Alder,6
S0101,Alder,5
S0102,Alder,6
S0103,Alder,8
S0104,Alder,6
S0105,Alder,8
S0106,Alder,10
S0107,Alder,7
S0108,Alder,7
S0109,Alder,9
S0110,Alder,9
S0111,Alder,9
S0112,Alder,5
S0113,Alder,9
S0114,Alder,6
S0115,Alder,8
S0116,Alder,8
S0117,Alder,8
S0118,Alder,8
S0119,Alder,10
S0120,Alder,8
S0121,Alder,5
S0122,Alder,5
S0123,Alder,9
S0124,Alder,6
S0125,Alder,8
S0126,Alder,5
S0127,Alder,10
S0128,Alder,10
S0129,Alder,8
S0130,Alder,10
S0131,Alder,4
S0132,Alder,8
S0133,Alder,6
S0134,Alder,7
S0135,Alder,7
S0136,Alder,8
S0137,Alder,6
S0138,Alder,9
S0139,Alder,9
S0140,Alder,5
S0141,Alder,7
S0142,Alder,7
S0143,Alder,5
S0144,Alder,6
S0145,Alder,5
S0146,Alder,6
S0147,Alder,10
S0148,Alder,9
S0149,Alder,6
S0150,Alder,7
S0151,Birch,10
S0152,Birch,6
S0153,Birch,5
S0154,Birch,7
S0155,Birch,6
S0156,Birch,5
S0157,Birch,6
S0158,Birch,8
S0159,Birch,10
S0160,Birch,7
S0161,Birch,10
S0162,Birch,7
S0163,Cedar,5
S0164,Cedar,8
S0165,Cedar,8
S0166,Cedar,6
S0167,Cedar,3
S0168,Cedar,7
S0169,Cedar,10
S0170,Cedar,7
S0171,Cedar,8
S0172,Cedar,5
S0173,Cedar,8
S0174,Cedar,10
S0175,Cedar,8
S0176,Cedar,3
S0177,Cedar,10
S0178,Cedar,8
S0179,Cedar,8
S0180,Cedar,5
S0181,Cedar,10
S0182,Cedar,8
S0183,Cedar,6
S0184,Cedar,8
S0185,Cedar,7
S0186,Cedar,3
S0187,Cedar,8
S0188,Cedar,3
S0189,Cedar,5
S0190,Cedar,6
S0191,Cedar,7
S0192,Cedar,6
S0193,Cedar,7
S0194,Cedar,10
S0195,Cedar,6
S0196,Cedar,9
S0197,Cedar,5
S0198,Cedar,3
S0199,Cedar,7
S0200,Cedar,6
S0201,Cedar,5
S0202,Cedar,10
S0203,Cedar,7
S0204,Cedar,9
S0205,Cedar,8
S0206,Cedar,9
S0207,Cedar,8
S0208,Cedar,4
S0209,Cedar,5
S0210,Cedar,6
S0211,Cedar,7
S0212,Cedar,8
S0213,Cedar,9
S0214,Cedar,10
S0215,Cedar,7
S0216,Cedar,10
S0217,Cedar,3
S0218,Cedar,8
S0219,Cedar,8
S0220,Cedar,8
S0221,Cedar,4
S0222,Cedar,5
S0223,Cedar,6
S0224,Cedar,7
S0225,Cedar,9
S0226,Cedar,6
S0227,Cedar,9
S0228,Cedar,7
S0229,Cedar,5
S0230,Cedar,8
S0231,Cedar,5
S0232,Cedar,2
S0233,Cedar,9
S0234,Cedar,6
S0235,Cedar,8
S0236,Cedar,6
S0237,Cedar,6
S0238,Cedar,8
S0239,Cedar,8
S0240,Cedar,9
S0241,Cedar,6
S0242,Cedar,6
S0243,Cedar,9
S0244,Cedar,6
S0245,Cedar,5
S0246,Cedar,7
S0247,Cedar,8
S0248,Cedar,10
S0249,Cedar,10
S0250,Cedar,5
S0251,Cedar,8
S0252,Cedar,2
S0253,Cedar,10
S0254,Cedar,3
S0255,Cedar,7
S0256,Cedar,7
S0257,Cedar,4
S0258,Cedar,7
S0259,Cedar,9
S0260,Cedar,5
S0261,Cedar,6
S0262,Cedar,7
S0263,Cedar,7
S0264,Cedar,4
S0265,Cedar,4
S0266,Cedar,7
S0267,Cedar,10
S0268,Cedar,8
S0269,Cedar,7
S0270,Cedar,5
S0271,Cedar,8
S0272,Cedar,8
S0273,Cedar,9
S0274,Cedar,5
S0275,Cedar,7
S0276,Cedar,5
S0277,Cedar,8
S0278,Cedar,9
S0279,Cedar,9
S0280,Cedar,4
S0281,Cedar,6
S0282,Cedar,10
S0283,Cedar,5
S0284,Cedar,7
S0285,Cedar,5
S0286,Cedar,8
S0287,Cedar,8
S0288,Cedar,10
S0289,Cedar,5
S0290,Cedar,7
S0291,Cedar,8
S0292,Cedar,7
S0293,Cedar,7
S0294,Cedar,5
S0295,Cedar,7
S0296,Cedar,6
S0297,Cedar,9
S0298,Cedar,6
S0299,Cedar,8
S0300,Cedar,10
S0301,Cedar,9
S0302,Cedar,10
S0303,Cedar,6
S0304,Cedar,5
S0305,Cedar,8
S0306,Cedar,4
S0307,Cedar,7
S0308,Cedar,8
S0309,Cedar,9
S0310,Cedar,6
S0311,Cedar,9
S0312,Cedar,6
S0313,Cedar,8
S0314,Cedar,4
S0315,Cedar,5
S0316,Cedar,8
S0317,Cedar,7
S0318,Cedar,8
S0319,Cedar,9
S0320,Cedar,10
S0321,Cedar,5
S0322,Cedar,9
S0323,Cedar,8
S0324,Cedar,7
S0325,Cedar,7
S0326,Cedar,9
S0327,Cedar,7
S0328,Cedar,5
S0329,Cedar,6
S0330,Cedar,6
S0331,Cedar,9
S0332,Cedar,7
S0333,Cedar,6
S0334,Cedar,3
S0335,Cedar,7
S0336,Cedar,6
S0337,Cedar,8
S0338,Cedar,8
S0339,Cedar,5
S0340,Cedar,6
S0341,Cedar,8
S0342,Cedar,7
S0343,Cedar,4
S0344,Cedar,5
S0345,Cedar,1
S0346,Cedar,10
S0347,Cedar,7
S0348,Cedar,7
S0349,Cedar,9
S0350,Cedar,10
S0351,Cedar,7
S0352,Cedar,10
S0353,Cedar,5
S0354,Cedar,5
S0355,Cedar,6
S0356,Cedar,10
S0357,Cedar,4
S0358,Cedar,9
S0359,Cedar,8
S0360,Cedar,8
S0361,Cedar,3
S0362,Cedar,5
S0363,Cedar,2
S0364,Cedar,2
S0365,Cedar,8
S0366,Cedar,8
S0367,Cedar,9
S0368,Cedar,4
S0369,Cedar,9
S0370,Cedar,6
S0371,Cedar,7
S0372,Cedar,7
S0373,Cedar,6
S0374,Cedar,7
S0375,Cedar,8
S0376,Cedar,7
S0377,Cedar,5
S0378,Cedar,7
S0379,Cedar,7
S0380,Cedar,9
S0381,Cedar,3
S0382,Cedar,4
S0383,Cedar,10
S0384,Cedar,5
S0385,Cedar,10
S0386,Cedar,10
S0387,Cedar,10
S0388,Cedar,9
S0389,Cedar,6
S0390,Cedar,4
S0391,Cedar,4
S0392,Cedar,9
S0393,Cedar,8
S0394,Cedar,9
S0395,Cedar,5
S0396,Cedar,6
S0397,Cedar,9
S0398,Cedar,7
S0399,Cedar,3
S0400,Cedar,6
S0401,Cedar,7
S0402,Cedar,9
S0403,Cedar,7
S0404,Cedar,10
S0405,Cedar,6
S0406,Cedar,7
S0407,Cedar,10
S0408,Cedar,7
S0409,Cedar,10
S0410,Cedar,9
S0411,Cedar,7
S0412,Cedar,10
S0413,Cedar,6
S0414,Cedar,5
S0415,Cedar,7
S0416,Cedar,10
S0417,Cedar,9
S0418,Cedar,8
S0419,Cedar,3
S0420,Cedar,10
S0421,Cedar,4
S0422,Cedar,9
S0423,Cedar,10
S0424,Cedar,7
S0425,Cedar,7
S0426,Cedar,6
S0427,Cedar,6
S0428,Cedar,10
S0429,Cedar,10
S0430,Cedar,9
S0431,Cedar,6
S0432,Cedar,10
S0433,Cedar,10
S0434,Cedar,7
S0435,Cedar,4
S0436,Cedar,9
S0437,Cedar,9
S0438,Cedar,7
S0439,Cedar,4
S0440,Cedar,5
S0441,Cedar,9
S0442,Cedar,8
S0443,Cedar,10
S0444,Cedar,9
S0445,Cedar,4
S0446,Cedar,8
S0447,Cedar,8
S0448,Cedar,9
S0449,Cedar,10
S0450,Cedar,8
S0451,Cedar,8
S0452,Cedar,6
S0453,Cedar,5
S0454,Cedar,7
S0455,Cedar,5
S0456,Cedar,7
S0457,Cedar,10
S0458,Cedar,6
S0459,Cedar,8
S0460,Cedar,8
S0461,Cedar,6
S0462,Cedar,6
S0463,Cedar,8
S0464,Cedar,10
S0465,Cedar,6
S0466,Cedar,7
S0467,Cedar,7
S0468,Cedar,6
S0469,Cedar,6
S0470,Cedar,5
S0471,Cedar,7
S0472,Cedar,7
S0473,Cedar,4
S0474,Cedar,5
S0475,Cedar,7
S0476,Cedar,6
S0477,Cedar,10
S0478,Cedar,10
S0479,Cedar,8
S0480,Cedar,3
S0481,Cedar,7
S0482,Cedar,6
S0483,Cedar,9
S0484,Cedar,10
S0485,Cedar,6
S0486,Cedar,7
S0487,Cedar,6
S0488,Cedar,7
S0489,Cedar,9
S0490,Cedar,10
S0491,Cedar,9
S0492,Cedar,5
S0493,Cedar,8
S0494,Cedar,7
S0495,Cedar,5
S0496,Cedar,3
S0497,Cedar,6
S0498,Cedar,8
S0499,Cedar,3
S0500,Cedar,8
S0501,Cedar,5
S0502,Cedar,8
S0503,Cedar,6
S0504,Cedar,7
S0505,Cedar,7
S0506,Cedar,9
S0507,Cedar,10
S0508,Cedar,7
S0509,Cedar,7
S0510,Cedar,8
S0511,Cedar,8
S0512,Cedar,6
S0513,Cedar,5
S0514,Cedar,10
S0515,Cedar,8
S0516,Cedar,10
S0517,Cedar,6
S0518,Cedar,6
S0519,Cedar,5
S0520,Cedar,6
S0521,Cedar,8
S0522,Cedar,8
S0523,Cedar,8
S0524,Cedar,6
S0525,Cedar,5
S0526,Cedar,9
S0527,Cedar,9
S0528,Cedar,7
S0529,Cedar,5
S0530,Cedar,5
S0531,Cedar,10
S0532,Cedar,6
S0533,Cedar,9
S0534,Cedar,6
S0535,Cedar,8
S0536,Cedar,6
S0537,Cedar,3
S0538,Cedar,7
S0539,Cedar,7
S0540,Cedar,10
S0541,Cedar,10
S0542,Cedar,6
S0543,Cedar,4
S0544,Cedar,5
S0545,Cedar,7
S0546,Cedar,8
S0547,Cedar,8
S0548,Cedar,6
S0549,Cedar,7
S0550,Cedar,7
S0551,Cedar,10
S0552,Cedar,7
S0553,Cedar,6
S0554,Cedar,3
S0555,Cedar,8
S0556,Cedar,6
S0557,Cedar,6
S0558,Cedar,4
S0559,Cedar,6
S0560,Cedar,5
S0561,Cedar,6
S0562,Cedar,6
S0563,Dune,10
S0564,Dune,4
S0565,Dune,1
S0566,Dune,8
S0567,Dune,0
S0568,Dune,5
S0569,Dune,7
S0570,Dune,3
S0571,Dune,3
S0572,Dune,8
S0573,Dune,4
S0574,Dune,6
S0575,Dune,5
S0576,Dune,5
S0577,Dune,9
S0578,Dune,10
S0579,Dune,7
S0580,Dune,6
S0581,Dune,6
S0582,Dune,8
S0583,Dune,3
S0584,Dune,9
S0585,Dune,6
S0586,Dune,8
S0587,Dune,3
S0588,Dune,5
S0589,Dune,3
S0590,Dune,10
S0591,Dune,5
S0592,Dune,6
S0593,Dune,7
S0594,Dune,7
S0595,Dune,7
S0596,Dune,6
S0597,Dune,6
S0598,Dune,7
S0599,Dune,6
S0600,Dune,4
S0601,Dune,7
S0602,Dune,4
S0603,Dune,5
S0604,Dune,4
S0605,Dune,3
S0606,Dune,4
S0607,Dune,7
S0608,Dune,10
S0609,Dune,3
S0610,Dune,8
S0611,Dune,7
S0612,Dune,7
S0613,Dune,7
S0614,Dune,10
S0615,Dune,8
S0616,Dune,7
S0617,Dune,8
S0618,Dune,4
S0619,Dune,6
S0620,Dune,6
S0621,Dune,7
S0622,Dune,10
`,ax=`response_id,month,score
M0001,2024-01,7
M0002,2024-01,7
M0003,2024-01,5
M0004,2024-01,8
M0005,2024-01,9
M0006,2024-01,5
M0007,2024-01,5
M0008,2024-01,7
M0009,2024-01,6
M0010,2024-01,7
M0011,2024-01,7
M0012,2024-01,6
M0013,2024-01,6
M0014,2024-01,6
M0015,2024-01,6
M0016,2024-01,4
M0017,2024-01,6
M0018,2024-01,10
M0019,2024-01,5
M0020,2024-01,8
M0021,2024-01,9
M0022,2024-01,8
M0023,2024-01,7
M0024,2024-01,7
M0025,2024-01,8
M0026,2024-01,5
M0027,2024-01,4
M0028,2024-01,6
M0029,2024-01,7
M0030,2024-01,9
M0031,2024-01,5
M0032,2024-01,4
M0033,2024-01,8
M0034,2024-01,5
M0035,2024-02,9
M0036,2024-02,4
M0037,2024-02,6
M0038,2024-02,9
M0039,2024-02,6
M0040,2024-02,4
M0041,2024-02,7
M0042,2024-02,6
M0043,2024-02,6
M0044,2024-02,7
M0045,2024-02,2
M0046,2024-02,8
M0047,2024-02,9
M0048,2024-02,9
M0049,2024-02,7
M0050,2024-02,10
M0051,2024-02,7
M0052,2024-02,6
M0053,2024-02,6
M0054,2024-02,3
M0055,2024-02,4
M0056,2024-02,2
M0057,2024-02,6
M0058,2024-02,6
M0059,2024-02,7
M0060,2024-02,5
M0061,2024-02,8
M0062,2024-02,5
M0063,2024-02,6
M0064,2024-02,7
M0065,2024-02,8
M0066,2024-02,7
M0067,2024-03,4
M0068,2024-03,6
M0069,2024-03,10
M0070,2024-03,8
M0071,2024-03,6
M0072,2024-03,7
M0073,2024-03,5
M0074,2024-03,10
M0075,2024-03,4
M0076,2024-03,7
M0077,2024-03,6
M0078,2024-03,8
M0079,2024-03,10
M0080,2024-03,9
M0081,2024-03,10
M0082,2024-03,9
M0083,2024-03,10
M0084,2024-03,5
M0085,2024-03,8
M0086,2024-03,8
M0087,2024-03,7
M0088,2024-03,10
M0089,2024-03,10
M0090,2024-03,6
M0091,2024-04,7
M0092,2024-04,8
M0093,2024-04,10
M0094,2024-04,7
M0095,2024-04,7
M0096,2024-04,9
M0097,2024-04,8
M0098,2024-04,6
M0099,2024-04,7
M0100,2024-04,5
M0101,2024-04,8
M0102,2024-04,5
M0103,2024-04,9
M0104,2024-04,4
M0105,2024-04,10
M0106,2024-04,8
M0107,2024-04,7
M0108,2024-04,5
M0109,2024-04,6
M0110,2024-04,6
M0111,2024-04,10
M0112,2024-04,4
M0113,2024-04,3
M0114,2024-04,10
M0115,2024-04,5
M0116,2024-05,8
M0117,2024-05,7
M0118,2024-05,6
M0119,2024-05,4
M0120,2024-05,7
M0121,2024-05,9
M0122,2024-05,4
M0123,2024-05,5
M0124,2024-05,6
M0125,2024-05,5
M0126,2024-05,8
M0127,2024-05,6
M0128,2024-05,6
M0129,2024-05,4
M0130,2024-05,9
M0131,2024-05,9
M0132,2024-05,4
M0133,2024-05,10
M0134,2024-05,5
M0135,2024-05,9
M0136,2024-05,3
M0137,2024-05,6
M0138,2024-05,5
M0139,2024-05,5
M0140,2024-05,7
M0141,2024-05,5
M0142,2024-05,10
M0143,2024-05,6
M0144,2024-05,6
M0145,2024-05,7
M0146,2024-05,5
M0147,2024-05,9
M0148,2024-05,8
M0149,2024-05,5
M0150,2024-05,9
M0151,2024-05,7
M0152,2024-05,9
M0153,2024-06,8
M0154,2024-06,7
M0155,2024-06,5
M0156,2024-06,6
M0157,2024-06,9
M0158,2024-06,6
M0159,2024-06,5
M0160,2024-06,5
M0161,2024-06,5
M0162,2024-06,9
M0163,2024-06,6
M0164,2024-06,5
M0165,2024-06,5
M0166,2024-06,0
M0167,2024-06,10
M0168,2024-06,7
M0169,2024-06,6
M0170,2024-06,4
M0171,2024-06,5
M0172,2024-06,10
M0173,2024-06,5
M0174,2024-06,8
M0175,2024-06,4
M0176,2024-06,8
M0177,2024-06,8
M0178,2024-06,8
M0179,2024-06,7
M0180,2024-06,1
M0181,2024-06,9
M0182,2024-07,6
M0183,2024-07,3
M0184,2024-07,4
M0185,2024-07,8
M0186,2024-07,7
M0187,2024-07,6
M0188,2024-07,4
M0189,2024-07,8
M0190,2024-07,6
M0191,2024-07,6
M0192,2024-07,6
M0193,2024-07,3
M0194,2024-07,8
M0195,2024-07,6
M0196,2024-07,3
M0197,2024-07,5
M0198,2024-07,4
M0199,2024-07,4
M0200,2024-07,5
M0201,2024-07,5
M0202,2024-07,4
M0203,2024-07,8
M0204,2024-07,9
M0205,2024-07,7
M0206,2024-07,5
M0207,2024-08,8
M0208,2024-08,7
M0209,2024-08,3
M0210,2024-08,9
M0211,2024-08,8
M0212,2024-08,8
M0213,2024-08,4
M0214,2024-08,6
M0215,2024-08,5
M0216,2024-08,8
M0217,2024-08,7
M0218,2024-08,6
M0219,2024-08,6
M0220,2024-08,6
M0221,2024-08,4
M0222,2024-08,5
M0223,2024-08,7
M0224,2024-08,5
M0225,2024-08,6
M0226,2024-08,7
M0227,2024-08,7
M0228,2024-08,6
M0229,2024-08,8
M0230,2024-08,5
M0231,2024-08,5
M0232,2024-08,4
M0233,2024-08,8
M0234,2024-08,8
M0235,2024-08,6
M0236,2024-08,5
M0237,2024-08,7
M0238,2024-08,5
M0239,2024-08,5
M0240,2024-08,6
M0241,2024-08,5
M0242,2024-08,9
M0243,2024-08,5
M0244,2024-08,10
M0245,2024-08,7
M0246,2024-09,8
M0247,2024-09,9
M0248,2024-09,5
M0249,2024-09,10
M0250,2024-09,5
M0251,2024-09,5
M0252,2024-09,6
M0253,2024-09,9
M0254,2024-09,8
M0255,2024-09,8
M0256,2024-09,10
M0257,2024-09,6
M0258,2024-09,8
M0259,2024-09,6
M0260,2024-09,5
M0261,2024-09,5
M0262,2024-09,10
M0263,2024-09,8
M0264,2024-09,9
M0265,2024-09,5
M0266,2024-09,9
M0267,2024-09,5
M0268,2024-09,6
M0269,2024-09,9
M0270,2024-09,5
M0271,2024-09,10
M0272,2024-09,9
M0273,2024-09,9
M0274,2024-09,3
M0275,2024-09,7
M0276,2024-10,10
M0277,2024-10,7
M0278,2024-10,4
M0279,2024-10,3
M0280,2024-10,8
M0281,2024-10,7
M0282,2024-10,7
M0283,2024-10,9
M0284,2024-10,8
M0285,2024-10,8
M0286,2024-10,4
M0287,2024-10,7
M0288,2024-10,9
M0289,2024-10,7
M0290,2024-10,8
M0291,2024-10,8
M0292,2024-10,4
M0293,2024-10,8
M0294,2024-10,5
M0295,2024-10,7
M0296,2024-10,8
M0297,2024-10,7
M0298,2024-10,6
M0299,2024-10,6
M0300,2024-10,4
M0301,2024-10,6
M0302,2024-10,4
M0303,2024-10,5
M0304,2024-10,6
M0305,2024-10,4
M0306,2024-10,7
M0307,2024-10,8
M0308,2024-10,9
M0309,2024-11,9
M0310,2024-11,8
M0311,2024-11,8
M0312,2024-11,8
M0313,2024-11,3
M0314,2024-11,10
M0315,2024-11,6
M0316,2024-11,9
M0317,2024-11,3
M0318,2024-11,8
M0319,2024-11,7
M0320,2024-11,4
M0321,2024-11,6
M0322,2024-11,10
M0323,2024-11,5
M0324,2024-11,5
M0325,2024-11,10
M0326,2024-11,6
M0327,2024-11,8
M0328,2024-11,10
M0329,2024-11,8
M0330,2024-11,9
M0331,2024-11,7
M0332,2024-11,7
M0333,2024-12,8
M0334,2024-12,4
M0335,2024-12,7
M0336,2024-12,8
M0337,2024-12,7
M0338,2024-12,8
M0339,2024-12,5
M0340,2024-12,8
M0341,2024-12,5
M0342,2024-12,7
M0343,2024-12,8
M0344,2024-12,8
M0345,2024-12,6
M0346,2024-12,7
M0347,2024-12,5
M0348,2024-12,8
M0349,2024-12,9
M0350,2024-12,5
M0351,2024-12,4
M0352,2024-12,3
M0353,2024-12,10
M0354,2024-12,7
M0355,2024-12,4
M0356,2024-12,6
M0357,2024-12,8
M0358,2024-12,10
M0359,2025-01,6
M0360,2025-01,6
M0361,2025-01,6
M0362,2025-01,8
M0363,2025-01,9
M0364,2025-01,9
M0365,2025-01,5
M0366,2025-01,8
M0367,2025-01,10
M0368,2025-01,7
M0369,2025-01,8
M0370,2025-01,8
M0371,2025-01,9
M0372,2025-01,8
M0373,2025-01,9
M0374,2025-01,8
M0375,2025-01,8
M0376,2025-01,9
M0377,2025-01,6
M0378,2025-01,5
M0379,2025-01,10
M0380,2025-01,6
M0381,2025-01,10
M0382,2025-01,7
M0383,2025-01,5
M0384,2025-01,8
M0385,2025-01,6
M0386,2025-01,9
M0387,2025-01,4
M0388,2025-01,8
M0389,2025-01,9
M0390,2025-01,6
M0391,2025-01,9
M0392,2025-02,4
M0393,2025-02,10
M0394,2025-02,9
M0395,2025-02,4
M0396,2025-02,5
M0397,2025-02,8
M0398,2025-02,6
M0399,2025-02,5
M0400,2025-02,7
M0401,2025-02,5
M0402,2025-02,8
M0403,2025-02,5
M0404,2025-02,7
M0405,2025-02,8
M0406,2025-02,10
M0407,2025-02,9
M0408,2025-02,7
M0409,2025-02,7
M0410,2025-02,7
M0411,2025-02,5
M0412,2025-02,10
M0413,2025-02,9
M0414,2025-02,8
M0415,2025-02,4
M0416,2025-02,7
M0417,2025-02,10
M0418,2025-02,7
M0419,2025-02,10
M0420,2025-02,8
M0421,2025-02,8
M0422,2025-02,9
M0423,2025-02,9
M0424,2025-02,8
M0425,2025-02,10
M0426,2025-02,7
M0427,2025-03,9
M0428,2025-03,9
M0429,2025-03,6
M0430,2025-03,7
M0431,2025-03,8
M0432,2025-03,4
M0433,2025-03,10
M0434,2025-03,7
M0435,2025-03,8
M0436,2025-03,6
M0437,2025-03,9
M0438,2025-03,6
M0439,2025-03,7
M0440,2025-03,9
M0441,2025-03,7
M0442,2025-03,7
M0443,2025-03,7
M0444,2025-03,7
M0445,2025-03,9
M0446,2025-03,6
M0447,2025-03,8
M0448,2025-03,6
M0449,2025-03,10
M0450,2025-03,7
M0451,2025-03,5
M0452,2025-03,7
M0453,2025-03,9
M0454,2025-03,9
M0455,2025-03,10
M0456,2025-03,5
M0457,2025-03,6
M0458,2025-03,9
M0459,2025-03,4
M0460,2025-03,8
M0461,2025-03,5
M0462,2025-03,9
M0463,2025-03,7
M0464,2025-03,6
M0465,2025-04,5
M0466,2025-04,8
M0467,2025-04,7
M0468,2025-04,7
M0469,2025-04,9
M0470,2025-04,5
M0471,2025-04,5
M0472,2025-04,4
M0473,2025-04,7
M0474,2025-04,5
M0475,2025-04,10
M0476,2025-04,7
M0477,2025-04,2
M0478,2025-04,8
M0479,2025-04,6
M0480,2025-04,9
M0481,2025-04,8
M0482,2025-04,7
M0483,2025-04,5
M0484,2025-04,10
M0485,2025-04,6
M0486,2025-04,7
M0487,2025-04,5
M0488,2025-04,4
M0489,2025-04,7
M0490,2025-04,6
M0491,2025-04,3
M0492,2025-05,7
M0493,2025-05,6
M0494,2025-05,9
M0495,2025-05,10
M0496,2025-05,10
M0497,2025-05,10
M0498,2025-05,5
M0499,2025-05,8
M0500,2025-05,7
M0501,2025-05,9
M0502,2025-05,5
M0503,2025-05,9
M0504,2025-05,6
M0505,2025-05,6
M0506,2025-05,7
M0507,2025-05,3
M0508,2025-05,8
M0509,2025-05,7
M0510,2025-05,6
M0511,2025-05,8
M0512,2025-05,7
M0513,2025-05,2
M0514,2025-05,5
M0515,2025-05,9
M0516,2025-05,8
M0517,2025-05,6
M0518,2025-05,5
M0519,2025-05,8
M0520,2025-05,9
M0521,2025-05,10
M0522,2025-05,10
M0523,2025-06,6
M0524,2025-06,8
M0525,2025-06,10
M0526,2025-06,9
M0527,2025-06,6
M0528,2025-06,6
M0529,2025-06,10
M0530,2025-06,9
M0531,2025-06,7
M0532,2025-06,9
M0533,2025-06,9
M0534,2025-06,7
M0535,2025-06,7
M0536,2025-06,5
M0537,2025-06,6
M0538,2025-06,4
M0539,2025-06,8
M0540,2025-06,8
M0541,2025-06,7
M0542,2025-06,6
M0543,2025-06,6
M0544,2025-06,8
M0545,2025-06,6
M0546,2025-06,8
M0547,2025-06,8
M0548,2025-07,6
M0549,2025-07,7
M0550,2025-07,6
M0551,2025-07,5
M0552,2025-07,7
M0553,2025-07,8
M0554,2025-07,8
M0555,2025-07,10
M0556,2025-07,5
M0557,2025-07,8
M0558,2025-07,8
M0559,2025-07,7
M0560,2025-07,8
M0561,2025-07,9
M0562,2025-07,9
M0563,2025-07,5
M0564,2025-07,7
M0565,2025-07,9
M0566,2025-07,10
M0567,2025-07,6
M0568,2025-07,4
M0569,2025-07,6
M0570,2025-07,8
M0571,2025-07,8
M0572,2025-07,8
M0573,2025-07,7
M0574,2025-07,7
M0575,2025-07,7
M0576,2025-07,9
M0577,2025-08,5
M0578,2025-08,8
M0579,2025-08,8
M0580,2025-08,10
M0581,2025-08,7
M0582,2025-08,10
M0583,2025-08,7
M0584,2025-08,6
M0585,2025-08,7
M0586,2025-08,8
M0587,2025-08,6
M0588,2025-08,7
M0589,2025-08,5
M0590,2025-08,9
M0591,2025-08,8
M0592,2025-08,6
M0593,2025-08,7
M0594,2025-08,5
M0595,2025-08,6
M0596,2025-08,7
M0597,2025-08,6
M0598,2025-08,10
M0599,2025-08,10
M0600,2025-08,8
M0601,2025-08,5
M0602,2025-08,9
M0603,2025-08,7
M0604,2025-08,9
M0605,2025-08,5
M0606,2025-08,8
M0607,2025-08,7
M0608,2025-08,10
M0609,2025-09,10
M0610,2025-09,6
M0611,2025-09,7
M0612,2025-09,6
M0613,2025-09,8
M0614,2025-09,8
M0615,2025-09,8
M0616,2025-09,8
M0617,2025-09,6
M0618,2025-09,6
M0619,2025-09,7
M0620,2025-09,7
M0621,2025-09,8
M0622,2025-09,7
M0623,2025-09,8
M0624,2025-09,6
M0625,2025-09,5
M0626,2025-09,3
M0627,2025-09,6
M0628,2025-09,6
M0629,2025-09,1
M0630,2025-09,10
M0631,2025-09,7
M0632,2025-09,7
M0633,2025-09,7
M0634,2025-09,10
M0635,2025-09,10
M0636,2025-09,10
M0637,2025-09,7
M0638,2025-09,10
M0639,2025-09,10
M0640,2025-09,7
M0641,2025-09,7
M0642,2025-09,7
M0643,2025-10,8
M0644,2025-10,10
M0645,2025-10,5
M0646,2025-10,7
M0647,2025-10,7
M0648,2025-10,8
M0649,2025-10,7
M0650,2025-10,10
M0651,2025-10,6
M0652,2025-10,7
M0653,2025-10,7
M0654,2025-10,9
M0655,2025-10,8
M0656,2025-10,8
M0657,2025-10,7
M0658,2025-10,6
M0659,2025-10,7
M0660,2025-10,5
M0661,2025-10,9
M0662,2025-10,10
M0663,2025-10,9
M0664,2025-10,6
M0665,2025-10,8
M0666,2025-10,8
M0667,2025-10,6
M0668,2025-10,6
M0669,2025-10,10
M0670,2025-10,7
M0671,2025-10,6
M0672,2025-10,9
M0673,2025-10,5
M0674,2025-10,7
M0675,2025-10,7
M0676,2025-10,5
M0677,2025-10,5
M0678,2025-10,8
M0679,2025-11,8
M0680,2025-11,9
M0681,2025-11,7
M0682,2025-11,10
M0683,2025-11,6
M0684,2025-11,10
M0685,2025-11,0
M0686,2025-11,6
M0687,2025-11,7
M0688,2025-11,10
M0689,2025-11,6
M0690,2025-11,4
M0691,2025-11,8
M0692,2025-11,10
M0693,2025-11,10
M0694,2025-11,9
M0695,2025-11,10
M0696,2025-11,10
M0697,2025-11,4
M0698,2025-11,7
M0699,2025-11,6
M0700,2025-11,9
M0701,2025-11,9
M0702,2025-11,8
M0703,2025-11,4
M0704,2025-11,9
M0705,2025-11,9
M0706,2025-11,6
M0707,2025-11,6
M0708,2025-11,8
M0709,2025-11,9
M0710,2025-11,8
M0711,2025-12,9
M0712,2025-12,7
M0713,2025-12,8
M0714,2025-12,5
M0715,2025-12,10
M0716,2025-12,10
M0717,2025-12,10
M0718,2025-12,3
M0719,2025-12,10
M0720,2025-12,9
M0721,2025-12,6
M0722,2025-12,8
M0723,2025-12,8
M0724,2025-12,7
M0725,2025-12,10
M0726,2025-12,4
M0727,2025-12,6
M0728,2025-12,6
M0729,2025-12,8
M0730,2025-12,10
M0731,2025-12,6
M0732,2025-12,5
M0733,2025-12,5
M0734,2025-12,9
M0735,2025-12,9
M0736,2025-12,7
M0737,2025-12,8
M0738,2025-12,7
`,ox=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Interval plot: satisfaction by branch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 800px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; }
  caption { text-align: left; font-size: 0.9rem; color: #444; padding-bottom: 0.3rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Interval plot: satisfaction by branch</h1>
<p>Synthetic survey invented for teaching. Interval for a mean: t-interval, mean &plusmn; t(0.975, n&minus;1) &times; s / &radic;n. Replace the contents of the <code>&lt;script type="text/csv" id="data"&gt;</code> block to use other data (columns respondent_id, branch, score).</p>
<svg id="chart"></svg>
<table id="summary"></table>

<script type="text/csv" id="data">
respondent_id,branch,score
S0001,Alder,5
S0002,Alder,10
S0003,Alder,8
S0004,Alder,8
S0005,Alder,7
S0006,Alder,10
S0007,Alder,5
S0008,Alder,8
S0009,Alder,8
S0010,Alder,9
S0011,Alder,10
S0012,Alder,6
S0013,Alder,8
S0014,Alder,7
S0015,Alder,7
S0016,Alder,9
S0017,Alder,9
S0018,Alder,7
S0019,Alder,7
S0020,Alder,10
S0021,Alder,6
S0022,Alder,7
S0023,Alder,7
S0024,Alder,7
S0025,Alder,10
S0026,Alder,8
S0027,Alder,10
S0028,Alder,6
S0029,Alder,6
S0030,Alder,9
S0031,Alder,3
S0032,Alder,5
S0033,Alder,6
S0034,Alder,9
S0035,Alder,8
S0036,Alder,7
S0037,Alder,9
S0038,Alder,8
S0039,Alder,5
S0040,Alder,9
S0041,Alder,9
S0042,Alder,8
S0043,Alder,4
S0044,Alder,5
S0045,Alder,9
S0046,Alder,5
S0047,Alder,10
S0048,Alder,10
S0049,Alder,7
S0050,Alder,5
S0051,Alder,4
S0052,Alder,8
S0053,Alder,8
S0054,Alder,10
S0055,Alder,6
S0056,Alder,9
S0057,Alder,10
S0058,Alder,9
S0059,Alder,10
S0060,Alder,7
S0061,Alder,6
S0062,Alder,5
S0063,Alder,7
S0064,Alder,9
S0065,Alder,5
S0066,Alder,8
S0067,Alder,10
S0068,Alder,7
S0069,Alder,6
S0070,Alder,7
S0071,Alder,10
S0072,Alder,7
S0073,Alder,8
S0074,Alder,9
S0075,Alder,7
S0076,Alder,8
S0077,Alder,8
S0078,Alder,8
S0079,Alder,7
S0080,Alder,8
S0081,Alder,4
S0082,Alder,8
S0083,Alder,9
S0084,Alder,7
S0085,Alder,9
S0086,Alder,5
S0087,Alder,9
S0088,Alder,10
S0089,Alder,10
S0090,Alder,6
S0091,Alder,7
S0092,Alder,4
S0093,Alder,8
S0094,Alder,9
S0095,Alder,7
S0096,Alder,8
S0097,Alder,8
S0098,Alder,8
S0099,Alder,9
S0100,Alder,6
S0101,Alder,5
S0102,Alder,6
S0103,Alder,8
S0104,Alder,6
S0105,Alder,8
S0106,Alder,10
S0107,Alder,7
S0108,Alder,7
S0109,Alder,9
S0110,Alder,9
S0111,Alder,9
S0112,Alder,5
S0113,Alder,9
S0114,Alder,6
S0115,Alder,8
S0116,Alder,8
S0117,Alder,8
S0118,Alder,8
S0119,Alder,10
S0120,Alder,8
S0121,Alder,5
S0122,Alder,5
S0123,Alder,9
S0124,Alder,6
S0125,Alder,8
S0126,Alder,5
S0127,Alder,10
S0128,Alder,10
S0129,Alder,8
S0130,Alder,10
S0131,Alder,4
S0132,Alder,8
S0133,Alder,6
S0134,Alder,7
S0135,Alder,7
S0136,Alder,8
S0137,Alder,6
S0138,Alder,9
S0139,Alder,9
S0140,Alder,5
S0141,Alder,7
S0142,Alder,7
S0143,Alder,5
S0144,Alder,6
S0145,Alder,5
S0146,Alder,6
S0147,Alder,10
S0148,Alder,9
S0149,Alder,6
S0150,Alder,7
S0151,Birch,10
S0152,Birch,6
S0153,Birch,5
S0154,Birch,7
S0155,Birch,6
S0156,Birch,5
S0157,Birch,6
S0158,Birch,8
S0159,Birch,10
S0160,Birch,7
S0161,Birch,10
S0162,Birch,7
S0163,Cedar,5
S0164,Cedar,8
S0165,Cedar,8
S0166,Cedar,6
S0167,Cedar,3
S0168,Cedar,7
S0169,Cedar,10
S0170,Cedar,7
S0171,Cedar,8
S0172,Cedar,5
S0173,Cedar,8
S0174,Cedar,10
S0175,Cedar,8
S0176,Cedar,3
S0177,Cedar,10
S0178,Cedar,8
S0179,Cedar,8
S0180,Cedar,5
S0181,Cedar,10
S0182,Cedar,8
S0183,Cedar,6
S0184,Cedar,8
S0185,Cedar,7
S0186,Cedar,3
S0187,Cedar,8
S0188,Cedar,3
S0189,Cedar,5
S0190,Cedar,6
S0191,Cedar,7
S0192,Cedar,6
S0193,Cedar,7
S0194,Cedar,10
S0195,Cedar,6
S0196,Cedar,9
S0197,Cedar,5
S0198,Cedar,3
S0199,Cedar,7
S0200,Cedar,6
S0201,Cedar,5
S0202,Cedar,10
S0203,Cedar,7
S0204,Cedar,9
S0205,Cedar,8
S0206,Cedar,9
S0207,Cedar,8
S0208,Cedar,4
S0209,Cedar,5
S0210,Cedar,6
S0211,Cedar,7
S0212,Cedar,8
S0213,Cedar,9
S0214,Cedar,10
S0215,Cedar,7
S0216,Cedar,10
S0217,Cedar,3
S0218,Cedar,8
S0219,Cedar,8
S0220,Cedar,8
S0221,Cedar,4
S0222,Cedar,5
S0223,Cedar,6
S0224,Cedar,7
S0225,Cedar,9
S0226,Cedar,6
S0227,Cedar,9
S0228,Cedar,7
S0229,Cedar,5
S0230,Cedar,8
S0231,Cedar,5
S0232,Cedar,2
S0233,Cedar,9
S0234,Cedar,6
S0235,Cedar,8
S0236,Cedar,6
S0237,Cedar,6
S0238,Cedar,8
S0239,Cedar,8
S0240,Cedar,9
S0241,Cedar,6
S0242,Cedar,6
S0243,Cedar,9
S0244,Cedar,6
S0245,Cedar,5
S0246,Cedar,7
S0247,Cedar,8
S0248,Cedar,10
S0249,Cedar,10
S0250,Cedar,5
S0251,Cedar,8
S0252,Cedar,2
S0253,Cedar,10
S0254,Cedar,3
S0255,Cedar,7
S0256,Cedar,7
S0257,Cedar,4
S0258,Cedar,7
S0259,Cedar,9
S0260,Cedar,5
S0261,Cedar,6
S0262,Cedar,7
S0263,Cedar,7
S0264,Cedar,4
S0265,Cedar,4
S0266,Cedar,7
S0267,Cedar,10
S0268,Cedar,8
S0269,Cedar,7
S0270,Cedar,5
S0271,Cedar,8
S0272,Cedar,8
S0273,Cedar,9
S0274,Cedar,5
S0275,Cedar,7
S0276,Cedar,5
S0277,Cedar,8
S0278,Cedar,9
S0279,Cedar,9
S0280,Cedar,4
S0281,Cedar,6
S0282,Cedar,10
S0283,Cedar,5
S0284,Cedar,7
S0285,Cedar,5
S0286,Cedar,8
S0287,Cedar,8
S0288,Cedar,10
S0289,Cedar,5
S0290,Cedar,7
S0291,Cedar,8
S0292,Cedar,7
S0293,Cedar,7
S0294,Cedar,5
S0295,Cedar,7
S0296,Cedar,6
S0297,Cedar,9
S0298,Cedar,6
S0299,Cedar,8
S0300,Cedar,10
S0301,Cedar,9
S0302,Cedar,10
S0303,Cedar,6
S0304,Cedar,5
S0305,Cedar,8
S0306,Cedar,4
S0307,Cedar,7
S0308,Cedar,8
S0309,Cedar,9
S0310,Cedar,6
S0311,Cedar,9
S0312,Cedar,6
S0313,Cedar,8
S0314,Cedar,4
S0315,Cedar,5
S0316,Cedar,8
S0317,Cedar,7
S0318,Cedar,8
S0319,Cedar,9
S0320,Cedar,10
S0321,Cedar,5
S0322,Cedar,9
S0323,Cedar,8
S0324,Cedar,7
S0325,Cedar,7
S0326,Cedar,9
S0327,Cedar,7
S0328,Cedar,5
S0329,Cedar,6
S0330,Cedar,6
S0331,Cedar,9
S0332,Cedar,7
S0333,Cedar,6
S0334,Cedar,3
S0335,Cedar,7
S0336,Cedar,6
S0337,Cedar,8
S0338,Cedar,8
S0339,Cedar,5
S0340,Cedar,6
S0341,Cedar,8
S0342,Cedar,7
S0343,Cedar,4
S0344,Cedar,5
S0345,Cedar,1
S0346,Cedar,10
S0347,Cedar,7
S0348,Cedar,7
S0349,Cedar,9
S0350,Cedar,10
S0351,Cedar,7
S0352,Cedar,10
S0353,Cedar,5
S0354,Cedar,5
S0355,Cedar,6
S0356,Cedar,10
S0357,Cedar,4
S0358,Cedar,9
S0359,Cedar,8
S0360,Cedar,8
S0361,Cedar,3
S0362,Cedar,5
S0363,Cedar,2
S0364,Cedar,2
S0365,Cedar,8
S0366,Cedar,8
S0367,Cedar,9
S0368,Cedar,4
S0369,Cedar,9
S0370,Cedar,6
S0371,Cedar,7
S0372,Cedar,7
S0373,Cedar,6
S0374,Cedar,7
S0375,Cedar,8
S0376,Cedar,7
S0377,Cedar,5
S0378,Cedar,7
S0379,Cedar,7
S0380,Cedar,9
S0381,Cedar,3
S0382,Cedar,4
S0383,Cedar,10
S0384,Cedar,5
S0385,Cedar,10
S0386,Cedar,10
S0387,Cedar,10
S0388,Cedar,9
S0389,Cedar,6
S0390,Cedar,4
S0391,Cedar,4
S0392,Cedar,9
S0393,Cedar,8
S0394,Cedar,9
S0395,Cedar,5
S0396,Cedar,6
S0397,Cedar,9
S0398,Cedar,7
S0399,Cedar,3
S0400,Cedar,6
S0401,Cedar,7
S0402,Cedar,9
S0403,Cedar,7
S0404,Cedar,10
S0405,Cedar,6
S0406,Cedar,7
S0407,Cedar,10
S0408,Cedar,7
S0409,Cedar,10
S0410,Cedar,9
S0411,Cedar,7
S0412,Cedar,10
S0413,Cedar,6
S0414,Cedar,5
S0415,Cedar,7
S0416,Cedar,10
S0417,Cedar,9
S0418,Cedar,8
S0419,Cedar,3
S0420,Cedar,10
S0421,Cedar,4
S0422,Cedar,9
S0423,Cedar,10
S0424,Cedar,7
S0425,Cedar,7
S0426,Cedar,6
S0427,Cedar,6
S0428,Cedar,10
S0429,Cedar,10
S0430,Cedar,9
S0431,Cedar,6
S0432,Cedar,10
S0433,Cedar,10
S0434,Cedar,7
S0435,Cedar,4
S0436,Cedar,9
S0437,Cedar,9
S0438,Cedar,7
S0439,Cedar,4
S0440,Cedar,5
S0441,Cedar,9
S0442,Cedar,8
S0443,Cedar,10
S0444,Cedar,9
S0445,Cedar,4
S0446,Cedar,8
S0447,Cedar,8
S0448,Cedar,9
S0449,Cedar,10
S0450,Cedar,8
S0451,Cedar,8
S0452,Cedar,6
S0453,Cedar,5
S0454,Cedar,7
S0455,Cedar,5
S0456,Cedar,7
S0457,Cedar,10
S0458,Cedar,6
S0459,Cedar,8
S0460,Cedar,8
S0461,Cedar,6
S0462,Cedar,6
S0463,Cedar,8
S0464,Cedar,10
S0465,Cedar,6
S0466,Cedar,7
S0467,Cedar,7
S0468,Cedar,6
S0469,Cedar,6
S0470,Cedar,5
S0471,Cedar,7
S0472,Cedar,7
S0473,Cedar,4
S0474,Cedar,5
S0475,Cedar,7
S0476,Cedar,6
S0477,Cedar,10
S0478,Cedar,10
S0479,Cedar,8
S0480,Cedar,3
S0481,Cedar,7
S0482,Cedar,6
S0483,Cedar,9
S0484,Cedar,10
S0485,Cedar,6
S0486,Cedar,7
S0487,Cedar,6
S0488,Cedar,7
S0489,Cedar,9
S0490,Cedar,10
S0491,Cedar,9
S0492,Cedar,5
S0493,Cedar,8
S0494,Cedar,7
S0495,Cedar,5
S0496,Cedar,3
S0497,Cedar,6
S0498,Cedar,8
S0499,Cedar,3
S0500,Cedar,8
S0501,Cedar,5
S0502,Cedar,8
S0503,Cedar,6
S0504,Cedar,7
S0505,Cedar,7
S0506,Cedar,9
S0507,Cedar,10
S0508,Cedar,7
S0509,Cedar,7
S0510,Cedar,8
S0511,Cedar,8
S0512,Cedar,6
S0513,Cedar,5
S0514,Cedar,10
S0515,Cedar,8
S0516,Cedar,10
S0517,Cedar,6
S0518,Cedar,6
S0519,Cedar,5
S0520,Cedar,6
S0521,Cedar,8
S0522,Cedar,8
S0523,Cedar,8
S0524,Cedar,6
S0525,Cedar,5
S0526,Cedar,9
S0527,Cedar,9
S0528,Cedar,7
S0529,Cedar,5
S0530,Cedar,5
S0531,Cedar,10
S0532,Cedar,6
S0533,Cedar,9
S0534,Cedar,6
S0535,Cedar,8
S0536,Cedar,6
S0537,Cedar,3
S0538,Cedar,7
S0539,Cedar,7
S0540,Cedar,10
S0541,Cedar,10
S0542,Cedar,6
S0543,Cedar,4
S0544,Cedar,5
S0545,Cedar,7
S0546,Cedar,8
S0547,Cedar,8
S0548,Cedar,6
S0549,Cedar,7
S0550,Cedar,7
S0551,Cedar,10
S0552,Cedar,7
S0553,Cedar,6
S0554,Cedar,3
S0555,Cedar,8
S0556,Cedar,6
S0557,Cedar,6
S0558,Cedar,4
S0559,Cedar,6
S0560,Cedar,5
S0561,Cedar,6
S0562,Cedar,6
S0563,Dune,10
S0564,Dune,4
S0565,Dune,1
S0566,Dune,8
S0567,Dune,0
S0568,Dune,5
S0569,Dune,7
S0570,Dune,3
S0571,Dune,3
S0572,Dune,8
S0573,Dune,4
S0574,Dune,6
S0575,Dune,5
S0576,Dune,5
S0577,Dune,9
S0578,Dune,10
S0579,Dune,7
S0580,Dune,6
S0581,Dune,6
S0582,Dune,8
S0583,Dune,3
S0584,Dune,9
S0585,Dune,6
S0586,Dune,8
S0587,Dune,3
S0588,Dune,5
S0589,Dune,3
S0590,Dune,10
S0591,Dune,5
S0592,Dune,6
S0593,Dune,7
S0594,Dune,7
S0595,Dune,7
S0596,Dune,6
S0597,Dune,6
S0598,Dune,7
S0599,Dune,6
S0600,Dune,4
S0601,Dune,7
S0602,Dune,4
S0603,Dune,5
S0604,Dune,4
S0605,Dune,3
S0606,Dune,4
S0607,Dune,7
S0608,Dune,10
S0609,Dune,3
S0610,Dune,8
S0611,Dune,7
S0612,Dune,7
S0613,Dune,7
S0614,Dune,10
S0615,Dune,8
S0616,Dune,7
S0617,Dune,8
S0618,Dune,4
S0619,Dune,6
S0620,Dune,6
S0621,Dune,7
S0622,Dune,10
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const FONT = "'Schibsted Grotesk', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const INK = "#111111", MUTE = "#767676", TEXTMUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd";

// Round half up like the book (toFixed); drop a trailing .0 when strip is true.
const fmt = (x, dp = 1, strip = true) => { const s = x.toFixed(dp); return strip && dp === 1 ? s.replace(/\\.0$/, "") : s; };

function T(g, x, y, s, o = {}) {
  const t = g.append("text").attr("x", x).attr("y", y).attr("font-family", o.mono ? MONO : FONT)
    .attr("font-size", o.size || 12).attr("font-weight", o.weight || 400).attr("fill", o.fill || INK)
    .attr("text-anchor", o.anchor || "start").text(s);
  if (o.halo) t.attr("stroke", "#ffffff").attr("stroke-width", 4).attr("paint-order", "stroke");
  return t;
}
function L(g, x1, y1, x2, y2, stroke = INK, sw = 1, dash) {
  const l = g.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2).attr("stroke", stroke).attr("stroke-width", sw);
  if (dash) l.attr("stroke-dasharray", dash);
  return l;
}
function C(g, x, y, r, fill = INK, op = 1, stroke = "none", sw = 1) {
  return g.append("circle").attr("cx", x).attr("cy", y).attr("r", r).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw);
}
function R(g, x, y, w, h, fill = INK, op = 1) {
  return g.append("rect").attr("x", x).attr("y", y).attr("width", w).attr("height", h).attr("fill", fill).attr("fill-opacity", op);
}
function P(g, d, fill = "none", stroke = INK, sw = 1, op = 1) {
  return g.append("path").attr("d", d).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw).attr("stroke-linejoin", "round");
}
function note(g, x, y, s, maxChars, size = 11, fill = TEXTMUTE) {
  const lines = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && cur.length + 1 + w.length > maxChars) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  lines.push(cur);
  lines.forEach((ln, i) => T(g, x, y + i * 15, ln, { size, fill }));
}
// A fresh svg inside #chart with title and desc for assistive technology.
function newSvg(W, H, title, desc) {
  const svg = d3.select("#chart").attr("width", W).attr("height", H).attr("viewBox", \`0 0 \${W} \${H}\`)
    .attr("role", "img").attr("aria-labelledby", "svg-title svg-desc").attr("font-family", FONT);
  svg.selectAll("*").remove();
  svg.append("title").attr("id", "svg-title").text(title);
  svg.append("desc").attr("id", "svg-desc").text(desc);
  svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#ffffff");
  return svg;
}
function fillTable(sel, caption, head, rows) {
  const t = d3.select(sel);
  t.selectAll("*").remove();
  t.append("caption").text(caption);
  t.append("thead").append("tr").selectAll("th").data(head).join("th").attr("scope", "col").text((d) => d);
  t.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td").data((r) => r).join("td").text((d) => d);
}

const SYN = "Synthetic survey invented for teaching";
const readScores = (text, group) => d3.csvParse(text.trim()).filter((r) => r.score !== "").map((r) => [r[group], +r.score]);
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const sd = (v) => { const m = mean(v); return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1)); };
// 2.5th to 97.5th percentile style: linear interpolation between order statistics (type 7)
function percentile(v, p) {
  const s = [...v].sort((a, b) => a - b), h = (s.length - 1) * p, lo = Math.floor(h), hi = Math.min(lo + 1, s.length - 1);
  return s[lo] + (h - lo) * (s[hi] - s[lo]);
}
// Student's t quantile: regularized incomplete beta by continued fraction, then bisection.
function lgamma(x) {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x, t = x + 5.5, s = 1.000000000190015;
  t -= (x + 0.5) * Math.log(t);
  for (const cj of c) s += cj / ++y;
  return -t + Math.log((2.5066282746310005 * s) / x);
}
function betacf(x, a, b) {
  const tiny = 1e-300;
  let c = 1, d = 1 - ((a + b) * x) / (a + 1);
  if (Math.abs(d) < tiny) d = tiny;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d; h *= d * c;
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-14) break;
  }
  return h;
}
function ibeta(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betacf(x, a, b)) / a : 1 - (bt * betacf(1 - x, b, a)) / b;
}
const tCdf = (t, df) => { const tail = 0.5 * ibeta(df / (df + t * t), df / 2, 0.5); return t >= 0 ? 1 - tail : tail; };
function tQuantile(p, df) {
  let lo = 0, hi = 1000;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (tCdf(mid, df) < p) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
// n, mean, sd, 95% t-interval for the mean, and the 2.5th-97.5th percentile range of individual scores.
function summarize(v) {
  const n = v.length, m = mean(v), s = n > 1 ? sd(v) : 0, half = n > 1 ? (tQuantile(0.975, n - 1) * s) / Math.sqrt(n) : 0;
  return { n, mean: m, sd: s, ciLow: m - half, ciHigh: m + half, spreadLow: percentile(v, 0.025), spreadHigh: percentile(v, 0.975) };
}
const groupSummaries = (rows) => [...new Set(rows.map((r) => r[0]))].sort().map((name) => ({ name, ...summarize(rows.filter((r) => r[0] === name).map((r) => r[1])) }));
// Seeded generator: same sequence in every browser, in Node and in the Python example.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f2 = (x) => fmt(x, 2, false);
const fmtS = (x) => f2(x).replace(/0+$/, "").replace(/\\.$/, "");

function drawIntervalPlot(csvText) {
  const brs = groupSummaries(readScores(csvText, "branch")).sort((a, b) => (Math.abs(b.mean - a.mean) > 1e-9 ? b.mean - a.mean : a.name.localeCompare(b.name)));
  const W = 760, labelW = 110, rowH = 22 + 2 * 15 + 14, top = 8 + 20 + 12, yBottom = top + brs.length * rowH + 6;
  const sx = d3.scaleLinear().domain([0, 10]).range([labelW + 8, W - 14]);
  const svg = newSvg(W, yBottom + 50, "Interval plot of customer satisfaction by branch, with the range of individual scores",
    \`One row per branch (\${brs.map((b) => b.name).join(", ")}). Thick bar: 95% t-interval for the average score. Thin line: range holding 95% of individual customers' scores. Circle: the average. \${SYN}.\`);
  L(svg, 0, 20, 26, 20, INK, 6); T(svg, 34, 24, "95% interval for the average", { size: 11.5 });
  L(svg, 300, 20, 326, 20, MUTE, 2); L(svg, 300, 15, 300, 25, MUTE, 2); L(svg, 326, 15, 326, 25, MUTE, 2);
  T(svg, 334, 24, "95% of individual scores", { size: 11.5 });
  for (const t of [0, 2, 4, 6, 8, 10]) {
    L(svg, sx(t), top, sx(t), yBottom, t === 0 ? AXIS : GRID);
    T(svg, sx(t), yBottom + 20, t, { size: 11, anchor: "middle", fill: TEXTMUTE, mono: true });
  }
  T(svg, sx(0), yBottom + 38, "Customer satisfaction score, 0-10 (one response per customer; synthetic survey)", { size: 11, fill: TEXTMUTE });
  brs.forEach((b, i) => {
    const cy = top + i * rowH + rowH / 2, my = cy + rowH / 2 - 14;
    const g = svg.append("g").attr("tabindex", 0).attr("role", "group")
      .attr("aria-label", \`\${b.name}, \${b.n} respondents. Average \${f2(b.mean)}. 95% interval for the average \${f2(b.ciLow)} to \${f2(b.ciHigh)}. 95% of individual scores \${fmtS(b.spreadLow)} to \${fmtS(b.spreadHigh)}.\`);
    T(g, 0, cy - 2, b.name, { size: 13, weight: 600 });
    T(g, 0, cy + 13, \`n = \${b.n}\`, { size: 11, fill: TEXTMUTE, mono: true });
    T(g, sx(0), cy - rowH / 2 + 16, \`mean \${fmt(b.mean, 1, false)}, interval \${fmt(b.ciLow, 1, false)}-\${fmt(b.ciHigh, 1, false)}\`, { size: 11, weight: 600, mono: true });
    T(g, sx(0), cy - rowH / 2 + 31, \`individual scores \${fmtS(b.spreadLow)}-\${fmtS(b.spreadHigh)}\`, { size: 11, fill: TEXTMUTE, mono: true });
    L(g, sx(b.spreadLow), my, sx(b.spreadHigh), my, MUTE, 2);
    for (const v of [b.spreadLow, b.spreadHigh]) L(g, sx(v), my - 5, sx(v), my + 5, MUTE, 2);
    L(g, sx(b.ciLow), my, sx(b.ciHigh), my, INK, 6);
    C(g, sx(b.mean), my, 5, "#ffffff", 1, INK, 2);
  });
  fillTable("#summary", \`\${SYN}: scores 0-10 by branch. Mean, sample standard deviation, 95% t-interval for the mean, and the 2.5th-97.5th percentile range of individual scores.\`,
    ["Branch", "Respondents", "Mean", "Std dev", "95% interval for the mean", "95% of individual scores"],
    brs.map((b) => [b.name, b.n, f2(b.mean), f2(b.sd), \`\${f2(b.ciLow)} to \${f2(b.ciHigh)}\`, \`\${fmtS(b.spreadLow)} to \${fmtS(b.spreadHigh)}\`]));
}

drawIntervalPlot(document.getElementById("data").textContent);
<\/script>
</body>
</html>
`,sx=`#!/usr/bin/env python3
"""Interval plot of satisfaction by branch: the 95% t-interval for the average beside the range of individual scores. Standard library only.

Usage: python3 interval-plot.py <input.csv> <output.svg>
Input: satisfaction.csv: respondent_id, branch, score (0-10)
Writes a standalone SVG with <title> and <desc>, and prints a one-line finding.
Method: interval for a mean is the t-interval, mean +/- t(0.975, n-1) * s / sqrt(n);
the range for individual scores is the 2.5th to 97.5th percentile (linear interpolation).
"""
import csv
import math
import sys
from decimal import Decimal, ROUND_HALF_UP
from xml.sax.saxutils import escape

GROUP = "branch"

FONT = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"
INK, MUTE, TEXTMUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"


def fmt(x, dp=1, strip=True):
    """Round half up (like JavaScript toFixed); strip a trailing .0 when strip is True."""
    s = str(Decimal(repr(round(x, 9))).quantize(Decimal(1).scaleb(-dp), rounding=ROUND_HALF_UP))
    return s[:-2] if strip and dp == 1 and s.endswith(".0") else s


class Svg:
    """Tiny SVG writer. Presentation attributes only, so the file stands alone."""

    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc, self.parts = w, h, title, desc, []

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{stroke}" stroke-width="{sw}"{d}/>')

    def rect(self, x, y, w, h, fill=INK, op=1, stroke="none", sw=1, cls=""):
        c = f' class="{cls}"' if cls else ""
        self.parts.append(f'<rect{c} x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def circle(self, x, y, r, fill=INK, op=1, stroke="none", sw=1):
        self.parts.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def path(self, d, fill="none", stroke=INK, sw=1, op=1):
        self.parts.append(f'<path d="{d}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')

    def text(self, x, y, s, size=12, anchor="start", fill=INK, weight=400, mono=False, halo=False):
        h = f' stroke="#ffffff" stroke-width="4" paint-order="stroke"' if halo else ""
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}" font-family="{MONO if mono else FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{h}>{escape(str(s))}</text>')

    def wrapped(self, x, y, s, max_chars, size=11, fill=TEXTMUTE):
        lines, cur = [], ""
        for w in s.split():
            if cur and len(cur) + 1 + len(w) > max_chars:
                lines.append(cur)
                cur = w
            else:
                cur = f"{cur} {w}".strip()
        lines.append(cur)
        for i, ln in enumerate(lines):
            self.text(x, y + i * 15, ln, size=size, fill=fill)

    def save(self, path):
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" '
                f'role="img" aria-labelledby="svg-title svg-desc" font-family="{FONT}">'
                f'<title id="svg-title">{escape(self.title)}</title><desc id="svg-desc">{escape(self.desc)}</desc>'
                f'<rect width="{self.w}" height="{self.h}" fill="#ffffff"/>')
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + "\\n" + "\\n".join(self.parts) + "\\n</svg>\\n")


SYN = "Synthetic survey invented for teaching"
M32 = 0xFFFFFFFF


def read_scores(path, group):
    """Rows of (group value, score). group is the column to group by ('branch' or 'month')."""
    with open(path, newline="", encoding="utf-8") as f:
        return [(r[group], float(r["score"])) for r in csv.DictReader(f) if r["score"].strip() != ""]


def mean(v):
    return sum(v) / len(v)


def sd(v):
    m = mean(v)
    return math.sqrt(sum((x - m) ** 2 for x in v) / (len(v) - 1))


def percentile(v, p):
    """Linear interpolation between order statistics (type 7)."""
    s = sorted(v)
    h = (len(s) - 1) * p
    lo = math.floor(h)
    hi = min(lo + 1, len(s) - 1)
    return s[lo] + (h - lo) * (s[hi] - s[lo])


# Student's t quantile: regularized incomplete beta by continued fraction, then bisection.
def _betacf(x, a, b):
    tiny = 1e-300
    c, d = 1.0, 1 - (a + b) * x / (a + 1)
    d = 1 / (d if abs(d) > tiny else tiny)
    h = d
    for m in range(1, 301):
        m2 = 2 * m
        for aa in (m * (b - m) * x / ((a + m2 - 1) * (a + m2)), -(a + m) * (a + b + m) * x / ((a + m2) * (a + m2 + 1))):
            d = 1 + aa * d
            d = d if abs(d) > tiny else tiny
            c = 1 + aa / c
            c = c if abs(c) > tiny else tiny
            d = 1 / d
            delta = d * c
            h *= delta
        if abs(delta - 1) < 1e-14:
            break
    return h


def _ibeta(x, a, b):
    if x <= 0:
        return 0.0
    if x >= 1:
        return 1.0
    bt = math.exp(math.lgamma(a + b) - math.lgamma(a) - math.lgamma(b) + a * math.log(x) + b * math.log(1 - x))
    if x < (a + 1) / (a + b + 2):
        return bt * _betacf(x, a, b) / a
    return 1 - bt * _betacf(1 - x, b, a) / b


def t_cdf(t, df):
    tail = 0.5 * _ibeta(df / (df + t * t), df / 2, 0.5)
    return 1 - tail if t >= 0 else tail


def t_quantile(p, df):
    lo, hi = 0.0, 1000.0
    for _ in range(200):
        mid = (lo + hi) / 2
        if t_cdf(mid, df) < p:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def summarize(v):
    """n, mean, sd, 95% t-interval for the mean, and the 2.5th-97.5th percentile range of individual scores."""
    n, m = len(v), mean(v)
    s = sd(v) if n > 1 else 0.0
    half = t_quantile(0.975, n - 1) * s / math.sqrt(n) if n > 1 else 0.0
    return {"n": n, "mean": m, "sd": s, "ci_low": m - half, "ci_high": m + half,
            "spread_low": percentile(v, 0.025), "spread_high": percentile(v, 0.975)}


def group_summaries(rows):
    names = sorted({g for g, _ in rows})
    return [dict(name=g, **summarize([s for k, s in rows if k == g])) for g in names]


def mulberry32(seed):
    """Seeded generator, same sequence as the book's JavaScript."""
    state = [seed & M32]

    def rand():
        state[0] = (state[0] + 0x6D2B79F5) & M32
        t = state[0]
        t = ((t ^ (t >> 15)) * (t | 1)) & M32
        t ^= (t + (((t ^ (t >> 7)) * (t | 61)) & M32)) & M32
        return ((t ^ (t >> 14)) & M32) / 4294967296
    return rand


def fmt_s(x):
    return fmt(x, 2).rstrip("0").rstrip(".") if "." in fmt(x, 2) else fmt(x, 2)


def draw(rows, out):
    brs = group_summaries(rows)
    brs.sort(key=lambda b: (-round(b["mean"], 9), b["name"]))  # mean descending, ties alphabetical
    W, label_w = 760, 110
    row_h = 22 + 2 * 15 + 14
    top = 8 + 20 + 12
    y_bottom = top + len(brs) * row_h + 6
    sx = lambda v: label_w + 8 + v / 10 * (W - 14 - label_w - 8)
    svg = Svg(W, y_bottom + 50, "Interval plot of customer satisfaction by branch, with the range of individual scores",
              f"One row per branch ({', '.join(b['name'] for b in brs)}). Thick bar: 95% t-interval for the average score. Thin line: range holding 95% of "
              f"individual customers' scores. Circle: the average. {SYN}.")
    # key
    svg.line(0, 20, 26, 20, INK, 6)
    svg.text(34, 24, "95% interval for the average", 11.5)
    svg.line(300, 20, 326, 20, MUTE, 2)
    for ex in (300, 326):
        svg.line(ex, 15, ex, 25, MUTE, 2)
    svg.text(334, 24, "95% of individual scores", 11.5)
    for t in (0, 2, 4, 6, 8, 10):
        svg.line(sx(t), top, sx(t), y_bottom, AXIS if t == 0 else GRID)
        svg.text(sx(t), y_bottom + 20, t, 11, "middle", TEXTMUTE, mono=True)
    svg.text(sx(0), y_bottom + 38, f"Customer satisfaction score, 0-10 (one response per customer; synthetic survey)", 11, "start", TEXTMUTE)
    for i, b in enumerate(brs):
        cy = top + i * row_h + row_h / 2
        my = cy + row_h / 2 - 14
        svg.text(0, cy - 2, b["name"], 13, "start", INK, 600)
        svg.text(0, cy + 13, f"n = {b['n']}", 11, "start", TEXTMUTE, mono=True)
        svg.text(sx(0), cy - row_h / 2 + 16, f"mean {fmt(b['mean'], 1, False)}, interval {fmt(b['ci_low'], 1, False)}-{fmt(b['ci_high'], 1, False)}", 11, "start", INK, 600, mono=True)
        svg.text(sx(0), cy - row_h / 2 + 31, f"individual scores {fmt_s(b['spread_low'])}-{fmt_s(b['spread_high'])}", 11, "start", TEXTMUTE, mono=True)
        svg.line(sx(b["spread_low"]), my, sx(b["spread_high"]), my, MUTE, 2)
        for v in (b["spread_low"], b["spread_high"]):
            svg.line(sx(v), my - 5, sx(v), my + 5, MUTE, 2)
        svg.line(sx(b["ci_low"]), my, sx(b["ci_high"]), my, INK, 6)
        svg.circle(sx(b["mean"]), my, 5, "#ffffff", 1, INK, 2)
    svg.save(out)
    print("; ".join(f"{b['name']} (n={b['n']}) mean {fmt(b['mean'], 2, False)}, 95% interval for the mean {fmt(b['ci_low'], 2, False)} to {fmt(b['ci_high'], 2, False)}, "
                    f"95% of scores {fmt_s(b['spread_low'])} to {fmt_s(b['spread_high'])}" for b in brs))


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    draw(read_scores(sys.argv[1], GROUP), sys.argv[2])


if __name__ == "__main__":
    main()
`,cx='# Interval plot in Excel (native scatter with error bars)\n\nExcel has no interval plot, but a scatter chart with custom error bars draws one, including the thin range of individual scores next to the thick interval for the mean.\n\n1. Paste `satisfaction.csv` into a sheet: A `respondent_id`, B `branch`, C `score`. In E1:E4 list the branches (Alder, Birch, Cedar, Dune).\n2. Summary columns for the branch in E2: F `n` `=COUNTIF($B$2:$B$623,E2)`; G `mean` `=AVERAGEIF($B$2:$B$623,E2,$C$2:$C$623)`; H `sd` `=STDEV.S(IF($B$2:$B$623=E2,$C$2:$C$623))` (Ctrl+Shift+Enter in older Excel).\n3. Interval half-width, I: `=CONFIDENCE.T(0.05,H2,F2)`. This is exactly t(0.975, n-1) x s / sqrt(n), the book\'s method, so Alder gives 0.28 around 7.49.\n4. Individual range: J `low` `=PERCENTILE.INC(IF($B$2:$B$623=E2,$C$2:$C$623),0.025)` and K `high` with 0.975. `PERCENTILE.INC` is the linear-interpolation percentile the book uses.\n5. Row position L: `=ROWS($E$2:$E$5)-ROW()+2`, so the first branch plots at the top. Sort the table by mean descending first (Data > Sort).\n6. Select G and L, then Insert > Scatter (markers only): circles, hollow. Axis 0 to 10, major unit 2. Hide the vertical axis labels and gridlines; add branch names with Data Labels > Value From Cells > E2:E5, position Left.\n7. Interval for the mean: on the series, Add Chart Element > Error Bars > More Options > Horizontal, Both, No Cap, Custom, Positive and Negative Error Value = `I2:I5`. Format the line thick (6 pt), dark.\n8. Range of individual scores: add a second series with the same X (G) and Y (L) but offset the Y by -0.2 (`=L2-0.2`), no marker, with custom horizontal error bars: Positive = `K2-G2`, Negative = `G2-J2` in two helper columns M and N. Format thin gray with caps.\n9. Add a legend or text: "Thick bar: 95% interval for the average. Thin line: 95% of individual scores." Add a title and alt text.\n\n## What Excel cannot do natively\n\n- It cannot compute a grouped t-interval inside the chart; steps 2 to 4 are helper formulas.\n- Error bars need helper columns for asymmetric ranges, and the chart does not update its sort order when data change.\n- The array formulas in steps 2 and 4 need Ctrl+Shift+Enter before Excel 365.\n',lx=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Shaded band: monthly satisfaction</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 800px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; }
  caption { text-align: left; font-size: 0.9rem; color: #444; padding-bottom: 0.3rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Shaded band: monthly satisfaction</h1>
<p>Synthetic survey invented for teaching. Interval for a mean: t-interval, mean &plusmn; t(0.975, n&minus;1) &times; s / &radic;n. Replace the contents of the <code>&lt;script type="text/csv" id="data"&gt;</code> block to use other data (columns response_id, month, score).</p>
<svg id="chart"></svg>
<table id="summary"></table>

<script type="text/csv" id="data">
response_id,month,score
M0001,2024-01,7
M0002,2024-01,7
M0003,2024-01,5
M0004,2024-01,8
M0005,2024-01,9
M0006,2024-01,5
M0007,2024-01,5
M0008,2024-01,7
M0009,2024-01,6
M0010,2024-01,7
M0011,2024-01,7
M0012,2024-01,6
M0013,2024-01,6
M0014,2024-01,6
M0015,2024-01,6
M0016,2024-01,4
M0017,2024-01,6
M0018,2024-01,10
M0019,2024-01,5
M0020,2024-01,8
M0021,2024-01,9
M0022,2024-01,8
M0023,2024-01,7
M0024,2024-01,7
M0025,2024-01,8
M0026,2024-01,5
M0027,2024-01,4
M0028,2024-01,6
M0029,2024-01,7
M0030,2024-01,9
M0031,2024-01,5
M0032,2024-01,4
M0033,2024-01,8
M0034,2024-01,5
M0035,2024-02,9
M0036,2024-02,4
M0037,2024-02,6
M0038,2024-02,9
M0039,2024-02,6
M0040,2024-02,4
M0041,2024-02,7
M0042,2024-02,6
M0043,2024-02,6
M0044,2024-02,7
M0045,2024-02,2
M0046,2024-02,8
M0047,2024-02,9
M0048,2024-02,9
M0049,2024-02,7
M0050,2024-02,10
M0051,2024-02,7
M0052,2024-02,6
M0053,2024-02,6
M0054,2024-02,3
M0055,2024-02,4
M0056,2024-02,2
M0057,2024-02,6
M0058,2024-02,6
M0059,2024-02,7
M0060,2024-02,5
M0061,2024-02,8
M0062,2024-02,5
M0063,2024-02,6
M0064,2024-02,7
M0065,2024-02,8
M0066,2024-02,7
M0067,2024-03,4
M0068,2024-03,6
M0069,2024-03,10
M0070,2024-03,8
M0071,2024-03,6
M0072,2024-03,7
M0073,2024-03,5
M0074,2024-03,10
M0075,2024-03,4
M0076,2024-03,7
M0077,2024-03,6
M0078,2024-03,8
M0079,2024-03,10
M0080,2024-03,9
M0081,2024-03,10
M0082,2024-03,9
M0083,2024-03,10
M0084,2024-03,5
M0085,2024-03,8
M0086,2024-03,8
M0087,2024-03,7
M0088,2024-03,10
M0089,2024-03,10
M0090,2024-03,6
M0091,2024-04,7
M0092,2024-04,8
M0093,2024-04,10
M0094,2024-04,7
M0095,2024-04,7
M0096,2024-04,9
M0097,2024-04,8
M0098,2024-04,6
M0099,2024-04,7
M0100,2024-04,5
M0101,2024-04,8
M0102,2024-04,5
M0103,2024-04,9
M0104,2024-04,4
M0105,2024-04,10
M0106,2024-04,8
M0107,2024-04,7
M0108,2024-04,5
M0109,2024-04,6
M0110,2024-04,6
M0111,2024-04,10
M0112,2024-04,4
M0113,2024-04,3
M0114,2024-04,10
M0115,2024-04,5
M0116,2024-05,8
M0117,2024-05,7
M0118,2024-05,6
M0119,2024-05,4
M0120,2024-05,7
M0121,2024-05,9
M0122,2024-05,4
M0123,2024-05,5
M0124,2024-05,6
M0125,2024-05,5
M0126,2024-05,8
M0127,2024-05,6
M0128,2024-05,6
M0129,2024-05,4
M0130,2024-05,9
M0131,2024-05,9
M0132,2024-05,4
M0133,2024-05,10
M0134,2024-05,5
M0135,2024-05,9
M0136,2024-05,3
M0137,2024-05,6
M0138,2024-05,5
M0139,2024-05,5
M0140,2024-05,7
M0141,2024-05,5
M0142,2024-05,10
M0143,2024-05,6
M0144,2024-05,6
M0145,2024-05,7
M0146,2024-05,5
M0147,2024-05,9
M0148,2024-05,8
M0149,2024-05,5
M0150,2024-05,9
M0151,2024-05,7
M0152,2024-05,9
M0153,2024-06,8
M0154,2024-06,7
M0155,2024-06,5
M0156,2024-06,6
M0157,2024-06,9
M0158,2024-06,6
M0159,2024-06,5
M0160,2024-06,5
M0161,2024-06,5
M0162,2024-06,9
M0163,2024-06,6
M0164,2024-06,5
M0165,2024-06,5
M0166,2024-06,0
M0167,2024-06,10
M0168,2024-06,7
M0169,2024-06,6
M0170,2024-06,4
M0171,2024-06,5
M0172,2024-06,10
M0173,2024-06,5
M0174,2024-06,8
M0175,2024-06,4
M0176,2024-06,8
M0177,2024-06,8
M0178,2024-06,8
M0179,2024-06,7
M0180,2024-06,1
M0181,2024-06,9
M0182,2024-07,6
M0183,2024-07,3
M0184,2024-07,4
M0185,2024-07,8
M0186,2024-07,7
M0187,2024-07,6
M0188,2024-07,4
M0189,2024-07,8
M0190,2024-07,6
M0191,2024-07,6
M0192,2024-07,6
M0193,2024-07,3
M0194,2024-07,8
M0195,2024-07,6
M0196,2024-07,3
M0197,2024-07,5
M0198,2024-07,4
M0199,2024-07,4
M0200,2024-07,5
M0201,2024-07,5
M0202,2024-07,4
M0203,2024-07,8
M0204,2024-07,9
M0205,2024-07,7
M0206,2024-07,5
M0207,2024-08,8
M0208,2024-08,7
M0209,2024-08,3
M0210,2024-08,9
M0211,2024-08,8
M0212,2024-08,8
M0213,2024-08,4
M0214,2024-08,6
M0215,2024-08,5
M0216,2024-08,8
M0217,2024-08,7
M0218,2024-08,6
M0219,2024-08,6
M0220,2024-08,6
M0221,2024-08,4
M0222,2024-08,5
M0223,2024-08,7
M0224,2024-08,5
M0225,2024-08,6
M0226,2024-08,7
M0227,2024-08,7
M0228,2024-08,6
M0229,2024-08,8
M0230,2024-08,5
M0231,2024-08,5
M0232,2024-08,4
M0233,2024-08,8
M0234,2024-08,8
M0235,2024-08,6
M0236,2024-08,5
M0237,2024-08,7
M0238,2024-08,5
M0239,2024-08,5
M0240,2024-08,6
M0241,2024-08,5
M0242,2024-08,9
M0243,2024-08,5
M0244,2024-08,10
M0245,2024-08,7
M0246,2024-09,8
M0247,2024-09,9
M0248,2024-09,5
M0249,2024-09,10
M0250,2024-09,5
M0251,2024-09,5
M0252,2024-09,6
M0253,2024-09,9
M0254,2024-09,8
M0255,2024-09,8
M0256,2024-09,10
M0257,2024-09,6
M0258,2024-09,8
M0259,2024-09,6
M0260,2024-09,5
M0261,2024-09,5
M0262,2024-09,10
M0263,2024-09,8
M0264,2024-09,9
M0265,2024-09,5
M0266,2024-09,9
M0267,2024-09,5
M0268,2024-09,6
M0269,2024-09,9
M0270,2024-09,5
M0271,2024-09,10
M0272,2024-09,9
M0273,2024-09,9
M0274,2024-09,3
M0275,2024-09,7
M0276,2024-10,10
M0277,2024-10,7
M0278,2024-10,4
M0279,2024-10,3
M0280,2024-10,8
M0281,2024-10,7
M0282,2024-10,7
M0283,2024-10,9
M0284,2024-10,8
M0285,2024-10,8
M0286,2024-10,4
M0287,2024-10,7
M0288,2024-10,9
M0289,2024-10,7
M0290,2024-10,8
M0291,2024-10,8
M0292,2024-10,4
M0293,2024-10,8
M0294,2024-10,5
M0295,2024-10,7
M0296,2024-10,8
M0297,2024-10,7
M0298,2024-10,6
M0299,2024-10,6
M0300,2024-10,4
M0301,2024-10,6
M0302,2024-10,4
M0303,2024-10,5
M0304,2024-10,6
M0305,2024-10,4
M0306,2024-10,7
M0307,2024-10,8
M0308,2024-10,9
M0309,2024-11,9
M0310,2024-11,8
M0311,2024-11,8
M0312,2024-11,8
M0313,2024-11,3
M0314,2024-11,10
M0315,2024-11,6
M0316,2024-11,9
M0317,2024-11,3
M0318,2024-11,8
M0319,2024-11,7
M0320,2024-11,4
M0321,2024-11,6
M0322,2024-11,10
M0323,2024-11,5
M0324,2024-11,5
M0325,2024-11,10
M0326,2024-11,6
M0327,2024-11,8
M0328,2024-11,10
M0329,2024-11,8
M0330,2024-11,9
M0331,2024-11,7
M0332,2024-11,7
M0333,2024-12,8
M0334,2024-12,4
M0335,2024-12,7
M0336,2024-12,8
M0337,2024-12,7
M0338,2024-12,8
M0339,2024-12,5
M0340,2024-12,8
M0341,2024-12,5
M0342,2024-12,7
M0343,2024-12,8
M0344,2024-12,8
M0345,2024-12,6
M0346,2024-12,7
M0347,2024-12,5
M0348,2024-12,8
M0349,2024-12,9
M0350,2024-12,5
M0351,2024-12,4
M0352,2024-12,3
M0353,2024-12,10
M0354,2024-12,7
M0355,2024-12,4
M0356,2024-12,6
M0357,2024-12,8
M0358,2024-12,10
M0359,2025-01,6
M0360,2025-01,6
M0361,2025-01,6
M0362,2025-01,8
M0363,2025-01,9
M0364,2025-01,9
M0365,2025-01,5
M0366,2025-01,8
M0367,2025-01,10
M0368,2025-01,7
M0369,2025-01,8
M0370,2025-01,8
M0371,2025-01,9
M0372,2025-01,8
M0373,2025-01,9
M0374,2025-01,8
M0375,2025-01,8
M0376,2025-01,9
M0377,2025-01,6
M0378,2025-01,5
M0379,2025-01,10
M0380,2025-01,6
M0381,2025-01,10
M0382,2025-01,7
M0383,2025-01,5
M0384,2025-01,8
M0385,2025-01,6
M0386,2025-01,9
M0387,2025-01,4
M0388,2025-01,8
M0389,2025-01,9
M0390,2025-01,6
M0391,2025-01,9
M0392,2025-02,4
M0393,2025-02,10
M0394,2025-02,9
M0395,2025-02,4
M0396,2025-02,5
M0397,2025-02,8
M0398,2025-02,6
M0399,2025-02,5
M0400,2025-02,7
M0401,2025-02,5
M0402,2025-02,8
M0403,2025-02,5
M0404,2025-02,7
M0405,2025-02,8
M0406,2025-02,10
M0407,2025-02,9
M0408,2025-02,7
M0409,2025-02,7
M0410,2025-02,7
M0411,2025-02,5
M0412,2025-02,10
M0413,2025-02,9
M0414,2025-02,8
M0415,2025-02,4
M0416,2025-02,7
M0417,2025-02,10
M0418,2025-02,7
M0419,2025-02,10
M0420,2025-02,8
M0421,2025-02,8
M0422,2025-02,9
M0423,2025-02,9
M0424,2025-02,8
M0425,2025-02,10
M0426,2025-02,7
M0427,2025-03,9
M0428,2025-03,9
M0429,2025-03,6
M0430,2025-03,7
M0431,2025-03,8
M0432,2025-03,4
M0433,2025-03,10
M0434,2025-03,7
M0435,2025-03,8
M0436,2025-03,6
M0437,2025-03,9
M0438,2025-03,6
M0439,2025-03,7
M0440,2025-03,9
M0441,2025-03,7
M0442,2025-03,7
M0443,2025-03,7
M0444,2025-03,7
M0445,2025-03,9
M0446,2025-03,6
M0447,2025-03,8
M0448,2025-03,6
M0449,2025-03,10
M0450,2025-03,7
M0451,2025-03,5
M0452,2025-03,7
M0453,2025-03,9
M0454,2025-03,9
M0455,2025-03,10
M0456,2025-03,5
M0457,2025-03,6
M0458,2025-03,9
M0459,2025-03,4
M0460,2025-03,8
M0461,2025-03,5
M0462,2025-03,9
M0463,2025-03,7
M0464,2025-03,6
M0465,2025-04,5
M0466,2025-04,8
M0467,2025-04,7
M0468,2025-04,7
M0469,2025-04,9
M0470,2025-04,5
M0471,2025-04,5
M0472,2025-04,4
M0473,2025-04,7
M0474,2025-04,5
M0475,2025-04,10
M0476,2025-04,7
M0477,2025-04,2
M0478,2025-04,8
M0479,2025-04,6
M0480,2025-04,9
M0481,2025-04,8
M0482,2025-04,7
M0483,2025-04,5
M0484,2025-04,10
M0485,2025-04,6
M0486,2025-04,7
M0487,2025-04,5
M0488,2025-04,4
M0489,2025-04,7
M0490,2025-04,6
M0491,2025-04,3
M0492,2025-05,7
M0493,2025-05,6
M0494,2025-05,9
M0495,2025-05,10
M0496,2025-05,10
M0497,2025-05,10
M0498,2025-05,5
M0499,2025-05,8
M0500,2025-05,7
M0501,2025-05,9
M0502,2025-05,5
M0503,2025-05,9
M0504,2025-05,6
M0505,2025-05,6
M0506,2025-05,7
M0507,2025-05,3
M0508,2025-05,8
M0509,2025-05,7
M0510,2025-05,6
M0511,2025-05,8
M0512,2025-05,7
M0513,2025-05,2
M0514,2025-05,5
M0515,2025-05,9
M0516,2025-05,8
M0517,2025-05,6
M0518,2025-05,5
M0519,2025-05,8
M0520,2025-05,9
M0521,2025-05,10
M0522,2025-05,10
M0523,2025-06,6
M0524,2025-06,8
M0525,2025-06,10
M0526,2025-06,9
M0527,2025-06,6
M0528,2025-06,6
M0529,2025-06,10
M0530,2025-06,9
M0531,2025-06,7
M0532,2025-06,9
M0533,2025-06,9
M0534,2025-06,7
M0535,2025-06,7
M0536,2025-06,5
M0537,2025-06,6
M0538,2025-06,4
M0539,2025-06,8
M0540,2025-06,8
M0541,2025-06,7
M0542,2025-06,6
M0543,2025-06,6
M0544,2025-06,8
M0545,2025-06,6
M0546,2025-06,8
M0547,2025-06,8
M0548,2025-07,6
M0549,2025-07,7
M0550,2025-07,6
M0551,2025-07,5
M0552,2025-07,7
M0553,2025-07,8
M0554,2025-07,8
M0555,2025-07,10
M0556,2025-07,5
M0557,2025-07,8
M0558,2025-07,8
M0559,2025-07,7
M0560,2025-07,8
M0561,2025-07,9
M0562,2025-07,9
M0563,2025-07,5
M0564,2025-07,7
M0565,2025-07,9
M0566,2025-07,10
M0567,2025-07,6
M0568,2025-07,4
M0569,2025-07,6
M0570,2025-07,8
M0571,2025-07,8
M0572,2025-07,8
M0573,2025-07,7
M0574,2025-07,7
M0575,2025-07,7
M0576,2025-07,9
M0577,2025-08,5
M0578,2025-08,8
M0579,2025-08,8
M0580,2025-08,10
M0581,2025-08,7
M0582,2025-08,10
M0583,2025-08,7
M0584,2025-08,6
M0585,2025-08,7
M0586,2025-08,8
M0587,2025-08,6
M0588,2025-08,7
M0589,2025-08,5
M0590,2025-08,9
M0591,2025-08,8
M0592,2025-08,6
M0593,2025-08,7
M0594,2025-08,5
M0595,2025-08,6
M0596,2025-08,7
M0597,2025-08,6
M0598,2025-08,10
M0599,2025-08,10
M0600,2025-08,8
M0601,2025-08,5
M0602,2025-08,9
M0603,2025-08,7
M0604,2025-08,9
M0605,2025-08,5
M0606,2025-08,8
M0607,2025-08,7
M0608,2025-08,10
M0609,2025-09,10
M0610,2025-09,6
M0611,2025-09,7
M0612,2025-09,6
M0613,2025-09,8
M0614,2025-09,8
M0615,2025-09,8
M0616,2025-09,8
M0617,2025-09,6
M0618,2025-09,6
M0619,2025-09,7
M0620,2025-09,7
M0621,2025-09,8
M0622,2025-09,7
M0623,2025-09,8
M0624,2025-09,6
M0625,2025-09,5
M0626,2025-09,3
M0627,2025-09,6
M0628,2025-09,6
M0629,2025-09,1
M0630,2025-09,10
M0631,2025-09,7
M0632,2025-09,7
M0633,2025-09,7
M0634,2025-09,10
M0635,2025-09,10
M0636,2025-09,10
M0637,2025-09,7
M0638,2025-09,10
M0639,2025-09,10
M0640,2025-09,7
M0641,2025-09,7
M0642,2025-09,7
M0643,2025-10,8
M0644,2025-10,10
M0645,2025-10,5
M0646,2025-10,7
M0647,2025-10,7
M0648,2025-10,8
M0649,2025-10,7
M0650,2025-10,10
M0651,2025-10,6
M0652,2025-10,7
M0653,2025-10,7
M0654,2025-10,9
M0655,2025-10,8
M0656,2025-10,8
M0657,2025-10,7
M0658,2025-10,6
M0659,2025-10,7
M0660,2025-10,5
M0661,2025-10,9
M0662,2025-10,10
M0663,2025-10,9
M0664,2025-10,6
M0665,2025-10,8
M0666,2025-10,8
M0667,2025-10,6
M0668,2025-10,6
M0669,2025-10,10
M0670,2025-10,7
M0671,2025-10,6
M0672,2025-10,9
M0673,2025-10,5
M0674,2025-10,7
M0675,2025-10,7
M0676,2025-10,5
M0677,2025-10,5
M0678,2025-10,8
M0679,2025-11,8
M0680,2025-11,9
M0681,2025-11,7
M0682,2025-11,10
M0683,2025-11,6
M0684,2025-11,10
M0685,2025-11,0
M0686,2025-11,6
M0687,2025-11,7
M0688,2025-11,10
M0689,2025-11,6
M0690,2025-11,4
M0691,2025-11,8
M0692,2025-11,10
M0693,2025-11,10
M0694,2025-11,9
M0695,2025-11,10
M0696,2025-11,10
M0697,2025-11,4
M0698,2025-11,7
M0699,2025-11,6
M0700,2025-11,9
M0701,2025-11,9
M0702,2025-11,8
M0703,2025-11,4
M0704,2025-11,9
M0705,2025-11,9
M0706,2025-11,6
M0707,2025-11,6
M0708,2025-11,8
M0709,2025-11,9
M0710,2025-11,8
M0711,2025-12,9
M0712,2025-12,7
M0713,2025-12,8
M0714,2025-12,5
M0715,2025-12,10
M0716,2025-12,10
M0717,2025-12,10
M0718,2025-12,3
M0719,2025-12,10
M0720,2025-12,9
M0721,2025-12,6
M0722,2025-12,8
M0723,2025-12,8
M0724,2025-12,7
M0725,2025-12,10
M0726,2025-12,4
M0727,2025-12,6
M0728,2025-12,6
M0729,2025-12,8
M0730,2025-12,10
M0731,2025-12,6
M0732,2025-12,5
M0733,2025-12,5
M0734,2025-12,9
M0735,2025-12,9
M0736,2025-12,7
M0737,2025-12,8
M0738,2025-12,7
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const FONT = "'Schibsted Grotesk', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const INK = "#111111", MUTE = "#767676", TEXTMUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd";

// Round half up like the book (toFixed); drop a trailing .0 when strip is true.
const fmt = (x, dp = 1, strip = true) => { const s = x.toFixed(dp); return strip && dp === 1 ? s.replace(/\\.0$/, "") : s; };

function T(g, x, y, s, o = {}) {
  const t = g.append("text").attr("x", x).attr("y", y).attr("font-family", o.mono ? MONO : FONT)
    .attr("font-size", o.size || 12).attr("font-weight", o.weight || 400).attr("fill", o.fill || INK)
    .attr("text-anchor", o.anchor || "start").text(s);
  if (o.halo) t.attr("stroke", "#ffffff").attr("stroke-width", 4).attr("paint-order", "stroke");
  return t;
}
function L(g, x1, y1, x2, y2, stroke = INK, sw = 1, dash) {
  const l = g.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2).attr("stroke", stroke).attr("stroke-width", sw);
  if (dash) l.attr("stroke-dasharray", dash);
  return l;
}
function C(g, x, y, r, fill = INK, op = 1, stroke = "none", sw = 1) {
  return g.append("circle").attr("cx", x).attr("cy", y).attr("r", r).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw);
}
function R(g, x, y, w, h, fill = INK, op = 1) {
  return g.append("rect").attr("x", x).attr("y", y).attr("width", w).attr("height", h).attr("fill", fill).attr("fill-opacity", op);
}
function P(g, d, fill = "none", stroke = INK, sw = 1, op = 1) {
  return g.append("path").attr("d", d).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw).attr("stroke-linejoin", "round");
}
function note(g, x, y, s, maxChars, size = 11, fill = TEXTMUTE) {
  const lines = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && cur.length + 1 + w.length > maxChars) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  lines.push(cur);
  lines.forEach((ln, i) => T(g, x, y + i * 15, ln, { size, fill }));
}
// A fresh svg inside #chart with title and desc for assistive technology.
function newSvg(W, H, title, desc) {
  const svg = d3.select("#chart").attr("width", W).attr("height", H).attr("viewBox", \`0 0 \${W} \${H}\`)
    .attr("role", "img").attr("aria-labelledby", "svg-title svg-desc").attr("font-family", FONT);
  svg.selectAll("*").remove();
  svg.append("title").attr("id", "svg-title").text(title);
  svg.append("desc").attr("id", "svg-desc").text(desc);
  svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#ffffff");
  return svg;
}
function fillTable(sel, caption, head, rows) {
  const t = d3.select(sel);
  t.selectAll("*").remove();
  t.append("caption").text(caption);
  t.append("thead").append("tr").selectAll("th").data(head).join("th").attr("scope", "col").text((d) => d);
  t.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td").data((r) => r).join("td").text((d) => d);
}

const SYN = "Synthetic survey invented for teaching";
const readScores = (text, group) => d3.csvParse(text.trim()).filter((r) => r.score !== "").map((r) => [r[group], +r.score]);
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const sd = (v) => { const m = mean(v); return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1)); };
// 2.5th to 97.5th percentile style: linear interpolation between order statistics (type 7)
function percentile(v, p) {
  const s = [...v].sort((a, b) => a - b), h = (s.length - 1) * p, lo = Math.floor(h), hi = Math.min(lo + 1, s.length - 1);
  return s[lo] + (h - lo) * (s[hi] - s[lo]);
}
// Student's t quantile: regularized incomplete beta by continued fraction, then bisection.
function lgamma(x) {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x, t = x + 5.5, s = 1.000000000190015;
  t -= (x + 0.5) * Math.log(t);
  for (const cj of c) s += cj / ++y;
  return -t + Math.log((2.5066282746310005 * s) / x);
}
function betacf(x, a, b) {
  const tiny = 1e-300;
  let c = 1, d = 1 - ((a + b) * x) / (a + 1);
  if (Math.abs(d) < tiny) d = tiny;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d; h *= d * c;
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-14) break;
  }
  return h;
}
function ibeta(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betacf(x, a, b)) / a : 1 - (bt * betacf(1 - x, b, a)) / b;
}
const tCdf = (t, df) => { const tail = 0.5 * ibeta(df / (df + t * t), df / 2, 0.5); return t >= 0 ? 1 - tail : tail; };
function tQuantile(p, df) {
  let lo = 0, hi = 1000;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (tCdf(mid, df) < p) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
// n, mean, sd, 95% t-interval for the mean, and the 2.5th-97.5th percentile range of individual scores.
function summarize(v) {
  const n = v.length, m = mean(v), s = n > 1 ? sd(v) : 0, half = n > 1 ? (tQuantile(0.975, n - 1) * s) / Math.sqrt(n) : 0;
  return { n, mean: m, sd: s, ciLow: m - half, ciHigh: m + half, spreadLow: percentile(v, 0.025), spreadHigh: percentile(v, 0.975) };
}
const groupSummaries = (rows) => [...new Set(rows.map((r) => r[0]))].sort().map((name) => ({ name, ...summarize(rows.filter((r) => r[0] === name).map((r) => r[1])) }));
// Seeded generator: same sequence in every browser, in Node and in the Python example.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f2 = (x) => fmt(x, 2, false);
const fmtS = (x) => f2(x).replace(/0+$/, "").replace(/\\.$/, "");

const MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ");
const monthLabel = (m) => { const [y, mm] = m.split("-"); return \`\${MONTHS[+mm - 1]} \${y.slice(2)}\`; };

function drawShadedBand(csvText) {
  const rows = readScores(csvText, "month"), ms = groupSummaries(rows), n = ms.length;
  const W = 760, left = 28, top = 62, plotH = 300, yBottom = top + plotH;
  const px = d3.scalePoint().domain(ms.map((m) => m.name)).range([left + 8, W - 12]);
  const sy = d3.scaleLinear().domain([0, 10]).range([yBottom, top]);
  const svg = newSvg(W, yBottom + 52, "Monthly mean customer satisfaction with a 95% interval for the monthly mean and every individual score",
    \`\${n} months, \${ms[0].name} to \${ms[n - 1].name}. Dots: each customer's score, 0 to 10. Shaded band: 95% interval for the monthly mean. Line: monthly mean. \${SYN}.\`);
  T(svg, 0, 20, "Customer satisfaction by month", { size: 13, weight: 700 });
  for (const t of [0, 2, 4, 6, 8, 10]) {
    L(svg, left, sy(t), W - 4, sy(t), t === 0 ? AXIS : GRID);
    T(svg, left - 6, sy(t) + 4, t, { size: 11, anchor: "end", fill: TEXTMUTE, mono: true });
  }
  for (const m of ms.filter((m) => m.name.endsWith("-01") || m.name.endsWith("-07"))) {
    L(svg, px(m.name), yBottom, px(m.name), yBottom + 5, AXIS);
    T(svg, px(m.name), yBottom + 18, monthLabel(m.name), { size: 11, anchor: "middle", fill: TEXTMUTE, mono: true });
  }
  T(svg, left, yBottom + 40, "Score, 0-10 (one dot per customer response; synthetic survey)", { size: 11, fill: TEXTMUTE });
  const rand = mulberry32(7), step = px.step(), dots = svg.append("g").attr("aria-hidden", "true");
  for (const [month, score] of rows) {
    const x = px(month) + (rand() - 0.5) * step * 0.8;
    C(dots, x, sy(score) + (rand() - 0.5) * 5, 1.8, MUTE, 0.45);
  }
  const band = d3.area().x((m) => px(m.name)).y0((m) => sy(m.ciLow)).y1((m) => sy(m.ciHigh));
  P(svg, band(ms), INK, "none", 0, 0.22);
  P(svg, d3.line().x((m) => px(m.name)).y((m) => sy(m.mean))(ms), "none", INK, 1.5);
  svg.append("g").selectAll("g").data(ms).join("g").attr("tabindex", 0).attr("role", "group")
    .attr("aria-label", (m) => \`\${monthLabel(m.name)}: \${m.n} responses, mean \${f2(m.mean)}, 95% interval for the monthly mean \${f2(m.ciLow)} to \${f2(m.ciHigh)}.\`)
    .each(function (m) { C(d3.select(this), px(m.name), sy(m.mean), 3, INK); });
  C(svg, 13, 36, 2.5, MUTE, 0.8); T(svg, 34, 40, "each dot is one customer's score", { size: 11.5 });
  R(svg, 250, 30, 26, 12, INK, 0.22); T(svg, 284, 40, "shaded band: 95% interval for the monthly mean", { size: 11.5 });
  L(svg, 560, 36, 586, 36, INK, 1.5); C(svg, 573, 36, 3, INK); T(svg, 594, 40, "line: monthly mean", { size: 11.5 });
  const byMonth = new Map(ms.map((m) => [m.name, m]));
  const inside = rows.filter(([month, s]) => s >= byMonth.get(month).ciLow && s <= byMonth.get(month).ciHigh).length;
  fillTable("#summary", \`\${SYN}: scores 0-10 by month. \${inside} of \${rows.length} responses (\${fmt((inside / rows.length) * 100)}%) fall inside the band. Mean, 95% t-interval for the monthly mean, and the 2.5th-97.5th percentile range of individual scores.\`,
    ["Month", "Responses", "Mean", "95% interval for the monthly mean", "95% of individual scores"],
    ms.map((m) => [m.name, m.n, f2(m.mean), \`\${f2(m.ciLow)} to \${f2(m.ciHigh)}\`, \`\${fmtS(m.spreadLow)} to \${fmtS(m.spreadHigh)}\`]));
}

drawShadedBand(document.getElementById("data").textContent);
<\/script>
</body>
</html>
`,ux=`#!/usr/bin/env python3
"""Monthly mean satisfaction with a 95% t-interval band and every individual score drawn under it. Standard library only.

Usage: python3 shaded-band.py <input.csv> <output.svg>
Input: monthly.csv: response_id, month, score (0-10)
Writes a standalone SVG with <title> and <desc>, and prints a one-line finding.
Method: interval for a mean is the t-interval, mean +/- t(0.975, n-1) * s / sqrt(n);
the range for individual scores is the 2.5th to 97.5th percentile (linear interpolation).
"""
import csv
import math
import sys
from decimal import Decimal, ROUND_HALF_UP
from xml.sax.saxutils import escape

GROUP = "month"

FONT = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"
INK, MUTE, TEXTMUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"


def fmt(x, dp=1, strip=True):
    """Round half up (like JavaScript toFixed); strip a trailing .0 when strip is True."""
    s = str(Decimal(repr(round(x, 9))).quantize(Decimal(1).scaleb(-dp), rounding=ROUND_HALF_UP))
    return s[:-2] if strip and dp == 1 and s.endswith(".0") else s


class Svg:
    """Tiny SVG writer. Presentation attributes only, so the file stands alone."""

    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc, self.parts = w, h, title, desc, []

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{stroke}" stroke-width="{sw}"{d}/>')

    def rect(self, x, y, w, h, fill=INK, op=1, stroke="none", sw=1, cls=""):
        c = f' class="{cls}"' if cls else ""
        self.parts.append(f'<rect{c} x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def circle(self, x, y, r, fill=INK, op=1, stroke="none", sw=1):
        self.parts.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def path(self, d, fill="none", stroke=INK, sw=1, op=1):
        self.parts.append(f'<path d="{d}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')

    def text(self, x, y, s, size=12, anchor="start", fill=INK, weight=400, mono=False, halo=False):
        h = f' stroke="#ffffff" stroke-width="4" paint-order="stroke"' if halo else ""
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}" font-family="{MONO if mono else FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{h}>{escape(str(s))}</text>')

    def wrapped(self, x, y, s, max_chars, size=11, fill=TEXTMUTE):
        lines, cur = [], ""
        for w in s.split():
            if cur and len(cur) + 1 + len(w) > max_chars:
                lines.append(cur)
                cur = w
            else:
                cur = f"{cur} {w}".strip()
        lines.append(cur)
        for i, ln in enumerate(lines):
            self.text(x, y + i * 15, ln, size=size, fill=fill)

    def save(self, path):
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" '
                f'role="img" aria-labelledby="svg-title svg-desc" font-family="{FONT}">'
                f'<title id="svg-title">{escape(self.title)}</title><desc id="svg-desc">{escape(self.desc)}</desc>'
                f'<rect width="{self.w}" height="{self.h}" fill="#ffffff"/>')
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + "\\n" + "\\n".join(self.parts) + "\\n</svg>\\n")


SYN = "Synthetic survey invented for teaching"
M32 = 0xFFFFFFFF


def read_scores(path, group):
    """Rows of (group value, score). group is the column to group by ('branch' or 'month')."""
    with open(path, newline="", encoding="utf-8") as f:
        return [(r[group], float(r["score"])) for r in csv.DictReader(f) if r["score"].strip() != ""]


def mean(v):
    return sum(v) / len(v)


def sd(v):
    m = mean(v)
    return math.sqrt(sum((x - m) ** 2 for x in v) / (len(v) - 1))


def percentile(v, p):
    """Linear interpolation between order statistics (type 7)."""
    s = sorted(v)
    h = (len(s) - 1) * p
    lo = math.floor(h)
    hi = min(lo + 1, len(s) - 1)
    return s[lo] + (h - lo) * (s[hi] - s[lo])


# Student's t quantile: regularized incomplete beta by continued fraction, then bisection.
def _betacf(x, a, b):
    tiny = 1e-300
    c, d = 1.0, 1 - (a + b) * x / (a + 1)
    d = 1 / (d if abs(d) > tiny else tiny)
    h = d
    for m in range(1, 301):
        m2 = 2 * m
        for aa in (m * (b - m) * x / ((a + m2 - 1) * (a + m2)), -(a + m) * (a + b + m) * x / ((a + m2) * (a + m2 + 1))):
            d = 1 + aa * d
            d = d if abs(d) > tiny else tiny
            c = 1 + aa / c
            c = c if abs(c) > tiny else tiny
            d = 1 / d
            delta = d * c
            h *= delta
        if abs(delta - 1) < 1e-14:
            break
    return h


def _ibeta(x, a, b):
    if x <= 0:
        return 0.0
    if x >= 1:
        return 1.0
    bt = math.exp(math.lgamma(a + b) - math.lgamma(a) - math.lgamma(b) + a * math.log(x) + b * math.log(1 - x))
    if x < (a + 1) / (a + b + 2):
        return bt * _betacf(x, a, b) / a
    return 1 - bt * _betacf(1 - x, b, a) / b


def t_cdf(t, df):
    tail = 0.5 * _ibeta(df / (df + t * t), df / 2, 0.5)
    return 1 - tail if t >= 0 else tail


def t_quantile(p, df):
    lo, hi = 0.0, 1000.0
    for _ in range(200):
        mid = (lo + hi) / 2
        if t_cdf(mid, df) < p:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def summarize(v):
    """n, mean, sd, 95% t-interval for the mean, and the 2.5th-97.5th percentile range of individual scores."""
    n, m = len(v), mean(v)
    s = sd(v) if n > 1 else 0.0
    half = t_quantile(0.975, n - 1) * s / math.sqrt(n) if n > 1 else 0.0
    return {"n": n, "mean": m, "sd": s, "ci_low": m - half, "ci_high": m + half,
            "spread_low": percentile(v, 0.025), "spread_high": percentile(v, 0.975)}


def group_summaries(rows):
    names = sorted({g for g, _ in rows})
    return [dict(name=g, **summarize([s for k, s in rows if k == g])) for g in names]


def mulberry32(seed):
    """Seeded generator, same sequence as the book's JavaScript."""
    state = [seed & M32]

    def rand():
        state[0] = (state[0] + 0x6D2B79F5) & M32
        t = state[0]
        t = ((t ^ (t >> 15)) * (t | 1)) & M32
        t ^= (t + (((t ^ (t >> 7)) * (t | 61)) & M32)) & M32
        return ((t ^ (t >> 14)) & M32) / 4294967296
    return rand


def fmt_s(x):
    return fmt(x, 2).rstrip("0").rstrip(".") if "." in fmt(x, 2) else fmt(x, 2)


MONTHS = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split()


def month_label(m):
    y, mm = m.split("-")
    return f"{MONTHS[int(mm) - 1]} {y[2:]}"


def draw(rows, out):
    ms = group_summaries(rows)  # sorted by month, time order
    n = len(ms)
    W, left, top, plot_h = 760, 28, 62, 300
    y_bottom = top + plot_h
    step = (W - 12 - (left + 8)) / (n - 1)
    xm = {m["name"]: left + 8 + i * step for i, m in enumerate(ms)}
    sy = lambda v: y_bottom - v / 10 * plot_h
    svg = Svg(W, y_bottom + 52, "Monthly mean customer satisfaction with a 95% interval for the monthly mean and every individual score",
              f"{n} months, {ms[0]['name']} to {ms[-1]['name']}. Dots: each customer's score, 0 to 10. Shaded band: 95% interval for the monthly mean. Line: monthly mean. {SYN}.")
    svg.text(0, 20, "Customer satisfaction by month", 13, "start", INK, 700)
    for t in (0, 2, 4, 6, 8, 10):
        svg.line(left, sy(t), W - 4, sy(t), AXIS if t == 0 else GRID)
        svg.text(left - 6, sy(t) + 4, t, 11, "end", TEXTMUTE, mono=True)
    for m in ms:
        if m["name"].endswith("-01") or m["name"].endswith("-07"):
            svg.line(xm[m["name"]], y_bottom, xm[m["name"]], y_bottom + 5, AXIS)
            svg.text(xm[m["name"]], y_bottom + 18, month_label(m["name"]), 11, "middle", TEXTMUTE, mono=True)
    svg.text(left, y_bottom + 40, "Score, 0-10 (one dot per customer response; synthetic survey)", 11, "start", TEXTMUTE)
    rand = mulberry32(7)
    for month, score in rows:
        x = xm[month] + (rand() - 0.5) * step * 0.8
        svg.circle(x, sy(score) + (rand() - 0.5) * 5, 1.8, MUTE, 0.45)
    upper = "L".join(f"{xm[m['name']]:.2f},{sy(m['ci_high']):.2f}" for m in ms)
    lower = "L".join(f"{xm[m['name']]:.2f},{sy(m['ci_low']):.2f}" for m in reversed(ms))
    svg.path(f"M{upper}L{lower}Z", INK, "none", 0, 0.22)
    svg.path("M" + "L".join(f"{xm[m['name']]:.2f},{sy(m['mean']):.2f}" for m in ms), sw=1.5)
    for m in ms:
        svg.circle(xm[m["name"]], sy(m["mean"]), 3, INK)
    # key
    svg.circle(13, 36, 2.5, MUTE, 0.8)
    svg.text(34, 40, "each dot is one customer's score", 11.5)
    svg.rect(250, 30, 26, 12, INK, 0.22)
    svg.text(284, 40, "shaded band: 95% interval for the monthly mean", 11.5)
    svg.line(560, 36, 586, 36, INK, 1.5)
    svg.circle(573, 36, 3, INK)
    svg.text(594, 40, "line: monthly mean", 11.5)
    svg.save(out)
    inside = sum(1 for month, score in rows if next(m for m in ms if m["name"] == month)["ci_low"] <= score <= next(m for m in ms if m["name"] == month)["ci_high"])
    lowest, highest, last = min(ms, key=lambda m: m["mean"]), max(ms, key=lambda m: m["mean"]), ms[-1]
    f = lambda x: fmt(x, 2, False)
    print(f"{n} months, {len(rows)} responses: lowest mean {lowest['name']} {f(lowest['mean'])} (interval {f(lowest['ci_low'])} to {f(lowest['ci_high'])}); "
          f"highest {highest['name']} {f(highest['mean'])}; last month {last['name']} n={last['n']} mean {f(last['mean'])} (interval {f(last['ci_low'])} to {f(last['ci_high'])}); "
          f"only {inside} of {len(rows)} responses ({fmt(inside / len(rows) * 100)}%) fall inside the band.")


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    draw(read_scores(sys.argv[1], GROUP), sys.argv[2])


if __name__ == "__main__":
    main()
`,dx='# Shaded band in Excel (native area chart)\n\nExcel has no band chart, but stacked areas plus a line draw one. The trick is to stack a transparent base up to the lower limit and a shaded layer for the width.\n\n1. Paste `monthly.csv` into a sheet: A `response_id`, B `month`, C `score`. List the 24 months (`2024-01` to `2025-12`) in E2:E25.\n2. Monthly summary: F `n` `=COUNTIF($B$2:$B$739,E2)`; G `mean` `=AVERAGEIF($B$2:$B$739,E2,$C$2:$C$739)`; H `sd` `=STDEV.S(IF($B$2:$B$739=E2,$C$2:$C$739))` (Ctrl+Shift+Enter before Excel 365).\n3. Half-width I: `=CONFIDENCE.T(0.05,H2,F2)`. Then J `lower` `=G2-I2` and K `width` `=2*I2`. This is the book\'s t-interval, mean +/- t(0.975, n-1) x s / sqrt(n).\n4. Select E, J and K and choose Insert > Stacked Area. Format series "lower" with no fill (transparent) and series "width" with gray fill at 70% transparency. Vertical axis: Minimum 0, Maximum 10.\n5. Add the mean: Select Data > Add, series name "Monthly mean", values `G2:G25`; right-click it > Change Series Chart Type > Line, dark, 1.5 pt, circle markers size 5.\n6. Individual scores: add a scatter series with X = month position (`=MATCH(B2,$E$2:$E$25,0)` in column L, plus `=RAND()-0.5` times 0.8 for jitter) and Y = `C2:C739`, small gray circles with 55% transparency. Put it on the same axes. Because the area chart treats months as categories 1 to 24 on a shared axis, a scatter series with X from 1 to 24 lines up with them. Freeze the jitter with Paste Special > Values; Excel cannot seed `RAND()`.\n7. Label the band: add a legend with "Shaded band: 95% interval for the monthly mean", "Line: monthly mean" and "Dots: individual customers". Add a title, a note "Synthetic data", and alt text.\n\n## What Excel cannot do natively\n\n- It cannot draw a band from an upper and lower column directly; the transparent-base stack in step 4 is the workaround.\n- It cannot seed `RAND()`, so the jitter differs from the book\'s.\n- Mixing an area chart and a scatter series on the same category axis can misalign by half a category in some versions; check that January\'s dots sit over January\'s band.\n',fx=`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Outcome samples: twenty possible repeat surveys of Birch</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  body { font-family: sans-serif; max-width: 800px; margin: 2rem auto; padding: 0 1rem; color: #222; }
  svg { max-width: 100%; height: auto; }
  table { border-collapse: collapse; margin-top: 1rem; }
  caption { text-align: left; font-size: 0.9rem; color: #444; padding-bottom: 0.3rem; }
  th, td { border: 1px solid #ccc; padding: 0.25rem 0.6rem; text-align: right; }
  th:first-child, td:first-child { text-align: left; }
</style>
</head>
<body>
<h1>Outcome samples: twenty possible repeat surveys of Birch</h1>
<p>Synthetic survey invented for teaching. Interval for a mean: t-interval, mean &plusmn; t(0.975, n&minus;1) &times; s / &radic;n. Replace the contents of the <code>&lt;script type="text/csv" id="data"&gt;</code> block to use other data (columns respondent_id, branch, score).</p>
<svg id="chart"></svg>
<table id="summary"></table>

<script type="text/csv" id="data">
respondent_id,branch,score
S0001,Alder,5
S0002,Alder,10
S0003,Alder,8
S0004,Alder,8
S0005,Alder,7
S0006,Alder,10
S0007,Alder,5
S0008,Alder,8
S0009,Alder,8
S0010,Alder,9
S0011,Alder,10
S0012,Alder,6
S0013,Alder,8
S0014,Alder,7
S0015,Alder,7
S0016,Alder,9
S0017,Alder,9
S0018,Alder,7
S0019,Alder,7
S0020,Alder,10
S0021,Alder,6
S0022,Alder,7
S0023,Alder,7
S0024,Alder,7
S0025,Alder,10
S0026,Alder,8
S0027,Alder,10
S0028,Alder,6
S0029,Alder,6
S0030,Alder,9
S0031,Alder,3
S0032,Alder,5
S0033,Alder,6
S0034,Alder,9
S0035,Alder,8
S0036,Alder,7
S0037,Alder,9
S0038,Alder,8
S0039,Alder,5
S0040,Alder,9
S0041,Alder,9
S0042,Alder,8
S0043,Alder,4
S0044,Alder,5
S0045,Alder,9
S0046,Alder,5
S0047,Alder,10
S0048,Alder,10
S0049,Alder,7
S0050,Alder,5
S0051,Alder,4
S0052,Alder,8
S0053,Alder,8
S0054,Alder,10
S0055,Alder,6
S0056,Alder,9
S0057,Alder,10
S0058,Alder,9
S0059,Alder,10
S0060,Alder,7
S0061,Alder,6
S0062,Alder,5
S0063,Alder,7
S0064,Alder,9
S0065,Alder,5
S0066,Alder,8
S0067,Alder,10
S0068,Alder,7
S0069,Alder,6
S0070,Alder,7
S0071,Alder,10
S0072,Alder,7
S0073,Alder,8
S0074,Alder,9
S0075,Alder,7
S0076,Alder,8
S0077,Alder,8
S0078,Alder,8
S0079,Alder,7
S0080,Alder,8
S0081,Alder,4
S0082,Alder,8
S0083,Alder,9
S0084,Alder,7
S0085,Alder,9
S0086,Alder,5
S0087,Alder,9
S0088,Alder,10
S0089,Alder,10
S0090,Alder,6
S0091,Alder,7
S0092,Alder,4
S0093,Alder,8
S0094,Alder,9
S0095,Alder,7
S0096,Alder,8
S0097,Alder,8
S0098,Alder,8
S0099,Alder,9
S0100,Alder,6
S0101,Alder,5
S0102,Alder,6
S0103,Alder,8
S0104,Alder,6
S0105,Alder,8
S0106,Alder,10
S0107,Alder,7
S0108,Alder,7
S0109,Alder,9
S0110,Alder,9
S0111,Alder,9
S0112,Alder,5
S0113,Alder,9
S0114,Alder,6
S0115,Alder,8
S0116,Alder,8
S0117,Alder,8
S0118,Alder,8
S0119,Alder,10
S0120,Alder,8
S0121,Alder,5
S0122,Alder,5
S0123,Alder,9
S0124,Alder,6
S0125,Alder,8
S0126,Alder,5
S0127,Alder,10
S0128,Alder,10
S0129,Alder,8
S0130,Alder,10
S0131,Alder,4
S0132,Alder,8
S0133,Alder,6
S0134,Alder,7
S0135,Alder,7
S0136,Alder,8
S0137,Alder,6
S0138,Alder,9
S0139,Alder,9
S0140,Alder,5
S0141,Alder,7
S0142,Alder,7
S0143,Alder,5
S0144,Alder,6
S0145,Alder,5
S0146,Alder,6
S0147,Alder,10
S0148,Alder,9
S0149,Alder,6
S0150,Alder,7
S0151,Birch,10
S0152,Birch,6
S0153,Birch,5
S0154,Birch,7
S0155,Birch,6
S0156,Birch,5
S0157,Birch,6
S0158,Birch,8
S0159,Birch,10
S0160,Birch,7
S0161,Birch,10
S0162,Birch,7
S0163,Cedar,5
S0164,Cedar,8
S0165,Cedar,8
S0166,Cedar,6
S0167,Cedar,3
S0168,Cedar,7
S0169,Cedar,10
S0170,Cedar,7
S0171,Cedar,8
S0172,Cedar,5
S0173,Cedar,8
S0174,Cedar,10
S0175,Cedar,8
S0176,Cedar,3
S0177,Cedar,10
S0178,Cedar,8
S0179,Cedar,8
S0180,Cedar,5
S0181,Cedar,10
S0182,Cedar,8
S0183,Cedar,6
S0184,Cedar,8
S0185,Cedar,7
S0186,Cedar,3
S0187,Cedar,8
S0188,Cedar,3
S0189,Cedar,5
S0190,Cedar,6
S0191,Cedar,7
S0192,Cedar,6
S0193,Cedar,7
S0194,Cedar,10
S0195,Cedar,6
S0196,Cedar,9
S0197,Cedar,5
S0198,Cedar,3
S0199,Cedar,7
S0200,Cedar,6
S0201,Cedar,5
S0202,Cedar,10
S0203,Cedar,7
S0204,Cedar,9
S0205,Cedar,8
S0206,Cedar,9
S0207,Cedar,8
S0208,Cedar,4
S0209,Cedar,5
S0210,Cedar,6
S0211,Cedar,7
S0212,Cedar,8
S0213,Cedar,9
S0214,Cedar,10
S0215,Cedar,7
S0216,Cedar,10
S0217,Cedar,3
S0218,Cedar,8
S0219,Cedar,8
S0220,Cedar,8
S0221,Cedar,4
S0222,Cedar,5
S0223,Cedar,6
S0224,Cedar,7
S0225,Cedar,9
S0226,Cedar,6
S0227,Cedar,9
S0228,Cedar,7
S0229,Cedar,5
S0230,Cedar,8
S0231,Cedar,5
S0232,Cedar,2
S0233,Cedar,9
S0234,Cedar,6
S0235,Cedar,8
S0236,Cedar,6
S0237,Cedar,6
S0238,Cedar,8
S0239,Cedar,8
S0240,Cedar,9
S0241,Cedar,6
S0242,Cedar,6
S0243,Cedar,9
S0244,Cedar,6
S0245,Cedar,5
S0246,Cedar,7
S0247,Cedar,8
S0248,Cedar,10
S0249,Cedar,10
S0250,Cedar,5
S0251,Cedar,8
S0252,Cedar,2
S0253,Cedar,10
S0254,Cedar,3
S0255,Cedar,7
S0256,Cedar,7
S0257,Cedar,4
S0258,Cedar,7
S0259,Cedar,9
S0260,Cedar,5
S0261,Cedar,6
S0262,Cedar,7
S0263,Cedar,7
S0264,Cedar,4
S0265,Cedar,4
S0266,Cedar,7
S0267,Cedar,10
S0268,Cedar,8
S0269,Cedar,7
S0270,Cedar,5
S0271,Cedar,8
S0272,Cedar,8
S0273,Cedar,9
S0274,Cedar,5
S0275,Cedar,7
S0276,Cedar,5
S0277,Cedar,8
S0278,Cedar,9
S0279,Cedar,9
S0280,Cedar,4
S0281,Cedar,6
S0282,Cedar,10
S0283,Cedar,5
S0284,Cedar,7
S0285,Cedar,5
S0286,Cedar,8
S0287,Cedar,8
S0288,Cedar,10
S0289,Cedar,5
S0290,Cedar,7
S0291,Cedar,8
S0292,Cedar,7
S0293,Cedar,7
S0294,Cedar,5
S0295,Cedar,7
S0296,Cedar,6
S0297,Cedar,9
S0298,Cedar,6
S0299,Cedar,8
S0300,Cedar,10
S0301,Cedar,9
S0302,Cedar,10
S0303,Cedar,6
S0304,Cedar,5
S0305,Cedar,8
S0306,Cedar,4
S0307,Cedar,7
S0308,Cedar,8
S0309,Cedar,9
S0310,Cedar,6
S0311,Cedar,9
S0312,Cedar,6
S0313,Cedar,8
S0314,Cedar,4
S0315,Cedar,5
S0316,Cedar,8
S0317,Cedar,7
S0318,Cedar,8
S0319,Cedar,9
S0320,Cedar,10
S0321,Cedar,5
S0322,Cedar,9
S0323,Cedar,8
S0324,Cedar,7
S0325,Cedar,7
S0326,Cedar,9
S0327,Cedar,7
S0328,Cedar,5
S0329,Cedar,6
S0330,Cedar,6
S0331,Cedar,9
S0332,Cedar,7
S0333,Cedar,6
S0334,Cedar,3
S0335,Cedar,7
S0336,Cedar,6
S0337,Cedar,8
S0338,Cedar,8
S0339,Cedar,5
S0340,Cedar,6
S0341,Cedar,8
S0342,Cedar,7
S0343,Cedar,4
S0344,Cedar,5
S0345,Cedar,1
S0346,Cedar,10
S0347,Cedar,7
S0348,Cedar,7
S0349,Cedar,9
S0350,Cedar,10
S0351,Cedar,7
S0352,Cedar,10
S0353,Cedar,5
S0354,Cedar,5
S0355,Cedar,6
S0356,Cedar,10
S0357,Cedar,4
S0358,Cedar,9
S0359,Cedar,8
S0360,Cedar,8
S0361,Cedar,3
S0362,Cedar,5
S0363,Cedar,2
S0364,Cedar,2
S0365,Cedar,8
S0366,Cedar,8
S0367,Cedar,9
S0368,Cedar,4
S0369,Cedar,9
S0370,Cedar,6
S0371,Cedar,7
S0372,Cedar,7
S0373,Cedar,6
S0374,Cedar,7
S0375,Cedar,8
S0376,Cedar,7
S0377,Cedar,5
S0378,Cedar,7
S0379,Cedar,7
S0380,Cedar,9
S0381,Cedar,3
S0382,Cedar,4
S0383,Cedar,10
S0384,Cedar,5
S0385,Cedar,10
S0386,Cedar,10
S0387,Cedar,10
S0388,Cedar,9
S0389,Cedar,6
S0390,Cedar,4
S0391,Cedar,4
S0392,Cedar,9
S0393,Cedar,8
S0394,Cedar,9
S0395,Cedar,5
S0396,Cedar,6
S0397,Cedar,9
S0398,Cedar,7
S0399,Cedar,3
S0400,Cedar,6
S0401,Cedar,7
S0402,Cedar,9
S0403,Cedar,7
S0404,Cedar,10
S0405,Cedar,6
S0406,Cedar,7
S0407,Cedar,10
S0408,Cedar,7
S0409,Cedar,10
S0410,Cedar,9
S0411,Cedar,7
S0412,Cedar,10
S0413,Cedar,6
S0414,Cedar,5
S0415,Cedar,7
S0416,Cedar,10
S0417,Cedar,9
S0418,Cedar,8
S0419,Cedar,3
S0420,Cedar,10
S0421,Cedar,4
S0422,Cedar,9
S0423,Cedar,10
S0424,Cedar,7
S0425,Cedar,7
S0426,Cedar,6
S0427,Cedar,6
S0428,Cedar,10
S0429,Cedar,10
S0430,Cedar,9
S0431,Cedar,6
S0432,Cedar,10
S0433,Cedar,10
S0434,Cedar,7
S0435,Cedar,4
S0436,Cedar,9
S0437,Cedar,9
S0438,Cedar,7
S0439,Cedar,4
S0440,Cedar,5
S0441,Cedar,9
S0442,Cedar,8
S0443,Cedar,10
S0444,Cedar,9
S0445,Cedar,4
S0446,Cedar,8
S0447,Cedar,8
S0448,Cedar,9
S0449,Cedar,10
S0450,Cedar,8
S0451,Cedar,8
S0452,Cedar,6
S0453,Cedar,5
S0454,Cedar,7
S0455,Cedar,5
S0456,Cedar,7
S0457,Cedar,10
S0458,Cedar,6
S0459,Cedar,8
S0460,Cedar,8
S0461,Cedar,6
S0462,Cedar,6
S0463,Cedar,8
S0464,Cedar,10
S0465,Cedar,6
S0466,Cedar,7
S0467,Cedar,7
S0468,Cedar,6
S0469,Cedar,6
S0470,Cedar,5
S0471,Cedar,7
S0472,Cedar,7
S0473,Cedar,4
S0474,Cedar,5
S0475,Cedar,7
S0476,Cedar,6
S0477,Cedar,10
S0478,Cedar,10
S0479,Cedar,8
S0480,Cedar,3
S0481,Cedar,7
S0482,Cedar,6
S0483,Cedar,9
S0484,Cedar,10
S0485,Cedar,6
S0486,Cedar,7
S0487,Cedar,6
S0488,Cedar,7
S0489,Cedar,9
S0490,Cedar,10
S0491,Cedar,9
S0492,Cedar,5
S0493,Cedar,8
S0494,Cedar,7
S0495,Cedar,5
S0496,Cedar,3
S0497,Cedar,6
S0498,Cedar,8
S0499,Cedar,3
S0500,Cedar,8
S0501,Cedar,5
S0502,Cedar,8
S0503,Cedar,6
S0504,Cedar,7
S0505,Cedar,7
S0506,Cedar,9
S0507,Cedar,10
S0508,Cedar,7
S0509,Cedar,7
S0510,Cedar,8
S0511,Cedar,8
S0512,Cedar,6
S0513,Cedar,5
S0514,Cedar,10
S0515,Cedar,8
S0516,Cedar,10
S0517,Cedar,6
S0518,Cedar,6
S0519,Cedar,5
S0520,Cedar,6
S0521,Cedar,8
S0522,Cedar,8
S0523,Cedar,8
S0524,Cedar,6
S0525,Cedar,5
S0526,Cedar,9
S0527,Cedar,9
S0528,Cedar,7
S0529,Cedar,5
S0530,Cedar,5
S0531,Cedar,10
S0532,Cedar,6
S0533,Cedar,9
S0534,Cedar,6
S0535,Cedar,8
S0536,Cedar,6
S0537,Cedar,3
S0538,Cedar,7
S0539,Cedar,7
S0540,Cedar,10
S0541,Cedar,10
S0542,Cedar,6
S0543,Cedar,4
S0544,Cedar,5
S0545,Cedar,7
S0546,Cedar,8
S0547,Cedar,8
S0548,Cedar,6
S0549,Cedar,7
S0550,Cedar,7
S0551,Cedar,10
S0552,Cedar,7
S0553,Cedar,6
S0554,Cedar,3
S0555,Cedar,8
S0556,Cedar,6
S0557,Cedar,6
S0558,Cedar,4
S0559,Cedar,6
S0560,Cedar,5
S0561,Cedar,6
S0562,Cedar,6
S0563,Dune,10
S0564,Dune,4
S0565,Dune,1
S0566,Dune,8
S0567,Dune,0
S0568,Dune,5
S0569,Dune,7
S0570,Dune,3
S0571,Dune,3
S0572,Dune,8
S0573,Dune,4
S0574,Dune,6
S0575,Dune,5
S0576,Dune,5
S0577,Dune,9
S0578,Dune,10
S0579,Dune,7
S0580,Dune,6
S0581,Dune,6
S0582,Dune,8
S0583,Dune,3
S0584,Dune,9
S0585,Dune,6
S0586,Dune,8
S0587,Dune,3
S0588,Dune,5
S0589,Dune,3
S0590,Dune,10
S0591,Dune,5
S0592,Dune,6
S0593,Dune,7
S0594,Dune,7
S0595,Dune,7
S0596,Dune,6
S0597,Dune,6
S0598,Dune,7
S0599,Dune,6
S0600,Dune,4
S0601,Dune,7
S0602,Dune,4
S0603,Dune,5
S0604,Dune,4
S0605,Dune,3
S0606,Dune,4
S0607,Dune,7
S0608,Dune,10
S0609,Dune,3
S0610,Dune,8
S0611,Dune,7
S0612,Dune,7
S0613,Dune,7
S0614,Dune,10
S0615,Dune,8
S0616,Dune,7
S0617,Dune,8
S0618,Dune,4
S0619,Dune,6
S0620,Dune,6
S0621,Dune,7
S0622,Dune,10
<\/script>
<script src="https://cdn.jsdelivr.net/npm/d3@7.9.0/dist/d3.min.js"><\/script>
<script>
const FONT = "'Schibsted Grotesk', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, monospace";
const INK = "#111111", MUTE = "#767676", TEXTMUTE = "#595959", GRID = "#e6e6e6", AXIS = "#bdbdbd";

// Round half up like the book (toFixed); drop a trailing .0 when strip is true.
const fmt = (x, dp = 1, strip = true) => { const s = x.toFixed(dp); return strip && dp === 1 ? s.replace(/\\.0$/, "") : s; };

function T(g, x, y, s, o = {}) {
  const t = g.append("text").attr("x", x).attr("y", y).attr("font-family", o.mono ? MONO : FONT)
    .attr("font-size", o.size || 12).attr("font-weight", o.weight || 400).attr("fill", o.fill || INK)
    .attr("text-anchor", o.anchor || "start").text(s);
  if (o.halo) t.attr("stroke", "#ffffff").attr("stroke-width", 4).attr("paint-order", "stroke");
  return t;
}
function L(g, x1, y1, x2, y2, stroke = INK, sw = 1, dash) {
  const l = g.append("line").attr("x1", x1).attr("y1", y1).attr("x2", x2).attr("y2", y2).attr("stroke", stroke).attr("stroke-width", sw);
  if (dash) l.attr("stroke-dasharray", dash);
  return l;
}
function C(g, x, y, r, fill = INK, op = 1, stroke = "none", sw = 1) {
  return g.append("circle").attr("cx", x).attr("cy", y).attr("r", r).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw);
}
function R(g, x, y, w, h, fill = INK, op = 1) {
  return g.append("rect").attr("x", x).attr("y", y).attr("width", w).attr("height", h).attr("fill", fill).attr("fill-opacity", op);
}
function P(g, d, fill = "none", stroke = INK, sw = 1, op = 1) {
  return g.append("path").attr("d", d).attr("fill", fill).attr("fill-opacity", op).attr("stroke", stroke).attr("stroke-width", sw).attr("stroke-linejoin", "round");
}
function note(g, x, y, s, maxChars, size = 11, fill = TEXTMUTE) {
  const lines = [];
  let cur = "";
  for (const w of s.split(" ")) {
    if (cur && cur.length + 1 + w.length > maxChars) { lines.push(cur); cur = w; } else cur = (cur + " " + w).trim();
  }
  lines.push(cur);
  lines.forEach((ln, i) => T(g, x, y + i * 15, ln, { size, fill }));
}
// A fresh svg inside #chart with title and desc for assistive technology.
function newSvg(W, H, title, desc) {
  const svg = d3.select("#chart").attr("width", W).attr("height", H).attr("viewBox", \`0 0 \${W} \${H}\`)
    .attr("role", "img").attr("aria-labelledby", "svg-title svg-desc").attr("font-family", FONT);
  svg.selectAll("*").remove();
  svg.append("title").attr("id", "svg-title").text(title);
  svg.append("desc").attr("id", "svg-desc").text(desc);
  svg.append("rect").attr("width", W).attr("height", H).attr("fill", "#ffffff");
  return svg;
}
function fillTable(sel, caption, head, rows) {
  const t = d3.select(sel);
  t.selectAll("*").remove();
  t.append("caption").text(caption);
  t.append("thead").append("tr").selectAll("th").data(head).join("th").attr("scope", "col").text((d) => d);
  t.append("tbody").selectAll("tr").data(rows).join("tr").selectAll("td").data((r) => r).join("td").text((d) => d);
}

const SYN = "Synthetic survey invented for teaching";
const readScores = (text, group) => d3.csvParse(text.trim()).filter((r) => r.score !== "").map((r) => [r[group], +r.score]);
const mean = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const sd = (v) => { const m = mean(v); return Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (v.length - 1)); };
// 2.5th to 97.5th percentile style: linear interpolation between order statistics (type 7)
function percentile(v, p) {
  const s = [...v].sort((a, b) => a - b), h = (s.length - 1) * p, lo = Math.floor(h), hi = Math.min(lo + 1, s.length - 1);
  return s[lo] + (h - lo) * (s[hi] - s[lo]);
}
// Student's t quantile: regularized incomplete beta by continued fraction, then bisection.
function lgamma(x) {
  const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5];
  let y = x, t = x + 5.5, s = 1.000000000190015;
  t -= (x + 0.5) * Math.log(t);
  for (const cj of c) s += cj / ++y;
  return -t + Math.log((2.5066282746310005 * s) / x);
}
function betacf(x, a, b) {
  const tiny = 1e-300;
  let c = 1, d = 1 - ((a + b) * x) / (a + 1);
  if (Math.abs(d) < tiny) d = tiny;
  d = 1 / d;
  let h = d;
  for (let m = 1; m <= 300; m++) {
    const m2 = 2 * m;
    let aa = (m * (b - m) * x) / ((a + m2 - 1) * (a + m2));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d; h *= d * c;
    aa = (-(a + m) * (a + b + m) * x) / ((a + m2) * (a + m2 + 1));
    d = 1 + aa * d; if (Math.abs(d) < tiny) d = tiny;
    c = 1 + aa / c; if (Math.abs(c) < tiny) c = tiny;
    d = 1 / d;
    const del = d * c;
    h *= del;
    if (Math.abs(del - 1) < 1e-14) break;
  }
  return h;
}
function ibeta(x, a, b) {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const bt = Math.exp(lgamma(a + b) - lgamma(a) - lgamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  return x < (a + 1) / (a + b + 2) ? (bt * betacf(x, a, b)) / a : 1 - (bt * betacf(1 - x, b, a)) / b;
}
const tCdf = (t, df) => { const tail = 0.5 * ibeta(df / (df + t * t), df / 2, 0.5); return t >= 0 ? 1 - tail : tail; };
function tQuantile(p, df) {
  let lo = 0, hi = 1000;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (tCdf(mid, df) < p) lo = mid; else hi = mid; }
  return (lo + hi) / 2;
}
// n, mean, sd, 95% t-interval for the mean, and the 2.5th-97.5th percentile range of individual scores.
function summarize(v) {
  const n = v.length, m = mean(v), s = n > 1 ? sd(v) : 0, half = n > 1 ? (tQuantile(0.975, n - 1) * s) / Math.sqrt(n) : 0;
  return { n, mean: m, sd: s, ciLow: m - half, ciHigh: m + half, spreadLow: percentile(v, 0.025), spreadHigh: percentile(v, 0.975) };
}
const groupSummaries = (rows) => [...new Set(rows.map((r) => r[0]))].sort().map((name) => ({ name, ...summarize(rows.filter((r) => r[0] === name).map((r) => r[1])) }));
// Seeded generator: same sequence in every browser, in Node and in the Python example.
function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f2 = (x) => fmt(x, 2, false);
const fmtS = (x) => f2(x).replace(/0+$/, "").replace(/\\.$/, "");

const BRANCH = "Birch", SEED = 2026, COUNT = 20;

function drawOutcomeSamples(csvText) {
  const vals = readScores(csvText, "branch").filter((r) => r[0] === BRANCH).map((r) => r[1]), size = vals.length;
  const rand = mulberry32(SEED);
  // a bootstrap: each draw resamples \`size\` scores with replacement from the observed scores
  const draws = d3.range(COUNT).map((i) => { const scores = d3.range(size).map(() => vals[Math.floor(rand() * vals.length)]); return { index: i + 1, scores, mean: mean(scores) }; });
  const observed = mean(vals), means = draws.map((d) => d.mean);
  const W = 760, cols = 5, gap = 8, ph = 76, top = 34, w = (W - gap * (cols - 1)) / cols;
  const gridBottom = top + Math.ceil(COUNT / cols) * (ph + 14);
  const svg = newSvg(W, gridBottom + 60, \`\${COUNT} possible outcomes of a repeat satisfaction survey at \${BRANCH}\`,
    \`\${COUNT} small panels, each a hypothetical repeat survey of \${BRANCH}. The survey means range from \${f2(d3.min(means))} to \${f2(d3.max(means))}. \${SYN}, seeded resampling (seed \${SEED}).\`);
  T(svg, 0, 18, \`\${COUNT} possible repeat surveys of \${BRANCH}: score of each of \${size} customers (0-10)\`, { size: 13, weight: 700 });
  for (const d of draws) {
    const i = d.index - 1, x0 = (i % cols) * (w + gap), y0 = top + Math.floor(i / cols) * (ph + 14), pad = 6, base = y0 + ph - 18;
    const sx = d3.scaleLinear().domain([0, 10]).range([x0 + pad, x0 + w - pad]);
    const g = svg.append("g").attr("tabindex", 0).attr("role", "group")
      .attr("aria-label", \`Draw \${d.index}: \${size} scores \${[...d.scores].sort((a, b) => a - b).join(", ")}. Mean \${fmt(d.mean, 1, false)}.\`);
    L(g, sx(0), base, sx(10), base, AXIS);
    for (const [t, anchor] of [[0, "start"], [5, "middle"], [10, "end"]]) T(g, sx(t), base + 13, t, { size: 10, anchor, fill: TEXTMUTE, mono: true });
    L(g, sx(observed), y0 + 20, sx(observed), base, MUTE, 1, "3 3");
    const r = Math.max(1.8, Math.min(2.7, (sx(1) - sx(0)) / 2.4)), stack = new Map();
    for (const v of [...d.scores].sort((a, b) => a - b)) {
      const k = stack.get(v) ?? 0;
      stack.set(v, k + 1);
      C(g, sx(v), base - r - 1.5 - k * (2 * r + 1), r, INK, 0.75);
    }
    const mx = sx(d.mean);
    P(g, \`M\${mx - 4},\${base + 3}L\${mx + 4},\${base + 3}L\${mx},\${base - 3}Z\`, INK, INK, 1);
    T(g, x0 + pad, y0 + 11, d.index, { size: 10.5, fill: TEXTMUTE, mono: true });
    T(g, x0 + w - pad, y0 + 11, fmt(d.mean, 1, false), { size: 11, weight: 600, anchor: "end", mono: true });
  }
  note(svg, 0, gridBottom + 12, \`Each panel is one hypothetical repeat survey of \${size} \${BRANCH} customers, resampled with replacement from the \${size} answers we have. Triangle: that survey's mean. Dashed line: the observed mean, \${f2(observed)}. \${SYN}.\`, 120);
  const med = percentile(means, 0.5);
  let typical = draws[0];
  for (const d of draws) if (Math.abs(d.mean - med) < Math.abs(typical.mean - med) - 1e-12) typical = d;
  fillTable("#summary", \`\${SYN}: \${COUNT} repeat surveys of \${size} \${BRANCH} customers (seed \${SEED}). Survey means run from \${f2(d3.min(means))} to \${f2(d3.max(means))}; draw \${typical.index} is the typical one (\${f2(typical.mean)}); \${means.filter((m) => m < 7).length} of \${COUNT} draws fall below 7.\`,
    ["Draw", "Mean", "Scores"], draws.map((d) => [d.index, f2(d.mean), [...d.scores].sort((a, b) => a - b).join(" ")]));
}

drawOutcomeSamples(document.getElementById("data").textContent);
<\/script>
</body>
</html>
`,px=`#!/usr/bin/env python3
"""Twenty hypothetical repeat surveys of one branch (seeded bootstrap resamples), side by side. Standard library only.

Usage: python3 outcome-samples.py <input.csv> <output.svg>
Input: satisfaction.csv: respondent_id, branch, score (0-10); uses the Birch rows
Writes a standalone SVG with <title> and <desc>, and prints a one-line finding.
Method: interval for a mean is the t-interval, mean +/- t(0.975, n-1) * s / sqrt(n);
the range for individual scores is the 2.5th to 97.5th percentile (linear interpolation).
"""
import csv
import math
import sys
from decimal import Decimal, ROUND_HALF_UP
from xml.sax.saxutils import escape

GROUP = "branch"

FONT = "'Schibsted Grotesk', system-ui, sans-serif"
MONO = "'IBM Plex Mono', ui-monospace, monospace"
INK, MUTE, TEXTMUTE, GRID, AXIS = "#111111", "#767676", "#595959", "#e6e6e6", "#bdbdbd"


def fmt(x, dp=1, strip=True):
    """Round half up (like JavaScript toFixed); strip a trailing .0 when strip is True."""
    s = str(Decimal(repr(round(x, 9))).quantize(Decimal(1).scaleb(-dp), rounding=ROUND_HALF_UP))
    return s[:-2] if strip and dp == 1 and s.endswith(".0") else s


class Svg:
    """Tiny SVG writer. Presentation attributes only, so the file stands alone."""

    def __init__(self, w, h, title, desc):
        self.w, self.h, self.title, self.desc, self.parts = w, h, title, desc, []

    def line(self, x1, y1, x2, y2, stroke=INK, sw=1, dash=None):
        d = f' stroke-dasharray="{dash}"' if dash else ""
        self.parts.append(f'<line x1="{x1:.2f}" y1="{y1:.2f}" x2="{x2:.2f}" y2="{y2:.2f}" stroke="{stroke}" stroke-width="{sw}"{d}/>')

    def rect(self, x, y, w, h, fill=INK, op=1, stroke="none", sw=1, cls=""):
        c = f' class="{cls}"' if cls else ""
        self.parts.append(f'<rect{c} x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def circle(self, x, y, r, fill=INK, op=1, stroke="none", sw=1):
        self.parts.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="{r}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}"/>')

    def path(self, d, fill="none", stroke=INK, sw=1, op=1):
        self.parts.append(f'<path d="{d}" fill="{fill}" fill-opacity="{op}" stroke="{stroke}" stroke-width="{sw}" stroke-linejoin="round"/>')

    def text(self, x, y, s, size=12, anchor="start", fill=INK, weight=400, mono=False, halo=False):
        h = f' stroke="#ffffff" stroke-width="4" paint-order="stroke"' if halo else ""
        self.parts.append(
            f'<text x="{x:.2f}" y="{y:.2f}" font-family="{MONO if mono else FONT}" font-size="{size}" '
            f'font-weight="{weight}" fill="{fill}" text-anchor="{anchor}"{h}>{escape(str(s))}</text>')

    def wrapped(self, x, y, s, max_chars, size=11, fill=TEXTMUTE):
        lines, cur = [], ""
        for w in s.split():
            if cur and len(cur) + 1 + len(w) > max_chars:
                lines.append(cur)
                cur = w
            else:
                cur = f"{cur} {w}".strip()
        lines.append(cur)
        for i, ln in enumerate(lines):
            self.text(x, y + i * 15, ln, size=size, fill=fill)

    def save(self, path):
        head = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{self.w}" height="{self.h}" viewBox="0 0 {self.w} {self.h}" '
                f'role="img" aria-labelledby="svg-title svg-desc" font-family="{FONT}">'
                f'<title id="svg-title">{escape(self.title)}</title><desc id="svg-desc">{escape(self.desc)}</desc>'
                f'<rect width="{self.w}" height="{self.h}" fill="#ffffff"/>')
        with open(path, "w", encoding="utf-8") as f:
            f.write(head + "\\n" + "\\n".join(self.parts) + "\\n</svg>\\n")


SYN = "Synthetic survey invented for teaching"
M32 = 0xFFFFFFFF


def read_scores(path, group):
    """Rows of (group value, score). group is the column to group by ('branch' or 'month')."""
    with open(path, newline="", encoding="utf-8") as f:
        return [(r[group], float(r["score"])) for r in csv.DictReader(f) if r["score"].strip() != ""]


def mean(v):
    return sum(v) / len(v)


def sd(v):
    m = mean(v)
    return math.sqrt(sum((x - m) ** 2 for x in v) / (len(v) - 1))


def percentile(v, p):
    """Linear interpolation between order statistics (type 7)."""
    s = sorted(v)
    h = (len(s) - 1) * p
    lo = math.floor(h)
    hi = min(lo + 1, len(s) - 1)
    return s[lo] + (h - lo) * (s[hi] - s[lo])


# Student's t quantile: regularized incomplete beta by continued fraction, then bisection.
def _betacf(x, a, b):
    tiny = 1e-300
    c, d = 1.0, 1 - (a + b) * x / (a + 1)
    d = 1 / (d if abs(d) > tiny else tiny)
    h = d
    for m in range(1, 301):
        m2 = 2 * m
        for aa in (m * (b - m) * x / ((a + m2 - 1) * (a + m2)), -(a + m) * (a + b + m) * x / ((a + m2) * (a + m2 + 1))):
            d = 1 + aa * d
            d = d if abs(d) > tiny else tiny
            c = 1 + aa / c
            c = c if abs(c) > tiny else tiny
            d = 1 / d
            delta = d * c
            h *= delta
        if abs(delta - 1) < 1e-14:
            break
    return h


def _ibeta(x, a, b):
    if x <= 0:
        return 0.0
    if x >= 1:
        return 1.0
    bt = math.exp(math.lgamma(a + b) - math.lgamma(a) - math.lgamma(b) + a * math.log(x) + b * math.log(1 - x))
    if x < (a + 1) / (a + b + 2):
        return bt * _betacf(x, a, b) / a
    return 1 - bt * _betacf(1 - x, b, a) / b


def t_cdf(t, df):
    tail = 0.5 * _ibeta(df / (df + t * t), df / 2, 0.5)
    return 1 - tail if t >= 0 else tail


def t_quantile(p, df):
    lo, hi = 0.0, 1000.0
    for _ in range(200):
        mid = (lo + hi) / 2
        if t_cdf(mid, df) < p:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def summarize(v):
    """n, mean, sd, 95% t-interval for the mean, and the 2.5th-97.5th percentile range of individual scores."""
    n, m = len(v), mean(v)
    s = sd(v) if n > 1 else 0.0
    half = t_quantile(0.975, n - 1) * s / math.sqrt(n) if n > 1 else 0.0
    return {"n": n, "mean": m, "sd": s, "ci_low": m - half, "ci_high": m + half,
            "spread_low": percentile(v, 0.025), "spread_high": percentile(v, 0.975)}


def group_summaries(rows):
    names = sorted({g for g, _ in rows})
    return [dict(name=g, **summarize([s for k, s in rows if k == g])) for g in names]


def mulberry32(seed):
    """Seeded generator, same sequence as the book's JavaScript."""
    state = [seed & M32]

    def rand():
        state[0] = (state[0] + 0x6D2B79F5) & M32
        t = state[0]
        t = ((t ^ (t >> 15)) * (t | 1)) & M32
        t ^= (t + (((t ^ (t >> 7)) * (t | 61)) & M32)) & M32
        return ((t ^ (t >> 14)) & M32) / 4294967296
    return rand


def fmt_s(x):
    return fmt(x, 2).rstrip("0").rstrip(".") if "." in fmt(x, 2) else fmt(x, 2)


BRANCH, SEED, COUNT = "Birch", 2026, 20


def draw(rows, out):
    vals = [s for b, s in rows if b == BRANCH]
    rand = mulberry32(SEED)
    size = len(vals)
    draws = []
    for i in range(COUNT):
        sc = [vals[math.floor(rand() * len(vals))] for _ in range(size)]
        draws.append({"index": i + 1, "scores": sc, "mean": mean(sc)})
    observed = mean(vals)
    W, cols, gap, ph, top = 760, 5, 8, 76, 34
    w = (W - gap * (cols - 1)) / cols
    rows_n = math.ceil(COUNT / cols)
    grid_bottom = top + rows_n * (ph + 14)
    note = (f"Each panel is one hypothetical repeat survey of {size} {BRANCH} customers, resampled with replacement from the {size} answers we have. "
            f"Triangle: that survey's mean. Dashed line: the observed mean, {fmt(observed, 2, False)}. {SYN}.")
    svg = Svg(W, grid_bottom + 60, f"{COUNT} possible outcomes of a repeat satisfaction survey at {BRANCH}",
              f"{COUNT} small panels, each a hypothetical repeat survey of {BRANCH}. The survey means range from {fmt(min(d['mean'] for d in draws), 2, False)} "
              f"to {fmt(max(d['mean'] for d in draws), 2, False)}. {SYN}, seeded resampling (seed {SEED}).")
    svg.text(0, 18, f"{COUNT} possible repeat surveys of {BRANCH}: score of each of {size} customers (0-10)", 13, "start", INK, 700)
    for d in draws:
        i = d["index"] - 1
        x0, y0 = (i % cols) * (w + gap), top + (i // cols) * (ph + 14)
        pad, base = 6, y0 + ph - 18
        sx = lambda v: x0 + pad + v / 10 * (w - 2 * pad)
        svg.line(sx(0), base, sx(10), base, AXIS)
        for t, anchor in ((0, "start"), (5, "middle"), (10, "end")):
            svg.text(sx(t), base + 13, t, 10, anchor, TEXTMUTE, mono=True)
        svg.line(sx(observed), y0 + 20, sx(observed), base, MUTE, 1, "3 3")
        r = max(1.8, min(2.7, (sx(1) - sx(0)) / 2.4))
        stack = {}
        for v in sorted(d["scores"]):
            k = stack.get(v, 0)
            stack[v] = k + 1
            svg.circle(sx(v), base - r - 1.5 - k * (2 * r + 1), round(r, 2), INK, 0.75)
        mx = sx(d["mean"])
        svg.path(f"M{mx - 4:.2f},{base + 3:.2f}L{mx + 4:.2f},{base + 3:.2f}L{mx:.2f},{base - 3:.2f}Z", INK, INK, 1)
        svg.text(x0 + pad, y0 + 11, d["index"], 10.5, "start", TEXTMUTE, mono=True)
        svg.text(x0 + w - pad, y0 + 11, fmt(d["mean"], 1, False), 11, "end", INK, 600, mono=True)
    svg.wrapped(0, grid_bottom + 12, note, 120)
    svg.save(out)
    means = [d["mean"] for d in draws]
    med = percentile(means, 0.5)
    typical = draws[0]
    for d in draws:  # closest to the median draw mean; first on a tie
        if abs(d["mean"] - med) < abs(typical["mean"] - med) - 1e-12:
            typical = d
    below = sum(1 for m in means if m < 7)
    f = lambda x: fmt(x, 2, False)
    print(f"{COUNT} repeat surveys of {size} {BRANCH} customers (seed {SEED}): survey mean runs from {f(min(means))} to {f(max(means))}; "
          f"draw {typical['index']} is the typical one at {f(typical['mean'])}; {below} of {COUNT} draws fall below 7.")


def main():
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    draw(read_scores(sys.argv[1], GROUP), sys.argv[2])


if __name__ == "__main__":
    main()
`,mx='# Outcome samples in Excel\n\nExcel cannot draw twenty small panels as one native chart. It can resample and plot each draw, and `RAND()` cannot be seeded, so the draws will not match the book\'s seed 2026.\n\n1. Paste `satisfaction.csv` into a sheet (A `respondent_id`, B `branch`, C `score`). Copy the 12 Birch scores into E2:E13.\n2. One draw per column. In G2 enter `=INDEX($E$2:$E$13,RANDBETWEEN(1,12))` and fill right to column Z (20 draws) and down to row 13 (12 scores). Each column is one hypothetical repeat survey: 12 scores picked with replacement from the 12 observed. Copy the block and Paste Special > Values to freeze it; Excel recalculates `RAND` functions on every edit and has no seed.\n3. Mean of each draw in row 15: `=AVERAGE(G2:G13)`. Observed mean: `=AVERAGE(E2:E13)` (7.25).\n4. Count of scores per value for one draw: in a helper block, `=COUNTIF(G$2:G$13,$F18)` for values 0 to 10 down column F. Select that column and Insert > Clustered Column for a dot-count panel of that draw. Repeat per draw, or build a few as a small set of charts.\n5. Summary chart of the 20 means: select row 15 and Insert > Scatter, plotting each mean at its draw number with a horizontal line at the observed mean (add a second series with two points). This is the native substitute for the twenty panels, and it shows the same spread: the survey mean moves from one draw to the next.\n6. State the method on the sheet: "Each draw resamples 12 scores with replacement from the 12 observed scores (a bootstrap)."\n\n## What Excel cannot do natively\n\n- It cannot lay out twenty small multiples from one data range; each panel is its own chart (step 4) or you use the means chart (step 5).\n- It cannot seed its random numbers, so the exact draws, and the typical draw, cannot be reproduced; use the Python or D3 example for seed 2026.\n- It cannot stack dots into a dot plot; a column chart of counts per score is the closest native chart.\n',hx=`county,fips,population,smoking_pct,ci_low,ci_high
Franklin,39049,1326063,13.9,11.4,16.7
Cuyahoga,39035,1233088,14.8,12.3,17.6
Hamilton,39061,827058,13.9,11.2,16.9
Summit,39153,535733,14.6,11.8,17.9
Harrison,39067,14159,19.0,15.7,22.4
Morgan,39115,13646,19.5,16.3,23.1
Monroe,39111,13153,20.0,16.8,23.4
Vinton,39163,12474,21.2,17.2,24.9
`,gx=`#!/usr/bin/env python3
"""Fetch CDC PLACES county estimates of adult current cigarette smoking for Ohio and write ohio_smoking_counties.csv.
Standard library only. Run from anywhere: python3 -I fetch_and_clean.py"""
import csv, hashlib, os, sys, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = os.path.join(HERE, "raw")
RAW_FILE = os.path.join(RAW, "places_oh_csmoking_crude.csv")
OUT = os.path.join(HERE, "ohio_smoking_counties.csv")
URL = ("https://data.cdc.gov/resource/swc5-untb.csv?$where=stateabbr%3D%27OH%27%20AND%20measureid%3D%27CSMOKING%27"
       "%20AND%20datavaluetypeid%3D%27CrdPrv%27&$order=locationid&$limit=200")
SHA256 = "078f93a04db2bbb3c90b183756f8af01744a31af8ae6b96a8b6088450e5e348f"
N_EACH = 4  # the 4 most and the 4 least populous counties
HEADER = ["county", "fips", "population", "smoking_pct", "ci_low", "ci_high"]


def fetch():
    if not os.path.exists(RAW_FILE):
        os.makedirs(RAW, exist_ok=True)
        req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0 (dataset-fetch)"})
        with urllib.request.urlopen(req, timeout=60) as r, open(RAW_FILE, "wb") as f:
            f.write(r.read())
    got = hashlib.sha256(open(RAW_FILE, "rb").read()).hexdigest()
    if got != SHA256:
        sys.exit(f"SHA-256 mismatch for {RAW_FILE}\\n expected {SHA256}\\n got      {got}\\nSource changed; refusing to continue.")


def main():
    fetch()
    with open(RAW_FILE, encoding="utf-8", newline="") as f:
        rows = [r for r in csv.DictReader(f) if r["data_value"] and r["low_confidence_limit"] and r["high_confidence_limit"]]
    rows.sort(key=lambda r: (-int(r["totalpopulation"]), r["locationname"]))
    pick = rows[:N_EACH] + rows[-N_EACH:]
    with open(OUT, "w", encoding="utf-8", newline="") as f:
        w = csv.writer(f, lineterminator="\\n")
        w.writerow(HEADER)
        for r in pick:
            w.writerow([r["locationname"], r["locationid"], r["totalpopulation"], r["data_value"], r["low_confidence_limit"], r["high_confidence_limit"]])
    print("wrote", OUT)


if __name__ == "__main__":
    main()
`;function _x(e){return e.trim().split(/\r?\n/).slice(1).map(e=>e.split(`,`))}var vx=e=>e.reduce((e,t)=>e+t,0)/e.length;function yx(e,t){let n=[...e].sort((e,t)=>e-t),r=(n.length-1)*t,i=Math.floor(r),a=Math.min(i+1,n.length-1);return n[i]+(r-i)*(n[a]-n[i])}function bx(e){let t=[76.18009172947146,-86.50532032941678,24.01409824083091,-1.231739572450155,.001208650973866179,-5395239384953e-18],n=e,r=e+5.5;r-=(e+.5)*Math.log(r);let i=1.000000000190015;for(let e of t)i+=e/++n;return-r+Math.log(2.5066282746310007*i/e)}function xx(e,t,n){let r=1e-300,i=1,a=1-(t+n)*e/(t+1);Math.abs(a)<r&&(a=r),a=1/a;let o=a;for(let s=1;s<=300;s++){let c=2*s,l=s*(n-s)*e/((t+c-1)*(t+c));a=1+l*a,Math.abs(a)<r&&(a=r),i=1+l/i,Math.abs(i)<r&&(i=r),a=1/a,o*=a*i,l=-(t+s)*(t+n+s)*e/((t+c)*(t+c+1)),a=1+l*a,Math.abs(a)<r&&(a=r),i=1+l/i,Math.abs(i)<r&&(i=r),a=1/a;let u=a*i;if(o*=u,Math.abs(u-1)<1e-14)break}return o}function Sx(e,t,n){if(e<=0)return 0;if(e>=1)return 1;let r=Math.exp(bx(t+n)-bx(t)-bx(n)+t*Math.log(e)+n*Math.log(1-e));return e<(t+1)/(t+n+2)?r*xx(e,t,n)/t:1-r*xx(1-e,n,t)/n}function Cx(e,t){let n=.5*Sx(t/(t+e*e),t/2,.5);return e>=0?1-n:n}function wx(e,t){let n=0,r=1e3;for(let i=0;i<200;i++){let i=(n+r)/2;Cx(i,t)<e?n=i:r=i}return(n+r)/2}function Tx(e){let t=e.length,n=vx(e),r=t>1?function(e){let t=vx(e);return Math.sqrt(e.reduce((e,n)=>e+(n-t)**2,0)/(e.length-1))}(e):0,i=t>1?wx(.975,t-1)*r/Math.sqrt(t):0;return{n:t,mean:n,sd:r,ciLow:n-i,ciHigh:n+i,spreadLow:yx(e,.025),spreadHigh:yx(e,.975)}}function Ex(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var e5=2026,t5=`Birch`;function n5(e,t,n,r){let i=Ex(r);return Array.from({length:n},(n,r)=>{let a=Array.from({length:t},()=>e[Math.floor(i()*e.length)]);return{index:r+1,scores:a,mean:vx(a)}})}var r5=e=>e.toFixed(1),i5=`http://www.w3.org/2000/svg`,a5=e=>e.toFixed(1),o5=e=>e.toFixed(1).replace(/\.0$/,``),s5=e=>e.width<520;function c5(e,t,n){let r=e.querySelector(`:scope > svg.vg6`);r||((r=e.ownerDocument.createElementNS(i5,`svg`)).setAttribute(`class`,`vg6`),e.appendChild(r)),r.replaceChildren();let i=D(r).attr(`width`,t.width).attr(`height`,n).attr(`viewBox`,`0 0 ${t.width} ${n}`).attr(`xmlns`,i5).attr(`font-family`,N.sans).style(`overflow`,`visible`);return{svg:r,s:i}}function l5(e,t){return e.split(` `).reduce((e,n)=>{let r=e[e.length-1];return r!==void 0&&(r+` `+n).length<=t?e[e.length-1]=r+` `+n:e.push(n),e},[])}function u5(e,t,n,r,i){let a=l5(t,i),o=e.append(`text`);return P(o,{size:11,fill:N.textMute}),a.forEach((e,t)=>o.append(`tspan`).attr(`x`,n).attr(`y`,r+t*15).text(e)),r+a.length*15}function d5(e,t,n,r){P(e.append(`text`).attr(`x`,n).attr(`y`,r).text(t),{size:13,weight:700})}function f5(e,t,n,r,i,a){let o=e.append(`g`).attr(`tabindex`,0).attr(`role`,`group`).attr(`aria-label`,t).style(`outline`,`none`),s=o.append(`rect`).attr(`class`,`ring`).attr(`x`,n).attr(`y`,r).attr(`width`,i).attr(`height`,a).attr(`rx`,4).attr(`fill`,N.bg).attr(`fill-opacity`,0).attr(`stroke`,`none`);return o.on(`focus`,()=>s.attr(`stroke`,N.ink).attr(`stroke-width`,2)).on(`blur`,()=>s.attr(`stroke`,`none`)),o}function p5(e,t,n){let r=s5(n),i=22+(t.some(e=>e.text2)?2:1)*15+14,a=r?64:110,o=n.key?[[`bar`,n.key.interval],...n.key.spread?[[`line`,n.key.spread]]:[],...n.key.mean?[[`dot`,n.key.mean]]:[]]:[],s=o.reduce((e,[,t])=>e+34+t.length*6.2+20,0),c=o.length>1&&(r||s>n.width-8),l=o.length?c?o.length:1:0,u=8+(n.heading?24:0)+l*20+(n.key?12:0),d=u+t.length*i+6,f=n.footnote?l5(n.footnote,Math.floor((n.width-4)/6)).length:0,p=l5(n.axisLabel,(n.width-(a+8)-4)/6.4),m=(p.length-1)*13,{svg:h,s:g}=c5(e,n,d+50+m+(f?f*15+8:0));F(h,n.title,n.desc);let _=O().domain(n.domain).range([a+8,n.width-14]);if(n.heading&&d5(g,n.heading,0,20),n.key){let e=u-12-l*20+6,t=g.append(`g`).attr(`aria-hidden`,`true`),n=(e,n,r,i)=>{if(r===`bar`)t.append(`line`).attr(`x1`,e).attr(`x2`,e+26).attr(`y1`,n).attr(`y2`,n).attr(`stroke`,N.ink).attr(`stroke-width`,6);else if(r===`dot`)t.append(`circle`).attr(`cx`,e+13).attr(`cy`,n).attr(`r`,5).attr(`fill`,N.bg).attr(`stroke`,N.ink).attr(`stroke-width`,2);else{t.append(`line`).attr(`x1`,e).attr(`x2`,e+26).attr(`y1`,n).attr(`y2`,n).attr(`stroke`,N.mute).attr(`stroke-width`,2);for(let r of[e,e+26])t.append(`line`).attr(`x1`,r).attr(`x2`,r).attr(`y1`,n-5).attr(`y2`,n+5).attr(`stroke`,N.mute).attr(`stroke-width`,2)}P(t.append(`text`).attr(`x`,e+34).attr(`y`,n).attr(`dy`,`0.35em`).text(i),{size:11.5,fill:N.ink})},r=0;o.forEach(([t,i],a)=>{n(c?0:r,c?e+6+a*20:e+6,t,i),r+=34+i.length*6.2+20})}let v=g.append(`g`).attr(`transform`,`translate(0,${d})`).attr(`aria-hidden`,`true`);cl(_).tickValues(n.ticks).tickFormat(n.tickFormat).tickSize(-(d-u)).tickSizeOuter(0).tickPadding(10)(v),v.select(`.domain`).attr(`stroke`,N.axisLine),v.selectAll(`.tick line`).attr(`stroke`,N.grid),P(v.selectAll(`.tick text`),{size:11,mono:!0,fill:N.textMute,anchor:`middle`});let y=P(g.append(`text`).attr(`x`,_.range()[0]).attr(`y`,d+38),{size:11,fill:N.textMute});return p.forEach((e,t)=>y.append(`tspan`).attr(`x`,_.range()[0]).attr(`dy`,t?13:0).text(e)),t.forEach((e,t)=>{let a=u+t*i+i/2,o=f5(g.append(`g`).attr(`transform`,`translate(0,${a})`),e.aria,-4,-i/2+1,n.width+8,i-2);P(o.append(`text`).attr(`x`,0).attr(`y`,-2).text(e.label),{size:r?12:13,weight:600}),e.sub&&P(o.append(`text`).attr(`x`,0).attr(`y`,13).text(e.sub),{size:11,fill:N.textMute,mono:!0});let s=_.range()[0];P(o.append(`text`).attr(`x`,s).attr(`y`,-i/2+16).text(e.text1),{size:11,mono:!0,weight:600}),e.text2&&P(o.append(`text`).attr(`x`,s).attr(`y`,-i/2+31).text(e.text2),{size:11,mono:!0,fill:N.textMute});let c=i/2-14;if(e.spreadLo!==void 0&&e.spreadHi!==void 0){let t=Number(o5(e.spreadLo)),n=Number(o5(e.spreadHi));o.append(`line`).attr(`x1`,_(t)).attr(`x2`,_(n)).attr(`y1`,c).attr(`y2`,c).attr(`stroke`,N.mute).attr(`stroke-width`,2);for(let e of[t,n])o.append(`line`).attr(`x1`,_(e)).attr(`x2`,_(e)).attr(`y1`,c-5).attr(`y2`,c+5).attr(`stroke`,N.mute).attr(`stroke-width`,2)}o.append(`line`).attr(`x1`,_(e.lo)).attr(`x2`,_(e.hi)).attr(`y1`,c).attr(`y2`,c).attr(`stroke`,N.ink).attr(`stroke-width`,6),o.append(`circle`).attr(`cx`,_(e.mean)).attr(`cy`,c).attr(`r`,5).attr(`fill`,N.bg).attr(`stroke`,N.ink).attr(`stroke-width`,2)}),n.footnote&&u5(g,n.footnote,0,d+62+m,Math.floor((n.width-4)/6)),h}var m5={domain:[0,10],ticks:[0,2,4,6,8,10],tickFormat:e=>String(e)},h5=`Synthetic survey`;function g5(e,t){return{label:e.branch,sub:`n = ${e.n}`,mean:e.mean,lo:e.ciLow,hi:e.ciHigh,...t?{spreadLo:e.spreadLow,spreadHi:e.spreadHigh}:{},text1:`mean ${a5(e.mean)}, interval ${a5(e.ciLow)}–${a5(e.ciHigh)}`,...t?{text2:`95% of individual scores: ${o5(e.spreadLow)}–${o5(e.spreadHigh)}`}:{},aria:`${e.branch}, ${e.n} respondents. Average score ${a5(e.mean)}. 95% interval for the average ${a5(e.ciLow)} to ${a5(e.ciHigh)}. 95% of individual scores fall between ${o5(e.spreadLow)} and ${o5(e.spreadHigh)}.`}}function _5(e,t,n){return p5(e,n.map(e=>g5(e,!0)),{...t,...m5,axisLabel:`Customer satisfaction score, 0–10 (one response per customer; synthetic survey)`,title:`Interval plot of customer satisfaction by branch, with the range of individual scores`,desc:`One row per branch (${n.map(e=>e.branch).join(`, `)}). Thick bar: 95% interval for the average score. Thin line: range holding 95% of individual customers' scores. Circle: the average. Synthetic data.`,key:{interval:`95% interval for the average`,spread:`95% of individual scores`,mean:`average score`}})}function v5(e,t,n){return p5(e,n.map(e=>({label:e.branch,sub:`n = ${e.n}`,mean:e.mean,lo:e.ciLow,hi:e.ciHigh,text1:`most customers: ${a5(e.ciLow)}–${a5(e.ciHigh)}`,aria:`${e.branch}. Labelled as the score range of most customers, ${a5(e.ciLow)} to ${a5(e.ciHigh)}. This is actually the 95% interval for the average.`})),{...t,...m5,heading:`Where most customers score`,axisLabel:`Customer satisfaction score, 0–10`,title:`Interval plot labelled as where most customers score (misleading)`,desc:`The bars are 95% intervals for each branch's average score, but the heading and labels present them as the range where most customers score. Synthetic data.`})}var y5=e=>{let[t,n]=e.split(`-`);return`${[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`][Number(n)-1]} ${t.slice(2)}`};function b5(e,t,n,r){let i=s5(t),a=32+(r.key?i||t.width<760?3:1:0)*20+(r.key?10:0),o=a+(i?230:300),s=l5(r.axisLabel,Math.floor((t.width-28)/5.9)),{svg:c,s:l}=c5(e,t,o+40+s.length*14+8);F(c,r.title,r.desc);let u=od().domain(n.map(e=>e.month)).range([36,t.width-12]),d=O().domain([0,10]).range([o,a]);d5(l,r.heading,0,20);let f=l.append(`g`).attr(`aria-hidden`,`true`);for(let e of[0,2,4,6,8,10])f.append(`line`).attr(`x1`,28).attr(`x2`,t.width-4).attr(`y1`,d(e)).attr(`y2`,d(e)).attr(`stroke`,e===0?N.axisLine:N.grid),P(f.append(`text`).attr(`x`,22).attr(`y`,d(e)).attr(`dy`,`0.35em`).text(String(e)),{size:11,mono:!0,fill:N.textMute,anchor:`end`});let p=n[n.length-1].month,m=n.filter(e=>e.month.endsWith(`-01`)||e.month.endsWith(`-07`)||e.month===p);for(let e of m)f.append(`line`).attr(`x1`,u(e.month)).attr(`x2`,u(e.month)).attr(`y1`,o).attr(`y2`,o+5).attr(`stroke`,N.axisLine),P(f.append(`text`).attr(`x`,u(e.month)).attr(`y`,o+18).text(y5(e.month)),{size:11,mono:!0,fill:N.textMute,anchor:e.month===p?`end`:`middle`});let h=P(l.append(`text`).attr(`x`,28).attr(`y`,o+40),{size:11,fill:N.textMute});return s.forEach((e,t)=>h.append(`tspan`).attr(`x`,28).attr(`dy`,t?14:0).text(e)),{svg:c,s:l,x:u,y:d,top:a,yBottom:o,compact:i}}function x5(e,t,n,r,i){let a=nf().x(e=>n(e.month)).y0(e=>r(e.ciLow)).y1(e=>r(e.ciHigh)).curve(Td);e.append(`path`).attr(`d`,a(t)).attr(`fill`,N.ink).attr(`fill-opacity`,i.fillOpacity).attr(`stroke`,`none`);let o=tf().x(e=>n(e.month)).y(e=>r(e.mean)).curve(Td);e.append(`path`).attr(`d`,o(t)).attr(`fill`,`none`).attr(`stroke`,N.ink).attr(`stroke-width`,1.5);let s=e.append(`g`).attr(`role`,`list`).attr(`aria-label`,`Months`);for(let e of t){let t=s.append(`g`).attr(`role`,`listitem`).attr(`tabindex`,0).style(`outline`,`none`).attr(`aria-label`,`${y5(e.month)}: ${e.n} responses, mean ${a5(e.mean)}, 95% interval for the monthly mean ${a5(e.ciLow)} to ${a5(e.ciHigh)}${i.spread?`, 95% of individual scores ${o5(e.spreadLow)} to ${o5(e.spreadHigh)}`:``}.`),a=t.append(`circle`).attr(`cx`,n(e.month)).attr(`cy`,r(e.mean)).attr(`r`,8).attr(`fill`,`none`).attr(`stroke`,`none`);t.append(`circle`).attr(`cx`,n(e.month)).attr(`cy`,r(e.mean)).attr(`r`,i.compact?2.5:3).attr(`fill`,N.ink),t.on(`focus`,()=>a.attr(`stroke`,N.ink).attr(`stroke-width`,2)).on(`blur`,()=>a.attr(`stroke`,`none`))}}function S5(e,t,n,r){let i=b5(e,t,n,{key:!0,heading:`Customer satisfaction by month`,title:`Monthly mean customer satisfaction with a 95% interval for the monthly mean and every individual score`,desc:`Twenty-four months, January 2024 to December 2025. Dots: each customer's score, 0 to 10. Shaded band: 95% interval for the monthly mean. Line: monthly mean. Synthetic survey data.`,axisLabel:`Score, 0–10 (one dot per customer response; synthetic survey; ${bc(n,e=>e.n)}–${yc(n,e=>e.n)} responses a month)`}),{s:a,x:o,y:s,compact:c}=i,l=Ex(7),u=o.step(),d=o.range()[0]-8,f=a.append(`g`).attr(`aria-hidden`,`true`);for(let e of r){let n=Math.min(t.width-6,Math.max(d+2,o(e.month)+(l()-.5)*u*.8)),r=Math.min(s(0),Math.max(s(10),s(e.score)+(l()-.5)*5));f.append(`circle`).attr(`cx`,n).attr(`cy`,r).attr(`r`,1.8).attr(`fill`,N.mute).attr(`fill-opacity`,.45)}x5(a,n,o,s,{fillOpacity:.22,compact:c,spread:!0});let p=a.append(`g`).attr(`aria-hidden`,`true`),m=[[`each dot is one customer's score`,(e,t,n)=>e.append(`circle`).attr(`cx`,t+13).attr(`cy`,n).attr(`r`,2.5).attr(`fill`,N.mute).attr(`fill-opacity`,.8)],[`shaded band: 95% interval for the monthly mean`,(e,t,n)=>e.append(`rect`).attr(`x`,t).attr(`y`,n-6).attr(`width`,26).attr(`height`,12).attr(`fill`,N.ink).attr(`fill-opacity`,.22)],[`line: monthly mean`,(e,t,n)=>{e.append(`line`).attr(`x1`,t).attr(`x2`,t+26).attr(`y1`,n).attr(`y2`,n).attr(`stroke`,N.ink).attr(`stroke-width`,1.5),e.append(`circle`).attr(`cx`,t+13).attr(`cy`,n).attr(`r`,3).attr(`fill`,N.ink)}]],h=0;return m.forEach(([e,n],r)=>{let i=c||t.width<760,a=i?36+r*20:36;n(p,i?0:h,a),P(p.append(`text`).attr(`x`,(i?0:h)+34).attr(`y`,a).attr(`dy`,`0.35em`).text(e),{size:11.5}),h+=34+e.length*6.1+18}),i.svg}function C5(e,t,n,r,i,a,o){let s=o?120:76,c=O().domain([0,10]).range([n+6,n+i-6]),l=r+s-18,u=f5(e,`Draw ${t.index}: ${t.scores.length} scores ${[...t.scores].sort((e,t)=>e-t).join(`, `)}. Mean ${a5(t.mean)}.`,n-2,r-2,i+4,s+4);u.append(`line`).attr(`x1`,c(0)).attr(`x2`,c(10)).attr(`y1`,l).attr(`y2`,l).attr(`stroke`,N.axisLine);for(let e of[0,5,10])P(u.append(`text`).attr(`x`,c(e)).attr(`y`,l+13).text(String(e)),{size:10,mono:!0,fill:N.textMute,anchor:e===0?`start`:e===10?`end`:`middle`});a!==null&&u.append(`line`).attr(`x1`,c(a)).attr(`x2`,c(a)).attr(`y1`,r+20).attr(`y2`,l).attr(`stroke`,N.mute).attr(`stroke-dasharray`,`3 3`);let d=Math.max(1.8,Math.min(o?6:2.7,(c(1)-c(0))/2.4)),f=new Map;for(let e of[...t.scores].sort((e,t)=>e-t)){let t=f.get(e)??0;f.set(e,t+1),u.append(`circle`).attr(`cx`,c(e)).attr(`cy`,l-d-1.5-t*(2*d+1)).attr(`r`,d).attr(`fill`,N.ink).attr(`fill-opacity`,.75)}let p=c(t.mean);return u.append(`path`).attr(`d`,`M${p-4},${l+3}L${p+4},${l+3}L${p},${l-3}Z`).attr(`fill`,N.ink),o||P(u.append(`text`).attr(`x`,n+6).attr(`y`,r+11).text(String(t.index)),{size:10.5,fill:N.textMute,mono:!0}),P(u.append(`text`).attr(`x`,n+i-6).attr(`y`,r+(o?14:11)).text(`mean ${a5(t.mean)}`),{size:o?13:11,mono:!0,weight:600,anchor:`end`}),s}function w5(e,t,n,r,i){let a=s5(t)?4:5,o=(t.width-8*(a-1))/a,s=Math.ceil(n.length/a),c=l5(`${n.length} possible repeat surveys of ${i}: score of each of ${n[0].scores.length} customers (0–10)`,Math.floor((t.width-4)/7.6)),l=34+(c.length-1)*16,u=l+s*90,d=`Each panel is one hypothetical repeat survey of ${n[0].scores.length} ${i} customers, resampled with replacement from the ${n[0].scores.length} answers we have. Triangle: that survey's mean. Dashed line: the observed mean, ${(Math.round(r*100)/100).toString()}. Synthetic data.`,f=l5(d,Math.floor((t.width-4)/6)).length,{svg:p,s:m}=c5(e,t,u+8+f*15),h=Math.min(...n.map(e=>e.mean)),g=Math.max(...n.map(e=>e.mean));F(p,`${n.length} possible outcomes of a repeat satisfaction survey at ${i}`,`${n.length} small panels, each a hypothetical repeat survey of ${i}. The survey means range from ${a5(h)} to ${a5(g)}. Synthetic data, seeded resampling.`);let _=P(m.append(`text`).attr(`x`,0).attr(`y`,18),{size:13,weight:700});return c.forEach((e,t)=>_.append(`tspan`).attr(`x`,0).attr(`dy`,t?16:0).text(e)),n.forEach((e,t)=>C5(m,e,t%a*(o+8),l+Math.floor(t/a)*90,o,r,!1)),u5(m,d,0,u+12,Math.floor((t.width-4)/6)),p}function T5(e,t,n,r){let i=Math.min(t.width,460),{svg:a,s:o}=c5(e,t,194);return F(a,`A single predicted outcome of a repeat satisfaction survey at ${r} (misleading)`,`One panel: ${n.scores.length} scores with a mean of ${a5(n.mean)}, presented as the outcome. Synthetic data.`),d5(o,`Next survey of ${n.scores.length} ${r} customers: the outcome`,0,18),C5(o,n,0,32,i,null,!0),a}var E5=e=>e.toLocaleString(`en-US`);function e7(e,t,n){return p5(e,n.map(e=>({label:e.county,sub:`pop. ${E5(e.population)}`,mean:e.pct,lo:e.low,hi:e.high,text1:`${e.pct.toFixed(1)}%, 95% interval ${e.low.toFixed(1)}–${e.high.toFixed(1)}%`,aria:`${e.county} County, population ${e.population.toLocaleString(`en-US`)}. Estimated ${e.pct.toFixed(1)} percent of adults currently smoke, 95% confidence interval ${e.low.toFixed(1)} to ${e.high.toFixed(1)} percent.`})),{...t,domain:[0,30],ticks:[0,10,20,30],tickFormat:e=>`${e}%`,axisLabel:`Adults who currently smoke cigarettes, %, 2023 (Ohio; CDC PLACES model-based estimate)`,title:`Estimated adult smoking rate in eight Ohio counties with 95% confidence intervals`,desc:`Four largest and four smallest Ohio counties by population. Circle: CDC PLACES model-based estimate. Thick bar: its 95% confidence interval. Intervals describe uncertainty about the county rate, not differences between people.`,heading:`Ohio: adult smoking, CDC PLACES 2023`,key:{interval:`95% confidence interval for the county rate`,mean:`model-based estimate`}})}function t7(e,t,n,r){let i=e=>String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`);e.innerHTML=`<table><caption>${i(t)}</caption><thead><tr>${n.map(e=>`<th scope="col">${i(e)}</th>`).join(``)}</tr></thead><tbody>${r.map(e=>`<tr>${e.map((e,t)=>t===0?`<th scope="row">${i(e)}</th>`:`<td>${i(e)}</td>`).join(``)}</tr>`).join(``)}</tbody></table>`}function n7(e,t){t7(e,`${h5}: customer satisfaction scores (0–10) by branch. Mean, sample standard deviation, 95% t-interval for the mean, and the 2.5th–97.5th percentile range of individual scores.`,[`Branch`,`Respondents`,`Mean`,`Std dev`,`95% interval for the mean`,`95% of individual scores`],t.map(e=>[e.branch,e.n,e.mean.toFixed(2),e.sd.toFixed(2),`${e.ciLow.toFixed(2)} to ${e.ciHigh.toFixed(2)}`,`${o5(e.spreadLow)} to ${o5(e.spreadHigh)}`]))}function r7(e,t){t7(e,`${h5}: customer satisfaction scores (0–10) by month. Mean, 95% t-interval for the monthly mean, and the 2.5th–97.5th percentile range of individual scores.`,[`Month`,`Responses`,`Mean`,`95% interval for the monthly mean`,`95% of individual scores`],t.map(e=>[e.month,e.n,e.mean.toFixed(2),`${e.ciLow.toFixed(2)} to ${e.ciHigh.toFixed(2)}`,`${o5(e.spreadLow)} to ${o5(e.spreadHigh)}`]))}function i7(e,t,n){t7(e,`${h5}: ${t.length} repeat surveys of ${t[0].scores.length} ${n} customers, each resampled with replacement from the observed scores (seed 2026). Mean of each draw and its scores in ascending order.`,[`Draw`,`Mean`,`Scores`],t.map(e=>[e.index,e.mean.toFixed(2),[...e.scores].sort((e,t)=>e-t).join(` `)]))}var a7=t({default:()=>g7}),o7=function(e){return _x(e).map(([e,t,n])=>({id:e,branch:t,score:Number(n)}))}(ix),s7=function(e){return _x(e).map(([e,t,n])=>({id:e,month:t,score:Number(n)}))}(ax),c7=function(e){return[...new Set(e.map(e=>e.branch))].map(t=>({branch:t,...Tx(e.filter(e=>e.branch===t).map(e=>e.score))})).sort((e,t)=>Math.abs(t.mean-e.mean)>1e-9?t.mean-e.mean:e.branch.localeCompare(t.branch))}(o7),l7=function(e){return[...new Set(e.map(e=>e.month))].sort().map(t=>({month:t,...Tx(e.filter(e=>e.month===t).map(e=>e.score))}))}(s7),u7=function(e){let t=e.filter(e=>e.branch===t5).map(e=>e.score);return n5(t,t.length,20,e5)}(o7),d7=function(e){let t=yx(e.map(e=>e.mean),.5);return e.reduce((e,n)=>Math.abs(n.mean-t)<Math.abs(e.mean-t)-1e-12?n:e)}(u7),f7=c7.find(e=>e.branch===t5),p7=hx.trim().split(/\r?\n/).slice(1).map(e=>{let[t,n,r,i,a,o]=e.split(`,`);return{county:t,fips:n,population:Number(r),pct:Number(i),low:Number(a),high:Number(o)}}),m7=`Synthetic survey invented for teaching (chapters/6-how-certain-is-the-estimate/data). Not real customers.`;function h7(e,t,n,r,i){return{label:e,filename:t,mime:`image/svg+xml`,content:()=>{let e=document.createElement(`div`);document.body.appendChild(e);let t=hm(n(e,{width:760,static:!0}),r,i,m7);return e.remove(),t}}}var g7={chapter:6,slug:`how-certain-is-the-estimate`,entries:[{slug:`interval-plot`,renderMain:(e,t)=>void _5(e,t,c7),renderFlawed:(e,t)=>void v5(e,t,c7),renderFixed:(e,t)=>void _5(e,t,c7),flawedCaption:`Only the interval for the average is drawn, and the title says it is where most customers score.`,fixedCaption:`The same intervals, now labelled as intervals for the average, with the much wider range of individual scores drawn beside them.`,altText:()=>`An interval plot on a 0–10 scale. ${c7.map(e=>`${e.branch}: average ${r5(e.mean)}, 95% interval for the average ${r5(e.ciLow)} to ${r5(e.ciHigh)}, 95% of individual scores ${o5(e.spreadLow)} to ${o5(e.spreadHigh)}`).join(`; `)}.`,summary:()=>`Birch has the widest interval for its average (${r5(f7.ciLow)} to ${r5(f7.ciHigh)}) because only ${f7.n} customers answered. Cedar has the narrowest, but 95% of its customers still score between ${o5(c7.find(e=>e.branch===`Cedar`).spreadLow)} and 10.`,renderTable:e=>n7(e,c7),downloads:[{label:`Data (CSV, raw)`,filename:`satisfaction.csv`,mime:`text/csv`,content:()=>ix},{label:`Summary (CSV, derived)`,filename:`satisfaction-summary.csv`,mime:`text/csv`,content:()=>function(e){return[`branch,n,mean,sd,ci_low,ci_high,spread_low,spread_high`,...e.map(e=>[e.branch,e.n,e.mean,e.sd,e.ciLow,e.ciHigh,e.spreadLow,e.spreadHigh].join(`,`))].join(`
`)+`
`}(c7)},h7(`Chart (SVG)`,`interval-plot.svg`,(e,t)=>_5(e,t,c7),`Customer satisfaction by branch: interval for the average and range of individual scores`,`Thick bar: 95% t-interval for the average. Thin line: 2.5th to 97.5th percentile of individual scores.`),{label:`D3 example (HTML)`,filename:`interval-plot-d3.html`,mime:`text/html`,content:()=>ox},{label:`Python example`,filename:`interval-plot.py`,mime:`text/x-python`,content:()=>sx},{label:`Excel steps`,filename:`interval-plot-excel-steps.md`,mime:`text/markdown`,content:()=>cx}]},{slug:`shaded-band`,renderMain:(e,t)=>void S5(e,t,l7,s7),renderFlawed:(e,t)=>void function(e,t,n){let r=b5(e,t,n,{key:!1,heading:`Customer satisfaction by month`,title:`Monthly mean customer satisfaction with an unlabelled shaded band (misleading)`,desc:`Twenty-four months. A line for the monthly mean inside a shaded band that has no label; the band is a 95% interval for the monthly mean. No individual responses are shown. Synthetic survey data.`,axisLabel:`Score, 0–10`});return x5(r.s,n,r.x,r.y,{fillOpacity:.22,compact:r.compact,spread:!1}),r.svg}(e,t,l7),renderFixed:(e,t)=>void S5(e,t,l7,s7),flawedCaption:`A shaded band with no label and no points: it reads as the range customers' scores fall in.`,fixedCaption:`The band is named as the 95% interval for the monthly mean, and every customer's score is drawn under it.`,altText:()=>{let e=l7[l7.length-1];return`A band chart of monthly customer satisfaction, January 2024 to December 2025, scores 0 to 10. A line marks each month's average, a shaded band marks the 95% interval for that average, and gray dots mark individual customers. In ${e.month} the average is ${r5(e.mean)} with an interval of ${r5(e.ciLow)} to ${r5(e.ciHigh)}.`},summary:()=>`The band is narrow enough to look like the range of scores, but the dots show individual customers scoring anywhere from about 2 to 10 in every month.`,renderTable:e=>r7(e,l7),downloads:[{label:`Data (CSV, raw)`,filename:`monthly.csv`,mime:`text/csv`,content:()=>ax},h7(`Chart (SVG)`,`shaded-band.svg`,(e,t)=>S5(e,t,l7,s7),`Monthly customer satisfaction with a 95% interval for the monthly mean`,`Band: 95% t-interval for each month's mean. Dots: individual scores.`),{label:`D3 example (HTML)`,filename:`shaded-band-d3.html`,mime:`text/html`,content:()=>lx},{label:`Python example`,filename:`shaded-band.py`,mime:`text/x-python`,content:()=>ux},{label:`Excel steps`,filename:`shaded-band-excel-steps.md`,mime:`text/markdown`,content:()=>dx}]},{slug:`outcome-samples`,renderMain:(e,t)=>void w5(e,t,u7,f7.mean,t5),renderFlawed:(e,t)=>void T5(e,t,d7,t5),renderFixed:(e,t)=>void w5(e,t,u7,f7.mean,t5),flawedCaption:`One typical repeat survey is drawn and called the outcome.`,fixedCaption:`Twenty repeat surveys side by side show how far the result moves from one survey to the next.`,altText:()=>`Twenty small panels, each a hypothetical repeat survey of ${u7[0].scores.length} ${t5} customers scored 0 to 10. The survey means run from ${r5(Math.min(...u7.map(e=>e.mean)))} to ${r5(Math.max(...u7.map(e=>e.mean)))}.`,summary:()=>`Across the ${u7.length} draws the survey mean runs from ${r5(Math.min(...u7.map(e=>e.mean)))} to ${r5(Math.max(...u7.map(e=>e.mean)))}; the single draw numbered ${d7.index} sits in the middle and hides that.`,renderTable:e=>i7(e,u7,t5),downloads:[{label:`Data (CSV, raw)`,filename:`satisfaction.csv`,mime:`text/csv`,content:()=>ix},h7(`Chart (SVG)`,`outcome-samples.svg`,(e,t)=>w5(e,t,u7,f7.mean,t5),`Twenty possible repeat surveys of Birch customers`,`Each panel resamples 12 scores with replacement from Birch's 12 observed scores (seed 2026).`),{label:`D3 example (HTML)`,filename:`outcome-samples-d3.html`,mime:`text/html`,content:()=>fx},{label:`Python example`,filename:`outcome-samples.py`,mime:`text/x-python`,content:()=>px},{label:`Excel steps`,filename:`outcome-samples-excel-steps.md`,mime:`text/markdown`,content:()=>mx}]}],real:{title:`Does it happen with real numbers?`,lede:`CDC PLACES publishes estimates of adult smoking for every US county, each with a 95% confidence interval.`,renderMain:(e,t)=>void e7(e,t,p7),altText:()=>`An interval plot of the estimated adult smoking rate in the four largest and four smallest Ohio counties, each with a 95% confidence interval. Estimates run from ${p7.map(e=>e.pct).sort((e,t)=>e-t)[0].toFixed(1)}% to ${Math.max(...p7.map(e=>e.pct)).toFixed(1)}%.`,finding:()=>{let e=p7.find(e=>e.county===`Franklin`),t=p7.find(e=>e.county===`Vinton`),n=e=>e.high-e.low,r=p7.slice(0,4),i=p7.slice(4),a=e=>e.reduce((e,t)=>e+n(t),0)/e.length;return`Franklin County is estimated at ${e.pct.toFixed(1)}% (interval ${e.low.toFixed(1)} to ${e.high.toFixed(1)}) and Vinton County at ${t.pct.toFixed(1)}% (${t.low.toFixed(1)} to ${t.high.toFixed(1)}). The four smallest counties have intervals ${a(i).toFixed(2)} points wide on average, against ${a(r).toFixed(2)} for the four largest. Each interval says how sure the model is about a county's rate; it says nothing about how smoking varies between the people who live there, because each person either smokes or does not.`},source:{Dataset:`PLACES: Local Data for Better Health, County Data, 2025 release (measure CSMOKING, crude prevalence, 2023), CDC`,Source:`<a href="https://data.cdc.gov/d/swc5-untb">data.cdc.gov dataset swc5-untb</a>; query in <code>chapters/6-how-certain-is-the-estimate/real/fetch_and_clean.py</code>`,Retrieved:`18 December 2026`,Licence:`Public domain (US government work; data.cdc.gov lists the licence as Public Domain). Attribution: Centers for Disease Control and Prevention, PLACES: Local Data for Better Health, County Data, 2025 release.`,Fields:`population = county population; smoking_pct = model-based estimate of the percentage of adults who currently smoke cigarettes; ci_low and ci_high = the 95% confidence limits CDC publishes with it.`,Selection:`The four most and the four least populous Ohio counties, so the chart shows the extremes of sample size. Not a random sample of counties.`,Cleaning:`<code>fetch_and_clean.py</code> downloads the Ohio rows, checks the SHA-256 of the raw file and rebuilds the CSV byte for byte.`,Caveat:`These are small-area model estimates built from a state survey (BRFSS 2023) plus census data, not a count of smokers in each county. The interval reflects the model, so it is not a margin of error from a simple random sample.`},downloads:[{label:`Data (CSV, cleaned)`,filename:`ohio_smoking_counties.csv`,mime:`text/csv`,content:()=>hx},{label:`Cleaning script (Python)`,filename:`fetch_and_clean.py`,mime:`text/x-python`,content:()=>gx}]}},_7=`month,quarter,branch,region,eligible,completed,target_rate`,v7=(e,t)=>t>0?e/t:null,y7=e=>[...new Set(e.map(e=>e.month))].sort(),b7=e=>[...new Set(e.map(e=>e.quarter))].sort(),x7=e=>[...new Set(e.map(e=>e.branch))].sort(),S7=e=>[...new Set(e.map(e=>e.region))].sort();function C7(e,t){if(t.length===0)return e;let n=new Set(t);return e.filter(e=>n.has(e.branch))}function w7(e){return e.map(e=>{let t=v7(e.completed,e.eligible);return{...e,rate:t,gapPts:t===null?null:(t-e.target)*100}})}function T7(e,t,n){let r=new Map;for(let i of e){let e=t(i),a=n(i),o=`${e}|${a}`,s=r.get(o)??{key:e,period:a,eligible:0,completed:0,rate:null};s.eligible+=i.eligible,s.completed+=i.completed,r.set(o,s)}return[...r.values()].map(e=>({...e,rate:v7(e.completed,e.eligible)}))}var E7=e=>T7(e,e=>e.branch,e=>e.quarter),e9=e=>T7(e,e=>e.region,e=>e.month),t9=e=>T7(e,e=>e.region,e=>e.quarter),n9=e=>T7(e,()=>`All branches`,e=>e.month);function r9(e){let t=new Map;return[...e].sort((e,t)=>e.month.localeCompare(t.month)||e.branch.localeCompare(t.branch)).map(e=>{let n=(t.get(e.branch)??0)+e.completed;return t.set(e.branch,n),{branch:e.branch,month:e.month,cumulative:n}})}function i9(e){let t=w7(e),n=y7(e);return t.map(e=>{let r=n.indexOf(e.month),i=r>0?t.find(t=>t.branch===e.branch&&t.month===n[r-1]):void 0;return{branch:e.branch,month:e.month,changePts:e.rate!==null&&i?.rate!=null?(e.rate-i.rate)*100:null}})}function a9(e){let t=[];for(let n of y7(e))w7(e.filter(e=>e.month===n)).sort((e,t)=>{let n=(t.rate??-1)-(e.rate??-1);return Math.abs(n)>1e-9?n:e.branch.localeCompare(t.branch)}).forEach((e,r)=>t.push({branch:e.branch,month:n,rank:r+1}));return t}var o9=function(e){let[t,...n]=e.trim().split(/\r?\n/);if(t?.trim()!==_7)throw Error(`Unexpected monthly CSV header: ${t}`);return n.map((e,t)=>{let n=e.split(`,`).map(e=>e.trim());if(n.length!==7)throw Error(`Row ${t+2}: expected 7 cells`);let[r,i,a,o,s,c,l]=n,u=Number(s),d=Number(c),f=Number(l);if(!Number.isInteger(u)||!Number.isInteger(d)||u<0||d<0||d>u)throw Error(`Row ${t+2}: bad counts`);if(!(f>=0&&f<=1))throw Error(`Row ${t+2}: bad target`);return{month:r,quarter:i,branch:a,region:o,eligible:u,completed:d,target:f}})}(`month,quarter,branch,region,eligible,completed,target_rate
2025-01,2025-Q1,Alder,North,34,28,0.9
2025-01,2025-Q1,Birch,North,14,5,0.7
2025-01,2025-Q1,Cedar,South,330,225,0.75
2025-01,2025-Q1,Dune,South,27,22,0.8
2025-02,2025-Q1,Alder,North,33,30,0.9
2025-02,2025-Q1,Birch,North,13,7,0.7
2025-02,2025-Q1,Cedar,South,340,240,0.75
2025-02,2025-Q1,Dune,South,26,21,0.8
2025-03,2025-Q1,Alder,North,33,32,0.9
2025-03,2025-Q1,Birch,North,13,8,0.7
2025-03,2025-Q1,Cedar,South,330,235,0.75
2025-03,2025-Q1,Dune,South,27,21,0.8
2025-04,2025-Q2,Alder,North,33,31,0.9
2025-04,2025-Q2,Birch,North,13,9,0.7
2025-04,2025-Q2,Cedar,South,390,285,0.75
2025-04,2025-Q2,Dune,South,33,27,0.8
2025-05,2025-Q2,Alder,North,33,32,0.9
2025-05,2025-Q2,Birch,North,14,11,0.7
2025-05,2025-Q2,Cedar,South,400,300,0.75
2025-05,2025-Q2,Dune,South,33,25,0.8
2025-06,2025-Q2,Alder,North,34,32,0.9
2025-06,2025-Q2,Birch,North,13,12,0.7
2025-06,2025-Q2,Cedar,South,410,315,0.75
2025-06,2025-Q2,Dune,South,34,23,0.8
`),s9=x7(o9),c9=S7(o9),l9=y7(o9),u9=b7(o9),d9=[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],f9=e=>d9[Number(e.slice(5))-1],p9=`http://www.w3.org/2000/svg`,m9=[{stroke:`#111111`,dash:``,sym:af},{stroke:`#444444`,dash:`12 5`,sym:lf},{stroke:`#595959`,dash:`2 4`,sym:ff},{stroke:`#767676`,dash:`14 4 3 4`,sym:cf}],h9=[`#111111`,`#4d4d4d`,`#8a8a8a`,`#cfcfcf`],g9=e=>Math.max(0,s9.indexOf(e)),_9=e=>m9[g9(e)%m9.length],v9=e=>h9[g9(e)%h9.length],y9=[{stroke:`#111111`,dash:``,sym:af,fill:`#4d4d4d`},{stroke:`#595959`,dash:`6 3`,sym:lf,fill:`#cfcfcf`}],b9=e=>y9[c9.indexOf(e)%y9.length],Z=(e,t,n,r,i={})=>P(e.append(`text`).attr(`x`,t).attr(`y`,n).text(r),{size:12,...i}),x9=(e,t)=>e.attr(`tabindex`,0).attr(`role`,`img`).attr(`aria-label`,t),Q=e=>A(e);function S9(e){return e.selectAll(`text`).attr(`font-family`,N.mono).attr(`font-size`,11).attr(`fill`,N.textMute),e.selectAll(`line`).attr(`stroke`,N.axisLine),e.selectAll(`.domain`).attr(`stroke`,N.axisLine),e}function C9(e,t,n,r){let i=[...e].sort((e,t)=>e.y-t.y).map(e=>({...e,ly:e.y}));for(let e=0;e<i.length;e++){let r=e===0?n:i[e-1].ly+t;i[e].ly=Math.max(i[e].ly,r)}for(let e=i.length-1;e>=0;e--){let n=e===i.length-1?r:i[e+1].ly-t;i[e].ly=Math.min(i[e].ly,n)}return i}var w9=e=>({l:e.compact?40:54,r:e.compact?76:96,t:26,b:30});function T9(e,t){Z(e.svg,0,12,t,{size:11,fill:N.textMute})}function E9(e,t,n,r,i,a){let o=w9(e),s=od(e.months,[o.l+6,e.W-o.r]).padding(.2);T9(e,a);let c=e.svg.append(`g`).attr(`transform`,`translate(${o.l},0)`).call(ll(n).tickValues(i).tickFormat(e=>r(e)).tickSize(+-(e.W-o.l-o.r)));S9(c),c.selectAll(`line`).attr(`stroke`,N.grid),c.select(`.domain`).remove();let l=e.svg.append(`g`).attr(`transform`,`translate(0,${t-o.b})`).call(cl(s).tickSize(4).tickFormat(e=>f9(e)));return S9(l),l.select(`.domain`).attr(`stroke`,N.axisLine),s}var eS=(e,t)=>O([0,1],[t-w9(e).b,w9(e).t]),tS=[0,.25,.5,.75,1],nS=ou(`.0%`);function rS(e,t,n,r,i,a=36,o=!1){return e.append(`path`).attr(`d`,pf(t.sym,a)()).attr(`transform`,`translate(${n},${r})`).attr(`fill`,o?N.bg:i).attr(`stroke`,i).attr(`stroke-width`,1.5)}function iS(e,t,n,r){let i=w9(e),a=od(e.months,[i.l+6,e.W-i.r]).padding(.2),o=tf().defined(e=>e.y!==null).x(e=>a(e.x)).y(e=>n(e.y)),s=[];for(let r of t){let t=x9(e.svg.append(`g`),r.aria);t.append(`path`).attr(`d`,o(r.pts)).attr(`fill`,`none`).attr(`stroke`,r.style.stroke).attr(`stroke-width`,1.75).attr(`stroke-dasharray`,r.style.dash||null);for(let e of r.pts)e.y!==null&&rS(t,r.style,a(e.x),n(e.y),r.style.stroke,28);let i=[...r.pts].reverse().find(e=>e.y!==null);i&&s.push({y:n(i.y),s:r})}for(let t of C9(s,13,w9(e).t+4,r-w9(e).b-2))Z(e.svg,e.W-i.r+10,t.ly+4,t.s.label,{size:12,weight:600,fill:N.ink})}var aS=(e,t)=>`${e}: ${t.map(e=>`${f9(e.x)} ${e.y===null?`undefined`:Q(e.y)}`).join(`, `)}.`;function oS(e,t,n){let r=Math.max(1,Math.min(t,Math.floor((e.W+12)/(n+12)),e.compact?2:4));return{cols:r,cw:(e.W-(r-1)*12)/r,rows:Math.ceil(t/r)}}var sS=new WeakMap;function cS(e,t,n){if(sS.get(e)?.(),sS.delete(e),n(),!t.static){let t=dg(()=>e.isConnected?n():t());sS.set(e,t)}}var lS=e=>w7(e.rows),uS=(e,t)=>lS(e).filter(e=>e.branch===t).sort((e,t)=>e.month.localeCompare(t.month)),dS=e=>E7(e.rows),fS=e=>e.replace(`-`,` `),pS=e=>e.compact?250:320,mS=e=>`Branches shown: ${e.branches.join(`, `)}.`;function hS(e,t,n){let r=0;for(let i of t)e.svg.append(`rect`).attr(`x`,r).attr(`y`,n-9).attr(`width`,10).attr(`height`,10).attr(`fill`,i.fill).attr(`stroke`,i.stroke??i.fill),Z(e.svg,r+14,n,i.name,{size:12}),r+=14+i.name.length*7+12}var gS=(e,t,n=38)=>40+t*n+28,$=[];$.push({id:`dot-latest-month`,title:`Dot plot of the latest month's completion rate, with each branch's target`,question:`Who leads?`,aggregation:`Completion rate in the latest month (June) = completed ÷ eligible, per branch; target tick = the branch's monthly target`,height:e=>gS(e,e.branches.length),draw:(e,t)=>{let n={l:e.compact?62:84,r:e.compact?52:80,t:34,b:28},r=lS(e).filter(t=>t.month===e.last).sort((e,t)=>(t.rate??-1)-(e.rate??-1)||e.branch.localeCompare(t.branch)),i=O([0,1],[n.l,e.W-n.r]),a=od(r.map(e=>e.branch),[n.t+10,t-n.b-10]).padding(.1);Z(e.svg,0,12,`Completion rate, June`,{size:11,fill:N.textMute});let o=e.svg.append(`g`).attr(`transform`,`translate(0,${t-n.b})`).call(cl(i).tickValues(tS).tickFormat(e=>nS(e)).tickSize(-(t-n.b-n.t)));S9(o),o.selectAll(`line`).attr(`stroke`,N.grid),o.select(`.domain`).attr(`stroke`,N.axisLine),_S(e,n.l,26);for(let t of r){let r=x9(e.svg.append(`g`),`${t.branch}: ${Q(t.rate)} in ${f9(t.month)} (${t.completed} of ${t.eligible}); target ${Q(t.target)}.`),o=a(t.branch);r.append(`line`).attr(`x1`,i(0)).attr(`x2`,i(t.rate)).attr(`y1`,o).attr(`y2`,o).attr(`stroke`,N.axisLine),r.append(`line`).attr(`x1`,i(t.target)).attr(`x2`,i(t.target)).attr(`y1`,o-9).attr(`y2`,o+9).attr(`stroke`,N.ink).attr(`stroke-width`,2),rS(r,_9(t.branch),i(t.rate),o,_9(t.branch).stroke,70),Z(r,n.l-8,o+4,t.branch,{anchor:`end`,weight:600}),Z(r,e.W-n.r+8,o+4,Q(t.rate),{mono:!0,size:12})}},desc:e=>`Branches ranked by June rate. ${mS(e)}`});function _S(e,t,n){rS(e.svg,{sym:af},t+5,n-4,N.ink,40),Z(e.svg,t+14,n,`June rate`,{size:11,fill:N.textMute}),e.svg.append(`line`).attr(`x1`,t+88).attr(`x2`,t+88).attr(`y1`,n-10).attr(`y2`,n+2).attr(`stroke`,N.ink).attr(`stroke-width`,2),Z(e.svg,t+95,n,`target`,{size:11,fill:N.textMute})}$.push({id:`region-pooled-lines`,title:`Pooled completion rate per region, month by month`,question:`Who leads?`,aggregation:`Pooled rate per region per month = Σ completed ÷ Σ eligible over the region's branches (not a mean of branch rates)`,height:pS,draw:(e,t)=>{let n=eS(e,t),r=e9(e.rows),i=[...new Set(r.map(e=>e.key))];E9(e,t,n,e=>nS(e),tS,`Pooled completion rate`),iS(e,i.map(t=>{let n=e.months.map(e=>({x:e,y:r.find(n=>n.key===t&&n.period===e)?.rate??null}));return{name:t,style:b9(t),pts:n,label:t,aria:aS(`${t} region`,n)}}),n,t)},desc:e=>`Lines for ${[...new Set(e.rows.map(e=>e.region))].join(` and `)}. ${mS(e)}`}),$.push({id:`region-quarter-bars`,title:`Pooled rate per region, earlier quarter beside later quarter`,question:`Who leads?`,aggregation:`Pooled rate per region per quarter = Σ completed ÷ Σ eligible over the quarter's three months and the region's branches`,height:e=>e.compact?250:300,draw:(e,t)=>{let n=w9(e),r=t9(e.rows),i=[...new Set(r.map(e=>e.key))],a=id(i,[n.l+4,e.W-10]).paddingInner(.3).paddingOuter(.15),o=id(u9,[0,a.bandwidth()]).padding(.12),s=eS(e,t);T9(e,`Pooled completion rate`);let c=e.svg.append(`g`).attr(`transform`,`translate(${n.l},0)`).call(ll(s).tickValues(tS).tickFormat(e=>nS(e)).tickSize(-(e.W-n.l-10)));S9(c),c.selectAll(`line`).attr(`stroke`,N.grid),c.select(`.domain`).remove();for(let c of i){let i=e.svg.append(`g`);for(let e of u9){let l=r.find(t=>t.key===c&&t.period===e),u=a(c)+o(e),d=e===u9[0];x9(i.append(`g`),`${c} region, ${fS(e)}: ${Q(l.rate)} (${M(l.completed)} of ${M(l.eligible)}).`).call(r=>{r.append(`rect`).attr(`x`,u).attr(`y`,s(l.rate)).attr(`width`,o.bandwidth()).attr(`height`,s(0)-s(l.rate)).attr(`fill`,d?`#cfcfcf`:N.ink).attr(`stroke`,d?N.mute:`none`),Z(r,u+o.bandwidth()/2,s(l.rate)-5,Q(l.rate),{anchor:`middle`,mono:!0,size:12}),Z(r,u+o.bandwidth()/2,t-n.b+14,fS(e),{anchor:`middle`,size:11,fill:N.textMute})})}Z(i,a(c)+a.bandwidth()/2,t-4,`${c} region`,{anchor:`middle`,weight:600})}},desc:e=>`Two bars per region, one per quarter. ${mS(e)}`}),$.push({id:`heatmap-rate`,title:`Heatmap of completion rate, branch by month`,question:`Who leads?`,aggregation:`Completion rate per branch per month = completed ÷ eligible; darker cell = higher rate, every cell labelled`,height:e=>40+e.branches.length*(e.compact?36:42)+24,draw:e=>{let t=e.compact?52:70,n=(e.W-t)/e.months.length,r=e.compact?36:42,i=O().domain([0,1]).range([`#ffffff`,N.gain]);Z(e.svg,0,12,`Completion rate`,{size:11,fill:N.textMute}),e.months.forEach((r,i)=>Z(e.svg,t+n*i+n/2,34,f9(r),{anchor:`middle`,mono:!0,size:11,fill:N.textMute})),e.branches.forEach((a,o)=>{let s=44+o*r;Z(e.svg,t-8,s+r/2+4,a,{anchor:`end`,weight:600});for(let[o,c]of e.months.entries()){let l=lS(e).find(e=>e.branch===a&&e.month===c),u=(l.rate??0)>.6,d=x9(e.svg.append(`g`),`${a}, ${f9(c)}: ${Q(l.rate)} (${l.completed} of ${l.eligible}).`);d.append(`rect`).attr(`x`,t+n*o+1).attr(`y`,s+1).attr(`width`,n-2).attr(`height`,r-2).attr(`fill`,i(l.rate??0)).attr(`stroke`,N.grid),Z(d,t+n*o+n/2,s+r/2+4,Q(l.rate),{anchor:`middle`,mono:!0,size:e.compact?10:12,fill:u?`#ffffff`:N.ink})}})},desc:e=>`A grid of ${e.branches.length} branches by ${e.months.length} months. ${mS(e)}`}),$.push({id:`bump-ranks`,title:`Bump chart of each branch's rank by monthly rate (ranks only)`,question:`Who leads?`,aggregation:`Rank of the monthly completion rate (completed ÷ eligible) among the branches shown, 1 = highest, ties alphabetical. Ranks only: gaps in size are not shown`,height:e=>60+Math.max(2,e.branches.length)*44,draw:(e,t)=>{let n={...w9(e),l:e.compact?60:76,t:36,b:28},r=e.branches.length,i=a9(e.rows),a=od(e.months,[n.l+6,e.W-n.r]).padding(.2),o=O([1,Math.max(2,r)],[n.t+10,t-n.b-10]);Z(e.svg,0,12,`Rank by monthly completion rate`,{size:11,fill:N.textMute}),Z(e.svg,0,25,`(completed ÷ eligible), 1 = highest`,{size:11,fill:N.textMute});for(let t=1;t<=r;t++)e.svg.append(`line`).attr(`x1`,n.l).attr(`x2`,e.W-n.r).attr(`y1`,o(t)).attr(`y2`,o(t)).attr(`stroke`,N.grid);let s=e.svg.append(`g`).attr(`transform`,`translate(0,${t-n.b+4})`).call(cl(a).tickSize(0).tickFormat(e=>f9(e)));S9(s),s.select(`.domain`).remove();let c=tf().x(e=>a(e.x)).y(e=>o(e.r)),l=[],u=[];for(let t of e.branches){let n=i.filter(e=>e.branch===t).sort((e,t)=>e.month.localeCompare(t.month)).map(e=>({x:e.month,r:e.rank})),r=_9(t),s=x9(e.svg.append(`g`),`${t} rank by month: ${n.map(e=>`${f9(e.x)} ${e.r}`).join(`, `)}. Ranks only, not sizes.`);s.append(`path`).attr(`d`,c(n)).attr(`fill`,`none`).attr(`stroke`,r.stroke).attr(`stroke-width`,2).attr(`stroke-dasharray`,r.dash||null);for(let e of n)s.append(`circle`).attr(`cx`,a(e.x)).attr(`cy`,o(e.r)).attr(`r`,9).attr(`fill`,N.bg).attr(`stroke`,r.stroke).attr(`stroke-width`,1.5),Z(s,a(e.x),o(e.r)+4,String(e.r),{anchor:`middle`,mono:!0,size:11});l.push({y:o(n[0].r),b:t}),u.push({y:o(n[n.length-1].r),b:t})}for(let r of C9(l,14,n.t+6,t-n.b))Z(e.svg,n.l-6,r.ly+4,r.b,{weight:600,anchor:`end`});for(let r of C9(u,14,n.t+6,t-n.b))Z(e.svg,e.W-n.r+12,r.ly+4,r.b,{weight:600})},desc:e=>`Rank positions by month for ${e.branches.length} branches; it shows order only, not how far apart the rates are.`}),$.push({id:`dumbbell-quarterly`,title:`Dumbbell of quarterly rates built from the monthly counts`,question:`Who changed?`,aggregation:`Quarterly rate per branch = Σ completed ÷ Σ eligible over the quarter's three months; change = later minus earlier, in percentage points. Equals chapter 2's numbers`,height:e=>gS(e,e.branches.length,e.compact?42:38),draw:(e,t)=>{let n={l:e.compact?62:84,r:e.compact?62:86,t:38,b:28},[r,i]=u9,a=dS(e),o=e.branches.map(e=>{let t=a.find(t=>t.key===e&&t.period===r),n=a.find(t=>t.key===e&&t.period===i);return{b:e,a:t,c:n,pts:t.rate!==null&&n.rate!==null?(n.rate-t.rate)*100:null}}).sort((e,t)=>Math.abs((t.pts??-1e9)-(e.pts??-1e9))>1e-9?(t.pts??-1e9)-(e.pts??-1e9):e.b.localeCompare(t.b)),s=O([0,1],[n.l,e.W-n.r]),c=od(o.map(e=>e.b),[n.t+10,t-n.b-10]).padding(.1),l=e.svg.append(`g`).attr(`transform`,`translate(0,${t-n.b})`).call(cl(s).tickValues(tS).tickFormat(e=>nS(e)).tickSize(-(t-n.b-n.t)));S9(l),l.selectAll(`line`).attr(`stroke`,N.grid),l.select(`.domain`).attr(`stroke`,N.axisLine),rS(e.svg,{sym:af},5,10,N.ink,50,!0),Z(e.svg,14,14,fS(r),{size:11,fill:N.textMute}),rS(e.svg,{sym:af},82,10,N.ink,50),Z(e.svg,91,14,fS(i),{size:11,fill:N.textMute});for(let t of o){let a=c(t.b),o=x9(e.svg.append(`g`),`${t.b}: ${Q(t.a.rate)} in ${fS(r)} to ${Q(t.c.rate)} in ${fS(i)}, ${j(t.pts)}.`);o.append(`line`).attr(`x1`,s(t.a.rate)).attr(`x2`,s(t.c.rate)).attr(`y1`,a).attr(`y2`,a).attr(`stroke`,N.mute).attr(`stroke-width`,2),rS(o,{sym:af},s(t.a.rate),a,N.ink,80,!0),rS(o,{sym:af},s(t.c.rate),a,N.ink,80),Z(o,n.l-8,a+4,t.b,{anchor:`end`,weight:600}),Z(o,e.W-n.r+8,a+4,j(t.pts),{mono:!0,size:12,fill:(t.pts??0)<0?N.loss:N.gain,weight:600})}},desc:e=>`One row per branch from earlier to later quarter. ${mS(e)}`}),$.push({id:`slope-quarterly`,title:`Slopegraph of quarterly rates, earlier quarter to later quarter`,question:`Who changed?`,aggregation:`Quarterly rate per branch = Σ completed ÷ Σ eligible over the quarter's three months; axis 0 to 100%`,height:e=>e.compact?330:380,draw:(e,t)=>{let[n,r]=u9,i={l:e.compact?84:116,r:e.compact?84:116,t:34,b:14},a=O([0,1],[t-i.b,i.t]),o=i.l,s=e.W-i.r;Z(e.svg,o,14,fS(n),{anchor:`middle`,weight:600}),Z(e.svg,s,14,fS(r),{anchor:`middle`,weight:600});for(let t of[o,s])e.svg.append(`line`).attr(`x1`,t).attr(`x2`,t).attr(`y1`,a(0)).attr(`y2`,a(1)).attr(`stroke`,N.axisLine);Z(e.svg,o,28,`100% at top, 0% at bottom`,{anchor:`middle`,size:10,fill:N.textMute});let c=dS(e),l=e.branches.map(e=>({b:e,a:c.find(t=>t.key===e&&t.period===n).rate,c:c.find(t=>t.key===e&&t.period===r).rate})),u=C9(l.map(e=>({...e,y:a(e.a)})),14,i.t+4,t-i.b),d=C9(l.map(e=>({...e,y:a(e.c)})),14,i.t+4,t-i.b);for(let t of l){let n=_9(t.b),r=x9(e.svg.append(`g`),`${t.b}: ${Q(t.a)} to ${Q(t.c)}, ${j((t.c-t.a)*100)}.`);r.append(`line`).attr(`x1`,o).attr(`x2`,s).attr(`y1`,a(t.a)).attr(`y2`,a(t.c)).attr(`stroke`,n.stroke).attr(`stroke-width`,2).attr(`stroke-dasharray`,n.dash||null),rS(r,n,o,a(t.a),n.stroke,40),rS(r,n,s,a(t.c),n.stroke,40),Z(r,o-10,u.find(e=>e.b===t.b).ly+4,`${t.b} ${Q(t.a)}`,{anchor:`end`,size:e.compact?11:12}),Z(r,s+10,d.find(e=>e.b===t.b).ly+4,`${Q(t.c)} ${t.b}`,{size:e.compact?11:12})}},desc:e=>`A line per branch between two quarters. ${mS(e)}`}),$.push({id:`mom-change-bars`,title:`Month-over-month change in rate, one panel per branch`,question:`Who changed?`,aggregation:`Change in monthly rate = this month's completed ÷ eligible minus last month's, in percentage points (January has no previous month); same scale in every panel`,height:e=>20+oS(e,e.branches.length,150).rows*150,draw:e=>{let t=i9(e.rows),n=yc(i9(o9),e=>Math.abs(e.changePts??0)),r=Math.ceil(n/10)*10,i=oS(e,e.branches.length,150),a=e.months.slice(1);Z(e.svg,0,12,`Change from previous month, percentage points (axis ±${r})`,{size:11,fill:N.textMute}),e.branches.forEach((n,o)=>{let s=o%i.cols*(i.cw+12),c=20+Math.floor(o/i.cols)*150,l=id(a,[s+4,s+i.cw-4]).padding(.25),u=O([-r,r],[c+118,c+22]),d=t.filter(e=>e.branch===n&&e.changePts!==null),f=x9(e.svg.append(`g`),`${n} month-over-month change: ${d.map(e=>`${f9(e.month)} ${j(e.changePts)}`).join(`, `)}.`);Z(f,s+4,c+14,n,{weight:600}),f.append(`line`).attr(`x1`,s+4).attr(`x2`,s+i.cw-4).attr(`y1`,u(0)).attr(`y2`,u(0)).attr(`stroke`,N.ink);for(let t of d){let n=t.changePts;f.append(`rect`).attr(`x`,l(t.month)).attr(`width`,l.bandwidth()).attr(`y`,Math.min(u(0),u(n))).attr(`height`,Math.max(1,Math.abs(u(n)-u(0)))).attr(`fill`,n<0?N.loss:N.gain),(!e.compact||i.cw>140)&&Z(f,l(t.month)+l.bandwidth()/2,n<0?u(n)+11:u(n)-3,n<0?`−${Math.abs(Math.round(n))}`:`+${Math.round(n)}`,{anchor:`middle`,mono:!0,size:9,fill:N.textMute})}a.forEach(e=>Z(f,l(e)+l.bandwidth()/2,c+134,f9(e),{anchor:`middle`,size:10,fill:N.textMute}))})},desc:e=>`${e.branches.length} small panels of signed monthly change. Green up, orange-red down.`}),$.push({id:`completions-change-bars`,title:`Change in completed cases, earlier quarter to later quarter`,question:`Who changed?`,aggregation:`Change in completions = Σ completed in the later quarter minus Σ completed in the earlier quarter, per branch (a count, not a rate)`,height:e=>gS(e,e.branches.length,36),draw:(e,t)=>{let n={l:e.compact?62:84,r:e.compact?56:70,t:30,b:28},[r,i]=u9,a=dS(e),o=e.branches.map(e=>({b:e,v:a.find(t=>t.key===e&&t.period===i).completed-a.find(t=>t.key===e&&t.period===r).completed})).sort((e,t)=>t.v-e.v||e.b.localeCompare(t.b)),s=E7(o9),c=Math.max(...s9.map(e=>s.find(t=>t.key===e&&t.period===i).completed-s.find(t=>t.key===e&&t.period===r).completed)),l=O([Math.min(0,...o.map(e=>e.v)),Math.max(c,0)],[n.l,e.W-n.r]),u=id(o.map(e=>e.b),[n.t,t-n.b]).padding(.35);Z(e.svg,0,12,`Additional completed cases (count)`,{size:11,fill:N.textMute});let d=e.svg.append(`g`).attr(`transform`,`translate(0,${t-n.b})`).call(cl(l).ticks(e.compact?4:6).tickFormat(e=>em(e===0?0:e)).tickSize(-(t-n.b-n.t)));S9(d),d.selectAll(`line`).attr(`stroke`,N.grid);for(let t of o){let a=x9(e.svg.append(`g`),`${t.b}: ${em(t.v)} completions, ${fS(r)} to ${fS(i)}.`);a.append(`rect`).attr(`x`,Math.min(l(0),l(t.v))).attr(`width`,Math.abs(l(t.v)-l(0))).attr(`y`,u(t.b)).attr(`height`,u.bandwidth()).attr(`fill`,t.v<0?N.loss:N.gain),Z(a,n.l-8,u(t.b)+u.bandwidth()/2+4,t.b,{anchor:`end`,weight:600}),Z(a,t.v<0?l(t.v)-6:l(t.v)+6,u(t.b)+u.bandwidth()/2+4,em(t.v),{mono:!0,size:12,anchor:t.v<0?`end`:`start`})}e.svg.append(`line`).attr(`x1`,l(0)).attr(`x2`,l(0)).attr(`y1`,n.t).attr(`y2`,t-n.b).attr(`stroke`,N.ink)},desc:e=>`Horizontal bars of added completions. ${mS(e)}`}),$.push({id:`rate-lines`,title:`Monthly completion rate, one line per branch`,question:`When did it happen?`,aggregation:`Completion rate per branch per month = completed ÷ eligible; each month is a separate cohort`,height:pS,draw:(e,t)=>{let n=eS(e,t);E9(e,t,n,e=>nS(e),tS,`Completion rate`),iS(e,e.branches.map(t=>{let n=uS(e,t).map(e=>({x:e.month,y:e.rate}));return{name:t,style:_9(t),pts:n,label:e.compact?t:`${t} ${Q(n[n.length-1].y)}`,aria:aS(t,n)}}),n,t)},desc:e=>`Six monthly points per branch on a 0–100% axis. ${mS(e)}`}),$.push({id:`small-multiples-target`,title:`One panel per branch: monthly rate against its target`,question:`When did it happen?`,aggregation:`Completion rate per branch per month = completed ÷ eligible; dashed line = the branch's monthly target; same 0–100% scale in every panel`,height:e=>20+oS(e,e.branches.length,150).rows*150,draw:e=>{let t=oS(e,e.branches.length,150);Z(e.svg,0,12,`Completion rate, Jan–Jun 2025; dashed line = target`,{size:11,fill:N.textMute}),e.branches.forEach((n,r)=>{let i=r%t.cols*(t.cw+12),a=20+Math.floor(r/t.cols)*150,o=od(e.months,[i+6,i+t.cw-6]).padding(.2),s=O([0,1],[a+118,a+32]),c=uS(e,n),l=_9(n),u=c[0].target,d=x9(e.svg.append(`g`),`${n}, target ${Q(u)}. ${aS(`Rate`,c.map(e=>({x:e.month,y:e.rate})))}`);Z(d,i+2,a+14,n,{weight:600});for(let e of[0,.5,1])d.append(`line`).attr(`x1`,i).attr(`x2`,i+t.cw).attr(`y1`,s(e)).attr(`y2`,s(e)).attr(`stroke`,N.grid);if(r%t.cols===0)for(let e of[0,.5,1])Z(d,i+2,s(e)-3,nS(e),{size:9,mono:!0,fill:N.textMute});d.append(`line`).attr(`x1`,i).attr(`x2`,i+t.cw).attr(`y1`,s(u)).attr(`y2`,s(u)).attr(`stroke`,N.ink).attr(`stroke-width`,1.25).attr(`stroke-dasharray`,`4 3`),Z(d,i+t.cw,a+14,`target ${Q(u)}`,{anchor:`end`,size:10,mono:!0,fill:N.textMute}),d.append(`path`).attr(`d`,tf().defined(e=>e.rate!==null).x(e=>o(e.month)).y(e=>s(e.rate))(c)).attr(`fill`,`none`).attr(`stroke`,l.stroke).attr(`stroke-width`,2);for(let e of c)e.rate!==null&&rS(d,{sym:af},o(e.month),s(e.rate),l.stroke,22);e.months.forEach(e=>Z(d,o(e),a+132,f9(e),{anchor:`middle`,size:10,fill:N.textMute}))})},desc:e=>`${e.branches.length} panels, each with the branch's rate line and its target. ${mS(e)}`}),$.push({id:`cumulative-completions`,title:`Running total of completed cases, one line per branch`,question:`When did it happen?`,aggregation:`Cumulative completions = running sum of completed cases from January to each month, per branch (counts; not a rate)`,height:pS,draw:(e,t)=>{let n=r9(e.rows),r=O([0,yc(n,e=>e.cumulative)],[t-w9(e).b,w9(e).t]).nice();E9(e,t,r,e=>M(e),r.ticks(5),`Completed cases, running total`),iS(e,e.branches.map(t=>{let r=n.filter(e=>e.branch===t).map(e=>({x:e.month,y:e.cumulative}));return{name:t,style:_9(t),pts:r,label:e.compact?t:`${t} ${M(r[r.length-1].y)}`,aria:`${t} running total: ${r.map(e=>`${f9(e.x)} ${e.y}`).join(`, `)}.`}}),r,t)},desc:e=>`Running totals on a count axis from zero. ${mS(e)}`});function vS(e){let t=e.months.map(t=>{let n={month:t};for(let r of e.branches)n[r]=e.rows.find(e=>e.month===t&&e.branch===r).completed;return n});return up().keys(e.branches)(t)}function yS(e,t,n){let r=n?12+14*e.branches.length:0,i={...w9(e),l:n?e.compact?52:60:w9(e).l,r:10,t:40,b:w9(e).b+r},a=vS(e),o=e.months.map((e,t)=>a[a.length-1][t][1]),s=id(e.months,[i.l+4,e.W-i.r]).padding(.25),c=yc(n9(o9),e=>e.completed),l=n?O([0,1],[t-i.b,i.t]):O([0,c],[t-i.b,i.t]).nice();T9(e,n?`Share of the month's completed cases`:`Completed cases per month`),hS(e,e.branches.map(e=>({name:e,fill:v9(e),stroke:N.mute})),30);let u=e.svg.append(`g`).attr(`transform`,`translate(${i.l},0)`).call(ll(l).ticks(5).tickFormat(e=>n?nS(e):M(e)).tickSize(-(e.W-i.l-i.r)));if(S9(u),u.selectAll(`line`).attr(`stroke`,N.grid),u.select(`.domain`).remove(),S9(e.svg.append(`g`).attr(`transform`,`translate(0,${t-i.b})`).call(cl(s).tickSize(4).tickFormat(e=>f9(e)))),e.months.forEach((r,c)=>{let u=o[c],d=x9(e.svg.append(`g`),`${f9(r)}: ${e.branches.map((e,t)=>`${e} ${a[t][c][1]-a[t][c][0]}`).join(`, `)}; total ${u}.`);if(a.forEach((t,i)=>{let[a,o]=[t[c][0],t[c][1]],[f,p]=n?[a/u,o/u]:[a,o];d.append(`rect`).attr(`x`,s(r)).attr(`width`,s.bandwidth()).attr(`y`,l(p)).attr(`height`,Math.max(0,l(f)-l(p))).attr(`fill`,v9(e.branches[i])).attr(`stroke`,N.bg).attr(`stroke-width`,1),n&&l(f)-l(p)>14&&s.bandwidth()>28&&Z(d,s(r)+s.bandwidth()/2,(l(f)+l(p))/2+4,nS(p-f),{anchor:`middle`,mono:!0,size:10,fill:[`#cfcfcf`,`#8a8a8a`].includes(v9(e.branches[i]))?N.ink:`#ffffff`})}),n||Z(d,s(r)+s.bandwidth()/2,l(u)-5,M(u),{anchor:`middle`,mono:!0,size:11}),n){let n=t-i.b+34,o=s(r)+s.bandwidth()/2;[...e.branches].reverse().forEach((t,r)=>{let i=e.branches.indexOf(t);Z(d,o,n+r*14,ou(`.1%`)((a[i][c][1]-a[i][c][0])/u),{anchor:`middle`,mono:!0,size:10})}),Z(d,o,n+e.branches.length*14,M(u),{anchor:`middle`,mono:!0,size:10,fill:N.textMute})}}),n){let n=t-i.b+34;[...e.branches].reverse().forEach((t,r)=>Z(e.svg,i.l-6,n+r*14,t,{anchor:`end`,size:10,weight:600})),Z(e.svg,i.l-6,n+e.branches.length*14,`n`,{anchor:`end`,size:10,fill:N.textMute})}}$.push({id:`stacked-completions`,title:`Stacked bars of completed cases by branch, per month`,question:`Where did the total go?`,aggregation:`Sum of completed cases per month, split by branch (counts); bar height = the month's total over the branches shown`,height:e=>e.compact?300:340,draw:(e,t)=>yS(e,t,!1),desc:e=>`Six stacked bars of counts. ${mS(e)}`}),$.push({id:`share-100`,title:`100% stacked bars: each branch's share of the month's completions`,question:`Where did the total go?`,aggregation:`Share of total = branch completed ÷ Σ completed over the branches shown in that month; every bar sums to 100%. Rows under the bars give every branch's share and n, the month's total completed cases`,height:e=>(e.compact?300:340)+12+14*e.branches.length,draw:(e,t)=>yS(e,t,!0),desc:e=>`Shares of completed cases. A big share can come from big volume, not a high rate. ${mS(e)}`}),$.push({id:`region-area`,title:`Stacked area of completed cases by region`,question:`Where did the total go?`,aggregation:`Sum of completed cases per region per month (counts); the top edge is the month's total over the branches shown`,height:pS,draw:(e,t)=>{let n=w9(e),r=e9(e.rows),i=[...new Set(r.map(e=>e.key))],a=e.months.map(e=>Object.fromEntries([[`month`,e],...i.map(t=>[t,r.find(n=>n.key===t&&n.period===e).completed])])),o=up().keys(i)(a),s=O([0,yc(n9(o9),e=>e.completed)],[t-n.b,n.t]).nice(),c=E9(e,t,s,e=>M(e),s.ticks(5),`Completed cases per month`),l=nf().x((t,n)=>c(e.months[n])).y0(e=>s(e[0])).y1(e=>s(e[1]));o.forEach(t=>{let r=t.key,i=t.map(e=>e[1]-e[0]),a=x9(e.svg.append(`g`),`${r} region completed cases by month: ${i.map((t,n)=>`${f9(e.months[n])} ${t}`).join(`, `)}.`);a.append(`path`).attr(`d`,l(t)).attr(`fill`,b9(r).fill).attr(`stroke`,N.bg).attr(`stroke-width`,1);let o=(s(t[t.length-1][0])+s(t[t.length-1][1]))/2;Z(a,e.W-n.r+10,o+4,`${r} ${M(i[i.length-1])}`,{weight:600})})},desc:e=>`Two layers of completed counts by region. ${mS(e)}`}),$.push({id:`paired-latest-quarter`,title:`Eligible beside completed cases per branch, latest quarter`,question:`Where did the total go?`,aggregation:`Σ eligible and Σ completed per branch over the latest quarter (April to June), on one shared count axis from zero`,height:e=>54+e.branches.length*56+28,draw:(e,t)=>{let n={l:e.compact?62:84,r:e.compact?56:70,t:40,b:28},r=u9[u9.length-1],i=dS(e).filter(e=>e.period===r),a=O([0,yc(E7(o9),e=>e.eligible)],[n.l,e.W-n.r]),o=id(e.branches,[n.t,t-n.b]).padding(.25);hS(e,[{name:`Eligible`,fill:`#cfcfcf`,stroke:N.mute},{name:`Completed`,fill:N.ink}],14);let s=e.svg.append(`g`).attr(`transform`,`translate(0,${t-n.b})`).call(cl(a).ticks(e.compact?3:5).tickFormat(e=>M(e)).tickSize(-(t-n.b-n.t)));S9(s),s.selectAll(`line`).attr(`stroke`,N.grid);for(let t of e.branches){let s=i.find(e=>e.key===t),c=o(t),l=o.bandwidth()/2,u=x9(e.svg.append(`g`),`${t}, ${fS(r)}: ${M(s.completed)} completed of ${M(s.eligible)} eligible, ${Q(s.rate)}.`);Z(u,n.l-8,c+o.bandwidth()/2+4,t,{anchor:`end`,weight:600}),u.append(`rect`).attr(`x`,a(0)).attr(`y`,c).attr(`width`,a(s.eligible)-a(0)).attr(`height`,l-1).attr(`fill`,`#cfcfcf`).attr(`stroke`,N.mute),u.append(`rect`).attr(`x`,a(0)).attr(`y`,c+l).attr(`width`,a(s.completed)-a(0)).attr(`height`,l-1).attr(`fill`,N.ink),Z(u,a(s.eligible)+5,c+l-3,M(s.eligible),{mono:!0,size:11,fill:N.textMute}),Z(u,a(s.completed)+5,c+2*l-4,`${M(s.completed)} · ${Q(s.rate)}`,{mono:!0,size:11})}},desc:e=>`Two bars per branch for the latest quarter. ${mS(e)}`}),$.push({id:`eligible-completed-multiples`,title:`One panel per branch: completed cases inside eligible cases, by month`,question:`Where did the total go?`,aggregation:`Eligible cases (light) and completed cases (dark) per branch per month (counts); each panel has its own count scale from zero, so compare the dark share, not panel to panel`,height:e=>20+oS(e,e.branches.length,150).rows*150,draw:e=>{let t=oS(e,e.branches.length,150);Z(e.svg,0,12,`Cases per month (each panel on its own scale from 0)`,{size:11,fill:N.textMute}),e.branches.forEach((n,r)=>{let i=r%t.cols*(t.cw+12),a=20+Math.floor(r/t.cols)*150,o=e.rows.filter(e=>e.branch===n).sort((e,t)=>e.month.localeCompare(t.month)),s=yc(o,e=>e.eligible),c=id(e.months,[i+30,i+t.cw-2]).padding(.2),l=O([0,s],[a+116,a+26]).nice(),u=x9(e.svg.append(`g`),`${n}: ${o.map(e=>`${f9(e.month)} ${e.completed} of ${e.eligible}`).join(`, `)}.`);Z(u,i+2,a+14,n,{weight:600}),Z(u,i+26,l(0)+3,`0`,{anchor:`end`,size:9,mono:!0,fill:N.textMute}),Z(u,i+26,l(l.domain()[1])+3,M(l.domain()[1]),{anchor:`end`,size:9,mono:!0,fill:N.textMute}),u.append(`line`).attr(`x1`,i+30).attr(`x2`,i+t.cw).attr(`y1`,l(0)).attr(`y2`,l(0)).attr(`stroke`,N.ink);for(let e of o)u.append(`rect`).attr(`x`,c(e.month)).attr(`width`,c.bandwidth()).attr(`y`,l(e.eligible)).attr(`height`,l(0)-l(e.eligible)).attr(`fill`,`#cfcfcf`).attr(`stroke`,N.mute),u.append(`rect`).attr(`x`,c(e.month)+c.bandwidth()*.2).attr(`width`,c.bandwidth()*.6).attr(`y`,l(e.completed)).attr(`height`,l(0)-l(e.completed)).attr(`fill`,N.ink),Z(u,c(e.month)+c.bandwidth()/2,a+130,f9(e.month),{anchor:`middle`,size:10,fill:N.textMute})})},desc:e=>`${e.branches.length} panels of paired counts, each on its own scale. ${mS(e)}`}),$.push({id:`gap-latest-month`,title:`Gap to target in the latest month, diverging bars`,question:`How far from target?`,aggregation:`Gap to target = (June completed ÷ eligible − the branch's target) × 100, in percentage points; right of zero beats target, left of zero misses it`,height:e=>gS(e,e.branches.length,38),draw:(e,t)=>{let n={l:e.compact?62:84,r:12,t:30,b:28},r=lS(e).filter(t=>t.month===e.last).sort((e,t)=>(t.gapPts??-1e9)-(e.gapPts??-1e9)||e.branch.localeCompare(t.branch)),i=Math.max(20,Math.ceil(yc(w7(o9),e=>Math.abs(e.gapPts??0))/10)*10),a=e.compact?50:62,o=O([-i,i],[n.l+a,e.W-n.r-a]),s=id(r.map(e=>e.branch),[n.t,t-n.b]).padding(.35);Z(e.svg,0,12,`Percentage points above (+) or below (−) target, June`,{size:11,fill:N.textMute});let c=e.svg.append(`g`).attr(`transform`,`translate(0,${t-n.b})`).call(cl(o).tickValues(Sc(-i,i+1,i/2)).tickFormat(e=>e===0?`0`:e>0?`+${e}`:`−${Math.abs(e)}`).tickSize(-(t-n.b-n.t)));S9(c),c.selectAll(`line`).attr(`stroke`,N.grid);for(let t of r){let r=t.gapPts,i=x9(e.svg.append(`g`),`${t.branch}: ${Q(t.rate)} against a target of ${Q(t.target)}, ${j(r)}.`);i.append(`rect`).attr(`x`,Math.min(o(0),o(r))).attr(`width`,Math.abs(o(r)-o(0))).attr(`y`,s(t.branch)).attr(`height`,s.bandwidth()).attr(`fill`,r<0?N.loss:N.gain),Z(i,n.l-8,s(t.branch)+s.bandwidth()/2+4,t.branch,{anchor:`end`,weight:600}),Z(i,r<0?o(r)-6:o(r)+6,s(t.branch)+s.bandwidth()/2+4,j(r),{mono:!0,size:12,anchor:r<0?`end`:`start`})}e.svg.append(`line`).attr(`x1`,o(0)).attr(`x2`,o(0)).attr(`y1`,n.t).attr(`y2`,t-n.b).attr(`stroke`,N.ink)},desc:e=>`Signed distance from target in June. ${mS(e)}`}),$.push({id:`gap-heatmap`,title:`Heatmap of gap to target, branch by month`,question:`How far from target?`,aggregation:`Gap to target = (monthly completed ÷ eligible − the branch's target) × 100, in percentage points; targets are printed above the grid; green = at or above target, orange-red = below, darker = further away`,height:e=>60+e.branches.length*(e.compact?36:42)+40,draw:e=>{let t=e.compact?52:70,n=(e.W-t)/e.months.length,r=e.compact?36:42,i=lS(e),a=e.branches.map(e=>`${e} ${Q(i.find(t=>t.branch===e).target)}`).join(`, `);Z(e.svg,0,12,`Completion rate minus target, percentage points`,{size:11,fill:N.textMute}),Z(e.svg,0,25,`Targets: ${a}`,{size:11,fill:N.textMute}),e.months.forEach((r,i)=>Z(e.svg,t+n*i+n/2,48,f9(r),{anchor:`middle`,mono:!0,size:11,fill:N.textMute}));let o=e=>{let t=Math.round((e??0)*10)/10;return t===0?`0.0`:`${t>0?`+`:`−`}${Math.abs(t).toFixed(1)}`};e.branches.forEach((a,s)=>{let c=58+s*r;Z(e.svg,t-8,c+r/2+4,a,{anchor:`end`,weight:600}),e.months.forEach((s,l)=>{let u=i.find(e=>e.branch===a&&e.month===s),d=u.gapPts??0,f=Math.min(1,Math.abs(d)/30)*.9,p=oa(`#ffffff`,d<0?N.loss:N.gain)(f),m=x9(e.svg.append(`g`),`${a}, ${f9(s)}: ${j(u.gapPts)} against a target of ${Q(u.target)}.`);m.append(`rect`).attr(`x`,t+n*l+1).attr(`y`,c+1).attr(`width`,n-2).attr(`height`,r-2).attr(`fill`,p).attr(`stroke`,N.grid),Z(m,t+n*l+n/2,c+r/2+4,o(u.gapPts),{anchor:`middle`,mono:!0,size:e.compact?10:12,fill:f>.5?`#ffffff`:N.ink})})});let s=58+e.branches.length*r+22;e.svg.append(`rect`).attr(`x`,t).attr(`y`,s-9).attr(`width`,10).attr(`height`,10).attr(`fill`,N.loss),Z(e.svg,t+14,s,`− below target`,{size:11,fill:N.textMute});let c=t+(e.compact?100:112);e.svg.append(`rect`).attr(`x`,c).attr(`y`,s-9).attr(`width`,10).attr(`height`,10).attr(`fill`,N.gain),Z(e.svg,c+14,s,`+ above target`,{size:11,fill:N.textMute}),Z(e.svg,c+14+(e.compact?82:90),s,`white = on target`,{size:11,fill:N.textMute})},desc:e=>`A grid of gaps to target. ${mS(e)}`});var bS={id:`table-monthly-counts`,title:`Table of monthly counts and rates`,question:`What were the exact numbers?`,aggregation:`Counts as recorded: completed of eligible per branch per month, with the rate = completed ÷ eligible; the last column pools the branches shown (Σ completed ÷ Σ eligible)`,render(e,t){cS(e,t,()=>{e.replaceChildren();let t=C7(o9,lg().branches),n=x7(t),r=n9(t),i=document.createElement(`div`);i.className=`gallery-html`,i.setAttribute(`style`,`overflow-x:auto;max-width:100%;font:12px ${N.sans};color:${N.ink}`);let a=document.createElement(`table`);a.setAttribute(`style`,`border-collapse:collapse;width:100%`);let o=document.createElement(`caption`);o.textContent=`Monthly counts, ${l9[0].slice(0,4)} (synthetic data): completed of eligible, and the rate`,o.setAttribute(`style`,`text-align:left;color:${N.textMute};padding-bottom:4px`),a.appendChild(o);let s=(e,t,n=!1,r)=>{let i=document.createElement(e);return i.textContent=t,r&&i.setAttribute(`scope`,r),i.setAttribute(`style`,`padding:4px 8px;border-bottom:1px solid ${N.grid};text-align:${n?`right`:`left`};white-space:nowrap;${n?`font-family:${N.mono};font-variant-numeric:tabular-nums;`:``}${e===`th`?`font-weight:600;`:``}`),i},c=document.createElement(`tr`);c.appendChild(s(`th`,`Month`,!1,`col`));for(let e of n)c.appendChild(s(`th`,e,!0,`col`));c.appendChild(s(`th`,`All shown (pooled)`,!0,`col`));let l=document.createElement(`thead`);l.appendChild(c),a.appendChild(l);let u=document.createElement(`tbody`);for(let e of l9){let i=document.createElement(`tr`);i.appendChild(s(`th`,`${f9(e)} ${e.slice(0,4)}`,!1,`row`));for(let r of n){let n=t.find(t=>t.month===e&&t.branch===r);i.appendChild(s(`td`,`${n.completed} / ${n.eligible} · ${Q(v7(n.completed,n.eligible))}`,!0))}let a=r.find(t=>t.period===e);i.appendChild(s(`td`,`${M(a.completed)} / ${M(a.eligible)} · ${Q(a.rate)}`,!0)),u.appendChild(i)}a.appendChild(u),i.appendChild(a),e.appendChild(i)})}},xS=[...$.map(function(e){return{id:e.id,title:e.title,aggregation:e.aggregation,question:e.question,render(t,n){cS(t,n,()=>{let r=t.querySelector(`:scope > svg.gallery`);t.querySelector(`:scope > .gallery-html`)?.remove(),r||(t.replaceChildren(),(r=document.createElementNS(p9,`svg`)).setAttribute(`class`,`gallery`),t.appendChild(r));let i=D(r);i.selectAll(`*`).remove();let a=function(e,t){let n=C7(o9,lg().branches);return{W:Math.max(300,Math.round(e.width)),compact:e.width<520,rows:n,branches:x7(n),months:l9,last:l9[l9.length-1],svg:t}}(n,i),o=e.height(a);i.attr(`width`,a.W).attr(`height`,o+16).attr(`viewBox`,`0 0 ${a.W} ${o+16}`).style(`max-width`,`100%`).style(`height`,`auto`).style(`display`,`block`),a.rows.length===0?Z(i,0,20,`No branches selected.`,{fill:N.textMute}):e.draw(a,o),Z(i,0,o+12,`${l9[0].slice(0,4)} · synthetic data`,{size:10,fill:N.textMute}),F(r,e.title,`${e.desc(a)} Aggregation: ${e.aggregation}.`)})}}}),bS],SS=t({default:()=>CS}),CS={chapter:7,slug:`comparison-gallery`,entries:[],gallery:xS},wS={entries:[{slug:`which-branch-deserves-recognition`,kind:`chapter-opening`,chapter:0,order:1,title:`Which branch deserves recognition?`,question:`Which branch deserves recognition?`,aliases:[`Which branch performed best?`,`Who won this quarter?`,`How should we compare branch performance?`,`Why do different metrics pick different winners?`],shape:`sorted dots on a shared scale, switched by criterion`,technicalName:`criterion comparison dot plot`,chart:`dot-plot`,dataset:`branches-quarterly`,requiredFields:[`branch`,`eligibleBefore`,`completedBefore`,`eligibleAfter`,`completedAfter`],transformation:`Compute before and after completion rates as completed divided by eligible, percentage-point change as after rate minus before rate times 100, and additional completions as completed after minus completed before; rank branches by the chosen criterion and break ties alphabetically.`,flawedExample:`Treating one metric as the only objective answer, or averaging branch percentages to get 81.25% instead of pooling raw counts to get 76.5%.`,correction:`State the award criterion before inspecting the winners, show all three views from the same counts, and compute combined rates from summed numerators and denominators.`,nearestAlternatives:[`dumbbell-plot`,`sorted-dot-plot`,`diverging-change-bar`,`ranked-table`],takeaway:`The same four records name Alder, Birch, or Cedar as the winner depending on whether you reward final rate, improvement, or additional completions, so the data alone cannot settle the award.`,brief:`Build an interactive opening view of the four branches from data/branches-quarterly.csv with three buttons for highest final rate, largest percentage-point improvement, and most additional completions. Derive every rate from raw counts, keep the underlying counts one click away, highlight Dune's reversal between counts and rates, and compute the combined after rate as 1,102 / 1,440 = 76.5%.`,sourceNote:`Synthetic branch performance fixture invented for teaching (data/branches-quarterly.csv). Each period covers one quarter with separate cohorts.`,synthetic:!0,altText:`A sorted dot plot of final completion rates on a 0–100% scale shows Alder leading at 95%, Birch at 80%, and Cedar and Dune tied at 75%, while switching criteria names Birch for largest improvement at +30 pts or Cedar for most additional completions at +200.`,file:`0-1-award.md`,lead:``,sections:{"The question":`<p>Four branches—Alder, Birch, Cedar, and Dune—processed eligible cases over two quarters. Each period covers one quarter, each eligible case can be completed once in that quarter, and the two quarters contain separate cohorts of cases.</p>
<p>Suppose you have this single table of counts and you need to name one branch for recognition. You can switch the view between three reasonable standards: highest final completion rate, largest percentage-point improvement, and most additional completions. Each button rearranges the exact same four records and points to a different winner.</p>
`,"Highest final rate":`<p>Alder leads on final standing at 95%, completing 95 of 100 eligible cases in the later quarter (up from 90 of 100, or 90%, in the earlier quarter). Birch finishes second at 80% (32 of 40), while Cedar (900 of 1,200) and Dune (75 of 100) tie at 75%.</p>
<p>A manager might pick highest final rate when the goal is to reward the team delivering the most reliable service right now to every eligible person who comes through the door. This standard rewards high current execution regardless of branch size. At the same time, it ignores where each branch started and gives no extra weight to the much larger caseload Cedar handled.</p>
`,"Largest improvement":`<p>Birch leads on improvement at +30 pts, climbing from 50% (20 of 40) to 80% (32 of 40). Alder (from 90% to 95%) and Cedar (from 70% to 75%) tie for second at +5 pts, while Dune is the only branch to slip, finishing at −5 pts (from 80% to 75%).</p>
<p>A manager might pick largest improvement to recognize turnaround work and process fixes that lift a struggling operation. This standard rewards rapid gains, especially for teams that started with room to climb. It ignores the fact that Alder started near the ceiling at 90% and had little room left to gain, and it can swing sharply on small denominators like Birch&#39;s 40 eligible cases.</p>
`,"Most additional completions":`<p>Cedar leads on additional completions at +200, rising from 700 completed cases to 900 as its eligible caseload grew from 1,000 to 1,200. Birch added +12 completions (from 20 to 32), Dune added +11 (from 64 to 75), and Alder added +5 (from 90 to 95).</p>
<p>A manager might pick most additional completions when total output and capacity matter most to the organization. This standard rewards scale and the ability to absorb a large jump in demand. It ignores completion efficiency, because a branch can finish more cases simply because more eligible cases arrived, even while completing a smaller share of them.</p>
`,"Why the data cannot decide":`<p>All three calculations are mathematically sound, yet the same four records produce three different winners: Alder at 95%, Birch at +30 pts, and Cedar at +200 completions. Choosing which criterion counts is a values decision about what the recognition is meant to encourage, and a manager should settle that question before looking at which branch comes out on top.</p>
<p>Dune shows why counts and rates must stay side by side. Dune added +11 completions (from 64 to 75), yet its completion rate moved by −5 pts (from 80% to 75%) because its eligible cases rose from 80 to 100. The same branch moved up in raw volume and down in rate, so a manager who looks at only one unit misses half of what happened.</p>
<p>The overall company rate carries a similar trap. Across all four branches in the later quarter, total completions are 1,102 out of 1,440 eligible cases, giving a pooled after rate of 76.5% (up from 874 out of 1,220, or 71.6%, in the earlier quarter). If you simply average the four branch percentages—95%, 80%, 75%, and 75%—you get 81.25%, which overstates overall performance because it gives Birch&#39;s 40 cases the same weight as Cedar&#39;s 1,200 cases.</p>
`}},{slug:`who-leads`,kind:`chapter-intro`,chapter:1,order:0,title:`Who leads?`,question:`Who leads?`,aliases:[`Which branch is ahead right now?`,`How do the branches rank on the latest quarter?`,`Who is top and who is bottom?`],trap:`A cropped bar baseline inflates differences.`,nearestAlternatives:[],file:`1-0-intro.md`,lead:``,sections:{"The question":`<p>You have one number per branch, from the latest quarter, and someone has to say who is ahead. The question looks easy, because the answer is whichever number is largest. The work is in showing the order and the size of the gaps so that a reader sees the same lead you see.</p>
<p>Three graphics answer it: a table for exact lookup, a dot plot for position, and a bar chart for length.</p>
`,"In this chapter":`<p>The ranked table keeps every count beside its rate, so a reader can check any figure. The sorted dot plot puts one dot per branch on a full 0–100% scale and shows the gaps. The horizontal bar chart shows the lead as a length, and it is the one that can lie most easily: start the axis at 70% and Alder&#39;s bar is five times as long as Cedar&#39;s, when 95% is about a quarter more than 75%.</p>
<p>Each entry has its own failure case. The bar chart&#39;s is the cropped baseline, which is the trap for the whole chapter. The dot plot&#39;s is a line drawn through the dots, which turns a ranking into a trend. The chapter closes with real data: eight English hospital trusts ranked on how often they saw patients within four hours.</p>
`}},{slug:`ranked-table`,kind:`alternative`,chapter:1,order:1,title:`Ranked table`,question:`What are the exact counts, rates, and changes for every branch?`,aliases:[`Show me the full numbers behind the charts`,`Lookup table of branch counts and percentages`,`Underlying data table with rates and totals`],shape:`aligned columns of counts, rates, and signed changes`,technicalName:`ranked summary table`,chart:`table`,dataset:`branches-quarterly`,requiredFields:[`branch`,`eligibleBefore`,`completedBefore`,`eligibleAfter`,`completedAfter`],transformation:`Keep all four raw count fields for each branch, derive earlier and later completion rates as completed divided by eligible, compute signed percentage-point and completion changes, and add a pooled total row whose rates divide summed completions by summed eligible cases.`,flawedExample:`A table of percentages alone hides that Cedar's 75% rests on 1,200 cases while Birch's 80% rests on 40, and invites averaging branch rates.`,correction:`Display eligible cases, completed cases, and derived rates for both periods alongside both signed changes and a count-weighted pooled total row.`,nearestAlternatives:[`dumbbell-plot`,`sorted-dot-plot`,`diverging-change-bar`],takeaway:`When exact lookup matters, keep raw eligible and completed counts right next to every percentage so scale and pooled totals stay transparent.`,brief:`Build a sortable summary table from data/branches-quarterly.csv with columns for branch, eligible before, completed before, rate before, eligible after, completed after, rate after, percentage-point change, and completion change. Right-align all numbers in tabular numerals, mark undefined rates with an em dash and reason, and include a pooled total row computed from summed counts.`,sourceNote:`Synthetic branch performance fixture invented for teaching (data/branches-quarterly.csv). Each period covers one quarter with separate cohorts.`,synthetic:!0,altText:`A sortable summary table lists eligible cases, completed cases, rates for both quarters, and both signed changes for Alder, Birch, Cedar, and Dune, plus a pooled total row showing 1,102 of 1,440 cases completed after, or 76.5%.`,file:`1-1-ranked-table.md`,lead:``,sections:{Finding:`<p>Placing every raw count beside its percentage exposes the scale behind the four branches. Cedar completed 900 of 1,200 eligible cases in the later quarter (75%, up +5 pts and +200 completions from 700 of 1,000, or 70%), handling 1,200 of the 1,440 eligible cases across the whole organization.</p>
<p>Birch finished at 80% on 32 of 40 cases (+30 pts and +12 completions from 20 of 40, or 50%), Alder finished at 95% on 95 of 100 cases (+5 pts and +5 completions from 90 of 100, or 90%), and Dune finished at 75% on 75 of 100 cases (−5 pts in rate while adding +11 completions from 64 of 80, or 80%). Summing the counts in the total row gives a pooled after rate of 1,102 / 1,440 = 76.5%, up from 874 / 1,220 = 71.6% in the earlier quarter.</p>
`,"How to read it":`<p>The table lists one branch per row (sorted alphabetically by default and re-sortable by any column, breaking ties alphabetically by branch) with columns grouped into the earlier quarter, the later quarter, and the two signed changes. All numbers align on the right in tabular numerals so magnitudes are easy to compare down a column.</p>
<p>Before comparing any two percentages, glance left at their eligible columns so you know whether a rate rests on 40 cases or 1,200. Read the pooled total row at the bottom to verify the combined rate directly from summed completions and summed eligible cases. If a cell is missing or an eligible count is zero, the rate column displays <code>—</code> with the reason noted rather than a misleading zero.</p>
`,"Try to fool yourself":`<p>Strip the table down to three percentage columns alone: before rate, after rate, and percentage-point change, with all counts removed. On that stripped table, Birch at 80% looks cleanly stronger than Cedar at 75%, hiding the fact that Cedar&#39;s 75% rests on 1,200 eligible cases while Birch&#39;s 80% rests on only 40.</p>
<p>Removing the counts also reduces Dune&#39;s row to a bare −5 pts figure without revealing that Dune completed 11 more cases than before. Worse, a percentage-only table tempts readers to average the four after rates (95%, 80%, 75%, and 75%) into 81.25%, overstating the true pooled after rate of 76.5%.</p>
`,Correction:`<p>Always keep the original eligible and completed counts in the table alongside the derived rates for both periods and both signed change columns (<code>pts</code> and <code>completions</code>). Group the earlier and later columns under clear period headers so a reader can trace every rate straight back to its numerator and denominator.</p>
<p>Compute the summary row by summing eligible cases and completed cases across valid branches first, then dividing those totals (<code>874 / 1,220 = 71.6%</code> before and <code>1,102 / 1,440 = 76.5%</code> after). Never average the branch percentage column.</p>
`,"Use instead":`<p>Use a dumbbell plot (<code>dumbbell-plot</code>) when you want a manager to grasp both improvement and final standing at a glance without reading across nine columns. Use a sorted dot plot (<code>sorted-dot-plot</code>) when final standing alone is the focus. Use a diverging change bar (<code>diverging-change-bar</code>) when comparing the size and direction of signed changes is the main task.</p>
`,Reproduce:`<p>Read <code>data/branches-quarterly.csv</code> and keep every raw count as an integer. For each branch, compute unrounded <code>rate_before</code>, <code>rate_after</code>, <code>change_pts</code>, and <code>change_completed</code>, marking any missing period or zero denominator as undefined (<code>—</code>) instead of imputing zero.</p>
<p>Format rates with zero decimals when they are exact integers and one decimal otherwise, format percentage-point changes with a leading <code>+</code> or Unicode minus <code>−</code> followed by <code> pts</code>, and format completion changes as signed integers with thousands separators. Compute the pooled total row from summed counts across branches with valid periods, and render the table in HTML with <code>font-variant-numeric: tabular-nums</code>, in Python via <code>csv.DictReader</code>, or in Excel using <code>SUM</code> formulas for the pooled row rather than <code>AVERAGE</code>.</p>
`}},{slug:`sorted-dot-plot`,kind:`alternative`,chapter:1,order:2,title:`Sorted dot plot`,question:`Which branch finished with the highest completion rate?`,aliases:[`Who leads in the latest quarter?`,`How do final branch rates rank?`,`Cleveland dot plot of final standing`],shape:`single dots sorted along a shared horizontal scale`,technicalName:`sorted dot plot`,chart:`dot-plot`,dataset:`branches-quarterly`,requiredFields:[`branch`,`eligibleAfter`,`completedAfter`],transformation:`Compute the later quarter's completion rate as completed after divided by eligible after (treating empty cells or zero denominators as undefined), then sort branches descending by unrounded rate with ties broken alphabetically.`,flawedExample:`Drawing a line through the sorted dots, from the top branch down to the bottom one, makes a ranking read like a trend: it falls steeply from Alder to Birch, then flattens between Cedar and Dune.`,correction:`Leave the dots unjoined. Each dot is a separate branch, so the order is a sort, not a sequence; a line belongs only between two periods of the same branch.`,nearestAlternatives:[`dumbbell-plot`,`diverging-change-bar`,`ranked-table`,`horizontal-bar`],takeaway:`A sorted dot plot answers final standing on a full 0–100% scale, as long as the dots stay unjoined, because the order of the rows is a sort and not a sequence.`,brief:`Draw a horizontal sorted dot plot of the later quarter's completion rate (completed_after / eligible_after) by branch on a 0–100% scale. Sort descending by unrounded final rate and break ties alphabetically. Label each dot with its rounded percentage and include the original counts in a companion table. Treat zero denominators as undefined.`,sourceNote:`Synthetic branch performance fixture invented for teaching (data/branches-quarterly.csv). Each period covers one quarter with separate cohorts.`,synthetic:!0,altText:`A sorted dot plot of later-quarter completion rates on a 0–100% scale shows Alder first at 95%, Birch second at 80%, and Cedar and Dune tied at 75%.`,file:`1-2-sorted-dot-plot.md`,lead:``,sections:{Finding:`<p>On final standing alone, Alder finishes clearly ahead at 95% (95 completed of 100 eligible cases). Birch stands second at 80% (32 of 40), fifteen percentage points behind Alder.</p>
<p>Cedar (900 of 1,200) and Dune (75 of 100) tie at 75% and appear in alphabetical order. Across all four branches combined, the pooled later-quarter rate is 76.5% (1,102 of 1,440), which sits just above Cedar and Dune because Cedar carries most of the eligible cases.</p>
`,"How to read it":`<p>Each branch sits on its own horizontal row, ordered from the highest final rate at the top to the lowest at the bottom, with ties broken alphabetically (Alder, Birch, Cedar, Dune). A single filled dot marks each branch&#39;s later-quarter completion rate on a common 0–100% horizontal scale, paired with its direct percentage label.</p>
<p>Because only position along the horizontal axis encodes the value, you can judge both the gap between branches and each branch&#39;s distance from 100% without heavy bars crowding the page. Any branch with a missing later period or a zero denominator has an undefined rate (<code>—</code>) and sorts to the bottom rather than appearing at 0%.</p>
`,"Try to fool yourself":`<p>Draw a line through the dots, from Alder at the top to Dune at the bottom. The dots have not moved and the labels are right, but the picture now looks like a series. It falls 15 points from Alder to Birch, 5 points from Birch to Cedar, and then runs flat from Cedar to Dune.</p>
<p>The branches are not points in time and nothing connects Alder to Birch. The line suggests a trend, an order of events or a decline in steps, and it invites the reader to talk about &quot;the slope&quot;. The flat stretch at the bottom is also only the tie between Cedar and Dune at 75%, split alphabetically.</p>
`,Correction:`<p>Remove the line and keep one separate dot per branch on the full 0–100% scale. The reader then compares positions branch by branch, sees the 15-point gap after Alder as a gap and not as a slope, and sees that Cedar and Dune sit at the same place.</p>
<p>A joining line is right only when the same branch appears twice, as in the dumbbell plot, where it connects the earlier and later quarter. Keep the eligible and completed counts available alongside the chart, so a reader who sees Birch at 80% can check that it rests on 40 cases while Cedar&#39;s 75% rests on 1,200.</p>
`,"Use instead":`<p>Use a dumbbell plot (<code>dumbbell-plot</code>) when you need to show both where branches started and where they finished. Use a diverging change bar (<code>diverging-change-bar</code>) when the question is who moved most rather than who stands highest now. Use a ranked table (<code>ranked-table</code>) when exact lookup of counts, denominators, and both periods matters more than visual scanning.</p>
`,Reproduce:`<p>Read <code>data/branches-quarterly.csv</code> and compute <code>rate_after = completed_after / eligible_after</code> for every branch with a positive denominator and a present completion count. Sort rows descending by the unrounded <code>rate_after</code> value, breaking ties alphabetically by <code>branch</code>, and place rows with undefined rates last.</p>
<p>Map <code>rate_after</code> onto a linear horizontal scale fixed from 0% to 100% and draw one filled circle per branch with a direct label formatted to zero decimals for exact integers and one decimal otherwise. You can produce this view with a D3 linear scale and SVG <code>&lt;circle&gt;</code> elements, a short Python script using <code>csv.DictReader</code> to write SVG, or an Excel scatter chart whose horizontal axis bounds are locked at 0 and 1.</p>
`}},{slug:`horizontal-bar`,kind:`model-entry`,chapter:1,order:3,title:`Horizontal bar chart`,question:`Which branch leads, and by how much?`,aliases:[`Bar chart of final completion rates`,`Who is ahead and how big is the gap?`,`Ranked bars from zero`,`Bar chart of the latest quarter`],shape:`horizontal bars of different lengths, all starting from the same vertical line`,technicalName:`horizontal bar chart`,chart:`horizontal-bar`,dataset:`branches-quarterly`,requiredFields:[`branch`,`eligibleAfter`,`completedAfter`],transformation:`Compute the later quarter's completion rate as completed after divided by eligible after (an empty cell or a zero denominator is undefined and the branch gets no bar), sort branches descending by the unrounded rate with ties broken alphabetically, and draw each rate as a bar from 0% on a fixed 0–100% axis.`,flawedExample:`The same four bars drawn on an axis that starts at 70% make Alder's bar five times as long as Cedar's, although 95% is only about a quarter more than 75%.`,correction:`Start every bar at 0% on a fixed 0–100% axis, label each bar with its rate, and keep the counts in a table beside the chart.`,nearestAlternatives:[`sorted-dot-plot`,`ranked-table`,`dumbbell-plot`],takeaway:`A bar's length is the number, so a bar chart is honest only when the bars start at zero.`,brief:`Draw a horizontal bar chart of the later quarter's completion rate (completed_after / eligible_after) by branch from data/branches-quarterly.csv. Start every bar at 0% on a fixed 0–100% axis, sort descending by unrounded rate with ties broken alphabetically, and label each bar with its rate at the bar end. Use one color, thin bars and no legend. Treat an empty cell or a zero denominator as undefined: draw no bar and print a dash. Add a table of completed, eligible and rate with a pooled row computed from summed counts.`,sourceNote:`Synthetic branch performance fixture invented for teaching (data/branches-quarterly.csv). Each period covers one quarter with separate cohorts.`,synthetic:!0,altText:`A horizontal bar chart of later-quarter completion rate on a 0–100% scale, every bar starting at 0%, lists Alder 95%, Birch 80%, Cedar 75% and Dune 75%.`,file:`1-3-horizontal-bar.md`,lead:``,sections:{Finding:`<p>Alder leads at 95% (95 of 100 eligible cases). Birch is second at 80% (32 of 40). Cedar (900 of 1,200) and Dune (75 of 100) tie at 75% and are listed alphabetically.</p>
<p>Measured from zero, Alder&#39;s bar is about 1.27 times as long as Cedar&#39;s, which matches the 20-point gap between 95% and 75%. Across all four branches the pooled later rate is 76.5% (1,102 of 1,440), which comes from adding the counts and not from averaging the four percentages.</p>
`,"How to read it":`<p>Each branch has one horizontal bar. The bar starts at the vertical line at 0% and ends at the branch&#39;s later-quarter completion rate, and the rate is printed at the bar&#39;s end. The axis always runs from 0% to 100%, so a full-length bar would mean every eligible case was completed.</p>
<p>Rows run from the highest rate at the top to the lowest at the bottom, and ties keep alphabetical order. Compare lengths by eye: a bar twice as long is twice the rate. A branch with a missing period or no eligible cases gets no bar and a dash, never a bar of length zero.</p>
`,"Try to fool yourself":`<p>Redraw the same four bars on an axis that starts at 70%. The bars are still ordered correctly and still carry the right labels, so nothing looks wrong. But Alder&#39;s bar now extends 25 points past the axis edge while Cedar&#39;s and Dune&#39;s extend only 5, and Birch&#39;s extends 10. Alder&#39;s bar is five times as long as Cedar&#39;s.</p>
<p>The true gap is 20 points, and the true ratio is about 1.27. Readers judge a bar by its visible length, so the cropped version turns a modest lead into a dominant one.</p>
`,Correction:`<p>Start every bar at 0% and fix the axis at 0–100%. Alder&#39;s bar is then slightly longer than Cedar&#39;s and Dune&#39;s, Birch&#39;s sits between them, and the chart says what the numbers say.</p>
<p>If the 20-point gap is the interesting part and bars from zero make it hard to see, switch to a dot plot instead of cropping the bars: dots encode position, not length, so they can sit on a full scale without implying a ratio. Keep the counts visible, because 80% for Birch rests on 40 cases and 75% for Cedar on 1,200.</p>
`,"Use instead":`<p>Use a sorted dot plot (<code>sorted-dot-plot</code>) when the gaps between branches matter more than the totals. Use a ranked table (<code>ranked-table</code>) when readers need exact counts and rates. Use a dumbbell plot (<code>dumbbell-plot</code>) when the question is how each branch moved between the two quarters.</p>
`,Reproduce:`<p>Read <code>data/branches-quarterly.csv</code> and compute <code>rate_after = completed_after / eligible_after</code> for every branch with a positive denominator and a present completed count. Sort descending by the unrounded rate, break ties alphabetically by branch, and put undefined rates last with no bar.</p>
<p>In D3, use <code>d3.scaleLinear().domain([0, 1])</code>, draw one <code>&lt;rect&gt;</code> per branch with <code>x</code> at the scale&#39;s zero and <code>width</code> equal to the scaled rate, and add a text label at the bar end. In Python, write the same rectangles as SVG from <code>csv.DictReader</code>. In Excel, insert a clustered bar chart of the rate column, set the horizontal axis minimum to 0 and maximum to 1, and sort the table before charting.</p>
`}},{slug:`who-changed`,kind:`chapter-intro`,chapter:2,order:0,title:`Who changed?`,question:`Who changed?`,aliases:[`Which branches improved and which got worse?`,`How did each branch move between two quarters?`,`Who gained ground?`],trap:`Rank movement hides magnitude.`,nearestAlternatives:[],file:`2-0-intro.md`,lead:``,sections:{"The question":`<p>You have two numbers per branch, an earlier and a later one, and you want to know who moved. A branch can climb the ranking without gaining much, and a branch can gain a lot without changing its place. The chart has to show how far each branch moved, which way, and where it started.</p>
`,"In this chapter":`<p>The dumbbell plot shows both quarters and the gap between them on one scale. The slopegraph draws one line per branch from the earlier quarter to the later one, so rises, falls and crossings are visible at once. The diverging change bar drops the starting levels and shows only the signed change.</p>
<p>The chapter&#39;s trap is rank movement. A list that says Birch went from 4th to 2nd and Dune from 2nd to 4th makes the two moves look like mirror images, though Birch gained 30 points and Dune lost 5. The slopegraph entry shows that failure and its fix. The diverging bar entry has its own: a relative change such as +60% hides the starting point that makes it mean anything.</p>
`}},{slug:`dumbbell-plot`,kind:`model-entry`,chapter:2,order:1,title:`Dumbbell plot`,question:`Which branches improved most, and where did they finish?`,aliases:[`How did each branch change from before to after?`,`Who moved and who ended up ahead?`,`Connected dot plot of before and after rates`,`Gap chart for two periods`],shape:`pairs of dots joined by a horizontal line`,technicalName:`dumbbell plot`,chart:`dumbbell`,dataset:`branches-quarterly`,requiredFields:[`branch`,`eligibleBefore`,`completedBefore`,`eligibleAfter`,`completedAfter`],transformation:`Derive earlier and later rates as completed divided by eligible (treating empty cells or zero denominators as undefined), compute percentage-point change as after rate minus before rate times 100, and sort branches descending by percentage-point change with ties broken alphabetically.`,flawedExample:`Hiding the hollow and filled endpoint symbols makes Dune's segment read left-to-right like a gain, and switching from rates to counts flips Dune's direction without explaining why.`,correction:`Mark the earlier rate with a hollow circle and the later rate with a solid circle, label the periods and signed changes directly, keep a 0–100% scale, and pair the chart with the original counts.`,nearestAlternatives:[`sorted-dot-plot`,`diverging-change-bar`,`ranked-table`,`slopegraph`],takeaway:`A dumbbell plot shows both the size of each move and the final standing on one shared scale, provided distinct endpoint symbols make direction unmistakable.`,brief:`Draw a horizontal dumbbell plot of completed / eligible by branch for each quarter. Show the earlier rate with a hollow circle and the later rate with a solid circle. Sort descending by after minus before in percentage points. Include a text summary of reversals and a table of the original counts. Treat zero denominators as undefined.`,sourceNote:`Synthetic branch performance fixture invented for teaching (data/branches-quarterly.csv). Each period covers one quarter with separate cohorts.`,synthetic:!0,altText:`A horizontal dumbbell plot on a 0–100% scale sorted by percentage-point change shows Birch at +30 pts (50% to 80%), Alder at +5 pts (90% to 95%), Cedar at +5 pts (70% to 75%), and Dune at −5 pts (80% to 75%).`,file:`2-1-dumbbell.md`,lead:``,sections:{Finding:`<p>Birch posted the largest improvement at +30 pts, moving from 50% (20 of 40) to 80% (32 of 40). Alder and Cedar tied for second place in rate improvement at +5 pts each, sorted alphabetically with Alder moving from 90% to 95% (90 of 100 to 95 of 100) and Cedar moving from 70% to 75% (700 of 1,000 to 900 of 1,200).</p>
<p>Dune is the only branch whose completion rate declined, moving by −5 pts from 80% (64 of 80) to 75% (75 of 100). Reading the horizontal positions alongside the line lengths shows that Alder finished well ahead of the group at 95%, even though Birch made the longest leap. Across all four branches combined, the pooled completion rate rose from 71.6% (874 of 1,220) to 76.5% (1,102 of 1,440).</p>
`,"How to read it":`<p>Each branch gets one horizontal row on a common 0–100% scale. An open, hollow circle marks the earlier quarter&#39;s rate, a filled circle marks the later quarter&#39;s rate, and a fine joining line connects the two points.</p>
<p>The signed percentage-point change appears directly at the right end of each row (<code>+30 pts</code>, <code>+5 pts</code>, <code>+5 pts</code>, <code>−5 pts</code>). Rows are sorted descending by percentage-point change, with ties broken alphabetically, which places the branches in the order Birch, Alder, Cedar, Dune.</p>
<p>Read both the length of the connecting line and its position along the 0–100% axis. A short connector can signal stable excellence, as with Alder moving from 90% to 95%, or persistent mediocrity if a branch sat near the middle of the scale and barely budged. If a branch has a missing period or a zero denominator, its rate is undefined (<code>—</code>) rather than zero, and it sorts to the bottom of the list.</p>
`,"Try to fool yourself":`<p>Hide the endpoint symbols so only plain horizontal line segments remain between each pair of values. Because readers naturally scan from left to right, Dune&#39;s segment between 75% and 80% now reads like a five-point improvement rather than a five-point drop.</p>
<p>Next, toggle the chart&#39;s unit from rates to completion counts and watch Dune reverse direction. In completions, Dune moves up from 64 to 75 (+11), whereas in rates it moves down from 80% to 75% (−5 pts) because eligible cases rose from 80 to 100. Without visible symbols and denominators, the same branch tells opposite stories.</p>
`,Correction:`<p>Restore the hollow circle for the earlier quarter and the solid circle for the later quarter, and label both periods directly on the chart so direction never relies on reading left to right. Keep the signed change label aligned at the right so a reader can confirm the sign at a glance even in grayscale.</p>
<p>Fix the horizontal rate scale at 0–100% and keep a table of the original eligible and completed counts directly below or beside the chart. That pairing lets any reader verify Dune&#39;s reversal immediately and see how much caseload stands behind each dot.</p>
`,"Use instead":`<p>Use a sorted dot plot (<code>sorted-dot-plot</code>) when final standing alone is the question and the earlier period would add unnecessary clutter. Use a diverging change bar (<code>diverging-change-bar</code>) when you only want to compare signed changes in percentage points or completions.</p>
<p>Use a ranked table (<code>ranked-table</code>) when readers need exact lookup of every numerator, denominator, and rate. Use a slopegraph (<code>slopegraph</code>) when rank crossovers between two periods are the main focus across a small set of groups. Whenever branch capacity or staffing load is part of the decision, pair the rate dumbbell with eligible volumes.</p>
`,Reproduce:`<p>Start from <code>data/branches-quarterly.csv</code>. For each branch, derive the earlier and later rates as <code>completed / eligible</code> without rounding before sorting, treat missing cells or zero denominators as undefined, compute <code>change_pts = (rate_after − rate_before) × 100</code>, and sort descending by <code>change_pts</code> with alphabetical tie-breaking by branch name.</p>
<h3>D3</h3>
<p>Open <code>examples/dumbbell-d3.html</code> for a self-contained browser version built with D3. It parses <code>data/branches-quarterly.csv</code>, derives rates from raw counts, sorts rows by percentage-point change with alphabetical tie-breaking, and renders the SVG dumbbell plot on a 0–100% linear scale with hollow earlier dots, filled later dots, and right-aligned change labels.</p>
<h3>Python</h3>
<p>Run <code>examples/dumbbell.py</code>, which uses only the Python standard library and writes a standalone SVG file from the frozen CSV:</p>
<pre><code class="language-bash">python3 examples/dumbbell.py data/branches-quarterly.csv out.svg
</code></pre>
<h3>Excel</h3>
<p>Follow <code>examples/excel-steps.md</code> to build the same chart natively in Excel. The walkthrough adds formula columns for before rate, after rate, and percentage-point change, sorts the table descending by change with branch name ascending for ties, and formats a horizontal scatter-based dumbbell plot on a fixed 0–100% axis.</p>
`}},{slug:`slopegraph`,kind:`alternative`,chapter:2,order:2,title:`Slopegraph`,question:`How did each branch move between the two quarters, and did any branch change places?`,aliases:[`Before and after lines for each branch`,`Who moved up or down between quarters?`,`Which lines cross?`,`Two-period line chart`],shape:`one line per branch joining a left axis to a right axis`,technicalName:`slopegraph`,chart:`slopegraph`,dataset:`branches-quarterly`,requiredFields:[`branch`,`eligibleBefore`,`completedBefore`,`eligibleAfter`,`completedAfter`],transformation:`Compute the earlier and later completion rates as completed divided by eligible (an empty cell or a zero denominator is undefined and the branch gets no line), place the earlier rate on a left axis and the later rate on a right axis of the same 0–100% scale, and join each branch's two points with a straight line.`,flawedExample:`A bump chart of ranks only shows Birch rising from 4th to 2nd and Dune falling from 2nd to 4th as mirror images, hides that Birch gained six times what Alder did, shows Alder and Cedar's equal gains as flat lines, and splits the Cedar–Dune tie at 75%.`,correction:`Draw the rates on one 0–100% scale instead of the ranks, so line steepness shows the size of each change and tied rates meet at one point.`,nearestAlternatives:[`dumbbell-plot`,`diverging-change-bar`,`ranked-table`],takeaway:`A slopegraph shows direction, size and crossings together, provided the axes carry the values and not just the ranks.`,brief:`Draw a slopegraph from data/branches-quarterly.csv with one line per branch. Put the earlier completion rate (completed_before / eligible_before) on the left axis and the later rate on the right axis, both on the same 0–100% scale. Label both ends directly with the branch name and rate, move labels apart where they collide, and color lines by direction (green up, orange-red down, gray flat) without a legend. Treat an empty cell or a zero denominator as undefined: draw no line and say so under the chart. Add a table of counts, rates, change in points and rank.`,sourceNote:`Synthetic branch performance fixture invented for teaching (data/branches-quarterly.csv). Each period covers one quarter with separate cohorts.`,synthetic:!0,altText:`A slopegraph of completion rate on a common 0–100% scale shows Birch rising from 50% to 80% (+30 pts), Alder from 90% to 95% (+5 pts), Cedar from 70% to 75% (+5 pts), and Dune falling from 80% to 75% (−5 pts), with Cedar and Dune ending at the same 75%.`,file:`2-2-slopegraph.md`,lead:``,sections:{Finding:`<p>Birch moved the most, from 50% to 80% (+30 pts), and climbed from 4th to 2nd. Alder (90% to 95%) and Cedar (70% to 75%) each gained 5 pts, so Birch&#39;s gain is six times theirs. Dune is the only line that falls, from 80% to 75% (−5 pts), and it drops from 2nd to 4th.</p>
<p>Cedar and Dune finish at the same 75%. Their lines meet at one point on the right axis, and a ranking would only separate them by putting Cedar first alphabetically.</p>
`,"How to read it":`<p>Each branch is one line. The left end is the earlier quarter, the right end is the later quarter, and both ends sit on the same 0–100% scale, so the vertical position of a point is the rate itself. A line that rises to the right is a gain, a line that falls is a loss, and a steeper line is a bigger change.</p>
<p>Both ends carry the branch name and rate. Where two labels would overlap, they are moved apart but stay beside their own point. Lines that cross show branches that swapped places, and lines that end at one point show a tie.</p>
<p>A branch with a missing period or no eligible cases has no line, and a note under the chart says so. It is never drawn as a line to zero.</p>
`,"Try to fool yourself":`<p>Replace the rates with ranks and draw a bump chart. Birch goes from 4th to 2nd, Dune from 2nd to 4th, and Alder (1st) and Cedar (3rd) stay where they are. Birch and Dune now look like equal and opposite moves.</p>
<p>They are not. Birch gained 30 points and Dune lost 5, so Birch&#39;s gain is six times Alder&#39;s 5. The flat lines for Alder and Cedar also hide that each of them gained 5 points, and that the two gains are equal. Dune&#39;s drop to 4th comes only from the tie with Cedar at 75% being split alphabetically.</p>
`,Correction:`<p>Draw the rates themselves on one 0–100% scale. Birch&#39;s line is now six times as steep as Alder&#39;s and Cedar&#39;s, which are parallel. Dune&#39;s line falls only a little and ends on top of Cedar&#39;s endpoint, so the tie is visible.</p>
<p>Keep the table of counts nearby. A line from 50% to 80% for Birch rests on 40 cases in each quarter, and the chart cannot show that.</p>
`,"Use instead":`<p>Use a dumbbell plot (<code>dumbbell-plot</code>) when you have more than a handful of branches, because it keeps one row per branch and stays readable. Use a diverging change bar (<code>diverging-change-bar</code>) when only the size and sign of the change matter. Use a ranked table (<code>ranked-table</code>) when readers need exact counts.</p>
`,Reproduce:`<p>Read <code>data/branches-quarterly.csv</code> and compute <code>rate_before</code> and <code>rate_after</code> as completed over eligible for each branch with a positive denominator and a present completed count. Map both through one linear scale from 0 to 1, and draw a line from the left axis at <code>rate_before</code> to the right axis at <code>rate_after</code>.</p>
<p>In D3, use <code>d3.scaleLinear().domain([0, 1])</code> for the vertical position, append one <code>&lt;line&gt;</code> and two <code>&lt;circle&gt;</code> elements per branch, and spread the text labels so neighbours stay at least 14 pixels apart. In Python, write the same lines as SVG from <code>csv.DictReader</code>. In Excel, make a line chart with two categories (earlier, later) and one series per branch, fix the vertical axis at 0 to 100%, and add data labels at both ends.</p>
`}},{slug:`diverging-change-bar`,kind:`alternative`,chapter:2,order:3,title:`Diverging change bar`,question:`Which branches moved the most, and in which direction?`,aliases:[`Who gained and who lost ground?`,`Signed change in completion rate or completions`,`Positive and negative bar chart of change`],shape:`horizontal bars extending left and right from a zero line`,technicalName:`diverging bar chart`,chart:`diverging-bar`,dataset:`branches-quarterly`,requiredFields:[`branch`,`eligibleBefore`,`completedBefore`,`eligibleAfter`,`completedAfter`],transformation:`Compute signed change either in percentage points as (rate_after − rate_before) × 100 or in completions as completed_after − completed_before, then sort descending by the selected change metric with ties broken alphabetically.`,flawedExample:`Labelling the same bars with relative change instead of points turns Birch into +60% and Dune into −6.25%, hides the starting rates, and ranks Cedar (+7.14%) above Alder (+5.56%) although both gained five points.`,correction:`Plot signed bars in percentage points from a shared zero line, label each bar with its signed points and print the earlier and later rate under it; show relative change only if the base is stated.`,nearestAlternatives:[`dumbbell-plot`,`sorted-dot-plot`,`ranked-table`,`slopegraph`],takeaway:`A diverging bar isolates the size and direction of change around a clear zero line, but it hides starting levels and must be paired with eligible volumes when comparing raw completions.`,brief:`Draw a horizontal diverging bar chart anchored at zero showing signed branch change from data/branches-quarterly.csv, supporting both percentage-point change and additional completions. Sort descending by the active change metric with alphabetical tie-breaking, label every bar with its signed value, and display eligible volumes alongside the completions view.`,sourceNote:`Synthetic branch performance fixture invented for teaching (data/branches-quarterly.csv). Each period covers one quarter with separate cohorts.`,synthetic:!0,altText:`A diverging bar chart of percentage-point change anchored at zero shows Birch right of zero at +30 pts, Alder and Cedar tied right of zero at +5 pts, and Dune left of zero at −5 pts, whereas switching to additional completions puts Cedar far ahead at +200.`,file:`2-3-diverging-change-bar.md`,lead:``,sections:{Finding:`<p>When change is measured in percentage points, Birch extends far to the right at +30 pts (50% to 80%), six times the +5 pts gain shared by Alder (90% to 95%) and Cedar (70% to 75%). Dune is the only branch extending to the left of zero at −5 pts (80% to 75%).</p>
<p>When the unit switches to additional completions, Cedar&#39;s +200 (700 to 900) dwarfs every other branch on the chart. Birch added +12 completions (20 to 32), Dune added +11 (64 to 75), and Alder added +5 (90 to 95). Notice that Dune crosses from the negative side in percentage points (−5 pts) to the positive side in completions (+11) because its eligible cases grew from 80 to 100.</p>
`,"How to read it":`<p>A vertical zero line divides gains on the right from declines on the left, so direction is immediately visible by position even in grayscale. Bar length from the zero line encodes the exact magnitude of the move, and each bar carries its signed label (<code>+30 pts</code>, <code>+5 pts</code>, <code>−5 pts</code> in rate mode, or <code>+200</code>, <code>+12</code>, <code>+11</code>, <code>+5</code> in completion mode).</p>
<p>Rows sort descending by the active change metric with ties broken alphabetically, giving Birch, Alder, Cedar, Dune for percentage points and Cedar, Birch, Dune, Alder for completions. Because this chart drops starting and ending levels to focus purely on movement, read it for change alone, and pair the completions version with eligible volumes whenever branch capacity is the question.</p>
`,"Try to fool yourself":`<p>Keep the diverging bars but measure change relative to each branch&#39;s own earlier rate. Birch goes from 50% to 80%, which is +60% of its starting point. Dune goes from 80% to 75%, which is −6.25%. Cedar and Alder both gain five points, but Cedar started lower, so its relative gain is +7.14% and Alder&#39;s is +5.56%.</p>
<p>The chart looks like the honest one, with a zero line and signed labels, but three things have changed. A reader who sees &quot;+60%&quot; naturally hears &quot;60 points&quot; and may wonder how a branch reaches 110%. Birch now looks about 8.4 times better than Cedar, where in points it is six times better than either. And the tie between Alder and Cedar has become a ranking, so the reader may conclude that Cedar improved more.</p>
<p>Relative change always carries a hidden denominator, the earlier rate, and the bar does not show it.</p>
`,Correction:`<p>Measure change in percentage points, which is the unit of the axis the rates already sit on, and label each bar with its signed points: +30 pts for Birch, +5 pts for Alder and for Cedar, −5 pts for Dune. Print the earlier and later rate under each label (50% to 80%, 90% to 95%) so the starting point is visible.</p>
<p>If a relative figure is genuinely needed, show it as a second label and say what it is relative to, for example &quot;+60% of its earlier rate&quot;. Never let it replace the points, and never rank on it when the starting levels differ this much.</p>
`,"Use instead":`<p>Use a dumbbell plot (<code>dumbbell-plot</code>) when you need to see both where each branch started and where it ended up alongside the change. Use a sorted dot plot (<code>sorted-dot-plot</code>) when final standing alone settles the decision.</p>
<p>Use a ranked table (<code>ranked-table</code>) when exact counts, denominators, and both change metrics must be inspected together. Use a slopegraph (<code>slopegraph</code>) when you want to see whether branches changed order between the earlier and later quarters.</p>
`,Reproduce:`<p>Read <code>data/branches-quarterly.csv</code> and derive both signed changes from raw counts: <code>change_pts = (completed_after / eligible_after − completed_before / eligible_before) × 100</code> (defined only when both periods have positive denominators and present counts) and <code>change_completed = completed_after − completed_before</code>. Sort descending by the chosen change field with ties broken alphabetically by <code>branch</code>.</p>
<p>Set a linear horizontal scale that always includes zero and spans the full range from the most negative value to the most positive value, then draw each bar from zero to the branch&#39;s signed value with direct text labels. In D3, map values through <code>d3.scaleLinear()</code> and anchor <code>&lt;rect&gt;</code> marks at <code>Math.min(x(0), x(value))</code>; in Python, emit SVG rectangles from <code>x(0)</code> using <code>csv.DictReader</code>; in Excel, insert a clustered bar chart on the signed change column with axis labels placed low so they do not collide with negative bars.</p>
`}},{slug:`when-did-it-happen`,kind:`chapter-intro`,chapter:3,order:0,title:`When did it happen?`,question:`When did it happen?`,aliases:[`What happened over the quarter?`,`Was there a dip, and when?`,`How do I show a change over time?`],trap:`A missing day becomes a zero.`,nearestAlternatives:[],file:`3-0-intro.md`,lead:``,sections:{"The question":`<p>Something went wrong at some point in the quarter, or someone wants to know whether the numbers are steady. The data is one count per branch per day, and the reader wants to see the days. This is where a table of 91 rows per branch stops helping and a picture starts.</p>
<p>Dated data brings its own trap. When a branch does not send in a report for one day, the spreadsheet has an empty cell. Many charting tools quietly turn that empty cell into a zero, and the chart then shows the branch collapsing on a day when nothing was recorded at all.</p>
`,"In this chapter":`<p>Three charts that put days on the page: the line chart, small multiples and the calendar heatmap. The data is a synthetic quarter of daily completed cases for Alder, Birch, Cedar and Dune, labelled as synthetic on every chart. It is a separate synthetic daily series, not the quarterly branch table used in chapters 1, 2 and 5, so the daily counts here (about 100 a day at Cedar) do not add up to the quarterly figures there. It holds one real event, a system outage on Wed 18 Feb that cut the four branches to 29 completions between them on a day when a Wednesday usually brings about 188. It also holds one missing report: Cedar sent nothing on Wed 11 Mar, so Cedar has 90 days of numbers in a 91-day quarter.</p>
<p>Each entry draws that missing day wrongly in its own way and then fixes it. The line chart draws it as a zero, small multiples hide the size of each branch, and the heatmap colours it like a quiet day. Each entry ends with a real dataset, a daily wind-speed series from a US weather station that also has one day with no reading.</p>
`}},{slug:`line-chart`,kind:`model-entry`,chapter:3,order:1,title:`Line chart`,question:`What happened each day, and when did it dip?`,aliases:[`Trend over time`,`Show the daily numbers across the quarter`,`When was the outage?`,`Time series plot`],shape:`a wiggling line running left to right across dates`,technicalName:`line chart (time series)`,chart:`line`,dataset:`daily-cases`,requiredFields:[`date`,`Alder`,`Birch`,`Cedar`,`Dune`],transformation:`Plot completed cases per branch against the calendar day, leaving the line open wherever a day has no report. In the weekly view, average the reported days of each Monday-to-Sunday week (total of reported days divided by the number of reported days) and show how many days stand behind each average.`,flawedExample:`Cedar's missing report on 11 Mar is drawn as 0, so the line plunges to the floor, deeper than the real outage on 18 Feb.`,correction:`Break the line at the missing day, mark it with a dashed guide labelled "No report", and in the weekly view average over reported days and print the day count.`,nearestAlternatives:[`small-multiples`,`calendar-heatmap`],takeaway:`A line chart joins neighbouring days, so a missing day must show up as a visible gap, never as a zero.`,brief:`Draw a line chart of daily completed cases for four branches, date on the horizontal axis and cases on a vertical axis that starts at zero. Use one thin line per branch, labelled at the right end instead of with a legend. Where a day has no report, break the line and add a labelled marker saying no report; never draw it as zero. Annotate the system outage. Offer a weekly view that shows the average per reported day, flags any week with a missing day and prints its day count. Label the data as synthetic.`,sourceNote:`Synthetic daily completed cases invented for teaching (chapters/3-when-did-it-happen/data/daily-cases.csv, 5 Jan to 5 Apr 2026). It is not derived from the quarterly branch totals. One system outage on 18 Feb and one missing report, Cedar on 11 Mar.`,synthetic:!0,altText:`A line chart of daily completed cases for Alder, Birch, Cedar and Dune from 5 Jan to 5 Apr 2026. Cedar runs highest, near 100 on weekdays and much lower on weekends. All lines fall sharply on 18 Feb, the system outage, then rebound. Cedar's line has a gap on 11 Mar, marked as no report. Synthetic data.`,file:`3-1-line-chart.md`,lead:``,sections:{Finding:`<p>The system outage on Wed 18 Feb is the one event in the quarter. The four branches completed 29 cases between them that day, against about 188 on a typical Wednesday (the average of the 11 other Wednesdays on which all four reported), which is a fall of 84.6%. Cedar&#39;s lowest reported day of the quarter is that same day, at 17 cases.</p>
<p>Cedar sent no report on Wed 11 Mar. It has 90 reported days out of 91. The gap is not an event in Cedar&#39;s work. It is a day with no number.</p>
`,"How to read it":`<p>Each branch is one thin line, named at its right end. Dates run left to right and the vertical axis starts at zero, so the height of a line is the number of completed cases on that day. The weekly rhythm is real: weekends are much lower than weekdays for every branch, which is why each line rises and falls in a repeating pattern.</p>
<p>A dashed vertical guide marks the missing day and says who did not report. The line stops before the guide and starts again after it, with a dot at each end so the gap cannot be mistaken for a line that merely ends. Hover or move across the chart to read the values for one date.</p>
<p>The weekly view averages each Monday-to-Sunday week over the days that were reported. The week of 9 Mar for Cedar is flagged &quot;6 of 7 days&quot; with a hollow ring, and its average is 78.5 per reported day. Its total, 471, is 18.7% below the average of the weeks either side (579), but its average per reported day is only 5.1% below its neighbours (82.7 per day), so most of that apparent fall is one day with no number.</p>
`,"Try to fool yourself":`<p>Draw Cedar&#39;s missing day as a zero, which is what many tools do with an empty cell. The line now drops from over 100 on Tuesday 10 Mar to nothing on Wednesday and shoots back up on Thursday. That is a crash far deeper than the real outage, in which Cedar still completed 17 cases.</p>
<p>A reader who sees the zero asks what went wrong at Cedar on 11 Mar. The honest answer is that nobody knows, because nothing was recorded. The same error reaches the averages: counting the day as zero turns Cedar&#39;s quarter average of 81.51 per reported day into 80.62, and it makes the week of 9 Mar look 18.7% down on a total when the days that were reported are only 5.1% down.</p>
`,Correction:`<p>Leave the day out of the line, show the gap, and say so on the chart. The dashed guide labelled &quot;No report&quot; keeps the reader&#39;s eye on the date, and the outage on 18 Feb remains the only fall in the data. In every aggregation, add up and average only the days that were reported, and print how many days that was (90 of 91 for Cedar over the quarter, 6 of 7 for the week of 9 Mar).</p>
<p>If a decision needs a number for the missing day, make that a separate and labelled estimate, for example &quot;about 100 if Cedar followed its Wednesday pattern&quot;. Do not put it in the data.</p>
`,"Use instead":`<p>Use small multiples (<code>small-multiples</code>) when four lines on one chart tangle or when branches differ a lot in size and you want to see each branch&#39;s own shape. Use a calendar heatmap (<code>calendar-heatmap</code>) when the weekday pattern matters and you want each day to be a separate, countable cell. Use a table when a reader needs the exact figure for one date.</p>
`,Reproduce:`<p>Start from <code>chapters/3-when-did-it-happen/data/daily-cases.csv</code>. Parse an empty cell as missing, not as 0. For each branch, plot the day number against cases and split the line wherever a value is missing. For the weekly view, group days into Monday-to-Sunday weeks and compute <code>total of reported days / number of reported days</code>, keeping the count of reported days next to each figure. The answer key is <code>data/expected.json</code>, and <code>engine.test.ts</code> recomputes it from the CSV.</p>
<h3>D3</h3>
<p><code>chapters/3-when-did-it-happen/views.ts</code> draws the chart with D3 and SVG. <code>renderLines</code> with <code>mode: &quot;gap&quot;</code> is the corrected view and <code>mode: &quot;zero&quot;</code> the misleading one. In D3 the break comes from <code>d3.line().defined(d =&gt; d !== null)</code>. Use &quot;Chart (SVG)&quot; in the downloads for a standalone file.</p>
<h3>Python</h3>
<p>With the standard library alone, read the CSV with <code>csv.DictReader</code>, turn empty strings into <code>None</code>, and write the SVG path with a new <code>M</code> command after every <code>None</code>. Pandas and matplotlib also leave a gap if the cell is <code>NaN</code>; do not call <code>fillna(0)</code>.</p>
<h3>Excel</h3>
<p>Select the date column and the four branch columns and insert a line chart. Leave the missing cell empty, then open Select Data, Hidden and Empty Cells, and choose &quot;Gaps&quot;. The default for some chart types is &quot;Zero&quot;, which produces the flawed chart.</p>
`}},{slug:`small-multiples`,kind:`alternative`,chapter:3,order:2,title:`Small multiples`,question:`What does each branch's own year look like?`,aliases:[`One chart per branch`,`Panel chart`,`Trellis plot`,`Facet grid of lines`],shape:`a grid of small line charts with the same dates along the bottom`,technicalName:`small multiples (faceted line charts)`,chart:`small-multiples`,dataset:`daily-cases`,requiredFields:[`date`,`Alder`,`Birch`,`Cedar`,`Dune`],transformation:`Draw one line chart per branch, all with the same dates along the bottom. Give every panel the same vertical scale from zero, or give each its own scale from zero with the maximum printed in the panel title. A missing day is a gap in the line.`,flawedExample:`Each panel is stretched from its own lowest to its own highest day with no scale shown, so Birch, at 1 to 18 cases a day, swings as wildly as Cedar, at 17 to 133.`,correction:`Use one scale from zero on every panel, or if each panel needs its own scale, start each at zero and print its maximum in the title.`,nearestAlternatives:[`line-chart`,`calendar-heatmap`],takeaway:`Small multiples let you compare shapes only when the scales are either shared or openly labelled.`,brief:`Draw four small line charts, one per branch, in a 2 by 2 grid (a single column on a phone). Use the same dates on the horizontal axis and the same vertical scale from zero on every panel. Name each panel and show how many days were reported. Break the line at a missing day and mark it. Mark the outage date with a faint dotted line. Offer a variant with each panel on its own scale from zero, and print the scale in the title. Never crop a panel's baseline. Label the data as synthetic.`,sourceNote:`Synthetic daily completed cases invented for teaching (chapters/3-when-did-it-happen/data/daily-cases.csv, 5 Jan to 5 Apr 2026). It is not derived from the quarterly branch totals.`,synthetic:!0,altText:`Four small line charts of daily completed cases for Alder, Birch, Cedar and Dune, 5 Jan to 5 Apr 2026, all on one scale from zero. Cedar's panel is tallest, reaching 133. Birch's line stays low, between 1 and 18. Every panel dips on 18 Feb. Cedar's panel has a gap on 11 Mar and is labelled 90 of 91 days reported. Synthetic data.`,file:`3-2-small-multiples.md`,lead:``,sections:{Finding:`<p>Each branch has the same weekly rhythm and the same dip on 18 Feb, the system outage. What differs is size. Over the quarter the daily range is 4 to 61 for Alder, 1 to 18 for Birch, 17 to 133 for Cedar and 3 to 40 for Dune, so Cedar is the largest branch and Birch the smallest by a wide margin.</p>
<p>Cedar&#39;s panel shows the one gap, 11 Mar, and its title says &quot;90 of 91 days reported&quot;.</p>
`,"How to read it":`<p>Read down a column of panels, not across a single wiggle. The dates along the bottom are the same in every panel, so a dip in the same place in all four panels is a shared event: here, 18 Feb. A dip in one panel only belongs to that branch.</p>
<p>On the default shared scale, the same height means the same number of cases in every panel. That makes the size differences honest: Cedar&#39;s line fills its panel and Birch&#39;s runs close to the floor. The gap in Cedar&#39;s panel has a dashed guide, and the line stops either side of it.</p>
<p>The second button gives each panel its own scale from zero. Each panel title then says &quot;own scale 0–&quot; followed by its maximum, and the axis labels repeat it. Use this when a small branch&#39;s pattern is the point, and do not compare heights across panels.</p>
`,"Try to fool yourself":`<p>Let each panel fill its own height, taking the lowest day of that branch as the bottom and the highest as the top, and hide the axis. Now Birch, whose busiest day has 18 cases, swings as wildly as Cedar, whose busiest day has 133. Everything looks equally dramatic: the weekend dips, the outage and the noise.</p>
<p>A reader looking at Birch&#39;s panel concludes that Birch is as busy and as volatile as Cedar, or that its outage was as severe. Neither is shown by the data. The panels also lose the zero baseline, so a swing of a handful of cases looks like a collapse.</p>
`,Correction:`<p>Put every panel on one scale from zero and keep the axis labels on each panel. Birch then looks as small as it is. If the small panels become unreadable, switch to each panel&#39;s own scale but start at zero and print the scale maximum in the title, so a reader can see that Birch&#39;s panel tops out far below Cedar&#39;s.</p>
<p>Do not draw a missing day as zero in any panel. Show the gap and print the number of days reported next to the branch name.</p>
`,"Use instead":`<p>Use a line chart (<code>line-chart</code>) with all four lines together when the question is how the branches compare on the same days and there are few enough lines to keep readable. Use a calendar heatmap (<code>calendar-heatmap</code>) for one branch when the weekday pattern is the question. Use a table when exact values matter.</p>
`,Reproduce:`<p>Start from <code>chapters/3-when-did-it-happen/data/daily-cases.csv</code>. For each branch column, draw a line against the date. Choose the vertical scale before drawing: the maximum of all branches for a shared scale, or each branch&#39;s own maximum for free scales, and in both cases start at zero. Split the line at empty cells and show the count of reported days. The answer key is <code>data/expected.json</code>, and <code>engine.test.ts</code> recomputes the ranges from the CSV.</p>
<h3>D3</h3>
<p><code>renderPanels</code> in <code>chapters/3-when-did-it-happen/views.ts</code> takes <code>scale: &quot;shared&quot; | &quot;free&quot; | &quot;cropped&quot;</code>. <code>shared</code> is the corrected view and <code>cropped</code> the misleading one. Use &quot;Chart (SVG)&quot; in the downloads for a standalone file.</p>
<h3>Python</h3>
<p>With matplotlib, <code>plt.subplots(2, 2, sharex=True, sharey=True)</code> gives the shared scale. For free scales use <code>sharey=False</code> and call <code>ax.set_ylim(0, ...)</code> on every axis. Pass <code>NaN</code> for the missing day so the line breaks.</p>
<h3>Excel</h3>
<p>Make one line chart per branch and set the vertical axis minimum to 0 and the maximum to the same number on every chart. Set Hidden and Empty Cells to &quot;Gaps&quot; on each.</p>
`}},{slug:`calendar-heatmap`,kind:`alternative`,chapter:3,order:3,title:`Calendar heatmap`,question:`Which days of the week and which weeks were busy or quiet?`,aliases:[`Calendar view of daily counts`,`Day by week grid`,`Which days were unusual?`,`GitHub contribution graph style`],shape:`a grid of coloured squares, one column per week and one row per weekday`,technicalName:`calendar heatmap`,chart:`calendar-heatmap`,dataset:`daily-cases`,requiredFields:[`date`,`Cedar`],transformation:`Place each day in a grid with one column per Monday-to-Sunday week and one row per weekday. Sort the day's completed cases into five equal-width bins from zero, set separately for the branch shown, and colour each bin from light to dark in one hue. A missing day gets its own hatched cell.`,flawedExample:`Cedar's missing day, 11 Mar, is coloured with the lowest bin and printed as 0, so it looks like a second quiet day on a weekday.`,correction:`Draw the missing day as a hatched cell with a separate legend entry reading no report, so the five colours mean only reported days.`,nearestAlternatives:[`line-chart`,`small-multiples`],takeaway:`A heatmap has only a few colours, so a missing day needs its own mark or it will take the colour of the lowest bin.`,brief:`Draw a calendar heatmap for one branch, with 13 week columns and Monday to Sunday rows. Colour cells in five equal-width bins from zero, one hue from light to dark, and print the bin ranges in a legend. Write the value in each cell when the cell is large enough. Draw a missing day as a hatched cell with its own legend entry, no report, never as the lowest colour. Say in the legend that the bins are set for this branch. Label the data as synthetic.`,sourceNote:`Synthetic daily completed cases invented for teaching (chapters/3-when-did-it-happen/data/daily-cases.csv, 5 Jan to 5 Apr 2026). It is not derived from the quarterly branch totals.`,synthetic:!0,altText:`A calendar heatmap of Cedar's daily completed cases, 13 weeks as columns and Monday to Sunday as rows, in five shades of one blue-green hue. Weekdays are dark, weekends light. Wed 18 Feb is the one pale weekday, the system outage. Wed 11 Mar is a hatched cell labelled no report. Synthetic data.`,file:`3-3-calendar-heatmap.md`,lead:``,sections:{Finding:`<p>On Cedar&#39;s calendar the weekday pattern shows before anything else: Monday to Friday cells are dark and Saturday and Sunday cells are light. The one pale weekday is Wed 18 Feb, at 17 cases, the system outage. Every other Cedar weekday is at least 81.</p>
<p>Wed 11 Mar is hatched. Cedar did not report that day, and the cell says so.</p>
`,"How to read it":`<p>Each column is a week starting on a Monday and each row is a weekday. Darker means more completed cases. The legend lists five bins of equal width starting at zero: 0–29, 30–59, 60–89, 90–119 and 120–149. The bins are set for the branch you are looking at, so the colours of Cedar and Birch cannot be compared. Use the buttons to switch branch.</p>
<p>Where a cell is large enough, its number is written inside. A hatched cell is a day with no report. The legend has a separate entry for it, and it is not one of the five colours.</p>
`,"Try to fool yourself":`<p>Colour the missing day with the lowest bin and print it as 0. A manager scanning for quiet weekdays now finds two pale ones in a column of dark cells: 18 Feb, a real outage, and 11 Mar, a day nobody reported.</p>
<p>The wrong reading is natural, because a colour scale has no empty slot. The tool puts a zero, or a missing number, at the bottom of the scale and colours it as the lowest. The two pale weekdays look like two events of the same kind, and the cell for 11 Mar carries the number 0, which has no source in the data.</p>
`,Correction:`<p>Give &quot;no report&quot; its own mark: a hatched cell, outlined, with its own legend entry. Hatching reads as &quot;something other than the scale&quot; even when the viewer cannot tell the colours apart, and it works in a grayscale printout. Then the colours mean only reported days, and Cedar&#39;s only pale weekday is 18 Feb.</p>
<p>Keep the numbers in the cells, or the table behind the chart, so each day can be checked. Set the bins once, state them in the legend, and say they belong to this branch.</p>
`,"Use instead":`<p>Use a line chart (<code>line-chart</code>) when the shape of the changes day to day matters more than the weekday pattern. Use small multiples (<code>small-multiples</code>) to compare all four branches&#39; shapes. A heatmap is a weak choice for comparing branches of different sizes, because the colour bins are specific to each branch. Use a table when readers need exact values.</p>
`,Reproduce:`<p>Start from <code>chapters/3-when-did-it-happen/data/daily-cases.csv</code> and one branch column. Set <code>edges</code> as five multiples of a step, where the step is the maximum divided by five, rounded up to a multiple of 5 (30 for Cedar). Give each reported day the bin it falls in, and leave empty cells out of the binning. Place day <code>i</code> in column <code>floor(i / 7)</code> and row <code>i mod 7</code>, which works because the quarter starts on a Monday and runs 13 whole weeks. The answer key is <code>data/expected.json</code>, and <code>engine.test.ts</code> recomputes the bins.</p>
<h3>D3</h3>
<p><code>renderCalendar</code> in <code>chapters/3-when-did-it-happen/views.ts</code> takes <code>missing: &quot;hatched&quot; | &quot;lowest&quot;</code>. <code>hatched</code> is the corrected view. The hatching is an SVG <code>&lt;pattern&gt;</code> of diagonal lines. The colour ramp is <code>RAMP</code> in the same file, five steps of one teal hue; each adjacent pair differs by at least 9 in OKLab colour distance for people with colour-vision differences, checked with the dataviz palette validator. Use &quot;Chart (SVG)&quot; in the downloads for a standalone file.</p>
<h3>Python</h3>
<p>With matplotlib, reshape the 91 values into a 7 by 13 array (columns are weeks), mask the missing value with <code>numpy.ma.masked_invalid</code>, call <code>imshow</code> with a one-hue colormap and <code>cmap.set_bad</code>, and draw the masked cell with <code>ax.add_patch(Rectangle(..., hatch=&quot;///&quot;, fill=False))</code>.</p>
<h3>Excel</h3>
<p>Lay the days out in a 7 by 13 grid and apply a three-colour or two-colour scale in Conditional Formatting. Excel leaves empty cells uncoloured, which is the right behaviour: add a pattern fill or a text note such as &quot;no report&quot; to those cells. A formula that turns an empty cell into 0 would colour it as the lowest value.</p>
`}},{slug:`how-typical-is-the-average-intro`,kind:`chapter-intro`,chapter:4,order:0,title:`How typical is the average?`,question:`How typical is the average?`,aliases:[`Does the mean describe a typical case?`,`What does the spread of individual values look like?`,`Is there a cluster hiding behind the average?`],trap:`A bin boundary hides a cluster.`,nearestAlternatives:[],file:`4-0-intro.md`,lead:``,sections:{"The question":`<p>A manager reports that a typical case at Cedar takes 13.9 days to complete. That figure is the mean of 240 cases, and it describes almost none of them. Half the cases finish in 7.9 days or less, one case in three finishes in a tight burst at about five days, and a few stragglers run past 60 days and drag the mean upward.</p>
<p>To judge whether an average is typical, you need to see the individual values behind it: where they gather, where they thin out, and where the mean and the median fall among them.</p>
`,"In this chapter":`<p>Three views of the same 240 synthetic cases, each with its own way to mislead. The strip plot (<code>strip-plot</code>) draws every case as a dot and goes wrong when dots sit on top of each other. The histogram (<code>histogram</code>) counts cases in bins and goes wrong when a bin edge splits a cluster. The empirical cumulative distribution (<code>ecdf</code>) shows the share of cases finished by each day and goes wrong when it is smoothed or when the mean is read as the 50% point.</p>
<p>The trap running through all three is that a bin boundary, or any other way of grouping values, can hide a cluster. The data is synthetic and labelled as such. Each entry ends with a real example: the body mass of 342 penguins, where the average again falls in a gap between two groups.</p>
`}},{slug:`strip-plot`,kind:`model-entry`,chapter:4,order:1,title:`Strip plot`,question:`What do the individual cases look like, and is the average typical of them?`,aliases:[`Show every case, not just the average`,`Dot plot of individual values`,`Jittered dot plot`,`Is there a cluster behind the mean?`],shape:`a row of dots along one axis, spread up and down so they do not overlap`,technicalName:`strip plot (jittered dot plot)`,chart:`strip-plot`,dataset:`days-to-complete`,requiredFields:[`case_id`,`branch`,`days_to_complete`],transformation:`Draw one dot per case at its days-to-complete value, spread up and down by a fixed pseudo-random offset and drawn semi-transparent; mark the median (middle case) and the mean (sum of days divided by number of cases), and count the cases inside the densest window.`,flawedExample:`Every dot is drawn on one line and fully opaque, so the 80 cases that finished at about 5 days merge into what looks like a handful of dots.`,correction:`Spread the dots up and down with a fixed jitter, draw them semi-transparent so overlap darkens, label the cluster with its count, and mark median and mean.`,nearestAlternatives:[`histogram`,`ecdf`,`interval-plot`],takeaway:`Show every case when there are a few hundred, and make overlap visible: a strip plot with dots on one line cannot tell you how many cases share a value.`,brief:`Draw a horizontal strip plot of days_to_complete, one dot per case, on a 0 to 70 day axis. Spread dots vertically with a fixed jitter and draw them at about 30% opacity so crowded places look darker. Mark the median with a solid line and the mean with a dashed line, each labelled with its value in days. Bracket the densest cluster and label it with its case count and range. Label the chart as synthetic data and include a table of the summary figures.`,sourceNote:`Synthetic fixture of 240 invented days-to-complete values for one branch (chapters/4-how-typical-is-the-average/data/days-to-complete.csv), generated by data/make_fixture.py. Not derived from the branch totals in data/branches-quarterly.csv. Real-data example: Palmer Penguins body mass (CC0).`,synthetic:!0,altText:`A strip plot of 240 synthetic days-to-complete values on a 0 to 70 day axis. 80 semi-transparent dots pile up between 4.6 and 5.3 days, the median is 7.9 days, the mean 13.9 days, and a thin tail reaches 69.8 days.`,file:`4-1-strip-plot.md`,lead:``,sections:{Finding:`<p>Cedar&#39;s 240 synthetic cases have a median of 7.9 days and a mean of 13.9 days. The two differ by 6 days because a few cases run long, up to 69.8 days. Only 67.1% of cases finish by the mean, so the mean is not a typical time: it is a number that lies above two cases in three.</p>
<p>The strip plot also shows a feature that neither number describes. 80 cases, 33.3% of the total, finished between 4.6 and 5.3 days, 40 just before day 5 and 40 at or after it. That is a weekly batch, and it is the single most common outcome.</p>
`,"How to read it":`<p>Each dot is one case. Its horizontal position is the number of days it took. The vertical position carries no meaning: it is a fixed pseudo-random offset that stops dots from landing on top of each other. Where dots overlap they are semi-transparent, so a darker patch means more cases.</p>
<p>The solid vertical line marks the median, the time by which half the cases are done. The dashed line marks the mean. The bracket under the dots counts the cluster. Read the width of the spread as well as its centre: the middle half of cases lies between 5 and 17.9 days.</p>
`,"Try to fool yourself":`<p>Draw every dot on a single line and make them opaque. Cases that took 4.6 to 5.3 days now sit within a few pixels of each other, so 80 cases look like a thick dot or two. A reader will see a long, thin scatter running from 1.9 to 69.8 days with no sign that a third of all cases land in a one-day window.</p>
<p>Overplotting hides counts, not positions. The chart seems to show everything, and that is why the loss goes unnoticed.</p>
`,Correction:`<p>Spread the dots up and down with a fixed jitter, so the same data always draws the same picture, and draw them semi-transparent. Label the cluster with its count and range, 80 cases at 4.6 to 5.3 days, rather than leaving the reader to estimate how dark is dark.</p>
<p>Mark the median and the mean with different line styles and label both in days. Seeing the mean line fall in a sparse stretch of the scatter, away from the cluster and the bulk of the dots, tells the reader directly that the mean is not typical here.</p>
`,"Use instead":`<p>Use a histogram (<code>histogram</code>) when there are too many cases to draw one by one, and state the bin edges. Use an empirical cumulative distribution (<code>ecdf</code>) when the question is what share of cases finish by a given day, and when you need to read medians and percentiles exactly. Use an interval plot (<code>interval-plot</code>) only when the question is about the uncertainty of an estimate, never as a stand-in for individual outcomes.</p>
`,Reproduce:`<p>Start from <code>chapters/4-how-typical-is-the-average/data/days-to-complete.csv</code> (columns <code>case_id</code>, <code>branch</code>, <code>days_to_complete</code>). Compute the median as the middle value (the mean of the two middle values when the count is even), the mean as the sum divided by the count, and count the cases with <code>4.5 &lt;= days_to_complete &lt;= 5.4</code>. Plot each case with x equal to its days and y equal to a fixed pseudo-random number between 0 and 1, at 28% opacity.</p>
<pre><code class="language-python">import csv, statistics as st
v = [float(r[&quot;days_to_complete&quot;]) for r in csv.DictReader(open(&quot;days-to-complete.csv&quot;))]
print(len(v), st.median(v), sum(v) / len(v), sum(4.5 &lt;= x &lt;= 5.4 for x in v))
# 240 7.9 13.8666... 80
</code></pre>
<p>In Excel, put the days in column A and <code>=RAND()</code> in column B, insert a scatter chart with A on the x axis and B on the y axis, set marker fill transparency to about 70%, and add vertical lines for the median (<code>=MEDIAN(A:A)</code>) and the mean (<code>=AVERAGE(A:A)</code>) as extra series. Freeze the <code>RAND</code> column by pasting values so the picture does not change on every edit.</p>
`}},{slug:`histogram`,kind:`alternative`,chapter:4,order:2,title:`Histogram`,question:`How are the cases spread across the range, and where do they pile up?`,aliases:[`Distribution of days to complete`,`Frequency chart`,`Bar chart of counts in ranges`,`Why does my histogram change when I change the bins?`],shape:`touching bars whose heights count cases in equal-width ranges`,technicalName:`histogram`,chart:`histogram`,dataset:`days-to-complete`,requiredFields:[`case_id`,`days_to_complete`],transformation:`Divide the days axis into equal-width bins that include their left edge, count the cases in each bin, and draw one bar per bin; state the bin width and the position of the edges.`,flawedExample:`Five-day bins with edges at 0, 5, 10 cut the cluster at 5 days in half, so the chart shows a gentle hump and the 80-case burst disappears.`,correction:`Choose narrower bins (2 days) or shift the edges (2.5, 7.5, 12.5) so the cluster falls inside one bar, put the dots under the bars, and state the bin edges on the chart.`,nearestAlternatives:[`strip-plot`,`ecdf`,`interval-plot`],takeaway:`A histogram shows what the bins let it show: state the bin edges, and check at least one other set of edges before you conclude a distribution has no cluster.`,brief:`Draw a histogram of days_to_complete on a 0 to 70 day axis with 2-day bins that include their left edge. Label the tallest bar with its range and case count. Put a jittered strip of the individual cases under the bars on the same axis, mark median and mean with labelled vertical lines, and write the bin width and edges under the chart. Provide a table of the counts per bin and label the data as synthetic.`,sourceNote:`Synthetic fixture of 240 invented days-to-complete values for one branch (chapters/4-how-typical-is-the-average/data/days-to-complete.csv). Not derived from the branch totals. Real-data example: Palmer Penguins body mass (CC0).`,synthetic:!0,altText:`A histogram of 240 synthetic days-to-complete values in 2-day bins: the tallest bar, from 4 to under 6 days, holds 87 cases; the median is 7.9 days and the mean 13.9 days, and the bars thin out to a long tail past 60 days.`,file:`4-2-histogram.md`,lead:``,sections:{Finding:`<p>With 2-day bins the histogram has one dominant bar: 87 cases between 4 and under 6 days. Of those, 80 are the batch cluster at 4.6 to 5.3 days, which is 33.3% of all 240 cases. The median is 7.9 days and the mean 13.9 days, and the long right tail is why the two differ.</p>
<p>Which bars appear depends on where the edges are. With 5-day bins starting at 0 the tallest bar holds 77 cases and is spread over 5 to 10 days. With 5-day bins starting at 2.5 the tallest bar holds 113 cases. The cases did not change; only the cuts did.</p>
`,"How to read it":`<p>Each bar counts the cases whose days-to-complete falls in its range. A case exactly on an edge goes in the bar to its right. The bars touch because the ranges are continuous, and the area of a bar is proportional to its count only because all bars have the same width.</p>
<p>Read the chart in three passes: where is the tallest bar, how fast do the bars thin out on the right, and do the median and mean lines fall on the tallest bar or away from it. Here they fall away from it, which is the sign that the average is not describing the most common outcome.</p>
`,"Try to fool yourself":`<p>Set 5-day bins with edges at 0, 5, 10. The cluster sits on the edge at 5 days: 40 of its cases are below 5 and 40 are at or above it. They are split between the 0 to 5 bar (55 cases) and the 5 to 10 bar (77 cases), and each half is mixed with ordinary cases. The chart shows a smooth hump with a peak of 77 and no hint that 80 cases finished within one day of each other.</p>
<p>Nothing on the chart looks wrong. A reader who sees a hump will describe the typical case as taking 5 to 10 days, and will not know that the true spike is much sharper and narrower.</p>
`,Correction:`<p>Narrow the bins to 2 days, or keep 5-day bins and shift the edges to 2.5, 7.5, 12.5, so that the cluster lies inside one bar. In both cases the cluster becomes the tallest bar by a wide margin (87 and 113 cases against 77 in the flawed version).</p>
<p>Put the individual cases as dots under the bars on the same axis, so the reader can see that the bar is made of a tight group, and print the bin width and the edges on the chart. Mark the median and mean so the gap between them is visible. If two reasonable sets of edges tell different stories, show both or switch to a view that has no bins.</p>
`,"Use instead":`<p>Use a strip plot (<code>strip-plot</code>) for a few hundred cases when you want to see every case and have no bins to choose. Use an empirical cumulative distribution (<code>ecdf</code>) when you want the share of cases done by each day with no bin choice at all. Use an interval plot (<code>interval-plot</code>) only for the uncertainty of an estimate, not for the spread of individual cases.</p>
`,Reproduce:`<p>Start from <code>chapters/4-how-typical-is-the-average/data/days-to-complete.csv</code>. Compute <code>bin = floor((days - origin) / width)</code> for each case, count cases per bin, and draw one bar per bin from <code>origin + bin * width</code> to <code>origin + (bin + 1) * width</code>. Use <code>width = 2, origin = 0</code> for the corrected chart and <code>width = 5, origin = 0</code> to reproduce the flawed one.</p>
<pre><code class="language-python">import csv, math, collections
v = [float(r[&quot;days_to_complete&quot;]) for r in csv.DictReader(open(&quot;days-to-complete.csv&quot;))]
for width, origin in [(5, 0), (5, 2.5), (2, 0)]:
    c = collections.Counter(math.floor(round((x - origin) / width, 9)) for x in v)
    print(width, origin, max(c.values()))   # 77, 113, 87
</code></pre>
<p>In Excel, use the Data Analysis histogram with a bin range column that lists the upper edges (5, 10, 15, … then 2, 4, 6, …), or <code>=COUNTIFS(A:A, &quot;&gt;=&quot;&amp;lo, A:A, &quot;&lt;&quot;&amp;hi)</code> per bin and a clustered column chart with gap width 0. Write the edges in the chart title.</p>
`}},{slug:`ecdf`,kind:`alternative`,chapter:4,order:3,title:`Empirical cumulative distribution`,question:`What share of cases are finished by a given day, and where do the median and mean fall?`,aliases:[`ECDF`,`Cumulative distribution plot`,`Percentile chart`,`What share of cases take longer than the average?`],shape:`a staircase that rises from 0% to 100% across the days axis`,technicalName:`empirical cumulative distribution function (ECDF)`,chart:`ecdf`,dataset:`days-to-complete`,requiredFields:[`case_id`,`days_to_complete`],transformation:`Sort the cases by days to complete and draw a step curve whose height at day x is the share of cases with days to complete at or below x; mark the median at 50% and the mean at its own height on the curve.`,flawedExample:`A smoothed curve spreads the 5-day batch over about ten days, so the step disappears, and a single mark labels the mean as the typical case.`,correction:`Draw the honest step curve with no smoothing, label the step with its size, mark the median at 50% and the mean at its own, higher, share.`,nearestAlternatives:[`strip-plot`,`histogram`,`interval-plot`],takeaway:`An ECDF has no bins to choose, shows every step, and puts the median and the mean on the same curve, so it is plain that the mean is not the 50% point.`,brief:`Draw an empirical cumulative distribution of days_to_complete as a step curve (no smoothing) on a 0 to 70 day axis and a 0 to 100% axis. Shade and label the largest step with its case count and share. Mark the median with a hollow circle at 50% and the mean with a diamond at the curve's height at the mean, with a legend giving each value and the share of cases done by then. Label the data as synthetic and include a table of the share finished by selected days.`,sourceNote:`Synthetic fixture of 240 invented days-to-complete values for one branch (chapters/4-how-typical-is-the-average/data/days-to-complete.csv). Not derived from the branch totals. Real-data example: Palmer Penguins body mass (CC0).`,synthetic:!0,altText:`An empirical cumulative distribution of 240 synthetic days-to-complete values: the curve climbs 33.3% in one step between 4.6 and 5.3 days, crosses 50% at the median of 7.9 days, and is at 67.1% at the mean of 13.9 days.`,file:`4-3-ecdf.md`,lead:``,sections:{Finding:`<p>By day 7.9, half of the 240 synthetic cases are finished; that is the median. By the mean of 13.9 days, 67.1% are finished. The mean is therefore not the 50% point: two cases in three finish before it, and one in three takes longer than the so-called average.</p>
<p>The curve climbs 33.3% in one near-vertical step between 4.6 and 5.3 days, which is the weekly batch of 80 cases. Before day 5 only 22.9% of cases are done, so the median falls a little after the step.</p>
`,"How to read it":`<p>The horizontal axis is days to complete and the vertical axis is the share of cases finished by that day. The curve only goes up. A steep part means many cases finish at those times, and a flat part means few do. Each tiny step is one case, and a tall step is many cases with nearly the same value.</p>
<p>To read a median, find 50% on the vertical axis and go across to the curve and down. To read the share that finish by any day, go up from that day to the curve and across. The mean has no special place on the curve: it is drawn at its own height, here 67.1%.</p>
`,"Try to fool yourself":`<p>Smooth the curve with a 4-day kernel, which is how many plotting tools draw a cumulative curve by default. The 5-day batch is spread across roughly ten days and the step turns into a gentle slope. Nothing on the chart says that a third of the cases finish together.</p>
<p>Then label a single mark on the chart as the average, 13.9 days, the typical case. With the median missing and the curve looking smooth, a reader will take the mean as the middle of the distribution. It is not: it sits well above the median, pulled up by the long tail.</p>
`,Correction:`<p>Draw the curve as a step function with no smoothing, shade the biggest step and label it with its size, 80 cases or 33.3%, and its range. Mark the median at 50% with a hollow circle and the mean with a diamond at its own height, and write both values and the share done by then in a legend.</p>
<p>Dashed guides from the vertical axis to each marker show that the two do not meet at 50%. In a view like this the statement that the mean is typical cannot survive: the eye sees that a third of the cases finish after it, and that a third finish in one burst well before it.</p>
`,"Use instead":`<p>Use a strip plot (<code>strip-plot</code>) when you want to see the individual cases and the shape of the cluster directly. Use a histogram (<code>histogram</code>) when readers find bars easier than a cumulative curve, and state the bin edges. Use an interval plot (<code>interval-plot</code>) when the question is the uncertainty of an estimate of the mean rather than the spread of individual cases.</p>
`,Reproduce:`<p>Start from <code>chapters/4-how-typical-is-the-average/data/days-to-complete.csv</code>. Sort the days, and for each distinct value x plot a step to the height <code>(number of cases with days &lt;= x) / 240</code>. The median is the middle value; the height at the mean is the share of cases with <code>days &lt;= mean</code>.</p>
<pre><code class="language-python">import csv
v = sorted(float(r[&quot;days_to_complete&quot;]) for r in csv.DictReader(open(&quot;days-to-complete.csv&quot;)))
mean = sum(v) / len(v)
print(sum(x &lt;= mean for x in v) / len(v))      # 0.6708...
print(sum(x &lt;= 5.4 for x in v) / len(v) - sum(x &lt; 4.5 for x in v) / len(v))   # 0.3333...
</code></pre>
<p>In Excel, sort the days ascending in column A, put the cumulative share in column B as <code>=(ROW()-1)/COUNT(A:A)</code>, and insert a scatter chart with straight lines; to get true steps, repeat each x with the previous y before the new y. Add the median and the mean as separate single-point series.</p>
`}},{slug:`where-did-the-total-go`,kind:`chapter-intro`,chapter:5,order:0,title:`Where did the total go?`,question:`Where did the total go?`,aliases:[`How did we get from opening balance to closing balance?`,`How does a total split into parts?`,`Bridge from start to end`,`Part-to-whole composition and stock-flow accounting`],trap:`Stock and flow get added together.`,nearestAlternatives:[],file:`5-0-intro.md`,lead:``,sections:{"The question":`<p>Managers regularly ask two closely related questions about a total: how a balance changed between the start and end of a period, and how a single total divides across categories or branches. Both questions look like simple arithmetic, yet they fail in the same quiet way whenever a chart mixes a <strong>stock</strong> with a <strong>flow</strong>.</p>
<p>A stock is a snapshot counted at one moment in time, such as the 700 open cases sitting in the backlog on the first morning of a quarter or the 910 open cases waiting on the final evening. A flow is an event accumulated over a span of time, such as the 1,440 new cases opened or the 1,102 cases completed across the quarter. You can add flows of the same direction together, and you can bridge from an opening stock to a closing stock by adding inflows and subtracting outflows, but adding a stock to a flow or stacking two stock snapshots together produces a number that corresponds to nothing in the real world.</p>
`,"In this chapter":`<p>This chapter uses a synthetic branch backlog fixture (<code>chapters/5-where-did-the-total-go/data/backlog-flows.csv</code>) linked to the four branches from earlier chapters, where <code>new_cases</code> equals each branch&#39;s later-quarter eligible volume (<code>1,440</code> total) and <code>completed</code> equals its later-quarter completions (<code>1,102</code> total). Three chart forms answer different sides of the question, and each demonstrates a distinct way stock and flow get conflated:</p>
<ul>
<li><strong>Waterfall (<code>waterfall</code>)</strong> walks from the opening backlog of 700 cases through quarterly inflows (+1,440 new, +90 reopened) and outflows (−1,102 completed, −218 withdrawn) to the closing backlog of 910 cases. The trap floats the closing stock on top of the running balance, doubling the apparent ending total to 1,820.</li>
<li><strong>Stacked bar (<code>stacked-bar</code>)</strong> compares branch totals and composition when every segment is a same-direction flow from one quarter (such as 1,102 completed plus 218 withdrawn cases equaling 1,320 closed cases). The trap stacks opening and closing backlog snapshots into meaningless towers (1,080 at Cedar, 1,610 overall) that hide Birch&#39;s decline.</li>
<li><strong>Treemap (<code>treemap</code>)</strong> divides one coherent whole—either the 1,320 quarterly outflows or the 910 open cases at quarter end—into proportional rectangles. The trap packs stocks and flows into one shared rectangle summing to a fictional 4,460 total.</li>
</ul>
<p>At the end of the chapter, a real U.S. Treasury General Account dataset for April 2025 shows the same stock-and-flow accounting at trillion-dollar scale, where $3,581.4B in gross deposits and $3,309.5B in gross withdrawals moved an operating cash balance from $405.8B to $677.7B.</p>
`}},{slug:`waterfall`,kind:`model-entry`,chapter:5,order:1,title:`Waterfall chart`,question:`How did the opening backlog turn into the closing backlog?`,aliases:[`Bridge chart from opening balance to closing balance`,`How did inflows and outflows change the total?`,`Walk from start of quarter to end of quarter`,`Stock and flow reconciliation chart`],shape:`anchored start and end columns linked by floating positive and negative steps`,technicalName:`waterfall chart`,chart:`waterfall`,dataset:`backlog-flows`,requiredFields:[`branch`,`opening_backlog`,`new_cases`,`reopened`,`completed`,`withdrawn`,`transfers_net`,`closing_backlog`],transformation:`Sum selected branches for each stock and flow column, verify opening_backlog + new_cases + reopened − completed − withdrawn + transfers_net = closing_backlog, anchor opening and closing stocks at zero, and float each intermediate flow from the previous running balance (inserting Net transfers whenever its sum is non-zero).`,flawedExample:`Treating the closing backlog (910) as an additive floating bar instead of a zero-anchored stock stacks it onto the running balance and falsely reports an ending total of 1,820.`,correction:`Anchor both opening (700) and closing (910) stocks at zero in solid ink, float only inflows (+1,440, +90) and outflows (−1,102, −218) between them with dashed connector lines, and label every bar as a stock, inflow, or outflow.`,nearestAlternatives:[`stacked-bar`,`treemap`,`diverging-change-bar`,`ranked-table`],takeaway:`A waterfall chart reconciles a starting balance and an ending balance only when stocks sit solidly on the zero baseline and flows float between them.`,brief:`Draw a waterfall chart from opening_backlog (stock, anchored at 0 in dark ink) through new_cases and reopened (floating inflows in teal, positive) and completed and withdrawn (floating outflows in rust, negative) to closing_backlog (stock, anchored at 0 in dark ink). Include a Net transfers floating step whenever filtering to a branch subset makes net transfers non-zero. Connect consecutive running balances with thin dashed lines, label every step with its signed delta or stock level, start the value axis at zero, and pair the chart with a table separating stock columns from flow columns. Reject missing cells or non-reconciling rows instead of imputing zero.`,sourceNote:`Synthetic branch backlog fixture invented for teaching (chapters/5-where-did-the-total-go/data/backlog-flows.csv). New cases (1,440) and completed cases (1,102) equal the later-quarter eligible and completed counts in data/branches-quarterly.csv; stocks, reopened, withdrawn, and transfers are documented synthetic fields.`,synthetic:!0,altText:`A waterfall chart for all four branches starts at an opening backlog stock of 700 cases, adds 1,440 new cases and 90 reopened cases to a running peak of 2,230, subtracts 1,102 completed and 218 withdrawn cases, and lands on a grounded closing backlog stock of 910 cases (+210 net).`,file:`5-1-waterfall.md`,lead:``,sections:{Finding:`<p>Across all four branches, the open-case backlog grew by +210 cases (+30%), rising from 700 open cases at the start of the quarter to 910 open cases at the end. That net increase is the exact gap between 1,530 total inflows (1,440 new cases plus 90 reopened cases) and 1,320 total outflows (1,102 completed cases plus 218 withdrawn cases).</p>
<p>Filtering the chapter state bar to individual branches exposes how internal transfers redistribute workload without changing the network total. Across all four branches, net transfers cancel to 0 (+25 to Alder, +25 to Dune, −10 from Birch, and −40 from Cedar). At Alder alone, inflows of 105 cases actually fell below outflows of 110 cases (−5 before transfers), meaning Alder&#39;s closing backlog rose from 90 to 110 (+20) only because it absorbed +25 transferred cases. Cedar accounts for 76.2% of the network&#39;s backlog growth (+160 of +210), moving from 460 to 620 even after transferring 40 cases away, while Birch is the only branch whose backlog shrank, falling from 60 to 50 (−10).</p>
`,"How to read it":`<p>Read the chart from left to right on desktop, or from top to bottom on narrow phone screens. Solid dark bars anchored at zero represent <strong>stocks</strong>: the opening backlog of 700 cases at quarter start and the closing backlog of 910 cases at quarter end.</p>
<p>Between those two grounded pillars, floating bars represent <strong>flows</strong> during the quarter. Teal bars step upward for inflows (+1,440 new cases taking the running balance to 2,140, then +90 reopened cases reaching 2,230), and rust bars step downward for outflows (−1,102 completed cases dropping the running balance to 1,128, then −218 withdrawn cases landing at 910). Thin dashed connectors trace the running balance from the end of one bar to the start of the next so your eye can verify that the bridge closes without a gap.</p>
<p>Notice that the running peak of 2,230 is an accounting subtotal (opening stock plus gross inflows before subtracting closures), not a single day&#39;s physical queue size, because arrivals and completions happen continuously across the quarter. Whenever you filter to a subset of branches whose transfers do not cancel to zero, a floating Net transfers bar appears automatically before the closing stock so the equation still reconciles exactly.</p>
`,"Try to fool yourself":`<p>Leave the closing backlog formatted as a regular floating step—the default behavior in many spreadsheet tools when you forget to mark the final column as a total. Because the running balance after subtracting 218 withdrawn cases already sits at 910, floating the closing stock of 910 on top of it adds the stock onto the flow balance and sends the final bar up to 1,820.</p>
<p>That single mistake literally adds a stock to the flows that created it, doubling the apparent end-of-quarter backlog from 910 to 1,820. A reader glancing at the right edge sees a crisis twice the real size, and the two solid reference levels (700 at the start and 910 at the end) can no longer be compared from a shared zero baseline.</p>
`,Correction:`<p>Anchor both the opening backlog (700) and the closing backlog (910) firmly at zero in solid dark ink, visually setting stocks apart from the floating teal inflows and rust outflows. Keep the value axis grounded at zero so the height of the closing bar is strictly proportional to the opening bar (910 versus 700, a +30% rise).</p>
<p>Verify the reconciliation identity in data processing before drawing a single mark (<code>opening + new + reopened − completed − withdrawn + transfers_net = closing</code>), and label the legend and data table explicitly with stock versus flow kinds. That way, neither a spreadsheet default nor a hasty reader can add the closing balance back into the flows.</p>
`,"Use instead":`<p>Use a stacked bar chart (<code>stacked-bar</code>) when you want to compare branch-by-branch flow totals and composition side by side—for instance, comparing how many cases each branch closed and what share were completed versus withdrawn. Use a treemap (<code>treemap</code>) when the question is strictly part-to-whole composition of one coherent total, such as each branch&#39;s share of the 910-case closing backlog.</p>
<p>Use a diverging change bar (<code>diverging-change-bar</code>) when you only need to compare each branch&#39;s net backlog change (+160 Cedar, +40 Dune, +20 Alder, −10 Birch) without showing the gross inflows and outflows behind it. Use a ranked table (<code>ranked-table</code>) when exact lookup across every branch and column matters most.</p>
`,Reproduce:`<p>Start from <code>chapters/5-where-did-the-total-go/data/backlog-flows.csv</code>. Parse every count as an integer (rejecting empty cells rather than imputing zero), assert that every row satisfies <code>opening_backlog + new_cases + reopened − completed − withdrawn + transfers_net === closing_backlog</code>, and sum across the selected branches.</p>
<h3>D3</h3>
<p>Use <code>renderWaterfallMain</code> in <code>chapters/5-where-did-the-total-go/views.ts</code> together with <code>buildWaterfallSteps</code> in <code>chapters/5-where-did-the-total-go/engine.ts</code>. The pure transform computes <code>[start, end]</code> coordinates for each step (grounding <code>opening</code> and <code>closing</code> at <code>0</code> and floating intermediate flows from the running balance), and the D3 view renders vertical columns above 420 px wide or horizontal rows on narrow screens with dashed connectors and focusable <code>&lt;g&gt;</code> groups.</p>
<h3>Python</h3>
<p>Read <code>backlog-flows.csv</code> with Python&#39;s standard <code>csv.DictReader</code>, verify the stock-and-flow balance for every row, accumulate <code>running = opening</code> across the signed flows (<code>+new_cases</code>, <code>+reopened</code>, <code>-completed</code>, <code>-withdrawn</code>, and <code>transfers_net</code> when non-zero), and assert <code>running == closing</code> before drawing anchored rectangles <code>[0, stock]</code> and floating rectangles <code>[min(start, end), max(start, end)]</code>.</p>
<h3>Excel</h3>
<p>Place the six steps (<code>Opening backlog</code>, <code>New cases</code>, <code>Reopened</code>, <code>Completed</code>, <code>Withdrawn</code>, <code>Closing backlog</code>) in two columns with outflows entered as negative numbers (<code>-1102</code>, <code>-218</code>) and <code>Closing backlog</code> computed via <code>=SUM(B2:B6)</code>. Insert a Waterfall chart, double-click both the <code>Opening backlog</code> and <code>Closing backlog</code> bars, and check <strong>Set as total</strong> on each so Excel grounds both stocks at zero instead of floating the closing balance to 1,820.</p>
`}},{slug:`stacked-bar`,kind:`alternative`,chapter:5,order:2,title:`Stacked bar chart`,question:`How much did each branch contribute to the quarterly flow, and what was the mix?`,aliases:[`Compare branch totals and breakdown together`,`Composition of inflows or outflows by branch`,`Segmented horizontal bar chart`,`Part-to-whole comparison across branches`],shape:`horizontal bars from zero divided into colored segments that sum to a real total`,technicalName:`stacked bar chart`,chart:`stacked-bar`,dataset:`backlog-flows`,requiredFields:[`branch`,`completed`,`withdrawn`,`new_cases`,`reopened`,`opening_backlog`,`closing_backlog`],transformation:`For each branch, sum same-direction flows during the quarter—either outflows (completed + withdrawn) or inflows (new_cases + reopened)—and sort branches descending by that total with ties broken alphabetically.`,flawedExample:`Stacking opening backlog and closing backlog into one bar per branch invents meaningless heights (Cedar 1,080; network 1,610), double-counts lingering cases, and hides Birch's drop from 60 to 50.`,correction:`Stack only mutually exclusive flows of the same direction within one period, and compare opening and closing stocks as unstacked side-by-side bars from a shared zero baseline.`,nearestAlternatives:[`waterfall`,`treemap`,`horizontal-bar`,`dumbbell-plot`],takeaway:`A stacked bar is valid only when the full length of the bar means something—never stack two stock snapshots from different points in time.`,brief:`Draw a horizontal stacked bar chart starting at zero, one row per branch, sorted descending by bar total with alphabetical tie-breaking. Stack only same-direction flows from the same period: completed plus withdrawn (total outflows), with a toggle to new cases plus reopened (total inflows). Place the largest or primary segment against the zero baseline, directly label each bar total at the right, and keep a table of stocks and flows beside the chart. Never stack opening and closing stocks; compare two stock snapshots with unstacked bars or a dumbbell plot.`,sourceNote:`Synthetic branch backlog fixture invented for teaching (chapters/5-where-did-the-total-go/data/backlog-flows.csv). Completed cases (1,102) and new cases (1,440) match the later quarter of data/branches-quarterly.csv.`,synthetic:!0,altText:`A horizontal stacked bar chart of quarterly outflows (completed plus withdrawn), starting at zero and sorted descending, sums to 1,320 closed cases: Cedar 1,072 (900 completed, 172 withdrawn), Alder 110 (95 completed, 15 withdrawn), Dune 95 (75 completed, 20 withdrawn), and Birch 43 (32 completed, 11 withdrawn).`,file:`5-2-stacked-bar.md`,lead:``,sections:{Finding:`<p>All four branches closed 1,320 cases during the quarter—1,102 completed and 218 withdrawn. Cedar handled 81.2% of network closures at 1,072 cases (900 completed and 172 withdrawn), followed by Alder at 110 (95 completed, 15 withdrawn), Dune at 95 (75 completed, 20 withdrawn), and Birch at 43 (32 completed, 11 withdrawn).</p>
<p>The segment mix reveals a sharp contrast that total closures alone would miss. Withdrawn cases make up 13.6% of Alder&#39;s outflows (15 of 110) and 16.0% of Cedar&#39;s (172 of 1,072), compared with 21.1% at Dune (20 of 95) and 25.6% at Birch (11 of 43). Switching the toggle above the chart to inflows shows 1,530 entering cases—Cedar 1,272 (1,200 new, 72 reopened), Dune 110 (100 new, 10 reopened), Alder 105 (100 new, 5 reopened), and Birch 43 (40 new, 3 reopened)—reversing the middle ranking between Dune and Alder.</p>
`,"How to read it":`<p>Each horizontal bar begins at zero and encodes a single branch&#39;s total flow for the quarter, sorted from largest to smallest with ties broken alphabetically. In the default Outflows view, the dark left segment counts completed cases and the rust right segment counts withdrawn cases; because a case cannot be both completed and withdrawn in the same closure event, the segments are mutually exclusive and the full bar length equals total closed cases.</p>
<p>Place the category you most want readers to compare precisely—here, completed cases—against the common zero baseline on the left. Because the right segment starts where the left segment ends, read exact withdrawn counts from the direct labels, tooltips, or underlying table rather than eyeballing segment lengths across rows with very different totals.</p>
`,"Try to fool yourself":`<p>Stack each branch&#39;s opening backlog (start-of-quarter stock) and closing backlog (end-of-quarter stock) into a single horizontal bar. Cedar&#39;s bar stretches to 1,080 (460 + 620), Dune reaches 220 (90 + 130), Alder reaches 200 (90 + 110), and Birch reaches 110 (60 + 50), summing to a network figure of 1,610.</p>
<p>None of those totals represent a real quantity. A case that sat open on day one and remained open on day ninety gets counted twice, inflating Cedar&#39;s actual 620-case backlog into a phantom 1,080-case tower. Worse, because the closing segment floats at the end of the opening segment, a manager scanning the bar lengths cannot tell that Birch actually improved by cutting its backlog from 60 to 50 (−10).</p>
`,Correction:`<p>Keep stacked bars strictly for quantities that belong to the same period and add up to a meaningful total, such as completed plus withdrawn flows (1,320 closed cases) or new plus reopened flows (1,530 entering cases). When you need to compare two stock snapshots—opening backlog versus closing backlog—unstack them into side-by-side horizontal bars that both begin at zero.</p>
<p>In the corrected comparison pane, a hollow bar marks each branch&#39;s opening stock and a solid bar directly beneath it marks the closing stock, paired with the signed net change at the right (+160 at Cedar, +40 at Dune, +20 at Alder, and −10 at Birch). The phantom 1,080 sum vanishes, and Birch&#39;s decline becomes immediately visible.</p>
`,"Use instead":`<p>Use a waterfall chart (<code>waterfall</code>) when you want to explain <em>why</em> the opening stock became the closing stock by showing inflows and outflows step by step. Use a treemap (<code>treemap</code>) when you want every branch&#39;s share of a single whole (such as the 910 open cases at quarter end) visible as proportional areas in one compact rectangle.</p>
<p>Use a dumbbell plot (<code>dumbbell-plot</code>) when comparing two snapshots across branches where the signed gap between before and after matters more than absolute bar length, or a horizontal bar chart (<code>horizontal-bar</code>) when only one metric per branch is needed.</p>
`,Reproduce:`<p>Start from <code>chapters/5-where-did-the-total-go/data/backlog-flows.csv</code>. Verify every row reconciles, then compute each branch&#39;s outflow total (<code>completed + withdrawn</code>) or inflow total (<code>new_cases + reopened</code>) without adding <code>opening_backlog</code> or <code>closing_backlog</code> to any flow. Sort descending by the summed flow, breaking ties alphabetically.</p>
<h3>D3</h3>
<p>Use <code>renderStackedBarMain</code> in <code>chapters/5-where-did-the-total-go/views.ts</code> with <code>buildStackedFlowRows</code> from <code>chapters/5-where-did-the-total-go/engine.ts</code>. The chart maps <code>[0, maxTotal]</code> onto a linear horizontal scale starting at zero and lays consecutive segment rectangles end to end (<code>[0, completed]</code> and <code>[completed, completed + withdrawn]</code>).</p>
<h3>Python</h3>
<p>Read <code>backlog-flows.csv</code> with <code>csv.DictReader</code>, compute <code>total_outflows = completed + withdrawn</code> per branch, sort by <code>(-total_outflows, branch)</code>, and emit horizontal SVG <code>&lt;rect&gt;</code> elements anchored at <code>x = 0</code> for <code>completed</code> and <code>x = scale(completed)</code> for <code>withdrawn</code>. Never pass <code>opening_backlog</code> and <code>closing_backlog</code> into the same stack.</p>
<h3>Excel</h3>
<p>Select <code>branch</code>, <code>completed</code>, and <code>withdrawn</code>, sort the rows descending by a helper column <code>=completed+withdrawn</code> (then ascending by <code>branch</code>), and insert a <strong>2-D Stacked Bar</strong> chart with the horizontal axis minimum locked at <code>0</code>. To compare <code>opening_backlog</code> and <code>closing_backlog</code>, use a <strong>Clustered Bar</strong> chart instead of a stacked bar.</p>
`}},{slug:`treemap`,kind:`alternative`,chapter:5,order:3,title:`Treemap`,question:`How does a single total split across branches and outcomes?`,aliases:[`Proportional area rectangles of a total`,`Share of total backlog or outflows by branch`,`Nested part-to-whole breakdown`,`What share of the whole sits in each group?`],shape:`a rectangle subdivided into nested tiles whose areas are proportional to parts of one whole`,technicalName:`treemap`,chart:`treemap`,dataset:`backlog-flows`,requiredFields:[`branch`,`completed`,`withdrawn`,`closing_backlog`],transformation:`Partition either one coherent flow total (1,320 quarterly outflows nested by branch and outcome: completed versus withdrawn) or one coherent stock snapshot (910 closing backlog cases by branch) using squarified tiling so every tile area equals its exact share of the whole.`,flawedExample:`Packing opening backlog (700), closing backlog (910), inflows (1,530), and outflows (1,320) into one treemap invents a 4,460-case whole and prints nonsense shares such as 20.4% for closing backlog.`,correction:`Restrict the treemap to a single quantity type—either one stock snapshot at a point in time (910 open cases) or same-direction flows over one period (1,320 closed cases)—so every area and percentage belongs to a real whole.`,nearestAlternatives:[`stacked-bar`,`waterfall`,`horizontal-bar`,`ranked-table`],takeaway:`A treemap promises that every rectangle is a piece of the same whole, so mixing stocks and flows inside one outer frame turns every area and percentage into fiction.`,brief:`Draw a squarified treemap whose outer rectangle represents exactly one coherent whole—either quarterly outflows (completed and withdrawn nested inside each branch, summing to 1,320 closed cases) or closing backlog stock (one tile per branch, summing to 910 open cases). State the exact whole and quantity type in the chart header, label tiles with name, count, and share only where they fit without collision, list tiny tiles in a caption and table, and never combine stocks and flows inside the same treemap.`,sourceNote:`Synthetic branch backlog fixture invented for teaching (chapters/5-where-did-the-total-go/data/backlog-flows.csv). Completed cases (1,102) match the later quarter of data/branches-quarterly.csv.`,synthetic:!0,altText:`A two-level treemap of quarterly outflows (1,320 closed cases, split into completed and withdrawn) partitions the rectangle by branch: Cedar 1,072 (81.2%), Alder 110 (8.3%), Dune 95 (7.2%), and Birch 43 (3.3%).`,file:`5-3-treemap.md`,lead:``,sections:{Finding:`<p>When every tile represents a quarterly outflow (1,320 closed cases total), Cedar dominates the rectangle at 81.2% of the entire area (1,072 closed cases: 900 completed and 172 withdrawn). Alder takes 8.3% (110 cases), Dune takes 7.2% (95 cases), and Birch occupies the remaining 3.3% (43 cases).</p>
<p>Switching the toggle to the closing backlog snapshot (910 open cases at quarter end) tells a visibly less concentrated story. Cedar still holds the majority at 68.1% of the open queue (620 cases), yet Dune rises to second place at 14.3% (130 cases), ahead of Alder at 12.1% (110 cases) and Birch at 5.5% (50 cases). Both views are valid treemaps because each stays strictly inside one quantity type: quarterly outflows in the first, and a single point-in-time stock in the second.</p>
`,"How to read it":`<p>The outer frame of a treemap represents 100% of one named total, stated directly above the rectangle. Every nested tile&#39;s area is proportional to its count divided by that whole, so visually comparing two tiles estimates their relative share of the total.</p>
<p>In the default Outflows view, dark outer borders group each branch and split it into light gray completed cases and rust withdrawn cases. Because very small tiles—such as Birch&#39;s 11 withdrawn cases (0.8% of network closures)—cannot hold full multi-line labels without overflowing, their exact values appear on hover, keyboard focus, in the small-tiles footnote below the chart, and in the full table one click away.</p>
`,"Try to fool yourself":`<p>Feed every summary column of the network into one treemap: new cases (1,440), completed cases (1,102), closing backlog (910), opening backlog (700), withdrawn cases (218), and reopened cases (90). The treemap layout obediently fills the outer box and divides every number by their sum, 4,460.</p>
<p>The resulting graphic displays neat percentages—32.3% for new cases, 24.7% for completed, 20.4% for closing backlog, 15.7% for opening backlog, 4.9% for withdrawn, and 2.0% for reopened—that mean nothing at all. Adding two stock snapshots (700 + 910 = 1,610) to inflows (1,530) and outflows (1,320) creates a denominator of 4,460 that no manager could ever define in a sentence, yet the filled rectangle makes those bogus shares look authoritative.</p>
`,Correction:`<p>Remove every incompatible type until the outer box represents one clear, countable whole. In the corrected comparison pane, the treemap holds only the 910 open cases waiting on the final day of the quarter—one stock snapshot divided across Cedar (620, 68.1%), Dune (130, 14.3%), Alder (110, 12.1%), and Birch (50, 5.5%).</p>
<p>Whenever a story involves both stocks and flows, never pack them into one treemap. Use a waterfall chart to bridge opening stock to closing stock through flows, or place two separate, explicitly titled treemaps side by side with no shared outer total.</p>
`,"Use instead":`<p>Use a stacked bar chart (<code>stacked-bar</code>) when precise length comparison across branches matters more than seeing nested hierarchy, because human eyes judge aligned bar lengths more accurately than rectangle areas of different aspect ratios. Use a waterfall chart (<code>waterfall</code>) whenever you need to show positive inflows and negative outflows reconciling an opening stock to a closing stock—a treemap cannot encode negative numbers at all.</p>
<p>Use a horizontal bar chart (<code>horizontal-bar</code>) for a flat one-level breakdown across four to ten categories, or a ranked table (<code>ranked-table</code>) when readers need exact counts for tiny categories like Birch&#39;s 11 withdrawn cases.</p>
`,Reproduce:`<p>Start from <code>chapters/5-where-did-the-total-go/data/backlog-flows.csv</code>. Choose one strictly homogeneous whole: either all rows&#39; <code>closing_backlog</code> (stock total = 910) or all rows&#39; <code>completed</code> and <code>withdrawn</code> outflows (flow total = 1,320). Never include signed values (<code>transfers_net</code>) or mix stock and flow fields in the same hierarchy.</p>
<h3>D3</h3>
<p>Use <code>renderTreemapMain</code> in <code>chapters/5-where-did-the-total-go/views.ts</code> with <code>buildTreemapData</code> from <code>chapters/5-where-did-the-total-go/engine.ts</code>. Build a <code>d3.hierarchy</code>, call <code>.sum()</code> on leaf counts, sort descending with alphabetical tie-breaking, and compute pixel boxes with <code>d3.treemap().tile(d3.treemapSquarify)</code> while suppressing labels inside tiles smaller than 32 × 18 px.</p>
<h3>Python</h3>
<p>Read <code>backlog-flows.csv</code> with <code>csv.DictReader</code>, verify every row reconciles, pick either <code>closing_backlog</code> or <code>(completed, withdrawn)</code> as the sole area metric, compute exact shares <code>value / total</code>, and lay out proportional rectangles with a squarified partition algorithm (never passing negative flows or mixed stock/flow rows).</p>
<h3>Excel</h3>
<p>Place either the branch <code>closing_backlog</code> column (for stock shares) or two columns <code>branch</code> and <code>outcome</code> (<code>Completed</code>, <code>Withdrawn</code>) with counts (for outflow shares) in a clean table, and insert a <strong>Treemap</strong> chart under <strong>Hierarchy Charts</strong>. Add the exact whole and quantity type (<code>Closing backlog: 910 open cases</code>) to the chart title so readers know what 100% of the rectangle represents.</p>
`}},{slug:`how-certain-is-the-estimate`,kind:`chapter-intro`,chapter:6,order:0,title:`How certain is the estimate?`,question:`How certain is the estimate?`,aliases:[`How much should I trust this average?`,`What does the margin of error mean?`,`How different could the next result be?`],trap:`An interval for a mean gets read as individual outcomes.`,nearestAlternatives:[],file:`6-0-intro.md`,lead:``,sections:{"The question":`<p>A survey says Cedar branch scores 6.99 out of 10. Someone asks how sure we are. The honest answer is a range, and there are two quite different ranges hiding behind the question. One says how far the average might be from the truth. The other says how far a single customer is likely to be from the average.</p>
`,"In this chapter":`<p>Three charts that show uncertainty: the interval plot, the shaded band and outcome samples. All three can be drawn correctly, and all three can be drawn so that a reader takes the narrow range for the average as the wide range for people. In the Cedar survey of 400 customers, the 95% interval for the average runs from 6.79 to 7.19, while 95% of individual customers score between 3 and 10. The data is a synthetic survey, labelled as such on every chart, and each entry ends with a real dataset that publishes estimates with confidence intervals.</p>
`}},{slug:`interval-plot`,kind:`model-entry`,chapter:6,order:1,title:`Interval plot`,question:`How certain is each branch's average score?`,aliases:[`What is the margin of error on this average?`,`Are these two averages really different?`,`Confidence interval chart`,`Error bars on a mean`],shape:`a dot on a thick bar, one row per group, with a thin line reaching further out on each side`,technicalName:`interval plot (confidence interval plot)`,chart:`interval-plot`,dataset:`satisfaction-by-branch`,requiredFields:[`respondent_id`,`branch`,`score`],transformation:`For each branch, compute the mean of the individual scores, the 95% t-interval for the mean (mean ± t(0.975, n − 1) × s / √n, with s the sample standard deviation), and the 2.5th to 97.5th percentile of the individual scores; sort branches by mean, descending, ties alphabetical.`,flawedExample:`Only the interval for the average is drawn, under the heading 'Where most customers score' with labels such as 'most customers: 6.8–7.2', so the narrow bar for the mean reads as the range of individual customers.`,correction:`Label the thick bar as the 95% interval for the average, draw the thin line for the range that holds 95% of individual scores on the same axis, and show n beside each branch.`,nearestAlternatives:[`shaded-band`,`outcome-samples`,`strip-plot`,`sorted-dot-plot`],takeaway:`An interval around an average says how well the average is known, not where individual customers fall, so draw both ranges and name them.`,brief:`Draw a horizontal interval plot of survey scores (0 to 10) by branch, one row per branch, sorted by mean descending with ties alphabetical. For each branch show the mean as an open circle, the 95% t-interval for the mean as a thick bar, and the range from the 2.5th to the 97.5th percentile of individual scores as a thin line with end caps, all on one 0 to 10 axis. Label n beside each branch, name both intervals in a key, and print the numbers. Say the data is synthetic. Do not title the chart or the bars as if the interval for the mean described individual customers.`,sourceNote:`Synthetic customer-satisfaction survey invented for teaching (chapters/6-how-certain-is-the-estimate/data/satisfaction.csv): 622 whole-number scores from 0 to 10, with 150 respondents at Alder, 12 at Birch, 400 at Cedar and 60 at Dune. Not real customers.`,synthetic:!0,altText:`An interval plot on a 0 to 10 scale. Alder: average 7.5, 95% interval for the average 7.2 to 7.8, 95% of individual scores 4 to 10. Birch: average 7.3, interval 6.1 to 8.4, scores 5 to 10. Cedar: average 7.0, interval 6.8 to 7.2, scores 3 to 10. Dune: average 6.1, interval 5.5 to 6.7, scores 2 to 10.`,file:`6-1-interval-plot.md`,lead:``,sections:{Finding:`<p>Alder has the highest average, 7.49 from 150 customers, with a 95% interval for the average of 7.22 to 7.77. Birch averages 7.25, but only 12 customers answered, so its interval runs from 6.07 to 8.43. That is about six times as wide as Cedar&#39;s interval of 6.79 to 7.19, which rests on 400 customers. Dune averages 6.08 (5.49 to 6.68).</p>
<p>The intervals for the averages are narrow, but customers are not. At Alder, 95% of individual scores fall between 4 and 10, and at Cedar between 3 and 10. In fact none of Alder&#39;s 150 customers gave a score inside Alder&#39;s interval of 7.22 to 7.77, because scores are whole numbers and no whole number lies in that range. At Cedar, 75 of 400 customers (19%) scored inside the interval for the average.</p>
`,"How to read it":`<p>Each row is one branch, on a shared 0 to 10 axis. The open circle is the average. The thick bar around it is the 95% interval for the average: if we ran the same survey again and again and built an interval each time with this method, about 95% of those intervals would contain the true average. The thin line is a different thing. It runs from the 2.5th to the 97.5th percentile of the individual scores, so it shows where 95% of customers in the sample scored.</p>
<p>The thick bar gets shorter as more customers answer. The thin line does not; it stays about the same width however many people you ask, because customers differ from each other whatever the sample size. Read the bar to judge whether two averages are really different, and read the thin line to judge how much any one customer might differ from the average.</p>
<p>The interval is a t-interval: the mean plus or minus t(0.975, n − 1) times the sample standard deviation divided by √n. The individual range is the empirical percentile range, with no assumption about the shape of the scores.</p>
`,"Try to fool yourself":`<p>Draw only the thick bars, call the chart &quot;Where most customers score&quot;, and label each bar &quot;most customers: 6.8–7.2&quot;. The chart now looks precise and confident, and a reader will tell a manager that Cedar customers score between 6.8 and 7.2. That is wrong. At Cedar, 95% of customers score between 3 and 10, and only 75 of 400 scored inside 6.79 to 7.19.</p>
<p>The same flaw hides the effect of sample size. In the flawed view Birch simply has a longer bar than the others, which can look like Birch customers disagree more. The real reason is that only 12 of them answered.</p>
`,Correction:`<p>Name each mark. The thick bar is &quot;95% interval for the average&quot; and the thin line is &quot;95% of individual scores&quot;, both in a key above the chart and as numbers on each row. Put n under each branch name so the reader can see that Birch&#39;s wide bar comes from 12 respondents. Keep both ranges on the same 0 to 10 axis so the difference in their widths is visible without reading a number.</p>
<p>If a reader will only look at one range, ask what decision hangs on it. Comparing averages between branches calls for the interval for the average. Setting an expectation for a single customer calls for the individual range.</p>
`,"Use instead":`<p>Use a shaded band (<code>shaded-band</code>) when the average changes over time and you want to show the interval along the whole series. Use outcome samples (<code>outcome-samples</code>) when your audience will not read intervals at all and you want them to see how far a result can move. Use a strip plot (<code>strip-plot</code>) to show every individual score and let the reader judge the spread. Use a sorted dot plot (<code>sorted-dot-plot</code>) when the averages alone are the question and uncertainty is not.</p>
`,Reproduce:`<p>Start from <code>chapters/6-how-certain-is-the-estimate/data/satisfaction.csv</code>. For each branch, compute the mean and the sample standard deviation (divide by n − 1) of <code>score</code>, then the half-width t(0.975, n − 1) × s / √n, and the 2.5th and 97.5th percentiles of the scores with linear interpolation. The answer key is <code>data/expected.json</code>, and <code>engine.test.ts</code> proves it from the CSV.</p>
<h3>D3</h3>
<p><code>chapters/6-how-certain-is-the-estimate/views.ts</code> draws the chart with D3 and SVG; <code>renderIntervalPlot</code> is the corrected view and <code>renderIntervalFlawed</code> the misleading one. Use &quot;Chart (SVG)&quot; in the downloads for a standalone file.</p>
<h3>Python</h3>
<p>Compute the same figures with the <code>statistics</code> module for the mean and standard deviation. The standard library has no t quantile, so take it from a t table, or from <code>scipy.stats.t.ppf(0.975, n - 1)</code> if scipy is installed. I have not shipped a Python script for this entry.</p>
<h3>Excel</h3>
<p>With scores in one column per branch, use <code>AVERAGE</code>, <code>STDEV.S</code>, <code>CONFIDENCE.T(0.05, stdev, n)</code> for the half-width of the interval for the average, and <code>PERCENTILE.INC(range, 0.025)</code> and <code>PERCENTILE.INC(range, 0.975)</code> for the individual range (the same interpolation used here). Draw the average as a scatter series and add custom error bars for each range.</p>
`}},{slug:`shaded-band`,kind:`alternative`,chapter:6,order:2,title:`Shaded band`,question:`How uncertain is the average month by month?`,aliases:[`What is the shaded area around the line?`,`Confidence band on a time series`,`How much could the trend be wrong by?`,`Ribbon chart around an average`],shape:`a line running through a shaded ribbon`,technicalName:`confidence band (shaded interval band)`,chart:`shaded-band`,dataset:`satisfaction-monthly`,requiredFields:[`response_id`,`month`,`score`],transformation:`For each of 24 months, compute the mean of the individual scores and its 95% t-interval (mean ± t(0.975, n − 1) × s / √n); draw the means as a line, the intervals as a band joining the monthly limits, and every individual score as a faint dot.`,flawedExample:`A shaded band around the monthly average has no label and no points, so it reads as the range customers' scores fall in, or as the normal swing from month to month.`,correction:`Name the band as the 95% interval for the monthly mean, mark the monthly means, and draw every customer's score under it so the width of the band can be compared with the spread of the dots.`,nearestAlternatives:[`interval-plot`,`outcome-samples`,`line-chart`],takeaway:`A band is only a claim once it has a name; say it is the interval for the monthly mean and show the points it does not contain.`,brief:`Draw a line chart of the monthly mean survey score (0 to 10 axis starting at zero) for 24 months. Add a shaded band for the 95% t-interval for each month's mean, and plot every individual response as a small faint dot, jittered sideways inside its month. Add a key that says: each dot is one customer's score; shaded band is the 95% interval for the monthly mean; line is the monthly mean. Say the data is synthetic. Never draw the band without naming it.`,sourceNote:`Synthetic monthly survey invented for teaching (chapters/6-how-certain-is-the-estimate/data/monthly.csv): 738 whole-number scores from 0 to 10 over 24 months, 24 to 39 responses a month. Not real customers.`,synthetic:!0,altText:`A line chart of monthly customer satisfaction, January 2024 to December 2025, on a 0 to 10 scale. A shaded band marks the 95% interval for each month's average and gray dots mark individual customers, who score anywhere from about 2 to 10. In December 2025 the average is 7.5 with an interval of 6.7 to 8.3.`,file:`6-2-shaded-band.md`,lead:``,sections:{Finding:`<p>Over 24 months the monthly average moves between 5.60 (July 2024, interval 4.88 to 6.32) and 7.63 (March 2024). In December 2025 the average is 7.50 from 28 responses, with a 95% interval for the monthly average of 6.72 to 8.28. In that same month, 95% of individual customers scored between 3.68 and 10.</p>
<p>The band is much narrower than the spread of customers. Of the 738 responses, only 222 (30%) fall inside the band for their own month. The other 70% sit above or below it.</p>
`,"How to read it":`<p>The line joins the monthly averages. The shaded band is the 95% interval for each month&#39;s average: it shows how far that month&#39;s average might be from the true value for that month, given the number of people who answered. The dots are the customers themselves. A month with fewer responses, such as March 2024 with 24, gets a wider band than a month with more.</p>
<p>The band does not say where next month&#39;s average will land, and it does not say where an individual customer will score. Notice also that the bands for neighbouring months overlap a lot. A month whose band does not touch another month&#39;s band is a better candidate for a real change than one that only moves the line.</p>
`,"Try to fool yourself":`<p>Draw the band with no key and no dots. The chart looks like a clean trend line inside a tidy envelope, and most readers take the envelope for &quot;the range scores usually fall in&quot;, or for ordinary month-to-month variation. Both readings are wrong. The envelope is a statement about how well each monthly average is known, and 70% of customers sit outside it.</p>
<p>Removing the dots also removes the only evidence that customers disagree with each other. With the dots gone, every month looks like a small, orderly range around the average.</p>
`,Correction:`<p>Say what the band is, in words next to the chart: &quot;shaded band: 95% interval for the monthly mean&quot;. Mark each monthly mean with a dot on the line, and draw every individual score as a faint dot under the band. Now the reader sees two things at once: the band, which is narrow because it describes the average, and the cloud of dots, which is wide because it describes people.</p>
<p>Keep the axis from 0 to 10 in both views so the band is not stretched to look dramatic or squeezed to look reassuring.</p>
`,"Use instead":`<p>Use an interval plot (<code>interval-plot</code>) when you are comparing groups at one point in time rather than following a series. Use outcome samples (<code>outcome-samples</code>) when the question is what a future result might look like. Use a line chart (<code>line-chart</code>) when uncertainty is not part of the question and the series alone is enough.</p>
`,Reproduce:`<p>Start from <code>chapters/6-how-certain-is-the-estimate/data/monthly.csv</code>. Group <code>score</code> by <code>month</code>, compute the mean, sample standard deviation and n, then the half-width t(0.975, n − 1) × s / √n. Draw the area between mean minus and plus the half-width, the line through the means, and the raw scores as dots. The answer key is <code>data/expected.json</code>, proved by <code>engine.test.ts</code>.</p>
<h3>D3</h3>
<p><code>chapters/6-how-certain-is-the-estimate/views.ts</code>: <code>renderShadedBand</code> is the corrected view and <code>renderBandFlawed</code> the misleading one, built with <code>d3.area</code> and <code>d3.line</code>.</p>
<h3>Python</h3>
<p>The standard library gives the mean and standard deviation per month. For the t quantile use a table or <code>scipy.stats.t.ppf(0.975, n - 1)</code>. No Python script is shipped for this entry.</p>
<h3>Excel</h3>
<p>Add columns for each month&#39;s <code>AVERAGE</code>, <code>CONFIDENCE.T(0.05, STDEV.S(...), COUNT(...))</code>, lower limit and upper limit. Plot a line chart for the average and a stacked area chart for the band, with the lower limit as an unfilled base series and the difference as the filled one.</p>
`}},{slug:`outcome-samples`,kind:`alternative`,chapter:6,order:3,title:`Outcome samples`,question:`What could the next result actually look like?`,aliases:[`How different could a repeat survey be?`,`Hypothetical outcome plot`,`Show me possible outcomes instead of an interval`,`How much does the result bounce around?`],shape:`a grid of small panels, each with a few dots on a short scale`,technicalName:`outcome samples (static hypothetical outcome plot, small multiples of resamples)`,chart:`outcome-samples`,dataset:`satisfaction-by-branch`,requiredFields:[`respondent_id`,`branch`,`score`],transformation:`For Birch, draw 20 repeat surveys of 12 customers by resampling the 12 observed scores with replacement (a bootstrap) using a seeded generator (mulberry32, seed 2026), and show each survey's scores and mean in its own panel on a shared 0 to 10 scale.`,flawedExample:`One typical repeat survey is drawn on its own and called the outcome, so a single number looks like the prediction and the way it could have turned out differently is gone.`,correction:`Show all 20 repeat surveys side by side on the same scale, mark each one's mean and the observed mean, and note that the panels are resamples.`,nearestAlternatives:[`interval-plot`,`shaded-band`,`small-multiples`],takeaway:`A single sampled outcome hides the spread; show many draws together and let the reader see how far the result moves.`,brief:`Draw a grid of 20 small panels, 5 across on a wide screen and 4 across on a phone. Each panel is one hypothetical repeat survey of 12 customers, resampled with replacement from the 12 observed scores of one branch with a seeded generator, so the picture is the same every time. Show each survey's 12 scores as stacked dots on a shared 0 to 10 scale, mark its mean with a triangle and print the mean, and draw one dashed line at the observed mean across all panels. Number the panels. Say what is resampled and that the data is synthetic. Never draw only one panel.`,sourceNote:`Synthetic customer-satisfaction survey invented for teaching (chapters/6-how-certain-is-the-estimate/data/satisfaction.csv); Birch's 12 scores are resampled with seed 2026. The draws are simulated, not new data.`,synthetic:!0,altText:`Twenty small panels, each a hypothetical repeat survey of 12 Birch customers scored 0 to 10. The mean of each survey runs from 6.5 to 7.8, around the observed mean of 7.25.`,file:`6-3-outcome-samples.md`,lead:``,sections:{Finding:`<p>Birch branch has 12 survey scores with a mean of 7.25. In 20 simulated repeat surveys of 12 customers, resampled from those scores, the survey mean runs from 6.5 to 7.75, and 6 of the 20 come out below 7.0. Draw number 9, closest to the middle of the 20 means, has a mean of 7.33.</p>
<p>The point is how much the result moves, not which draw is right. A single survey of 12 customers can easily show a Birch average of 6.5 or of 7.75 even if nothing about the branch has changed.</p>
`,"How to read it":`<p>Each panel is one pretend repeat of the survey. The dots are the 12 scores in that panel, stacked where several customers gave the same score. The triangle under the axis marks that survey&#39;s mean, and the number at the top right prints it. The dashed line marks the mean we actually observed, 7.25, so you can see how far each panel&#39;s mean lands from it.</p>
<p>The panels are not forecasts and they are not new data. They are made by drawing 12 scores, with replacement, from the 12 Birch scores we have, using a fixed random seed so the chart looks the same every time. Because they come from only 12 scores, they inherit whatever is odd about that sample. They show how much a survey of this size bounces around; they cannot show what a better sample would find.</p>
`,"Try to fool yourself":`<p>Draw one panel, the typical one, and call it the outcome. A reader sees a tidy row of dots and a mean of 7.3 and takes the number as settled. There is nothing to say that the same survey, run again, would have given 6.5 or 7.75.</p>
<p>A single draw is also easy to cherry-pick. Choose a different seed and the lone panel changes, and the headline with it. Only the full set stops the picture from depending on which one you happened to show.</p>
`,Correction:`<p>Show all 20 draws together, in a grid on one shared 0 to 10 scale, numbered, with each draw&#39;s mean printed and the observed mean as one dashed line running through every panel. The reader sees means above and below the line, six draws under 7.0, and no single panel that stands for the lot.</p>
<p>Say in the caption what is being resampled and why the picture is repeatable. Twenty panels is enough to show the spread without needing a statistics course; for a very small group, such as Birch&#39;s 12, it is more honest than a single number.</p>
`,"Use instead":`<p>Use an interval plot (<code>interval-plot</code>) when readers are comfortable with intervals and need exact limits. Use a shaded band (<code>shaded-band</code>) for a series over time. Use small multiples (<code>small-multiples</code>) when the panels are different groups rather than different draws of the same one.</p>
`,Reproduce:`<p>Start from <code>chapters/6-how-certain-is-the-estimate/data/satisfaction.csv</code> and take the 12 Birch scores. Seed a mulberry32 generator with 2026. For each of 20 draws, pick 12 scores by taking <code>values[floor(random() * 12)]</code> twelve times, then compute each draw&#39;s mean. The answer key is <code>data/expected.json</code>, proved by <code>engine.test.ts</code>.</p>
<h3>D3</h3>
<p><code>chapters/6-how-certain-is-the-estimate/views.ts</code>: <code>renderOutcomeSamples</code> is the corrected view and <code>renderOutcomeFlawed</code> the misleading one. The generator and resampling are in <code>engine.ts</code>.</p>
<h3>Python</h3>
<p>Python&#39;s <code>random.Random(2026)</code> gives a different sequence from mulberry32, so a Python version will draw different panels with the same method and the same kind of spread. No Python script is shipped for this entry.</p>
<h3>Excel</h3>
<p>Use <code>INDEX(range, RANDBETWEEN(1, 12))</code> twelve times per draw and <code>AVERAGE</code> for each draw&#39;s mean. Excel cannot seed <code>RANDBETWEEN</code>, so paste the values once you have a set you want to keep, or the chart will change each time the sheet recalculates.</p>
`}},{slug:`comparison-gallery`,kind:`chapter-intro`,chapter:7,order:0,title:`Twenty ways to look at the same months`,question:`Which view fits the question I am asking?`,aliases:[`Which chart should I use for monthly branch data?`,`How do I compare branches over time?`,`Alternate encodings of the same data`],trap:`Every view states its aggregation; when a view hides it, a pooled rate gets read as an average of rates.`,nearestAlternatives:[],file:`7-0-intro.md`,lead:``,sections:{"The question":`<p>The same four branches, the same six months, twenty different pictures. This gallery shows how the choice of view changes which claim is easy to check: who leads, who changed, when it happened, where the total went, and how far each branch sits from its target.</p>
<p>The data is a synthetic monthly extension of the branch fixture from chapter 1. Each quarter is split across three months, and the split is invented. The quarterly totals are preserved exactly, so the quarterly numbers here match chapter 2. No individual case is invented. Every branch also has a monthly target, and every branch belongs to one of two regions, North or South.</p>
`,"In this chapter":`<p>Every card carries a plain line saying how its numbers were made. The rule behind all of them is the one from chapter 1: a rate is completed divided by eligible, and a group rate (a region, a quarter, all branches) is the sum of completed divided by the sum of eligible. It is never an average of branch percentages. A pooled rate per region per month is therefore the region&#39;s total completions over the region&#39;s total eligible cases.</p>
<p>The branch filter above the cards applies to every view. A branch keeps the same line style, marker and fill whichever branches are on screen, so you can follow one branch from card to card. Colour is not the only cue: the identity marks work in grayscale, and branches are labelled directly.</p>
<p>Some views change the aggregation without changing the data, and the label tells you which. A rank chart keeps only the order, so it cannot say how far apart two branches are. A stacked bar of counts is dominated by the largest branch, Cedar, which is why a 100% stacked view and a rate view sit beside it. Small multiples give each branch its own panel, and the cards that use their own scale say so.</p>
<p>The gallery cannot answer two kinds of question. It has no individual cases, so it cannot show how typical an average is or how the values are spread (chapter 4). It has no sampling model, so it cannot say how certain a rate is (chapter 6). Those chapters use their own fixtures, and no view here pretends otherwise.</p>
`}}],unwritten:[]},TS=new Set(wS.unwritten),ES=wS.entries.find(e=>e.kind===`chapter-opening`),eC=new Map(wS.entries.map(e=>[e.slug,e])),tC=Object.assign({"../chapters/1-who-leads/kit-existing.ts":u_,"../chapters/1-who-leads/kit.ts":T_,"../chapters/2-who-changed/kit-existing.ts":x0,"../chapters/2-who-changed/kit.ts":cv,"../chapters/3-when-did-it-happen/kit.ts":s2,"../chapters/4-how-typical-is-the-average/kit.ts":m3,"../chapters/5-where-did-the-total-go/kit.ts":s8,"../chapters/6-how-certain-is-the-estimate/kit.ts":a7,"../chapters/7-comparison-gallery/kit.ts":SS});function nC(){let e=new Map;for(let[t,n]of Object.entries(tC).sort(([e],[t])=>e.localeCompare(t))){let r=n.default;if(!r||typeof r.chapter!=`number`||!Array.isArray(r.entries)){console.warn(`[kits] ${t} has no ChapterKit default export; skipped.`);continue}let i=e.get(r.chapter);i?(i.entries.push(...r.entries),i.real??=r.real,i.stateBar??=r.stateBar,i.gallery??=r.gallery):e.set(r.chapter,{...r,entries:[...r.entries]})}return e}var rC=e=>e.replace(/-/g,` `).replace(/^./,e=>e.toUpperCase()),iC=function(){let e=nC(),t=new Set(e.keys());for(let e of wS.entries)e.chapter>=1&&t.add(e.chapter);let n=new Map;for(let t of e.values())for(let e of t.entries)n.set(e.slug,e);let r=new Set(wS.entries.map(e=>e.slug));for(let[t,n]of e)for(let e of n.entries)r.has(e.slug)||console.warn(`[kits] chapter ${t}: kit entry "${e.slug}" has no book entry; not rendered.`);return[...t].sort((e,t)=>e-t).map(t=>{let r=e.get(t),i=wS.entries.find(e=>e.kind===`chapter-intro`&&e.chapter===t),a=wS.entries.filter(e=>e.chapter===t&&(e.kind===`model-entry`||e.kind===`alternative`)).sort((e,t)=>e.order-t.order).map(e=>({book:e,kit:n.get(e.slug)})),o=r?.slug??i?.slug??`chapter-${t}`;return{chapter:t,slug:o,intro:i,title:i?.title??rC(o),question:i?.question??``,entries:a,kit:r}})}();export{D as C,eo as S,pm as _,xg as a,A as b,L as c,Ch as d,Sh as f,dm as g,hm as h,TS as i,dg as l,yh as m,iC as n,_g as o,bh as p,ES as r,R as s,eC as t,tg as u,em as v,bp as x,j as y};