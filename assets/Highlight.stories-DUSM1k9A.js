import{n as e,o as t}from"./rolldown-runtime-BCiCTKAo.js";import{h as n}from"./iframe-Bp5q4pWY.js";import{t as r}from"./jsx-runtime-BB9-612F.js";import{n as i,t as a}from"./textarea-BiLBRS0O.js";import{n as o,r as s}from"./mocks-DIHTSvos.js";function c({chunksToHighlight:e,totalLength:t}){let n=[],r=e=>{e.end>e.start&&n.push(e)},i=e=>Math.max(0,Math.min(e,t)),a=0;for(let t of e){if(!Number.isFinite(t.start)||!Number.isFinite(t.end))continue;let e=Math.max(a,i(t.start)),n=Math.max(e,i(t.end));r({start:a,end:e,highlight:!1}),r({start:e,end:n,highlight:!0,searchIndex:t.searchIndex}),a=n}return r({start:a,end:t,highlight:!1}),n}function l(e){return e}function u({autoEscape:e,caseSensitive:t,sanitize:n=l,searchWords:r,textToHighlight:i}){let a=String(i??``),{offsets:o,text:s}=d(a,n),c=t?`g`:`gi`,u=[];return(r??[]).forEach((t,r)=>{let i=f(t,e!==!1,c,n);if(i===null)return;let l=i.unicode||i.flags.includes(`v`),d;for(;d=i.exec(s);){let e=d.index,t=i.lastIndex;t>e&&u.push(o?{start:o.start[e],end:o.end[t-1],searchIndex:r}:{start:m(a,e-1)?e-1:e,end:m(a,t-1)?t+1:t,searchIndex:r}),d.index===i.lastIndex&&(i.lastIndex+=l&&m(s,i.lastIndex)?2:1)}}),u}function d(e,t){let n=t(e);if(n===e)return{offsets:null,text:n};let r={end:[],start:[]},i=new Map,a=``,o=0;for(let n of e){let e=o+n.length,s=i.get(n);if(s===void 0&&(s=t(n),i.set(n,s)),s.length===0)for(let t=r.end.length-1;t>=0&&r.end[t]===o;t--)r.end[t]=e;for(let t=0;t<s.length;t++)r.start.push(o),r.end.push(e);a+=s,o=e}return{offsets:r,text:a}}function f(e,t,n,r){if(p(e))return new RegExp(e.source,`g`+e.flags.replace(/[gy]/g,``));if(e==null)return null;let i=r(String(e));if(i===``)return null;if(t)return new RegExp(h(i),n);try{return new RegExp(i,n)}catch{return new RegExp(h(i),n)}}function p(e){return Object.prototype.toString.call(e)===`[object RegExp]`}function m(e,t){let n=e.charCodeAt(t),r=e.charCodeAt(t+1);return n>=55296&&n<=56319&&r>=56320&&r<=57343}function h(e){return e.replace(/[-[\]/{}()*+?.\\^$|]/g,`\\$&`)}function g({autoEscape:e,caseSensitive:t=!1,findChunks:n=u,sanitize:r=l,searchWords:i,textToHighlight:a}){return a=String(a??``),i??=[],c({chunksToHighlight:_({chunks:n({autoEscape:e!==!1,caseSensitive:t,sanitize:r,searchWords:i,textToHighlight:a})}),totalLength:a.length})}var _;function v(){return(v=e((()=>{_=({chunks:e})=>{let t=e.filter(({start:e,end:t})=>Number.isFinite(e)&&Number.isFinite(t)&&t>e).sort((e,t)=>e.start-t.start||t.end-e.end),n=[],r;for(let{start:e,end:i,searchIndex:a}of t)r&&e<r.end?r.end=Math.max(r.end,i):(r={start:e,end:i,searchIndex:a},n.push(r));return n}})))()}function y(e,t){return Object.prototype.hasOwnProperty.call(e,t)?e[t]:void 0}function b(e){let t=Object.create(null);for(let n in e)t[n.toLowerCase()]=e[n];return t}var x,S;function C(){return(C=e((()=>{v(),x=n(),S=(0,x.forwardRef)(function({activeClassName:e=``,activeIndex:t=-1,activeStyle:n,autoEscape:r,caseSensitive:i=!1,className:a,findChunks:o,highlightClassName:s=``,highlightStyle:c={},highlightTag:l=`mark`,sanitize:u,searchWords:d,textToHighlight:f,unhighlightClassName:p=``,unhighlightStyle:m,unhighlightTag:h=`span`,..._},v){let S=String(f??``),C=g({autoEscape:r,caseSensitive:i,findChunks:o,sanitize:u,searchWords:d,textToHighlight:S}),w=typeof s==`object`&&!i?b(s):s,T=-1;return(0,x.createElement)(`span`,{className:a,..._,ref:v,children:C.map((r,a)=>{let o=S.substring(r.start,r.end);if(r.highlight){T++;let s;if(typeof w==`object`){let e=d?.[r.searchIndex];s=y(w,i?o:o.toLowerCase())??(typeof e==`string`?y(w,i?e:e.toLowerCase()):void 0)}else s=w;let u=T===+t,f={children:o,className:[s,u?e:``].filter(Boolean).join(` `),key:a,style:u&&n!=null?{...c,...n}:c};return typeof l==`string`?(0,x.createElement)(l,{...f,className:f.className||void 0}):(0,x.createElement)(l,{...f,highlightIndex:T,searchIndex:r.searchIndex})}{let e={children:o,className:p,key:a,style:m};return typeof h==`string`?(0,x.createElement)(h,{...e,className:e.className||void 0}):(0,x.createElement)(h,e)}})})})})))()}var w,T,E,D,O,k;function A(){return(A=e((()=>{w=t(n()),i(),s(),C(),T=r(),E={component:a},D={width:`600px`,height:`400px`},O={render:()=>{let[e,t]=(0,w.useState)(o),[n,r]=(0,w.useState)(`dolor`);return(0,T.jsxs)(`div`,{children:[(0,T.jsxs)(`div`,{children:[(0,T.jsx)(`label`,{htmlFor:`search`,children:`input search word: `}),(0,T.jsx)(`input`,{name:`search`,value:n,onChange:e=>r(e.target.value)})]}),(0,T.jsx)(a,{style:D,onChange:e=>t(e.target.value),value:e,children:e=>(0,T.jsx)(S,{searchWords:n.split(` `),autoEscape:!0,textToHighlight:e})})]})}},k=[`Highlight`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [text, setText] = useState(LOREM);
    const [searchText, setSearchText] = useState("dolor");
    return (
      <div>
        <div>
          <label htmlFor="search">input search word: </label>
          <input
            name="search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <RichTextarea
          style={style}
          onChange={(e) => setText(e.target.value)}
          value={text}
        >
          {(v) => (
            <Highlighter
              searchWords={searchText.split(" ")}
              autoEscape={true}
              textToHighlight={v}
            />
          )}
        </RichTextarea>
      </div>
    );
  },
}`,...O.parameters?.docs?.source}}}})))()}A();export{O as Highlight,k as __namedExportsOrder,E as default};