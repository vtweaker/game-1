"""Build offline SVG paths from Natural Earth 1:50m GeoJSON (public domain).
Usage: python scripts/build-map.py [path-to-geojson]
The pinned gzip source is retained for deterministic rebuilds.
"""
import gzip, json, sys, pathlib, hashlib
root=pathlib.Path(__file__).resolve().parents[1]
if len(sys.argv)>1:
    raw=pathlib.Path(sys.argv[1]).read_bytes()
    (root/'data/natural-earth-50m.geojson.gz').write_bytes(gzip.compress(raw,mtime=0))
else: raw=gzip.decompress((root/'data/natural-earth-50m.geojson.gz').read_bytes())
geo=json.loads(raw)
codes='CAN USA MEX GTM CUB HTI PAN COL VEN ECU PER BRA BOL CHL ARG PRY URY ISL NOR SWE FIN GBR FRA ESP DEU POL ITA GRC ROU UKR MAR DZA EGY SEN MLI NGA CMR ETH KEN COD TZA AGO ZAF MDG RUS TUR SAU IRN KAZ PAK IND BGD CHN MNG JPN KOR THA VNM MYS IDN PHL AUS NZL PNG FJI'.split()
assert len(codes)==65
mapping={code:i for i,code in enumerate(codes)}
def xy(lon,lat): return [round(20+(lon+180)*8/3,2),round(20+(85-lat)*8/3,2)]
def path(poly):
    rings=[]
    for ring in poly:
        assert all(abs(a[0]-b[0])<=180 for a,b in zip(ring,ring[1:])), 'Unsplit antimeridian'
        pts=[]
        for lon,lat,*_ in ring:
            point=xy(lon,lat)
            if not pts or point!=pts[-1]: pts.append(point)
        if len(pts)>3: rings.append('M'+'L'.join(f'{x:g},{y:g}' for x,y in pts)+'Z')
    return ''.join(rings)
features=[];found=[]
for f in geo['features']:
    p=f['properties'];code=p['ADM0_A3']
    if code=='ATA':continue
    polys=f['geometry']['coordinates']
    if f['geometry']['type']=='Polygon':polys=[polys]
    gid=mapping.get(code)
    if gid is not None:found.append(gid)
    features.append({'iso':code,'id':gid,'name':p['NAME_RU'] or p['NAME'],'path':''.join(path(poly) for poly in polys),'anchor':xy(p['LABEL_X'],p['LABEL_Y'])})
assert sorted(found)==list(range(65)), (len(found),set(range(65))-set(found))
result={'source':'Natural Earth 1:50m Admin 0 countries','sourceUrl':'https://www.naturalearthdata.com/downloads/50m-cultural-vectors/','license':'Public domain','sourceSha256':hashlib.sha256(raw).hexdigest(),'features':features}
(root/'dist/world-map.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')))
print(f'{len(features)} territories; {len(found)} matched playable countries; {(root/"dist/world-map.json").stat().st_size} bytes')
