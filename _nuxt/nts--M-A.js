//# allFunctionsCalledOnLoad
var e=[5,10,15,20,30].map((e,t,n)=>({over:n[t-1]??0,max:e}));function t({over:e,max:t}){return e?e+1+`~`+t+`분`:t+`분 이내`}export{t as n,e as t};