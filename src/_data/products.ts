export const products = [
  // ===== SMARTWATCHES (Category ID: 1) =====
  {
    productName: "Luna",
    description: '1.39" HD Display | Limited Stock',
    brand: "Zero Lifestyle",
    originalPrice: 21999,
    salePrice: 5499,
    discount: "75% OFF",
    countInStock: 15,
    rating: 4.89,
    productsSold: 4138,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Luna-_5_3.webp?v=1752225993&width=1250",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Ignite",
    description: "Up to 9 Days Battery | Hottest Offer 🔥",
    brand: "Zero Lifestyle",
    originalPrice: 21499,
    salePrice: 5499,
    discount: "74% OFF",
    countInStock: 12,
    rating: 4.84,
    productsSold: 2073,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/ignite_green-1.webp?v=1771238701&width=953",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Jewel",
    description: "Diamond Cut Design | Female Health Tracker",
    brand: "Zero Lifestyle",
    originalPrice: 27999,
    salePrice: 11999,
    discount: "57% OFF",
    countInStock: 8,
    rating: 4.91,
    productsSold: 298,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Jewel_1_57b8f293-03c2-46be-9f76-79cf4af38c09.webp?v=1744982542&width=2000",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Qube",
    description: '1.83" Fluid Display | Swift UI',
    brand: "Zero Lifestyle",
    originalPrice: 19999,
    salePrice: 7999,
    discount: "60% OFF",
    countInStock: 5,
    rating: 5.0,
    productsSold: 3,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/BLACK_01.webp?v=1771835855&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Legacy",
    description: "Refined & Robust Design | Vibrant AMOLED Display",
    brand: "Zero Lifestyle",
    originalPrice: 24999,
    salePrice: 14999,
    discount: "40% OFF",
    countInStock: 7,
    rating: 4.98,
    productsSold: 105,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/GoldBlack_2.webp?v=1765658265&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Bolt Pro",
    description: '1.83" IPS HD Display | Flat Edge Display',
    brand: "Zero Lifestyle",
    originalPrice: 19999,
    salePrice: 8999,
    discount: "55% OFF",
    countInStock: 6,
    rating: 0.0,
    productsSold: 0,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Bolt_Vintage_Brown-1.webp?v=1772278163&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Vision",
    description: '1.43" HD AMOLED DISPLAY | 7 Day Battery',
    brand: "Zero Lifestyle",
    originalPrice: 27999,
    salePrice: 9499,
    discount: "66% OFF",
    countInStock: 9,
    rating: 4.8,
    productsSold: 38,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/vision_Black-Gold_1.webp?v=1771398036&width=896",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Lunar 360",
    description: "Pakistan's 1st Rotating Bezel Smartwatch",
    brand: "Zero Lifestyle",
    originalPrice: 29999,
    salePrice: 13999,
    discount: "53% OFF",
    countInStock: 10,
    rating: 4.99,
    productsSold: 198,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/lunar_Blue-Leather_1.webp?v=1764227871&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Terra Fit",
    description: "Uni-body Finish | 2.5D Curved Glass",
    brand: "Zero Lifestyle",
    originalPrice: 21999,
    salePrice: 6499,
    discount: "70% OFF",
    countInStock: 14,
    rating: 4.69,
    productsSold: 433,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/1_63a2318f-ba88-46ea-bef8-c860246147d7.webp?v=1770967319&width=1597",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Crown",
    description: "True Always On | Ultra AMOLED Display",
    brand: "Zero Lifestyle",
    originalPrice: 29999,
    salePrice: 11999,
    discount: "60% OFF",
    countInStock: 11,
    rating: 4.89,
    productsSold: 378,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/STRAP01.webp?v=1754740631&width=2000",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Regal AI",
    description: "Generative AI | Conversational AI | True Always On Display",
    brand: "Zero Lifestyle",
    originalPrice: 39999,
    salePrice: 16499,
    discount: "59% OFF",
    countInStock: 5,
    rating: 4.92,
    productsSold: 193,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/1_ee8ac544-ead9-49a7-84c0-9f8c4a75d15d.webp?v=1756127463&width=2000",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Navigator",
    description: "Built-in GPS Tracking | Heavy Duty Built",
    brand: "Zero Lifestyle",
    originalPrice: 32999,
    salePrice: 14999,
    discount: "55% OFF",
    countInStock: 8,
    rating: 4.96,
    productsSold: 183,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/1_d8b06a71-8b9c-4564-8344-11b83b4ca7b3.webp?v=1766048642&width=940",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Orbit 2",
    description: "1.38 Wide Display | 100+ Sports Mode",
    brand: "Zero Lifestyle",
    originalPrice: 22999,
    salePrice: 6999,
    discount: "70% OFF",
    countInStock: 13,
    rating: 4.88,
    productsSold: 420,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Coffee_4.webp?v=1752432598&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Edge",
    description: '1.83" HD Display | Limited Stock',
    brand: "Zero Lifestyle",
    originalPrice: 19999,
    salePrice: 6999,
    discount: "65% OFF",
    countInStock: 10,
    rating: 4.84,
    productsSold: 440,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/W2_601bfa92-5ed8-4493-8f38-a76d27d535b1.webp?v=1762943726&width=2000",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Visionary",
    description: "AMOLED | Always On Display",
    brand: "Zero Lifestyle",
    originalPrice: 32999,
    salePrice: 14999,
    discount: "55% OFF",
    countInStock: 6,
    rating: 4.95,
    productsSold: 53,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Visionary_Brown-Silicone_1_c2d74742-9ad7-4ca6-b672-f9db09f28d21.webp?v=1771668726&width=4096",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Icon",
    description: 'BT Calling | 1.38" HD Display',
    brand: "Zero Lifestyle",
    originalPrice: 16999,
    salePrice: 6499,
    discount: "62% OFF",
    countInStock: 9,
    rating: 4.91,
    productsSold: 310,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/ICON-Magenta-2.webp?v=1752499934&width=2000",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Revoltt",
    description: "Pakistan's 1st | Stainless Steel",
    brand: "Zero Lifestyle",
    originalPrice: 29999,
    salePrice: 9999,
    discount: "67% OFF",
    countInStock: 7,
    rating: 4.86,
    productsSold: 870,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/RevoltGolden01.webp?v=1736870078&width=1000",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Armour",
    description: "Voice Assistant | Multiple Sports Mode",
    brand: "Zero Lifestyle",
    originalPrice: 22449,
    salePrice: 8499,
    discount: "62% OFF",
    countInStock: 11,
    rating: 4.82,
    productsSold: 813,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/3_1.webp?v=1762351893&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Revoltt Pro",
    description: "AMOLED Display | Animated Watchfaces",
    brand: "Zero Lifestyle",
    originalPrice: 29999,
    salePrice: 11999,
    discount: "60% OFF",
    countInStock: 8,
    rating: 4.89,
    productsSold: 280,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 1 }, { id: 4 }], // Smartwatches & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/01_fdba08f1-6dfb-44a1-bfe7-462b8adc9d5b.webp?v=1734678583&width=1847",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Jaguar Smart Watch",
    description: "Stainless Steel Frame | Heavy Weight",
    brand: "Zero Lifestyle",
    originalPrice: 22999,
    salePrice: 7499,
    discount: "67% OFF",
    countInStock: 5,
    rating: 4.75,
    productsSold: 90,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Jaguar_1_1_d75eb334-0550-4b21-8804-eba296365658.webp?v=1762935821&width=2000",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Vogue",
    description: "ZEON Processor | AMOLED Display",
    brand: "Zero Lifestyle",
    originalPrice: 35999,
    salePrice: 13999,
    discount: "61% OFF",
    countInStock: 6,
    rating: 4.91,
    productsSold: 113,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Vogue_Silver_0000.webp?v=1742632877&width=1557",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Meta",
    description: '1.83" HD Display | Stainless Steel Body',
    brand: "Zero Lifestyle",
    originalPrice: 19999,
    salePrice: 6999,
    discount: "65% OFF",
    countInStock: 10,
    rating: 4.84,
    productsSold: 213,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Meta_blk.webp?v=1717768847&width=662",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Glory",
    description: "First Curved Smartwatch",
    brand: "Zero Lifestyle",
    originalPrice: 24999,
    salePrice: 7999,
    discount: "68% OFF",
    countInStock: 8,
    rating: 4.81,
    productsSold: 175,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Black_1_1_f525b739-6d03-4543-867c-30e4b45fec5f.webp?v=1726300377&width=971",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Phantom Pro",
    description: 'Always On Display | 2.04" Amoled',
    brand: "Zero Lifestyle",
    originalPrice: 29998,
    salePrice: 9999,
    discount: "67% OFF",
    countInStock: 5,
    rating: 4.95,
    productsSold: 48,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/BLACKNYLON_1.webp?v=1723464184&width=2431",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Royale",
    description: "47% Faster ZEON Processor",
    brand: "Zero Lifestyle",
    originalPrice: 32999,
    salePrice: 11999,
    discount: "64% OFF",
    countInStock: 9,
    rating: 4.91,
    productsSold: 175,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Royale_Black_0000_4bb22ca9-fa60-4044-8cc1-fbf9e718b57a.webp?v=1725970013&width=3070",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Luna Pro",
    description: '1.38" HD Display',
    brand: "Zero Lifestyle",
    originalPrice: 16999,
    salePrice: 6999,
    discount: "59% OFF",
    countInStock: 7,
    rating: 4.87,
    productsSold: 218,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/BLACKWATCHFACE.webp?v=1755331884&width=1475",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Elite",
    description: "Stainless Steel Smartwatch | Amoled Curved Display",
    brand: "Zero Lifestyle",
    originalPrice: 29999,
    salePrice: 8999,
    discount: "70% OFF",
    countInStock: 6,
    rating: 4.92,
    productsSold: 220,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 1 }], // Smartwatches only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/RoseGold_1.webp?v=1725950101&width=2215",
          cloudinaryPublicId: null,
        },
      ],
    },
  },

  // ===== HEADPHONES (Category ID: 3) =====
  {
    productName: "Storm – Black",
    description: "70Hrs Playtime | 40mm Drivers",
    brand: "Zero Lifestyle",
    originalPrice: 22999,
    salePrice: 6999,
    discount: "70% OFF",
    countInStock: 12,
    rating: 4.9,
    productsSold: 558,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 3 }, { id: 4 }], // Headphones & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/black_1_bdf97883-4dd7-4609-8119-aae71f0f5e9c.webp?v=1747123777&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Storm – White",
    description: "70Hrs Playtime | 40mm Drivers",
    brand: "Zero Lifestyle",
    originalPrice: 22999,
    salePrice: 6999,
    discount: "70% OFF",
    countInStock: 10,
    rating: 4.9,
    productsSold: 558,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 3 }], // Headphones only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/white_1.webp?v=1747124264&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Storm – Beige",
    description: "70Hrs Playtime | 40mm Drivers",
    brand: "Zero Lifestyle",
    originalPrice: 22999,
    salePrice: 6999,
    discount: "70% OFF",
    countInStock: 9,
    rating: 4.9,
    productsSold: 558,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 3 }], // Headphones only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/beige_1.webp?v=1747124264&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Storm – Blue",
    description: "70Hrs Playtime | 40mm Drivers",
    brand: "Zero Lifestyle",
    originalPrice: 22999,
    salePrice: 6999,
    discount: "70% OFF",
    countInStock: 8,
    rating: 4.9,
    productsSold: 558,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 3 }], // Headphones only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Blue_1_8b4b257d-f8f8-4473-9d5b-b588be9de8ae.webp?v=1747124264&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Storm – Midnight Blue",
    description: "70Hrs Playtime | 40mm Drivers",
    brand: "Zero Lifestyle",
    originalPrice: 22999,
    salePrice: 6999,
    discount: "70% OFF",
    countInStock: 11,
    rating: 4.9,
    productsSold: 558,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 3 }], // Headphones only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Storm_Midnight-Blue-1.webp?v=1763129404&width=4096",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Storm – Red",
    description: "70Hrs Playtime | 40mm Drivers",
    brand: "Zero Lifestyle",
    originalPrice: 22999,
    salePrice: 6999,
    discount: "70% OFF",
    countInStock: 7,
    rating: 4.9,
    productsSold: 558,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 3 }], // Headphones only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Storm_Red-1.webp?v=1763129425&width=4096",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Zenith – Chocolate Brown",
    description: "BASS Boosted | 70 Hours Playtime",
    brand: "Zero Lifestyle",
    originalPrice: 16999,
    salePrice: 6999,
    discount: "59% OFF",
    countInStock: 14,
    rating: 4.9,
    productsSold: 215,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 3 }, { id: 4 }], // Headphones & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Zeinth-Chocolate-Brown_7.webp?v=1758956050&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Zenith – Carbon Black",
    description: "BASS Boosted | 70 Hours Playtime",
    brand: "Zero Lifestyle",
    originalPrice: 16999,
    salePrice: 6999,
    discount: "59% OFF",
    countInStock: 13,
    rating: 4.9,
    productsSold: 215,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 3 }], // Headphones only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Zeinth-CarbonBlack_7.webp?v=1758956050&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Zenith – Midnight Blue",
    description: "BASS Boosted | 70 Hours Playtime",
    brand: "Zero Lifestyle",
    originalPrice: 16999,
    salePrice: 6999,
    discount: "59% OFF",
    countInStock: 15,
    rating: 4.9,
    productsSold: 215,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 3 }], // Headphones only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Zeinth-Midnight-Blue_7.webp?v=1758955989&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },

  // ===== EARBUDS (Category ID: 2) =====
  {
    productName: "Carbon",
    description: "Loud Sound | ENC",
    brand: "Zero Lifestyle",
    originalPrice: 14499,
    salePrice: 2999,
    discount: "79% OFF",
    countInStock: 20,
    rating: 4.9,
    productsSold: 3538,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/JX98-01.webp?v=1765806286&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Gravity",
    description: "Environmental Noise Cancellation | Best Seller 🔥",
    brand: "Zero Lifestyle",
    originalPrice: 14999,
    salePrice: 3199,
    discount: "79% OFF",
    countInStock: 18,
    rating: 4.9,
    productsSold: 5540,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/26_b27b705e-6c28-4497-8ff3-3399c4a4e7ca.webp?v=1762943567&width=2713",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Wave Pro",
    description: "Quad Mic ENC | IPX 4 Resistance",
    brand: "Zero Lifestyle",
    originalPrice: 14999,
    salePrice: 4499,
    discount: "70% OFF",
    countInStock: 16,
    rating: 4.92,
    productsSold: 4160,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Ecommerce-Image-1.webp?v=1729196999&width=1584",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Aero",
    description: "Quad Mic | 30 hrs Play time",
    brand: "Zero Lifestyle",
    originalPrice: 14999,
    salePrice: 3499,
    discount: "77% OFF",
    countInStock: 14,
    rating: 4.91,
    productsSold: 380,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Aero_Hyper-Red-4.webp?v=1766759359&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Quantum",
    description: "Active Noise Cancellation | Fawad Khan Recommended",
    brand: "Zero Lifestyle",
    originalPrice: 19999,
    salePrice: 5499,
    discount: "73% OFF",
    countInStock: 13,
    rating: 4.91,
    productsSold: 1413,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Zero_Quantum_Green_01_1.webp?v=1720007567&width=2048",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Wave",
    description: "Quad Mic & ENC | Best Seller Restocked",
    brand: "Zero Lifestyle",
    originalPrice: 14999,
    salePrice: 3799,
    discount: "75% OFF",
    countInStock: 15,
    rating: 4.9,
    productsSold: 2123,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/wave_blue.webp?v=1732361974&width=761",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Snap Zbuds",
    description: "1st OWS Earbuds | 50 Hrs PowerPlay",
    brand: "Zero Lifestyle",
    originalPrice: 14999,
    salePrice: 6999,
    discount: "53% OFF",
    countInStock: 11,
    rating: 4.85,
    productsSold: 218,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Lavendar-Haze_4.webp?v=1771238203&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Striker",
    description: "25 Hrs Playtime | 45 MS LOW LATENCY",
    brand: "Zero Lifestyle",
    originalPrice: 12999,
    salePrice: 4549,
    discount: "65% OFF",
    countInStock: 9,
    rating: 4.96,
    productsSold: 295,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/02_f028c409-29ec-4027-998a-1fc1e542b4b3.webp?v=1771065090&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Nebula",
    description: "Advanced 6 Mics | Hybrid ANC",
    brand: "Zero Lifestyle",
    originalPrice: 12999,
    salePrice: 6999,
    discount: "46% OFF",
    countInStock: 12,
    rating: 4.98,
    productsSold: 155,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Nabula_Royal-Blue_3.webp?v=1758701929&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Flair",
    description: "35hr Total Play Time | Premium Built",
    brand: "Zero Lifestyle",
    originalPrice: 12999,
    salePrice: 3799,
    discount: "71% OFF",
    countInStock: 17,
    rating: 4.9,
    productsSold: 755,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/carbon_black.webp?v=1770373005&width=600",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Z 811",
    description: "Low Stock Alert | Fawad Khan Recommended",
    brand: "Zero Lifestyle",
    originalPrice: 14999,
    salePrice: 3999,
    discount: "73% OFF",
    countInStock: 8,
    rating: 4.92,
    productsSold: 455,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/811-white-1.webp?v=1733300591&width=1250",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Fusion",
    description: "Metallic Finish Case | 40DB ANC",
    brand: "Zero Lifestyle",
    originalPrice: 11999,
    salePrice: 5499,
    discount: "54% OFF",
    countInStock: 10,
    rating: 4.92,
    productsSold: 33,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/silver-black-1.webp?v=1771411034&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Robo",
    description: "Active Noise Cancellation | Fawad Khan Recommended",
    brand: "Zero Lifestyle",
    originalPrice: 19999,
    salePrice: 10499,
    discount: "48% OFF",
    countInStock: 7,
    rating: 4.9,
    productsSold: 193,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Robo_Silver_1.webp?v=1742691968&width=600",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Opal",
    description: "Long Battery | Low Latency",
    brand: "Zero Lifestyle",
    originalPrice: 24999,
    salePrice: 8999,
    discount: "64% OFF",
    countInStock: 5,
    rating: 0.0,
    productsSold: 0,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/OPALBLACK01.webp?v=1769678015&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Display",
    description: "ENC Technology | Premium Built",
    brand: "Zero Lifestyle",
    originalPrice: 12999,
    salePrice: 8999,
    discount: "31% OFF",
    countInStock: 6,
    rating: 4.93,
    productsSold: 175,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/brown.webp?v=1741777839&width=1500",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Arcade 800",
    description: "Environmental Noise Cancellation | 50 Hrs Playtime",
    brand: "Zero Lifestyle",
    originalPrice: 17999,
    salePrice: 4999,
    discount: "72% OFF",
    countInStock: 9,
    rating: 4.82,
    productsSold: 243,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/01_daf239cb-87c2-4d48-894c-ff0cbcf652df.webp?v=1771068896&width=1604",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Aura",
    description: "40 Hours Playtime | Instant Pairing",
    brand: "Zero Lifestyle",
    originalPrice: 10999,
    salePrice: 3799,
    discount: "65% OFF",
    countInStock: 11,
    rating: 4.9,
    productsSold: 1183,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/JX05-20.png?v=1757931373&width=407",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Arcade 900",
    description: "ENC Technology | 50 Hrs Playtime",
    brand: "Zero Lifestyle",
    originalPrice: 17999,
    salePrice: 4999,
    discount: "72% OFF",
    countInStock: 8,
    rating: 4.74,
    productsSold: 193,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Arcade-900-Black-7.webp?v=1771069079&width=2000",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Arcade Beast",
    description: "Quad Mic & ENC | 30 Hrs Playtime",
    brand: "Zero Lifestyle",
    originalPrice: 11999,
    salePrice: 4999,
    discount: "58% OFF",
    countInStock: 7,
    rating: 4.93,
    productsSold: 38,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/5_75daffcb-9c23-4151-95f6-2d9edc580204.webp?v=1771068980&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Crystal",
    description: "Quad Mic | 45 Hrs Playtime",
    brand: "Zero Lifestyle",
    originalPrice: 13999,
    salePrice: 4499,
    discount: "68% OFF",
    countInStock: 10,
    rating: 4.83,
    productsSold: 90,
    onSale: true,
    shopId: 2,
    userId: 2,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Crystal-Black_4.webp?v=1754053603&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Vibe",
    description: "40 Hrs Playtime | Fast Charging",
    brand: "Zero Lifestyle",
    originalPrice: 14999,
    salePrice: 3999,
    discount: "73% OFF",
    countInStock: 13,
    rating: 4.82,
    productsSold: 595,
    onSale: true,
    shopId: 3,
    userId: 3,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/Vibe_4_5db79883-9794-4d19-9fa6-f75dcb7ceb3c.webp?v=1734557297&width=2048",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "Evo",
    description: "Quad Mic | 45 Hrs Playtime",
    brand: "Zero Lifestyle",
    originalPrice: 13999,
    salePrice: 4499,
    discount: "68% OFF",
    countInStock: 12,
    rating: 4.94,
    productsSold: 725,
    onSale: true,
    shopId: 4,
    userId: 4,
    categories: {
      connect: [{ id: 2 }, { id: 4 }], // Earbuds & BestSellers
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/evo_jet-back_1.webp?v=1766048987&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
  {
    productName: "J-10C",
    description: "Limited Edition Tribute Design | 100 Hours Playtime",
    brand: "Zero Lifestyle",
    originalPrice: 11999,
    salePrice: 5999,
    discount: "50% OFF",
    countInStock: 8,
    rating: 4.94,
    productsSold: 83,
    onSale: true,
    shopId: 1,
    userId: 1,
    categories: {
      connect: [{ id: 2 }], // Earbuds only
    },
    productImages: {
      create: [
        {
          productImage:
            "https://zerolifestyle.co/cdn/shop/files/BUDRENDER33.webp?v=1754765378&width=1200",
          cloudinaryPublicId: null,
        },
      ],
    },
  },
];