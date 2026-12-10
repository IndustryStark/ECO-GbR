#!/usr/bin/env python3
"""
Generate content/catalog.ts from the product images in public/products/.

The image filenames ARE the source of truth for the article list — they came
out of the real shop. This derives, for each one:

  · the category            (keyword rules, most specific first)
  · a human display name    (de-slugified, umlauts restored, units formatted)
  · the pack size           (split off the trailing quantity tokens)

Generated names are a good starting point, not gospel. Anything the rules are
unsure about is written to REVIEW.md for the owners to correct.

Run:  python3 scripts/build-catalog.py
"""
from __future__ import annotations

import os
import re
import unicodedata
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMAGE_DIR = os.path.join(ROOT, "public", "products")
IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".avif", ".svg"}
PHOTO_EXTS = {".jpg", ".jpeg", ".png", ".webp", ".avif"}

# --------------------------------------------------------------------------
# Entries that must NOT become public articles
# --------------------------------------------------------------------------
EXCLUDE_PATTERNS = [
    # Bottle/crate deposit line items from the shop, not articles.
    # Careful: several REAL products carry "pfant" in the name because they
    # ship in returnable crates (teinacher-pfant-…, fritz-pfant-…). Only the
    # standalone deposit lines are dropped.
    (re.compile(r"^pfand"), "Pfand (deposit line, not an article)"),
    (re.compile(r"^kumpf-pfant$"), "Pfand (deposit line, not an article)"),
    (re.compile(r"kiste-pfand"), "Pfand (deposit line, not an article)"),
    (re.compile(r"gutschrift"), "Pfand credit note, not an article"),
    # Internal notes that leaked in — these contain SELLING PRICES.
    (re.compile(r"bitte-pruefen|vk-\d+-\d+-eur"), "internal note, contains a price"),
    # Service charge, not an article.
    (re.compile(r"^fahrkosten"), "delivery charge, not an article"),
    # Duplicates of an existing article.
    (re.compile(r"-kopie$"), "duplicate (-kopie)"),
]

# --------------------------------------------------------------------------
# Categories
# --------------------------------------------------------------------------
# code, slug, world, glyph, de, tr, en
CATEGORIES = [
    ("VP-01", "alu-schalen", "verpackung", "tray", "Alu-Schalen", "Alüminyum Kaplar", "Aluminium Trays"),
    ("VP-02", "becher", "verpackung", "cup", "Becher", "Bardaklar", "Cups"),
    ("VP-03", "folien", "verpackung", "film", "Folien & Papier", "Folyo & Kâğıt", "Foils & Papers"),
    ("VP-04", "menue-boxen", "verpackung", "menubox", "Menü-Boxen & Schalen", "Menü Kutuları", "Menu Boxes & Trays"),
    ("VP-05", "pizzakarton", "verpackung", "pizza", "Pizzakartons", "Pizza Kutuları", "Pizza Boxes"),
    ("VP-06", "plastik-beutel", "verpackung", "pouch", "Plastikbeutel", "Plastik Poşetler", "Plastic Bags"),
    ("VP-07", "pop-teller", "verpackung", "plate", "Teller & Schalen", "Tabaklar", "Plates & Bowls"),
    ("VP-08", "salat-boxen", "verpackung", "saladbox", "Salat-Boxen", "Salata Kutuları", "Salad Boxes"),
    ("VP-09", "tragetaschen", "verpackung", "bag", "Tragetaschen", "Taşıma Çantaları", "Carrier Bags"),
    ("VP-10", "verpackungsbecher", "verpackung", "lidcup", "Verpackungsbecher & Deckel", "Kapaklı Kaplar", "Containers & Lids"),
    ("VP-11", "servietten", "verpackung", "napkin", "Servietten & Einwegbedarf", "Peçete & Tek Kullanımlık", "Napkins & Disposables"),
    ("VP-12", "hygiene", "verpackung", "spray", "Hygiene & Reinigung", "Hijyen & Temizlik", "Hygiene & Cleaning"),
    ("LM-01", "getraenke", "lebensmittel", "bottle", "Getränke", "İçecekler", "Beverages"),
    ("LM-02", "milchprodukte", "lebensmittel", "milk", "Milchprodukte", "Süt Ürünleri", "Dairy"),
    ("LM-03", "kaese", "lebensmittel", "cheese", "Käse", "Peynir", "Cheese"),
    ("LM-04", "konserven", "lebensmittel", "can", "Konserven", "Konserveler", "Canned Goods"),
    ("LM-05", "trockenware", "lebensmittel", "sack", "Trockenware", "Kuru Gıda", "Dry Goods"),
    ("LM-06", "tiefkuehlware", "lebensmittel", "snowflake", "Tiefkühlware", "Dondurulmuş Ürünler", "Frozen Goods"),
    ("LM-07", "fleischprodukte", "lebensmittel", "meat", "Fleisch & Wurst", "Et & Şarküteri", "Meat & Charcuterie"),
    ("LM-08", "obst-gemuese", "lebensmittel", "vegetable", "Obst & Gemüse", "Meyve & Sebze", "Fruit & Vegetables"),
    ("LM-09", "gewuerze", "lebensmittel", "spice", "Gewürze & Würzmittel", "Baharat & Soslar", "Spices & Condiments"),
    ("VP-13", "betriebsbedarf", "verpackung", "crate", "Betriebsbedarf", "İşletme Malzemeleri", "Operating Supplies"),
]

# Ordered rules — FIRST match wins, so the specific ones come before the broad.
RULES: list[tuple[str, list[str]]] = [
    # --- operating supplies (before packaging: "paletten" etc. are specific)
    # NB: no bare "kohle" — it matches "Kohlensäure" and filed sparkling
    # water as an operating supply.
    ("betriebsbedarf", ["holzkohle", "paletten", "thermorolle", "pide-schieber",
                        "sojapressen", "grillanzuen"]),
    # --- packaging, specific shapes first ---------------------------------
    ("alu-schalen", ["aluschale", "aluschalte", "alu-schale", "aluminiumschale"]),
    ("pizzakarton", ["pizzakarton", "pizzabox", "pizzaballen", "pizza-karton"]),
    ("salat-boxen", ["salatbox", "salatschale", "salat-box"]),
    ("menue-boxen", ["menuebox", "menueschale", "menu-box", "menueteller", "asia-box",
                     "klappschale", "isoform", "burgerbox", "hamburgerbox", "doenerbox",
                     "snackbox", "faltschachtel", "pappschale", "fc16", "fc-schale",
                     "fc16-schale", "wok-box", "lunchbox", "hamburger-box",
                     "dinner-box", "menue-tray", "fc-12", "kurabiye-schachtel",
                     "suppen-terrine"]),
    ("tragetaschen", ["tragetasche", "hemdchen", "papiertragetasche", "traeger-tasche",
                      "obsttuete", "papiertuete"]),
    ("verpackungsbecher", ["feinkostbecher", "verpackungsbecher", "saucenbecher",
                           "suppenbecher", "rundbecher", "deckel", "eissbecher",
                           "eisbecher", "portionsbecher"]),
    ("becher", ["becher", "kaffeebecher", "trinkbecher", "coffee-to-go", "clear-cup"]),
    ("pop-teller", ["papteller", "pappteller", "teller", "schale-oval", "menuteller"]),
    ("folien", ["alufolie", "frischhaltefolie", "pvc-folie", "pvc", "backpapier",
                "frischpackpapier", "einschlagpapier", "butterbrotpapier", "folie",
                "stretchfolie", "packpapier", "pergament", "einschlag", "wachspapier"]),
    ("plastik-beutel", ["ldpe", "hdpe", "gefrierbeutel", "druckverschluss",
                        "flachbeutel", "vakuumbeutel", "beutel"]),
    ("servietten", ["serviette", "serviete", "strohhalm", "trinkhalm", "zahnstocher",
                    "besteck", "gabel", "loeffel", "loefel", "messer", "ruehrstab",
                    "ruehrstaeb", "spiess", "picker", "tischdecke", "platzset",
                    "eisspaten", "tischtuch"]),
    ("hygiene", ["reiniger", "spuelmittel", "spuelmitttel", "handschuh", "desinfekt",
                 "seife", "wc-", "spender", "putz", "wischtuch", "kuechenrolle",
                 "handtuchrolle", "toilettenpapier", "muellsack", "muellbeutel",
                 "muellbautel", "zitronensaeure", "entkalker", "haarnetz", "schuerze",
                 "kopfhaube", "papierhandtuch", "handtuchpapier", "fettloeser",
                 "bodenwisch", "coezuecue", "mundschutz", "gesichtsschutz", "visier",
                 "zitrotuecher", "maske"]),
    # --- food -------------------------------------------------------------
    ("kaese", ["kaese", "kashkaval", "kasar", "halloumi", "hellim", "feta", "mozzarella",
               "edamer", "gouda", "beyaz-peynir", "peynir", "parmesan", "frischkaese",
               "schmelzkaese", "pizzakaese", "cheddar", "koyun-pey"]),
    ("milchprodukte", ["milch", "sahne", "joghurt", "yogurt", "ayran", "butter",
                       "margarine", "quark", "creme-fraiche", "schlagsahne", "kaymak",
                       "milram", "suetlac", "suezme", "eier"]),
    ("tiefkuehlware", ["tiefkuehl", "tk-", "pommes", "pomes", "frites", "aviko",
                       "fruehlingsrollen", "baklava", "blaetterteig", "yufka",
                       "boerek", "kolboerek", "borek", "gefroren", "speiseeis",
                       "chicken-wings", "chicken-burger", "chicken-finger",
                       "chik-n", "nuggets", "cordon", "falafel", "calamari",
                       "tintenfisch", "cevapcici", "gnocchi", "meeresfruechte",
                       "shrimps", "lahmacun", "kadayif", "kadaifi", "kuenefe",
                       "guellac", "ulas-extra", "excellence"]),
    ("fleischprodukte", ["salami", "wurst", "schinken", "pastirma", "sucuk", "sujuk",
                         "mortadella", "doener", "hackfleisch", "hamburgerfleisch",
                         "putenschinken", "putenschnitzel", "gefluegel", "kebap",
                         "kavurma", "speck", "bacon", "fleisch", "haehnchen",
                         "haenchen", "tavuk", "kanat", "fluegel", "iskembe",
                         "dana-", "thai-ente", "ente", "tavuk-but", "salam"]),
    ("konserven", ["ajvar", "konserve", "dose", "oliven", "zeytin", "artischocken",
                   "mais", "bohnen", "kichererbsen", "erbsen", "bezelye", "tomatenmark",
                   "passata", "pelati", "ananas", "pfirsich", "mixed-pickles",
                   "sauerkraut", "champignons-konserve", "paprikastreifen",
                   "haslama", "salca", "tursu", "humus", "kappari", "koezlenmis",
                   "patlican", "sele", "siyah"]),
    ("gewuerze", ["gewuerz", "pfeffer", "paprikapulver", "pulbiber", "kekik", "kimyon",
                  "sumak", "curry", "oregano", "thymian", "zimt", "kreuzkuemmel",
                  "vegeta", "bruehe", "salz", "knoblauchpulver", "chilipulver",
                  "ketchup", "mayonnaise", "senf", "sauce", "sos", "dressing",
                  "essig", "sirup", "harissa", "nar-eksisi", "tabasco", "isot",
                  "sirkesi", "kren-santi"]),
    ("getraenke", ["cola", "fanta", "sprite", "wasser", "saft", "suyu", "juice",
                   "eistee", "ice-tea", "energy", "red-bull", "uludag", "fritz",
                   "orangina", "elephant-bay", "teinacher", "apolinaris", "vio",
                   "limonade", "schorle", "bier", "malz", "28black", "4bro",
                   "hot-blood", "vampirella", "ace-", "getraenk", "nektar",
                   "capri-sun", "durstloescher", "fuze-tea", "gazoz", "powerrade",
                   "energie", "portakal", "sod-aq", "tetrapack", "kiste"]),
    ("obst-gemuese", ["tomate", "gurke", "zwiebel", "kartoffel", "paprika", "salat",
                      "eisberg", "aubergine", "zucchini", "knoblauch", "spinat",
                      "kraut", "moehre", "karotte", "apfel", "zitrone", "orange",
                      "banane", "petersilie", "kresse", "pilz", "champignon",
                      "lauch", "sellerie", "rote-beete", "rucola", "minze",
                      "peperoni", "jalapeno", "jalapones", "chili", "avocado",
                      "avokado", "brokkoli", "broccoli", "blumenkohl", "porree",
                      "radieschen", "dill", "birne", "feige", "ingwer", "kaki",
                      "kastanien", "koriandar", "koriander", "limette", "mandarine",
                      "clementine", "papaya", "pfifferling", "radicchio", "rettich",
                      "romana", "rosmarin", "salbai", "salbei", "spargel", "trauben",
                      "basilikum", "blumen", "erik", "pflaume", "china-kohl",
                      "weisskohl", "rotkohl", "spitzkohl", "wirsing"]),
    ("trockenware", ["mehl", "reis", "bulgur", "linsen", "mercimek", "nudel",
                     "makarna", "couscous", "grieß", "griess", "zucker", "oel",
                     "olivenoel", "sonnenblumenoel", "essigessenz", "backpulver",
                     "hefe", "staerke", "semmelbroesel", "panko", "pirinc",
                     "nohut", "fasulye", "fasuelye", "bakliyat", "tee", "cay",
                     "kaffee", "honig", "marmelade", "haselnuss", "walnuss",
                     "mandel", "rosinen", "sultanas", "sesam", "tahin", "duru",
                     "hantat", "barilla", "penne", "rigatoni", "spaghetti",
                     "sehriye", "arpa", "yag", "unu", "frittierfett", "puma-combi",
                     "hamburgerbrot", "brot", "kurabiye"]),
]


SUMMARIES = {
    "alu-schalen": ("Menü- und Grillschalen in allen gängigen Gastro-Größen, mit passenden Alu- oder Klarsichtdeckeln.",
        "Tüm standart boyutlarda menü ve ızgara kapları, uygun alüminyum veya şeffaf kapaklarıyla.",
        "Menu and grill trays in every common trade size, with matching aluminium or clear lids."),
    "becher": ("Heiß- und Kaltgetränkebecher für Coffee to go, Ayran und Softdrinks.",
        "Kahve, ayran ve meşrubat için sıcak ve soğuk içecek bardakları.",
        "Hot and cold drink cups for coffee to go, ayran and soft drinks."),
    "folien": ("Alufolie, Frischhaltefolie, Back- und Einschlagpapier in Profirollen.",
        "Profesyonel rulolarda alüminyum folyo, streç film, pişirme ve ambalaj kâğıdı.",
        "Aluminium foil, cling film, baking and wrapping paper on professional rolls."),
    "menue-boxen": ("Ein- und mehrgeteilte Menüboxen für Lieferdienst und Mittagstisch, stapelbar und auslaufsicher.",
        "Paket servis ve öğle menüsü için tek ve çok bölmeli kutular; istiflenebilir, sızdırmaz.",
        "Single and multi-compartment menu boxes for delivery and lunch service."),
    "pizzakarton": ("Von 24 bis 60 cm, neutral oder bedruckt, in Wellpappe-Qualitäten, die den Transport überstehen.",
        "24 ile 60 cm arası, baskısız veya baskılı, nakliyeye dayanan oluklu mukavva kalitesinde.",
        "From 24 to 60 cm, plain or printed, in corrugated grades that survive the drive."),
    "plastik-beutel": ("Flach-, Gefrier- und Druckverschlussbeutel für Portionierung und Lagerung.",
        "Porsiyonlama ve saklama için düz, dondurucu ve kilitli poşetler.",
        "Flat, freezer and zip-lock bags for portioning and storage."),
    "pop-teller": ("Einwegteller und -schalen für Imbiss, Foodtruck und Veranstaltung.",
        "Büfe, food truck ve etkinlik için tek kullanımlık tabak ve kaseler.",
        "Single-use plates and bowls for takeaway, food trucks and events."),
    "salat-boxen": ("Klarsichtschalen mit Klappdeckel für Salate, Bowls und Vorspeisen.",
        "Salata, bowl ve mezeler için menteşeli şeffaf kaplar.",
        "Clear hinged-lid containers for salads, bowls and starters."),
    "tragetaschen": ("Papier- und Kunststofftragetaschen in Liefergrößen, mit Griff und verstärktem Boden.",
        "Teslimat boyutlarında kâğıt ve plastik taşıma çantaları; saplı ve güçlendirilmiş tabanlı.",
        "Paper and plastic carriers in delivery sizes, with handles and reinforced bases."),
    "verpackungsbecher": ("Rundbecher, Feinkostbecher und passende Deckel für Soßen, Suppen und Dips.",
        "Sos, çorba ve mezeler için yuvarlak kaplar, şarküteri kapları ve uygun kapaklar.",
        "Round pots, deli containers and matching lids for sauces, soups and dips."),
    "servietten": ("Servietten, Trinkhalme, Holzbesteck und Zubehör für Theke und Tisch.",
        "Tezgâh ve masa için peçete, pipet, ahşap çatal bıçak ve aksesuarlar.",
        "Napkins, straws, wooden cutlery and accessories for counter and table."),
    "hygiene": ("Reiniger, Handtuchpapier, Müllbeutel und Schutzausrüstung für den Betrieb.",
        "İşletme için temizlik ürünleri, kâğıt havlu, çöp poşeti ve koruyucu ekipman.",
        "Cleaners, paper towels, bin liners and protective equipment for the premises."),
    "betriebsbedarf": ("Holzkohle, Thermorollen, Paletten und was der Betrieb sonst täglich braucht.",
        "Mangal kömürü, yazarkasa ruloları, paletler ve işletmenin günlük ihtiyaçları.",
        "Charcoal, receipt rolls, pallets and whatever else the operation needs daily."),
    "getraenke": ("Unser größtes Sortiment: Softdrinks, Wasser, Säfte, Eistee und Energy in Dosen, Flaschen und Kästen.",
        "En geniş ürün grubumuz: kutu, şişe ve kasa halinde meşrubat, su, meyve suyu, buzlu çay ve enerji içecekleri.",
        "Our largest range: soft drinks, water, juices, iced tea and energy in cans, bottles and crates."),
    "milchprodukte": ("Joghurt, Ayran, Sahne, Butter und Eier in Gastro-Gebinden — täglich frisch angeliefert.",
        "Toptan ambalajlarda yoğurt, ayran, krema, tereyağı ve yumurta — her gün taze teslim.",
        "Yoghurt, ayran, cream, butter and eggs in trade packs — delivered fresh daily."),
    "kaese": ("Pizzakäse, Weißkäse, Kashkaval und Schnittkäse am Block oder gerieben.",
        "Blok veya rendelenmiş pizza peyniri, beyaz peynir, kaşkaval ve kaşar.",
        "Pizza cheese, white cheese, kashkaval and sliceable cheese in blocks or grated."),
    "konserven": ("Tomaten, Paprika, Oliven, Ajvar und Hülsenfrüchte in Großdosen — die Basis der Küche.",
        "Büyük konservelerde domates, biber, zeytin, ajvar ve bakliyat — mutfağın temeli.",
        "Tomatoes, peppers, olives, ajvar and pulses in catering tins — the base of the kitchen."),
    "trockenware": ("Mehl, Reis, Bulgur, Nudeln, Öle, Tee und Hülsenfrüchte im Sack und Kanister.",
        "Çuval ve bidonlarda un, pirinç, bulgur, makarna, yağ, çay ve bakliyat.",
        "Flour, rice, bulgur, pasta, oils, tea and pulses by the sack and canister."),
    "tiefkuehlware": ("Pommes, Teigwaren, Backwaren und Fingerfood — durchgehend gekühlt bis an Ihre Tür.",
        "Patates, hamur işleri, unlu mamuller ve atıştırmalıklar — kapınıza kadar kesintisiz soğuk zincir.",
        "Fries, pastry, bakery and finger food — an unbroken cold chain to your door."),
    "fleischprodukte": ("Wurst-, Geflügel- und Fleischwaren für Imbiss und Theke, im Gastro-Gebinde.",
        "Büfe ve tezgâh için şarküteri, tavuk ve et ürünleri, toptan ambalajlarda.",
        "Cured meats, poultry and prepared meats for takeaway and counter, in trade packs."),
    "obst-gemuese": ("Frisches Obst und Gemüse, mehrmals wöchentlich eingekauft und geliefert.",
        "Haftada birkaç kez alınan ve teslim edilen taze meyve ve sebze.",
        "Fresh fruit and vegetables, bought in and delivered several times a week."),
    "gewuerze": ("Gewürze, Saucen, Mayonnaise, Ketchup und Essig — vom Beutel bis zum Kanister.",
        "Baharat, sos, mayonez, ketçap ve sirke — poşetten bidona.",
        "Spices, sauces, mayonnaise, ketchup and vinegar — from sachet to canister."),
}

CATEGORY_BY_SLUG = {c[1]: c for c in CATEGORIES}

# --------------------------------------------------------------------------
# German text restoration
# --------------------------------------------------------------------------
# Applied as whole-token replacements only, never blind ue→ü substitution,
# which would mangle brand names.
UMLAUT_WORDS = {
    "kaese": "Käse", "kaesse": "Käse", "muell": "Müll", "muellbeutel": "Müllbeutel",
    "muellsack": "Müllsack", "fuer": "für", "gruen": "grün", "oel": "Öl",
    "groesse": "Größe", "stueck": "Stück", "stk": "Stück", "gefluegel": "Geflügel",
    "kuehl": "Kühl", "tiefkuehl": "Tiefkühl", "tiefkuehlware": "Tiefkühlware",
    "suess": "süß", "gemuese": "Gemüse", "huehner": "Hühner", "boerek": "Börek",
    "kolboerek": "Kolbörek", "oencue": "Öncü", "yoerem": "Yörem",
    "egetuerk": "Egetürk", "duerum": "Dürüm", "fruehlingsrollen": "Frühlingsrollen",
    "fruehling": "Frühling", "weiskraut": "Weißkraut", "weisskraut": "Weißkraut",
    "kohlensaeure": "Kohlensäure", "zitronensaeure": "Zitronensäure",
    "saeure": "Säure", "kuechenrolle": "Küchenrolle", "kueche": "Küche",
    "spuelmittel": "Spülmittel", "loeffel": "Löffel", "ruehrstab": "Rührstab",
    "schuerze": "Schürze", "moehre": "Möhre", "moehren": "Möhren",
    "getraenk": "Getränk", "getraenke": "Getränke", "kaesse": "Käse",
    "brueh": "Brüh", "bruehe": "Brühe", "kreuzkuemmel": "Kreuzkümmel",
    "gewuerz": "Gewürz", "gewuerze": "Gewürze", "tuerkisch": "türkisch",
    "suetlac": "Sütlaç", "salca": "Salça", "tursu": "Turşu", "pirinc": "Pirinç",
    "haslama": "Haşlama", "boereklik": "Böreklik", "baklavalik": "Baklavalık",
    "kirmizi": "Kırmızı", "futbol": "Futbol", "mercimek": "Mercimek",
    "pastirma": "Pastırma", "doener": "Döner", "doenerbox": "Dönerbox",
    "uecburun": "Üçburun", "eissbecher": "Eisbecher", "aluschalte": "Aluschale",
    "papteller": "Pappteller", "alzweckreiniger": "Allzweckreiniger",
    "jalapones": "Jalapeños", "apolinaris": "Apollinaris",
}

# Words that keep an all-caps or specific casing.
FORCE_CASE = {
    "pvc": "PVC", "ldpe": "LDPE", "hdpe": "HDPE", "pet": "PET", "tv": "TV",
    "wc": "WC", "tk": "TK", "fc": "FC", "oz": "OZ", "ace": "ACE",
    "bon": "BON", "my": "my", "gr": "g", "ml": "ml", "l": "l", "kg": "kg",
    "cm": "cm", "mm": "mm", "oz16": "16 oz",
}


def is_number(token: str) -> bool:
    return bool(re.fullmatch(r"\d+", token))


GN_SIZES = re.compile(r"gastro-(\d)-(\d)(?=-)")


def extract_gn(slug: str) -> tuple[str, str | None]:
    """
    Gastro-Norm tray sizes read "1/1", "1/2" etc.

    They have to come out of the slug BEFORE the quantity parser runs, or
    "gastro-1-1-4kg" is read as "1,4 kg" and three physically different trays
    all end up named "Aluschale Gastro 1". Removed here, re-inserted after
    the name has been assembled.
    """
    match = GN_SIZES.search(slug)
    if not match:
        return slug, None
    return GN_SIZES.sub("gastro", slug, count=1), f"{match.group(1)}/{match.group(2)}"


def format_pack(tokens: list[str]) -> tuple[str, list[str]]:
    """
    Split trailing quantity tokens off the name and format them as a pack size.
    Returns (pack_size, remaining_name_tokens).
    """
    text = "-".join(tokens)
    packs: list[str] = []

    def take(pattern: str, fmt) -> None:
        nonlocal text
        for match in list(re.finditer(pattern, text)):
            packs.append(fmt(match))
        text = re.sub(pattern, "", text)

    def unit_label(raw: str) -> str:
        return "g" if raw == "gr" else raw

    # 24x0-33l  /  12x800ml  /  6x2650ml  /  10x250gr  /  4x1000-gr
    take(
        r"(?<![a-z0-9])(\d+)x(\d+)(?:-(\d+))?-?(ml|l|gr|g|kg)(?![a-z])",
        lambda m: "{} × {}{} {}".format(
            m.group(1),
            m.group(2),
            "," + m.group(3) if m.group(3) else "",
            unit_label(m.group(4)),
        ),
    )
    # 1000stk / 100-stueck / 50 stk
    take(
        r"(?<![a-z0-9])(\d+)-?(?:stk|stueck|stueck|st)(?![a-z])",
        lambda m: f"{int(m.group(1)):,}".replace(",", ".") + " Stück",
    )
    # 0-33l → 0,33 l ; 2650ml ; 800gr ; 2-5kg
    take(
        r"(?<![a-z0-9])(\d+)-(\d+)-?(l|kg|ml|gr|g)(?![a-z])",
        lambda m: f"{m.group(1)},{m.group(2)} " + ("g" if m.group(3) == "gr" else m.group(3)),
    )
    take(
        r"(?<![a-z0-9])(\d+)-?(ml|kg|gr|g|l)(?![a-z])",
        lambda m: f"{int(m.group(1)):,}".replace(",", ".") + " " + ("g" if m.group(2) == "gr" else m.group(2)),
    )
    # counted rolls: "4-rolle", "6rollen"
    take(
        r"(?<![a-z0-9])(\d+)-?rollen?(?![a-z])",
        lambda m: f"{int(m.group(1))} Rollen",
    )
    # trailing container words
    for word, label in [
        ("karton", "Karton"), ("kiste", "Kiste"), ("rollen", "Rollen"),
        ("rolle", "Rolle"), ("beutel", "Beutel"), ("eimer", "Eimer"),
        ("pack", "Pack"), ("bucht", "Bucht"), ("dozen", "Dutzend"),
    ]:
        if re.search(rf"(?<![a-z]){word}$", text):
            packs.append(label)
            text = re.sub(rf"(?<![a-z]){word}$", "", text)

    remaining = [t for t in text.split("-") if t]
    return " · ".join(packs), remaining


NAME_DROP = {"pfant", "pfand"}

# Tokens where ae/oe/ue must NOT become an umlaut (foreign words, brands).
NO_UMLAUT = {
    "wasser", "glass", "gouda", "queso", "quelle", "aloe", "duru", "puma",
    "manuel", "samuel", "israel", "michael",
}

# `ss` → `ß` is NOT mechanical in German (Wasser, Messer, Tasse keep ss),
# so it stays an explicit list.
SHARP_S = {
    "weiss": "weiß", "gross": "groß", "sosse": "Soße", "suess": "süß",
    "fluessig": "flüssig", "grosse": "große", "weisse": "weiße",
    "spiess": "Spieß", "weisser": "weißer",
}


def germanise(token: str) -> str:
    """
    Restore umlauts. ae/oe/ue → ä/ö/ü is safe for German compounds, which is
    almost everything here (Kaese, Haehnchen, Naturtrueb, Sonnenblumenoel).
    Guarded against the cases where it is wrong: a protect list, and never
    after `q` (Quelle must not become Qülle).
    """
    low = token.lower()
    if low in NO_UMLAUT:
        return token
    if low in SHARP_S:
        return SHARP_S[low]

    out = re.sub(r"(?<![Qq])ue", "ü", token)
    out = re.sub(r"(?<![Qq])Ue", "Ü", out)
    out = out.replace("ae", "ä").replace("Ae", "Ä")
    out = out.replace("oe", "ö").replace("Oe", "Ö")
    return out


def humanise(tokens: list[str]) -> str:
    tokens = [t for t in tokens if t.lower() not in NAME_DROP]
    out: list[str] = []
    for token in tokens:
        low = token.lower()
        if low in UMLAUT_WORDS:
            out.append(UMLAUT_WORDS[low])
        elif low in FORCE_CASE:
            out.append(FORCE_CASE[low])
        elif is_number(token):
            out.append(token)
        elif re.fullmatch(r"[a-z]{0,3}\d+[a-z]{0,3}", low) and any(
            c.isdigit() for c in low
        ) and any(c.isalpha() for c in low):
            # Alphanumeric model codes: r13l → R13L, ip6 → IP6, 32x49 stays.
            out.append(token.upper())
        else:
            word = germanise(token)
            out.append(word[:1].upper() + word[1:])
    name = " ".join(out)
    name = re.sub(r"\s+", " ", name).strip()
    # "45 Fett" → "45 % Fett"
    name = re.sub(r"(\d+)\s+Fett", r"\1 % Fett", name)
    return name


def categorise(slug: str) -> str | None:
    for category, keywords in RULES:
        for keyword in keywords:
            if keyword in slug:
                return category
    return None



def ts_string(value: str) -> str:
    return "'" + value.replace("\\", "\\\\").replace("'", "\\'") + "'"


WORLDS_TS = """export const worlds: Record<
  CategoryWorld,
  { slug: string; name: Localised; summary: Localised }
> = {
  verpackung: {
    slug: 'verpackung',
    name: {
      de: 'Verpackung & Bedarf',
      tr: 'Ambalaj & \u0130htiya\u00e7',
      en: 'Packaging & Supplies',
    },
    summary: {
      de: 'Alles, was Ihr Betrieb verbraucht: Schalen, Boxen, Becher, Folien, Tragetaschen, Servietten und Hygiene \u2014 in Gastro-Gebinden statt Einzelst\u00fccken.',
      tr: '\u0130\u015fletmenizin t\u00fckettigi her \u015fey: kaplar, kutular, bardaklar, folyolar, ta\u015f\u0131ma \u00e7antalar\u0131, pe\u00e7ete ve hijyen \u2014 perakende de\u011fil, toptan ambalajlarda.',
      en: 'Everything your business gets through: trays, boxes, cups, films, carrier bags, napkins and hygiene \u2014 in trade pack sizes, not single units.',
    },
  },
  lebensmittel: {
    slug: 'lebensmittel',
    name: {
      de: 'Lebensmittel & Getr\u00e4nke',
      tr: 'G\u0131da & \u0130\u00e7ecek',
      en: 'Food & Beverages',
    },
    summary: {
      de: 'Der Nachschub f\u00fcr K\u00fcche und Theke: Getr\u00e4nke, Milchprodukte, K\u00e4se, Konserven, Trocken- und Tiefk\u00fchlware, Obst, Gem\u00fcse und Gew\u00fcrze.',
      tr: 'Mutfak ve tezg\u00e2h i\u00e7in ikmal: i\u00e7ecekler, s\u00fct \u00fcr\u00fcnleri, peynir, konserve, kuru ve dondurulmu\u015f g\u0131da, meyve, sebze ve baharat.',
      en: 'Resupply for kitchen and counter: beverages, dairy, cheese, canned, dry and frozen goods, fruit, vegetables and spices.',
    },
  },
}
"""


def emit_catalog(articles, by_category, uncategorised) -> None:
    lines = []
    w = lines.append

    w("import type { Locale } from '@/i18n/routing'")
    w("")
    w("/**")
    w(" * THIS FILE IS GENERATED. Do not hand-edit — run:")
    w(" *")
    w(" *     python3 scripts/build-catalog.py")
    w(" *")
    w(" * The article list is derived from the product images in")
    w(" * `public/products/`, which came out of the real shop. Names, pack sizes")
    w(" * and categories are inferred from the filenames by rules in that script;")
    w(" * corrections belong there (UMLAUT_WORDS / RULES), not here, or they will")
    w(" * be overwritten on the next run.")
    w(" *")
    w(" * Deposit lines, credit notes, delivery charges and internal price notes")
    w(" * are deliberately excluded. See CATALOG-REVIEW.md for anything the rules")
    w(" * were unsure about.")
    w(" */")
    w("")
    w("export type CategoryWorld = 'verpackung' | 'lebensmittel'")
    w("")
    glyphs = sorted({c[3] for c in CATEGORIES})
    w("export type Glyph =")
    for i, g in enumerate(glyphs):
        w(f"  {'|' if i else '|'} {ts_string(g)}")
    w("")
    w("type Localised = Record<Locale, string>")
    w("")
    w("export type Category = {")
    w("  slug: string")
    w("  /** Freight-label code used throughout the UI. */")
    w("  code: string")
    w("  world: CategoryWorld")
    w("  glyph: Glyph")
    w("  /** Number of articles listed in this category. */")
    w("  itemCount: number")
    w("  name: Localised")
    w("  summary: Localised")
    w("}")
    w("")
    w("export type Product = {")
    w("  slug: string")
    w("  /** Trade spec strings are never translated \u2014 they are how the item is ordered. */")
    w("  name: string")
    w("  categorySlug: string")
    w("  /** Pack size exactly as the trade writes it. */")
    w("  unit: string")
    w("  featured?: boolean")
    w("}")
    w("")
    w(WORLDS_TS)
    w("export const categories: readonly Category[] = [")
    for code, cslug, world, glyph, de, tr, en in CATEGORIES:
        sde, str_, sen = SUMMARIES[cslug]
        w("  {")
        w(f"    slug: {ts_string(cslug)},")
        w(f"    code: {ts_string(code)},")
        w(f"    world: {ts_string(world)},")
        w(f"    glyph: {ts_string(glyph)},")
        w(f"    itemCount: {len(by_category[cslug])},")
        w(f"    name: {{ de: {ts_string(de)}, tr: {ts_string(tr)}, en: {ts_string(en)} }},")
        w("    summary: {")
        w(f"      de: {ts_string(sde)},")
        w(f"      tr: {ts_string(str_)},")
        w(f"      en: {ts_string(sen)},")
        w("    },")
        w("  },")
    w("]")
    w("")
    w("export const products: readonly Product[] = [")
    for code, cslug, *_r in CATEGORIES:
        items = by_category[cslug]
        if not items:
            continue
        w(f"  // --- {code}  {cslug} ({len(items)}) ---")
        for a in items:
            featured = ", featured: true" if a["featured"] else ""
            w(f"  {{ slug: {ts_string(a['slug'])}, name: {ts_string(a['name'])}, "
              f"categorySlug: {ts_string(cslug)}, unit: {ts_string(a['unit'])}{featured} }},")
    w("]")
    w("")
    w("""// --- Accessors --------------------------------------------------------------

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug)
}

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function productsInCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug)
}

export function categoriesInWorld(world: CategoryWorld): Category[] {
  return categories.filter((c) => c.world === world)
}

export function featuredProducts(): Product[] {
  return products.filter((p) => p.featured)
}

/** Total articles carried. */
export function totalCategoryItems(): number {
  return categories.reduce((sum, c) => sum + c.itemCount, 0)
}""")

    out = os.path.join(ROOT, "content", "catalog.ts")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
    print(f"\nwrote {out}")


def emit_review(articles, excluded, uncategorised) -> None:
    lines = ["# Catalogue \u2014 items to check", "",
             "Generated by `python3 scripts/build-catalog.py`.",
             "",
             "Article names and categories are inferred from the image filenames.",
             "The rules get most of them right; the ones below are worth a human eye.",
             "Fix them in `scripts/build-catalog.py` (UMLAUT_WORDS / RULES) and re-run \u2014",
             "editing `content/catalog.ts` directly will be overwritten.",
             "",
             "---",
             "",
             "## \u26a0 LAUNCH BLOCKER \u2014 the product photos cannot be published",
             "",
             "`scripts/fetch_images.ts` downloads images from **Google Images**",
             "(`googlethis`), and `scripts/fetch_images_chrome.mjs` scrapes **Bing**.",
             "So the ~490 `.jpg` files in `public/products/` are third-party",
             "photographs belonging to other companies \u2014 manufacturers,",
             "competitors, stock agencies.",
             "",
             "Publishing them on a commercial website is copyright infringement.",
             "In Germany this is one of the most commonly pursued claims, and a",
             "photo-rights Abmahnung typically runs into four figures per image.",
             "",
             "The article list itself is fine \u2014 product names, pack sizes and",
             "categories are factual data, not protected by copyright. Only the",
             "images are the problem.",
             "",
             "Options, best first:",
             "",
             "1. **Photograph the range yourself.** See `public/products/README.md`",
             "   for what is actually worth shooting \u2014 it is far less than 758 items.",
             "2. **Ask the manufacturers.** For branded goods (28 BLACK, Coca-Cola,",
             "   Suntat, Gazi, Milram\u2026) the brand owner will usually supply official",
             "   pack shots to a reseller free of charge. Get the permission in writing.",
             "3. **Ship without them.** Every article without a photo falls back to a",
             "   generated tile that is designed to look deliberate. The site works",
             "   perfectly well this way \u2014 that is what it does today.",
             "",
             "Until this is resolved, delete the scraped `.jpg` files or move them",
             "out of `public/`, or they will be served the moment the site goes live.",
             ""]

    lines += ["## Excluded on purpose", "",
              "These filenames are not sellable articles, so they are not on the site:", ""]
    for slug, why in excluded:
        lines.append(f"- `{slug}` \u2014 {why}")

    if uncategorised:
        lines += ["", "## Could not be categorised", "",
                  "Filed under Trockenware as a fallback \u2014 please tell us where they belong:", ""]
        for slug in uncategorised:
            lines.append(f"- `{slug}`")

    no_unit = [a for a in articles if a["unit"] == "auf Anfrage"]
    lines += ["", f"## No pack size detected ({len(no_unit)})", "",
              "These show \u201eauf Anfrage\u201c instead of a pack size, because the filename",
              "did not contain one. Mostly fresh produce sold by weight, which is fine.", ""]
    for a in no_unit[:60]:
        lines.append(f"- `{a['slug']}` \u2014 {a['name']}")
    if len(no_unit) > 60:
        lines.append(f"- \u2026 and {len(no_unit) - 60} more")

    no_photo = [a for a in articles if not a["hasPhoto"]]
    lines += ["", f"## Placeholder image only ({len(no_photo)})", "",
              "These have a generated grey `.svg` in `public/products/`, not a photo.",
              "The site ignores those and shows its own designed tile instead, which",
              "looks better. Replace with a real `.jpg`/`.webp` when you have one.", ""]
    for a in no_photo[:40]:
        lines.append(f"- `{a['slug']}`")
    if len(no_photo) > 40:
        lines.append(f"- \u2026 and {len(no_photo) - 40} more")

    out = os.path.join(ROOT, "CATALOG-REVIEW.md")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines) + "\n")
    print(f"wrote {out}")


def main() -> None:
    files = [
        f for f in sorted(os.listdir(IMAGE_DIR))
        if os.path.splitext(f)[1].lower() in IMAGE_EXTS
    ]

    excluded: list[tuple[str, str]] = []
    articles: list[dict] = []
    uncategorised: list[str] = []

    seen: set[str] = set()

    for filename in files:
        slug, ext = os.path.splitext(filename)
        slug = slug.lower()

        skip = next((why for pattern, why in EXCLUDE_PATTERNS if pattern.search(slug)), None)
        if skip:
            excluded.append((slug, skip))
            continue

        if slug in seen:
            excluded.append((slug, "duplicate slug"))
            continue
        seen.add(slug)

        category = categorise(slug)
        if category is None:
            uncategorised.append(slug)
            category = "trockenware"  # safest catch-all; flagged for review

        parse_slug, gn_size = extract_gn(slug)
        pack, name_tokens = format_pack(parse_slug.split("-"))
        name = humanise(name_tokens) or humanise(slug.split("-"))
        if gn_size:
            name = re.sub(r"\bGastro\b", f"Gastro {gn_size}", name, count=1)
        # Trailing 1-2 digit leftovers are fold/format specs the pack parser
        # already consumed the meaning of ("2 Lagig 1 4", "3,5 % Fett" tails).
        name = re.sub(r"( \d{1,2})+$", "", name).strip()

        articles.append({
            "slug": slug,
            "name": name,
            "category": category,
            "unit": pack or "auf Anfrage",
            "hasPhoto": ext.lower() in PHOTO_EXTS,
            "needsReview": category == "trockenware" and slug in uncategorised,
            "featured": False,
        })

    by_category: dict[str, list[dict]] = defaultdict(list)
    for article in articles:
        by_category[article["category"]].append(article)

    print(f"articles: {len(articles)}   excluded: {len(excluded)}   uncategorised: {len(uncategorised)}")
    print(f"with real photo: {sum(1 for a in articles if a['hasPhoto'])}")
    print("\nper category:")
    for code, cslug, *_rest in CATEGORIES:
        print(f"  {code} {cslug:<20} {len(by_category[cslug]):>4}")

    if uncategorised:
        print(f"\nUNCATEGORISED ({len(uncategorised)}) — first 40:")
        for slug in uncategorised[:40]:
            print("   ·", slug)

    # One featured article per category: the first with a real photograph.
    for items in by_category.values():
        for article in items:
            if article["hasPhoto"]:
                article["featured"] = True
                break

    emit_catalog(articles, by_category, uncategorised)
    emit_review(articles, excluded, uncategorised)


if __name__ == "__main__":
    main()
