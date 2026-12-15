(function () {
  "use strict";
  var D = window.OUTBOUND, deals = D.deals;
  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var money = function (v) { return v == null ? null : (v >= 1000 ? "$" + (v / 1000).toFixed(v % 1000 === 0 ? 0 : 2).replace(/0$/, "") + "B" : "$" + v + "M"); };
  var num = function (v) { return v == null ? '<span class="nd-val">not disclosed</span>' : v.toLocaleString("en-US"); };
  var host = function (u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return "source"; } };
  var median = function (a) { a = a.slice().sort(function (x, y) { return x - y; }); var n = a.length; return n ? (n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2) : null; };
  var MODS = ["Oral small molecule", "Injectable peptide", "Mixed portfolio", "Antibody / fusion protein", "siRNA", "Oral (type not stated)", "Oral peptide", "Other"];
  var MODCOL = { "Oral small molecule": "var(--s1)", "Injectable peptide": "var(--s2)", "Mixed portfolio": "var(--s3)", "Antibody / fusion protein": "var(--s4)", "siRNA": "var(--s5)", "Oral (type not stated)": "var(--s7)", "Oral peptide": "var(--s6)", "Other": "#8a9a9b" };
  var STAGES = ["Preclinical", "Phase 1 / Phase 1-ready", "Phase 2", "Phase 3", "Approved (China)"];
  var core = deals.filter(function (d) { return d.in_core_scope !== false; });

  /* ---------- lede ---------- */
  var withUp = deals.filter(function (d) { return d.upfront_usd_m != null; });
  var sumUp = withUp.reduce(function (s, d) { return s + d.upfront_usd_m; }, 0);
  var first = deals[0].date_label.slice(0, 4);
  $("#lede").innerHTML = "<b>" + deals.length + " deals</b> since " + first + " have sent obesity and metabolic drugs discovered in China to partners abroad. The " + withUp.length + " that disclosed an upfront add up to <b>" + money(sumUp) + "</b> paid at signing.";
  var firstPass = D.first_pass || D.generated, rv = D.reverify || null;
  $("#stamp").textContent = "Data as of " + D.generated + ". " + deals.filter(function (d) { return d.verified; }).length + " of " + deals.length + " deals read from a company release, filing or named news report; the rest are flagged.";
  var rc = D.recheck || {};
  $("#method-how").textContent = "An AI research agent searched company press releases, SEC and exchange filings and trade press on " + firstPass + ", opened each source page, and recorded the figures it read there. A second agent, which had not seen the first one's work, then re-checked every deal against an independent source: " + rc.match + " matched in full, " + rc.minor + " had small differences that are now corrected or footnoted (dates a few days apart, currency conversion, a rounded milestone figure), " + rc.mismatch + " had a material error, " + rc.unverifiable + " could not be confirmed and stays flagged, and " + rc.added + " missing deal was added. " + (rv ? rv.summary + " " : "") + "No human has verified any deal yet; treat the table as a well-sourced draft.";

  /* ---------- crossing diagram ---------- */
  function drawCross() {
    var el = $("#cross"), W = 640, rowH = 26, padT = 8;
    var left = [], right = [], li = {}, ri = {};
    deals.forEach(function (d) {
      if (!(d.licensor_short in li)) { li[d.licensor_short] = left.length; left.push({ n: d.licensor_short, c: 0 }); }
      left[li[d.licensor_short]].c++;
    });
    var rc = {}; deals.forEach(function (d) { rc[d.licensee_short] = (rc[d.licensee_short] || 0) + 1; });
    deals.slice().sort(function (a, b) { return (li[a.licensor_short] - li[b.licensor_short]); }).forEach(function (d) {
      if (!(d.licensee_short in ri)) { ri[d.licensee_short] = right.length; right.push({ n: d.licensee_short, c: rc[d.licensee_short] }); }
    });
    var H = padT * 2 + Math.max(left.length, right.length) * rowH;
    var ly = function (i) { return padT + (i + .5) * (H - 2 * padT) / left.length; };
    var ry = function (i) { return padT + (i + .5) * (H - 2 * padT) / right.length; };
    var x1 = 168, x2 = W - 168;
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" id="cross-svg">';
    deals.forEach(function (d, k) {
      var y1 = ly(li[d.licensor_short]), y2 = ry(ri[d.licensee_short]), mx = (x1 + x2) / 2;
      var w = d.upfront_usd_m == null ? 1.4 : Math.max(1.6, Math.sqrt(d.upfront_usd_m) * 0.62);
      s += '<path class="lk' + (d.upfront_usd_m == null ? " dash" : "") + '" tabindex="0" data-k="' + k + '" stroke-width="' + w.toFixed(1) + '" d="M' + x1 + "," + y1.toFixed(1) + " C" + mx + "," + y1.toFixed(1) + " " + mx + "," + y2.toFixed(1) + " " + x2 + "," + y2.toFixed(1) + '"><title>' + esc(d.licensor_short + " to " + d.licensee_short) + "</title></path>";
    });
    left.forEach(function (n, i) { s += '<g class="nd l" data-n="' + esc(n.n) + '"><rect x="' + (x1 - 5) + '" y="' + (ly(i) - 8) + '" width="4" height="16" rx="2"/><text x="' + (x1 - 12) + '" y="' + (ly(i) + 4) + '" text-anchor="end">' + esc(n.n) + (n.c > 1 ? ' <tspan class="ct">×' + n.c + "</tspan>" : "") + "</text></g>"; });
    right.forEach(function (n, i) { s += '<g class="nd r" data-n="' + esc(n.n) + '"><rect x="' + (x2 + 1) + '" y="' + (ry(i) - 8) + '" width="4" height="16" rx="2"/><text x="' + (x2 + 12) + '" y="' + (ry(i) + 4) + '">' + esc(n.n) + (n.c > 1 ? ' <tspan class="ct">×' + n.c + "</tspan>" : "") + "</text></g>"; });
    el.innerHTML = s + "</svg>";
    var svg = $("#cross-svg"), tip = $("#cross-tip"), fig = el.parentNode;
    function on(p, ev) {
      var d = deals[+p.dataset.k];
      svg.classList.add("dim"); p.classList.add("on");
      svg.querySelectorAll(".nd").forEach(function (g) { g.classList.toggle("on", g.dataset.n === d.licensor_short || g.dataset.n === d.licensee_short); });
      tip.innerHTML = "<b>" + esc(d.licensor_short) + " to " + esc(d.licensee_short) + "</b>" + esc(d.asset) + "<br><span>" + esc(d.date_label) + " · " + esc(d.stage_bucket) + "<br>Upfront " + (money(d.upfront_usd_m) || "not disclosed") + (d.total_usd_m ? ", up to " + money(d.total_usd_m) + " total" : "") + "</span>";
      tip.hidden = false;
      var fr = fig.getBoundingClientRect(), pr = p.getBoundingClientRect();
      var x = ev && ev.clientX ? ev.clientX - fr.left + 14 : pr.left - fr.left + pr.width / 2 - 120;
      var y = ev && ev.clientY ? ev.clientY - fr.top + 14 : pr.top - fr.top + pr.height / 2 + 10;
      tip.style.left = Math.max(6, Math.min(x, fr.width - 310)) + "px"; tip.style.top = y + "px";
    }
    function off() { svg.classList.remove("dim"); svg.querySelectorAll(".on").forEach(function (n) { n.classList.remove("on"); }); tip.hidden = true; }
    svg.querySelectorAll(".lk").forEach(function (p) {
      p.addEventListener("mousemove", function (e) { off(); on(p, e); });
      p.addEventListener("mouseleave", off);
      p.addEventListener("focus", function () { on(p); });
      p.addEventListener("blur", off);
      p.addEventListener("click", function () { jump(deals[+p.dataset.k].id); });
      p.addEventListener("keydown", function (e) { if (e.key === "Enter") jump(deals[+p.dataset.k].id); });
    });
  }
  function jump(id) {
    ["#f-scope", "#f-mod", "#f-stage", "#f-year"].forEach(function (s) { $(s).value = ""; }); renderTable();
    var tr = document.getElementById("row-" + id); if (!tr) return;
    tr.scrollIntoView({ block: "center" }); tr.classList.add("hl"); setTimeout(function () { tr.classList.remove("hl"); }, 2600);
  }

  /* ---------- table ---------- */
  var sortKey = "sort_date", sortDir = -1;
  function fill(sel, vals) { vals.forEach(function (v) { var o = document.createElement("option"); o.value = o.textContent = v; $(sel).appendChild(o); }); }
  var uniq = function (k) { var s = {}; deals.forEach(function (d) { s[d[k]] = 1; }); return Object.keys(s); };
  fill("#f-scope", uniq("scope")); fill("#f-mod", MODS.filter(function (m) { return uniq("modality_group").indexOf(m) >= 0; }));
  fill("#f-stage", STAGES.filter(function (m) { return uniq("stage_bucket").indexOf(m) >= 0; }));
  fill("#f-year", uniq("sort_date").map(function (s) { return s.slice(0, 4); }).filter(function (v, i, a) { return a.indexOf(v) === i; }).sort());
  function renderTable() {
    var fs = $("#f-scope").value, fm = $("#f-mod").value, ft = $("#f-stage").value, fy = $("#f-year").value;
    var rows = deals.filter(function (d) { return (!fs || d.scope === fs) && (!fm || d.modality_group === fm) && (!ft || d.stage_bucket === ft) && (!fy || d.sort_date.slice(0, 4) === fy); });
    rows.sort(function (a, b) {
      var x = a[sortKey], y = b[sortKey];
      if (x == null && y == null) return 0; if (x == null) return 1; if (y == null) return -1;
      if (sortKey === "stage_bucket") { x = STAGES.indexOf(x); y = STAGES.indexOf(y); }
      return (x < y ? -1 : x > y ? 1 : 0) * sortDir;
    });
    $("#deal-table tbody").innerHTML = rows.map(function (d) {
      var extra = (d.extra_sources || []).map(function (u, i) { return ' <a href="' + esc(u) + '" rel="noopener">[' + (i + 2) + "]</a>"; }).join("");
      var flags = (d.verified ? "" : '<span class="badge">not verified at source</span>') + (d.in_core_scope === false ? '<span class="badge side">outside core scope</span>' : "") + (d.origin_confirmed === false ? '<span class="badge">China origin to be confirmed</span>' : "");
      var eur = d.original_currency === "EUR";
      var upHint = eur && d.upfront_eur_m != null ? '<span class="mech">€' + d.upfront_eur_m + "M; dollars converted by trade press</span>" : "";
      var totHint = (d.total_is_calculated && d.total_usd_m ? '<span class="mech">sum of parts</span>' : "") + (eur && d.total_eur_m != null ? '<span class="mech">€' + d.total_eur_m + "M stated; dollars converted by trade press</span>" : "") + (d.total_usd_m == null && d.milestones_usd_m != null ? '<span class="mech">milestones up to $' + d.milestones_usd_m.toLocaleString("en-US") + "M</span>" : "");
      return '<tr id="row-' + d.id + '"><td>' + esc(d.date_label) + "</td><td>" + esc(d.licensor_short) + '<span class="cn" lang="zh">' + esc(d.licensor_cn || "") + "</span></td><td>" + esc(d.licensee_short) + "<br>" + flags + "</td><td>" + esc(d.asset) + '<span class="mech">' + esc(d.target_mechanism) + " · " + esc(d.modality_group) + "</span></td><td>" + esc(d.stage_bucket) + (d.stage_at_deal.toLowerCase() === d.stage_bucket.toLowerCase() ? "" : '<span class="mech">' + esc(d.stage_at_deal) + "</span>") + '</td><td class="terr">' + esc(d.territory) + '</td><td class="num">' + num(d.upfront_usd_m) + upHint + '</td><td class="num">' + num(d.total_usd_m) + totHint + '</td><td class="src"><a href="' + esc(d.source_url) + '" rel="noopener">' + esc(host(d.source_url)) + "</a>" + extra + "</td></tr>";
    }).join("") || '<tr><td colspan="9">No deals match these filters. Clear a filter to see more.</td></tr>';
    $("#f-count").textContent = "Showing " + rows.length + " of " + deals.length;
    document.querySelectorAll("#deal-table thead button").forEach(function (b) { if (b.dataset.sort === sortKey) b.setAttribute("aria-sort", sortDir > 0 ? "ascending" : "descending"); else b.removeAttribute("aria-sort"); });
  }
  ["#f-scope", "#f-mod", "#f-stage", "#f-year"].forEach(function (s) { $(s).addEventListener("change", renderTable); });
  $("#f-reset").addEventListener("click", function () { ["#f-scope", "#f-mod", "#f-stage", "#f-year"].forEach(function (s) { $(s).value = ""; }); renderTable(); });
  document.querySelectorAll("#deal-table thead button").forEach(function (b) { b.addEventListener("click", function () { if (sortKey === b.dataset.sort) sortDir = -sortDir; else { sortKey = b.dataset.sort; sortDir = (sortKey === "licensor_short" || sortKey === "licensee_short") ? 1 : -1; } renderTable(); }); });
  $("#deal-note").textContent = "Gan & Lee and Menarini: Chinese financial media report a Shanghai exchange filing on 10 August 2026 (the filing itself was not opened) and the joint release is dated 3 September; the earlier date is used. The deal is in euros (62M upfront, up to 726M in total, obesity indication only); dollar figures are the reporting outlet's conversion. SiranBio and GSK: SiranBio's own release states an upfront fee without an amount and milestones of up to $1.005B, so no upfront or total is shown; a $55M upfront was reported by trade press, not confirmed by the companies. Minwei and Sidera: $35M covers upfront and near-term milestones together, so no upfront is shown. Rona and Roche: China origin is to be confirmed. Rona's release is datelined Santa Barbara, California, its website lists a Shanghai address, and neither says where the candidate was discovered. CSPC and AstraZeneca, Rona and Roche: the total is the sum of the stated parts.";

  /* ---------- findings ---------- */
  function findings() {
    var out = [];
    var byStage = {}; withUp.forEach(function (d) { (byStage[d.stage_bucket] = byStage[d.stage_bucket] || []).push(d.upfront_usd_m); });
    var early = (byStage["Preclinical"] || []).concat(byStage["Phase 1 / Phase 1-ready"] || []);
    var late = (byStage["Phase 2"] || []).concat(byStage["Phase 3"] || []);
    if (early.length && late.length) out.push("<b>Early assets are not cheaper.</b> Median disclosed upfront is $" + median(early) + "M for preclinical and Phase 1 deals (" + early.length + ") against $" + median(late) + "M for Phase 2 and Phase 3 deals (" + late.length + "). The sample is small, and regional deals for late-stage assets pull the second figure down.");
    var global = core.filter(function (d) { return d.scope === "Global or global ex-China"; }), reg = core.filter(function (d) { return d.scope === "Regional"; });
    var gU = global.filter(function (d) { return d.upfront_usd_m != null; }).map(function (d) { return d.upfront_usd_m; }), rU = reg.filter(function (d) { return d.upfront_usd_m != null; }).map(function (d) { return d.upfront_usd_m; });
    out.push("<b>Two different markets.</b> " + global.length + " deals hand over global or ex-China rights (median upfront $" + median(gU) + "M). " + reg.length + " are single-region deals" + (rU.length ? " with a median upfront of $" + median(rU) + "M" : "") + ".");
    var oral = core.filter(function (d) { return /^Oral/.test(d.modality_group); });
    var inj = core.filter(function (d) { return d.modality_group === "Injectable peptide"; });
    out.push("<b>Oral versus injectable.</b> " + oral.length + " of " + core.length + " core deals lead with an oral drug and " + inj.length + " with an injectable peptide. Among global-rights deals with a disclosed upfront, the oral ones have a median of $" + median(oral.filter(function (d) { return d.scope !== "Regional" && d.upfront_usd_m != null; }).map(function (d) { return d.upfront_usd_m; })) + "M.");
    var cnt = function (k) { var m = {}; deals.forEach(function (d) { m[d[k]] = (m[d[k]] || 0) + 1; }); return Object.keys(m).filter(function (n) { return m[n] > 1; }).sort(function (a, b) { return m[b] - m[a]; }).map(function (n) { return n + " (" + m[n] + ")"; }); };
    out.push("<b>Repeat sellers:</b> " + cnt("licensor_short").join(", ") + ". <b>Repeat buyers:</b> " + cnt("licensee_short").join(", ") + ".");
    var yr = {}; withUp.forEach(function (d) { var y = d.sort_date.slice(0, 4); yr[y] = (yr[y] || 0) + d.upfront_usd_m; });
    out.push("<b>Upfront cash by year:</b> " + Object.keys(yr).sort().map(function (y) { return y + " " + money(yr[y]); }).join(", ") + ". One deal, CSPC and AstraZeneca, is " + Math.round(1200 / sumUp * 100) + "% of the whole.");
    var novel = core.filter(function (d) { return !/GLP-1/i.test(d.target_mechanism); });
    out.push("<b>Beyond GLP-1:</b> " + novel.length + " core deals are for a mechanism with no GLP-1 component (" + novel.map(function (d) { return d.licensor_short + " and " + d.licensee_short; }).join("; ") + ").");
    $("#findings").innerHTML = out.map(function (t) { return "<li>" + t + "</li>"; }).join("");
  }

  /* ---------- charts ---------- */
  function tipFor(fig) { var t = document.createElement("div"); t.className = "tip"; t.hidden = true; fig.appendChild(t); return t; }
  function bindBars(root, tip, fig) {
    root.querySelectorAll(".bar").forEach(function (b) {
      var show = function (e) { tip.innerHTML = b.dataset.tip; tip.hidden = false; var fr = fig.getBoundingClientRect(), br = b.getBoundingClientRect(); var x = (e && e.clientX ? e.clientX : br.right) - fr.left + 12, y = (e && e.clientY ? e.clientY : br.top) - fr.top + 12; tip.style.left = Math.max(6, Math.min(x, fr.width - 300)) + "px"; tip.style.top = y + "px"; };
      b.addEventListener("mousemove", show); b.addEventListener("focus", function () { show(); });
      b.addEventListener("mouseleave", function () { tip.hidden = true; }); b.addEventListener("blur", function () { tip.hidden = true; });
    });
  }
  function chartUpfront() {
    var rows = withUp.slice().sort(function (a, b) { return b.upfront_usd_m - a.upfront_usd_m; });
    var W = 620, lab = 210, rh = 24, top = 18, max = 1200, pw = W - lab - 56, H = top + rows.length * rh + 6;
    var x = function (v) { return lab + v / max * pw; };
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Horizontal bar chart of disclosed upfront payment per deal, in millions of US dollars.">';
    [0, 300, 600, 900, 1200].forEach(function (t) { s += '<line class="grid" x1="' + x(t) + '" x2="' + x(t) + '" y1="' + top + '" y2="' + (H - 4) + '"/><text class="ax" x="' + x(t) + '" y="11" text-anchor="middle">' + (t ? "$" + t + "M" : "0") + "</text>"; });
    rows.forEach(function (d, i) {
      var y = top + i * rh + 3, w = Math.max(2, x(d.upfront_usd_m) - lab);
      s += '<text x="' + (lab - 8) + '" y="' + (y + 13) + '" text-anchor="end">' + esc(d.licensor_short + " → " + d.licensee_short) + "</text>";
      s += '<path class="bar" tabindex="0" fill="' + MODCOL[d.modality_group] + '" d="M' + lab + "," + y + "h" + Math.max(0, w - 4) + "a4,4 0 0 1 4,4v10a4,4 0 0 1 -4,4h-" + Math.max(0, w - 4) + 'z" data-tip="<b>' + esc(d.licensor_short + " to " + d.licensee_short) + "</b>" + esc(d.asset) + "<br><span>" + esc(d.modality_group) + " · " + esc(d.stage_bucket) + "<br>Upfront $" + d.upfront_usd_m + "M · " + esc(d.date_label) + '</span>"/>';
      s += '<text x="' + (lab + w + 6) + '" y="' + (y + 13) + '">' + d.upfront_usd_m.toLocaleString("en-US") + "</text>";
    });
    $("#chart-upfront").innerHTML = s + "</svg>";
    var used = MODS.filter(function (m) { return rows.some(function (d) { return d.modality_group === m; }); });
    $("#legend-mod").innerHTML = used.map(function (m) { return '<span><i style="background:' + MODCOL[m] + '"></i>' + esc(m) + "</span>"; }).join("");
    var fig = $("#chart-upfront").parentNode; bindBars($("#chart-upfront"), tipFor(fig), fig);
    return rows;
  }
  function chartStage() {
    var c = STAGES.map(function (s) { return { s: s, n: core.filter(function (d) { return d.stage_bucket === s; }).length, names: core.filter(function (d) { return d.stage_bucket === s; }).map(function (d) { return d.licensor_short + " and " + d.licensee_short; }) }; });
    var W = 420, lab = 150, rh = 34, top = 6, max = Math.max.apply(null, c.map(function (x) { return x.n; })), pw = W - lab - 40, H = top + c.length * rh;
    var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Bar chart of the number of core deals by stage at signing.">';
    c.forEach(function (r, i) {
      var y = top + i * rh + 5, w = r.n / max * pw;
      s += '<text x="' + (lab - 8) + '" y="' + (y + 15) + '" text-anchor="end">' + esc(r.s) + "</text>";
      if (r.n) s += '<path class="bar" tabindex="0" fill="var(--petrol)" d="M' + lab + "," + y + "h" + Math.max(0, w - 4) + "a4,4 0 0 1 4,4v14a4,4 0 0 1 -4,4h-" + Math.max(0, w - 4) + 'z" data-tip="<b>' + esc(r.s) + ": " + r.n + " deals</b><span>" + esc(r.names.join("; ")) + '</span>"/>';
      s += '<text x="' + (lab + w + 7) + '" y="' + (y + 15) + '">' + r.n + "</text>";
    });
    $("#chart-stage").innerHTML = s + "</svg>";
    var fig = $("#chart-stage").parentNode; bindBars($("#chart-stage"), tipFor(fig), fig);
    return c;
  }

  /* ---------- trials ---------- */
  function renderTrials() {
    var by = {}; D.trials.forEach(function (t) { (by[t.deal_id] = by[t.deal_id] || []).push(t); });
    var html = deals.filter(function (d) { return by[d.id]; }).sort(function (a, b) { return by[b.id].length - by[a.id].length; }).map(function (d, i) {
      var ts = by[d.id];
      return '<details class="tg"' + (i === 0 ? " open" : "") + "><summary><b>" + esc(d.licensee_short) + "</b><span>" + esc(d.asset) + "</span><span>" + ts.length + " registered " + (ts.length === 1 ? "study" : "studies") + '</span></summary><div class="table-scroll" style="border:0;border-radius:0 0 10px 10px"><table><thead><tr><th>Registry ID</th><th>Asset</th><th>Sponsor</th><th>Phase</th><th>Indication</th><th>Status</th></tr></thead><tbody>' + ts.map(function (t) {
        return '<tr><td><a href="' + esc(t.source_url) + '" rel="noopener">' + esc(t.nct_id) + "</a></td><td>" + esc(t.asset) + "</td><td>" + esc(t.sponsor) + "</td><td>" + esc(t.phase) + "</td><td>" + esc(t.indication) + '</td><td><span class="st" data-nct="' + esc(t.nct_id) + '" data-was="' + esc(t.status) + '">' + esc(t.status) + "</span></td></tr>";
      }).join("") + "</tbody></table></div></details>";
    }).join("");
    $("#trial-groups").innerHTML = html;
    $("#no-record").innerHTML = "<p>Licensed assets with no registry record found:</p><ul>" + D.no_record.map(function (n) { return "<li><b>" + esc(n.asset) + ".</b> " + esc(n.note) + "</li>"; }).join("") + "</ul>";
  }
  var LABEL = { RECRUITING: "Recruiting", ACTIVE_NOT_RECRUITING: "Active, not recruiting", COMPLETED: "Completed", NOT_YET_RECRUITING: "Not yet recruiting", TERMINATED: "Terminated", WITHDRAWN: "Withdrawn", SUSPENDED: "Suspended", ENROLLING_BY_INVITATION: "Enrolling by invitation", UNKNOWN: "Unknown status" };
  $("#refresh").addEventListener("click", function () {
    var btn = this, msg = $("#refresh-msg"), ids = D.trials.map(function (t) { return t.nct_id; }).filter(function (v, i, a) { return /^NCT\d+$/.test(v) && a.indexOf(v) === i; });
    btn.disabled = true; msg.textContent = "Asking ClinicalTrials.gov about " + ids.length + " studies…";
    var chunks = []; for (var i = 0; i < ids.length; i += 25) chunks.push(ids.slice(i, i + 25));
    Promise.all(chunks.map(function (c) { return fetch("https://clinicaltrials.gov/api/v2/studies?pageSize=50&fields=NCTId,OverallStatus,LastUpdatePostDate&filter.ids=" + c.join(",")).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); })).then(function (res) {
      var now = {}; res.forEach(function (r) { (r.studies || []).forEach(function (s) { var p = s.protocolSection || {}; now[p.identificationModule.nctId] = { st: p.statusModule.overallStatus, up: (p.statusModule.lastUpdatePostDateStruct || {}).date }; }); });
      var changed = 0, got = 0;
      document.querySelectorAll(".st[data-nct]").forEach(function (el) {
        var n = now[el.dataset.nct]; if (!n) return; got++;
        var lab = LABEL[n.st] || n.st, was = el.dataset.was;
        if (lab.toLowerCase() !== was.toLowerCase()) { changed++; el.classList.add("changed"); el.textContent = lab + " (was " + was + ")"; el.closest("details").open = true; }
        else el.textContent = lab;
        el.title = "Registry record last updated " + (n.up || "date not given");
      });
      msg.textContent = "Checked " + got + " studies just now. " + (changed ? changed + " changed status since " + D.generated + " and are highlighted." : "No status has changed since " + D.generated + ".");
    }).catch(function () { msg.textContent = "ClinicalTrials.gov did not answer. Try again in a minute, or open a registry ID to check it by hand."; }).then(function () { btn.disabled = false; });
  });

  /* ---------- catalysts + macro ---------- */
  function renderCats() {
    $("#catalysts").innerHTML = D.catalysts.map(function (c) {
      var past = /past|setback/.test(c.type);
      return '<li class="' + (past ? "past" : "") + '"><span class="when">' + esc(c.date) + '</span><span class="kind">' + esc(c.type) + '</span><p class="what"><b>' + esc(c.asset) + ".</b> " + esc(c.event) + ' <a href="' + esc(c.source_url) + '" rel="noopener">' + esc(host(c.source_url)) + "</a>" + (c.note ? '<br><span class="cav">Caveat: ' + esc(c.note) + "</span>" : "") + "</p></li>";
    }).join("");
    $("#macro tbody").innerHTML = D.macro.map(function (m) { return "<tr><td>" + esc(m.metric) + "</td><td>" + esc(m.value) + '</td><td><a href="' + esc(m.source_url) + '" rel="noopener">' + esc(m.source_name) + "</a></td></tr>"; }).join("");
  }

  /* ---------- China registry ---------- */
  function renderChina() {
    var R = D.china_registry || []; if (!R.length) return;
    var cos = [], phs = [];
    R.forEach(function (r) { if (cos.indexOf(r.licensor) < 0) cos.push(r.licensor); if (phs.indexOf(r.phase) < 0) phs.push(r.phase); });
    fill("#c-co", cos.sort()); fill("#c-ph", phs.sort());
    var sema = R.filter(function (r) { return r.comparator === "semaglutide"; });
    var p3 = R.filter(function (r) { return /Phase 3|Phase 2\/3/.test(r.phase); });
    $("#h2h").innerHTML = "<b>" + R.length + " registrations</b> across " + cos.length + " licensors, " + p3.length + " of them Phase 3. <b>" + sema.length + " name semaglutide as the comparator</b> (" + sema.map(function (r) { return esc(r.asset.split(" ")[0]) + " " + esc(r.phase.replace("Phase ", "Ph")); }).join(", ") + "); none found against tirzepatide. Several more list an unnamed active control.";
    function draw() {
      var co = $("#c-co").value, ph = $("#c-ph").value, hh = $("#c-h2h").checked;
      var rows = R.filter(function (r) { return (!co || r.licensor === co) && (!ph || r.phase === ph) && (!hh || r.comparator); }).sort(function (x, y) { return (y.first_posted || "") < (x.first_posted || "") ? -1 : 1; });
      $("#china-table tbody").innerHTML = rows.map(function (r) {
        return '<tr><td><a href="' + esc(r.source_url) + '" rel="noopener">' + esc(r.ctr_id) + "</a></td><td>" + esc(r.asset) + '<span class="cn">' + esc(r.licensor) + '</span></td><td class="study">' + esc(r.title_en) + '<span class="cn" lang="zh">' + esc(r.title_cn) + "</span></td><td>" + esc(r.phase) + "</td><td>" + esc(r.status_en) + '<span class="cn" lang="zh">' + esc(r.status_cn) + "</span></td><td>" + esc(r.first_posted || "") + '</td><td class="num">' + (r.target_enrollment == null ? "" : r.target_enrollment.toLocaleString("en-US")) + "</td><td>" + esc(r.comparator || "") + "</td></tr>";
      }).join("") || '<tr><td colspan="8">No registrations match these filters.</td></tr>';
      $("#c-count").textContent = "Showing " + rows.length + " of " + R.length;
    }
    ["#c-co", "#c-ph", "#c-h2h"].forEach(function (s) { $(s).addEventListener("change", draw); }); draw();
    $("#china-nf").innerHTML = "No China registration found for: " + (D.china_not_found || []).map(function (n) { return esc(n.asset); }).join("; ") + ". Each ID links to the mirror page it was read from; to confirm on the official registry, search the ID at chinadrugtrials.org.cn.";
  }

  /* ---------- automated daily check (written by a GitHub Action) ---------- */
  fetch("trial_status.json", { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : null; }).then(function (s) {
    if (!s || !s.checked) return;
    var box = document.createElement("div"); box.className = "auto";
    var ch = (s.changes || []).slice().reverse();
    box.innerHTML = "<b>Automated check.</b> A scheduled job asks ClinicalTrials.gov for the status of all " + s.studies_checked + " studies once a day. Last run: " + esc(s.checked) + ". " + (ch.length ? ch.length + " status change" + (ch.length > 1 ? "s" : "") + " on record:" : "No status change recorded since tracking began on " + esc(firstPass) + ".") + (ch.length ? "<ul>" + ch.map(function (c) { return "<li>" + esc(c.detected) + ": <a href=\"https://clinicaltrials.gov/study/" + esc(c.nct_id) + "\" rel=\"noopener\">" + esc(c.nct_id) + "</a> (" + esc(c.asset) + ", " + esc(c.sponsor) + ") went from " + esc(c.from) + " to " + esc(c.to) + ".</li>"; }).join("") + "</ul>" : "");
    var anchor = $("#trial-groups"); anchor.parentNode.insertBefore(box, anchor);
  }).catch(function () {});

  drawCross(); renderTable(); findings(); renderChina();
  var u = chartUpfront(), st = chartStage();
  $("#chart-table").innerHTML = "<table><thead><tr><th>Deal</th><th>Modality</th><th class='num'>Upfront, $M</th></tr></thead><tbody>" + u.map(function (d) { return "<tr><td>" + esc(d.licensor_short + " to " + d.licensee_short) + "</td><td>" + esc(d.modality_group) + "</td><td class='num'>" + d.upfront_usd_m + "</td></tr>"; }).join("") + "</tbody></table><table><thead><tr><th>Stage at signing</th><th class='num'>Core deals</th></tr></thead><tbody>" + st.map(function (r) { return "<tr><td>" + esc(r.s) + "</td><td class='num'>" + r.n + "</td></tr>"; }).join("") + "</tbody></table>";
  renderTrials(); renderCats();
})();
