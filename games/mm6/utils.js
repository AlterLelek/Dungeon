export function spriteHash(text){
  let h=2166136261;
  for(const ch of String(text||'')){ h^=ch.charCodeAt(0); h=Math.imul(h,16777619)>>>0; }
  return h>>>0;
}
export function spriteVariant(it,total){
  return (spriteHash((it.uid||'')+'|'+(it.id||'')+'|'+(it.name||''))%Math.max(1,total))+1;
}