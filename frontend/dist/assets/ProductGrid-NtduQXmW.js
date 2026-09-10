import{g as R,a as I,r as F,u as _,_ as $,b as p,j as t,c as U,d as T,s as P,x as N,y as b,z as S,B as l,L as y}from"./index-gXjg6I1r.js";import{g as L,d as M}from"./WhatsAppButton-voY68eLH.js";import{f as j,B as O}from"./Button-D4-z-kTS.js";import{T as d}from"./createSvgIcon-Dx4q7YEh.js";import{C as m}from"./Chip-Cfbykymz.js";import{C as A}from"./Card-SbGsHlQu.js";import{T as G}from"./Tooltip-CErnGosC.js";import{I as H}from"./Grow-DcOxCXF8.js";import{C as z}from"./CardContent-Dbk5tJik.js";import{a as X}from"./PageContainer-CtmJksUz.js";import{G as x}from"./Grid-LEkDgcGJ.js";function Q(e){return String(e).match(/[\d.\-+]*\s*(.*)/)[1]||""}function K(e){return parseFloat(e)}function q(e){return R("MuiSkeleton",e)}I("MuiSkeleton",["root","text","rectangular","rounded","circular","pulse","wave","withChildren","fitContent","heightAuto"]);const V=["animation","className","component","height","style","variant","width"];let f=e=>e,v,C,k,w;const Y=e=>{const{classes:i,variant:s,animation:r,hasChildren:o,width:a,height:n}=e;return T({root:["root",s,r,o&&"withChildren",o&&!a&&"fitContent",o&&!n&&"heightAuto"]},q,i)},J=S(v||(v=f`
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }

  100% {
    opacity: 1;
  }
`)),Z=S(C||(C=f`
  0% {
    transform: translateX(-100%);
  }

  50% {
    /* +0.5s of delay between each loop */
    transform: translateX(100%);
  }

  100% {
    transform: translateX(100%);
  }
`)),ee=P("span",{name:"MuiSkeleton",slot:"Root",overridesResolver:(e,i)=>{const{ownerState:s}=e;return[i.root,i[s.variant],s.animation!==!1&&i[s.animation],s.hasChildren&&i.withChildren,s.hasChildren&&!s.width&&i.fitContent,s.hasChildren&&!s.height&&i.heightAuto]}})(({theme:e,ownerState:i})=>{const s=Q(e.shape.borderRadius)||"px",r=K(e.shape.borderRadius);return p({display:"block",backgroundColor:e.vars?e.vars.palette.Skeleton.bg:N(e.palette.text.primary,e.palette.mode==="light"?.11:.13),height:"1.2em"},i.variant==="text"&&{marginTop:0,marginBottom:0,height:"auto",transformOrigin:"0 55%",transform:"scale(1, 0.60)",borderRadius:`${r}${s}/${Math.round(r/.6*10)/10}${s}`,"&:empty:before":{content:'"\\00a0"'}},i.variant==="circular"&&{borderRadius:"50%"},i.variant==="rounded"&&{borderRadius:(e.vars||e).shape.borderRadius},i.hasChildren&&{"& > *":{visibility:"hidden"}},i.hasChildren&&!i.width&&{maxWidth:"fit-content"},i.hasChildren&&!i.height&&{height:"auto"})},({ownerState:e})=>e.animation==="pulse"&&b(k||(k=f`
      animation: ${0} 2s ease-in-out 0.5s infinite;
    `),J),({ownerState:e,theme:i})=>e.animation==="wave"&&b(w||(w=f`
      position: relative;
      overflow: hidden;

      /* Fix bug in Safari https://bugs.webkit.org/show_bug.cgi?id=68196 */
      -webkit-mask-image: -webkit-radial-gradient(white, black);

      &::after {
        animation: ${0} 2s linear 0.5s infinite;
        background: linear-gradient(
          90deg,
          transparent,
          ${0},
          transparent
        );
        content: '';
        position: absolute;
        transform: translateX(-100%); /* Avoid flash during server-side hydration */
        bottom: 0;
        left: 0;
        right: 0;
        top: 0;
      }
    `),Z,(i.vars||i).palette.action.hover)),h=F.forwardRef(function(i,s){const r=_({props:i,name:"MuiSkeleton"}),{animation:o="pulse",className:a,component:n="span",height:c,style:B,variant:E="text",width:W}=r,g=$(r,V),u=p({},r,{animation:o,component:n,variant:E,hasChildren:!!g.children}),D=Y(u);return t.jsx(ee,p({as:n,ref:s,className:U(D.root,a),ownerState:u},g,{style:p({width:W,height:c},B)}))}),te=({price:e,originalPrice:i,discountPercentage:s,size:r="medium"})=>{const o=r==="large",a=r==="small",n=o?"1.875rem":a?"1rem":"1.25rem",c=o?"1.125rem":a?"0.75rem":"0.875rem";return t.jsxs(l,{sx:{display:"flex",alignItems:"center",gap:1,flexWrap:"wrap"},children:[t.jsx(d,{sx:{fontWeight:700,color:"#1C1A1A",fontSize:n,fontFamily:"'Outfit', sans-serif",letterSpacing:"-0.02em"},children:j(e)}),i&&i>e&&t.jsx(d,{sx:{textDecoration:"line-through",color:"#9E948E",fontSize:c},children:j(i)}),s&&s>0?t.jsx(m,{label:`${s}% OFF`,size:"small",sx:{height:a?18:22,fontSize:a?"0.625rem":"0.7rem",fontWeight:700,backgroundColor:"#FDF0ED",color:"#B86B60",border:"1px solid #F5D3CD"}}):null]})},ie=({isBestSeller:e,isTrending:i,isNewArrival:s,isFeatured:r})=>t.jsxs(l,{sx:{display:"flex",gap:.5,flexWrap:"wrap"},children:[e&&t.jsx(m,{label:"BESTSELLER",size:"small",sx:{height:20,fontSize:"0.625rem",fontWeight:700,letterSpacing:"0.05em",backgroundColor:"#1C1A1A",color:"#D4AF37"}}),i&&t.jsx(m,{label:"TRENDING",size:"small",sx:{height:20,fontSize:"0.625rem",fontWeight:700,letterSpacing:"0.05em",backgroundColor:"#B86B60",color:"#FFFFFF"}}),s&&t.jsx(m,{label:"NEW",size:"small",sx:{height:20,fontSize:"0.625rem",fontWeight:700,letterSpacing:"0.05em",backgroundColor:"#FAF0E6",color:"#9C5248",border:"1px solid #E8ABA3"}}),r&&!e&&!i&&t.jsx(m,{label:"FEATURED",size:"small",sx:{height:20,fontSize:"0.625rem",fontWeight:700,backgroundColor:"#F5E7B8",color:"#5C4405"}})]}),se=({product:e})=>{const[i,s]=F.useState(!1),o=e.primaryImageUrl||"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",a=e.secondaryImageUrl||o,n=typeof window<"u"?`${window.location.origin}/products/${e.slug}`:`/products/${e.slug}`,c=L(e.name,e.price,n);return t.jsxs(A,{onMouseEnter:()=>s(!0),onMouseLeave:()=>s(!1),sx:{height:"100%",display:"flex",flexDirection:"column",position:"relative",borderRadius:{xs:2.5,sm:3},overflow:"hidden",border:"1px solid #EFEAE5",transition:"all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1)","&:hover":{transform:"translateY(-4px)",boxShadow:"0 12px 30px rgba(184, 107, 96, 0.15)",borderColor:"#E8ABA3"}},children:[t.jsx(l,{sx:{position:"absolute",top:10,left:10,zIndex:2},children:t.jsx(ie,{isBestSeller:e.isBestSeller,isTrending:e.isTrending,isNewArrival:e.isNewArrival,isFeatured:e.isFeatured})}),t.jsx(l,{sx:{position:"absolute",top:10,right:10,zIndex:2},children:t.jsx(G,{title:"Order on WhatsApp",arrow:!0,children:t.jsx(H,{component:"a",href:c,target:"_blank",rel:"noopener noreferrer",size:"small",sx:{backgroundColor:"rgba(255, 255, 255, 0.92)",backdropFilter:"blur(4px)",color:"#25D366",boxShadow:"0 2px 8px rgba(0,0,0,0.1)","&:hover":{backgroundColor:"#25D366",color:"#FFFFFF"}},children:t.jsx(M,{sx:{fontSize:18}})})})}),t.jsx(l,{component:y,to:`/products/${e.slug}`,sx:{position:"relative",width:"100%",paddingTop:"115%",overflow:"hidden",backgroundColor:"#F9F6F3",display:"block"},children:t.jsx(l,{component:"img",src:i?a:o,alt:e.name,loading:"lazy",sx:{position:"absolute",top:0,left:0,width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.5s ease, opacity 0.3s ease",transform:i?"scale(1.05)":"scale(1)"}})}),t.jsxs(z,{sx:{p:{xs:1.5,sm:2},flexGrow:1,display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[t.jsxs(l,{children:[t.jsx(d,{variant:"caption",sx:{textTransform:"uppercase",color:"#8A807A",fontWeight:600,fontSize:{xs:"0.65rem",sm:"0.75rem"},letterSpacing:"0.08em",display:"block",mb:.5},children:e.brandName||"Haute Beauty"}),t.jsx(d,{component:y,to:`/products/${e.slug}`,sx:{fontFamily:"'Outfit', sans-serif",fontWeight:600,color:"#1C1A1A",fontSize:{xs:"0.875rem",sm:"0.975rem"},lineHeight:1.35,mb:1,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",textDecoration:"none","&:hover":{color:"#B86B60"}},children:e.name})]}),t.jsxs(l,{sx:{mt:"auto",pt:1},children:[t.jsx(te,{price:e.price,originalPrice:e.originalPrice,discountPercentage:e.discountPercentage,size:"small"}),e.stockQuantity<=5&&e.stockQuantity>0&&t.jsxs(d,{variant:"caption",sx:{color:"#D97706",fontWeight:600,display:"block",mt:.5},children:["Only ",e.stockQuantity," left in stock!"]})]})]})]})},re=()=>t.jsxs(A,{sx:{height:"100%",borderRadius:3,overflow:"hidden"},children:[t.jsx(h,{variant:"rectangular",height:260,animation:"wave"}),t.jsxs(z,{sx:{p:2},children:[t.jsx(h,{variant:"text",width:"40%",height:18,sx:{mb:1}}),t.jsx(h,{variant:"text",width:"90%",height:24,sx:{mb:1}}),t.jsxs(l,{sx:{display:"flex",gap:1,alignItems:"center",mt:1},children:[t.jsx(h,{variant:"text",width:"35%",height:26}),t.jsx(h,{variant:"text",width:"25%",height:20})]})]})]}),oe=({title:e="No products found",description:i="Try adjusting your search criteria or filter selections to discover our cosmetics collection.",actionText:s,onAction:r,icon:o})=>t.jsxs(l,{sx:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",py:8,px:2,textAlign:"center"},children:[t.jsx(l,{sx:{width:72,height:72,borderRadius:"50%",backgroundColor:"#FDF2F0",display:"flex",alignItems:"center",justifyContent:"center",color:"#B86B60",mb:2},children:o||t.jsx(X,{sx:{fontSize:36}})}),t.jsx(d,{variant:"h5",sx:{fontFamily:"'Playfair Display', serif",fontWeight:600,mb:1},children:e}),t.jsx(d,{variant:"body2",color:"text.secondary",sx:{maxWidth:420,mb:3},children:i}),s&&r&&t.jsx(O,{variant:"contained",color:"primary",onClick:r,children:s})]}),ue=({products:e,loading:i=!1,skeletonCount:s=8,emptyTitle:r,emptyDescription:o,onClearFilters:a})=>i?t.jsx(x,{container:!0,spacing:{xs:1.5,sm:2,md:3},children:Array.from({length:s}).map((n,c)=>t.jsx(x,{item:!0,xs:6,sm:4,md:3,children:t.jsx(re,{})},c))}):!e||e.length===0?t.jsx(oe,{title:r,description:o,actionText:a?"Reset Filters":void 0,onAction:a}):t.jsx(x,{container:!0,spacing:{xs:1.5,sm:2,md:3},children:e.map(n=>t.jsx(x,{item:!0,xs:6,sm:4,md:3,children:t.jsx(se,{product:n})},n.id))});export{ue as P,ie as a,te as b};
