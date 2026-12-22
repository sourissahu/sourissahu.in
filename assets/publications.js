// Loads publications.json (auto-updated weekly from Google Scholar) and renders the Publications section.
(function () {
  var list = document.getElementById('pub-list');
  if (!list) return;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };
  fetch('publications.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (d) {
    var link = document.getElementById('pub-profile');
    if (link && d.profile) link.href = d.profile;
    var stats = [[d.publications.length, 'Publications'], [d.total_citations, 'Citations'], [d.h_index, 'h-index'], [d.i10_index, 'i10-index']];
    document.getElementById('pub-stats').innerHTML = stats.map(function (s) { return '<div><div class="pub-stat-num">' + s[0] + '</div><div class="pub-stat-label">' + s[1] + '</div></div>'; }).join('');
    list.innerHTML = d.publications.map(function (p) {
      return '<div class="pub-card"><div><div class="pub-title"><a href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.title) + '</a></div><div class="pub-authors">' + esc(p.authors) + '</div><div class="pub-venue">' + esc(p.venue) + '</div></div><div class="pub-side"><div class="pub-year">' + esc(p.year) + '</div><div class="pub-cites">Cited by ' + (p.citations || 0) + '</div></div></div>';
    }).join('');
    var note = document.getElementById('pub-note');
    if (note && d.updated) note.textContent = 'Synced from Google Scholar · last updated ' + d.updated;
  }).catch(function () {
    list.innerHTML = '<p>Publications are unavailable right now. Please see my Google Scholar profile.</p>';
  });
})();
