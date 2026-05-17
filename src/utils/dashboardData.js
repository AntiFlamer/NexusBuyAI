export const dashboardStats = [
  {
    label: "Takip edilen ürün",
    value: "1.284",
    caption: "SKU",
    delta: "+8,2%",
    tone: "emerald",
    icon: "PackageCheck"
  },
  {
    label: "Ortalama marj",
    value: "%21,6",
    caption: "net",
    delta: "+3,1%",
    tone: "blue",
    icon: "CircleDollarSign"
  },
  {
    label: "Stok güveni",
    value: "%87",
    caption: "sağlıklı",
    delta: "+5,4%",
    tone: "amber",
    icon: "ShieldCheck"
  },
  {
    label: "Talep ivmesi",
    value: "%14",
    caption: "haftalık",
    delta: "+2,7%",
    tone: "rose",
    icon: "TrendingUp"
  }
];

export const comparisonProducts = [
  {
    id: "vision-x1",
    name: "Vision X1 Kablosuz Kulaklık",
    category: "Elektronik",
    marketplace: "Nexus Mall",
    price: 1899,
    margin: 24,
    stock: 128,
    stockStatus: "Güçlü stok",
    reviewScore: 4.7,
    reviewCount: 1842,
    risk: "Düşük",
    trend: "+12",
    trendDirection: "up",
    tone: "emerald",
    visualType: "audio"
  },
  {
    id: "pulse-band-pro",
    name: "Pulse Band Pro Akıllı Bileklik",
    category: "Giyilebilir",
    marketplace: "TeknoPark",
    price: 1249,
    margin: 18,
    stock: 64,
    stockStatus: "Orta stok",
    reviewScore: 4.4,
    reviewCount: 973,
    risk: "Orta",
    trend: "+6",
    trendDirection: "up",
    tone: "sky",
    visualType: "wearable"
  },
  {
    id: "nova-tab-mini",
    name: "Nova Tab Mini 8 Tablet",
    category: "Mobil",
    marketplace: "HızlıSepet",
    price: 5299,
    margin: 13,
    stock: 22,
    stockStatus: "Kısıtlı stok",
    reviewScore: 4.1,
    reviewCount: 514,
    risk: "Yüksek",
    trend: "-4",
    trendDirection: "down",
    tone: "amber",
    visualType: "mobile"
  }
];

export const spotlightProduct = {
  name: "Vision X1 Kablosuz Kulaklık",
  category: "Elektronik · Ses ürünleri",
  price: 1899,
  discountRate: 16,
  confidence: 92,
  reviewQuality: "Yüksek",
  demandSignal: "Artıyor",
  actionWindow: "48 saat"
};

export const reviewSignals = [
  {
    id: "review-1",
    title: "Pil performansı beklentiyi aşıyor",
    excerpt: "Kullanıcı cihazı üç günlük kullanımda tek şarjla tamamladığını ve bağlantının kopmadığını belirtiyor.",
    status: "useful"
  },
  {
    id: "review-2",
    title: "Kargo yorumu ürün kalitesini açıklamıyor",
    excerpt: "Değerlendirme teslimat süresine odaklanıyor, ürünün fiyat veya performans kararına sinyal sağlamıyor.",
    status: "noisy"
  },
  {
    id: "review-3",
    title: "Rakip modele göre konfor avantajı",
    excerpt: "Uzun kullanımda kulak baskısının düşük olduğu ve ses yalıtımının yeterli kaldığı ifade ediliyor.",
    status: "useful"
  }
];

export const marketSignals = [
  {
    label: "Talep yoğunluğu",
    description: "Elektronik kategorisinde arama hacmi yükseliyor.",
    value: "%78",
    strength: 78,
    tone: "emerald",
    icon: "Activity"
  },
  {
    label: "Fiyat oynaklığı",
    description: "Rakip fiyatları kısa aralıklarla güncelleniyor.",
    value: "%43",
    strength: 43,
    tone: "amber",
    icon: "Percent"
  },
  {
    label: "Stok baskısı",
    description: "Mobil ürünlerde tedarik seviyesi zayıflıyor.",
    value: "%61",
    strength: 61,
    tone: "rose",
    icon: "Warehouse"
  },
  {
    label: "Satış ivmesi",
    description: "Kulaklık segmenti haftalık bazda hızlandı.",
    value: "%84",
    strength: 84,
    tone: "sky",
    icon: "ChartNoAxesColumnIncreasing"
  }
];
