[out:json][timeout:180];
// Named places, capes, lighthouses, towers, shoals and reefs from Cádiz to Tarifa.
(
  node["place"~"^(city|town|village|hamlet)$"](35.95,-6.75,36.70,-5.55);
  nwr["natural"~"^(cape|reef|shoal|peninsula|beach|cliff|bay|isthmus)$"]["name"](35.95,-6.75,36.70,-5.55);
  nwr["seamark:type"~"^(rock|wreck|obstruction|sea_area|light_major|light_minor|landmark)$"](35.95,-6.75,36.70,-5.55);
  nwr["man_made"~"^(lighthouse|tower|watchtower)$"](35.95,-6.75,36.70,-5.55);
  nwr["historic"~"^(tower|castle|fort|ruins|archaeological_site|monument|memorial)$"]["name"](35.95,-6.75,36.70,-5.55);
  nwr["harbour"="yes"](35.95,-6.75,36.70,-5.55);
  nwr["leisure"="marina"](35.95,-6.75,36.70,-5.55);
);
out center tags;
