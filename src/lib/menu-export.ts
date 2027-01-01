import type { CatalogItem } from "@/lib/types";
import { productPrice } from "@/lib/shop-products";
import { formatAmount } from "@/lib/format";

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c] || c));
export function printMenu(name: string, dishes: CatalogItem[], currency: string, title: string) {
  const win = window.open("", "_blank");
  if (!win) return false;
  const categories = [...new Set(dishes.map(d => d.category || title))];
  const body = categories.map(category => `<section><h2>${escapeHtml(category)}</h2>${dishes.filter(d => (d.category || title) === category).map(d => `<article><strong>${escapeHtml(d.name)}</strong><span>${escapeHtml(formatAmount(productPrice(d,currency),currency))}</span><p>${escapeHtml(d.description || "")}</p></article>`).join("")}</section>`).join("");
  win.document.open();
  win.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(name)}</title><style>body{font-family:Georgia,serif;max-width:760px;margin:32px auto;color:#171717}h1{font-size:32px}h2{border-bottom:1px solid #888;padding-bottom:8px;margin-top:28px}article{break-inside:avoid;margin:14px 0}span{float:right}p{margin:4px 0;color:#444} @page{margin:18mm} @media print{body{margin:0;max-width:none}}</style></head><body><h1>${escapeHtml(name)}</h1><p>${escapeHtml(title)}</p>${body}</body></html>`);
  win.document.close();
  win.focus();
  win.print();
  return true;
}

function pdfText(s: string) {
  return s.replace(/[\u00a0\u202f]/g," ").replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,"-").replace(/€/g,"\x80").replace(/[^\x00-\xff]/g,"?").replace(/[\\()]/g,"\\$&");
}
function wrap(s: string, limit: number) {
  const words = s.split(/\s+/); const lines: string[] = []; let line = "";
  for (const word of words) { if (line && (line+" "+word).length > limit) { lines.push(line); line=word; } else line += (line?" ":"")+word; }
  if (line) lines.push(line);
  return lines;
}
export function downloadMenu(name: string, dishes: CatalogItem[], currency: string, title: string, filename: string) {
  const pages: string[] = []; let commands = ""; let y = 790;
  function line(s: string, size = 11, bold = false) {
    if (y < 55) { pages.push(commands); commands=""; y=790; }
    commands += `BT /${bold?"F2":"F1"} ${size} Tf 1 0 0 1 45 ${y} Tm (${pdfText(s)}) Tj ET\n`;
    y -= size + 6;
  }
  for (const l of wrap(name, 42)) line(l,22,true);
  line(title,12); y-=12;
  for (const cat of [...new Set(dishes.map(d=>d.category||title))]) {
    if(y<115){pages.push(commands);commands="";y=790;}
    line(cat,15,true);
    for (const d of dishes.filter(i=>(i.category||title)===cat)) {
      for(const l of wrap(d.name+" - "+formatAmount(productPrice(d,currency),currency),75)) line(l,11,true);
      for(const l of wrap(d.description||"",95)) line(l,10);
      y-=7;
    }
    y-=9;
  }
  pages.push(commands);
  const objects: string[] = ["<< /Type /Catalog /Pages 2 0 R >>", "", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"];
  objects[1]=`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>`${5+i*2} 0 R`).join(" ")}] >>`;
  pages.forEach((stream,i)=>{
    objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6+i*2} 0 R >>`);
    objects.push(`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);
  });
  let pdf="%PDF-1.4\n"; const offsets=[0];
  objects.forEach((o,i)=>{offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${o}\nendobj\n`;});
  const start=pdf.length;
  pdf+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
  for(const offset of offsets.slice(1)) pdf+=String(offset).padStart(10,"0")+" 00000 n \n";
  pdf+=`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`;
  const bytes=Uint8Array.from(pdf,c=>c.charCodeAt(0));
  const url=URL.createObjectURL(new Blob([bytes],{type:"application/pdf"}));
  const a=document.createElement("a");a.href=url;a.download=filename+".pdf";a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}
