// Deal data only: 41 real Black Friday offers (36 products), each read from the
// named store or a deals source naming the store. 19 v1 deals checked 27 Nov 2026,
// 14:30 WITA; 2 v1 prices updated and 20 new deals checked 28 Nov 2026, ~01:00 WITA.
// Prices move hourly on Black Friday — the site says so, and tells shoppers to
// confirm at checkout. Discount % is computed from sale vs was; never invented.
// verdict: TRUE LOW = record / all-time low with evidence; STRONG = big cut, not a
// record low; TODAY ONLY = a one-day, in-store offer.
// flag INFLATED WAS = the "was" price is an inflated / comparison value, not the
// street price — the evidence is in flagWhy, and the audit score penalises it.
export const CHECKED = "28 Nov 2026, 01:00 WITA";
export const DEAL_COUNT = 41;

export const DEALS = [
  { p: "Apple AirPods Pro 3", c: "Audio", s: "Amazon", sale: 149, was: 249, v: "TRUE LOW", e: "Record low — $20 below the previous low of $169", src: "The Verge · 9to5Mac", chk: "27 Nov 2026", url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3" },
  { p: "Apple AirPods Pro 3", c: "Audio", s: "Walmart", sale: 149, was: 249, v: "TRUE LOW", e: "Record low — $20 below the previous low of $169", src: "The Verge", chk: "27 Nov 2026", url: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3" },
  { p: "Apple AirPods Pro 3", c: "Audio", s: "Best Buy", sale: 179.99, was: 249, v: "TRUE LOW", e: "Record low — $20 below the previous low of $169", src: "The Verge", chk: "28 Nov 2026", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+Pro+3" },
  { p: "Apple Watch SE 3 (40mm, GPS)", c: "Wearables", s: "Amazon", sale: 179, was: 249, v: "STRONG", e: "$70 off list; matches the best price seen", src: "AppleInsider", chk: "27 Nov 2026", url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm+GPS" },
  { p: "Apple Watch SE 3 (40mm, GPS)", c: "Wearables", s: "Walmart", sale: 179, was: 249, v: "STRONG", e: "$70 off list; matches the best price seen", src: "That Shopping Chick", chk: "27 Nov 2026", url: "https://www.walmart.com/search?q=Apple+Watch+SE+3+40mm+GPS" },
  { p: "Apple MacBook Air M5 13-inch (16GB/512GB)", c: "Laptops", s: "Amazon", sale: 999, was: 1299, v: "TRUE LOW", e: "Lowest in months — $300 off", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Apple+MacBook+Air+M5+13-inch" },
  { p: "Apple Watch Series 12 (42mm, GPS)", c: "Wearables", s: "Amazon", sale: 299, was: 399, v: "TRUE LOW", e: "All-time low — $100 off", src: "9to5Mac", chk: "27 Nov 2026", url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm+GPS" },
  { p: "Apple AirTag 2 (single)", c: "Accessories", s: "Amazon", sale: 18, was: 29, v: "TRUE LOW", e: "Lowest price ever", src: "9to5Mac · TrendThread diary", chk: "27 Nov 2026", url: "https://www.amazon.com/s?k=Apple+AirTag+2" },
  { p: "Apple iPad mini (OLED, 128GB)", c: "Tablets & Reading", s: "Amazon", sale: 599, was: 699, v: "TRUE LOW", e: "New all-time low — $100 off", src: "9to5Mac · TrendThread diary", chk: "27 Nov 2026", url: "https://www.amazon.com/s?k=Apple+iPad+mini+OLED" },
  { p: "Apple Pencil (USB-C)", c: "Tablets & Reading", s: "Amazon", sale: 49, was: 79, v: "TRUE LOW", e: "Best price of the year", src: "9to5Mac", chk: "27 Nov 2026", url: "https://www.amazon.com/s?k=Apple+Pencil+USB-C" },
  { p: "Amazon Fire TV Stick 4K Plus", c: "TVs", s: "Amazon", sale: 29.99, was: 69.99, v: "STRONG", e: "57% off list price", src: "iddeya.com", chk: "27 Nov 2026", flag: "INFLATED WAS", flagWhy: "Amazon raised Echo / Fire TV / Kindle list prices up to 61% in 2026 (Tom's Guide) — $69.99 is the raised list price, not the street price.", url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K+Plus" },
  { p: "Amazon Kindle Colorsoft 16GB", c: "Tablets & Reading", s: "Amazon", sale: 169.99, was: 289.99, v: "STRONG", e: "41% off list price", src: "iddeya.com", chk: "27 Nov 2026", url: "https://www.amazon.com/s?k=Kindle+Colorsoft+16GB" },
  { p: "Sony WH-1000XM5 headphones", c: "Audio", s: "Best Buy", sale: 169.99, was: 398, v: "TRUE LOW", e: "All-time low — $29 below the recent front-page deal", src: "HotHardware · Slickdeals", chk: "27 Nov 2026", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5" },
  { p: "TCL 65-inch S4CF 4K Fire TV", c: "TVs", s: "Best Buy", sale: 229.99, was: 469.99, v: "STRONG", e: "Doorbuster — $240 off", src: "iddeya.com", chk: "27 Nov 2026", url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+S4CF+4K+Fire+TV" },
  { p: "HP OmniBook 5 14-inch OLED laptop", c: "Laptops", s: "Best Buy", sale: 449.99, was: 799.99, v: "STRONG", e: "$350 off list", src: "iddeya.com", chk: "27 Nov 2026", url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED" },
  { p: "Shark PowerDetect cordless stick vacuum", c: "Home", s: "Best Buy", sale: 199.99, was: 499.99, v: "STRONG", e: "$300 off list", src: "iddeya.com", chk: "27 Nov 2026", flag: "INFLATED WAS", flagWhy: "Best Buy's own product page lists $499.99 as 'Comp. Value' — a comparison value, not a regular selling price.", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+cordless+vacuum" },
  { p: "Hisense 98-inch QD5 Hi-QLED 4K TV", c: "TVs", s: "Best Buy", sale: 800, was: 2500, v: "STRONG", e: "$1,700 off list", src: "TrendThread diary", chk: "27 Nov 2026", flag: "INFLATED WAS", flagWhy: "Best Buy itself calls $2,499.99 a 'comparable value', not a selling price (Slickdeals); dealnews already tracked $800 on 6 Nov.", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5+4K+TV" },
  { p: "LG C5 65-inch OLED evo 4K TV", c: "TVs", s: "Best Buy", sale: 1399, was: 2499, v: "STRONG", e: "$300 below the 90-day street average of $1,699", src: "theblackfridaydeals.com", chk: "27 Nov 2026", url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+C5+65-inch+OLED+evo+4K+TV" },
  { p: "Beats Studio Pro headphones", c: "Audio", s: "Walmart", sale: 99, was: 299, v: "TRUE LOW", e: "Dropped again — $149 on 12 Nov, $99 now", src: "That Shopping Chick", chk: "27 Nov 2026", url: "https://www.walmart.com/search?q=Beats+Studio+Pro" },
  { p: "Best Buy $100 gift card", c: "Gift Cards", s: "Best Buy", sale: 60, was: 100, v: "TODAY ONLY", e: "Today only, in store — 1 per My Best Buy member", src: "TrendThread diary", chk: "27 Nov 2026", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Best+Buy+gift+card" },
  { p: "Apple Watch Ultra 4", c: "Wearables", s: "Amazon", sale: 649.99, was: 799, v: "STRONG", e: "$149 off list", src: "AppleInsider", chk: "27 Nov 2026", url: "https://www.amazon.com/s?k=Apple+Watch+Ultra+4" },
  // --- 20 new deals, checked 28 Nov 2026 ---
  { p: "Apple MacBook Neo 256GB", c: "Laptops", s: "Amazon", sale: 599, was: 699, v: "STRONG", e: "$100 off — lowest in months", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Apple+MacBook+Neo+256GB" },
  { p: "Apple MacBook Neo 512GB", c: "Laptops", s: "Amazon", sale: 699, was: 799, v: "STRONG", e: "$100 off — lowest in months", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Apple+MacBook+Neo+512GB" },
  { p: "Apple AirPods Max 2", c: "Audio", s: "Amazon", sale: 419, was: 549, v: "TRUE LOW", e: "All-time low — $130 off, now even lower", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Apple+AirPods+Max+2" },
  { p: "Beats 360 Wireless Over-Ear headphones", c: "Audio", s: "Amazon", sale: 249, was: 349, v: "TRUE LOW", e: "All-time low", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Beats+360+Wireless+Over-Ear" },
  { p: "Apple Watch Series 12 (46mm, GPS)", c: "Wearables", s: "Amazon", sale: 349, was: 449, v: "TRUE LOW", e: "All-time low — $100 off", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+46mm+GPS" },
  { p: "Apple MacBook Air M5 13-inch (16GB/1TB)", c: "Laptops", s: "Amazon", sale: 1199, was: 1599, v: "STRONG", e: "$400 off", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Apple+MacBook+Air+M5+13-inch+1TB" },
  { p: "Amazon Echo Time", c: "Home", s: "Amazon", sale: 100, was: 200, v: "TRUE LOW", e: "All-time low — new touchscreen Echo smart speaker, $100 off", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Amazon+Echo+Time" },
  { p: "Amazon Fire TV Stick 4K (new)", c: "TVs", s: "Amazon", sale: 20, was: 60, v: "TRUE LOW", e: "All-time low — 67% off", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K" },
  { p: "Anker Prime 25W Qi2 3-in-1 MagSafe charger", c: "Accessories", s: "Amazon", sale: 95, was: 150, v: "STRONG", e: "$55 off", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Anker+Prime+25W+Qi2+3-in-1+MagSafe" },
  { p: "Apple iPad Pro M5 13-inch (512GB)", c: "Tablets & Reading", s: "Amazon", sale: 1349, was: 1699, v: "TRUE LOW", e: "$350 off — one of the lowest ever", src: "9to5Toys", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Apple+iPad+Pro+M5+13-inch+512GB" },
  { p: "Nintendo Switch 2 + Mario Kart World bundle", c: "Gaming", s: "Amazon", sale: 499, was: 549.99, v: "STRONG", e: "$50 off the bundle", src: "The Verge", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle" },
  { p: "Nintendo Switch 2 + Mario Kart World bundle", c: "Gaming", s: "Walmart", sale: 499, was: 549.99, v: "STRONG", e: "$50 off the bundle", src: "The Verge", chk: "28 Nov 2026", url: "https://www.walmart.com/search?q=Nintendo+Switch+2+Mario+Kart+World+bundle" },
  { p: "Bose QuietComfort headphones", c: "Audio", s: "Amazon", sale: 169, was: 359, v: "STRONG", e: "$190 off", src: "Tom's Guide", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Bose+QuietComfort+headphones" },
  { p: "Amazon Kindle Paperwhite (2024)", c: "Tablets & Reading", s: "Amazon", sale: 129, was: 199, v: "STRONG", e: "$70 off", src: "Tom's Guide", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Kindle+Paperwhite+2024" },
  { p: "LG 48-inch B6 OLED TV", c: "TVs", s: "Best Buy", sale: 599, was: 1199, v: "STRONG", e: "$600 off", src: "Tom's Guide · TechRadar", chk: "28 Nov 2026", url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+48-inch+B6+OLED+TV" },
  { p: "TCL 75-inch QM8L Mini-LED TV", c: "TVs", s: "Amazon", sale: 1397, was: 2999, v: "STRONG", e: "$1,602 off", src: "Tom's Guide · TechRadar", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=TCL+75-inch+QM8L+Mini-LED+TV" },
  { p: "Samsung 65-inch S84H OLED TV", c: "TVs", s: "Best Buy", sale: 899, was: 2099, v: "STRONG", e: "$1,200 off", src: "dealnews", chk: "28 Nov 2026", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Samsung+65-inch+S84H+OLED+TV" },
  { p: "Ninja Air Fryer Pro 4-in-1", c: "Home", s: "Amazon", sale: 79, was: 129, v: "TRUE LOW", e: "Lowest price ever", src: "Tom's Guide", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+Pro+4-in-1" },
  { p: "Samsung Galaxy Buds 4 Pro", c: "Audio", s: "Amazon", sale: 169.99, was: 249.99, v: "TRUE LOW", e: "Amazon all-time low — $80 off", src: "9to5Toys · SammyGuru", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Samsung+Galaxy+Buds+4+Pro" },
  { p: "Apple iPad mini 7 (A17 Pro, 128GB)", c: "Tablets & Reading", s: "Amazon", sale: 499, was: 599, v: "STRONG", e: "$100 off", src: "AppleInsider · Tom's Guide", chk: "28 Nov 2026", url: "https://www.amazon.com/s?k=Apple+iPad+mini+7+A17+Pro" },
];

// Products sold at more than one store: the same product, compared across stores.
export const COMPARE_GROUPS = [
  { product: "Apple AirPods Pro 3", note: "Same earbuds, three stores — $149 is the price to beat." },
  { product: "Apple Watch SE 3 (40mm, GPS)", note: "Same watch, two stores — both at $179." },
  { product: "Nintendo Switch 2 + Mario Kart World bundle", note: "Same bundle, two stores — both at $499." },
];

// Biggest savings from buying the same product at a cheaper store. The comparison
// price at the other store is the price a named source reported — it is not a deal
// listed above, and the source is named on each row.
export const GAPS = [
  { product: "Apple MacBook Air M5 13-inch (16GB/512GB)", cheap: "Amazon", cheapPrice: 999, pricey: "Best Buy", priceyPrice: 1049, save: 50, src: "Best Buy $1,049 via TheStreet" },
  { product: "Apple AirPods Pro 3", cheap: "Amazon / Walmart", cheapPrice: 149, pricey: "Best Buy", priceyPrice: 179.99, save: 30.99, src: "The Verge" },
  { product: "Sony WH-1000XM5 headphones", cheap: "Best Buy", cheapPrice: 169.99, pricey: "Costco", priceyPrice: 199.99, save: 30, src: "The Verge" },
  { product: "Samsung Galaxy Buds 4 Pro", cheap: "Amazon", cheapPrice: 169.99, pricey: "Samsung.com", priceyPrice: 179.99, save: 10, src: "9to5Toys" },
];

export const CATEGORIES = ["All", "Audio", "Laptops", "Wearables", "TVs", "Home", "Tablets & Reading", "Accessories", "Gaming", "Gift Cards"];
export const STORES = ["All stores", "Amazon", "Best Buy", "Walmart"];
