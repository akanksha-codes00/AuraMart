"use strict";

// ================= PRODUCTS =================

const products = [
  {id:1,name:"Wireless Headphones",price:1499,category:"Electronics",icon:"🎧"},
  {id:2,name:"Smart Watch",price:2199,category:"Electronics",icon:"⌚"},
  {id:7,name:"Bluetooth Speaker",price:1299,category:"Electronics",icon:"🔊"},
  {id:50,name:"Mini Bluetooth Earbuds",price:599,category:"Electronics",icon:"🎧"},
  {id:51,name:"LED Night Lamp",price:299,category:"Electronics",icon:"💡"},
  {id:52,name:"Mobile Phone Stand",price:149,category:"Electronics",icon:"📱"},
  {id:53,name:"USB Charging Cable",price:99,category:"Electronics",icon:"🔌"},
  {id:54,name:"Portable Mini Fan",price:399,category:"Electronics",icon:"🌀"},
  {id:55,name:"Wireless Mouse",price:349,category:"Electronics",icon:"🖱️"},
  {id:56,name:"Digital Alarm Clock",price:299,category:"Electronics",icon:"⏰"},
  {id:57,name:"LED Desk Light",price:349,category:"Electronics",icon:"💡"},
  {id:80,name:"Bluetooth Speaker",price:1299,category:"Electronics",icon:"🔊"},
  {id:81,name:"Gaming Keyboard",price:1799,category:"Electronics",icon:"⌨️"},
  {id:82,name:"Power Bank",price:999,category:"Electronics",icon:"🔋"},
  {id:90,name:"Smart LED Bulb",price:399,category:"Electronics",icon:"💡"},
  {id:91,name:"Wireless Charger",price:899,category:"Electronics",icon:"🔌"},
  {id:92,name:"Mini Projector",price:4999,category:"Electronics",icon:"📽️"},
  {id:93,name:"USB Hub",price:599,category:"Electronics",icon:"🔗"},
  {id:94,name:"Neckband Earphones",price:799,category:"Electronics",icon:"🎧"},

  {id:4,name:"Casual Sneakers",price:1799,category:"Fashion",icon:"👟"},
  {id:5,name:"Classic Sunglasses",price:799,category:"Fashion",icon:"🕶️"},
  {id:30,name:"Women's Printed Kurti",price:399,category:"Fashion",icon:"👗"},
  {id:31,name:"Floral Cotton Kurti",price:449,category:"Fashion",icon:"🌸"},
  {id:32,name:"Women's Casual Top",price:299,category:"Fashion",icon:"👚"},
  {id:33,name:"Designer Saree",price:699,category:"Fashion",icon:"🥻"},
  {id:34,name:"Women's Palazzo Set",price:599,category:"Fashion",icon:"👖"},
  {id:35,name:"Men's Casual Shirt",price:499,category:"Fashion",icon:"👔"},
  {id:36,name:"Men's Printed T-Shirt",price:299,category:"Fashion",icon:"👕"},
  {id:37,name:"Women's Western Dress",price:549,category:"Fashion",icon:"👗"},
  {id:38,name:"Denim Jeans",price:699,category:"Fashion",icon:"👖"},
  {id:39,name:"Women's Night Suit",price:499,category:"Fashion",icon:"🌙"},
  {id:83,name:"Stylish Hoodie",price:1199,category:"Fashion",icon:"🧥"},
  {id:84,name:"Women's Kurti",price:799,category:"Fashion",icon:"👗"},
  {id:95,name:"Printed Summer Dress",price:999,category:"Fashion",icon:"👗"},
  {id:96,name:"Cotton Shirt",price:699,category:"Fashion",icon:"👔"},
  {id:97,name:"Cargo Pants",price:1199,category:"Fashion",icon:"👖"},
  {id:98,name:"Running Shoes",price:1799,category:"Fashion",icon:"👟"},
  {id:99,name:"Winter Sweater",price:1099,category:"Fashion",icon:"🧶"},

  {id:3,name:"Stylish Backpack",price:999,category:"Accessories",icon:"🎒"},
  {id:6,name:"Travel Bottle",price:499,category:"Accessories",icon:"🧴"},
  {id:8,name:"Fashion Watch",price:1599,category:"Accessories",icon:"⌚"},
  {id:40,name:"Fashion Earrings Set",price:149,category:"Accessories",icon:"💎"},
  {id:41,name:"Women's Handbag",price:499,category:"Accessories",icon:"👜"},
  {id:42,name:"Trendy Hair Clips",price:99,category:"Accessories",icon:"🎀"},
  {id:43,name:"Fashion Bracelet",price:129,category:"Accessories",icon:"📿"},
  {id:44,name:"Women's Wallet",price:199,category:"Accessories",icon:"👛"},
  {id:45,name:"Makeup Brush Set",price:249,category:"Accessories",icon:"🖌️"},
  {id:46,name:"Decorative Necklace",price:199,category:"Accessories",icon:"📿"},
  {id:47,name:"Ladies Sling Bag",price:399,category:"Accessories",icon:"👜"},
  {id:48,name:"Stylish Hair Band",price:99,category:"Accessories",icon:"🎀"},
  {id:49,name:"Makeup Organizer",price:299,category:"Accessories",icon:"🧴"},
  {id:58,name:"Mobile Back Cover",price:149,category:"Accessories",icon:"📱"},
  {id:59,name:"Travel Jewellery Box",price:249,category:"Accessories",icon:"💍"},
  {id:85,name:"Leather Handbag",price:1499,category:"Accessories",icon:"👜"},
  {id:86,name:"Analog Watch",price:1299,category:"Accessories",icon:"⌚"},
  {id:100,name:"Travel Backpack",price:1299,category:"Accessories",icon:"🎒"},
  {id:101,name:"Silver Pendant",price:599,category:"Accessories",icon:"📿"},
  {id:102,name:"Leather Belt",price:399,category:"Accessories",icon:"👖"},
  {id:103,name:"Hair Claw Clips",price:149,category:"Accessories",icon:"🎀"},
  {id:104,name:"Fashion Earrings",price:299,category:"Accessories",icon:"💎"},

  {id:60,name:"Face Wash",price:199,category:"Personal Care",icon:"🧴"},
  {id:61,name:"Body Lotion",price:249,category:"Personal Care",icon:"🧴"},
  {id:62,name:"Hair Shampoo",price:179,category:"Personal Care",icon:"🫧"},
  {id:63,name:"Hair Conditioner",price:199,category:"Personal Care",icon:"🧖"},
  {id:64,name:"Hand Wash",price:99,category:"Personal Care",icon:"🧼"},
  {id:87,name:"Vitamin C Face Wash",price:299,category:"Personal Care",icon:"🧴"},
  {id:88,name:"Aloe Vera Gel",price:199,category:"Personal Care",icon:"🌿"},
  {id:89,name:"Sunscreen SPF 50",price:399,category:"Personal Care",icon:"☀️"},
  {id:105,name:"Hydrating Face Serum",price:499,category:"Personal Care",icon:"🧴"},
  {id:106,name:"Lip Balm",price:149,category:"Personal Care",icon:"💄"},
  {id:107,name:"Gentle Face Cleanser",price:299,category:"Personal Care",icon:"🫧"},
  {id:108,name:"Hand Cream",price:199,category:"Personal Care",icon:"🧴"},
  {id:109,name:"Hair Conditioner",price:349,category:"Personal Care",icon:"🧖"},

  {id:65,name:"Decorative Table Lamp",price:599,category:"Home & Living",icon:"💡"},
  {id:66,name:"Soft Cushion Set",price:399,category:"Home & Living",icon:"🛋️"},
  {id:67,name:"Wall Clock",price:499,category:"Home & Living",icon:"🕰️"},
  {id:68,name:"Storage Organizer",price:299,category:"Home & Living",icon:"🧺"},
  {id:69,name:"Decorative Flower Vase",price:349,category:"Home & Living",icon:"🏺"},

  {id:70,name:"Lipstick",price:249,category:"Beauty",icon:"💄"},
  {id:71,name:"Nail Paint Set",price:199,category:"Beauty",icon:"💅"},
  {id:72,name:"Face Serum",price:399,category:"Beauty",icon:"✨"},
  {id:73,name:"Makeup Kit",price:599,category:"Beauty",icon:"💋"},
  {id:74,name:"Compact Powder",price:249,category:"Beauty",icon:"🪞"},

  {id:75,name:"Yoga Mat",price:499,category:"Sports & Fitness",icon:"🧘"},
  {id:76,name:"Skipping Rope",price:149,category:"Sports & Fitness",icon:"🏃"},
  {id:77,name:"Gym Water Bottle",price:299,category:"Sports & Fitness",icon:"🥤"},
  {id:78,name:"Sports Bag",price:699,category:"Sports & Fitness",icon:"🎒"},
  {id:79,name:"Fitness Resistance Bands",price:249,category:"Sports & Fitness",icon:"💪"},
  // ===== NEW PRODUCTS: 110-159 =====

  // ELECTRONICS
  {id:110,name:"Smart LED Strip Lights",price:499,category:"Electronics",icon:"💡"},
  {id:111,name:"Laptop Cooling Pad",price:799,category:"Electronics",icon:"💻"},
  {id:112,name:"Wireless Gaming Mouse",price:599,category:"Electronics",icon:"🖱️"},
  {id:113,name:"Mini Power Bank",price:699,category:"Electronics",icon:"🔋"},
  {id:114,name:"HD Webcam",price:999,category:"Electronics",icon:"📷"},
  {id:115,name:"Portable Bluetooth Keyboard",price:899,category:"Electronics",icon:"⌨️"},
  {id:116,name:"Mobile Tripod Stand",price:349,category:"Electronics",icon:"📱"},
  {id:117,name:"Digital Smart Watch",price:1599,category:"Electronics",icon:"⌚"},

  // FASHION
  {id:118,name:"Oversized T-Shirt",price:399,category:"Fashion",icon:"👕"},
  {id:119,name:"Women's Denim Jacket",price:1199,category:"Fashion",icon:"🧥"},
  {id:120,name:"Floral Maxi Dress",price:899,category:"Fashion",icon:"👗"},
  {id:121,name:"Cotton Palazzo",price:499,category:"Fashion",icon:"👖"},
  {id:122,name:"Printed Hoodie",price:999,category:"Fashion",icon:"🧥"},
  {id:123,name:"Casual Loafers",price:899,category:"Fashion",icon:"👞"},
  {id:124,name:"Ethnic Wear Suit",price:1299,category:"Fashion",icon:"👗"},
  {id:125,name:"Winter Jacket",price:1499,category:"Fashion",icon:"🧥"},

  // ACCESSORIES
  {id:126,name:"Pearl Hair Clips",price:149,category:"Accessories",icon:"🎀"},
  {id:127,name:"Mini Crossbody Bag",price:599,category:"Accessories",icon:"👜"},
  {id:128,name:"Butterfly Pendant",price:249,category:"Accessories",icon:"🦋"},
  {id:129,name:"Stylish Wrist Watch",price:999,category:"Accessories",icon:"⌚"},
  {id:130,name:"Sunglasses Case",price:199,category:"Accessories",icon:"🕶️"},
  {id:131,name:"Travel Makeup Pouch",price:299,category:"Accessories",icon:"👝"},
  {id:132,name:"Charm Bracelet",price:199,category:"Accessories",icon:"📿"},

  // PERSONAL CARE
  {id:133,name:"Rose Water Toner",price:179,category:"Personal Care",icon:"🌹"},
  {id:134,name:"Body Scrub",price:249,category:"Personal Care",icon:"🧴"},
  {id:135,name:"Refreshing Face Mist",price:199,category:"Personal Care",icon:"💦"},
  {id:136,name:"Hair Serum",price:299,category:"Personal Care",icon:"🫧"},
  {id:137,name:"Moisturizing Hand Wash",price:149,category:"Personal Care",icon:"🧼"},
  {id:138,name:"Body Butter",price:349,category:"Personal Care",icon:"🧴"},

  // HOME & LIVING
  {id:139,name:"Decorative Wall Art",price:499,category:"Home & Living",icon:"🖼️"},
  {id:140,name:"Ceramic Coffee Mug Set",price:399,category:"Home & Living",icon:"☕"},
  {id:141,name:"Fluffy Cushion",price:299,category:"Home & Living",icon:"🛋️"},
  {id:142,name:"Artificial Plant Pot",price:249,category:"Home & Living",icon:"🪴"},
  {id:143,name:"Fairy String Lights",price:349,category:"Home & Living",icon:"✨"},
  {id:144,name:"Decorative Storage Basket",price:299,category:"Home & Living",icon:"🧺"},
  {id:145,name:"Bedsheet Set",price:799,category:"Home & Living",icon:"🛏️"},

  // BEAUTY
  {id:146,name:"Blush Palette",price:299,category:"Beauty",icon:"🌸"},
  {id:147,name:"Matte Lip Gloss",price:199,category:"Beauty",icon:"💄"},
  {id:148,name:"Eyeshadow Palette",price:499,category:"Beauty",icon:"🎨"},
  {id:149,name:"Makeup Setting Spray",price:349,category:"Beauty",icon:"✨"},
  {id:150,name:"Nail Art Kit",price:249,category:"Beauty",icon:"💅"},
  {id:151,name:"Highlighter Palette",price:299,category:"Beauty",icon:"🌟"},

  // SPORTS & FITNESS
  {id:152,name:"Adjustable Dumbbells",price:1499,category:"Sports & Fitness",icon:"🏋️"},
  {id:153,name:"Yoga Block Set",price:299,category:"Sports & Fitness",icon:"🧘"},
  {id:154,name:"Fitness Hand Gripper",price:199,category:"Sports & Fitness",icon:"💪"},
  {id:155,name:"Sports Cap",price:249,category:"Sports & Fitness",icon:"🧢"},
  {id:156,name:"Skipping Exercise Mat",price:399,category:"Sports & Fitness",icon:"🏃"},
  {id:157,name:"Gym Gloves",price:299,category:"Sports & Fitness",icon:"🥊"},
  {id:158,name:"Sports Knee Support",price:249,category:"Sports & Fitness",icon:"🏃"},
  {id:159,name:"Fitness Resistance Kit",price:499,category:"Sports & Fitness",icon:"💪"},
  // ===== WINTER COLLECTION: 160-189 =====

  // SWEATERS
  {id:160,name:"Women's Woolen Sweater",price:799,category:"Fashion",icon:"🧶"},
  {id:161,name:"Men's Classic Sweater",price:899,category:"Fashion",icon:"🧥"},
  {id:162,name:"Cute Pink Sweater",price:699,category:"Fashion",icon:"🩷"},
  {id:163,name:"High Neck Winter Sweater",price:849,category:"Fashion",icon:"🧶"},
  {id:164,name:"Oversized Knit Sweater",price:999,category:"Fashion",icon:"🧥"},

  // HOODIES & SWEATSHIRTS
  {id:165,name:"Women's Fleece Hoodie",price:899,category:"Fashion",icon:"🧥"},
  {id:166,name:"Men's Casual Hoodie",price:999,category:"Fashion",icon:"👕"},
  {id:167,name:"Cute Printed Hoodie",price:799,category:"Fashion",icon:"🌸"},
  {id:168,name:"Oversized Winter Sweatshirt",price:749,category:"Fashion",icon:"👚"},
  {id:169,name:"Teddy Fleece Hoodie",price:1099,category:"Fashion",icon:"🧸"},

  // JACKETS & COATS
  {id:170,name:"Women's Puffer Jacket",price:1499,category:"Fashion",icon:"🧥"},
  {id:171,name:"Men's Winter Jacket",price:1699,category:"Fashion",icon:"🧥"},
  {id:172,name:"Women's Long Woolen Coat",price:1999,category:"Fashion",icon:"🧥"},
  {id:173,name:"Denim Winter Jacket",price:1299,category:"Fashion",icon:"🧥"},
  {id:174,name:"Fur Collar Jacket",price:1599,category:"Fashion",icon:"❄️"},

  // CARDIGANS
  {id:175,name:"Women's Knitted Cardigan",price:899,category:"Fashion",icon:"🧶"},
  {id:176,name:"Cute Button Cardigan",price:799,category:"Fashion",icon:"🩷"},
  {id:177,name:"Long Winter Cardigan",price:1099,category:"Fashion",icon:"🧥"},
  {id:178,name:"Floral Knit Cardigan",price:949,category:"Fashion",icon:"🌸"},

  // WINTER BOTTOM WEAR
  {id:179,name:"Women's Woolen Leggings",price:399,category:"Fashion",icon:"👖"},
  {id:180,name:"Fleece Winter Trousers",price:699,category:"Fashion",icon:"👖"},
  {id:181,name:"Warm Jogger Pants",price:599,category:"Fashion",icon:"👖"},
  {id:182,name:"Winter Palazzo Pants",price:649,category:"Fashion",icon:"👖"},

  // WINTER ACCESSORIES
  {id:183,name:"Woolen Muffler",price:299,category:"Accessories",icon:"🧣"},
  {id:184,name:"Winter Woolen Cap",price:199,category:"Accessories",icon:"🧢"},
  {id:185,name:"Warm Winter Gloves",price:249,category:"Accessories",icon:"🧤"},
  {id:186,name:"Cute Ear Muffs",price:299,category:"Accessories",icon:"🎧"},
  {id:187,name:"Woolen Socks Pack",price:199,category:"Accessories",icon:"🧦"},
  {id:188,name:"Winter Scarf",price:349,category:"Accessories",icon:"🧣"},
  {id:189,name:"Thermal Innerwear Set",price:599,category:"Fashion",icon:"🧥"},
  // ===== NEW COLLECTION: 190-269 =====

  // ELECTRONICS
  {id:190,name:"Laptop Backpack",price:999,category:"Electronics",icon:"💻"},
  {id:191,name:"Mechanical Gaming Keyboard",price:2499,category:"Electronics",icon:"⌨️"},
  {id:192,name:"Wireless Bluetooth Headset",price:1299,category:"Electronics",icon:"🎧"},
  {id:193,name:"Smart Fitness Band",price:1199,category:"Electronics",icon:"⌚"},
  {id:194,name:"Ring Light with Stand",price:699,category:"Electronics",icon:"💡"},
  {id:195,name:"Mini USB Desk Fan",price:299,category:"Electronics",icon:"🌀"},
  {id:196,name:"Laptop Stand",price:599,category:"Electronics",icon:"💻"},
  {id:197,name:"Wireless Presenter",price:799,category:"Electronics",icon:"🖱️"},
  {id:198,name:"HDMI Cable",price:199,category:"Electronics",icon:"🔌"},
  {id:199,name:"Portable SSD Case",price:399,category:"Electronics",icon:"💾"},
  {id:200,name:"Smart Digital Thermometer",price:349,category:"Electronics",icon:"🌡️"},

  // FASHION
  {id:201,name:"Women's Anarkali Suit",price:1299,category:"Fashion",icon:"👗"},
  {id:202,name:"Printed Cotton Saree",price:899,category:"Fashion",icon:"🥻"},
  {id:203,name:"Women's Denim Jeans",price:799,category:"Fashion",icon:"👖"},
  {id:204,name:"Men's Formal Trousers",price:899,category:"Fashion",icon:"👖"},
  {id:205,name:"Women's Crop Top",price:349,category:"Fashion",icon:"👚"},
  {id:206,name:"Men's Polo T-Shirt",price:499,category:"Fashion",icon:"👕"},
  {id:207,name:"Floral Printed Kurta",price:599,category:"Fashion",icon:"🌸"},
  {id:208,name:"Women's Co-ord Set",price:999,category:"Fashion",icon:"👗"},
  {id:209,name:"Men's Denim Jacket",price:1199,category:"Fashion",icon:"🧥"},
  {id:210,name:"Women's Winter Poncho",price:899,category:"Fashion",icon:"🧶"},
  {id:211,name:"Casual Canvas Shoes",price:799,category:"Fashion",icon:"👟"},
  {id:212,name:"Women's Printed Leggings",price:299,category:"Fashion",icon:"👖"},

  // ACCESSORIES
  {id:213,name:"Heart Shape Earrings",price:149,category:"Accessories",icon:"💖"},
  {id:214,name:"Pearl Necklace Set",price:399,category:"Accessories",icon:"📿"},
  {id:215,name:"Cute Mini Wallet",price:249,category:"Accessories",icon:"👛"},
  {id:216,name:"Floral Hair Scrunchies",price:99,category:"Accessories",icon:"🌸"},
  {id:217,name:"Premium Sunglasses",price:699,category:"Accessories",icon:"🕶️"},
  {id:218,name:"Women's Tote Bag",price:599,category:"Accessories",icon:"👜"},
  {id:219,name:"Cute Phone Charm",price:129,category:"Accessories",icon:"📱"},
  {id:220,name:"Butterfly Hair Band",price:149,category:"Accessories",icon:"🦋"},
  {id:221,name:"Gold Plated Bracelet",price:299,category:"Accessories",icon:"✨"},
  {id:222,name:"Travel Passport Holder",price:249,category:"Accessories",icon:"🛂"},

  // PERSONAL CARE
  {id:223,name:"Coconut Hair Oil",price:199,category:"Personal Care",icon:"🥥"},
  {id:224,name:"Vitamin E Body Lotion",price:299,category:"Personal Care",icon:"🧴"},
  {id:225,name:"Aloe Vera Face Gel",price:179,category:"Personal Care",icon:"🌿"},
  {id:226,name:"Gentle Body Wash",price:249,category:"Personal Care",icon:"🫧"},
  {id:227,name:"Anti-Frizz Hair Serum",price:349,category:"Personal Care",icon:"💧"},
  {id:228,name:"Rose Water Face Toner",price:149,category:"Personal Care",icon:"🌹"},
  {id:229,name:"Foot Care Cream",price:199,category:"Personal Care",icon:"🧴"},
  {id:230,name:"Refreshing Shower Gel",price:199,category:"Personal Care",icon:"🫧"},
  {id:231,name:"Hair Mask",price:299,category:"Personal Care",icon:"🧖"},
  {id:232,name:"Handmade Bath Soap Set",price:249,category:"Personal Care",icon:"🧼"},

  // HOME & LIVING
  {id:233,name:"Aesthetic LED Moon Lamp",price:499,category:"Home & Living",icon:"🌙"},
  {id:234,name:"Cute Ceramic Flower Pot",price:299,category:"Home & Living",icon:"🪴"},
  {id:235,name:"Macrame Wall Hanging",price:399,category:"Home & Living",icon:"🪢"},
  {id:236,name:"Aesthetic Photo Frame",price:249,category:"Home & Living",icon:"🖼️"},
  {id:237,name:"Decorative Bedside Lamp",price:599,category:"Home & Living",icon:"💡"},
  {id:238,name:"Cute Printed Bedsheet",price:699,category:"Home & Living",icon:"🛏️"},
  {id:239,name:"Kitchen Storage Jars",price:349,category:"Home & Living",icon:"🫙"},
  {id:240,name:"Decorative Mirror",price:499,category:"Home & Living",icon:"🪞"},
  {id:241,name:"Aesthetic Desk Organizer",price:299,category:"Home & Living",icon:"🗂️"},
  {id:242,name:"Soft Plush Cushion",price:349,category:"Home & Living",icon:"🧸"},

  // BEAUTY
  {id:243,name:"Matte Liquid Lipstick",price:249,category:"Beauty",icon:"💄"},
  {id:244,name:"Blush and Highlighter Duo",price:399,category:"Beauty",icon:"🌸"},
  {id:245,name:"Makeup Sponge Set",price:149,category:"Beauty",icon:"🩷"},
  {id:246,name:"Glitter Eyeshadow Kit",price:349,category:"Beauty",icon:"✨"},
  {id:247,name:"Nail Polish Collection",price:299,category:"Beauty",icon:"💅"},
  {id:248,name:"Makeup Fixing Mist",price:299,category:"Beauty",icon:"💦"},
  {id:249,name:"Tinted Lip Balm",price:179,category:"Beauty",icon:"💋"},
  {id:250,name:"Eyebrow Pencil Set",price:149,category:"Beauty",icon:"🖌️"},
  {id:251,name:"Compact Makeup Mirror",price:199,category:"Beauty",icon:"🪞"},
  {id:252,name:"Makeup Travel Kit",price:599,category:"Beauty",icon:"💄"},

  // SPORTS & FITNESS
  {id:253,name:"Adjustable Yoga Strap",price:199,category:"Sports & Fitness",icon:"🧘"},
  {id:254,name:"Sports Skipping Rope",price:149,category:"Sports & Fitness",icon:"🏃"},
  {id:255,name:"Gym Duffle Bag",price:799,category:"Sports & Fitness",icon:"🎒"},
  {id:256,name:"Yoga Meditation Cushion",price:499,category:"Sports & Fitness",icon:"🧘"},
  {id:257,name:"Sports Wrist Band",price:149,category:"Sports & Fitness",icon:"💪"},
  {id:258,name:"Fitness Foam Roller",price:499,category:"Sports & Fitness",icon:"🏋️"},
  {id:259,name:"Insulated Gym Shaker",price:299,category:"Sports & Fitness",icon:"🥤"},
  {id:260,name:"Cricket Practice Gloves",price:399,category:"Sports & Fitness",icon:"🏏"},
  {id:261,name:"Badminton Racket",price:699,category:"Sports & Fitness",icon:"🏸"},
  {id:262,name:"Sports Ankle Support",price:249,category:"Sports & Fitness",icon:"🏃"},

  // EXTRA WINTER & LIFESTYLE
  {id:263,name:"Fleece Winter Socks",price:199,category:"Fashion",icon:"🧦"},
  {id:264,name:"Women's Woolen Shawl",price:699,category:"Fashion",icon:"🧣"},
  {id:265,name:"Knitted Winter Beanie",price:249,category:"Accessories",icon:"🧢"},
  {id:266,name:"Cute Teddy Keychain",price:99,category:"Accessories",icon:"🧸"},
  {id:267,name:"Winter Thermal Socks",price:179,category:"Accessories",icon:"🧦"},
  {id:268,name:"Printed Travel Mug",price:299,category:"Home & Living",icon:"☕"},
  {id:269,name:"Cute Mini Storage Box",price:199,category:"Home & Living",icon:"🎀"},
  // ===== NEW COLLECTION: 265-294 =====

  // ELECTRONICS
  {id:265,name:"Knitted Winter Beanie",price:299,category:"Fashion",icon:"🧢"},
  {id:266,name:"Wireless Gaming Headset",price:1599,category:"Electronics",icon:"🎧"},
  {id:267,name:"Portable Bluetooth Microphone",price:899,category:"Electronics",icon:"🎤"},
  {id:268,name:"Rechargeable Table Fan",price:699,category:"Electronics",icon:"🌀"},
  {id:269,name:"Smart Digital Clock",price:499,category:"Electronics",icon:"⏰"},

  // FASHION
  {id:270,name:"Women's Printed Kurta Set",price:899,category:"Fashion",icon:"👗"},
  {id:271,name:"Men's Casual Jacket",price:1199,category:"Fashion",icon:"🧥"},
  {id:272,name:"Women's Winter Tracksuit",price:999,category:"Fashion",icon:"👚"},
  {id:273,name:"Elegant Party Wear Saree",price:1499,category:"Fashion",icon:"🥻"},
  {id:274,name:"High Waist Wide Leg Jeans",price:899,category:"Fashion",icon:"👖"},

  // ACCESSORIES
  {id:275,name:"Cute Butterfly Hair Clips",price:129,category:"Accessories",icon:"🦋"},
  {id:276,name:"Premium Travel Handbag",price:799,category:"Accessories",icon:"👜"},
  {id:277,name:"Heart Pendant Necklace",price:249,category:"Accessories",icon:"💖"},
  {id:278,name:"Aesthetic Phone Case",price:199,category:"Accessories",icon:"📱"},

  // PERSONAL CARE
  {id:279,name:"Vitamin C Body Lotion",price:299,category:"Personal Care",icon:"🧴"},
  {id:280,name:"Refreshing Face Cleanser",price:249,category:"Personal Care",icon:"🫧"},
  {id:281,name:"Nourishing Hair Oil",price:199,category:"Personal Care",icon:"🌿"},
  {id:282,name:"Aloe Vera Moisturizer",price:249,category:"Personal Care",icon:"🌱"},

  // HOME & LIVING
  {id:283,name:"Aesthetic Table Decor",price:349,category:"Home & Living",icon:"🏡"},
  {id:284,name:"Cute LED Cloud Lamp",price:599,category:"Home & Living",icon:"☁️"},
  {id:285,name:"Decorative Wall Shelf",price:499,category:"Home & Living",icon:"🪴"},
  {id:286,name:"Luxury Blanket",price:899,category:"Home & Living",icon:"🛏️"},

  // BEAUTY
  {id:287,name:"Rose Gold Makeup Kit",price:699,category:"Beauty",icon:"💄"},
  {id:288,name:"Peach Blush Palette",price:299,category:"Beauty",icon:"🍑"},
  {id:289,name:"Glossy Lip Tint Set",price:349,category:"Beauty",icon:"💋"},

  // SPORTS & FITNESS
  {id:290,name:"Premium Yoga Mat",price:699,category:"Sports & Fitness",icon:"🧘"},
  {id:291,name:"Adjustable Fitness Rope",price:199,category:"Sports & Fitness",icon:"🏃"},
  {id:292,name:"Gym Training Gloves",price:299,category:"Sports & Fitness",icon:"🥊"},

  // EXTRA LIFESTYLE
  {id:293,name:"Cute Plush Teddy Bear",price:499,category:"Home & Living",icon:"🧸"},
  {id:294,name:"Aesthetic Ceramic Mug",price:249,category:"Home & Living",icon:"☕"},
  // ===== NEW COLLECTION: 270-319 =====

  // ELECTRONICS
  {id:270,name:"Smart LED Projector",price:2999,category:"Electronics",icon:"📽️"},
  {id:271,name:"Wireless Gaming Headset",price:1799,category:"Electronics",icon:"🎧"},
  {id:272,name:"Portable Laptop Stand",price:699,category:"Electronics",icon:"💻"},
  {id:273,name:"Mini Bluetooth Printer",price:1999,category:"Electronics",icon:"🖨️"},
  {id:274,name:"USB Rechargeable Lamp",price:399,category:"Electronics",icon:"💡"},
  {id:275,name:"Smart Digital Clock",price:599,category:"Electronics",icon:"⏰"},
  {id:276,name:"Wireless Microphone",price:999,category:"Electronics",icon:"🎤"},

  // FASHION
  {id:277,name:"Elegant Anarkali Dress",price:1499,category:"Fashion",icon:"👗"},
  {id:278,name:"Women's Floral Kurta",price:599,category:"Fashion",icon:"🌸"},
  {id:279,name:"Oversized Denim Shirt",price:899,category:"Fashion",icon:"👔"},
  {id:280,name:"Casual Cotton Trousers",price:699,category:"Fashion",icon:"👖"},
  {id:281,name:"Women's Party Wear Gown",price:1799,category:"Fashion",icon:"👗"},
  {id:282,name:"Printed Winter Cardigan",price:999,category:"Fashion",icon:"🧶"},
  {id:283,name:"Classic Denim Shorts",price:499,category:"Fashion",icon:"🩳"},

  // ACCESSORIES
  {id:284,name:"Aesthetic Mini Sling Bag",price:499,category:"Accessories",icon:"👜"},
  {id:285,name:"Pearl Hair Band",price:149,category:"Accessories",icon:"🎀"},
  {id:286,name:"Butterfly Earrings",price:199,category:"Accessories",icon:"🦋"},
  {id:287,name:"Premium Leather Wallet",price:399,category:"Accessories",icon:"👛"},
  {id:288,name:"Cute Phone Cover",price:199,category:"Accessories",icon:"📱"},
  {id:289,name:"Elegant Pendant Set",price:349,category:"Accessories",icon:"📿"},
  {id:290,name:"Travel Cosmetic Pouch",price:249,category:"Accessories",icon:"👝"},

  // PERSONAL CARE
  {id:291,name:"Lavender Body Lotion",price:299,category:"Personal Care",icon:"💜"},
  {id:292,name:"Vitamin E Face Cream",price:249,category:"Personal Care",icon:"🧴"},
  {id:293,name:"Refreshing Body Mist",price:349,category:"Personal Care",icon:"🌸"},
  {id:294,name:"Aloe Vera Shampoo",price:199,category:"Personal Care",icon:"🌿"},
  {id:295,name:"Hydrating Face Wash",price:179,category:"Personal Care",icon:"🫧"},
  {id:296,name:"Nourishing Hair Mask",price:299,category:"Personal Care",icon:"🧖"},

  // HOME & LIVING
  {id:297,name:"Aesthetic Table Clock",price:399,category:"Home & Living",icon:"🕰️"},
  {id:298,name:"Pastel Ceramic Vase",price:349,category:"Home & Living",icon:"🏺"},
  {id:299,name:"Cute Butterfly Wall Decor",price:299,category:"Home & Living",icon:"🦋"},
  {id:300,name:"Fluffy Decorative Rug",price:799,category:"Home & Living",icon:"🧶"},
  {id:301,name:"Aesthetic Desk Lamp",price:499,category:"Home & Living",icon:"💡"},
  {id:302,name:"Decorative Storage Box",price:249,category:"Home & Living",icon:"🎁"},

  // BEAUTY
  {id:303,name:"Peach Blush Palette",price:299,category:"Beauty",icon:"🍑"},
  {id:304,name:"Glossy Lip Tint",price:199,category:"Beauty",icon:"💄"},
  {id:305,name:"Pastel Nail Paint Set",price:249,category:"Beauty",icon:"💅"},
  {id:306,name:"Makeup Brush Collection",price:399,category:"Beauty",icon:"🖌️"},
  {id:307,name:"Shimmer Highlighter",price:299,category:"Beauty",icon:"✨"},
  {id:308,name:"Cute Makeup Organizer",price:349,category:"Beauty",icon:"🪞"},

  // SPORTS & FITNESS
  {id:309,name:"Premium Yoga Mat",price:699,category:"Sports & Fitness",icon:"🧘"},
  {id:310,name:"Fitness Resistance Rope",price:249,category:"Sports & Fitness",icon:"💪"},
  {id:311,name:"Sports Gym Gloves",price:299,category:"Sports & Fitness",icon:"🥊"},
  {id:312,name:"Insulated Sports Bottle",price:399,category:"Sports & Fitness",icon:"🥤"},
  {id:313,name:"Badminton Kit",price:999,category:"Sports & Fitness",icon:"🏸"},
  {id:314,name:"Adjustable Fitness Bench",price:2499,category:"Sports & Fitness",icon:"🏋️"},

  // EXTRA LIFESTYLE
  {id:315,name:"Cute Plush Teddy Bear",price:499,category:"Home & Living",icon:"🧸"},
  {id:316,name:"Aesthetic Mini Diary",price:149,category:"Accessories",icon:"📔"},
  {id:317,name:"Pastel Stationery Set",price:299,category:"Accessories",icon:"✏️"},
  {id:318,name:"Reusable Shopping Tote",price:199,category:"Accessories",icon:"🛍️"},
  {id:319,name:"Decorative Photo Album",price:399,category:"Home & Living",icon:"📸"},
];

// ================= BASIC FUNCTIONS =================

const $ = id => document.getElementById(id);

const money = value =>
  "₹" + Number(value).toLocaleString("en-IN");

const safeRead = (key, fallback) => {
  try {
    const parsed = JSON.parse(localStorage.getItem(key));
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
};

// ================= LOCAL STORAGE =================

let cart = safeRead("auraCart", [])
  .filter(x => products.some(p => p.id === Number(x.id)) && Number(x.qty) > 0)
  .map(x => ({id:Number(x.id),qty:Math.floor(Number(x.qty))}));

let wishlist = [...new Set(
  safeRead("auraWishlist", [])
    .map(Number)
    .filter(id => products.some(p => p.id === id))
)];

let recentlyViewed = [...new Set(
  safeRead("auraRecent", [])
    .map(Number)
    .filter(id => products.some(p => p.id === id))
)].slice(0,4);

let activeCategory = "All";
let toastTimer;

// ================= SAVE DATA =================

function saveData() {
  localStorage.setItem("auraCart", JSON.stringify(cart));
  localStorage.setItem("auraWishlist", JSON.stringify(wishlist));
  localStorage.setItem("auraRecent", JSON.stringify(recentlyViewed));
}

// ================= PRODUCT IMAGE =================

function imageMarkup(p, extraClass="") {
  const keywords = encodeURIComponent(
    p.name.toLowerCase()
      .replace(/[^a-z0-9 ]/g,"")
      .replaceAll(" ","-")
  );

  return `
    <img class="${extraClass}"
      src="https://loremflickr.com/500/500/${keywords}"
      alt="${p.name}"
      loading="lazy"
      onerror="this.style.display='none';this.nextElementSibling.hidden=false">

    <span class="image-fallback" hidden>${p.icon}</span>
  `;
}

// ================= PRODUCT CARD =================

function productCard(p) {
  const liked = wishlist.includes(p.id);

  return `
    <article class="product-card">

      <div class="product-image">
        ${imageMarkup(p)}

        <span class="product-badge">Popular pick</span>

        <button class="product-wish ${liked ? "liked" : ""}"
          data-wish="${p.id}">
          ${liked ? "♥" : "♡"}
        </button>
      </div>

      <h3>${p.name}</h3>

      <div class="product-meta">
        <span class="price">${money(p.price)}</span>
        <span class="rating">★ 4.8</span>
      </div>

      <div class="card-actions">
        <button class="add-btn" data-add="${p.id}">
          Add to bag
        </button>

        <button class="view-btn" data-view="${p.id}">
          Quick view
        </button>
      </div>

    </article>
  `;
}

// ================= SHOW PRODUCTS =================

function renderProducts() {

  const search = $("search").value.trim().toLowerCase();
  const sort = $("sort").value;

  let list = products.filter(p =>
    (activeCategory === "All" || p.category === activeCategory) &&
    (
      p.name.toLowerCase().includes(search) ||
      p.category.toLowerCase().includes(search)
    )
  );

  if (sort === "low") {
    list.sort((a,b) => a.price-b.price);
  }

  if (sort === "high") {
    list.sort((a,b) => b.price-a.price);
  }

  if (sort === "name") {
    list.sort((a,b) => a.name.localeCompare(b.name));
  }

  $("product-list").innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p class="empty">No products found.</p>`;

  $("product-total").textContent =
    `${list.length} products`;

  $("filter-label").textContent =
    `${activeCategory === "All" ? "All categories" : activeCategory}${search ? ` · Search: “${search}”` : ""}`;
}

// ================= WISHLIST =================

function renderWishlist() {

  const list = products.filter(p =>
    wishlist.includes(p.id)
  );

  $("wishlist-list").innerHTML = list.length
    ? list.map(productCard).join("")
    : `<p class="empty">Your wishlist is empty.</p>`;

  $("wish-count").textContent = wishlist.length;
}

// ================= CART =================

function renderCart() {

  $("cart-count").textContent =
    cart.reduce((sum,item) => sum+item.qty,0);

  $("cart-items").innerHTML = cart.length
    ? cart.map(item => {

        const p = products.find(x => x.id === item.id);

        return `
          <div class="cart-item">

            <div class="cart-thumb">
              ${imageMarkup(p)}
            </div>

            <div>
              <h3>${p.name}</h3>
              <p>${money(p.price)} each</p>
            </div>

            <div class="quantity">
              <button data-minus="${p.id}">−</button>
              <b>${item.qty}</b>
              <button data-plus="${p.id}">+</button>
            </div>

            <button class="remove-btn"
              data-remove="${p.id}">
              Remove
            </button>

          </div>
        `;

      }).join("")
    : `<p class="empty">Your shopping bag is empty.</p>`;

  const subtotal = cart.reduce((sum,item) =>
    sum + products.find(p => p.id === item.id).price * item.qty,0
  );

  const delivery =
    subtotal === 0 ? 0 :
    subtotal >= 999 ? 0 : 50;

  $("subtotal").textContent = money(subtotal);

  $("delivery").textContent =
    delivery === 0 && subtotal > 0
      ? "FREE"
      : money(delivery);

  $("total").textContent =
    money(subtotal+delivery);

  $("delivery-note").textContent =
    subtotal === 0
      ? "Add items to get started."
      : subtotal >= 999
        ? "Great! Your delivery is free."
        : `Add ${money(999-subtotal)} more for free delivery.`;

  $("checkout-btn").disabled = cart.length === 0;
}

// ================= RECENTLY VIEWED =================

function renderRecent() {

  const list = recentlyViewed
    .map(id => products.find(p => p.id === id))
    .filter(Boolean);

  $("recent-section").hidden = !list.length;

  $("recent-list").innerHTML =
    list.map(productCard).join("");
}

// ================= REFRESH =================

function refresh() {
  saveData();
  renderProducts();
  renderWishlist();
  renderCart();
  renderRecent();
}

// ================= TOAST MESSAGE =================

function showToast(message) {

  const toast = $("toast");

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(toastTimer);

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  },2200);
}

// ================= ADD TO CART =================

function addToCart(id) {

  const item = cart.find(x => x.id === id);

  if (item) {
    item.qty++;
  } else {
    cart.push({id,qty:1});
  }

  refresh();

  showToast("Added to your shopping bag ♡");
}

// ================= WISHLIST TOGGLE =================

function toggleWishlist(id) {

  wishlist = wishlist.includes(id)
    ? wishlist.filter(x => x !== id)
    : [...wishlist,id];

  refresh();

  showToast(
    wishlist.includes(id)
      ? "Saved to your wishlist ♡"
      : "Removed from wishlist"
  );
}

// ================= PRODUCT DETAILS =================

function showProductDetails(id) {

  const p = products.find(x => x.id === id);

  if (!p) return;

  recentlyViewed = [
    id,
    ...recentlyViewed.filter(x => x !== id)
  ].slice(0,4);

  saveData();
  renderRecent();

  $("modal-content").innerHTML = `
    <div class="product-image">
      ${imageMarkup(p)}
    </div>

    <p class="eyebrow">${p.category}</p>

    <h2>${p.name}</h2>

    <p>
      One of our lovely AuraMart finds.
      Add it to your bag or save it to your wishlist.
    </p>

    <div class="price">${money(p.price)}</div>

    <button class="btn btn-primary full-btn"
      data-add="${p.id}">
      Add to bag
    </button>
  `;

  $("product-modal").classList.add("open");

  $("product-modal").setAttribute("aria-hidden","false");
}

function closeModal() {

  $("product-modal").classList.remove("open");

  $("product-modal").setAttribute("aria-hidden","true");
}

// ================= ALL CLICK EVENTS =================

document.addEventListener("click", event => {

  const category = event.target.closest(".category-card");

  if (category) {

    activeCategory = category.dataset.category;

    document.querySelectorAll(".category-card")
      .forEach(card => {

        const selected =
          card.dataset.category === activeCategory;

        card.classList.toggle("active",selected);

        card.setAttribute(
          "aria-pressed",
          String(selected)
        );
      });

    renderProducts();

    $("products").scrollIntoView({
      behavior:"smooth"
    });

    return;
  }

  const add = event.target.closest("[data-add]");
  const wish = event.target.closest("[data-wish]");
  const view = event.target.closest("[data-view]");
  const plus = event.target.closest("[data-plus]");
  const minus = event.target.closest("[data-minus]");
  const remove = event.target.closest("[data-remove]");

  if (add) {
    addToCart(Number(add.dataset.add));
  }

  if (wish) {
    toggleWishlist(Number(wish.dataset.wish));
  }

  if (view) {
    showProductDetails(Number(view.dataset.view));
  }

  if (plus) {

    const item = cart.find(
      x => x.id === Number(plus.dataset.plus)
    );

    if (item) item.qty++;

    refresh();
  }

  if (minus) {

    const item = cart.find(
      x => x.id === Number(minus.dataset.minus)
    );

    if (item) item.qty--;

    cart = cart.filter(x => x.qty > 0);

    refresh();
  }

  if (remove) {

    cart = cart.filter(
      x => x.id !== Number(remove.dataset.remove)
    );

    refresh();

    showToast("Item removed from your bag");
  }

});

// ================= SEARCH & SORT =================

$("search").addEventListener("input",renderProducts);

$("sort").addEventListener("change",renderProducts);

$("clear-search").addEventListener("click",() => {

  $("search").value = "";

  renderProducts();
});

// ================= RESET FILTERS =================

$("reset-filters").addEventListener("click",() => {

  activeCategory = "All";

  $("search").value = "";
  $("sort").value = "default";

  document.querySelectorAll(".category-card")
    .forEach(card => {

      const selected =
        card.dataset.category === "All";

      card.classList.toggle("active",selected);

      card.setAttribute(
        "aria-pressed",
        String(selected)
      );
    });

  renderProducts();
});

// ================= MODAL =================

$("close-modal").addEventListener("click",closeModal);

$("product-modal").addEventListener("click",e => {

  if (e.target === $("product-modal")) {
    closeModal();
  }
});

document.addEventListener("keydown",e => {

  if (e.key === "Escape") {
    closeModal();
  }
});

// ================= CHECKOUT BUTTON =================

$("checkout-btn").addEventListener("click",() => {

  $("checkout").scrollIntoView({
    behavior:"smooth"
  });
});

// ================= CHECKOUT FORM =================

$("checkout-form").addEventListener("submit",event => {

  event.preventDefault();

  if (!cart.length) {
    showToast("Your shopping bag is empty");
    return;
  }

  const name = new FormData(event.target).get("name");

  const orderTotal = $("total").textContent;

  $("order-details").textContent =
    `Thank you, ${name}! Your demo order total is ${orderTotal}. No payment has been processed.`;

  cart = [];

  refresh();

  event.target.hidden = true;

  $("order-success").hidden = false;
});

// ================= CONTINUE SHOPPING =================

$("continue-shopping").addEventListener("click",() => {

  $("checkout-form").reset();

  $("checkout-form").hidden = false;

  $("order-success").hidden = true;
});

// ================= CONTACT FORM =================

$("contact-form").addEventListener("submit",event => {

  event.preventDefault();

  $("contact-status").textContent =
    "Thank you! Your demo message has been submitted in this browser.";

  event.target.reset();
});

// ================= DARK MODE =================

$("theme-toggle").addEventListener("click",() => {

  document.body.classList.toggle("dark");

  const dark =
    document.body.classList.contains("dark");

  $("theme-toggle").textContent =
    dark ? "☀" : "☾";

  localStorage.setItem(
    "auraTheme",
    dark ? "dark" : "light"
  );
});

if (localStorage.getItem("auraTheme") === "dark") {

  document.body.classList.add("dark");

  $("theme-toggle").textContent = "☀";
}

// ================= MOBILE MENU =================

$("menu-toggle").addEventListener("click",() => {

  $("main-nav").classList.toggle("open");
});

document.querySelectorAll("#main-nav a")
  .forEach(link => {

    link.addEventListener("click",() => {
      $("main-nav").classList.remove("open");
    });

  });

// ================= START WEBSITE =================

refresh();