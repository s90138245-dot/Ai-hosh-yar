function faNorm(s){return (s||"").toString().replace(/[ي]/g,"ی").replace(/[ك]/g,"ک").replace(/‌/g," ").replace(/\s+/g," ").trim();}
function toEn(s){return (s+"").replace(/[۰-۹]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹".indexOf(d);});}
function toFa(s){return (s+"").replace(/[0-9]/g,function(d){return "۰۱۲۳۴۵۶۷۸۹"[d];});}
function div(a,b){return Math.floor(a/b);}
function mod(a,b){return a-Math.floor(a/b)*b;}