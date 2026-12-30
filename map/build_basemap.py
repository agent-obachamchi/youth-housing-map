"""Overture Maps(OSM 기반)에서 보라매~이수 주변 도로·물·공원·건물을 뽑아
data/basemap.json, data/buildings.json 을 만든다.

필요: pip install pyarrow shapely
좌표는 ORIGIN 기준 1e-5도 정수의 차분값([dx,dy,dx,dy,...])으로 저장한다.
"""
import json, os
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import pyarrow.compute as pc
import pyarrow.dataset as ds
import pyarrow.fs as fs
import shapely
from shapely.ops import linemerge, unary_union

RELEASE = "2026-12-16.0"
OUTER = (126.86, 37.43, 127.04, 37.56)      # 큰길·물·공원
INNER = (126.905, 37.468, 126.995, 37.518)  # 골목·건물
ORIGIN = (126.86, 37.43)
OUT = Path(__file__).parent / "data"

MAJOR = {"motorway", "trunk", "primary", "secondary", "tertiary"}
MINOR = {"residential", "unclassified", "living_street", "service", "pedestrian"}
GREEN = {"park", "protected", "recreation", "golf", "cemetery", "horticulture"}


def load(theme, kind, box, cols):
    f = ((pc.field("bbox", "xmin") < box[2]) & (pc.field("bbox", "xmax") > box[0])
         & (pc.field("bbox", "ymin") < box[3]) & (pc.field("bbox", "ymax") > box[1]))
    s3 = fs.S3FileSystem(anonymous=True, region="us-west-2",
                         proxy_options=os.environ.get("HTTPS_PROXY"))
    d = ds.dataset(f"overturemaps-us-west-2/release/{RELEASE}/theme={theme}/type={kind}/",
                   filesystem=s3, format="parquet")
    return d.to_table(filter=f, columns=cols + ["geometry"]).to_pylist()


def name(r):
    return (r["names"] or {}).get("primary") or ""


def enc(coords):
    out, px, py = [], 0, 0
    for x, y in coords:
        x, y = round((x - ORIGIN[0]) * 1e5), round((y - ORIGIN[1]) * 1e5)
        if out and x == px and y == py:
            continue
        out += [x - px, y - py]
        px, py = x, y
    return out


def parts(g, kind):
    return [p for p in getattr(g, "geoms", [g]) if p.geom_type == kind and not p.is_empty]


def write(path, recs):
    path.write_text("[\n" + ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":"))
                                      for r in recs) + "\n]\n", encoding="utf-8")
    print(path.name, len(recs), f"{path.stat().st_size / 1e6:.2f}MB")


def main():
    outer, inner = shapely.box(*OUTER), shapely.box(*INNER)
    with ThreadPoolExecutor() as ex:
        jobs = [ex.submit(load, *a) for a in [
            ("transportation", "segment", OUTER, ["names", "subtype", "class"]),
            ("base", "water", OUTER, ["names", "class"]),
            ("base", "land_use", OUTER, ["names", "subtype", "class"]),
            ("base", "land", OUTER, ["names", "subtype", "class"]),
            ("buildings", "building", INNER, ["names"])]]
        seg, water, land, nature, bld = [j.result() for j in jobs]

    recs = []
    # 면: [종류, 이름, 고리들]
    for kind, rows, tol in [("green", [r for r in nature if r["subtype"] == "forest"], 3e-5),
                            ("green", [r for r in land if r["subtype"] in GREEN], 3e-5),
                            ("school", [r for r in land if r["subtype"] == "education"], 2e-5),
                            ("water", water, 3e-5)]:
        for r in rows:
            g = shapely.from_wkb(r["geometry"])
            if g.geom_type.endswith("Polygon"):
                g = shapely.make_valid(g).intersection(outer).simplify(tol)
                for p in parts(g, "Polygon"):
                    if p.area > 3e-8:
                        recs.append([kind, name(r), [enc(q.coords) for q in (p.exterior, *p.interiors)]])
    # 선: [종류, 이름, [선]]  같은 이름·등급의 도로는 이어 붙인다
    lines = defaultdict(list)
    for r in water:
        g = shapely.from_wkb(r["geometry"])
        if g.geom_type == "LineString":
            lines["stream", name(r)].append(g.intersection(outer))
    for r in seg:
        g, c = shapely.from_wkb(r["geometry"]), r["class"]
        if r["subtype"] == "rail" and c == "subway":
            lines["subway", name(r)].append(g.intersection(outer))
        elif r["subtype"] == "road" and c in MAJOR:
            lines[c, name(r)].append(g.intersection(outer))
        elif r["subtype"] == "road" and c in MINOR and g.intersects(inner):
            lines["service" if c == "service" else "minor", name(r)].append(g)
    for (kind, n), gs in lines.items():
        u = unary_union([p for g in gs for p in parts(g, "LineString")])
        for p in parts(linemerge(u) if u.geom_type == "MultiLineString" else u, "LineString"):
            recs.append([kind, n, [enc(p.simplify(1.2e-5).coords)]])
    write(OUT / "basemap.json", recs)

    b = []
    for r in bld:
        for p in parts(shapely.from_wkb(r["geometry"]).simplify(1e-5), "Polygon"):
            if p.area > 3e-9:
                b.append(enc(p.exterior.coords))
    write(OUT / "buildings.json", b)


if __name__ == "__main__":
    main()
