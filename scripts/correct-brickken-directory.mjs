import fs from 'node:fs';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const { parse } = createRequire(import.meta.url)('next/dist/compiled/node-html-parser');

const description = 'Brickken provides tokenization infrastructure for real-world assets and agentic capital markets, enabling financial institutions, asset managers and enterprises to issue and manage tokenized financial instruments and real-world assets. Brickken reports $660M+ in tokenized assets supported and 150+ institutional clients, including regulated entities and asset managers, across 40+ countries.';
const spanish = 'Brickken proporciona infraestructura de tokenización para activos del mundo real y mercados de capitales agénticos, que permite a instituciones financieras, gestores de activos y empresas emitir y gestionar instrumentos financieros tokenizados y activos del mundo real. Brickken informa de más de 660 millones de USD en activos tokenizados y más de 150 clientes institucionales, incluidas entidades reguladas y gestores de activos, en más de 40 países.';
const tags = ['RWA infrastructure', 'Token issuance', 'API', 'Lifecycle management'];
const source = 'https://www.brickken.com/post/q2-2026-brickken-tokenization-infrastructure-recap';
const paths = ['vendors/tokenization-platforms/index.html','vendor-ecosystem.html','content/es-full/vendors__tokenization-platforms.html','content/es-full/web3vendorecosystem.html'];

for (const file of paths) {
  const html = fs.readFileSync(file,'utf8');
  const root = parse(html);
  const card = root.querySelector('#brickken');
  assert.ok(card, file);
  const es = file.startsWith('content/es-full/');
  const category = file.includes('tokenization-platforms');
  const desc = es ? spanish : description;
  const labels = es ? ['Infraestructura RWA','Emisión de tokens','API','Gestión del ciclo de vida'] : tags;
  const role = es ? 'Plataforma de tokenización' : 'Tokenization platform';
  card.setAttribute('data-search', `brickken ${role} ${labels.join(' ')} ${desc}`);
  card.querySelector('[itemprop="description"]').set_content(desc);
  card.querySelector(category ? '.bc-tags' : '.vendor-tags').set_content(labels.map(t=>`<span>${t}</span>`).join(''));
  if (category) {
    const prefix = card.querySelector('.bc-company-index').text.split('/')[0].trim();
    card.querySelector('.bc-company-index').set_content(`${prefix} / ${role}`);
    card.querySelector('.bc-best').set_content(es ? '<span>Puede encajar con</span>Instituciones financieras, gestores de activos y empresas que evalúan infraestructura de emisión y gestión de activos tokenizados.' : '<span>Best for</span>Financial institutions, asset managers and enterprises evaluating issuance and lifecycle infrastructure for tokenized assets.');
    const type = card.querySelectorAll('dl > div').find(n => /Platform type|Tipo de plataforma/.test(n.querySelector('dt')?.text || ''));
    assert.ok(type, file); type.querySelector('dd').set_content(role);
    card.querySelector('.bc-details p').set_content(es ? `Brickken ofrece infraestructura de emisión, gestión y distribución. Las cifras son declaraciones de la empresa correspondientes al segundo trimestre de 2026, no una medición independiente del valor actual. Contacto público: sales@brickken.com. <a href="${source}" rel="nofollow noopener noreferrer">Fuente de las cifras</a>.` : `Brickken offers issuer workflows, white-label infrastructure and API integrations. The figures are company-reported Q2 2026 metrics, not an independent measure of current assets under management or outstanding value. Public contact: sales@brickken.com. <a href="${source}" rel="nofollow noopener noreferrer">Source for reported figures</a>.`);
  }
  // Replace only the targeted card and structured records, leaving unrelated listings intact.
  let updated = html.replace(/<article\b[^>]*\bid="brickken"[^>]*>[\s\S]*?<\/article>/, card.outerHTML);
  updated = updated.replace(/(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g, (all,start,raw,end)=>{
    const schema=JSON.parse(raw); let changed=false;
    for(const node of schema['@graph'] || [schema]) for(const entry of node.itemListElement || []) if(entry.item?.name === 'Brickken') {
      entry.item.description=desc; entry.item.additionalType=role; entry.item.knowsAbout=labels; changed=true;
    }
    return changed ? start+JSON.stringify(schema)+end : all;
  });
  updated=updated.replace(/(<script id="vendor-search-index-data" type="application\/json">)([\s\S]*?)(<\/script>)/g,(all,start,raw,end)=>{
    const rows=JSON.parse(raw.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&'));
    for(const row of rows.filter(r=>r.name==='Brickken')) { row.description=desc; row.keywords=`Brickken ${role} ${labels.join(' ')} ${desc} ${row.category}`; }
    const encoded=JSON.stringify(rows).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    return start+encoded+end;
  });
  const check = parse(updated).querySelector('#brickken');
  assert.doesNotMatch(check.outerHTML,/no.code|sin c[oó]digo/i);
  if(process.argv.includes('--check')) assert.equal(updated,html,`${file} needs correction`);
  else fs.writeFileSync(file,updated);
}
console.log('Brickken cards, source-attributed figures, search index and organization schema corrected.');
