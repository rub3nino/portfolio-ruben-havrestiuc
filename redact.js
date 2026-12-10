/* Toy anonymiser for the demo: regex + checksums, runs entirely in the browser. Names and addresses are out of reach on purpose. */
function ibanOk(s){
  var t=(s.slice(4)+s.slice(0,4)).replace(/[A-Z]/g,function(c){return c.charCodeAt(0)-55;}), r=0;
  for(var i=0;i<t.length;i++) r=(r*10+ +t[i])%97;
  return r===1;
}
function pivaOk(s){
  var sum=0;
  for(var i=0;i<11;i++){ var d=+s[i]; if(i%2){ d*=2; if(d>9) d-=9; } sum+=d; }
  return sum%10===0;
}
function cfOk(s){
  var odd=[1,0,5,7,9,13,15,17,19,21,2,4,18,20,11,3,6,8,12,14,16,10,22,25,24,23], sum=0;
  for(var i=0;i<15;i++){
    var c=s.charCodeAt(i), n=c<58?c-48:c-65;
    sum+= i%2 ? n : odd[n];
  }
  return String.fromCharCode(65+sum%26)===s[15];
}
var PII=/\b(?:([A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z])|(IT\d{2}[A-Z]\d{10}[A-Z0-9]{12})|(\d{11})|([\w.+-]+@[\w-]+\.[\w.]*\w))\b/gi;
/* returns {html, count}: matches with a wrong checksum are still masked, and marked "check" */
function redact(text){
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
  var html="", last=0, count=0, m;
  PII.lastIndex=0;
  while((m=PII.exec(text))){
    var label = m[1]?"CODICE FISCALE":m[2]?"IBAN":m[3]?"P.IVA":"EMAIL";
    var up=m[0].toUpperCase();
    var ok = m[1]?cfOk(up):m[2]?ibanOk(up):m[3]?pivaOk(up):true;
    html+=esc(text.slice(last,m.index))+'<mark class="pii'+(ok?"":" bad")+'">'+label+(ok?"":" · check digit?")+'</mark>';
    last=m.index+m[0].length; count++;
  }
  return {html:html+esc(text.slice(last)), count:count};
}
var SAMPLE="Il sig. Mario Rossi, C.F. RSSMRA80A01H501U, titolare della P.IVA 12345678903, bonifica su IT60X0542811101000000123456 e scrive a mario.rossi@example.com.";
