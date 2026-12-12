import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X as w,Y as T,Z as E,_ as D,a as ee,b as O,c as te,d as ne,et as re,f as ie,g as ae,h as k,i as A,j as oe,k as se,l as ce,m as le,n as ue,o as de,p as fe,q as pe,r as me,s as he,t as ge,u as _e,v as ve,w as ye,x as be,y as xe,z as Se}from"./mosaic-canvas-card.js";var j=(e,t=0,n=1)=>e>n?n:e<t?t:e,M=(e,t=0,n=10**t)=>Math.round(n*e)/n,Ce=e=>je(we(e)),we=e=>(e[0]===`#`&&(e=e.substring(1)),e.length<6?{r:parseInt(e[0]+e[0],16),g:parseInt(e[1]+e[1],16),b:parseInt(e[2]+e[2],16),a:e.length===4?M(parseInt(e[3]+e[3],16)/255,2):1}:{r:parseInt(e.substring(0,2),16),g:parseInt(e.substring(2,4),16),b:parseInt(e.substring(4,6),16),a:e.length===8?M(parseInt(e.substring(6,8),16)/255,2):1}),Te=e=>Ae(Oe(e)),Ee=({h:e,s:t,v:n,a:r})=>{let i=(200-t)*n/100;return{h:M(e),s:M(i>0&&i<200?t*n/100/(i<=100?i:200-i)*100:0),l:M(i/2),a:M(r,2)}},De=e=>{let{h:t,s:n,l:r}=Ee(e);return`hsl(${t}, ${n}%, ${r}%)`},Oe=({h:e,s:t,v:n,a:r})=>{e=e/360*6,t/=100,n/=100;let i=Math.floor(e),a=n*(1-t),o=n*(1-(e-i)*t),s=n*(1-(1-e+i)*t),c=i%6;return{r:M([n,o,a,a,s,n][c]*255),g:M([s,n,n,o,a,a][c]*255),b:M([a,a,s,n,n,o][c]*255),a:M(r,2)}},ke=e=>{let t=e.toString(16);return t.length<2?`0`+t:t},Ae=({r:e,g:t,b:n,a:r})=>{let i=r<1?ke(M(r*255)):``;return`#`+ke(e)+ke(t)+ke(n)+i},je=({r:e,g:t,b:n,a:r})=>{let i=Math.max(e,t,n),a=i-Math.min(e,t,n),o=a?i===e?(t-n)/a:i===t?2+(n-e)/a:4+(e-t)/a:0;return{h:M(60*(o<0?o+6:o)),s:M(i?a/i*100:0),v:M(i/255*100),a:r}},Me=(e,t)=>{if(e===t)return!0;for(let n in e)if(e[n]!==t[n])return!1;return!0},Ne=(e,t)=>e.toLowerCase()===t.toLowerCase()||Me(we(e),we(t)),Pe={},Fe=e=>{let t=Pe[e];return t||(t=document.createElement(`template`),t.innerHTML=e,Pe[e]=t),t},Ie=(e,t,n)=>{e.dispatchEvent(new CustomEvent(t,{bubbles:!0,detail:n}))},N=!1,Le=e=>`touches`in e,Re=e=>N&&!Le(e)?!1:(N||=Le(e),!0),ze=(e,t)=>{let n=Le(t)?t.touches[0]:t,r=e.el.getBoundingClientRect();Ie(e.el,`move`,e.getMove({x:j((n.pageX-(r.left+window.pageXOffset))/r.width),y:j((n.pageY-(r.top+window.pageYOffset))/r.height)}))},Be=(e,t)=>{let n=t.keyCode;n>40||e.xy&&n<37||n<33||(t.preventDefault(),Ie(e.el,`move`,e.getMove({x:n===39?.01:n===37?-.01:n===34?.05:n===33?-.05:n===35?1:n===36?-1:0,y:n===40?.01:n===38?-.01:0},!0)))},Ve=class{constructor(e,t,n,r){let i=Fe(`<div role="slider" tabindex="0" part="${t}" ${n}><div part="${t}-pointer"></div></div>`);e.appendChild(i.content.cloneNode(!0));let a=e.querySelector(`[part=${t}]`);a.addEventListener(`mousedown`,this),a.addEventListener(`touchstart`,this),a.addEventListener(`keydown`,this),this.el=a,this.xy=r,this.nodes=[a.firstChild,a]}set dragging(e){let t=e?document.addEventListener:document.removeEventListener;t(N?`touchmove`:`mousemove`,this),t(N?`touchend`:`mouseup`,this)}handleEvent(e){switch(e.type){case`mousedown`:case`touchstart`:if(e.preventDefault(),!Re(e)||!N&&e.button!=0)return;this.el.focus(),ze(this,e),this.dragging=!0;break;case`mousemove`:case`touchmove`:e.preventDefault(),ze(this,e);break;case`mouseup`:case`touchend`:this.dragging=!1;break;case`keydown`:Be(this,e)}}style(e){e.forEach((e,t)=>{for(let n in e)this.nodes[t].style.setProperty(n,e[n])})}},He=class extends Ve{constructor(e){super(e,`hue`,`aria-label="Hue" aria-valuemin="0" aria-valuemax="360"`,!1)}update({h:e}){this.h=e,this.style([{left:`${e/360*100}%`,color:De({h:e,s:100,v:100,a:1})}]),this.el.setAttribute(`aria-valuenow`,`${M(e)}`)}getMove(e,t){return{h:t?j(this.h+e.x*360,0,360):360*e.x}}},Ue=class extends Ve{constructor(e){super(e,`saturation`,`aria-label="Color"`,!0)}update(e){this.hsva=e,this.style([{top:`${100-e.v}%`,left:`${e.s}%`,color:De(e)},{"background-color":De({h:e.h,s:100,v:100,a:1})}]),this.el.setAttribute(`aria-valuetext`,`Saturation ${M(e.s)}%, Brightness ${M(e.v)}%`)}getMove(e,t){return{s:t?j(this.hsva.s+e.x*100,0,100):e.x*100,v:t?j(this.hsva.v-e.y*100,0,100):Math.round(100-e.y*100)}}},We=`:host{display:flex;flex-direction:column;position:relative;width:200px;height:200px;user-select:none;-webkit-user-select:none;cursor:default}:host([hidden]){display:none!important}[role=slider]{position:relative;touch-action:none;user-select:none;-webkit-user-select:none;outline:0}[role=slider]:last-child{border-radius:0 0 8px 8px}[part$=pointer]{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;display:flex;place-content:center center;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}[part$=pointer]::after{content:"";width:100%;height:100%;border-radius:inherit;background-color:currentColor}[role=slider]:focus [part$=pointer]{transform:translate(-50%,-50%) scale(1.1)}`,Ge=`[part=hue]{flex:0 0 24px;background:linear-gradient(to right,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red 100%)}[part=hue-pointer]{top:50%;z-index:2}`,Ke=`[part=saturation]{flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,rgba(255,255,255,0));box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}[part=saturation-pointer]{z-index:3}`,qe=Symbol(`same`),Je=Symbol(`color`),Ye=Symbol(`hsva`),Xe=Symbol(`update`),Ze=Symbol(`parts`),Qe=Symbol(`css`),$e=Symbol(`sliders`),et=class extends HTMLElement{static get observedAttributes(){return[`color`]}get[Qe](){return[We,Ge,Ke]}get[$e](){return[Ue,He]}get color(){return this[Je]}set color(e){if(!this[qe](e)){let t=this.colorModel.toHsva(e);this[Xe](t),this[Je]=e}}constructor(){super();let e=Fe(`<style>${this[Qe].join(``)}</style>`),t=this.attachShadow({mode:`open`});t.appendChild(e.content.cloneNode(!0)),t.addEventListener(`move`,this),this[Ze]=this[$e].map(e=>new e(t))}connectedCallback(){if(this.hasOwnProperty(`color`)){let e=this.color;delete this.color,this.color=e}else this.color||=this.colorModel.defaultColor}attributeChangedCallback(e,t,n){let r=this.colorModel.fromAttr(n);this[qe](r)||(this.color=r)}handleEvent(e){let t=this[Ye],n={...t,...e.detail};this[Xe](n);let r;!Me(n,t)&&!this[qe](r=this.colorModel.fromHsva(n))&&(this[Je]=r,Ie(this,`color-changed`,{value:r}))}[qe](e){return this.color&&this.colorModel.equal(e,this.color)}[Xe](e){this[Ye]=e,this[Ze].forEach(t=>t.update(e))}},tt={defaultColor:`#000`,toHsva:Ce,fromHsva:({h:e,s:t,v:n})=>Te({h:e,s:t,v:n,a:1}),equal:Ne,fromAttr:e=>e},nt=class extends et{get colorModel(){return tt}},rt=/^(entity|entity_id|entities|device_id|area_id)$|_entity$/,it=e=>typeof e==`string`&&e.startsWith(`virtual:`);function at(e){if(Array.isArray(e))return e.map(e=>at(e));if(typeof e!=`object`||!e)return e;let t={};for(let[n,r]of Object.entries(e))rt.test(n)?it(r)?t[n]=r:Array.isArray(r)&&r.some(it)&&(t[n]=r.filter(it)):t[n]=n===`inputs`&&Array.isArray(r)&&r.every(e=>typeof e==`string`)?r.filter(it):at(r);return t}function ot(e,t,n={}){let{type:r,...i}=e;return{ec_template:!0,version:1,card_version:me,name:t.trim()||`Mosaic Canvas Template`,exported:new Date().toISOString(),config:n.includeEntities===!1?at(i):i}}function st(e){let t=JSON.stringify(e,null,2),n=new Blob([t],{type:`application/json`}),r=URL.createObjectURL(n),i=document.createElement(`a`);i.href=r,i.download=`${e.name.replace(/[^a-z0-9]+/gi,`_`).toLowerCase()}.json`,document.body.appendChild(i),i.click(),document.body.removeChild(i),URL.revokeObjectURL(r)}function ct(e){let t;try{t=JSON.parse(e)}catch{return{template:null,error:`Invalid JSON — could not parse file.`}}if(typeof t!=`object`||!t||!t.ec_template)return{template:null,error:`Not a valid Mosaic Canvas template file.`};let n=t;return typeof n.version==`number`?n.version>1?{template:null,error:`Template schema v${n.version} is newer than this card supports (v1). Update the card first.`}:{template:n,error:null}:{template:null,error:`Template is missing a version number.`}}function lt(e,t){return{type:t,...e.config}}function ut(e,t){return{mosaic_control_variants:!0,version:1,card_version:me,name:t.trim()||`Mosaic Control Variants`,exported:new Date().toISOString(),variants:e}}function dt(e){let t=new Blob([JSON.stringify(e,null,2)],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=`${e.name.replace(/[^a-z0-9]+/gi,`_`).toLowerCase()}.json`,document.body.appendChild(r),r.click(),document.body.removeChild(r),URL.revokeObjectURL(n)}function ft(e){let t;try{t=JSON.parse(e)}catch{return{pack:null,error:`File is not valid JSON.`}}if(typeof t!=`object`||!t)return{pack:null,error:`File is not a control variant pack.`};let n=t;return n.mosaic_control_variants===!0?typeof n.version!=`number`||n.version>1?{pack:null,error:`Pack was made by a newer Mosaic version (schema ${String(n.version)}). Update the card first.`}:typeof n.variants!=`object`||n.variants===null?{pack:null,error:`Pack contains no variants.`}:{pack:{mosaic_control_variants:!0,version:n.version,card_version:n.card_version??`unknown`,name:n.name?.trim()||`Imported variants`,exported:n.exported??``,variants:n.variants},error:null}:{pack:null,error:`File is not a control variant pack. (Card layouts use Import Template instead.)`}}function pt(e){if(typeof e!=`object`||!e)return!1;let t=e;return typeof t.id==`string`&&t.id.length>0&&typeof t.label==`string`&&t.label.length>0}function mt(e,t){let n={...e},r=0,i=0;for(let e of f){let a=(t.variants[e]??[]).filter(pt);if(!a.length)continue;let o=[...n[e]??[]],s=new Set([...ee(e).map(e=>e.id),...o.map(e=>e.id)]);for(let e of a){let t=e.id;if(s.has(t)){let n=ie(e.id),r=2;for(;s.has(`${n}_${r}`);)r++;t=`${n}_${r}`,i++}s.add(t),o.push({...e,id:t}),r++}n[e]=o}return{merged:n,added:r,renamed:i}}var ht=[{id:`popover-ref`,label:`Dangling popover actions`,hint:`Open Popover pointing at a card that no longer exists`,icon:`mdi:picture-in-picture-bottom-right`},{id:`flow-endpoint`,label:`Broken flow endpoints`,hint:`Flow point anchored to a removed card`,icon:`mdi:chart-timeline-variant`},{id:`no-write-target`,label:`Nowhere to write`,hint:`A value is set, but there is no entity to write it to`,icon:`mdi:pencil-off-outline`},{id:`entity`,label:`Missing entities`,hint:`Entity not present in Home Assistant`,icon:`mdi:database-off-outline`},{id:`virtual-ref`,label:`Dangling virtual entities`,hint:`A virtual: reference with no matching virtual entity`,icon:`mdi:memory`},{id:`unreachable-key`,label:`Not editable here`,hint:`Set in YAML — this editor offers no screen for it`,icon:`mdi:code-braces`},{id:`unpickable-value`,label:`Value not offered`,hint:`Legal in YAML but absent from this editor's picker`,icon:`mdi:format-list-bulleted-type`},{id:`grid-placement`,label:`Grid placement problems`,hint:`A field outside its card's cells, or sharing one`,icon:`mdi:view-grid-outline`}],gt=ht.reduce((e,t)=>(e[t.id]=t.icon,e),{}),_t={card:[`id`,`fields`,`position`,`group`],extCard:[`id`,`fields`],field:[`id`,`type`,`variant`,`svg`,`shape`,`display_name`,`column`,`column_end`,`row`,`row_end`,`time_until_layout`,`entity`,`attribute`],zone:[`id`],flow:[`id`,`points`],emb:[`id`,`group`],virtual:[`id`,`inputs`]},vt=[`tap_action`,`hold_action`,`double_tap_action`],yt={tap_action:`Tap action`,hold_action:`Hold action`,double_tap_action:`Double-tap action`},bt=A;function xt(e,t){return e===`field`?v(t.type)?[..._t.field,...bt]:_t.field:_t[e]}function St(e){return xt(`field`,e)}var Ct=`virtual:`;function P(e){return t=>{let n=e.get(t);return n?{key:t,label:n}:{key:t}}}function wt(e,t,n){let r=[],i=[],a=[`Global Defaults and the config root are not scanned for keys this editor cannot reach — their override badges cover that ground instead.`,`Grid placement is checked for cells outside the card and for two fields sharing one. Whether a field is too big for its cell is not checked — that depends on the rendered text, which this screen cannot measure.`],o=[...new Set(Object.values(n.offered).flatMap(e=>Object.keys(e??{})))].sort();if(o.length&&a.push(`Picker values are verified for ${o.join(`, `)}. Other dropdowns build their option list inline and are not checked.`),!e)return{issues:r,skipped:i,coverage:a};let c=e.cards??[],l=e.extended_cards??[],u=e.embedded_cards??[],f=e.zones??[],p=e.flows??[],h=e.virtuals??[],g=new Set(c.map(e=>e.id)),_=new Set(l.map(e=>e.id)),y=new Set(h.map(e=>e.id)),b=new Set(e.health_ignore??[]),x=t?.states;x||i.push({check:`entity`,reason:`Home Assistant state is not available to the editor yet, so entity references were not verified.`});let S=e=>{let t=`${e.check}|${e.ref}|${e.slot}`;r.push({id:t,check:e.check,severity:e.severity,where:e.where,detail:e.detail,icon:gt[e.check],ignored:b.has(t),...e.target?{target:e.target}:{},...e.removal?{removal:e.removal}:{}})},C=(e,t)=>{if(e){if(e.startsWith(Ct)){let n=e.slice(8);y.has(n)||S({check:`virtual-ref`,severity:`error`,ref:t.ref,slot:t.slot,where:t.where,detail:`${t.label} points at virtual entity “${n}”, which is not in the Virtual Entities list.`,target:t.target})}else x&&(x[e]||S({check:`entity`,severity:`error`,ref:t.ref,slot:t.slot,where:t.where,detail:`${t.label} is set to “${e}”, which does not exist in Home Assistant.`,target:t.target}))}},w=(e,t)=>{for(let n of vt){let r=e[n];if(!r)continue;let i=yt[n],a=`${t.slotPfx??``}${n}`;r.action===`open-extended`&&(r.extended_card_id?_.has(r.extended_card_id)||S({check:`popover-ref`,severity:`error`,ref:t.ref,slot:a,where:t.where,detail:`${i} opens popover card “${r.extended_card_id}”, which is not in the Popover Cards list.`,target:t.target}):S({check:`popover-ref`,severity:`error`,ref:t.ref,slot:a,where:t.where,detail:`${i} opens a popover card but names none.`,target:t.target}));let o=[];r.entity&&o.push(r.entity);let s=r.target?.entity_id;typeof s==`string`?o.push(s):Array.isArray(s)&&o.push(...s.filter(e=>typeof e==`string`)),o.forEach((e,n)=>C(e,{ref:t.ref,slot:`${a}.entity.${n}`,label:`${i} entity`,where:t.where,target:t.target}))}},T=e=>{let t=xt(e.kind,e.item),r=n.offered[e.kind],i=P(e.screens.labels);for(let[n,a]of Object.entries(e.item)){if(a===void 0)continue;let o=e.screens.slots.get(n);if(o===void 0){if(t.includes(n))continue;S({check:`unreachable-key`,severity:`info`,ref:e.ref,slot:n,where:e.where,detail:`“${n}” is set in the YAML but no screen in this editor can show or change it.`,target:e.base,removal:e.removal(n)});continue}let s=r?.[n];s&&typeof a==`string`&&a!==``&&!s.includes(a)&&S({check:`unpickable-value`,severity:`info`,ref:e.ref,slot:n,where:e.where,detail:`“${n}” is “${a}”, which this editor's picker does not offer — it can only be changed in YAML.`,target:{...e.base,path:[...e.base.path,i(o)]},removal:e.removal(n)})}},E=(e,t,r,i,a,o)=>{let s=e===`popover`,c=s?`egs`:`gs`,l=s?`eopt`:`opt`,u=s?`xfield`:`field`;o.forEach(o=>{let d=n.fieldName(o),f=`${t} › ${a} › ${d}`,p=`${u}:${i}/${o.id}`,h={key:`field:${o.id}`,label:d},g=n.screens(`field`,o),_=P(g.labels),y=(...t)=>({tab:`cards`,panel:e,path:[r,h,...t]}),b=v(o.type),x=_(b?`fsec:control`:`fsec:source`);C(o.entity,{ref:p,slot:`entity`,label:`Entity`,where:f,target:y(x)});for(let[e,t]of[[`charging_entity`,`Charging entity`],[`tank_pct_entity`,`Tank % entity`],[`tank_volume_entity`,`Tank volume entity`],[`tank_capacity_entity`,`Tank capacity entity`]])C(o[e],{ref:p,slot:e,label:t,where:f,target:y(_(`fsec:source`))});(m(o)?[]:o.graph_series??[]).forEach((e,t)=>{let n=e.label||e.entity||`Series ${t+1}`;C(e.entity,{ref:p,slot:`graph_series.${t}.entity`,label:`Series entity`,where:`${f} › ${n}`,target:y(_(`fsec:series`),{key:`${c}:${t}`,label:n})})}),(o.options??[]).forEach((e,t)=>{let n=e.label||e.value||`Option ${t+1}`,r=`${f} › ${n}`,i=y(_(`fsec:options`),{key:`${l}:${t}`,label:n});C(e.entity,{ref:p,slot:`options.${t}.entity`,label:`Option entity`,where:r,target:i}),w(e,{ref:p,where:r,target:i,slotPfx:`options.${t}.`})});for(let e of[`left`,`center`,`right`])C(o.slider_labels?.[e]?.entity,{ref:p,slot:`slider_labels.${e}.entity`,label:`${e} track label entity`,where:f,target:y(_(`fsec:sliderpoints`))});if(w(o,{ref:p,where:f,target:y(_(b?`fsec:control`:`fsec:actions`))}),!o.entity){let e=(o.options??[]).filter(e=>(e.value??``)!==``&&(o.type===`dropdown`||!e.entity)&&(o.type!==`button_group`||e.tap_action?.action!==`open-extended`));if((o.type===`button_group`||o.type===`dropdown`)&&e.length){let t=e.length,n=t===1;S({check:`no-write-target`,severity:`error`,ref:p,slot:`entity`,where:f,detail:`${t} option${n?``:`s`} write${n?`s`:``} a value to this field's entity, but the field has none — ${n?`it renders`:`they render`} disabled and can do nothing. ${o.type===`dropdown`?`Set an entity on the field — a dropdown always writes to it and ignores an entity set on the option.`:`Give ${n?`the option its own entity`:`each option its own entity`}, or set one on the field.`}`,target:y(_(`fsec:options`))})}o.type===`button`&&(o.button_value??``)!==``&&S({check:`no-write-target`,severity:`error`,ref:p,slot:`button_value`,where:f,detail:`Press writes “${o.button_value}” to this field's entity, but the field has none — the button renders disabled.`,target:y(_(`fsec:options`))})}T({kind:`field`,item:o,screens:g,ref:p,where:f,base:{tab:`cards`,panel:e,path:[r,h]},removal:e=>({kind:`field`,extended:s,cardId:i,itemId:o.id,key:e})})})},D=(t,r)=>{if(s(t,e.defaults)!==`grid`)return;let i=t.grid?.columns??e.defaults?.card_grid_columns??d(`card_grid_columns`)??4,a=t.grid?.rows??e.defaults?.card_grid_rows??d(`card_grid_rows`)??4,o=new Map;(t.fields??[]).forEach(e=>{let s=n.fieldName(e),c=`field:${t.id}/${e.id}`,l=`${r.where} › ${s}`,u={tab:`cards`,panel:`mosaic`,path:[r.crumb,{key:`field:${e.id}`,label:s}]},d=(e,t)=>S({check:`grid-placement`,severity:`error`,ref:c,slot:e,where:l,detail:t,target:u});for(let[t,n,r,o,s]of[[`column`,e.column,e.column_end,i,`Column`],[`row`,e.row,e.row_end,a,`Row`]])n!=null&&(n<1||n>o)&&d(t,`${s} ${n} is outside this card's grid, which is ${o} ${t}${o===1?``:`s`} — the field renders outside the cells the card sizes.`),r!=null&&(r>o?d(`${t}_end`,`${s} span ends at ${r}, past this card's ${o} ${t}${o===1?``:`s`} — the field renders outside the cells the card sizes.`):n!=null&&r<=n&&d(`${t}_end`,`${s} span ends at ${r}, which is not past its start of ${n} — the span is ignored and the field occupies one cell.`));if(e.row==null||e.column==null)return;let f=e.row_end!=null&&e.row_end>e.row?e.row_end:e.row,p=e.column_end!=null&&e.column_end>e.column?e.column_end:e.column;for(let t=e.row;t<=f;t++)for(let n=e.column;n<=p;n++){let e=`${t},${n}`,r=o.get(e);if(r&&r!==s){d(`row`,`Shares row ${t}, column ${n} with “${r}” — both render, one on top of the other.`);return}o.set(e,s)}})},ee=n.screens(`card`),O=P(ee.labels);c.forEach((e,t)=>{let n=e.name??`Card ${t+1}`,r=`Mosaic Cards › ${n}`,i=`card:${e.id}`,a={key:`card:${e.id}`,label:n},o=e=>({tab:`cards`,panel:`mosaic`,path:e?[a,O(e)]:[a]});C(e.visible_when?.entity,{ref:i,slot:`visible_when.entity`,label:`Visibility condition entity`,where:r,target:o(`sec:visibility`)}),e.bg?.rules?.length&&C(e.bg.entity,{ref:i,slot:`bg.entity`,label:`Background image entity`,where:r,target:o(`sec:bg`)}),w(e,{ref:i,where:r,target:o(`sec:actions`)}),T({kind:`card`,item:e,screens:ee,ref:i,where:r,base:o(),removal:t=>({kind:`card`,itemId:e.id,key:t})}),E(`mosaic`,`Mosaic Cards`,a,e.id,n,e.fields??[]),D(e,{where:r,crumb:a})});let te=n.screens(`extCard`);l.forEach((e,t)=>{let n=e.name??`Popover Card ${t+1}`,r={key:`card:${e.id}`,label:n};T({kind:`extCard`,item:e,screens:te,ref:`xcard:${e.id}`,where:`Popover Cards › ${n}`,base:{tab:`cards`,panel:`popover`,path:[r]},removal:t=>({kind:`extCard`,itemId:e.id,key:t})}),E(`popover`,`Popover Cards`,r,e.id,n,e.fields??[])});let ne=n.screens(`emb`);u.forEach((e,t)=>{let n=e.name??e.id??`Embedded ${t+1}`;T({kind:`emb`,item:e,screens:ne,ref:`emb:${e.id}`,where:`Embedded External Cards › ${n}`,base:{tab:`cards`,panel:`embedded`,path:[{key:`emb:${e.id}`,label:n}]},removal:t=>({kind:`emb`,itemId:e.id,key:t})})});let re=n.screens(`zone`),ie=P(re.labels);f.forEach((e,t)=>{let n=e.name??e.id??`Zone ${t+1}`,r=`Clickable Zones › ${n}`,i=`zone:${e.id}`,a={key:`zone:${e.id}`,label:n},o=e=>({tab:`elements`,panel:`zones`,path:e?[a,ie(e)]:[a]});w(e,{ref:i,where:r,target:o(`sec:actions`)}),T({kind:`zone`,item:e,screens:re,ref:i,where:r,base:o(),removal:t=>({kind:`zone`,itemId:e.id,key:t})})});let ae=n.screens(`flow`),k=P(ae.labels);p.forEach((e,t)=>{let n=e.name??e.id??`Flow ${t+1}`,r=`Animated Flow Lines › ${n}`,i=`flow:${e.id}`,a={key:`flow:${e.id}`,label:n},o=(...e)=>({tab:`elements`,panel:`flows`,path:[a,...e]});C(e.entity,{ref:i,slot:`entity`,label:`Entity`,where:r,target:o(k(`sec:defaults`))}),(e.points??[]).forEach((e,t)=>{e.card&&!g.has(e.card)&&S({check:`flow-endpoint`,severity:`error`,ref:i,slot:`points.${t}`,where:r,detail:`Point ${t+1} is anchored to card “${e.card}”, which no longer exists — the point falls back to the canvas origin.`,target:o({key:`pt:${t}`,label:`Point ${t+1}`})})}),T({kind:`flow`,item:e,screens:ae,ref:i,where:r,base:o(),removal:t=>({kind:`flow`,itemId:e.id,key:t})})}),h.forEach((e,t)=>{let r=e.name||e.id||`Virtual ${t+1}`,i=`Virtual Entities › ${r}`,a=`virt:${e.id}`,o={key:`virt:${e.id}`,label:r},s=n.screens(`virtual`,e),c=P(s.labels),l=(...e)=>({tab:`elements`,panel:`virtuals`,path:[o,...e]});(e.inputs??[]).forEach((e,t)=>{C(e,{ref:a,slot:`inputs.${t}`,label:`Input ${t+1}`,where:i,target:l({key:`vin:${t}`,label:e||`Input ${t+1}`})})}),C(e.entity,{ref:a,slot:`entity`,label:`Source entity`,where:i,target:l(c(`sec:value`))});let u=c(`sec:tu`);C(e.value_entity??e.pct_entity,{ref:a,slot:`value_entity`,label:`Value entity`,where:i,target:l(u)}),C(e.rate_entity??e.power_entity,{ref:a,slot:`rate_entity`,label:`Rate entity`,where:i,target:l(u)}),C(e.capacity_entity,{ref:a,slot:`capacity_entity`,label:`Capacity entity`,where:i,target:l(u)}),T({kind:`virtual`,item:e,screens:s,ref:a,where:i,base:l(),removal:t=>({kind:`virtual`,itemId:e.id,key:t})})});let A=e.background;if(A){let e={ref:`background`,where:`Canvas › Background`,target:{tab:`settings`,panel:`canvas`,path:[P(n.screens(`canvas`).labels)(`sec:bg`)]}};A.source===`state`?A.rules?.length&&C(A.entity,{...e,slot:`entity`,label:`Background image entity`}):A.source===`entity`?C(A.mode_entity,{...e,slot:`mode_entity`,label:`Mode entity`}):A.source!==`day`&&A.source!==`night`&&A.source!==`single`&&C(A.sun_entity,{...e,slot:`sun_entity`,label:`Sun entity`})}return e.canvas&&w(e.canvas,{ref:`canvas`,where:`Canvas`,target:{tab:`settings`,panel:`canvas`,path:[]}}),{issues:r,skipped:i,coverage:a}}function Tt(e){return e.issues.reduce((e,t)=>e+ +(t.severity===`error`&&!t.ignored),0)}var F,I,Et=Se(c);pe(`hex-color-picker`)(class extends nt{});function L(e){return Math.round(e*10)/10}function R(e){return Math.round(e*1e4)/1e4}function z(e,t){let n={...e??{},...t};for(let e of Object.keys(t))t[e]===void 0&&delete n[e];return n}function B(e,t){return t.map(t=>`${e}.${t}`)}function V(e,t){return t.map(t=>`${e}${t}`)}function Dt(e,t){let n=e;for(let e of t.split(`.`)){if(typeof n!=`object`||!n)return;n=n[e]}return n}function Ot(e,t){if(!t)return 0;let n=0;for(let r of t)Dt(e,r)!==void 0&&n++;return n}function kt(e,t,n,r,i){let a=[`# Add to configuration.yaml`,`sensor:`,`  - platform: statistics`,`    name: "${(e.split(`.`)[1]??`sensor`).replace(/_/g,` `)} ${t.replace(/_/g,` `)}"`,`    entity_id: ${e}`,`    state_characteristic: ${t}`];n&&(a.push(`    max_age:`),a.push(`      hours: ${n}`)),r&&a.push(`    sampling_size: ${r}`),t===`percentile`&&i&&a.push(`    percentile: ${i}`);let o=`${e.split(`.`)[1]??`sensor`}_${t}`;return a.push(``),a.push(`# Then set the field entity to:`),a.push(`# sensor.${o}`),a.join(`
`)}var At=[{value:`average_linear`,label:`Average (linear)`,group:`Averages`},{value:`average_step`,label:`Average (step)`,group:`Averages`,binary:!0},{value:`average_timeless`,label:`Average (timeless)`,group:`Averages`,binary:!0},{value:`mean`,label:`Mean`,group:`Averages`,binary:!0},{value:`mean_circular`,label:`Mean (circular)`,group:`Averages`},{value:`median`,label:`Median`,group:`Averages`},{value:`value_max`,label:`Value maximum`,group:`Extremes`},{value:`value_min`,label:`Value minimum`,group:`Extremes`},{value:`distance_absolute`,label:`Range (max − min)`,group:`Extremes`},{value:`standard_deviation`,label:`Standard deviation`,group:`Spread`},{value:`variance`,label:`Variance`,group:`Spread`},{value:`noisiness`,label:`Noisiness`,group:`Spread`},{value:`percentile`,label:`Percentile`,group:`Spread`},{value:`distance_95_percent_of_values`,label:`Distance 95% of values`,group:`Spread`},{value:`distance_99_percent_of_values`,label:`Distance 99% of values`,group:`Spread`},{value:`change`,label:`Change`,group:`Change`},{value:`change_sample`,label:`Change per sample`,group:`Change`},{value:`change_second`,label:`Change per second`,group:`Change`},{value:`sum`,label:`Sum`,group:`Sums`},{value:`sum_differences`,label:`Sum of differences`,group:`Sums`},{value:`sum_differences_nonnegative`,label:`Sum of differences (positive)`,group:`Sums`},{value:`total`,label:`Total`,group:`Sums`},{value:`count`,label:`Count (samples)`,group:`Counts`,binary:!0},{value:`count_on`,label:`Count (on)`,group:`Counts`,binary:!0},{value:`count_off`,label:`Count (off)`,group:`Counts`,binary:!0},{value:`datetime_newest`,label:`Timestamp (newest)`,group:`Timestamps`},{value:`datetime_oldest`,label:`Timestamp (oldest)`,group:`Timestamps`,binary:!0},{value:`datetime_value_max`,label:`Timestamp (at max)`,group:`Timestamps`},{value:`datetime_value_min`,label:`Timestamp (at min)`,group:`Timestamps`}],jt=[`top-left`,`top`,`top-right`,`left`,`center`,`right`,`bottom-left`,`bottom`,`bottom-right`],Mt={"top-left":`Top Left`,top:`Top Center`,"top-right":`Top Right`,left:`Left Middle`,center:`Center`,right:`Right Middle`,"bottom-left":`Bottom Left`,bottom:`Bottom Center`,"bottom-right":`Bottom Right`},H=[`left`,`center`,`right`],Nt={left:`Left`,center:`Center`,right:`Right`},Pt=[{name:`--primary-color`,label:`Primary`},{name:`--text-primary-color`,label:`Text on Primary`},{name:`--accent-color`,label:`Accent`},{name:`--primary-text-color`,label:`Primary text`},{name:`--secondary-text-color`,label:`Secondary text`},{name:`--disabled-text-color`,label:`Disabled text`},{name:`--primary-background-color`,label:`Primary background`},{name:`--secondary-background-color`,label:`Secondary background`},{name:`--card-background-color`,label:`Card background`},{name:`--divider-color`,label:`Divider`},{name:`--state-icon-color`,label:`State icon`},{name:`--state-active-color`,label:`State Active`},{name:`--state-inactive-color`,label:`State Inactive`},{name:`--error-color`,label:`Error`},{name:`--warning-color`,label:`Warning`},{name:`--success-color`,label:`Success`},{name:`--info-color`,label:`Info`}],Ft=[`value`,`label`,`icon`,`svg`,`blank`,`rule`,`embedded_card`,`toggle`,`slider`,`dropdown`,`button_group`,`input`,`spinbox`,`button`],U={value:`Value`,label:`Label`,icon:`Icon`,svg:`Element Library`,graph:`Graph / Gauge`,blank:`Blank`,rule:`Horizontal Rule`,embedded_card:`Embedded Card`,toggle:`Toggle`,slider:`Slider`,dropdown:`Dropdown`,button_group:`Button Group`,input:`Input`,spinbox:`Spin Box`,button:`Button`},It=[...Ft].sort((e,t)=>U[e].localeCompare(U[t])),W={value:`mdi:function-variant`,label:`mdi:format-title`,icon:`mdi:image`,svg:`mdi:shape-outline`,graph:`mdi:chart-line`,blank:`mdi:crop-square-outline`,rule:`mdi:minus`,embedded_card:`mdi:widgets`,toggle:`mdi:toggle-switch-outline`,slider:`mdi:tune-variant`,dropdown:`mdi:form-dropdown`,button_group:`mdi:view-dashboard-variant-outline`,input:`mdi:form-textbox`,spinbox:`mdi:numeric`,button:`mdi:gesture-tap-button`};function G(e){let t=(...t)=>t.includes(e);return{history:se.includes(e),stroke:t(`stat-line`,`stat-area`,`line`,`area`),range:!t(`bar-stacked`,`state-timeline`),yTitle:t(`bar`,`bar-stacked`,`stat-line`,`stat-area`,`line`,`area`),bars:t(`bar`,`bar-h`),legend:!t(`gauge`,`gauge-needle`,`gauge-needle-open`),gauge:t(`gauge`,`gauge-needle`,`gauge-needle-open`),timeline:t(`state-timeline`),statType:!t(`state-timeline`)}}var Lt=[{value:`today`,group:`Calendar`},{value:`yesterday`,group:`Calendar`},{value:`this_week`,group:`Calendar`},{value:`last_week`,group:`Calendar`},{value:`this_month`,group:`Calendar`},{value:`last_month`,group:`Calendar`},{value:`this_year`,group:`Calendar`},{value:`last_year`,group:`Calendar`},{value:`last_30_minutes`,group:`Rolling window`},{value:`last_hour`,group:`Rolling window`},{value:`last_day`,group:`Rolling window`},{value:`last_n_minutes`,group:`Rolling window`},{value:`last_n_hours`,group:`Rolling window`},{value:`last_n_days`,group:`Rolling window`},{value:`last_n_months`,group:`Rolling window`}],Rt={auto:`Auto (from the window)`,"5minute":`5 minutes`,hour:`Hour`,day:`Day`,week:`Week`,month:`Month`,year:`Year`},zt={last_n_minutes:`Number of minutes`,last_n_hours:`Number of hours`,last_n_days:`Number of days`,last_n_months:`Number of months`},Bt=[{value:`above`,label:`Above the bar`},{value:`left`,label:`Left of the bar`},{value:`none`,label:`Hidden`}],Vt=[{value:`bottom`,label:`Below the chart`},{value:`top`,label:`Above the chart`},{value:`left`,label:`Left of the chart`},{value:`right`,label:`Right of the chart`}],Ht=[{value:`linear`,label:`Straight`},{value:`smooth`,label:`Smoothed`},{value:`step`,label:`Stepped`}],Ut=[{value:`stat-line`,label:`Statistics — Line`},{value:`stat-area`,label:`Statistics — Line (Stacked)`},{value:`bar`,label:`Statistics — Bar`},{value:`bar-h`,label:`Statistics — Bar (horizontal)`},{value:`bar-stacked`,label:`Statistics — Bar (stacked)`},{value:`line`,label:`History — Line (with unit)`},{value:`area`,label:`History — Line Stacked`},{value:`state-timeline`,label:`History — State timeline`},{value:`gauge`,label:`Arc Gauge`},{value:`gauge-needle`,label:`Arc Gauge (Needle)`},{value:`gauge-needle-open`,label:`Arc Gauge (Needle, no fill)`}],K=`background gradient angle opacity color border width radius padding shadow drop box halo glow type offset spread blur css`,q=`font size color weight family letter spacing css`,Wt=`tap hold double navigate url more info toggle service action perform assist popover expand dom event entity write override`,Gt=`entity operator value condition show hide visible`,Kt=`Raw CSS declarations applied to this element, e.g. outline: 1px dashed red;. Applied after everything above, so it wins.`,qt=`tick minor major length thickness font size position grid line color temperature transparency opacity decimals value`,J={tick_color:`Colour of the scale marks beside the tube.`,tick_position:`Which side of the tube the scale sits on.`,minor_tick_text:`Numbers the small ticks as well as the major ones.`,tick_font_size:`Size of the numbers beside the ticks.`,grid_color:`Colour of the lines running across the tube from each major tick. Leave blank for none.`,decimals:`Decimal places on the temperature reading.`,temp_color:`Colour of the temperature reading. Leave blank to follow the fill colour.`},Y=[`background`,`background_alpha`,`background2`,`background_angle`,`color`,`border`,`border_width`,`radius`,`padding`,`shadow`,`shadow_mode`,`shadow_x`,`shadow_y`,`shadow_blur`,`shadow_spread`,`shadow_color`,`extra_css`,`blur`],X=[`font_size`,`color`,`font_weight`,`font_family`,`letter_spacing`,`extra_css`],Jt=Y.filter(e=>e!==`extra_css`),Yt=X.filter(e=>e!==`extra_css`),Xt=!1,Zt=[`tap_action`,`hold_action`,`double_tap_action`],Qt=[`icon_position`,`show_state`,`state_position`,`icon_style`,`label_style`,`state_style`],Z={"sub:container":{sel:[`button_group_text_size`,`button_group_icon_size`,`button_group_state_size`],btn:[`button_border_color`,`button_border_width`,`button_radius`,`button_option_padding`,`button_text_size`,`button_icon_size`,`button_state_size`]},"sub:active":{sel:[`button_group_selected_color`,`button_group_selected_color2`,`button_group_selected_angle`,`button_group_selected_text_color`,`button_group_selected_icon_color`,`button_group_selected_state_color`],btn:[`button_selected_color`,`button_selected_color2`,`button_selected_angle`,`button_selected_text_color`,`button_selected_icon_color`,`button_selected_state_color`]},"sub:inactive":{sel:[`button_group_bg`,`button_group_bg2`,`button_group_bg_angle`,`button_group_text_color`,`button_group_icon_color`,`button_group_state_color`],btn:[`button_bg`,`button_bg2`,`button_bg_angle`,`button_text_color`,`button_icon_color`,`button_state_color`]}},$t=[`button_group_option_gap`,`button_group_border_color`,`button_group_border_width`,`button_group_radius`,`button_group_option_padding`,`button_group_option_border`,`button_group_option_border_color`,`button_group_option_border_width`,`button_group_option_radius`,`button_group_option_extra_css`],en=[`button_option_padding`],tn=Z[`sub:container`].btn.filter(e=>!en.includes(e)),nn=[`major_tick_length`,`major_tick_width`,`minor_tick_length`,`minor_tick_width`,`show_minor_tick_text`,`tick_color`,`tick_font_size`,`text_position`,`grid_color`,`temp_color`,`temp_font_size`,`decimals`,`fill_opacity_above`],rn=[...nn,`fill_color`,`fill_color2`,`fill_angle`,`extra_css`],an=[`fill_color`,`fill_color2`,`fill_angle`,`fill_direction`,`tank_color`,`extra_css`],on=[`fill_color`,`fill_color2`,`fill_angle`,`extra_css`],sn=`Blank runs the gradient along the fill direction. An SVG that defines its own gradient stops keeps its own direction — the angle only applies to gradients the card draws.`,Q={accent:[`accent_color`,`accent_color2`,`accent_angle`],toggle:[`toggle_on_color`,`toggle_on_color2`,`toggle_on_angle`,`toggle_off_color`,`toggle_off_color2`,`toggle_off_angle`,`toggle_thumb_color`,`toggle_thumb_size`,`toggle_thumb_radius`,`toggle_thumb_padding`,`toggle_thumb_shadow`],slider:[`slider_track_color`,`slider_track_color2`,`slider_track_angle`,`slider_fill_color`,`slider_fill_color2`,`slider_fill_angle`,`slider_height`,`slider_length`,`slider_radius`,`slider_border`,`slider_border_color`,`slider_border_width`,`slider_thumb_color`,`slider_thumb_size`,`slider_thumb_width`,`slider_thumb_radius`,`slider_thumb_padding`,`slider_thumb_shadow`],dropdown:[`dropdown_border_color`,`dropdown_bg`,`dropdown_bg2`,`dropdown_bg_angle`,`dropdown_menu_bg`,`dropdown_menu_bg2`,`dropdown_menu_bg_angle`,`dropdown_menu_border_color`,`dropdown_selected_color`,`dropdown_selected_color2`,`dropdown_selected_angle`,`dropdown_radius`,`dropdown_text_size`,`dropdown_menu_radius`,`dropdown_menu_shadow`,`dropdown_option_radius`,`dropdown_option_text_color`,`dropdown_option_hover_color`],input:[`input_border_color`,`input_bg`,`input_bg2`,`input_bg_angle`,`input_focus_color`,`input_placeholder_color`,`input_radius`,`input_text_size`],spinbox:[`spinbox_border_color`,`spinbox_bg`,`spinbox_bg2`,`spinbox_bg_angle`,`spinbox_button_hover_color`,`spinbox_button_hover_color2`,`spinbox_button_hover_angle`,`spinbox_button_width`,`spinbox_button_font_size`,`spinbox_radius`,`spinbox_text_size`]},cn=[{type:`alarm-panel`,name:`Alarm Panel`},{type:`button`,name:`Button`},{type:`calendar`,name:`Calendar`},{type:`entities`,name:`Entities`},{type:`entity`,name:`Entity`},{type:`entity-filter`,name:`Entity Filter`},{type:`gauge`,name:`Gauge`},{type:`glance`,name:`Glance`},{type:`history-graph`,name:`History Graph`},{type:`horizontal-stack`,name:`Horizontal Stack`},{type:`humidifier`,name:`Humidifier`},{type:`iframe`,name:`iFrame`},{type:`light`,name:`Light`},{type:`logbook`,name:`Logbook`},{type:`map`,name:`Map`},{type:`markdown`,name:`Markdown`},{type:`media-control`,name:`Media Control`},{type:`picture`,name:`Picture`},{type:`picture-elements`,name:`Picture Elements`},{type:`picture-entity`,name:`Picture Entity`},{type:`picture-glance`,name:`Picture Glance`},{type:`plant-status`,name:`Plant Status`},{type:`sensor`,name:`Sensor`},{type:`shopping-list`,name:`Shopping List`},{type:`statistics-graph`,name:`Statistics Graph`},{type:`thermostat`,name:`Thermostat`},{type:`tile`,name:`Tile`},{type:`todo-list`,name:`To-do List`},{type:`vertical-stack`,name:`Vertical Stack`},{type:`weather-forecast`,name:`Weather Forecast`},{type:`webpage`,name:`Webpage`}];function ln(e){let t=(e??``).trim(),n=t.match(/^color-mix\(\s*in\s+srgb\s*,\s*(.+?)\s+([\d.]+)%\s*,\s*transparent\s*\)$/i);if(n)return{base:n[1].trim(),alpha:Math.max(0,Math.min(1,Number(n[2])/100))};let r=t.match(/^#([0-9a-f]{6})([0-9a-f]{2})$/i);if(r)return{base:`#${r[1]}`,alpha:parseInt(r[2],16)/255};let i=t.match(/^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*[,/]\s*([\d.]+)\s*\)$/i);return i?{base:`#`+[i[1],i[2],i[3]].map(e=>Math.max(0,Math.min(255,Math.round(Number(e)))).toString(16).padStart(2,`0`)).join(``),alpha:Math.max(0,Math.min(1,Number(i[4])))}:{base:t,alpha:1}}function un(e,t){return t>=1?e:`color-mix(in srgb, ${e} ${Number((t*100).toFixed(1))}%, transparent)`}function dn(e,t){let n=t?.isConnected?t:document.body,r=document.createElement(`div`);try{r.style.color=e,r.style.display=`none`,n.appendChild(r);let t=getComputedStyle(r).color.match(/\d+/g)?.map(Number);return!t||t.length<3?`#000000`:`#`+t.slice(0,3).map(e=>e.toString(16).padStart(2,`0`)).join(``)}catch{return`#000000`}finally{r.remove()}}var $=(F=class extends w{constructor(...e){super(...e),this._selCard=0,this._selField=-1,this._selCards=new Set,this._selEmbCards=new Set,this._selFlow=-1,this._showAddFlowInput=!1,this._newFlowName=``,this._pendingFlowIdx=-1,this._showFlowCompleteModal=!1,this._selPoint=-1,this._selSeries=-1,this._selOption=-1,this._selBgRule=-1,this._selCanvasBgRule=-1,this._pickerLib=[],this._pickerTrail=[],this._pickerErr=``,this._selExtOption=-1,this._selExtSeries=-1,this._selVirtual=-1,this._selVirtualInput=-1,this._selTrigger=-1,this._selZone=-1,this._selExtCard=0,this._selExtField=-1,this._templateName=``,this._templateIncludeEntities=!1,this._templateError=``,this._previewBoxes={},this._previewExpanded=!1,this._barAtTop=localStorage.getItem(`mc-expanded-bar-top`)===`1`,this._wasPreviewExpanded=!1,this._wasShowAddFlowInput=!1,this._onWindowResize=()=>this._sizeExpandedCanvas(),this._pickerStyleScheduled=!1,this._pickerStyleRetries=0,this._styledPickers=new WeakSet,this._mccustApplied=[],this._copiedFields=null,this._copySourceId=null,this._virtualClipboard=null,this._copiedField=null,this._copiedFieldSrc=null,this._copiedOption=null,this._dragSrc=null,this._cpOpenId=null,this._cpPos=null,this._cpFocusedId=null,this._ggOpen=!1,this._ggTarget=null,this._wizStep=-1,this._wiz={cardType:``,source:`auto`,sunEntity:`sun.sun`,dayImg:``,nightImg:``,evCount:0,evImgs:[],bgCount:`single`,bgSwitchMode:`sun`,bgEntity:``,singleImg:``,bgStateEntity:``,bgRules:[]},this._wizardShown=!1,this._oneOwnerChecked=!1,this._dragCard=-1,this._startX=0,this._startY=0,this._dragMembers=[],this._embDragMembers=[],this._dragPoint=-1,this._pStartX=0,this._pStartY=0,this._pStartPos={x:0,y:0},this._snapAxis=null,this._snapAnchor=null,this._dragZone=-1,this._zStartX=0,this._zStartY=0,this._zStartPos={x:0,y:0},this._resizeZone=-1,this._resizeCorner=`br`,this._zResizeStartBox={x:0,y:0,w:0,h:0},this._bgSelected=!1,this._bgMode=null,this._bgStartX=0,this._bgStartY=0,this._bgStart={L:0,T:0,baseW:0,baseH:0,totalW:0,totalH:0},this._selEmbCard=-1,this._dragEmbCard=-1,this._ecStartX=0,this._ecStartY=0,this._embEditorOpen=!1,this._embEditorYaml=``,this._embEditorYamlError=``,this._embNativeEditor=null,this._embEditorTarget=null,this._embEditorConfig=null,this._embPickerOpen=!1,this._embPickerSearch=``,this._embPickerTarget=null,this._variantOpen=``,this._variantError=``,this._saveVariantFor=``,this._saveVariantLabel=``,this._variantImportError=``,this._navTab=`cards`,this._navPanel=``,this._navPath=[],this._panelScroll=new Map,this._lastScrollKey=``,this._lastScrollDepth=0,this._listFilter=``,this._listFilterKey=``,this._undoStack=[],this._redoStack=[],this._undoSrc=null,this._undoLastPush=0,this._restoring=!1,this._onUndoKeydown=e=>{if(!(e.ctrlKey||e.metaKey)||e.altKey)return;let t=e.key.toLowerCase(),n=t===`z`&&!e.shiftKey,r=t===`y`||t===`z`&&e.shiftKey;if(!n&&!r)return;let i=e.composedPath()[0];if(i instanceof HTMLElement){let e=i.tagName;if(e===`INPUT`||e===`TEXTAREA`||e===`SELECT`||i.isContentEditable)return}e.preventDefault(),e.stopPropagation(),n?this._undo():this._redo()},this._toastMsg=``,this._tutorialStep=-1,this._ptrDrag=null,this._dropKey=null,this._dropBefore=!1,this._suppressClick=!1,this._searchQuery=``,this._searchActive=0,this._healthShowIgnored=!1,this._optionLayoutOn=new Set,this._colorOverridesOn=new Set,this._gradientOn=new Set,this._resetToWizard=()=>{window.confirm(`Reset all configuration and restart the setup wizard?

This will clear all cards, popover cards, embedded cards, virtuals, flows, zones, and background settings.

It also resets Global Defaults to their starting values — including your saved custom control variants — and clears the popover card defaults and EV count.`)&&(this._wiz={cardType:``,source:`auto`,sunEntity:`sun.sun`,dayImg:``,nightImg:``,evCount:0,evImgs:[],bgCount:`single`,bgSwitchMode:`sun`,bgEntity:``,singleImg:``,bgStateEntity:``,bgRules:[]},this._wizStep=0,this._emit({type:this._config.type,background:{},canvas:{},defaults:{font_family:`sans-serif`,card:{background:`rgba(8,18,28,0.55)`,border:!0,color:`#00d4ff`,radius:10,padding:8},label:{font_size:13,color:`#cccccc`},value:{font_size:22,color:`#ffffff`,font_weight:600}},cards:[]}))},this._cpMode=`rgb`}_navPush(e,t,n){this._navPath=[...this._navPath,{key:e,label:t,...n?{hint:n}:{}}]}_crumbIndex(e,t){if(!t)return-1;let n=e.slice(e.indexOf(`:`)+1),r=t.findIndex(e=>{let t=e&&typeof e==`object`?e.id:void 0;return t!==void 0&&String(t)===n});if(r>=0)return r;let i=Number(n);return Number.isInteger(i)&&i>=0&&i<t.length?i:-1}_navScrollKey(){return`${this._navTab}|${this._navPanel}|${this._navPath.map(e=>e.key).join(`/`)}`}_navDeadEnd(e=`This item no longer exists — it may have been removed in the YAML editor.`){return _`
      <ha-alert alert-type="warning">${e}</ha-alert>
      <button class="ec-btn-add" style="margin-top:10px;" @click=${()=>this._navBack()}>← Back</button>
    `}_currentListFilter(){return this._listFilterKey===this._navScrollKey()?this._listFilter.trim().toLowerCase():``}_listFilterBox(e){return e<=7&&!this._currentListFilter()?E:_`
      <input class="ec-input ec-list-filter" type="search" placeholder="Filter…"
        .value=${this._listFilterKey===this._navScrollKey()?this._listFilter:``}
        @input=${e=>{this._listFilterKey=this._navScrollKey(),this._listFilter=e.target.value}}
      />
    `}_emptyAdd(e,t){return _`<button class="ec-empty ec-empty-action" @click=${t}>${e}</button>`}setConfig(e){this._assertOneOwnerInvariant();let t=!1,n=(n,r)=>{let i=!1,a=n.map((n,a)=>{let o={};n.column??(o.column=1),n.id||(o.id=`mc-auto-${r}f${a}`);let s=l(n,e.defaults);s&&Object.assign(o,s);let c=p(s?z(n,s):n);return c&&Object.assign(o,c),Object.keys(o).length===0?n:(t=!0,i=!0,z(n,o))});return i?a:n},r=(e,n)=>e.id?e:(t=!0,{...e,id:n}),i=(e.cards??[]).map((e,t)=>{let i=r(e,`mc-auto-card${t}`),a=n(i.fields,`card${t}-`);return a===i.fields?i:{...i,fields:a}}),a=(e.extended_cards??[]).map((e,t)=>{let i=r(e,`mc-auto-ext${t}`),a=n(i.fields,`ext${t}-`);return a===i.fields?i:{...i,fields:a}});if(t&&(e={...e,cards:i,...e.extended_cards?{extended_cards:a}:{}}),this._config&&e!==this._lastEmitted&&(this._config===this._lastEmitted?this._lastEmittedJson??=JSON.stringify(this._config):JSON.stringify(this._config))!==JSON.stringify(e)&&this._pushUndo(this._config,`external`),this._config=e,ne(e.defaults?.control_variants),this._truncateStaleNavPath(),!this._wizardShown){this._wizardShown=!0;let t=e.background,n=!t?.images?.day&&!t?.images?.night&&!t?.url&&!t?.rules?.length,r=(e.cards??[]).length===0;n&&r&&(this._wizStep=0)}}_truncateStaleNavPath(){let e=this._config;if(!e)return;let t=this._navPanel,n=-1,r=-1,i=-1,a=-1,o={card:{list:()=>t===`popover`?this._extCards():e.cards??[],select:e=>{n=e,t===`popover`?this._selExtCard=e:this._selCard=e}},field:{list:()=>n<0?[]:(t===`popover`?this._extCards()[n]?.fields:e.cards?.[n]?.fields)??[],select:e=>{r=e,t===`popover`?this._selExtField=e:this._selField=e}},gs:{list:()=>n>=0&&r>=0?e.cards?.[n]?.fields[r]?.graph_series??[]:[],select:e=>{this._selSeries=e}},egs:{list:()=>n>=0&&r>=0?this._extCards()[n]?.fields[r]?.graph_series??[]:[],select:e=>{this._selExtSeries=e}},opt:{list:()=>n>=0&&r>=0?e.cards?.[n]?.fields[r]?.options??[]:[],select:e=>{this._selOption=e}},eopt:{list:()=>n>=0&&r>=0?this._extCards()[n]?.fields[r]?.options??[]:[],select:e=>{this._selExtOption=e}},bgr:{list:()=>n>=0?e.cards?.[n]?.bg?.rules??[]:[],select:e=>{this._selBgRule=e}},cbgr:{list:()=>e.background?.rules??[],select:e=>{this._selCanvasBgRule=e}},emb:{list:()=>this._embCards(),select:e=>{this._selEmbCard=e}},virt:{list:()=>this._virtuals(),select:e=>{i=e,this._selVirtual=e}},vin:{list:()=>i>=0?this._virtuals()[i]?.inputs??[]:[],select:e=>{this._selVirtualInput=e}},trig:{list:()=>i>=0?this._virtuals()[i]?.triggers??[]:[],select:e=>{this._selTrigger=e}},zone:{list:()=>this._zones(),select:e=>{this._selZone=e}},flow:{list:()=>this._flows(),select:e=>{a=e,this._selFlow=e}},pt:{list:()=>a>=0?this._flows()[a]?.points??[]:[],select:e=>{this._selPoint=e}}},s=this._navPath.length;for(let e=0;e<this._navPath.length;e++){let t=this._navPath[e].key,n=t.indexOf(`:`),r=o[n>0?t.slice(0,n):t];if(!r)continue;let i=this._crumbIndex(t,r.list());if(i<0){s=e;break}r.select(i)}s<this._navPath.length&&(this._navPath=this._navPath.slice(0,s));let c=(e,t)=>Math.min(e,t-1);this._selCard=c(this._selCard,e.cards?.length??0),this._selExtCard=c(this._selExtCard,this._extCards().length),this._selEmbCard=c(this._selEmbCard,this._embCards().length),this._selVirtual=c(this._selVirtual,this._virtuals().length),this._selZone=c(this._selZone,this._zones().length),this._selFlow=c(this._selFlow,this._flows().length)}_navigateTo(e,t,n=[]){this._navTab=e,this._navPanel=t,this._navPath=n.map(e=>({key:e.key,label:e.label??e.key.slice(e.key.indexOf(`:`)+1),...e.hint?{hint:e.hint}:{}})),this._selField=-1,this._selExtField=-1,this._selSeries=-1,this._selExtSeries=-1,this._selPoint=-1,this._selVirtualInput=-1,this._selTrigger=-1,this._truncateStaleNavPath()}_emit(e){let t=this._config;t&&t!==e&&!this._restoring&&this._pushUndo(t),this._config=e,this._lastEmitted=e,this._lastEmittedJson=void 0,this.dispatchEvent(new CustomEvent(`config-changed`,{detail:{config:e},bubbles:!0,composed:!0}))}_cloneCfg(e){return typeof structuredClone==`function`?structuredClone(e):JSON.parse(JSON.stringify(e))}_undoEmitSource(){if(this._dragCard>=0)return`drag:card:${this._dragCard}:${this._startX},${this._startY}`;if(this._dragEmbCard>=0)return`drag:emb:${this._dragEmbCard}:${this._ecStartX},${this._ecStartY}`;if(this._dragZone>=0)return`drag:zone:${this._dragZone}:${this._zStartX},${this._zStartY}`;if(this._resizeZone>=0)return`resize:zone:${this._resizeZone}:${this._resizeCorner}:${this._zResizeStartBox.x},${this._zResizeStartBox.y}`;if(this._dragPoint>=0)return`drag:pt:${this._dragPoint}:${this._pStartX},${this._pStartY}`;if(this._bgMode)return`drag:bg:${this._bgMode}:${this._bgStartX},${this._bgStartY}`;let e=this.shadowRoot?.activeElement??null;return e?e.tagName===`BUTTON`?e.classList.contains(`ec-num-step`)?e:null:e:null}static _isGestureKey(e){return typeof e==`string`&&(e.startsWith(`drag:`)||e.startsWith(`resize:`))}_endUndoGesture(){I._isGestureKey(this._undoSrc)&&(this._undoSrc=null)}_pushUndo(e,t){this._toastMsg=``;let n=Date.now(),r=t??this._undoEmitSource(),i=r!==null&&r===this._undoSrc&&(I._isGestureKey(r)||n-this._undoLastPush<I._UNDO_COALESCE_MS);this._undoSrc=r,this._undoLastPush=n,i||(this._undoStack.push(this._cloneCfg(e)),this._undoStack.length>I._UNDO_LIMIT&&this._undoStack.shift()),this._redoStack=[]}_undo(){this._restore(this._undoStack,this._redoStack)}_redo(){this._restore(this._redoStack,this._undoStack)}_restore(e,t){let n=this._config;if(!e.length||!n)return;let r=e.pop();t.push(this._cloneCfg(n)),t.length>I._UNDO_LIMIT&&t.shift(),this._applySnapshot(r)}_applySnapshot(e){this._restoring=!0;try{this._emit(e)}finally{this._restoring=!1}this._undoSrc=null,this._toastMsg=``,this._truncateStaleNavPath()}_showUndoToast(e){this._toastMsg=e,clearTimeout(this._toastTimer),this._toastTimer=window.setTimeout(()=>{this._toastMsg=``},6e3)}_renderUndoToast(){return this._toastMsg?_`
      <div class="ec-undo-toast" role="status">
        <span>${this._toastMsg}</span>
        <button class="ec-undo-toast-btn" ?disabled=${!this._undoStack.length} @click=${()=>this._undo()}>Undo</button>
      </div>
    `:E}_finishWizard(){if(!this._config)return;let e=this._wiz,t;if(e.cardType===`energy`){if(e.source!==`none`){t={source:e.source},e.source===`auto`&&(t.sun_entity=e.sunEntity||`sun.sun`);let n={},r={};e.dayImg&&(n[0]=e.dayImg),e.nightImg&&e.source===`auto`&&(r[0]=e.nightImg);for(let t=0;t<e.evCount;t++){let i=e.evImgs[t];i?.day&&(n[String(t+1)]=i.day),i?.night&&e.source===`auto`&&(r[String(t+1)]=i.night)}t.images={},Object.keys(n).length>0&&(t.images.day=n),Object.keys(r).length>0&&(t.images.night=r)}}else if(e.bgCount===`single`&&e.singleImg)t={source:`single`,url:e.singleImg};else if(e.bgCount===`state`){let n=e.bgRules.filter(e=>e.value.trim()&&e.url.trim()).map(e=>({value:e.value.trim(),url:e.url.trim()}));t={source:`state`,entity:e.bgStateEntity||void 0},n.length&&(t.rules=n)}else if(e.bgCount===`multiple`){t=e.bgSwitchMode===`sun`?{source:`auto`,sun_entity:e.sunEntity||`sun.sun`}:{source:`entity`,mode_entity:e.bgEntity};let n={},r={};e.dayImg&&(n[0]=e.dayImg),e.nightImg&&(r[0]=e.nightImg),t.images={},Object.keys(n).length>0&&(t.images.day=n),Object.keys(r).length>0&&(t.images.night=r)}let n={...this._config};t&&(n.background=t),e.cardType===`energy`&&e.evCount>0&&(n.ev_count=e.evCount),this._wizStep=-1,this._emit(n),this._tutorialGo(0)}_tutorialGo(e){let t=I._TUTORIAL_STEPS;if(e<0||e>=t.length){this._tutorialStep=-1;return}let n=t[e].nav;this._navigateTo(n.tab,n.panel,n.path??[]),this._tutorialStep=e}_renderTutorial(){let e=I._TUTORIAL_STEPS,t=this._tutorialStep;if(t<0||t>=e.length)return E;let n=t===e.length-1;return _`
      <div class="ec-tour" role="dialog" aria-label="Editor tour">
        <div class="ec-tour-head">
          <span class="ec-tour-title">${e[t].title}</span>
          <span class="ec-tour-count">${t+1} / ${e.length}</span>
        </div>
        <p class="ec-tour-body">${e[t].body}</p>
        <div class="ec-tour-btns">
          <button class="ec-wiz-btn-ghost" @click=${()=>{this._tutorialStep=-1}}>Cancel</button>
          <span class="ec-tour-spacer"></span>
          ${t>0?_`<button class="ec-wiz-btn-ghost" @click=${()=>this._tutorialGo(t-1)}>← Back</button>`:E}
          <button class="ec-wiz-btn-primary" @click=${()=>n?this._tutorialStep=-1:this._tutorialGo(t+1)}>
            ${n?`Done`:`Next →`}
          </button>
        </div>
      </div>
    `}_renderWizard(){let e=this._wizStep,t=this._wiz,n=e=>{this._wiz={...t,...e}},r=e=>{this._wizStep=e},i=(e,n)=>n===0?e===`day`?t.dayImg:t.nightImg:t.evImgs[n-1]?.[e]??``,a=(e,r,i)=>{n(r===0?e===`day`?{dayImg:i}:{nightImg:i}:{evImgs:t.evImgs.map((t,n)=>n===r-1?{...t,[e]:i}:t)})},o=e=>{let r=Math.max(0,Math.min(3,parseInt(e.target.value)||0));r!==t.evCount&&n({evCount:r,evImgs:Array.from({length:r},(e,n)=>t.evImgs[n]??{day:``,night:``})})};return _`
      <div class="ec-wizard">
        ${e===0?_`
          <div class="ec-wiz-welcome">
            <div class="ec-wiz-icon">🎨</div>
            <h2 class="ec-wiz-title">Welcome to Mosaic Canvas Card</h2>
            <p class="ec-wiz-desc">A few quick questions will tailor the setup to your use case — or skip to jump straight into the editor.</p>
            <div class="ec-wiz-row ec-wiz-end">
              <button class="ec-wiz-btn-ghost" @click=${()=>this._finishWizard()}>Skip setup</button>
              <button class="ec-wiz-btn-primary" @click=${()=>r(1)}>Get started →</button>
            </div>
          </div>

        `:e===1?_`
          <h3 class="ec-wiz-heading">What will this card be used for?</h3>
          <p class="ec-wiz-desc">This determines what setup options you'll be asked about.</p>
          <div class="ec-wiz-type-grid">
            <button class="ec-wiz-type-btn${t.cardType===`energy`?` selected`:``}"
              @click=${()=>n({cardType:`energy`})}>
              <span class="ec-wiz-type-icon">⚡</span>
              <span class="ec-wiz-type-title">Energy Dashboard</span>
              <span class="ec-wiz-type-desc">Solar, battery, grid flows with day/night switching and EV variants</span>
            </button>
            <button class="ec-wiz-type-btn${t.cardType===`general`?` selected`:``}"
              @click=${()=>n({cardType:`general`})}>
              <span class="ec-wiz-type-icon">🗺️</span>
              <span class="ec-wiz-type-title">General Purpose</span>
              <span class="ec-wiz-type-desc">Any layout over a background image — floor plan, status board, custom display</span>
            </button>
          </div>
          <div class="ec-wiz-row ec-wiz-space">
            <button class="ec-wiz-btn-ghost" @click=${()=>r(0)}>← Back</button>
            <button class="ec-wiz-btn-primary" ?disabled=${!t.cardType}
              @click=${()=>r(t.cardType===`energy`?2:20)}>Next →</button>
          </div>

        `:e===2?_`
          <h3 class="ec-wiz-heading">Background</h3>
          <div class="ec-wiz-field">
            <label class="ec-wiz-label">Day/night switching</label>
            <select class="ec-wiz-select" .value=${t.source}
              @change=${e=>n({source:e.target.value})}>
              <option value="auto">Auto — follows sun entity</option>
              <option value="day">Day only — no switching</option>
              <option value="none">No background image</option>
            </select>
          </div>
          ${t.source===`auto`?_`
            <div class="ec-wiz-field">
              <label class="ec-wiz-label">Sun entity</label>
              <ha-entity-picker .hass=${this.hass} .value=${t.sunEntity} allow-custom-entity
                @value-changed=${e=>n({sunEntity:e.detail.value})}
              ></ha-entity-picker>
            </div>
          `:E}
          ${t.source===`none`?E:_`
            <div class="ec-wiz-field">
              <label class="ec-wiz-label">EV count (0 = no EV variants)</label>
              ${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0" max="3"
                  .value=${String(t.evCount)}
                  @input=${o} @change=${o}
                />`)}
            </div>

            <h3 class="ec-wiz-heading">Images</h3>
            <p class="ec-wiz-desc">One Day${t.source===`auto`?` and one Night`:``} image per EV variant — raising EV count adds rows.</p>

            ${[`day`,`night`].filter(e=>e===`day`||t.source===`auto`).map(e=>_`
                  <div class="ec-wiz-ev-label">${e}</div>
                  ${Array.from({length:t.evCount+1},(t,n)=>_`
                    <div class="ec-wiz-field">
                      <label class="ec-wiz-label">${e} / ${n} EV</label>
                      <div style="display:flex;gap:4px;align-items:center;">
                        <input class="ec-wiz-input" type="text" style="flex:1;min-width:0;"
                          .placeholder=${`/local/energy-${e}${n?`-${n}ev`:``}.jpg`}
                          .value=${i(e,n)}
                          @input=${t=>a(e,n,t.target.value)}/>
                        ${this._imagePickBtn(t=>a(e,n,t))}
                      </div>
                    </div>
                  `)}
                `)}
          `}
          <div class="ec-wiz-row ec-wiz-space">
            <button class="ec-wiz-btn-ghost" @click=${()=>r(1)}>← Back</button>
            <button class="ec-wiz-btn-primary" @click=${()=>this._finishWizard()}>Finish &amp; open editor</button>
          </div>

        `:e===20?_`
          <h3 class="ec-wiz-heading">Background images</h3>
          <p class="ec-wiz-desc">Do you want a background image on this card?</p>
          <div class="ec-wiz-type-grid">
            <button class="ec-wiz-type-btn${t.bgCount===`none`?` selected`:``}"
              @click=${()=>n({bgCount:`none`})}>
              <span class="ec-wiz-type-icon">⬜</span>
              <span class="ec-wiz-type-title">No background</span>
              <span class="ec-wiz-type-desc">Cards float over a plain or transparent background</span>
            </button>
            <button class="ec-wiz-type-btn${t.bgCount===`single`?` selected`:``}"
              @click=${()=>n({bgCount:`single`})}>
              <span class="ec-wiz-type-icon">🖼️</span>
              <span class="ec-wiz-type-title">One image</span>
              <span class="ec-wiz-type-desc">A single static background image</span>
            </button>
            <button class="ec-wiz-type-btn${t.bgCount===`multiple`?` selected`:``}"
              @click=${()=>n({bgCount:`multiple`})}>
              <span class="ec-wiz-type-icon">🔄</span>
              <span class="ec-wiz-type-title">Day / Night</span>
              <span class="ec-wiz-type-desc">Two images, swapped by the sun or by an entity</span>
            </button>
            <button class="ec-wiz-type-btn${t.bgCount===`state`?` selected`:``}"
              @click=${()=>n({bgCount:`state`,bgRules:t.bgRules.length?t.bgRules:[{value:``,url:``}]})}>
              <span class="ec-wiz-type-icon">🎛️</span>
              <span class="ec-wiz-type-title">Image by state</span>
              <span class="ec-wiz-type-desc">One image per state of an entity you choose</span>
            </button>
          </div>
          <div class="ec-wiz-row ec-wiz-space">
            <button class="ec-wiz-btn-ghost" @click=${()=>r(1)}>← Back</button>
            <button class="ec-wiz-btn-primary"
              @click=${()=>{t.bgCount===`none`?this._finishWizard():t.bgCount===`single`?r(21):t.bgCount===`state`?r(23):r(22)}}>Next →</button>
          </div>

        `:e===21?_`
          <h3 class="ec-wiz-heading">Background image</h3>
          <div class="ec-wiz-field">
            <label class="ec-wiz-label">Image URL</label>
            <div style="display:flex;gap:4px;align-items:center;">
              <input class="ec-wiz-input" type="text" placeholder="/local/my-background.jpg" style="flex:1;min-width:0;"
                .value=${t.singleImg} @input=${e=>n({singleImg:e.target.value})}/>
              ${this._imagePickBtn(e=>n({singleImg:e}))}
            </div>
          </div>
          <div class="ec-wiz-row ec-wiz-space">
            <button class="ec-wiz-btn-ghost" @click=${()=>r(20)}>← Back</button>
            <button class="ec-wiz-btn-primary" @click=${()=>this._finishWizard()}>Finish &amp; open editor</button>
          </div>

        `:e===22?_`
          <h3 class="ec-wiz-heading">Multiple backgrounds</h3>
          <div class="ec-wiz-field">
            <label class="ec-wiz-label">When should the image change?</label>
            <select class="ec-wiz-select" .value=${t.bgSwitchMode}
              @change=${e=>n({bgSwitchMode:e.target.value})}>
              <option value="sun">Time of day — follows the sun (day/night)</option>
              <option value="entity">Entity state — switches when an entity changes</option>
            </select>
          </div>
          ${t.bgSwitchMode===`sun`?_`
            <div class="ec-wiz-field">
              <label class="ec-wiz-label">Sun entity</label>
              <ha-entity-picker .hass=${this.hass} .value=${t.sunEntity} allow-custom-entity
                @value-changed=${e=>n({sunEntity:e.detail.value})}
              ></ha-entity-picker>
            </div>
          `:_`
            <div class="ec-wiz-field">
              <label class="ec-wiz-label">Trigger entity</label>
              <ha-entity-picker .hass=${this.hass} .value=${t.bgEntity} allow-custom-entity
                @value-changed=${e=>n({bgEntity:e.detail.value})}
              ></ha-entity-picker>
            </div>
            <p class="ec-wiz-desc" style="font-size:11px;margin-top:-4px;">Alternate image shows when entity state is "on", "night", or "true".</p>
          `}
          <div class="ec-wiz-field">
            <label class="ec-wiz-label">${t.bgSwitchMode===`sun`?`Day`:`Main`} image URL</label>
            <input class="ec-wiz-input" type="text" placeholder="/local/background-main.jpg"
              .value=${t.dayImg} @input=${e=>n({dayImg:e.target.value})}/>
          </div>
          <div class="ec-wiz-field">
            <label class="ec-wiz-label">${t.bgSwitchMode===`sun`?`Night`:`Alternate`} image URL</label>
            <input class="ec-wiz-input" type="text" placeholder="/local/background-alt.jpg"
              .value=${t.nightImg} @input=${e=>n({nightImg:e.target.value})}/>
          </div>
          <div class="ec-wiz-row ec-wiz-space">
            <button class="ec-wiz-btn-ghost" @click=${()=>r(20)}>← Back</button>
            <button class="ec-wiz-btn-primary" @click=${()=>this._finishWizard()}>Finish &amp; open editor</button>
          </div>

        `:e===23?_`
          <h3 class="ec-wiz-heading">Image by state</h3>
          <p class="ec-wiz-desc">Pick the entity that decides the background, then pair each state you care about with an image. A state with no rule shows no background.</p>
          <div class="ec-wiz-field">
            <label class="ec-wiz-label">Entity</label>
            <ha-entity-picker .hass=${this.hass} .value=${t.bgStateEntity} allow-custom-entity
              @value-changed=${e=>n({bgStateEntity:e.detail.value})}
            ></ha-entity-picker>
          </div>
          ${t.bgRules.map((e,r)=>_`
            <div class="ec-wiz-field">
              <label class="ec-wiz-label">When the state is…</label>
              <input class="ec-wiz-input" type="text" placeholder="e.g. on, 21, heat"
                .value=${e.value}
                @input=${e=>n({bgRules:t.bgRules.map((t,n)=>n===r?{...t,value:e.target.value}:t)})}/>
              <div style="display:flex;gap:4px;align-items:center;margin-top:4px;">
                <input class="ec-wiz-input" type="text" placeholder="/local/my-background.jpg" style="flex:1;min-width:0;"
                  .value=${e.url}
                  @input=${e=>n({bgRules:t.bgRules.map((t,n)=>n===r?{...t,url:e.target.value}:t)})}/>
                ${this._imagePickBtn(e=>n({bgRules:t.bgRules.map((t,n)=>n===r?{...t,url:e}:t)}))}
                <button class="ec-btn-remove" title="Remove"
                  @click=${()=>n({bgRules:t.bgRules.filter((e,t)=>t!==r)})}>✕</button>
              </div>
            </div>
          `)}
          <button class="ec-btn-add" @click=${()=>n({bgRules:[...t.bgRules,{value:``,url:``}]})}>+ Image</button>
          <div class="ec-wiz-row ec-wiz-space">
            <button class="ec-wiz-btn-ghost" @click=${()=>r(20)}>← Back</button>
            <button class="ec-wiz-btn-primary" @click=${()=>this._finishWizard()}>Finish &amp; open editor</button>
          </div>

        `:E}
        ${this._renderImagePickerModal()}
      </div>
    `}_updateCard(e,t){if(!this._config)return;let n=this._config.cards.map((n,r)=>r===e?z(n,t):n);this._emit({...this._config,cards:n})}_updateCardBox(e,t){if(!this._config)return;let n=this._config.cards[e];n&&this._updateCard(e,{box:z(n.box??{},t)})}_updateField(e,t,n){if(!this._config)return;let r=this._config.cards[e];if(!r)return;let i=r.fields.map((e,r)=>r===t?z(e,n):e);this._updateCard(e,{fields:i})}_updateDefaults(e){this._config&&this._emit({...this._config,defaults:z(this._config.defaults,e)})}_updateCanvas(e){this._config&&this._emit({...this._config,canvas:z(this._config.canvas,e)})}_gridGeom(){let e=this._config?.canvas;if(e?.layout_mode!==`grid`||!e.grid)return null;let{totalW:t,totalH:n}=y(this._config),r=Math.max(1,e.grid.columns||1),i=Math.max(1,e.grid.rows||1);return{cols:r,rows:i,padding:e.grid.padding??0,cellW:t/r,cellH:n/i,totalW:t,totalH:n}}_setLayoutMode(e){if(!this._config)return;let t={...this._config.canvas??{}};if(t.layout_mode=e,e===`grid`){t.grid||={columns:10,rows:15,padding:0};let e=Math.max(1,t.grid.columns),n=Math.max(1,t.grid.rows),r=t.grid.padding??0,{totalW:i}=y(this._config),a=i/e,o=this._config.cards.map(t=>{let i=this._previewBoxes[t.id],o=i?i.x+i.w/2:t.position.x,s=i?i.y+i.h/2:t.position.y,c=Math.min(e,Math.max(0,Math.round(o*e))),l=Math.min(n,Math.max(0,Math.round(s*n))),u=t.grid_span??Math.max(1,Math.min(e,Math.round((i?.w??0)*e)||1)),d=Math.max(8,u*a-r);return{...t,anchor:`center`,grid_span:u,width:d,position:{x:R(c/e),y:R(l/n)}}}),s=this._embCards().map(t=>{let i=this._previewBoxes[t.id],o=i?i.x+i.w/2:t.position.x,s=i?i.y+i.h/2:t.position.y,c=Math.min(e,Math.max(0,Math.round(o*e))),l=Math.min(n,Math.max(0,Math.round(s*n))),u=t.grid_span??Math.max(1,Math.min(e,Math.round((i?.w??0)*e)||1)),d=Math.max(8,u*a-r);return{...t,anchor:`center`,grid_span:u,width:d,position:{x:R(c/e),y:R(l/n)}}});this._emit({...this._config,canvas:t,cards:o,embedded_cards:s});let c=o.length+s.length;c&&this._showUndoToast(`${c} card${c===1?``:`s`} re-laid out for Grid`)}else this._emit({...this._config,canvas:t})}_renderGridOverlay(){let e=this._gridGeom();if(!e)return E;let{cols:t,rows:n}=e,r=[];for(let e=0;e<=t;e++)for(let i=0;i<=n;i++)r.push(_`<div class="ec-grid-dot" style="left:${e/t*100}%;top:${i/n*100}%;"></div>`);return _`<div class="ec-grid-overlay">${r}</div>`}_renderBgOverlay(){if(!this._config)return E;let e=y(this._config),t=e.L/e.totalW*100,n=e.T/e.totalH*100,r=e.baseW/e.totalW*100,i=e.baseH/e.totalH*100;return _`
      <div class="ec-bg-ov${this._bgSelected?` selected`:``}"
        style="left:${t}%;top:${n}%;width:${r}%;height:${i}%;"
        @pointerdown=${e=>this._onBgDown(e,`move`)}
        title="Background image — drag to move, corners to resize">
        ${this._bgSelected?[`tl`,`tr`,`bl`,`br`].map(e=>_`
          <div class="ec-bg-resize ec-bg-resize-${e}"
            @pointerdown=${t=>this._onBgDown(t,e)}></div>`):E}
      </div>`}_updateBackground(e){this._config&&this._emit({...this._config,background:z(this._config.background,e)})}_flows(){return this._config?.flows??[]}_updateFlow(e,t){if(!this._config)return;let n=this._flows().map((n,r)=>r===e?z(n,t):n);this._emit({...this._config,flows:n})}_addFlow(){if(!this._config)return;let e={id:`flow-`+Date.now().toString(36),name:`Flow`,style:`dashes`,points:[{x:.4,y:.5},{x:.6,y:.5}]},t=[...this._flows(),e];this._selFlow=t.length-1,this._selPoint=-1,this._emit({...this._config,flows:t})}_addFlowFromExpanded(){if(!this._config)return;let e=this._newFlowName.trim()||`Flow`,t={id:`flow-`+Date.now().toString(36),name:e,style:`dashes`,points:[{x:.4,y:.5},{x:.6,y:.5}]},n=[...this._flows(),t];this._selFlow=n.length-1,this._pendingFlowIdx=n.length-1,this._selPoint=-1,this._showAddFlowInput=!1,this._newFlowName=``,this._emit({...this._config,flows:n})}_collapseExpanded(){this._pendingFlowIdx>=0?this._showFlowCompleteModal=!0:this._previewExpanded=!1}_goToFlow(){let e=this._pendingFlowIdx;this._showFlowCompleteModal=!1,this._previewExpanded=!1,this._pendingFlowIdx=-1;let t=this._flows()[e];this._selFlow=t?e:-1,this._navigateTo(`elements`,`flows`,t?[{key:`flow:${t.id}`,label:t.name??t.id}]:[])}_removeFlow(e){if(!this._config)return;let t=this._flows().filter((t,n)=>n!==e);this._selFlow=Math.min(this._selFlow,Math.max(0,t.length-1)),t.length===0&&(this._selFlow=-1),this._selPoint=-1,this._emit({...this._config,flows:t}),this._showUndoToast(`Flow removed`)}_duplicateFlow(e){if(!this._config)return;let t=this._flows()[e];if(!t)return;let n=I._deepClone(t);n.id=I._newId(`flow`),n.name&&(n.name+=` copy`);let r=[...this._flows()];r.splice(e+1,0,n),this._selFlow=e+1,this._selPoint=-1,this._emit({...this._config,flows:r})}_updateFlowPoint(e,t,n){if(!this._config)return;let r=this._flows().map((r,i)=>{if(i!==e)return r;let a=r.points.map((e,r)=>r===t?z(e,n):e);return{...r,points:a}});this._emit({...this._config,flows:r})}_setPointKind(e,t,n){if(!this._config)return;let r=this._flows(),a=r[e];if(!a)return;let o=a.points[t];if(!o)return;let{dx:s,dy:c}=o,l;if(n===`card`)l={card:this._config.cards[0]?.id??``,side:`center`,...s==null?{}:{dx:s},...c==null?{}:{dy:c}};else{let e=i({...o,dx:void 0,dy:void 0},this._config.cards,this._previewBoxes);l={x:R(e.x),y:R(e.y),...s==null?{}:{dx:s},...c==null?{}:{dy:c}}}let u=r.map((n,r)=>{if(r!==e)return n;let i=n.points.map((e,n)=>n===t?l:e);return{...n,points:i}});this._emit({...this._config,flows:u})}_addFlowPoint(e){if(!this._config)return;let t=this._flows().map((t,n)=>n===e?{...t,points:[...t.points,{x:0,y:0}]}:t);this._emit({...this._config,flows:t})}_onFlowLayerClick(e){if(e.target!==e.currentTarget||!this._config)return;let t=this._flows(),n=t[this._selFlow];if(!n)return;let r=e.currentTarget,i=R(e.offsetX/r.clientWidth),a=R(e.offsetY/r.clientHeight),o=[...n.points],s=this._selPoint>=0?this._selPoint:o.length-1;o.splice(s+1,0,{x:i,y:a});let c=t.map((e,t)=>t===this._selFlow?{...e,points:o}:e);this._selPoint=s+1,this._emit({...this._config,flows:c})}_removeFlowPoint(e,t){if(!this._config)return;let n=this._flows().map((n,r)=>{if(r!==e)return n;let i=n.points.filter((e,n)=>n!==t);return{...n,points:i}});if(e===this._selFlow&&this._selPoint>=0){let r=n[e]?.points.length??0;this._selPoint=Math.min(this._selPoint>t?this._selPoint-1:this._selPoint,r-1)}this._emit({...this._config,flows:n}),this._showUndoToast(`Point removed`)}_duplicateFlowPoint(e,t){if(!this._config)return;let n=this._flows()[e],r=n?.points[t];if(!n||!r)return;let i=[...n.points];i.splice(t+1,0,I._deepClone(r)),e===this._selFlow&&(this._selPoint=t+1);let a=this._flows().map((t,n)=>n===e?{...t,points:i}:t);this._emit({...this._config,flows:a})}_virtuals(){return this._config?.virtuals??[]}_addVirtual(){if(!this._config)return;let e={id:`v${Date.now()}`,name:`New virtual`,op:`add`,inputs:[]},t=[...this._virtuals(),e];this._selVirtual=t.length-1,this._emit({...this._config,virtuals:t})}_updateVirtual(e,t){if(!this._config)return;let n=this._virtuals().map((n,r)=>r===e?z(n,t):n);this._emit({...this._config,virtuals:n})}_removeVirtual(e){if(!this._config)return;let t=this._virtuals().filter((t,n)=>n!==e);this._selVirtual=Math.min(this._selVirtual,t.length-1),this._emit({...this._config,virtuals:t}),this._showUndoToast(`Virtual entity removed`)}_duplicateVirtual(e){if(!this._config)return;let t=this._virtuals()[e];if(!t)return;let n=I._deepClone(t);n.id=I._newId(`v`),n.name&&(n.name+=` copy`);let r=[...this._virtuals()];r.splice(e+1,0,n),this._selVirtual=e+1,this._emit({...this._config,virtuals:r})}_addVirtualInput(e){if(!this._config)return;let t=[...this._virtuals()[e]?.inputs??[],``];this._updateVirtual(e,{inputs:t})}_updateVirtualInput(e,t,n){let r=[...this._virtuals()[e]?.inputs??[]];r[t]=n,this._updateVirtual(e,{inputs:r})}_removeVirtualInput(e,t){let n=(this._virtuals()[e]?.inputs??[]).filter((e,n)=>n!==t);this._selVirtualInput>=0&&(this._selVirtualInput=Math.min(this._selVirtualInput>t?this._selVirtualInput-1:this._selVirtualInput,n.length-1)),this._updateVirtual(e,{inputs:n}),this._showUndoToast(`Input removed`)}_duplicateVirtualInput(e,t){let n=this._virtuals()[e];if(!n||n.inputs[t]===void 0)return;let r=[...n.inputs];r.splice(t+1,0,n.inputs[t]),this._selVirtualInput=t+1,this._updateVirtual(e,{inputs:r})}_duplicateTrigger(e,t){let n=this._virtuals()[e],r=n?.triggers?.[t];if(!n||!r)return;let i=I._deepClone(r);i.label&&(i.label+=` copy`);let a=[...n.triggers??[]];a.splice(t+1,0,i),this._selTrigger=t+1,this._updateVirtual(e,{triggers:a})}_copyVirtual(e){let t=this._virtuals()[e];t&&(this._virtualClipboard={...t})}_pasteVirtual(){if(!this._config||!this._virtualClipboard)return;let e={...this._virtualClipboard,id:`v${Date.now()}`},t=[...this._virtuals(),e];this._selVirtual=t.length-1,this._emit({...this._config,virtuals:t})}_zones(){return this._config?.zones??[]}_addZone(){if(!this._config)return;let e={id:`zone-`+Date.now().toString(36),name:`Zone`,position:{x:.5,y:.5},anchor:`center`,width:120,height:70},t=[...this._zones(),e];this._selZone=t.length-1,this._emit({...this._config,zones:t})}_updateZone(e,t){if(!this._config)return;let n=this._zones().map((n,r)=>r===e?z(n,t):n);this._emit({...this._config,zones:n})}_removeZone(e){if(!this._config)return;let t=this._zones().filter((t,n)=>n!==e);this._selZone=Math.min(this._selZone,t.length-1),t.length===0&&(this._selZone=-1),this._emit({...this._config,zones:t}),this._showUndoToast(`Zone removed`)}_duplicateZone(e){if(!this._config)return;let t=this._zones()[e];if(!t)return;let n=I._deepClone(t);n.id=I._newId(`zone`),n.name&&(n.name+=` copy`);let r=[...this._zones()];r.splice(e+1,0,n),this._selZone=e+1,this._emit({...this._config,zones:r})}_onZoneDown(e,t){e.preventDefault(),e.stopPropagation(),this._bgSelected=!1,this._selZone=t,this._syncNavTo(`elements`,`zones`,[{key:`zone:${this._zones()[t]?.id??t}`,label:this._zones()[t]?.name??this._zones()[t]?.id??`Zone ${t+1}`}]),this._dragZone=t,e.target.setPointerCapture(e.pointerId),this._zRect=this.renderRoot.querySelector(`.ec-canvas-area`).getBoundingClientRect(),this._zStartX=e.clientX,this._zStartY=e.clientY,this._zStartPos={...this._zones()[t]?.position??{x:0,y:0}}}_onZoneMove(e){if(this._dragZone<0||!this._zRect||!this._config)return;let t=R(this._zStartPos.x+(e.clientX-this._zStartX)/this._zRect.width),n=R(this._zStartPos.y+(e.clientY-this._zStartY)/this._zRect.height);this._updateZone(this._dragZone,{position:{x:t,y:n}})}_onZoneUp(e){this._dragZone>=0&&e.target.releasePointerCapture(e.pointerId),this._dragZone=-1}_zoneBox(e){let[t,n]=D[e.anchor??d(`anchor`)??`top-left`],{totalW:r,totalH:i}=y(this._config);return{x:e.position.x*r-t*e.width,y:e.position.y*i-n*e.height,w:e.width,h:e.height}}_onZoneResizeDown(e,t,n){e.preventDefault(),e.stopPropagation();let r=this._zones()[t];r&&(this._selZone=t,this._resizeZone=t,this._resizeCorner=n,e.target.setPointerCapture(e.pointerId),this._zRect=this.renderRoot.querySelector(`.ec-canvas-area`).getBoundingClientRect(),this._zStartX=e.clientX,this._zStartY=e.clientY,this._zResizeStartBox=this._zoneBox(r))}_onZoneResizeMove(e){if(this._resizeZone<0||!this._zRect||!this._config)return;let t=this._zones()[this._resizeZone];if(!t)return;let{totalW:n,totalH:r}=y(this._config),i=(e.clientX-this._zStartX)/this._zRect.width*n,a=(e.clientY-this._zStartY)/this._zRect.height*r,o=this._zResizeStartBox,s=this._resizeCorner.includes(`l`)?o.x+o.w:o.x,c=this._resizeCorner.includes(`t`)?o.y+o.h:o.y,l=this._resizeCorner.includes(`l`)?o.x:o.x+o.w,u=this._resizeCorner.includes(`t`)?o.y:o.y+o.h,f=l+i-s,p=u+a-c,m=f>=0?1:-1,h=p>=0?1:-1;f=Math.max(10,Math.abs(f))*m,p=Math.max(10,Math.abs(p))*h;let g=m>=0?s:s+f,_=h>=0?c:c+p,v=Math.abs(f),b=Math.abs(p),[x,S]=D[t.anchor??d(`anchor`)??`top-left`],C={x:R((g+x*v)/n),y:R((_+S*b)/r)};this._updateZone(this._resizeZone,{width:L(v),height:L(b),position:C})}_onZoneResizeUp(e){this._resizeZone>=0&&e.target.releasePointerCapture(e.pointerId),this._resizeZone=-1}_onBgDown(e,t){e.preventDefault(),e.stopPropagation(),this._bgSelected=!0,this._bgMode=t,e.target.setPointerCapture(e.pointerId),this._bgRect=this.renderRoot.querySelector(`.ec-canvas-area`).getBoundingClientRect(),this._bgStartX=e.clientX,this._bgStartY=e.clientY;let n=y(this._config);this._bgStart={L:n.L,T:n.T,baseW:n.baseW,baseH:n.baseH,totalW:n.totalW,totalH:n.totalH}}_onBgMove(e){if(!this._bgMode||!this._bgRect||!this._config)return;let t=this._bgStart,n=(e.clientX-this._bgStartX)/this._bgRect.width*t.totalW,r=(e.clientY-this._bgStartY)/this._bgRect.height*t.totalH,i=this._gridGeom(),a=(e,t)=>Math.round(e/t)*t,o,s,c,l;if(this._bgMode===`move`)c=t.baseW,l=t.baseH,o=Math.min(Math.max(0,t.L+n),t.totalW-c),s=Math.min(Math.max(0,t.T+r),t.totalH-l),i&&(o=Math.min(Math.max(0,a(o,i.cellW)),t.totalW-c),s=Math.min(Math.max(0,a(s,i.cellH)),t.totalH-l));else{let e=this._bgMode.includes(`l`),u=this._bgMode.includes(`t`),d=e?-n:n,f=u?-r:r,p=Math.abs(d)/t.baseW>=Math.abs(f)/t.baseH?(t.baseW+d)/t.baseW:(t.baseH+f)/t.baseH,m=e?t.L+t.baseW:t.totalW-t.L,h=u?t.T+t.baseH:t.totalH-t.T,g=Math.min(m/t.baseW,h/t.baseH),_=Math.max(20/t.baseW,20/t.baseH);p=Math.min(Math.max(p,_),g),c=t.baseW*p,l=t.baseH*p,o=e?t.L+t.baseW-c:t.L,s=u?t.T+t.baseH-l:t.T,i&&(c=Math.min(t.totalW,Math.max(i.cellW,a(c,i.cellW))),l=Math.min(t.totalH,c*(t.baseH/t.baseW)),o=e?t.L+t.baseW-c:t.L,s=u?t.T+t.baseH-l:t.T,o=Math.min(Math.max(0,a(o,i.cellW)),t.totalW-c),s=Math.min(Math.max(0,a(s,i.cellH)),t.totalH-l))}let u=t.totalW-c-o,d=t.totalH-l-s;this._updateCanvas({width:L(c),height:L(l),extend:{left:o>.5?L(o):void 0,top:s>.5?L(s):void 0,right:u>.5?L(u):void 0,bottom:d>.5?L(d):void 0}})}_onBgUp(e){this._bgMode&&e.target.releasePointerCapture(e.pointerId),this._bgMode=null}_embCards(){return this._config?.embedded_cards??[]}_addEmbCard(){if(!this._config)return;let e={id:`emb-`+Date.now().toString(36),name:`Embedded Card`,position:{x:.5,y:.5},anchor:`center`,width:200,card_config:{}},t=this._gridGeom();if(t){let{cols:n,rows:r,cellW:i,padding:a}=t,o=Math.round(n/2),s=Math.round(r/2),c=Math.max(1,Math.min(n,2));e.grid_span=c,e.width=Math.max(8,c*i-a),e.position={x:R(o/n),y:R(s/r)}}let n=[...this._embCards(),e];this._selEmbCard=n.length-1,this._emit({...this._config,embedded_cards:n})}_updateEmbCard(e,t){if(!this._config)return;let n=this._embCards().map((n,r)=>r===e?z(n,t):n);this._emit({...this._config,embedded_cards:n})}_updateEmbCardBox(e,t){let n=this._embCards()[e];n&&this._updateEmbCard(e,{box:z(n.box??{},t)})}_removeEmbCard(e){if(!this._config)return;let t=this._embCards().filter((t,n)=>n!==e);this._selEmbCard=Math.min(this._selEmbCard,t.length-1),t.length===0&&(this._selEmbCard=-1),this._selEmbCards=new Set([...this._selEmbCards].filter(t=>t!==e).map(t=>t>e?t-1:t)),this._emit({...this._config,embedded_cards:t}),this._showUndoToast(`Embedded card removed`)}_duplicateEmbCard(e){if(!this._config)return;let t=this._embCards()[e];if(!t)return;let n=I._deepClone(t);n.id=I._newId(`emb`),n.name&&(n.name+=` copy`);let r=[...this._embCards()];r.splice(e+1,0,n),this._selEmbCard=e+1,this._selEmbCards=new Set([e+1]),this._emit({...this._config,embedded_cards:r})}_onEmbCardDown(e,t){if(e.preventDefault(),e.stopPropagation(),this._bgSelected=!1,this._selEmbCard=t,this._syncNavTo(`cards`,`embedded`,[{key:`emb:${this._embCards()[t]?.id??t}`,label:this._embCards()[t]?.name??this._embCards()[t]?.id??`Embedded ${t+1}`}]),e.shiftKey||e.ctrlKey||e.metaKey){let e=new Set(this._selEmbCards);e.has(t)?e.delete(t):e.add(t),this._selEmbCards=e;return}let n=this._embCards(),r=n[t]?.group,i=r?n.map((e,t)=>({ec:e,i:t})).filter(({ec:e})=>e.group===r).map(({i:e})=>e):[t];if(this._selEmbCards=new Set(i),this._dragEmbCard=t,e.target.setPointerCapture(e.pointerId),this._ecRect=this.renderRoot.querySelector(`.ec-canvas-area`).getBoundingClientRect(),this._ecStartX=e.clientX,this._ecStartY=e.clientY,this._embDragMembers=i.map(e=>({idx:e,start:{...n[e]?.position??{x:0,y:0}}})),r){let t=this._config?.cards??[],n=t.map((e,t)=>({c:e,i:t})).filter(({c:e})=>e.group===r).map(({i:e})=>e);this._selCards=new Set(n),this._dragCard=n[0]??-1,this._hostRect=this.renderRoot.querySelector(`.ec-canvas-area`).getBoundingClientRect(),this._startX=e.clientX,this._startY=e.clientY,this._dragMembers=n.map(e=>({idx:e,start:{...t[e]?.position??{x:0,y:0}}}))}else this._selCards=new Set,this._dragCard=-1,this._dragMembers=[]}_onEmbCardMove(e){if(this._dragEmbCard<0||!this._ecRect||!this._config)return;let t=(e.clientX-this._ecStartX)/this._ecRect.width,n=(e.clientY-this._ecStartY)/this._ecRect.height,r=this._embCards().map((e,r)=>{let i=this._embDragMembers.find(e=>e.idx===r);return i?{...e,position:{x:R(i.start.x+t),y:R(i.start.y+n)}}:e}),i=this._dragMembers.length>0?this._config.cards.map((e,r)=>{let i=this._dragMembers.find(e=>e.idx===r);return i?{...e,position:{x:R(i.start.x+t),y:R(i.start.y+n)}}:e}):this._config.cards;this._emit({...this._config,cards:i,embedded_cards:r})}_onEmbCardUp(e){this._dragEmbCard>=0&&e.target.releasePointerCapture(e.pointerId),this._dragEmbCard=-1}_embConfig(e){return e.kind===`std`?this._embCards()[e.idx]?.card_config:e.kind===`field`?this._config?.cards[e.ci]?.fields[e.fi]?.embed_card_config:this._extCards()[e.ci]?.fields[e.fi]?.embed_card_config}_embSetConfig(e,t){e.kind===`std`?this._updateEmbCard(e.idx,{card_config:t}):e.kind===`field`?this._updateField(e.ci,e.fi,{embed_card_config:t}):this._updateExtField(e.ci,e.fi,{embed_card_config:t})}async _openEmbEditor(e){this._embEditorTarget=e;let t=this._embConfig(e)??{};this._embEditorYaml=JSON.stringify(t,null,2),this._embNativeEditor=null;let n=String(t?.type??``);if(n)try{let e=await window.loadCardHelpers?.();if(e?.createCardElement)try{e.createCardElement(t)}catch{}let r=n.startsWith(`custom:`)?n.slice(7):`hui-${n}-card`;await Promise.race([customElements.whenDefined(r),new Promise(e=>setTimeout(e,5e3))]);let i=customElements.get(r),a={...t};if(i?.getStubConfig)try{let e=Object.keys(this.hass?.states??{}),t=await i.getStubConfig(this.hass,e,e);t&&typeof t==`object`&&(a={...t,...a})}catch{}if(this._embEditorConfig=a,await Promise.race([customElements.whenDefined(`hui-card-element-editor`),new Promise(e=>setTimeout(e,3e3))]),customElements.get(`hui-card-element-editor`)){let e=document.createElement(`hui-card-element-editor`);e.hass=this.hass,e.value=a,e.addEventListener(`config-changed`,e=>{e.stopPropagation();let t=e.detail;t?.config&&this._embEditorTarget&&this._embSetConfig(this._embEditorTarget,t.config)}),this._embNativeEditor=e}else{let e=i?.getConfigElement;if(e){let t=await e.call(i);if(t){try{t.setConfig?.(a)}catch{}t.hass=this.hass,t.addEventListener(`config-changed`,e=>{e.stopPropagation();let t=e.detail;t?.config&&this._embEditorTarget&&this._embSetConfig(this._embEditorTarget,t.config)}),this._embNativeEditor=t}}}}catch(e){console.warn(`[mc-editor] native editor unavailable:`,e)}this._embEditorOpen=!0}_closeEmbEditor(){this._embEditorOpen=!1,this._embEditorTarget=null,this._embNativeEditor=null,this._embEditorConfig=null,this._embEditorYamlError=``}_saveEmbEditorYaml(){if(this._embEditorTarget)try{let e=JSON.parse(this._embEditorYaml);this._embSetConfig(this._embEditorTarget,e),this._closeEmbEditor()}catch(e){this._embEditorYamlError=`Invalid JSON: `+e.message}}async _openEmbPicker(e){this._embPickerTarget=e,this._embPickerSearch=``,this._embPickerOpen=!0}async _pickEmbCardType(e){this._embPickerOpen=!1,this._embPickerSearch=``;let t=this._embPickerTarget;if(!t)return;let n={...this._embConfig(t)??{},type:e};this._embSetConfig(t,n),await this._openEmbEditor(t)}_setBgImage(e,t,n){if(!this._config)return;let r=this._config.background??{},i={...r.images?.[e]??{}};n===``?delete i[t]:i[t]=n,this._updateBackground({images:{...r.images,[e]:i}})}_addCard(){if(!this._config)return;let e={id:`card-`+Date.now().toString(36),name:`Card`,position:{x:.5,y:.5},anchor:`center`,align:`center`,fields:[]},t=this._gridGeom();if(t){let{cols:n,rows:r,cellW:i,padding:a}=t,o=Math.round(n/2),s=Math.round(r/2),c=Math.max(1,Math.min(n,2));e.grid_span=c,e.width=Math.max(8,c*i-a),e.position={x:R(o/n),y:R(s/r)}}let n=[...this._config.cards,e];this._selCard=n.length-1,this._selField=-1,this._emit({...this._config,cards:n})}_removeCard(e){if(!this._config)return;let t=this._config.cards.filter((t,n)=>n!==e);this._selCard=Math.min(this._selCard,Math.max(0,t.length-1)),this._selField=-1,this._selCards=new Set(Array.from(this._selCards).filter(t=>t!==e).map(t=>t>e?t-1:t)),this._emit({...this._config,cards:t}),this._showUndoToast(`Card removed`)}static _newId(e){return e+`-`+Date.now().toString(36)+`-`+Math.random().toString(36).slice(2,6)}static _deepClone(e){return JSON.parse(JSON.stringify(e))}_duplicateCard(e){if(!this._config)return;let t=this._config.cards[e];if(!t)return;let n=I._deepClone(t);n.id=I._newId(`card`),n.fields=n.fields.map(e=>({...e,id:I._newId(`f`)})),n.name&&(n.name+=` copy`);let r=[...this._config.cards];r.splice(e+1,0,n),this._selCard=e+1,this._selField=-1,this._selCards=new Set([e+1]),this._emit({...this._config,cards:r})}_copyFields(e){let t=this._config?.cards[e];t&&(this._copiedFields=t.fields.map(e=>({...e})),this._copySourceId=t.id)}_pasteFields(e){if(!this._copiedFields||!this._config)return;let t=this._copiedFields.map(e=>({...e,id:I._newId(`f`)})),n=this._config.cards.map((n,r)=>r===e?{...n,fields:[...n.fields,...t]}:n);this._emit({...this._config,cards:n})}_copyField(e,t,n=!1){let r=(n?this._extCards():this._config?.cards??[])[e],i=r?.fields[t];r&&i&&(this._copiedField={...i},this._copiedFieldSrc={isExt:n,cardId:r.id,fieldId:i.id})}_pasteField(e,t=!1){if(!this._copiedField||!this._config)return;let n={...this._copiedField,id:I._newId(`f`)};if(t){let t=this._extCards()[e];if(!t)return;this._selExtField=t.fields.length,this._updateExtCard(e,{fields:[...t.fields,n]})}else{let t=this._config.cards[e];if(!t)return;let r=[...t.fields,n],i=this._config.cards.map((t,n)=>n===e?{...t,fields:r}:t);this._selField=r.length-1,this._emit({...this._config,cards:i})}}_duplicateField(e,t,n=!1){if(!this._config)return;let r=n?this._extCards()[e]:this._config.cards[e],i=r?.fields[t];if(!r||!i)return;let a=I._deepClone(i);a.id=I._newId(`f`),a.display_name&&(a.display_name+=` copy`);let o=[...r.fields];o.splice(t+1,0,a),n?(this._selExtField=t+1,this._updateExtCard(e,{fields:o})):(this._selField=t+1,this._updateCard(e,{fields:o}))}_updSeries(e,t,n,r,i,a=!1){let o=[...r.graph_series??[]];o[n]&&(o[n]={...o[n],...i},this._updFor(e,t,a)({graph_series:o}))}_duplicateGraphSeries(e,t,n,r){let i=(r?this._extCards()[e]:this._config?.cards[e])?.fields[t],a=i?.graph_series?.[n];if(!i||!a)return;let o=I._deepClone(a);o.label&&(o.label+=` copy`);let s=[...i.graph_series??[]];s.splice(n+1,0,o),r?this._selExtSeries=n+1:this._selSeries=n+1,this._updFor(e,t,r)({graph_series:s})}_addField(e){if(!this._config)return;let t=this._config.cards[e];if(!t)return;let n={id:`f-`+Date.now().toString(36),type:`value`,column:1},r=[...t.fields,n];this._selField=r.length-1,this._updateCard(e,{fields:r})}_removeField(e,t){if(!this._config)return;let n=this._config.cards[e];if(!n)return;let r=n.fields.filter((e,n)=>n!==t);this._selField>=r.length&&(this._selField=r.length-1),this._updateCard(e,{fields:r}),this._showUndoToast(`Field removed`)}_extCards(){return this._config?.extended_cards??[]}_updateExtDefaults(e){this._config&&this._emit({...this._config,extended_card_defaults:z(this._config.extended_card_defaults??{},e)})}_addExtCard(){if(!this._config)return;let e={id:`ext-`+Date.now().toString(36),name:`Popover Card`,columns:2,fields:[]},t=[...this._extCards(),e];this._selExtCard=t.length-1,this._selExtField=-1,this._emit({...this._config,extended_cards:t})}_removeExtCard(e){if(!this._config)return;let t=this._extCards().filter((t,n)=>n!==e);this._selExtCard=Math.min(this._selExtCard,Math.max(0,t.length-1)),this._selExtField=-1,this._emit({...this._config,extended_cards:t}),this._showUndoToast(`Popover card removed`)}_duplicateExtCard(e){if(!this._config)return;let t=this._extCards()[e];if(!t)return;let n=I._deepClone(t);n.id=I._newId(`ext`),n.fields=n.fields.map(e=>({...e,id:I._newId(`f`)})),n.name&&(n.name+=` copy`);let r=[...this._extCards()];r.splice(e+1,0,n),this._selExtCard=e+1,this._selExtField=-1,this._emit({...this._config,extended_cards:r})}_updateExtCard(e,t){if(!this._config)return;let n=this._extCards().map((n,r)=>r===e?z(n,t):n);this._emit({...this._config,extended_cards:n})}_updateExtCardBox(e,t){let n=this._extCards()[e];n&&this._updateExtCard(e,{box:z(n.box??{},t)})}_addExtField(e){if(!this._config)return;let t=this._extCards()[e];if(!t)return;let n={id:`f-`+Date.now().toString(36),type:`value`,column:1},r=[...t.fields,n];this._selExtField=r.length-1,this._updateExtCard(e,{fields:r})}_removeExtField(e,t){let n=this._extCards()[e];if(!n)return;let r=n.fields.filter((e,n)=>n!==t);this._selExtField>=r.length&&(this._selExtField=r.length-1),this._updateExtCard(e,{fields:r}),this._showUndoToast(`Field removed`)}_stepNumInput(e,t){e.preventDefault();let n=e.currentTarget.closest(`.ec-num-wrap`)?.querySelector(`input`);if(n){try{t>0?n.stepUp():n.stepDown()}catch{let e=Number(n.step)||1,r=Number(n.value)||0;n.value=String(r+t*e)}n.dispatchEvent(new Event(`change`,{bubbles:!0}))}}_numWrap(e){return _`<span class="ec-num-wrap">${e}<span class="ec-num-steppers"><button type="button" class="ec-num-step" tabindex="-1" title="Decrease" @click=${e=>this._stepNumInput(e,-1)}>−</button><button type="button" class="ec-num-step" tabindex="-1" title="Increase" @click=${e=>this._stepNumInput(e,1)}>+</button></span></span>`}_numInput(e){return this._numWrap(_`<input class="ec-input ec-input-num" type="number"
      min=${e.min??E} max=${e.max??E} step=${e.step??E}
      placeholder=${e.placeholder??E} title=${e.title??E}
      .value=${e.value==null?``:String(e.value)}
      @change=${t=>{let n=t.target.value;e.onChange(n===``?void 0:Number(n))}}
    />`)}_numRow(e,t){return this._row(e,this._numInput(t),t.hint)}_reorderArray(e,t,n,r){let i=[...e],[a]=i.splice(t,1),o=t<n?r?n-1:n:r?n:n+1;return i.splice(o,0,a),{arr:i,target:o}}_remapSelectionAfterMove(e,t,n){if(t===n||e.size===0)return e;let r=new Set;for(let i of e)i===t?r.add(n):t<n&&i>t&&i<=n?r.add(i-1):t>n&&i>=n&&i<t?r.add(i+1):r.add(i);return r}_moveCard(e,t,n){if(!this._config)return;let{arr:r,target:i}=this._reorderArray(this._config.cards,e,t,n);this._selCard=i,this._selCards=this._remapSelectionAfterMove(this._selCards,e,i),this._emit({...this._config,cards:r})}_moveExtCard(e,t,n){if(!this._config)return;let{arr:r,target:i}=this._reorderArray(this._extCards(),e,t,n);this._selExtCard=i,this._emit({...this._config,extended_cards:r})}_moveVirtual(e,t,n){if(!this._config)return;let{arr:r,target:i}=this._reorderArray(this._virtuals(),e,t,n);this._selVirtual=i,this._emit({...this._config,virtuals:r})}_moveZone(e,t,n){if(!this._config)return;let{arr:r,target:i}=this._reorderArray(this._zones(),e,t,n);this._selZone=i,this._emit({...this._config,zones:r})}_moveFlow(e,t,n){if(!this._config)return;let{arr:r,target:i}=this._reorderArray(this._flows(),e,t,n);this._selFlow=i,this._emit({...this._config,flows:r})}_moveEmbCard(e,t,n){if(!this._config)return;let{arr:r,target:i}=this._reorderArray(this._embCards(),e,t,n);this._selEmbCard=i,this._selEmbCards=this._remapSelectionAfterMove(this._selEmbCards,e,i),this._emit({...this._config,embedded_cards:r})}_movePoint(e,t,n,r){if(!this._config)return;let i=this._flows()[e];if(!i)return;let{arr:a,target:o}=this._reorderArray(i.points,t,n,r);this._selPoint=o,this._updateFlow(e,{points:a})}_moveVirtualInput(e,t,n,r){if(!this._config)return;let i=this._virtuals()[e];if(!i)return;let{arr:a,target:o}=this._reorderArray(i.inputs,t,n,r);this._selVirtualInput=o,this._updateVirtual(e,{inputs:a})}_moveTrigger(e,t,n,r){if(!this._config)return;let i=this._virtuals()[e];if(!i)return;let{arr:a,target:o}=this._reorderArray(i.triggers??[],t,n,r);this._selTrigger=o,this._updateVirtual(e,{triggers:a})}_moveOption(e,t,n,r,i,a){let o=a?this._extCards()[e]?.fields[t]:this._config?.cards[e]?.fields[t];if(!o)return;let{arr:s,target:c}=this._reorderArray(o.options??[],n,r,i);a?this._selExtOption=c:this._selOption=c,this._updFor(e,t,a)({options:s})}_moveTuItem(e,t,n,r,i,a){let o=a?this._extCards()[e]?.fields[t]:this._config?.cards[e]?.fields[t];if(!o)return;let{arr:s}=this._reorderArray(o.time_until_layout??[],n,r,i);this._updFor(e,t,a)({time_until_layout:s})}_moveGraphSeries(e,t,n,r,i){let a=this._config?.cards[e]?.fields[t];if(!a)return;let{arr:o,target:s}=this._reorderArray(a.graph_series??[],n,r,i);this._selSeries=s,this._updateField(e,t,{graph_series:o})}_moveExtGraphSeries(e,t,n,r,i){let a=this._extCards()[e]?.fields[t];if(!a)return;let{arr:o,target:s}=this._reorderArray(a.graph_series??[],n,r,i);this._selExtSeries=s,this._updateExtField(e,t,{graph_series:o})}_moveField(e,t,n,r){if(!this._config)return;let i=this._config.cards[e];if(!i)return;let{arr:a,target:o}=this._reorderArray(i.fields,t,n,r);this._selField=o,this._updateCard(e,{fields:a})}_moveExtField(e,t,n,r){let i=this._extCards()[e];if(!i)return;let{arr:a,target:o}=this._reorderArray(i.fields,t,n,r);this._selExtField=o,this._updateExtCard(e,{fields:a})}_onItemPointerDown(e,t){if(this._suppressClick=!1,e.button!==0)return;let n=e.target;if(n.closest(`.ec-item-card-actions`))return;let r=!!n.closest(`.ec-drag-handle`);if(e.pointerType!==`mouse`&&!r)return;let i=e.currentTarget,a=[...t.split(`:`).slice(0,-1),``].join(`:`),o=[...this.renderRoot.querySelectorAll(`[data-drag-key^="${a}"]`)];if(!(o.length<2)){try{i.setPointerCapture(e.pointerId)}catch{}this._ptrDrag={key:t,pointerId:e.pointerId,row:i,siblings:o,scroller:i.closest(`.ec-panel-body`),startY:e.clientY,lastY:e.clientY,active:!1,raf:0},r&&(this._suppressClick=!0,e.preventDefault())}}_onItemPointerMove(e){let t=this._ptrDrag;if(t&&e.pointerId===t.pointerId){if(t.lastY=e.clientY,!t.active){if(Math.abs(e.clientY-t.startY)<I._PTR_DRAG_SLOP)return;t.active=!0,this._dragSrc=t.key,this._suppressClick=!0}e.preventDefault(),this._ptrTrack(),this._ptrTickScroll()}}_ptrTrack(){let e=this._ptrDrag;if(!e?.active)return;let t=null,n=!1;for(let r of e.siblings){let i=r.getBoundingClientRect();if(e.lastY>=i.top&&e.lastY<=i.bottom){t=r.dataset.dragKey??null,n=e.lastY<i.top+i.height/2;break}}if(!t&&e.siblings.length){let r=e.siblings[0].getBoundingClientRect(),i=e.siblings[e.siblings.length-1].getBoundingClientRect();e.lastY<r.top?(t=e.siblings[0].dataset.dragKey??null,n=!0):e.lastY>i.bottom&&(t=e.siblings[e.siblings.length-1].dataset.dragKey??null,n=!1)}t===e.key&&(t=null),(this._dropKey!==t||this._dropBefore!==n)&&(this._dropKey=t,this._dropBefore=n)}_ptrTickScroll(){let e=this._ptrDrag;if(!e?.active||!e.scroller)return;let t=I,n=e.scroller.getBoundingClientRect(),r=n.top+t._PTR_EDGE-e.lastY,i=e.lastY-(n.bottom-t._PTR_EDGE);if((r>0?-r:i>0?i:0)===0){e.raf&&=(cancelAnimationFrame(e.raf),0);return}if(e.raf)return;let a=()=>{let e=this._ptrDrag;if(!e?.active||!e.scroller)return;let n=e.scroller.getBoundingClientRect(),r=n.top+t._PTR_EDGE-e.lastY,i=e.lastY-(n.bottom-t._PTR_EDGE),o=r>0?-Math.min(r,t._PTR_EDGE):i>0?Math.min(i,t._PTR_EDGE):0;o===0?e.raf=0:(e.scroller.scrollTop+=o/t._PTR_EDGE*t._PTR_SCROLL_MAX,this._ptrTrack(),e.raf=requestAnimationFrame(a))};e.raf=requestAnimationFrame(a)}_onItemPointerUp(e){let t=this._ptrDrag;if(!t||e.pointerId!==t.pointerId)return;let n=this._dropKey,r=this._dropBefore,i=t.active,a=t.key;this._ptrEndDrag(),i&&n&&n!==a&&this._moveByKeys(a,n,r)}_onItemPointerCancel(e){this._ptrDrag&&e.pointerId!==this._ptrDrag.pointerId||this._ptrEndDrag()}_ptrEndDrag(){let e=this._ptrDrag;if(e){e.raf&&cancelAnimationFrame(e.raf);try{e.row.releasePointerCapture(e.pointerId)}catch{}}this._ptrDrag=null,this._dragSrc=null,this._dropKey=null}_onItemCardKeydown(e,t,n){if(e.key===`Enter`||e.key===` `){if(e.target!==e.currentTarget)return;e.preventDefault(),n(e)}else if(t!=null&&e.altKey&&(e.key===`ArrowUp`||e.key===`ArrowDown`)){e.preventDefault();let n=e.key===`ArrowUp`,r=t.split(`:`),i=Number(r[r.length-1])+(n?-1:1);if(i<0)return;let a=[...r.slice(0,-1),``].join(`:`),o=this.renderRoot?.querySelectorAll(`[data-drag-key^="${a}"]`);if(!o||i>=o.length)return;let s=[...r.slice(0,-1),String(i)].join(`:`);this._moveByKeys(t,s,n),this.updateComplete.then(()=>{(this.renderRoot?.querySelector(`[data-drag-key="${s}"]`))?.focus()})}}_moveByKeys(e,t,n){let[r,...i]=e.split(`:`),[a,...o]=t.split(`:`);if(r!==a)return;let s=e=>e.every(e=>Number.isInteger(Number(e))&&Number(e)>=0);if(i.length!==0&&i.length===o.length&&s(i)&&s(o)){if(r===`card`)this._moveCard(Number(i[0]),Number(o[0]),n);else if(r===`field`){let[e,t]=i.map(Number),[r,a]=o.map(Number);if(e!==r)return;this._moveField(e,t,a,n)}else if(r===`extfield`){let[e,t]=i.map(Number),[r,a]=o.map(Number);if(e!==r)return;this._moveExtField(e,t,a,n)}else if(r===`extcard`)this._moveExtCard(Number(i[0]),Number(o[0]),n);else if(r===`virt`)this._moveVirtual(Number(i[0]),Number(o[0]),n);else if(r===`zone`)this._moveZone(Number(i[0]),Number(o[0]),n);else if(r===`flow`)this._moveFlow(Number(i[0]),Number(o[0]),n);else if(r===`emb`)this._moveEmbCard(Number(i[0]),Number(o[0]),n);else if(r===`opt`||r===`eopt`){let[e,t,a]=i.map(Number),[s,c,l]=o.map(Number);if(e!==s||t!==c)return;this._moveOption(e,t,a,l,n,r===`eopt`)}else if(r===`tu`||r===`etu`){let[e,t,a]=i.map(Number),[s,c,l]=o.map(Number);if(e!==s||t!==c)return;this._moveTuItem(e,t,a,l,n,r===`etu`)}else if(r===`pt`){let[e,t]=i.map(Number),[r,a]=o.map(Number);if(e!==r)return;this._movePoint(e,t,a,n)}else if(r===`vin`){let[e,t]=i.map(Number),[r,a]=o.map(Number);if(e!==r)return;this._moveVirtualInput(e,t,a,n)}else if(r===`trig`){let[e,t]=i.map(Number),[r,a]=o.map(Number);if(e!==r)return;this._moveTrigger(e,t,a,n)}else if(r===`gs`){let[e,t,r]=i.map(Number),[a,s,c]=o.map(Number);if(e!==a||t!==s)return;this._moveGraphSeries(e,t,r,c,n)}else if(r===`egs`){let[e,t,r]=i.map(Number),[a,s,c]=o.map(Number);if(e!==a||t!==s)return;this._moveExtGraphSeries(e,t,r,c,n)}}}_updateExtField(e,t,n){let r=this._extCards()[e];if(!r)return;let i=r.fields.map((e,r)=>r===t?z(e,n):e);this._updateExtCard(e,{fields:i})}_alignCards(e){if(!this._config||this._selCards.size<2)return;let t=Array.from(this._selCards),n=this._config.cards,r=t.map(e=>({i:e,pos:{...n[e].position}})),i=r.map(e=>e.pos.x),a=r.map(e=>e.pos.y),o=Math.min(...i),s=Math.max(...i),c=Math.min(...a),l=Math.max(...a),u=n.map((t,n)=>{if(!this._selCards.has(n))return t;let{x:r,y:i}=t.position;return e===`left`&&(r=R(o)),e===`right`&&(r=R(s)),e===`centerH`&&(r=R((o+s)/2)),e===`top`&&(i=R(c)),e===`bottom`&&(i=R(l)),e===`middleV`&&(i=R((c+l)/2)),{...t,position:{x:r,y:i}}});this._emit({...this._config,cards:u})}_distribute(e){if(!this._config||this._selCards.size<2)return;let t=Array.from(this._selCards).sort((t,n)=>this._config.cards[t].position[e]-this._config.cards[n].position[e]),n=t.length,r=this._config.cards,i=r[t[0]].position[e],a=r[t[n-1]].position[e],o=n>1?(a-i)/(n-1):0,s=r.map((n,r)=>{let a=t.indexOf(r);if(a<0)return n;let s=R(i+o*a);return{...n,position:{...n.position,[e]:s}}});this._emit({...this._config,cards:s})}_distributeCanvas(e){if(!this._config||this._selCards.size<2)return;let t=Array.from(this._selCards).sort((t,n)=>this._config.cards[t].position[e]-this._config.cards[n].position[e]),n=t.length,r=this._config.cards.map((r,i)=>{let a=t.indexOf(i);if(a<0)return r;let o=R((a+1)/(n+1));return{...r,position:{...r.position,[e]:o}}});this._emit({...this._config,cards:r})}_alignGroupToCanvas(e){if(!this._config||this._selCards.size<1)return;let t=Array.from(this._selCards),n=this._config.cards,r=t.map(t=>n[t].position[e]),i=.5-(Math.min(...r)+Math.max(...r))/2,a=n.map((t,n)=>this._selCards.has(n)?{...t,position:{...t.position,[e]:R(t.position[e]+i)}}:t);this._emit({...this._config,cards:a})}_groupCards(){if(!this._config||this._selCards.size+this._selEmbCards.size<2)return;let e=`g-`+Date.now().toString(36),t=this._config.cards.map((t,n)=>this._selCards.has(n)?{...t,group:e}:t),n=this._embCards().map((t,n)=>this._selEmbCards.has(n)?{...t,group:e}:t);this._emit({...this._config,cards:t,embedded_cards:n})}_ungroupCards(){if(!this._config)return;let e=this._config.cards.map((e,t)=>{if(!this._selCards.has(t))return e;let{group:n,...r}=e;return r}),t=this._embCards().map((e,t)=>{if(!this._selEmbCards.has(t))return e;let{group:n,...r}=e;return r});this._emit({...this._config,cards:e,embedded_cards:t})}_applySelectionGap(e,t){if(!this._config)return;let{totalW:n,totalH:r}=y(this._config),i=e===`x`?n:r,a=e===`x`?r:n,o=this._config.cards,s=this._embCards(),c=[],l=(t,n,r)=>{let i=this._previewBoxes[r.id];if(!i)return;let o=r.anchor??d(`anchor`)??`top-left`,s=(e===`x`?i.y:i.x)*a,l=s+(e===`x`?i.h:i.w)*a;c.push({kind:t,idx:n,box:i,anchor:o,crossStart:s,crossEnd:l})};for(let e of this._selCards){let t=o[e];t&&l(`card`,e,t)}for(let e of this._selEmbCards){let t=s[e];t&&l(`emb`,e,t)}if(c.length<2)return;let u=[...c].sort((e,t)=>e.crossStart-t.crossStart),f=[],p=[],m=-1/0;for(let e of u)p.length===0||e.crossStart<m?(p.push(e),m=Math.max(m,e.crossEnd)):(f.push(p),p=[e],m=e.crossEnd);p.length>0&&f.push(p);let h=new Map,g=new Map;for(let n of f){if(n.length<2)continue;n.sort((t,n)=>e===`x`?t.box.x-n.box.x:t.box.y-n.box.y);let r=n[0],a=(e===`x`?r.box.x:r.box.y)*i+(e===`x`?r.box.w:r.box.h)*i;for(let r=1;r<n.length;r++){let c=n[r],l=(e===`x`?c.box.w:c.box.h)*i,u=a+t,[d,f]=D[c.anchor],p=R((u+(e===`x`?d:f)*l)/i),m=c.kind===`card`?o[c.idx]:s[c.idx],_=e===`x`?{x:p,y:m.position.y}:{x:m.position.x,y:p};(c.kind===`card`?h:g).set(c.idx,_),a=u+l}}if(h.size===0&&g.size===0)return;let _=o.map((e,t)=>h.has(t)?{...e,position:h.get(t)}:e),v=s.map((e,t)=>g.has(t)?{...e,position:g.get(t)}:e);this._emit({...this._config,cards:_,embedded_cards:v})}_syncNavTo(e,t,n){this._navigateTo(e,t,n)}_onCardDown(e,t){if(e.preventDefault(),this._bgSelected=!1,e.altKey){let t=this._config?.cards??[],n=this._previewBoxes,r=this.renderRoot.querySelector(`.ec-canvas-area`);if(r&&Object.keys(n).length>0){let i=r.getBoundingClientRect(),a=(e.clientX-i.left)/i.width,o=(e.clientY-i.top)/i.height,s=t.map((e,t)=>({idx:t,box:n[e.id]})).filter(e=>!!e.box&&a>=e.box.x&&a<=e.box.x+e.box.w&&o>=e.box.y&&o<=e.box.y+e.box.h).map(e=>e.idx).sort((e,t)=>e-t);if(s.length>0){let e=s.indexOf(this._selCard),n=e>=0?s[(e+1)%s.length]:s[0];this._selCard=n,this._selField=-1,this._syncNavTo(`cards`,`mosaic`,[{key:`card:${t[n]?.id??n}`,label:t[n]?.name??`Card ${n+1}`}]);let r=t[n]?.group;this._selCards=new Set(r?t.map((e,t)=>({c:e,idx:t})).filter(({c:e})=>e.group===r).map(({idx:e})=>e):[n])}}return}if(this._selCard=t,this._selField=-1,this._syncNavTo(`cards`,`mosaic`,[{key:`card:${this._config?.cards[t]?.id??t}`,label:this._config?.cards[t]?.name??`Card ${t+1}`}]),e.shiftKey||e.ctrlKey||e.metaKey){let e=new Set(this._selCards);e.has(t)?e.delete(t):e.add(t),this._selCards=e;return}let n=this._config?.cards??[],r=n[t]?.group,i=r?n.map((e,t)=>({c:e,idx:t})).filter(({c:e})=>e.group===r).map(({idx:e})=>e):[t];if(this._selCards=new Set(i),this._dragCard=t,e.target.setPointerCapture(e.pointerId),this._hostRect=this.renderRoot.querySelector(`.ec-canvas-area`).getBoundingClientRect(),this._startX=e.clientX,this._startY=e.clientY,this._dragMembers=i.map(e=>({idx:e,start:{...n[e]?.position??{x:0,y:0}}})),r){let e=this._embCards(),t=e.map((e,t)=>({ec:e,idx:t})).filter(({ec:e})=>e.group===r).map(({idx:e})=>e);this._selEmbCards=new Set(t),this._embDragMembers=t.map(t=>({idx:t,start:{...e[t]?.position??{x:0,y:0}}}))}else this._selEmbCards=new Set,this._embDragMembers=[]}_onCardMove(e){if(this._dragCard<0||!this._hostRect||!this._config)return;let t=(e.clientX-this._startX)/this._hostRect.width,n=(e.clientY-this._startY)/this._hostRect.height,r=this._config.cards.map((e,r)=>{let i=this._dragMembers.find(e=>e.idx===r);return i?{...e,position:{x:R(i.start.x+t),y:R(i.start.y+n)}}:e}),i=this._embDragMembers.length>0?this._embCards().map((e,r)=>{let i=this._embDragMembers.find(e=>e.idx===r);return i?{...e,position:{x:R(i.start.x+t),y:R(i.start.y+n)}}:e}):this._embCards();this._emit({...this._config,cards:r,embedded_cards:i})}_onCardUp(e){let t=this._gridGeom();if(t&&this._config&&(this._dragMembers.length>0||this._embDragMembers.length>0)){let{cols:e,rows:n}=t,r=this._config.cards,i=this._embCards(),a=[];for(let e of this._dragMembers){let t=r[e.idx];t&&a.push({kind:`card`,idx:e.idx,box:this._previewBoxes[t.id],pos:t.position})}for(let e of this._embDragMembers){let t=i[e.idx];t&&a.push({kind:`emb`,idx:e.idx,box:this._previewBoxes[t.id],pos:t.position})}if(a.length===1){let t=a[0],o=(t.kind===`card`?r[t.idx]?.anchor:i[t.idx]?.anchor)??d(`anchor`)??`top-left`,[s,c]=D[o],l=t.box?t.box.x+s*t.box.w:t.pos.x,u=t.box?t.box.y+c*t.box.h:t.pos.y,f=Math.min(e,Math.max(0,Math.round(l*e))),p=Math.min(n,Math.max(0,Math.round(u*n))),m={x:R(f/e),y:R(p/n)};if(t.kind===`card`){let e=r.map((e,n)=>n===t.idx?{...e,position:m}:e);this._emit({...this._config,cards:e})}else{let e=i.map((e,n)=>n===t.idx?{...e,position:m}:e);this._emit({...this._config,embedded_cards:e})}}else if(a.length>=2){let t=1/0,o=1/0,s=-1/0,c=-1/0;for(let e of a)e.box?(t=Math.min(t,e.box.x),o=Math.min(o,e.box.y),s=Math.max(s,e.box.x+e.box.w),c=Math.max(c,e.box.y+e.box.h)):(t=Math.min(t,e.pos.x),o=Math.min(o,e.pos.y),s=Math.max(s,e.pos.x),c=Math.max(c,e.pos.y));let l={x:(t+s)/2,y:(o+c)/2},u=Math.min(e,Math.max(0,Math.round(l.x*e))),d=Math.min(n,Math.max(0,Math.round(l.y*n))),f={x:u/e-l.x,y:d/n-l.y},p=r.map((e,t)=>this._dragMembers.some(e=>e.idx===t)?{...e,position:{x:R(e.position.x+f.x),y:R(e.position.y+f.y)}}:e),m=i.map((e,t)=>this._embDragMembers.some(e=>e.idx===t)?{...e,position:{x:R(e.position.x+f.x),y:R(e.position.y+f.y)}}:e);this._emit({...this._config,cards:p,embedded_cards:m})}}e.target.releasePointerCapture(e.pointerId),this._dragCard=-1,this._dragMembers=[],this._embDragMembers=[]}_onPointDown(e,t){if(e.preventDefault(),e.stopPropagation(),this._selPoint=t,!this._config)return;let n=this._flows()[this._selFlow];if(!n)return;let r=n.points[t];r&&(e.shiftKey?(this._removeFlowPoint(this._selFlow,t),this._selPoint=-1):(this._syncNavTo(`elements`,`flows`,[{key:`flow:${n.id}`,label:n.name??n.id},{key:`pt:${t}`,label:`Point ${t+1}`}]),r.card??(this._dragPoint=t,e.target.setPointerCapture(e.pointerId),this._pRect=this.renderRoot.querySelector(`.ec-canvas-area`).getBoundingClientRect(),this._pStartX=e.clientX,this._pStartY=e.clientY,this._pStartPos={x:r.x??0,y:r.y??0},this._snapAxis=null)))}_onPointMove(e){if(this._dragPoint<0||!this._pRect||!this._config)return;let t=R(this._pStartPos.x+(e.clientX-this._pStartX)/this._pRect.width),n=R(this._pStartPos.y+(e.clientY-this._pStartY)/this._pRect.height),r=t,a=n;if(e.ctrlKey){let r=this._flows()[this._selFlow];if(r&&this._pRect){let a=this._config.cards,o=this._previewBoxes,s=this._dragPoint,c=s>0?r.points[s-1]:null,l=s<r.points.length-1?r.points[s+1]:null,u=c?i(c,a,o):null,d=l?i(l,a,o):null,f=this._pRect.width,p=this._pRect.height;if(u&&d)Math.hypot((t-u.x)*f,(n-d.y)*p)<=Math.hypot((t-d.x)*f,(n-u.y)*p)?(t=u.x,n=d.y):(t=d.x,n=u.y);else{let r=u??d;if(r){if(this._snapAxis===null){let i=e.clientX-this._pStartX,a=e.clientY-this._pStartY;this._snapAxis=Math.hypot(i,a)>4?Math.abs(i)>=Math.abs(a)?`y`:`x`:Math.abs(t-r.x)*f<Math.abs(n-r.y)*p?`x`:`y`}this._snapAxis===`x`?t=r.x:n=r.y}}}}{let e=!1;e:for(let i of this._config.cards){let o=this._previewBoxes[i.id];if(o)for(let s of[`top`,`right`,`bottom`,`left`]){let c,l;switch(s){case`top`:c=o.x+o.w/2,l=o.y;break;case`right`:c=o.x+o.w,l=o.y+o.h/2;break;case`bottom`:c=o.x+o.w/2,l=o.y+o.h;break;case`left`:c=o.x,l=o.y+o.h/2}if(Math.hypot((r-c)*this._pRect.width,(a-l)*this._pRect.height)<=24){t=c,n=l,this._snapAnchor={card:i.id,side:s},e=!0;break e}}}e||(this._snapAnchor=null)}this._updateFlowPoint(this._selFlow,this._dragPoint,{x:t,y:n})}_onPointUp(e){this._dragPoint>=0&&(e.target.releasePointerCapture(e.pointerId),this._snapAnchor&&this._updateFlowPoint(this._selFlow,this._dragPoint,{card:this._snapAnchor.card,side:this._snapAnchor.side,x:void 0,y:void 0})),this._dragPoint=-1,this._snapAnchor=null,this._snapAxis=null}_ptSegDist(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c===0?0:Math.max(0,Math.min(1,((e-n)*o+(t-r)*s)/c));return Math.hypot(e-n-l*o,t-r-l*s)}_onCanvasAreaClick(e){e.target.closest(`.ec-bg-ov,.ec-bg-resize`)||(this._bgSelected=!1);let t=this._flows();if(t.length===0||e.target.closest(`.ec-handle,.ec-card-ov,.ec-emb-handle,.ec-emb-ov,.ec-zone-handle,.ec-flow-node,.ec-snap`))return;let n=e.currentTarget.getBoundingClientRect(),r=e.clientX-n.left,a=e.clientY-n.top,o=this._config?.cards??[],s=-1,c=1/0;for(let e=0;e<t.length;e++){let l=t[e].points.map(e=>{let t=i(e,o,this._previewBoxes);return{x:t.x*n.width,y:t.y*n.height}});for(let t=0;t<l.length-1;t++){let n=this._ptSegDist(r,a,l[t].x,l[t].y,l[t+1].x,l[t+1].y);n<c&&(c=n,s=e)}}if(s>=0&&c<=10){this._selFlow=s,this._selPoint=-1;let e=t[s];this._syncNavTo(`elements`,`flows`,[{key:`flow:${e.id}`,label:e.name??e.id}])}}_syncPreviewDialog(){let e=this.renderRoot?.querySelector(`dialog.ec-preview`);if(!e)return;let t=e.matches(`:modal`);this._previewExpanded&&!t?(e.open&&e.close(),e.showModal()):this._previewExpanded||!t&&e.open||(e.open&&e.close(),e.show())}_sizeExpandedCanvas(){let e=this.renderRoot?.querySelector(`.ec-canvas-area`);if(!e)return;if(!this._previewExpanded){e.style.width&&e.style.removeProperty(`width`);return}let t=this.renderRoot?.querySelector(`.ec-preview`);if(!t)return;this._previewRO||(this._previewRO=new ResizeObserver(()=>this._sizeExpandedCanvas()),this._previewRO.observe(t),window.addEventListener(`resize`,this._onWindowResize));let{totalW:n,totalH:r}=y(this._config);if(!n||!r)return;let i=this.renderRoot?.querySelector(`.ec-expanded-bottom-bar`),a=t.clientWidth,o=window.innerHeight-(i?.offsetHeight??0);if(a<=0||o<=0)return;let s=`${Math.floor(Math.min(a,o*n/r))}px`;e.style.width!==s&&(e.style.width=s)}connectedCallback(){super.connectedCallback(),window.addEventListener(`keydown`,this._onUndoKeydown)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener(`keydown`,this._onUndoKeydown),clearTimeout(this._toastTimer),this._previewRO?.disconnect(),this._previewRO=void 0,window.removeEventListener(`resize`,this._onWindowResize)}shouldUpdate(e){if(!e.has(`hass`)||e.size>1)return!0;let t=e.get(`hass`);if(!t||!this.hass)return!0;for(let e of this._referencedEntities())if(t.states[e]!==this.hass.states[e])return!0;return this._forwardHass(),!1}_referencedEntities(){let e=this._config;if(!e)return[];if(this._refEntityCache?.config===e)return this._refEntityCache.ids;let t=ge(e);return this._refEntityCache={config:e,ids:t},t}_forwardHass(){let e=this.renderRoot,t=this.hass;if(!e||!t)return;let n=(e,t)=>{e.hass=t};e.querySelectorAll(`ha-entity-picker, ha-icon-picker, ha-selector, ha-service-control, ha-navigation-picker`).forEach(e=>n(e,t));let r=e.querySelectorAll(`ha-service-picker`);if(r.length){let e=this._actionHass();r.forEach(t=>n(t,e))}e.querySelectorAll(c).forEach(e=>n(e,t)),this._embNativeEditor&&n(this._embNativeEditor,t)}_focusEdgeGuard(){let e=this.renderRoot,t=e?.activeElement??null;for(;t&&t.shadowRoot?.activeElement;)e=t.shadowRoot,t=e.activeElement;if(!t)return!0;let n=t.tagName.toLowerCase();return n===`input`||n===`textarea`||n===`select`?!1:!t.isContentEditable}updated(e){if(this._config&&(e.has(`_config`)||e.has(`_previewExpanded`))&&this.renderRoot?.querySelectorAll(c).forEach(e=>e.setConfig(this._config)),this._syncPreviewDialog(),this._sizeExpandedCanvas(),!this._cpOpenId)this._cpFocusedId=null;else if(this._cpFocusedId!==this._cpOpenId){let e=this.renderRoot?.querySelector(`.ec-cp-popup`);e&&(e.focus({preventScroll:!0}),this._cpFocusedId=this._cpOpenId)}let t=this._navScrollKey();if(t!==this._lastScrollKey){let e=+!!this._navPanel+this._navPath.length,n=this.renderRoot?.querySelector(`.ec-panel-body`);n&&(n.scrollTop=e<this._lastScrollDepth?this._panelScroll.get(t)??0:0),(this.renderRoot?.querySelector(`.ec-panel-header-title`))?.focus({preventScroll:!0}),this._lastScrollKey=t,this._lastScrollDepth=e}if(this._previewExpanded&&!this._wasPreviewExpanded&&this._focusEdgeGuard()&&(this.renderRoot?.querySelector(`.ec-preview`))?.focus(),this._showAddFlowInput&&!this._wasShowAddFlowInput&&this._focusEdgeGuard()&&(this.renderRoot?.querySelector(`.ec-flow-name-input`))?.focus(),this._wasPreviewExpanded=this._previewExpanded,this._wasShowAddFlowInput=this._showAddFlowInput,this._embEditorOpen&&this._embNativeEditor){let e=this.renderRoot.querySelector(`#emb-native-slot`);if(e&&!e.contains(this._embNativeEditor)){e.innerHTML=``,e.appendChild(this._embNativeEditor);let t=this._embEditorConfig??(this._embEditorTarget?this._embConfig(this._embEditorTarget):void 0);if(t){let e=this._embNativeEditor;try{e.setConfig?.(t)}catch{}e.value=t}this._embNativeEditor.hass=this.hass}}this._syncCustomColorVars(),this._pickerStyleRetries=0,this._stylePickers()}_syncCustomColorVars(){let e=r(this._config?.defaults),t=e.map(([e])=>e.slice(9));for(let e of this._mccustApplied)t.includes(e)||this.style.removeProperty(`--mccust_${e}`);for(let[t,n]of e)this.style.setProperty(t,n);this._mccustApplied=t}_stylePickers(){[this._styleEntityPickers(),this._styleWalkedPickers()].some(Boolean)&&!this._pickerStyleScheduled&&this._pickerStyleRetries<60&&(this._pickerStyleScheduled=!0,this._pickerStyleRetries++,requestAnimationFrame(()=>{this._pickerStyleScheduled=!1,this._stylePickers()}))}_injectPickerStyle(e){let t=e?.shadowRoot;if(!t)return!1;if(t.querySelector(`style[data-mc-picker]`))return!0;let n=document.createElement(`style`);return n.setAttribute(`data-mc-picker`,``),n.textContent=`
      :host {
        border-radius: 6px !important;
        min-height: ${I.PICKER_HEIGHT}px !important;
      }
      :host::after, :host::before { content: none !important; }
      #item > md-item {
        border-radius: 6px !important;
        color: var(--mce-primary) !important;
        min-height: ${I.PICKER_HEIGHT}px !important;
        padding-top: 0 !important;
        padding-bottom: 0 !important;
        font-size: 15px !important;
        --mdc-icon-size: 20px;
      }
    `,t.appendChild(n),!0}_findInShadow(e,t,n=6){let r=[e];for(let e=0;e<n&&r.length;e++){let e=[];for(let n of r){let r=n.shadowRoot;if(!r)continue;let i=r.querySelector(t);if(i)return i;r.querySelectorAll(`*`).forEach(t=>{t.shadowRoot&&e.push(t)})}r=e}return null}_styleWalkedPickers(){let e=!1;for(let t of I._WALKED_PICKERS){let n=this.renderRoot?.querySelectorAll(t);n&&n.length!==0&&n.forEach(t=>{if(this._styledPickers.has(t))return;let n=this._findInShadow(t,`ha-combo-box-item`,8);this._injectPickerStyle(n)?this._styledPickers.add(t):e=!0})}return e}_styleEntityPickers(){let e=this.renderRoot?.querySelectorAll(`ha-entity-picker`);if(!e||e.length===0)return!1;let t=!1;return e.forEach(e=>{if(this._styledPickers.has(e))return;let n=e.shadowRoot?.querySelector(`ha-generic-picker`)?.shadowRoot?.querySelector(`ha-picker-field`)?.shadowRoot?.querySelector(`ha-combo-box-item`);this._injectPickerStyle(n)?this._styledPickers.add(e):t=!0}),t}_iconPicker(e,t,n){return _`<ha-icon-picker
      .hass=${this.hass}
      .value=${e??``}
      .placeholder=${n??``}
      @value-changed=${e=>{t(e.detail.value||void 0)}}
    ></ha-icon-picker>`}_entitySelector(e){let{label:t=`Entity`,entity:n,onEntity:r,includeVirtuals:i=!0,attribute:a,onAttribute:o,attributePlaceholder:s}=e,c=n?.startsWith(`virtual:`)??!1,l=!n||Object.keys(this.hass?.states[n]?.attributes??{}).length>0;return _`
      ${this._row(t,c?_`<div style="display:flex;gap:4px;align-items:center;">
              <span class="ec-input" style="flex:1;opacity:0.8;">
                ${this._virtuals().find(e=>`virtual:${e.id}`===n)?.name??n}
              </span>
              <button class="ec-btn-clear" @click=${()=>r(void 0)} title="Switch to real entity">✕</button>
            </div>`:_`<ha-entity-picker
              .hass=${this.hass}
              .value=${n??``}
              allow-custom-entity
              @value-changed=${e=>r(e.detail.value)}
            ></ha-entity-picker>`,`The entity this reads its value from.`)}
      ${i&&!c&&this._virtuals().length>0?this._row(`Virtual Entity`,_`<select class="ec-select"
          .value=${``}
          @change=${e=>{let t=e.target.value;t&&r(t),e.target.value=``}}
        >
          <option value="">(pick a virtual)</option>
          ${this._virtuals().map(e=>_`<option value=${`virtual:`+e.id}>${e.name}</option>`)}
        </select>`,`Use a virtual entity from Elements ▸ Virtual Entities instead of a real one. Picking one replaces the entity above.`):E}
      ${o&&!c&&l?this._row(`Attribute`,_`<ha-selector
          class="ec-attr-picker"
          .hass=${this.hass}
          .selector=${{attribute:{entity_id:n||void 0}}}
          .value=${a}
          .placeholder=${s}
          .required=${!1}
          @value-changed=${e=>{let t=e.detail.value;o(typeof t==`string`&&t?t:void 0)}}
        ></ha-selector>`,`Read one of the entity's attributes instead of its state.`):E}
    `}_boxRows(e,t,n,r=!0,i=`Rounds the corners of the box.`){return _`
      ${this._gradientRows({id:`${e}-bg`,label:`Background`,toLabel:`Gradient to`,colorHint:`The box's fill colour. Leave blank for no fill, so whatever sits behind shows through.`,color:t.background,color2:t.background2,angle:t.background_angle,setColor:e=>n({background:e}),setColor2:e=>n({background2:e}),setAngle:e=>n({background_angle:e}),clearGradient:()=>n({background2:void 0,background_angle:void 0}),onClearColor:()=>n({background:void 0,background_alpha:void 0})})}

      ${this._row(`Opacity`,_`<div class="ec-opacity-row">
          <input type="range" min="0" max="1" step="0.01"
            .value=${String(t.background_alpha??d(`box_background_alpha`)??1)}
            @input=${e=>{n({background_alpha:parseFloat(e.target.value)})}}
          />
          <span class="ec-opacity-val">${Math.round((t.background_alpha??d(`box_background_alpha`)??1)*100)}%</span>
          <button class="ec-btn-clear" @click=${()=>n({background_alpha:void 0})} title="Clear">✕</button>
        </div>`,`How opaque the background colour is. The border and contents are unaffected.`)}

      ${this._row(`Border`,_`<input type="checkbox" .checked=${t.border??!1}
          @change=${e=>n({border:e.target.checked})}
        />`,`Draws a border around the box, in Border Color below.`)}

      ${t.border?_`
        ${this._row(`Border Color`,this._colorPicker(`${e}-col`,t.color,e=>n({color:e})),`Colour of the border — not a fill. The fill is Background above.`)}

        ${this._numRow(`Border width (px)`,{value:t.border_width,onChange:e=>n({border_width:e}),min:0,placeholder:`1`,hint:`Thickness of the border line.`})}
      `:E}

      ${this._numRow(`Radius (px)`,{value:t.radius,onChange:e=>n({radius:e}),min:0,placeholder:`0`,hint:i})}

      ${this._numRow(`Padding (px)`,{value:t.padding,onChange:e=>n({padding:e}),min:0,placeholder:`0`,hint:`Space between the edge of the box and its contents.`})}

      ${this._row(`Shadow`,_`<input type="checkbox" .checked=${t.shadow??!1}
          @change=${e=>n({shadow:e.target.checked})}
        />`,`Casts a shadow behind the box, shaped by the rows below.`)}

      ${t.shadow?_`
        ${this._row(`Shadow type`,_`<select class="ec-select"
            .value=${t.shadow_mode??d(`box_shadow_mode`)??`drop`}
            @change=${e=>{n({shadow_mode:e.target.value===`box`?`box`:void 0})}}
          >
            <option value="drop" .selected=${(t.shadow_mode??`drop`)===`drop`}>Drop — offset, directional</option>
            <option value="box" .selected=${t.shadow_mode===`box`}>Box — even halo all round</option>
          </select>`,`Drop casts to one side, shaped by the offsets. Box surrounds the box evenly — the glow look, with blur and spread to tune its reach.`)}

        ${this._row(`Shadow color`,this._colorPicker(`${e}-shcol`,t.shadow_color,e=>n({shadow_color:e})),`Colour of the shadow. Leave blank for a translucent black.`)}

        ${(t.shadow_mode??d(`box_shadow_mode`)??`drop`)===`box`?E:_`
          ${this._numRow(`Shadow offset X (px)`,{value:t.shadow_x,onChange:e=>n({shadow_x:e}),placeholder:`0`,hint:`Horizontal distance of the shadow. Negative moves it left.`})}

          ${this._numRow(`Shadow offset Y (px)`,{value:t.shadow_y,onChange:e=>n({shadow_y:e}),placeholder:`2`,hint:`Vertical distance of the shadow. Negative moves it up.`})}
        `}

        ${this._numRow(`Shadow blur (px)`,{value:t.shadow_blur,onChange:e=>n({shadow_blur:e}),min:0,placeholder:`8`,hint:`How soft the shadow edge is. 0 is a hard edge.`})}

        ${this._numRow(`Shadow spread (px)`,{value:t.shadow_spread,onChange:e=>n({shadow_spread:e}),placeholder:`0`,hint:`Grows the shadow in every direction. Negative shrinks it.`})}
      `:E}

      ${r?this._cssRow(t.extra_css,e=>n({extra_css:e})):E}

      ${this._numRow(`Blur (px)`,{value:t.blur,onChange:e=>n({blur:e}),min:0,placeholder:`0`,hint:`Blurs what is behind the box — the background image, or the dashboard behind a popover. The box's own contents stay sharp.`})}
    `}_textRows(e,t,n,r=!0,i=!0,a=!0){return _`
      ${i?this._numRow(`Font size (px)`,{value:t.font_size,onChange:e=>n({font_size:e}),min:6,placeholder:`inherit`,hint:`Unset keeps the size inherited from the style above this one.`}):E}

      ${a?this._row(`Color`,this._colorPicker(`${e}-col`,t.color,e=>n({color:e})),`Unset follows the default text colour in Settings ▸ Global Defaults ▸ Mosaic Card Defaults.`):E}

      ${this._row(`Font weight`,_`<select class="ec-select"
          .value=${t.font_weight==null?``:String(t.font_weight)}
          @change=${e=>{let t=e.target.value;n({font_weight:t===``?void 0:Number(t)})}}
        >
          <option value="" .selected=${t.font_weight==null}>(inherit)</option>
          <option value="400" .selected=${t.font_weight===400}>400 — Normal</option>
          <option value="600" .selected=${t.font_weight===600}>600 — Semi-bold</option>
          <option value="700" .selected=${t.font_weight===700}>700 — Bold</option>
        </select>`)}

      ${this._row(`Font family`,_`<input class="ec-input" type="text" .value=${t.font_family??``}
          placeholder="inherit"
          @change=${e=>{let t=e.target.value;n({font_family:t===``?void 0:t})}}
        />`,`A CSS font stack, e.g. Roboto, sans-serif. Unset follows Settings ▸ Global Defaults ▸ Layout & Fonts.`)}

      ${this._numRow(`Letter spacing (px)`,{value:t.letter_spacing,onChange:e=>n({letter_spacing:e}),placeholder:`0`,hint:`Extra space between characters; negative values tighten.`})}

      ${r?this._cssRow(t.extra_css,e=>n({extra_css:e})):E}
    `}_cssRow(e,t,n=`Additional CSS`,r=Kt){return this._row(n,_`<textarea
      class="ec-input ec-css-input${this._isValidCss(e??``)?``:` ec-css-invalid`}"
      rows="2" spellcheck="false"
      placeholder="e.g. outline: 1px dashed red; --my-var: 4px;"
      .value=${e??``}
      @input=${e=>{let t=e.target;t.classList.toggle(`ec-css-invalid`,!this._isValidCss(t.value))}}
      @change=${e=>{t(e.target.value.trim()||void 0)}}
    ></textarea>`,r)}_isValidCss(e){let t=(e??``).trim();if(!t)return!0;if(/[{}]/.test(t))return!1;for(let e of t.split(`;`)){let t=e.trim();if(!t)continue;let n=t.indexOf(`:`);if(n<=0)return!1;let r=t.slice(0,n).trim();if(!t.slice(n+1).trim()||!/^(--[a-zA-Z0-9-]+|-?[a-zA-Z][a-zA-Z0-9-]*)$/.test(r))return!1}return!0}_renderAlignBar(){let e=Array.from(this._selCards).some(e=>this._config?.cards[e]?.group)||Array.from(this._selEmbCards).some(e=>this._embCards()[e]?.group);return _`
      <div class="ec-align-bar">
        <button class="ec-btn-align" @click=${()=>this._alignCards(`left`)} title="Align left edges">⇤ Left</button>
        <button class="ec-btn-align" @click=${()=>this._alignCards(`centerH`)} title="Center horizontally">↔ Center H</button>
        <button class="ec-btn-align" @click=${()=>this._alignCards(`right`)} title="Align right edges">⇥ Right</button>
        <button class="ec-btn-align" @click=${()=>this._alignCards(`top`)} title="Align top edges">⇡ Top</button>
        <button class="ec-btn-align" @click=${()=>this._alignCards(`middleV`)} title="Center vertically">↕ Middle V</button>
        <button class="ec-btn-align" @click=${()=>this._alignCards(`bottom`)} title="Align bottom edges">⇣ Bottom</button>
        <button class="ec-btn-align" @click=${()=>this._distribute(`x`)} title="Distribute horizontally within selection">⇔ Dist H</button>
        <button class="ec-btn-align" @click=${()=>this._distribute(`y`)} title="Distribute vertically within selection">⇕ Dist V</button>
        <button class="ec-btn-align" @click=${()=>this._distributeCanvas(`x`)} title="Distribute horizontally across full canvas">⇔ Dist H (canvas)</button>
        <button class="ec-btn-align" @click=${()=>this._distributeCanvas(`y`)} title="Distribute vertically across full canvas">⇕ Dist V (canvas)</button>
        <button class="ec-btn-align" @click=${()=>this._alignGroupToCanvas(`x`)} title="Center group horizontally on canvas">↔ Align H (canvas)</button>
        <button class="ec-btn-align" @click=${()=>this._alignGroupToCanvas(`y`)} title="Center group vertically on canvas">↕ Align V (canvas)</button>
        <button class="ec-btn-align" @click=${()=>this._groupCards()} title="Group selected cards — drag one to move all">Group</button>
        ${e?_`<button class="ec-btn-align" @click=${()=>this._ungroupCards()} title="Remove group from selected cards">Ungroup</button>`:E}
      </div>
      <div class="ec-align-bar ec-align-bar-gap">
        <label class="ec-quick-field">
          <span>Column gap (px)</span>
          ${this._numInput({value:this._selColGap,onChange:e=>this._selColGap=e,min:0,placeholder:`e.g. 12`})}
        </label>
        <button class="ec-btn-align" title="Space selected cards within each row by this many px"
          @click=${()=>{this._selColGap!=null&&this._applySelectionGap(`x`,this._selColGap)}}
        >Set</button>
        <button class="ec-btn-align" title="Clear this field" @click=${()=>{this._selColGap=void 0}}>Clear</button>

        <label class="ec-quick-field">
          <span>Row gap (px)</span>
          ${this._numInput({value:this._selRowGap,onChange:e=>this._selRowGap=e,min:0,placeholder:`e.g. 12`})}
        </label>
        <button class="ec-btn-align" title="Space selected cards within each column by this many px"
          @click=${()=>{this._selRowGap!=null&&this._applySelectionGap(`y`,this._selRowGap)}}
        >Set</button>
        <button class="ec-btn-align" title="Clear this field" @click=${()=>{this._selRowGap=void 0}}>Clear</button>
      </div>
      <p class="ec-hint">Column gap re-spaces cards whose rows overlap vertically (left-to-right neighbors); Row gap re-spaces cards whose columns overlap horizontally (top-to-bottom neighbors). Cards don't need to be pixel-perfectly aligned first, and don't need to be grouped.</p>
    `}_quickNum(e,t,n,r){return _`<label class="ec-quick-field">
      <span>${e}</span>
      ${this._numWrap(_`<input class="ec-input ec-input-num" type="number"
        min=${r?.min??``} max=${r?.max??``}
        placeholder=${r?.placeholder??``}
        .value=${t==null?``:String(t)}
        @change=${e=>n(e.target.value)}
      />`)}
    </label>`}_renderCardQuickPanel(e){let t=this._config?.cards[e];if(!t)return E;let n=this._gridGeom();return _`
      <div class="ec-quick-panel">
        ${n?this._quickNum(`Span`,t.grid_span??1,t=>{let r=Math.max(1,Math.min(n.cols,Number(t)||1)),i=Math.max(8,r*n.cellW-n.padding);this._updateCard(e,{grid_span:r,width:i})},{min:1,max:n.cols}):E}
        ${this._quickNum(`Width`,t.width,t=>this._updateCard(e,{width:t===``?void 0:Number(t)}),{placeholder:`auto`})}
        ${n?this._quickNum(`Rows`,t.grid_row_span??1,t=>{let r=Math.max(1,Math.min(n.rows,Number(t)||1)),i=Math.max(8,r*n.cellH-n.padding);this._updateCard(e,{grid_row_span:r,height:i})},{min:1,max:n.rows}):E}
        ${this._quickNum(`Height`,t.height,t=>this._updateCard(e,{height:t===``?void 0:Number(t)}),{placeholder:`auto`})}
        ${this._quickNum(`Field gap`,t.field_gap,t=>this._updateCard(e,{field_gap:t===``?void 0:Number(t)}),{placeholder:`default`})}
        ${this._quickNum(`Col gap`,t.column_gap,t=>this._updateCard(e,{column_gap:t===``?void 0:Number(t)}),{placeholder:`default`})}
      </div>
    `}_renderEmbQuickPanel(e){let t=this._embCards()[e];if(!t)return E;let n=this._gridGeom();return _`
      <div class="ec-quick-panel">
        ${n?this._quickNum(`Span`,t.grid_span??1,t=>{let r=Math.max(1,Math.min(n.cols,Number(t)||1)),i=Math.max(8,r*n.cellW-n.padding);this._updateEmbCard(e,{grid_span:r,width:i})},{min:1,max:n.cols}):E}
        ${this._quickNum(`Width`,t.width,t=>this._updateEmbCard(e,{width:Number(t)}))}
        ${this._quickNum(`Height`,t.height,t=>this._updateEmbCard(e,{height:t===``?void 0:Number(t)}),{placeholder:`auto`})}
      </div>
    `}render(){if(!this._config)return E;if(this._wizStep>=0)return this._renderWizard();let{totalW:t,totalH:r}=y(this._config),a=this._config.cards??[];return _`
      ${this._renderTutorial()}

      <!-- ── Live preview ── -->
      <dialog class="ec-preview${this._previewExpanded?` ec-preview--expanded`:``}${this._previewExpanded&&this._barAtTop?` ec-bar-top`:``}"
        @pointermove=${e=>{this._onCardMove(e),this._onPointMove(e),this._onZoneMove(e),this._onZoneResizeMove(e),this._onEmbCardMove(e),this._onBgMove(e)}}
        @pointerup=${e=>{this._onCardUp(e),this._onPointUp(e),this._onZoneUp(e),this._onZoneResizeUp(e),this._onEmbCardUp(e),this._onBgUp(e),this._endUndoGesture()}}
        @cancel=${e=>{e.preventDefault(),this._collapseExpanded()}}
        tabindex="-1"
      >
        ${this._previewExpanded?_`
        <div class="ec-canvas-area"
          @click=${e=>this._onCanvasAreaClick(e)}
        >
          ${n`<${Et}
            class="ec-preview-card"
            .hass=${this.hass}
            ?editor=${!0}
            @ec-boxes-changed=${e=>{this._previewBoxes=e.detail.boxes}}
          ></${Et}>`}
          ${this._renderGridOverlay()}
          <div class="ec-handles">
            ${this._renderBgOverlay()}
            ${a.map((e,t)=>{let n=`${t===this._selCard?` selected`:``}${this._selCards.has(t)&&t!==this._selCard?` multi`:``}${e.group?` grouped`:``}`,r=this._previewBoxes[e.id];return r?_`
              <div
                class="ec-card-ov${n}"
                style="left:${r.x*100}%;top:${r.y*100}%;width:${r.w*100}%;height:${r.h*100}%;"
                @pointerdown=${e=>this._onCardDown(e,t)}
                @dblclick=${()=>this._collapseExpanded()}
                title=${e.name??`Card ${t+1}`}
              ></div>`:_`
              <div
                class="ec-handle${n}"
                style="left:${e.position.x*100}%;top:${e.position.y*100}%;"
                @pointerdown=${e=>this._onCardDown(e,t)}
                @dblclick=${()=>this._collapseExpanded()}
                title=${e.name??`Card ${t+1}`}
              ></div>`})}
            ${this._zones().map((e,n)=>{let i=this._zoneBox(e);return _`
              <div
                class="ec-zone-handle${n===this._selZone?` selected`:``}"
                style="left:${i.x/t*100}%;top:${i.y/r*100}%;width:${i.w/t*100}%;height:${i.h/r*100}%;"
                @pointerdown=${e=>this._onZoneDown(e,n)}
                @dblclick=${()=>this._collapseExpanded()}
                title=${e.name??`Zone ${n+1}`}
              >
                <span class="ec-zone-label">${e.name??`Zone ${n+1}`}</span>
                ${n===this._selZone?[`tl`,`tr`,`bl`,`br`].map(e=>_`
                  <div
                    class="ec-zone-resize ec-zone-resize-${e}"
                    @pointerdown=${t=>this._onZoneResizeDown(t,n,e)}
                  ></div>`):E}
              </div>`})}
            ${this._embCards().map((e,t)=>{let n=`${t===this._selEmbCard?` selected`:``}${this._selEmbCards.has(t)&&t!==this._selEmbCard?` multi`:``}${e.group?` grouped`:``}`,r=this._previewBoxes[e.id];return r?_`
              <div
                class="ec-emb-ov${n}"
                style="left:${r.x*100}%;top:${r.y*100}%;width:${r.w*100}%;height:${r.h*100}%;"
                @pointerdown=${e=>this._onEmbCardDown(e,t)}
                @dblclick=${()=>this._collapseExpanded()}
                title=${e.name??`Embedded ${t+1}`}
              ></div>`:_`
              <div
                class="ec-emb-handle${n}"
                style="left:${e.position.x*100}%;top:${e.position.y*100}%;"
                @pointerdown=${e=>this._onEmbCardDown(e,t)}
                @dblclick=${()=>this._collapseExpanded()}
                title=${e.name??`Embedded ${t+1}`}
              ></div>`})}
          </div>
          ${this._flows().length>0?_`
            <svg class="ec-flow-paths-overlay" viewBox="0 0 1 1" preserveAspectRatio="none">
              <defs>
                <filter id="ec-flow-glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur in="SourceGraphic" stdDeviation="0.003" result="blur"/>
                  <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              ${this._flows().map((t,n)=>{let r=t.points.map(e=>i(e,a,this._previewBoxes)).map(e=>`${e.x},${e.y}`).join(` `),o=n===this._selFlow;return e`
                  <polyline
                    class="ec-flow-hit"
                    points="${r}"
                    fill="none"
                    stroke="transparent"
                    stroke-width="16"
                    pointer-events="stroke"
                    vector-effect="non-scaling-stroke"
                    @dblclick=${()=>{this._selFlow=n,this._syncNavTo(`elements`,`flows`,[{key:`flow:${t.id}`,label:t.name??t.id}]),this._collapseExpanded()}}
                  ></polyline>
                  <polyline
                    points="${r}"
                    fill="none"
                    stroke="${o?`rgba(0,212,255,0.9)`:`rgba(0,180,255,0.55)`}"
                    stroke-width="${o?3:2.5}"
                    stroke-dasharray="6 4"
                    vector-effect="non-scaling-stroke"
                    filter="url(#ec-flow-glow)"
                  ></polyline>`})}
            </svg>
          `:E}
          ${this._selFlow>=0?(()=>{let e=this._flows()[this._selFlow];if(!e)return E;let t=[`top`,`right`,`bottom`,`left`];return _`
              <div class="ec-flow-layer"
                @click=${e=>this._onFlowLayerClick(e)}
              >
                ${this._selPoint>=0?a.map(e=>t.map(t=>{let n=this._previewBoxes[e.id];if(!n)return E;let r,i;switch(t){case`top`:r=n.x+n.w/2,i=n.y;break;case`right`:r=n.x+n.w,i=n.y+n.h/2;break;case`bottom`:r=n.x+n.w/2,i=n.y+n.h;break;case`left`:r=n.x,i=n.y+n.h/2;break;default:r=n.x+n.w/2,i=n.y+n.h/2}return _`<div
                    class="ec-snap"
                    style="left:${r*100}%;top:${i*100}%;"
                    @click=${n=>{n.stopPropagation(),this._updateFlowPoint(this._selFlow,this._selPoint,{card:e.id,side:t,x:void 0,y:void 0})}}
                  ></div>`})):E}
                ${e.points.map((t,n)=>{let r=i(t,a,this._previewBoxes);return _`<div
                    class="ec-flow-node${n===this._selPoint?` selected`:``}${t.card==null?` free`:` anchored`}"
                    style="left:${r.x*100}%;top:${r.y*100}%;"
                    @pointerdown=${e=>this._onPointDown(e,n)}
                    @dblclick=${()=>{this._syncNavTo(`elements`,`flows`,[{key:`flow:${e.id}`,label:e.name??e.id}]),this._collapseExpanded()}}
                  ></div>`})}
              </div>
            `})():E}
        </div>
        <div class="ec-expanded-bottom-bar">
            <div class="ec-bottom-bar-left">
              ${this._showAddFlowInput?_`
                <input class="ec-flow-name-input" type="text"
                  placeholder="Flow name"
                  .value=${this._newFlowName}
                  @input=${e=>{this._newFlowName=e.target.value}}
                  @keydown=${e=>{e.key===`Enter`&&this._addFlowFromExpanded(),e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),this._showAddFlowInput=!1,this._newFlowName=``)}}
                >
                <button class="ec-btn-add" @click=${()=>this._addFlowFromExpanded()}>Add</button>
                <button class="ec-btn-remove" @click=${()=>{this._showAddFlowInput=!1,this._newFlowName=``}}>✕</button>
              `:_`
                <button class="ec-btn-add" @click=${()=>{this._showAddFlowInput=!0}}>+ Add Flow Line</button>
              `}
            </div>
            <div class="ec-bottom-bar-center">
              ${this._selCards.size+this._selEmbCards.size>=2?this._renderAlignBar():this._selCards.size===1&&this._selEmbCards.size===0?this._renderCardQuickPanel(Array.from(this._selCards)[0]):this._selEmbCards.size===1&&this._selCards.size===0?this._renderEmbQuickPanel(Array.from(this._selEmbCards)[0]):this._selFlow>=0?_`<span class="ec-hint-text">Flow selected — click card anchor points to connect endpoints</span>`:_`
                        <span class="ec-hint-text">Click on a flow to select it for editing or Add Flow to create a new one</span>
                        <span class="ec-hint-text">Click-drag a card to move it · Shift-click to multi-select · Double click to jump to configuration · Alt-click to cycle stacked cards</span>
                      `}
            </div>
            ${this._selCards.size+this._selEmbCards.size>=2?_`
              <button class="ec-btn-done" title="Finish multi-card editing"
                @click=${()=>{this._selCards=new Set,this._selEmbCards=new Set}}>✓ Done</button>
            `:this._selCards.size===1&&this._selEmbCards.size===0||this._selEmbCards.size===1&&this._selCards.size===0?_`
              <button class="ec-btn-done" title="Finish card editing"
                @click=${()=>{this._selCards=new Set,this._selEmbCards=new Set,this._selCard=-1,this._selEmbCard=-1}}>✓ Done</button>
            `:this._selFlow>=0?_`
              <button class="ec-btn-done" title="Finish flow editing"
                @click=${()=>{this._selFlow=-1}}>✓ Done</button>
            `:E}
            ${this._previewExpanded?_`
              <button class="ec-undo-btn" title="Undo (Ctrl+Z)" ?disabled=${!this._undoStack.length} @click=${()=>this._undo()}>
                <ha-icon icon="mdi:undo"></ha-icon>
              </button>
              <button class="ec-undo-btn" title="Redo (Ctrl+Y)" ?disabled=${!this._redoStack.length} @click=${()=>this._redo()}>
                <ha-icon icon="mdi:redo"></ha-icon>
              </button>
              <button class="ec-side-close" title="Close Mosaic Editor Window" @click=${()=>this._collapseExpanded()}>Close Window</button>
            `:E}
          </div>
        `:_`
        <div class="ec-open-editor-wrap">
          <button class="ec-open-editor-btn" @click=${()=>{this._previewExpanded=!0}}>
            <ha-icon icon="mdi:arrow-expand-all"></ha-icon>
            Open Mosaic Editor Window
          </button>
        </div>
        `}
        ${this._renderGGModal()}
        ${this._renderEmbPickerModal()}
      ${this._renderImagePickerModal()}
        ${this._renderEmbEditorModal()}
        ${this._renderFlowCompleteModal()}
        ${this._previewExpanded?this._renderUndoToast():E}
      </dialog>

      ${this._previewExpanded?E:this._renderControls()}
      ${this._previewExpanded?E:this._renderUndoToast()}
    `}_navOpenPanel(e){this._navPanel=e,this._navPath=[]}_navBack(){this._navPath.length?this._navPath=this._navPath.slice(0,-1):this._navPanel=``}_navRow(e,t,n,r,i=0){return _`
      <button class="ec-nav-item" @click=${r}>
        <ha-icon class="ec-nav-item-icon" icon=${e}></ha-icon>
        <span class="ec-nav-item-text">
          <span class="ec-nav-item-label">${t}</span>
          ${n?_`<span class="ec-nav-item-hint">${n}</span>`:E}
        </span>
        ${i>0?_`<span class="ec-nav-card-badge"
          title="${i} item${i===1?``:`s`} to review">${i}</span>`:E}
        <ha-icon class="ec-nav-item-chevron" icon="mdi:chevron-right"></ha-icon>
      </button>
    `}_navBtn(e,t,n,r,i=0){return _`
      <button class="ec-nav-card" @click=${()=>this._navPush(e,t,n)}>
        <ha-icon class="ec-nav-card-icon" icon=${r}></ha-icon>
        <span class="ec-nav-card-text">
          <span class="ec-nav-card-label">${t}</span>
          ${n?_`<span class="ec-nav-card-hint">${n}</span>`:E}
        </span>
        ${E}
        <ha-icon class="ec-nav-card-chevron" icon="mdi:chevron-right"></ha-icon>
      </button>
    `}_navMenu(e,t){return _`${e.map(e=>this._navBtn(e.key,e.label,e.hint,e.icon,Ot(t?.root,e.paths)))}`}_clearOverridesBtn(e,t){return E}static _findDef(e,t){return e.find(e=>e.key===t)}_assertOneOwnerInvariant(){if(this._oneOwnerChecked)return;this._oneOwnerChecked=!0;let e=I,t=[],n=(e,n)=>{let r=new Map;for(let i of n)for(let n of i)for(let i of n.paths??[]){let a=r.get(i);a&&a!==n.key?t.push(`${e}: "${i}" claimed by both "${a}" and "${n.key}"`):r.set(i,n.key)}};n(`Mosaic Card`,[e._CARD_SECTIONS]),n(`Zone`,[e._ZONE_SECTIONS]),n(`Flow`,[e._FLOW_SECTIONS]),n(`Embedded Card`,[e._EMB_SECTIONS]),n(`Popover Card`,[e._POPOVER_CARD_SECTIONS]),n(`Global Defaults`,[e._DEFAULTS_SECTIONS,e._CONTROL_DEFAULTS_SECTIONS,e._ELEM_LIB_SECTIONS,e._selectorDefaultsDefs(!1),e._selectorDefaultsDefs(!0)]);for(let t of[{id:`x`,type:`value`},{id:`x`,type:`icon`},{id:`x`,type:`label`},{id:`x`,type:`svg`},{id:`x`,type:`svg`,svg:`thermometer-vertical.svg`},{id:`x`,type:`svg`,svg:`battery-horizontal.svg`},{id:`x`,type:`svg`,svg:`inverter.svg`},{id:`x`,type:`graph`},{id:`x`,type:`embedded_card`},{id:`x`,type:`toggle`},{id:`x`,type:`slider`},{id:`x`,type:`dropdown`},{id:`x`,type:`button_group`},{id:`x`,type:`button_group`,options_source:`manual`},{id:`x`,type:`input`},{id:`x`,type:`spinbox`},{id:`x`,type:`button`}]){let r=t.type===`button_group`||t.type===`button`,i=[];t.type===`button_group`&&(t.options_source??`entity`)!==`manual`&&i.push(e._OPTION_LAYOUT_DEF,...e._fscsDefs(!1)),t.type===`button`&&i.push(...e._fscsDefs(!0));let a=r?this._fieldSectionDefs(t).filter(e=>e.key!==`fsec:controlstyle`):this._fieldSectionDefs(t);n(`Field (${t.type}${t.svg?`:${t.svg}`:``}${t.options_source?`:${t.options_source}`:``})`,[a,i])}for(let e of[{id:`x`,name:`x`,op:`add`,inputs:[]},{id:`x`,name:`x`,op:`time_until`,inputs:[]},{id:`x`,name:`x`,op:`statistic`,inputs:[]}])n(`Virtual (${e.op})`,[this._virtualSectionDefs(e)]);t.length&&console.error(`[mosaic-canvas-card] #75 one-owner check failed:\n${t.join(`
`)}`)}_itemCard(e){let{dragKey:t,icon:n,label:r,sub:i,selected:a,multi:o,onClick:s,actions:c}=e,l=t!=null&&this._dropKey===t;return _`
      <div
        class="ec-item-card${a?` selected`:``}${o?` multi`:``}${t!=null&&this._dragSrc===t?` ec-dragging`:``}${l?this._dropBefore?` ec-drop-before`:` ec-drop-after`:``}"
        role="button"
        tabindex="0"
        data-drag-key=${t??E}
        @pointerdown=${t==null?E:e=>this._onItemPointerDown(e,t)}
        @pointermove=${t==null?E:e=>this._onItemPointerMove(e)}
        @pointerup=${t==null?E:e=>this._onItemPointerUp(e)}
        @pointercancel=${t==null?E:e=>this._onItemPointerCancel(e)}
        @click=${e=>{this._suppressClick?this._suppressClick=!1:s(e)}}
        @keydown=${e=>this._onItemCardKeydown(e,t,s)}
      >
        ${t==null?E:_`<span class="ec-drag-handle" title="Drag to reorder"></span>`}
        <ha-icon class="ec-item-card-icon" icon=${n}></ha-icon>
        <span class="ec-item-card-text">
          <span class="ec-item-card-label">${r}</span>
          ${i?_`<span class="ec-item-card-sub">${i}</span>`:E}
        </span>
        <span class="ec-item-card-actions">${c??E}</span>
        <ha-icon class="ec-item-card-chevron" icon="mdi:chevron-right"></ha-icon>
      </div>
    `}_liveCrumbLabel(e,t){let n=this._config;if(!n)return t;let r=this._navPath[e]?.key??``;if(e===0)switch(this._navPanel){case`mosaic`:return r.startsWith(`card:`)?n.cards[this._selCard]?.name??t:t;case`popover`:return r.startsWith(`card:`)?this._extCards()[this._selExtCard]?.name??t:t;case`flows`:return r.startsWith(`flow:`)?n.flows?.[this._selFlow]?.name??n.flows?.[this._selFlow]?.id??t:t;case`zones`:return r.startsWith(`zone:`)?n.zones?.[this._selZone]?.name??n.zones?.[this._selZone]?.id??t:t;case`virtuals`:return r.startsWith(`virt:`)&&(n.virtuals?.[this._selVirtual]?.name||n.virtuals?.[this._selVirtual]?.id)||t;case`embedded`:return r.startsWith(`emb:`)?n.embedded_cards?.[this._selEmbCard]?.name??n.embedded_cards?.[this._selEmbCard]?.id??t:t;default:return t}let i=e=>this._navPanel===`mosaic`?n.cards[this._selCard]?.fields[e]:this._navPanel===`popover`?this._extCards()[this._selExtCard]?.fields[e]:void 0;if(r.startsWith(`field:`)){let e=this._navPanel===`mosaic`?n.cards[this._selCard]?.fields:this._navPanel===`popover`?this._extCards()[this._selExtCard]?.fields:void 0,a=i(this._crumbIndex(r,e));return a?this._fieldName(a):t}if(r.startsWith(`gs:`)||r.startsWith(`egs:`)){let e=Number(r.slice(r.indexOf(`:`)+1)),n=i(this._navPanel===`mosaic`?this._selField:this._selExtField)?.graph_series?.[e];return n&&(n.label||n.entity)||t}if(r.startsWith(`opt:`)||r.startsWith(`eopt:`)){let e=Number(r.slice(r.indexOf(`:`)+1)),n=i(this._navPanel===`mosaic`?this._selField:this._selExtField)?.options?.[e];return n?I._optionName(n,e):t}return t}_renderBreadcrumb(){let e=[{label:I._TAB_LABEL[this._navTab],onClick:()=>{this._navPanel=``,this._navPath=[]}}];return this._navPanel&&(e.push({label:I._PANEL_META[this._navPanel]?.title??this._navPanel,onClick:()=>{this._navPath=[]}}),this._navPath.forEach((t,n)=>e.push({label:this._liveCrumbLabel(n,t.label),onClick:()=>{this._navPath=this._navPath.slice(0,n+1)}}))),_`
      <div class="ec-nav-toolbar">
        <button class="ec-undo-btn" title="Undo (Ctrl+Z)" ?disabled=${!this._undoStack.length} @click=${()=>this._undo()}>
          <ha-icon icon="mdi:undo"></ha-icon>
        </button>
        <button class="ec-undo-btn" title="Redo (Ctrl+Y)" ?disabled=${!this._redoStack.length} @click=${()=>this._redo()}>
          <ha-icon icon="mdi:redo"></ha-icon>
        </button>
        <!-- #93: the one place the tooltip convention is announced. Without it
             a title= that only appears on hover is a feature nobody finds. Not
             a button — there is nothing to click, and a disabled-looking
             control beside Undo/Redo would read as broken. -->
        <span class="ec-help-hint" role="note"
          title="Hover over any option's name to see what it does.">?</span>
      </div>
      <div class="ec-breadcrumb">
        ${e.map((t,n)=>_`
          <button class="ec-crumb${n===e.length-1?` ec-crumb--active`:``}" @click=${t.onClick} title=${t.label}>${t.label}</button>
          ${n<e.length-1?_`<ha-icon class="ec-crumb-sep" icon="mdi:chevron-right"></ha-icon>`:E}
        `)}
      </div>
    `}_renderRibbonItems(){return _`${I._RIBBON_ITEMS.filter(e=>e.tab===this._navTab).map(e=>this._navRow(e.icon,e.label,e.hint,()=>this._navOpenPanel(e.panel),e.panel===`health`?this._health().issues.filter(e=>!e.ignored).length:0))}`}_searchIndex(){let e=this._config;if(!e)return[];if(this._searchIndexCache?.cfg===e)return this._searchIndexCache.index;let t=this._buildSearchIndex();return this._searchIndexCache={cfg:e,index:t},t}_buildSearchIndex(){let e=this._config;if(!e)return[];let t=I,n=[],r=e=>({key:e.key,label:e.label,hint:e.hint}),i=(e,t,r,i,a,o,s,c)=>{n.push({tab:e,panel:t,icon:r,label:i,hint:a,context:o,path:s,...c?{terms:c}:{}})},a=(e,t,n,a,o=[])=>{for(let s of a)i(e,t,s.icon,s.label,s.hint,n,[...o,r(s)],s.terms)};for(let e of t._RIBBON_ITEMS)i(e.tab,e.panel,e.icon,t._PANEL_META[e.panel]?.title??e.label,e.hint,t._TAB_LABEL[e.tab],[]);a(`settings`,`canvas`,`Settings › Canvas`,t._CANVAS_SECTIONS),a(`settings`,`defaults`,`Settings › Global Defaults`,t._DEFAULTS_SECTIONS);let o=t._DEFAULTS_SECTIONS.find(e=>e.key===`sec:control`);if(o){a(`settings`,`defaults`,`Global Defaults › Control Default`,t._CONTROL_DEFAULTS_SECTIONS,[r(o)]);for(let e of t._CONTROL_DEFAULTS_SECTIONS)(e.key===`cd:selector`||e.key===`cd:button`)&&a(`settings`,`defaults`,`Control Default › ${e.label}`,t._selectorDefaultsDefs(e.key===`cd:button`),[r(o),r(e)])}let s=t._DEFAULTS_SECTIONS.find(e=>e.key===`sec:elements`);s&&a(`settings`,`defaults`,`Global Defaults › Element Library`,t._ELEM_LIB_SECTIONS,[r(s)]),a(`settings`,`templates`,`Settings › Templates`,t._TEMPLATE_SECTIONS);let c=(e,n,a,o,s,c,l)=>{s.forEach((s,u)=>{let d=this._fieldName(s),f={key:`field:${s.id}`,label:d},p=!l&&this._cardLayoutMode(this._config?.cards[c])===`grid`;i(`cards`,e,W[s.type],d,this._fieldSub(s,p),`${n} › ${o}`,[a,f]);for(let n of this._fieldSectionDefs(s))if(i(`cards`,e,n.icon,n.label,n.hint,`${o} › ${d}`,[a,f,r(n)],n.terms),n.key===`fsec:controlstyle`&&(s.type===`button_group`||s.type===`button`)&&!this._controlStyleUsesGlobal(s,this._idFor(c,u,l)))for(let o of t._fscsDefs(s.type===`button`))i(`cards`,e,o.icon,o.label,o.hint,`${d} › ${n.label}`,[a,f,r(n),r(o)],o.terms)})};return(e.cards??[]).forEach((e,n)=>{let a=e.name??`Card ${n+1}`,o={key:`card:${e.id}`,label:a};i(`cards`,`mosaic`,`mdi:view-dashboard`,a,`${e.fields.length} field${e.fields.length===1?``:`s`}`,`Cards › Mosaic Cards`,[o]);for(let e of t._CARD_SECTIONS)i(`cards`,`mosaic`,e.icon,e.label,e.hint,`Mosaic Cards › ${a}`,[o,r(e)],e.terms);c(`mosaic`,`Mosaic Cards`,o,a,e.fields,n,!1)}),this._extCards().forEach((e,n)=>{let a=e.name??`Popover Card ${n+1}`,o={key:`card:${e.id}`,label:a};i(`cards`,`popover`,`mdi:picture-in-picture-bottom-right`,a,`${e.fields.length} field${e.fields.length===1?``:`s`}`,`Cards › Popover Cards`,[o]);for(let e of t._POPOVER_CARD_SECTIONS)i(`cards`,`popover`,e.icon,e.label,e.hint,`Popover Cards › ${a}`,[o,r(e)],e.terms);c(`popover`,`Popover Cards`,o,a,e.fields,n,!0)}),this._embCards().forEach(e=>{let n=e.name??e.id,a={key:`emb:${e.id}`,label:n};i(`cards`,`embedded`,`mdi:widgets`,n,e.card_config?.type??`No card type set`,`Cards › Embedded External Cards`,[a]);for(let e of t._EMB_SECTIONS)i(`cards`,`embedded`,e.icon,e.label,e.hint,`Embedded External Cards › ${n}`,[a,r(e)],e.terms)}),this._flows().forEach(e=>{let n=e.name??e.id,a={key:`flow:${e.id}`,label:n};i(`elements`,`flows`,`mdi:chart-timeline-variant`,n,e.style??`dashes`,`Elements › Animated Flow Lines`,[a]);for(let e of t._FLOW_SECTIONS)i(`elements`,`flows`,e.icon,e.label,e.hint,`Animated Flow Lines › ${n}`,[a,r(e)],e.terms)}),this._zones().forEach(e=>{let n=e.name??e.id,a={key:`zone:${e.id}`,label:n};i(`elements`,`zones`,`mdi:gesture-tap-box`,n,`${e.width}×${e.height}px`,`Elements › Clickable Zones`,[a]);for(let e of t._ZONE_SECTIONS)i(`elements`,`zones`,e.icon,e.label,e.hint,`Clickable Zones › ${n}`,[a,r(e)],e.terms)}),this._virtuals().forEach(e=>{let n=e.name||e.id,a={key:`virt:${e.id}`,label:n};i(`elements`,`virtuals`,e.op===`time_until`?`mdi:progress-clock`:`mdi:memory`,n,t._VIRTUAL_OPS.find(t=>t.value===e.op)?.label??e.op,`Elements › Virtual Entities`,[a]);for(let t of this._virtualSectionDefs(e))i(`elements`,`virtuals`,t.icon,t.label,t.hint,`Virtual Entities › ${n}`,[a,r(t)],t.terms)}),n}_searchResults(e){let t=e.toLowerCase(),n=t.split(/\s+/).filter(Boolean);if(!n.length)return[];let r=[];for(let e of this._searchIndex()){let i=e.label.toLowerCase(),a=e.hint.toLowerCase(),o=e.terms?.toLowerCase()??``,s=e.context.toLowerCase(),c=0,l=0;for(let e of n)i.includes(e)?(c+=3,l++):a.includes(e)||o.includes(e)?(c+=2,l++):s.includes(e)&&(c+=1);l&&(i===t?c+=4:n.some(e=>i.startsWith(e))&&(c+=2),r.push({r:e,score:c}))}return r.sort((e,t)=>t.score-e.score),r.map(e=>e.r)}_searchNavigate(e){this._searchQuery=``,this._searchActive=0,this._navigateTo(e.tab,e.panel,e.path)}_onSearchKeydown(e,t){let n=Math.min(t.length,I._SEARCH_LIMIT)-1,r=Math.max(0,Math.min(this._searchActive,n));if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(e.preventDefault(),n<0)return;this._searchActive=e.key===`ArrowDown`?Math.min(r+1,n):Math.max(r-1,0),this.updateComplete.then(()=>{this.shadowRoot?.querySelector(`.ec-search-result.active`)?.scrollIntoView({block:`nearest`})})}else if(e.key===`Enter`){let n=t[r];n&&(e.preventDefault(),this._searchNavigate(n))}else e.key===`Escape`&&this._searchQuery&&(e.preventDefault(),e.stopPropagation(),this._searchQuery=``,this._searchActive=0)}_renderSearchResults(e){if(!e.length)return _`<p id="ec-search-results" class="ec-empty ec-search-results">No screens match — try a section name or a setting, e.g. "ticks" or "card style".</p>`;let t=e.slice(0,I._SEARCH_LIMIT),n=Math.min(this._searchActive,t.length-1);return _`
      <div id="ec-search-results" class="ec-search-results" role="listbox" aria-label="Search results">
        ${t.map((e,t)=>_`
          <button id=${`ec-search-opt-${t}`} class="ec-nav-card ec-search-result${t===n?` active`:``}"
            role="option" aria-selected=${t===n}
            @click=${()=>this._searchNavigate(e)}
            @mousemove=${()=>{this._searchActive!==t&&(this._searchActive=t)}}
          >
            <ha-icon class="ec-nav-card-icon" icon=${e.icon}></ha-icon>
            <span class="ec-nav-card-text">
              <span class="ec-nav-card-label">${e.label}</span>
              ${e.hint?_`<span class="ec-nav-card-hint">${e.hint}</span>`:E}
              <span class="ec-search-result-ctx">${e.context}</span>
            </span>
            <ha-icon class="ec-nav-card-chevron" icon="mdi:chevron-right"></ha-icon>
          </button>
        `)}
        ${e.length>t.length?_`<p class="ec-search-more">${e.length-t.length} more — keep typing to narrow</p>`:E}
      </div>
    `}_renderRibbon(){let e=[{key:`cards`,icon:`mdi:view-grid`,label:`Cards`},{key:`elements`,icon:`mdi:shape`,label:`Elements`},{key:`settings`,icon:`mdi:cog`,label:`Settings`}],t=this._searchQuery.trim(),n=t?this._searchResults(t):[],r=n.length?Math.min(this._searchActive,Math.min(n.length,I._SEARCH_LIMIT)-1):-1,i=Tt(this._health());return _`
      <input class="ec-input ec-nav-search" type="search"
        placeholder="Search all editor screens…"
        aria-label="Search all editor screens"
        role="combobox"
        aria-expanded=${n.length>0?`true`:`false`}
        aria-controls="ec-search-results"
        aria-activedescendant=${r>=0?`ec-search-opt-${r}`:E}
        .value=${this._searchQuery}
        @input=${e=>{this._searchQuery=e.target.value,this._searchActive=0}}
        @keydown=${e=>this._onSearchKeydown(e,n)}
      />
      ${t?this._renderSearchResults(n):_`
      <div class="ec-nav-shell">
        <div class="ec-nav-rail">
          ${e.map(e=>_`
            <button class="ec-nav-tab${this._navTab===e.key?` active`:``}"
              @click=${()=>{this._navTab=e.key,this._navPanel=``,this._navPath=[]}}
            >
              <ha-icon icon=${e.icon}></ha-icon>
              <span>${e.label}</span>
              ${e.key===`settings`&&i>0?_`<span class="ec-nav-tab-badge"
                title="${i} configuration problem${i===1?``:`s`} — see Config Health">${i}</span>`:E}
            </button>
          `)}
        </div>
        <div class="ec-nav-list">${this._renderRibbonItems()}</div>
      </div>`}
    `}_renderPanelHost(){let e=I._PANEL_META[this._navPanel],t=this._navPath.length?this._navPath[this._navPath.length-1].label:e?.title??``;return _`
      <div class="ec-panel-header">
        <button class="ec-panel-back" @click=${()=>this._navBack()}>
          <ha-icon icon="mdi:arrow-left"></ha-icon> ${this._navPath.length?`Back`:`Ribbon`}
        </button>
        <ha-icon class="ec-panel-header-icon" icon=${e?.icon??`mdi:tune`}></ha-icon>
        <span class="ec-panel-header-title" tabindex="-1">${t}</span>
        <div class="ec-panel-header-spacer"></div>
      </div>
      <div class="ec-panel-body"
        @scroll=${e=>this._panelScroll.set(this._navScrollKey(),e.target.scrollTop)}
      >
        ${(()=>{let t=this._navPath.length?this._navPath[this._navPath.length-1]?.hint:e?.desc;return t?_`<p class="ec-panel-desc">${t}</p>`:E})()}
        ${this._renderPanelBody()}
      </div>
    `}_renderPanelBody(){switch(this._navPanel){case`mosaic`:return this._renderMosaicPanel();case`popover`:return this._renderPopoverPanel();case`embedded`:return this._renderEmbeddedPanel();case`flows`:return this._renderFlowsRibbonPanel();case`zones`:return this._renderZonesRibbonPanel();case`virtuals`:return this._renderVirtualsRibbonPanel();case`canvas`:return this._renderCanvasRibbonPanel();case`defaults`:return this._renderDefaultsRibbonPanel();case`templates`:return this._renderTemplatesRibbonPanel();case`health`:return this._renderHealthPanel();case`about`:return this._renderAboutPanel();default:return _``}}_renderAboutPanel(){return _`
      <div class="ec-section ec-about">
        <div class="ec-about-version">Mosaic Canvas Card v${me} · build ${ue}</div>
        <a class="ec-about-link" href="https://github.com/ratava/mosaic-canvas-card" target="_blank" rel="noopener">
          <ha-icon icon="mdi:github"></ha-icon> Project repository
        </a>
        <a class="ec-about-link" href="https://ratava.github.io/mosaic-canvas-card/" target="_blank" rel="noopener">
          <ha-icon icon="mdi:book-open-variant"></ha-icon> Documentation
        </a>
        <a class="ec-about-link" href="https://ko-fi.com/brentwesley" target="_blank" rel="noopener">
          <ha-icon icon="mdi:coffee"></ha-icon> Support the project on Ko-fi
        </a>
        <a class="ec-about-kofi" href="https://ko-fi.com/brentwesley" target="_blank" rel="noopener">
          <img
            src="https://storage.ko-fi.com/cdn/useruploads/X8X31ME944/qrcode.png?v=22615b40-eb49-421a-8f13-03b424b5ba97?v=2"
            alt="Support Brent Wesley"
            title="Support Brent Wesley"
            width="60"
            height="60"
          />
        </a>
      </div>
    `}static _slotMap(e){let t=new Map;for(let n of e)for(let e of n.paths??[]){let r=e.split(`.`)[0];t.has(r)||t.set(r,n.key)}return t}static _labelMap(e){return new Map(e.map(e=>[e.key,e.label]))}_fieldSlotDefs(e){let t=I,n=[...this._fieldSectionDefs(e)];return e.type===`button_group`&&n.push(t._OPTION_LAYOUT_DEF),(e.type===`button_group`||e.type===`button`)&&n.push(...t._fscsDefs(e.type===`button`)),(e.type===`blank`||e.type===`rule`)&&n.push(t._BLANK_RULE_DEF),n}static _healthOffered(){let e=jt,t=H;return{field:{type:[...Ft,`graph`],graph_type:Ut.map(e=>e.value),align:t,stat_characteristic:At.map(e=>e.value)},card:{anchor:e,align:t},extCard:{align:t},zone:{anchor:e},emb:{anchor:e},flow:{style:I._FLOW_STYLES},virtual:{op:I._VIRTUAL_OPS.map(e=>e.value)}}}_healthDefs(e,t){let n=I;switch(e){case`card`:return n._CARD_SECTIONS;case`extCard`:return n._POPOVER_CARD_SECTIONS;case`zone`:return n._ZONE_SECTIONS;case`flow`:return n._FLOW_SECTIONS;case`emb`:return n._EMB_SECTIONS;case`canvas`:return n._CANVAS_SECTIONS;case`field`:return this._fieldSlotDefs(t);case`virtual`:return this._virtualSectionDefs(t);default:return[]}}_healthContext(){let e=I;return{screens:(t,n)=>{let r=this._healthDefs(t,n);return{slots:e._slotMap(r),labels:e._labelMap(r)}},offered:e._healthOffered(),fieldName:e=>this._fieldName(e)}}_entityExistKey(e){let t=``;for(let n of this._referencedEntities())t+=e[n]?`1`:`0`;return t}_health(){let e=this._config,t=this.hass?.states,n=this._healthCache;if(n&&n.cfg===e&&n.states===t)return n.report;if(n&&n.cfg===e&&t&&n.existKey!==void 0&&n.existKey===this._entityExistKey(t))return n.states=t,n.report;let r=wt(e,this.hass,this._healthContext());return this._healthCache={cfg:e,states:t,report:r,...t?{existKey:this._entityExistKey(t)}:{}},r}_healthRemovalScope(e){let t=this._config;if(!t)return;let n=(e,t)=>(e??[]).findIndex(e=>e.id===t);switch(e.kind){case`card`:{let r=n(t.cards,e.itemId);return r<0?void 0:this._cardScope(r)}case`extCard`:{let t=n(this._extCards(),e.itemId);return t<0?void 0:this._extCardScope(t)}case`field`:{let r=e.extended?this._extCards():t.cards??[],i=n(r,e.cardId??``);if(i<0)return;let a=n(r[i]?.fields,e.itemId);return a<0?void 0:this._fieldScope(i,a,!!e.extended)}case`zone`:{let t=n(this._zones(),e.itemId);return t<0?void 0:this._zoneScope(t)}case`flow`:{let t=n(this._flows(),e.itemId);return t<0?void 0:this._flowScope(t)}case`emb`:{let t=n(this._embCards(),e.itemId);return t<0?void 0:this._embScope(t)}case`virtual`:{let t=n(this._virtuals(),e.itemId);return t<0?void 0:this._virtualScope(t)}default:return}}_healthRemove(e){let t=e.removal;if(!t)return;let n=this._healthRemovalScope(t);if(!n){this._showUndoToast(`That item no longer exists — nothing removed`);return}let r=n.root?.[t.key];window.confirm(`Remove “${t.key}” from the YAML?\n\n${e.where}\nCurrent value: ${JSON.stringify(r)??`unset`}\n\nThe key is deleted from the configuration and the slot falls back to whatever the defaults resolve. This editor has no screen for it, so putting it back means editing the YAML by hand.

Undo (Ctrl+Z) reverses this.`)&&(n.apply({[t.key]:void 0}),this._showUndoToast(`“${t.key}” removed`))}_healthIgnore(e,t){let n=this._config;if(!n)return;let r=n.health_ignore??[],i=t?r.includes(e)?r:[...r,e]:r.filter(t=>t!==e);this._emit(z(n,{health_ignore:i.length?i:void 0})),this._showUndoToast(t?`Row ignored`:`Row restored`)}_renderHealthPanel(){let e=this._health(),t=e.issues.filter(e=>!e.ignored),n=e.issues.filter(e=>e.ignored),r=ht.map(e=>({meta:e,rows:t.filter(t=>t.check===e.id)})).filter(e=>e.rows.length>0);return _`
      ${t.length===0?_`<ha-alert alert-type="success">${n.length?`No problems outside the ignored rows below.`:`No problems found — every reference in this configuration resolves.`}</ha-alert>`:E}
      ${r.map(e=>_`
        <div class="ec-section">
          <div class="ec-subsection-title ec-health-group-title">
            <ha-icon icon=${e.meta.icon}></ha-icon>
            <span>${e.meta.label}</span>
            <span class="ec-nav-card-badge">${e.rows.length}</span>
          </div>
          <p class="ec-hint">${e.meta.hint}</p>
          ${e.rows.map(e=>this._healthRow(e))}
        </div>
      `)}
      ${e.skipped.map(e=>_`<ha-alert alert-type="info">${e.reason}</ha-alert>`)}
      ${n.length?_`
        <div class="ec-section ec-health-ignored">
          <button class="ec-health-ignored-toggle"
            @click=${()=>{this._healthShowIgnored=!this._healthShowIgnored}}
          >
            <ha-icon icon=${this._healthShowIgnored?`mdi:chevron-down`:`mdi:chevron-right`}></ha-icon>
            ${n.length} ignored — ${this._healthShowIgnored?`hide`:`show`}
          </button>
          ${this._healthShowIgnored?n.map(e=>this._healthRow(e)):E}
        </div>
      `:E}
      ${e.coverage.map(e=>_`<p class="ec-hint ec-health-coverage">${e}</p>`)}
    `}_healthRow(e){let t=e.target;return _`
      <div class="ec-health-row ec-health-row--${e.severity}${e.ignored?` ec-health-row--ignored`:``}">
        <button class="ec-health-row-body" ?disabled=${!t}
          title=${t?`Open the screen that owns this`:`No screen holds this value`}
          @click=${()=>{t&&this._navigateTo(t.tab,t.panel,t.path)}}
        >
          <ha-icon class="ec-nav-card-icon"
            icon=${e.severity===`error`?`mdi:alert-circle-outline`:`mdi:information-outline`}></ha-icon>
          <span class="ec-nav-card-text">
            <span class="ec-nav-card-label">${e.detail}</span>
            <span class="ec-health-row-where">${e.where}</span>
          </span>
          ${t?_`<ha-icon class="ec-nav-card-chevron" icon="mdi:chevron-right"></ha-icon>`:E}
        </button>
        <div class="ec-health-row-actions">
          ${e.removal&&!e.ignored?_`
            <button class="ec-health-btn ec-health-btn-remove"
              title="Delete this key from the YAML"
              @click=${()=>this._healthRemove(e)}
            >Remove</button>`:E}
          <button class="ec-health-btn ec-health-btn-ignore"
            title=${e.ignored?`Show this row again`:`Hide this row from the Health screen`}
            @click=${()=>this._healthIgnore(e.id,!e.ignored)}
          >${e.ignored?`Un-ignore`:`Ignore`}</button>
        </div>
      </div>
    `}_renderControls(){return _`
      <div class="ec-controls">
        ${this._renderBreadcrumb()}
        ${this._navPanel===``?this._renderRibbon():this._renderPanelHost()}
      </div>
    `}_renderMosaicPanel(){let e=this._config?.cards??[],t=this._navPath;if(t.length===0)return _`
        <div class="ec-section-header">
          <span></span>
          <button class="ec-btn-add" @click=${this._addCard}>+ Mosaic Card</button>
        </div>
        ${e.length===0?this._emptyAdd(`No mosaic cards yet — add one`,()=>this._addCard()):e.map((e,t)=>this._itemCard({dragKey:`card:${t}`,icon:`mdi:view-dashboard`,label:e.name??`Card ${t+1}`,sub:`${e.fields.length} field${e.fields.length===1?``:`s`}`,selected:t===this._selCard,multi:this._selCards.has(t),onClick:n=>{if(n.ctrlKey||n.metaKey){let e=new Set(this._selCards);e.has(t)?e.delete(t):e.add(t),this._selCards=e,this._selCard=t}else this._selCard=t,this._selField=-1,this._selCards=new Set([t]),this._navPush(`card:${e.id}`,e.name??`Card ${t+1}`)},actions:_`
                  ${this._copySourceId===e.id?_`<span class="ec-copy-badge">Copied</span>`:_`<button
                        class="ec-btn-copy"
                        @click=${e=>{e.stopPropagation(),this._copyFields(t)}}
                        title="Copy fields from this card"
                      >⎘</button>`}
                  ${this._copiedFields&&this._copySourceId!==e.id?_`<button
                        class="ec-btn-paste"
                        @click=${e=>{e.stopPropagation(),this._pasteFields(t)}}
                        title="Paste fields onto this card (adds to its existing fields)"
                      >⎗</button>`:E}
                  <button
                    class="ec-btn-dup"
                    @click=${e=>{e.stopPropagation(),this._duplicateCard(t)}}
                    title="Duplicate card"
                  >⧉</button>
                  <button
                    class="ec-btn-remove"
                    @click=${e=>{e.stopPropagation(),this._removeCard(t)}}
                    title="Remove card"
                  >✕</button>
                `}))}
      `;let n=this._crumbIndex(t[0].key,e);this._selCard=n;let r=e[n];if(!r)return this._navDeadEnd();if(t.length===1)return _`
        ${this._cardSectionMenu(n)}
        ${this._renderFieldList(n,r)}
      `;let i=t[1].key;if(i.startsWith(`field:`)){let e=this._crumbIndex(i,r.fields);this._selField=e;let a=r.fields[e];if(!a)return this._navDeadEnd();if(t.length===4&&t[2].key===`fsec:series`&&t[3].key.startsWith(`gs:`)){let r=this._crumbIndex(t[3].key,a.graph_series);return this._selSeries=r,this._fieldSecGraphSeriesItem(n,e,a,r)}if(t.length===4&&t[2].key===`fsec:options`){if(t[3].key.startsWith(`opt:`)){let r=this._crumbIndex(t[3].key,a.options);return this._selOption=r,this._fieldSecOptionItem(n,e,a,r)}if(t[3].key===`optlayout`)return _`
            ${this._clearOverridesBtn(I._OPTION_LAYOUT_DEF,this._fieldScope(n,e,!1))}
            <div class="ec-section">${this._optionLayoutEditor(a,this._updFor(n,e,!1),this._idFor(n,e,!1))}</div>
          `}return t.length===4&&t[2].key===`fsec:controlstyle`&&t[3].key.startsWith(`fscs:`)?this._fieldControlStyleStateSection(n,e,a,t[3].key):t.length===3?this._fieldSection(n,e,a,t[2].key):this._renderFieldPanel(n,e,a)}if(i===`sec:bg`&&t.length===3&&t[2].key.startsWith(`bgr:`)){let e=this._crumbIndex(t[2].key,r.bg?.rules);return this._selBgRule=e,this._cardSecBgRule(n,r,e)}return this._cardSection(n,r,i)}_cardScope(e){return{root:this._config?.cards[e],apply:t=>this._updateCard(e,t)}}_cardSectionMenu(e){return this._navMenu(I._CARD_SECTIONS,this._cardScope(e))}_cardSection(e,t,n){let r=this._clearOverridesBtn(I._findDef(I._CARD_SECTIONS,n),this._cardScope(e));return _`${r}${(()=>{switch(n){case`sec:defaults`:return this._cardSecDefaults(e,t);case`sec:style`:return this._cardSecStyle(e,t);case`sec:text`:return this._cardSecText(e,t);case`sec:visibility`:return this._cardSecVisibility(e,t);case`sec:actions`:return this._cardSecActions(e,t);case`sec:bg`:return this._cardSecBg(e,t);default:return _``}})()}`}_cardSecDefaults(e,t){return _`
      <div class="ec-section">
        ${this._row(`Name`,_`<input class="ec-input" type="text" .value=${t.name??``}
            @change=${t=>this._updateCard(e,{name:t.target.value})}
          />`)}

        ${this._row(`Canvas Anchor`,_`<select class="ec-select"
            .value=${t.anchor??d(`anchor`)??`top-left`}
            @change=${t=>this._updateCard(e,{anchor:t.target.value})}
          >
            ${jt.map(e=>_`<option value=${e} .selected=${(t.anchor??d(`anchor`)??`top-left`)===e}>${Mt[e]}</option>`)}
          </select>`,`Which point of the card sits at its X/Y position — drag the card and this is the corner that stays put.`)}
        ${this._gridGeom()?_`<p class="ec-hint">In grid mode, this is the point of the card snapped to the nearest grid intersection.</p>`:E}

        ${this._row(`Field Alignment`,_`<select class="ec-select"
            .value=${t.align??d(`align`)??`left`}
            @change=${t=>this._updateCard(e,{align:t.target.value})}
          >
            ${H.map(e=>_`<option value=${e} .selected=${(t.align??d(`align`)??`left`)===e}>${Nt[e]}</option>`)}
          </select>`,`Horizontal alignment of the card's fields within the card.`)}

        ${this._cardPlacementRow(e,t)}

        ${this._cardLayoutMode(t)===`grid`?E:this._optRow(`Columns`,`1–8 content columns`,t.columns===void 0,_`<select class="ec-select"
            .value=${String(t.columns??d(`card_columns`)??1)}
            @change=${t=>{let n=Number(t.target.value);this._updateCard(e,{columns:n})}}
          >
            <option value="1" .selected=${(t.columns??d(`card_columns`)??1)===1}>1</option>
            <option value="2" .selected=${(t.columns??d(`card_columns`)??1)===2}>2</option>
            <option value="3" .selected=${(t.columns??d(`card_columns`)??1)===3}>3</option>
            <option value="4" .selected=${(t.columns??d(`card_columns`)??1)===4}>4</option>
            <option value="5" .selected=${(t.columns??d(`card_columns`)??1)===5}>5</option>
            <option value="6" .selected=${(t.columns??d(`card_columns`)??1)===6}>6</option>
            <option value="7" .selected=${(t.columns??d(`card_columns`)??1)===7}>7</option>
            <option value="8" .selected=${(t.columns??d(`card_columns`)??1)===8}>8</option>
          </select>`,n=>this._updateCard(e,{columns:n?void 0:t.columns??d(`card_columns`)??1}))}

        ${this._gridGeom()?this._row(`Columns (span)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="1" max=${this._gridGeom().cols}
            .value=${String(t.grid_span??1)}
            @change=${t=>{let n=this._gridGeom();if(!n)return;let r=Math.max(1,Math.min(n.cols,Number(t.target.value)||1)),i=Math.max(8,r*n.cellW-n.padding);this._updateCard(e,{grid_span:r,width:i})}}
          />`)}`,`How many grid columns the card covers. Changing it resets Width to match.`):E}

        ${this._numRow(`Width (px)`,{value:t.width,onChange:t=>this._updateCard(e,{width:t}),min:20,placeholder:`auto`,hint:`Unset lets the card size itself to its contents.`})}

        ${this._gridGeom()?this._row(`Rows (span)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="1" max=${this._gridGeom().rows}
            .value=${String(t.grid_row_span??1)}
            @change=${t=>{let n=this._gridGeom();if(!n)return;let r=Math.max(1,Math.min(n.rows,Number(t.target.value)||1)),i=Math.max(8,r*n.cellH-n.padding);this._updateCard(e,{grid_row_span:r,height:i})}}
          />`)}`,`How many grid rows the card covers. Changing it resets Height to match.`):E}

        ${this._numRow(`Height (px)`,{value:t.height,onChange:t=>this._updateCard(e,{height:t}),min:20,placeholder:`auto`,hint:`Unset lets the card size itself to its contents. In grid field placement this is the height the rows divide up; in flow placement it is only a minimum, so a card can still grow past it.`})}

        ${this._cardGridSizeRows(e,t)}

        ${this._optRow(`Field gap (px)`,this._cardLayoutMode(t)===`grid`?`Space between a field’s own parts`:`Vertical space between fields`,t.field_gap===void 0,_`${this._numInput({value:t.field_gap??d(`field_gap`)??4,onChange:t=>this._updateCard(e,{field_gap:t}),min:0})}`,n=>this._updateCard(e,{field_gap:n?void 0:t.field_gap??d(`field_gap`)??4}))}
        ${this._cardLayoutMode(t)===`grid`?_`<p class="ec-hint">In grid placement the cells space the fields, so this
          only separates a field's own parts — its label from its value, or the lines of a time-until layout.</p>`:E}

        ${this._optRow(`Column gap (px)`,`Space between field columns`,t.column_gap===void 0,_`${this._numInput({value:t.column_gap??d(`column_gap`)??3,onChange:t=>this._updateCard(e,{column_gap:t}),min:0})}`,n=>this._updateCard(e,{column_gap:n?void 0:t.column_gap??d(`column_gap`)??3}))}

        ${this._cardRowGapRow(e,t)}

        ${this._row(`Transparent`,_`<input type="checkbox" .checked=${t.transparent??!1}
            @change=${t=>this._updateCard(e,{transparent:t.target.checked||void 0})}
          />`)}
        <p class="ec-hint">Hides the card's box entirely — background, border, shadow and blur. <b>Card Style</b>
          is skipped while this is ticked.</p>
      </div>
    `}_mosaicFieldGap(){let e=this._config?.defaults;return e?.card_field_gap??d(`card_field_gap`)??e?.field_gap??d(`field_gap`)??4}_mosaicColumnGap(){let e=this._config?.defaults;return e?.card_column_gap??d(`card_column_gap`)??e?.column_gap??d(`column_gap`)??3}_cardLayoutMode(e){return s(e,this._config?.defaults)}_cardGridDefaults(e){let t=this._config?.defaults;return{cols:e.grid?.columns??t?.card_grid_columns??d(`card_grid_columns`)??4,rows:e.grid?.rows??t?.card_grid_rows??d(`card_grid_rows`)??4}}_patchCardGrid(e,t,n){let{cols:r,rows:i}=this._cardGridDefaults(t);this._updateCard(e,{grid:{columns:r,rows:i,...t.grid,...n}})}_cardPlacementRow(e,t){let n=this._cardLayoutMode(t),r=n===`grid`,i=s(void 0,this._config?.defaults);return this._row(`Field placement`,_`<select class="ec-select"
        .value=${n}
        @change=${n=>{let r=n.target.value,{cols:a,rows:o}=this._cardGridDefaults(t);this._updateCard(e,{layout_mode:r===i?void 0:r,...r===`grid`&&!t.grid?{grid:{columns:a,rows:o}}:{}})}}
      >
        <option value="flow" .selected=${!r}>Flow</option>
        <option value="grid" .selected=${r}>Grid</option>
      </select>`,`Flow stacks fields in the order they are listed. Grid divides the card into cells and each field names the row and column it sits in. Switching between them keeps both layouts, so it is always reversible.`)}_cardGridSizeRows(e,t){if(this._cardLayoutMode(t)!==`grid`)return E;let{cols:n,rows:r}=this._cardGridDefaults(t);return _`
      ${this._row(`Grid columns`,_`${this._numInput({value:n,onChange:n=>this._patchCardGrid(e,t,{columns:Math.max(1,Math.min(8,n??4))}),min:1,max:8})}`,`Kept separate from the flow Columns setting, so switching back restores the layout the card was drawn with.`)}

      ${this._row(`Grid rows`,_`${this._numInput({value:r,onChange:n=>this._patchCardGrid(e,t,{rows:Math.max(1,Math.min(20,n??4))}),min:1,max:20})}`)}
      <p class="ec-hint">The rows divide the card's <b>Height</b>. Without one the card still sizes to its
        contents and the rows will not be even.</p>
    `}_cardRowGapRow(e,t){if(this._cardLayoutMode(t)!==`grid`)return E;let n=this._config?.defaults,r=t.grid?.row_gap??n?.card_grid_row_gap??d(`card_grid_row_gap`)??t.field_gap??n?.field_gap??d(`field_gap`)??4;return this._optRow(`Row gap (px)`,`Space between grid rows`,t.grid?.row_gap===void 0,_`${this._numInput({value:r,onChange:n=>this._patchCardGrid(e,t,{row_gap:n}),min:0})}`,n=>this._patchCardGrid(e,t,{row_gap:n?void 0:r}))}_visibilityRows(e,t){return _`
      ${this._row(`Entity`,_`<ha-entity-picker
          .hass=${this.hass}
          .value=${e?.entity??``}
          allow-custom-entity
          @value-changed=${n=>{let r=n.detail.value;t(r?{entity:r,operator:e?.operator??`==`,value:e?.value??`on`}:void 0)}}
        ></ha-entity-picker>`,`The card is shown or hidden based on this entity's state. Leave blank and the card is always shown.`)}
      ${e?_`
        ${this._row(`Operator`,_`<select class="ec-select"
            .value=${e.operator}
            @change=${n=>t({...e,operator:n.target.value})}
          >
            ${[[`==`,`Equals`],[`!=`,`Not Equal`],[`>`,`Greater Than`],[`<`,`Less Than`],[`>=`,`Greater Than - Equal To`],[`<=`,`Less Than - Equal To`]].map(([t,n])=>_`<option value=${t} .selected=${e.operator===t}>${n}</option>`)}
          </select>`,`How the entity's state is compared with Value below.`)}
        ${this._row(`Value`,_`<input class="ec-input" type="text" .value=${e.value}
            placeholder="on / off / 100 / home …"
            @change=${n=>t({...e,value:n.target.value})}
          />`,`The state to compare against, written exactly as Home Assistant reports it — on, off, a number.`)}
      `:E}
    `}_cardSecVisibility(e,t){return _`
      <div class="ec-section">
        ${this._visibilityRows(t.visible_when,t=>this._updateCard(e,{visible_when:t}))}
      </div>
    `}_cardSecStyle(e,t){return _`
      <div class="ec-section">
        ${t.transparent?_`<p class="ec-hint">This card is Transparent (set in Card Defaults) — box style is hidden while transparent.</p>`:_`
        ${this._row(`Use global card style`,_`<input type="checkbox" .checked=${t.box===void 0}
            @change=${t=>{t.target.checked?this._updateCard(e,{box:void 0}):this._updateCard(e,{box:{}})}}
          />`,`Ticked, this card follows Settings ▸ Global Defaults ▸ Mosaic Card Defaults. Unticking gives it a box of its own, starting empty.`)}
        ${t.box===void 0?E:_`
          <div class="ec-subsection-title">Box style</div>
          ${this._boxRows(`c${e}`,t.box,t=>this._updateCardBox(e,t))}
        `}
        `}
      </div>
    `}_cardSecText(e,t){return _`
      <div class="ec-section">
        ${this._row(`Use global value style`,_`<input type="checkbox" .checked=${t.value_style===void 0}
            @change=${t=>{t.target.checked?this._updateCard(e,{value_style:void 0}):this._updateCard(e,{value_style:{}})}}
          />`,`Ticked, values on this card follow Settings ▸ Global Defaults ▸ Value Default.`)}
        ${t.value_style===void 0?E:_`
          <div class="ec-subsection-title">Value text style</div>
          ${this._textRows(`c${e}-vs`,t.value_style,n=>this._updateCard(e,{value_style:{...t.value_style,...n}}))}
        `}

        ${this._row(`Use global label style`,_`<input type="checkbox" .checked=${t.label_style===void 0}
            @change=${t=>{t.target.checked?this._updateCard(e,{label_style:void 0}):this._updateCard(e,{label_style:{}})}}
          />`,`Ticked, labels on this card follow Settings ▸ Global Defaults ▸ Label Default.`)}
        ${t.label_style===void 0?E:_`
          <div class="ec-subsection-title">Label text style</div>
          ${this._textRows(`c${e}-ls`,t.label_style,n=>this._updateCard(e,{label_style:{...t.label_style,...n}}))}
        `}
      </div>
    `}_cardSecActions(e,t){return _`
      <div class="ec-section">
        ${this._actionRows({tap_action:t.tap_action,hold_action:t.hold_action,double_tap_action:t.double_tap_action},t=>this._updateCard(e,t))}
      </div>
    `}_cardSecBg(e,t){let n=t.bg?.rules??[],r=n=>{if(n){this._updateCard(e,{bg:{...t.bg,url:n}});return}let r={...t.bg,url:void 0},i=Object.values(r).every(e=>e==null||Array.isArray(e)&&e.length===0);this._updateCard(e,{bg:i?void 0:r})},i=n=>this._updateCard(e,{bg:{...t.bg,rules:n.length?n:void 0}}),a=!!t.bg?.url||n.some(e=>!!e.url);return _`
      <div class="ec-section">
            ${this._row(`Image path`,_`<div style="display:flex;gap:4px;align-items:center;">
                <input class="ec-input" type="text" style="flex:1;min-width:0;"
                  .value=${t.bg?.url??``}
                  placeholder="/local/image.png or https://…"
                  @change=${e=>r(e.target.value.trim())}
                />
                ${this._imagePickBtn(e=>r(e))}
              </div>`,t.bg?.entity?`The default image — shown when no rule below matches, or the entity is unavailable. Leave blank for none.`:`An image drawn behind this card's fields, under the card box. Leave blank for none.`)}

            <div class="ec-subsection-title">Image by state</div>
            ${this._entitySelector({entity:t.bg?.entity,onEntity:n=>this._updateCard(e,{bg:{...t.bg,entity:n||void 0}})})}
            <p class="ec-hint">Leave <b>Entity</b> blank for a single fixed background. Set one and the card shows the image whose rule matches that entity's state — falling back to the <b>Image path</b> above when nothing matches.</p>
            ${t.bg?.entity?_`
              <div class="ec-subsection-title">Rules</div>
              ${n.length===0?this._emptyAdd(`No rules yet — add one`,()=>i([...n,{}])):n.map((e,t)=>this._itemCard({icon:e.url?`mdi:image-check-outline`:`mdi:image-off-outline`,label:I._bgRuleName(e,t),sub:I._bgRuleSub(e),selected:t===this._selBgRule,onClick:()=>{this._selBgRule=t,this._navPush(`bgr:${t}`,I._bgRuleName(e,t))},actions:_`
                      <button class="ec-btn-remove" title="Remove rule"
                        @click=${e=>{e.stopPropagation(),i(n.filter((e,n)=>n!==t))}}>✕</button>
                    `}))}
              <div style="display:flex;gap:6px;margin-top:6px;">
                <button class="ec-btn-add" @click=${()=>i([...n,{}])}>+ Rule</button>
              </div>
              <p class="ec-hint">Each rule stands alone — one state value, one image. A value matches the state as text, as a number (<code>21</code> matches <code>21.0</code>) or as a boolean (<code>true</code> matches <code>on</code>).</p>
            `:E}

            ${a?_`
              <div class="ec-subsection-title">Display</div>
              <p class="ec-hint">These apply to whichever image is showing.</p>
              ${this._row(`Fit`,_`<select class="ec-select"
                  .value=${t.bg?.fit??`cover`}
                  @change=${n=>this._updateCard(e,{bg:{...t.bg,fit:n.target.value}})}
                >
                  <option value="cover"   .selected=${(t.bg?.fit??`cover`)===`cover`}>cover (fill &amp; crop)</option>
                  <option value="contain" .selected=${t.bg?.fit===`contain`}>contain (letterbox)</option>
                  <option value="fill"    .selected=${t.bg?.fit===`fill`}>fill (stretch)</option>
                  <option value="none"    .selected=${t.bg?.fit===`none`}>none (natural size)</option>
                </select>`,`Whether the image covers the card and crops, or fits inside it whole.`)}
              ${this._row(`Opacity`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0" max="1" step="0.05"
                  .value=${String(t.bg?.opacity??1)}
                  @change=${n=>{let r=parseFloat(n.target.value);this._updateCard(e,{bg:{...t.bg,opacity:isNaN(r)?void 0:Math.min(1,Math.max(0,r))}})}}
                />`)}`,`How opaque the card's background image is.`)}
              ${this._numRow(`Width (px)`,{value:t.bg?.width,onChange:n=>this._updateCard(e,{bg:{...t.bg,width:n}}),min:1,placeholder:`fill card`,hint:`Unset sizes the image to the card.`})}
              ${this._numRow(`Height (px)`,{value:t.bg?.height,onChange:n=>this._updateCard(e,{bg:{...t.bg,height:n}}),min:1,placeholder:`fill card`,hint:`Unset sizes the image to the card.`})}
              <div class="ec-subsection-title">Padding (px)</div>
              ${this._row(`Top / Bottom`,_`<div style="display:flex;gap:4px;">
                  ${this._numInput({value:t.bg?.padding_top,onChange:n=>this._updateCard(e,{bg:{...t.bg,padding_top:n}}),min:0,placeholder:`Top`})}
                  ${this._numInput({value:t.bg?.padding_bottom,onChange:n=>this._updateCard(e,{bg:{...t.bg,padding_bottom:n}}),min:0,placeholder:`Bottom`})}
                </div>`,`Vertical position of the image inside the card.`)}
              ${this._row(`Left / Right`,_`<div style="display:flex;gap:4px;">
                  ${this._numInput({value:t.bg?.padding_left,onChange:n=>this._updateCard(e,{bg:{...t.bg,padding_left:n}}),min:0,placeholder:`Left`})}
                  ${this._numInput({value:t.bg?.padding_right,onChange:n=>this._updateCard(e,{bg:{...t.bg,padding_right:n}}),min:0,placeholder:`Right`})}
                </div>`,`Horizontal position of the image inside the card.`)}
            `:E}
      </div>
    `}static _libImages(){return I._libCache||(I._libCache=fetch(C+`backgrounds.json`).then(e=>e.ok?e.json():{backgrounds:[]}).then(e=>Array.isArray(e?.backgrounds)?e.backgrounds:[]).then(e=>e.filter(e=>typeof e?.file==`string`)).catch(()=>[])),I._libCache}_openImagePicker(e){this._pickerTarget=e,this._pickerFolder=void 0,this._pickerTrail=[],this._pickerErr=``,this._browseMedia(),I._libImages().then(e=>{this._pickerLib=e})}_closeImagePicker(){this._pickerTarget=void 0}get _pickerHass(){return this.hass}async _browseMedia(e,t,n=!0){this._pickerErr=``;try{let r=await this._pickerHass.callWS({type:`media_source/browse_media`,...e?{media_content_id:e}:{}});this._pickerFolder=r,e?n&&(this._pickerTrail=[...this._pickerTrail,{id:e,title:t??e}]):this._pickerTrail=[]}catch{this._pickerFolder=void 0,this._pickerErr=`The media library could not be opened.`}}async _browseMediaUp(){let e=this._pickerTrail.slice(0,-1);this._pickerTrail=e;let t=e[e.length-1];await this._browseMedia(t?.id,t?.title,!1)}async _uploadMedia(e){let t=String(this._pickerFolder?.media_content_id??``);if(!t)return;this._pickerErr=``;let n=new FormData;n.append(`media_content_id`,t),n.append(`file`,e);try{let e=`/api/media_source/local_source/upload`;if(!(this._pickerHass.fetchWithAuth?await this._pickerHass.fetchWithAuth(e,{method:`POST`,body:n}):await fetch(e,{method:`POST`,body:n,headers:{Authorization:`Bearer ${this._pickerHass.auth?.data?.access_token??``}`}})).ok){this._pickerErr=`That image could not be uploaded.`;return}await this._browseMedia(t,void 0,!1)}catch{this._pickerErr=`That image could not be uploaded.`}}_imagePickBtn(e){return _`<button class="ec-btn-clear" title="Pick an image"
      style="flex:0 0 auto;"
      @click=${()=>this._openImagePicker(e)}>
      <ha-icon icon="mdi:image-search-outline" style="--mdc-icon-size:18px;"></ha-icon>
    </button>`}_renderImagePickerModal(){if(!this._pickerTarget)return E;let e=this._pickerFolder,t=e?.children??[],n=String(e?.media_content_id??``).startsWith(`media-source://media_source/`),r=e=>{this._pickerTarget?.(e),this._closeImagePicker()};return _`
      <div class="ec-lib-backdrop" @click=${()=>this._closeImagePicker()}></div>
      <div class="ec-lib-modal" style="width:min(600px,94vw);">
        <div class="ec-lib-header">
          <span class="ec-lib-title">Select image</span>
          <button class="ec-btn-clear" @click=${()=>this._closeImagePicker()}>✕</button>
        </div>
        <div style="max-height:70vh;overflow-y:auto;padding:12px 16px 16px;">
          ${this._pickerErr?_`<p class="ec-hint" style="color:var(--error-color,#e45649);word-break:break-all;">
            ${this._pickerErr}</p>`:E}

          <div class="ec-subsection-title" style="margin-top:0;">Card library</div>
          <p class="ec-hint" style="margin-top:0;">Backgrounds that come with the card.</p>
          ${this._pickerLib.length===0?_`<p class="ec-hint">The images that ship with the card are not available.</p>`:E}
          <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:8px;margin-bottom:16px;">
            ${this._pickerLib.map(e=>_`
              <div role="button" tabindex="0" title=${e.file}
                style="cursor:pointer;border:1px solid var(--divider-color,rgba(0,212,255,0.14));border-radius:8px;overflow:hidden;"
                @click=${()=>r(e.file)}>
                <img src=${C+e.file} alt=${e.name??e.file}
                  style="width:100%;height:66px;object-fit:cover;display:block;" />
                <div class="ec-item-card-sub" style="padding:4px 6px;font-size:11px;">
                  ${e.name??e.file}</div>
              </div>`)}
          </div>

          <div class="ec-subsection-title">Media library</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:8px;">
            <button class="ec-btn-clear" @click=${()=>void this._browseMedia()}>⌂ Root</button>
            ${this._pickerTrail.length?_`<button class="ec-btn-clear" @click=${()=>void this._browseMediaUp()}>↑ Up</button>`:E}
            ${n?_`
              <label class="ec-btn-add" style="cursor:pointer;">
                ⬆ Upload here
                <input type="file" accept="image/*" style="display:none;"
                  @change=${e=>{let t=e.target,n=t.files?.[0];t.value=``,n&&this._uploadMedia(n)}} />
              </label>`:E}
          </div>
          ${e?_`
            <p class="ec-hint">
              <b>${String(e.title??``)}</b> · ${t.length}
              item${t.length===1?``:`s`}${n?``:` · this folder is read-only`}
            </p>`:E}
          ${t.map(e=>{let t=String(e.media_content_id??``),n=e.can_expand===!0,i=typeof e.thumbnail==`string`?e.thumbnail:``;return _`
              <div class="ec-item-card" role="button" tabindex="0"
                @click=${()=>{n?this._browseMedia(t,String(e.title??t)):r(t)}}>
                ${n||!i?_`<ha-icon class="ec-item-card-icon"
                      icon=${n?`mdi:folder-outline`:`mdi:file-image-outline`}></ha-icon>`:_`<img src=${i} alt="" loading="lazy"
                      style="width:34px;height:34px;object-fit:cover;border-radius:4px;flex:0 0 auto;"
                      @error=${e=>{e.target.style.display=`none`}} />`}
                <span class="ec-item-card-text">
                  <span class="ec-item-card-label">${String(e.title??t)}</span>
                </span>
              </div>`})}
        </div>
      </div>
    `}static _bgRuleName(e,t){return e.value?.trim()||`Rule ${t+1}`}static _bgRuleSub(e){return e.url?e.url.split(`/`).pop()||e.url:`no image`}_cardSecBgRule(e,t,n){let r=t.bg?.rules??[],i=r[n];if(!i)return this._navDeadEnd();let a=i=>this._updateCard(e,{bg:{...t.bg,rules:r.map((e,t)=>t===n?{...e,...i}:e)}}),o=t.bg?.entity?this.hass?.states[t.bg.entity]?.state:void 0;return _`
      <div class="ec-section">
        ${this._row(`Value`,_`<input class="ec-input" type="text"
            .value=${i.value??``}
            placeholder=${o??`e.g. on, 21, heat`}
            @change=${e=>a({value:e.target.value.trim()||void 0})}
          />`,`The entity state this rule matches. Text, a number, or a boolean.`)}
        ${o==null?E:_`<p class="ec-hint">${t.bg?.entity} is currently <b>${o}</b>.</p>`}
        ${this._row(`Image path`,_`<div style="display:flex;gap:4px;align-items:center;">
            <input class="ec-input" type="text" style="flex:1;min-width:0;"
              .value=${i.url??``}
              placeholder="/local/image.png or https://…"
              @change=${e=>a({url:e.target.value.trim()||void 0})}
            />
            ${this._imagePickBtn(e=>a({url:e}))}
          </div>`,`Shown while the state matches. Leave blank to skip this rule.`)}
      </div>
    `}_fieldName(e){return e.display_name??e.text??(e.entity?.startsWith(`virtual:`)?this._virtuals().find(t=>`virtual:${t.id}`===e.entity)?.name??e.entity:this.hass?.states[e.entity??``]?.attributes?.friendly_name??e.entity)??e.icon??`(untitled field)`}_fieldSub(e,t=!1){let n=e.type===`graph`&&e.graph_type?e.graph_type:e.type===`svg`&&(e.shape||e.svg)?e.shape??e.svg.split(`/`).pop()?.replace(/\.svg$/i,``)??``:e.type===`embedded_card`&&e.embed_card_config?.type?String(e.embed_card_config.type):``,r=(e,t,n)=>t==null?``:`${e}${t}${n!=null&&n>t?`-${n}`:``} · `;return`${r(`C`,e.column,e.column_end)}${t?e.row==null?`R auto · `:r(`R`,e.row,e.row_end):``}${U[e.type]}${n?` · `+n:``}`}_renderFieldList(e,t){let n=t.fields,r=this._cardLayoutMode(t)===`grid`;return _`
      <div class="ec-section ec-section--fields">
        <div class="ec-section-header">
          <span class="ec-section-title">Fields</span>
          ${this._copiedField?_`<button class="ec-btn-paste"
            @click=${()=>this._pasteField(e)}
            title="Paste copied field onto this card">⎗ Field</button>`:E}
          <button class="ec-btn-add" @click=${()=>this._addField(e)}>+ Field</button>
        </div>
        ${this._listFilterBox(n.length)}
        ${n.length===0?this._emptyAdd(`No fields yet — add one`,()=>this._addField(e)):n.map((e,t)=>({f:e,fi:t})).filter(({f:e})=>{let t=this._currentListFilter();return!t||`${this._fieldName(e)} ${this._fieldSub(e,r)}`.toLowerCase().includes(t)}).map(({f:n,fi:i})=>this._itemCard({dragKey:`field:${e}:${i}`,icon:W[n.type],label:this._fieldName(n),sub:this._fieldSub(n,r),selected:i===this._selField,onClick:()=>{this._selField=i,this._navPush(`field:${n.id}`,`Field ${i+1}`)},actions:_`
                  ${this._copiedFieldSrc?.isExt===!1&&this._copiedFieldSrc.cardId===t.id&&this._copiedFieldSrc.fieldId===n.id?_`<span class="ec-copy-badge">Copied</span>`:_`<button class="ec-btn-copy"
                        @click=${t=>{t.stopPropagation(),this._copyField(e,i,!1)}}
                        title="Copy this field">⎘</button>`}
                  <button class="ec-btn-dup"
                    @click=${t=>{t.stopPropagation(),this._duplicateField(e,i,!1)}}
                    title="Duplicate field">⧉</button>
                  <button class="ec-btn-remove"
                    @click=${t=>{t.stopPropagation(),this._removeField(e,i)}}
                    title="Remove">✕</button>
                `}))}
      </div>
    `}_isTimeUntilVirtual(e){if(!e.entity?.startsWith(`virtual:`))return!1;let t=e.entity.slice(8);return this._config?.virtuals?.find(e=>e.id===t)?.op===`time_until`}_displayUnit(e,t){if(t!==void 0)return t;if(!e||e.startsWith(`virtual:`)||!this.hass)return``;let n=this.hass.states[e];if(!n)return``;let r=n.attributes?.unit_of_measurement??``;if((n.attributes?.device_class??``)===`power`){let e=this._config?.defaults?.power_unit;return e===`W`||e===`kW`?e:`W or kW`}return r===`kWh`||r===`MWh`?`kWh or MWh`:r}_entityDecimalsHint(e){if(!e||e.startsWith(`virtual:`)||!this.hass)return;let t=(this.hass.states[e]?.state)?.match(/^-?\d+\.(\d+)$/);return t?t[1].length:void 0}_defaultStatType(e){if(!e||e.startsWith(`virtual:`)||!this.hass)return;let t=this.hass.states[e]?.attributes;if(!t)return;let n=t.state_class;if(n===`total`||n===`total_increasing`)return`sum`;if(n===`measurement`)return`mean`;let r=t.device_class;if(r&&I._SUM_DEVICE_CLASSES.has(r))return`sum`}_isThermometerSvg(e){return!!e.svg?.toLowerCase().includes(`thermometer`)}_isHorizontalThermometerSvg(e){return!!e.svg?.toLowerCase().includes(`thermometer-horizontal`)}_isBatterySvg(e){return!!e.svg?.toLowerCase().includes(`battery`)}_isInverterSvg(e){return!!e.svg?.toLowerCase().includes(`inverter`)}_elementLabel(e){return e.type===`graph`?Ut.find(t=>t.value===e.graph_type)?.label??e.graph_type??`Graph`:e.svg?(e.svg.split(`/`).pop()?.replace(/\.svg$/i,``)??``).replace(/[-_]/g,` `).replace(/\b\w/g,e=>e.toUpperCase())||`SVG element`:`None selected`}_renderTuLayoutBuilder(e,t,n,r){let i=this._updFor(e,t,r),a=n.time_until_layout??[],o=e=>i({time_until_layout:[...a,e]}),s=e=>{let t=a.filter((t,n)=>n!==e);i({time_until_layout:t.length?t:void 0})},c=(e,t)=>{let n=[...a];n[e]={...n[e],...t},i({time_until_layout:n})},l=e=>e.type===`label`?_`<span class="ec-tu-chip ec-tu-chip--label">⏱ Time Until Label</span>`:e.type===`value`?_`<span class="ec-tu-chip ec-tu-chip--value">⟨value⟩</span>`:e.type===`newline`?_`<span class="ec-tu-chip ec-tu-chip--newline">↵ New Line</span>`:E;return _`
      <div class="ec-subsection-title">Time Until Layout</div>
      ${a.length===0?_`<p class="ec-empty">No items — use the buttons below to build the layout.</p>`:a.map((n,i)=>{let a=`${r?`etu`:`tu`}:${e}:${t}:${i}`;return _`
            <div
              class="ec-list-row${this._dragSrc===a?` ec-dragging`:``}${this._dropKey===a?this._dropBefore?` ec-drop-before`:` ec-drop-after`:``}"
              tabindex="0"
              data-drag-key=${a}
              @pointerdown=${e=>{e.target.closest(`.ec-drag-handle`)&&this._onItemPointerDown(e,a)}}
              @pointermove=${e=>this._onItemPointerMove(e)}
              @pointerup=${e=>this._onItemPointerUp(e)}
              @pointercancel=${e=>this._onItemPointerCancel(e)}
              @keydown=${e=>this._onItemCardKeydown(e,a,()=>{})}
            >
              <span class="ec-drag-handle" title="Drag to reorder"></span>
              <span class="ec-list-label" style="flex:1;min-width:0;">
                ${n.type===`text`?_`<input class="ec-input" type="text" .value=${n.text??``}
                      placeholder="enter text"
                      @input=${e=>c(i,{text:e.target.value})}
                      style="width:100%;box-sizing:border-box;" />`:l(n)}
              </span>
              <button class="ec-btn-remove" @click=${()=>s(i)} title="Remove">✕</button>
            </div>
          `})}
      <div style="display:flex;gap:4px;flex-wrap:wrap;margin-top:6px;">
        <button class="ec-btn-add" @click=${()=>o({type:`text`,text:``})}>+ Text</button>
        <button class="ec-btn-add" @click=${()=>o({type:`label`})}>+ Label</button>
        <button class="ec-btn-add" @click=${()=>o({type:`newline`})}>↵ New Line</button>
        <button class="ec-btn-add" @click=${()=>o({type:`value`})}>+ Value</button>
      </div>
    `}_fieldHeader(e,t,n,r){let i=this._cardLayoutMode(r)===`grid`,{cols:a,rows:o}=this._cardGridDefaults(r??{});return _`
        ${this._row(`Type`,_`<select class="ec-select"
            .value=${n.type===`graph`?`svg`:n.type}
            @change=${r=>{let i=r.target.value;if(v(i)){let a=he(i);if(a&&!this._confirmVariantOptionLoss(n,i,a)){r.target.value=n.type===`graph`?`svg`:n.type;return}this._updateField(e,t,this._typeChangePatch(n,i,a?k(i,a):{}))}else{if(!this._confirmTypeOptionLoss(n,i)){r.target.value=n.type===`graph`?`svg`:n.type;return}this._updateField(e,t,this._typeChangePatch(n,i)),i===`svg`&&this._openGGPicker(e,t)}}}
          >
            ${It.map(e=>_`<option value=${e} .selected=${(n.type===`graph`?`svg`:n.type)===e}>${U[e]}</option>`)}
          </select>`,`What kind of field this is. Changing it keeps the entity and drops settings the new type has no use for.`)}

        ${v(n.type)&&te(n.type).length>1?this._row(`Variant`,_`<select class="ec-select"
            .value=${n.variant??``}
            @change=${r=>{let i=r.target.value;this._confirmVariantOptionLoss(n,n.type,i)?this._updateField(e,t,k(n.type,i)):r.target.value=n.variant??``}}
          >
            ${this._variantOptions(n.type,n.variant)}
          </select>`,`A saved bundle of settings for this control type. Custom variants are built under Settings ▸ Global Defaults ▸ Control Default ▸ Variant Builder.`):E}

        ${n.type===`svg`||n.type===`graph`?this._row(`Element`,_`<div style="display:flex;gap:8px;align-items:center;">
            <span class="ec-input" style="flex:1;min-width:0;opacity:0.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${this._elementLabel(n)}</span>
            <button class="ec-lib-browse-btn" style="flex:0 0 auto;white-space:nowrap;" @click=${()=>this._openGGPicker(e,t)}>Select Element</button>
          </div>`,`Which graphic this field draws. Opens the Element Library picker.`):E}

        ${this._row(`Display Name`,_`<input class="ec-input" type="text"
            .value=${n.display_name??``}
            placeholder=${(n.entity&&!n.entity.startsWith(`virtual:`)?this.hass?.states[n.entity]?.attributes?.friendly_name:void 0)??`Friendly name for the field list`}
            @change=${n=>{let r=n.target.value.trim();this._updateField(e,t,{display_name:r===``?void 0:r})}}
          />`,`Names the field in the editor's lists only — it is not shown on the card.`)}

        ${this._fieldAxisRow(e,t,n,`column`,i?a:8)}

        ${i?this._fieldAxisRow(e,t,n,`row`,o):E}
    `}_fieldAxisRow(e,t,n,r,i){let a=r,o=r===`column`?`column_end`:`row_end`,s=r===`column`?`column`:`row`,c=n[a],l=n[o],u=n=>r=>{let i=r.target.value;this._updateField(e,t,{[n]:i===``?void 0:Number(i)})};return this._row(r===`column`?`Column`:`Row`,_`<div style="display:flex;gap:4px;align-items:center">
        ${this._numWrap(_`<input class="ec-input ec-input-num-small" type="number" min="1" max=${i}
          .value=${c==null?``:String(c)}
          placeholder="auto"
          title=${`The ${s} this field sits in. Blank lets it flow into the next free one.`}
          @change=${u(a)}
        />`)}
        <span style="font-size:11px;opacity:0.6">Span end (Opt)</span>
        ${this._numWrap(_`<input class="ec-input ec-input-num-small" type="number" min="2" max=${i}
          .value=${l==null?``:String(l)}
          placeholder="–"
          title=${`The last ${s} this field reaches, to span several. Blank keeps it in one.`}
          @change=${u(o)}
        />`)}
      </div>`,`Which of the card’s ${s}s this field sits in, and how many it spans. Each box has its own note.`)}_renderFieldPanel(e,t,n){return n.type===`blank`||n.type===`rule`?_`
        <div class="ec-section ec-section--fields">
          ${this._fieldHeader(e,t,n,this._config?.cards[e])}
          ${this._fieldSecBlankOrRule(e,t,n)}
        </div>
      `:_`
      <div class="ec-section ec-section--fields">
        ${this._fieldHeader(e,t,n,this._config?.cards[e])}
        ${this._fieldSectionMenu(n,e,t,!1)}
      </div>
    `}static _controlStylePathsFor(e){if(e===`button_group`||e===`button`){let t=e===`button`?`btn`:`sel`;return[...I._containerPathsForField(t),...Z[`sub:active`][t],...Z[`sub:inactive`][t]]}let t=Q;return[...Q.accent,...t[e]??[]]}static _containerPathsForField(e){return e===`btn`?tn:Z[`sub:container`].sel}_fieldSectionDefs(e){let t=I,n=[],r=()=>{(e.type!==`button_group`||(e.options_source??`entity`)!==`manual`)&&n.push({key:`fsec:control`,label:`Entity & Action`,hint:`Controlled entity + write action`,icon:`mdi:database`,terms:Wt,paths:[`entity`,`read_attribute`,`control_service`]})},i=(r=`Colors & container (override global)`)=>{n.push({key:`fsec:controlstyle`,label:`Control Style`,hint:r,icon:`mdi:palette`,paths:[...B(`control_style`,t._controlStylePathsFor(e.type)),...B(`control_box`,Jt)]})};if(e.type===`value`)n.push({key:`fsec:source`,label:`Value Source`,hint:`Entity, virtual entity, time-until layout`,icon:`mdi:database`,paths:[`entity`,`attribute`]}),n.push({key:`fsec:label`,label:`Value Label`,hint:`Optional label text, position & icon`,icon:`mdi:tag-text-outline`,terms:`icon entity override mdi left right above below no icon position`,paths:[`label`,`label_position`,`label_column`,`icon`,`icon_position`]});else if(e.type===`icon`)n.push({key:`fsec:icon`,label:`Icon`,hint:`Icon, entity, state rules & icon set`,icon:`mdi:emoticon-outline`,terms:`entity attribute state rule rules by state mdi match value use state value weather alt alternate prefix icon set collection iconify custom icons wi phu`,paths:[`icon`,`entity`,`attribute`,`icon_rules`,`icon_use_state`,`icon_prefix`]});else if(e.type===`label`)n.push({key:`fsec:content`,label:`Content`,hint:`Label text & icon`,icon:`mdi:format-text`,terms:`icon mdi left right above below position`,paths:[`text`,`icon`,`icon_position`]});else if(e.type===`svg`)n.push({key:`fsec:source`,label:`Value Source`,hint:`Entity, fill source`,icon:`mdi:database`,paths:[`entity`,`attribute`,`charging_entity`,`charging_attribute`,`tank_pct_entity`,`tank_pct_attribute`,`tank_volume_entity`,`tank_volume_attribute`,`tank_capacity_entity`,`tank_capacity_attribute`]}),this._isInverterSvg(e)||n.push({key:`fsec:range`,label:`Range`,hint:`Min / max value`,icon:`mdi:arrow-expand-vertical`,paths:[`min`,`max`]}),n.push({key:`fsec:colors`,label:`Colors`,hint:`Fill direction, fill, gradient, svg color`,icon:`mdi:palette`,terms:`direction up down left right graduated tank line gradient angle degrees`,paths:[`fill_direction`,`fill_color`,`fill_color2`,`fill_angle`,`tank_color`]}),n.push({key:`fsec:size`,label:`Size`,hint:`Height, width`,icon:`mdi:resize`,paths:[`width`,`height`]}),this._isInverterSvg(e)||n.push({key:`fsec:thresholds`,label:`Color Thresholds`,hint:`Value-driven fill color overrides`,icon:`mdi:format-color-fill`,paths:[`thresholds`]}),this._isThermometerSvg(e)&&n.push({key:`fsec:thermo`,label:`Thermometer`,hint:`Ticks, grid, temperature text`,icon:`mdi:thermometer`,terms:qt,paths:t._THERMO_PATHS});else if(e.type===`graph`){let r=G(e.graph_type??d(`graph_type`)??`bar`);n.push({key:`fsec:graph`,label:`Graph Settings`,hint:`Type, axes, legend, range, size`,icon:`mdi:chart-bar`,terms:`type axes legend min max width height stroke fill opacity track height thickness thick thin tick mark marks major length x axis label title window bar line stacked timeline gauge needle zero baseline gridlines ticks decimals precision unit title curve smooth smoothed step stepped straight points markers dots latest last value horizontal sideways bar labels legend position above below left right gauge tick marks sweep degrees arc caption refresh poll interval update state names unavailable unknown entity name label`,paths:[`graph_type`,`graph_min`,`graph_max`,...r.gauge?[]:[`graph_show_axes`,`graph_x_title`],`graph_stroke_width`,`graph_fill_opacity`,`width`,`height`,`graph_include_zero`,`graph_tick_count`,`graph_precision`,`graph_unit`,`graph_y_title`,`graph_curve`,`graph_points`,`graph_last_point`,`graph_bar_labels`,...r.legend?[`graph_show_legend`,`graph_legend_position`]:[],`graph_gauge_ticks`,`graph_gauge_sweep`,`graph_gauge_label`,`graph_refresh_minutes`,...r.gauge?[`graph_gauge_track_height`]:[],...e.graph_type===`gauge-needle-open`?[`graph_gauge_major_tick_height`]:[],`graph_show_state_names`,`graph_unavailable_color`,`graph_timeline_label`]});let i=`stat statistic statistics period window sample resolution bucket buckets data points 5 five minute minutes 30 thirty hour hourly day daily week weekly month monthly year yearly auto today yesterday last rolling calendar n days mean average min minimum max maximum sum total state change calculation recorder history hours depth`,a=[`graph_stat_period`,`graph_stat_period_n`,`graph_sample_period`,`graph_stat_type`];if(r.gauge?n.push({key:`fsec:source`,label:`Value Source`,hint:`Entity, window, calculation`,icon:`mdi:database`,terms:`entity attribute source reading value gauge single ${i}`,paths:[`entity`,`attribute`,...a]}):(n.push({key:`fsec:graphdata`,label:`Graph Data`,hint:`Window, sample period, calculation`,icon:`mdi:database-clock`,terms:i,paths:[...a]}),n.push({key:`fsec:series`,label:`Series`,hint:`Entities plotted on the graph`,icon:`mdi:chart-line`,paths:[`graph_series`]})),r.timeline&&n.push({key:`fsec:graphstates`,label:`State Colors`,hint:`A colour per state name`,icon:`mdi:palette-swatch`,terms:`state states colour color map on off open closed home away heat cool timeline`,paths:[`graph_state_colors`,`graph_unavailable_color`,`graph_show_state_names`]}),r.gauge){let t=(e.graph_type??d(`graph_type`)??`bar`)===`gauge-needle-open`;n.push({key:`fsec:graphbands`,label:`Color Bands`,hint:t?`Value-driven tick colours`:`Value-driven arc colours`,icon:`mdi:format-color-fill`,terms:`threshold thresholds band bands arc tick ticks major minor mark marks colour color level gauge`,paths:[`graph_thresholds`]})}n.push({key:`fsec:graphchrome`,label:r.gauge?`Gauge Style`:`Graph Style`,hint:r.gauge?`Ticks, labels, arc, track and value colour`:`Axis, grid, labels, gauge track, palette`,icon:`mdi:format-paint`,terms:`axis grid gridline zero baseline label labels tick ticks values numbers dates categories unit legend track arc fill gauge palette colour color size chrome`,paths:r.gauge?e.graph_type===`gauge-needle-open`?t._OPEN_GAUGE_CHROME_PATHS:t._GAUGE_CHROME_PATHS:t._GRAPH_CHROME_PATHS})}else e.type===`embedded_card`?n.push({key:`fsec:embed`,label:`Embedded Card`,hint:`Card type, width, transparency`,icon:`mdi:widgets`,paths:[`embed_card_config`,`width`,`embed_transparent`,`extra_css`]}):e.type===`toggle`?(r(),i()):e.type===`slider`?(r(),n.push({key:`fsec:sliderrange`,label:`Range`,hint:`Min / max / step, show value, unit`,icon:`mdi:arrow-expand-horizontal`,paths:[`min`,`max`,`step`,`unit`,`show_value`]}),i()):e.type===`dropdown`||e.type===`button_group`?(r(),e.type===`button_group`&&(e.options_source??`entity`)===`manual`&&n.push({key:`fsec:variant`,label:`Variant`,hint:`Save this field as a reusable variant`,icon:`mdi:shape-plus`,terms:`variant preset save custom reuse template`}),n.push({key:`fsec:options`,label:`Options`,hint:`Option source & manual list`,icon:`mdi:format-list-bulleted`,paths:[`options_source`,`options_attribute`,`options`,`placeholder`]}),i()):e.type===`input`?(r(),n.push({key:`fsec:input`,label:`Input`,hint:`Mode, submit timing, placeholder`,icon:`mdi:form-textbox`,paths:[`submit_on`,`placeholder`,`input_maxlength`,`input_password`]}),i()):e.type===`spinbox`?(r(),n.push({key:`fsec:sliderrange`,label:`Range`,hint:`Min / max / step, unit`,icon:`mdi:arrow-expand-horizontal`,paths:[`min`,`max`,`step`,`unit`,`spinbox_decimals`]}),i()):e.type===`button`&&(r(),n.push({key:`fsec:options`,label:`Button Layout`,hint:`Icon & state position, text styles`,icon:`mdi:gesture-tap-button`,paths:[`label`,`icon`,`button_value`,...I._OPTION_LAYOUT_KEYS,...B(`control_style`,en)]}),i(`Colors, border, padding (override global)`));if(v(e.type)&&n.push({key:`fsec:labels`,label:`Labels`,hint:`Icon + text rows around the control`,icon:`mdi:label-outline`,paths:[`control_labels`,`control_labels_position`,`control_labels_gap`,`align`]}),e.type===`slider`&&n.push({key:`fsec:sliderpoints`,label:`Track Labels`,hint:`Left / center / right labels`,icon:`mdi:format-horizontal-align-center`,paths:[`slider_labels`]}),e.type===`value`?(n.push({key:`fsec:stats`,label:`HA Statistics`,hint:`Advanced statistics integration`,icon:`mdi:chart-box-outline`,paths:t._STAT_PATHS}),n.push({key:`fsec:display`,label:`Display`,hint:`Unit, decimals, hide below`,icon:`mdi:eye-outline`,paths:[`unit`,`decimals`,`hide_below`,`show_time_until_label`]})):e.type===`icon`&&n.push({key:`fsec:visibility`,label:`Visibility`,hint:`Hide below a value`,icon:`mdi:eye-outline`,terms:`hide below threshold visible visibility show minimum`,paths:[`hide_below`]}),e.type!==`embedded_card`&&e.type!==`blank`&&e.type!==`rule`){let t=[...B(`style`,Yt),`extra_css`];v(e.type)||t.push(`align`),n.push({key:`fsec:style`,label:`Text Style`,hint:`Align & value/label text style`,icon:`mdi:format-title`,terms:q,paths:t}),v(e.type)||n.push({key:`fsec:actions`,label:`Actions`,hint:`Tap · hold · double tap`,icon:`mdi:gesture-tap`,terms:Wt,paths:Zt})}return n}_fieldScope(e,t,n){let r=this._updFor(e,t,n);return{root:(n?this._extCards()[e]:this._config?.cards[e])?.fields[t],apply:r}}_fieldSectionMenu(e,t=-1,n=-1,r=!1){return this._navMenu(this._fieldSectionDefs(e),t<0?void 0:this._fieldScope(t,n,r))}_fieldSection(e,t,n,r,i=!1){return _`
      ${this._clearOverridesBtn(I._findDef(this._fieldSectionDefs(n),r),this._fieldScope(e,t,i))}
      ${this._fieldSectionBody(e,t,n,r,i)}
    `}_fieldSectionBody(e,t,n,r,i){switch(r){case`fsec:source`:return n.type===`svg`?this._fieldSecSvgSource(e,t,n,i):n.type===`graph`?this._fieldSecGaugeSource(e,t,n,i):this._fieldSecValueSource(e,t,n,i);case`fsec:control`:return this._fieldSecControlSource(e,t,n,i);case`fsec:variant`:return this._fieldSecVariant(e,t,n,i);case`fsec:embed`:return this._fieldSecEmbed(e,t,n,i);case`fsec:sliderrange`:return this._fieldSecSliderRange(e,t,n,i);case`fsec:options`:return this._fieldSecOptions(e,t,n,i);case`fsec:input`:return this._fieldSecInput(e,t,n,i);case`fsec:controlstyle`:return this._fieldSecControlStyle(e,t,n,i);case`fsec:labels`:return this._fieldSecControlLabels(e,t,n,i);case`fsec:sliderpoints`:return this._fieldSecSliderPoints(e,t,n,i);case`fsec:label`:return this._fieldSecValueLabel(e,t,n,i);case`fsec:icon`:return this._fieldSecIcon(e,t,n,i);case`fsec:content`:return this._fieldSecLabelContent(e,t,n,i);case`fsec:range`:return this._fieldSecSvgRange(e,t,n,i);case`fsec:colors`:return this._fieldSecSvgColors(e,t,n,i);case`fsec:size`:return this._fieldSecSvgSize(e,t,n,i);case`fsec:thresholds`:return this._fieldSecSvgThresholds(e,t,n,i);case`fsec:thermo`:return this._fieldSecSvgThermo(e,t,n,i);case`fsec:graph`:return this._fieldSecGraphSettings(e,t,n,i);case`fsec:graphdata`:return this._fieldSecGraphData(e,t,n,i);case`fsec:series`:return this._fieldSecGraphSeries(e,t,n,i);case`fsec:graphstates`:return this._fieldSecGraphStates(e,t,n,i);case`fsec:graphbands`:return this._fieldSecGraphBands(e,t,n,i);case`fsec:graphchrome`:return this._fieldSecGraphChrome(e,t,n,i);case`fsec:stats`:return this._fieldSecStats(e,t,n,i);case`fsec:display`:return this._fieldSecDisplay(e,t,n,i);case`fsec:visibility`:return this._fieldSecVisibility(e,t,n,i);case`fsec:style`:return this._fieldSecStyle(e,t,n,i);case`fsec:actions`:return this._fieldSecActions(e,t,n,i);default:return _``}}_fieldSecBlankOrRule(e,t,n,r=!1){let i=this._updFor(e,t,r);return n.type===`blank`?_`
        ${this._numRow(`Gap (px)`,{value:n.blank_gap,onChange:e=>i({blank_gap:e}),min:0,placeholder:`10`})}
    `:_`<p class="ec-hint">Horizontal rule — no options.</p>`}_updFor(e,t,n){return r=>n?this._updateExtField(e,t,r):this._updateField(e,t,r)}_fieldSecEmbed(e,t,n,r=!1){let i=this._updFor(e,t,r),a=r?{kind:`extfield`,ci:e,fi:t}:{kind:`field`,ci:e,fi:t},o=n.embed_card_config?.type?String(n.embed_card_config.type):``;return _`
      <div class="ec-section">
        ${this._row(`Card Type`,_`<span style="flex:1;min-width:0;font-family:monospace;font-size:12px;color:#5aadcc;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            ${o||_`<span style="color:#555;font-style:italic;">not set</span>`}
          </span>`,`Which Home Assistant card is embedded in this field.`)}
        <div style="margin-top:8px;display:flex;gap:6px;">
          <button class="ec-btn-add" style="flex:1;" @click=${()=>this._openEmbPicker(a)}>
            ${o?`Change Type`:`Pick Card Type`}
          </button>
          <button class="ec-btn-add" style="flex:1;" @click=${()=>void this._openEmbEditor(a)}>
            Edit Config…
          </button>
        </div>
        ${this._row(`Width (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="20"
            .value=${String(n.width??300)}
            @change=${e=>i({width:Number(e.target.value)})}
          />`)}`,`How wide the embedded card is drawn. Unset lets it fill the field's column.`)}
        <p class="ec-hint">Height is automatic — the embedded card sizes itself.</p>
        ${this._row(`Transparent`,_`<input type="checkbox" .checked=${n.embed_transparent??!1}
            @change=${e=>i({embed_transparent:e.target.checked})}
          />`)}
        <p class="ec-hint">Strips the embedded card's own background, border and shadow, so the Mosaic card
          behind it shows through. It paints nothing of its own.</p>
        ${this._cssRow(n.extra_css,e=>i({extra_css:e}))}
      </div>
    `}_idFor(e,t,n){let r=(n?this._extCards()[e]:this._config?.cards[e])?.fields[t]?.id,i=n?`e`:`c`;return r?`${i}${r}`:`${i}${e}f${t}`}_derivedService(e){let t=e.entity?.split(`.`)[0];if(!t)return``;let n=(...e)=>e.includes(t);switch(e.type){case`toggle`:case`button`:return`homeassistant.turn_on / turn_off`;case`slider`:case`spinbox`:return n(`input_number`,`number`,`counter`)?`${t}.set_value`:``;case`dropdown`:case`button_group`:case`input`:return n(`input_select`,`select`)?`${t}.select_option`:n(`input_text`,`text`)?`${t}.set_value`:``;default:return``}}_fieldSecControlSource(e,t,n,r=!1){let i=this._updFor(e,t,r),a=this._derivedService(n);return _`
      <div class="ec-section">
        ${this._entitySelector({entity:n.entity,onEntity:e=>i({entity:e}),attribute:n.read_attribute,onAttribute:e=>i({read_attribute:e}),attributePlaceholder:ye(n.options_attribute)})}
        <p class="ec-hint">The entity this control reads its value from and writes back to.</p>

        <div class="ec-subsection-title">When the value changes</div>
        <p class="ec-hint">Leave blank to drive the entity from its domain — a light toggles, an <code>input_number</code> takes a value, an <code>input_select</code> picks an option. Set one only when you need something else, e.g. <code>light.turn_on</code> to drive brightness rather than on/off. Variants like Brightness and Volume fill this in for you.</p>
        <p class="ec-hint">An option with its own entity ignores this and always uses that entity's domain default.</p>
        ${this._row(`Action`,_`<ha-service-picker
          .hass=${this.hass}
          .value=${n.control_service??``}
          placeholder=${a||`no automatic action for this entity`}
          @value-changed=${e=>{let t=e.detail.value;i({control_service:t||void 0})}}
        ></ha-service-picker>`)}

        ${this._saveAsVariantRows(n,this._idFor(e,t,r))}
      </div>
    `}_fieldSecVariant(e,t,n,r=!1){return _`
      <div class="ec-section">
        ${this._saveAsVariantRows(n,this._idFor(e,t,r))}
      </div>
    `}_saveAsVariantRows(e,t){if(!v(e.type))return _``;let n=e.type,r=ce(n,e.variant)?_e(n,e.variant):void 0;if(this._saveVariantFor!==t)return _`
        <div class="ec-subsection-title">Save as Variant</div>
        <p class="ec-hint">Store this field's settings as a reusable variant on this card. It then appears under <b>Custom</b> in every control field's Variant dropdown.</p>
        ${r?_`<p class="ec-hint">This field uses the custom variant <b>${r.label}</b>, so you can also update it with the settings as they now stand.</p>`:E}
        <button class="ec-btn-add" style="width:100%;"
          @click=${()=>{this._saveVariantFor=t,this._saveVariantLabel=r?.label??``,this._variantError=``}}
        >＋ Save as Variant…</button>
      `;let i=de(e),a=()=>{this._saveVariantFor=``,this._saveVariantLabel=``,this._variantError=``},o=()=>this._saveVariantLabel.trim(),s=()=>{if(!o()){this._variantError=`Label is required.`;return}let t=fe(n,o());this._updateVariants(n,n=>[...n,{id:t,label:o(),...e.icon?{icon:e.icon}:{},...Object.keys(i).length?{preset:i}:{}}]),a()},c=()=>{r&&(o()?(this._updateVariants(n,t=>t.map(t=>t.id===r.id?{...t,label:o(),...e.icon?{icon:e.icon}:{icon:void 0},preset:Object.keys(i).length?i:void 0}:t)),a()):this._variantError=`Label is required.`)},l=e.options?.length??0;return _`
      <div class="ec-subsection-title">Save as Variant</div>
      ${this._row(`Label`,_`<input class="ec-input" type="text" autofocus
          placeholder="e.g. Bedroom Dimmer"
          .value=${this._saveVariantLabel}
          @input=${e=>{this._saveVariantLabel=e.target.value}}
          @keydown=${e=>{e.key===`Enter`&&(r?c():s())}}
        />`)}
      <p class="ec-hint">
        Saves ${Object.keys(i).length} setting(s) from this field.
        ${r?_`<b>Update</b> rewrites <b>${r.label}</b> under its existing id, so every field using it follows.
                 <b>Save as New</b> creates a separate variant with id <code>${o()?fe(n,o()):`…`}</code>.`:_`Id will be <code>${o()?fe(n,o()):`…`}</code>.`}
      </p>
      <p class="ec-hint">
        The entity itself is not saved — a variant is a behaviour preset, not a binding.
        ${l?_`Its ${l} option(s) do travel with it, carrying their labels, icons and layout, but with
          each option's own entity stripped for the same reason — point them at your entities after applying it.`:E}
      </p>
      ${this._variantError?_`<p style="color:#f44;font-size:12px;margin:0 0 6px;">${this._variantError}</p>`:E}
      <div style="display:flex;gap:6px;">
        ${r?_`<button class="ec-btn-add" style="flex:1;" @click=${c}>Update “${r.label}”</button>`:E}
        <button class="ec-btn-add" style="flex:1;" @click=${s}>${r?`Save as New`:`Save`}</button>
        <button class="ec-btn-add" style="flex:0 0 auto;" @click=${a}>Cancel</button>
      </div>
    `}_confirmVariantOptionLoss(e,t,n){if(!ae(e,t,n))return!0;let r=e.options?.length??0;return window.confirm(`This variant brings no options of its own, so applying it will clear the ${r} option${r===1?``:`s`} on this field.\n\nUndo restores them. Save the field as a variant first if you want to keep this list.`)}_typeChangePatch(e,t,n={}){let r=I,i=z(e,{type:t,...n}),a=new Set([...r._slotMap(this._fieldSlotDefs(i)).keys(),...St(i)]),o={type:t,...n};for(let t of Object.keys(e))!(t in o)&&!a.has(t)&&(o[t]=void 0);return o}_confirmTypeOptionLoss(e,t){if(v(t)||!e.options?.length)return!0;let n=e.options.length;return window.confirm(`A ${U[t]??t} field has no options, so changing the type drops the ${n} option${n===1?``:`s`} on this field.\n\nUndo restores them.`)}_numberEntityRange(e){if(!e||!e.startsWith(`number.`)&&!e.startsWith(`input_number.`)||!this.hass)return{};let t=this.hass.states[e]?.attributes;if(!t)return{};let n=e=>typeof e==`number`?e:void 0;return{min:n(t.min),max:n(t.max),step:n(t.step)}}_fieldSecSliderRange(e,t,n,r=!1){let i=this._updFor(e,t,r),a=this._numberEntityRange(n.entity),o=(e,t,r,o)=>this._numRow(e,{value:n[t],onChange:e=>i({[t]:e}),placeholder:a[t]?.toString()??r,hint:o});return _`
      <div class="ec-section">
        ${o(`Min`,`min`,`0`,`Unset follows the entity's own minimum.`)}
        ${o(`Max`,`max`,`100`,`Unset follows the entity's own maximum.`)}
        ${o(`Step`,`step`,`1`,`Smallest change the control can make.`)}
        ${n.type===`spinbox`?this._controlNumRow(`Decimals`,n.spinbox_decimals,`auto`,e=>i({spinbox_decimals:e}),0,`How many decimal places the spin box shows.`):E}
        ${this._row(`Unit`,_`<input class="ec-input" type="text" .value=${n.unit??``}
            placeholder=${this._displayUnit(n.entity,void 0)||`e.g. %`}
            @change=${e=>{let t=e.target.value;i({unit:t===``?void 0:t})}} />`,`Shown after the value. Unset uses the entity's own unit.`)}
        ${n.type===`slider`?this._row(`Show value`,_`<input type="checkbox" class="ec-checkbox"
            .checked=${n.show_value??!0}
            @change=${e=>i({show_value:e.target.checked})} />`,`Shows the current value beside the slider.`):E}
      </div>
    `}_controlLabelEditor(e,t,n){return _`
      ${this._row(`Icon`,this._iconPicker(t.icon,e=>n({icon:e})),`An mdi icon shown on this label row. Leave blank for text only.`)}
      ${this._row(`Text`,_`<input class="ec-input" type="text" .value=${t.text??``}
          @change=${e=>{n({text:e.target.value||void 0})}} />`,`Text shown on this label row.`)}
      <div class="ec-subsection-title">Text style</div>
      ${this._textRows(`${e}-st`,t.style??{},e=>n({style:{...t.style,...e}}),!1)}
    `}_fieldSecControlLabels(e,t,n,r=!1){let i=this._updFor(e,t,r),a=n.control_labels??[],o=e=>i({control_labels:e.length?e:void 0}),s=n.control_labels_position??`above`;return _`
      <div class="ec-section">
        <p class="ec-hint">Stacked icon + text rows placed around the control. Each row has its own text style.</p>
        ${this._row(`Position`,_`<select class="ec-select" .value=${s}
            @change=${e=>i({control_labels_position:e.target.value})}
          >
            ${[`above`,`below`,`left`,`right`].map(e=>_`<option value=${e} .selected=${s===e}>${e.charAt(0).toUpperCase()+e.slice(1)}</option>`)}
          </select>`)}
        ${this._row(`Alignment`,_`<select class="ec-select" .value=${n.align??`left`}
            @change=${e=>i({align:e.target.value})}
          >
            ${H.map(e=>_`<option value=${e} .selected=${(n.align??`left`)===e}>${Nt[e]}</option>`)}
          </select>`)}
        <p class="ec-hint">Horizontal placement of the label rows against the control — <b>Position</b> covers where they sit. Above or below, the rows align to the control's width; beside it, they align to each other.</p>
        ${this._controlNumRow(`Gap to control (px)`,n.control_labels_gap,String(this._config?.defaults?.control_gap??d(`control_gap`)??4),e=>i({control_labels_gap:e}),0)}
        ${a.length===0?_`<p class="ec-empty">No label rows — click "+ Label row".</p>`:E}
        ${a.map((n,i)=>_`
          <div class="ec-section-header">
            <span class="ec-section-title">Row ${i+1}</span>
            <button class="ec-btn-remove" title="Remove row" @click=${()=>o(a.filter((e,t)=>t!==i))}>✕</button>
          </div>
          ${this._controlLabelEditor(`${this._idFor(e,t,r)}-lbl${i}`,n,e=>{let t=[...a];t[i]={...n,...e},o(t)})}
        `)}
        <button class="ec-btn-add" @click=${()=>o([...a,{}])}>+ Label row</button>
      </div>
    `}_fieldSecSliderPoints(e,t,n,r=!1){let i=this._updFor(e,t,r),a=n.slider_labels??{},o=(e,t)=>i({slider_labels:{...a,[e]:{...a[e],...t}}});return _`
      <div class="ec-section">
        <p class="ec-hint">Labels anchored to the track — left (min), center, right (max). Each has its own text style and optional live value.</p>
        ${[`left`,`center`,`right`].map(n=>{let i=a[n]??{},s=`${this._idFor(e,t,r)}-pt-${n}`;return _`
            <div class="ec-slider-pt">
              <div class="ec-section-header"><span class="ec-section-title">${n.charAt(0).toUpperCase()+n.slice(1)}</span></div>
              ${this._entitySelector({label:`Value entity`,entity:i.entity,onEntity:e=>o(n,{entity:e}),attribute:i.attribute,onAttribute:e=>o(n,{attribute:e})})}
              ${i.entity?_`<p class="ec-hint">Showing this entity's live value instead of Text below.</p>`:E}
              ${n===`center`?E:this._controlNumRow(`Gap from edge (px)`,i.gap,`0`,e=>o(n,{gap:e}),0)}
              ${this._controlLabelEditor(s,i,e=>o(n,e))}
            </div>
          `})}
      </div>
    `}_fieldSecOptions(e,t,n,r=!1){let i=this._updFor(e,t,r),a=n.options_source??`entity`,o=n.options??[],s=e=>i({options:e.length?e:void 0}),c=r?`eopt`:`opt`;return n.type===`button`?_`<div class="ec-section">
        <p class="ec-hint">A button is a single cell. Its icon, label and state come from the field's own <b>Entity &amp; Action</b> settings; the layout below places them.</p>
        ${this._row(`Label`,_`<input class="ec-input" type="text" .value=${n.label??``}
            @change=${e=>{let t=e.target.value;i({label:t||void 0})}} />`,`Text on the button. Leave blank for an icon-only button.`)}
        ${this._row(`Icon`,this._iconPicker(n.icon,e=>i({icon:e}),`from entity state`),`An mdi icon on the button.`)}
        ${this._row(`Press writes`,_`<input class="ec-input" type="text" placeholder="toggle the entity" .value=${n.button_value??``}
            @change=${e=>{let t=e.target.value.trim();i({button_value:t||void 0})}} />`)}
        <p class="ec-hint">Leave <b>Press writes</b> blank to toggle the entity with its domain default action. Set a value and the button writes that instead, showing as active while the entity's state matches it.</p>
        ${this._optionLayoutEditor(n,i,this._idFor(e,t,r))}
      </div>`:_`
      <div class="ec-section">
        ${this._row(`Options source`,_`<select class="ec-select" .value=${a}
            @change=${e=>i({options_source:e.target.value})}
          >
            <option value="entity" .selected=${a===`entity`}>From entity</option>
            <option value="manual" .selected=${a===`manual`}>Manual list</option>
          </select>`,`Where the list of choices comes from.`)}
        <p class="ec-hint"><b>From entity</b> reads the choices the entity itself offers (an <code>input_select</code>'s options, a light's effects, a climate's modes). <b>Manual list</b> lets you write your own options — the only source that can give an option its own entity, icon or line.</p>
        ${E}
        ${n.type===`dropdown`?this._row(`Placeholder`,_`<input class="ec-input" type="text" .value=${n.placeholder??``} placeholder="—"
            @change=${e=>{let t=e.target.value;i({placeholder:t===``?void 0:t})}}
          />`,`Shown on the closed dropdown when nothing matches.`):E}
        ${n.type===`dropdown`?_`<p class="ec-hint">Shown on the closed dropdown when the entity's state doesn't match any option — usually because it is unavailable or mid-change.</p>`:E}
        ${a===`entity`?_`
            ${this._row(`Options attribute`,_`<input class="ec-input" type="text" placeholder="options" .value=${n.options_attribute??``}
                @change=${e=>{let t=e.target.value.trim();i({options_attribute:t||void 0})}} />`,`The entity attribute holding the option list — e.g. options, effect_list, source_list, hvac_modes.`)}`:_`
            <div class="ec-subsection-title">Options — drag to reorder</div>
            <p class="ec-hint">Each option opens its own screen. Leave its <b>Entity</b> blank for a normal option that writes its value to the field's entity; set one and the option acts on <i>that</i> entity instead, showing its state and state icon — so one button group can drive several lights.</p>
            ${o.length===0?this._emptyAdd(`No options yet — add one`,()=>s([...o,{}])):o.map((n,i)=>this._itemCard({dragKey:`${c}:${e}:${t}:${i}`,icon:n.icon||(n.entity?`mdi:link-variant`:`mdi:format-list-bulleted`),label:I._optionName(n,i),sub:I._optionSub(n),selected:i===(r?this._selExtOption:this._selOption),onClick:()=>{r?this._selExtOption=i:this._selOption=i,this._navPush(`${c}:${i}`,I._optionName(n,i))},actions:_`
                    <button class="ec-btn-copy" title="Copy this option"
                      @click=${e=>{e.stopPropagation(),this._copiedOption={...n}}}>⎘</button>
                    <button class="ec-btn-remove" title="Remove option"
                      @click=${e=>{e.stopPropagation(),s(o.filter((e,t)=>t!==i))}}>✕</button>
                  `}))}
            <div style="display:flex;gap:6px;margin-top:6px;">
              <button class="ec-btn-add" @click=${()=>s([...o,{}])}>+ Option</button>
              ${this._copiedOption?_`<button class="ec-btn-paste"
                @click=${()=>s([...o,{...this._copiedOption}])}
                title="Paste copied option">⎗ Option</button>`:E}
            </div>
            <p class="ec-hint"><b>Line</b> groups options into rows — options sharing a line number render on the same line, in order. Blank = line 1.</p>
          `}
        ${n.type===`button_group`?_`
          <div class="ec-subsection-title">Layout</div>
          ${(()=>{let e=I._OPTION_LAYOUT_DEF;return this._navBtn(e.key,e.label,e.hint,e.icon,Ot(n,e.paths))})()}
        `:E}
      </div>
    `}static _optionName(e,t){return e.label||e.value||e.entity||`Option ${t+1}`}static _optionSub(e){let t=[];return e.label&&e.value&&t.push(e.value),e.entity?t.push(e.entity):(e.value||e.label)&&t.push(`writes to the field's entity`),e.line&&e.line>1&&t.push(`line ${e.line}`),(e.tap_action||e.hold_action||e.double_tap_action)&&t.push(`has actions`),t.join(` · `)}_fieldSecOptionItem(e,t,n,r,i=!1){let a=this._updFor(e,t,i),o=n.options??[],s=o[r];if(!s)return this._navDeadEnd();let c=e=>{let t=[...o];t[r]={...s,...e},a({options:t})};return _`
      <div class="ec-section">
        ${this._row(`Value`,_`<input class="ec-input" type="text" placeholder="written to the entity" .value=${s.value??``}
            @change=${e=>{let t=e.target.value;c({value:t||void 0})}} />`,`The value written to the entity when this option is picked.`)}
        ${this._row(`Label`,_`<input class="ec-input" type="text" placeholder="optional" .value=${s.label??``}
            @change=${e=>{let t=e.target.value;c({label:t||void 0})}} />`,`Text shown on the option. Unset shows the value.`)}
        ${this._entitySelector({entity:s.entity,onEntity:e=>c({entity:e}),attribute:s.attribute,onAttribute:e=>c({attribute:e})})}
        <p class="ec-hint">Leave <b>Entity</b> blank and this option writes its value to the field's entity. Set one and it acts on that entity instead, with its domain default action.</p>
        ${this._row(`Icon`,this._iconPicker(s.icon,e=>c({icon:e}),`from entity state`),`An mdi icon on this option. An option with its own entity shows that entity's state icon unless this is set.`)}
        ${this._controlNumRow(`Line`,s.line,`1`,e=>c({line:e}),1,`Options sharing a line number render on the same row.`)}
        ${n.type===`button_group`?_`
          <div class="ec-subsection-title">Cell layout</div>
          <p class="ec-hint">Overrides this option's placement only. <b>Inherit</b> follows the field's Option Layout.</p>
          ${this._row(`Icon position`,this._optionIconPosSelect(s.icon_position,e=>c({icon_position:e}),`Inherit`),`Where the icon sits relative to the label, for this option only.`)}
          ${this._row(`Show state`,_`<select class="ec-select" .value=${s.show_state===void 0?``:s.show_state?`y`:`n`}
              @change=${e=>{let t=e.target.value;c({show_state:t===``?void 0:t===`y`})}}
            >
              <option value="" .selected=${s.show_state===void 0}>Inherit</option>
              <option value="y" .selected=${s.show_state===!0}>Show</option>
              <option value="n" .selected=${s.show_state===!1}>Hide</option>
            </select>`,`Shows this option's entity state on the option. Needs an entity of its own, set above.`)}
          ${s.show_state??n.option_show_state?this._row(`State position`,this._optionPosSelect(s.state_position,e=>c({state_position:e}),`Inherit`),`Where the state value sits relative to the label.`):E}
          <div class="ec-subsection-title">Actions</div>
          <p class="ec-hint">Run instead of this option's normal write. In a Perform Action's data, type <code>{{value}}</code> into any field to send this option's own value instead of a fixed one — typing it switches that field to free text, same as a template in the automation editor.</p>
          ${this._actionRows({tap_action:s.tap_action,hold_action:s.hold_action,double_tap_action:s.double_tap_action},e=>c(e))}
        `:E}
      </div>
    `}_posSelect(e,t,n,r,i){let a=e=>e[0].toUpperCase()+e.slice(1);return _`<select class="ec-select" .value=${n??``}
      @change=${e=>{let t=e.target.value;r(t===``?void 0:t)}}
    >
      ${i?_`<option value="" .selected=${n===void 0}>${i}</option>`:E}
      ${e.map(e=>_`<option value=${e} .selected=${n===e}>${t[e]??a(e)}</option>`)}
    </select>`}_optionPosSelect(e,t,n){return this._posSelect(I._POS,{},e,t,n)}_optionIconPosSelect(e,t,n){return this._posSelect([...I._POS,`none`],{none:`No Icon`},e,t,n)}_optionLayoutEditor(e,t,n=`f`){let r=(e.type===`button`?this._config?.defaults?.button_option_layout:this._config?.defaults?.option_layout)??{},i=I._OPTION_LAYOUT_KEYS.some(t=>e[t]!==void 0),a=I.SEPARATION_KEYS.some(t=>e.control_style?.[t]!==void 0),o=!i&&!a&&!this._optionLayoutOn.has(n);return _`
      <div class="ec-subsection-title">Option layout</div>
      ${this._row(`Use global option layout`,_`<input type="checkbox" .checked=${o}
          @change=${r=>{if(r.target.checked){this._optionLayoutOn.delete(n);let r={...e.control_style};for(let e of I.SEPARATION_KEYS)delete r[e];t({...Object.fromEntries(I._OPTION_LAYOUT_KEYS.map(e=>[e,void 0])),control_style:Object.keys(r).length?r:void 0})}else this._optionLayoutOn.add(n);this.requestUpdate()}}
        />`)}
      <p class="ec-hint">Inherits <b>Settings ▸ Global Defaults ▸ Control Default ▸ ${e.type===`button`?`Button`:`Button Group`} ▸ Field Container</b>. Untick to set this field's own layout; each option can still override it individually.</p>
      ${o?E:this._optionLayoutRows({icon_position:e.option_icon_position,show_state:e.option_show_state,state_position:e.option_state_position,icon_style:e.option_icon_style,label_style:e.option_label_style,state_style:e.option_state_style},e=>{let n={};`icon_position`in e&&(n.option_icon_position=e.icon_position),`show_state`in e&&(n.option_show_state=e.show_state),`state_position`in e&&(n.option_state_position=e.state_position),`icon_style`in e&&(n.option_icon_style=e.icon_style),`label_style`in e&&(n.option_label_style=e.label_style),`state_style`in e&&(n.option_state_style=e.state_style),t(n)},`${n}-ol`,r)}
      ${o?E:this._optionSeparationRows(e.control_style??{},n=>t({control_style:{...e.control_style,...n}}),e.type===`button`)}
    `}_optionLayoutRows(e,t,n,r={}){let i=e.show_state??r.show_state??!1;return _`
      <p class="ec-hint">The label is the anchor; the icon and state value sit around it. <b>Above</b> / <b>Below</b> take their own line, <b>Left</b> / <b>Right</b> share the label's line. <b>No Icon</b> leaves the icon out — the only way to drop it on an option with its own entity, which otherwise shows that entity's state icon.</p>
      ${this._row(`Icon position`,this._optionIconPosSelect(e.icon_position??r.icon_position??`left`,e=>t({icon_position:e})),`Where the icon sits relative to the label.`)}
      ${this._row(`Show state value`,_`<input type="checkbox" .checked=${i}
          @change=${e=>t({show_state:e.target.checked||void 0})}
        />`,`Shows each option's entity state alongside its label.`)}
      <p class="ec-hint">The state value comes from the option's own entity, so options need an entity for this to show anything.</p>
      ${i?this._row(`State position`,this._optionPosSelect(e.state_position??r.state_position??`below`,e=>t({state_position:e})),`Where the state value sits relative to the label.`):E}

      <p class="ec-hint">Weight and font for the text parts. <b>Colors and sizes</b> are set per state in <b>Active</b> / <b>Inactive State</b>.</p>
      <div class="ec-subsection-title">Icon style</div>
      ${this._textRows(`${n}-icon`,e.icon_style??{},n=>t({icon_style:{...e.icon_style,...n}}),!1,!1,!1)}
      <div class="ec-subsection-title">Label style</div>
      ${this._textRows(`${n}-label`,e.label_style??{},n=>t({label_style:{...e.label_style,...n}}),!1,!1,!1)}
      ${i?_`
        <div class="ec-subsection-title">State style</div>
        ${this._textRows(`${n}-state`,e.state_style??{},n=>t({state_style:{...e.state_style,...n}}),!1,!1,!1)}
      `:E}
    `}_fieldSecInput(e,t,n,r=!1){let i=this._updFor(e,t,r),a=n.submit_on??`change`;return _`
      <div class="ec-section">
        ${this._row(`Submit on`,_`<select class="ec-select" .value=${a}
            @change=${e=>i({submit_on:e.target.value})}
          >
            <option value="change" .selected=${a===`change`}>Change (click away or Enter)</option>
            <option value="blur" .selected=${a===`blur`}>Click away</option>
            <option value="enter" .selected=${a===`enter`}>Enter only</option>
          </select>`,`When the typed value is sent — as you type, on Enter, or when the field loses focus.`)}
        ${this._row(`Placeholder`,_`<input class="ec-input" type="text" .value=${n.placeholder??``}
            @change=${e=>{let t=e.target.value;i({placeholder:t===``?void 0:t})}}
          />`,`Grey prompt text shown while the field is empty.`)}
        ${this._controlNumRow(`Max length`,n.input_maxlength,`no limit`,e=>i({input_maxlength:e}),1,`Longest value the field accepts.`)}
        ${this._row(`Password field`,_`<input type="checkbox" .checked=${n.input_password??!1}
            @change=${e=>i({input_password:e.target.checked||void 0})}
          />`,`Masks what is typed. The value is still sent in clear text.`)}
      </div>
    `}_fieldSecValueSource(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
          ${this._entitySelector({entity:n.entity,onEntity:e=>i({entity:e}),attribute:n.attribute,onAttribute:e=>i({attribute:e})})}
          ${this._isTimeUntilVirtual(n)?this._renderTuLayoutBuilder(e,t,n,r):E}
      </div>
    `}_fieldSecValueLabel(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
          ${this._row(`Value Label (Optional)`,_`<input class="ec-input" type="text" .value=${n.label??``}
              placeholder="(optional)"
              @input=${e=>{let t=e.target.value;i({label:t||void 0})}}
            />`,`Text shown beside the value. Leave blank for none.`)}
          ${n.label?_`
            ${this._row(`Value Label position`,_`<select class="ec-select"
                .value=${n.label_position??d(`label_position`)??`above`}
                @change=${e=>i({label_position:e.target.value})}
              >
                <option value="above"  .selected=${(n.label_position??d(`label_position`)??`above`)===`above`}>Above value</option>
                <option value="below"  .selected=${n.label_position===`below`}>Below value</option>
                <option value="left"   .selected=${n.label_position===`left`}>Left of value</option>
                <option value="right"  .selected=${n.label_position===`right`}>Right of value</option>
              </select>`,`Where the label sits relative to the value.`)}
            ${r?this._numRow(`Label column`,{value:n.label_column,onChange:e=>i({label_column:e}),min:1,max:4,placeholder:`(same cell)`,hint:`Puts the label in its own column of the popover grid.`}):E}
          `:E}
          ${this._row(`Icon`,_`<select class="ec-select"
              .value=${n.icon_position??`none`}
              @change=${e=>{let t=e.target.value;i({icon_position:t===`none`?void 0:t})}}
            >
              <option value="none"  .selected=${(n.icon_position??`none`)===`none`}>No icon</option>
              <option value="left"  .selected=${n.icon_position===`left`}>Left of value</option>
              <option value="right" .selected=${n.icon_position===`right`}>Right of value</option>
              <option value="above" .selected=${n.icon_position===`above`}>Above value</option>
              <option value="below" .selected=${n.icon_position===`below`}>Below value</option>
            </select>`,`Shows the entity's own icon beside the value.`)}
          ${n.icon_position&&n.icon_position!==`none`?this._row(`Icon (override)`,this._iconPicker(n.icon,e=>i({icon:e}),`(entity icon)`),`A picked icon shown instead of the entity's own.`):E}
      </div>
    `}_fieldSecLabelContent(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
          ${this._row(`Text`,_`<input class="ec-input" type="text" .value=${n.text??``}
                @change=${e=>i({text:e.target.value})}
              />`)}
          ${this._row(`Icon`,this._iconPicker(n.icon,e=>i({icon:e})),`Optional icon shown with the text.`)}
          ${n.icon?this._row(`Icon position`,_`<select class="ec-select"
              .value=${n.icon_position??d(`icon_position`)??`left`}
              @change=${e=>i({icon_position:e.target.value})}
            >
              <option value="left"  .selected=${(n.icon_position??d(`icon_position`)??`left`)===`left`}>Left of text</option>
              <option value="right" .selected=${n.icon_position===`right`}>Right of text</option>
              <option value="above" .selected=${n.icon_position===`above`}>Above text</option>
              <option value="below" .selected=${n.icon_position===`below`}>Below text</option>
            </select>`,`Where the icon sits relative to the text.`):E}
      </div>
    `}_iconStatePreview(e){if(!e.entity||e.entity.startsWith(`virtual:`))return E;let t=this.hass?.states[e.entity];if(!t)return E;let n=e.attribute?t.attributes?.[e.attribute]:t.state,r=n==null?void 0:String(n),i=h(e,r);return i?_`<p class="ec-hint">
      State <code>${r}</code> resolves to <code>${i}</code>
      <ha-icon icon=${i} style="--mdc-icon-size:18px;vertical-align:middle;"></ha-icon>
      — a blank here means the <b>${b(e)}</b> set has no icon by that name.
    </p>`:E}_fieldSecIcon(e,t,n,r=!1){let i=this._updFor(e,t,r),a=n.icon_rules??[],o=e=>i({icon_rules:e.length?e:void 0});return _`
      <div class="ec-section">
          ${this._row(`Icon`,this._iconPicker(n.icon,e=>i({icon:e}),n.entity?`(entity icon)`:``),n.entity?`Shown when no rule below matches. Leave blank to use the entity's own icon.`:`An mdi icon name, e.g. mdi:lightbulb.`)}

          <div class="ec-subsection-title">Icon by state</div>
          ${this._entitySelector({entity:n.entity,onEntity:e=>i({entity:e}),includeVirtuals:!1,attribute:n.attribute,onAttribute:e=>i({attribute:e})})}
          <p class="ec-hint">Leave <b>Entity</b> blank for a fixed icon. Set one and the field shows the icon whose rule matches that entity's state — falling back to the <b>Icon</b> above, or to the entity's own icon.</p>
          ${n.entity?_`
            ${this._row(`Use state value`,_`<input type="checkbox"
                .checked=${n.icon_use_state??!1}
                @change=${e=>i({icon_use_state:e.target.checked||void 0})}
              />`,`Ticked, the entity's own state names the icon — a weather entity reading partlycloudy shows the partlycloudy glyph. The state is lowercased and underscores become dashes. A rule below still overrides it for the states it names.`)}
            ${n.icon_use_state?_`
              ${this._row(`Alt icon prefix`,_`<input class="ec-input" type="text" placeholder="mdi"
                  .value=${n.icon_prefix??``}
                  @change=${e=>{let t=e.target,n=t.value.replace(/:/g,``).trim();t.value=n,i({icon_prefix:n===``?void 0:n})}}
                />`,`The icon set the state name is looked up in. Blank means mdi. Integrations such as Custom Icons add Iconify collections — use their prefix here, without the colon.`)}
              ${this._iconStatePreview(n)}
            `:E}
          `:E}
          ${n.entity?_`
            <div class="ec-subsection-title">Rules</div>
            ${a.length===0?this._emptyAdd(`No rules yet — add one`,()=>o([...a,{}])):a.map((e,t)=>_`
                <div style="display:flex;gap:4px;align-items:center;margin-bottom:4px;">
                  <input class="ec-input" type="text" style="flex:1;min-width:0;" placeholder="state value"
                    .value=${e.value??``}
                    @change=${e=>o(a.map((n,r)=>r===t?{...n,value:e.target.value}:n))}
                  />
                  <div style="flex:1.4;min-width:0;">
                    ${this._iconPicker(e.icon,e=>o(a.map((n,r)=>r===t?{...n,icon:e}:n)))}
                  </div>
                  <button class="ec-btn-remove" title="Remove rule"
                    @click=${()=>o(a.filter((e,n)=>n!==t))}>✕</button>
                </div>
              `)}
            <div style="display:flex;gap:6px;margin-top:6px;">
              <button class="ec-btn-add" @click=${()=>o([...a,{}])}>+ Rule</button>
            </div>
            <p class="ec-hint">Each rule stands alone — one state value, one icon. A value matches the state as text, as a number (<code>21</code> matches <code>21.0</code>) or as a boolean (<code>true</code> matches <code>on</code>). A matching rule with no icon picked shows <b>no icon</b> for that state, instead of falling back.</p>
          `:E}
      </div>
    `}_fieldSecSvgSource(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">

          ${!n.svg||this._isThermometerSvg(n)||this._isBatterySvg(n)||this._isInverterSvg(n)?this._entitySelector({entity:n.entity,onEntity:e=>i({entity:e}),attribute:n.attribute,onAttribute:e=>i({attribute:e})}):E}
          ${this._isBatterySvg(n)?this._entitySelector({label:`Charging entity`,entity:n.charging_entity,onEntity:e=>i({charging_entity:e}),attribute:n.charging_attribute,onAttribute:e=>i({charging_attribute:e})}):E}
          ${n.svg&&!this._isThermometerSvg(n)&&!this._isBatterySvg(n)&&!this._isInverterSvg(n)?_`
            <div class="ec-subsection-title" style="margin-top:6px">Tank fill source</div>
            ${this._entitySelector({label:`% entity`,entity:n.tank_pct_entity,onEntity:e=>i({tank_pct_entity:e}),attribute:n.tank_pct_attribute,onAttribute:e=>i({tank_pct_attribute:e})})}
            ${this._entitySelector({label:`Flow In/Out Entity`,entity:n.tank_volume_entity,onEntity:e=>i({tank_volume_entity:e}),attribute:n.tank_volume_attribute,onAttribute:e=>i({tank_volume_attribute:e})})}
            ${this._entitySelector({label:`Capacity entity`,entity:n.tank_capacity_entity,onEntity:e=>i({tank_capacity_entity:e}),attribute:n.tank_capacity_attribute,onAttribute:e=>i({tank_capacity_attribute:e})})}
          `:E}
      </div>
    `}_fieldSecSvgRange(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
            ${this._numRow(`Min value`,{value:n.min,onChange:e=>i({min:e}),placeholder:`0`,hint:`Entity value that draws the graphic empty.`})}
            ${this._numRow(`Max value`,{value:n.max,onChange:e=>i({max:e}),placeholder:`100`,hint:`Entity value that draws the graphic full.`})}
      </div>
    `}_fieldSecSvgColors(e,t,n,r=!1){let i=this._updFor(e,t,r),a=r?`ext${e}-f${t}`:`c${e}-f${t}`;return _`
      <div class="ec-section">
          ${n.svg&&!this._isInverterSvg(n)?this._row(`Fill direction`,_`<select class="ec-select"
              .value=${n.fill_direction??d(`fill_direction`)??`up`}
              @change=${e=>i({fill_direction:e.target.value})}
            >
              <option value="up"    .selected=${(n.fill_direction??d(`fill_direction`)??`up`)===`up`}>Up (liquid rising)</option>
              <option value="down"  .selected=${n.fill_direction===`down`}>Down</option>
              <option value="left"  .selected=${n.fill_direction===`left`}>Left</option>
              <option value="right" .selected=${n.fill_direction===`right`}>Right</option>
            </select>`,`Which way the graphic fills as the value rises. It also sets a gradient’s direction unless Gradient angle overrides it.`):E}
          ${this._isInverterSvg(n)?this._row(`Line color`,this._colorPicker(`${a}-fc`,n.fill_color,e=>i({fill_color:e})),`Colour of the graphic's outline.`):this._gradientRows({id:`${a}-fc`,label:`Fill color`,toLabel:`Gradient to`,color:n.fill_color,color2:n.fill_color2,angle:n.fill_angle,anglePlaceholder:`fill direction`,colorHint:`The colour the graphic fills with.`,angleHint:sn,setColor:e=>i({fill_color:e}),setColor2:e=>i({fill_color2:e}),setAngle:e=>i({fill_angle:e}),clearGradient:()=>i({fill_color2:void 0,fill_angle:void 0})})}
          ${n.svg&&!this._isThermometerSvg(n)&&!this._isBatterySvg(n)&&!this._isInverterSvg(n)?this._row(`Tank color`,this._colorPicker(`${a}-tkc`,n.tank_color,e=>i({tank_color:e}),{clearTitle:`Remove (use SVG default)`,onClear:()=>i({tank_color:void 0})}),`Colour of the tank body behind the fill.`):E}
      </div>
    `}_fieldSecSvgSize(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
          ${this._numRow(`Height (px)`,{value:n.height,onChange:e=>i({height:e}),min:20,placeholder:`120`})}
          ${this._numRow(`Width (px)`,{value:n.width,onChange:e=>i({width:e}),min:10,placeholder:`auto`})}
      </div>
    `}_fieldSecSvgThresholds(e,t,n,r=!1){let i=this._updFor(e,t,r),a=r?`ext${e}-f${t}`:`c${e}-f${t}`;return _`
      <div class="ec-section">
            <p style="font-size:12px;color:#4a8aaa;margin:0 0 6px;">
              Each threshold sets the fill color when the entity value ≥ its level.
            </p>
            ${(n.thresholds??[]).map((e,t)=>_`
              <div class="ec-row">
                ${this._numWrap(_`<input class="ec-input ec-input-num" type="number" style="width:70px"
                  .value=${String(e.value)}
                  @change=${r=>{let a=[...n.thresholds??[]];a[t]={...e,value:Number(r.target.value)},i({thresholds:a})}}
                />`)}
                <div style="flex:1">
                  ${this._colorPicker(`${a}-t${t}`,e.color,r=>{let a=[...n.thresholds??[]];a[t]={...e,color:r??e.color},i({thresholds:a})},{clearable:!1})}
                  <button class="ec-btn-remove"
                    @click=${()=>{let e=(n.thresholds??[]).filter((e,n)=>n!==t);i({thresholds:e.length?e:void 0})}}
                    title="Remove">✕</button>
                </div>
              </div>
            `)}
            <button class="ec-btn-add" style="margin-top:4px;"
              @click=${()=>{let e=[...n.thresholds??[],{value:0,color:`#f44336`}];i({thresholds:e})}}>+ Threshold</button>
      </div>
    `}_fieldSecGraphStates(e,t,n,r=!1){let i=this._updFor(e,t,r),a=r?`ext${e}-f${t}`:`c${e}-f${t}`,o=n.graph_state_colors??[],s=e=>i({graph_state_colors:e.length?e:void 0});return _`
      <div class="ec-section">
            <p style="font-size:12px;color:#4a8aaa;margin:0 0 6px;">
              Pin a colour to a state by name — <code>on</code>, <code>off</code>,
              <code>heat</code>, <code>home</code>. Capitalisation does not matter. Any
              state you do not list still gets its own colour automatically.
            </p>
            ${o.map((e,t)=>_`
              <div class="ec-row">
                <input class="ec-input" type="text" style="width:100px" .value=${e.state}
                  placeholder="state"
                  @change=${n=>{let r=[...o];r[t]={...e,state:n.target.value},s(r)}}
                />
                <div style="flex:1">
                  ${this._colorPicker(`${a}-sc${t}`,e.color,n=>{let r=[...o];r[t]={...e,color:n??e.color},s(r)},{clearable:!1})}
                  <button class="ec-btn-remove"
                    @click=${()=>s(o.filter((e,n)=>n!==t))}
                    title="Remove">✕</button>
                </div>
              </div>
            `)}
            <button class="ec-btn-add" style="margin-top:4px;"
              @click=${()=>s([...o,{state:``,color:`#7ecb20`}])}>+ State</button>
      </div>
    `}_fieldSecGraphBands(e,t,n,r=!1){let i=this._updFor(e,t,r),a=r?`ext${e}-f${t}`:`c${e}-f${t}`,o=n.graph_thresholds??n.thresholds??[],s=(n.graph_type??d(`graph_type`)??`bar`)===`gauge-needle-open`,c=e=>i({graph_thresholds:e.length?e:void 0,thresholds:void 0});return _`
      <div class="ec-section">
            <p style="font-size:12px;color:#4a8aaa;margin:0 0 6px;">
              ${s?_`Each band colours the small tick marks from its level upwards, so the dial
                    shows how far into which band the needle sits. Without any, the marks take the
                    tick gradient from Gauge Style.`:_`Each band colours the arc from its level upwards, so the gauge shows how far
                    into which band the current value sits. Without any, the arc is one colour.`}
            </p>
            ${s?_`
              ${this._row(`Major tick colour`,this._colorPicker(`${a}-bgma`,n.graph_gauge_major_tick_color,e=>i({graph_gauge_major_tick_color:e||void 0}),{clearTitle:`Match the small marks`}),`Colour of the large marks. Unset, each one takes the band it falls in, exactly like the small marks around it.`)}
              <div class="ec-subsection-title">Bands</div>`:E}
            ${o.map((e,t)=>_`
              <div class="ec-row">
                ${this._numWrap(_`<input class="ec-input ec-input-num" type="number" style="width:70px"
                  .value=${String(e.value)}
                  @change=${n=>{let r=[...o];r[t]={...e,value:Number(n.target.value)},c(r)}}
                />`)}
                <div style="flex:1">
                  ${this._colorPicker(`${a}-gb${t}`,e.color,n=>{let r=[...o];r[t]={...e,color:n??e.color},c(r)},{clearable:!1})}
                  <button class="ec-btn-remove"
                    @click=${()=>c(o.filter((e,n)=>n!==t))}
                    title="Remove">✕</button>
                </div>
              </div>
            `)}
            <button class="ec-btn-add" style="margin-top:4px;"
              @click=${()=>c([...o,{value:0,color:`#f44336`}])}>+ Band</button>
      </div>
    `}_fieldSecSvgThermo(e,t,n,r=!1){let i=this._updFor(e,t,r),a=r?`ext${e}-f${t}`:`c${e}-f${t}`;return _`
      <div class="ec-section">
            ${this._row(`Tick color`,this._colorPicker(`${a}-ttc`,n.thermo_tick_color,e=>i({thermo_tick_color:e||void 0}),{clearTitle:`Reset to default`}),J.tick_color)}
            ${this._row(`Tick position`,_`<select class="ec-select"
                .value=${n.thermo_text_position??d(`thermo_text_position`)??`right`}
                @change=${e=>i({thermo_text_position:e.target.value})}
              >
                ${[`right`,`left`,`both`].map(e=>_`<option value=${e} .selected=${(n.thermo_text_position??d(`thermo_text_position`)??`right`)===e}>${this._isHorizontalThermometerSvg(n)?{right:`Bottom`,left:`Top`,both:`Both`}[e]:e.charAt(0).toUpperCase()+e.slice(1)}</option>`)}
              </select>`,J.tick_position)}
            ${this._row(`Minor tick text`,_`<input type="checkbox" class="ec-checkbox"
                .checked=${n.thermo_show_minor_tick_text??d(`thermo_show_minor_tick_text`)??!1}
                @change=${e=>i({thermo_show_minor_tick_text:e.target.checked})} />`,J.minor_tick_text)}
            ${this._numRow(`Tick font size`,{hint:J.tick_font_size,value:n.thermo_tick_font_size,onChange:e=>i({thermo_tick_font_size:e}),min:1,max:20,step:.5,placeholder:`4`})}
            ${this._numRow(`Major tick length`,{value:n.thermo_major_tick_length,onChange:e=>i({thermo_major_tick_length:e}),min:.5,max:20,step:.5,placeholder:`auto (from SVG)`})}
            ${this._numRow(`Major tick thickness`,{value:n.thermo_major_tick_width,onChange:e=>i({thermo_major_tick_width:e}),min:.1,max:5,step:.05,placeholder:`auto (from SVG)`})}
            ${this._numRow(`Minor tick length`,{value:n.thermo_minor_tick_length,onChange:e=>i({thermo_minor_tick_length:e}),min:.5,max:20,step:.5,placeholder:`auto (from SVG)`})}
            ${this._numRow(`Minor tick thickness`,{value:n.thermo_minor_tick_width,onChange:e=>i({thermo_minor_tick_width:e}),min:.1,max:5,step:.05,placeholder:`auto (from SVG)`})}
            ${this._row(`Grid line color`,this._colorPicker(`${a}-tgc`,n.thermo_grid_color,e=>i({thermo_grid_color:e||void 0}),{clearTitle:`Reset to default`}),J.grid_color)}
            ${this._numRow(`Above temperature transparency`,{value:n.thermo_fill_opacity_above,onChange:e=>i({thermo_fill_opacity_above:e}),min:0,max:1,step:.05,placeholder:`0.5`})}
            <p class="ec-hint">How visible the tube is above the current reading — 0 hides the empty part
              entirely, 1 draws it in full.</p>
            ${this._numRow(`Decimals`,{hint:J.decimals,value:n.thermo_decimals,onChange:e=>i({thermo_decimals:e}),min:0,max:4,step:1,placeholder:`1`})}
            ${this._row(`Temperature value color`,this._colorPicker(`${a}-tvc`,n.thermo_temp_color,e=>i({thermo_temp_color:e||void 0}),{clearTitle:`Reset to default`}),J.temp_color)}
            ${this._numRow(`Temperature value size`,{value:n.thermo_temp_font_size,onChange:e=>i({thermo_temp_font_size:e}),min:4,max:30,step:.5,placeholder:`10`})}
      </div>
    `}_fieldSecGraphSettings(e,t,n,r=!1){let i=this._updFor(e,t,r),a=n.graph_type??d(`graph_type`)??`bar`,{stroke:o,range:s,yTitle:c,bars:l,legend:u,gauge:f,timeline:p}=G(a),m=a===`gauge-needle-open`;return _`
      <div class="ec-section">

          ${this._row(`Type`,_`<select class="ec-select"
              .value=${n.graph_type??d(`graph_type`)??`bar`}
              @change=${e=>i(this._gaugeTypePatch(n,{graph_type:e.target.value}))}
            >
              ${Ut.map(e=>_`<option value=${e.value} .selected=${(n.graph_type??d(`graph_type`)??`bar`)===e.value}>${e.label}</option>`)}
            </select>`,`Which chart this field draws. Line and area charts read history; bar and gauge read statistics.`)}
          ${f?E:this._row(`Show axes`,_`<input type="checkbox" .checked=${n.graph_show_axes??d(`graph_show_axes`)??!0}
              @change=${e=>i({graph_show_axes:e.target.checked||void 0})}
            />`,`Draws the axis lines and their labels.`)}
          ${u?this._row(`Show legend`,_`<input type="checkbox" .checked=${n.graph_show_legend??d(`graph_show_legend`)??!1}
              @change=${e=>i({graph_show_legend:e.target.checked||void 0})}
            />`,`Names each series beside the chart.`):E}
          ${u&&(n.graph_show_legend??d(`graph_show_legend`)??!1)?this._row(`Legend position`,_`<select class="ec-select"
              .value=${n.graph_legend_position??d(`graph_legend_position`)??`bottom`}
              @change=${e=>i({graph_legend_position:e.target.value})}
            >
              ${Vt.map(e=>_`<option value=${e.value} .selected=${(n.graph_legend_position??d(`graph_legend_position`)??`bottom`)===e.value}>${e.label}</option>`)}
            </select>`,`Left and right stack the names in a column and take their width from the chart.`):E}
          ${l?this._row(`Bar value labels`,_`<input type="checkbox" .checked=${n.graph_bar_labels??d(`graph_bar_labels`)??!1}
              @change=${e=>i({graph_bar_labels:e.target.checked||void 0})}
            />`,`Prints each bar’s value at its end.`):E}
          ${s?this._numRow(`Min value`,{value:n.graph_min,onChange:e=>i({graph_min:e}),placeholder:`auto`,hint:`Unset scales the axis to the data, rounded to a whole gridline.`}):E}
          ${s?this._numRow(`Max value`,{value:n.graph_max,onChange:e=>i({graph_max:e}),placeholder:`auto`,hint:`Unset scales the axis to the data, rounded to a whole gridline.`}):E}
          ${o?this._row(`Start axis at zero`,_`<input type="checkbox" .checked=${n.graph_include_zero??d(`graph_include_zero`)??!1}
              @change=${e=>i({graph_include_zero:e.target.checked||void 0})}
            />`,`Off, the chart scales to its data — a sensor that only moves between 18 and 24 fills the chart instead of hugging the top of a 0–24 axis. Bars always start at zero.`):E}
          ${s?f?this._numRow(m?`Major tick marks`:`Tick marks`,{value:n.graph_tick_count,onChange:e=>i({graph_tick_count:e}),min:2,max:12,placeholder:`5`,hint:m?`How many large marks to aim for around the arc, each subdivided by five small ones. The spacing is snapped to a round number, so the count you land on may differ.`:`How many marks to aim for around the arc. The spacing is snapped to a round number, so the count you land on may differ. Only drawn when Tick marks is switched on above.`}):this._numRow(`Gridlines`,{value:n.graph_tick_count,onChange:e=>i({graph_tick_count:e}),min:2,max:12,placeholder:`auto`,hint:`Unset picks a count that suits the chart’s height and label size.`}):E}
          ${this._numRow(`Decimals`,{value:n.graph_precision,onChange:e=>i({graph_precision:e}),min:0,max:6,placeholder:`from entity`,hint:`Applies to axis labels, bar labels, gauge readouts and tooltips. Unset follows the entity’s own display precision.`})}
          ${this._row(`Unit`,_`<input class="ec-input" type="text" .value=${n.graph_unit??``}
              placeholder="(from entity)"
              @change=${e=>i({graph_unit:e.target.value||void 0})}
            />`,`Shown against the axis. Unset takes the entity’s own unit.`)}
          ${c?this._row(`Y-axis title`,_`<input class="ec-input" type="text" .value=${n.graph_y_title??``}
              placeholder=${n.graph_unit??`(the unit)`}
              @change=${e=>i({graph_y_title:e.target.value||void 0})}
            />`,`Rotated label down the left of the plot. Unset, the axis is labelled with the unit — which is where a unit belongs, rather than floating above the topmost gridline. Set a title and the unit goes back to its own strip above the plot, since the two are then saying different things.`):E}
          ${f?E:this._row(`X-axis label`,_`<input class="ec-input" type="text"
              .value=${n.graph_x_title??``}
              placeholder=${oe(n)||`(none)`}
              @change=${e=>i({graph_x_title:e.target.value||void 0})}
            />`,`Centred under the x-axis values. Unset it names the window from Graph Data — a single space hides it and gives the height back to the plot.`)}
          ${this._numRow(`Width (px)`,{value:n.width,onChange:e=>i({width:e}),min:60,placeholder:`auto`})}
          ${this._numRow(`Height (px)`,{value:n.height,onChange:e=>i({height:e}),min:40,placeholder:`auto`})}
          ${o?this._numRow(`Stroke width`,{value:n.graph_stroke_width,onChange:e=>i({graph_stroke_width:e}),min:.5,max:10,step:.5,placeholder:`1.5`}):E}
          ${o?this._row(`Line shape`,_`<select class="ec-select"
              .value=${n.graph_curve??d(`graph_curve`)??`linear`}
              @change=${e=>i({graph_curve:e.target.value})}
            >
              ${Ht.map(e=>_`<option value=${e.value} .selected=${(n.graph_curve??d(`graph_curve`)??`linear`)===e.value}>${e.label}</option>`)}
            </select>`,`Straight joins the readings as they came. Smoothed rounds the corners without inventing peaks between them. Stepped holds each value until the next reading, which is what a meter or a setpoint actually does.`):E}
          ${o?this._row(`Point markers`,_`<input type="checkbox" .checked=${n.graph_points??d(`graph_points`)??!1}
              @change=${e=>i({graph_points:e.target.checked||void 0})}
            />`,`A dot at every reading. Dropped automatically when the readings are too close together to tell apart.`):E}
          ${o?this._row(`Label latest value`,_`<input type="checkbox" .checked=${n.graph_last_point??d(`graph_last_point`)??!1}
              @change=${e=>i({graph_last_point:e.target.checked||void 0})}
            />`,`Marks the most recent reading of each series and prints its value beside it.`):E}
          ${this._numRow(`Refresh (min)`,{value:n.graph_refresh_minutes,onChange:e=>i({graph_refresh_minutes:e}),min:1,max:1440,placeholder:`from dashboard`,hint:`How often this graph re-queries Home Assistant. Unset follows the dashboard’s Graph refresh. A week-long chart has no reason to poll as often as a live gauge.`})}
          ${p?this._row(`Entity name`,_`<select class="ec-select"
              .value=${n.graph_timeline_label??d(`graph_timeline_label`)??`above`}
              @change=${e=>i({graph_timeline_label:e.target.value})}
            >
              ${Bt.map(e=>_`<option value=${e.value} .selected=${(n.graph_timeline_label??d(`graph_timeline_label`)??`above`)===e.value}>${e.label}</option>`)}
            </select>`,`Where the plotted entity is named, above the state legend. The legend lists the states present, so without this nothing on the chart says which entity it is. Left of the bar only has the width the bar gives up, so it suits short names.`):E}
          ${p?this._row(`Show state names`,_`<input type="checkbox" .checked=${n.graph_show_state_names??d(`graph_show_state_names`)??!1}
              @change=${e=>i({graph_show_state_names:e.target.checked||void 0})}
            />`,`Prints the state inside each block wide enough to hold it.`):E}
          ${p?this._row(`Unavailable colour`,this._colorPicker(`${r?`ext${e}-f${t}`:`c${e}-f${t}`}-unav`,n.graph_unavailable_color,e=>i({graph_unavailable_color:e}),{clearTitle:`Reset to default`}),`Used for unavailable and unknown, so a gap in the record does not read as a real state.`):E}
          ${f&&!m?this._row(`Tick marks`,_`<input type="checkbox" .checked=${n.graph_gauge_ticks??d(`graph_gauge_ticks`)??!1}
              @change=${e=>i({graph_gauge_ticks:e.target.checked||void 0})}
            />`,`Marks around the arc at the same values a chart axis would label.`):E}
          ${f?this._numRow(`Track height (px)`,{value:n.graph_gauge_track_height,onChange:e=>i({graph_gauge_track_height:e}),min:.5,max:60,step:.5,placeholder:String(d(a===`gauge-needle`?`graph_gauge_needle_track_height`:a===`gauge-needle-open`?`graph_gauge_open_track_height`:`graph_gauge_track_height`)??``),hint:m?`How thick the arc is drawn. On this gauge it also scales the tick marks with it, since there is no band to carry the weight.`:`How thick the gauge's arc is drawn.`}):E}
          ${m?this._numRow(`Major tick height`,{value:n.graph_gauge_major_tick_height,onChange:e=>i({graph_gauge_major_tick_height:e}),min:.02,max:.6,step:.01,placeholder:`from track height`,hint:`Length of the large marks as a fraction of the gauge’s radius, so they keep their proportions when it is resized. Unset, they follow Track height along with the small ones.`}):E}
          ${f?this._numRow(`Sweep (degrees)`,{value:n.graph_gauge_sweep,onChange:e=>i({graph_gauge_sweep:e}),min:30,max:350,step:5,placeholder:`270`,hint:`How far the arc travels, centred on twelve o’clock. 180 gives a half circle.`}):E}
          ${f?this._row(`Caption`,_`<input class="ec-input" type="text" .value=${n.graph_gauge_label??``}
              placeholder="(none)"
              @change=${e=>i({graph_gauge_label:e.target.value||void 0})}
            />`,`Printed under the gauge’s value.`):E}
          ${a===`area`||a===`stat-area`?this._numRow(`Fill opacity`,{value:n.graph_fill_opacity,onChange:e=>i({graph_fill_opacity:e}),min:0,max:1,step:.05,placeholder:`0.2`,hint:`How solid the area under a line is. 0 leaves the line alone.`}):E}
      </div>
    `}_fieldSecGraphChrome(e,t,n,r=!1){let i=this._updFor(e,t,r),a=r?`ext${e}-f${t}`:`c${e}-f${t}`,o=G(n.graph_type??d(`graph_type`)??`bar`).gauge,s=(n.graph_type??d(`graph_type`)??`bar`)===`gauge-needle-open`,c=(e,t,n,r,o)=>this._row(e,this._colorPicker(`${a}-${t}`,n,e=>i(r(e||void 0)),{clearTitle:`Reset to default`}),o);return _`
      <div class="ec-section">
        <p class="ec-hint">Empty means the shipped default. These stay fixed rather than following the
          theme — they sit over the card's background image, where the transparency is what keeps them legible.</p>
        ${s?E:o?c(`Tick marks`,`gac`,n.graph_axis_color,e=>({graph_axis_color:e}),`Colour of the marks around the gauge's arc.`):c(`Axis line`,`gac`,n.graph_axis_color,e=>({graph_axis_color:e}),`Colour of the X and Y axis lines.`)}
        ${o?E:c(`Grid lines`,`ggc`,n.graph_grid_color,e=>({graph_grid_color:e}),`Colour of the lines across the plot area.`)}
        ${o?E:c(`Zero line`,`gzc`,n.graph_zero_line_color,e=>({graph_zero_line_color:e}),`Colour of the line at zero, where the data crosses it.`)}
        ${o?E:c(`Empty-bar stub`,`gbc`,n.graph_baseline_color,e=>({graph_baseline_color:e}),`Colour of the small marker drawn where a bar's value is zero.`)}
        ${o?E:c(`Axis labels`,`glc`,n.graph_label_color,e=>({graph_label_color:e}),`Colour of the X and Y axis labels — the window caption under the chart and the rotated label down its left.`)}
        ${o?c(`End labels`,`gtc`,n.graph_tick_color,e=>({graph_tick_color:e}),`Colour of the min and max values printed at the ends of the arc.`):c(`Axis ticks`,`gtc`,n.graph_tick_color,e=>({graph_tick_color:e}),`Colour of the values along the axes: the numbers, the dates, the category names under each bar. Unset it follows Axis labels.`)}
        ${this._numRow(`Label size (px)`,{value:n.graph_label_size,onChange:e=>i({graph_label_size:e}),min:5,max:24,placeholder:`auto (per chart)`,hint:`Unset lets each chart keep its own natural label size.`})}
        ${c(`Unit label`,`guc`,n.graph_unit_label_color,e=>({graph_unit_label_color:e}),`Colour of the unit shown beside the axis.`)}
        ${o?E:c(`Legend label`,`gllc`,n.graph_legend_label_color,e=>({graph_legend_label_color:e}),`Colour of the series names under the chart.`)}
        ${o?E:c(`In-bar label`,`gblc`,n.graph_bar_label_color,e=>({graph_bar_label_color:e}),`Colour of the value printed inside a bar.`)}
        ${o?c(`Caption`,`gllc`,n.graph_legend_label_color,e=>({graph_legend_label_color:e}),`Colour of the caption printed under the gauge's value.`):E}
        ${c(`Gauge track`,`ggtc`,n.graph_gauge_track_color,e=>({graph_gauge_track_color:e}),`Colour of the unfilled part of a gauge's arc.`)}
        ${o?c(`Gauge arc`,`ggac`,n.graph_gauge_color,e=>({graph_gauge_color:e}),`Colour of the filled part of the arc, and of the needle. Unset takes the first palette colour.`):E}
        ${s?c(`Tick gradient start`,`ggts`,n.graph_gauge_tick_start_color,e=>({graph_gauge_tick_start_color:e}),`Colour of the tick marks at the low end of the arc.`):E}
        ${s?c(`Tick gradient end`,`ggte`,n.graph_gauge_tick_end_color,e=>({graph_gauge_tick_end_color:e}),`Colour of the tick marks at the high end. The marks between blend from the start colour to this one.`):E}
        ${s?c(`Minor tick`,`ggmi`,n.graph_gauge_minor_tick_color,e=>({graph_gauge_minor_tick_color:e}),`One flat colour for the small marks, instead of the gradient. Colour bands, where set, still win over it.`):E}
        ${s?c(`Major tick`,`ggma`,n.graph_gauge_major_tick_color,e=>({graph_gauge_major_tick_color:e}),`Colour of the large marks. Unset, each takes whatever the small marks around it resolved to.`):E}
        ${c(`Gauge value text`,`ggvc`,n.graph_gauge_value_color,e=>({graph_gauge_value_color:e}),`Colour of the number in the middle of a gauge.`)}
        ${o?this._numRow(`Value size (px)`,{value:n.graph_gauge_value_size,onChange:e=>i({graph_gauge_value_size:e}),min:6,max:96,step:1,placeholder:`scales with gauge`,hint:`Size of the number in the middle. Unset it scales with the gauge, so a wider gauge gets a bigger number; the unit beside it always follows at 60% of whichever size is in force.`}):E}
        ${o?E:_`<div class="ec-subsection-title">Series palette</div>
        <p class="ec-hint">Colour cycle for series without a colour of their own. Series order picks
          from this list; a series with its own colour always wins.</p>
        ${(n.graph_palette??d(`graph_palette`)??[]).map((e,t)=>_`
          <div class="ec-list-row" style="align-items:center;gap:6px;">
            <span style="font-size:11px;opacity:0.6;white-space:nowrap;width:18px;">${t+1}</span>
            <div style="flex:1;min-width:0;">
              ${this._colorPicker(`${a}-gp${t}`,e,e=>{let r=[...n.graph_palette??d(`graph_palette`)??[]];r[t]=e??``,i({graph_palette:r})},{clearable:!1})}
            </div>
            <button class="ec-btn-remove" title="Remove" @click=${()=>{let e=[...n.graph_palette??d(`graph_palette`)??[]];e.splice(t,1),i({graph_palette:e.length?e:void 0})}}>✕</button>
          </div>`)}
        <button class="ec-btn-add" @click=${()=>{let e=[...n.graph_palette??d(`graph_palette`)??[]];i({graph_palette:[...e,`#00d4ff`]})}}>+ Colour</button>`}
      </div>
    `}_statPeriodGroups(e,n=!1){return _`
      ${[`Calendar`,`Rolling window`].map(n=>_`
        <optgroup label=${n}>
          ${Lt.filter(e=>e.group===n).map(n=>_`
            <option value=${n.value} .selected=${e===n.value}>${t[n.value]}</option>`)}
        </optgroup>`)}
      ${n?_`
        <optgroup label="Custom range">
          <option value="custom" .selected=${e===`custom`}>${t.custom} (fixed start and end)</option>
        </optgroup>`:E}
    `}_fieldSecGraphData(e,n,r,i=!1){let a=this._updFor(e,n,i),s=G(r.graph_type??d(`graph_type`)??`bar`),c=g(r),l=r.graph_stat_period,u=l?zt[l]:void 0,f=s.history&&!s.timeline&&c.period!=null,p=c.period?o(c.period,c.periodN):[],m=d(`graph_stat_period`)??`last_day`,h=d(`graph_sample_period`)??`5minute`;return _`
      <div class="ec-section">
        <div class="ec-subsection-title">Window</div>
        ${this._row(`Stat period`,_`<select class="ec-select"
            .value=${l??``}
            @change=${e=>{let t=e.target.value;a({graph_stat_period:t||void 0,...t?{}:{graph_stat_period_n:void 0}})}}
          >
            <option value="" .selected=${!l}>${s.history?`Default — ${t[m]??m}`:`Live state (no window)`}</option>
            ${this._statPeriodGroups(l)}
          </select>`,s.history?`How far back the chart reaches. Every series on it shares this window.`:`The window each series is collapsed to a single value over. Live state plots the entity’s current value instead.`)}
        ${u?this._row(u,this._numWrap(_`<input type="number" class="ec-input ec-input-num" min="1" step="1"
            .value=${String(r.graph_stat_period_n??``)}
            placeholder="e.g. 3"
            @change=${e=>{let t=parseInt(e.target.value,10);a({graph_stat_period_n:isNaN(t)||t<1?void 0:t})}}
          />`)):E}
        ${f?_`
          <div class="ec-subsection-title">Resolution</div>
          ${this._row(`Sample period`,_`<select class="ec-select"
              .value=${r.graph_sample_period??``}
              @change=${e=>{let t=e.target.value;a({graph_sample_period:t||void 0})}}
            >
              <option value="" .selected=${r.graph_sample_period==null}>Default — ${Rt[h]}</option>
              <option value="auto" .selected=${r.graph_sample_period===`auto`}>${Rt.auto}</option>
              ${p.map(e=>_`
                <option value=${e} .selected=${r.graph_sample_period===e}>${Rt[e]}</option>`)}
            </select>`,`How often a data point is calculated inside the window — one point per sample, using the calculation below.`)}
          <p class="ec-hint">Only the resolutions this window can actually be drawn at are listed: a bucket bigger than
            the window is a single point, more than 4,000 of them is more than a chart can show, and Home Assistant keeps
            5-minute statistics for about 10 days only. Widen or narrow the window and the list changes with it.
            ${r.graph_sample_period&&r.graph_sample_period!==c.sample?_`<b>This window cannot serve the chosen resolution, so the chart is drawn at
                  ${Rt[c.sample]}.</b>`:E}</p>
        `:E}
        ${s.statType?_`
          <div class="ec-subsection-title">Calculation</div>
          ${(()=>{let e=s.history,t=c.statType,n=!e||t===`difference`;return _`
              ${this._row(`Stat type`,_`<select class="ec-select"
                  .value=${r.graph_stat_type??``}
                  @change=${e=>{let t=e.target.value;a({graph_stat_type:t||void 0})}}
                >
                  <option value="" .selected=${r.graph_stat_type==null}>Default — ${t}</option>
                  ${e?_`<option value="state" .selected=${r.graph_stat_type===`state`}>Raw value (no aggregation)</option>`:E}
                  ${e?_`<option value="change" .selected=${r.graph_stat_type===`change`}>Change (per sample)</option>`:E}
                  <option value="sum"  .selected=${r.graph_stat_type===`sum`}>Sum (total)</option>
                  ${n?_`<option value="difference" .selected=${r.graph_stat_type===`difference`}>
                    Difference (end − start)${e?` — not supported here`:``}
                  </option>`:E}
                  <option value="mean" .selected=${r.graph_stat_type===`mean`}>Mean (average)</option>
                  <option value="max"  .selected=${r.graph_stat_type===`max`}>Maximum</option>
                  <option value="min"  .selected=${r.graph_stat_type===`min`}>Minimum</option>
                </select>`,`Applied to every sample of every series, unless a series overrides it on its own screen.`)}
              ${e&&t===`state`?_`<p class="ec-hint">Raw value is recorded at 5-minute resolution only,
                so it ignores the sample period above, reaches back about 10 days, and exists only for a cumulative meter
                entity (state class total or total increasing). An ordinary measurement sensor — instantaneous power, for
                one — has no raw statistic at all and will draw nothing; use Mean, Maximum or Minimum for those.</p>`:E}
            `})()}`:E}
      </div>
    `}_fieldSecGaugeSource(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
          <div class="ec-subsection-title">Entity</div>
          ${this._entitySelector({entity:n.entity,onEntity:e=>{let t=n.graph_stat_type?void 0:this._defaultStatType(e);i({entity:e,...t?{graph_stat_type:t}:{}})},attribute:n.attribute,onAttribute:e=>i({attribute:e})})}
      </div>
      ${this._fieldSecGraphData(e,t,n,r)}
    `}_fieldSecGraphSeries(e,t,n,r=!1){let i=this._updFor(e,t,r),a=r?`egs`:`gs`;return _`
      <div class="ec-section">
          <div class="ec-subsection-title">Series — drag to reorder</div>
          ${(n.graph_series??[]).length===0?this._emptyAdd(`No series yet — add one`,()=>i({graph_series:[...n.graph_series??[],{}]})):(n.graph_series??[]).map((o,s)=>this._itemCard({dragKey:`${a}:${e}:${t}:${s}`,icon:`mdi:chart-line`,label:o.label||o.entity||`Series ${s+1}`,sub:o.label&&o.entity?o.entity:o.entity?`Series ${s+1}`:`No entity selected`,selected:s===(r?this._selExtSeries:this._selSeries),onClick:()=>{r?this._selExtSeries=s:this._selSeries=s,this._navPush(`${a}:${s}`,o.label||o.entity||`Series ${s+1}`)},actions:_`
                  <button class="ec-btn-dup" title="Duplicate series"
                    @click=${n=>{n.stopPropagation(),this._duplicateGraphSeries(e,t,s,r)}}>⧉</button>
                  <button class="ec-btn-remove" title="Remove series"
                    @click=${e=>{e.stopPropagation();let t=(n.graph_series??[]).filter((e,t)=>t!==s);i({graph_series:t.length?t:void 0})}}>✕</button>
                `}))}
          <button class="ec-btn-add" style="margin-top:6px;width:100%"
            @click=${()=>{let e=[...n.graph_series??[],{}];i({graph_series:e})}}>+ Series</button>
      </div>
    `}_fieldSecGraphSeriesItem(e,t,n,r,i=!1){let a=i?`ext${e}-f${t}`:`c${e}-f${t}`,o=(n.graph_series??[])[r];if(!o)return this._navDeadEnd();let s=a=>this._updSeries(e,t,r,n,a,i);return _`
      <div class="ec-section">
              <div class="ec-subsection-title">Entity</div>
              ${this._entitySelector({entity:o.entity,onEntity:e=>{let t=o.stat_type?void 0:this._defaultStatType(e);s({entity:e,...t?{stat_type:t}:{}})},attribute:o.attribute,onAttribute:e=>s({attribute:e})})}
              <div class="ec-subsection-title">Appearance</div>
              ${this._row(`Value Label (Optional)`,_`<input class="ec-input" type="text" .value=${o.label??``}
                  placeholder="(from entity)"
                  @change=${e=>s({label:e.target.value||void 0})}
                />`,`Name for this series in the legend. Unset uses the entity's name.`)}
              ${this._row(`Color`,this._colorPicker(`${a}-s${r}-col`,o.color,e=>s({color:e}),{clearTitle:`Reset to palette color`}),`Unset takes the next colour from the palette in Graph Style.`)}
              <div class="ec-subsection-title">Data override</div>
              ${(()=>{let e=G(n.graph_type??d(`graph_type`)??`bar`);if(!e.statType)return E;let t=e.history,r=g(n).statType,i=o.stat_type??r,a=!t||i===`difference`;return _`
                  ${this._row(`Stat type (override)`,_`<select class="ec-select"
                      .value=${o.stat_type??``}
                      @change=${e=>{let t=e.target.value;s({stat_type:t||void 0})}}
                    >
                      <option value="" .selected=${o.stat_type==null}>From Graph Data — ${r}</option>
                      ${t?_`<option value="state" .selected=${o.stat_type===`state`}>Raw value (no aggregation)</option>`:E}
                      ${t?_`<option value="change" .selected=${o.stat_type===`change`}>Change (per sample)</option>`:E}
                      <option value="sum"  .selected=${o.stat_type===`sum`}>Sum (total)</option>
                      ${a?_`<option value="difference" .selected=${o.stat_type===`difference`}>
                        Difference (end − start)${t?` — not supported here`:``}
                      </option>`:E}
                      <option value="mean" .selected=${o.stat_type===`mean`}>Mean (average)</option>
                      <option value="max"  .selected=${o.stat_type===`max`}>Maximum</option>
                      <option value="min"  .selected=${o.stat_type===`min`}>Minimum</option>
                    </select>`,`An override of the Stat type set in Graph Data, for this series alone — leave it on “From Graph Data” and the series follows the chart. The window and the sample period are the chart’s and cannot be overridden here.`)}
                  ${t?_`<p class="ec-hint">Applied per sample.${i===`difference`?` "Difference" has no meaning for history buckets — pick another type.`:i===`state`?` Shows the last reading every 5 minutes, unaveraged — only available for roughly the last 10 days (Home Assistant’s short-term statistics retention), and only for a cumulative meter entity (state_class total/total_increasing); an ordinary measurement sensor (e.g. instantaneous power) never has this and will show no data — use Mean/Max/Min for those.`:i===`change`?` Shows how much the entity advanced during each bucket — also only recorded for a cumulative meter entity (state_class total/total_increasing); an ordinary measurement sensor never has this either.`:``}</p>`:E}
                `})()}
      </div>
    `}_fieldSecStats(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
          <div class="ec-subsection-title">HA Statistics integration</div>
          <p class="ec-hint">For advanced statistics (median, std dev, percentile, etc.) configure a Statistics integration sensor in HA and point the Entity field at it.</p>
          ${this._row(`Period`,_`<select class="ec-select"
              .value=${n.stat_period??``}
              @change=${e=>{let t=e.target.value,r=[`last_n_minutes`,`last_n_hours`,`last_n_days`,`last_n_months`].includes(t);i({stat_period:t||void 0,stat_period_n:r?n.stat_period_n??void 0:void 0,stat_period_start:t===`custom`?n.stat_period_start??void 0:void 0,stat_period_end:t===`custom`?n.stat_period_end??void 0:void 0})}}
            >
              <option value="">Live state (no stats)</option>
              ${this._statPeriodGroups(n.stat_period,!0)}
            </select>`)}
          ${[`last_n_minutes`,`last_n_hours`,`last_n_days`,`last_n_months`].includes(n.stat_period)?this._row(n.stat_period===`last_n_minutes`?`Number of minutes`:n.stat_period===`last_n_hours`?`Number of hours`:n.stat_period===`last_n_days`?`Number of days`:`Number of months`,this._numWrap(_`<input type="number" class="ec-input ec-input-num" min="1" step="1"
              .value=${String(n.stat_period_n??``)}
              placeholder="e.g. 3"
              @change=${e=>{let t=parseInt(e.target.value,10);i({stat_period_n:isNaN(t)||t<1?void 0:t})}}
            />`)):E}
          ${n.stat_period===`custom`?_`
            ${this._row(`Start`,_`<input type="datetime-local" class="ec-input"
              .value=${n.stat_period_start??``}
              @change=${e=>i({stat_period_start:e.target.value||void 0})}
            />`)}
            ${this._row(`End`,_`<input type="datetime-local" class="ec-input"
              .value=${n.stat_period_end??``}
              @change=${e=>i({stat_period_end:e.target.value||void 0})}
            />`)}
          `:E}
          ${n.stat_period?this._row(`Stat type`,_`<select class="ec-select"
              .value=${n.stat_type??d(`stat_type`)??`sum`}
              @change=${e=>i({stat_type:e.target.value})}
            >
              <option value="sum"        .selected=${(n.stat_type??d(`stat_type`)??`sum`)===`sum`}>Sum (total)</option>
              <option value="difference" .selected=${n.stat_type===`difference`}>Difference (end − start)</option>
              <option value="mean"       .selected=${n.stat_type===`mean`}>Mean (average)</option>
              <option value="max"        .selected=${n.stat_type===`max`}>Maximum</option>
              <option value="min"        .selected=${n.stat_type===`min`}>Minimum</option>
              <option value="count"      .selected=${n.stat_type===`count`}>Count (recorder records)</option>
              <option value="range"      .selected=${n.stat_type===`range`}>Range (max − min)</option>
            </select>`):E}
          ${n.stat_type===`count`?_`<p class="ec-hint">Counts the statistics records Home Assistant
            holds for the window, and the recorder's resolution changes with the window's length — the same
            sensor gives 12 records for the last hour (five-minute records) and 1 for today (a daily one).
            It answers "how much statistics data is there", not "how many times did this happen".</p>`:E}

          ${this._row(`Adv statistics mode (opt)`,_`<select class="ec-select"
              .value=${n.stat_characteristic??``}
              @change=${e=>{let t=e.target.value;i({stat_characteristic:t||void 0})}}
            >
              <option value="">— none —</option>
              ${[`Averages`,`Extremes`,`Spread`,`Change`,`Sums`,`Counts`,`Timestamps`].map(e=>_`
                <optgroup label="${e}">
                  ${At.filter(t=>t.group===e).map(e=>_`
                    <option value=${e.value} .selected=${n.stat_characteristic===e.value}>
                      ${e.label}${e.binary?` ✦`:``}
                    </option>`)}
                </optgroup>`)}
            </select>`)}
          <p class="ec-hint" style="margin-top:2px">✦ also valid for binary sensors</p>
          ${n.stat_characteristic===`percentile`?this._numRow(`Percentile (1–99)`,{value:n.stat_percentile,onChange:e=>i({stat_percentile:e}),min:1,max:99,placeholder:`50`}):E}
          ${this._numRow(`Max age (hours)`,{value:n.stat_max_age_hours,onChange:e=>i({stat_max_age_hours:e}),min:1,placeholder:`(none)`})}
          ${this._numRow(`Sampling size`,{value:n.stat_sampling_size,onChange:e=>i({stat_sampling_size:e}),min:1,placeholder:`(none)`})}
          ${n.stat_characteristic&&n.entity?_`
            <div class="ec-stat-yaml">
              <div class="ec-stat-yaml-header">
                <span>HA configuration.yaml</span>
                <button class="ec-btn-copy" title="Copy YAML"
                  @click=${()=>{let e=kt(n.entity,n.stat_characteristic,n.stat_max_age_hours,n.stat_sampling_size,n.stat_percentile);navigator.clipboard.writeText(e)}}>⎘ Copy</button>
              </div>
              <pre class="ec-stat-yaml-code">${kt(n.entity,n.stat_characteristic,n.stat_max_age_hours,n.stat_sampling_size,n.stat_percentile)}</pre>
            </div>
          `:E}
      </div>
    `}_fieldSecDisplay(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
          <div class="ec-subsection-title">Display</div>
          ${this._row(`Unit`,_`<input class="ec-input" type="text" .value=${n.unit??``}
              placeholder=${this._displayUnit(n.entity,void 0)||`(from entity)`}
              @change=${e=>{let t=e.target.value;i({unit:t===``?void 0:t})}}
            />`,`Shown after the value. Unset uses the entity's own unit.`)}
          ${this._numRow(`Decimals`,{value:n.decimals,onChange:e=>i({decimals:e}),min:0,max:6,placeholder:this._entityDecimalsHint(n.entity)?.toString()??`auto`,hint:`Decimal places shown. Unset follows the entity's own precision.`})}
          ${this._numRow(`Hide below`,{value:n.hide_below,onChange:e=>i({hide_below:e}),min:0,placeholder:`(always show)`,hint:`Hides the field while the value is under this, compared unsigned (applies to negative values too).`})}
          ${this._displayUnit(n.entity,n.unit)?_`<p class="ec-hint">Enter in ${this._displayUnit(n.entity,n.unit)}</p>`:E}
          ${n.entity?.startsWith(`virtual:`)&&!n.time_until_layout?.length?this._row(`Show trigger label`,_`<input type="checkbox"
              .checked=${n.show_time_until_label??!1}
              @change=${e=>i({show_time_until_label:e.target.checked||void 0})}
            />`,`Shows the matching trigger label from the virtual entity instead of the number.`):E}
      </div>
    `}_fieldSecVisibility(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
          ${this._numRow(`Hide below`,{value:n.hide_below,onChange:e=>i({hide_below:e}),min:0,placeholder:`(always show)`,hint:`Hides the icon while the entity's value is under this, compared unsigned (applies to negative values too).`})}
          ${``}
          ${n.entity?this._displayUnit(n.entity,void 0)?_`<p class="ec-hint">Enter in ${this._displayUnit(n.entity,void 0)}</p>`:E:_`<p class="ec-hint">Set an <b>Entity</b> in the <b>Icon</b> section first — there is no value to compare against until you do.</p>`}
      </div>
    `}_fieldSecStyle(e,t,n,r=!1){let i=this._updFor(e,t,r),a=r?`ext${e}-f${t}`:`c${e}-f${t}`;return _`
      <div class="ec-section">
          ${v(n.type)?E:this._row(`Align`,_`<select class="ec-select"
              .value=${n.align??d(`align`)??`left`}
              @change=${e=>i({align:e.target.value})}
            >
              ${H.map(e=>_`<option value=${e} .selected=${(n.align??d(`align`)??`left`)===e}>${Nt[e]}</option>`)}
            </select>`,`Horizontal alignment of this field's own content — its text, or an icon field's glyph. Where the field sits in its column follows the card's Align.`)}
          ${this._row(`Use global text style`,_`<input type="checkbox" .checked=${n.style===void 0}
              @change=${e=>{e.target.checked?i({style:void 0}):i({style:{}})}}
            />`,`Ticked, this field follows the card's text styles. Unticking gives it its own, starting empty.`)}
          ${n.style===void 0?E:_`
            <div class="ec-subsection-title">Style overrides</div>
            ${this._textRows(`${a}-st`,n.style,e=>i({style:{...n.style,...e}}),Xt)}
          `}
          ${this._cssRow(n.extra_css,e=>i({extra_css:e}))}
      </div>
    `}_fieldSecActions(e,t,n,r=!1){let i=this._updFor(e,t,r);return _`
      <div class="ec-section">
          <div class="ec-subsection-title">Actions</div>
          ${this._actionRows({tap_action:n.tap_action,hold_action:n.hold_action,double_tap_action:n.double_tap_action},e=>i(e))}
      </div>
    `}_renderDefaultsRibbonPanel(){let e=this._navPath;if(e.length===0)return this._defaultsSectionMenu();if(e[0].key===`sec:elements`)return e.length===1?this._elemLibMenu():this._elemLibSection(e[1].key);if(e[0].key===`sec:control`){if(e.length===1)return this._controlDefaultsMenu();let t=e[1].key;return t===`cd:selector`||t===`cd:button`?e.length===2?this._selectorDefaultsMenu(t):this._selectorDefaultsSection(t,e[2].key):this._controlDefaultsSection(t)}return this._defaultsSection(e[0].key)}_defaultsScope(){return{root:this._config?.defaults,apply:e=>this._updateDefaults(e)}}_defaultsSectionMenu(){return this._navMenu(I._DEFAULTS_SECTIONS,this._defaultsScope())}_defaultsSection(e){let t=this._config?.defaults??{},n=this._clearOverridesBtn(I._findDef(I._DEFAULTS_SECTIONS,e),this._defaultsScope());return _`${n}${this._defaultsSectionBody(t,e)}`}_defaultsSectionBody(e,t){return t===`sec:card`?this._defaultsSecCard(e):t===`sec:popover`?_`
        ${this._clearOverridesBtn(I._POPOVER_GLOBAL_DEFAULTS_DEF,this._extDefaultsScope())}
        ${this._popoverGlobalDefaults()}
      `:t===`sec:embedded`?this._defaultsSecEmbedded(e):t===`sec:value`?_`<div class="ec-section">${this._textRows(`d-value`,e.value??{},t=>this._updateDefaults({value:{...e.value,...t}}))}</div>`:t===`sec:label`?_`<div class="ec-section">${this._textRows(`d-label`,e.label??{},t=>this._updateDefaults({label:{...e.label,...t}}))}</div>`:t===`sec:customcolors`?this._defaultsSecCustomColors():t===`sec:customvars`?this._defaultsSecCustomVars():t===`sec:layout`?this._defaultsSecLayout():t===`sec:reset`?this._defaultsSecReset():_``}_defaultsSecEmbedded(e){return _`
      <div class="ec-section">
        <div class="ec-subsection-title">Frame</div>
        <p class="ec-hint">Drawn on the element that <i>holds</i> the card, not on the card itself. An embedded
          card paints its own background and border, and those stay its own — turn on <b>Transparent</b> below
          to take them away and let this frame show through. Additional CSS here styles the frame: size it,
          move it, layer it.</p>
        ${this._boxRows(`d-emb`,e.embedded_card??{},t=>this._updateDefaults({embedded_card:{...e.embedded_card,...t}}))}

        <div class="ec-subsection-title">The card itself</div>
        ${this._row(`Transparent`,_`<input type="checkbox" .checked=${e.embedded_card_transparent??!1}
            @change=${e=>this._updateDefaults({embedded_card_transparent:e.target.checked||void 0})}
          />`)}
        <p class="ec-hint">Removes every embedded card's own background, border and shadow. A card can still
          set its own — untick <b>Use global transparency</b> on it to do that.</p>
        ${this._cssRow(e.embedded_card_extra_css,e=>this._updateDefaults({embedded_card_extra_css:e}),`Card CSS`)}
        <p class="ec-hint">Applied to the card itself, not to the frame — this is where a
          <code>--ha-card-…</code> override or a font change goes. A card's own <b>Card CSS</b> is added after
          this rather than replacing it, so it wins where the two name the same property.</p>
      </div>
    `}_defaultsSecReset(){return _`
      <div class="ec-section">
        <ha-alert alert-type="warning">Clears all cards, flows, zones, and background settings, then restarts the setup wizard. This cannot be undone.</ha-alert>
        <div class="ec-wiz-reset-row">
          <button class="ec-wiz-btn-reset" @click=${this._resetToWizard}>⟳ Reset &amp; rerun setup wizard</button>
        </div>
      </div>
    `}_defaultsSecCard(e){let t=a(e,ve),n=s(void 0,e);return _`
      <div class="ec-section">
        <div class="ec-subsection-title">Field layout</div>
        <p class="ec-hint">How a Mosaic card arranges its fields unless the card sets its own. These live here rather than
          on <b>Layout &amp; Fonts</b> because they are Mosaic-only — a popover and an embedded card have no field
          placement of their own.</p>

        ${this._row(`Field placement`,_`<select class="ec-select"
            .value=${n}
            @change=${e=>{let t=e.target.value;this._updateDefaults({card_layout_mode:t===`flow`?void 0:t})}}
          >
            <option value="flow" .selected=${n===`flow`}>Flow</option>
            <option value="grid" .selected=${n===`grid`}>Grid</option>
          </select>`,`Flow stacks fields in the order they are listed. Grid divides the card into cells and each field names the row and column it sits in.`)}

        ${this._row(`Columns (flow)`,_`<select class="ec-select"
            .value=${String(e.card_columns??d(`card_columns`)??1)}
            @change=${e=>{let t=Number(e.target.value);this._updateDefaults({card_columns:t===1?void 0:t})}}
          >
            ${[1,2,3,4,5,6,7,8].map(t=>_`
              <option value=${String(t)} .selected=${(e.card_columns??d(`card_columns`)??1)===t}>${t}</option>`)}
          </select>`,`How many columns a card's fields flow into. Only used in flow placement.`)}

        ${this._row(`Grid columns`,_`${this._numInput({value:e.card_grid_columns??d(`card_grid_columns`)??4,onChange:e=>this._updateDefaults({card_grid_columns:e==null?void 0:Math.max(1,Math.min(8,e))}),min:1,max:8})}`,`How many cells across a card has in grid placement.`)}
        ${this._row(`Grid rows`,_`${this._numInput({value:e.card_grid_rows??d(`card_grid_rows`)??4,onChange:e=>this._updateDefaults({card_grid_rows:e==null?void 0:Math.max(1,Math.min(20,e))}),min:1,max:20})}`,`How many cells down a card has in grid placement. The card divides its own height between them.`)}
        ${this._numRow(`Field gap (px)`,{value:e.card_field_gap,onChange:e=>this._updateDefaults({card_field_gap:e}),min:0,placeholder:String(this._mosaicFieldGap()),hint:`In flow placement, the vertical space between fields. In grid placement the cells do that, so it is only the space between a field's own parts — its label and its value.`})}
        ${this._numRow(`Column gap (px)`,{value:e.card_column_gap,onChange:e=>this._updateDefaults({card_column_gap:e}),min:0,placeholder:String(this._mosaicColumnGap()),hint:`Horizontal space between columns, in both placements.`})}
        ${this._numRow(`Grid row gap (px)`,{value:e.card_grid_row_gap,onChange:e=>this._updateDefaults({card_grid_row_gap:e}),min:0,placeholder:String(this._mosaicFieldGap()),hint:`Vertical space between grid rows. Unset follows Field gap, so one value still themes a whole card.`})}

        <div class="ec-subsection-title">Card box</div>
        ${this._boxRows(`d-card`,e.card??{},t=>this._updateDefaults({card:{...e.card,...t}}))}

        <div class="ec-subsection-title">Card text</div>
        <p class="ec-hint">What every field, control label and popup title falls back to when nothing more specific is set. Cards sit over your background image, so this stays fixed rather than following the theme.</p>
        ${this._row(`Default text color`,this._colorPicker(`d-cardtext`,e.card_text_color,e=>this._updateDefaults({card_text_color:e||void 0}),{clearTitle:`Reset to default`}))}

        <div class="ec-subsection-title">Popups</div>
        <p class="ec-hint">How an expanded Mosaic card looks when it opens over the dashboard. A popover's own dimming is set in <b>Popover Card Defaults</b>; the close button below is shared by both.</p>
        ${this._row(`Dimming`,_`
          <select class="ec-select"
            @change=${e=>this._setPopupDimming(e.target.value,ve)}
          >
            ${t===void 0?_`<option value="" selected>Custom</option>`:E}
            ${Object.keys(O).map(e=>_`
              <option value=${e} .selected=${t===e}>${O[e].label} — ${O[e].hint}</option>`)}
          </select>`)}
        ${t===void 0?_`<p class="ec-hint">These colors were set by hand in YAML, so no preset describes them. Picking one replaces them.</p>`:E}
        <p class="ec-hint">An overlay's corners follow the card's own <b>Border radius</b> above — the panel behind it has no colour of its own, so a second radius here only fought the one setting that is visible.</p>
      </div>
    `}_setPopupDimming(e,t=be){if(!(e in O))return;let n=O[e].values,r={};for(let e of t)r[e]=d(e)===n[e]?void 0:n[e];this._updateDefaults(r)}static _custName(e){return e.trim().replace(/[^a-zA-Z0-9_-]/g,`_`)}_custDuplicateNames(){let e=new Set,t=new Set;for(let[n]of r(this._config?.defaults)){let r=n.slice(9);e.has(r)&&t.add(r),e.add(r)}return t}_custNameInput(e,t,n){let r=e!==``&&t.has(e);return _`
      <span style="font-size:11px;opacity:0.6;white-space:nowrap;">mccust_</span>
      <input class="ec-input" type="text" placeholder="name" style="flex:0 1 110px;${r?`border-color:var(--error-color, #db4437);`:``}"
        title=${r?`This name is used twice — colors and variables share one --mccust_ namespace, so only one of them will apply.`:`Becomes --mccust_<name>.`}
        .value=${e}
        @change=${e=>n(I._custName(e.target.value))} />
    `}_defaultsSecCustomColors(){let e=this._config?.defaults?.custom_colors??[],t=e=>this._updateDefaults({custom_colors:e.length?e:void 0}),n=this._custDuplicateNames();return _`
      <div class="ec-section">
        <p class="ec-hint">Reusable colors. Each becomes <code>--mccust_&lt;name&gt;</code>, and appears in every color picker's <b>CSS Mode</b> list. Specifying a custom theme variable is allowed in the RGB input field.</p>
        ${this._custDuplicateHint(n)}
        ${e.length===0?_`<p class="ec-empty">No custom colors — click "+ Color".</p>`:E}
        ${e.map((r,i)=>_`
          <div class="ec-list-row" style="align-items:center;gap:6px;">
            ${this._custNameInput(r.name,n,n=>{let a=[...e];a[i]={...r,name:n},t(a)})}
            <div style="flex:1;min-width:0;">
              ${this._colorPicker(`cust-${i}`,r.color,n=>{let a=[...e];a[i]={...r,color:n??``},t(a)},{clearable:!1})}
            </div>
            <button class="ec-btn-remove" title="Remove" @click=${()=>t(e.filter((e,t)=>t!==i))}>✕</button>
          </div>`)}
        <button class="ec-btn-add" @click=${()=>t([...e,{name:`color${e.length+1}`,color:`#00d4ff`}])}>+ Color</button>
      </div>
    `}_custDuplicateHint(e){return e.size===0?E:_`<p class="ec-hint" style="color:var(--error-color, #db4437);">
      Used in both lists: ${[...e].map(e=>`mccust_${e}`).join(`, `)}. Colors and variables
      share one <code>--mccust_</code> namespace, so only the variable will apply. Rename one of each pair.
    </p>`}_defaultsSecCustomVars(){let e=this._config?.defaults?.custom_vars??[],t=e=>this._updateDefaults({custom_vars:e.length?e:void 0}),n=this._custDuplicateNames();return _`
      <div class="ec-section">
        <p class="ec-hint">Reusable values of any kind — sizes, shadows, font stacks. Each becomes <code>--mccust_&lt;name&gt;</code> on the card, so <b>Extra CSS</b> anywhere in the card can use <code>var(--mccust_&lt;name&gt;)</code> instead of repeating the value.</p>
        <p class="ec-hint">These share the same namespace as <b>Custom Colors</b>, so a name can only be used in one list. Colors go in that list — only they appear in the color pickers' CSS Mode.</p>
        ${this._custDuplicateHint(n)}
        ${e.length===0?_`<p class="ec-empty">No custom variables — click "+ Variable".</p>`:E}
        ${e.map((r,i)=>_`
          <div class="ec-list-row" style="align-items:center;gap:6px;">
            ${this._custNameInput(r.name,n,n=>{let a=[...e];a[i]={...r,name:n},t(a)})}
            <input class="ec-input" type="text" placeholder="value (e.g. 8px, 0 2px 6px rgba(0,0,0,.4))" style="flex:1;min-width:0;"
              .value=${r.value}
              @change=${n=>{let a=[...e];a[i]={...r,value:n.target.value.trim()},t(a)}} />
            <button class="ec-btn-remove" title="Remove" @click=${()=>t(e.filter((e,t)=>t!==i))}>✕</button>
          </div>`)}
        <button class="ec-btn-add" @click=${()=>t([...e,{name:`var${e.length+1}`,value:``}])}>+ Variable</button>
      </div>
    `}_controlNumRow(e,t,n,r,i=1,a){return this._numRow(e,{value:t,onChange:r,placeholder:n,min:i,hint:a})}static _separationOnly(e){if(!e)return;let t={},n=!1;for(let r of I.SEPARATION_KEYS)e[r]!==void 0&&(t[r]=e[r],n=!0);return n?t:void 0}_optionSeparationRows(e,t,n=!1){if(n)return _`
        <div class="ec-subsection-title">Padding</div>
        ${this._csNumRow(e,t,`Button padding (px)`,`button_option_padding`,`5 / 10`,0,`Vertical / horizontal padding inside the button.`)}
      `;let r=(e,t,n)=>this._colorPicker(e,t,e=>n(e||void 0)),i=(e.button_group_option_gap??0)>0;return _`
      <div class="ec-subsection-title">Option separation</div>
      <p class="ec-hint">Set a gap to detach the options into discrete buttons — the shared outline and the divider lines between segments go away, and each option becomes its own cell. Leave the gap at 0 for the joined segmented look.</p>
      ${this._csNumRow(e,t,`Gap between options (px)`,`button_group_option_gap`,`0`,0)}
      <div class="ec-subsection-title">${i?`Button group border (fallback for detached options)`:`Segmented frame`}</div>
      <p class="ec-hint">${i?`The button group’s own border. It has no visible frame to draw once options are detached, but it stays the fallback for "Border per option" below whenever an option is left without its own override.`:`The outline around the joined segmented row, and the divider lines between options.`}</p>
      ${this._row(`Border color`,r(`sel-bd`,e.button_group_border_color,e=>t({button_group_border_color:e})),`Colour of the outline described above.`)}
      ${this._csNumRow(e,t,`Border width (px)`,`button_group_border_width`,`1`,0)}
      ${this._csNumRow(e,t,`Radius (px)`,`button_group_radius`,`7`)}
      ${i?_`
        ${this._csNumRow(e,t,`Internal padding (px)`,`button_group_option_padding`,`5`,0,`Space between the group's frame and the detached options.`)}
        ${this._row(`Border per option`,_`<input type="checkbox" .checked=${e.button_group_option_border??!1}
            @change=${e=>t({button_group_option_border:e.target.checked||void 0})}
          />`,`Gives each detached option its own border settings.`)}
        ${e.button_group_option_border?_`
          ${this._row(`Option border color`,r(`sel-obd`,e.button_group_option_border_color,e=>t({button_group_option_border_color:e})),`Unset reuses the button group's border colour above.`)}
          ${this._csNumRow(e,t,`Option border width (px)`,`button_group_option_border_width`,`group width`,0,`Unset reuses the button group's border width.`)}
          ${this._csNumRow(e,t,`Option border radius (px)`,`button_group_option_radius`,`group radius`,0,`Unset reuses the button group's radius.`)}
        `:E}
        <div class="ec-subsection-title">Option extra CSS</div>
        ${this._cssRow(e.button_group_option_extra_css,e=>t({button_group_option_extra_css:e}),`Additional CSS`,`Raw CSS applied to each separated option cell, so detached buttons can be fully styled.`)}
      `:E}
    `}_controlGradientAngleRow(e,t){return this._csNumRow(e,t,`Gradient angle (deg)`,`gradient_angle`,`180`,0)}_gradientRows(e){let t=e.color2!=null||this._gradientOn.has(e.id);return _`
      ${this._row(e.label,this._colorPicker(e.id,e.color,t=>e.setColor(t||void 0),{onClear:e.onClearColor,gradient:{on:t,onToggle:t=>{t?(this._gradientOn.add(e.id),this.requestUpdate()):(this._gradientOn.delete(e.id),e.clearGradient())}}}),e.colorHint)}
      ${t?_`
        ${this._row(e.toLabel??`${e.label} gradient to`,this._colorPicker(`${e.id}-2`,e.color2,t=>e.setColor2(t||void 0)),`The colour the gradient ends on. Nothing renders as a gradient until this is set.`)}
        ${this._controlNumRow(`Gradient angle (deg)`,e.angle,e.anglePlaceholder??`180`,t=>e.setAngle(t),0,e.angleTooltip??`Direction the gradient runs — 0° fills upwards, 180° downwards.`)}
        ${e.angleHint?_`<p class="ec-hint">${e.angleHint}</p>`:E}
      `:E}
    `}_libFillRows(e,t){let n=this._config?.defaults??{},r=(e,n)=>this._updateDefaults({[`${t}_${e}`]:n});return this._gradientRows({id:e,label:`Fill color`,toLabel:`Gradient to`,color:n[`${t}_fill_color`],color2:n[`${t}_fill_color2`],angle:n[`${t}_fill_angle`],anglePlaceholder:`fill direction`,angleHint:sn,setColor:e=>r(`fill_color`,e),setColor2:e=>r(`fill_color2`,e),setAngle:e=>r(`fill_angle`,e),clearGradient:()=>this._updateDefaults({[`${t}_fill_color2`]:void 0,[`${t}_fill_angle`]:void 0})})}_csGradientRows(e,t,n,r,i,a,o,s){let c=(e,t)=>o({[e]:t});return this._gradientRows({id:e,label:t,colorHint:s,color:a[n],color2:a[r],angle:a[i],anglePlaceholder:String(a.gradient_angle??180),angleTooltip:`Direction the gradient runs — 0° fills upwards, 180° downwards. Unset follows the control-wide Gradient angle in Settings ▸ Global Defaults ▸ Control Default ▸ Common.`,setColor:e=>c(n,e),setColor2:e=>c(r,e),setAngle:e=>c(i,e),clearGradient:()=>o({[r]:void 0,[i]:void 0})})}_selectorStateRows(e,t,n,r,i){let a=(t,n,r)=>this._colorPicker(`${e}-${t}`,n,e=>r(e||void 0)),o=`Colour of the option's icon. Unset follows the label colour.`,s=`Colour of the state value shown on the option. Unset follows the label colour.`;if(r===`sub:active`||r===`sub:inactive`){let c=r===`sub:active`;return i?c?_`
          <p class="ec-hint">Applied while the button's entity is on, or — with a value set — while the entity's state equals it.</p>
          ${this._csGradientRows(`${e}-sel-sel`,`Background`,`button_selected_color`,`button_selected_color2`,`button_selected_angle`,t,n,`Fill behind the button in this state.`)}
          ${this._row(`Label color`,a(`sel-selt`,t.button_selected_text_color,e=>n({button_selected_text_color:e})),`Colour of the button's text in this state.`)}
          ${this._row(`Icon color`,a(`sel-selic`,t.button_selected_icon_color,e=>n({button_selected_icon_color:e})),o)}
          ${this._row(`State value color`,a(`sel-selst`,t.button_selected_state_color,e=>n({button_selected_state_color:e})),s)}
        `:_`
          ${this._csGradientRows(`${e}-sel-bg`,`Background`,`button_bg`,`button_bg2`,`button_bg_angle`,t,n,`Fill behind the button in this state.`)}
          ${this._row(`Label color`,a(`sel-txt`,t.button_text_color,e=>n({button_text_color:e})),`Colour of the button's text in this state.`)}
          ${this._row(`Icon color`,a(`sel-ic`,t.button_icon_color,e=>n({button_icon_color:e})),o)}
          ${this._row(`State value color`,a(`sel-st`,t.button_state_color,e=>n({button_state_color:e})),s)}
        `:c?_`
        <p class="ec-hint">Applied to an option whose value is the entity's current state, or whose own entity is on.</p>
        ${this._csGradientRows(`${e}-sel-sel`,`Background`,`button_group_selected_color`,`button_group_selected_color2`,`button_group_selected_angle`,t,n,`Fill behind the option in this state.`)}
        ${this._row(`Label color`,a(`sel-selt`,t.button_group_selected_text_color,e=>n({button_group_selected_text_color:e})),`Colour of the option's text in this state.`)}
        ${this._row(`Icon color`,a(`sel-selic`,t.button_group_selected_icon_color,e=>n({button_group_selected_icon_color:e})),o)}
        ${this._row(`State value color`,a(`sel-selst`,t.button_group_selected_state_color,e=>n({button_group_selected_state_color:e})),s)}
      `:_`
        ${this._csGradientRows(`${e}-sel-bg`,`Background`,`button_group_bg`,`button_group_bg2`,`button_group_bg_angle`,t,n,`Fill behind the option in this state.`)}
        ${this._row(`Label color`,a(`sel-txt`,t.button_group_text_color,e=>n({button_group_text_color:e})),`Colour of the option's text in this state.`)}
        ${this._row(`Icon color`,a(`sel-ic`,t.button_group_icon_color,e=>n({button_group_icon_color:e})),o)}
        ${this._row(`State value color`,a(`sel-st`,t.button_group_state_color,e=>n({button_group_state_color:e})),s)}
      `}return i?_`
        ${this._row(`Border color`,a(`sel-bd`,t.button_border_color,e=>n({button_border_color:e})),`Colour of the button's outline.`)}
        ${this._csNumRow(t,n,`Border width (px)`,`button_border_width`,`1`,0)}
        ${this._csNumRow(t,n,`Radius (px)`,`button_radius`,`7`)}
        ${this._csNumRow(t,n,`Padding (px)`,`button_option_padding`,`5 / 10`,0,`Vertical / horizontal padding inside the button.`)}
        ${this._csNumRow(t,n,`Label font size (px)`,`button_text_size`,`13`)}
        ${this._csNumRow(t,n,`Icon font size (px)`,`button_icon_size`,`18`)}
        ${this._csNumRow(t,n,`State value font size (px)`,`button_state_size`,`label size`)}
      `:_`
      ${this._csNumRow(t,n,`Label font size (px)`,`button_group_text_size`,`13`)}
      ${this._csNumRow(t,n,`Icon font size (px)`,`button_group_icon_size`,`18`)}
      ${this._csNumRow(t,n,`State value font size (px)`,`button_group_state_size`,`label size`)}
    `}_csNumRow(e,t,n,r,i,a=1,o){let s=d(`control_style`)?.[r];return this._controlNumRow(n,e[r],typeof s==`number`?String(s):i,e=>t({[r]:e}),a,o)}_csShadowRow(e,t,n,r,i){let a=d(`control_style`)?.[r];return this._row(n,_`<input class="ec-input" type="text" .value=${e[r]??``}
      placeholder=${typeof a==`string`?a:i}
      @change=${e=>t({[r]:e.target.value.trim()||void 0})}
    />`,`A full CSS box-shadow value. Use 'none' to remove the shadow.`)}_controlStyleRows(e,t,n,r,i=!0){let a=(t,n,r)=>this._colorPicker(`${e}-${t}`,n,e=>r(e||void 0)),o=(e,n,i,a=1,o)=>this._csNumRow(t,r,e,n,i,a,o),s=(e,n,i)=>this._csShadowRow(t,r,e,n,i);return _`
      ${i?_`
        ${this._csGradientRows(`${e}-accent`,`Accent`,`accent_color`,`accent_color2`,`accent_angle`,t,r)}
      `:E}
      ${n===`toggle`?_`
        <div class="ec-subsection-title">Toggle</div>
        ${this._csGradientRows(`${e}-on`,`On color`,`toggle_on_color`,`toggle_on_color2`,`toggle_on_angle`,t,r,`Track colour while the toggle is on.`)}
        ${this._csGradientRows(`${e}-off`,`Off color`,`toggle_off_color`,`toggle_off_color2`,`toggle_off_angle`,t,r,`Track colour while the toggle is off.`)}
        <div class="ec-subsection-title">Toggle thumb</div>
        ${this._row(`Thumb color`,a(`th-col`,t.toggle_thumb_color,e=>r({toggle_thumb_color:e})),`Colour of the moving knob.`)}
        ${o(`Thumb size (px)`,`toggle_thumb_size`,`18`)}
        ${o(`Thumb radius (px)`,`toggle_thumb_radius`,`circle`,0,`Unset keeps the thumb round.`)}
        ${o(`Thumb padding (px)`,`toggle_thumb_padding`,`2`,0)}
        ${s(`Thumb shadow`,`toggle_thumb_shadow`,`0 1px 3px rgba(0,0,0,0.5)`)}
      `:E}
      ${n===`slider`?_`
        <div class="ec-subsection-title">Slider</div>
        ${this._csGradientRows(`${e}-track`,`Track color`,`slider_track_color`,`slider_track_color2`,`slider_track_angle`,t,r,`Colour of the slider's empty track.`)}
        ${this._csGradientRows(`${e}-fill`,`Fill color`,`slider_fill_color`,`slider_fill_color2`,`slider_fill_angle`,t,r,`Colour of the filled part up to the value.`)}
        ${o(`Track height (px)`,`slider_height`,`6`)}
        ${o(`Track length (px)`,`slider_length`,`fill width`,0,`Unset lets the track fill the field's width.`)}
        ${o(`Track radius (px)`,`slider_radius`,`pill`,0,`Unset gives the track fully rounded ends.`)}
        ${this._row(`Border`,_`<input type="checkbox" .checked=${t.slider_border??!1}
            @change=${e=>r({slider_border:e.target.checked||void 0})}
          />`,`Draws a border around the track, using the track radius above.`)}
        ${t.slider_border?_`
          ${this._row(`Border color`,a(`track-bd`,t.slider_border_color,e=>r({slider_border_color:e})),`Colour of the track's border.`)}
          ${o(`Border width (px)`,`slider_border_width`,`1`,0)}
        `:E}
        <div class="ec-subsection-title">Slider thumb</div>
        ${this._row(`Thumb color`,a(`thumb`,t.slider_thumb_color,e=>r({slider_thumb_color:e})),`Colour of the moving knob.`)}
        ${o(`Thumb size (px)`,`slider_thumb_size`,`16`)}
        ${o(`Thumb width (px)`,`slider_thumb_width`,`thumb size`,1,`Unset keeps the thumb square-on.`)}
        ${o(`Thumb radius (px)`,`slider_thumb_radius`,`circle`,0,`Unset keeps the thumb round.`)}
        ${o(`Thumb padding (px)`,`slider_thumb_padding`,`0`,0)}
        ${s(`Thumb shadow`,`slider_thumb_shadow`,`0 1px 4px rgba(0,0,0,0.5)`)}
      `:E}
      ${n===`dropdown`?_`
        <div class="ec-subsection-title">Dropdown</div>
        ${this._row(`Border`,a(`dd-bd`,t.dropdown_border_color,e=>r({dropdown_border_color:e})),`Colour of the control's outline.`)}
        ${this._csGradientRows(`${e}-dd-bg`,`Background`,`dropdown_bg`,`dropdown_bg2`,`dropdown_bg_angle`,t,r,`Fill of the closed control.`)}
        ${this._csGradientRows(`${e}-dd-mbg`,`Menu background`,`dropdown_menu_bg`,`dropdown_menu_bg2`,`dropdown_menu_bg_angle`,t,r,`Fill of the open dropdown menu.`)}
        ${this._row(`Menu border`,a(`dd-mbd`,t.dropdown_menu_border_color,e=>r({dropdown_menu_border_color:e})),`Colour of the open menu's outline.`)}
        ${this._csGradientRows(`${e}-dd-sel`,`Selected color`,`dropdown_selected_color`,`dropdown_selected_color2`,`dropdown_selected_angle`,t,r,`Highlight behind the option matching the entity's state.`)}
        ${o(`Radius (px)`,`dropdown_radius`,`6`)}
        ${o(`Text size (px)`,`dropdown_text_size`,`13`)}
        <div class="ec-subsection-title">Dropdown menu</div>
        ${o(`Menu radius (px)`,`dropdown_menu_radius`,`8`,0)}
        ${s(`Menu shadow`,`dropdown_menu_shadow`,`0 6px 20px rgba(0,0,0,0.5)`)}
        ${o(`Option radius (px)`,`dropdown_option_radius`,`5`,0)}
        ${this._row(`Option text`,a(`dd-otx`,t.dropdown_option_text_color,e=>r({dropdown_option_text_color:e})),`Colour of the options in the open menu.`)}
        ${this._row(`Option hover`,a(`dd-ohv`,t.dropdown_option_hover_color,e=>r({dropdown_option_hover_color:e})),`Highlight behind the option under the pointer.`)}
        <p class="ec-hint">The menu is opaque so it can cover the background image, which is why its
          option text is set here rather than inherited from the card.</p>
      `:E}
      ${n===`input`?_`
        <div class="ec-subsection-title">Input</div>
        ${this._row(`Border`,a(`in-bd`,t.input_border_color,e=>r({input_border_color:e})),`Colour of the control's outline.`)}
        ${this._csGradientRows(`${e}-in-bg`,`Background`,`input_bg`,`input_bg2`,`input_bg_angle`,t,r,`Fill of the input.`)}
        ${this._row(`Focus color`,a(`in-fc`,t.input_focus_color,e=>r({input_focus_color:e})),`Outline colour while the input has focus.`)}
        ${this._row(`Placeholder`,a(`in-ph`,t.input_placeholder_color,e=>r({input_placeholder_color:e})),`Colour of the prompt text shown while the input is empty.`)}
        ${o(`Radius (px)`,`input_radius`,`6`)}
        ${o(`Text size (px)`,`input_text_size`,`13`)}
      `:E}
      ${n===`spinbox`?_`
        <div class="ec-subsection-title">Spin Box</div>
        ${this._row(`Border`,a(`sp-bd`,t.spinbox_border_color,e=>r({spinbox_border_color:e})),`Colour of the control's outline.`)}
        ${this._csGradientRows(`${e}-sp-bg`,`Button background`,`spinbox_bg`,`spinbox_bg2`,`spinbox_bg_angle`,t,r,`Fill of the spin box's + and − buttons.`)}
        ${this._csGradientRows(`${e}-sp-hv`,`Button hover`,`spinbox_button_hover_color`,`spinbox_button_hover_color2`,`spinbox_button_hover_angle`,t,r,`Fill of a spin box button under the pointer.`)}
        ${o(`Button width (px)`,`spinbox_button_width`,`30`)}
        ${o(`Button glyph size (px)`,`spinbox_button_font_size`,`18`)}
        ${o(`Radius (px)`,`spinbox_radius`,`7`)}
        ${o(`Text size (px)`,`spinbox_text_size`,`13`)}
      `:E}
    `}_controlDefaultsMenu(){return this._navMenu(I._CONTROL_DEFAULTS_SECTIONS,this._defaultsScope())}_controlDefaultsSection(e){return _`
      ${this._clearOverridesBtn(I._findDef(I._CONTROL_DEFAULTS_SECTIONS,e),this._defaultsScope())}
      ${this._controlDefaultsSectionBody(e)}
    `}_controlDefaultsSectionBody(e){let t=this._config?.defaults??{},n=t.control_style??{},r=e=>this._updateDefaults({control_style:{...n,...e}});if(e===`cd:container`)return _`<div class="ec-section">
        <p class="ec-hint">Box (background, border, radius, shadow) applied behind every control. Per-field <b>Control Style</b> can override it.</p>
        ${this._boxRows(`d-ctl-box`,t.control??{},e=>this._updateDefaults({control:{...t.control,...e}}))}
      </div>`;if(e===`cd:common`)return _`<div class="ec-section">
        ${this._csGradientRows(`d-ctl-accent`,`Accent`,`accent_color`,`accent_color2`,`accent_angle`,n,r,`The colour slider fill, toggle-on, and each control's selected and focus state fall back to.`)}
        <p class="ec-hint">Setting an accent gradient themes every surface that falls back to the accent — slider fill, toggle-on, dropdown / button group selected, spin box hover. Borders and focus outlines stay the flat accent color. Each surface stays flat until you tick <b>Gradient</b> on a color of its own.</p>
        <div class="ec-subsection-title">Default gradient angle</div>
        <p class="ec-hint">Used by every control gradient that has no angle of its own. Each <b>Gradient</b> checkbox reveals an angle beside its color — set one there to turn just that surface, or leave it blank to follow this.</p>
        ${this._controlGradientAngleRow(n,r)}
      </div>`;if(e===`cd:density`)return this._controlDensitySection(t);if(e===`cd:variants`)return this._controlVariantsSection();let i=e.slice(3);return _`<div class="ec-section">${this._controlStyleRows(`d-ctl`,n,i,r,!1)}</div>`}_controlDensitySection(e){return _`<div class="ec-section">
      <p class="ec-hint">One set of knobs for how tight or loose <b>every</b> control is. Each sits below the per-field
        and per-card settings, so it can never override something you set on a specific field. Set one and the whole
        control surface scales off it, keeping the proportions — a slider's value readout stays a step smaller than
        its label, two label rows stay tighter than the gap to the control.</p>
      ${this._controlNumRow(`Text size (px)`,e.control_font_size,`natural (13)`,e=>this._updateDefaults({control_font_size:e}),1,`Unset keeps each part of a control at its own natural size.`)}
      ${this._row(`Padding`,_`<input class="ec-input" type="text" .value=${e.control_padding??``}
          placeholder="natural (5px 8px)"
          @change=${e=>{let t=e.target.value.trim();this._updateDefaults({control_padding:t||void 0})}}
        />`,`A full CSS padding value for every control's field box — the input, the dropdown trigger and its options, and each button group or button cell.`)}
      ${this._controlNumRow(`Gap (px)`,e.control_gap,`natural (4)`,e=>this._updateDefaults({control_gap:e}),0)}
      <p class="ec-hint">Every gap inside a control is a fixed multiple of this one: label rows sit at half, a control and its label at double.</p>
    </div>`}static _selectorDefaultsDefs(e){let t=e?`btn`:`sel`,n=e?`button_option_layout`:`option_layout`,r=[{key:`sub:container`,label:`Field Container`,hint:`Sizes, placement, text`,icon:`mdi:card-outline`,paths:[...B(`control_style`,Z[`sub:container`][t]),...B(n,Qt)]},{key:`sub:active`,label:`Active State`,hint:`Colors when the option is active`,icon:`mdi:circle-slice-8`,paths:B(`control_style`,Z[`sub:active`][t])},{key:`sub:inactive`,label:`Inactive State`,hint:`Colors when the option is inactive`,icon:`mdi:circle-outline`,paths:B(`control_style`,Z[`sub:inactive`][t])}];return e?r:[...r,{key:`sub:separation`,label:`Option Separation`,hint:`Frame border, gap, per-option style`,icon:`mdi:dots-grid`,paths:B(`control_style`,$t)}]}_selectorDefaultsMenu(e){return this._navMenu(I._selectorDefaultsDefs(e===`cd:button`),this._defaultsScope())}_selectorDefaultsSection(e,t){return _`
      ${this._clearOverridesBtn(I._findDef(I._selectorDefaultsDefs(e===`cd:button`),t),this._defaultsScope())}
      ${this._selectorDefaultsSectionBody(e,t)}
    `}_selectorDefaultsSectionBody(e,t){let n=this._config?.defaults??{},r=n.control_style??{},i=e=>this._updateDefaults({control_style:{...r,...e}}),a=e===`cd:button`;if(t===`sub:separation`)return _`<div class="ec-section">${this._optionSeparationRows(r,i)}</div>`;if(t===`sub:active`||t===`sub:inactive`)return _`<div class="ec-section">${this._selectorStateRows(`d-ctl`,r,i,t,a)}</div>`;let o=(a?n.button_option_layout:n.option_layout)??{};return _`<div class="ec-section">
      ${this._selectorStateRows(`d-ctl`,r,i,`sub:container`,a)}
      <div class="ec-subsection-title">Placement &amp; text</div>
      ${this._optionLayoutRows(o,e=>this._updateDefaults(a?{button_option_layout:{...o,...e}}:{option_layout:{...o,...e}}),`d-ol`)}
    </div>`}_variantOptions(e,t){let n=e=>_`<option value=${e.id} .selected=${t===e.id}>${e.label}</option>`,r=le(e);return r.length?_`
      <optgroup label="Built-in">${ee(e).map(n)}</optgroup>
      <optgroup label="Custom">${r.map(n)}</optgroup>
    `:_`${te(e).map(n)}`}_updateVariants(e,t){let n=this._config?.defaults?.control_variants??{},r={...n,[e]:t([...n[e]??[]])};for(let e of Object.keys(r))r[e]?.length||delete r[e];let i=Object.keys(r).length?r:void 0;this._updateDefaults({control_variants:i}),ne(i)}_controlVariantsSection(){let e=this._config?.defaults?.control_variants??{},t=f.filter(t=>(e[t]??[]).length>0),n=t.reduce((t,n)=>t+(e[n]?.length??0),0);return _`
      <div class="ec-section">
        <p class="ec-hint">
          Custom variants are stored in <b>this card's configuration</b>, not in the Mosaic bundle — so
          installing a release that updates the built-in variants can never overwrite them. To reuse them on
          another card, use <b>Templates ▸ Export / Import Control Variants</b>.
        </p>
        <p class="ec-hint">
          To create one: configure a control field until it behaves the way you want, then use
          <b>Save as Variant</b> in that field's <b>Entity &amp; Action</b> section — or its
          <b>Variant</b> section, for a button group with manual options. If the field is already on a
          custom variant, the same panel can update it in place.
        </p>
        ${n===0?_`<p class="ec-empty">No custom variants yet.</p>`:t.map(t=>_`
              <div class="ec-subsection-title">${U[t]}</div>
              ${(e[t]??[]).map((e,n)=>this._variantRow(t,e,n))}
            `)}
      </div>
    `}_variantRow(e,t,n){let r=`${e}:${t.id}`,i=this._variantOpen===r,a=t=>this._updateVariants(e,e=>e.map((e,r)=>r===n?{...e,...t}:e)),o=Object.keys(t.preset??{}).length;return _`
      <div class="ec-list-row" style="flex-direction:column;align-items:stretch;gap:6px;">
        <div style="display:flex;align-items:center;gap:6px;">
          <ha-icon icon=${t.icon||W[e]}></ha-icon>
          <span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${t.label}</span>
          <span style="font-size:11px;opacity:0.55;white-space:nowrap;">${o} key${o===1?``:`s`}</span>
          <button class="ec-btn-add" style="padding:2px 8px;"
            @click=${()=>{this._variantOpen=i?``:r,this._variantError=``}}
          >${i?`Close`:`Edit`}</button>
          <button class="ec-btn-add" style="padding:2px 8px;" title="Duplicate"
            @click=${()=>{let n=fe(e,`${t.id}_copy`);this._updateVariants(e,e=>[...e,{...t,id:n,label:`${t.label} (copy)`}]),this._variantOpen=`${e}:${n}`}}
          >⧉</button>
          <button class="ec-btn-remove" title="Delete"
            @click=${()=>{window.confirm(`Delete variant "${t.label}"?\n\nFields already using it keep their current settings — they just lose the link to this variant.`)&&this._updateVariants(e,e=>e.filter((e,t)=>t!==n))}}
          >✕</button>
        </div>
        ${i?_`
          ${this._row(`Label`,_`<input class="ec-input" type="text" .value=${t.label}
              @change=${e=>{let n=e.target.value.trim();n?a({label:n}):e.target.value=t.label}} />`)}
          ${this._row(`Icon`,this._iconPicker(t.icon,e=>a({icon:e}),W[e]))}
          ${this._row(`Id`,_`<span class="ec-input" style="opacity:0.6;">${t.id}</span>`)}
          <p class="ec-hint">The id is fixed after creation — fields store it to remember which variant they use. Rename the <b>Label</b> instead; that's what the Variant dropdown shows.</p>
          ${this._row(`Domains`,_`<input class="ec-input" type="text" placeholder="light, switch — blank for any" .value=${(t.domain??[]).join(`, `)}
              @change=${e=>{let t=e.target.value.split(`,`).map(e=>e.trim()).filter(Boolean);a({domain:t.length?t:void 0})}} />`)}
          <div class="ec-subsection-title">Preset</div>
          <p class="ec-hint">Captured from the field this variant was saved from. Richer settings (labels, track labels, option lists) are easiest to author on a real field and re-capture with <b>Save as Variant</b>; this JSON is the escape hatch.</p>
          <textarea class="ec-input" rows="8" spellcheck="false"
            style="font-family:ui-monospace,monospace;font-size:11px;line-height:1.4;resize:vertical;"
            .value=${JSON.stringify(t.preset??{},null,2)}
            @change=${e=>{let t=e.target.value.trim();try{let e=t?JSON.parse(t):{};if(typeof e!=`object`||!e||Array.isArray(e))throw Error(`Preset must be a JSON object.`);let n=Object.keys(e).filter(e=>!A.includes(e));if(n.length)throw Error(`Not preset keys: ${n.join(`, `)}`);this._variantError=``,a({preset:Object.keys(e).length?e:void 0})}catch(e){this._variantError=e instanceof Error?e.message:`Invalid JSON.`}}}
          ></textarea>
          ${this._variantError?_`<p style="color:#f44;font-size:12px;margin:6px 0 0;">${this._variantError}</p>`:E}
        `:E}
      </div>
    `}_controlStyleUsesGlobal(e,t){let n=e.control_style,r=I._separationOnly(n);return n===void 0||!this._colorOverridesOn.has(t)&&r!==void 0&&Object.keys(n).length===Object.keys(r).length}static _fscsDefs(e){let t=e?`btn`:`sel`;return[{key:`fscs:container`,label:`Field Container`,hint:`Border, radius, font sizes`,icon:`mdi:card-outline`,paths:B(`control_style`,I._containerPathsForField(t))},{key:`fscs:active`,label:`Active State`,hint:`Colors when the option is active`,icon:`mdi:circle-slice-8`,paths:B(`control_style`,Z[`sub:active`][t])},{key:`fscs:inactive`,label:`Inactive State`,hint:`Colors when the option is inactive`,icon:`mdi:circle-outline`,paths:B(`control_style`,Z[`sub:inactive`][t])}]}_fieldSecControlStyle(e,t,n,r=!1){let i=this._updFor(e,t,r),a=this._idFor(e,t,r),o=n.control_style,s=e=>i({control_style:{...n.control_style,...e}}),c=I._separationOnly(o),l=this._controlStyleUsesGlobal(n,a),u=n.type===`button_group`||n.type===`button`;return _`
      <div class="ec-section">
        ${this._row(`Use global control style`,_`<input type="checkbox" .checked=${l}
            @change=${e=>{e.target.checked?(this._colorOverridesOn.delete(a),i({control_style:c})):(this._colorOverridesOn.add(a),i({control_style:{...o??{}}})),this.requestUpdate()}}
          />`)}
        <p class="ec-hint">Ticked, this control's colours follow <b>Settings ▸ Global Defaults ▸ Control
          Default</b>. Option separation is set in <b>Options</b> and is kept either way.</p>
        ${l?E:u?this._navMenu(I._fscsDefs(n.type===`button`),this._fieldScope(e,t,r)):_`
          <div class="ec-subsection-title">Color overrides</div>
          ${this._controlStyleRows(`${a}-ctl`,o??{},n.type,s)}
        `}
        <div class="ec-subsection-title">Container box</div>
        ${this._row(`Override container`,_`<input type="checkbox" .checked=${n.control_box!==void 0}
            @change=${e=>i({control_box:e.target.checked?{}:void 0})}
          />`,`Gives this control its own box, instead of the one in Control Default ▸ Container Box.`)}
        ${n.control_box===void 0?E:this._boxRows(`${a}-ctlbox`,n.control_box,e=>i({control_box:{...n.control_box,...e}}),Xt)}
        ${this._cssRow(n.extra_css,e=>i({extra_css:e}))}
      </div>
    `}_fieldControlStyleStateSection(e,t,n,r,i=!1){let a=this._updFor(e,t,i),o=this._idFor(e,t,i),s=n.control_style??{},c=e=>a({control_style:{...n.control_style,...e}}),l=r===`fscs:active`?`sub:active`:r===`fscs:inactive`?`sub:inactive`:`sub:container`;return _`
      ${this._clearOverridesBtn(I._findDef(I._fscsDefs(n.type===`button`),r),this._fieldScope(e,t,i))}
      <div class="ec-section">${this._selectorStateRows(`${o}-ctl`,s,c,l,n.type===`button`)}</div>
    `}_defaultsSecLayout(){let e=this._config?.defaults??{};return _`
      <div class="ec-section">
          ${this._row(`Power unit`,_`<select class="ec-select"
              .value=${e.power_unit??``}
              @change=${e=>{let t=e.target.value;this._updateDefaults({power_unit:t||void 0})}}
            >
              <option value=""   .selected=${!e.power_unit}>Auto (W / kW)</option>
              <option value="W"  .selected=${e.power_unit===`W`}>Always W</option>
              <option value="kW" .selected=${e.power_unit===`kW`}>Always kW</option>
            </select>`,`Whether power values are shown in watts, kilowatts, or switched automatically as they grow.`)}

          ${this._numRow(`Graph refresh (min)`,{value:e.stat_update_interval,onChange:e=>this._updateDefaults({stat_update_interval:e}),min:1,max:60,placeholder:`5`,hint:`How often every graph, gauge and statistic value on this dashboard re-queries Home Assistant. A single graph can set its own on its Graph Settings screen. Nothing polls while the card is off-screen or its tab is in the background.`})}

          ${this._row(`Font family`,_`<input class="ec-input" type="text" .value=${e.font_family??``}
              placeholder="inherit"
              @change=${e=>{let t=e.target.value;this._updateDefaults({font_family:t===``?void 0:t})}}
            />`,`A CSS font stack for every text on the card. Unset follows the dashboard theme.`)}

          ${this._row(`Font family – monospace`,_`<input class="ec-input" type="text" .value=${e.mono_font_family??``}
              placeholder="'Courier New', monospace"
              @change=${e=>{let t=e.target.value;this._updateDefaults({mono_font_family:t===``?void 0:t})}}
            />`,`A CSS font stack for fixed-width text.`)}
          <p class="ec-hint">Only used where a fixed-width font is required (e.g. numeric counters, timers).</p>

          <p class="ec-hint">Field spacing is not here: every card type owns its own. A Mosaic card's gaps and field
            placement are on <b>Mosaic Card Defaults</b>, a popover's on <b>Popover Card Defaults</b>, and an
            embedded card has no fields of its own to space.</p>
      </div>
    `}_elemLibMenu(){let e=I._ELEM_LIB_SECTIONS,t=this._currentListFilter(),n=this._config?.defaults;return _`
      ${this._listFilterBox(e.length)}
      ${e.filter(e=>!t||e.label.toLowerCase().includes(t)).map(e=>this._navBtn(e.key,e.label,e.hint,e.icon,Ot(n,e.paths)))}
    `}_elemLibSection(e){let t;switch(e){case`el:thermo-v`:t=this._elemThermoV();break;case`el:thermo-h`:t=this._elemThermoH();break;case`el:bat-h`:t=this._elemBatH();break;case`el:bat-v`:t=this._elemBatV();break;case`el:tank-cyl`:t=this._elemTankCyl();break;case`el:tank-water`:t=this._elemTankWater();break;case`el:tank-ferm`:t=this._elemTankFerm();break;case`el:tank-cone`:t=this._elemTankCone();break;case`el:inverter`:t=this._elemInverter();break;case`el:graph`:t=this._elemGraph();break;case`el:gauge`:t=this._elemGauge();break;default:return _``}let n=I.ELEM_CSS_KEY[e],r=this._config?.defaults??{};return _`
      ${this._clearOverridesBtn(I._findDef(I._ELEM_LIB_SECTIONS,e),this._defaultsScope())}
      ${t}
      <div class="ec-section">
        ${this._cssRow(r[n],e=>this._updateDefaults({[n]:e}))}
      </div>`}_elemThermoV(){let e=this._config?.defaults??{};return _`
      <div class="ec-section">
              <div class="ec-subsection-title">…– ticks</div>
              ${this._row(`Tick color`,this._colorPicker(`d-thermo-tc`,e.thermo_tick_color,e=>this._updateDefaults({thermo_tick_color:e||void 0})),J.tick_color)}
              ${this._row(`Tick position`,_`<select class="ec-select"
                  .value=${e.thermo_text_position??d(`thermo_text_position`)??`right`}
                  @change=${e=>this._updateDefaults({thermo_text_position:e.target.value})}
                >
                  ${[`right`,`left`,`both`].map(t=>_`<option value=${t} .selected=${(e.thermo_text_position??d(`thermo_text_position`)??`right`)===t}>${t.charAt(0).toUpperCase()+t.slice(1)}</option>`)}
                </select>`,J.tick_position)}
              ${this._row(`Minor tick text`,_`<input type="checkbox" class="ec-checkbox"
                  .checked=${e.thermo_show_minor_tick_text??d(`thermo_show_minor_tick_text`)??!1}
                  @change=${e=>this._updateDefaults({thermo_show_minor_tick_text:e.target.checked})} />`,J.minor_tick_text)}
              ${this._numRow(`Tick font size`,{hint:J.tick_font_size,value:e.thermo_tick_font_size,onChange:e=>this._updateDefaults({thermo_tick_font_size:e}),min:1,max:20,step:.5,placeholder:`4`})}
              ${this._numRow(`Major tick length`,{value:e.thermo_major_tick_length,onChange:e=>this._updateDefaults({thermo_major_tick_length:e}),min:.5,max:20,step:.5,placeholder:`auto (from SVG)`})}
              ${this._numRow(`Major tick thickness`,{value:e.thermo_major_tick_width,onChange:e=>this._updateDefaults({thermo_major_tick_width:e}),min:.1,max:5,step:.05,placeholder:`auto (from SVG)`})}
              ${this._numRow(`Minor tick length`,{value:e.thermo_minor_tick_length,onChange:e=>this._updateDefaults({thermo_minor_tick_length:e}),min:.5,max:20,step:.5,placeholder:`auto (from SVG)`})}
              ${this._numRow(`Minor tick thickness`,{value:e.thermo_minor_tick_width,onChange:e=>this._updateDefaults({thermo_minor_tick_width:e}),min:.1,max:5,step:.05,placeholder:`auto (from SVG)`})}
              ${this._row(`Grid line color`,this._colorPicker(`d-thermo-gc`,e.thermo_grid_color,e=>this._updateDefaults({thermo_grid_color:e||void 0})),J.grid_color)}
              <div class="ec-subsection-title">Fill &amp; temperature</div>
              ${this._numRow(`Above temperature transparency`,{value:e.thermo_fill_opacity_above,onChange:e=>this._updateDefaults({thermo_fill_opacity_above:e}),min:0,max:1,step:.05,placeholder:`0.5`})}
              <p class="ec-hint">How visible the tube is above the current reading — 0 hides the empty part
                entirely, 1 draws it in full.</p>
              ${this._numRow(`Decimals`,{hint:J.decimals,value:e.thermo_decimals,onChange:e=>this._updateDefaults({thermo_decimals:e}),min:0,max:4,step:1,placeholder:`1`})}
              ${this._row(`Temperature value color`,this._colorPicker(`d-thermo-ttc`,e.thermo_temp_color,e=>this._updateDefaults({thermo_temp_color:e||void 0})),J.temp_color)}
              ${this._numRow(`Temperature value size`,{value:e.thermo_temp_font_size,onChange:e=>this._updateDefaults({thermo_temp_font_size:e}),min:4,max:30,step:.5,placeholder:`10`})}
              ${this._libFillRows(`d-thermo-fc`,`thermo`)}
      </div>
    `}_elemThermoH(){let e=this._config?.defaults??{};return _`
      <div class="ec-section">
              <div class="ec-subsection-title">…– ticks</div>
              ${this._row(`Tick color`,this._colorPicker(`d-thermo-h-tc`,e.thermo_h_tick_color,e=>this._updateDefaults({thermo_h_tick_color:e||void 0})),J.tick_color)}
              ${this._row(`Tick position`,_`<select class="ec-select"
                  .value=${e.thermo_h_text_position??d(`thermo_h_text_position`)??`right`}
                  @change=${e=>this._updateDefaults({thermo_h_text_position:e.target.value})}
                >
                  ${[`right`,`left`,`both`].map(t=>_`<option value=${t} .selected=${(e.thermo_h_text_position??d(`thermo_h_text_position`)??`right`)===t}>${{right:`Bottom`,left:`Top`,both:`Both`}[t]}</option>`)}
                </select>`,J.tick_position)}
              ${this._row(`Minor tick text`,_`<input type="checkbox" class="ec-checkbox"
                  .checked=${e.thermo_h_show_minor_tick_text??d(`thermo_h_show_minor_tick_text`)??!1}
                  @change=${e=>this._updateDefaults({thermo_h_show_minor_tick_text:e.target.checked})} />`,J.minor_tick_text)}
              ${this._numRow(`Tick font size`,{hint:J.tick_font_size,value:e.thermo_h_tick_font_size,onChange:e=>this._updateDefaults({thermo_h_tick_font_size:e}),min:1,max:20,step:.5,placeholder:`4`})}
              ${this._numRow(`Major tick length`,{value:e.thermo_h_major_tick_length,onChange:e=>this._updateDefaults({thermo_h_major_tick_length:e}),min:.5,max:20,step:.5,placeholder:`auto (from SVG)`})}
              ${this._numRow(`Major tick thickness`,{value:e.thermo_h_major_tick_width,onChange:e=>this._updateDefaults({thermo_h_major_tick_width:e}),min:.1,max:5,step:.05,placeholder:`auto (from SVG)`})}
              ${this._numRow(`Minor tick length`,{value:e.thermo_h_minor_tick_length,onChange:e=>this._updateDefaults({thermo_h_minor_tick_length:e}),min:.5,max:20,step:.5,placeholder:`auto (from SVG)`})}
              ${this._numRow(`Minor tick thickness`,{value:e.thermo_h_minor_tick_width,onChange:e=>this._updateDefaults({thermo_h_minor_tick_width:e}),min:.1,max:5,step:.05,placeholder:`auto (from SVG)`})}
              ${this._row(`Grid line color`,this._colorPicker(`d-thermo-h-gc`,e.thermo_h_grid_color,e=>this._updateDefaults({thermo_h_grid_color:e||void 0})),J.grid_color)}
              <div class="ec-subsection-title">Fill &amp; temperature</div>
              ${this._numRow(`Above temperature transparency`,{value:e.thermo_h_fill_opacity_above,onChange:e=>this._updateDefaults({thermo_h_fill_opacity_above:e}),min:0,max:1,step:.05,placeholder:`0.5`})}
              <p class="ec-hint">How visible the tube is above the current reading — 0 hides the empty part
                entirely, 1 draws it in full.</p>
              ${this._numRow(`Decimals`,{hint:J.decimals,value:e.thermo_h_decimals,onChange:e=>this._updateDefaults({thermo_h_decimals:e}),min:0,max:4,step:1,placeholder:`1`})}
              ${this._row(`Temperature value color`,this._colorPicker(`d-thermo-h-ttc`,e.thermo_h_temp_color,e=>this._updateDefaults({thermo_h_temp_color:e||void 0})),J.temp_color)}
              ${this._numRow(`Temperature value size`,{value:e.thermo_h_temp_font_size,onChange:e=>this._updateDefaults({thermo_h_temp_font_size:e}),min:4,max:30,step:.5,placeholder:`10`})}
              ${this._libFillRows(`d-thermo-h-fc`,`thermo_h`)}
      </div>
    `}_elemBatH(){return _`
      <div class="ec-section">
              ${this._libFillRows(`d-bh-fc`,`battery_h`)}
      </div>
    `}_elemBatV(){return _`
      <div class="ec-section">
              ${this._libFillRows(`d-bv-fc`,`battery_v`)}
      </div>
    `}_elemTankCyl(){let e=this._config?.defaults??{};return _`
      <div class="ec-section">
              ${this._libFillRows(`d-tc-fc`,`tank_cylinder`)}
              ${this._row(`Fill direction`,_`<select class="ec-select"
                  .value=${e.tank_cylinder_fill_direction??`up`}
                  @change=${e=>this._updateDefaults({tank_cylinder_fill_direction:e.target.value})}>
                  <option value="up">Up</option>
                  <option value="down">Down</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>`)}
              ${this._row(`Tank wall color`,e.tank_cylinder_tank_color?_`${this._colorPicker(`d-tc-wc`,e.tank_cylinder_tank_color,e=>this._updateDefaults({tank_cylinder_tank_color:e||void 0}),{clearTitle:`Remove (use SVG default)`,onClear:()=>this._updateDefaults({tank_cylinder_tank_color:void 0})})}`:_`<button class="ec-lib-browse-btn" style="font-size:12px" @click=${()=>this._updateDefaults({tank_cylinder_tank_color:`#808080`})}>+ Set wall color</button>`)}
      </div>
    `}_elemTankWater(){let e=this._config?.defaults??{};return _`
      <div class="ec-section">
              ${this._libFillRows(`d-tw-fc`,`tank_water`)}
              ${this._row(`Fill direction`,_`<select class="ec-select"
                  .value=${e.tank_water_fill_direction??`up`}
                  @change=${e=>this._updateDefaults({tank_water_fill_direction:e.target.value})}>
                  <option value="up">Up</option>
                  <option value="down">Down</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>`)}
              ${this._row(`Tank wall color`,e.tank_water_tank_color?_`${this._colorPicker(`d-tw-wc`,e.tank_water_tank_color,e=>this._updateDefaults({tank_water_tank_color:e||void 0}),{clearTitle:`Remove (use SVG default)`,onClear:()=>this._updateDefaults({tank_water_tank_color:void 0})})}`:_`<button class="ec-lib-browse-btn" style="font-size:12px" @click=${()=>this._updateDefaults({tank_water_tank_color:`#808080`})}>+ Set wall color</button>`)}
      </div>
    `}_elemTankFerm(){let e=this._config?.defaults??{};return _`
      <div class="ec-section">
              ${this._libFillRows(`d-tf-fc`,`tank_fermenter`)}
              ${this._row(`Fill direction`,_`<select class="ec-select"
                  .value=${e.tank_fermenter_fill_direction??`up`}
                  @change=${e=>this._updateDefaults({tank_fermenter_fill_direction:e.target.value})}>
                  <option value="up">Up</option>
                  <option value="down">Down</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>`)}
              ${this._row(`Tank wall color`,e.tank_fermenter_tank_color?_`${this._colorPicker(`d-tf-wc`,e.tank_fermenter_tank_color,e=>this._updateDefaults({tank_fermenter_tank_color:e||void 0}),{clearTitle:`Remove (use SVG default)`,onClear:()=>this._updateDefaults({tank_fermenter_tank_color:void 0})})}`:_`<button class="ec-lib-browse-btn" style="font-size:12px" @click=${()=>this._updateDefaults({tank_fermenter_tank_color:`#808080`})}>+ Set wall color</button>`)}
      </div>
    `}_elemTankCone(){let e=this._config?.defaults??{};return _`
      <div class="ec-section">
              ${this._libFillRows(`d-tn-fc`,`tank_cone`)}
              ${this._row(`Fill direction`,_`<select class="ec-select"
                  .value=${e.tank_cone_fill_direction??`up`}
                  @change=${e=>this._updateDefaults({tank_cone_fill_direction:e.target.value})}>
                  <option value="up">Up</option>
                  <option value="down">Down</option>
                  <option value="left">Left</option>
                  <option value="right">Right</option>
                </select>`)}
              ${this._row(`Tank wall color`,e.tank_cone_tank_color?_`${this._colorPicker(`d-tn-wc`,e.tank_cone_tank_color,e=>this._updateDefaults({tank_cone_tank_color:e||void 0}),{clearTitle:`Remove (use SVG default)`,onClear:()=>this._updateDefaults({tank_cone_tank_color:void 0})})}`:_`<button class="ec-lib-browse-btn" style="font-size:12px" @click=${()=>this._updateDefaults({tank_cone_tank_color:`#808080`})}>+ Set wall color</button>`)}
      </div>
    `}_elemGraph(){let e=this._config?.defaults??{},t=(t,n,r,i)=>this._row(t,this._colorPicker(n,e[r],e=>this._updateDefaults({[r]:e||void 0}),{clearTitle:`Back to the shipped default`}),i);return _`
      <div class="ec-section">
        <p class="ec-hint">Applies to every graph and gauge on this dashboard. A field setting its own
          still wins, and anything left empty here falls through to the shipped default.</p>
        ${t(`Axis line`,`d-gr-ac`,`graph_axis_color`,`Also colours the tick marks on a gauge.`)}
        ${t(`Grid lines`,`d-gr-gc`,`graph_grid_color`)}
        ${t(`Zero line`,`d-gr-zc`,`graph_zero_line_color`)}
        ${t(`Empty-bar stub`,`d-gr-bc`,`graph_baseline_color`)}
        ${t(`Axis labels`,`d-gr-lc`,`graph_label_color`)}
        ${t(`Axis ticks`,`d-gr-tc`,`graph_tick_color`,`Unset it follows Axis labels.`)}
        ${this._numRow(`Label size (px)`,{value:e.graph_label_size,onChange:e=>this._updateDefaults({graph_label_size:e}),min:5,max:24,placeholder:`auto (per chart)`,hint:`Unset lets each chart keep its own natural label size.`})}
        ${t(`Unit label`,`d-gr-uc`,`graph_unit_label_color`)}
        ${t(`Legend label`,`d-gr-lgc`,`graph_legend_label_color`,`Also colours a gauge's caption.`)}
        ${t(`In-bar label`,`d-gr-blc`,`graph_bar_label_color`)}
      </div>
      <div class="ec-section">
        <div class="ec-subsection-title">Series palette</div>
        <p class="ec-hint">Colour cycle every chart draws series from, unless a field overrides it.</p>
        ${(e.graph_palette??d(`graph_palette`)??[]).map((t,n)=>_`
          <div class="ec-list-row" style="align-items:center;gap:6px;">
            <span style="font-size:11px;opacity:0.6;white-space:nowrap;width:18px;">${n+1}</span>
            <div style="flex:1;min-width:0;">
              ${this._colorPicker(`d-gr-gp${n}`,t,t=>{let r=[...e.graph_palette??d(`graph_palette`)??[]];r[n]=t??``,this._updateDefaults({graph_palette:r})},{clearable:!1})}
            </div>
            <button class="ec-btn-remove" title="Remove" @click=${()=>{let t=[...e.graph_palette??d(`graph_palette`)??[]];t.splice(n,1),this._updateDefaults({graph_palette:t.length?t:void 0})}}>✕</button>
          </div>`)}
        <button class="ec-btn-add" @click=${()=>{let t=[...e.graph_palette??d(`graph_palette`)??[]];this._updateDefaults({graph_palette:[...t,`#00d4ff`]})}}>+ Colour</button>
      </div>
    `}_elemGauge(){let e=this._config?.defaults??{},t=(t,n,r,i)=>this._row(t,this._colorPicker(n,e[r],e=>this._updateDefaults({[r]:e||void 0}),{clearTitle:`Back to the shipped default`}),i);return _`
      <div class="ec-section">
        <p class="ec-hint">Applies to every gauge on this dashboard. Track height is in px and defaults
          per type — 14 for the filled arc, 8 for the needle, 1.5 for the no-fill hairline — so setting
          one number here gives all three the same weight.</p>
        ${t(`Track`,`d-ga-tc`,`graph_gauge_track_color`,`The unfilled part of the arc.`)}
        ${this._numRow(`Track height (px)`,{value:e.graph_gauge_track_height,onChange:e=>this._updateDefaults({graph_gauge_track_height:e}),min:.5,max:60,step:.5,placeholder:`per type (14 / 8 / 1.5)`})}
        ${t(`Arc`,`d-ga-ac`,`graph_gauge_color`,`The filled arc, and the needle. Unset takes the first palette colour.`)}
        ${t(`Value text`,`d-ga-vc`,`graph_gauge_value_color`)}
        ${this._numRow(`Value size (px)`,{value:e.graph_gauge_value_size,onChange:e=>this._updateDefaults({graph_gauge_value_size:e}),min:6,max:96,step:1,placeholder:`scales with gauge`})}
        ${this._numRow(`Sweep (degrees)`,{value:e.graph_gauge_sweep,onChange:e=>this._updateDefaults({graph_gauge_sweep:e}),min:30,max:350,step:5,placeholder:`270`,hint:`How far the arc travels, centred on twelve o’clock.`})}
        ${this._row(`Tick marks`,_`<input type="checkbox" .checked=${e.graph_gauge_ticks??d(`graph_gauge_ticks`)??!1}
            @change=${e=>this._updateDefaults({graph_gauge_ticks:e.target.checked||void 0})}
          />`,`Marks around the arc. The no-fill gauge always draws its own and ignores this.`)}
      </div>
      <div class="ec-section">
        <div class="ec-subsection-title">No-fill gauge marks</div>
        <p class="ec-hint">Only Arc Gauge (Needle, no fill) reads these. Colour bands on a field still
          win over the gradient for its small marks.</p>
        ${t(`Tick gradient start`,`d-ga-ts`,`graph_gauge_tick_start_color`)}
        ${t(`Tick gradient end`,`d-ga-te`,`graph_gauge_tick_end_color`)}
        ${t(`Minor tick`,`d-ga-mi`,`graph_gauge_minor_tick_color`,`One flat colour instead of the gradient.`)}
        ${t(`Major tick`,`d-ga-ma`,`graph_gauge_major_tick_color`,`Unset, majors match the minors around them.`)}
        ${this._numRow(`Major tick height`,{value:e.graph_gauge_major_tick_height,onChange:e=>this._updateDefaults({graph_gauge_major_tick_height:e}),min:.02,max:.6,step:.01,placeholder:`from track height`,hint:`A fraction of the gauge’s radius, so marks keep their proportion when it is resized.`})}
      </div>
    `}_elemInverter(){let e=this._config?.defaults??{};return _`
      <div class="ec-section">
              ${this._row(`Line color`,this._colorPicker(`d-inv-lc`,e.inverter_line_color,e=>this._updateDefaults({inverter_line_color:e||void 0})))}
      </div>
    `}_extCardScope(e){return{root:this._extCards()[e],apply:t=>this._updateExtCard(e,t)}}_extDefaultsScope(){return{root:this._config?.extended_card_defaults,apply:e=>this._updateExtDefaults(e)}}_renderPopoverPanel(){let e=this._navPath,t=this._extCards();if(e.length===0)return _`
        <div class="ec-section-header">
          <span></span>
          <button class="ec-btn-add" @click=${this._addExtCard}>+ Popover Card</button>
        </div>
        ${t.length===0?this._emptyAdd(`No popover cards yet — add one`,()=>this._addExtCard()):t.map((e,t)=>this._itemCard({dragKey:`extcard:${t}`,icon:`mdi:picture-in-picture-bottom-right`,label:e.name??`Popover Card ${t+1}`,sub:`${e.fields.length} field${e.fields.length===1?``:`s`}`,selected:t===this._selExtCard,onClick:()=>{this._selExtCard=t,this._selExtField=-1,this._navPush(`card:${e.id}`,e.name??`Popover Card ${t+1}`)},actions:_`
                <button class="ec-btn-dup"
                  @click=${e=>{e.stopPropagation(),this._duplicateExtCard(t)}}
                  title="Duplicate card">⧉</button>
                <button class="ec-btn-remove"
                  @click=${e=>{e.stopPropagation(),this._removeExtCard(t)}}
                  title="Remove">✕</button>
              `}))}
      `;let n=this._crumbIndex(e[0].key,t);this._selExtCard=n;let r=t[n];if(!r)return this._navDeadEnd();if(e.length===1)return _`
        ${this._navMenu(I._POPOVER_CARD_SECTIONS,this._extCardScope(n))}
        ${this._renderExtFieldList(n,r)}
      `;let i=e[1].key;if(i.startsWith(`field:`)){let t=this._crumbIndex(i,r.fields);this._selExtField=t;let a=r.fields[t];if(!a)return this._navDeadEnd();if(e.length===4&&e[2].key===`fsec:series`&&e[3].key.startsWith(`egs:`)){let r=this._crumbIndex(e[3].key,a.graph_series);return this._selExtSeries=r,this._fieldSecGraphSeriesItem(n,t,a,r,!0)}if(e.length===4&&e[2].key===`fsec:options`){if(e[3].key.startsWith(`eopt:`)){let r=this._crumbIndex(e[3].key,a.options);return this._selExtOption=r,this._fieldSecOptionItem(n,t,a,r,!0)}if(e[3].key===`optlayout`)return _`
            ${this._clearOverridesBtn(I._OPTION_LAYOUT_DEF,this._fieldScope(n,t,!0))}
            <div class="ec-section">${this._optionLayoutEditor(a,this._updFor(n,t,!0),this._idFor(n,t,!0))}</div>
          `}return e.length===4&&e[2].key===`fsec:controlstyle`&&e[3].key.startsWith(`fscs:`)?this._fieldControlStyleStateSection(n,t,a,e[3].key,!0):e.length===3?this._fieldSection(n,t,a,e[2].key,!0):this._renderExtFieldPanel(n,t,a)}return this._popoverCardSection(n,r,i)}_popoverGlobalDefaults(){return this._config?_`
      <div class="ec-section">
              ${this._row(`Columns (default)`,_`<select class="ec-select"
                  .value=${String(this._config.extended_card_defaults?.columns??d(`columns`)??2)}
                  @change=${e=>this._updateExtDefaults({columns:Number(e.target.value)})}
                >
                  <option value="1">1</option>
                  <option value="2" .selected=${(this._config.extended_card_defaults?.columns??d(`columns`)??2)===2}>2</option>
                  <option value="3" .selected=${this._config.extended_card_defaults?.columns===3}>3</option>
                  <option value="4" .selected=${this._config.extended_card_defaults?.columns===4}>4</option>
                  <option value="5" .selected=${this._config.extended_card_defaults?.columns===5}>5</option>
                  <option value="6" .selected=${this._config.extended_card_defaults?.columns===6}>6</option>
                  <option value="7" .selected=${this._config.extended_card_defaults?.columns===7}>7</option>
                  <option value="8" .selected=${this._config.extended_card_defaults?.columns===8}>8</option>
                </select>`)}
              ${this._row(`Width % (default)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="20" max="100"
                  .value=${this._config.extended_card_defaults?.width==null?``:String(this._config.extended_card_defaults.width)}
                  placeholder="70"
                  @change=${e=>{let t=e.target.value;this._updateExtDefaults({width:t===``?void 0:Number(t)})}}
                />`)}`)}
              ${this._row(`Height % (default)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="10" max="100"
                  .value=${this._config.extended_card_defaults?.height==null?``:String(this._config.extended_card_defaults.height)}
                  placeholder="auto"
                  @change=${e=>{let t=e.target.value;this._updateExtDefaults({height:t===``?void 0:Number(t)})}}
                />`)}`)}
              ${this._row(`Field gap (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0"
                  .value=${this._config.extended_card_defaults?.field_gap==null?``:String(this._config.extended_card_defaults.field_gap)}
                  placeholder="8"
                  @change=${e=>{let t=e.target.value;this._updateExtDefaults({field_gap:t===``?void 0:Number(t)})}}
                />`)}`)}
              ${this._row(`Column gap (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0"
                  .value=${this._config.extended_card_defaults?.column_gap==null?``:String(this._config.extended_card_defaults.column_gap)}
                  placeholder="(from global)"
                  @change=${e=>{let t=e.target.value;this._updateExtDefaults({column_gap:t===``?void 0:Number(t)})}}
                />`)}`)}
              <div class="ec-subsection-title">Card default</div>
              <p class="ec-hint">The box every popover starts from. Popovers do not inherit <b>Mosaic Card Defaults</b> — style them here, and each popover's own <b>Card Style</b> overrides this.</p>
              ${this._copyMosaicCardStyleRow()}
              ${this._boxRows(`extd-card`,this._config.extended_card_defaults?.card??{},e=>this._updateExtDefaults({card:{...this._config.extended_card_defaults?.card,...e}}))}
              ${this._popoverDimmingRows()}
              <div class="ec-subsection-title">Label default</div>
              <p class="ec-hint">Blank text styles here still cascade from <b>Global Defaults ▸ Label Default</b> and
                <b>Value Default</b> — only the card box above does not.</p>
              ${this._textRows(`extd-lbl`,this._config.extended_card_defaults?.label??{},e=>this._updateExtDefaults({label:{...this._config.extended_card_defaults?.label,...e}}))}
              <div class="ec-subsection-title">Value default</div>
              ${this._textRows(`extd-val`,this._config.extended_card_defaults?.value??{},e=>this._updateExtDefaults({value:{...this._config.extended_card_defaults?.value,...e}}))}
      </div>
    `:_``}_copyMosaicCardStyleRow(){let e=this._config?.defaults?.card??{},t=I._COPYABLE_CARD_STYLE_KEYS.filter(t=>e[t]!==void 0);return t.length?_`
      <button class="ec-btn-add" style="width:100%;" @click=${()=>{let n=t.length;if(!window.confirm(`Copy ${n} styling value${n===1?``:`s`} from Mosaic Card Defaults?\n\n${t.join(`, `)}\n\nThis overwrites those values on the popover defaults, and is a one-off — the two do not stay linked.`))return;let r={};for(let n of t)r[n]=e[n];this._updateExtDefaults({card:{...this._config?.extended_card_defaults?.card,...r}}),this._showUndoToast(`${n} value${n===1?``:`s`} copied from Mosaic Card Defaults`)}}>⧉ Copy styling from Mosaic Card Defaults</button>
      <p class="ec-hint">Copies the whole box style — background and gradient, border colour, border, width, radius, padding, shadow, additional CSS and blur. Nothing stays linked afterwards.</p>
    `:_`<p class="ec-hint">Nothing to copy — <b>Mosaic Card Defaults</b> has no box styling set.</p>`}_popoverDimmingRows(){let e=this._config?.defaults??{},t=a(e,xe);return _`
      <div class="ec-subsection-title">Dimming</div>
      <p class="ec-hint">How far the dashboard behind a popover is dimmed while it is open. Set independently of an expanded Mosaic card.</p>
      ${this._row(`Dimming`,_`
        <select class="ec-select"
          @change=${e=>this._setPopupDimming(e.target.value,xe)}
        >
          ${t===void 0?_`<option value="" selected>Custom</option>`:E}
          ${Object.keys(O).map(e=>_`
            <option value=${e} .selected=${t===e}>${O[e].label} — ${O[e].hint}</option>`)}
        </select>`)}
      ${t===void 0?_`<p class="ec-hint">This scrim was set by hand in YAML, so no preset describes it. Picking one replaces it.</p>`:E}
    `}_popoverCardSection(e,t,n){return _`
      ${this._clearOverridesBtn(I._findDef(I._POPOVER_CARD_SECTIONS,n),this._extCardScope(e))}
      ${(()=>{switch(n){case`sec:defaults`:return this._popoverSecDefaults(e,t);case`sec:style`:return this._popoverSecStyle(e,t);case`sec:text`:return this._popoverSecText(e,t);default:return _``}})()}
    `}_popoverSecDefaults(e,t){return _`
      <div class="ec-section">
        ${this._row(`Name`,_`<input class="ec-input" type="text" .value=${t.name??``}
            @change=${t=>this._updateExtCard(e,{name:t.target.value})}
          />`)}

        ${this._row(`Columns`,_`<select class="ec-select"
            .value=${String(t.columns??d(`columns`)??2)}
            @change=${t=>this._updateExtCard(e,{columns:Number(t.target.value)})}
          >
            <option value="1">1</option>
            <option value="2" .selected=${(t.columns??d(`columns`)??2)===2}>2</option>
            <option value="3" .selected=${t.columns===3}>3</option>
            <option value="4" .selected=${t.columns===4}>4</option>
            <option value="5" .selected=${t.columns===5}>5</option>
            <option value="6" .selected=${t.columns===6}>6</option>
            <option value="7" .selected=${t.columns===7}>7</option>
            <option value="8" .selected=${t.columns===8}>8</option>
          </select>`,`How many columns this popover's fields flow into.`)}

        ${this._numRow(`Width %`,{value:t.width,onChange:t=>this._updateExtCard(e,{width:t}),min:20,max:100,placeholder:`(from defaults)`,hint:`Width as a percentage of the dashboard.`})}

        ${this._numRow(`Height %`,{value:t.height,onChange:t=>this._updateExtCard(e,{height:t}),min:10,max:100,placeholder:`auto`,hint:`Unset lets the popover size itself to its contents.`})}

        ${this._row(`Align`,_`<select class="ec-select"
            .value=${t.align??d(`align`)??`left`}
            @change=${t=>this._updateExtCard(e,{align:t.target.value})}
          >
            ${H.map(e=>_`<option value=${e} .selected=${(t.align??d(`align`)??`left`)===e}>${Nt[e]}</option>`)}
          </select>`,`Horizontal alignment of the fields inside the popover.`)}

        ${this._numRow(`Field gap (px)`,{value:t.field_gap,onChange:t=>this._updateExtCard(e,{field_gap:t}),min:0,placeholder:`(from defaults)`,hint:`Vertical space between fields.`})}

        ${this._numRow(`Column gap (px)`,{value:t.column_gap,onChange:t=>this._updateExtCard(e,{column_gap:t}),min:0,placeholder:`(from defaults)`,hint:`Horizontal space between field columns.`})}
      </div>
    `}_inheritRow(e,t,n,r){return _`
      ${this._row(e,_`<input type="checkbox" .checked=${!n}
          @change=${e=>r(e.target.checked)} />`,`Ticked, this follows the global default named below. Unticking gives it settings of its own, starting empty.`)}
      ${n?E:_`<p class="ec-hint">${t}</p>`}
    `}_popoverSecStyle(e,t){return _`
      <div class="ec-section">
        ${this._inheritRow(`Use global card style`,`Following Global Defaults ▸ Popover Card Defaults ▸ Card default.`,t.box!==void 0,t=>this._updateExtCard(e,{box:t?void 0:{}}))}
        ${t.box===void 0?E:_`
          <div class="ec-subsection-title">Box style</div>
          ${this._boxRows(`ext${e}`,t.box,t=>this._updateExtCardBox(e,t))}
        `}
      </div>
    `}_popoverSecText(e,t){return _`
      <div class="ec-section">
        ${this._inheritRow(`Use global label style`,`Following Global Defaults ▸ Popover Card Defaults ▸ Label default.`,t.label_style!==void 0,t=>this._updateExtCard(e,{label_style:t?void 0:{}}))}
        ${t.label_style===void 0?E:_`
          <div class="ec-subsection-title">Label Default</div>
          ${this._textRows(`ext${e}-ls`,t.label_style,n=>this._updateExtCard(e,{label_style:{...t.label_style,...n}}))}
        `}

        ${this._inheritRow(`Use global value style`,`Following Global Defaults ▸ Popover Card Defaults ▸ Value default.`,t.value_style!==void 0,t=>this._updateExtCard(e,{value_style:t?void 0:{}}))}
        ${t.value_style===void 0?E:_`
          <div class="ec-subsection-title">Value Default</div>
          ${this._textRows(`ext${e}-vs`,t.value_style,n=>this._updateExtCard(e,{value_style:{...t.value_style,...n}}))}
        `}
      </div>
    `}_renderExtFieldList(e,t){let n=t.fields;return _`
      <div class="ec-section ec-section--fields">
        <div class="ec-section-header">
          <span class="ec-section-title">Fields</span>
          ${this._copiedField?_`<button class="ec-btn-paste"
            @click=${()=>this._pasteField(e,!0)}
            title="Paste copied field onto this card">⎗ Field</button>`:E}
          <button class="ec-btn-add" @click=${()=>this._addExtField(e)}>+ Field</button>
        </div>
        ${this._listFilterBox(n.length)}
        ${n.length===0?this._emptyAdd(`No fields yet — add one`,()=>this._addExtField(e)):n.map((e,t)=>({f:e,efi:t})).filter(({f:e})=>{let t=this._currentListFilter();return!t||`${this._fieldName(e)} ${this._fieldSub(e)}`.toLowerCase().includes(t)}).map(({f:n,efi:r})=>this._itemCard({dragKey:`extfield:${e}:${r}`,icon:W[n.type],label:this._fieldName(n),sub:this._fieldSub(n),selected:r===this._selExtField,onClick:()=>{this._selExtField=r,this._navPush(`field:${n.id}`,`Field ${r+1}`)},actions:_`
                ${this._copiedFieldSrc?.isExt===!0&&this._copiedFieldSrc.cardId===t.id&&this._copiedFieldSrc.fieldId===n.id?_`<span class="ec-copy-badge">Copied</span>`:_`<button class="ec-btn-copy"
                      @click=${t=>{t.stopPropagation(),this._copyField(e,r,!0)}}
                      title="Copy this field">⎘</button>`}
                <button class="ec-btn-dup"
                  @click=${t=>{t.stopPropagation(),this._duplicateField(e,r,!0)}}
                  title="Duplicate field">⧉</button>
                <button class="ec-btn-remove"
                  @click=${t=>{t.stopPropagation(),this._removeExtField(e,r)}}
                  title="Remove">✕</button>
              `}))}
      </div>
    `}_extFieldHeader(e,t,n){let r=n=>this._updateExtField(e,t,n);return _`
        <div class="ec-section-header">
          <span class="ec-section-title">Field ${t+1}</span>
        </div>

        ${this._row(`Type`,_`<select class="ec-select"
            .value=${n.type===`graph`?`svg`:n.type}
            @change=${i=>{let a=i.target.value;if(v(a)){let e=he(a);if(e&&!this._confirmVariantOptionLoss(n,a,e)){i.target.value=n.type===`graph`?`svg`:n.type;return}r(this._typeChangePatch(n,a,e?k(a,e):{}))}else{if(!this._confirmTypeOptionLoss(n,a)){i.target.value=n.type===`graph`?`svg`:n.type;return}r(this._typeChangePatch(n,a)),a===`svg`&&this._openGGPicker(e,t,!0)}}}
          >
            ${It.map(e=>_`<option value=${e} .selected=${(n.type===`graph`?`svg`:n.type)===e}>${U[e]}</option>`)}
          </select>`)}

        ${v(n.type)&&te(n.type).length>1?this._row(`Variant`,_`<select class="ec-select"
            .value=${n.variant??``}
            @change=${e=>{let t=e.target.value;this._confirmVariantOptionLoss(n,n.type,t)?r(k(n.type,t)):e.target.value=n.variant??``}}
          >
            ${this._variantOptions(n.type,n.variant)}
          </select>`):E}

        ${n.type===`svg`||n.type===`graph`?this._row(`Element`,_`<div style="display:flex;gap:8px;align-items:center;">
            <span class="ec-input" style="flex:1;min-width:0;opacity:0.85;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${this._elementLabel(n)}</span>
            <button class="ec-lib-browse-btn" style="flex:0 0 auto;white-space:nowrap;" @click=${()=>this._openGGPicker(e,t,!0)}>⊞ Change type…</button>
          </div>`):E}

        ${this._row(`Display Name`,_`<input class="ec-input" type="text"
            .value=${n.display_name??``}
            placeholder="Friendly name for the field list"
            @change=${e=>{let t=e.target.value.trim();r({display_name:t===``?void 0:t})}}
          />`)}

        ${this._row(`Column`,_`<div style="display:flex;gap:4px;align-items:center">
            ${this._numWrap(_`<input class="ec-input ec-input-num-small" type="number" min="1" max="8"
              .value=${n.column==null?``:String(n.column)}
              placeholder="auto"
              title="Force this field into a specific column (1–8). Leave blank for auto flow."
              @change=${e=>{let t=e.target.value;r({column:t===``?void 0:Number(t)})}}
            />`)}
            <span style="font-size:11px;opacity:0.6">Span end (Opt)</span>
            ${this._numWrap(_`<input class="ec-input ec-input-num-small" type="number" min="2" max="8"
              .value=${n.column_end==null?``:String(n.column_end)}
              placeholder="–"
              title="Span End Column (Opt) — last column this field occupies"
              @change=${e=>{let t=e.target.value;r({column_end:t===``?void 0:Number(t)})}}
            />`)}
          </div>`)}
    `}_renderExtFieldPanel(e,t,n){return n.type===`blank`||n.type===`rule`?_`
        <div class="ec-section ec-section--fields">
          ${this._extFieldHeader(e,t,n)}
          ${this._fieldSecBlankOrRule(e,t,n,!0)}
        </div>
      `:_`
      <div class="ec-section ec-section--fields">
        ${this._extFieldHeader(e,t,n)}
        ${this._fieldSectionMenu(n,e,t,!0)}
      </div>
    `}_renderCanvasRibbonPanel(){let e=this._navPath;if(e.length===0)return this._canvasSectionMenu();if(e[0].key===`sec:bg`&&e.length===2&&e[1].key.startsWith(`cbgr:`)){let t=this._crumbIndex(e[1].key,this._config?.background?.rules);return this._selCanvasBgRule=t,this._canvasSecBgRule(t)}return this._canvasSection(e[0].key)}_canvasScope(){return{root:this._config,apply:e=>{this._config&&this._emit(z(this._config,e))}}}_canvasSectionMenu(){return this._navMenu(I._CANVAS_SECTIONS,this._canvasScope())}_canvasSection(e){return _`
      ${this._clearOverridesBtn(I._findDef(I._CANVAS_SECTIONS,e),this._canvasScope())}
      ${(()=>{switch(e){case`sec:mode`:return this._canvasSecMode();case`sec:size`:return this._canvasSecSize();case`sec:box`:return this._canvasSecBox();case`sec:bg`:return _`<div class="ec-section">${this._renderBackgroundControls()}</div>`;default:return _``}})()}
    `}_gridEntryWarning(){let e=this._config?.cards?.length??0,t=this._embCards().length;if(!e&&!t)return E;let n=[];return e&&n.push(`${e} card${e===1?``:`s`}`),t&&n.push(`${t} embedded card${t===1?``:`s`}`),_`
      <ha-alert alert-type="warning">
        Switching to Grid re-lays out ${n.join(` and `)}: each one snaps to the nearest
        grid intersection, is re-anchored to its centre, and is resized to a whole number of
        columns. Switching back to Precision does not restore the old layout — use Ctrl+Z to
        undo.
      </ha-alert>
    `}_canvasSecMode(){let e=this._config?.canvas??{},t=e.layout_mode===`grid`;return _`
      <div class="ec-section">
          <div class="ec-mode-tiles">
            <button type="button" class="ec-mode-tile${t?``:` active`}"
              @click=${()=>this._setLayoutMode(`precision`)}
            >
              <ha-icon icon="mdi:crosshairs-gps"></ha-icon>
              <span>Precision</span>
            </button>
            <button type="button" class="ec-mode-tile${t?` active`:``}"
              @click=${()=>this._setLayoutMode(`grid`)}
            >
              <ha-icon icon="mdi:grid"></ha-icon>
              <span>Grid</span>
            </button>
          </div>

          ${t?E:this._gridEntryWarning()}

          ${e.layout_mode===`grid`?_`
            ${this._row(`Grid columns`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="1"
                .value=${String(e.grid?.columns??10)}
                @change=${t=>{let n=Math.max(1,Number(t.target.value)||1);this._updateCanvas({grid:{...e.grid??{columns:10,rows:15},columns:n}})}}
              />`)}`,`How many columns the canvas is divided into.`)}

            ${this._row(`Grid rows`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="1"
                .value=${String(e.grid?.rows??15)}
                @change=${t=>{let n=Math.max(1,Number(t.target.value)||1);this._updateCanvas({grid:{...e.grid??{columns:10,rows:15},rows:n}})}}
              />`)}`,`How many rows the canvas is divided into.`)}

            ${this._row(`Card padding (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0"
                .value=${String(e.grid?.padding??0)}
                @change=${t=>{let n=Math.max(0,Number(t.target.value)||0);this._updateCanvas({grid:{...e.grid??{columns:10,rows:15},padding:n}})}}
              />`)}`,`Space left inside each grid cell around a snapped card.`)}
          `:E}
      </div>
    `}_canvasSecSize(){let e=this._config?.canvas??{};return _`
      <div class="ec-section">
          ${this._numRow(`Width (px)`,{value:e.width,onChange:e=>this._updateCanvas({width:e}),min:1,placeholder:`image width`,hint:`The coordinate space cards are positioned in. Unset uses the background image's own width.`})}

          ${this._numRow(`Height (px)`,{value:e.height,onChange:e=>this._updateCanvas({height:e}),min:1,placeholder:`from aspect`,hint:`Unset keeps the background image's aspect ratio.`})}

          ${this._row(`Fit`,_`<select class="ec-select"
              .value=${e.fit??d(`background_fit`)??`cover`}
              @change=${e=>this._updateCanvas({fit:e.target.value})}
            >
              <option value="cover" .selected=${(e.fit??d(`background_fit`)??`cover`)===`cover`}>cover</option>
              <option value="contain" .selected=${e.fit===`contain`}>contain</option>
            </select>`)}
          <p class="ec-hint">The base fit for the background image. The Background section's own "Background fit" overrides this when set.</p>

          <div class="ec-subsection-title">Extend (px)</div>

          ${this._row(`Top`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0"
              .value=${e.extend?.top==null?``:String(e.extend.top)}
              placeholder="0"
              @change=${t=>{let n=t.target.value;this._updateCanvas({extend:{...e.extend,top:n===``?void 0:Number(n)}})}}
            />`)}`,`Adds canvas beyond the background image on this side, for cards that sit off the picture.`)}

          ${this._row(`Right`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0"
              .value=${e.extend?.right==null?``:String(e.extend.right)}
              placeholder="0"
              @change=${t=>{let n=t.target.value;this._updateCanvas({extend:{...e.extend,right:n===``?void 0:Number(n)}})}}
            />`)}`,`Adds canvas beyond the background image on this side, for cards that sit off the picture.`)}

          ${this._row(`Bottom`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0"
              .value=${e.extend?.bottom==null?``:String(e.extend.bottom)}
              placeholder="0"
              @change=${t=>{let n=t.target.value;this._updateCanvas({extend:{...e.extend,bottom:n===``?void 0:Number(n)}})}}
            />`)}`,`Adds canvas beyond the background image on this side, for cards that sit off the picture.`)}

          ${this._row(`Left`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0"
              .value=${e.extend?.left==null?``:String(e.extend.left)}
              placeholder="0"
              @change=${t=>{let n=t.target.value;this._updateCanvas({extend:{...e.extend,left:n===``?void 0:Number(n)}})}}
            />`)}`,`Adds canvas beyond the background image on this side, for cards that sit off the picture.`)}
      </div>
    `}_canvasSecBox(){let e=this._config?.canvas??{};return _`
      <div class="ec-section">
          ${this._boxRows(`cv`,e.box??{},t=>this._updateCanvas({box:{...e.box,...t}}),!0,`Rounds the corners of the canvas and the card itself. Leave blank to use the theme's radius.`)}
      </div>
    `}static _bgMethod(e){return e.source===`single`?`single`:e.source===`state`?`state`:`daynight`}_setBgMethod(e){let t=this._config?.background??{};if(I._bgMethod(t)===e)return;let n=e===`single`?`single`:e===`state`?`state`:`auto`;this._updateBackground({source:n})}_renderBackgroundControls(){if(!this._config)return _``;let e=this._config.background??{},t=e.source??`auto`,n=I._bgMethod(e),r=e.rules??[],i=e=>this._updateBackground({rules:e.length?e:void 0});return _`
          <div class="ec-subsection-title">Background</div>

          <div class="ec-mode-tiles">
            <button type="button" class="ec-mode-tile${n===`single`?` active`:``}"
              @click=${()=>this._setBgMethod(`single`)}>
              <ha-icon icon="mdi:image-outline"></ha-icon>
              <span>Single Image</span>
            </button>
            <button type="button" class="ec-mode-tile${n===`daynight`?` active`:``}"
              @click=${()=>this._setBgMethod(`daynight`)}>
              <ha-icon icon="mdi:theme-light-dark"></ha-icon>
              <span>Day / Night</span>
            </button>
            <button type="button" class="ec-mode-tile${n===`state`?` active`:``}"
              @click=${()=>this._setBgMethod(`state`)}>
              <ha-icon icon="mdi:image-multiple-outline"></ha-icon>
              <span>State Entity</span>
            </button>
          </div>
          <p class="ec-hint">${n===`single`?`One fixed background image.`:n===`daynight`?`Two sets of images — one for day, one for night — with an EV variant per set.`:`One image per entity state. Nothing matching paints no background, so cover every state you care about.`}</p>

          ${n===`single`?_`
            ${this._row(`Image path`,_`<div style="display:flex;gap:4px;align-items:center;">
                <input class="ec-input" type="text" style="flex:1;min-width:0;"
                  .value=${e.url??``}
                  placeholder="/local/image.png or https://…"
                  @change=${e=>this._updateBackground({url:e.target.value.trim()||void 0})}
                />
                ${this._imagePickBtn(e=>this._updateBackground({url:e}))}
              </div>`,`The image drawn behind the whole canvas.`)}
          `:E}

          ${n===`state`?_`
            ${this._entitySelector({entity:e.entity,onEntity:e=>this._updateBackground({entity:e||void 0})})}
            <div class="ec-subsection-title">Rules</div>
            ${r.length===0?this._emptyAdd(`No rules yet — add one`,()=>i([...r,{}])):r.map((e,t)=>this._itemCard({icon:e.url?`mdi:image-check-outline`:`mdi:image-off-outline`,label:I._bgRuleName(e,t),sub:I._bgRuleSub(e),selected:t===this._selCanvasBgRule,onClick:()=>{this._selCanvasBgRule=t,this._navPush(`cbgr:${t}`,I._bgRuleName(e,t))},actions:_`
                    <button class="ec-btn-remove" title="Remove rule"
                      @click=${e=>{e.stopPropagation(),i(r.filter((e,n)=>n!==t))}}>✕</button>
                  `}))}
            <div style="display:flex;gap:6px;margin-top:6px;">
              <button class="ec-btn-add" @click=${()=>i([...r,{}])}>+ Rule</button>
            </div>
            <p class="ec-hint">Each rule stands alone — one state value, one image. A value matches the state as text, as a number (<code>21</code> matches <code>21.0</code>) or as a boolean (<code>true</code> matches <code>on</code>).</p>
          `:E}

          ${n===`daynight`?_`
          ${this._row(`Source`,_`<select class="ec-select"
              .value=${t}
              @change=${e=>this._updateBackground({source:e.target.value})}
            >
              <option value="auto" .selected=${t===`auto`}>auto (sun)</option>
              <option value="day" .selected=${t===`day`}>day</option>
              <option value="night" .selected=${t===`night`}>night</option>
              <option value="entity" .selected=${t===`entity`}>entity</option>
            </select>`)}

          ${t===`auto`||t===void 0?this._entitySelector({label:`Sun entity`,entity:e.sun_entity,onEntity:e=>this._updateBackground({sun_entity:e}),attribute:e.sun_attribute,onAttribute:e=>this._updateBackground({sun_attribute:e})}):E}

          ${t===`entity`?this._entitySelector({label:`Mode entity`,entity:e.mode_entity,onEntity:e=>this._updateBackground({mode_entity:e}),attribute:e.mode_attribute,onAttribute:e=>this._updateBackground({mode_attribute:e})}):E}

          ${this._numRow(`EV count`,{value:this._config.ev_count,onChange:e=>this._emit({...this._config,ev_count:e}),min:0,placeholder:`0`})}

          <div class="ec-subsection-title">Images</div>
          <p class="ec-hint">One Day and one Night image per EV variant — raising EV count adds rows.</p>

          ${(()=>{let t=Math.max(0,this._config?.ev_count??0),n=Array.from({length:t+1},(e,t)=>String(t));return[`day`,`night`].map(t=>_`
              <div class="ec-subsection-title ec-subsection-title--minor">${t}</div>
              ${n.map(n=>this._row(`${t} / ${n} EV`,_`<div style="display:flex;gap:4px;align-items:center;">
                  <input class="ec-input" type="text" style="flex:1;min-width:0;"
                    .value=${e.images?.[t]?.[n]??``}
                    placeholder="/local/image.png or https://…"
                    @change=${e=>this._setBgImage(t,n,e.target.value)}
                  />
                  ${this._imagePickBtn(e=>this._setBgImage(t,n,e))}
                </div>`))}
            `)})()}
          `:E}

          ${this._row(`Background fit`,_`<select class="ec-select"
              .value=${e.fit??d(`background_fit`)??`cover`}
              @change=${e=>this._updateBackground({fit:e.target.value})}
            >
              <option value="cover" .selected=${(e.fit??d(`background_fit`)??`cover`)===`cover`}>cover</option>
              <option value="contain" .selected=${e.fit===`contain`}>contain</option>
            </select>`)}
          <p class="ec-hint">Overrides the Canvas Size section's "Fit" when set. Leave unset to use that value.</p>
    `}_canvasSecBgRule(e){let t=this._config?.background??{},n=t.rules??[],r=n[e];if(!r)return this._navDeadEnd();let i=t=>this._updateBackground({rules:n.map((n,r)=>r===e?{...n,...t}:n)}),a=t.entity?this.hass?.states[t.entity]?.state:void 0;return _`
      <div class="ec-section">
        ${this._row(`Value`,_`<input class="ec-input" type="text"
            .value=${r.value??``}
            placeholder=${a??`e.g. on, 21, heat`}
            @change=${e=>i({value:e.target.value.trim()||void 0})}
          />`,`The entity state this rule matches. Text, a number, or a boolean.`)}
        ${a==null?E:_`<p class="ec-hint">${t.entity} is currently <b>${a}</b>.</p>`}
        ${this._row(`Image path`,_`<div style="display:flex;gap:4px;align-items:center;">
            <input class="ec-input" type="text" style="flex:1;min-width:0;"
              .value=${r.url??``}
              placeholder="/local/image.png or https://…"
              @change=${e=>i({url:e.target.value.trim()||void 0})}
            />
            ${this._imagePickBtn(e=>i({url:e}))}
          </div>`,`Shown while the state matches. Leave blank to skip this rule.`)}
      </div>
    `}_renderTemplatesRibbonPanel(){let e=this._navPath;return e.length===0?this._navMenu(I._TEMPLATE_SECTIONS):e[0].key===`sec:import`?this._templatesSecImport():e[0].key===`sec:varexport`?this._templatesSecVariantExport():e[0].key===`sec:varimport`?this._templatesSecVariantImport():e[0].key===`sec:export`?this._templatesSecExport():(console.warn(`[mosaic-canvas-card] Templates panel: unknown section key "${e[0].key}"`),this._navDeadEnd(`This editor screen is unavailable — press Back to recover.`))}_templatesSecVariantExport(){let e=this._config?.defaults?.control_variants??{},t=Object.values(e).reduce((e,t)=>e+(t?.length??0),0);return _`
      <div class="ec-section">
        <p class="ec-hint">
          Exports only the custom control variants built in <b>Settings ▸ Global Defaults ▸ Control Default ▸ Variant Builder</b> —
          not the card layout. The file uses the same shape as Mosaic's built-in variant registry.
        </p>
        ${t===0?_`<p class="ec-empty">No custom variants to export.</p>`:_`
            ${this._row(`Name`,_`<input class="ec-input" type="text"
                .value=${this._templateName}
                placeholder="My Control Variants"
                @input=${e=>{this._templateName=e.target.value}}
              />`)}
            <p class="ec-hint">${t} variant${t===1?``:`s`} across ${Object.keys(e).length} control type${Object.keys(e).length===1?``:`s`}.</p>
            <button class="ec-btn-add" style="width:100%;"
              @click=${()=>dt(ut(e,this._templateName||`Mosaic Control Variants`))}
            >⬇ Download control variants</button>
          `}
      </div>
    `}_templatesSecVariantImport(){return this._config?_`
      <div class="ec-section">
        <p class="ec-hint">
          Merges variants from a file into this card. Unlike <b>Import Template</b>, this
          <b>does not touch your layout</b> — it only adds control variants. An incoming variant whose
          id is already used is imported under a new id, so nothing is overwritten.
        </p>
        <input type="file" accept=".json,application/json" style="display:none" id="ec-variant-import"
          @change=${e=>{let t=e.target.files?.[0];if(e.target.value=``,!t||!this._config)return;let n=new FileReader;n.onload=e=>{let{pack:t,error:n}=ft(e.target?.result);if(n||!t){this._variantImportError=n??`Unknown error.`;return}let{merged:r,added:i,renamed:a}=mt(this._config?.defaults?.control_variants??{},t);if(i===0){this._variantImportError=`That file contained no control variants.`;return}let o=a>0?`Import ${i} variant(s) from "${t.name}"?\n\n${a} had an id already in use and will be imported under a new id.`:`Import ${i} variant(s) from "${t.name}"?`;window.confirm(o)&&(this._variantImportError=``,this._updateDefaults({control_variants:r}),ne(r))},n.readAsText(t)}}
        />
        <button class="ec-btn-add" style="width:100%;"
          @click=${()=>this.shadowRoot?.querySelector(`#ec-variant-import`)?.click()}
        >⬆ Import from file</button>
        ${this._variantImportError?_`<p style="color:#f44;font-size:12px;margin:6px 0 0;">${this._variantImportError}</p>`:E}
      </div>
    `:_``}_templatesSecExport(){return this._config?_`
      <div class="ec-section">
          ${this._row(`Name`,_`<input class="ec-input" type="text"
              .value=${this._templateName}
              placeholder="My Mosaic Dashboard"
              @input=${e=>{this._templateName=e.target.value}}
            />`)}
          ${this._row(`Include entities`,_`<input type="checkbox" .checked=${this._templateIncludeEntities}
              @change=${e=>{this._templateIncludeEntities=e.target.checked}}
            />`)}
          ${this._templateIncludeEntities?E:_`<p class="ec-hint">Entity, device and area references are removed from the file, so the
                template can be shared — whoever imports it picks their own entities. References to this
                card's Virtuals are kept.</p>`}
          <button class="ec-btn-add" style="width:100%;margin-bottom:12px;"
            @click=${()=>{this._config&&st(ot(this._config,this._templateName||`Mosaic Canvas Template`,{includeEntities:this._templateIncludeEntities}))}}
          >⬇ Download template</button>
      </div>
    `:_``}_templatesSecImport(){return this._config?_`
      <div class="ec-section">
          <p style="font-size:12px;color:#4a8aaa;margin:0 0 8px;">
            Importing will replace the entire card configuration.
          </p>
          <input type="file" accept=".json,application/json"
            style="display:none"
            id="ec-template-import"
            @change=${e=>{let t=e.target.files?.[0];if(!t||!this._config)return;let n=new FileReader;n.onload=e=>{let{template:t,error:n}=ct(e.target?.result);n||!t?this._templateError=n??`Unknown error.`:window.confirm(`Import "${t.name}"?\n\nThis will replace your entire card configuration.`)&&(this._templateError=``,this._emit(lt(t,this._config.type)))},n.readAsText(t),e.target.value=``}}
          />
          <button class="ec-btn-add" style="width:100%;"
            @click=${()=>{this.shadowRoot?.querySelector(`#ec-template-import`)?.click()}}
          >⬆ Import from file</button>
          ${this._templateError?_`<p style="color:#f44;font-size:12px;margin:6px 0 0;">${this._templateError}</p>`:E}
      </div>
    `:_``}_virtualSectionDefs(e){let t=[{key:`sec:defaults`,label:`Virtual Defaults`,hint:`Name, operation, unit`,icon:`mdi:tune`,paths:[`name`,`op`,`unit`]}];return e.op===`time_until`?(t.push({key:`sec:tu`,label:`Time Until Settings`,hint:`Mode, entities, capacity, labels`,icon:`mdi:progress-clock`,paths:[`mode`,`value_entity`,`pct_entity`,`rate_entity`,`power_entity`,`rate_unit_override`,`recalc_above`,`recalc_below`,`capacity_entity`,`capacity`,`capacity_kwh`,`label_max`,`label_full`,`label_min`,`label_empty`]}),t.push({key:`sec:trig`,label:`Extra Triggers`,hint:`Up to 2 labelled thresholds`,icon:`mdi:flag-outline`,paths:[`triggers`]})):e.op===`statistic`&&(t.push({key:`sec:value`,label:`Value`,hint:`Source entity + attribute`,icon:`mdi:database-outline`,paths:[`entity`,`attribute`]}),t.push({key:`sec:stats`,label:`HA Statistics`,hint:`Period, stat type, advanced characteristic`,icon:`mdi:chart-box-outline`,paths:I._STAT_PATHS})),t}_virtualScope(e){return{root:this._virtuals()[e],apply:t=>this._updateVirtual(e,t)}}_renderVirtualsRibbonPanel(){let e=this._navPath,t=this._virtuals();if(e.length===0)return _`
        <div class="ec-section-header">
          <span></span>
          <div style="display:flex;gap:4px;">
            ${this._virtualClipboard?_`<button class="ec-btn-add" @click=${this._pasteVirtual} title="Paste virtual">⎘ Paste</button>`:E}
            <button class="ec-btn-add" @click=${this._addVirtual}>+ Virtual</button>
          </div>
        </div>
        ${t.length===0?this._emptyAdd(`No virtuals yet — add one`,()=>this._addVirtual()):t.map((e,t)=>this._itemCard({dragKey:`virt:${t}`,icon:e.op===`time_until`?`mdi:progress-clock`:`mdi:memory`,label:e.name||e.id,sub:I._VIRTUAL_OPS.find(t=>t.value===e.op)?.label??e.op,selected:t===this._selVirtual,onClick:()=>{this._selVirtual=t,this._navPush(`virt:${e.id}`,e.name||e.id)},actions:_`
                <button class="ec-btn-remove"
                  @click=${e=>{e.stopPropagation(),this._copyVirtual(t)}}
                  title="Copy">⎘</button>
                <button class="ec-btn-dup"
                  @click=${e=>{e.stopPropagation(),this._duplicateVirtual(t)}}
                  title="Duplicate virtual">⧉</button>
                <button class="ec-btn-remove"
                  @click=${e=>{e.stopPropagation(),this._removeVirtual(t)}}
                  title="Remove">✕</button>
              `}))}
      `;let n=this._crumbIndex(e[0].key,t);this._selVirtual=n;let r=t[n];if(!r)return this._navDeadEnd();if(e.length===1)return _`
        ${this._navMenu(this._virtualSectionDefs(r),this._virtualScope(n))}
        ${r.op===`time_until`||r.op===`statistic`?E:_`
          <div class="ec-subsection-title">Inputs (in order) — drag to reorder</div>
          ${r.inputs.length===0?this._emptyAdd(`No inputs yet — add one`,()=>this._addVirtualInput(n)):r.inputs.map((e,t)=>this._itemCard({dragKey:`vin:${n}:${t}`,icon:`mdi:import`,label:e||`Input ${t+1}`,sub:e?`Input ${t+1}`:`No entity selected`,selected:t===this._selVirtualInput,onClick:()=>{this._selVirtualInput=t,this._navPush(`vin:${t}`,e||`Input ${t+1}`)},actions:_`
                  <button class="ec-btn-dup"
                    @click=${e=>{e.stopPropagation(),this._duplicateVirtualInput(n,t)}}
                    title="Duplicate input">⧉</button>
                  <button class="ec-btn-remove"
                    @click=${e=>{e.stopPropagation(),this._removeVirtualInput(n,t)}}
                    title="Remove input">✕</button>
                `}))}
          <button class="ec-btn-add" style="margin-top:4px;"
            @click=${()=>this._addVirtualInput(n)}>+ Input</button>
        `}
      `;let i=e[1].key;if(i.startsWith(`vin:`)){let e=this._crumbIndex(i,r.inputs);return this._selVirtualInput=e,this._virtualSecInput(n,e)}if(e.length===3&&i===`sec:trig`&&e[2].key.startsWith(`trig:`)){let t=this._crumbIndex(e[2].key,r.triggers);return this._selTrigger=t,this._virtualSecTriggerItem(n,t)}return this._virtualSection(n,r,i)}_virtualSecInput(e,t){let n=this._virtuals()[e],r=n?.inputs[t];return!n||r===void 0?this._navDeadEnd():_`
      <div class="ec-section">
          ${this._row(`Entity`,_`<ha-entity-picker
              .hass=${this.hass}
              .value=${r}
              allow-custom-entity
              @value-changed=${n=>this._updateVirtualInput(e,t,n.detail.value)}
            ></ha-entity-picker>`,`An entity feeding this virtual entity's calculation.`)}
      </div>
    `}_virtualSection(e,t,n){return _`
      ${this._clearOverridesBtn(I._findDef(this._virtualSectionDefs(t),n),this._virtualScope(e))}
      ${this._virtualSectionBody(e,t,n)}
    `}_virtualSectionBody(e,t,n){return n===`sec:defaults`?this._virtualSecDefaults(e,t):n===`sec:tu`?this._virtualSecTu(e,t):n===`sec:trig`?this._virtualSecTrig(e,t):n===`sec:value`?this._virtualSecValue(e,t):n===`sec:stats`?this._virtualSecStats(e,t):_``}_virtualSecValue(e,t){return _`
      <div class="ec-section">
          ${this._entitySelector({entity:t.entity,onEntity:t=>this._updateVirtual(e,{entity:t}),attribute:t.attribute,onAttribute:t=>this._updateVirtual(e,{attribute:t})})}
      </div>
    `}_virtualSecStats(e,t){return _`
      <div class="ec-section">
          <div class="ec-subsection-title">HA Statistics integration</div>
          <p class="ec-hint">For advanced statistics (median, std dev, percentile, etc.) configure a Statistics integration sensor in HA and point the Value entity at it.</p>
          ${this._row(`Period`,_`<select class="ec-select"
              .value=${t.stat_period??``}
              @change=${n=>{let r=n.target.value,i=[`last_n_minutes`,`last_n_hours`,`last_n_days`,`last_n_months`].includes(r);this._updateVirtual(e,{stat_period:r||void 0,stat_period_n:i?t.stat_period_n??void 0:void 0,stat_period_start:r===`custom`?t.stat_period_start??void 0:void 0,stat_period_end:r===`custom`?t.stat_period_end??void 0:void 0})}}
            >
              <option value="">Live state (no stats)</option>
              ${this._statPeriodGroups(t.stat_period,!0)}
            </select>`)}
          ${[`last_n_minutes`,`last_n_hours`,`last_n_days`,`last_n_months`].includes(t.stat_period)?this._row(t.stat_period===`last_n_minutes`?`Number of minutes`:t.stat_period===`last_n_hours`?`Number of hours`:t.stat_period===`last_n_days`?`Number of days`:`Number of months`,this._numWrap(_`<input type="number" class="ec-input ec-input-num" min="1" step="1"
              .value=${String(t.stat_period_n??``)}
              placeholder="e.g. 3"
              @change=${t=>{let n=parseInt(t.target.value,10);this._updateVirtual(e,{stat_period_n:isNaN(n)||n<1?void 0:n})}}
            />`)):E}
          ${t.stat_period===`custom`?_`
            ${this._row(`Start`,_`<input type="datetime-local" class="ec-input"
              .value=${t.stat_period_start??``}
              @change=${t=>this._updateVirtual(e,{stat_period_start:t.target.value||void 0})}
            />`)}
            ${this._row(`End`,_`<input type="datetime-local" class="ec-input"
              .value=${t.stat_period_end??``}
              @change=${t=>this._updateVirtual(e,{stat_period_end:t.target.value||void 0})}
            />`)}
          `:E}
          ${t.stat_period?this._row(`Stat type`,_`<select class="ec-select"
              .value=${t.stat_type??d(`stat_type`)??`sum`}
              @change=${t=>this._updateVirtual(e,{stat_type:t.target.value})}
            >
              <option value="sum"        .selected=${(t.stat_type??d(`stat_type`)??`sum`)===`sum`}>Sum (total)</option>
              <option value="difference" .selected=${t.stat_type===`difference`}>Difference (end − start)</option>
              <option value="mean"       .selected=${t.stat_type===`mean`}>Mean (average)</option>
              <option value="max"        .selected=${t.stat_type===`max`}>Maximum</option>
              <option value="min"        .selected=${t.stat_type===`min`}>Minimum</option>
              <option value="count"      .selected=${t.stat_type===`count`}>Count (recorder records)</option>
              <option value="range"      .selected=${t.stat_type===`range`}>Range (max − min)</option>
            </select>`):E}
          ${t.stat_type===`count`?_`<p class="ec-hint">Counts the statistics records Home Assistant
            holds for the window, and the recorder's resolution changes with the window's length — the same
            sensor gives 12 records for the last hour (five-minute records) and 1 for today (a daily one).
            It answers "how much statistics data is there", not "how many times did this happen".</p>`:E}

          ${this._row(`Adv statistics mode (opt)`,_`<select class="ec-select"
              .value=${t.stat_characteristic??``}
              @change=${t=>{let n=t.target.value;this._updateVirtual(e,{stat_characteristic:n||void 0})}}
            >
              <option value="">— none —</option>
              ${[`Averages`,`Extremes`,`Spread`,`Change`,`Sums`,`Counts`,`Timestamps`].map(e=>_`
                <optgroup label="${e}">
                  ${At.filter(t=>t.group===e).map(e=>_`
                    <option value=${e.value} .selected=${t.stat_characteristic===e.value}>
                      ${e.label}${e.binary?` ✦`:``}
                    </option>`)}
                </optgroup>`)}
            </select>`)}
          <p class="ec-hint" style="margin-top:2px">✦ also valid for binary sensors</p>
          ${t.stat_characteristic===`percentile`?this._numRow(`Percentile (1–99)`,{value:t.stat_percentile,onChange:t=>this._updateVirtual(e,{stat_percentile:t}),min:1,max:99,placeholder:`50`}):E}
          ${this._numRow(`Max age (hours)`,{value:t.stat_max_age_hours,onChange:t=>this._updateVirtual(e,{stat_max_age_hours:t}),min:1,placeholder:`(none)`})}
          ${this._numRow(`Sampling size`,{value:t.stat_sampling_size,onChange:t=>this._updateVirtual(e,{stat_sampling_size:t}),min:1,placeholder:`(none)`})}
          ${t.stat_characteristic&&t.entity?_`
            <div class="ec-stat-yaml">
              <div class="ec-stat-yaml-header">
                <span>HA configuration.yaml</span>
                <button class="ec-btn-copy" title="Copy YAML"
                  @click=${()=>{let e=kt(t.entity,t.stat_characteristic,t.stat_max_age_hours,t.stat_sampling_size,t.stat_percentile);navigator.clipboard.writeText(e)}}>⎘ Copy</button>
              </div>
              <pre class="ec-stat-yaml-code">${kt(t.entity,t.stat_characteristic,t.stat_max_age_hours,t.stat_sampling_size,t.stat_percentile)}</pre>
            </div>
          `:E}
      </div>
    `}_virtualSecDefaults(e,t){return _`
      <div class="ec-section">
              ${this._row(`Name`,_`<input class="ec-input" type="text" .value=${t.name}
                  @change=${t=>this._updateVirtual(e,{name:t.target.value})}
                />`,`Names this virtual entity wherever it can be picked.`)}

              ${this._row(`Operation`,_`<select class="ec-select"
                  .value=${t.op}
                  @change=${t=>this._updateVirtual(e,{op:t.target.value})}
                >
                  ${I._VIRTUAL_OPS.map(e=>_`<option value=${e.value} .selected=${t.op===e.value}>${e.label}</option>`)}
                </select>`,`How the input entities are combined into one value.`)}

              ${t.op===`time_until`?E:this._row(`Unit override`,_`<input class="ec-input" type="text" .value=${t.unit??``}
                  placeholder="(from inputs[0])"
                  @change=${t=>{let n=t.target.value;this._updateVirtual(e,{unit:n||void 0})}}
                />`,`Shown after the value. Unset uses the first input entity's unit.`)}
      </div>
    `}_virtualSecTu(e,t){return _`
      <div class="ec-section">
                ${this._row(`Mode`,_`<select class="ec-select"
                    .value=${t.mode??d(`virtual_mode`)??`percent`}
                    @change=${t=>this._updateVirtual(e,{mode:t.target.value})}
                  >
                    <option value="percent"  .selected=${(t.mode??d(`virtual_mode`)??`percent`)===`percent`}>% based</option>
                    <option value="absolute" .selected=${t.mode===`absolute`}>Absolute value</option>
                  </select>`)}

                ${this._row((t.mode??d(`virtual_mode`)??`percent`)===`percent`?`% entity`:`Current value entity`,_`<ha-entity-picker
                    .hass=${this.hass}
                    .value=${t.value_entity??t.pct_entity??``}
                    allow-custom-entity
                    @value-changed=${t=>this._updateVirtual(e,{value_entity:t.detail.value||void 0,pct_entity:void 0})}
                  ></ha-entity-picker>`)}

                ${this._row(`Rate entity`,_`<ha-entity-picker
                    .hass=${this.hass}
                    .value=${t.rate_entity??t.power_entity??``}
                    allow-custom-entity
                    @value-changed=${t=>this._updateVirtual(e,{rate_entity:t.detail.value||void 0,power_entity:void 0})}
                  ></ha-entity-picker>`)}

                ${this._row(`Rate unit override`,_`<input class="ec-input" type="text"
                    .value=${t.rate_unit_override??``}
                    placeholder="auto-detect from entity"
                    @change=${t=>{let n=t.target.value;this._updateVirtual(e,{rate_unit_override:n||void 0})}}
                  />`)}
                <p class="ec-hint">Auto-detected from the rate entity; only set this if auto-detection fails.</p>

                ${this._row(`Recalc above (rate)`,this._numWrap(_`<input class="ec-input ec-input-num" type="number" step="any"
                    .value=${t.recalc_above==null?``:String(t.recalc_above)}
                    placeholder="e.g. 100"
                    @change=${t=>{let n=parseFloat(t.target.value);this._updateVirtual(e,{recalc_above:Number.isFinite(n)?n:void 0})}}
                  />`))}

                ${this._row(`Recalc below (rate)`,this._numWrap(_`<input class="ec-input ec-input-num" type="number" step="any"
                    .value=${t.recalc_below==null?``:String(t.recalc_below)}
                    placeholder="e.g. -160"
                    @change=${t=>{let n=parseFloat(t.target.value);this._updateVirtual(e,{recalc_below:Number.isFinite(n)?n:void 0})}}
                  />`))}
                <p class="ec-hint">Only recompute Time Until when the raw rate reading is above and/or below these (signed, in the rate entity's units). Inside the band the last value is frozen. Leave blank to always recalculate.</p>

                ${this._row(`Capacity entity`,_`<ha-entity-picker
                    .hass=${this.hass}
                    .value=${t.capacity_entity??``}
                    allow-custom-entity
                    @value-changed=${t=>this._updateVirtual(e,{capacity_entity:t.detail.value||void 0})}
                  ></ha-entity-picker>`)}

                ${this._row(`Capacity (Manual)`,this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="0" step="0.1"
                    .value=${String(t.capacity??t.capacity_kwh??``)}
                    placeholder="e.g. 13.5"
                    @change=${t=>{let n=parseFloat(t.target.value);this._updateVirtual(e,{capacity:Number.isFinite(n)?n:void 0,capacity_kwh:void 0})}}
                  />`))}

                ${this._row(`Maximum label`,_`<input class="ec-input" type="text"
                    .value=${t.label_max??t.label_full??``}
                    placeholder="Full"
                    @change=${t=>{let n=t.target.value;this._updateVirtual(e,{label_max:n||void 0,label_full:void 0})}}
                  />`)}

                ${this._row(`Minimum label`,_`<input class="ec-input" type="text"
                    .value=${t.label_min??t.label_empty??``}
                    placeholder="Empty"
                    @change=${t=>{let n=t.target.value;this._updateVirtual(e,{label_min:n||void 0,label_empty:void 0})}}
                  />`)}
      </div>
    `}_virtualSecTrig(e,t){return _`
      ${(t.triggers??[]).length===0?this._emptyAdd(`No extra triggers yet — add one`,()=>{let n=[...t.triggers??[],{value:20,label:`Reserve`}];this._updateVirtual(e,{triggers:n})}):(t.triggers??[]).map((n,r)=>this._itemCard({dragKey:`trig:${e}:${r}`,icon:`mdi:flag-outline`,label:n.label||`Trigger ${r+1}`,sub:`${n.percent??n.value}${(t.mode??d(`virtual_mode`)??`percent`)===`percent`?`%`:``}`,selected:r===this._selTrigger,onClick:()=>{this._selTrigger=r,this._navPush(`trig:${r}`,n.label||`Trigger ${r+1}`)},actions:_`
              ${(t.triggers??[]).length<2?_`<button class="ec-btn-dup" title="Duplicate trigger"
                @click=${t=>{t.stopPropagation(),this._duplicateTrigger(e,r)}}>⧉</button>`:E}
              <button class="ec-btn-remove" title="Remove trigger"
                @click=${n=>{n.stopPropagation();let i=(t.triggers??[]).filter((e,t)=>t!==r);this._updateVirtual(e,{triggers:i.length?i:void 0})}}>✕</button>
            `}))}
      ${(t.triggers??[]).length<2?_`
        <button class="ec-btn-add" style="margin-top:6px"
          @click=${()=>{let n=[...t.triggers??[],{value:20,label:`Reserve`}];this._updateVirtual(e,{triggers:n})}}>+ Trigger</button>
      `:E}
      <p class="ec-hint" style="margin-top:10px">Auto-switches to the nearest trigger ahead in the current direction.</p>
    `}_virtualSecTriggerItem(e,t){let n=this._virtuals()[e],r=n?.triggers?.[t];return!n||!r?this._navDeadEnd():_`
      <div class="ec-section">
          ${this._row((n.mode??d(`virtual_mode`)??`percent`)===`percent`?`Percent`:`Value`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number"
              step="${(n.mode??d(`virtual_mode`)??`percent`)===`percent`?`1`:`any`}"
              .value=${String(r.percent??r.value)}
              @change=${i=>{let a=parseFloat(i.target.value),o=[...n.triggers??[]];o[t]={...o[t],value:Number.isFinite(a)?a:r.value},this._updateVirtual(e,{triggers:o})}}
            />`)}`)}
          ${this._row(`Label`,_`<input class="ec-input" type="text" .value=${r.label}
              placeholder="Label"
              @change=${r=>{let i=[...n.triggers??[]];i[t]={...i[t],label:r.target.value},this._updateVirtual(e,{triggers:i})}}
            />`)}
      </div>
    `}_zoneScope(e){return{root:this._zones()[e],apply:t=>this._updateZone(e,t)}}_renderZonesRibbonPanel(){let e=this._navPath,t=this._zones();if(e.length===0)return _`
        <p style="font-size:12px;color:#4a8aaa;margin:0 0 8px;">
          Invisible hotspot regions that trigger actions when tapped. Drag the dashed handles in the preview to reposition.
        </p>
        <div class="ec-section-header">
          <span></span>
          <button class="ec-btn-add" @click=${this._addZone}>+ Clickable Zone</button>
        </div>
        ${t.length===0?this._emptyAdd(`No clickable zones yet — add one`,()=>this._addZone()):t.map((e,t)=>this._itemCard({dragKey:`zone:${t}`,icon:`mdi:gesture-tap-box`,label:e.name??e.id,sub:`${e.width}×${e.height}px`,selected:t===this._selZone,onClick:()=>{this._selZone=t,this._navPush(`zone:${e.id}`,e.name??e.id)},actions:_`
                <button class="ec-btn-dup"
                  @click=${e=>{e.stopPropagation(),this._duplicateZone(t)}}
                  title="Duplicate zone">⧉</button>
                <button class="ec-btn-remove"
                  @click=${e=>{e.stopPropagation(),this._removeZone(t)}}
                  title="Remove">✕</button>
              `}))}
      `;let n=this._crumbIndex(e[0].key,t);this._selZone=n;let r=t[n];if(!r)return this._navDeadEnd();if(e.length===1)return this._navMenu(I._ZONE_SECTIONS,this._zoneScope(n));let i=this._clearOverridesBtn(I._findDef(I._ZONE_SECTIONS,e[1].key),this._zoneScope(n));return e[1].key===`sec:actions`?_`${i}${this._zoneSecActions(n,r)}`:_`${i}${this._zoneSecDefaults(n,r)}`}_zoneSecDefaults(e,t){let{totalW:n,totalH:r}=y(this._config);return _`
      <div class="ec-section">
              ${this._row(`Name`,_`<input class="ec-input" type="text" .value=${t.name??``}
                  @change=${t=>this._updateZone(e,{name:t.target.value||void 0})}
                />`)}

              ${this._row(`X (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number"
                  .value=${String(Math.round(t.position.x*n))}
                  @change=${r=>this._updateZone(e,{position:{...t.position,x:Number(r.target.value)/n}})}
                />`)}`,`Distance from the left edge of the canvas to the zone's anchor point.`)}

              ${this._row(`Y (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number"
                  .value=${String(Math.round(t.position.y*r))}
                  @change=${n=>this._updateZone(e,{position:{...t.position,y:Number(n.target.value)/r}})}
                />`)}`,`Distance from the top edge of the canvas to the zone's anchor point.`)}

              ${this._row(`Anchor`,_`<select class="ec-select"
                  .value=${t.anchor??d(`anchor`)??`top-left`}
                  @change=${t=>this._updateZone(e,{anchor:t.target.value})}
                >
                  ${jt.map(e=>_`<option value=${e} .selected=${(t.anchor??d(`anchor`)??`top-left`)===e}>${Mt[e]}</option>`)}
                </select>`,`Which corner of the zone sits at its X/Y position.`)}

              ${this._row(`Width (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="1"
                  .value=${String(t.width)}
                  @change=${t=>this._updateZone(e,{width:Math.max(1,Number(t.target.value))})}
                />`)}`)}

              ${this._row(`Height (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="1"
                  .value=${String(t.height)}
                  @change=${t=>this._updateZone(e,{height:Math.max(1,Number(t.target.value))})}
                />`)}`)}

              ${this._row(`Overlay color`,this._colorPicker(`zone-${e}-overlay`,t.color,t=>this._updateZone(e,{color:t}),{clearTitle:`Clear`}),`Tints the zone so it can be seen on the dashboard. Leave blank for an invisible tap target.`)}

              ${this._numRow(`Radius (px)`,{value:t.radius,onChange:t=>this._updateZone(e,{radius:t}),min:0,placeholder:`0`,hint:`Rounds the zone's corners. Only visible with an overlay colour set.`})}
      </div>
    `}_zoneSecActions(e,t){return _`
      <div class="ec-section">
        ${this._actionRows({tap_action:t.tap_action,hold_action:t.hold_action,double_tap_action:t.double_tap_action},t=>this._updateZone(e,t))}
      </div>
    `}_flowScope(e){return{root:this._flows()[e],apply:t=>this._updateFlow(e,t)}}_renderFlowsRibbonPanel(){let e=this._navPath,t=this._flows();if(e.length===0)return _`
        <div class="ec-section-header">
          <span></span>
          <button class="ec-btn-add" @click=${this._addFlow}>+ Flow Line</button>
        </div>
        ${t.length===0?this._emptyAdd(`No animated flow lines yet — add one`,()=>this._addFlow()):t.map((e,t)=>this._itemCard({dragKey:`flow:${t}`,icon:`mdi:chart-timeline-variant`,label:e.name??e.id,sub:`${e.style??`dashes`}${e.entity?` · `+(e.entity.startsWith(`virtual:`)?this._virtuals().find(t=>`virtual:${t.id}`===e.entity)?.name??e.entity:e.entity):``}`,selected:t===this._selFlow,onClick:()=>{this._selFlow=t,this._selPoint=-1,this._navPush(`flow:${e.id}`,e.name??e.id)},actions:_`
                <button class="ec-btn-dup"
                  @click=${e=>{e.stopPropagation(),this._duplicateFlow(t)}}
                  title="Duplicate flow">⧉</button>
                <button class="ec-btn-remove"
                  @click=${e=>{e.stopPropagation(),this._removeFlow(t)}}
                  title="Remove flow">✕</button>
              `}))}
      `;let n=this._crumbIndex(e[0].key,t);this._selFlow=n;let r=t[n];if(!r)return this._navDeadEnd();if(e.length===1)return _`
        ${this._navMenu(I._FLOW_SECTIONS,this._flowScope(n))}
        ${this._renderFlowPoints(r)}
      `;let i=e[1].key;if(i.startsWith(`pt:`)){let e=this._crumbIndex(i,r.points);return this._selPoint=e,this._flowSecPoint(n,e)}let a=this._clearOverridesBtn(I._findDef(I._FLOW_SECTIONS,i),this._flowScope(n));switch(i){case`sec:speed`:return _`${a}${this._flowSecSpeed(r)}`;case`sec:style`:return _`${a}${this._flowSecStyle(r)}`;case`sec:defaults`:return _`${a}${this._flowSecDefaults(r)}`;default:return console.warn(`[mosaic-canvas-card] Flows panel: unknown section key "${i}"`),this._navDeadEnd(`This editor screen is unavailable — press Back to recover.`)}}_flowSecDefaults(e){return _`
      <div class="ec-section">
              ${this._row(`Name`,_`<input class="ec-input" type="text" .value=${e.name??``}
                  @change=${e=>this._updateFlow(this._selFlow,{name:e.target.value})}
                />`)}

              ${this._row(`Entity`,e.entity?.startsWith(`virtual:`)?_`<div style="display:flex;gap:4px;align-items:center;">
                      <span class="ec-input" style="flex:1;opacity:0.8;">
                        ${this._virtuals().find(t=>`virtual:${t.id}`===e.entity)?.name??e.entity}
                      </span>
                      <button class="ec-btn-clear"
                        @click=${()=>this._updateFlow(this._selFlow,{entity:void 0})}
                        title="Switch to real entity">✕</button>
                    </div>`:_`<ha-entity-picker
                      .hass=${this.hass}
                      .value=${e.entity??``}
                      allow-custom-entity
                      @value-changed=${e=>this._updateFlow(this._selFlow,{entity:e.detail.value})}
                    ></ha-entity-picker>`,`The entity whose value drives this flow. A positive value runs it forwards, a negative value backwards.`)}
              ${!e.entity?.startsWith(`virtual:`)&&this._virtuals().length>0?this._row(`Virtual Entity`,_`<select class="ec-select"
                  .value=${``}
                  @change=${e=>{let t=e.target.value;t&&this._updateFlow(this._selFlow,{entity:t}),e.target.value=``}}
                >
                  <option value="">(pick a virtual)</option>
                  ${this._virtuals().map(e=>_`<option value=${`virtual:`+e.id}>${e.name}</option>`)}
                </select>`,`Use a virtual entity from Elements ▸ Virtual Entities instead of a real one.`):E}

              ${this._numRow(`Min display power (${this._config?.defaults?.power_unit??`W`})`,{value:e.min_power,onChange:e=>this._updateFlow(this._selFlow,{min_power:e}),min:0,step:1,placeholder:`e.g. 5`,hint:`Hides the flow while the entity value is below this, in your global power unit.`})}

              ${this._row(`Invert direction`,_`<input type="checkbox"
                  .checked=${e.invert??!1}
                  @change=${e=>{let t=e.target.checked;this._updateFlow(this._selFlow,{invert:t||void 0})}}
                />`,`Swaps which way the flow runs, and swaps the forward and reverse colours with it.`)}
      </div>
    `}_flowSecSpeed(e){let t=e.speed_min_duration??d(`flow_speed_min_duration`)??5,n=e.speed_max_duration??d(`flow_speed_max_duration`)??1;return _`
      <div class="ec-section">
              ${this._numRow(`Slowest animation value (${this._config?.defaults?.power_unit??`W`})`,{value:e.speed_min_value,onChange:e=>this._updateFlow(this._selFlow,{speed_min_value:e}),min:0,placeholder:`e.g. 100`,hint:`Entity value at which the animation runs slowest.`})}

              ${this._numRow(`Fastest animation value (${this._config?.defaults?.power_unit??`W`})`,{value:e.speed_max_value,onChange:e=>this._updateFlow(this._selFlow,{speed_max_value:e}),min:0,placeholder:`e.g. 5000`,hint:`Entity value at which the animation runs fastest.`})}

              ${this._row(`Speed`,_`<div class="ec-dual-range">
                  <span class="ec-dual-range-label">Slowest</span>
                  <div class="ec-dual-range-track">
                    <input type="range" min="0.5" max="10" step="0.5"
                      .value=${String(t)}
                      style="direction:rtl"
                      @input=${t=>{let n=Number(t.target.value),r=e.speed_max_duration??d(`flow_speed_max_duration`)??1;this._updateFlow(this._selFlow,{speed_min_duration:Math.max(n,r)})}}
                    />
                    <input type="range" min="0.5" max="10" step="0.5"
                      .value=${String(n)}
                      style="direction:rtl"
                      @input=${t=>{let n=Number(t.target.value),r=e.speed_min_duration??d(`flow_speed_min_duration`)??5;this._updateFlow(this._selFlow,{speed_max_duration:Math.min(n,r)})}}
                    />
                  </div>
                  <span class="ec-dual-range-label">Fastest</span>
                </div>`,`How far apart the slowest and fastest animation speeds are. Drag the left handle for the slow end, the right for the fast end.`)}
              ${e.speed_min_value==null||e.speed_max_value==null?_`<p class="ec-hint">Has no effect until both "Slowest"/"Fastest animation value" above are set — the animation speed stays fixed at Duration below.</p>`:E}

              ${this._numRow(`Duration (s)`,{value:e.duration,onChange:e=>this._updateFlow(this._selFlow,{duration:e}),min:.1,step:.1,placeholder:`2`,hint:`Time for one particle to travel the line when the speed range is not in use.`})}
      </div>
    `}_flowSecStyle(e){return _`
      <div class="ec-section">
              ${this._row(`Style`,_`<select class="ec-select"
                  .value=${e.style??d(`flow_style`)??`dashes`}
                  @change=${e=>this._updateFlow(this._selFlow,{style:e.target.value})}
                >
                  ${I._FLOW_STYLES.map(t=>_`<option value=${t} .selected=${(e.style??d(`flow_style`)??`dashes`)===t}>${t}</option>`)}
                </select>`,`How the line is drawn — dashes, dots, a fluid stream or discrete particles.`)}

              ${this._row(`Forward color`,this._colorPicker(`flow-${this._selFlow}-fwd`,e.forward_color??e.color,e=>this._updateFlow(this._selFlow,{forward_color:e,color:void 0})),`Colour while the value is positive.`)}

              ${this._row(`Reverse color`,this._colorPicker(`flow-${this._selFlow}-rev`,e.reverse_color,e=>this._updateFlow(this._selFlow,{reverse_color:e})),`Colour while the value is negative.`)}

              ${this._numRow(`Width (px)`,{value:e.width,onChange:e=>this._updateFlow(this._selFlow,{width:e}),min:1,placeholder:`3`})}

              ${this._numRow(`Particle count`,{value:e.particle_count,onChange:e=>this._updateFlow(this._selFlow,{particle_count:e}),min:1,placeholder:`6`,hint:`How many particles are in flight at once.`})}

              ${this._row(`Curve`,_`<select class="ec-select"
                  .value=${e.curve??d(`flow_curve`)??`straight`}
                  @change=${e=>this._updateFlow(this._selFlow,{curve:e.target.value})}
                >
                  <option value="straight" .selected=${(e.curve??d(`flow_curve`)??`straight`)===`straight`}>straight</option>
                  <option value="rounded" .selected=${e.curve===`rounded`}>rounded</option>
                </select>`,`Whether the line bows between its points or runs straight.`)}
      </div>
    `}_pointLabel(e,t){if(e.card!=null){let n=this._config?.cards.find(t=>t.id===e.card);return{label:`Point ${t+1}`,sub:`Card · ${n?.name??e.card} · ${e.side??`center`}`}}return{label:`Point ${t+1}`,sub:`Free · ${e.x??0}, ${e.y??0}`}}_renderFlowPoints(e){return _`
      <div class="ec-subsection-title">Points — drag to reorder</div>
      ${e.points.length===0?this._emptyAdd(`No points yet — add one`,()=>this._addFlowPoint(this._selFlow)):e.points.map((e,t)=>{let{label:n,sub:r}=this._pointLabel(e,t);return this._itemCard({dragKey:`pt:${this._selFlow}:${t}`,icon:e.card==null?`mdi:radio-button-off`:`mdi:radio-button-on`,label:n,sub:r,selected:t===this._selPoint,onClick:()=>{this._selPoint=t,this._navPush(`pt:${t}`,`Point ${t+1}`)},actions:_`
                <button class="ec-btn-dup"
                  @click=${e=>{e.stopPropagation(),this._duplicateFlowPoint(this._selFlow,t)}}
                  title="Duplicate point">⧉</button>
                <button class="ec-btn-remove"
                  @click=${e=>{e.stopPropagation(),this._removeFlowPoint(this._selFlow,t)}}
                  title="Remove">✕</button>
              `})})}
      <button class="ec-btn-add" style="margin-top:4px;"
        @click=${()=>this._addFlowPoint(this._selFlow)}>+ Point</button>
    `}_flowSecPoint(e,t){let n=this._flows()[e],r=n?.points[t];if(!n||!r)return this._navDeadEnd();let i=r.card==null?`free`:`card`;return _`
      <div class="ec-section">
                    ${this._row(`Kind`,_`<select class="ec-select"
                        .value=${i}
                        @change=${n=>this._setPointKind(e,t,n.target.value)}
                      >
                        <option value="free" .selected=${i===`free`}>Free (x/y)</option>
                        <option value="card" .selected=${i===`card`}>Card</option>
                      </select>`)}

                    ${i===`card`?_`
                      ${this._row(`Card`,_`<select class="ec-select"
                          .value=${r.card??``}
                          @change=${n=>this._updateFlowPoint(e,t,{card:n.target.value})}
                        >
                          ${this._config.cards.map(e=>_`
                            <option value=${e.id} .selected=${r.card===e.id}>${e.name??e.id}</option>
                          `)}
                        </select>`)}

                      ${this._row(`Side`,_`<select class="ec-select"
                          .value=${r.side??`center`}
                          @change=${n=>this._updateFlowPoint(e,t,{side:n.target.value})}
                        >
                          ${I._FLOW_SIDES.map(e=>_`<option value=${e} .selected=${(r.side??`center`)===e}>${e}</option>`)}
                        </select>`)}
                    `:_`
                      ${this._row(`X`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number"
                          .value=${String(r.x??0)}
                          @change=${n=>this._updateFlowPoint(e,t,{x:Number(n.target.value)})}
                        />`)}`)}

                      ${this._row(`Y`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number"
                          .value=${String(r.y??0)}
                          @change=${n=>this._updateFlowPoint(e,t,{y:Number(n.target.value)})}
                        />`)}`)}
                    `}

                    <div class="ec-subsection-title">Offset (px)</div>
                    <p class="ec-hint">Nudges this point away from its base position (card edge or x/y) without moving the card.</p>
                    ${this._numRow(`dx`,{value:r.dx??0,onChange:n=>this._updateFlowPoint(e,t,{dx:n})})}
                    ${this._numRow(`dy`,{value:r.dy??0,onChange:n=>this._updateFlowPoint(e,t,{dy:n})})}
      </div>
    `}_actionHass(){let e=this.hass;if(!e)return;this._mergedServicesSrc!==e.services&&(this._mergedServicesSrc=e.services,this._mergedServices={...e.services,...I._PSEUDO_SERVICES});let t=e.localize;return{...e,services:this._mergedServices,localize:((e,...n)=>I._PSEUDO_TITLES[e]??t(e,...n))}}static _actionToServiceId(e){return!e||e.action===`none`?``:e.action===`call-service`?e.service??``:I._PSEUDO_ACTIONS.find(t=>t.action===e.action)?.id??``}static _serviceIdToAction(e,t){if(!e)return;let n=I._PSEUDO_ACTIONS.find(t=>t.id===e);if(!n)return{action:`call-service`,service:e,target:t?.target,service_data:t?.service_data};switch(n.action){case`more-info`:case`toggle`:return{action:n.action,entity:t?.entity};case`navigate`:return{action:`navigate`,navigation_path:t?.navigation_path};case`url`:return{action:`url`,url_path:t?.url_path};case`open-extended`:return{action:`open-extended`,extended_card_id:t?.extended_card_id};default:return{action:n.action}}}_popoverCardRow(e,t){let n=this._config?.extended_cards??[];if(n.length===0)return _`
        <p class="ec-hint">No popover cards exist yet, so there is nothing to open.</p>
        <button class="ec-btn-add" @click=${()=>{this._navTab=`cards`,this._navPanel=`popover`,this._navPath=[]}}>
          Go to Popover Cards
        </button>
      `;let r=e.extended_card_id,i=r!=null&&r!==``&&!n.some(e=>e.id===r);return _`
      ${this._row(`Popover card`,_`<select class="ec-select"
          .value=${r??``}
          @change=${n=>t({...e,extended_card_id:n.target.value||void 0})}
        >
          <option value="" .selected=${!r}>(select)</option>
          ${n.map(e=>_`
            <option value=${e.id} .selected=${r===e.id}>${e.name??e.id}</option>
          `)}
        </select>`)}
      ${i?_`<ha-alert alert-type="warning">This action points at <code>${r}</code>, which no longer exists. Pick another popover card.</ha-alert>`:E}
    `}_actionPicker(e,t,n,r=``,i){let a=I._actionToServiceId(t);return _`
      ${this._row(e,_`<ha-service-picker
        .hass=${this._actionHass()}
        .value=${a}
        placeholder=${r}
        @value-changed=${e=>{e.stopPropagation();let r=e.detail.value??``;r!==a&&n(I._serviceIdToAction(r,t))}}
      ></ha-service-picker>`,i)}
      ${this._actionSubForm(t,n)}
    `}_actionSubForm(e,t){if(!e)return E;let n=(e,n,r,i)=>this._row(e,_`<input class="ec-input" type="text" .value=${n??``} placeholder=${r}
        @change=${e=>t(i(e.target.value.trim()||void 0))} />`);switch(e.action){case`call-service`:return _`<ha-service-control
          .hass=${this.hass}
          .hidePicker=${!0}
          .value=${{action:e.service,target:e.target,data:e.service_data}}
          @value-changed=${n=>{n.stopPropagation();let r=n.detail.value??{};t({...e,service:r.action??e.service,target:r.target,service_data:r.data})}}
        ></ha-service-control>`;case`more-info`:case`toggle`:return this._row(`Entity`,_`<ha-entity-picker
          .hass=${this.hass}
          .value=${e.entity??``}
          allow-custom-entity
          @value-changed=${n=>t({...e,entity:n.detail.value||void 0})}
        ></ha-entity-picker>`);case`navigate`:return this._row(`Path`,_`<ha-selector
          class="ec-nav-picker"
          .hass=${this.hass}
          .selector=${I._NAV_SELECTOR}
          .value=${e.navigation_path??``}
          @value-changed=${n=>{n.stopPropagation();let r=n.detail.value;t({...e,navigation_path:r||void 0})}}
        ></ha-selector>`);case`url`:return n(`URL`,e.url_path,`https://…`,t=>({...e,url_path:t}));case`open-extended`:return this._popoverCardRow(e,t);default:return E}}_actionRows(e,t,n=[`tap_action`,`hold_action`,`double_tap_action`],r=``){return _`${n.map(n=>this._actionPicker(I._ACTION_LABELS[n],e[n],e=>t({[n]:e}),r,I._ACTION_HINTS[n]))}`}_openGGPicker(e,t,n=!1){this._ggTarget={ci:e,fi:t,isExtended:n},this._ggOpen=!0}_gaugeTypePatch(e,t){if(!e)return t;let n=t.graph_type??e.graph_type??d(`graph_type`)??`bar`;return(t.type??e.type)!==`graph`||!G(n).gauge?t:{...t,...p({...e,...t,type:`graph`,graph_type:n})??{}}}_pickGG(e,t){if(!this._ggTarget)return;let{ci:n,fi:r,isExtended:i}=this._ggTarget,a=i?this._extCards()[n]?.fields[r]:this._config?.cards[n]?.fields[r],o=this._gaugeTypePatch(a,{type:e,...t});i?this._updateExtField(n,r,o):this._updateField(n,r,o),this._ggOpen=!1,this._ggTarget=null}_embScope(e){return{root:this._embCards()[e],apply:t=>this._updateEmbCard(e,t)}}_renderEmbeddedPanel(){let e=this._navPath,t=this._embCards();if(e.length===0)return _`
        <p style="font-size:12px;color:#4a8aaa;margin:0 0 8px;">
          Embed any HA Lovelace card as a positioned canvas element. Drag the ◈ handles in the preview to reposition.
        </p>
        <div class="ec-section-header">
          <span></span>
          <button class="ec-btn-add" @click=${this._addEmbCard}>+ Embedded External Card</button>
        </div>
        ${t.length===0?this._emptyAdd(`No embedded external cards yet — add one`,()=>this._addEmbCard()):t.map((e,t)=>this._itemCard({dragKey:`emb:${t}`,icon:`mdi:widgets`,label:e.name??e.id,sub:e.card_config?.type??`No card type set`,selected:t===this._selEmbCard,onClick:()=>{this._selEmbCard=t,this._navPush(`emb:${e.id}`,e.name??e.id)},actions:_`
                <button class="ec-btn-dup"
                  @click=${e=>{e.stopPropagation(),this._duplicateEmbCard(t)}}
                  title="Duplicate card">⧉</button>
                <button class="ec-btn-remove"
                  @click=${e=>{e.stopPropagation(),this._removeEmbCard(t)}}
                  title="Remove">✕</button>
              `}))}
      `;let n=this._crumbIndex(e[0].key,t);this._selEmbCard=n;let r=t[n];if(!r)return this._navDeadEnd();if(e.length===1)return this._navMenu(I._EMB_SECTIONS,this._embScope(n));let i=this._clearOverridesBtn(I._findDef(I._EMB_SECTIONS,e[1].key),this._embScope(n));switch(e[1].key){case`sec:pos`:return _`${i}${this._embSecPos(n,r)}`;case`sec:appear`:return _`${i}${this._embSecAppear(n,r)}`;case`sec:visibility`:return _`${i}${this._embSecVisibility(n,r)}`;case`sec:config`:return _`${i}${this._embSecConfig(n,r)}`;default:return console.warn(`[mosaic-canvas-card] Embedded panel: unknown section key "${e[1].key}"`),this._navDeadEnd(`This editor screen is unavailable — press Back to recover.`)}}_embSecConfig(e,t){return _`
      <div class="ec-section">
        ${this._row(`Name`,_`<input class="ec-input" type="text" .value=${t.name??``}
            @change=${t=>this._updateEmbCard(e,{name:t.target.value||void 0})}
          />`)}

        ${this._row(`Card Type`,_`<span style="flex:1;min-width:0;font-family:monospace;font-size:12px;color:#5aadcc;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
            ${t.card_config?.type?String(t.card_config.type):_`<span style="color:#555;font-style:italic;">not set</span>`}
          </span>`,`Which Home Assistant card this is. Its own settings are edited in the config editor below.`)}

        <div style="margin-top:8px;display:flex;gap:6px;">
          <button class="ec-btn-add" style="flex:1;" @click=${()=>this._openEmbPicker({kind:`std`,idx:e})}>
            ${t.card_config?.type?`Change Type`:`Pick Card Type`}
          </button>
          <button class="ec-btn-add" style="flex:1;" @click=${()=>void this._openEmbEditor({kind:`std`,idx:e})}>
            Edit Config…
          </button>
        </div>
      </div>
    `}_embSecPos(e,t){let{totalW:n,totalH:r}=y(this._config);return _`
      <div class="ec-section">
        ${this._row(`X (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number"
            .value=${String(Math.round(t.position.x*n))}
            @change=${r=>this._updateEmbCard(e,{position:{...t.position,x:Number(r.target.value)/n}})}
          />`)}`,`Distance from the left edge of the canvas to the card's anchor point.`)}

        ${this._row(`Y (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number"
            .value=${String(Math.round(t.position.y*r))}
            @change=${n=>this._updateEmbCard(e,{position:{...t.position,y:Number(n.target.value)/r}})}
          />`)}`,`Distance from the top edge of the canvas to the card's anchor point.`)}

        ${this._row(`Anchor`,_`<select class="ec-select"
            .value=${t.anchor??d(`anchor`)??`top-left`}
            @change=${t=>this._updateEmbCard(e,{anchor:t.target.value})}
          >
            ${jt.map(e=>_`<option value=${e} .selected=${(t.anchor??d(`anchor`)??`top-left`)===e}>${Mt[e]}</option>`)}
          </select>`,`Which point of the card sits at its X/Y position.`)}
        ${this._gridGeom()?_`<p class="ec-hint">In grid mode, this is the point of the card snapped to the nearest grid intersection.</p>`:E}

        ${this._gridGeom()?this._row(`Columns (span)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="1" max=${this._gridGeom().cols}
            .value=${String(t.grid_span??1)}
            @change=${t=>{let n=this._gridGeom();if(!n)return;let r=Math.max(1,Math.min(n.cols,Number(t.target.value)||1)),i=Math.max(8,r*n.cellW-n.padding);this._updateEmbCard(e,{grid_span:r,width:i})}}
          />`)}`,`How many grid columns the card covers. Changing it resets Width to match.`):E}

        ${this._row(`Width (px)`,_`${this._numWrap(_`<input class="ec-input ec-input-num" type="number" min="20"
            .value=${String(t.width)}
            @change=${t=>this._updateEmbCard(e,{width:Number(t.target.value)})}
          />`)}`,`How wide the embedded card is drawn.`)}

        ${this._numRow(`Height (px)`,{value:t.height,onChange:t=>this._updateEmbCard(e,{height:t}),min:20,placeholder:`auto`,hint:`Unset lets the embedded card size itself.`})}
      </div>
    `}_embSecAppear(e,t){return _`
      <div class="ec-section">
        <div class="ec-subsection-title">Frame</div>
        <p class="ec-hint">Mosaic's own frame, drawn on the element that <i>holds</i> the card. The card inside
          keeps painting itself — use <b>Transparent</b> below to take its background away and let this show
          through. Additional CSS here styles the frame: size it, move it, layer it.</p>
        ${this._inheritRow(`Use global card style`,`Following Global Defaults ▸ Embedded Card Default.`,t.box!==void 0,t=>this._updateEmbCard(e,{box:t?void 0:{}}))}
        ${t.box===void 0?E:_`
              ${this._boxRows(`emb${e}`,t.box,t=>this._updateEmbCardBox(e,t))}
              <p class="ec-hint"><b>Padding</b> insets the card inside its footprint rather than making it
                wider — the frame keeps the width set in <b>Position &amp; Size</b>.</p>
            `}

        <div class="ec-subsection-title">The card itself</div>
        ${this._inheritRow(`Use global transparency`,`Following Global Defaults ▸ Embedded Card Default.`,t.transparent!==void 0,t=>this._updateEmbCard(e,{transparent:t?void 0:!1}))}
        ${t.transparent===void 0?E:_`
              ${this._row(`Transparent`,_`<input type="checkbox" .checked=${t.transparent}
                  @change=${t=>this._updateEmbCard(e,{transparent:t.target.checked})}
                />`)}
              <p class="ec-hint">Removes the embedded card's own background, border and shadow. Its content
                stays; only the panel it sits on goes.</p>
            `}
        ${this._cssRow(t.extra_css,t=>this._updateEmbCard(e,{extra_css:t}),`Card CSS`)}
        <p class="ec-hint">Applied to the card itself, not to the frame — this is where a
          <code>--ha-card-…</code> override or a font change goes. Anything that sizes, moves or layers the
          whole thing belongs in the frame's <b>Additional CSS</b> above. Added after the global <b>Card
          CSS</b> rather than replacing it, so this wins where the two name the same property.</p>
      </div>
    `}_embSecVisibility(e,t){return _`
      <div class="ec-section">
        ${this._visibilityRows(t.visible_when,t=>this._updateEmbCard(e,{visible_when:t}))}
        <p class="ec-hint">The card stays visible here in the editor whatever the condition says, so you can
          still select and edit it. It hides on the dashboard itself.</p>
      </div>
    `}_renderEmbEditorModal(){if(!this._embEditorOpen)return E;let e=!!this._embNativeEditor,t=this._embEditorTarget?this._embConfig(this._embEditorTarget):void 0,n=t?String(t.type??``):``;return _`
      <div class="ec-lib-backdrop" @click=${this._closeEmbEditor}></div>
      <div class="ec-lib-modal" style="width:min(580px,94vw);">
        <div class="ec-lib-header">
          <span class="ec-lib-title">${n||`Embedded Card`} — Config</span>
          <div style="display:flex;align-items:center;gap:8px;">
            ${e?_`
              <button class="ec-btn-ghost ec-btn-ghost--sm"
                @click=${()=>{this._embNativeEditor=null}}>
                Use JSON
              </button>`:E}
            <button class="ec-btn-clear" @click=${this._closeEmbEditor}>✕</button>
          </div>
        </div>

        ${e?_`
          <div id="emb-native-slot"
            style="padding:12px 16px;max-height:62vh;overflow-y:auto;box-sizing:border-box;"
            @config-changed=${e=>e.stopPropagation()}
          ></div>
          <div style="display:flex;justify-content:flex-end;padding:0 16px 14px;">
            <button class="ec-btn-add" style="padding:6px 18px;" @click=${this._closeEmbEditor}>Done</button>
          </div>
        `:_`
          <div style="padding:12px 16px;">
            <p style="font-size:12px;color:#888;margin:0 0 8px;">
              JSON object — <code style="color:#5aadcc">"type"</code> plus card-specific properties.
              ${n?_`<span style="color:#c87aff;"> (no visual editor available for this card type)</span>`:E}
            </p>
            <textarea
              style="width:100%;box-sizing:border-box;min-height:220px;font-family:monospace;font-size:13px;background:#060e18;color:#c8d8e8;border:1px solid rgba(0,212,255,0.25);border-radius:6px;padding:10px;resize:vertical;outline:none;"
              .value=${this._embEditorYaml}
              @input=${e=>{this._embEditorYaml=e.target.value,this._embEditorYamlError=``}}
              spellcheck="false"
            ></textarea>
            ${this._embEditorYamlError?_`<p style="font-size:12px;color:#ff6b6b;margin:6px 0 0;">${this._embEditorYamlError}</p>`:E}
          </div>
          <div style="display:flex;gap:8px;justify-content:flex-end;padding:0 16px 14px;">
            <button class="ec-btn-ghost" @click=${this._closeEmbEditor}>Cancel</button>
            <button class="ec-btn-add" style="padding:6px 16px;" @click=${this._saveEmbEditorYaml}>Save</button>
          </div>
        `}
      </div>
    `}_renderEmbPickerModal(){if(!this._embPickerOpen)return E;let e=window.customCards??[],t=cn.map(e=>({...e,source:`Built-in`})),n=e.map(e=>({type:e.type.startsWith(`custom:`)?e.type:`custom:${e.type}`,name:e.name??e.type,description:e.description,source:`Custom`})),r=new Set(t.map(e=>e.type)),i=[...t,...n.filter(e=>!r.has(e.type))],a=this._embPickerSearch.trim().toLowerCase(),o=a?i.filter(e=>e.name.toLowerCase().includes(a)||e.type.toLowerCase().includes(a)):i,s=i.some(e=>e.type===a||e.name.toLowerCase()===a);return _`
      <div class="ec-lib-backdrop" @click=${()=>{this._embPickerOpen=!1}}></div>
      <div class="ec-lib-modal" style="width:min(480px,94vw);">
        <div class="ec-lib-header">
          <span class="ec-lib-title">Select Card Type</span>
          <button class="ec-btn-clear" @click=${()=>{this._embPickerOpen=!1}}>✕</button>
        </div>
        <div style="padding:10px 16px 6px;">
          <input class="ec-input" type="search" placeholder="Search by name or type…"
            style="width:100%;box-sizing:border-box;"
            .value=${this._embPickerSearch}
            @input=${e=>{this._embPickerSearch=e.target.value}}
          />
        </div>
        <div style="max-height:52vh;overflow-y:auto;padding:2px 8px 10px;">
          ${o.map(e=>_`
            <div class="ec-list-row" style="cursor:pointer;padding:8px 10px;"
              @click=${()=>void this._pickEmbCardType(e.type)}>
              <div style="flex:1;min-width:0;">
                <div style="font-size:13px;color:#c8d8e8;font-weight:500;">${e.name}</div>
                <div style="font-size:11px;color:#5aadcc;font-family:monospace;">${e.type}</div>
                ${e.description?_`<div style="font-size:11px;color:#666;margin-top:1px;">${e.description}</div>`:E}
              </div>
              <span style="font-size:10px;color:#375f78;padding-left:10px;white-space:nowrap;">${e.source}</span>
            </div>
          `)}
          ${a&&!s?_`
            <div class="ec-list-row" style="cursor:pointer;padding:8px 10px;border-top:1px solid rgba(255,255,255,0.06);margin-top:4px;"
              @click=${()=>void this._pickEmbCardType(a)}>
              <div style="flex:1;min-width:0;">
                <div style="font-size:13px;color:#c8d8e8;">Use "<strong>${a}</strong>"</div>
                <div style="font-size:11px;color:#666;">Enter type manually</div>
              </div>
            </div>
          `:E}
        </div>
      </div>
    `}_renderFlowCompleteModal(){if(!this._showFlowCompleteModal)return E;let e=this._flows()[this._pendingFlowIdx]?.name??`Flow`;return _`
      <div class="ec-lib-backdrop"></div>
      <div class="ec-lib-modal" style="width:min(420px,92vw);">
        <div class="ec-lib-header">
          <span class="ec-lib-title">Complete Flow Configuration</span>
        </div>
        <div style="padding:16px 20px;line-height:1.5;">
          <p style="margin:0 0 12px;">
            <strong>${e}</strong> was added. To set the entity, direction, and style,
            complete its configuration in the <strong>Flows</strong> section below.
          </p>
        </div>
        <div style="display:flex;justify-content:flex-end;gap:8px;padding:0 20px 16px;">
          <button class="ec-btn-add" @click=${()=>this._goToFlow()}>Take Me There</button>
          <button class="ec-btn-align" @click=${()=>{this._showFlowCompleteModal=!1,this._previewExpanded=!1,this._pendingFlowIdx=-1}}>Close</button>
        </div>
      </div>
    `}_renderGGModal(){if(!this._ggOpen)return E;let e=e=>_`<img class="ec-lib-preview" src="${C+e}" alt=""
      @error=${e=>{let t=e.target,n=document.createElement(`div`);n.className=`ec-lib-thumb-placeholder`,t.parentNode?.replaceChild(n,t)}} />`,t=[{value:15,color:`#ef4444`},{value:35,color:`#f59e0b`},{value:100,color:`#22c55e`}];return _`
      <div class="ec-lib-backdrop" @click=${()=>{this._ggOpen=!1}}></div>
      <div class="ec-lib-modal">
        <div class="ec-lib-header">
          <span class="ec-lib-title">Element Library</span>
          <button class="ec-btn-clear" @click=${()=>{this._ggOpen=!1}}>✕</button>
        </div>

        <div class="ec-lib-cat">SVG Elements</div>
        <div class="ec-lib-grid">
          ${[{label:`Thermometer`,file:`thermometer.svg`,fill_direction:`up`,width:60,height:200},{label:`Thermometer (Horizontal)`,file:`thermometer-horizontal.svg`,fill_direction:`left`,width:200,height:60},{label:`Battery (Vertical)`,file:`battery-vertical.svg`,fill_direction:`up`,width:44,height:100,thresholds:t},{label:`Battery (Horizontal)`,file:`battery-horizontal.svg`,fill_direction:`left`,width:100,height:44,thresholds:t},{label:`Tank (Cylinder)`,file:`tank-cylinder.svg`,fill_direction:`up`,width:100,height:150},{label:`Tank - Water`,file:`tank-water.svg`,fill_direction:`up`,width:80,height:95},{label:`Tank (Fermenter)`,file:`tank-fermenter.svg`,fill_direction:`up`,width:60,height:165},{label:`Tank (Cone)`,file:`tank-cone.svg`,fill_direction:`up`,width:80,height:150},{label:`Inverter`,file:`inverter.svg`,fill_direction:`up`,width:100,height:100}].map(t=>_`
            <button class="ec-lib-item" title="${t.label}"
              @click=${()=>this._pickGG(`svg`,{svg:t.file,fill_direction:t.fill_direction,width:t.width,height:t.height,...t.thresholds?{thresholds:t.thresholds}:{}})}>
              ${e(t.file)}
              <span class="ec-lib-name">${t.label}</span>
            </button>
          `)}
        </div>

        <div class="ec-lib-cat">Statistics Graph</div>
        <div class="ec-lib-grid">
          ${[{label:`Line`,graph_type:`stat-line`,thumb:`thumb_stat_line.webp`},{label:`Line (Stacked)`,graph_type:`stat-area`,thumb:`thumb_stat_area.webp`},{label:`Bar`,graph_type:`bar`,thumb:`thumb_stat_bar.webp`},{label:`Bar (Horizontal)`,graph_type:`bar-h`,thumb:`thumb_stat_bar_h.webp`},{label:`Bar (Stacked)`,graph_type:`bar-stacked`,thumb:`thumb_statbar_stacked.webp`}].map(t=>_`
            <button class="ec-lib-item" title="${t.label}"
              @click=${()=>this._pickGG(`graph`,{graph_type:t.graph_type})}>
              ${e(t.thumb)}
              <span class="ec-lib-name">${t.label}</span>
            </button>
          `)}
        </div>

        <div class="ec-lib-cat">History Graph</div>
        <div class="ec-lib-grid">
          ${[{label:`With Unit (line)`,graph_type:`line`,thumb:`thumb_history_uom.webp`},{label:`No Unit (states)`,graph_type:`state-timeline`,thumb:`thumb_history_no_uom.webp`}].map(t=>_`
            <button class="ec-lib-item" title="${t.label}"
              @click=${()=>this._pickGG(`graph`,{graph_type:t.graph_type})}>
              ${e(t.thumb)}
              <span class="ec-lib-name">${t.label}</span>
            </button>
          `)}
        </div>

        <div class="ec-lib-cat">Gauge</div>
        <div class="ec-lib-grid">
          ${[{label:`Arc Gauge`,graph_type:`gauge`,thumb:`thumb_gauge_arc.webp`},{label:`Arc Gauge (Needle)`,graph_type:`gauge-needle`,thumb:`thumb_gauge_arc_needle.webp`},{label:`Arc Gauge (Needle, no fill)`,graph_type:`gauge-needle-open`,thumb:`thumb_gauge_arc_needle_open.svg`}].map(t=>_`
            <button class="ec-lib-item" title="${t.label}"
              @click=${()=>this._pickGG(`graph`,{graph_type:t.graph_type})}>
              ${e(t.thumb)}
              <span class="ec-lib-name">${t.label}</span>
            </button>
          `)}
        </div>
      </div>
    `}_row(e,t,n){return _`
      <label class="ec-row">
        <span class="ec-label${n?` ec-label--hinted`:``}" title=${n??E}>${e}</span>
        <div class="ec-control">${t}</div>
      </label>
    `}_optRow(e,t,n,r,i){return _`
      <div class="ec-row">
        <label class="ec-label">${e}${t?_`<span class="ec-label-hint">${t}</span>`:E}</label>
        <div class="ec-control ec-opt-control">
          <label class="ec-opt-inherit">
            <input type="checkbox" .checked=${n} @change=${e=>i(e.target.checked)} />
            Inherit
          </label>
          <div class="ec-opt-target${n?` ec-opt-target--disabled`:``}">${r}</div>
        </div>
      </div>
    `}_colorPicker(e,t,n,r){let i=t??``,a=this._cpOpenId===e,{base:o,alpha:s}=ln(i),c=/^#[0-9a-fA-F]{6}$/.test(o)?o:o?dn(o,this):`#000000`,l=i||`transparent`,u=r?.clearable!==!1&&t!=null,d=[`#ff0000`,`#ff4500`,`#ff8800`,`#ffff00`,`#00ff00`,`#00ff7f`,`#00ffff`,`#0000ff`,`#9400d3`,`#ff00ff`,`#ffffff`,`#00d4ff`,`#22c55e`,`#888888`,`#333333`,`#000000`],f=parseInt(c.slice(1,3),16),p=parseInt(c.slice(3,5),16),m=parseInt(c.slice(5,7),16),h=(e,t,n)=>`#${[e,t,n].map(e=>Math.max(0,Math.min(255,e)).toString(16).padStart(2,`0`)).join(``)}`,g=o!==``&&!/^#[0-9a-fA-F]{6}$/.test(o)&&!/^rgb/i.test(o),v=(e,t)=>{n(t>=1?e:`rgba(${parseInt(e.slice(1,3),16)},${parseInt(e.slice(3,5),16)},${parseInt(e.slice(5,7),16)},${Number(t.toFixed(3))})`)},y=e=>{g?n(un(o,e)):v(c,e)};return _`
      <div class="ec-cp-wrap" @keydown=${r=>{r.key===`Escape`&&this._cpOpenId===e&&(r.preventDefault(),r.stopPropagation(),this._cpOrigValue!==t&&n(this._cpOrigValue),this._cpOpenId=null)}}
        @click=${t=>{this._cpOpenId===e&&t.preventDefault()}}>
        <div class="ec-color-row">
          <button class="ec-color-swatch-btn" title="Open color picker"
            style="--mce-swatch:${l}"
            @click=${n=>{if(n.stopPropagation(),!a){let e=n.currentTarget.getBoundingClientRect(),r=document.createElement(`div`);r.style.cssText=`position:fixed;inset:0;pointer-events:none;visibility:hidden;`,n.currentTarget.parentElement.appendChild(r);let i=r.getBoundingClientRect();r.remove();let a=Math.max(12,Math.min(e.left,window.innerWidth-254))-i.left;this._cpPos=window.innerHeight-e.bottom<340?{left:a,bottom:i.bottom-e.top+4}:{left:a,top:e.bottom+4-i.top},this._cpOrigValue=t}this._cpOpenId=a?null:e}}
          ></button>
          <input type="text" class="ec-color-text"
            .value=${i}
            placeholder="#rrggbb · rgb() · name"
            @change=${e=>{n(e.target.value.trim()||void 0)}}
          />
          ${u?_`<button class="ec-btn-clear" title="${r?.clearTitle??`Clear`}"
            @click=${r?.onClear??(()=>n(void 0))}>✕</button>`:E}
          ${r?.gradient?_`<label class="ec-cp-grad-toggle"
            title="Blends this colour into a second one. Unticking clears the end colour and its angle.">
            <input type="checkbox" .checked=${r.gradient.on}
              @change=${e=>r.gradient.onToggle(e.target.checked)} />
            Gradient
          </label>`:E}
        </div>
        ${a?_`
          <div class="ec-cp-backdrop" @click=${()=>{this._cpOpenId=null}}></div>
          <div class="ec-cp-popup"
            style="left:${this._cpPos?.left??0}px;${this._cpPos?.top==null?`bottom:${this._cpPos?.bottom??0}px`:`top:${this._cpPos.top}px`}"
            role="dialog" aria-label="Color picker — Escape to cancel" tabindex="-1"
            @click=${e=>{e.preventDefault(),e.stopPropagation()}}>
            <div class="ec-cp-modes">
              <button class="ec-cp-mode${this._cpMode===`rgb`?` active`:``}"
                @click=${()=>{this._cpMode=`rgb`}}>RGB Mode</button>
              <button class="ec-cp-mode${this._cpMode===`css`?` active`:``}"
                @click=${()=>{this._cpMode=`css`}}>CSS Mode</button>
            </div>
            ${this._cpMode===`css`?this._renderCpVars(n,s):_`
            <div class="ec-cp-main">
            <hex-color-picker
              .color=${c}
              @color-changed=${e=>v(e.detail.value,s)}
              @dblclick=${()=>{this._cpOpenId=null}}
            ></hex-color-picker>
            <div class="ec-cp-rgb">
              ${[`R`,`G`,`B`].map((e,t)=>{let n=[f,p,m][t];return _`<label class="ec-cp-rgb-label">${e}
                  <input type="number" class="ec-cp-rgb-input" min="0" max="255"
                    .value=${String(n)}
                    @change=${e=>{let n=Number(e.target.value);v(h(t===0?n:f,t===1?n:p,t===2?n:m),s)}}
                  />
                </label>`})}
            </div>
            <div class="ec-cp-presets">
              ${d.map(e=>_`
                <button class="ec-cp-preset" style="background:${e}" title="${e}"
                  @click=${()=>{v(e,s),this._cpOpenId=null}}
                ></button>
              `)}
            </div>
            </div>
            `}
            <div class="ec-cp-alpha">
              <span class="ec-cp-alpha-label">Opacity</span>
              <div class="ec-opacity-row">
                <input type="range" min="0" max="1" step="0.01"
                  .value=${String(s)}
                  @input=${e=>y(parseFloat(e.target.value))}
                />
                <span class="ec-opacity-val">${Math.round(s*100)}%</span>
              </div>
            </div>
          </div>
        `:E}
      </div>
    `}_renderCpVars(e,t=1){let n=this._config?.defaults?.custom_colors??[],r=n=>{e(un(n,t)),this._cpOpenId=null};return _`
      <div class="ec-cp-vars">
        <div class="ec-cp-vars-title">Theme color</div>
        <div class="ec-cp-vars-hint">Select a standard HA or custom color variable</div>
        <div class="ec-cp-vars-list">
          ${Pt.map(e=>_`
            <button class="ec-cp-var-row" title="var(${e.name})" @click=${()=>r(`var(${e.name})`)}>
              <span class="ec-cp-var-chip" style="background:var(${e.name})"></span>
              <span class="ec-cp-var-name">${e.label}</span>
            </button>`)}
          ${n.length?_`<div class="ec-cp-vars-sep">Custom</div>`:E}
          ${n.map(e=>_`
            <button class="ec-cp-var-row" title="var(--mccust_${e.name})" @click=${()=>r(`var(--mccust_${e.name})`)}>
              <span class="ec-cp-var-chip" style="background:${e.color}"></span>
              <span class="ec-cp-var-name">mccust_${e.name}</span>
            </button>`)}
        </div>
      </div>
    `}},I=F,F._UNDO_LIMIT=50,F._UNDO_COALESCE_MS=1e3,F._TUTORIAL_STEPS=[{title:`Take a quick tour?`,body:`Your card is set up. This short tour points out where everything lives — each step jumps the editor to the place it describes. Cancel any time.`,nav:{tab:`cards`,panel:``}},{title:`The Cards tab`,body:`Everything that displays data: Mosaic Cards (your own layouts of values, labels and library elements), Popover Cards shown on a trigger action, and Embedded External Cards for placing any native or custom HA card on the canvas.`,nav:{tab:`cards`,panel:``}},{title:`The Elements tab`,body:`Things that live on the canvas around your cards: Animated Flow Lines driven by entity values, Clickable Zones for bounded tap actions, and Virtual Entities — helper-like values computed from other entities.`,nav:{tab:`elements`,panel:``}},{title:`The Settings tab`,body:`Card-wide configuration: the Canvas itself, Global Defaults inherited by every element, Templates for saving and loading whole layouts, and Config Health for finding broken references.`,nav:{tab:`settings`,panel:``}},{title:`Canvas defaults`,body:`The Canvas panel holds the background images, day/night switching, aspect ratio and placement mode. The background you chose during setup can be changed here at any time.`,nav:{tab:`settings`,panel:`canvas`}},{title:`Card Defaults`,body:`Global Defaults ▸ Mosaic Card Defaults is the styling every Mosaic Card inherits — box style, text colour and popup behaviour. Set the look once here rather than per card; individual cards only need overrides. Popover cards have their own screen beside it and do not inherit this one.`,nav:{tab:`settings`,panel:`defaults`,path:[{key:`sec:card`,label:`Mosaic Card Defaults`}]}},{title:`Your first Mosaic Card`,body:`This is the Mosaic Card list. Press “+ Mosaic Card” to create one, open it, then press “+ Field”, set the field’s Type to Value and pick an entity — that puts a live value on the canvas.`,nav:{tab:`cards`,panel:`mosaic`}},{title:`The Mosaic Editor`,body:`“Open Mosaic Editor Window” (above the tabs) opens the fullscreen drag editor — position cards, zones and flow points directly on your background. Double-click any element there to jump straight to its settings.`,nav:{tab:`cards`,panel:``}}],F._PTR_DRAG_SLOP=6,F._PTR_EDGE=44,F._PTR_SCROLL_MAX=16,F.PICKER_HEIGHT=30,F._WALKED_PICKERS=[`ha-icon-picker`,`.ec-attr-picker`,`ha-service-picker`,`.ec-nav-picker`],F._TAB_LABEL={cards:`Cards`,elements:`Elements`,settings:`Settings`},F._PANEL_META={mosaic:{icon:`mdi:view-dashboard`,title:`Mosaic Cards`,desc:`Canvas cards holding value, label, icon, Element Library (SVG fills & graphs), blank and rule fields. Reorder fields to stack them; style per-card or inherit the global defaults.`},popover:{icon:`mdi:picture-in-picture-bottom-right`,title:`Popover Cards`,desc:`Popup panels opened by an Open Popover action from a card, field or zone. Column-based layout with their own defaults.`},embedded:{icon:`mdi:widgets`,title:`Embedded External Cards`,desc:`Embed any native or custom Home Assistant dashboard card directly onto the canvas.`},flows:{icon:`mdi:chart-timeline-variant`,title:`Animated Flow Lines`,desc:`CSS-animated lines between canvas points. An entity value drives speed and direction; style is dashes, dots, fluid or particles.`},zones:{icon:`mdi:gesture-tap-box`,title:`Clickable Zones`,desc:`Bounded clickable hotspots pinned to canvas coordinates, used to trigger tap / hold / double-tap actions.`},virtuals:{icon:`mdi:memory`,title:`Virtual Entities`,desc:`Computed helper entities — add, subtract, mean, signed net or time-until — usable across every card without a HA helper.`},canvas:{icon:`mdi:image-size-select-actual`,title:`Canvas`,desc:`Placement mode (Precision or Grid), base size, fit, extend margins, the canvas box and the background image set.`},defaults:{icon:`mdi:palette`,title:`Global Defaults`,desc:`Default box, value and label styling plus fonts, gaps and element fill colors. Cards and fields inherit these unless overridden.`},templates:{icon:`mdi:bookmark-multiple`,title:`Templates`,desc:`Save the current layout as a portable template, or import one to replace the configuration.`},health:{icon:`mdi:stethoscope`,title:`Config Health`,desc:`Read-only checks over the whole configuration: references that no longer resolve, entities Home Assistant does not have, and values only reachable from the YAML editor. Every row opens the screen that owns it.`},about:{icon:`mdi:information-outline`,title:`About`,desc:`Card version, documentation and project links.`}},F._RIBBON_ITEMS=[{tab:`cards`,panel:`mosaic`,icon:`mdi:view-dashboard`,label:`Mosaic Card`,hint:`Values, labels, icons & Element Library`},{tab:`cards`,panel:`popover`,icon:`mdi:picture-in-picture-bottom-right`,label:`Popover Cards`,hint:`Shown on a trigger action`},{tab:`cards`,panel:`embedded`,icon:`mdi:widgets`,label:`Embedded External Cards`,hint:`Any native or custom HA card`},{tab:`elements`,panel:`flows`,icon:`mdi:chart-timeline-variant`,label:`Animated Flow Lines`,hint:`Entity-driven CSS flows`},{tab:`elements`,panel:`zones`,icon:`mdi:gesture-tap-box`,label:`Clickable Zones`,hint:`Bounded action areas`},{tab:`elements`,panel:`virtuals`,icon:`mdi:memory`,label:`Virtual Entities`,hint:`Helper-like computed values`},{tab:`settings`,panel:`canvas`,icon:`mdi:image-size-select-actual`,label:`Canvas`,hint:`Background, aspect & placement mode`},{tab:`settings`,panel:`defaults`,icon:`mdi:palette`,label:`Global Defaults`,hint:`Inherited element styling`},{tab:`settings`,panel:`templates`,icon:`mdi:bookmark-multiple`,label:`Templates`,hint:`Import & export layout`},{tab:`settings`,panel:`health`,icon:`mdi:stethoscope`,label:`Config Health`,hint:`Broken references & YAML-only values`},{tab:`settings`,panel:`about`,icon:`mdi:information-outline`,label:`About`,hint:`Version, links & support`}],F._SEARCH_LIMIT=30,F._BLANK_RULE_DEF={key:`fsec:blankform`,label:`Spacer`,hint:`Gap height`,icon:`mdi:crop-square-outline`,paths:[`blank_gap`]},F._CARD_BG_PATHS=[`url`,`entity`,`rules`,`fit`,`opacity`,`width`,`height`,`padding_top`,`padding_bottom`,`padding_left`,`padding_right`],F._CARD_SECTIONS=[{key:`sec:defaults`,label:`Card Defaults`,hint:`Name, anchor, alignment, placement, size, gaps`,icon:`mdi:tune`,terms:`name anchor canvas align alignment columns span width height gap transparent placement flow grid rows cells row gap`,paths:[`name`,`anchor`,`align`,`columns`,`grid_span`,`grid_row_span`,`width`,`height`,`layout_mode`,`grid`,`field_gap`,`column_gap`,`transparent`]},{key:`sec:style`,label:`Card Style`,hint:`Transparent, background, border, shadow`,icon:`mdi:palette`,terms:K,paths:B(`box`,Y)},{key:`sec:text`,label:`Text Styles`,hint:`Value & label style`,icon:`mdi:format-title`,terms:q,paths:[...B(`value_style`,X),...B(`label_style`,X)]},{key:`sec:visibility`,label:`Card Visibility`,hint:`Show / hide by condition`,icon:`mdi:eye-outline`,terms:Gt,paths:[`visible_when`]},{key:`sec:actions`,label:`Actions`,hint:`Tap · hold · double tap`,icon:`mdi:gesture-tap`,terms:Wt,paths:Zt},{key:`sec:bg`,label:`Background Image`,hint:`Image behind the card fields`,icon:`mdi:image-outline`,terms:`url path image fit opacity width height padding cover contain stretch entity state value rules images swap`,paths:B(`bg`,I._CARD_BG_PATHS)}],F._SUM_DEVICE_CLASSES=new Set([`energy`,`gas`,`water`,`volume`,`monetary`]),F._THERMO_PATHS=V(`thermo_`,nn),F._GRAPH_CHROME_PATHS=[`graph_axis_color`,`graph_grid_color`,`graph_zero_line_color`,`graph_baseline_color`,`graph_label_color`,`graph_tick_color`,`graph_label_size`,`graph_unit_label_color`,`graph_bar_label_color`,`graph_legend_label_color`,`graph_gauge_track_color`,`graph_gauge_value_color`,`graph_palette`],F._GAUGE_CHROME_PATHS=[`graph_axis_color`,`graph_tick_color`,`graph_label_size`,`graph_unit_label_color`,`graph_legend_label_color`,`graph_gauge_track_color`,`graph_gauge_color`,`graph_gauge_value_color`,`graph_gauge_value_size`],F._OPEN_GAUGE_CHROME_PATHS=[`graph_tick_color`,`graph_label_size`,`graph_unit_label_color`,`graph_legend_label_color`,`graph_gauge_track_color`,`graph_gauge_color`,`graph_gauge_value_color`,`graph_gauge_value_size`,`graph_gauge_tick_start_color`,`graph_gauge_tick_end_color`,`graph_gauge_major_tick_color`,`graph_gauge_minor_tick_color`],F._STAT_PATHS=[`stat_type`,`stat_characteristic`,`stat_period`,`stat_period_start`,`stat_period_end`,`stat_period_n`,`stat_max_age_hours`,`stat_sampling_size`,`stat_percentile`],F._POS=[`above`,`below`,`left`,`right`],F._OPTION_LAYOUT_KEYS=[`option_icon_position`,`option_show_state`,`option_state_position`,`option_icon_style`,`option_label_style`,`option_state_style`],F._OPTION_LAYOUT_DEF={key:`optlayout`,label:`Option Layout`,hint:`Icon & state position, sizes, separation`,icon:`mdi:view-grid-outline`,paths:[...I._OPTION_LAYOUT_KEYS,...B(`control_style`,$t)]},F._DEFAULTS_SECTIONS=[{key:`sec:card`,label:`Mosaic Card Defaults`,hint:`Field placement, box style, text color and popup behaviour`,icon:`mdi:view-dashboard-outline`,terms:`${K} text colour color white contrast photo scrim backdrop dim overlay expand modal close button radius placement flow grid columns rows cells row gap`,paths:[...B(`card`,Y),`card_text_color`,`card_columns`,`card_layout_mode`,`card_grid_columns`,`card_grid_rows`,`card_field_gap`,`card_column_gap`,`card_grid_row_gap`,...ve]},{key:`sec:popover`,label:`Popover Card Defaults`,hint:`Default columns, size, gaps, style & dimming for every popover card`,icon:`mdi:picture-in-picture-bottom-right`,terms:`${K} popover extended popup panel columns width height gap scrim backdrop dim`,paths:[...xe]},{key:`sec:embedded`,label:`Embedded Card Default`,hint:`Default frame, transparency & CSS for embedded cards`,icon:`mdi:card-outline`,terms:`${K} embedded external third party lovelace frame surround host transparent chrome css`,paths:[...B(`embedded_card`,Y),`embedded_card_transparent`,`embedded_card_extra_css`]},{key:`sec:value`,label:`Value Default`,hint:`Default value text style`,icon:`mdi:function-variant`,terms:q,paths:B(`value`,X)},{key:`sec:label`,label:`Label Default`,hint:`Default label text style`,icon:`mdi:format-title`,terms:q,paths:B(`label`,X)},{key:`sec:control`,label:`Control Default`,hint:`Per-control style sections`,icon:`mdi:toggle-switch-outline`},{key:`sec:customcolors`,label:`Custom Colors`,hint:`Reusable css color variables`,icon:`mdi:language-css3`,paths:[`custom_colors`]},{key:`sec:customvars`,label:`Custom Variables`,hint:`Reusable sizes, shadows and other values`,icon:`mdi:code-braces`,paths:[`custom_vars`]},{key:`sec:layout`,label:`Layout & Fonts`,hint:`Fonts and units, for every card type`,icon:`mdi:format-size`,paths:[`power_unit`,`stat_update_interval`,`font_family`,`mono_font_family`]},{key:`sec:elements`,label:`Element Library`,hint:`Thermometer, battery, tank, inverter, gauge`,icon:`mdi:palette-swatch-outline`},{key:`sec:reset`,label:`Reset & Rerun Wizard`,hint:`Clear all cards, flows, zones & background`,icon:`mdi:restore-alert`}],F.SEPARATION_KEYS=[...$t,...en],F._CONTROL_DEFAULTS_SECTIONS=[{key:`cd:common`,label:`Common`,hint:`Accent color — themes every control`,icon:`mdi:palette`,paths:B(`control_style`,[...Q.accent,`gradient_angle`])},{key:`cd:density`,label:`Density`,hint:`Text size, padding and gap for every control`,icon:`mdi:arrow-collapse-vertical`,paths:[`control_font_size`,`control_padding`,`control_gap`]},{key:`cd:toggle`,label:`Toggle`,hint:`On / off colors`,icon:`mdi:toggle-switch-outline`,paths:B(`control_style`,Q.toggle)},{key:`cd:slider`,label:`Slider`,hint:`Track, fill, thumb, height`,icon:`mdi:tune-variant`,paths:B(`control_style`,Q.slider)},{key:`cd:dropdown`,label:`Dropdown`,hint:`Border, background, menu, selected`,icon:`mdi:form-dropdown`,paths:B(`control_style`,Q.dropdown)},{key:`cd:selector`,label:`Button Group`,hint:`Container, active / inactive, separation`,icon:`mdi:view-dashboard-variant-outline`,terms:`selector segmented options option cells row wrap`},{key:`cd:input`,label:`Input`,hint:`Border, background, focus`,icon:`mdi:form-textbox`,paths:B(`control_style`,Q.input)},{key:`cd:spinbox`,label:`Spin Box`,hint:`Border, button, hover, width`,icon:`mdi:numeric`,paths:B(`control_style`,Q.spinbox)},{key:`cd:button`,label:`Button`,hint:`Container, active / inactive`,icon:`mdi:gesture-tap-button`},{key:`cd:container`,label:`Container Box`,hint:`Box behind every control`,icon:`mdi:square-rounded-outline`,terms:K,paths:B(`control`,Y)},{key:`cd:variants`,label:`Variant Builder`,hint:`Create and manage custom control variants`,icon:`mdi:shape-plus`}],F._ELEM_LIB_SECTIONS=[{key:`el:thermo-v`,label:`Thermometer (Vertical)`,hint:`Ticks, grid, fill, temperature text`,icon:`mdi:thermometer`,terms:qt,paths:V(`thermo_`,rn)},{key:`el:thermo-h`,label:`Thermometer (Horizontal)`,hint:`Ticks, grid, fill, temperature text`,icon:`mdi:thermometer`,terms:qt,paths:V(`thermo_h_`,rn)},{key:`el:bat-h`,label:`Battery (Horizontal)`,hint:`Fill & gradient`,icon:`mdi:battery`,paths:V(`battery_h_`,on)},{key:`el:bat-v`,label:`Battery (Vertical)`,hint:`Fill & gradient`,icon:`mdi:battery`,paths:V(`battery_v_`,on)},{key:`el:tank-cyl`,label:`Tank (Cylinder)`,hint:`Fill, direction, wall`,icon:`mdi:barrel`,paths:V(`tank_cylinder_`,an)},{key:`el:tank-water`,label:`Tank - Water`,hint:`Fill, direction, wall`,icon:`mdi:water`,paths:V(`tank_water_`,an)},{key:`el:tank-ferm`,label:`Tank - Fermenter`,hint:`Fill, direction, wall`,icon:`mdi:flask-outline`,paths:V(`tank_fermenter_`,an)},{key:`el:tank-cone`,label:`Tank - Cone`,hint:`Fill, direction, wall`,icon:`mdi:triangle-outline`,paths:V(`tank_cone_`,an)},{key:`el:graph`,label:`Graph`,hint:`Axis, grid, labels, legend, palette`,icon:`mdi:chart-line`,terms:`graph chart axis grid gridline zero baseline label labels tick ticks unit legend bar palette colour color size chrome default defaults dashboard every all`,paths:[`graph_axis_color`,`graph_grid_color`,`graph_zero_line_color`,`graph_baseline_color`,`graph_label_color`,`graph_tick_color`,`graph_label_size`,`graph_unit_label_color`,`graph_legend_label_color`,`graph_bar_label_color`,`graph_palette`,`graph_extra_css`]},{key:`el:gauge`,label:`Gauge`,hint:`Track, arc, value, ticks, sweep`,icon:`mdi:speedometer`,terms:`gauge arc dial needle track height thickness value size sweep degrees tick ticks major minor mark marks gradient colour color default defaults dashboard every all`,paths:[`graph_gauge_track_color`,`graph_gauge_track_height`,`graph_gauge_color`,`graph_gauge_value_color`,`graph_gauge_value_size`,`graph_gauge_sweep`,`graph_gauge_ticks`,`graph_gauge_tick_start_color`,`graph_gauge_tick_end_color`,`graph_gauge_major_tick_color`,`graph_gauge_minor_tick_color`,`graph_gauge_major_tick_height`,`gauge_extra_css`]},{key:`el:inverter`,label:`Inverter`,hint:`Line color`,icon:`mdi:sine-wave`,paths:[`inverter_line_color`,`inverter_extra_css`]}],F.ELEM_CSS_KEY={"el:thermo-v":`thermo_extra_css`,"el:thermo-h":`thermo_h_extra_css`,"el:bat-h":`battery_h_extra_css`,"el:bat-v":`battery_v_extra_css`,"el:tank-cyl":`tank_cylinder_extra_css`,"el:tank-water":`tank_water_extra_css`,"el:tank-ferm":`tank_fermenter_extra_css`,"el:tank-cone":`tank_cone_extra_css`,"el:inverter":`inverter_extra_css`,"el:graph":`graph_extra_css`,"el:gauge":`gauge_extra_css`},F._POPOVER_GLOBAL_DEFAULTS_DEF={key:`defaults-global`,label:`Popover Card Defaults`,hint:`Default columns, size, gaps & style for every popover card`,icon:`mdi:tune`,paths:[`columns`,`width`,`height`,`field_gap`,`column_gap`,...B(`card`,Y),...B(`label`,X),...B(`value`,X)]},F._POPOVER_CARD_SECTIONS=[{key:`sec:defaults`,label:`Card Defaults`,hint:`Columns, width %, height %, gaps`,icon:`mdi:tune`,paths:[`name`,`columns`,`width`,`height`,`align`,`field_gap`,`column_gap`]},{key:`sec:style`,label:`Card Style`,hint:`Inherit or override background, border, shadow, blur`,icon:`mdi:palette`,terms:`${K} use global inherit override`,paths:B(`box`,Y)},{key:`sec:text`,label:`Text Styles`,hint:`Inherit or override label & value style`,icon:`mdi:format-title`,terms:`${q} use global inherit override`,paths:[...B(`label_style`,X),...B(`value_style`,X)]}],F._COPYABLE_CARD_STYLE_KEYS=Y,F._CANVAS_SECTIONS=[{key:`sec:mode`,label:`Placement Mode`,hint:`Precision or Grid`,icon:`mdi:grid`,paths:[`canvas.layout_mode`,`canvas.grid.columns`,`canvas.grid.rows`,`canvas.grid.padding`]},{key:`sec:size`,label:`Canvas Size`,hint:`Base size, fit & extend`,icon:`mdi:aspect-ratio`,paths:[`canvas.width`,`canvas.height`,`canvas.fit`,`canvas.extend.top`,`canvas.extend.right`,`canvas.extend.bottom`,`canvas.extend.left`]},{key:`sec:box`,label:`Canvas Box`,hint:`Canvas background & border`,icon:`mdi:image-frame`,terms:K,paths:B(`canvas.box`,Y)},{key:`sec:bg`,label:`Background`,hint:`Method, images & EV count`,icon:`mdi:image-multiple`,terms:`method single image day night state entity rules value swap url path picker library media`,paths:[`background.source`,`background.sun_entity`,`background.sun_attribute`,`background.mode_entity`,`background.mode_attribute`,`background.fit`,`background.images`,`background.url`,`background.entity`,`background.rules`,`ev_count`]}],F._TEMPLATE_SECTIONS=[{key:`sec:export`,label:`Export Template`,hint:`Save the current layout as a file`,icon:`mdi:download`},{key:`sec:import`,label:`Import Template`,hint:`Load a saved layout file`,icon:`mdi:upload`},{key:`sec:varexport`,label:`Export Control Variants`,hint:`Save this card's custom variants as a file`,icon:`mdi:shape-plus`},{key:`sec:varimport`,label:`Import Control Variants`,hint:`Merge custom variants from a file`,icon:`mdi:shape-outline`}],F._VIRTUAL_OPS=[{value:`add`,label:`Add (sum all)`},{value:`subtract`,label:`Subtract (first − rest)`},{value:`mean`,label:`Mean (average)`},{value:`signed_net`,label:`Signed net (input[0] − input[1])`},{value:`time_until`,label:`Time Until`},{value:`statistic`,label:`Statistic`}],F._ZONE_SECTIONS=[{key:`sec:defaults`,label:`Zone Defaults`,hint:`Name, position, anchor, size, overlay`,icon:`mdi:tune`,terms:`name x y position width height color radius`,paths:[`name`,`position.x`,`position.y`,`anchor`,`width`,`height`,`color`,`radius`]},{key:`sec:actions`,label:`Actions`,hint:`Tap · hold · double tap`,icon:`mdi:gesture-tap`,terms:Wt,paths:Zt}],F._FLOW_STYLES=[`dashes`,`dots`,`fluid`,`particles`],F._FLOW_SIDES=[`top`,`right`,`bottom`,`left`,`center`],F._FLOW_SECTIONS=[{key:`sec:defaults`,label:`Flow Defaults`,hint:`Name, entity, min display power, invert`,icon:`mdi:tune`,paths:[`name`,`entity`,`min_power`,`invert`]},{key:`sec:speed`,label:`Speed`,hint:`Slowest / fastest value → animation speed`,icon:`mdi:speedometer`,paths:[`speed_min_value`,`speed_max_value`,`speed_min_duration`,`speed_max_duration`,`duration`]},{key:`sec:style`,label:`Line Style`,hint:`Style, colors, width, curve`,icon:`mdi:brush-variant`,terms:`dashes dots fluid particles duration count`,paths:[`style`,`forward_color`,`color`,`reverse_color`,`width`,`particle_count`,`curve`]}],F._ACTION_LABELS={tap_action:`Tap`,hold_action:`Hold`,double_tap_action:`Double tap`},F._ACTION_HINTS={tap_action:`What a single tap does. Leave blank for nothing.`,hold_action:`What a press-and-hold does. Leave blank for nothing.`,double_tap_action:`What two quick taps do. Leave blank for nothing.`},F._PSEUDO_ACTIONS=[{id:`mosaic.open_popover`,action:`open-extended`,name:`Open Popover`,description:`Show one of this card's popover cards.`},{id:`mosaic.expand_card`,action:`expand-card`,name:`Expand Card`,description:`Expand this card to fill the canvas.`},{id:`mosaic.fire_dom_event`,action:`fire-dom-event`,name:`Fire DOM Event`,description:`Fire a browser DOM event for another frontend add-on to pick up.`},{id:`ui.more_info`,action:`more-info`,name:`More info`,description:`Open the entity's more-info dialog.`},{id:`ui.toggle`,action:`toggle`,name:`Toggle`,description:`Toggle the entity.`},{id:`ui.navigate`,action:`navigate`,name:`Navigate`,description:`Go to another dashboard view.`},{id:`ui.url`,action:`url`,name:`Open URL`,description:`Open a link.`},{id:`ui.assist`,action:`assist`,name:`Assist`,description:`Open the Assist dialog.`}],F._PSEUDO_SERVICES=(()=>{let e={};for(let t of I._PSEUDO_ACTIONS){let n=t.id.indexOf(`.`),r=t.id.slice(0,n);(e[r]??={})[t.id.slice(n+1)]={name:t.name,description:t.description,fields:{}}}return e})(),F._PSEUDO_TITLES={"component.mosaic.title":`Mosaic`,"component.ui.title":`Interface`},F._NAV_SELECTOR={navigation:{}},F._EMB_SECTIONS=[{key:`sec:config`,label:`Card Config`,hint:`Pick card type & edit config`,icon:`mdi:widgets`,paths:[`name`,`card_config`]},{key:`sec:pos`,label:`Position & Size`,hint:`Anchor, width, span, height`,icon:`mdi:arrow-expand-all`,paths:[`position.x`,`position.y`,`anchor`,`grid_span`,`width`,`height`]},{key:`sec:appear`,label:`Card Style`,hint:`Frame, transparency & CSS`,icon:`mdi:palette`,terms:`${K} transparent chrome frame surround use global inherit override embedded external card css`,paths:[`transparent`,`extra_css`,...B(`box`,Y)]},{key:`sec:visibility`,label:`Card Visibility`,hint:`Show / hide by condition`,icon:`mdi:eye-outline`,terms:Gt,paths:[`visible_when`]}],F.styles=[re`
      :host {
        display: block;
        font-size: 16px;
        color: var(--primary-text-color);

        

        --mce-field-h: 30px;
        --mce-field-radius: 6px;
        --mce-field-font-size: 15px;
        --mce-field-bg: var(--primary-background-color, rgba(0,8,18,0.7));
        --mce-field-border-color: var(--divider-color, rgba(0,212,255,0.18));
        --mce-field-focus-color: var(--mce-accent);
        --mce-field-text: var(--primary-text-color, #c8e0ec);

        

        --mce-accent: var(--accent-color, #00d4ff);
        --mce-accent-fill: color-mix(in srgb, var(--mce-accent) 8%, transparent);
        --mce-accent-fill-strong: color-mix(in srgb, var(--mce-accent) 16%, transparent);
        --mce-accent-line: color-mix(in srgb, var(--mce-accent) 45%, transparent);
        

        --mce-primary: var(--primary-color, #00d4ff);
        --mce-primary-fill: color-mix(in srgb, var(--mce-primary) 8%, transparent);
        --mce-primary-fill-strong: color-mix(in srgb, var(--mce-primary) 16%, transparent);
        --mce-primary-line: color-mix(in srgb, var(--mce-primary) 45%, transparent);
        

        --mce-fill-subtle: color-mix(in srgb, var(--primary-text-color, #fff) 5%, transparent);
        

        --mce-scrim: rgba(0,0,0,0.55);
        --mce-checker: var(--secondary-background-color, #444);
        --mce-checker-sq: color-mix(in srgb, var(--mce-checker) 78%, var(--primary-text-color, #fff));
        

        --mce-action-copy: #00d4ff;
        --mce-action-paste: #50c878;
        --mce-action-remove: #ff5050;
        

        --mce-chip-label: #00d4ff;
        --mce-chip-label-fg: #5aadcc;
        --mce-chip-value: #ffffff;
        --mce-chip-value-fg: #dddddd;
        --mce-chip-newline: #ffc800;
        --mce-chip-newline-fg: #b89900;
      }
       
      .ec-about {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
      .ec-about-version {
        font-size: 13px;
        color: var(--secondary-text-color);
        font-family: monospace;
      }
      .ec-about-link {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: var(--mce-primary);
        text-decoration: none;
        font-size: 14px;
      }
      .ec-about-link:hover {
        text-decoration: underline;
      }
      .ec-about-link ha-icon {
        --mdc-icon-size: 18px;
      }
      .ec-about-kofi img {
        display: block;
        border-radius: 6px;
      }

       
      .ec-tour {
        position: fixed; right: 18px; bottom: 18px; z-index: 9999;
        width: 340px; max-width: calc(100vw - 36px);
        background: var(--card-background-color, #0b1622);
        color: var(--primary-text-color, #e8f4ff);
        border: 1px solid var(--divider-color, rgba(255, 255, 255, 0.12));
        border-radius: 12px; padding: 14px 16px;
        box-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
      }
      .ec-tour-head { display: flex; align-items: baseline; gap: 8px; margin-bottom: 6px; }
      .ec-tour-title { font-weight: 600; font-size: 14px; flex: 1; }
      .ec-tour-count { font-size: 11px; opacity: 0.6; }
      .ec-tour-body { margin: 0 0 12px; font-size: 12.5px; line-height: 1.5; color: var(--secondary-text-color, #b8c8d8); }
      .ec-tour-btns { display: flex; gap: 8px; align-items: center; }
      .ec-tour-spacer { flex: 1; }

       
      

      .ec-wizard { padding: 24px; min-height: 280px; display: flex; flex-direction: column; background: var(--card-background-color, #0b131d); border-radius: 8px; }
      .ec-wiz-welcome { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px; padding: 16px 0; }
      .ec-wiz-icon { font-size: 48px; line-height: 1; }
      .ec-wiz-title { font-size: 20px; font-weight: 700; color: var(--mce-primary); margin: 0; }
      .ec-wiz-heading { font-size: 15px; font-weight: 600; color: var(--mce-primary); margin: 0 0 16px; }
      .ec-wiz-desc { font-size: 13px; color: var(--secondary-text-color, #aaa); margin: 0 0 16px; line-height: 1.5; }
      .ec-wiz-field { display: flex; flex-direction: column; gap: 4px; margin-bottom: 14px; }
      .ec-wiz-label { font-size: 12px; color: var(--secondary-text-color, #aaa); font-weight: 500; }
      .ec-wiz-input {
        background: var(--mce-field-bg);
        border: 1px solid var(--mce-field-border-color);
        border-radius: 6px; color: var(--primary-text-color, #fff); font-size: 13px;
        padding: 7px 10px; width: 100%; box-sizing: border-box;
      }
      .ec-wiz-input:focus { outline: none; border-color: var(--mce-field-focus-color); }
      .ec-wiz-select {
        background: var(--mce-field-bg);
        border: 1px solid var(--mce-field-border-color);
        border-radius: 6px; color: var(--primary-text-color, #fff); font-size: 13px;
        padding: 7px 10px; width: 100%; cursor: pointer;
      }
      .ec-wiz-select:focus { outline: none; border-color: var(--mce-field-focus-color); }
      .ec-wiz-row { display: flex; gap: 10px; margin-top: 20px; }
      .ec-wiz-end { justify-content: flex-end; }
      .ec-wiz-space { justify-content: space-between; }
      .ec-wiz-btn-primary {
        background: var(--mce-primary-fill-strong); border: 1px solid var(--mce-primary-line);
        border-radius: 20px; color: var(--mce-primary); font-size: 13px; font-weight: 600;
        padding: 8px 20px; cursor: pointer; letter-spacing: 0.04em;
      }
      .ec-wiz-btn-primary:hover { background: var(--mce-primary-fill-strong); box-shadow: 0 0 10px var(--mce-primary-line); }
      .ec-wiz-btn-ghost {
        background: transparent; border: 1px solid var(--divider-color, rgba(255,255,255,0.2));
        border-radius: 20px; color: var(--secondary-text-color, #888); font-size: 13px;
        padding: 8px 16px; cursor: pointer;
      }
      .ec-wiz-btn-ghost:hover { border-color: var(--divider-color, rgba(255,255,255,0.4)); color: var(--primary-text-color, #ccc); }
      .ec-wiz-btn-primary:disabled { opacity: 0.4; cursor: default; pointer-events: none; }
      .ec-wiz-type-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 4px 0 8px; }
      .ec-wiz-type-btn {
        display: flex; flex-direction: column; align-items: center; gap: 5px; text-align: center;
        padding: 16px 10px; border-radius: 10px; cursor: pointer;
        border: 2px solid var(--divider-color, rgba(255,255,255,0.1)); background: var(--mce-fill-subtle);
        transition: border-color 0.15s, background 0.15s;
      }
      .ec-wiz-type-btn:hover { border-color: var(--mce-primary-line); background: var(--mce-primary-fill); }
      .ec-wiz-type-btn.selected { border-color: var(--mce-accent); background: var(--mce-accent-fill-strong); }
      .ec-wiz-type-icon { font-size: 26px; line-height: 1; }
      .ec-wiz-type-title { font-size: 13px; font-weight: 600; color: var(--primary-text-color, #fff); }
      .ec-wiz-type-desc { font-size: 11px; color: var(--secondary-text-color, #888); line-height: 1.4; }
      .ec-wiz-ev-label { font-size: 12px; font-weight: 600; color: var(--mce-primary); margin-bottom: 10px; }
      .ec-wiz-reset-row { margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--divider-color, rgba(255,255,255,0.08)); display: flex; justify-content: flex-end; }
      .ec-wiz-btn-reset {
        background: var(--mce-accent);
        border: none;
        border-radius: 6px;
        color: var(--text-primary-color, #fff);
        font-size: 12px;
        padding: 5px 14px; cursor: pointer;
      }

       
      

      .ec-preview {
        position: relative;
        inset: auto;
        width: 100%;
        height: auto;
        max-width: none;
        max-height: none;
        margin: 0;
        padding: 0;
        border: none;
        background: transparent;
        color: inherit;
      }
      .ec-preview-card {
        display: block;
        width: 100%;
        --ha-card-padding: 0px;
        --ha-card-border-width: 0px;
        --ha-card-box-shadow: none;
      }
      .ec-canvas-area {
        position: relative;
        width: 100%;
      }
      .ec-open-editor-wrap {
        padding: 14px;
      }
      .ec-open-editor-btn {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        padding: 13px;
        border: none;
        border-radius: 8px;
        background: var(--mce-primary);
        color: var(--text-primary-color, #fff);
        font-size: 14px;
        font-weight: 600;
        letter-spacing: 0.02em;
        cursor: pointer;
        box-shadow: 0 3px 10px var(--mce-primary-line);
      }
      

      .ec-open-editor-btn:hover { filter: brightness(1.1); box-shadow: 0 5px 16px var(--mce-primary-line); }
      .ec-open-editor-btn ha-icon { --mdc-icon-size: 20px; }

       
      .ec-preview--expanded {
        position: relative;
        inset: 0;
        z-index: 9999;
        background: var(--primary-background-color, #111);
        outline: none;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        width: 70vw;
        height: auto;
        margin: auto;
      }
      .ec-expanded-bottom-bar {
        display: flex;
        flex-direction: row;
        align-items: center;
        background: var(--card-background-color, rgba(8,18,28,0.92));
        color: var(--primary-text-color);
        border-top: 1px solid var(--divider-color, rgba(0,212,255,0.18));
        padding: 6px 10px;
        box-sizing: border-box;
        gap: 8px;
        min-height: 80px;
      }
      .ec-preview--expanded .ec-expanded-bottom-bar {
        flex: 0 0 auto;
        z-index: 10;
      }
      .ec-preview--expanded .ec-canvas-area {
        flex: 0 0 auto;
        margin: auto;
      }
      .ec-bottom-bar-left {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }
      .ec-bottom-bar-center {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        overflow: hidden;
        padding: 0 8px;
        gap: 2px;
      }
      .ec-hint-text {
        font-size: 12px;
        

        color: var(--secondary-text-color, #7fa7bd);
        font-style: italic;
        text-align: center;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .ec-quick-panel {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        gap: 10px;
        align-items: center;
        justify-content: center;
      }
      .ec-quick-field {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
      }
      .ec-quick-field span {
        font-size: 14px;
        color: var(--primary-text-color, #c8e0ec);
        white-space: nowrap;
      }
      .ec-quick-field input {
        width: 6em;
      }
      .ec-side-close {
        background: var(--mce-primary);
        border: none;
        border-radius: 6px;
        

        color: var(--text-primary-color, #fff);
        font-size: 14px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
      }
      .ec-btn-done {
        background: var(--mce-primary);
        border: none;
        border-radius: 6px;
        color: var(--text-primary-color, #fff);
        font-size: 14px;
        font-weight: 700;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        flex-shrink: 0;
      }
      .ec-bar-top .ec-expanded-bottom-bar {
        border-top: none;
        border-bottom: 1px solid var(--divider-color, rgba(0,212,255,0.18));
      }
      .ec-bar-top.ec-preview--expanded .ec-expanded-bottom-bar {
        order: -1;
      }

       
      .ec-grid-overlay {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 0;
      }
      .ec-grid-dot {
        position: absolute;
        width: 4px;
        height: 4px;
        margin: -2px 0 0 -2px;
        border-radius: 50%;
        background: rgba(0,212,255,0.35);
      }

       
      .ec-handles {
        position: absolute;
        inset: 0;
        pointer-events: none;
      }
      .ec-handle {
        position: absolute;
        width: 10px;
        height: 10px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.35);
        border: 1px solid rgba(255, 255, 255, 0.8);
        transform: translate(-50%, -50%);
        pointer-events: auto;
        cursor: grab;
        box-sizing: border-box;
        transition: width 0.1s, height 0.1s, background 0.1s;
      }
      .ec-handle.selected {
        width: 12px;
        height: 12px;
        background: transparent;
        border: 2px solid var(--mce-accent);
        box-shadow: 0 0 4px var(--mce-accent);
      }
      .ec-handle.multi {
        width: 12px;
        height: 12px;
        background: transparent;
        border: 2px dashed var(--mce-accent);
        opacity: 0.7;
      }
      .ec-handle:active {
        cursor: grabbing;
      }
      .ec-handle.grouped::after {
        content: '';
        position: absolute;
        inset: -3px;
        border-radius: 50%;
        border: 1px dotted rgba(255, 200, 0, 0.8);
        pointer-events: none;
      }
      .ec-card-ov,
      .ec-emb-ov {
        position: absolute;
        box-sizing: border-box;
        pointer-events: auto;
        cursor: grab;
        background: transparent;
        border-radius: 4px;
      }
      .ec-card-ov:hover,
      .ec-emb-ov:hover {
        box-shadow: inset 0 0 0 1px rgba(0, 212, 255, 0.35);
      }
      .ec-card-ov:active,
      .ec-emb-ov:active {
        cursor: grabbing;
      }
      .ec-card-ov.selected,
      .ec-emb-ov.selected {
        box-shadow: inset 0 0 0 2px var(--mce-accent);
      }
      .ec-card-ov.multi,
      .ec-emb-ov.multi {
        outline: 2px dashed var(--mce-accent);
        outline-offset: -2px;
      }
      .ec-card-ov.grouped,
      .ec-emb-ov.grouped {
        outline: 1px dotted rgba(255, 200, 0, 0.8);
        outline-offset: -1px;
      }
      .ec-emb-handle.grouped::after {
        content: '';
        position: absolute;
        inset: -3px;
        border-radius: 3px;
        border: 1px dotted rgba(255, 200, 0, 0.8);
        pointer-events: none;
      }
      .ec-emb-handle {
        position: absolute;
        width: 12px;
        height: 12px;
        border-radius: 3px;
        background: rgba(180, 100, 255, 0.35);
        border: 1px solid rgba(200, 130, 255, 0.85);
        transform: translate(-50%, -50%) rotate(45deg);
        pointer-events: auto;
        cursor: grab;
        box-sizing: border-box;
        transition: width 0.1s, height 0.1s, background 0.1s;
      }
      .ec-emb-handle.selected {
        width: 14px;
        height: 14px;
        background: transparent;
        border: 2px solid #c87aff;
        box-shadow: 0 0 6px rgba(180, 100, 255, 0.7);
      }
      .ec-emb-handle:active { cursor: grabbing; }

       
      .ec-controls {
        background: var(--card-background-color, #070f1a);
        padding: 0;
        border-top: 1px solid var(--divider-color, rgba(0,212,255,0.1));
      }
      .ec-preview--expanded .ec-controls {
        position: absolute;
        bottom: 41px;
        left: 0;
        right: 0;
        max-height: 45%;
        overflow-y: auto;
        z-index: 10;
        border-top: 1px solid var(--divider-color, rgba(0,212,255,0.3));
      }
      .ec-section {
        border-bottom: 1px solid var(--divider-color, rgba(255,255,255,0.05));
        padding: 10px 14px;
      }
      .ec-section--fields {
        background: var(--primary-background-color, rgba(0,180,220,0.07));
        min-height: 500px;
      }
      .ec-section:not(.ec-section--fields) + .ec-section--fields {
        margin-top: 8px;
        border-top: 1px solid var(--divider-color, rgba(0,212,255,0.18));
      }
      .ec-tu-chip {
        display: inline-flex;
        align-items: center;
        padding: 2px 9px;
        border-radius: 10px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.04em;
        white-space: nowrap;
      }
      .ec-tu-chip--label {
        background: color-mix(in srgb, var(--mce-chip-label) 12%, transparent);
        color: var(--mce-chip-label-fg);
        border: 1px solid color-mix(in srgb, var(--mce-chip-label) 28%, transparent);
      }
      .ec-tu-chip--value {
        background: color-mix(in srgb, var(--mce-chip-value) 9%, transparent);
        color: var(--mce-chip-value-fg);
        border: 1px solid color-mix(in srgb, var(--mce-chip-value) 18%, transparent);
      }
      .ec-tu-chip--newline {
        background: color-mix(in srgb, var(--mce-chip-newline) 9%, transparent);
        color: var(--mce-chip-newline-fg);
        border: 1px solid color-mix(in srgb, var(--mce-chip-newline) 22%, transparent);
      }
      .ec-section-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 8px;
      }
      .ec-section-title {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        color: var(--secondary-text-color, #4a8aaa);
      }
      .ec-hint { font-size: 11px; color: var(--secondary-text-color, #777); margin: -6px 0 8px; line-height: 1.4; }
      .ec-subsection-title {
        font-size: 12px;
        font-weight: 700;
        color: var(--secondary-text-color, #5aadcc);
        margin: 18px 0 8px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        padding: 10px 0 0;
        border-top: 1px solid var(--divider-color, rgba(255,255,255,0.08));
      }
      .ec-section > .ec-subsection-title:first-child {
        border-top: none;
        padding-top: 0;
        margin-top: 4px;
      }
      

      .ec-slider-pt .ec-subsection-title {
        border-top: none;
        padding-top: 0;
      }
      .ec-slider-pt + .ec-slider-pt {
        border-top: 1px solid var(--divider-color, rgba(255,255,255,0.08));
        margin-top: 12px;
        padding-top: 16px;
      }
      .ec-subsection-title--minor {
        font-size: 11.5px;
        font-weight: 600;
        font-style: normal;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        margin: 12px 0 5px;
        color: var(--secondary-text-color, #4a8aaa);
        padding: 0;
        border: none;
      }

       
      

      .ec-nav-toolbar {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 2px;
        padding: 4px 14px 0;
        background: var(--card-background-color, #070f1a);
      }
      

      .ec-help-hint {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        margin-left: 2px;
        border-radius: 50%;
        border: 1px solid color-mix(in srgb, var(--mce-accent) 45%, transparent);
        background: color-mix(in srgb, var(--mce-accent) 10%, transparent);
        color: var(--mce-accent);
        font-size: 13px;
        font-weight: 700;
        line-height: 1;
        cursor: help;
        user-select: none;
      }
      .ec-help-hint:hover {
        background: color-mix(in srgb, var(--mce-accent) 20%, transparent);
      }
      .ec-breadcrumb {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 2px;
        padding: 4px 14px 8px;
        font-size: 12px;
        border-bottom: 1px solid var(--divider-color, rgba(0,212,255,0.12));
        background: var(--card-background-color, #070f1a);
      }
      .ec-crumb {
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 3px 6px;
        border-radius: 4px;
        font-weight: 500;
        font-size: 12px;
        font-family: inherit;
        color: var(--secondary-text-color, #6b93a8);
        

        max-width: 9em;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ec-crumb:hover {
        background: var(--mce-primary-fill-strong);
      }
      .ec-crumb--active { color: var(--mce-accent); }
      .ec-crumb-sep {
        --mdc-icon-size: 14px;
        color: var(--secondary-text-color, #567788);
        opacity: 0.7;
      }
      .ec-undo-btn {
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 3px 6px;
        border-radius: 4px;
        color: var(--secondary-text-color, #6b93a8);
        --mdc-icon-size: 16px;
        display: flex;
        align-items: center;
      }
      .ec-undo-btn:hover:not(:disabled) {
        background: var(--mce-primary-fill-strong);
        color: var(--mce-primary);
      }
      .ec-undo-btn:disabled { opacity: 0.35; cursor: default; }
      .ec-undo-toast {
        position: fixed;
        left: 50%;
        bottom: 20px;
        transform: translateX(-50%);
        z-index: 30;
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 10px 16px;
        border-radius: 6px;
        background: var(--card-background-color, #0a1420);
        border: 1px solid var(--divider-color, rgba(0,212,255,0.25));
        box-shadow: 0 4px 16px rgba(0,0,0,0.45);
        color: var(--primary-text-color, #dceaf2);
        font-size: 13px;
      }
      .ec-undo-toast-btn {
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 3px 6px;
        border-radius: 4px;
        

        font-weight: 600;
        font-size: 13px;
        font-family: inherit;
        text-transform: uppercase;
        letter-spacing: 0.03em;
        color: var(--mce-primary);
      }
      .ec-undo-toast-btn:hover:not(:disabled) {
        background: var(--mce-primary-fill-strong);
      }
      .ec-undo-toast-btn:disabled { opacity: 0.35; cursor: default; }

      .ec-nav-shell { display: flex; min-height: 50vh; }
      .ec-nav-rail {
        flex: 0 0 76px;
        display: flex;
        flex-direction: column;
        padding: 6px 0;
        gap: 2px;
        border-right: 1px solid var(--divider-color, rgba(0,212,255,0.12));
        background: var(--secondary-background-color, #0a1420);
      }
      .ec-nav-tab {
        position: relative;
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 12px 4px 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        font-weight: 500;
        color: var(--secondary-text-color, #6b93a8);
      }
      .ec-nav-tab ha-icon { --mdc-icon-size: 21px; }
      .ec-nav-tab:hover { background: var(--mce-primary-fill); }
      .ec-nav-tab.active { color: var(--mce-accent); }
      .ec-nav-tab.active::before {
        content: '';
        position: absolute;
        left: 0; top: 6px; bottom: 6px;
        width: 3px;
        background: var(--mce-accent);
        border-radius: 0 3px 3px 0;
      }
      .ec-nav-list { flex: 1; min-width: 0; overflow-y: auto; padding: 4px 0; }
      

      .ec-nav-tab-badge {
        position: absolute;
        top: 5px;
        right: 9px;
        min-width: 16px;
        height: 16px;
        line-height: 14px;
        font-size: 10px;
        background: var(--error-color, #db4437);
        border-color: var(--error-color, #db4437);
        color: var(--text-primary-color, #fff);
      }

      .ec-nav-item {
        width: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 11px 14px;
        border: none;
        border-bottom: 1px solid var(--divider-color, rgba(255,255,255,0.05));
        background: transparent;
        cursor: pointer;
        text-align: left;
        color: inherit;
        font: inherit;
      }
      .ec-nav-item:hover { background: var(--mce-primary-fill); }
      .ec-nav-item-icon { --mdc-icon-size: 20px; color: var(--mce-primary); flex: 0 0 auto; }
      .ec-nav-item-text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .ec-nav-item-label { font-size: 13.5px; font-weight: 500; color: var(--primary-text-color, #dceaf2); }
      .ec-nav-item-hint {
        font-size: 11px;
        color: var(--secondary-text-color, #6b93a8);
        margin-top: 1px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ec-nav-item-chevron { --mdc-icon-size: 18px; color: var(--secondary-text-color, #567788); flex: 0 0 auto; }

       
      .ec-nav-card {
        width: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 11px;
        padding: 12px;
        margin-bottom: 7px;
        border: 1px solid var(--divider-color, rgba(0,212,255,0.14));
        border-radius: 9px;
        background: transparent;
        cursor: pointer;
        text-align: left;
        color: inherit;
        font: inherit;
        transition: background 0.15s, border-color 0.15s;
      }
      .ec-nav-card:hover {
        background: var(--mce-primary-fill);
        border-color: var(--mce-primary);
      }
      .ec-nav-card-icon { --mdc-icon-size: 20px; color: var(--mce-primary); flex: 0 0 auto; }
      .ec-nav-card-text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .ec-nav-card-label { font-size: 13.5px; font-weight: 500; color: var(--primary-text-color, #dceaf2); }
      .ec-nav-card-hint {
        font-size: 11px;
        color: var(--secondary-text-color, #6b93a8);
        margin-top: 1px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ec-nav-card-chevron { --mdc-icon-size: 18px; color: var(--secondary-text-color, #567788); flex: 0 0 auto; }

       
       
      .ec-nav-card-badge, .ec-nav-tab-badge {
        flex: 0 0 auto;
        min-width: 18px;
        height: 18px;
        padding: 0 5px;
        box-sizing: border-box;
        border-radius: 9px;
        background: var(--mce-accent-fill);
        border: 1px solid var(--mce-accent);
        color: var(--mce-accent);
        font-size: 11px;
        font-weight: 600;
        line-height: 16px;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
       
      .ec-health-group-title { display: flex; align-items: center; gap: 7px; }
      .ec-health-group-title ha-icon { --mdc-icon-size: 17px; color: var(--mce-primary); }
      

      .ec-health-row {
        border: 1px solid var(--divider-color, rgba(0,212,255,0.14));
        border-radius: 9px;
        margin-bottom: 7px;
        overflow: hidden;
      }
      .ec-health-row-body {
        width: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: flex-start;
        gap: 11px;
        padding: 12px 12px 8px;
        border: none;
        background: transparent;
        cursor: pointer;
        text-align: left;
        color: inherit;
        font: inherit;
        transition: background 0.15s;
      }
      .ec-health-row-body:hover:not([disabled]) { background: var(--mce-primary-fill); }
      .ec-health-row-body[disabled] { cursor: default; }
      

      .ec-health-row .ec-nav-card-label { white-space: normal; line-height: 1.35; }
      .ec-health-row--error .ec-nav-card-icon { color: var(--error-color, #db4437); }
      .ec-health-row--info .ec-nav-card-icon { color: var(--secondary-text-color, #6b93a8); }
      .ec-health-row--ignored { opacity: 0.6; }
      .ec-health-row-where {
        font-size: 11px;
        color: var(--secondary-text-color, #6b93a8);
        margin-top: 3px;
      }
      .ec-health-row-actions {
        display: flex;
        justify-content: flex-end;
        gap: 6px;
        padding: 0 10px 9px;
      }
      .ec-health-btn {
        border: 1px solid var(--divider-color, rgba(0,212,255,0.18));
        border-radius: 6px;
        background: transparent;
        color: var(--secondary-text-color, #6b93a8);
        font: inherit;
        font-size: 11.5px;
        line-height: 1.6;
        padding: 2px 10px;
        cursor: pointer;
        transition: color 0.12s, border-color 0.12s, background 0.12s;
      }
      .ec-health-btn:hover { border-color: var(--mce-primary); color: var(--mce-primary); }
      

      .ec-health-btn-remove {
        color: var(--mce-action-remove);
        border-color: color-mix(in srgb, var(--mce-action-remove) 45%, transparent);
      }
      .ec-health-btn-remove:hover {
        color: var(--mce-action-remove);
        border-color: var(--mce-action-remove);
        background: color-mix(in srgb, var(--mce-action-remove) 12%, transparent);
      }
      .ec-health-ignored { margin-top: 14px; }
      .ec-health-ignored-toggle {
        display: flex;
        align-items: center;
        gap: 5px;
        border: none;
        background: transparent;
        cursor: pointer;
        color: var(--secondary-text-color, #6b93a8);
        font: inherit;
        font-size: 12px;
        padding: 4px 0 8px;
      }
      .ec-health-ignored-toggle ha-icon { --mdc-icon-size: 16px; }
      .ec-health-ignored-toggle:hover { color: var(--mce-primary); }
      .ec-health-coverage { margin-top: 10px; }

      .ec-clear-overrides {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        margin: 0 0 12px;
        padding: 8px 10px;
        border: 1px solid var(--divider-color, rgba(0,212,255,0.14));
        border-radius: 9px;
      }
      .ec-clear-overrides-count { font-size: 12px; color: var(--secondary-text-color, #6b93a8); }
      .ec-btn-clear-overrides {
        padding: 5px 11px;
        border-radius: 7px;
        border: 1px solid var(--mce-accent);
        background: var(--mce-accent-fill);
        color: var(--mce-accent);
        font: inherit;
        font-size: 12px;
        cursor: pointer;
      }
      .ec-btn-clear-overrides:hover { background: var(--mce-accent); color: var(--card-background-color, #070f1a); }

       
      .ec-nav-search { width: 100%; box-sizing: border-box; margin: 0 0 8px; }
      .ec-search-results { min-height: 50vh; }
      .ec-search-result.active {
        background: var(--mce-accent-fill);
        border-color: var(--mce-accent);
      }
      .ec-search-result-ctx {
        font-size: 10px;
        color: var(--secondary-text-color, #6b93a8);
        opacity: 0.8;
        margin-top: 1px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ec-search-more {
        font-size: 11px;
        color: var(--secondary-text-color, #6b93a8);
        text-align: center;
        margin: 6px 0 0;
      }

      .ec-panel-header {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        border-bottom: 1px solid var(--divider-color, rgba(0,212,255,0.12));
        background: var(--secondary-background-color, #0a1420);
      }
      .ec-panel-back {
        display: flex;
        align-items: center;
        gap: 4px;
        border: none;
        background: transparent;
        cursor: pointer;
        padding: 6px 8px 6px 4px;
        border-radius: 6px;
        color: var(--primary-text-color, #dceaf2);
        font-size: 12.5px;
        font-weight: 500;
      }
      .ec-panel-back:hover { background: var(--mce-primary-fill); }
      .ec-panel-back ha-icon { --mdc-icon-size: 18px; color: var(--mce-accent); }
      .ec-panel-header-icon { --mdc-icon-size: 18px; color: var(--mce-primary); }
      .ec-panel-header-title { font-size: 14px; font-weight: 600; color: var(--primary-text-color, #dceaf2); }
      .ec-panel-header-spacer { flex: 1; }
      .ec-panel-body { flex: 1; min-height: 50vh; overflow-y: auto; padding: 10px 14px 16px; }
      .ec-panel-desc {
        font-size: 12px;
        line-height: 1.5;
        color: var(--secondary-text-color, #6b93a8);
        margin: 0 0 10px;
      }

       
      .ec-list-row {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 5px 8px;
        border-radius: 6px;
        cursor: pointer;
        margin-bottom: 2px;
        border: 1px solid transparent;
        transition: background 0.15s, border-color 0.15s;
      }
      .ec-list-row:hover {
        background: var(--mce-primary-fill);
        border-color: var(--mce-primary-line);
      }
      .ec-list-row.selected {
        background: var(--mce-accent-fill-strong);
        border-color: var(--mce-accent);
      }
      .ec-list-row.multi {
        background: var(--mce-accent-fill);
        border: 1px dashed var(--mce-accent);
      }
      .ec-list-label {
        flex: 1;
        font-size: 15px;
        color: var(--primary-text-color, #b8d4e0);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

       
      .ec-item-card {
        width: 100%;
        box-sizing: border-box;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 11px 12px;
        margin-bottom: 6px;
        border: 1px solid var(--divider-color, rgba(0,212,255,0.14));
        border-radius: 9px;
        background: transparent;
        cursor: pointer;
        transition: background 0.15s, border-color 0.15s;
        

        user-select: none;
        -webkit-user-select: none;
      }
      .ec-item-card:hover {
        background: var(--mce-primary-fill);
        border-color: var(--mce-primary);
      }
      .ec-item-card.selected {
        background: var(--mce-accent-fill-strong);
        border-color: var(--mce-accent);
      }
      .ec-item-card.multi {
        background: var(--mce-accent-fill);
        border-style: dashed;
        border-color: var(--mce-accent);
      }
      .ec-item-card.ec-dragging { opacity: 0.4; }
      .ec-item-card:focus-visible, .ec-nav-card:focus-visible, .ec-nav-item:focus-visible,
      .ec-list-row:focus-visible,
      .ec-crumb:focus-visible, .ec-nav-tab:focus-visible, .ec-panel-back:focus-visible {
        outline: 2px solid var(--mce-accent);
        outline-offset: -2px;
      }
      .ec-item-card-icon { --mdc-icon-size: 20px; color: var(--mce-primary); flex: 0 0 auto; }
      .ec-item-card-text { flex: 1; min-width: 0; display: flex; flex-direction: column; }
      .ec-item-card-label {
        font-size: 13.5px;
        font-weight: 500;
        color: var(--primary-text-color, #dceaf2);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ec-item-card-sub {
        font-size: 11px;
        color: var(--secondary-text-color, #6b93a8);
        margin-top: 1px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ec-item-card-actions { display: flex; align-items: center; gap: 2px; flex: 0 0 auto; }
      .ec-item-card-chevron { --mdc-icon-size: 18px; color: var(--secondary-text-color, #567788); flex: 0 0 auto; }

       
      .ec-list-filter { width: 100%; box-sizing: border-box; margin: 0 0 8px; }
      .ec-panel-header-title:focus { outline: none; }
      .ec-row {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 7px;
        min-height: 30px;
      }
      .ec-label {
        flex: 0 0 130px;
        font-size: 13px;
        font-weight: 500;
        color: var(--primary-text-color, #dceaf2);
        letter-spacing: 0.01em;
      }
      .ec-control { flex: 1; min-width: 0; }
      

      .ec-label--hinted {
        cursor: help;
        text-decoration: underline dotted
          color-mix(in srgb, var(--primary-text-color, #dceaf2) 35%, transparent);
        text-underline-offset: 3px;
      }
      .ec-label--hinted:hover {
        text-decoration-color: var(--mce-primary, var(--primary-color));
      }
      .ec-label-hint { display: block; font-size: 10.5px; font-weight: 400; color: var(--secondary-text-color, #6b93a8); margin-top: 1px; }
      .ec-opt-control { display: flex; align-items: center; gap: 10px; }
      .ec-opt-inherit {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        

        color: var(--secondary-text-color, #7fa7bd);
        white-space: nowrap;
        cursor: pointer;
        flex: 0 0 auto;
      }
      .ec-opt-target { flex: 1; min-width: 0; }
      .ec-opt-target--disabled { opacity: 0.4; pointer-events: none; }
      .ec-mode-tiles { display: flex; gap: 8px; margin: 6px 0 14px; }
      .ec-mode-tile {
        flex: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 12px;
        border-radius: 8px;
        border: 1px solid var(--divider-color, rgba(0,212,255,0.14));
        background: transparent;
        color: var(--secondary-text-color, #6b93a8);
        font-size: 12px;
        font-weight: 500;
        cursor: pointer;
      }
      .ec-mode-tile ha-icon { --mdc-icon-size: 24px; }
      .ec-mode-tile.active {
        border-color: var(--mce-accent);
        background: var(--mce-accent-fill-strong);
        color: var(--mce-accent);
      }
      .ec-row:has(ha-entity-picker) {
        flex-direction: column;
        align-items: stretch;
        min-height: unset;
      }
      .ec-row:has(ha-entity-picker) .ec-label {
        flex: none;
        margin-bottom: 2px;
      }
      .ec-input, .ec-select {
        width: 100%;
        box-sizing: border-box;
        background: var(--mce-field-bg);
        border: 1px solid var(--mce-field-border-color);
        border-radius: var(--mce-field-radius);
        padding: 5px 8px;
        font-size: var(--mce-field-font-size);
        color: var(--mce-field-text);
        outline: none;
        transition: border-color 0.15s, box-shadow 0.15s;
        -webkit-appearance: none;
        appearance: none;
      }
      .ec-input:focus, .ec-select:focus {
        border-color: var(--mce-field-focus-color);
        box-shadow: 0 0 0 2px var(--mce-accent-fill-strong);
      }
      .ec-input-num { width: 6em; }

      
--md-*/--mdc-* it maps to
              internally, since those are declared in the component's own :host
              and an inherited value loses to that (and HA is migrating off
              Material, so those names are disappearing);
           3. the Material row itself is 3-5 boundaries deep and reachable only
              by the stylesheet _injectPickerStyle pushes into its shadow root.
         .ec-attr-picker is the attribute <ha-selector> and .ec-nav-picker the
         navigate action's; both are two boundaries above their picker, so
         ::part(field) cannot reach them — properties and the injected style do. */
      ha-entity-picker, ha-icon-picker, ha-service-picker, .ec-attr-picker, .ec-nav-picker {
        display: block;
        width: 100%;
        box-sizing: border-box;
        border: 1px solid var(--mce-field-border-color);
        border-radius: var(--mce-field-radius);
        transition: border-color 0.15s;
        --ha-color-form-background: var(--mce-field-bg);
        --ha-color-form-background-disabled: var(--mce-field-bg);
        --ha-border-radius-sm: var(--mce-field-radius);
        --ha-combo-box-item-min-height: var(--mce-field-h);
        --mdc-icon-size: 20px;
      }
      ha-entity-picker:hover, ha-icon-picker:hover,
      ha-service-picker:hover, .ec-attr-picker:hover, .ec-nav-picker:hover {
        border-color: var(--mce-field-focus-color);
      }
      ha-entity-picker::part(field), ha-icon-picker::part(field),
      ha-service-picker::part(field) { min-height: var(--mce-field-h); }

      

      .ec-css-input {
        font-family: monospace;
        font-size: 12px;
        line-height: 1.4;
        resize: vertical;
        min-height: 38px;
        white-space: pre;
      }
      .ec-css-invalid {
        border-color: var(--error-color, #db4437) !important;
        color: var(--error-color, #db4437) !important;
      }

      

      .ec-num-wrap { display: inline-flex; align-items: center; gap: 3px; vertical-align: middle; }
      

      .ec-num-wrap input[type='number'] { -moz-appearance: textfield; }
      .ec-num-wrap input[type='number']::-webkit-inner-spin-button,
      .ec-num-wrap input[type='number']::-webkit-outer-spin-button {
        -webkit-appearance: none;
        appearance: none;
        margin: 0;
      }
      .ec-num-wrap .ec-input-num { width: 6em; }
      .ec-num-wrap .ec-input-num-small { width: 3em; }
      .ec-num-steppers { display: flex; gap: 2px; flex: 0 0 auto; }
      .ec-num-step {
        width: 20px;
        height: 24px;
        padding: 0;
        border: 1px solid var(--divider-color, rgba(0,212,255,0.2));
        border-radius: 5px;
        background: var(--mce-primary);
        color: var(--text-primary-color, #fff);
        font-size: 14px;
        line-height: 1;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      

      .ec-select {
        padding-right: 26px;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%236b93a8' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 6px center;
        background-size: 16px;
      }

      

      input[type="checkbox"] {
        -webkit-appearance: none;
        appearance: none;
        width: 38px;
        height: 21px;
        flex: 0 0 auto;
        border-radius: 11px;
        background: color-mix(in srgb, var(--primary-text-color, #ffffff) 12%, transparent);
        border: 1px solid var(--divider-color, rgba(0,212,255,0.2));
        position: relative;
        cursor: pointer;
        outline: none;
        vertical-align: middle;
        transition: background 0.15s, border-color 0.15s;
      }
      input[type="checkbox"]::before {
        content: '';
        position: absolute;
        top: 1px;
        left: 1px;
        width: 17px;
        height: 17px;
        border-radius: 50%;
        background: var(--card-background-color, #f5f8fa);
        box-shadow: 0 1px 3px rgba(0,0,0,0.4);
        transition: transform 0.15s, background 0.15s;
      }
      input[type="checkbox"]:checked {
        background: var(--mce-accent);
        border-color: var(--mce-accent);
      }
      input[type="checkbox"]:checked::before {
        transform: translateX(17px);
        background: var(--text-primary-color, #fff);
      }
      input[type="checkbox"]:focus-visible {
        box-shadow: 0 0 0 2px var(--mce-accent-fill-strong);
      }

       
      .ec-dual-range { display: flex; align-items: center; gap: 8px; width: 100%; }
      .ec-dual-range-label { font-size: 11px; color: var(--secondary-text-color, #aaa); white-space: nowrap; }
      .ec-dual-range-track { position: relative; flex: 1; height: 22px; }
      .ec-dual-range-track input[type=range] {
        position: absolute; top: 3px; left: 0; width: 100%; margin: 0;
        -webkit-appearance: none; appearance: none;
        background: transparent; pointer-events: none; height: 16px;
      }
      .ec-dual-range-track input[type=range]::-webkit-slider-runnable-track {
        background: var(--divider-color, rgba(255,255,255,0.15)); border-radius: 4px; height: 4px;
      }
      .ec-dual-range-track input[type=range]::-moz-range-track {
        background: var(--divider-color, rgba(255,255,255,0.15)); border-radius: 4px; height: 4px;
      }
      .ec-dual-range-track input[type=range]::-webkit-slider-thumb {
        -webkit-appearance: none; appearance: none; pointer-events: all; cursor: pointer;
        width: 16px; height: 16px; border-radius: 50%;
        background: var(--mce-primary); border: 2px solid rgba(0,0,0,0.35);
        margin-top: -6px;
      }
      .ec-dual-range-track input[type=range]::-moz-range-thumb {
        pointer-events: all; cursor: pointer;
        width: 14px; height: 14px; border-radius: 50%;
        background: var(--mce-primary); border: 2px solid rgba(0,0,0,0.35);
      }

       
      .ec-cp-wrap { position: relative; }
      .ec-color-row { display: flex; align-items: center; gap: 6px; }
      .ec-cp-alpha { padding: 6px 8px 2px; }
      .ec-cp-alpha-label {
        display: block; font-size: 11px; margin-bottom: 3px;
        color: var(--secondary-text-color, #aaa);
      }
      .ec-cp-alpha .ec-opacity-row input[type=range] { max-width: none; }
      .ec-opacity-row { display: flex; align-items: center; gap: 6px; }
      .ec-opacity-row input[type=range] { flex: 1; min-width: 80px; max-width: 140px; }
      .ec-opacity-val { min-width: 36px; text-align: right; font-size: 12px; color: var(--secondary-text-color, #aaa); }
      .ec-color-swatch-btn {
        width: 36px;
        height: 28px;
        flex-shrink: 0;
        border: 1px solid var(--divider-color, rgba(0,212,255,0.3));
        border-radius: 6px;
        cursor: pointer;
        padding: 0;
        

        background-image: linear-gradient(45deg, var(--mce-checker-sq) 25%, transparent 25%),
          linear-gradient(-45deg, var(--mce-checker-sq) 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, var(--mce-checker-sq) 75%),
          linear-gradient(-45deg, transparent 75%, var(--mce-checker-sq) 75%);
        background-size: 8px 8px;
        background-position: 0 0, 0 4px, 4px -4px, -4px 0px;
        background-color: var(--mce-checker);
        position: relative;
      }
      

      .ec-color-swatch-btn::after {
        content: '';
        position: absolute;
        inset: 0;
        border-radius: inherit;
        background: var(--mce-swatch, transparent);
      }
      .ec-color-text {
        flex: 1;
        min-width: 0;
        max-width: 6em;
        font-family: monospace;
        font-size: 12px;
        background: var(--secondary-background-color, rgba(255,255,255,0.06));
        border: 1px solid var(--divider-color, rgba(255,255,255,0.15));
        border-radius: 4px;
        color: var(--primary-text-color, #fff);
        padding: 3px 6px;
        height: 28px;
        box-sizing: border-box;
      }
      .ec-color-text::placeholder { color: var(--secondary-text-color, rgba(255,255,255,0.3)); }
      .ec-cp-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9998;
      }
      .ec-cp-popup {
        

        position: fixed;
        z-index: 9999;
        background: var(--card-background-color, #1a2332);
        border: 1px solid var(--divider-color, rgba(0,212,255,0.3));
        border-radius: 10px;
        padding: 10px;
        box-shadow: 0 8px 32px var(--mce-scrim);
        width: 220px;
        max-width: calc(100vw - 24px);
        max-height: calc(100vh - 24px);
        overflow-y: auto;
      }
       
      .ec-cp-popup:focus { outline: none; }
       
      .ec-cp-grad-toggle {
        display: inline-flex; align-items: center; gap: 4px;
        flex: 0 0 auto; white-space: nowrap; cursor: pointer;
        font-size: 11px; letter-spacing: 0.02em;
        color: var(--secondary-text-color, #aaa);
      }
      .ec-cp-grad-toggle:hover { color: var(--primary-text-color, #ddd); }
      .ec-cp-main { width: 100%; }
       
      .ec-cp-modes {
        display: flex; margin-bottom: 8px; border-radius: 6px; overflow: hidden;
        border: 1px solid var(--divider-color, rgba(255,255,255,0.15));
      }
      .ec-cp-mode {
        flex: 1 1 0; padding: 5px 0; font-size: 11px; cursor: pointer;
        background: transparent; border: none; letter-spacing: 0.04em;
        color: var(--secondary-text-color, #aaa);
      }
      .ec-cp-mode + .ec-cp-mode { border-left: 1px solid var(--divider-color, rgba(255,255,255,0.15)); }
      .ec-cp-mode:hover { background: var(--mce-fill-subtle); color: var(--primary-text-color, #ddd); }
      .ec-cp-mode.active { background: var(--mce-accent-fill-strong); color: var(--mce-accent); font-weight: 600; }
      .ec-cp-popup hex-color-picker {
        width: 100%;
        --cp-border-radius: 6px;
        --cp-color-focus-color: var(--mce-accent);
      }
      .ec-cp-rgb {
        display: flex;
        gap: 6px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--divider-color, rgba(255,255,255,0.08));
      }
      .ec-cp-rgb-label {
        display: flex;
        flex-direction: column;
        align-items: center;
        flex: 1;
        font-size: 10px;
        color: var(--secondary-text-color, #aaa);
        gap: 3px;
      }
      .ec-cp-rgb-input {
        width: 100%;
        text-align: center;
        background: var(--mce-field-bg);
        border: 1px solid var(--mce-field-border-color);
        border-radius: 4px;
        color: var(--mce-field-text);
        font-size: 11px;
        padding: 3px 0;
        -moz-appearance: textfield;
      }
      .ec-cp-rgb-input::-webkit-inner-spin-button,
      .ec-cp-rgb-input::-webkit-outer-spin-button { opacity: 0.4; }
      .ec-cp-presets {
        display: flex;
        flex-wrap: wrap;
        gap: 5px;
        margin-top: 8px;
        padding-top: 8px;
        border-top: 1px solid var(--divider-color, rgba(255,255,255,0.08));
      }
      .ec-cp-preset {
        width: 22px;
        height: 22px;
        border-radius: 50%;
        border: 1px solid var(--divider-color, rgba(255,255,255,0.25));
        cursor: pointer;
        padding: 0;
        transition: transform 0.1s, border-color 0.1s;
      }
      .ec-cp-preset:hover { transform: scale(1.25); border-color: var(--primary-text-color, rgba(255,255,255,0.7)); }

       
      .ec-cp-vars { width: 100%; display: flex; flex-direction: column; }
      .ec-cp-vars-title {
        font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em;
        color: var(--secondary-text-color, #888); padding: 0 2px 4px;
      }
      .ec-cp-vars-hint { font-size: 10px; color: var(--secondary-text-color, #888); line-height: 1.4; padding: 0 2px 8px; }
      .ec-cp-vars-list {
        max-height: 260px;
        overflow-y: auto; display: flex; flex-direction: column; gap: 2px;
      }
      .ec-cp-vars-list::-webkit-scrollbar { width: 8px; }
      .ec-cp-vars-list::-webkit-scrollbar-thumb { background: var(--divider-color, rgba(255,255,255,0.18)); border-radius: 4px; }
      .ec-cp-var-row {
        display: flex; align-items: center; gap: 8px; width: 100%; text-align: left;
        background: transparent; border: none; border-radius: 5px; cursor: pointer;
        padding: 5px 6px; color: var(--primary-text-color); font-size: 12px;
      }
      .ec-cp-var-row:hover { background: var(--mce-fill-subtle); }
      .ec-cp-var-chip {
        width: 18px; height: 18px; flex: 0 0 auto; border-radius: 4px;
        border: 1px solid var(--divider-color, rgba(255,255,255,0.3)); box-sizing: border-box;
      }
      .ec-cp-var-name { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
      .ec-cp-vars-sep { font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--secondary-text-color, #888); padding: 6px 6px 2px; }

       
      .ec-flow-paths-overlay {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        overflow: visible;
        z-index: 2;
      }
      

      .ec-flow-hit { cursor: pointer; }
      .ec-flow-name-input {
        font-size: 12px;
        padding: 3px 8px;
        border: 1px solid var(--mce-field-border-color);
        border-radius: 4px;
        background: var(--mce-field-bg);
        color: var(--mce-field-text);
        width: 120px;
        outline: none;
      }
      .ec-flow-name-input:focus {
        border-color: var(--mce-accent);
        box-shadow: 0 0 6px var(--mce-accent-fill-strong);
      }
      .ec-btn-add {
        display: flex;
        align-items: center;
        gap: 4px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        padding: 6px 13px;
         
        margin: 8px 0 6px;
        font-size: 12.5px;
        font-weight: 600;
        background: var(--mce-primary);
        color: var(--text-primary-color, #fff);
      }
      .ec-btn-remove {
        font-size: 13px;
        padding: 2px 6px;
        border: none;
        border-radius: 4px;
        background: transparent;
        color: color-mix(in srgb, var(--mce-action-remove) 60%, transparent);
        cursor: pointer;
        line-height: 1;
        transition: color 0.12s, background 0.12s;
        }
      .ec-btn-remove:hover {
        background: color-mix(in srgb, var(--mce-action-remove) 12%, transparent);
        color: var(--mce-action-remove);
      }
      .ec-btn-copy, .ec-btn-paste, .ec-btn-dup {
        font-size: 14px;
        padding: 2px 5px;
        border: none;
        border-radius: 4px;
        background: transparent;
        cursor: pointer;
        line-height: 1;
        transition: color 0.12s, background 0.12s;
      }
      .ec-btn-copy, .ec-btn-dup { color: color-mix(in srgb, var(--mce-action-copy) 55%, transparent); }
      .ec-btn-copy:hover, .ec-btn-dup:hover {
        background: color-mix(in srgb, var(--mce-action-copy) 12%, transparent);
        color: var(--mce-action-copy);
      }
      .ec-btn-paste { color: color-mix(in srgb, var(--mce-action-paste) 70%, transparent); }
      .ec-btn-paste:hover {
        background: color-mix(in srgb, var(--mce-action-paste) 12%, transparent);
        color: var(--mce-action-paste);
      }
      .ec-stat-yaml {
        margin: 6px 0 4px;
        border: 1px solid var(--mce-primary-line);
        border-radius: 6px;
        overflow: hidden;
      }
      .ec-stat-yaml-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 4px 8px;
        background: var(--mce-primary-fill);
        font-size: 11px;
        color: var(--secondary-text-color, rgba(255,255,255,0.5));
        font-weight: 600;
        letter-spacing: 0.04em;
      }
      .ec-stat-yaml-code {
        margin: 0;
        padding: 8px;
        font-size: 10px;
        font-family: 'Courier New', monospace;
        color: var(--primary-text-color, rgba(255,255,255,0.7));
        background: var(--mce-fill-subtle);
        white-space: pre;
        overflow-x: auto;
        line-height: 1.5;
      }
      .ec-copy-badge {
        font-size: 10px;
        padding: 1px 5px;
        border-radius: 3px;
        background: var(--mce-accent-fill-strong);
        color: var(--mce-accent);
        letter-spacing: 0.04em;
      }
      

      .ec-drag-handle {
        width: 34px;
        flex-shrink: 0;
        align-self: stretch;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 3px;
        margin: -11px 0 -11px -12px;   
        padding: 2px 1px;
        cursor: grab;
        opacity: 0.35;
        border-radius: 3px;
        transition: opacity 0.12s;
        touch-action: none;
      }
      .ec-drag-handle::before, .ec-drag-handle::after {
        content: '';
        width: 14px;
        height: 2px;
        background: currentColor;
        border-radius: 1px;
      }
      .ec-drag-handle:hover { opacity: 0.75; }
      .ec-drag-handle:active { cursor: grabbing; }
      

      .ec-list-row .ec-drag-handle { margin: -5px 0 -5px -8px; }
      .ec-list-row.ec-dragging { opacity: 0.3; }
      

      .ec-item-card.ec-drop-before, .ec-list-row.ec-drop-before { box-shadow: inset 0 3px 0 0 var(--mce-accent); }
      .ec-item-card.ec-drop-after, .ec-list-row.ec-drop-after { box-shadow: inset 0 -3px 0 0 var(--mce-accent); }
      

      .ec-btn-clear {
        font-size: 13px;
        padding: 2px 6px;
        border: 1px solid var(--divider-color, rgba(255,255,255,0.1));
        border-radius: 4px;
        background: transparent;
        color: var(--secondary-text-color, #375f78);
        cursor: pointer;
        transition: border-color 0.12s, color 0.12s;
      }
      .ec-btn-clear:hover {
        border-color: var(--mce-primary);
        color: var(--mce-primary);
      }
      

      .ec-btn-ghost {
        font-size: 12.5px;
        font-weight: 600;
        padding: 6px 14px;
        border: 1px solid var(--divider-color, rgba(255,255,255,0.1));
        border-radius: 5px;
        background: transparent;
        color: var(--secondary-text-color, #375f78);
        cursor: pointer;
        transition: border-color 0.12s, color 0.12s;
      }
      .ec-btn-ghost:hover {
        border-color: var(--mce-primary);
        color: var(--mce-primary);
      }
      

      .ec-btn-ghost--sm { font-size: 11px; font-weight: 500; padding: 3px 10px; border-radius: 4px; }

      .ec-align-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 4px;
        padding: 2px 0 4px;
      }
      .ec-btn-align {
        font-size: 13px;
        font-weight: 500;
        padding: 4px 8px;
        border: none;
        border-radius: 6px;
        background: var(--mce-primary);
        

        color: var(--text-primary-color, #fff);
        cursor: pointer;
        white-space: nowrap;
      }
      .ec-empty {
        font-size: 14px;
        font-style: italic;
        color: var(--secondary-text-color, #375f78);
        margin: 4px 0;
      }
      button.ec-empty.ec-empty-action {
        display: block;
        width: 100%;
        box-sizing: border-box;
        text-align: left;
        background: transparent;
        border: 1px dashed var(--divider-color, rgba(0,212,255,0.2));
        border-radius: 8px;
        padding: 10px 12px;
        cursor: pointer;
      }
      button.ec-empty.ec-empty-action:hover {
        border-color: var(--mce-primary);
        background: var(--mce-primary-fill);
      }

       
      .ec-zone-handle {
        position: absolute;
        border: 1px dashed rgba(255, 200, 0, 0.5);
        border-radius: 3px;
        pointer-events: auto;
        cursor: grab;
        box-sizing: border-box;
        transition: border-color 0.15s;
      }
      .ec-zone-handle:hover {
        border-color: rgba(255, 200, 0, 0.85);
      }
      .ec-zone-handle.selected {
        border: 2px dashed #ffd23f;
        box-shadow: 0 0 6px rgba(255, 210, 63, 0.4);
      }
      .ec-zone-handle:active { cursor: grabbing; }
      .ec-zone-label {
        position: absolute;
        top: 3px;
        left: 4px;
        font-size: 10px;
        font-weight: 600;
        color: rgba(255, 210, 63, 0.9);
        pointer-events: none;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: calc(100% - 8px);
        text-shadow: 0 1px 3px rgba(0, 0, 0, 0.9);
        letter-spacing: 0.03em;
      }

      .ec-zone-resize {
        position: absolute;
        width: 9px;
        height: 9px;
        background: #ffd23f;
        border: 1px solid var(--card-background-color, #1a2a36);
        border-radius: 2px;
        pointer-events: auto;
        z-index: 2;
      }
      .ec-zone-resize-tl { left: -5px; top: -5px; cursor: nwse-resize; }
      .ec-zone-resize-tr { right: -5px; top: -5px; cursor: nesw-resize; }
      .ec-zone-resize-bl { left: -5px; bottom: -5px; cursor: nesw-resize; }
      .ec-zone-resize-br { right: -5px; bottom: -5px; cursor: nwse-resize; }

       
      .ec-bg-ov {
        position: absolute;
        box-sizing: border-box;
        pointer-events: auto;
        cursor: grab;
        border: 1px dashed rgba(120, 200, 255, 0);
        transition: border-color 0.15s;
      }
      .ec-bg-ov:hover {
        border-color: rgba(120, 200, 255, 0.45);
      }
      .ec-bg-ov.selected {
        border: 2px dashed #57c7ff;
        box-shadow: 0 0 6px rgba(87, 199, 255, 0.35), inset 0 0 20px rgba(87, 199, 255, 0.08);
      }
      .ec-bg-ov:active { cursor: grabbing; }
      .ec-bg-resize {
        position: absolute;
        width: 11px;
        height: 11px;
        background: #57c7ff;
        border: 1px solid var(--card-background-color, #10222e);
        border-radius: 2px;
        pointer-events: auto;
        z-index: 3;
      }
      .ec-bg-resize-tl { left: -6px; top: -6px; cursor: nwse-resize; }
      .ec-bg-resize-tr { right: -6px; top: -6px; cursor: nesw-resize; }
      .ec-bg-resize-bl { left: -6px; bottom: -6px; cursor: nesw-resize; }
      .ec-bg-resize-br { right: -6px; bottom: -6px; cursor: nwse-resize; }

       
      .ec-flow-layer {
        position: absolute;
        inset: 0;
        pointer-events: auto;
        cursor: crosshair;
        

        z-index: 3;
      }
      .ec-snap {
        position: absolute;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        background: rgba(0, 230, 120, 0.55);
        border: 1px solid #0f9;
        pointer-events: auto;
        cursor: pointer;
      }
      .ec-snap:hover {
        width: 13px;
        height: 13px;
      }
      .ec-flow-node {
        position: absolute;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        pointer-events: auto;
        box-sizing: border-box;
      }
      .ec-flow-node.free {
        background: #ffd23f;
        border: 1px solid #fff;
        cursor: grab;
      }
      .ec-flow-node.anchored {
        background: transparent;
        border: 2px solid #ffd23f;
        cursor: pointer;
      }
      .ec-flow-node.selected {
        box-shadow: 0 0 5px #ffd23f, 0 0 0 2px rgba(255, 255, 255, 0.5);
      }

       
      .ec-lib-backdrop {
        position: fixed; inset: 0; z-index: 10100;
        background: var(--mce-scrim);
      }
      .ec-lib-modal {
        position: fixed; z-index: 10101;
        top: 50%; left: 50%; transform: translate(-50%, -50%);
        width: min(520px, 94vw); max-height: 80vh;
        background: var(--card-background-color, rgba(10,18,28,0.97));
        border: 1px solid var(--mce-primary-line);
        border-radius: 12px;
        overflow-y: auto;
        padding: 0 0 12px;
        box-shadow: 0 8px 40px rgba(0,0,0,0.7), 0 0 0 1px var(--mce-primary-fill);
      }
      .ec-lib-header {
        display: flex; align-items: center; justify-content: space-between;
        padding: 14px 16px 10px;
        border-bottom: 1px solid var(--divider-color, rgba(0,212,255,0.12));
        position: sticky; top: 0;
        background: var(--card-background-color, rgba(10,18,28,0.98));
        z-index: 1;
      }
      .ec-lib-title {
        font-size: 15px; font-weight: 700; color: var(--mce-primary); letter-spacing: 0.03em;
      }
      .ec-lib-cat {
        font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase;
        color: var(--secondary-text-color, #375f78); padding: 10px 16px 4px;
      }
      .ec-lib-grid {
        display: grid; grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
        gap: 8px; padding: 4px 12px 0;
      }
      .ec-lib-item {
        display: flex; flex-direction: column; align-items: center; gap: 6px;
        background: var(--mce-fill-subtle); border: 1px solid var(--divider-color, rgba(255,255,255,0.08));
        border-radius: 8px; padding: 10px 6px 8px; cursor: pointer;
        transition: background 0.14s, border-color 0.14s, box-shadow 0.14s;
      }
      .ec-lib-item:hover {
        background: var(--mce-primary-fill-strong);
        border-color: var(--mce-primary-line);
        box-shadow: 0 0 12px var(--mce-primary-line);
      }
      .ec-lib-preview {
        width: 52px; height: 52px; object-fit: contain;
      }
      .ec-lib-thumb-placeholder {
        width: 52px; height: 52px;
        background: var(--mce-primary-fill);
        border: 1px dashed var(--mce-primary-line);
        border-radius: 4px;
      }
      .ec-lib-name {
        font-size: 10px; color: var(--secondary-text-color, #7aacbf); text-align: center;
        line-height: 1.3; word-break: break-word;
      }
      .ec-lib-browse-row {
        padding: 2px 0 6px;
        display: flex;
      }
      .ec-lib-browse-btn {
        display: flex;
        align-items: center;
        gap: 4px;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        padding: 5px 14px;
        font-size: 12px;
        font-weight: 600;
        background: var(--mce-primary);
        color: var(--text-primary-color, #fff);
      }
    `],F);S([T({attribute:!1})],$.prototype,`hass`,void 0),S([u()],$.prototype,`_config`,void 0),S([u()],$.prototype,`_selCard`,void 0),S([u()],$.prototype,`_selField`,void 0),S([u()],$.prototype,`_selCards`,void 0),S([u()],$.prototype,`_selEmbCards`,void 0),S([u()],$.prototype,`_selColGap`,void 0),S([u()],$.prototype,`_selRowGap`,void 0),S([u()],$.prototype,`_selFlow`,void 0),S([u()],$.prototype,`_showAddFlowInput`,void 0),S([u()],$.prototype,`_newFlowName`,void 0),S([u()],$.prototype,`_pendingFlowIdx`,void 0),S([u()],$.prototype,`_showFlowCompleteModal`,void 0),S([u()],$.prototype,`_selPoint`,void 0),S([u()],$.prototype,`_selSeries`,void 0),S([u()],$.prototype,`_selOption`,void 0),S([u()],$.prototype,`_selBgRule`,void 0),S([u()],$.prototype,`_selCanvasBgRule`,void 0),S([u()],$.prototype,`_pickerTarget`,void 0),S([u()],$.prototype,`_pickerLib`,void 0),S([u()],$.prototype,`_pickerFolder`,void 0),S([u()],$.prototype,`_pickerTrail`,void 0),S([u()],$.prototype,`_pickerErr`,void 0),S([u()],$.prototype,`_selExtOption`,void 0),S([u()],$.prototype,`_selExtSeries`,void 0),S([u()],$.prototype,`_selVirtual`,void 0),S([u()],$.prototype,`_selVirtualInput`,void 0),S([u()],$.prototype,`_selTrigger`,void 0),S([u()],$.prototype,`_selZone`,void 0),S([u()],$.prototype,`_selExtCard`,void 0),S([u()],$.prototype,`_selExtField`,void 0),S([u()],$.prototype,`_templateName`,void 0),S([u()],$.prototype,`_templateIncludeEntities`,void 0),S([u()],$.prototype,`_templateError`,void 0),S([u()],$.prototype,`_previewBoxes`,void 0),S([u()],$.prototype,`_previewExpanded`,void 0),S([u()],$.prototype,`_barAtTop`,void 0),S([u()],$.prototype,`_copiedFields`,void 0),S([u()],$.prototype,`_copySourceId`,void 0),S([u()],$.prototype,`_virtualClipboard`,void 0),S([u()],$.prototype,`_copiedField`,void 0),S([u()],$.prototype,`_copiedFieldSrc`,void 0),S([u()],$.prototype,`_copiedOption`,void 0),S([u()],$.prototype,`_dragSrc`,void 0),S([u()],$.prototype,`_cpOpenId`,void 0),S([u()],$.prototype,`_cpPos`,void 0),S([u()],$.prototype,`_ggOpen`,void 0),S([u()],$.prototype,`_wizStep`,void 0),S([u()],$.prototype,`_wiz`,void 0),S([u()],$.prototype,`_bgSelected`,void 0),S([u()],$.prototype,`_selEmbCard`,void 0),S([u()],$.prototype,`_embEditorOpen`,void 0),S([u()],$.prototype,`_embEditorYaml`,void 0),S([u()],$.prototype,`_embEditorYamlError`,void 0),S([u()],$.prototype,`_embNativeEditor`,void 0),S([u()],$.prototype,`_embPickerOpen`,void 0),S([u()],$.prototype,`_embPickerSearch`,void 0),S([u()],$.prototype,`_variantOpen`,void 0),S([u()],$.prototype,`_variantError`,void 0),S([u()],$.prototype,`_saveVariantFor`,void 0),S([u()],$.prototype,`_saveVariantLabel`,void 0),S([u()],$.prototype,`_variantImportError`,void 0),S([u()],$.prototype,`_navTab`,void 0),S([u()],$.prototype,`_navPanel`,void 0),S([u()],$.prototype,`_navPath`,void 0),S([u()],$.prototype,`_listFilter`,void 0),S([u()],$.prototype,`_toastMsg`,void 0),S([u()],$.prototype,`_tutorialStep`,void 0),S([u()],$.prototype,`_dropKey`,void 0),S([u()],$.prototype,`_dropBefore`,void 0),S([u()],$.prototype,`_searchQuery`,void 0),S([u()],$.prototype,`_searchActive`,void 0),S([u()],$.prototype,`_healthShowIgnored`,void 0),S([u()],$.prototype,`_cpMode`,void 0),$=I=S([pe(x)],$);export{$ as MosaicCanvasEditor};