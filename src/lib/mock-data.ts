import { Product, SiteSettings } from "@/types/database";

export const initialSiteSettings: SiteSettings = {
  id: "default",
  store_name: "Angel clothing store",
  whatsapp_number: "+91 80055 69950",
  hero_heading: "Exclusive Designer Collections",
  hero_subheading: "1 Dress @ ₹1,100 | Special Offer: Buy 2 at ₹1,799 & Get 1 Free! Premium fabric, fine embroidery, all sizes available.",
  hero_image_url: "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.00.59.jpeg",
  accent_color: "#8B5A2B",
  about_text: "Angel clothing store brings you everyday elegance. Special offer: 1 Dress @ ₹1,100, or Buy 2 @ ₹1,799 & Get 1 Free! Good quality fabric, comfortable fit, all sizes available. Discuss colors and sizes directly with us on WhatsApp.",
  instagram_url: "https://www.instagram.com/angel_woman_kids_store?vrfl=M2k0eGMwMjdjdjY2",
  address: "Baraf Khana, Plot No 27, Gurudwara Rd, Sadar Bazar, Civil Lines, Gurugram, Haryana 122001",
  updated_at: new Date().toISOString(),
};

export const initialCategories = [];

export const initialProducts: Product[] = [
  {
    "id": "angel-sunset-yellow-floral-embroidered-lehenga-choli",
    "name": "Sunset Yellow Floral Embroidered Lehenga Choli",
    "slug": "sunset-yellow-floral-embroidered-lehenga-choli",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T18:03:41.684Z",
    "updated_at": "2026-11-16T04:03:41.724Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.00.59.jpeg",
        "order": 0,
        "alt": "Sunset Yellow Floral Embroidered Lehenga Choli view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.00.59%20(1).jpeg",
        "order": 1,
        "alt": "Sunset Yellow Floral Embroidered Lehenga Choli view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.00.59%20(2).jpeg",
        "order": 2,
        "alt": "Sunset Yellow Floral Embroidered Lehenga Choli view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.00.jpeg",
        "order": 3,
        "alt": "Sunset Yellow Floral Embroidered Lehenga Choli view 4"
      }
    ]
  },
  {
    "id": "angel-pastel-peach-floral-embroidered-lehenga-set",
    "name": "Pastel Peach Floral Embroidered Lehenga Set",
    "slug": "pastel-peach-floral-embroidered-lehenga-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T17:03:41.724Z",
    "updated_at": "2026-11-16T04:03:41.724Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.00%20(1).jpeg",
        "order": 0,
        "alt": "Pastel Peach Floral Embroidered Lehenga Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.00%20(2).jpeg",
        "order": 1,
        "alt": "Pastel Peach Floral Embroidered Lehenga Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.00%20(3).jpeg",
        "order": 2,
        "alt": "Pastel Peach Floral Embroidered Lehenga Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.01.jpeg",
        "order": 3,
        "alt": "Pastel Peach Floral Embroidered Lehenga Set view 4"
      }
    ]
  },
  {
    "id": "angel-rose-quartz-organza-ruffled-blouse-lehenga",
    "name": "Rose Quartz Organza Ruffled Blouse Lehenga",
    "slug": "rose-quartz-organza-ruffled-blouse-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T16:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.01%20(1).jpeg",
        "order": 0,
        "alt": "Rose Quartz Organza Ruffled Blouse Lehenga view 1"
      }
    ]
  },
  {
    "id": "angel-buttercream-coral-halter-neck-floral-lehenga",
    "name": "Buttercream & Coral Halter Neck Floral Lehenga",
    "slug": "buttercream-coral-halter-neck-floral-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T15:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.01%20(2).jpeg",
        "order": 0,
        "alt": "Buttercream & Coral Halter Neck Floral Lehenga view 1"
      }
    ]
  },
  {
    "id": "angel-candy-pink-tiered-cotton-flared-maxi-dress",
    "name": "Candy Pink Tiered Cotton Flared Maxi Dress",
    "slug": "candy-pink-tiered-cotton-flared-maxi-dress",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T14:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.02.jpeg",
        "order": 0,
        "alt": "Candy Pink Tiered Cotton Flared Maxi Dress view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.02%20(1).jpeg",
        "order": 1,
        "alt": "Candy Pink Tiered Cotton Flared Maxi Dress view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.02%20(2).jpeg",
        "order": 2,
        "alt": "Candy Pink Tiered Cotton Flared Maxi Dress view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.02%20(3).jpeg",
        "order": 3,
        "alt": "Candy Pink Tiered Cotton Flared Maxi Dress view 4"
      }
    ]
  },
  {
    "id": "angel-indigo-blue-ivory-floral-tiered-maxi-dress",
    "name": "Indigo Blue & Ivory Floral Tiered Maxi Dress",
    "slug": "indigo-blue-ivory-floral-tiered-maxi-dress",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T13:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.03.jpeg",
        "order": 0,
        "alt": "Indigo Blue & Ivory Floral Tiered Maxi Dress view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.03%20(1).jpeg",
        "order": 1,
        "alt": "Indigo Blue & Ivory Floral Tiered Maxi Dress view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.03%20(2).jpeg",
        "order": 2,
        "alt": "Indigo Blue & Ivory Floral Tiered Maxi Dress view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.04.jpeg",
        "order": 3,
        "alt": "Indigo Blue & Ivory Floral Tiered Maxi Dress view 4"
      }
    ]
  },
  {
    "id": "angel-sapphire-blue-floral-flared-cotton-gown",
    "name": "Sapphire Blue Floral Flared Cotton Gown",
    "slug": "sapphire-blue-floral-flared-cotton-gown",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T12:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.04%20(1).jpeg",
        "order": 0,
        "alt": "Sapphire Blue Floral Flared Cotton Gown view 1"
      }
    ]
  },
  {
    "id": "angel-olive-green-floral-printed-anarkali-suit-set",
    "name": "Olive Green Floral Printed Anarkali Suit Set",
    "slug": "olive-green-floral-printed-anarkali-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T11:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.05.jpeg",
        "order": 0,
        "alt": "Olive Green Floral Printed Anarkali Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.05%20(1).jpeg",
        "order": 1,
        "alt": "Olive Green Floral Printed Anarkali Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.05%20(2).jpeg",
        "order": 2,
        "alt": "Olive Green Floral Printed Anarkali Suit Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.05%20(3).jpeg",
        "order": 3,
        "alt": "Olive Green Floral Printed Anarkali Suit Set view 4"
      }
    ]
  },
  {
    "id": "angel-mustard-yellow-chanderi-silk-anarkali-suit-set",
    "name": "Mustard Yellow Chanderi Silk Anarkali Suit Set",
    "slug": "mustard-yellow-chanderi-silk-anarkali-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T10:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.06.jpeg",
        "order": 0,
        "alt": "Mustard Yellow Chanderi Silk Anarkali Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.06%20(1).jpeg",
        "order": 1,
        "alt": "Mustard Yellow Chanderi Silk Anarkali Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.06%20(2).jpeg",
        "order": 2,
        "alt": "Mustard Yellow Chanderi Silk Anarkali Suit Set view 3"
      }
    ]
  },
  {
    "id": "angel-lilac-chikankari-embroidered-wrap-anarkali",
    "name": "Lilac Chikankari Embroidered Wrap Anarkali",
    "slug": "lilac-chikankari-embroidered-wrap-anarkali",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T09:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.07.jpeg",
        "order": 0,
        "alt": "Lilac Chikankari Embroidered Wrap Anarkali view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.07%20(1).jpeg",
        "order": 1,
        "alt": "Lilac Chikankari Embroidered Wrap Anarkali view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.07%20(2).jpeg",
        "order": 2,
        "alt": "Lilac Chikankari Embroidered Wrap Anarkali view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.08.jpeg",
        "order": 3,
        "alt": "Lilac Chikankari Embroidered Wrap Anarkali view 4"
      }
    ]
  },
  {
    "id": "angel-royal-plum-bandhani-silk-anarkali-suit",
    "name": "Royal Plum Bandhani Silk Anarkali Suit",
    "slug": "royal-plum-bandhani-silk-anarkali-suit",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T08:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.08%20(1).jpeg",
        "order": 0,
        "alt": "Royal Plum Bandhani Silk Anarkali Suit view 1"
      }
    ]
  },
  {
    "id": "angel-imperial-purple-bandhani-print-anarkali-set",
    "name": "Imperial Purple Bandhani Print Anarkali Set",
    "slug": "imperial-purple-bandhani-print-anarkali-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T07:03:41.725Z",
    "updated_at": "2026-11-16T04:03:41.725Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.08%20(2).jpeg",
        "order": 0,
        "alt": "Imperial Purple Bandhani Print Anarkali Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.09.jpeg",
        "order": 1,
        "alt": "Imperial Purple Bandhani Print Anarkali Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.09%20(1).jpeg",
        "order": 2,
        "alt": "Imperial Purple Bandhani Print Anarkali Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.09%20(2).jpeg",
        "order": 3,
        "alt": "Imperial Purple Bandhani Print Anarkali Set view 4"
      }
    ]
  },
  {
    "id": "angel-lavender-silk-embroidered-sharara-suit-set",
    "name": "Lavender Silk Embroidered Sharara Suit Set",
    "slug": "lavender-silk-embroidered-sharara-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-15T06:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.09%20(3).jpeg",
        "order": 0,
        "alt": "Lavender Silk Embroidered Sharara Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.10.jpeg",
        "order": 1,
        "alt": "Lavender Silk Embroidered Sharara Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.10%20(1).jpeg",
        "order": 2,
        "alt": "Lavender Silk Embroidered Sharara Suit Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.10%20(2).jpeg",
        "order": 3,
        "alt": "Lavender Silk Embroidered Sharara Suit Set view 4"
      }
    ]
  },
  {
    "id": "angel-oyster-pearl-satin-pre-draped-saree",
    "name": "Oyster Pearl Satin Pre-Draped Saree",
    "slug": "oyster-pearl-satin-pre-draped-saree",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-15T05:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.11.jpeg",
        "order": 0,
        "alt": "Oyster Pearl Satin Pre-Draped Saree view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.11%20(1).jpeg",
        "order": 1,
        "alt": "Oyster Pearl Satin Pre-Draped Saree view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.11%20(2).jpeg",
        "order": 2,
        "alt": "Oyster Pearl Satin Pre-Draped Saree view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.12.jpeg",
        "order": 3,
        "alt": "Oyster Pearl Satin Pre-Draped Saree view 4"
      }
    ]
  },
  {
    "id": "angel-golden-bronze-satin-draped-saree-with-embellished-blouse",
    "name": "Golden Bronze Satin Draped Saree with Embellished Blouse",
    "slug": "golden-bronze-satin-draped-saree-with-embellished-blouse",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-15T04:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.12%20(1).jpeg",
        "order": 0,
        "alt": "Golden Bronze Satin Draped Saree with Embellished Blouse view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.12%20(2).jpeg",
        "order": 1,
        "alt": "Golden Bronze Satin Draped Saree with Embellished Blouse view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.12%20(3).jpeg",
        "order": 2,
        "alt": "Golden Bronze Satin Draped Saree with Embellished Blouse view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.13.jpeg",
        "order": 3,
        "alt": "Golden Bronze Satin Draped Saree with Embellished Blouse view 4"
      }
    ]
  },
  {
    "id": "angel-shimmering-metallic-gold-draped-saree-with-cape",
    "name": "Shimmering Metallic Gold Draped Saree with Cape",
    "slug": "shimmering-metallic-gold-draped-saree-with-cape",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-15T03:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.13%20(1).jpeg",
        "order": 0,
        "alt": "Shimmering Metallic Gold Draped Saree with Cape view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.13%20(2).jpeg",
        "order": 1,
        "alt": "Shimmering Metallic Gold Draped Saree with Cape view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.14.jpeg",
        "order": 2,
        "alt": "Shimmering Metallic Gold Draped Saree with Cape view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.14%20(1).jpeg",
        "order": 3,
        "alt": "Shimmering Metallic Gold Draped Saree with Cape view 4"
      }
    ]
  },
  {
    "id": "angel-antique-gold-metallic-pre-pleated-saree-set",
    "name": "Antique Gold Metallic Pre-Pleated Saree Set",
    "slug": "antique-gold-metallic-pre-pleated-saree-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-15T02:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.14%20(2).jpeg",
        "order": 0,
        "alt": "Antique Gold Metallic Pre-Pleated Saree Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.15.jpeg",
        "order": 1,
        "alt": "Antique Gold Metallic Pre-Pleated Saree Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.15%20(1).jpeg",
        "order": 2,
        "alt": "Antique Gold Metallic Pre-Pleated Saree Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.15%20(2).jpeg",
        "order": 3,
        "alt": "Antique Gold Metallic Pre-Pleated Saree Set view 4"
      }
    ]
  },
  {
    "id": "angel-midnight-black-multi-sequin-shimmer-draped-saree",
    "name": "Midnight Black Multi-Sequin Shimmer Draped Saree",
    "slug": "midnight-black-multi-sequin-shimmer-draped-saree",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-15T01:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.16.jpeg",
        "order": 0,
        "alt": "Midnight Black Multi-Sequin Shimmer Draped Saree view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.16%20(1).jpeg",
        "order": 1,
        "alt": "Midnight Black Multi-Sequin Shimmer Draped Saree view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.16%20(2).jpeg",
        "order": 2,
        "alt": "Midnight Black Multi-Sequin Shimmer Draped Saree view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.16%20(3).jpeg",
        "order": 3,
        "alt": "Midnight Black Multi-Sequin Shimmer Draped Saree view 4"
      }
    ]
  },
  {
    "id": "angel-pearl-white-silver-embroidered-party-saree",
    "name": "Pearl White & Silver Embroidered Party Saree",
    "slug": "pearl-white-silver-embroidered-party-saree",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-15T00:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.17.jpeg",
        "order": 0,
        "alt": "Pearl White & Silver Embroidered Party Saree view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.17%20(1).jpeg",
        "order": 1,
        "alt": "Pearl White & Silver Embroidered Party Saree view 2"
      }
    ]
  },
  {
    "id": "angel-pristine-ivory-sequin-work-draped-saree",
    "name": "Pristine Ivory Sequin Work Draped Saree",
    "slug": "pristine-ivory-sequin-work-draped-saree",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T23:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.17%20(2).jpeg",
        "order": 0,
        "alt": "Pristine Ivory Sequin Work Draped Saree view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.18.jpeg",
        "order": 1,
        "alt": "Pristine Ivory Sequin Work Draped Saree view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.18%20(1).jpeg",
        "order": 2,
        "alt": "Pristine Ivory Sequin Work Draped Saree view 3"
      }
    ]
  },
  {
    "id": "angel-terracotta-rust-embroidered-satin-saree",
    "name": "Terracotta Rust Embroidered Satin Saree",
    "slug": "terracotta-rust-embroidered-satin-saree",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T22:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.18%20(2).jpeg",
        "order": 0,
        "alt": "Terracotta Rust Embroidered Satin Saree view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.19.jpeg",
        "order": 1,
        "alt": "Terracotta Rust Embroidered Satin Saree view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.19%20(1).jpeg",
        "order": 2,
        "alt": "Terracotta Rust Embroidered Satin Saree view 3"
      }
    ]
  },
  {
    "id": "angel-forest-sage-green-georgette-anarkali-suit",
    "name": "Forest Sage Green Georgette Anarkali Suit",
    "slug": "forest-sage-green-georgette-anarkali-suit",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T21:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.19%20(2).jpeg",
        "order": 0,
        "alt": "Forest Sage Green Georgette Anarkali Suit view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.20.jpeg",
        "order": 1,
        "alt": "Forest Sage Green Georgette Anarkali Suit view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.20%20(1).jpeg",
        "order": 2,
        "alt": "Forest Sage Green Georgette Anarkali Suit view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.20%20(2).jpeg",
        "order": 3,
        "alt": "Forest Sage Green Georgette Anarkali Suit view 4"
      }
    ]
  },
  {
    "id": "angel-olive-moss-green-printed-cotton-suit-set",
    "name": "Olive Moss Green Printed Cotton Suit Set",
    "slug": "olive-moss-green-printed-cotton-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T20:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.21.jpeg",
        "order": 0,
        "alt": "Olive Moss Green Printed Cotton Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.21%20(1).jpeg",
        "order": 1,
        "alt": "Olive Moss Green Printed Cotton Suit Set view 2"
      }
    ]
  },
  {
    "id": "angel-emerald-green-silk-embroidered-kurti-set",
    "name": "Emerald Green Silk Embroidered Kurti Set",
    "slug": "emerald-green-silk-embroidered-kurti-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T19:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.21%20(2).jpeg",
        "order": 0,
        "alt": "Emerald Green Silk Embroidered Kurti Set view 1"
      }
    ]
  },
  {
    "id": "angel-slate-teal-blue-cotton-printed-anarkali",
    "name": "Slate Teal Blue Cotton Printed Anarkali",
    "slug": "slate-teal-blue-cotton-printed-anarkali",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T18:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.22.jpeg",
        "order": 0,
        "alt": "Slate Teal Blue Cotton Printed Anarkali view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.22%20(1).jpeg",
        "order": 1,
        "alt": "Slate Teal Blue Cotton Printed Anarkali view 2"
      }
    ]
  },
  {
    "id": "angel-ocean-blue-floral-tiered-cotton-suit",
    "name": "Ocean Blue Floral Tiered Cotton Suit",
    "slug": "ocean-blue-floral-tiered-cotton-suit",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T17:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.22%20(2).jpeg",
        "order": 0,
        "alt": "Ocean Blue Floral Tiered Cotton Suit view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.23.jpeg",
        "order": 1,
        "alt": "Ocean Blue Floral Tiered Cotton Suit view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.23%20(1).jpeg",
        "order": 2,
        "alt": "Ocean Blue Floral Tiered Cotton Suit view 3"
      }
    ]
  },
  {
    "id": "angel-mango-yellow-mirror-work-anarkali-suit-set",
    "name": "Mango Yellow Mirror Work Anarkali Suit Set",
    "slug": "mango-yellow-mirror-work-anarkali-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T16:03:41.726Z",
    "updated_at": "2026-11-16T04:03:41.726Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.23%20(2).jpeg",
        "order": 0,
        "alt": "Mango Yellow Mirror Work Anarkali Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.24.jpeg",
        "order": 1,
        "alt": "Mango Yellow Mirror Work Anarkali Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.24%20(1).jpeg",
        "order": 2,
        "alt": "Mango Yellow Mirror Work Anarkali Suit Set view 3"
      }
    ]
  },
  {
    "id": "angel-golden-amber-bandhani-embroidered-suit-set",
    "name": "Golden Amber Bandhani Embroidered Suit Set",
    "slug": "golden-amber-bandhani-embroidered-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T15:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.24%20(2).jpeg",
        "order": 0,
        "alt": "Golden Amber Bandhani Embroidered Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.24%20(3).jpeg",
        "order": 1,
        "alt": "Golden Amber Bandhani Embroidered Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.25.jpeg",
        "order": 2,
        "alt": "Golden Amber Bandhani Embroidered Suit Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.25%20(1).jpeg",
        "order": 3,
        "alt": "Golden Amber Bandhani Embroidered Suit Set view 4"
      }
    ]
  },
  {
    "id": "angel-rust-tangerine-floral-printed-cotton-kurti-set",
    "name": "Rust Tangerine Floral Printed Cotton Kurti Set",
    "slug": "rust-tangerine-floral-printed-cotton-kurti-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T14:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.25%20(2).jpeg",
        "order": 0,
        "alt": "Rust Tangerine Floral Printed Cotton Kurti Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.26.jpeg",
        "order": 1,
        "alt": "Rust Tangerine Floral Printed Cotton Kurti Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.26%20(1).jpeg",
        "order": 2,
        "alt": "Rust Tangerine Floral Printed Cotton Kurti Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.26%20(2).jpeg",
        "order": 3,
        "alt": "Rust Tangerine Floral Printed Cotton Kurti Set view 4"
      }
    ]
  },
  {
    "id": "angel-crimson-scarlet-red-embroidered-anarkali-suit",
    "name": "Crimson Scarlet Red Embroidered Anarkali Suit",
    "slug": "crimson-scarlet-red-embroidered-anarkali-suit",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T13:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.27.jpeg",
        "order": 0,
        "alt": "Crimson Scarlet Red Embroidered Anarkali Suit view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.27%20(1).jpeg",
        "order": 1,
        "alt": "Crimson Scarlet Red Embroidered Anarkali Suit view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.27%20(2).jpeg",
        "order": 2,
        "alt": "Crimson Scarlet Red Embroidered Anarkali Suit view 3"
      }
    ]
  },
  {
    "id": "angel-coral-peach-printed-cotton-kurti-palazzo-set",
    "name": "Coral Peach Printed Cotton Kurti Palazzo Set",
    "slug": "coral-peach-printed-cotton-kurti-palazzo-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T12:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.27%20(3).jpeg",
        "order": 0,
        "alt": "Coral Peach Printed Cotton Kurti Palazzo Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.28.jpeg",
        "order": 1,
        "alt": "Coral Peach Printed Cotton Kurti Palazzo Set view 2"
      }
    ]
  },
  {
    "id": "angel-wine-red-floral-printed-cotton-suit-set",
    "name": "Wine Red Floral Printed Cotton Suit Set",
    "slug": "wine-red-floral-printed-cotton-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T11:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.28%20(1).jpeg",
        "order": 0,
        "alt": "Wine Red Floral Printed Cotton Suit Set view 1"
      }
    ]
  },
  {
    "id": "angel-muted-beige-floral-embroidered-kurti-set",
    "name": "Muted Beige Floral Embroidered Kurti Set",
    "slug": "muted-beige-floral-embroidered-kurti-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T10:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.28%20(2).jpeg",
        "order": 0,
        "alt": "Muted Beige Floral Embroidered Kurti Set view 1"
      }
    ]
  },
  {
    "id": "angel-bottle-green-gota-patti-flared-anarkali-suit",
    "name": "Bottle Green Gota Patti Flared Anarkali Suit",
    "slug": "bottle-green-gota-patti-flared-anarkali-suit",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T09:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.29.jpeg",
        "order": 0,
        "alt": "Bottle Green Gota Patti Flared Anarkali Suit view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.29%20(1).jpeg",
        "order": 1,
        "alt": "Bottle Green Gota Patti Flared Anarkali Suit view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.29%20(2).jpeg",
        "order": 2,
        "alt": "Bottle Green Gota Patti Flared Anarkali Suit view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.30.jpeg",
        "order": 3,
        "alt": "Bottle Green Gota Patti Flared Anarkali Suit view 4"
      }
    ]
  },
  {
    "id": "angel-peacock-green-floral-cotton-anarkali-set",
    "name": "Peacock Green Floral Cotton Anarkali Set",
    "slug": "peacock-green-floral-cotton-anarkali-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T08:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.30%20(1).jpeg",
        "order": 0,
        "alt": "Peacock Green Floral Cotton Anarkali Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.30%20(2).jpeg",
        "order": 1,
        "alt": "Peacock Green Floral Cotton Anarkali Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.30%20(3).jpeg",
        "order": 2,
        "alt": "Peacock Green Floral Cotton Anarkali Set view 3"
      }
    ]
  },
  {
    "id": "angel-dusty-rose-pink-printed-cotton-suit-set",
    "name": "Dusty Rose Pink Printed Cotton Suit Set",
    "slug": "dusty-rose-pink-printed-cotton-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T07:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.31.jpeg",
        "order": 0,
        "alt": "Dusty Rose Pink Printed Cotton Suit Set view 1"
      }
    ]
  },
  {
    "id": "angel-marigold-yellow-festive-anarkali-suit-set",
    "name": "Marigold Yellow Festive Anarkali Suit Set",
    "slug": "marigold-yellow-festive-anarkali-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T06:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.31%20(1).jpeg",
        "order": 0,
        "alt": "Marigold Yellow Festive Anarkali Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.31%20(2).jpeg",
        "order": 1,
        "alt": "Marigold Yellow Festive Anarkali Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.32.jpeg",
        "order": 2,
        "alt": "Marigold Yellow Festive Anarkali Suit Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.32%20(1).jpeg",
        "order": 3,
        "alt": "Marigold Yellow Festive Anarkali Suit Set view 4"
      }
    ]
  },
  {
    "id": "angel-ochre-gold-floral-printed-cotton-anarkali",
    "name": "Ochre Gold Floral Printed Cotton Anarkali",
    "slug": "ochre-gold-floral-printed-cotton-anarkali",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T05:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.33.jpeg",
        "order": 0,
        "alt": "Ochre Gold Floral Printed Cotton Anarkali view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.33%20(1).jpeg",
        "order": 1,
        "alt": "Ochre Gold Floral Printed Cotton Anarkali view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.33%20(2).jpeg",
        "order": 2,
        "alt": "Ochre Gold Floral Printed Cotton Anarkali view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.34.jpeg",
        "order": 3,
        "alt": "Ochre Gold Floral Printed Cotton Anarkali view 4"
      }
    ]
  },
  {
    "id": "angel-mustard-maroon-traditional-floral-suit-set",
    "name": "Mustard & Maroon Traditional Floral Suit Set",
    "slug": "mustard-maroon-traditional-floral-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T04:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.34%20(1).jpeg",
        "order": 0,
        "alt": "Mustard & Maroon Traditional Floral Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.34%20(2).jpeg",
        "order": 1,
        "alt": "Mustard & Maroon Traditional Floral Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.35.jpeg",
        "order": 2,
        "alt": "Mustard & Maroon Traditional Floral Suit Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.35%20(1).jpeg",
        "order": 3,
        "alt": "Mustard & Maroon Traditional Floral Suit Set view 4"
      }
    ]
  },
  {
    "id": "angel-warm-honey-embroidered-cotton-anarkali",
    "name": "Warm Honey Embroidered Cotton Anarkali",
    "slug": "warm-honey-embroidered-cotton-anarkali",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T03:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.35%20(2).jpeg",
        "order": 0,
        "alt": "Warm Honey Embroidered Cotton Anarkali view 1"
      }
    ]
  },
  {
    "id": "angel-chocolate-brown-floral-cotton-suit-set",
    "name": "Chocolate Brown Floral Cotton Suit Set",
    "slug": "chocolate-brown-floral-cotton-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T02:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.35%20(3).jpeg",
        "order": 0,
        "alt": "Chocolate Brown Floral Cotton Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.36.jpeg",
        "order": 1,
        "alt": "Chocolate Brown Floral Cotton Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.36%20(1).jpeg",
        "order": 2,
        "alt": "Chocolate Brown Floral Cotton Suit Set view 3"
      }
    ]
  },
  {
    "id": "angel-chestnut-brown-printed-anarkali-kurti-set",
    "name": "Chestnut Brown Printed Anarkali Kurti Set",
    "slug": "chestnut-brown-printed-anarkali-kurti-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T01:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.36%20(2).jpeg",
        "order": 0,
        "alt": "Chestnut Brown Printed Anarkali Kurti Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.37.jpeg",
        "order": 1,
        "alt": "Chestnut Brown Printed Anarkali Kurti Set view 2"
      }
    ]
  },
  {
    "id": "angel-coffee-brown-floral-cotton-palazzo-suit-set",
    "name": "Coffee Brown Floral Cotton Palazzo Suit Set",
    "slug": "coffee-brown-floral-cotton-palazzo-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-14T00:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.37%20(1).jpeg",
        "order": 0,
        "alt": "Coffee Brown Floral Cotton Palazzo Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.37%20(2).jpeg",
        "order": 1,
        "alt": "Coffee Brown Floral Cotton Palazzo Suit Set view 2"
      }
    ]
  },
  {
    "id": "angel-desert-sand-printed-cotton-kurti-set",
    "name": "Desert Sand Printed Cotton Kurti Set",
    "slug": "desert-sand-printed-cotton-kurti-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-13T23:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.38.jpeg",
        "order": 0,
        "alt": "Desert Sand Printed Cotton Kurti Set view 1"
      }
    ]
  },
  {
    "id": "angel-toffee-tan-floral-embroidered-anarkali-suit-set",
    "name": "Toffee Tan Floral Embroidered Anarkali Suit Set",
    "slug": "toffee-tan-floral-embroidered-anarkali-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-13T22:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.38%20(1).jpeg",
        "order": 0,
        "alt": "Toffee Tan Floral Embroidered Anarkali Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.38%20(2).jpeg",
        "order": 1,
        "alt": "Toffee Tan Floral Embroidered Anarkali Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.38%20(3).jpeg",
        "order": 2,
        "alt": "Toffee Tan Floral Embroidered Anarkali Suit Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.39.jpeg",
        "order": 3,
        "alt": "Toffee Tan Floral Embroidered Anarkali Suit Set view 4"
      }
    ]
  },
  {
    "id": "angel-charcoal-grey-floral-printed-cotton-suit-set",
    "name": "Charcoal Grey Floral Printed Cotton Suit Set",
    "slug": "charcoal-grey-floral-printed-cotton-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-13T21:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.39%20(1).jpeg",
        "order": 0,
        "alt": "Charcoal Grey Floral Printed Cotton Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.39%20(2).jpeg",
        "order": 1,
        "alt": "Charcoal Grey Floral Printed Cotton Suit Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.40.jpeg",
        "order": 2,
        "alt": "Charcoal Grey Floral Printed Cotton Suit Set view 3"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.40%20(1).jpeg",
        "order": 3,
        "alt": "Charcoal Grey Floral Printed Cotton Suit Set view 4"
      }
    ]
  },
  {
    "id": "angel-espresso-brown-handblock-print-anarkali-set",
    "name": "Espresso Brown Handblock Print Anarkali Set",
    "slug": "espresso-brown-handblock-print-anarkali-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-13T20:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.40%20(2).jpeg",
        "order": 0,
        "alt": "Espresso Brown Handblock Print Anarkali Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.41.jpeg",
        "order": 1,
        "alt": "Espresso Brown Handblock Print Anarkali Set view 2"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.41%20(1).jpeg",
        "order": 2,
        "alt": "Espresso Brown Handblock Print Anarkali Set view 3"
      }
    ]
  },
  {
    "id": "angel-rosewood-pink-floral-embroidered-cotton-suit-set",
    "name": "Rosewood Pink Floral Embroidered Cotton Suit Set",
    "slug": "rosewood-pink-floral-embroidered-cotton-suit-set",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": false,
    "is_active": true,
    "created_at": "2026-11-13T19:03:41.727Z",
    "updated_at": "2026-11-16T04:03:41.727Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.41%20(2).jpeg",
        "order": 0,
        "alt": "Rosewood Pink Floral Embroidered Cotton Suit Set view 1"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-16%20at%2009.01.42.jpeg",
        "order": 1,
        "alt": "Rosewood Pink Floral Embroidered Cotton Suit Set view 2"
      }
    ]
  },
  {
    "id": "angel-sky-blue-mirror-lehenga",
    "name": "Sky Blue Mirror-Work Embroidered Lehenga",
    "slug": "sky-blue-mirror-work-embroidered-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:40:47.976Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.27.jpeg",
        "order": 0,
        "alt": "Sky Blue Mirror-Work Embroidered Lehenga flare view"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.27%20(1).jpeg",
        "order": 1,
        "alt": "Sky Blue Mirror-Work Embroidered Lehenga seated portrait"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.27%20(2).jpeg",
        "order": 2,
        "alt": "Sky Blue Mirror-Work Embroidered Lehenga back blouse design"
      }
    ]
  },
  {
    "id": "angel-champagne-gold-sequin-lehenga",
    "name": "Champagne Gold Sequin & Mirror Lehenga",
    "slug": "champagne-gold-sequin-mirror-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:39:47.983Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.28%20(1).jpeg",
        "order": 0,
        "alt": "Champagne Gold Sequin & Mirror Lehenga flare view"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.29.jpeg",
        "order": 1,
        "alt": "Champagne Gold Sequin & Mirror Lehenga front view"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.30.jpeg",
        "order": 2,
        "alt": "Champagne Gold Sequin & Mirror Lehenga back cutout and tassels"
      }
    ]
  },
  {
    "id": "angel-rust-orange-printed-lehenga",
    "name": "Rust Orange Geometric Motif Printed Lehenga",
    "slug": "rust-orange-geometric-motif-printed-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:38:47.983Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.31.jpeg",
        "order": 0,
        "alt": "Rust Orange Geometric Motif Printed Lehenga front view"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.31%20(1).jpeg",
        "order": 1,
        "alt": "Rust Orange Geometric Motif Printed Lehenga side drape view"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.33.jpeg",
        "order": 2,
        "alt": "Rust Orange Geometric Motif Printed Lehenga wide skirt view"
      }
    ]
  },
  {
    "id": "angel-teal-blue-rani-pink-lehenga",
    "name": "Teal Blue & Rani Pink Banarasi Striped Lehenga",
    "slug": "teal-blue-rani-pink-banarasi-striped-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:37:47.983Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.34.jpeg",
        "order": 0,
        "alt": "Teal Blue & Rani Pink Banarasi Striped Lehenga front view"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.34%20(1).jpeg",
        "order": 1,
        "alt": "Teal Blue & Rani Pink Banarasi Striped Lehenga flare view"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.34%20(2).jpeg",
        "order": 2,
        "alt": "Teal Blue & Rani Pink Banarasi Striped Lehenga back view"
      }
    ]
  },
  {
    "id": "angel-crimson-red-bandhani-lehenga",
    "name": "Crimson Red & Coral Bandhani Lehenga",
    "slug": "crimson-red-coral-bandhani-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:36:47.983Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.36%20(1).jpeg",
        "order": 0,
        "alt": "Crimson Red & Coral Bandhani Lehenga front standing"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.05.jpeg",
        "order": 1,
        "alt": "Crimson Red & Coral Bandhani Lehenga portrait detail"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.36.jpeg",
        "order": 2,
        "alt": "Crimson Red & Coral Bandhani Lehenga back view"
      }
    ]
  },
  {
    "id": "angel-royal-red-peacock-bridal-lehenga",
    "name": "Royal Red & Peacock Blue Border Bridal Lehenga",
    "slug": "royal-red-peacock-blue-border-bridal-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:35:47.983Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.37.jpeg",
        "order": 0,
        "alt": "Royal Red & Peacock Blue Border Bridal Lehenga front view"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.39%20(2).jpeg",
        "order": 1,
        "alt": "Royal Red & Peacock Blue Border Bridal Lehenga neckline detail"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.39%20(1).jpeg",
        "order": 2,
        "alt": "Royal Red & Peacock Blue Border Bridal Lehenga back view"
      }
    ]
  },
  {
    "id": "angel-festive-haldi-yellow-lehenga",
    "name": "Festive Haldi Yellow Embroidered Lehenga",
    "slug": "festive-haldi-yellow-embroidered-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:34:47.983Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.42.jpeg",
        "order": 0,
        "alt": "Festive Haldi Yellow Embroidered Lehenga full front pose"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.04%20(1).jpeg",
        "order": 1,
        "alt": "Festive Haldi Yellow Embroidered Lehenga spin flare"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.40%20(1).jpeg",
        "order": 2,
        "alt": "Festive Haldi Yellow Embroidered Lehenga back drape view"
      }
    ]
  },
  {
    "id": "angel-vintage-mauve-purple-lehenga",
    "name": "Vintage Mauve & Deep Purple Embroidered Lehenga",
    "slug": "vintage-mauve-deep-purple-embroidered-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:33:47.983Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.06.jpeg",
        "order": 0,
        "alt": "Vintage Mauve & Deep Purple Embroidered Lehenga front standing"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.05%20(1).jpeg",
        "order": 1,
        "alt": "Vintage Mauve & Deep Purple Embroidered Lehenga portrait detail"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.05%20(2).jpeg",
        "order": 2,
        "alt": "Vintage Mauve & Deep Purple Embroidered Lehenga back view"
      }
    ]
  },
  {
    "id": "angel-lavender-lilac-tasseled-lehenga",
    "name": "Lavender Lilac Tasseled Choli Lehenga",
    "slug": "lavender-lilac-tasseled-choli-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:32:47.983Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.08%20(2).jpeg",
        "order": 0,
        "alt": "Lavender Lilac Tasseled Choli Lehenga front walking pose"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.08.jpeg",
        "order": 1,
        "alt": "Lavender Lilac Tasseled Choli Lehenga close-up neckline"
      },
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.17.07%20(1).jpeg",
        "order": 2,
        "alt": "Lavender Lilac Tasseled Choli Lehenga back view"
      }
    ]
  },
  {
    "id": "angel-blush-peach-floral-lehenga",
    "name": "Blush Peach Floral Printed Lehenga",
    "slug": "blush-peach-floral-printed-lehenga",
    "price": 1100,
    "compare_at_price": null,
    "description": "Good quality / pure cotton / all sizes available",
    "category_id": null,
    "sizes": [
      "All sizes available"
    ],
    "colors": [
      "Discussed on WhatsApp"
    ],
    "in_stock": true,
    "is_featured": true,
    "is_active": true,
    "created_at": "2026-11-15T03:31:47.983Z",
    "updated_at": "2026-11-15T03:41:47.983Z",
    "images": [
      {
        "url": "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.41%20(2).jpeg",
        "order": 0,
        "alt": "Blush Peach Floral Printed Lehenga standing pose"
      }
    ]
  }
];
