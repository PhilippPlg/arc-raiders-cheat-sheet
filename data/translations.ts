// German translations for Arc Raiders items
// Key: MetaForge item ID, Value: German translation

export interface ItemTranslation {
  name: string;
  description?: string;
  notes?: string;
}

export const translations: Record<string, ItemTranslation> = {
  // ==================== QUICK USE / CONSUMABLES ====================
  "adrenaline-shot": { name: "Adrenalinspritze", notes: "Stellt Ausdauer vollständig wieder her" },
  "bandage": { name: "Verband", notes: "Einfache Heilung" },
  "medkit": { name: "Erste-Hilfe-Kasten" },
  "agave-juice": { name: "Agavensaft", notes: "Stellt Hydration wieder her" },
  "shield-charge": { name: "Schildaufladung" },
  "blue-light-stick": { name: "Blaues Leuchtstab" },
  "barricade-kit": { name: "Barrikaden-Set" },
  "flare-gun": { name: "Leuchtpistole" },

  // ==================== TOPSIDE MATERIALS ====================
  "advanced-arc-powercell": { name: "Fortgeschrittene ARC-Energiezelle", notes: "Sehr wertvoll - nicht recyceln!" },
  "arc-powercell": { name: "ARC-Energiezelle", notes: "ARC-Technologie - wichtig!" },
  "arc-alloy": { name: "ARC-Legierung" },
  "arc-circuitry": { name: "ARC-Schaltkreise" },
  "arc-coolant": { name: "ARC-Kühlmittel" },
  "arc-flex-rubber": { name: "ARC-Flexgummi" },
  "arc-motion-core": { name: "ARC-Bewegungskern", notes: "Sehr selten - für beste Ausrüstung!" },
  "arc-performance-steel": { name: "ARC-Hochleistungsstahl" },
  "arc-synthetic-resin": { name: "ARC-Kunstharz" },
  "arc-thermo-lining": { name: "ARC-Thermofutter" },
  "battery": { name: "Batterie" },

  // ==================== REFINED MATERIALS ====================
  "advanced-electrical-components": { name: "Fortgeschrittene Elektrokomponenten", notes: "Wichtig für fortgeschrittene Rezepte!" },
  "advanced-mechanical-components": { name: "Fortgeschrittene Mechanikkomponenten", notes: "Wichtig für fortgeschrittene Rezepte!" },
  "antiseptic": { name: "Desinfektionsmittel" },
  "electrical-components": { name: "Elektrokomponenten" },
  "mechanical-components": { name: "Mechanikkomponenten" },
  "explosive-substance": { name: "Explosive Substanz" },
  "gunpowder": { name: "Schießpulver" },
  "steel-spring": { name: "Stahlfeder" },
  "ballistic-fiber": { name: "Ballistische Faser", notes: "Selten - für Rüstungen aufheben!" },

  // ==================== NATURE ====================
  "agave": { name: "Agave" },
  "apricot": { name: "Aprikose" },
  "assorted-seeds": { name: "Gemischte Samen" },
  "candleberries": { name: "Kerzenbeeren" },
  "cactus": { name: "Kaktus" },
  "torch-ginger": { name: "Fackel-Ingwer" },
  "prickly-pear": { name: "Kaktusfeige" },
  "lemon": { name: "Zitrone" },
  "olives": { name: "Oliven" },
  "mushroom": { name: "Pilz" },
  "herbs": { name: "Kräuter" },

  // ==================== RECYCLABLE ====================
  "alarm-clock": { name: "Wecker", notes: "Gute Quelle für Prozessoren" },
  "bicycle-pump": { name: "Fahrradpumpe" },
  "bison-driver": { name: "Bison-Treiber" },
  "broken-flashlight": { name: "Kaputte Taschenlampe" },
  "broken-guidance-system": { name: "Kaputtes Leitsystem" },
  "broken-handcuffs": { name: "Kaputte Handschellen" },
  "broken-handheld-radio": { name: "Kaputtes Funkgerät" },
  "broken-riot-shield": { name: "Kaputtes Schutzschild" },
  "broken-taser": { name: "Kaputte Elektroschockpistole" },
  "burned-arc-circuitry": { name: "Verbrannte ARC-Schaltkreise" },
  "camera-lens": { name: "Kameraobjektiv" },
  "candle-holder": { name: "Kerzenhalter" },
  "bastion-part": { name: "Bastion-Zelle" },
  "bombardier-cell": { name: "Bombardier-Zelle" },
  "crt-monitor": { name: "Röhrenbildschirm" },
  "circuit-board": { name: "Platine" },
  "computer-mouse": { name: "Computermaus" },
  "desk-fan": { name: "Tischventilator" },
  "electric-kettle": { name: "Wasserkocher" },
  "flashlight": { name: "Taschenlampe" },
  "game-controller": { name: "Gamecontroller" },
  "hair-dryer": { name: "Föhn" },
  "headphones": { name: "Kopfhörer" },
  "keyboard": { name: "Tastatur" },
  "laptop": { name: "Laptop", notes: "Beste Quelle für Prozessoren!" },
  "microwave": { name: "Mikrowelle" },
  "phone": { name: "Telefon" },
  "printer": { name: "Drucker" },
  "radio": { name: "Radio" },
  "remote-control": { name: "Fernbedienung" },
  "tablet": { name: "Tablet", notes: "Sehr wertvolle Prozessor-Quelle" },
  "toaster": { name: "Toaster" },
  "vcr": { name: "Videorekorder" },
  "video-camera": { name: "Videokamera" },
  "walkman": { name: "Walkman" },

  // ==================== TRINKETS ====================
  "air-freshener": { name: "Lufterfrischer", notes: "Für Flammenspray-Crafting!" },
  "bobblehead": { name: "Wackelfigur", notes: "Hoher Verkaufswert" },
  "breathtaking-snow-globe": { name: "Atemberaubende Schneekugel" },
  "ceramic-figurine": { name: "Keramikfigur" },
  "coin-collection": { name: "Münzsammlung", notes: "Sehr wertvoll - direkt verkaufen!" },
  "crystal-vase": { name: "Kristallvase" },
  "gold-watch": { name: "Goldene Uhr", notes: "Jackpot! Sofort verkaufen!" },
  "jewelry-box": { name: "Schmuckkästchen" },
  "music-box": { name: "Spieluhr" },
  "painting": { name: "Gemälde" },
  "pocket-watch": { name: "Taschenuhr" },
  "porcelain-doll": { name: "Porzellanpuppe" },
  "silver-cutlery": { name: "Silberbesteck" },
  "snow-globe": { name: "Schneekugel" },
  "stamp-collection": { name: "Briefmarkensammlung", notes: "Sehr selten und wertvoll!" },
  "vintage-wine": { name: "Alter Wein" },
  "playing-cards": { name: "Spielkarten" },
  "music-album": { name: "Musikalbum" },
  "bloated-tuna-can": { name: "Aufgeblähte Thunfischdose" },

  // ==================== WEAPONS ====================
  "anvil-i": { name: "Anvil I" },
  "anvil-ii": { name: "Anvil II" },
  "anvil-iii": { name: "Anvil III" },
  "anvil-iv": { name: "Anvil IV" },
  "arpeggio-i": { name: "Arpeggio I" },
  "arpeggio-ii": { name: "Arpeggio II" },
  "arpeggio-iii": { name: "Arpeggio III" },
  "arpeggio-iv": { name: "Arpeggio IV" },
  "bettina-i": { name: "Bettina I" },
  "bettina-ii": { name: "Bettina II" },
  "bettina-iii": { name: "Bettina III" },
  "bettina-iv": { name: "Bettina IV" },
  "bobcat-i": { name: "Bobcat I" },
  "bobcat-ii": { name: "Bobcat II" },
  "bobcat-iii": { name: "Bobcat III" },
  "bobcat-iv": { name: "Bobcat IV" },
  "burletta-i": { name: "Burletta I" },
  "burletta-ii": { name: "Burletta II" },
  "burletta-iii": { name: "Burletta III" },
  "burletta-iv": { name: "Burletta IV" },

  // ==================== BLUEPRINTS ====================
  "anvil-recipe": { name: "Anvil Bauplan" },
  "bettina-blueprint": { name: "Bettina Bauplan" },
  "bobcat-i-recipe": { name: "Bobcat I Bauplan" },
  "barricade-kit-recipe": { name: "Barrikaden-Set Bauplan" },
  "blaze-grenade-blueprint": { name: "Brandgranate Bauplan" },
  "blue-light-stick-blueprint": { name: "Blauer Leuchtstab Bauplan" },

  // ==================== MODIFICATIONS ====================
  "angled-grip-i": { name: "Schräggriff I" },
  "angled-grip-ii": { name: "Schräggriff II" },
  "angled-grip-iii": { name: "Schräggriff III" },
  "anvil-splitter": { name: "Anvil Splitter" },

  // ==================== GRENADES ====================
  "blaze-grenade": { name: "Brandgranate" },
  "blaze-grenade-trap": { name: "Brandgranaten-Falle" },

  // ==================== KEYS ====================
  "blue-gate-cellar-key": { name: "Blue Gate Kellerschlüssel" },
  "blue-gate-communication-tower-key": { name: "Blue Gate Funkturm-Schlüssel" },
  "blue-gate-confiscation-room-key": { name: "Blue Gate Konfiskationsraum-Schlüssel" },
  "blue-gate-village-key": { name: "Blue Gate Dorf-Schlüssel" },
  "buried-city-hospital-key": { name: "Buried City Krankenhaus-Schlüssel" },
  "buried-city-jkv-employee-access-card": { name: "Buried City JKV Mitarbeiterausweis" },
  "buried-city-residential-master-key": { name: "Buried City Wohngebiet-Hauptschlüssel" },
  "buried-city-town-hall-key": { name: "Buried City Rathaus-Schlüssel" },

  // ==================== MISC / COSMETICS ====================
  "aviator-outfit": { name: "Flieger-Outfit" },
  "banana-backpack-charm": { name: "Bananen-Rucksack-Anhänger" },
  "briefcase-backpack-attachment": { name: "Aktenkoffer-Rucksack-Aufsatz" },
  "burgerboy-backpack-charm": { name: "Burgerboy-Rucksack-Anhänger" },
  "binoculars": { name: "Fernglas" },
  "canister": { name: "Kanister" },
};

// Category translations
export const categoryTranslations: Record<string, string> = {
  "recyclable": "Recycelbar",
  "refined": "Veredelt",
  "basic": "Basis",
  "nature": "Natur",
  "topside": "Topside",
  "trinket": "Schmuckstück",
  "quest": "Quest",
  "consumable": "Verbrauchsgut",
  "weapon": "Waffe",
  "modification": "Modifikation",
  "blueprint": "Bauplan",
  "armor": "Rüstung",
  "equipment": "Ausrüstung",
  "misc": "Sonstiges",
};

// Rarity translations
export const rarityTranslations: Record<string, string> = {
  "common": "Gewöhnlich",
  "uncommon": "Ungewöhnlich",
  "rare": "Selten",
  "epic": "Episch",
};

