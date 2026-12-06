function getMemory(){try{return JSON.parse(localStorage.getItem("hooshyar_memory")||"{}");}catch(e){return {};}}
function setMemory(m){try{localStorage.setItem("hooshyar_memory",JSON.stringify(m));}catch(e){}}
function learnPair(k,v){k=faNorm(k);v=(v||"").trim();if(!k||!v)return false;var m=getMemory();m[k]=v;setMemory(m);return true;}