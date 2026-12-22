import json, datetime
from scholarly import scholarly

SCHOLAR_ID = "yMZN7pMAAAAJ"
URL = "https://scholar.google.com/citations?user=" + SCHOLAR_ID

a = scholarly.fill(scholarly.search_author_id(SCHOLAR_ID), sections=["basics", "indices", "publications"])
filled = [scholarly.fill(p) for p in a["publications"]]
pubs = sorted([{
  "title": p["bib"].get("title", ""),
  "authors": p["bib"].get("author", "").replace(" and ", ", "),
  "venue": p["bib"].get("journal") or p["bib"].get("conference") or p["bib"].get("citation", ""),
  "year": p["bib"].get("pub_year", ""),
  "citations": p.get("num_citations", 0),
  "url": p.get("pub_url") or URL,
} for p in filled], key=lambda x: str(x["year"]), reverse=True)

out = {
  "profile": URL,
  "total_citations": a.get("citedby", 0),
  "h_index": a.get("hindex", 0),
  "i10_index": a.get("i10index", 0),
  "updated": datetime.date.today().isoformat(),
  "publications": pubs,
}
open("publications.json", "w", encoding="utf-8").write(json.dumps(out, indent=2, ensure_ascii=False))
