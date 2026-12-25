// BARN'S (بارنز) — QR menü konsepti (v2). Gerçek zincir, resmi bağlantı yok.
// Ürün adı, açıklama ve fiyat kaynağı: barns.com.sa resmi menüsü (23.12.2026). Zincir fiyat yayımlamadığı için fiyat YAZILMADI. Uydurma fiyat yok.
// Telefon, adres, saat ve puan: Google Maps (26.12.2026), Riyad'da en çok yorumu olan şube.
// Logo, renk ve font: brands/barns/site/ (markanın kendi sitesinden doğrulandı). Ürün görselleri: Google Flow, referans markanın kendi ürün fotoğrafları.
// Düzen: sq/ = 600 px, sq/t/ = 320 px, hepsi aynı zemin + daire. QR menü: qr.html?b=barns (sadece Arapça)
// Ürün: [ad, fiyat, null, görsel, açıklama, kalori]
document.documentElement.dataset.hcase = "normal";
document.head.insertAdjacentHTML("beforeend", '<link rel="stylesheet" href="brands/barns/qr-fonts.css"><link rel="icon" href="brands/barns/sq/t/latte.webp">');
document.querySelector('meta[name="theme-color"]')?.setAttribute("content", "#00784b");
window.BRAND = {
  name: "بارنز",
  langs: ["ar"], defaultLang: "ar", baseLang: "ar",
  currency: { ar: "ر.س", symbol: "sar", decimals: 2 },
  colors: {"bg": "#f7f4ec", "fg": "#1d1d1b", "ink": "#1d1d1b", "muted": "#6b625a", "accent": "#00784b", "accent2": "#f2ede2", "line": "rgba(29,29,27,.1)"},
  fonts: {},
  contact: {"instagram": "barnscoffee", "phone": "+966 9200 06843", "address": {"ar": "محطة بترولي، طريق الملك فهد، الرياض 13331"}, "mapsUrl": "https://maps.google.com/?cid=5372577672021903923", "rating": {"score": "4.2", "count": 1261}, "hours": {"ar": [["كل الأيام", "24 ساعة"]]}},
  menu: {
    "c0": [
      ["لاتيه", "", null, "latte.webp", {"ar": "قهوة إسبرسو مع حليب كريمي وطبقة رقيقة من رغوة الحليب"}, "114-162"],
      ["كابتشينو", "", null, "cappuccino.webp", {"ar": "قهوة إسبرسو مع حليب كريمي وطبقة سميكة من رغوة الحليب مغطاة بمسحوق الكاكاو"}, "94-136"],
      ["سبانيش لاتيه", "", null, "spanish.webp", {"ar": "قهوة الإسبريسو ممزوجه بالحليب الكريمي والحليب المحلى"}, "199-345"],
      ["امريكانو", "", null, "americano.webp", {"ar": "قهوة الإسبريسو مع الماء الساخن"}, 5],
      ["موكا", "", null, "mocha.webp", {"ar": "قهوة اسبريسو بنكهة الشوكولاتة مع حليب كريمي مغطى بمسحوق الكاكاو"}, "132-206"],
      ["ماتشا لاتيه", "", null, "matcha.webp", {"ar": "مشروب ساخن مصنوع من الحليب بودرة الماتشا وصوص الشوكولاتة البيضاء"}, "215-353"],
      ["شوكولاتة ساخنة بريميوم", "", null, "choco.webp", {"ar": "شوكولاتة ساخنة فريدة مع الحليب الكريمي"}, 221]
    ],
    "c1": [
      ["قهوة سعودية", "", null, "saudi.webp", {"ar": "قهوة سعوديه تقليديه مع الهيل المغلي في الماء"}, 52],
      ["قهوة تركية", "", null, "turkish.webp", {"ar": "قهوة تقليدية مع قهوة فاخرة محمصة جيدًا يتم غليها في الماء الإضفاء نكهة القهوة الطبيعية"}, 67]
    ],
    "c2": [
      ["سبانيش لاتيه بارد", "", null, "icespanish.webp", {"ar": "مشروب مثلج من قهوة الإسبريسو الباردة ممزوج بالحليب العادي والحليب المحلى"}, "247-290"],
      ["ايس امريكانو", "", null, "iceamericano.webp", {"ar": "مشروب قهوة مثلجة، مصنوع من قهوة الإسبريسو المثالية"}, "12-17"],
      ["آيس كراميل ماكياتو", "", null, "icecaramel.webp", {"ar": "مشروب إسبرسو مثلج منعش ممزوج بالحليب الكريمي ونكهة الكراميل الغنية"}, "201-291"],
      ["ايس ماتشا فراولة", "", null, "icematcha.webp", {"ar": "مزيج فريد من الماتشا والفراولة المنعشة"}, 226],
      ["لونج شوت – كلاسيك", "", null, "longshot.webp", {"ar": "مشروب بارد مخفوق بالثلج مع مزيج حلو وكريمي من الإسبريسو وكريمة الحليب، مخفوق معًالتكوين رغوة ومذاق قهوة أنيق"}, "175-248"],
      ["موكا فرابية", "", null, "frappe.webp", {"ar": "مشروب مثلج بقاعدة القهوة ممزوج بالحليب والشوكلاته البيضاء"}, "309-412"]
    ],
    "c3": [
      ["آيس تي باشن فروت", "", null, "passion.webp", {"ar": "مشروب شاي بارد بنكهة فاكهة الباشن الاستوائية، يمنحك إحساساً بالانتعاش مع لمسة فاكهية حامضة متوازنة تفتح الحواس"}],
      ["موهيتو", "", null, "mojito.webp", {"ar": "مشروب مثلج ممزوج بعصير الليمون والنعناع"}, "169-220"],
      ["بابل جام سباركلر", "", null, "bubble.webp", {"ar": "مشروب منعش يجمع بين طعم العلكة اللذيذ والمشروبات الغازية، مثالي للأيام الحارة"}, 256]
    ],
    "c4": [
      ["كلاسيك كوكيز", "", null, "cookie.webp", {"ar": "كوكيز لذيذة بقوام زبدي ونكهة فانيليا ورقائق الشوكولاتة، مثالية لأي مناسبة"}, 494],
      ["مفن التوت", "", null, "muffin.webp", {"ar": "مافن طري مليء بالتوت الأحمر العصاري، يقدم توازناً مثالياً بين الحلاوة والحموضة"}, 330],
      ["دونات نوتيلا", "", null, "donut.webp", {"ar": "دونات فاخرة محشوة بنوتيلا الكريمية، ومغطاة بطبقة من الشوكولاتة للحصول على حلوى إضافية فاخرة"}, 330],
      ["كيكة جزر", "", null, "carrot.webp", {"ar": "كعكة هشة ولذيذة مصنوعة من الجزر المبشور الطازج، دافئة، ومغطاة بكريمة"}, 338],
      ["كيكة عسل", "", null, "honey.webp", {"ar": "كعكة غنية محلاة بالعسل الطبيعي، مغطاة بطبقات من كريمة الزينة، ومرشوشة بالعسل للحصول على حلوى لذيذة"}, 338],
      ["بودينج بكريمة البندق", "", null, "pudding.webp", {"ar": "بودينج ناعم وقوام مخملي، مغطى بطبقة غنية من كريمة البندق الفاخرة لتجربة مليئة بالدلال"}]
    ],
    "c5": [
      ["كوراسون جبنة شيدر", "", null, "croissant.webp", {"ar": "كوراسون مخبوز من الزبدة الفاخرة وحشوة الجنبة الصفراء"}, 265],
      ["ساندوتش تركي وموزاريلا", "", null, "turkey.webp", {"ar": "ساندويتش شهي مع شرائح الديك الرومي المدخن، جبنة الموزاريلا الكريمية، خس مقرمش، وطماطم طازجة، يقدم على خبز حرفي"}, 420],
      ["بريتزل سبانخ وجبنة", "", null, "pretzel.webp", null]
    ]
  },
  qr: {
    theme: "clean", feedback: {}, defaultView: "list", hideCount: true,
    imgDir: "sq/", thumbDir: "sq/t/",
    cover: "cover-qr.webp", coverRatio: "1/1",
    logo: "site/logo.webp",
    title: {"ar": "بارنز"},
    subtitle: {"ar": "قهوة سعودية · لكل ساعة قهوتها"},
    note: {"ar": "السعرات من موقع بارنز الرسمي. الأسعار غير منشورة، ديسمبر 2026. · العنوان والتقييم من خرائط Google لأحد فروع الرياض. · تصميم تجريبي غير رسمي · الصور مولّدة بالذكاء الاصطناعي"},
    cats: [
      {"ar": "مشروبات ساخنة", "from": ["c0"], "icon": "latte.webp"},
      {"ar": "قهوة عربية وتركية", "from": ["c1"], "icon": "saudi.webp"},
      {"ar": "مشروبات باردة", "from": ["c2"], "icon": "icespanish.webp"},
      {"ar": "منعشات", "from": ["c3"], "icon": "passion.webp"},
      {"ar": "الحلى", "from": ["c4"], "icon": "cookie.webp"},
      {"ar": "المخبوزات", "from": ["c5"], "icon": "croissant.webp"}
    ]
  },
  footerNote: "Konsept çalışma — markayla resmi bağlantısı yoktur."
};
