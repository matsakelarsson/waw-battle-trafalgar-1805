#!/bin/sh
# --- Topography and positions (notes/topography.md, notes/positions.md):
# where the fleets were off Cape Trafalgar on 21 October 1805, and the coast
# from Cádiz to Tarifa.
# Full texts from the Internet Archive (public domain): the ships' logs (Logs of
# the Great Sea Fights, vol. 2), Corbett, James vol. 4 (1902), Nicolas vol. 7,
# Desbrière, Fraser's Enemy at Trafalgar, Ferrer de Couto, Marliani, and the
# 1913 Mediterranean Pilot (for the shoals off the cape); Wikipedia articles on
# the places; the coastline from OpenStreetMap (Overpass, queries/osm-*.overpassql);
# depths from the EMODnet bathymetry WCS (CC BY 4.0).
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
topo_src() { # topo_src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 3 --retry-delay 20 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
}
# An Internet Archive item's OCR text, as ia-<item>.txt (shared name: another
# note's fetch block may fetch the same file).
topo_ia() { # topo_ia <item> <file in the item>
  topo_src "ia-$1.txt" "https://archive.org/download/$1/$2"
}
# A Wikipedia article's wikitext (redirects followed), as topo-wp-<lang>-<file>.wikitext.
topo_wp() { # topo_wp <lang> <file> <title>
  f="downloads/topo-wp-$1-$2.wikitext"
  if [ -s "$f" ] && [ -z "$REFETCH" ]; then return 0; fi
  sleep 3   # Wikipedia answers 429 to quick runs of requests
  curl -fsSG --retry 4 --retry-delay 60 -A "$UA" "https://$1.wikipedia.org/w/api.php" \
    --data-urlencode action=query --data-urlencode prop=revisions --data-urlencode rvprop=content \
    --data-urlencode rvslots=main --data-urlencode redirects=1 --data-urlencode format=json \
    --data-urlencode formatversion=2 --data-urlencode "titles=$3" -o "$f.json" || { echo "fetch failed: $1 $3" >&2; exit 1; }
  python3 -I -c '
import json, sys
p = json.load(open(sys.argv[1]))["query"]["pages"][0]
if "revisions" not in p: print("no such article (skipped): " + p["title"], file=sys.stderr); sys.exit(3)
open(sys.argv[2], "w").write(p["revisions"][0]["slots"]["main"]["content"])' "$f.json" "$f" && echo "$f" || [ $? -eq 3 ] || exit 1
  rm -f "$f.json"
}
# An Overpass query from queries/ into downloads/ (same name, .json).
topo_osm() { # topo_osm <name>
  if [ -s "downloads/$1.json" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsS --retry 3 --retry-delay 30 -m 300 -A "$UA" --data-urlencode "data@queries/$1.overpassql" \
    ${OVERPASS:-https://overpass-api.de/api/interpreter} -o "downloads/$1.json" || { echo "fetch failed: overpass $1" >&2; exit 1; }
  head -c 200 "downloads/$1.json" | grep -q '"elements"' || { echo "overpass gave no data: $1" >&2; rm -f "downloads/$1.json"; exit 1; }
  echo "downloads/$1.json"
}

# Texts (Internet Archive OCR).
#  logsofgreatseafi02jack       T. Sturges Jackson (ed.), Logs of the Great Sea
#                               Fights 1794-1805, vol. 2 (Navy Records Society
#                               18, 1900): Trafalgar logs, British and allied
#  cu31924027923410             J. S. Corbett, The Campaign of Trafalgar (1910)
#  in.ernet.dli.2015.181263     N. H. Nicolas, Dispatches and Letters of Nelson,
#                               vol. 7 (1846): Collingwood's dispatch, logs
#  la-campagne-maritime-de-1805 É. Desbrière, La campagne maritime de 1805:
#                               Trafalgar (1907)
#  enemyattrafalgar00frasuoft   E. Fraser, The Enemy at Trafalgar (1906)
#  historiadelcomba00ferr       J. Ferrer de Couto, Historia del combate naval
#                               de Trafalgar (1851)
#  bub_gb_MyLcpfO4aggC          E. Marliani, Trafalgar 21 ottobre 1805 e Lissa (1867)
#  1913medpilotvol1ed5          Admiralty, Mediterranean Pilot vol. 1, 5th ed. (1913)
# Names shared with fetch.d/chronology.sh and forces.sh (same items, same files).
topo_src ia-logsofgreatseafi02jack.txt https://archive.org/download/logsofgreatseafi02jack/logsofgreatseafi02jack_djvu.txt
topo_src corbett-1910.txt https://archive.org/download/cu31924027923410/cu31924027923410_djvu.txt
topo_src nicolas-1846-7.txt https://archive.org/download/in.ernet.dli.2015.181263/2015.181263.Dispatches-And-Letters-Of-Lord-Viscount-Nelson--Vol-7_djvu.txt
topo_src desbriere-1907.txt https://archive.org/download/la-campagne-maritime-de-1805/La_campagne_maritime_de_1805_djvu.txt
topo_src ia-enemyattrafalgar00frasuoft.txt https://archive.org/download/enemyattrafalgar00frasuoft/enemyattrafalgar00frasuoft_djvu.txt
topo_src ferrer-1851.txt https://archive.org/download/historiadelcomba00ferr/historiadelcomba00ferr_djvu.txt
topo_ia bub_gb_MyLcpfO4aggC bub_gb_MyLcpfO4aggC_djvu.txt
topo_ia 1913medpilotvol1ed5 1913MedPilotVol1Ed5_djvu.txt
# James's Trafalgar is in vol. 3 of the 1902 edition (vol. 4 there begins in 1806).
#  navalhistoryofgr03jameuoft   W. James, Naval History of Great Britain, vol. 3 (new ed., 1902)
topo_src james-1902-3.txt https://archive.org/download/navalhistoryofgr03jameuoft/navalhistoryofgr03jameuoft_djvu.txt
# Depths: EMODnet Bathymetry DTM (mean depth, 1/16 arc-minute, CC BY 4.0) over
# 35.95-36.70 N, 6.75-5.55 W, as a float32 GeoTIFF (heights, negative below the
# sea); research/bathy.mjs turns it into downloads/bathy.{json,bin}.
topo_src emodnet-bathy.tif "https://ows.emodnet-bathymetry.eu/wcs?service=WCS&version=2.0.1&request=GetCoverage&coverageId=emodnet__mean&subset=Lat(35.95,36.7)&subset=Long(-6.75,-5.55)&format=image/tiff"
# Land heights: Copernicus GLO-30 DSM tiles into ../.terrain-cache/ (the cache
# tools/terrain.mjs reads), for the coastline as elevation > 0 and the heights
# of the capes and hills seen from the sea.
mkdir -p ../.terrain-cache
for t in N36_00_W007_00 N36_00_W006_00; do
  n="Copernicus_DSM_COG_10_${t}_DEM"
  if [ -s "../.terrain-cache/$n.tif" ] && [ -z "$REFETCH" ]; then continue; fi
  curl -fsSL --retry 3 -A "$UA" -o "../.terrain-cache/$n.tif" "https://copernicus-dem-30m.s3.amazonaws.com/$n/$n.tif" || { echo "fetch failed: $n" >&2; exit 1; }
  echo "../.terrain-cache/$n.tif"
done
# Wikidata coordinates (CC0) of the places, by their Spanish Wikipedia titles.
if [ ! -s downloads/topo-wikidata.json ] || [ -n "$REFETCH" ]; then
  curl -fsSG --retry 4 --retry-delay 60 -A "$UA" https://www.wikidata.org/w/api.php \
    --data-urlencode action=wbgetentities --data-urlencode sites=eswiki --data-urlencode format=json \
    --data-urlencode "props=claims|sitelinks" --data-urlencode sitefilter=eswiki \
    --data-urlencode "titles=Cabo de Trafalgar|Faro de Trafalgar|Torre de Meca|Torre del Tajo|Barbate|Conil de la Frontera|Vejer de la Frontera|Chiclana de la Frontera|Cádiz|San Fernando (Cádiz)|Tarifa|Zahara de los Atunes|Castillo de Sancti Petri|Castillo de San Sebastián (Cádiz)|Faro de Cádiz|Torre de Castilnovo|Cabo Roche|Los Caños de Meca|Torre de Trafalgar|Faro de Camarinal|Torre de Guzmán|Torre Nueva (Conil)|Faro de Roche|Rota|Puerto Real|El Puerto de Santa María" \
    -o downloads/topo-wikidata.json || { echo "fetch failed: wikidata" >&2; exit 1; }
  echo downloads/topo-wikidata.json
fi
# Wikipedia articles on the places (coordinates, history, population).
topo_wp es cabo-trafalgar "Cabo de Trafalgar"
topo_wp es faro-trafalgar "Faro de Trafalgar"
topo_wp es tombolo-trafalgar "Tómbolo de Trafalgar"
topo_wp es canos-meca "Los Caños de Meca"
topo_wp es torre-meca "Torre de Meca"
topo_wp es torre-tajo "Torre del Tajo"
topo_wp es barbate "Barbate"
topo_wp es conil "Conil de la Frontera"
topo_wp es vejer "Vejer de la Frontera"
topo_wp es chiclana "Chiclana de la Frontera"
topo_wp es cadiz "Cádiz"
topo_wp es san-fernando "San Fernando (Cádiz)"
topo_wp es tarifa "Tarifa"
topo_wp es zahara "Zahara de los Atunes"
topo_wp es sancti-petri "Castillo de Sancti Petri"
topo_wp es san-sebastian "Castillo de San Sebastián (Cádiz)"
topo_wp es faro-cadiz "Faro de Cádiz"
topo_wp es castilnovo "Torre de Castilnovo"
topo_wp es roche "Cabo Roche"
topo_wp es parque-brena "Parque natural de La Breña y Marismas del Barbate"
topo_wp es marismas-barbate "Marismas del río Barbate"
topo_wp es aceitera "Bajo de Aceitera"
topo_wp en cape-trafalgar "Cape Trafalgar"
# OpenStreetMap (ODbL): places, capes, towers, shoals; the coastline ways.
topo_osm osm-trafalgar-places
topo_osm osm-trafalgar-coastline
