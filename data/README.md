# Geography

Natural Earth, Admin 0 countries, 1:50 million, public domain.

Source: https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson
Download information: https://www.naturalearthdata.com/downloads/50m-cultural-vectors/

The downloaded snapshot is pinned as natural-earth-50m.geojson.gz. `python scripts/build-map.py` deterministically regenerates dist/world-map.json; its source SHA-256 is embedded in the output. Country codes are explicitly mapped to all 65 existing game IDs. Other territories are visible but not playable. Antarctica is omitted. Natural Earth's boundary representation is retained, without manual edits to disputed areas. The display is a geographic basemap, not a statement about territorial claims.

Projection: equirectangular, same scale in longitude and latitude, with an antimeridian cut. All islands and polygon holes are retained; coordinates are quantized to 0.01 SVG units. Map assets are served locally without third-party requests at runtime.
