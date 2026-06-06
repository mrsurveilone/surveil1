export const CARD_DATA = {

  // PAUPER
  "Lórien Revealed":        { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Urzatron","Gates"], reason:"#1 most played at 23% — cycles for UU or puts an Island into play." }},
  "Cast Down":              { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Golgari Garden"],   reason:"#2 at 22.8% — kills non-legendary creatures for 2 mana." }},
  "Lightning Bolt":         { pauper:{ tier:"Staple",   archetypes:["Burn","Red Deck Wins","Affinity"],  reason:"#3 at 21.8% — most efficient burn spell ever printed.", modern:{ tier:"Staple", archetypes:["Burn","Prowess"], reason:"Format-defining removal and reach." }, legacy:{ tier:"Staple", archetypes:["Burn","Delver"], reason:"Ubiquitous 1-mana removal." }}},
  "Sneaky Snacker":         { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Faeries"],          reason:"#4 at 21.4% — flash Faerie drawing a card on combat damage." }},
  "Nihil Spellbomb":        { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Affinity"],         reason:"#5 at 20.9% — universal graveyard exile that replaces itself." }},
  "Ichor Wellspring":       { pauper:{ tier:"Staple",   archetypes:["Affinity","Golgari Garden"],        reason:"#6 at 20.1% — draws on ETB and death, engine for artifact sacrifice." }},
  "Bojuka Bog":             { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Urzatron"],         reason:"#7 at 20% — free graveyard exile on a land." }},
  "Counterspell":           { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Urzatron","Gates"], reason:"#8 at 19.9% — hard 2-mana counter, backbone of blue control." }},
  "Vault of Whispers":      { pauper:{ tier:"Staple",   archetypes:["Affinity"],                         reason:"#9 at 19.5% — artifact land enabling metalcraft." }},
  "Refurbished Familiar":   { pauper:{ tier:"Staple",   archetypes:["Affinity","Golgari Garden"],        reason:"#10 at 18.7% — artifact creature that recurs from graveyard." }},
  "Brainstorm":             { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Gates"],            reason:"18.2% — draws 3 puts 2 back, massive selection in blue decks." }, legacy:{ tier:"Staple", archetypes:["Delver","Control","Storm"], reason:"48% Legacy — most powerful cantrip ever printed." }},
  "Voldaren Epicure":       { pauper:{ tier:"Staple",   archetypes:["Jund","Golgari Garden"],            reason:"16.6% — Blood token generator fueling sacrifice strategies.", futureWatch:true, watchReason:"Sacrifice shell expanding fast — Blood tokens increasingly powerful." }},
  "Fanatical Offering":     { pauper:{ tier:"Staple",   archetypes:["Golgari Garden","Jund"],            reason:"16.1% — sacrifice outlet drawing a card, cornerstone of Garden archetype.", futureWatch:true, watchReason:"Driving a brand new Tier 1 archetype in Pauper." }},
  "Faithless Looting":      { pauper:{ tier:"Staple",   archetypes:["Burn","Red Deck Wins"],             reason:"15.6% — draws 2 discards 2 with flashback." }},
  "Galvanic Blast":         { pauper:{ tier:"Staple",   archetypes:["Affinity","Burn"],                  reason:"15.5% — 4 damage for 1 mana with metalcraft." }},
  "Great Furnace":          { pauper:{ tier:"Staple",   archetypes:["Affinity"],                         reason:"15.5% — artifact land essential for metalcraft." }},
  "Drossforge Bridge":      { pauper:{ tier:"Staple",   archetypes:["Affinity","Golgari Garden"],        reason:"15.4% — indestructible Bridge land for multicolor artifact decks." }},
  "Eviscerator's Insight":  { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Urzatron"],         reason:"15.2% — new draw spell in blue control.", futureWatch:true, watchReason:"Brand new card at 15% already — ceiling not determined." }},
  "Makeshift Munitions":    { pauper:{ tier:"Staple",   archetypes:["Affinity","Golgari Garden"],        reason:"15.1% — sacrifice outlet pinging for 1, key win condition." }},
  "Lembas":                 { pauper:{ tier:"Staple",   archetypes:["Weenie White","Boros Aggro"],       reason:"14.8% — Food token engine in white strategies." }},
  "Pyroblast":              { pauper:{ tier:"Staple",   archetypes:["Burn","Red Deck Wins"],             reason:"34% sideboard — universal red answer to blue spells." }},
  "Hydroblast":             { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Gates"],            reason:"33% sideboard — counters or destroys red spells." }},
  "Blue Elemental Blast":   { pauper:{ tier:"Staple",   archetypes:["Dimir Control"],                   reason:"31% sideboard — alternative Hydroblast." }},
  "Red Elemental Blast":    { pauper:{ tier:"Staple",   archetypes:["Burn"],                            reason:"28% sideboard — red answer to blue permanents." }},
  "Relic of Progenitus":    { pauper:{ tier:"Staple",   archetypes:["Affinity","Urzatron"],              reason:"24% — artifact graveyard hate that cycles." }},
  "Spellstutter Sprite":    { pauper:{ tier:"Staple",   archetypes:["Faeries","Dimir Control"],          reason:"Faerie synergy counter that builds the board." }},
  "Tolarian Terror":        { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Mono Blue Aggro"],  reason:"5/5 flying delve creature for 1-2 effective mana." }},
  "Atog":                   { pauper:{ tier:"Staple",   archetypes:["Affinity"],                         reason:"Sacrifices artifacts for massive power, enables one-shot kills." }},
  "Myr Enforcer":           { pauper:{ tier:"Staple",   archetypes:["Affinity"],                         reason:"7/7 for 0-1 effective mana in artifact decks." }},
  "Thoughtcast":            { pauper:{ tier:"Staple",   archetypes:["Affinity"],                         reason:"Draw 2 for 1 mana with metalcraft." }},
  "Frogmite":               { pauper:{ tier:"Staple",   archetypes:["Affinity"],                         reason:"Free 2/2 in artifact-heavy Affinity." }},
  "Ghostly Flicker":        { pauper:{ tier:"Staple",   archetypes:["Ephemerate","Urzatron"],            reason:"Blinks two permanents, key combo piece." }},
  "Archaeomancer":          { pauper:{ tier:"Staple",   archetypes:["Ephemerate"],                       reason:"Recurs instants and sorceries in Ephemerate loops." }},
  "Prophetic Prism":        { pauper:{ tier:"Staple",   archetypes:["Urzatron","Gates","Affinity"],      reason:"Color fixing that replaces itself." }},
  "Ulamog's Crusher":       { pauper:{ tier:"Staple",   archetypes:["Urzatron"],                         reason:"Annihilator 2 finisher, free off Urza lands." }},
  "Preordain":              { pauper:{ tier:"Staple",   archetypes:["Dimir Control","Gates"],            reason:"Best cantrip in Pauper, fuels every blue strategy." }},
  "Nettle Sentinel":        { pauper:{ tier:"Staple",   archetypes:["Elves","Gruul Aggro"],              reason:"1-mana 2/2 that untaps on green spells." }},
  "Quirion Ranger":         { pauper:{ tier:"Staple",   archetypes:["Elves","Gruul Aggro"],              reason:"Returns a Forest to untap a creature — mana engine." }},
  "Burning-Tree Emissary":  { pauper:{ tier:"Staple",   archetypes:["Gruul Aggro","Elves"],              reason:"Free 2/2 chaining into more spells." }},
  "Gurmag Angler":          { pauper:{ tier:"Staple",   archetypes:["Dimir Control"],                    reason:"5/5 for 1 effective mana via delve." }},
  "Rancor":                 { pauper:{ tier:"Staple",   archetypes:["Gruul Aggro","Aura Aggro"],         reason:"Recurring +2/+0 trample that never stays in the graveyard." }},
  "Goblin Grenade":         { pauper:{ tier:"Staple",   archetypes:["Burn","Red Deck Wins"],             reason:"5 damage for 1 mana — format-breaking reach." }},
  "Dispel":                 { pauper:{ tier:"Playable", archetypes:["Dimir Control","Gates"],            reason:"Counters instants for 1 mana." }},
  "Faerie Macabre":         { pauper:{ tier:"Playable", archetypes:["Dimir Control","Faeries"],          reason:"Flash graveyard exile on a Faerie body." }},
  "Murmuring Mystic":       { pauper:{ tier:"Playable", archetypes:["Gates","Ephemerate"],               reason:"Generates 1/1 Birds for each instant or sorcery." }},
  "Chainer's Edict":        { pauper:{ tier:"Playable", archetypes:["Dimir Control"],                    reason:"Sacrifice removal with flashback." }},
  "Moment's Peace":         { pauper:{ tier:"Playable", archetypes:["Turbo Fog","Urzatron"],             reason:"Fog with flashback." }},
  "Snuff Out":              { pauper:{ tier:"Playable", archetypes:["Dimir Control"],                    reason:"Free removal when tapped out." }},
  "Ancient Grudge":         { pauper:{ tier:"Playable", archetypes:["Gruul Aggro","Burn"],               reason:"Destroys two artifacts for 1 mana." }},
  "Electrickery":           { pauper:{ tier:"Playable", archetypes:["Burn"],                             reason:"Sweeps x/1s and tokens for 1 mana." }},
  "Goblin Matron":          { pauper:{ tier:"Fringe",   archetypes:["Goblins"],                          reason:"Tutor for Goblins — minor part of meta." }},

  // MODERN
  "Consign to Memory":      { modern:{ tier:"Staple",   archetypes:["Boros Aggro","Blink","Control"],    reason:"#1 Modern card at 44% — flexible counterspell across archetypes.", futureWatch:true, watchReason:"Dominant new card defining 2025-26 Modern." }},
  "Mystical Dispute":       { modern:{ tier:"Staple",   archetypes:["Blink","UR Aggro","Control"],       reason:"40% — 1-mana counter for blue spells." }},
  "Surgical Extraction":    { modern:{ tier:"Staple",   archetypes:["Affinity","Boros Aggro"],           reason:"32% — free graveyard hate exiling entire card types." }},
  "Damping Sphere":         { modern:{ tier:"Staple",   archetypes:["Affinity","Control"],               reason:"31% — hoses Tron lands and storm." }},
  "Phlage, Titan of Fire's Fury": { modern:{ tier:"Staple", archetypes:["Boros Aggro","Reanimator"],    reason:"#1 creature at 28% — Titan Elemental with huge board impact." }},
  "Ragavan, Nimble Pilferer":{ modern:{ tier:"Staple",  archetypes:["Boros Aggro","UR Aggro"],           reason:"27% — best 1-drop in Modern, generates mana and steals cards." }},
  "Solitude":               { modern:{ tier:"Staple",   archetypes:["Boros Aggro","Blink","Control"],    reason:"17% — free exile removal via evoke." }},
  "Guide of Souls":         { modern:{ tier:"Staple",   archetypes:["Boros Aggro","Weenie White"],       reason:"16% — life gain engine powering white aggro." }},
  "Ocelot Pride":           { modern:{ tier:"Staple",   archetypes:["Boros Aggro","Weenie White"],       reason:"16% — generates tokens on life gain." }},
  "Aether Vial":            { modern:{ tier:"Staple",   archetypes:["Affinity","Death and Taxes"],       reason:"Puts creatures into play without casting them." }},
  "Urza's Saga":            { modern:{ tier:"Staple",   archetypes:["Affinity","Hammer Time"],           reason:"Constructs tokens then tutors key artifacts." }},
  "The One Ring":           { modern:{ tier:"Staple",   archetypes:["UrzaTron","Control"],               reason:"Protected card draw engine dominating late games." }},
  "Crashing Footfalls":     { modern:{ tier:"Staple",   archetypes:["Cascade Crash","Living End"],       reason:"Two 4/4 Rhinos cascaded for free." }},
  "Living End":             { modern:{ tier:"Staple",   archetypes:["Living End"],                       reason:"Cascade-enabled mass reanimation." }},
  "Primeval Titan":         { modern:{ tier:"Staple",   archetypes:["Amulet Titan"],                     reason:"Tutors two lands on entry, wins on attack." }},
  "Grief":                  { modern:{ tier:"Staple",   archetypes:["Reanimator","Instant Reanimator"],  reason:"Free discard with evoke enabling combo lines." }},
  "Fury":                   { modern:{ tier:"Staple",   archetypes:["Reanimator","Boros Aggro"],         reason:"Free sweeper with evoke." }},
  "Thoughtseize":           { modern:{ tier:"Staple",   archetypes:["Death's Shadow","Control"],         reason:"Best discard spell in Modern.", pioneer:{ tier:"Staple", archetypes:["The Rock","Rakdos Aggro"], reason:"38% Pioneer — universal hand disruption." }}},
  "Fatal Push":             { modern:{ tier:"Staple",   archetypes:["Death's Shadow","Control"],         reason:"Efficient 1-mana removal.", pioneer:{ tier:"Staple", archetypes:["The Rock","Greasefang Parhelion"], reason:"40% Pioneer — best cheap removal in the format." }}},
  "Orcish Bowmasters":      { modern:{ tier:"Staple",   archetypes:["Reanimator","Control"],             reason:"Punishes card draw while generating board presence.", legacy:{ tier:"Staple", archetypes:["Dimir Tempo","UR Tempo"], reason:"25% Legacy — warps gameplay around card draw." }}},
  "Wrenn and Six":          { modern:{ tier:"Playable", archetypes:["Jund"],                             reason:"Recurs fetchlands, controls small creatures." }},
  "Blood Moon":             { modern:{ tier:"Playable", archetypes:["Mono Red","Boros Ponza"],           reason:"Devastating vs greedy mana bases." }},
  "Goblin Guide":           { modern:{ tier:"Staple",   archetypes:["Burn"],                             reason:"2/2 haste for 1 mana." }},
  "Monastery Swiftspear":   { modern:{ tier:"Staple",   archetypes:["Burn","UR Aggro"],                  reason:"Prowess makes this devastating in spell-heavy decks.", pioneer:{ tier:"Staple", archetypes:["UR Aggro"], reason:"13% Pioneer — aggressive 1-drop." }}},
  "Eidolon of the Great Revel": { modern:{ tier:"Staple", archetypes:["Burn"],                          reason:"Punishes cheap spells — burns opponents faster." }},
  "Ledger Shredder":        { modern:{ tier:"Playable", archetypes:["UR Aggro","Blink"],                 reason:"Grows every time anyone connives.", pioneer:{ tier:"Staple", archetypes:["UR Aggro","Arclight Phoenix"], reason:"Core of UR Aggro — 23% of Pioneer meta." }}},
  "Quantum Riddler":        { modern:{ tier:"Staple",   archetypes:["UR Aggro","Blink"],                 reason:"18% Modern — new threat with flashback 2-for-1.", futureWatch:true, watchReason:"Brand new card already at 18% — ceiling unknown.", standard:{ tier:"Staple", archetypes:["Izzet Control","UR Aggro"], reason:"32% Standard — defining Izzet strategies." }}},

  // LEGACY
  "Force of Will":          { legacy:{ tier:"Staple",   archetypes:["UR Tempo","Dimir Tempo","Control","Show and Tell"], reason:"#1 Legacy card at 54% — format-defining free counterspell." }},
  "Ponder":                 { legacy:{ tier:"Staple",   archetypes:["UR Tempo","Storm","Doomsday"],     reason:"45% — best cantrip in Legacy." }},
  "Force of Negation":      { legacy:{ tier:"Staple",   archetypes:["UR Tempo","Dimir Tempo","Control"], reason:"48% — free counter for noncreature spells." }},
  "Lotus Petal":            { legacy:{ tier:"Staple",   archetypes:["Show and Tell","Storm","Reanimator"], reason:"42% — free mana enabling broken sequences." }},
  "Daze":                   { legacy:{ tier:"Staple",   archetypes:["UR Tempo","Dimir Tempo"],           reason:"30% — free counterspell punishing tapped-out opponents." }},
  "Murktide Regent":        { legacy:{ tier:"Staple",   archetypes:["UR Tempo","Dimir Tempo"],           reason:"29% — cheap flying threat dominating blue tempo." }},
  "Tamiyo, Inquisitive Student": { legacy:{ tier:"Staple", archetypes:["UR Tempo","Control"],           reason:"29% — new planeswalker providing tempo and selection.", futureWatch:true, watchReason:"29% Legacy on a new card — Modern crossover brewing." }},
  "Barrowgoyf":             { legacy:{ tier:"Staple",   archetypes:["Dimir Tempo","UR Tempo"],           reason:"27% — new Lhurgoyf variant growing with graveyard types.", futureWatch:true, watchReason:"27% Legacy already — strong Modern candidate." }},
  "Wasteland":              { legacy:{ tier:"Staple",   archetypes:["UR Tempo","Death and Taxes","Lands"], reason:"52% — destroys nonbasic lands for free." }},
  "Ancient Tomb":           { legacy:{ tier:"Staple",   archetypes:["Artifacts Prison","Show and Tell"], reason:"34% — produces 2 mana at cost of 2 life." }},
  "Dark Ritual":            { legacy:{ tier:"Staple",   archetypes:["Reanimator","Storm"],               reason:"Adds 2 black mana for 1 — explosive acceleration." }},
  "Griselbrand":            { legacy:{ tier:"Staple",   archetypes:["Reanimator","Show and Tell"],       reason:"Drawing 7 cards on entry wins games immediately." }},
  "Show and Tell":          { legacy:{ tier:"Staple",   archetypes:["Show and Tell"],                    reason:"5% meta — puts any permanent into play, typically Emrakul." }},
  "Disruptor Flute":        { legacy:{ tier:"Staple",   archetypes:["Control","Death and Taxes"],        reason:"34% — new hate piece disrupting activated abilities.", futureWatch:true, watchReason:"34% Legacy on a new card — Modern experimentation underway." }},
  "Thassa's Oracle":        { legacy:{ tier:"Playable", archetypes:["Doomsday"],                         reason:"4% meta — win condition in Doomsday combo.", commander:{ tier:"Staple", archetypes:["Blue","Combo"], reason:"Win condition in Thoracle combo decks." }}},

  // PIONEER
  "Otawara, Soaring City":  { pioneer:{ tier:"Staple",  archetypes:["UR Aggro","UW Control"],            reason:"33% — Channel bounce at instant speed." }},
  "Sokenzan, Crucible of Defiance": { pioneer:{ tier:"Staple", archetypes:["UR Aggro","Red Deck Wins"], reason:"33% — Channel creates two 1/1 Spirits with haste." }},
  "Mutavault":              { pioneer:{ tier:"Staple",  archetypes:["UR Aggro","Selesnya Aggro"],         reason:"32% — 2/2 creature land with all creature types." }},
  "Cori-Steel Cutter":      { pioneer:{ tier:"Staple",  archetypes:["UR Aggro","Red Deck Wins"],          reason:"26% — Equipment generating tokens and power.", futureWatch:true, watchReason:"26% Pioneer and rising — strong Modern crossover." }},
  "Sheoldred, the Apocalypse": { pioneer:{ tier:"Staple", archetypes:["The Rock","Greasefang Parhelion"], reason:"28% — drains opponents for drawing cards.", standard:{ tier:"Staple", archetypes:["Dimir Midrange"], reason:"Still powerhouse in Standard." }}},
  "Greasefang, Okiba Boss": { pioneer:{ tier:"Staple",  archetypes:["Greasefang Parhelion"],              reason:"21% meta — reanimates Parhelion II for lethal." }},
  "Parhelion II":           { pioneer:{ tier:"Staple",  archetypes:["Greasefang Parhelion"],              reason:"Generates two 4/4 angels when crewed." }},
  "Abrade":                 { pioneer:{ tier:"Playable", archetypes:["UR Aggro","Rakdos Aggro"],           reason:"26% — artifact destruction or creature removal." }},
  "Duress":                 { pioneer:{ tier:"Playable", archetypes:["The Rock","Greasefang Parhelion"],   reason:"35% — hits noncreature threats." }},
  "Nykthos, Shrine to Nyx": { pioneer:{ tier:"Staple",  archetypes:["Selesnya Aggro","Mono Green"],       reason:"Generates absurd mana in devotion decks." }},
  "Dig Through Time":       { pioneer:{ tier:"Staple",  archetypes:["UR Aggro","UW Control"],             reason:"Delve makes this cost 2 mana to find any two cards." }},
  "Emberheart Challenger":  { pioneer:{ tier:"Staple",  archetypes:["UR Aggro","Red Deck Wins"],          reason:"18% — efficient aggressive red creature." }},
  "Arclight Phoenix":       { pioneer:{ tier:"Staple",  archetypes:["Arclight Phoenix","UR Aggro"],        reason:"Recurs when three instants or sorceries are cast." }},
  "Elvish Mystic":          { pioneer:{ tier:"Staple",  archetypes:["Selesnya Aggro","Mono Green"],        reason:"1-mana accelerant enabling explosive plays." }},
  "Llanowar Elves":         { pioneer:{ tier:"Staple",  archetypes:["Selesnya Aggro","Mono Green"],        reason:"Classic mana accelerant in green devotion.", standard:{ tier:"Staple", archetypes:["Mono Green Aggro","Simic Aggro"], reason:"44% Standard — best 1-mana accelerant available." }}},
  "Lotus Field":            { pioneer:{ tier:"Staple",  archetypes:["Lotus Field"],                       reason:"Core of the Lotus Field combo." }},

  // STANDARD
  "Multiversal Passage":    { standard:{ tier:"Staple",  archetypes:["UR Aggro","Izzet Control","Simic"], reason:"#1 land at 54% — new dual land defining multicolor mana bases.", futureWatch:true, watchReason:"54% Standard — Pioneer crossover potential enormous." }},
  "Spell Snare":            { standard:{ tier:"Staple",  archetypes:["Izzet Control","UR Aggro"],          reason:"47% — counters 2-mana spells for 1." }},
  "Arid Mesa":              { standard:{ tier:"Staple",  archetypes:["Boros Aggro","UR Aggro"],            reason:"42% — fetchland back in Standard." }},
  "Riverpyre Verge":        { standard:{ tier:"Staple",  archetypes:["UR Aggro","Izzet Control"],          reason:"42% — new dual land for blue-red strategies." }},
  "Soul-Guide Lantern":     { standard:{ tier:"Staple",  archetypes:["Control","Midrange","Aggro"],        reason:"66% — universal graveyard hate replacing itself." }},
  "Sear":                   { standard:{ tier:"Staple",  archetypes:["UR Aggro","Izzet Control"],          reason:"34% — efficient burn spell defining red." }},
  "Annul":                  { standard:{ tier:"Staple",  archetypes:["Izzet Control","Simic","UR Aggro"],  reason:"41% — counters artifacts and enchantments for 1." }},
  "Disdainful Stroke":      { standard:{ tier:"Staple",  archetypes:["Izzet Control","Simic"],             reason:"38% — counters spells with mana value 4 or more." }},
  "Spell Pierce":           { standard:{ tier:"Staple",  archetypes:["UR Aggro","Izzet Control"],          reason:"29% — 1-mana counter for noncreature spells." }},
  "Burst Lightning":        { standard:{ tier:"Staple",  archetypes:["UR Aggro","Boros Aggro"],            reason:"27% — scalable burn spell." }},
  "Stock Up":               { standard:{ tier:"Staple",  archetypes:["Izzet Control","Simic"],             reason:"27% — powerful draw spell.", futureWatch:true, watchReason:"27% Standard and rising — Pioneer potential very high." }},
  "Pyroclasm":              { standard:{ tier:"Staple",  archetypes:["Izzet Control"],                     reason:"25% — sweeps x/1s and x/2s for 2 mana." }},
  "Steam Vents":            { standard:{ tier:"Staple",  archetypes:["UR Aggro","Izzet Control"],          reason:"38% — shock land defining blue-red mana bases." }},
  "Spirebluff Canal":       { standard:{ tier:"Staple",  archetypes:["UR Aggro","Izzet Control"],          reason:"30% — fastland enabling consistent UR mana." }},

  // COMMANDER
  "Sol Ring":               { commander:{ tier:"Staple",  archetypes:["Ramp","Artifact"],   reason:"Best mana rock in Commander — goes in every deck." }},
  "Arcane Signet":          { commander:{ tier:"Staple",  archetypes:["Ramp","Artifact"],   reason:"2-mana rock providing your commander's colors." }},
  "Command Tower":          { commander:{ tier:"Staple",  archetypes:["Lands","Multicolor"], reason:"Taps for any color in your commander's identity." }},
  "Swords to Plowshares":   { commander:{ tier:"Staple",  archetypes:["Removal","White"],   reason:"Best white removal — exiles at instant speed for 1." }},
  "Path to Exile":          { commander:{ tier:"Staple",  archetypes:["Removal","White"],   reason:"Exiles a creature, land drawback negligible in Commander." }},
  "Cultivate":              { commander:{ tier:"Staple",  archetypes:["Ramp","Green"],       reason:"Fetches two lands for 3 mana." }},
  "Kodama's Reach":         { commander:{ tier:"Staple",  archetypes:["Ramp","Green"],       reason:"Identical to Cultivate — most green decks play both." }},
  "Rhystic Study":          { commander:{ tier:"Staple",  archetypes:["Card Draw","Blue"],   reason:"Forces opponents to pay 1 or you draw." }},
  "Smothering Tithe":       { commander:{ tier:"Staple",  archetypes:["Ramp","White"],       reason:"Generates treasures unless opponents pay 2." }},
  "Cyclonic Rift":          { commander:{ tier:"Staple",  archetypes:["Blue","Control"],     reason:"One-sided bounce for 7 mana that wins games." }},
  "Demonic Tutor":          { commander:{ tier:"Staple",  archetypes:["Black","Tutor"],      reason:"Unconditional 2-mana tutor." }},
  "Mana Crypt":             { commander:{ tier:"Staple",  archetypes:["Ramp","Artifact"],    reason:"Free 2-mana rock accepted in Commander." }},
  "Fierce Guardianship":    { commander:{ tier:"Staple",  archetypes:["Blue","Control"],     reason:"Free counterspell when you control your commander." }},
  "Jeweled Lotus":          { commander:{ tier:"Staple",  archetypes:["Ramp","Artifact"],    reason:"Casts your commander for free on turn 1." }},
  "Dockside Extortionist":  { commander:{ tier:"Staple",  archetypes:["Red","Ramp"],         reason:"Generates treasures based on opponents' artifacts." }},
  "Esper Sentinel":         { commander:{ tier:"Staple",  archetypes:["White","Card Draw"],  reason:"Tax effect drawing cards — best white early advantage." }},
  "Teferi's Protection":    { commander:{ tier:"Staple",  archetypes:["White","Protection"], reason:"Phases out your permanents until next turn." }},
  "Deflecting Swat":        { commander:{ tier:"Staple",  archetypes:["Red","Control"],      reason:"Free redirect when you control your commander." }},
  "Deadly Rollick":         { commander:{ tier:"Staple",  archetypes:["Black","Removal"],    reason:"Free exile removal when you control your commander." }},
  "Jeska's Will":           { commander:{ tier:"Staple",  archetypes:["Red","Ramp"],         reason:"Generates mana based on commander." }},
  "Mana Drain":             { commander:{ tier:"Staple",  archetypes:["Blue","Control"],     reason:"Hard counter that generates mana." }},

  // VINTAGE
  "Black Lotus":            { vintage:{ tier:"Staple",   archetypes:["Any"],           reason:"Most powerful card ever — produces 3 mana of any color free." }},
  "Ancestral Recall":       { vintage:{ tier:"Staple",   archetypes:["Control","Combo"], reason:"Draws 3 for 1 mana — best card draw ever printed." }},
  "Time Walk":              { vintage:{ tier:"Staple",   archetypes:["Control","Combo"], reason:"Extra turn for 2 mana." }},
  "Mox Sapphire":           { vintage:{ tier:"Staple",   archetypes:["Any"],           reason:"Free blue mana — restricted Power 9." }},
  "Mox Ruby":               { vintage:{ tier:"Staple",   archetypes:["Any"],           reason:"Free red mana — restricted Power 9." }},
  "Mox Pearl":              { vintage:{ tier:"Staple",   archetypes:["Any"],           reason:"Free white mana — restricted Power 9." }},
  "Mox Jet":                { vintage:{ tier:"Staple",   archetypes:["Any"],           reason:"Free black mana — restricted Power 9." }},
  "Mox Emerald":            { vintage:{ tier:"Staple",   archetypes:["Any"],           reason:"Free green mana — restricted Power 9." }},
  "Tinker":                 { vintage:{ tier:"Staple",   archetypes:["Combo"],         reason:"Sacrifices any artifact to tutor Blightsteel Colossus." }},
  "Yawgmoth's Will":        { vintage:{ tier:"Staple",   archetypes:["Storm","Combo"], reason:"Play from graveyard for a turn — restricted." }},
  "Mental Misstep":         { vintage:{ tier:"Staple",   archetypes:["Control"],       reason:"Free counter for 1-mana spells — restricted." }}
};

export function getAnalysis(cardName, format) {
  const entry = CARD_DATA[cardName];
  return (entry && entry[format]) ? entry[format] : null;
}

export function heuristicAnalysis(card, format) {
  const oracle = (card.oracle_text || "").toLowerCase();
  const types  = (card.type_line   || "").toLowerCase();
  const cmc    = card.cmc || 0;
  if (cmc >= 7 && !oracle.includes("cascade") && !oracle.includes("delve") && !oracle.includes("convoke"))
    return { tier:"Bulk", archetypes:[], reason:"High mana cost without cost reduction is too slow." };
  if (oracle.includes("search your library") || oracle.includes("tutor"))
    return { tier:"Playable", archetypes:["Combo","Control"], reason:"Tutors provide consistency." };
  if ((oracle.includes("counter target spell") || oracle.includes("counter target")) && cmc <= 2)
    return { tier:"Fringe", archetypes:["Control","Tempo"], reason:"Cheap counterspells are always relevant." };
  if ((oracle.includes("exile target") || oracle.includes("destroy target")) && cmc <= 2)
    return { tier:"Fringe", archetypes:["Removal","Control"], reason:"Efficient removal is relevant across formats." };
  if (oracle.includes("draw") && oracle.includes("card") && cmc <= 2)
    return { tier:"Fringe", archetypes:["Control","Tempo"], reason:"Cheap card draw has competitive potential." };
  if (types.includes("legendary") && cmc <= 3)
    return { tier:"Fringe", archetypes:["Commander","Midrange"], reason:"Efficient legendary worth evaluating." };
  return { tier:"Bulk", archetypes:[], reason:"No competitive data found for this format." };
}
