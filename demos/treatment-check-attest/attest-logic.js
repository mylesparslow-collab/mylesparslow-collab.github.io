(()=>{var s=class extends Error{};var j=200*1024,d="I reviewed each authority listed in this report against its source and recorded my decision for each.",x=["The local corpus covers about 5% of published case law.","A citation that is not found in it is not evidence that the case is fake.","Treatment results come only from Treatment Check runs that a person confirmed.","Quoted passages are listed from the brief and are not checked against the opinions.","The citation list comes from automatic extraction and may miss citations; Id., supra and other short forms are not listed separately.","Where the corpus has a citation, the brief's case name is compared with how courts in the corpus cite it; a name that cannot be compared is marked as such.","Where a citation is marked corrected or removed, the filed brief will differ from the text this report covers (see SHA-256).","This tool is not a citator; Westlaw or Lexis remains the check of record."].join(" ");var D=new Set("v vs the of a an and in re ex rel inc co corp corporation llc ltd company et al state people united states us city county dept department".split(" "));function m(e,i,o){let a=(o.by??"").trim();if(!a)throw new s("a reviewer name is required");let r=e.rows.find(c=>c.key===i);if(!r)throw new s(`no citation ${i} in attestation`);return r.decision={result:o.result,by:a,note:o.note??"",at:new Date().toISOString()},delete e.signoff,r}function p(e,i){let o=(i.by??"").trim();if(!o)throw new s("a reviewer name is required");if(e.rows.length===0)throw new s("no citations were listed; nothing to attest");let a=e.rows.filter(r=>!r.decision).length;if(a)throw new s(`${a} citation(s) still have no person decision; cannot sign`);return e.signoff={by:o,statement:i.statement?.trim()||d,at:new Date().toISOString()},e}var u=e=>{let{text:i,...o}=e;return o};var n=e=>String(e??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");function f(e){let i=t=>e.rows.filter(l=>l.decision?.result===t).length,o=e.rows.filter(t=>t.corpus.state==="attention"||t.treatment.state==="attention").length,a=`${e.rows.length} citations: ${i("verified")} verified, ${i("corrected")} corrected, ${i("removed")} removed; ${o} need attention from automatic checks.`,r=t=>`<span class="${n(t.state)}">${n(t.state==="pass"?"Pass":t.state==="attention"?"Attention":"Not checked")}</span> ${n(t.text)}`,c=e.signoff?`<section class="signed"><strong>Signed by ${n(e.signoff.by)} on ${n(e.signoff.at)}</strong><p>${n(e.signoff.statement)}</p></section>`:'<section class="unsigned">NOT SIGNED \u2014 draft</section>',g=e.rows.map(t=>`<tr>
<td class="mono">${n(t.cite)}<br><small>${n(t.kind)}, ${t.occurrences} in text</small></td>
<td>${n(t.caseName??"")}</td>
<td>${n(t.pins.join(", "))}</td>
<td>${r(t.corpus)}</td>
<td>${r(t.treatment)}</td>
<td>${t.quotes.length?`<small>Quoted in the brief \u2014 not checked against the opinion by this tool</small><ul>${t.quotes.map(l=>`<li>${n(l)}</li>`).join("")}</ul>`:""}</td>
<td>${t.decision?`<strong>${n(t.decision.result)}</strong><br>${n(t.decision.by)}<br><small>${n(t.decision.at)}</small>${t.decision.note?`<br>${n(t.decision.note)}`:""}`:"<em>no decision</em>"}</td>
</tr>`).join(`
`);return`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${n(e.title)} \u2014 attestation report</title>
<style>
@font-face{font-family:'Instrument Sans';src:local('Instrument Sans'),url('/fonts/InstrumentSans-Variable.ttf') format('truetype');font-weight:400 700;font-display:swap}
@font-face{font-family:'Geist Mono';src:local('Geist Mono'),url('/fonts/GeistMono-Variable.ttf') format('truetype');font-weight:100 900;font-display:swap}
:root{--bg:#fff;--subtle:#f7f7f6;--line:#e7e5e2;--line-strong:#d6d3cf;--ink:#16140f;--ink-2:#4a4640;--accent:#7a1f2b;--ok:#256b43;--ok-soft:#eaf4ee;--warn:#8a5a00;--warn-soft:#fbf3e3;--bad:#a3261e;--bad-soft:#fbecea;color-scheme:light}
*{box-sizing:border-box}
body{font:400 14px/1.5 'Instrument Sans',system-ui,-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;color:var(--ink);background:var(--bg);margin:0 auto;max-width:1200px;padding:48px 24px 64px;-webkit-font-smoothing:antialiased}
.brand{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:600;margin:0 0 24px}.brand::before{content:'';width:8px;height:8px;background:var(--accent)}
h1{font-size:28px;line-height:1.15;font-weight:600;letter-spacing:-.01em;margin:0 0 8px}
.meta{color:var(--ink-2);font-size:13px;overflow-wrap:anywhere}.mono{font-family:'Geist Mono',ui-monospace,Menlo,Consolas,monospace;font-size:13px;font-variant-numeric:tabular-nums}
.summary{font-size:20px;line-height:1.3;font-weight:600;letter-spacing:-.01em;margin:24px 0 0}
.unsigned{margin:24px 0;padding:16px 20px;border:1px solid var(--bad);border-left:4px solid var(--bad);border-radius:8px;background:var(--bad-soft);color:var(--bad);font-size:20px;font-weight:600;letter-spacing:-.01em}
.signed{margin:24px 0;padding:16px 20px;border:1px solid var(--line);border-left:4px solid var(--ok);border-radius:8px;background:var(--ok-soft)}.signed p{margin:4px 0 0;color:var(--ink-2)}
.tablewrap{overflow-x:auto}
table{width:100%;border-collapse:collapse;margin:24px 0;font-variant-numeric:tabular-nums}
th{text-align:left;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:var(--ink-2);padding:0 12px 10px;border-bottom:1px solid var(--line-strong)}
td{text-align:left;vertical-align:top;padding:12px;border-bottom:1px solid var(--line);overflow-wrap:break-word}
small{font-size:12px;color:var(--ink-2)}
td:first-child{white-space:nowrap;overflow-wrap:normal}td:last-child{min-width:170px}
.pass,.attention,.not-checked{display:inline-block;height:22px;line-height:22px;padding:0 9px;border-radius:11px;font-size:12px;font-weight:500;margin:0 4px 4px 0}
.pass{background:var(--ok-soft);color:var(--ok)}.attention{background:var(--warn-soft);color:var(--warn)}.not-checked{background:var(--subtle);color:var(--ink-2)}
ul{margin:4px 0;padding-left:0;list-style:none}li{border-left:2px solid var(--line-strong);padding-left:12px;margin:6px 0;color:var(--ink-2)}
.limits{border-top:1px solid var(--line);padding-top:16px;font-size:13px;color:var(--ink-2);max-width:760px}
@media screen and (max-width:900px){table{min-width:880px}body{padding:32px 16px 48px}}
@page{margin:18mm}
@media print{body{margin:0;max-width:none;padding:0;font-size:12px}tr{break-inside:avoid}.limits{break-inside:avoid}td{padding:8px 6px}th{padding:0 6px 8px}td:first-child{white-space:normal}td:last-child{min-width:0}.summary{font-size:16px}.unsigned{font-size:16px}h1{font-size:22px}*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
</style></head><body>
<div class="brand">Treatment Check</div>
<h1>${n(e.title)}</h1>
<div class="meta">Created ${n(e.createdAt)} \xB7 ${e.textLength} characters<br>SHA-256 of the reviewed text: <span class="mono">${n(e.textSha256)}</span></div>
<p class="summary">${n(a)}</p>
${c}
<div class="tablewrap"><table>
<thead><tr><th>Citation</th><th>Case</th><th>Pins</th><th>Corpus check</th><th>Treatment check</th><th>Quotes</th><th>Decision</th></tr></thead>
<tbody>
${g}
</tbody></table></div>
<p class="limits"><strong>Limits.</strong> ${n(x)}</p>
</body></html>`}window.TCAttest={decide:m,signoff:p,renderReport:f,publicView:u,DEFAULT_STATEMENT:d};})();
