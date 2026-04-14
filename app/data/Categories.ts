import React from "react";

export interface Category {
  id: number;
  category: string;
  description: string;
  imgUrl:string;
}

export const categories: Category[] = [
  {
    id: 1,
    category: "Grocery & Food",
    description: "Fresh produce, groceries, snacks, beverages, and ready-to-eat meals.",
    imgUrl:'https://images-na.ssl-images-amazon.com/images/S/abs-image-upload-na/f/AmazonStores/ATVPDKIKX0DER/7ce0cae4c19b9214d0e1d33ab5073526.w5200.h2579.jpg'
  },
  {
    id: 2,
    category: "Fashion & Apparel",
    description: "Clothing, shoes, bags, and accessories for men, women, and kids.",
    imgUrl:'https://hypepromotions.com.au/wp-content/uploads/2019/05/Apparel-2.jpg'
  },
  {
    id: 3,
    category: "Electronics",
    description: "Smartphones, laptops, TVs, headphones, and home appliances.",
    imgUrl:'https://manufapp.com/wp-content/uploads/2024/05/ai-generated-8613889_1280.jpg'
  },
  {
    id: 4,
    category: "Home & Kitchen",
    description: "Furniture, cookware, home decor, and kitchen essentials.",
    imgUrl:'https://avatars.mds.yandex.net/get-mpic/12025833/2a0000018c838ed6f28794dd25779477221f/orig'
  },
  {
    id: 5,
    category: "Beauty & Personal Care",
    description: "Skincare, makeup, haircare, fragrances, and hygiene products.",
    imgUrl:'https://vivecosmetic.com/wp-content/uploads/2020/08/Top-10-Cosmetic-Companies-in-India.jpg'
  },
  {
    id: 6,
    category: "Health & Wellness",
    description: "Vitamins, supplements, fitness equipment, and health products.",
    imgUrl:'https://images.rodpub.com/images/123/290_main.jpg'
  },
  {
    id: 7,
    category: "Sports & Outdoors",
    description: "Sportswear, fitness gear, camping, and outdoor equipment.",
    imgUrl:'https://ec.europa.eu/eurostat/documents/4187653/15353633/Pixel-Shot_Shutterstock_1919540726_RV.jpg'
  },
  {
    id: 8,
    category: "Toys, Games & Baby",
    description: "Toys, video games, baby products, and kids essentials.",
    imgUrl:'https://m.media-amazon.com/images/I/711IxvEAWWL.jpg'
  },
  {
    id: 9,
    category: "Automotive",
    description: "Car parts, accessories, tools, and vehicle care products.",
    imgUrl:'https://i.ytimg.com/vi/Qaa3-kmm9mc/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AH-CYAC0AWKAgwIABABGGIgYihiMA8=&amp;rs=AOn4CLDXJ9jJjY_Vt1N9RdD-8-v6j1OCKA'
  },
  {
    id: 10,
    category: "Pet Supplies",
    description: "Pet food, toys, grooming, and pet care products.",
    imgUrl:'https://m.media-amazon.com/images/I/81toWxCc0TL._AC_UF1000,1000_QL80_.jpg'
  },
  {
    id: 11,
    category: "Jewelry & Watches",
    description: "Fashion and fine jewelry, watches, and accessories.",
    imgUrl:'https://static.tildacdn.one/tild3735-3532-4732-b734-623434376534/photo_2025-08-09_09-.jpg'
  },
  {
    id: 12,
    category: "Books & Media",
    description: "Books, eBooks, music, movies, and stationery.",
    imgUrl:'https://miro.medium.com/v2/resize:fit:1200/1*074_uBu0vUrNprmSNwv6bw.jpeg'
  },
  {
    id: 13,
    category: "Digital Products",
    description: "Software, online courses, eBooks, and digital services.",
    imgUrl:'https://miro.medium.com/v2/resize:fit:3840/1*oNjyOsaj7gp3dQocFJjrNQ.png'
  },
  {
    id: 14,
    category: "Services",
    description: "Delivery, repairs, bookings, cleaning, and professional services.",
    imgUrl:'https://avatars.mds.yandex.net/get-altay/859900/2a0000015e28f63fabd8d3df7a64c12aa500/orig'
  }
];