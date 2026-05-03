// VéloStock – Données produits (Écosystème vélo complet)
// Ajoutez facilement vos produits ici en suivant le même format.

const PRODUCTS_DATA = [

  // ══════════════════════════════════════════════════════════
  // ROUES – Chambres à air
  // ══════════════════════════════════════════════════════════
  { id: 1,  nom: "Chambre à air 26\" Presta SV 40mm",      categorie: "Roues", sous_categorie: "Chambre à air", taille: "26",   marque: "Schwalbe",    magasin: "Alltricks",    prix: 6.99,  lien: "https://www.alltricks.fr",    image: "" },
  { id: 2,  nom: "Chambre à air 26\" Schrader AV 35mm",    categorie: "Roues", sous_categorie: "Chambre à air", taille: "26",   marque: "Michelin",    magasin: "Decathlon",    prix: 3.99,  lien: "https://www.decathlon.fr",    image: "" },
  { id: 3,  nom: "Chambre à air 26\" Schrader AV",         categorie: "Roues", sous_categorie: "Chambre à air", taille: "26",   marque: "Continental", magasin: "Intersport",   prix: 4.50,  lien: "https://www.intersport.fr",   image: "" },
  { id: 4,  nom: "Chambre à air 27.5\" Presta SV 48mm",   categorie: "Roues", sous_categorie: "Chambre à air", taille: "27.5", marque: "Schwalbe",    magasin: "Alltricks",    prix: 7.49,  lien: "https://www.alltricks.fr",    image: "" },
  { id: 5,  nom: "Chambre à air 27.5\" Schrader AV",      categorie: "Roues", sous_categorie: "Chambre à air", taille: "27.5", marque: "Michelin",    magasin: "Decathlon",    prix: 4.29,  lien: "https://www.decathlon.fr",    image: "" },
  { id: 6,  nom: "Chambre à air 29\" Presta SV 48mm",     categorie: "Roues", sous_categorie: "Chambre à air", taille: "29",   marque: "Maxxis",      magasin: "Probikeshop",  prix: 5.90,  lien: "https://www.probikeshop.fr",  image: "" },
  { id: 7,  nom: "Chambre à air 700c Presta 60mm",         categorie: "Roues", sous_categorie: "Chambre à air", taille: "700c", marque: "Continental", magasin: "Culture Vélo", prix: 5.90,  lien: "https://www.culturevelo.com", image: "" },
  { id: 8,  nom: "Chambre à air 700c Presta 40mm latex",   categorie: "Roues", sous_categorie: "Chambre à air", taille: "700c", marque: "Michelin",    magasin: "Decathlon",    prix: 6.49,  lien: "https://www.decathlon.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // ROUES – Pneus
  // ══════════════════════════════════════════════════════════
  { id: 9,  nom: "Pneu VTT Nobby Nic 26×2.25 Addix",      categorie: "Roues", sous_categorie: "Pneu", taille: "26",   marque: "Schwalbe",    magasin: "Alltricks",    prix: 39.99, lien: "https://www.alltricks.fr",    image: "" },
  { id: 10, nom: "Pneu VTT Rekon 27.5×2.40",              categorie: "Roues", sous_categorie: "Pneu", taille: "27.5", marque: "Maxxis",      magasin: "Probikeshop",  prix: 44.90, lien: "https://www.probikeshop.fr",  image: "" },
  { id: 11, nom: "Pneu VTT Aggressor 29×2.30 TR",         categorie: "Roues", sous_categorie: "Pneu", taille: "29",   marque: "Maxxis",      magasin: "Culture Vélo", prix: 49.90, lien: "https://www.culturevelo.com", image: "" },
  { id: 12, nom: "Pneu VTT Racing Ray 29×2.20 Kevlar",    categorie: "Roues", sous_categorie: "Pneu", taille: "29",   marque: "Schwalbe",    magasin: "Alltricks",    prix: 54.99, lien: "https://www.alltricks.fr",    image: "" },
  { id: 13, nom: "Pneu route GP5000 700×25c Tubeless",    categorie: "Roues", sous_categorie: "Pneu", taille: "700c", marque: "Continental", magasin: "Probikeshop",  prix: 59.99, lien: "https://www.probikeshop.fr",  image: "" },
  { id: 14, nom: "Pneu route Power Road 700×25c",         categorie: "Roues", sous_categorie: "Pneu", taille: "700c", marque: "Michelin",    magasin: "Decathlon",    prix: 34.99, lien: "https://www.decathlon.fr",    image: "" },
  { id: 15, nom: "Pneu Gravel Speed 700×38c Tubeless",    categorie: "Roues", sous_categorie: "Pneu", taille: "700c", marque: "Schwalbe",    magasin: "Alltricks",    prix: 49.99, lien: "https://www.alltricks.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // TRANSMISSION – Chaîne
  // ══════════════════════════════════════════════════════════
  { id: 16, nom: "Chaîne 12v CN-M8100 XT",                categorie: "Transmission", sous_categorie: "Chaîne", taille: "", marque: "Shimano",    magasin: "Alltricks",    prix: 39.99,  lien: "https://www.alltricks.fr",    image: "" },
  { id: 17, nom: "Chaîne 12v Eagle X01 Gold",             categorie: "Transmission", sous_categorie: "Chaîne", taille: "", marque: "SRAM",       magasin: "Culture Vélo", prix: 59.90,  lien: "https://www.culturevelo.com", image: "" },
  { id: 18, nom: "Chaîne 11v X11EL Gold",                 categorie: "Transmission", sous_categorie: "Chaîne", taille: "", marque: "KMC",        magasin: "Probikeshop",  prix: 19.99,  lien: "https://www.probikeshop.fr",  image: "" },
  { id: 19, nom: "Chaîne 10v CN-6701 Ultegra",            categorie: "Transmission", sous_categorie: "Chaîne", taille: "", marque: "Shimano",    magasin: "Decathlon",    prix: 14.99,  lien: "https://www.decathlon.fr",    image: "" },
  { id: 20, nom: "Chaîne 12v Record",                     categorie: "Transmission", sous_categorie: "Chaîne", taille: "", marque: "Campagnolo", magasin: "Culture Vélo", prix: 79.90,  lien: "https://www.culturevelo.com", image: "" },

  // ══════════════════════════════════════════════════════════
  // TRANSMISSION – Cassette
  // ══════════════════════════════════════════════════════════
  { id: 21, nom: "Cassette 12v 10-51T XTR M9100",         categorie: "Transmission", sous_categorie: "Cassette", taille: "", marque: "Shimano",    magasin: "Alltricks",    prix: 159.99, lien: "https://www.alltricks.fr",    image: "" },
  { id: 22, nom: "Cassette 12v 10-50T Eagle XG-1295",     categorie: "Transmission", sous_categorie: "Cassette", taille: "", marque: "SRAM",       magasin: "Probikeshop",  prix: 129.90, lien: "https://www.probikeshop.fr",  image: "" },
  { id: 23, nom: "Cassette 11v 11-34T 105 CS-5800",       categorie: "Transmission", sous_categorie: "Cassette", taille: "", marque: "Shimano",    magasin: "Decathlon",    prix: 39.99,  lien: "https://www.decathlon.fr",    image: "" },
  { id: 24, nom: "Cassette 12v 11-32T Chorus",            categorie: "Transmission", sous_categorie: "Cassette", taille: "", marque: "Campagnolo", magasin: "Culture Vélo", prix: 149.00, lien: "https://www.culturevelo.com", image: "" },

  // ══════════════════════════════════════════════════════════
  // TRANSMISSION – Dérailleur
  // ══════════════════════════════════════════════════════════
  { id: 25, nom: "Dérailleur arrière 12v XT RD-M8100",    categorie: "Transmission", sous_categorie: "Dérailleur arrière",  taille: "", marque: "Shimano", magasin: "Alltricks",    prix: 89.99,  lien: "https://www.alltricks.fr",    image: "" },
  { id: 26, nom: "Dérailleur arrière 12v Eagle Rival",    categorie: "Transmission", sous_categorie: "Dérailleur arrière",  taille: "", marque: "SRAM",    magasin: "Culture Vélo", prix: 99.90,  lien: "https://www.culturevelo.com", image: "" },
  { id: 27, nom: "Dérailleur avant 2v SLX FD-M7100",     categorie: "Transmission", sous_categorie: "Dérailleur avant",    taille: "", marque: "Shimano", magasin: "Probikeshop",  prix: 29.90,  lien: "https://www.probikeshop.fr",  image: "" },

  // ══════════════════════════════════════════════════════════
  // FREINAGE
  // ══════════════════════════════════════════════════════════
  { id: 28, nom: "Kit frein disque hydraulique MT501",    categorie: "Freinage", sous_categorie: "Frein disque",   taille: "", marque: "Shimano",  magasin: "Alltricks",    prix: 69.99,  lien: "https://www.alltricks.fr",    image: "" },
  { id: 29, nom: "Kit frein disque Level T",              categorie: "Freinage", sous_categorie: "Frein disque",   taille: "", marque: "SRAM",     magasin: "Culture Vélo", prix: 89.90,  lien: "https://www.culturevelo.com", image: "" },
  { id: 30, nom: "Plaquettes disque B05S résine",         categorie: "Freinage", sous_categorie: "Plaquettes",     taille: "", marque: "Shimano",  magasin: "Decathlon",    prix: 12.99,  lien: "https://www.decathlon.fr",    image: "" },
  { id: 31, nom: "Plaquettes disque métal G04Ti",         categorie: "Freinage", sous_categorie: "Plaquettes",     taille: "", marque: "Shimano",  magasin: "Probikeshop",  prix: 24.90,  lien: "https://www.probikeshop.fr",  image: "" },
  { id: 32, nom: "Disque Centerlock 180mm Ice-Tech",      categorie: "Freinage", sous_categorie: "Disque",         taille: "", marque: "Shimano",  magasin: "Alltricks",    prix: 29.99,  lien: "https://www.alltricks.fr",    image: "" },
  { id: 33, nom: "Câble + gaine frein route Teflon",      categorie: "Freinage", sous_categorie: "Câble & gaine",  taille: "", marque: "Jagwire",  magasin: "Probikeshop",  prix: 9.90,   lien: "https://www.probikeshop.fr",  image: "" },
  { id: 34, nom: "Huile minérale frein disque 100ml",     categorie: "Freinage", sous_categorie: "Huile de frein", taille: "", marque: "Shimano",  magasin: "Decathlon",    prix: 8.99,   lien: "https://www.decathlon.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // ENTRETIEN – Lubrifiants
  // ══════════════════════════════════════════════════════════
  { id: 35, nom: "Lubrifiant chaîne Wet 120ml",           categorie: "Entretien", sous_categorie: "Lubrifiant", taille: "", marque: "Muc-Off",    magasin: "Alltricks",    prix: 11.99, lien: "https://www.alltricks.fr",    image: "" },
  { id: 36, nom: "Lubrifiant chaîne Dry 120ml",           categorie: "Entretien", sous_categorie: "Lubrifiant", taille: "", marque: "Muc-Off",    magasin: "Probikeshop",  prix: 10.90, lien: "https://www.probikeshop.fr",  image: "" },
  { id: 37, nom: "Lubrifiant céramique chaîne 120ml",     categorie: "Entretien", sous_categorie: "Lubrifiant", taille: "", marque: "Finish Line",magasin: "Culture Vélo", prix: 14.90, lien: "https://www.culturevelo.com", image: "" },
  { id: 38, nom: "Lubrifiant Wet Formula 100ml",          categorie: "Entretien", sous_categorie: "Lubrifiant", taille: "", marque: "WD-40 Bike", magasin: "Decathlon",    prix: 8.99,  lien: "https://www.decathlon.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // ENTRETIEN – Dégraissant & Nettoyage
  // ══════════════════════════════════════════════════════════
  { id: 39, nom: "Dégraissant Bio 750ml",                 categorie: "Entretien", sous_categorie: "Dégraissant", taille: "", marque: "Muc-Off",    magasin: "Alltricks",   prix: 13.99, lien: "https://www.alltricks.fr",    image: "" },
  { id: 40, nom: "Dégraissant vélo 1L",                   categorie: "Entretien", sous_categorie: "Dégraissant", taille: "", marque: "WD-40 Bike", magasin: "Decathlon",   prix: 10.99, lien: "https://www.decathlon.fr",    image: "" },
  { id: 41, nom: "Spray nettoyant drivetrain 500ml",      categorie: "Entretien", sous_categorie: "Dégraissant", taille: "", marque: "Finish Line",magasin: "Probikeshop", prix: 9.90,  lien: "https://www.probikeshop.fr",  image: "" },
  { id: 42, nom: "Shampoing vélo concentré 1L",           categorie: "Entretien", sous_categorie: "Nettoyant",   taille: "", marque: "Muc-Off",    magasin: "Alltricks",   prix: 15.99, lien: "https://www.alltricks.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // ENTRETIEN – Graisse
  // ══════════════════════════════════════════════════════════
  { id: 43, nom: "Graisse montage Premium 150g",          categorie: "Entretien", sous_categorie: "Graisse", taille: "", marque: "Park Tool",   magasin: "Culture Vélo", prix: 12.90, lien: "https://www.culturevelo.com", image: "" },
  { id: 44, nom: "Anti-seize carbone 50g",                categorie: "Entretien", sous_categorie: "Graisse", taille: "", marque: "Finish Line",magasin: "Probikeshop",  prix: 11.50, lien: "https://www.probikeshop.fr",  image: "" },
  { id: 45, nom: "Graisse céramique assemblage 85g",      categorie: "Entretien", sous_categorie: "Graisse", taille: "", marque: "Muc-Off",    magasin: "Alltricks",    prix: 14.99, lien: "https://www.alltricks.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // OUTILS / ATELIER
  // ══════════════════════════════════════════════════════════
  { id: 46, nom: "Arrache-pédalier universel BBT-22",     categorie: "Outils", sous_categorie: "Démontage",     taille: "", marque: "Park Tool",  magasin: "Culture Vélo", prix: 49.90,  lien: "https://www.culturevelo.com", image: "" },
  { id: 47, nom: "Dérive-chaîne 11/12v CTL-12",          categorie: "Outils", sous_categorie: "Chaîne",        taille: "", marque: "Park Tool",  magasin: "Probikeshop",  prix: 39.90,  lien: "https://www.probikeshop.fr",  image: "" },
  { id: 48, nom: "Clé dynamométrique 2–24 Nm",           categorie: "Outils", sous_categorie: "Serrage",       taille: "", marque: "Topeak",     magasin: "Alltricks",    prix: 59.99,  lien: "https://www.alltricks.fr",    image: "" },
  { id: 49, nom: "Outil multi-fonctions Hexus II 16f",   categorie: "Outils", sous_categorie: "Multi-outil",   taille: "", marque: "Topeak",     magasin: "Decathlon",    prix: 19.99,  lien: "https://www.decathlon.fr",    image: "" },
  { id: 50, nom: "Kit démontage câbles & gaines",        categorie: "Outils", sous_categorie: "Câble",         taille: "", marque: "Lezyne",     magasin: "Culture Vélo", prix: 24.90,  lien: "https://www.culturevelo.com", image: "" },
  { id: 51, nom: "Stand d'atelier pliable Pro",          categorie: "Outils", sous_categorie: "Pied d'atelier",taille: "", marque: "Park Tool",  magasin: "Probikeshop",  prix: 129.90, lien: "https://www.probikeshop.fr",  image: "" },
  { id: 52, nom: "Pompe à pied 11 bars route/VTT",       categorie: "Outils", sous_categorie: "Pompe",         taille: "", marque: "Lezyne",     magasin: "Alltricks",    prix: 44.99,  lien: "https://www.alltricks.fr",    image: "" },
  { id: 53, nom: "Mini pompe CO2 + 2 cartouches",        categorie: "Outils", sous_categorie: "Pompe",         taille: "", marque: "Topeak",     magasin: "Decathlon",    prix: 22.99,  lien: "https://www.decathlon.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // ÉCLAIRAGE
  // ══════════════════════════════════════════════════════════
  { id: 54, nom: "Phare avant USB 1200 lumens Aura",      categorie: "Éclairage", sous_categorie: "Feu avant",   taille: "", marque: "Sigma",  magasin: "Alltricks",    prix: 59.99,  lien: "https://www.alltricks.fr",    image: "" },
  { id: 55, nom: "Phare avant GPS Varia UT800",           categorie: "Éclairage", sous_categorie: "Feu avant",   taille: "", marque: "Garmin", magasin: "Culture Vélo", prix: 189.90, lien: "https://www.culturevelo.com", image: "" },
  { id: 56, nom: "Feu arrière USB Aura 80",               categorie: "Éclairage", sous_categorie: "Feu arrière", taille: "", marque: "Sigma",  magasin: "Decathlon",    prix: 24.99,  lien: "https://www.decathlon.fr",    image: "" },
  { id: 57, nom: "Radar arrière Varia RCT715",            categorie: "Éclairage", sous_categorie: "Feu arrière", taille: "", marque: "Garmin", magasin: "Probikeshop",  prix: 199.90, lien: "https://www.probikeshop.fr",  image: "" },

  // ══════════════════════════════════════════════════════════
  // SELLES
  // ══════════════════════════════════════════════════════════
  { id: 58, nom: "Selle Power Arc 143mm",                 categorie: "Selles", sous_categorie: "Selle route",   taille: "143", marque: "Specialized", magasin: "Culture Vélo", prix: 149.90, lien: "https://www.culturevelo.com", image: "" },
  { id: 59, nom: "Selle Romin Evo 143mm",                 categorie: "Selles", sous_categorie: "Selle route",   taille: "143", marque: "Specialized", magasin: "Intersport",   prix: 129.90, lien: "https://www.intersport.fr",   image: "" },
  { id: 60, nom: "Selle Hightail VTT 148mm",              categorie: "Selles", sous_categorie: "Selle VTT",     taille: "148", marque: "Specialized", magasin: "Probikeshop",  prix: 89.90,  lien: "https://www.probikeshop.fr",  image: "" },
  { id: 61, nom: "Tige de selle télescopique 30.9mm",     categorie: "Selles", sous_categorie: "Tige de selle", taille: "30.9",marque: "SRAM",        magasin: "Alltricks",    prix: 199.99, lien: "https://www.alltricks.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // GUIDON & POTENCE
  // ══════════════════════════════════════════════════════════
  { id: 62, nom: "Cintre carbone route 420mm",            categorie: "Guidon", sous_categorie: "Cintre route",  taille: "420", marque: "Giant",      magasin: "Culture Vélo", prix: 139.90, lien: "https://www.culturevelo.com", image: "" },
  { id: 63, nom: "Cintre VTT aluminium Rise 760mm",       categorie: "Guidon", sous_categorie: "Cintre VTT",    taille: "760", marque: "Trek",       magasin: "Intersport",   prix: 49.90,  lien: "https://www.intersport.fr",   image: "" },
  { id: 64, nom: "Potence route aluminium 90mm",          categorie: "Guidon", sous_categorie: "Potence",       taille: "90",  marque: "Cannondale", magasin: "Probikeshop",  prix: 39.90,  lien: "https://www.probikeshop.fr",  image: "" },

  // ══════════════════════════════════════════════════════════
  // PÉDALES
  // ══════════════════════════════════════════════════════════
  { id: 65, nom: "Pédales automatiques route PD-R550",    categorie: "Pédales", sous_categorie: "Pédale automatique", taille: "", marque: "Shimano",    magasin: "Decathlon",    prix: 49.99, lien: "https://www.decathlon.fr",    image: "" },
  { id: 66, nom: "Pédales automatiques VTT PD-M520",      categorie: "Pédales", sous_categorie: "Pédale automatique", taille: "", marque: "Shimano",    magasin: "Alltricks",    prix: 39.99, lien: "https://www.alltricks.fr",    image: "" },
  { id: 67, nom: "Pédales plates Chester aluminium",      categorie: "Pédales", sous_categorie: "Pédale plate",       taille: "", marque: "Specialized",magasin: "Culture Vélo", prix: 69.90, lien: "https://www.culturevelo.com", image: "" },
  { id: 68, nom: "Cales SPD pour pédales automatiques",   categorie: "Pédales", sous_categorie: "Cale",               taille: "", marque: "Shimano",    magasin: "Decathlon",    prix: 12.99, lien: "https://www.decathlon.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // GPS & COMPTEURS
  // ══════════════════════════════════════════════════════════
  { id: 69, nom: "Compteur GPS Edge 530",                 categorie: "GPS & Compteurs", sous_categorie: "GPS",     taille: "", marque: "Garmin", magasin: "Alltricks",    prix: 249.99, lien: "https://www.alltricks.fr",    image: "" },
  { id: 70, nom: "Compteur GPS Edge 840 Solar",           categorie: "GPS & Compteurs", sous_categorie: "GPS",     taille: "", marque: "Garmin", magasin: "Probikeshop",  prix: 449.90, lien: "https://www.probikeshop.fr",  image: "" },
  { id: 71, nom: "Capteur cadence + vitesse ANT+",        categorie: "GPS & Compteurs", sous_categorie: "Capteur", taille: "", marque: "Sigma",  magasin: "Decathlon",    prix: 34.99,  lien: "https://www.decathlon.fr",    image: "" },

  // ══════════════════════════════════════════════════════════
  // ACCESSOIRES
  // ══════════════════════════════════════════════════════════
  { id: 72, nom: "Antivol U-lock SL 750",                 categorie: "Accessoires", sous_categorie: "Antivol",    taille: "", marque: "Kryptonite", magasin: "Alltricks",    prix: 59.99, lien: "https://www.alltricks.fr",    image: "" },
  { id: 73, nom: "Bidon 750ml transparent",               categorie: "Accessoires", sous_categorie: "Bidon",      taille: "", marque: "Specialized",magasin: "Decathlon",   prix: 12.99, lien: "https://www.decathlon.fr",    image: "" },
  { id: 74, nom: "Porte-bidon aluminium Scott",           categorie: "Accessoires", sous_categorie: "Porte-bidon",taille: "", marque: "Scott",      magasin: "Intersport",  prix: 14.90, lien: "https://www.intersport.fr",   image: "" },
  { id: 75, nom: "Sacoche de selle 0.8L imperméable",     categorie: "Accessoires", sous_categorie: "Sacoche",    taille: "", marque: "Topeak",     magasin: "Culture Vélo",prix: 24.90, lien: "https://www.culturevelo.com", image: "" },
  { id: 76, nom: "Kit réparation crevaison tubeless",     categorie: "Accessoires", sous_categorie: "Réparation", taille: "", marque: "Muc-Off",    magasin: "Alltricks",   prix: 17.99, lien: "https://www.alltricks.fr",    image: "" },
  { id: 77, nom: "Liquide anti-crevaison 500ml",          categorie: "Accessoires", sous_categorie: "Réparation", taille: "", marque: "Muc-Off",    magasin: "Probikeshop", prix: 14.90, lien: "https://www.probikeshop.fr",  image: "" },
  { id: 78, nom: "Bidon isolé 500ml Cube",                categorie: "Accessoires", sous_categorie: "Bidon",      taille: "", marque: "Cube",       magasin: "Intersport",  prix: 18.99, lien: "https://www.intersport.fr",   image: "" }
];
