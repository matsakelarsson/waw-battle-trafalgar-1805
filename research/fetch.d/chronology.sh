#!/bin/sh
# --- The day and the hour (notes/chronology.md, notes/time-of-day.md,
# notes/weather.md): Jackson, Logs of the Great Sea Fights vol. 2 (Navy
# Records Society 1900: the Trafalgar logs, signal logs and journals);
# Nicolas, Dispatches and Letters of Nelson vol. 7 (1846: Collingwood's
# dispatch, the Victory's log, Pasco's and others' accounts); Beatty's
# Authentic Narrative (1807); William James, Naval History vol. 3 (1902
# reprint); Corbett, The Campaign of Trafalgar (1910); Desbrière, La campagne
# maritime de 1805: Trafalgar (1907: the French and Spanish reports, Lucas,
# Villeneuve, Gravina, Escaño); Fraser, The Enemy at Trafalgar (1906: the same
# in English); Ferrer de Couto, Historia del combate naval de Trafalgar (1851);
# Newbolt, The Year of Trafalgar (1905); Wikipedia in English, Spanish, French.
# File names shared with fetch.d/forces.sh and fetch.d/topography.sh where
# they fetch the same text.
# The 1913 Admiralty Committee report (Cd. 7120) was not found on the
# Internet Archive or another open site; the notes do without it.
# Skips files already present unless REFETCH=1; stops on the first failure.
set -e
cd "$(dirname "$0")/.."
mkdir -p downloads
UA="battle-map-research/1.0"
src() { # src <file> <url>
  if [ -s "downloads/$1" ] && [ -z "$REFETCH" ]; then return 0; fi
  curl -fsSL --retry 5 --retry-delay 30 -A "$UA" -o "downloads/$1" "$2" || { echo "fetch failed: $2" >&2; exit 1; }
  [ -s "downloads/$1" ] || { echo "fetch gave nothing: $2" >&2; exit 1; }
  echo "downloads/$1"
  FETCHED=1
}
ia() { # ia <file> <identifier> [<file in the item>]: an Internet Archive item's OCR text
  src "$1" "https://archive.org/download/$2/${3:-$2_djvu.txt}"
}
chron_wp() { # chron_wp <lang> <file stem> <title, URL-encoded>: plain text and wikitext
  FETCHED=
  src "wp$1-$2.json" "https://$1.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$3"
  src "wp$1-$2.wikitext" "https://$1.wikipedia.org/w/index.php?title=$3&action=raw"
  [ -z "$FETCHED" ] || sleep 10 # Wikipedia limits the request rate
}

# Jackson (ed.), Logs of the Great Sea Fights 1794-1805, vol. 2 (NRS 18,
# 1900): Trafalgar, the logs of the British ships, the signal logs, journals.
ia ia-logsofgreatseafi02jack.txt logsofgreatseafi02jack
# Jackson (ed.), Logs of the Great Sea Fights, vol. 1 (NRS 16, 1899): its
# Introduction (pp. viii-x) on ships' clocks and the log day.
ia jackson-1899-1.txt logsofgreatseafi01jackuoft
# Nicolas, Dispatches and Letters of Nelson, vol. 7 (1846).
ia nicolas-1846-7.txt in.ernet.dli.2015.181263 2015.181263.Dispatches-And-Letters-Of-Lord-Viscount-Nelson--Vol-7_djvu.txt
# Beatty, Authentic Narrative of the Death of Lord Nelson (1807).
ia beatty-1807.txt b22036611_0001
# William James, The Naval History of Great Britain, new ed. (Macmillan 1902)
# vol. 3: Trafalgar is pp. 381-473 of this volume (vol. 4 of the 1837
# edition, which Nicolas cites; the 1902 vol. 4 begins after it).
ia james-1902-3.txt navalhistoryofg03jame
# Corbett, The Campaign of Trafalgar (1910).
ia corbett-1910.txt cu31924027923410
# Desbrière, La campagne maritime de 1805: Trafalgar (Paris 1907).
ia desbriere-1907.txt la-campagne-maritime-de-1805 La_campagne_maritime_de_1805_djvu.txt
# Fraser, The Enemy at Trafalgar (1906).
ia ia-enemyattrafalgar00frasuoft.txt enemyattrafalgar00frasuoft
# Ferrer de Couto, Historia del combate naval de Trafalgar (Madrid 1851).
ia ferrer-1851.txt historiadelcomba00ferr
# Newbolt, The Year of Trafalgar (1905).
ia newbolt-1905.txt yearoftrafalgarb0038newb_1805 yearoftrafalgarb0038newb_1805_djvu.txt

chron_wp en battle "Battle_of_Trafalgar"
chron_wp es battle "Batalla_de_Trafalgar"
chron_wp fr battle "Bataille_de_Trafalgar"
