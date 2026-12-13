#!/bin/sh
# --- Forces and people (notes/forces.md, notes/people.md): William James,
# Naval History of Great Britain vol. 4 (1902 reprint of the 1837 edition:
# Trafalgar, its order of battle and casualty tables); Clowes, The Royal Navy
# vol. 5 (1900); Corbett, The Campaign of Trafalgar (1910); Nicolas, Dispatches
# and Letters of Nelson vol. 7 (1846: Collingwood's dispatch, the Gazette
# return, the logs); Beatty's Authentic Narrative (1807); Desbrière, La
# campagne maritime de 1805: Trafalgar (1907); Ferrer de Couto, Historia del
# combate naval de Trafalgar (1851); Fernández Duro, Armada española vol. 8
# (1902); Wikipedia en/es/fr on the battle, the order of battle and each ship
# (wikitext through the API, up to 50 pages a request).
# File names shared with the other fetch.d scripts where both fetch the same text.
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
wp() { # wp <lang> <file stem> <title, URL-encoded>: plain text and wikitext
  FETCHED=
  src "wp$1-$2.json" "https://$1.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&format=json&formatversion=2&redirects=1&titles=$3"
  src "wp$1-$2.wikitext" "https://$1.wikipedia.org/w/index.php?title=$3&action=raw"
  [ -z "$FETCHED" ] || sleep 10 # Wikipedia limits the request rate
}
wpbatch() { # wpbatch <lang> <file> <titles joined by |, URL-encoded>: wikitext of up to 50 pages in one JSON
  FETCHED=
  src "$2" "https://$1.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&format=json&formatversion=2&redirects=1&titles=$3"
  [ -z "$FETCHED" ] || sleep 10
}

# William James, The Naval History of Great Britain, new ed. (Macmillan 1902)
# vol. 4: 1805-1807, Trafalgar with its line of battle, the British casualty
# table and the fate of each prize.
ia james-1902-4.txt navalhistoryofgr04jameuoft
# Clowes, The Royal Navy: a History, vol. 5 (1900): Trafalgar, the list of
# ships with captains, losses and the allied fates.
ia clowes-1900-5.txt royalnavyhistory05clowuoft
# Corbett, The Campaign of Trafalgar (1910).
ia corbett-1910.txt cu31924027923410
# Nicolas, Dispatches and Letters of Nelson, vol. 7 (1846): August-October
# 1805, Collingwood's dispatches, the casualty return, the ships' logs.
ia nicolas-1846-7.txt in.ernet.dli.2015.181263 2015.181263.Dispatches-And-Letters-Of-Lord-Viscount-Nelson--Vol-7_djvu.txt
# Beatty, Authentic Narrative of the Death of Lord Nelson (1807).
ia beatty-1807.txt b22036611_0001
# Desbrière, La campagne maritime de 1805: Trafalgar (Paris 1907).
ia desbriere-1907.txt la-campagne-maritime-de-1805 La_campagne_maritime_de_1805_djvu.txt
# Ferrer de Couto, Historia del combate naval de Trafalgar (Madrid 1851).
ia ferrer-1851.txt historiadelcomba00ferr
# James vol. 3 (same 1902 edition): 1800-1805, ending with Trafalgar, its
# line of battle and casualty table. (Vol. 4 above has Strachan's action of
# 4 November with Dumanoir's four, and the prizes' fates.)
ia james-1902-3.txt navalhistoryofg03jame
# Fraser, The Enemy at Trafalgar (1906): the French and Spanish accounts.
ia ia-enemyattrafalgar00frasuoft.txt enemyattrafalgar00frasuoft
# Jackson, Logs of the Great Sea Fights vol. 2 (Navy Records Society 1900):
# the British logs and the casualty return.
ia ia-logsofgreatseafi02jack.txt logsofgreatseafi02jack

# Wikipedia: the order of battle, and each British ship's article (its
# infobox gives the gun-deck length, its text the captain and losses).
wp en Trafalgar_order_of_battle "Battle_of_Trafalgar_order_of_battle"
wpbatch en wpen-ships-british.json "HMS_Victory|HMS_Temeraire_(1798)|HMS_Neptune_(1797)|HMS_Leviathan_(1790)|HMS_Conqueror_(1801)|HMS_Britannia_(1762)|HMS_Ajax_(1798)|HMS_Agamemnon_(1781)|HMS_Orion_(1787)|HMS_Minotaur_(1793)|HMS_Spartiate_(1798)|HMS_Africa_(1781)|HMS_Royal_Sovereign_(1786)|HMS_Belleisle_(1795)|HMS_Mars_(1794)|HMS_Tonnant_(1798)|HMS_Bellerophon_(1786)|HMS_Colossus_(1803)|HMS_Achille_(1798)|HMS_Dreadnought_(1801)|HMS_Polyphemus_(1782)|HMS_Revenge_(1805)|HMS_Swiftsure_(1804)|HMS_Defiance_(1783)|HMS_Thunderer_(1783)|HMS_Defence_(1763)|HMS_Prince_(1788)|HMS_Euryalus_(1803)|HMS_Naiad_(1797)|HMS_Phoebe_(1795)|HMS_Sirius_(1797)|HMS_Pickle_(1800)|HMS_Entreprenante_(1799)"
# Newnham Collingwood, A Selection from the Public and Private
# Correspondence of Vice-Admiral Lord Collingwood (1829): his letters on
# Trafalgar, his wound, the gale.
ia collingwood-1829.txt selectionfrompub00colluoft
# Wikipedia: the British people to follow.
wpbatch en wpen-people-british.json "Horatio_Nelson,_1st_Viscount_Nelson|Sir_Thomas_Hardy,_1st_Baronet|Cuthbert_Collingwood,_1st_Baron_Collingwood|Henry_Blackwood|Edward_Codrington|George_Duff_(Royal_Navy_officer)|John_Cooke_(Royal_Navy_officer)|William_Carnegie,_7th_Earl_of_Northesk|William_Beatty|John_Pasco|Eliab_Harvey|Edward_Rotheram|Charles_Tyler|William_Pryce_Cumby|Israel_Pellew|Henry_Digby|James_Nicoll_Morris|Thomas_Fremantle|Henry_William_Bayntun|Alexander_Scott_(priest)|John_Richards_Lapenoti%C3%A8re|Charles_Bullen"

# The French ships: fr Wikipedia's order of battle (allied table with
# losses and fates), and the en articles on each French ship (infobox
# lengths, complements).
src wpfr-ordre-de-bataille.wikitext "https://fr.wikipedia.org/w/index.php?title=Ordre_de_bataille_de_la_bataille_de_Trafalgar&action=raw"
wpbatch en wpen-french-ships.json "French%20ship%20Bucentaure%20%281803%29%7CFrench%20ship%20Formidable%20%281795%29%7CFrench%20ship%20Neptune%20%281803%29%7CFrench%20ship%20Indomptable%20%281790%29%7CFrench%20ship%20Alg%C3%A9siras%20%281804%29%7CFrench%20ship%20Pluton%20%281805%29%7CFrench%20ship%20Mont-Blanc%20%281791%29%7CFrench%20ship%20Intr%C3%A9pide%20%281800%29%7CHMS%20Swiftsure%20%281787%29%7CFrench%20ship%20Aigle%20%281800%29%7CFrench%20ship%20Scipion%20%281801%29%7CFrench%20ship%20Duguay-Trouin%20%281800%29%7CHMS%20Berwick%20%281775%29%7CFrench%20ship%20Argonaute%20%281798%29%7CFrench%20ship%20Achille%20%281804%29%7CFrench%20ship%20Redoutable%20%281791%29%7CFrench%20ship%20Fougueux%20%281785%29%7CFrench%20ship%20H%C3%A9ros%20%281801%29%7CFrench%20frigate%20Corn%C3%A9lie%20%281797%29%7CFrench%20frigate%20Hermione%20%281804%29%7CFrench%20frigate%20Hortense%20%281803%29%7CFrench%20frigate%20Rhin%20%281802%29%7CFrench%20frigate%20Th%C3%A9mis%20%281799%29%7CFrench%20brig%20Argus%20%281800%29%7CFrench%20brig%20Furet%20%281801%29"

# The Spanish ships and commanders: es Wikipedia (wikitext, one request
# each), and O'Donnell, "Análisis de las fuerzas aliadas (buques, mandos y
# dotaciones)", Cuadernos del IHCN 48 (2005), pp. 115-133. (Fernández Duro's
# Armada española vol. 8 and Marliani's Combate de Trafalgar (1850) were not
# found in any public scan; Ferrer de Couto above quotes Marliani.)
wpbatch es wpes-trafalgar-spanish-ships.json "Sant%C3%ADsima%20Trinidad%20%281769%29|Pr%C3%ADncipe%20de%20Asturias%20%281794%29|Santa%20Ana%20%281784%29|Rayo%20%281751%29|Neptuno%20%281795%29|Argonauta%20%281796%29|Bahama|Monta%C3%B1%C3%A9s%20%281794%29|San%20Agust%C3%ADn%20%281768%29|San%20Ildefonso%20%281785%29|San%20Juan%20Nepomuceno%20%281766%29|Monarca%20%281794%29|San%20Francisco%20de%20As%C3%ADs%20%281767%29|San%20Justo%20%281779%29|San%20Leandro%20%281787%29|Batalla%20de%20Trafalgar"
wpbatch es wpes-trafalgar-spanish-people.json "Federico%20Gravina|Antonio%20de%20Esca%C3%B1o|Baltasar%20Hidalgo%20de%20Cisneros|Ignacio%20Mar%C3%ADa%20de%20%C3%81lava|Cosme%20Dami%C3%A1n%20Churruca|Dionisio%20Alcal%C3%A1%20Galiano|Francisco%20Javier%20de%20Uriarte%20y%20Borja|Cayetano%20Vald%C3%A9s"
src odonnell-2005-fuerzas-aliadas.pdf "https://armada.defensa.gob.es/archivo/mardigitalrevistas/cuadernosihcn/48cuaderno/cap05.pdf"
