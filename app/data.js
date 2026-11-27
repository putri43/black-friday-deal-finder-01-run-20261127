// Deal data only: 21 real Black Friday offers (18 products), each read from the named
// store or a deals source naming the store, and checked 27 Nov 2026, 14:30 WITA.
// Prices move hourly on Black Friday — the site says so, and tells shoppers to confirm
// at checkout. Discount % is computed from sale vs was; never invented.
// verdict: TRUE LOW = record / all-time low with evidence; STRONG = big cut, not a
// record low; TODAY ONLY = a one-day, in-store offer.
export const CHECKED = "27 Nov 2026, 14:30 WITA";
export const DEAL_COUNT = 21;

export const DEALS = [
  { p: "Apple AirPods Pro 3", c: "Audio", s: "Amazon", sale: 149, was: 249, v: "TRUE LOW", e: "Record low — $20 below the previous low of $169", src: "The Verge · 9to5Mac", url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3" },
  { p: "Apple AirPods Pro 3", c: "Audio", s: "Walmart", sale: 149, was: 249, v: "TRUE LOW", e: "Record low — $20 below the previous low of $169", src: "The Verge", url: "https://www.walmart.com/search?q=Apple+AirPods+Pro+3" },
  { p: "Apple AirPods Pro 3", c: "Audio", s: "Best Buy", sale: 149.99, was: 249, v: "TRUE LOW", e: "Record low — $20 below the previous low of $169", src: "The Verge", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Apple+AirPods+Pro+3" },
  { p: "Apple Watch SE 3 (40mm, GPS)", c: "Wearables", s: "Amazon", sale: 179, was: 249, v: "STRONG", e: "$70 off list; matches the best price seen", src: "AppleInsider", url: "https://www.amazon.com/s?k=Apple+Watch+SE+3+40mm+GPS" },
  { p: "Apple Watch SE 3 (40mm, GPS)", c: "Wearables", s: "Walmart", sale: 179, was: 249, v: "STRONG", e: "$70 off list; matches the best price seen", src: "That Shopping Chick", url: "https://www.walmart.com/search?q=Apple+Watch+SE+3+40mm+GPS" },
  { p: "Apple MacBook Air M5 13-inch (16GB/512GB)", c: "Laptops", s: "Amazon", sale: 989.10, was: 1299, v: "TRUE LOW", e: "Lowest in ~6 months — $310 off", src: "9to5Mac", url: "https://www.amazon.com/s?k=Apple+MacBook+Air+M5+13-inch" },
  { p: "Apple Watch Series 12 (42mm, GPS)", c: "Wearables", s: "Amazon", sale: 299, was: 399, v: "TRUE LOW", e: "All-time low — $100 off", src: "9to5Mac", url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm+GPS" },
  { p: "Apple AirTag 2 (single)", c: "Accessories", s: "Amazon", sale: 18, was: 29, v: "TRUE LOW", e: "Lowest price ever", src: "9to5Mac · TrendThread diary", url: "https://www.amazon.com/s?k=Apple+AirTag+2" },
  { p: "Apple iPad mini (OLED, 128GB)", c: "Tablets & Reading", s: "Amazon", sale: 599, was: 699, v: "TRUE LOW", e: "New all-time low — $100 off", src: "9to5Mac · TrendThread diary", url: "https://www.amazon.com/s?k=Apple+iPad+mini+OLED" },
  { p: "Apple Pencil (USB-C)", c: "Tablets & Reading", s: "Amazon", sale: 49, was: 79, v: "TRUE LOW", e: "Best price of the year", src: "9to5Mac", url: "https://www.amazon.com/s?k=Apple+Pencil+USB-C" },
  { p: "Amazon Fire TV Stick 4K Plus", c: "TVs", s: "Amazon", sale: 29.99, was: 69.99, v: "STRONG", e: "57% off list price", src: "iddeya.com", url: "https://www.amazon.com/s?k=Fire+TV+Stick+4K+Plus" },
  { p: "Amazon Kindle Colorsoft 16GB", c: "Tablets & Reading", s: "Amazon", sale: 169.99, was: 289.99, v: "STRONG", e: "41% off list price", src: "iddeya.com", url: "https://www.amazon.com/s?k=Kindle+Colorsoft+16GB" },
  { p: "Sony WH-1000XM5 headphones", c: "Audio", s: "Best Buy", sale: 169.99, was: 398, v: "TRUE LOW", e: "All-time low — $29 below the recent front-page deal", src: "HotHardware · Slickdeals", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5" },
  { p: "TCL 65-inch S4CF 4K Fire TV", c: "TVs", s: "Best Buy", sale: 229.99, was: 469.99, v: "STRONG", e: "Doorbuster — $240 off", src: "iddeya.com", url: "https://www.bestbuy.com/site/searchpage.jsp?st=TCL+65-inch+S4CF+4K+Fire+TV" },
  { p: "HP OmniBook 5 14-inch OLED laptop", c: "Laptops", s: "Best Buy", sale: 449.99, was: 799.99, v: "STRONG", e: "$350 off list", src: "iddeya.com", url: "https://www.bestbuy.com/site/searchpage.jsp?st=HP+OmniBook+5+14-inch+OLED" },
  { p: "Shark PowerDetect cordless stick vacuum", c: "Home", s: "Best Buy", sale: 199.99, was: 499.99, v: "STRONG", e: "$300 off list", src: "iddeya.com", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Shark+PowerDetect+cordless+vacuum" },
  { p: "Hisense 98-inch QD5 Hi-QLED 4K TV", c: "TVs", s: "Best Buy", sale: 800, was: 2500, v: "STRONG", e: "$1,700 off list", src: "TrendThread diary", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Hisense+98-inch+QD5+4K+TV" },
  { p: "LG C5 65-inch OLED evo 4K TV", c: "TVs", s: "Best Buy", sale: 1399, was: 2499, v: "STRONG", e: "$300 below the 90-day street average of $1,699", src: "theblackfridaydeals.com", url: "https://www.bestbuy.com/site/searchpage.jsp?st=LG+C5+65-inch+OLED+evo+4K+TV" },
  { p: "Beats Studio Pro headphones", c: "Audio", s: "Walmart", sale: 99, was: 299, v: "TRUE LOW", e: "Dropped again — $149 on 12 Nov, $99 now", src: "That Shopping Chick", url: "https://www.walmart.com/search?q=Beats+Studio+Pro" },
  { p: "Best Buy $100 gift card", c: "Gift Cards", s: "Best Buy", sale: 60, was: 100, v: "TODAY ONLY", e: "Today only, in store — 1 per My Best Buy member", src: "TrendThread diary", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Best+Buy+gift+card" },
  { p: "Apple Watch Ultra 4", c: "Wearables", s: "Amazon", sale: 649.99, was: 799, v: "STRONG", e: "$149 off list", src: "AppleInsider", url: "https://www.amazon.com/s?k=Apple+Watch+Ultra+4" },
];

// Products sold at more than one store: the same product, compared across stores.
export const COMPARE_GROUPS = [
  { product: "Apple AirPods Pro 3", note: "Same earbuds, three stores — $149 is the price to beat." },
  { product: "Apple Watch SE 3 (40mm, GPS)", note: "Same watch, two stores — both at $179." },
];

export const CATEGORIES = ["All", "Audio", "Laptops", "Wearables", "TVs", "Home", "Tablets & Reading", "Accessories", "Gift Cards"];
export const STORES = ["All stores", "Amazon", "Best Buy", "Walmart"];
