# Regerar a lista de projetos

`src/app/projetos/acoes/projetos.ts` e GERADO a partir do .docx que a
coordenacao envia. Nao edite aquele arquivo a mao.

```bash
# 1. extrair o texto do .docx (e um zip)
mkdir -p /tmp/docx && cd /tmp/docx && unzip -o -q "Projetos_....docx"

# 2. document.xml -> doc.txt  (um paragrafo por linha, numerado)
node -e 'const fs=require("fs");let x=fs.readFileSync("word/document.xml","utf8").replace(/<w:p[ >]/g,"\n<w:p ");const p=x.split("\n").filter(l=>l.includes("<w:p"));const o=[];for(const q of p){let t=[...q.matchAll(/<w:t[^>]*>([\s\S]*?)<\/w:t>/g)].map(m=>m[1]).join("").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,"\"").replace(/&apos;/g,"\u0027");if(t.trim())o.push(t)}console.log("PARAGRAFOS: "+o.length+"\n");o.forEach((t,i)=>console.log((i+1)+"| "+t))' > doc.txt

# 3. doc.txt -> JSON estruturado (imprime relatorio de sanidade)
node scripts/projetos/parse.js doc.txt projetos.json

# 4. JSON -> modulo TypeScript
node scripts/projetos/gerar.js projetos.json src/app/projetos/acoes/projetos.ts
```

O passo 3 imprime contagem por secao, protocolos duplicados e registros sem
protocolo — confira antes de seguir.

## O que NAO e gerado

`src/app/projetos/acoes/historico.ts` e escrito a mao: sao os registros
anteriores a 2022 e os sem protocolo proprio, que o .docx nao cobre. O
documento NAO e superconjunto do site.

## Bolsistas de Ensino Medio

Publicados nominalmente, com a agencia de fomento de cada um, mediante
autorizacao da coordenacao. Os mesmos nomes constam das portarias do
Boletim Oficial da UFMS que cada registro ja linka.

Se em algum momento for preciso despublicar, mexa em `gerar.js` (o campo
`bolsistasEM`) e regere — nunca edite o arquivo gerado a mao.
