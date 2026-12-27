//# allFunctionsCalledOnLoad
var e=[`정비계획 수립`,`정비구역지정`],t=[`추진위구성`,`조합설립인가`],n=[`사업시행자지정`],r=[`사업시행인가`,`관리처분인가`,`이주·철거`,`착공`,`준공·입주`,`이전·청산`],i={"정비계획 수립":`정비계획
수립`,정비구역지정:`정비구역
지정`,추진위구성:`추진위
구성`,조합설립인가:`조합설립
인가`,사업시행자지정:`시행자
지정`,사업시행인가:`사업시행
인가`,관리처분인가:`관리처분
인가`,부분준공인가:`부분준공
인가`};function a(a,o){let s=a===`사업시행자지정`||!t.includes(a)&&(o===`지정개발자`||o?.startsWith(`공공`)),c=[...e,...s?n:t,...r],l=c.indexOf([`분양`,`부분준공인가`].includes(a)?`착공`:a);return l<0?null:(c[l]=a,{current:l,next:c[l+1],steps:c.map(e=>({name:e,label:i[e]??e}))})}function o(e,t){return`/renewal/${e}/${t}/`}export{a as n,o as t};