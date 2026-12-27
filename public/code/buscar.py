"""python buscar.py notas.txt 'oferta y demanda' [3] — Python 3.10+"""
import re
import sys
import unicodedata
from pathlib import Path

def terms(text):
    raw = unicodedata.normalize("NFKD", text.casefold())
    clean = "".join(ch for ch in raw if not unicodedata.combining(ch))
    return set(re.findall(r"[a-z0-9]{3,}", clean)) - {"los","las","con","del","una","que","the","and","for"}

def search(text, query, k=3):
    wanted = terms(query)
    sections = re.split(r"\n\s*\n", text.strip())
    ranked = [(len(terms(s) & wanted), i, s) for i, s in enumerate(sections, 1)]
    return [row for row in sorted(ranked, key=lambda row: -row[0]) if row[0]][:k]

if __name__ == "__main__":
    if len(sys.argv) not in (3, 4):
        sys.exit(__doc__)
    k = int(sys.argv[3]) if len(sys.argv) == 4 else 3
    if k < 1:
        sys.exit("k >= 1")
    results = search(Path(sys.argv[1]).read_text(encoding="utf-8"), sys.argv[2], k)
    for score, number, section in results:
        print(f"[#{number} · {score}] {section}\n")
    if not results:
        print("Sin coincidencias / No matches.")
