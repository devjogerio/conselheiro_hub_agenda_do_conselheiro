const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/SermonGenerator-x3EILRBg.js","assets/index-qThIqPBR.js","assets/index-B1zESW6q.css","assets/select-CaHpRdmC.js","assets/index-CrWz7wuP.js","assets/index-XQ0nWL5S.js","assets/index-Bql04UJX.js","assets/check-kB8oBiQ4.js","assets/sparkles-io3IiOVC.js","assets/SermonEditor-ogqEEP4K.js","assets/badge-CKcu9cud.js","assets/separator-sAzopPyH.js","assets/switch-mxmCnd4S.js","assets/calendar-Bd9LO-Yi.js","assets/map-pin-Wo6r4J96.js","assets/copy-BI-J0Jxo.js","assets/share-2-BkaGwsnw.js"])))=>i.map(i=>d[i]);
import{g as ze,r as n,i as K,O as C,t as D,k as De,l as Be,m as dt,u as ut,n as pt,j as e,P as Ge,o as X,p as M,R as mt,q as pe,s as ft,v as gt,w as xt,x as ht,y as Re,z as O,A as Ke,C as ne,c as se,a as $,X as vt,D as wt,E as we,F as be,S as bt,I as St,b as jt,_ as Ue}from"./index-qThIqPBR.js";import{g as He,P as Ct,h as Dt,i as yt,S as Ae,a as Mt,b as Te}from"./index-XQ0nWL5S.js";import{B as de}from"./badge-CKcu9cud.js";import{P as _t,h as Pt,u as Nt,a as Et,b as Rt,F as At,R as Tt,c as It,D as Ot,d as kt,e as Lt,f as Ve,g as $t,i as Ft,j as zt,k as Bt,l as Gt,m as qe}from"./index-CrWz7wuP.js";import{C as Ie}from"./check-kB8oBiQ4.js";import{C as Kt}from"./calendar-Bd9LO-Yi.js";import{D as Oe}from"./download-B4s1Cv39.js";import{T as Ut}from"./trash-2-Cz61nMvc.js";import{R as ke}from"./refresh-cw-olgn7eP_.js";import{P as Ht}from"./plus-CVVHOqLE.js";import"./index-Bql04UJX.js";/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vt=[["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}],["circle",{cx:"12",cy:"5",r:"1",key:"gxeob9"}],["circle",{cx:"12",cy:"19",r:"1",key:"lyex9k"}]],qt=ze("ellipsis-vertical",Vt);/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qt=[["path",{d:"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7",key:"1m0v6g"}],["path",{d:"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",key:"ohrbg2"}]],Xt=ze("square-pen",Qt);function Wt(o,t){const[r,a]=n.useState([]),[s,c]=n.useState(!0),[l,g]=n.useState(!1),[v,u]=n.useState(navigator.onLine),[x,w]=n.useState(1),[f,S]=n.useState(10),[_,j]=n.useState(!0),P=n.useRef(),y=o&&t&&v,N=n.useCallback(async d=>{c(!0);try{if(y){const i=d!=null&&d.reset?1:x,m=await K.getSermoes({limit:f,page:i});d!=null&&d.reset?(w(1),a(m)):a(A=>i===1?m:[...A,...m]),j(m.length===f),C.saveSermoes(d!=null&&d.reset||i===1?m:[...r,...m]),C.setLastSync()}else{const i=C.getSermoes();a(i),j(!1)}}catch(i){console.error("Erro ao carregar sermões:",i),D.error("Erro ao carregar sermões");const m=C.getSermoes();a(m),j(!1)}finally{c(!1)}},[y,x,f,r]),J=n.useCallback(async()=>{if(!(!y||s||!_)){c(!0);try{const d=x+1,i=await K.getSermoes({limit:f,page:d});a(m=>{const A=[...m,...i];return C.saveSermoes(A),C.setLastSync(),A}),w(d),j(i.length===f)}catch(d){console.error("Erro ao carregar mais sermões:",d),D.error("Erro ao carregar mais sermões")}finally{c(!1)}}},[y,x,f,_,s]),H=n.useCallback(async d=>{try{if(y){const i=await K.createSermao(d);return a(m=>[i,...m]),C.addSermao(i),D.success("Sermão criado com sucesso!"),i}else{const i={...d,id:Date.now().toString()};return a(m=>[i,...m]),C.addSermao(i),C.addToSyncQueue({id:i.id,type:"create",data:i}),D.success("Sermão salvo localmente!"),i}}catch(i){throw console.error("Erro ao criar sermão:",i),D.error("Erro ao criar sermão"),i}},[y]),T=n.useCallback(async(d,i)=>{try{if(y){const m=await K.updateSermao(d,i);return a(A=>A.map(ee=>ee.id===d?m:ee)),C.updateSermao(d,i),D.success("Sermão atualizado!"),m}else a(m=>m.map(A=>A.id===d?{...A,...i}:A)),C.updateSermao(d,i),C.addToSyncQueue({id:d,type:"update",data:i}),D.success("Sermão atualizado localmente!")}catch(m){throw console.error("Erro ao atualizar sermão:",m),D.error("Erro ao atualizar sermão"),m}},[y]),ce=n.useCallback(async d=>{try{y?(await K.deleteSermao(d),a(i=>i.filter(m=>m.id!==d)),C.deleteSermao(d),D.success("Sermão excluído!")):(a(i=>i.filter(m=>m.id!==d)),C.deleteSermao(d),C.addToSyncQueue({id:d,type:"delete",data:null}),D.success("Sermão excluído localmente!"))}catch(i){throw console.error("Erro ao deletar sermão:",i),D.error("Erro ao deletar sermão"),i}},[y]),E=n.useCallback(async(d,i)=>{try{const m={status_pregado:i,data_pregado:i?new Date().toISOString().split("T")[0]:null};await T(d,m)}catch(m){console.error("Erro ao atualizar status:",m)}},[T]),R=n.useCallback(async()=>{if(!o||!t)return;const d=C.getSyncQueue();if(d.length!==0){g(!0),D.info(`Sincronizando ${d.length} alterações...`);try{for(const i of d){switch(i.type){case"create":await K.createSermao(i.data);break;case"update":await K.updateSermao(i.id,i.data);break;case"delete":await K.deleteSermao(i.id);break}C.removeFromSyncQueue(i.id)}C.clearSyncQueue(),C.setLastSync(),await N({reset:!0}),D.success("Sincronização concluída!")}catch(i){console.error("Erro na sincronização:",i),D.error("Erro ao sincronizar dados")}finally{g(!1)}}},[o,t,N]);return n.useEffect(()=>{P.current=N},[N]),n.useEffect(()=>{var d;(d=P.current)==null||d.call(P,{reset:!0})},[]),n.useEffect(()=>C.addOnlineListener(i=>{u(i),i&&o&&t&&R()}),[o,t,R]),n.useEffect(()=>{if(!y)return;const d=setInterval(()=>{var i;C.needsSync()&&((i=P.current)==null||i.call(P,{reset:!0}))},300*1e3);return()=>clearInterval(d)},[y]),{sermoes:r,loading:s,syncing:l,isOnline:v,useSupabase:y,page:x,limit:f,hasMore:_,setLimit:S,createSermao:H,updateSermao:T,deleteSermao:ce,togglePregado:E,refreshSermoes:d=>N(d),loadMore:J,syncWithSupabase:R}}function Yt(o){return`
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${o.titulo} - PastorHub</title>
  <style>
    /* Configuração de página para impressão A4 */
    @page {
      size: A4;
      margin: 2cm;
    }

    /* Reset básico */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    /* Estilos globais de tipografia para leitura impressa */
    body {
      font-family: 'Georgia', 'Times New Roman', serif; /* Serifas facilitam leitura em papel */
      font-size: 12pt;
      line-height: 1.6;
      color: #000;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }

    /* Cabeçalho do documento */
    .header {
      text-align: center;
      margin-bottom: 30px;
      padding-bottom: 20px;
      border-bottom: 2px solid #002645;
    }

    /* Logo ou Título do App */
    .logo {
      font-size: 18pt;
      color: #002645;
      font-weight: bold;
      margin-bottom: 10px;
    }

    /* Título do Sermão */
    h1 {
      font-size: 24pt;
      color: #002645;
      margin: 20px 0 10px 0;
    }

    /* Referência Bíblica */
    .verse {
      font-size: 14pt;
      color: #3261AB;
      font-style: italic;
      margin-bottom: 10px;
    }

    /* Container de metadados (tema, tipo, público) */
    .metadata {
      display: flex;
      justify-content: center;
      gap: 20px;
      margin-top: 15px;
      font-size: 10pt;
      color: #666;
    }

    .metadata-item {
      padding: 5px 10px;
      background: #f5f5f5;
      border-radius: 4px;
    }

    /* Área de conteúdo principal */
    .content {
      margin-top: 30px;
    }

    /* Títulos dentro do conteúdo */
    h2 {
      font-size: 18pt;
      color: #002645;
      margin: 25px 0 15px 0;
      page-break-after: avoid; /* Evita que título fique sozinho no final da página */
    }

    h3 {
      font-size: 14pt;
      color: #3261AB;
      margin: 20px 0 10px 0;
      page-break-after: avoid;
    }

    /* Parágrafos justificados para melhor aparência impressa */
    p {
      margin: 10px 0;
      text-align: justify;
    }

    /* Listas */
    ul, ol {
      margin: 10px 0 10px 20px;
    }

    li {
      margin-bottom: 5px;
    }

    /* Citações em bloco */
    blockquote {
      margin: 20px 0;
      padding: 10px 20px;
      border-left: 4px solid #3261AB;
      background: #f8f9fa;
      font-style: italic;
    }

    /* Rodapé */
    .footer {
      margin-top: 50px;
      padding-top: 20px;
      border-top: 1px solid #ddd;
      font-size: 9pt;
      color: #666;
      text-align: center;
    }

    /* Estilos específicos para Tags */
    .tags {
      margin-top: 10px;
      font-size: 9pt;
      color: #888;
    }
  </style>
</head>
<body>
  <!-- Cabeçalho visível -->
  <div class="header">
    <div class="logo">PastorHub</div>
    <h1>${o.titulo}</h1>
    <div class="verse">${o.texto_biblico}</div>
    
    <!-- Metadados em linha -->
    <div class="metadata">
      <span class="metadata-item"><strong>Tema:</strong> ${o.tema}</span>
      <span class="metadata-item"><strong>Tipo:</strong> ${o.tipo_sermao}</span>
      <span class="metadata-item"><strong>Público:</strong> ${o.publico_alvo}</span>
    </div>

    ${o.tags.length>0?`
      <div class="tags">
        Tags: ${o.tags.map(t=>`#${t}`).join(", ")}
      </div>
    `:""}
  </div>

  <!-- Injeção do conteúdo HTML rico do editor -->
  <div class="content">
    ${o.conteudo_html}
  </div>

  <!-- Rodapé com informações de geração -->
  <div class="footer">
    <p>Gerado por PastorHub - Caderno do Pastor</p>
    <p>Criado em: ${new Date(o.data_criacao).toLocaleDateString("pt-BR")}</p>
    ${o.status_pregado?`
      <p style="color: #95C121; font-weight: bold; margin-top: 5px;">
        ✓ Pregado em ${new Date(o.data_pregado).toLocaleDateString("pt-BR")}
        ${o.local_pregado?` - ${o.local_pregado}`:""}
      </p>
    `:""}
  </div>
</body>
</html>
  `}function Qe(o){const t=r=>{const a=document.createElement("div");return a.innerHTML=r,a.textContent||a.innerText||""};return`
═══════════════════════════════════════════════════════
                    ${o.titulo.toUpperCase()} 
═══════════════════════════════════════════════════════

Texto Bíblico: ${o.texto_biblico}
Tipo: ${o.tipo_sermao}
Público: ${o.publico_alvo}
Tema: ${o.tema}
${o.tags.length>0?`Tags: ${o.tags.map(r=>`#${r}`).join(", ")}`:""}

${o.status_pregado?`
✓ PREGADO
Data: ${new Date(o.data_pregado).toLocaleDateString("pt-BR")}
${o.local_pregado?`Local: ${o.local_pregado}`:""}

`:""}
───────────────────────────────────────────────────────

${t(o.conteudo_html)}

───────────────────────────────────────────────────────
Gerado por PastorHub • Caderno do Pastor
Data de criação: ${new Date(o.data_criacao).toLocaleDateString("pt-BR")}
═══════════════════════════════════════════════════════
    `.trim()}async function Zt(o){const t=window.open("","_blank");if(!t)throw new Error("Não foi possível abrir janela de impressão");const r=Yt(o);t.document.write(r),t.document.close(),t.onload=()=>{t.print()}}async function Jt(o){const t=Qe(o);try{await navigator.clipboard.writeText(t)}catch{const r=document.createElement("textarea");r.value=t,r.style.position="fixed",r.style.opacity="0",document.body.appendChild(r),r.select(),document.execCommand("copy"),document.body.removeChild(r)}}function eo(o){const t=Qe(o),r=new Blob([t],{type:"text/plain;charset=utf-8"}),a=URL.createObjectURL(r),s=document.createElement("a");s.href=a,s.download=`${o.titulo.replace(/[^a-z0-9]/gi,"_")}.txt`,document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(a)}class Le{static async exportSermon(t){return Zt(t)}static async copyToClipboard(t){return Jt(t)}static downloadAsText(t){return eo(t)}}var to=Object.defineProperty,b=(o,t)=>to(o,"name",{value:t,configurable:!0}),oo=["Enter"," "],ro=["ArrowDown","PageUp","Home"],Xe=["ArrowUp","PageDown","End"],ao=[...ro,...Xe],me="Menu",[je,no,so]=dt(me),[W,We]=De(me,[so,He,Be]),ye=He(),Ye=Be(),[co,le]=W(me),[io,Me]=W(me),lo=b(o=>{const{__scopeMenu:t,open:r=!1,children:a,dir:s,onOpenChange:c,modal:l=!0}=o,g=ye(t),[v,u]=n.useState(null),x=n.useRef(!1),w=ut(c),f=pt(s);return n.useEffect(()=>{const S=b(()=>{x.current=!0,document.addEventListener("pointerdown",_,{capture:!0,once:!0}),document.addEventListener("pointermove",_,{capture:!0,once:!0})},"handleKeyDown"),_=b(()=>x.current=!1,"handlePointer");return document.addEventListener("keydown",S,{capture:!0}),()=>{document.removeEventListener("keydown",S,{capture:!0}),document.removeEventListener("pointerdown",_,{capture:!0}),document.removeEventListener("pointermove",_,{capture:!0})}},[]),n.useEffect(()=>{if(!r)return;const S=b(()=>w(!1),"handleBlur");return window.addEventListener("blur",S),()=>window.removeEventListener("blur",S)},[r,w]),e.jsx(Ct,{...g,children:e.jsx(co,{scope:t,open:r,onOpenChange:w,content:v,onContentChange:u,children:e.jsx(io,{scope:t,onClose:n.useCallback(()=>w(!1),[w]),isUsingKeyboardRef:x,dir:f,modal:l,children:a})})})},"Menu"),uo=n.forwardRef(b(function(t,r){const{__scopeMenu:a,...s}=t,c=ye(a);return e.jsx(Dt,{...c,...s,ref:r})},"MenuAnchor")),Ze="MenuPortal",[po,mo]=W(Ze,{forceMount:void 0}),fo=b(o=>{const{__scopeMenu:t,forceMount:r,children:a,container:s}=o,c=le(Ze,t);return e.jsx(po,{scope:t,forceMount:r,children:e.jsx(Ge,{present:r||c.open,children:e.jsx(_t,{asChild:!0,container:s,children:a})})})},"MenuPortal"),U="MenuContent",[go,Je]=W(U),xo=n.forwardRef(b(function(t,r){const a=mo(U,t.__scopeMenu),{forceMount:s=a.forceMount,...c}=t,l=le(U,t.__scopeMenu),g=Me(U,t.__scopeMenu);return e.jsx(je.Provider,{scope:t.__scopeMenu,children:e.jsx(Ge,{present:s||l.open,children:e.jsx(je.Slot,{scope:t.__scopeMenu,children:g.modal?e.jsx(ho,{...c,ref:r}):e.jsx(vo,{...c,ref:r})})})})},"MenuContent")),ho=n.forwardRef(b(function(t,r){const a=le(U,t.__scopeMenu),s=n.useRef(null),c=X(r,s);return n.useEffect(()=>{const l=s.current;if(l)return Pt(l)},[]),e.jsx(et,{...t,ref:c,trapFocus:a.open,disableOutsidePointerEvents:a.open,disableOutsideScroll:!0,onFocusOutside:M(t.onFocusOutside,l=>l.preventDefault(),{checkForDefaultPrevented:!1}),onDismiss:()=>a.onOpenChange(!1)})},"MenuRootContentModal")),vo=n.forwardRef(b(function(t,r){const a=le(U,t.__scopeMenu);return e.jsx(et,{...t,ref:r,trapFocus:!1,disableOutsidePointerEvents:!1,disableOutsideScroll:!1,onDismiss:()=>a.onOpenChange(!1)})},"MenuRootContentNonModal")),wo=xt("MenuContent.ScrollLock"),et=n.forwardRef(b(function(t,r){const{__scopeMenu:a,loop:s=!1,trapFocus:c,onOpenAutoFocus:l,onCloseAutoFocus:g,disableOutsidePointerEvents:v,onEntryFocus:u,onEscapeKeyDown:x,onPointerDownOutside:w,onFocusOutside:f,onInteractOutside:S,onDismiss:_,disableOutsideScroll:j,...P}=t,y=le(U,a),N=Me(U,a),J=ye(a),H=Ye(a),T=no(a),[ce,E]=n.useState(null),R=n.useRef(null),[d,i]=n.useState(null);Nt(d);const{nodes:m,registry:A}=Et(),ee=!!(c||j),fe=X(r,R,y.onContentChange,i),te=n.useRef(0),oe=n.useRef(""),ge=n.useRef(0),V=n.useRef(null),re=n.useRef("right"),q=n.useRef(0),h=n.useMemo(()=>j?[R,...m.map(p=>({current:p}))]:[],[R,m,j]),F=j?Tt:n.Fragment,xe=j?{as:wo,allowPinchZoom:!0,shards:h}:void 0,lt=b(p=>{var Ne,Ee;const I=oe.current+p,k=T().filter(L=>!L.disabled),G=document.activeElement,he=(Ne=k.find(L=>L.ref.current===G))==null?void 0:Ne.textValue,ve=k.map(L=>L.textValue),Pe=nt(ve,I,he),ie=(Ee=k.find(L=>L.textValue===Pe))==null?void 0:Ee.ref.current;function Q(L){oe.current=L,window.clearTimeout(te.current),L!==""&&(te.current=window.setTimeout(()=>Q(""),1e3))}b(Q,"updateSearch"),Q(I),ie&&setTimeout(()=>ie.focus())},"handleTypeaheadSearch");n.useEffect(()=>()=>window.clearTimeout(te.current),[]),Rt();const ae=n.useCallback(p=>{var k,G;return re.current===((k=V.current)==null?void 0:k.side)&&ct(p,(G=V.current)==null?void 0:G.area)},[]);return e.jsx(go,{scope:a,searchRef:oe,onItemEnter:n.useCallback(p=>{ae(p)&&p.preventDefault()},[ae]),onItemLeave:n.useCallback(p=>{var I;ae(p)||((I=R.current)==null||I.focus(),E(null))},[ae]),onTriggerLeave:n.useCallback(p=>{ae(p)&&p.preventDefault()},[ae]),pointerGraceTimerRef:ge,onPointerGraceIntentChange:n.useCallback(p=>{V.current=p},[]),children:e.jsx(At,{registry:ee?A:null,children:e.jsx(F,{...xe,children:e.jsx(It,{asChild:!0,trapped:c,branches:m,onMountAutoFocus:M(l,p=>{var I;p.preventDefault(),(I=R.current)==null||I.focus({preventScroll:!0})}),onUnmountAutoFocus:g,children:e.jsx(Ot,{asChild:!0,disableOutsidePointerEvents:v,onEscapeKeyDown:x,onPointerDownOutside:w,onFocusOutside:f,onInteractOutside:S,onDismiss:_,children:e.jsx(mt,{asChild:!0,...H,dir:N.dir,orientation:"vertical",loop:s,currentTabStopId:ce,onCurrentTabStopIdChange:E,onEntryFocus:M(u,p=>{N.isUsingKeyboardRef.current||p.preventDefault()}),preventScrollOnEntryFocus:!0,children:e.jsx(yt,{role:"menu","aria-orientation":"vertical","data-state":tt(y.open),"data-radix-menu-content":"",dir:N.dir,...J,...P,ref:fe,style:{outline:"none",...P.style},onKeyDown:M(P.onKeyDown,p=>{const k=p.target.closest("[data-radix-menu-content]")===p.currentTarget,G=p.ctrlKey||p.altKey||p.metaKey,he=p.key.length===1;k&&(p.key==="Tab"&&p.preventDefault(),!G&&he&&lt(p.key));const ve=R.current;if(p.target!==ve||!ao.includes(p.key))return;p.preventDefault();const ie=T().filter(Q=>!Q.disabled).map(Q=>Q.ref.current);Xe.includes(p.key)&&ie.reverse(),rt(ie)}),onBlur:M(t.onBlur,p=>{p.currentTarget.contains(p.target)||(window.clearTimeout(te.current),oe.current="")}),onPointerMove:M(t.onPointerMove,ue(p=>{const I=p.target,k=q.current!==p.clientX;if(p.currentTarget.contains(I)&&k){const G=p.clientX>q.current?"right":"left";re.current=G,q.current=p.clientX}}))})})})})})})})},"MenuContentImpl")),bo=n.forwardRef(b(function(t,r){const{__scopeMenu:a,...s}=t;return e.jsx(pe.div,{...s,ref:r})},"MenuLabel")),Ce="MenuItem",$e="menu.itemSelect",So=n.forwardRef(b(function(t,r){const{disabled:a=!1,onSelect:s,...c}=t,l=n.useRef(null),g=Me(Ce,t.__scopeMenu),v=Je(Ce,t.__scopeMenu),u=X(r,l),x=n.useRef(!1),w=b(()=>{const f=l.current;if(!a&&f){const S=new CustomEvent($e,{bubbles:!0,cancelable:!0});f.addEventListener($e,_=>s==null?void 0:s(_),{once:!0}),ft(f,S),S.defaultPrevented?x.current=!1:g.onClose()}},"handleSelect");return e.jsx(jo,{...c,ref:u,disabled:a,onClick:M(t.onClick,w),onPointerDown:f=>{var S;(S=t.onPointerDown)==null||S.call(t,f),x.current=!0},onPointerUp:M(t.onPointerUp,f=>{var S;x.current||(S=f.currentTarget)==null||S.click()}),onKeyDown:M(t.onKeyDown,f=>{a||f.target!==f.currentTarget||v.searchRef.current!==""&&f.key===" "||oo.includes(f.key)&&(f.currentTarget.click(),f.preventDefault())})})},"MenuItem")),jo=n.forwardRef(b(function(t,r){const{__scopeMenu:a,disabled:s=!1,textValue:c,...l}=t,g=Je(Ce,a),v=Ye(a),u=n.useRef(null),x=X(r,u),[w,f]=n.useState(!1),[S,_]=n.useState("");return n.useEffect(()=>{const j=u.current;j&&_((j.textContent??"").trim())},[l.children]),e.jsx(je.ItemSlot,{scope:a,disabled:s,textValue:c??S,children:e.jsx(gt,{asChild:!0,...v,focusable:!s,children:e.jsx(pe.div,{role:"menuitem","data-highlighted":w?"":void 0,"aria-disabled":s||void 0,"data-disabled":s?"":void 0,...l,ref:x,onPointerMove:M(t.onPointerMove,ue(j=>{s?g.onItemLeave(j):(g.onItemEnter(j),j.defaultPrevented||j.currentTarget.focus({preventScroll:!0}))})),onPointerLeave:M(t.onPointerLeave,ue(j=>g.onItemLeave(j))),onFocus:M(t.onFocus,()=>f(!0)),onBlur:M(t.onBlur,()=>f(!1))})})})},"MenuItemImpl")),Co="MenuRadioGroup",[Rr,Ar]=W(Co,{value:void 0,onValueChange:b(()=>{},"onValueChange")}),Do="MenuItemIndicator",[Tr,Ir]=W(Do,{checked:!1}),yo=n.forwardRef(b(function(t,r){const{__scopeMenu:a,...s}=t;return e.jsx(pe.div,{role:"separator","aria-orientation":"horizontal",...s,ref:r})},"MenuSeparator")),Mo="MenuSub",[Or,kr]=W(Mo);function tt(o){return o?"open":"closed"}b(tt,"getOpenState");function ot(o){return o==="indeterminate"}b(ot,"isIndeterminate");function _o(o){return ot(o)?"indeterminate":o?"checked":"unchecked"}b(_o,"getCheckedState");function rt(o){const t=document.activeElement;for(const r of o)if(r===t||(r.focus(),document.activeElement!==t))return}b(rt,"focusFirst");function at(o,t){return o.map((r,a)=>o[(t+a)%o.length])}b(at,"wrapArray");function nt(o,t,r){const s=t.length>1&&Array.from(t).every(u=>u===t[0])?t[0]:t,c=r?o.indexOf(r):-1;let l=at(o,Math.max(c,0));s.length===1&&(l=l.filter(u=>u!==r));const v=l.find(u=>u.toLowerCase().startsWith(s.toLowerCase()));return v!==r?v:void 0}b(nt,"getNextMatch");function st(o,t){const{x:r,y:a}=o;let s=!1;for(let c=0,l=t.length-1;c<t.length;l=c++){const g=t[c],v=t[l],u=g.x,x=g.y,w=v.x,f=v.y;x>a!=f>a&&r<(w-u)*(a-x)/(f-x)+u&&(s=!s)}return s}b(st,"isPointInPolygon");function ct(o,t){if(!t)return!1;const r={x:o.clientX,y:o.clientY};return st(r,t)}b(ct,"isPointerInGraceArea");function ue(o){return t=>t.pointerType==="mouse"?o(t):void 0}b(ue,"whenMouse");var Po=Object.defineProperty,Y=(o,t)=>Po(o,"name",{value:t,configurable:!0}),_e="DropdownMenu",[No,Lr]=De(_e,[We]),Z=We(),[Eo,it]=No(_e),Ro=Y(o=>{const{__scopeDropdownMenu:t,children:r,dir:a,open:s,defaultOpen:c,onOpenChange:l,modal:g=!0}=o,v=Z(t),u=n.useRef(null),[x,w]=ht({prop:s,defaultProp:c??!1,onChange:l,caller:_e});return e.jsx(Eo,{scope:t,triggerId:Re(),triggerRef:u,contentId:Re(),open:x,onOpenChange:w,onOpenToggle:n.useCallback(()=>w(f=>!f),[w]),modal:g,children:e.jsx(lo,{...v,open:x,onOpenChange:w,dir:a,modal:g,children:r})})},"DropdownMenu"),Ao="DropdownMenuTrigger",To=n.forwardRef(Y(function(t,r){const{__scopeDropdownMenu:a,disabled:s=!1,...c}=t,l=it(Ao,a),g=Z(a),v=X(r,l.triggerRef);return e.jsx(uo,{asChild:!0,...g,children:e.jsx(pe.button,{type:"button",id:l.triggerId,"aria-haspopup":"menu","aria-expanded":l.open,"aria-controls":l.open?l.contentId:void 0,"data-state":l.open?"open":"closed","data-disabled":s?"":void 0,disabled:s,...c,ref:v,onPointerDown:M(t.onPointerDown,u=>{!s&&u.button===0&&u.ctrlKey===!1&&(l.onOpenToggle(),l.open||u.preventDefault())}),onKeyDown:M(t.onKeyDown,u=>{s||(["Enter"," "].includes(u.key)&&l.onOpenToggle(),u.key==="ArrowDown"&&l.onOpenChange(!0),["Enter"," ","ArrowDown"].includes(u.key)&&u.preventDefault())})})})},"DropdownMenuTrigger")),Io=Y(o=>{const{__scopeDropdownMenu:t,...r}=o,a=Z(t);return e.jsx(fo,{...a,...r})},"DropdownMenuPortal"),Oo="DropdownMenuContent",ko=n.forwardRef(Y(function(t,r){const{__scopeDropdownMenu:a,...s}=t,c=it(Oo,a),l=Z(a),g=n.useRef(!1);return e.jsx(xo,{id:c.contentId,"aria-labelledby":c.triggerId,...l,...s,ref:r,onCloseAutoFocus:M(t.onCloseAutoFocus,v=>{var u;g.current||(u=c.triggerRef.current)==null||u.focus(),g.current=!1,v.preventDefault()}),onInteractOutside:M(t.onInteractOutside,v=>{const u=v.detail.originalEvent,x=u.button===0&&u.ctrlKey===!0,w=u.button===2||x;(!c.modal||w)&&(g.current=!0)}),style:{...t.style,"--radix-dropdown-menu-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-dropdown-menu-content-available-width":"var(--radix-popper-available-width)","--radix-dropdown-menu-content-available-height":"var(--radix-popper-available-height)","--radix-dropdown-menu-trigger-width":"var(--radix-popper-anchor-width)","--radix-dropdown-menu-trigger-height":"var(--radix-popper-anchor-height)"}})},"DropdownMenuContent")),Lo=n.forwardRef(Y(function(t,r){const{__scopeDropdownMenu:a,...s}=t,c=Z(a);return e.jsx(bo,{...c,...s,ref:r})},"DropdownMenuLabel")),$o=n.forwardRef(Y(function(t,r){const{__scopeDropdownMenu:a,...s}=t,c=Z(a);return e.jsx(So,{...c,...s,ref:r})},"DropdownMenuItem")),Fo=n.forwardRef(Y(function(t,r){const{__scopeDropdownMenu:a,...s}=t,c=Z(a);return e.jsx(yo,{...c,...s,ref:r})},"DropdownMenuSeparator"));function zo({...o}){return e.jsx(Ro,{"data-slot":"dropdown-menu",...o})}function Bo({...o}){return e.jsx(To,{"data-slot":"dropdown-menu-trigger",...o})}function Go({className:o,sideOffset:t=4,...r}){return e.jsx(Io,{children:e.jsx(ko,{"data-slot":"dropdown-menu-content",sideOffset:t,className:O("bg-popover text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md",o),...r})})}function Se({className:o,inset:t,variant:r="default",...a}){return e.jsx($o,{"data-slot":"dropdown-menu-item","data-inset":t,"data-variant":r,className:O("focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",o),...a})}function Ko({className:o,inset:t,...r}){return e.jsx(Lo,{"data-slot":"dropdown-menu-label","data-inset":t,className:O("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8",o),...r})}function Fe({className:o,...t}){return e.jsx(Fo,{"data-slot":"dropdown-menu-separator",className:O("bg-border -mx-1 my-1 h-px",o),...t})}var Uo=Object.defineProperty,z=(o,t)=>Uo(o,"name",{value:t,configurable:!0}),Ho="AlertDialog",[Vo,$r]=De(Ho,[Ve]),B=Ve(),qo=z(o=>{const{__scopeAlertDialog:t,...r}=o,a=B(t);return e.jsx($t,{...a,...r,modal:!0})},"AlertDialog"),Qo=n.forwardRef(z(function(t,r){const{__scopeAlertDialog:a,...s}=t,c=B(a);return e.jsx(Ft,{...c,...s,ref:r})},"AlertDialogTrigger")),Xo=z(o=>{const{__scopeAlertDialog:t,...r}=o,a=B(t);return e.jsx(kt,{...a,...r})},"AlertDialogPortal"),Wo=n.forwardRef(z(function(t,r){const{__scopeAlertDialog:a,...s}=t,c=B(a);return e.jsx(Lt,{...c,...s,ref:r})},"AlertDialogOverlay")),Yo="AlertDialogContent",[Zo,Jo]=Vo(Yo),er=n.forwardRef(z(function(t,r){const{__scopeAlertDialog:a,children:s,...c}=t,l=B(a),g=n.useRef(null),v=X(r,g),u=n.useRef(null);return e.jsx(Zo,{scope:a,cancelRef:u,children:e.jsx(zt,{role:"alertdialog",...l,...c,ref:v,onOpenAutoFocus:M(c.onOpenAutoFocus,x=>{var w;x.preventDefault(),(w=u.current)==null||w.focus({preventScroll:!0})}),onPointerDownOutside:x=>x.preventDefault(),onInteractOutside:x=>x.preventDefault(),children:s})})},"AlertDialogContent")),tr=n.forwardRef(z(function(t,r){const{__scopeAlertDialog:a,...s}=t,c=B(a);return e.jsx(Bt,{...c,...s,ref:r})},"AlertDialogTitle")),or=n.forwardRef(z(function(t,r){const{__scopeAlertDialog:a,...s}=t,c=B(a);return e.jsx(Gt,{...c,...s,ref:r})},"AlertDialogDescription")),rr=n.forwardRef(z(function(t,r){const{__scopeAlertDialog:a,...s}=t,c=B(a);return e.jsx(qe,{...c,...s,ref:r})},"AlertDialogAction")),ar="AlertDialogCancel",nr=n.forwardRef(z(function(t,r){const{__scopeAlertDialog:a,...s}=t,{cancelRef:c}=Jo(ar,a),l=B(a),g=X(r,c);return e.jsx(qe,{...l,...s,ref:g})},"AlertDialogCancel"));function sr({...o}){return e.jsx(qo,{"data-slot":"alert-dialog",...o})}function cr({...o}){return e.jsx(Qo,{"data-slot":"alert-dialog-trigger",...o})}function ir({...o}){return e.jsx(Xo,{"data-slot":"alert-dialog-portal",...o})}function lr({className:o,...t}){return e.jsx(Wo,{"data-slot":"alert-dialog-overlay",className:O("data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",o),...t})}function dr({className:o,...t}){return e.jsxs(ir,{children:[e.jsx(lr,{}),e.jsx(er,{"data-slot":"alert-dialog-content",className:O("bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",o),...t})]})}function ur({className:o,...t}){return e.jsx("div",{"data-slot":"alert-dialog-header",className:O("flex flex-col gap-2 text-center sm:text-left",o),...t})}function pr({className:o,...t}){return e.jsx("div",{"data-slot":"alert-dialog-footer",className:O("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",o),...t})}function mr({className:o,...t}){return e.jsx(tr,{"data-slot":"alert-dialog-title",className:O("text-lg font-semibold",o),...t})}function fr({className:o,...t}){return e.jsx(or,{"data-slot":"alert-dialog-description",className:O("text-muted-foreground text-sm",o),...t})}function gr({className:o,...t}){return e.jsx(rr,{className:O(Ke(),o),...t})}function xr({className:o,...t}){return e.jsx(nr,{className:O(Ke({variant:"outline"}),o),...t})}function hr({sermon:o,onEdit:t,onDelete:r,onTogglePregado:a,onExportPDF:s,onDownloadText:c}){return e.jsx(ne,{className:"overflow-hidden",children:e.jsx(se,{className:"p-0",children:e.jsxs("div",{className:"p-4",children:[e.jsxs("div",{className:"flex items-start justify-between gap-2 mb-3",children:[e.jsxs("div",{className:"flex-1 min-w-0",children:[e.jsx("h3",{className:"truncate",children:o.titulo}),e.jsx("p",{className:"text-sm text-muted-foreground",children:o.texto_biblico})]}),o.status_pregado&&e.jsxs(de,{className:"bg-[#95C121] text-white flex-shrink-0",children:[e.jsx(Ie,{className:"w-3 h-3 mr-1"}),"Pregado"]})]}),e.jsxs("div",{className:"flex flex-wrap gap-2 mb-3",children:[e.jsx(de,{variant:"secondary",className:"text-xs",children:o.tipo_sermao}),e.jsx(de,{variant:"outline",className:"text-xs",children:o.publico_alvo}),o.tags.slice(0,2).map((l,g)=>e.jsxs(de,{variant:"outline",className:"text-xs",children:["#",l]},g))]}),o.data_pregado&&e.jsxs("div",{className:"flex items-center gap-1 text-xs text-muted-foreground mb-3",children:[e.jsx(Kt,{className:"w-3 h-3"}),"Pregado em"," ",new Date(o.data_pregado).toLocaleDateString("pt-BR"),o.local_pregado&&` - ${o.local_pregado}`]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsxs($,{size:"sm",variant:"outline",className:"flex-1",onClick:()=>t(o),children:[e.jsx(Xt,{className:"w-4 h-4 mr-1"}),"Editar"]}),e.jsx($,{size:"sm",variant:o.status_pregado?"outline":"default",className:o.status_pregado?"":"bg-[#95C121] hover:bg-[#002645]",onClick:()=>a(o.id,o.status_pregado),children:o.status_pregado?e.jsxs(e.Fragment,{children:[e.jsx(vt,{className:"w-4 h-4 mr-1"}),"Desmarcar"]}):e.jsxs(e.Fragment,{children:[e.jsx(Ie,{className:"w-4 h-4 mr-1"}),"Pregar"]})}),e.jsxs(zo,{children:[e.jsx(Bo,{asChild:!0,children:e.jsx($,{size:"sm",variant:"outline","aria-label":"Mais opções",children:e.jsx(qt,{className:"w-4 h-4"})})}),e.jsxs(Go,{align:"end",children:[e.jsx(Ko,{children:"Ações"}),e.jsx(Fe,{}),e.jsxs(Se,{onClick:()=>s(o),children:[e.jsx(Oe,{className:"w-4 h-4 mr-2"}),"Exportar PDF"]}),e.jsxs(Se,{onClick:()=>c(o),children:[e.jsx(Oe,{className:"w-4 h-4 mr-2"}),"Baixar TXT"]}),e.jsx(Fe,{}),e.jsxs(sr,{children:[e.jsx(cr,{asChild:!0,children:e.jsxs(Se,{onSelect:l=>l.preventDefault(),className:"text-red-500",children:[e.jsx(Ut,{className:"w-4 h-4 mr-2"}),"Excluir"]})}),e.jsxs(dr,{children:[e.jsxs(ur,{children:[e.jsx(mr,{children:"Excluir Sermão"}),e.jsxs(fr,{children:['Tem certeza que deseja excluir "',o.titulo,'"? Esta ação não pode ser desfeita.']})]}),e.jsxs(pr,{children:[e.jsx(xr,{children:"Cancelar"}),e.jsx(gr,{className:"bg-red-500 hover:bg-red-600",onClick:()=>r(o.id),children:"Excluir"})]})]})]})]})]})]})]})})})}const vr=n.lazy(()=>Ue(()=>import("./SermonGenerator-x3EILRBg.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8])).then(o=>({default:o.SermonGenerator}))),wr=n.lazy(()=>Ue(()=>import("./SermonEditor-ogqEEP4K.js"),__vite__mapDeps([9,1,2,3,4,5,6,7,10,11,12,13,14,15,16])).then(o=>({default:o.SermonEditor})));function Fr(){const{isAuthenticated:o,isConfigured:t}=wt(),{sermoes:r,loading:a,syncing:s,isOnline:c,useSupabase:l,hasMore:g,loadMore:v,createSermao:u,updateSermao:x,deleteSermao:w,togglePregado:f,refreshSermoes:S,syncWithSupabase:_}=Wt(o,t),[j,P]=n.useState(!1),[y,N]=n.useState(!1),[J,H]=n.useState(null),[T,ce]=n.useState(""),[E,R]=n.useState("todos"),d=async h=>{await u(h),P(!1)},i=h=>{H(h),N(!0)},m=async h=>{await x(h.id,h),N(!1),H(null)},A=async h=>{await w(h)},ee=async(h,F)=>{await f(h,!F)},fe=async h=>{try{await Le.exportSermon(h),D.success("Abrindo visualização de PDF...")}catch(F){console.error("Erro ao exportar PDF:",F),D.error("Erro ao exportar PDF")}},te=h=>{try{Le.downloadAsText(h),D.success("Arquivo baixado com sucesso!")}catch(F){console.error("Erro ao baixar texto:",F),D.error("Erro ao baixar arquivo")}},oe=async()=>{await S({reset:!0}),D.success("Sermões atualizados!")},ge=async()=>{await _()},V=r.filter(h=>{const F=h.titulo.toLowerCase().includes(T.toLowerCase())||h.texto_biblico.toLowerCase().includes(T.toLowerCase())||h.tema.toLowerCase().includes(T.toLowerCase()),xe=E==="todos"?!0:E==="pregado"?h.status_pregado:!h.status_pregado;return F&&xe}),re={total:r.length,pregados:r.filter(h=>h.status_pregado).length,naoPregados:r.filter(h=>!h.status_pregado).length},q=C.getStorageStats();return e.jsxs("div",{className:"space-y-4 pb-20",children:[e.jsxs("div",{className:"px-4 pt-4",children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsxs("div",{children:[e.jsx("h2",{children:"Caderno do Pastor"}),e.jsx("p",{className:"text-sm text-muted-foreground",children:"Seus sermões e mensagens"})]}),e.jsxs("div",{className:"flex gap-2",children:[!l&&q.syncQueueCount>0&&e.jsxs($,{size:"sm",variant:"outline",onClick:ge,disabled:s||!c,className:"text-xs",children:[e.jsx(ke,{className:`w-3 h-3 mr-1 ${s?"animate-spin":""}`}),"Sync (",q.syncQueueCount,")"]}),e.jsx($,{size:"sm",variant:"ghost",onClick:oe,disabled:a,children:e.jsx(ke,{className:`w-4 h-4 ${a?"animate-spin":""}`})})]})]}),!l&&e.jsxs("div",{className:"text-xs text-muted-foreground bg-muted/30 rounded px-2 py-1 inline-flex items-center gap-1",children:[c?"🟢":"🔴"," Modo ",l?"Online":"Offline"," •"," ",q.sermoesCount," sermões salvos localmente"]})]}),e.jsx("div",{className:"px-4",children:e.jsxs("div",{className:"grid grid-cols-3 gap-3",children:[e.jsxs(ne,{children:[e.jsx(we,{className:"p-3 pb-2",children:e.jsx(be,{className:"text-xs text-muted-foreground",children:"Total"})}),e.jsx(se,{className:"p-3 pt-0",children:e.jsx("p",{className:"text-2xl",children:re.total})})]}),e.jsxs(ne,{children:[e.jsx(we,{className:"p-3 pb-2",children:e.jsx(be,{className:"text-xs text-muted-foreground",children:"Pregados"})}),e.jsx(se,{className:"p-3 pt-0",children:e.jsx("p",{className:"text-2xl text-[#95C121]",children:re.pregados})})]}),e.jsxs(ne,{children:[e.jsx(we,{className:"p-3 pb-2",children:e.jsx(be,{className:"text-xs text-muted-foreground",children:"Aguardando"})}),e.jsx(se,{className:"p-3 pt-0",children:e.jsx("p",{className:"text-2xl text-orange-500",children:re.naoPregados})})]})]})}),e.jsx("div",{className:"px-4",children:e.jsxs(Ae,{open:j,onOpenChange:P,children:[e.jsx(Mt,{asChild:!0,children:e.jsxs($,{className:"w-full bg-[#002645] hover:bg-[#95C121] text-white",children:[e.jsx(Ht,{className:"w-4 h-4 mr-2"}),"Criar Novo Sermão com IA"]})}),e.jsx(Te,{side:"bottom",className:"h-[95vh]",children:e.jsx(n.Suspense,{fallback:e.jsx("div",{className:"flex justify-center items-center h-full",children:e.jsx("div",{className:"animate-spin rounded-full h-8 w-8 border-b-2 border-primary"})}),children:e.jsx(vr,{onSermonCreated:d,onCancel:()=>P(!1)})})})]})}),e.jsxs("div",{className:"px-4 space-y-3",children:[e.jsxs("div",{className:"relative",children:[e.jsx(bt,{className:"absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground"}),e.jsx(St,{placeholder:"Buscar sermões...",value:T,onChange:h=>ce(h.target.value),className:"pl-9"})]}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx($,{variant:E==="todos"?"default":"outline",size:"sm",onClick:()=>R("todos"),className:E==="todos"?"bg-[#002645] hover:bg-[#95C121]":"",children:"Todos"}),e.jsx($,{variant:E==="pregado"?"default":"outline",size:"sm",onClick:()=>R("pregado"),className:E==="pregado"?"bg-[#95C121] hover:bg-[#002645]":"",children:"Pregados"}),e.jsx($,{variant:E==="nao_pregado"?"default":"outline",size:"sm",onClick:()=>R("nao_pregado"),className:E==="nao_pregado"?"bg-orange-500 hover:bg-orange-600":"",children:"Aguardando"})]})]}),e.jsxs("div",{className:"px-4 space-y-3",children:[a&&r.length===0?e.jsx(ne,{children:e.jsxs(se,{className:"p-8 text-center",children:[e.jsx("div",{className:"w-12 h-12 border-4 border-[#002645] border-t-transparent rounded-full animate-spin mx-auto mb-3"}),e.jsx("p",{className:"text-muted-foreground",children:"Carregando sermões..."})]})}):V.length===0?e.jsx(ne,{children:e.jsxs(se,{className:"p-8 text-center",children:[e.jsx(jt,{className:"w-12 h-12 mx-auto text-muted-foreground mb-3"}),e.jsx("p",{className:"text-muted-foreground",children:T||E!=="todos"?"Nenhum sermão encontrado":"Você ainda não tem sermões. Crie seu primeiro sermão com IA!"})]})}):V.map(h=>e.jsx(hr,{sermon:h,onEdit:i,onDelete:A,onTogglePregado:ee,onExportPDF:fe,onDownloadText:te},h.id)),l&&V.length>0&&e.jsx("div",{className:"py-2",children:g?e.jsx($,{className:"w-full",variant:"outline",onClick:v,disabled:a,children:a?e.jsxs("span",{className:"inline-flex items-center gap-2",children:[e.jsx("span",{className:"w-4 h-4 border-2 border-[#002645] border-t-transparent rounded-full animate-spin"}),"Carregando..."]}):"Carregar mais"}):e.jsx("p",{className:"text-center text-xs text-muted-foreground",children:"Todos os sermões carregados"})})]}),e.jsx(Ae,{open:y,onOpenChange:N,children:e.jsx(Te,{side:"bottom",className:"h-[95vh]",children:e.jsx(n.Suspense,{fallback:e.jsx("div",{className:"flex justify-center items-center h-full",children:e.jsx("div",{className:"animate-spin rounded-full h-8 w-8 border-b-2 border-primary"})}),children:J&&e.jsx(wr,{sermon:J,onSave:m,onCancel:()=>{N(!1),H(null)}})})})})]})}export{Fr as MobileSermoes};
