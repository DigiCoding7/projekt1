/* Rezeptdaten – Mengen jeweils für die angegebene Portionenzahl (Familie).
   ages: [von, bis] Lebensjahr, season: fr/so/he/wi oder "alle".
   form: teller | schale | glas | blech  – bestimmt die Zeichnung auf der Karte. */
window.REZEPTE = [
{
  id: "birchermueesli", name: "Birchermüesli mit Apfel und Beeren", meal: "Zmorge", ages: [1, 15], time: 10, portions: 4,
  season: ["alle"], form: "schale", col: ["#f4e3c3", "#d52b1e", "#7a3fa0", "#9bc53d"],
  tags: ["vegetarisch", "Schweizer Klassiker", "Vorbereiten am Vorabend"],
  kids: "Süss durch die Früchte statt durch Zucker, cremig und jeden Tag ein bisschen anders.",
  ingr: [[120, "g", "feine Haferflocken"], [300, "ml", "Milch"], [180, "g", "Naturjoghurt"], [2, "", "Äpfel (z. B. Gala)"], [150, "g", "Beeren (frisch oder tiefgekühlt)"], [1, "", "Banane"], [2, "EL", "gemahlene Haselnüsse"], [0.5, "", "Zitrone, Saft"]],
  steps: ["Haferflocken mit Milch mischen und zugedeckt mindestens 30 Minuten oder über Nacht im Kühlschrank quellen lassen.", "Äpfel mit Schale an der Bircherraffel reiben und sofort mit Zitronensaft mischen, damit sie hell bleiben.", "Joghurt, Apfel und zerdrückte Banane unter die Flocken rühren.", "Mit Beeren und gemahlenen Nüssen bestreuen."],
  tip: "Für Kleinkinder Haferflocken extra fein und Nüsse nur gemahlen verwenden. Teenager mögen eine Handvoll Knuspermüesli obendrauf.",
  help: "Ab 3 Jahren: Banane zerdrücken. Ab 6 Jahren: Äpfel raffeln."
},
{
  id: "brot-igel", name: "Znüni-Igel aus Vollkornbrot, Käse und Gurke", meal: "Znüni", ages: [3, 15], time: 10, portions: 4,
  season: ["alle"], form: "teller", col: ["#a86b3c", "#f6c945", "#5fae4e", "#d52b1e"],
  tags: ["vegetarisch", "Pausenbox", "ohne Kochen"],
  kids: "Sieht lustig aus, ist fingerfreundlich und passt in jede Znünibox.",
  ingr: [[4, "Scheiben", "Vollkornbrot"], [120, "g", "Schweizer Hartkäse (z. B. Emmentaler, Gruyère)"], [0.5, "", "Gurke"], [8, "", "Cherrytomaten"], [2, "EL", "Frischkäse"], [4, "", "Rosinen für die Augen"]],
  steps: ["Brot dünn mit Frischkäse bestreichen und halbieren, so dass Halbkreise entstehen.", "Käse in Würfel, Gurke in Stäbchen schneiden.", "Käse und Gurke mit Zahnstochern oder kurzen Spiesschen als Stacheln in eine halbe Gurke oder Birne stecken.", "Brot als Körper daneben legen, Rosinen als Augen setzen. Tomaten halbieren und dazu legen."],
  tip: "Für die Pausenbox ohne Zahnstocher: Käse und Gurke einfach in Reihen auf das Brot legen.",
  help: "Ab 4 Jahren: Igel zusammenstecken. Ab 7 Jahren: Käse würfeln."
},
{
  id: "apfel-hafer-riegel", name: "Apfel-Hafer-Riegel ohne Zuckerzusatz", meal: "Znüni", ages: [3, 15], time: 35, portions: 12,
  season: ["he", "wi"], form: "blech", col: ["#d9a55b", "#c0392b", "#f4e3c3", "#8b5a2b"],
  tags: ["vegetarisch", "Pausenbox", "Vorrat"],
  kids: "Schmeckt wie Guetzli, ist aber aus Hafer, Apfel und Banane.",
  ingr: [[200, "g", "Haferflocken"], [2, "", "reife Bananen"], [1, "", "Apfel"], [60, "g", "Rosinen oder gehackte Datteln"], [2, "EL", "Rapsöl"], [1, "TL", "Zimt"], [40, "g", "gemahlene Mandeln"]],
  steps: ["Ofen auf 180 °C vorheizen, ein kleines Blech mit Backpapier belegen.", "Bananen zerdrücken, Apfel fein raffeln.", "Alle Zutaten gut mischen und etwa 1,5 cm dick auf das Blech streichen.", "20 bis 25 Minuten backen, auskühlen lassen und in Riegel schneiden."],
  tip: "Luftdicht verpackt halten sie 4 Tage, tiefgekühlt einen Monat. Einzeln einfrieren und morgens in die Box legen.",
  help: "Ab 3 Jahren: Bananen zerdrücken und rühren. Ab 8 Jahren: Riegel schneiden."
},
{
  id: "hoernli-ghackets", name: "Hörnli mit Ghackets, Rüebli und Apfelmus", meal: "Zmittag", ages: [1, 15], time: 30, portions: 4,
  season: ["alle"], form: "teller", col: ["#f2d27a", "#8b4a2b", "#f28c28", "#f7e9b8"],
  tags: ["Kinder-Liebling", "Schweizer Klassiker", "Gemüse versteckt"],
  kids: "Das Lieblingsessen vieler Schweizer Kinder. Die Rüebli verschwinden in der Sauce.",
  ingr: [[300, "g", "Hörnli (gern halb Vollkorn)"], [300, "g", "gehacktes Rindfleisch (Schweizer Herkunft)"], [2, "", "Rüebli"], [1, "", "Zwiebel"], [1, "EL", "Rapsöl"], [200, "ml", "Gemüsebouillon, salzarm"], [1, "EL", "Tomatenpüree"], [40, "g", "geriebener Sbrinz oder Parmesan"], [300, "g", "Apfelmus ungesüsst"]],
  steps: ["Zwiebel und Rüebli sehr fein raffeln.", "Fleisch im Öl krümelig anbraten, Zwiebel und Rüebli 3 Minuten mitdünsten.", "Tomatenpüree kurz mitrösten, mit Bouillon ablöschen und 10 Minuten köcheln.", "Hörnli in wenig gesalzenem Wasser al dente kochen und unter das Ghackets mischen.", "Mit Käse bestreuen und mit Apfelmus servieren."],
  tip: "Für Kinder unter 3 Jahren die Portion vor dem Nachwürzen abnehmen, für Kleinkinder kaum salzen.",
  help: "Ab 5 Jahren: Käse reiben (mit Hilfe). Ab 9 Jahren: Fleisch anbraten."
},
{
  id: "gemuese-roesti", name: "Gemüse-Rösti mit Kräuterquark", meal: "Zmittag", ages: [2, 15], time: 35, portions: 4,
  season: ["alle"], form: "teller", col: ["#e8b44c", "#f28c28", "#6aa84f", "#fafafa"],
  tags: ["vegetarisch", "Schweizer Klassiker", "Gemüse versteckt"],
  kids: "Aussen knusprig wie Pommes, innen weich, und der Quark zum Dippen.",
  ingr: [[600, "g", "festkochende Kartoffeln"], [1, "", "Rüebli"], [1, "", "kleine Zucchetti"], [1, "", "Ei"], [2, "EL", "Mehl"], [2, "EL", "Rapsöl"], [250, "g", "Halbfettquark"], [3, "EL", "Milch"], [1, "Bund", "Schnittlauch"]],
  steps: ["Kartoffeln schälen, mit Rüebli und Zucchetti grob raffeln. Zucchetti in einem Tuch gut auspressen.", "Mit Ei und Mehl mischen, wenig salzen.", "Im Öl kleine Röstitaler bei mittlerer Hitze pro Seite 4 bis 5 Minuten goldbraun braten.", "Quark mit Milch glatt rühren, Schnittlauch fein schneiden und untermischen."],
  tip: "Kleine Taler sind leichter zu wenden und passen besser in Kinderhände als eine grosse Rösti.",
  help: "Ab 4 Jahren: Schnittlauch mit der Kinderschere schneiden. Ab 8 Jahren: raffeln."
},
{
  id: "ofen-fischstaebli", name: "Ofen-Fischstäbli mit Kartoffelschnitz", meal: "Zmittag", ages: [1, 15], time: 40, portions: 4,
  season: ["alle"], form: "teller", col: ["#e0a64a", "#f5e1a4", "#9bc53d", "#fafafa"],
  tags: ["Kinder-Liebling", "Fisch"],
  kids: "Knusprig wie gekauft, aber mit ganzem Fischfilet und ohne Fritteuse.",
  ingr: [[400, "g", "Fischfilet ohne Gräten (Egli, Kabeljau oder Saibling, MSC/ASC)"], [700, "g", "Kartoffeln"], [1, "", "Ei"], [60, "g", "Paniermehl, gern Vollkorn"], [2, "EL", "Mehl"], [3, "EL", "Rapsöl"], [150, "g", "Naturjoghurt"], [0.5, "", "Zitrone"], [1, "", "Gurke"]],
  steps: ["Ofen auf 220 °C vorheizen. Kartoffeln in Schnitze schneiden, mit 2 EL Öl mischen und 15 Minuten backen.", "Fisch in Stäbchen schneiden, nochmals auf Gräten prüfen.", "Nacheinander in Mehl, verquirltem Ei und Paniermehl wenden.", "Fisch zu den Kartoffeln legen, mit restlichem Öl beträufeln und 12 bis 15 Minuten backen.", "Joghurt mit Zitronensaft verrühren, Gurke in Stäbchen schneiden."],
  tip: "Fisch 1 bis 2 Mal pro Woche ist ideal. Für Kleinkinder Stäbli zerteilen und mit den Fingern nochmals auf Gräten prüfen.",
  help: "Ab 4 Jahren: panieren (Hände danach gut waschen)."
},
{
  id: "poulet-knusperstreifen", name: "Knusper-Pouletstreifen mit Joghurt-Dip", meal: "Znacht", ages: [2, 15], time: 30, portions: 4,
  season: ["alle"], form: "teller", col: ["#e2a84a", "#f6d38a", "#d52b1e", "#9bc53d"],
  tags: ["Kinder-Liebling", "Fingerfood"],
  kids: "Wie Chicken Nuggets, aber aus dem Ofen und mit Cornflakes-Kruste.",
  ingr: [[500, "g", "Pouletbrust (Schweizer Herkunft)"], [80, "g", "ungezuckerte Cornflakes"], [1, "", "Ei"], [1, "TL", "Paprika mild"], [2, "EL", "Rapsöl"], [180, "g", "Naturjoghurt"], [1, "TL", "Senf mild"], [2, "", "Peperoni rot und gelb"]],
  steps: ["Ofen auf 200 °C vorheizen.", "Cornflakes in einem Beutel mit dem Wallholz zerbröseln und mit Paprika mischen.", "Poulet in Streifen schneiden, durch das verquirlte Ei ziehen und in den Bröseln wenden.", "Auf ein Blech legen, mit Öl beträufeln und 15 bis 18 Minuten backen, bis sie innen nicht mehr rosa sind.", "Joghurt mit Senf verrühren, Peperoni in Streifen dazu servieren."],
  tip: "Mit Ofengemüse oder einem Rüeblisalat wird daraus eine ganze Mahlzeit.",
  help: "Ab 3 Jahren: Cornflakes zerbröseln. Das macht allen Spass."
},
{
  id: "blechpizza", name: "Vollkorn-Blechpizza mit Gemüsegesichtern", meal: "Znacht", ages: [3, 15], time: 60, portions: 4,
  season: ["so", "he"], form: "blech", col: ["#d9a55b", "#d52b1e", "#f6f0d0", "#5fae4e"],
  tags: ["Kinder-Liebling", "vegetarisch", "Kochen mit Kindern"],
  kids: "Jedes Kind belegt sein eigenes Stück und macht ein Gesicht daraus.",
  ingr: [[250, "g", "Mehl, halb Vollkorn"], [1, "TL", "Trockenhefe"], [150, "ml", "lauwarmes Wasser"], [2, "EL", "Olivenöl"], [200, "g", "passierte Tomaten"], [1, "TL", "Oregano"], [200, "g", "Mozzarella"], [1, "", "Peperoni"], [1, "", "Zucchetti"], [100, "g", "Champignons"], [8, "", "Oliven ohne Stein"]],
  steps: ["Mehl, Hefe, wenig Salz, Wasser und Öl zu einem glatten Teig kneten und zugedeckt 40 Minuten gehen lassen.", "Ofen auf 230 °C vorheizen, Teig auf dem Blech auswallen.", "Tomaten mit Oregano mischen und aufstreichen, Mozzarella zerzupfen und verteilen.", "Gemüse in Scheiben und Streifen schneiden und als Gesichter auflegen.", "15 bis 18 Minuten backen."],
  tip: "Wer es eilig hat, nimmt einen gekauften Kuchenteig. Oliven für Kinder unter 4 Jahren vierteln.",
  help: "Ab 3 Jahren: belegen. Ab 6 Jahren: Teig kneten."
},
{
  id: "kuerbisrisotto", name: "Kürbisrisotto nach Tessiner Art", meal: "Zmittag", ages: [1, 15], time: 35, portions: 4,
  season: ["he", "wi"], form: "teller", col: ["#f2a03d", "#f7e3a3", "#e07b22", "#6aa84f"],
  tags: ["vegetarisch", "Saison"],
  kids: "Orange, cremig und mild. Der Kürbis schmeckt fast süss.",
  ingr: [[300, "g", "Risottoreis (z. B. aus dem Tessin)"], [400, "g", "Kürbis (Butternuss oder Hokkaido)"], [1, "", "Zwiebel"], [1, "EL", "Butter"], [1, "l", "Gemüsebouillon, salzarm"], [40, "g", "geriebener Sbrinz"], [2, "EL", "Kürbiskerne"]],
  steps: ["Kürbis in kleine Würfel, Zwiebel fein hacken.", "Zwiebel in Butter andünsten, Reis und Kürbis dazugeben und kurz mitdünsten.", "Nach und nach heisse Bouillon zugeben und unter Rühren etwa 18 Minuten köcheln.", "Käse unterrühren, Kürbiskerne geröstet darüberstreuen."],
  tip: "Für Kleinkinder Kürbiskerne weglassen oder fein mahlen.",
  help: "Ab 6 Jahren: Bouillon schöpfeln und rühren."
},
{
  id: "gerstensuppe", name: "Bündner Gerstensuppe mit viel Gemüse", meal: "Znacht", ages: [2, 15], time: 60, portions: 4,
  season: ["he", "wi"], form: "schale", col: ["#efe0b9", "#f28c28", "#6aa84f", "#c97a5a"],
  tags: ["Schweizer Klassiker", "Vorbereiten", "Saison"],
  kids: "Warm, sämig und mit kleinen Gerstenkörnern, die Kinder gern löffeln.",
  ingr: [[100, "g", "Rollgerste"], [2, "", "Rüebli"], [1, "Stück", "Lauch"], [0.25, "", "Knollensellerie"], [1, "", "Kartoffel"], [60, "g", "Bündnerfleisch oder Rohschinken, gewürfelt (optional)"], [1.5, "l", "Gemüsebouillon, salzarm"], [100, "ml", "Milch oder Halbrahm"]],
  steps: ["Gerste in einem Sieb gut spülen.", "Gemüse und Kartoffel in kleine Würfel schneiden.", "Gemüse kurz andünsten, Gerste und Bouillon dazugeben und 45 Minuten köcheln.", "Fleischwürfel die letzten 10 Minuten mitkochen, mit Milch verfeinern."],
  tip: "Die Suppe wird am zweiten Tag noch besser. Vegetarisch einfach ohne Fleisch kochen.",
  help: "Ab 7 Jahren: Gemüse würfeln mit einem Kindermesser."
},
{
  id: "linsen-bolognese", name: "Linsen-Bolognese mit Spaghetti", meal: "Zmittag", ages: [1, 15], time: 35, portions: 4,
  season: ["alle"], form: "teller", col: ["#f2d27a", "#b23a2a", "#7a4a2b", "#6aa84f"],
  tags: ["vegetarisch", "Gemüse versteckt", "günstig"],
  kids: "Sieht aus und schmeckt fast wie die klassische Bolognese.",
  ingr: [[300, "g", "Spaghetti, gern Vollkorn"], [120, "g", "rote Linsen"], [1, "", "Zwiebel"], [1, "", "Rüebli"], [0.25, "", "Knollensellerie"], [500, "g", "passierte Tomaten"], [1, "EL", "Olivenöl"], [300, "ml", "Wasser"], [30, "g", "geriebener Sbrinz"]],
  steps: ["Zwiebel, Rüebli und Sellerie fein raffeln und im Öl andünsten.", "Linsen spülen, mit Tomaten und Wasser dazugeben und 15 bis 20 Minuten köcheln, bis sie zerfallen.", "Spaghetti al dente kochen.", "Sauce wenig würzen und mit Käse servieren."],
  tip: "Rote Linsen brauchen kein Einweichen und zerfallen ganz. Wer mag, mischt halb Linsen, halb Ghackets.",
  help: "Ab 5 Jahren: Linsen abmessen und spülen."
},
{
  id: "polentaschnitten", name: "Polenta-Schnitten mit Tomatensauce", meal: "Znacht", ages: [1, 15], time: 40, portions: 4,
  season: ["alle"], form: "teller", col: ["#f4c542", "#d52b1e", "#6aa84f", "#fafafa"],
  tags: ["vegetarisch", "Tessin", "Fingerfood"],
  kids: "Gelbe Schnitten zum Selberessen, aussen knusprig gebraten.",
  ingr: [[200, "g", "Bramata oder feiner Maisgriess"], [800, "ml", "Gemüsebouillon, salzarm"], [30, "g", "Sbrinz"], [1, "EL", "Butter"], [400, "g", "gehackte Tomaten (Dose)"], [1, "", "Zwiebel"], [1, "EL", "Olivenöl"], [1, "Zweig", "Basilikum"]],
  steps: ["Bouillon aufkochen, Mais unter Rühren einrieseln lassen und nach Packung köcheln.", "Käse und Butter unterrühren, 2 cm dick in eine Form streichen und auskühlen lassen.", "Zwiebel andünsten, Tomaten dazugeben und 15 Minuten köcheln, Basilikum zufügen.", "Polenta in Schnitten schneiden und im Öl beidseitig goldbraun braten."],
  tip: "Polenta am Vortag kochen, dann ist das Znacht in 15 Minuten fertig.",
  help: "Ab 5 Jahren: Formen ausstechen statt Schnitten schneiden."
},
{
  id: "poulet-geschnetzeltes", name: "Poulet-Geschnetzeltes mit Champignons und Nüdeli", meal: "Zmittag", ages: [4, 15], time: 30, portions: 4,
  season: ["alle"], form: "teller", col: ["#f3e2b3", "#e8d3a2", "#a0794f", "#6aa84f"],
  tags: ["Schweizer Klassiker", "leichter"],
  kids: "Milde Rahmsauce, zarte Pouletstücke und Nüdeli, die sich gut auf die Gabel schaufeln lassen.",
  ingr: [[450, "g", "Pouletbrust"], [250, "g", "Champignons"], [1, "", "Zwiebel"], [1, "EL", "Rapsöl"], [200, "ml", "Gemüsebouillon"], [150, "ml", "Halbrahm"], [1, "TL", "Maizena"], [300, "g", "Nüdeli"], [300, "g", "Erbsen (tiefgekühlt)"], [0.5, "Bund", "Petersilie"]],
  steps: ["Poulet in feine Streifen, Champignons in Scheiben schneiden.", "Poulet portionenweise im Öl kurz anbraten und herausnehmen.", "Zwiebel und Champignons dünsten, mit Bouillon ablöschen, Halbrahm mit Maizena verrührt dazugeben und kurz köcheln.", "Poulet wieder dazugeben und nur noch erwärmen.", "Nüdeli kochen, Erbsen die letzten 3 Minuten mitkochen. Mit Petersilie servieren."],
  tip: "Halbrahm statt Vollrahm spart Fett, die Sauce bleibt trotzdem cremig.",
  help: "Ab 6 Jahren: Champignons mit dem Eierschneider schneiden."
},
{
  id: "aelplermagronen", name: "Älplermagronen mit Gemüse und Apfelmus", meal: "Znacht", ages: [2, 15], time: 35, portions: 4,
  season: ["he", "wi"], form: "teller", col: ["#f2d27a", "#f6e7a8", "#c9a227", "#e89a70"],
  tags: ["Schweizer Klassiker", "vegetarisch", "leichter"],
  kids: "Käsige Teigwaren mit Kartoffeln, dazu das süsse Apfelmus.",
  ingr: [[250, "g", "Magronen"], [300, "g", "Kartoffeln"], [1, "Stück", "Lauch"], [150, "g", "Broccoli"], [200, "ml", "Milch"], [100, "g", "Bergkäse, gerieben"], [1, "", "Zwiebel"], [1, "EL", "Butter"], [300, "g", "Apfelmus ungesüsst"]],
  steps: ["Kartoffeln in Würfel schneiden, mit den Magronen in leicht gesalzenem Wasser kochen.", "Lauch in Ringe, Broccoli in kleine Röschen schneiden und die letzten 5 Minuten mitkochen.", "Abgiessen, Milch und Käse dazugeben und unter Rühren schmelzen lassen.", "Zwiebel in Ringen in Butter goldbraun braten und darüber verteilen. Mit Apfelmus servieren."],
  tip: "Weniger Käse und Rahm als im Originalrezept, dafür Lauch und Broccoli. Der Geschmack bleibt typisch.",
  help: "Ab 5 Jahren: Broccoli in Röschen zupfen."
},
{
  id: "teen-bowl", name: "Power-Bowl mit Quinoa, Poulet oder Kichererbsen", meal: "Zmittag", ages: [10, 15], time: 30, portions: 4,
  season: ["fr", "so"], form: "schale", col: ["#efe0b9", "#6aa84f", "#f28c28", "#d52b1e"],
  tags: ["für Teenager", "Selber kochen", "Sport"],
  kids: "Sieht aus wie im Trend-Restaurant, jeder stellt sich seine Schale selbst zusammen.",
  ingr: [[200, "g", "Quinoa oder Reis"], [300, "g", "Pouletbrust oder 1 Dose Kichererbsen"], [150, "g", "Edamame (tiefgekühlt)"], [2, "", "Rüebli"], [0.5, "", "Gurke"], [1, "", "Avocado"], [3, "EL", "Sojasauce, salzreduziert"], [1, "EL", "Honig"], [1, "EL", "Sesam"], [1, "EL", "Rapsöl"]],
  steps: ["Quinoa spülen und nach Packung kochen.", "Poulet in Würfel schneiden und im Öl braten, oder Kichererbsen abspülen und knusprig rösten.", "Sojasauce mit Honig verrühren und das Poulet oder die Kichererbsen darin glasieren.", "Edamame kurz kochen, Rüebli raffeln, Gurke und Avocado schneiden.", "Alles in Schalen anrichten und mit Sesam bestreuen."],
  tip: "Gut für Teenager im Wachstum und nach dem Sport: Eiweiss, Kohlenhydrate und viel Gemüse in einer Schale. Lässt sich als Lunch mitnehmen.",
  help: "Ab 11 Jahren: kann das ganze Rezept selbstständig kochen."
},
{
  id: "burger", name: "Hausgemachte Burger mit Ofengemüse", meal: "Znacht", ages: [6, 15], time: 45, portions: 4,
  season: ["so", "he"], form: "teller", col: ["#c98b4a", "#7a3b22", "#5fae4e", "#d52b1e"],
  tags: ["Kinder-Liebling", "für Teenager", "Wochenende"],
  kids: "Burger zu Hause, jeder belegt seinen selbst. Ofen-Schnitze statt Pommes.",
  ingr: [[400, "g", "gehacktes Rindfleisch"], [4, "", "Vollkorn-Burgerbrötli"], [1, "", "Ei"], [2, "EL", "Paniermehl"], [600, "g", "Kartoffeln und Süsskartoffeln"], [2, "", "Tomaten"], [4, "Blätter", "Kopfsalat"], [4, "Scheiben", "Raclettekäse"], [2, "EL", "Rapsöl"], [3, "EL", "Joghurt-Senf-Sauce"]],
  steps: ["Ofen auf 220 °C vorheizen, Kartoffeln in Schnitze schneiden, mit Öl mischen und 30 Minuten backen.", "Fleisch mit Ei und Paniermehl mischen, 4 flache Burger formen.", "In der Bratpfanne pro Seite 4 Minuten braten, die letzte Minute den Käse darauflegen.", "Brötli kurz rösten und mit Salat, Tomaten, Burger und Sauce belegen."],
  tip: "Vegetarisch: Burger aus Kichererbsen oder Linsen formen. Hackfleisch immer ganz durchbraten.",
  help: "Ab 6 Jahren: Burger formen. Ab 12 Jahren: braten."
},
{
  id: "hummus-wraps", name: "Wraps mit Hummus und knackigem Gemüse", meal: "Zmittag", ages: [5, 15], time: 15, portions: 4,
  season: ["fr", "so"], form: "teller", col: ["#efe0b9", "#d6b86a", "#6aa84f", "#f28c28"],
  tags: ["vegetarisch", "Pausenbox", "ohne Kochen"],
  kids: "Zum Selberrollen, lässt sich gut in die Schule mitnehmen.",
  ingr: [[4, "", "Vollkorn-Tortillas"], [1, "Dose", "Kichererbsen"], [2, "EL", "Tahini (Sesampaste)"], [1, "", "Zitrone"], [2, "", "Rüebli"], [1, "", "Peperoni"], [0.5, "", "Gurke"], [100, "g", "Feta oder Hüttenkäse"], [1, "Handvoll", "Salat"]],
  steps: ["Kichererbsen abspülen und mit Tahini, Zitronensaft und 3 EL Wasser fein pürieren.", "Gemüse in feine Streifen schneiden oder raffeln.", "Tortillas mit Hummus bestreichen, Gemüse, Käse und Salat darauflegen.", "Satt aufrollen, halbieren und für unterwegs in Butterbrotpapier wickeln."],
  tip: "Hummus hält im Kühlschrank 3 bis 4 Tage. Auch als Dip zum Znüni.",
  help: "Ab 5 Jahren: bestreichen und rollen. Ab 9 Jahren: pürieren."
},
{
  id: "gemuesewaffeln", name: "Zucchetti-Käse-Waffeln", meal: "Znacht", ages: [2, 15], time: 30, portions: 4,
  season: ["so"], form: "teller", col: ["#e7b955", "#6aa84f", "#f6e7a8", "#d52b1e"],
  tags: ["vegetarisch", "Gemüse versteckt", "Fingerfood"],
  kids: "Waffeln zum Znacht! Das Gemüse merkt fast niemand.",
  ingr: [[2, "", "Zucchetti"], [200, "g", "Mehl, halb Vollkorn"], [2, "", "Eier"], [250, "ml", "Milch"], [80, "g", "geriebener Käse"], [1, "TL", "Backpulver"], [1, "EL", "Rapsöl"], [200, "g", "Kräuterquark"]],
  steps: ["Zucchetti fein raffeln und gut ausdrücken.", "Mehl, Backpulver, Eier und Milch zu einem glatten Teig rühren.", "Zucchetti und Käse untermischen.", "Im geölten Waffeleisen portionenweise goldbraun backen. Mit Quark und Tomaten servieren."],
  tip: "Übrige Waffeln einfrieren und im Toaster aufknuspern.",
  help: "Ab 4 Jahren: Teig rühren. Ab 8 Jahren: Waffeleisen mit Hilfe."
},
{
  id: "fotzelschnitten", name: "Fotzelschnitten mit Beerenkompott", meal: "Zvieri", ages: [2, 15], time: 20, portions: 4,
  season: ["alle"], form: "teller", col: ["#e8b44c", "#7a3fa0", "#d52b1e", "#f6e7a8"],
  tags: ["Kinder-Liebling", "Resten verwerten", "Schweizer Klassiker"],
  kids: "Süss und warm, und es ist eigentlich nur altes Brot mit Ei.",
  ingr: [[8, "Scheiben", "Zopf oder Vollkornbrot vom Vortag"], [2, "", "Eier"], [250, "ml", "Milch"], [1, "TL", "Zimt"], [1, "EL", "Butter"], [300, "g", "Beeren (tiefgekühlt)"], [1, "TL", "Maizena"]],
  steps: ["Eier, Milch und Zimt verquirlen.", "Brotscheiben kurz darin wenden.", "In Butter bei mittlerer Hitze beidseitig goldbraun braten.", "Beeren mit 2 EL Wasser aufkochen, mit angerührtem Maizena binden und dazu servieren."],
  tip: "Kein Zucker nötig: Das Kompott bringt die Süsse. Für Grosse etwas Zimtzucker dazu.",
  help: "Ab 3 Jahren: Eier verquirlen. Ab 7 Jahren: Brot wenden."
},
{
  id: "rueebli-muffins", name: "Rüebli-Muffins mit weniger Zucker", meal: "Zvieri", ages: [2, 15], time: 40, portions: 12,
  season: ["alle"], form: "blech", col: ["#f28c28", "#d9a55b", "#fafafa", "#6aa84f"],
  tags: ["Schweizer Klassiker", "Backen", "Geburtstag"],
  kids: "Wie die Aargauer Rüeblitorte, aber klein, saftig und zum Mitnehmen.",
  ingr: [[250, "g", "Rüebli"], [150, "g", "gemahlene Mandeln oder Haselnüsse"], [150, "g", "Mehl, halb Vollkorn"], [80, "g", "Zucker"], [3, "", "Eier"], [80, "ml", "Rapsöl"], [1, "TL", "Backpulver"], [1, "TL", "Zimt"], [150, "g", "Frischkäse"]],
  steps: ["Ofen auf 180 °C vorheizen, Muffinblech mit Förmchen auslegen.", "Rüebli fein raffeln.", "Eier mit Zucker schaumig rühren, Öl dazugeben.", "Mandeln, Mehl, Backpulver, Zimt und Rüebli unterheben.", "In die Förmchen füllen und 22 bis 25 Minuten backen. Ausgekühlt mit wenig Frischkäse verzieren."],
  tip: "Mit 80 g Zucker statt der üblichen 250 g sind sie noch immer süss genug.",
  help: "Ab 4 Jahren: Förmchen füllen und verzieren."
},
{
  id: "fruchtspiessli", name: "Fruchtspiessli mit Vanillequark-Dip", meal: "Zvieri", ages: [2, 15], time: 10, portions: 4,
  season: ["so", "he"], form: "teller", col: ["#d52b1e", "#f4c542", "#6aa84f", "#f28c28"],
  tags: ["vegetarisch", "ohne Kochen", "Geburtstag"],
  kids: "Bunt, zum Selberstecken, und der Dip schmeckt wie Dessert.",
  ingr: [[250, "g", "Erdbeeren oder Aprikosen (je nach Saison)"], [2, "", "Äpfel oder Birnen"], [200, "g", "Trauben ohne Kerne"], [1, "", "Banane"], [250, "g", "Halbfettquark"], [100, "ml", "Milch"], [0.5, "", "Vanilleschote oder 1 TL Vanillezucker"]],
  steps: ["Früchte waschen und in mundgerechte Stücke schneiden. Trauben längs halbieren.", "Abwechselnd auf Spiesschen stecken.", "Quark mit Milch und Vanille glatt rühren."],
  tip: "Für Kinder unter 4 Jahren Trauben vierteln und statt Spiessen eine Schale nehmen.",
  help: "Ab 3 Jahren: Spiessli stecken. Ab 6 Jahren: Banane und Erdbeeren schneiden."
},
{
  id: "beeren-smoothie", name: "Beeren-Smoothie mit Joghurt und Hafer", meal: "Zvieri", ages: [1, 15], time: 5, portions: 4,
  season: ["alle"], form: "glas", col: ["#c2185b", "#f8bbd0", "#7a3fa0", "#9bc53d"],
  tags: ["vegetarisch", "schnell"],
  kids: "Pinke Farbe, mit Röhrli, schmeckt wie Glace.",
  ingr: [[250, "g", "Beeren (tiefgekühlt)"], [1, "", "Banane"], [250, "g", "Naturjoghurt"], [300, "ml", "Milch"], [2, "EL", "Haferflocken"]],
  steps: ["Alle Zutaten in den Mixer geben.", "Fein pürieren und sofort trinken."],
  tip: "Ein Smoothie ist eine Zwischenmahlzeit, kein Durstlöscher. Zum Trinken gibt es Wasser.",
  help: "Ab 3 Jahren: Zutaten einfüllen und Knopf drücken (mit Aufsicht)."
},
{
  id: "joghurt-glace", name: "Joghurt-Glace am Stiel mit Früchten", meal: "Zvieri", ages: [2, 15], time: 10, portions: 6,
  season: ["so"], form: "glas", col: ["#f8e1e7", "#d52b1e", "#f4c542", "#6aa84f"],
  tags: ["Sommer", "ohne Kochen", "Kinder-Liebling"],
  kids: "Glace aus dem eigenen Tiefkühler, so bunt wie man will.",
  ingr: [[400, "g", "Naturjoghurt"], [200, "g", "Erdbeeren, Aprikosen oder Pfirsiche"], [1, "", "reife Banane"], [1, "TL", "Honig (erst ab 1 Jahr)"]],
  steps: ["Früchte mit Banane und Honig pürieren.", "Abwechselnd mit Joghurt in Glaceformen schichten.", "Stiele einstecken und mindestens 5 Stunden tiefkühlen."],
  tip: "Form kurz unter warmes Wasser halten, dann löst sich die Glace leicht.",
  help: "Ab 3 Jahren: Formen füllen."
}
];

/* Saisonkalender Schweiz: Gemüse und Früchte aus Schweizer Anbau, Freiland oder Lager (gerundet). */
window.SAISON = {
  fr: { name: "Frühling", months: [3, 4, 5], items: ["Spinat", "Radiesli", "Bärlauch", "Rhabarber", "Spargel", "Kohlrabi", "Kopfsalat", "Erdbeeren (ab Mai)", "Lageräpfel"] },
  so: { name: "Sommer", months: [6, 7, 8], items: ["Erdbeeren", "Kirschen", "Aprikosen aus dem Wallis", "Himbeeren", "Heidelbeeren", "Zucchetti", "Tomaten", "Gurken", "Peperoni", "Bohnen", "Mais"] },
  he: { name: "Herbst", months: [9, 10, 11], items: ["Äpfel", "Birnen", "Zwetschgen", "Trauben", "Kürbis", "Marroni", "Randen", "Lauch", "Broccoli", "Fenchel"] },
  wi: { name: "Winter", months: [12, 1, 2], items: ["Rüebli", "Kartoffeln", "Lauch", "Rosenkohl", "Federkohl", "Knollensellerie", "Nüsslisalat", "Chicorée", "Lageräpfel und -birnen"] }
};

/* Ampel: grün = oft essen, rot = in kleinen Mengen (nötig) oder selten.
   [Lebensmittel, was drin steckt, wofür der Körper es braucht] */
window.AMPEL = {
  gruen: [
    ["Gemüse (Rüebli, Peperoni, Broccoli, Spinat)", "Vitamin C, Vitamin A, Folsäure, Ballaststoffe", "Abwehrkräfte, Augen, Zellwachstum, gute Verdauung"],
    ["Früchte (Äpfel, Beeren, Orangen)", "Vitamin C, Kalium, sekundäre Pflanzenstoffe", "Abwehrkräfte, Muskeln und Nerven, hilft Eisen aufzunehmen"],
    ["Vollkornbrot, Haferflocken, Vollkorn-Teigwaren", "Ballaststoffe, B-Vitamine, Magnesium, Eisen", "Lange satt, Energie für Schule und Sport, Konzentration"],
    ["Kartoffeln", "Vitamin C, Kalium, Stärke", "Energie, Muskeln"],
    ["Hülsenfrüchte (Linsen, Kichererbsen, Bohnen)", "Pflanzliches Eiweiss, Eisen, Zink, Ballaststoffe", "Muskeln und Wachstum, Blutbildung"],
    ["Milch, Joghurt, Quark", "Kalzium, Eiweiss, Vitamin B2 und B12", "Starke Knochen und Zähne im Wachstum"],
    ["Fisch (1 Mal pro Woche)", "Omega-3-Fettsäuren, Jod, Vitamin D", "Gehirn und Augen, Schilddrüse, Knochen"],
    ["Wasser und ungesüsster Tee", "Flüssigkeit ohne Zucker", "Konzentration, Kreislauf, Temperatur"]
  ],
  rotKlein: [
    ["Fleisch und Wurst", "Eisen, Zink, Vitamin B12, Eiweiss", "Blutbildung und Wachstum. Aber: Wurst hat viel Salz und Fett. 2 bis 3 Mal pro Woche reicht."],
    ["Käse", "Viel Kalzium und Eiweiss", "Knochen. Aber: viel Fett und Salz, darum etwa 1 Portion am Tag."],
    ["Butter und Rahm", "Vitamin A und D", "Augen und Knochen. Aber: gesättigte Fette, dünn bestreichen."],
    ["Öle und Nüsse", "Vitamin E, gesunde Fette, Omega-3 (Rapsöl, Baumnüsse)", "Zellschutz, Gehirn. Aber: sehr viel Energie, 2 bis 3 Löffel Öl und eine Handvoll Nüsse pro Tag."],
    ["Eier", "Eiweiss, Vitamin D, Vitamin B12", "Muskeln, Knochen. 2 bis 3 Eier pro Woche sind gut."],
    ["Weissbrot, Zopf, Gipfeli", "Energie, wenig Ballaststoffe", "Gut für das Sonntagszmorge, im Alltag lieber Vollkorn."]
  ],
  rotSelten: [
    ["Süssigkeiten, Schokolade, Glace", "Viel Zucker, kaum Vitamine", "Schadet den Zähnen. Eine kleine Portion am Tag ist okay, nicht als Belohnung."],
    ["Süssgetränke, Eistee, Sirup", "Viel Zucker in flüssiger Form", "Macht nicht satt und schadet den Zähnen. Lieber Wasser mit Zitronenscheiben."],
    ["Chips, Pommes, Fast Food", "Viel Fett und Salz", "Wenig Nährstoffe für viel Energie. Selten, und dann mit Salat dazu."],
    ["Energydrinks", "Koffein und Zucker", "Für Kinder und Jugendliche nicht geeignet."]
  ]
};

/* Fester Wochenplan für 12-Jährige. Jeder Eintrag: [Text mit Menge, Ampel g/r, Rezept-ID oder ""] */
window.PLAN12 = [
  ["Montag", [
    ["Birchermüesli, 1 grosse Schale (ca. 300 g)", "g", "birchermueesli"],
    ["1 Apfel und 1 Vollkornbrötli mit 30 g Käse", "g", ""],
    ["Hörnli mit Ghackets, 1 grosser Teller, und Rüeblisalat", "g", "hoernli-ghackets"],
    ["Naturjoghurt (180 g) mit einer Handvoll Beeren", "g", ""],
    ["Gemüse-Rösti mit Kräuterquark, Nüsslisalat", "g", "gemuese-roesti"]]],
  ["Dienstag", [
    ["2 Scheiben Vollkornbrot, dünn Butter, 1 Scheibe Käse, 2 dl Milch", "g", ""],
    ["Rüebli- und Gurkenstängel, 2 Vollkorn-Darvida", "g", ""],
    ["Power-Bowl mit Poulet, 1 grosse Schale", "g", "teen-bowl"],
    ["1 Banane und eine Handvoll Baumnüsse", "g", ""],
    ["Linsen-Bolognese mit Vollkorn-Spaghetti", "g", "linsen-bolognese"]]],
  ["Mittwoch", [
    ["Haferbrei mit Milch, geraffeltem Apfel und Zimt", "g", ""],
    ["Apfel-Hafer-Riegel und 1 Birne", "g", "apfel-hafer-riegel"],
    ["Wraps mit Hummus und Gemüse, 2 Stück", "g", "hummus-wraps"],
    ["Fruchtspiessli mit Vanillequark", "g", "fruchtspiessli"],
    ["Bündner Gerstensuppe, 2 Teller, 1 Scheibe Vollkornbrot", "g", "gerstensuppe"]]],
  ["Donnerstag", [
    ["Birchermüesli mit Clementine", "g", "birchermueesli"],
    ["Vollkornbrot mit Frischkäse und Gurke", "g", ""],
    ["Ofen-Fischstäbli (ca. 120 g Fisch) mit Kartoffelschnitz und Gurken-Dip", "g", "ofen-fischstaebli"],
    ["Beeren-Smoothie, 1 grosses Glas", "g", "beeren-smoothie"],
    ["Polenta-Schnitten mit Tomatensauce, Salat", "g", "polentaschnitten"]]],
  ["Freitag", [
    ["Joghurt (180 g) mit 4 EL Müesli und Früchten", "g", ""],
    ["Znüni-Igel aus Vollkornbrot, Käse und Gurke", "g", "brot-igel"],
    ["Kürbisrisotto, 1 grosser Teller, Kürbiskerne, Salat", "g", "kuerbisrisotto"],
    ["Kohlrabi-Stäbli mit Quark-Dip", "g", ""],
    ["Vollkorn-Blechpizza mit Gemüse, 2 Stück, Rohkost", "g", "blechpizza"]]],
  ["Samstag", [
    ["Rührei aus 2 Eiern, 1 Vollkorntoast, Tomaten", "g", ""],
    ["1 Apfel", "g", ""],
    ["Älplermagronen mit Gemüse und Apfelmus", "g", "aelplermagronen"],
    ["1 Rüebli-Muffin und 2 dl Milch", "r", "rueebli-muffins"],
    ["Zucchetti-Käse-Waffeln mit Kräuterquark", "g", "gemuesewaffeln"]]],
  ["Sonntag", [
    ["Sonntagszopf mit Butter und Konfitüre, 1 Ei, Früchte, 2 dl Milch", "r", ""],
    ["Kein Znüni nötig nach dem späten Zmorge", "g", ""],
    ["Hausgemachter Burger mit Ofengemüse, Salat", "r", "burger"],
    ["Fotzelschnitten mit Beerenkompott", "g", "fotzelschnitten"],
    ["Plättli: Vollkornbrot, Käse, Rohkost, Früchte", "g", ""]]]
];

/* Bayerische Küche für Jugendliche (12–15 Jahre): Klassiker, die Teenager mögen, gesünder gekocht. */
window.REZEPTE.push(
{
  id: "obatzda-brezn", name: "Obatzda light mit Vollkorn-Brezn und Radieserl", meal: "Zvieri", ages: [12, 15], time: 15, portions: 4,
  season: ["fr", "so"], form: "teller", col: ["#f2b84b", "#a0522d", "#e05a7a", "#6aa84f"],
  tags: ["bayerisch", "für Teenager", "vegetarisch", "Brotzeit"],
  kids: "Die typisch bayerische Brotzeit wie im Biergarten, nur mit Quark statt viel Butter.",
  ingr: [[150, "g", "reifer Camembert"], [150, "g", "Halbfettquark"], [1, "", "kleine rote Zwiebel"], [1, "TL", "Paprika edelsüss"], [0.5, "TL", "Kümmel gemahlen"], [4, "", "Vollkorn-Brezn"], [1, "Bund", "Radieschen"], [1, "", "Gurke"], [0.5, "Bund", "Schnittlauch"]],
  steps: ["Camembert mit einer Gabel fein zerdrücken.", "Quark, Paprika und Kümmel untermischen. Zwiebel sehr fein hacken und dazugeben.", "Mit Schnittlauch bestreuen.", "Mit Brezn, Radieschen und Gurkenscheiben servieren."],
  tip: "Quark statt Butter halbiert etwa das Fett. Mit Radieschen und Gurke wird daraus eine ganze Zwischenmahlzeit.",
  help: "Ab 12 Jahren: kann das ganze Rezept selbstständig machen."
},
{
  id: "fleischpflanzerl", name: "Fleischpflanzerl mit bayerischem Kartoffelsalat", meal: "Zmittag", ages: [12, 15], time: 45, portions: 4,
  season: ["alle"], form: "teller", col: ["#8b4a2b", "#f3dc8c", "#6aa84f", "#f28c28"],
  tags: ["bayerisch", "für Teenager", "Kinder-Liebling"],
  kids: "Saftige Pflanzerl wie bei der Oma, dazu der Kartoffelsalat mit Brühe statt Mayonnaise.",
  ingr: [[400, "g", "gemischtes Hackfleisch oder Rind"], [1, "", "altbackene Semmel, gern Vollkorn"], [1, "", "Ei"], [1, "", "Rüebli, fein geraffelt"], [1, "", "Zwiebel"], [1, "TL", "Senf mittelscharf"], [1, "TL", "Majoran"], [800, "g", "festkochende Kartoffeln"], [200, "ml", "heisse Gemüsebouillon"], [3, "EL", "Apfelessig"], [3, "EL", "Rapsöl"], [0.5, "", "Gurke"], [0.5, "Bund", "Schnittlauch"]],
  steps: ["Kartoffeln in der Schale kochen, schälen und noch warm in Scheiben schneiden.", "Halbe Zwiebel fein hacken, mit Bouillon, Essig, 2 EL Öl und wenig Salz aufkochen und über die Kartoffeln giessen. 20 Minuten ziehen lassen, Gurke und Schnittlauch untermischen.", "Semmel in Wasser einweichen und gut ausdrücken.", "Hackfleisch mit Semmel, Ei, Rüebli, restlicher Zwiebel, Senf und Majoran mischen und 8 flache Pflanzerl formen.", "Im restlichen Öl pro Seite 4 bis 5 Minuten braten, bis sie innen durch sind."],
  tip: "Das geraffelte Rüebli macht die Pflanzerl saftiger, und das Gemüse merkt niemand. Der Kartoffelsalat schmeckt am besten lauwarm.",
  help: "Ab 12 Jahren: Pflanzerl formen und braten, Kartoffelsalat anmachen."
},
{
  id: "kaesespaetzle", name: "Allgäuer Käsespätzle, leicht, mit Röstzwiebeln und Salat", meal: "Znacht", ages: [12, 15], time: 40, portions: 4,
  season: ["he", "wi"], form: "teller", col: ["#f4d35e", "#e8b44c", "#a0522d", "#6aa84f"],
  tags: ["bayerisch", "für Teenager", "vegetarisch"],
  kids: "Käse, Spätzle, knusprige Zwiebeln: das Lieblingsessen auf jeder Skihütte.",
  ingr: [[300, "g", "Mehl, halb Vollkorn"], [3, "", "Eier"], [150, "ml", "Mineralwasser"], [120, "g", "Bergkäse, gerieben"], [2, "", "Zwiebeln"], [1, "EL", "Rapsöl"], [200, "g", "Lauch oder Spinat"], [1, "", "Kopfsalat"], [2, "EL", "Salatsauce mit Joghurt"]],
  steps: ["Mehl, Eier, Mineralwasser und wenig Salz zu einem zähen Teig schlagen, bis er Blasen wirft. 10 Minuten ruhen lassen.", "Teig portionenweise durch den Spätzlehobel in kochendes Salzwasser geben. Wenn die Spätzle oben schwimmen, herausnehmen.", "Lauch in feinen Ringen oder Spinat kurz dünsten.", "Spätzle, Gemüse und Käse in einer Form schichten und bei 200 °C 10 Minuten überbacken.", "Zwiebeln in Ringen im Öl goldbraun rösten und darüber verteilen. Mit grossem Salat servieren."],
  tip: "Weniger Käse als im Original (120 statt 250 g), dafür Gemüse dazwischen. Der Salat gehört immer dazu.",
  help: "Ab 12 Jahren: Spätzle hobeln. Ab 14 Jahren: das ganze Rezept."
},
{
  id: "semmelknoedel", name: "Semmelknödel mit Schwammerl-Rahmsauce", meal: "Zmittag", ages: [12, 15], time: 50, portions: 4,
  season: ["he"], form: "teller", col: ["#e8c98a", "#a0794f", "#f3e2b3", "#6aa84f"],
  tags: ["bayerisch", "für Teenager", "vegetarisch", "Resten verwerten"],
  kids: "Grosse, weiche Knödel und eine cremige Pilzsauce zum Auftunken.",
  ingr: [[6, "", "altbackene Semmeln (ca. 300 g)"], [250, "ml", "warme Milch"], [2, "", "Eier"], [1, "", "Zwiebel"], [1, "Bund", "Petersilie"], [400, "g", "Champignons und Steinpilze"], [150, "ml", "Halbrahm"], [200, "ml", "Gemüsebouillon"], [1, "TL", "Maizena"], [1, "EL", "Rapsöl"]],
  steps: ["Semmeln in kleine Würfel schneiden, mit warmer Milch übergiessen und 15 Minuten ziehen lassen.", "Halbe Zwiebel und Petersilie fein hacken, mit den Eiern zu den Semmeln geben und gut verkneten.", "Mit nassen Händen 8 Knödel formen und in leicht siedendem Salzwasser 20 Minuten ziehen lassen, nicht kochen.", "Pilze in Scheiben schneiden, mit der restlichen Zwiebel im Öl anbraten, mit Bouillon und Halbrahm ablöschen und mit Maizena binden.", "Knödel mit Sauce und restlicher Petersilie servieren, dazu Salat."],
  tip: "Übrige Knödel am nächsten Tag in Scheiben schneiden und mit Ei und Gemüse anbraten.",
  help: "Ab 12 Jahren: Knödel formen und Sauce kochen."
},
{
  id: "ofen-hendl", name: "Ofen-Hendl mit Kartoffeln und Wurzelgemüse", meal: "Znacht", ages: [12, 15], time: 60, portions: 4,
  season: ["he", "wi"], form: "blech", col: ["#d9963f", "#f28c28", "#f3dc8c", "#6aa84f"],
  tags: ["bayerisch", "für Teenager", "Sport"],
  kids: "Knusprig wie das Hendl vom Volksfest, aber mit Gemüse vom gleichen Blech.",
  ingr: [[8, "", "Pouletschenkel oder 600 g Pouletbrust"], [700, "g", "kleine Kartoffeln"], [3, "", "Rüebli"], [1, "", "Pastinake oder Petersilienwurzel"], [2, "", "rote Zwiebeln"], [2, "EL", "Rapsöl"], [2, "TL", "Paprika edelsüss"], [1, "TL", "getrockneter Thymian"], [150, "g", "Naturjoghurt"]],
  steps: ["Ofen auf 200 °C vorheizen.", "Kartoffeln halbieren, Rüebli und Pastinake in Stücke, Zwiebeln in Schnitze schneiden.", "Gemüse mit 1 EL Öl, wenig Salz und Thymian auf einem Blech verteilen.", "Poulet mit restlichem Öl und Paprika einreiben und auf das Gemüse legen.", "Etwa 40 bis 45 Minuten backen, bis das Fleisch durch und die Haut knusprig ist. Mit Joghurt-Dip servieren."],
  tip: "Gut nach dem Sport: viel Eiweiss und Kartoffeln für die Energie. Die Haut enthält viel Fett, wer mag, lässt sie weg.",
  help: "Ab 12 Jahren: Gemüse schneiden und Blech vorbereiten."
},
{
  id: "kaiserschmarrn", name: "Kaiserschmarrn mit Apfelmus und weniger Zucker", meal: "Zvieri", ages: [12, 15], time: 25, portions: 4,
  season: ["alle"], form: "teller", col: ["#e8b44c", "#f6e7a8", "#c0392b", "#fafafa"],
  tags: ["bayerisch", "für Teenager", "vegetarisch", "Kinder-Liebling"],
  kids: "Fluffig, zerrupft und mit Apfelmus: Dessert und Zvieri in einem.",
  ingr: [[4, "", "Eier"], [150, "g", "Mehl, halb Vollkorn"], [250, "ml", "Milch"], [1, "EL", "Zucker"], [40, "g", "Rosinen (optional)"], [1, "EL", "Butter"], [400, "g", "Apfelmus ungesüsst"], [1, "TL", "Puderzucker"]],
  steps: ["Eier trennen. Eigelb mit Mehl und Milch glatt rühren.", "Eiweiss mit dem Zucker steif schlagen und locker unterheben.", "Butter in einer grossen Bratpfanne erhitzen, Teig hineingiessen, Rosinen darüberstreuen.", "Bei mittlerer Hitze 5 Minuten backen, vierteln, wenden und mit zwei Gabeln in Stücke reissen. Noch 3 Minuten fertig backen.", "Hauchdünn mit Puderzucker bestäuben und mit Apfelmus servieren."],
  tip: "Nur 1 EL Zucker im Teig statt 3 bis 4: Das Apfelmus bringt genug Süsse.",
  help: "Ab 12 Jahren: Eiweiss schlagen und Schmarrn wenden."
}
);
