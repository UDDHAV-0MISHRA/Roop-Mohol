import{m as R,n as I,b as F,o as _,_ as $,t as p,j as t,v as U,w as P,x as T,ax as N,ay as b,az as S,B as l,T as d,a4 as y,C as x,aw as L,aA as M,W as O,d as G,L as j,c as H,G as m}from"./index-DEOaB-B_.js";import{C as A}from"./Card-CoQQhIEY.js";import{C as z}from"./CardContent-DatVZLnA.js";import{a as X}from"./PageContainer-Du0UdJTU.js";function Q(e){return String(e).match(/[\d.\-+]*\s*(.*)/)[1]||""}function K(e){return parseFloat(e)}function q(e){return R("MuiSkeleton",e)}I("MuiSkeleton",["root","text","rectangular","rounded","circular","pulse","wave","withChildren","fitContent","heightAuto"]);const V=["animation","className","component","height","style","variant","width"];let g=e=>e,v,C,k,w;const Y=e=>{const{classes:s,variant:i,animation:r,hasChildren:o,width:a,height:n}=e;return P({root:["root",i,r,o&&"withChildren",o&&!a&&"fitContent",o&&!n&&"heightAuto"]},q,s)},J=S(v||(v=g`
  0% {
    opacity: 1;
  }

  50% {
    opacity: 0.4;
  }

  100% {
    opacity: 1;
  }
`)),Z=S(C||(C=g`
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
`)),ee=T("span",{name:"MuiSkeleton",slot:"Root",overridesResolver:(e,s)=>{const{ownerState:i}=e;return[s.root,s[i.variant],i.animation!==!1&&s[i.animation],i.hasChildren&&s.withChildren,i.hasChildren&&!i.width&&s.fitContent,i.hasChildren&&!i.height&&s.heightAuto]}})(({theme:e,ownerState:s})=>{const i=Q(e.shape.borderRadius)||"px",r=K(e.shape.borderRadius);return p({display:"block",backgroundColor:e.vars?e.vars.palette.Skeleton.bg:N(e.palette.text.primary,e.palette.mode==="light"?.11:.13),height:"1.2em"},s.variant==="text"&&{marginTop:0,marginBottom:0,height:"auto",transformOrigin:"0 55%",transform:"scale(1, 0.60)",borderRadius:`${r}${i}/${Math.round(r/.6*10)/10}${i}`,"&:empty:before":{content:'"\\00a0"'}},s.variant==="circular"&&{borderRadius:"50%"},s.variant==="rounded"&&{borderRadius:(e.vars||e).shape.borderRadius},s.hasChildren&&{"& > *":{visibility:"hidden"}},s.hasChildren&&!s.width&&{maxWidth:"fit-content"},s.hasChildren&&!s.height&&{height:"auto"})},({ownerState:e})=>e.animation==="pulse"&&b(k||(k=g`
      animation: ${0} 2s ease-in-out 0.5s infinite;
    `),J),({ownerState:e,theme:s})=>e.animation==="wave"&&b(w||(w=g`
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
    `),Z,(s.vars||s).palette.action.hover)),h=F.forwardRef(function(s,i){const r=_({props:s,name:"MuiSkeleton"}),{animation:o="pulse",className:a,component:n="span",height:c,style:B,variant:E="text",width:W}=r,u=$(r,V),f=p({},r,{animation:o,component:n,variant:E,hasChildren:!!u.children}),D=Y(f);return t.jsx(ee,p({as:n,ref:i,className:U(D.root,a),ownerState:f},u,{style:p({width:W,height:c},B)}))}),te=({price:e,originalPrice:s,discountPercentage:i,size:r="medium"})=>{const o=r==="large",a=r==="small",n=o?"1.875rem":a?"1rem":"1.25rem",c=o?"1.125rem":a?"0.75rem":"0.875rem";return t.jsxs(l,{sx:{display:"flex",alignItems:"center",gap:1,flexWrap:"wrap"},children:[t.jsx(d,{sx:{fontWeight:700,color:"#1C1A1A",fontSize:n,fontFamily:"'Outfit', sans-serif",letterSpacing:"-0.02em"},children:y(e)}),s&&s>e&&t.jsx(d,{sx:{textDecoration:"line-through",color:"#9E948E",fontSize:c},children:y(s)}),i&&i>0?t.jsx(x,{label:`${i}% OFF`,size:"small",sx:{height:a?18:22,fontSize:a?"0.625rem":"0.7rem",fontWeight:700,backgroundColor:"#FDF0ED",color:"#B86B60",border:"1px solid #F5D3CD"}}):null]})},se=({isBestSeller:e,isTrending:s,isNewArrival:i,isFeatured:r})=>t.jsxs(l,{sx:{display:"flex",gap:.5,flexWrap:"wrap"},children:[e&&t.jsx(x,{label:"BESTSELLER",size:"small",sx:{height:20,fontSize:"0.625rem",fontWeight:700,letterSpacing:"0.05em",backgroundColor:"#1C1A1A",color:"#D4AF37"}}),s&&t.jsx(x,{label:"TRENDING",size:"small",sx:{height:20,fontSize:"0.625rem",fontWeight:700,letterSpacing:"0.05em",backgroundColor:"#B86B60",color:"#FFFFFF"}}),i&&t.jsx(x,{label:"NEW",size:"small",sx:{height:20,fontSize:"0.625rem",fontWeight:700,letterSpacing:"0.05em",backgroundColor:"#FAF0E6",color:"#9C5248",border:"1px solid #E8ABA3"}}),r&&!e&&!s&&t.jsx(x,{label:"FEATURED",size:"small",sx:{height:20,fontSize:"0.625rem",fontWeight:700,backgroundColor:"#F5E7B8",color:"#5C4405"}})]}),ie=({product:e})=>{const[s,i]=F.useState(!1),o=e.primaryImageUrl||"https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80",a=e.secondaryImageUrl||o,n=typeof window<"u"?`${window.location.origin}/products/${e.slug}`:`/products/${e.slug}`,c=L(e.name,e.price,n);return t.jsxs(A,{onMouseEnter:()=>i(!0),onMouseLeave:()=>i(!1),sx:{height:"100%",display:"flex",flexDirection:"column",position:"relative",borderRadius:{xs:2.5,sm:3},overflow:"hidden",border:"1px solid #EFEAE5",transition:"all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1)","&:hover":{transform:"translateY(-4px)",boxShadow:"0 12px 30px rgba(184, 107, 96, 0.15)",borderColor:"#E8ABA3"}},children:[t.jsx(l,{sx:{position:"absolute",top:10,left:10,zIndex:2},children:t.jsx(se,{isBestSeller:e.isBestSeller,isTrending:e.isTrending,isNewArrival:e.isNewArrival,isFeatured:e.isFeatured})}),t.jsx(l,{sx:{position:"absolute",top:10,right:10,zIndex:2},children:t.jsx(M,{title:"Order on WhatsApp",arrow:!0,children:t.jsx(O,{component:"a",href:c,target:"_blank",rel:"noopener noreferrer",size:"small",sx:{backgroundColor:"rgba(255, 255, 255, 0.92)",backdropFilter:"blur(4px)",color:"#25D366",boxShadow:"0 2px 8px rgba(0,0,0,0.1)","&:hover":{backgroundColor:"#25D366",color:"#FFFFFF"}},children:t.jsx(G,{sx:{fontSize:18}})})})}),t.jsx(l,{component:j,to:`/products/${e.slug}`,sx:{position:"relative",width:"100%",paddingTop:"115%",overflow:"hidden",backgroundColor:"#F9F6F3",display:"block"},children:t.jsx(l,{component:"img",src:s?a:o,alt:e.name,loading:"lazy",sx:{position:"absolute",top:0,left:0,width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.5s ease, opacity 0.3s ease",transform:s?"scale(1.05)":"scale(1)"}})}),t.jsxs(z,{sx:{p:{xs:1.5,sm:2},flexGrow:1,display:"flex",flexDirection:"column",justifyContent:"space-between"},children:[t.jsxs(l,{children:[t.jsx(d,{variant:"caption",sx:{textTransform:"uppercase",color:"#8A807A",fontWeight:600,fontSize:{xs:"0.65rem",sm:"0.75rem"},letterSpacing:"0.08em",display:"block",mb:.5},children:e.brandName||"Haute Beauty"}),t.jsx(d,{component:j,to:`/products/${e.slug}`,sx:{fontFamily:"'Outfit', sans-serif",fontWeight:600,color:"#1C1A1A",fontSize:{xs:"0.875rem",sm:"0.975rem"},lineHeight:1.35,mb:1,display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",textDecoration:"none","&:hover":{color:"#B86B60"}},children:e.name})]}),t.jsxs(l,{sx:{mt:"auto",pt:1},children:[t.jsx(te,{price:e.price,originalPrice:e.originalPrice,discountPercentage:e.discountPercentage,size:"small"}),e.stockQuantity<=5&&e.stockQuantity>0&&t.jsxs(d,{variant:"caption",sx:{color:"#D97706",fontWeight:600,display:"block",mt:.5},children:["Only ",e.stockQuantity," left in stock!"]})]})]})]})},re=()=>t.jsxs(A,{sx:{height:"100%",borderRadius:3,overflow:"hidden"},children:[t.jsx(h,{variant:"rectangular",height:260,animation:"wave"}),t.jsxs(z,{sx:{p:2},children:[t.jsx(h,{variant:"text",width:"40%",height:18,sx:{mb:1}}),t.jsx(h,{variant:"text",width:"90%",height:24,sx:{mb:1}}),t.jsxs(l,{sx:{display:"flex",gap:1,alignItems:"center",mt:1},children:[t.jsx(h,{variant:"text",width:"35%",height:26}),t.jsx(h,{variant:"text",width:"25%",height:20})]})]})]}),oe=({title:e="No products found",description:s="Try adjusting your search criteria or filter selections to discover our cosmetics collection.",actionText:i,onAction:r,icon:o})=>t.jsxs(l,{sx:{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",py:8,px:2,textAlign:"center"},children:[t.jsx(l,{sx:{width:72,height:72,borderRadius:"50%",backgroundColor:"#FDF2F0",display:"flex",alignItems:"center",justifyContent:"center",color:"#B86B60",mb:2},children:o||t.jsx(X,{sx:{fontSize:36}})}),t.jsx(d,{variant:"h5",sx:{fontFamily:"'Playfair Display', serif",fontWeight:600,mb:1},children:e}),t.jsx(d,{variant:"body2",color:"text.secondary",sx:{maxWidth:420,mb:3},children:s}),i&&r&&t.jsx(H,{variant:"contained",color:"primary",onClick:r,children:i})]}),de=({products:e,loading:s=!1,skeletonCount:i=8,emptyTitle:r,emptyDescription:o,onClearFilters:a})=>s?t.jsx(m,{container:!0,spacing:{xs:1.5,sm:2,md:3},children:Array.from({length:i}).map((n,c)=>t.jsx(m,{item:!0,xs:6,sm:4,md:3,children:t.jsx(re,{})},c))}):!e||e.length===0?t.jsx(oe,{title:r,description:o,actionText:a?"Reset Filters":void 0,onAction:a}):t.jsx(m,{container:!0,spacing:{xs:1.5,sm:2,md:3},children:e.map(n=>t.jsx(m,{item:!0,xs:6,sm:4,md:3,children:t.jsx(ie,{product:n})},n.id))});export{de as P,se as a,te as b};
