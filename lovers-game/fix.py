import pathlib

try:
    import brotli

    root = pathlib.Path(__file__).resolve().parent
    files = list(root.rglob("*.br"))
    pages = set()

    for f in files:
        f.with_suffix("").write_bytes(brotli.decompress(f.read_bytes()))
        f.unlink()
        pages.add(f.parent.parent / "index.html")
        print("Acildi:", f.name)

    for page in pages:
        if page.exists():
            text = page.read_text(encoding="utf-8")
            page.write_text(text.replace(".br", ""), encoding="utf-8")
            print("Duzeldildi:", page)

    print("Cemi:", len(files), "fayl")
except Exception as e:
    print("XETA:", e)

input("Baglamaq ucun Enter bas...")
