export interface MenuItem {
  name: string;
  description?: string;
  price: number;
  image?: string;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItem[];
}

export const menuData: MenuCategory[] = [
  {
    id: "asian-rice-bowls",
    name: "Asian Rice Bowls",
    items: [
      {
        name: "Spicy Pork Belly Bowl",
        description:
          "Crispy pork belly with jasmine rice, ginger sauce, and fresh herbs",
        price: 14.5,
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",
      },
      {
        name: "Korean Beef Bulgogi",
        description:
          "Marinated beef with sweet soy glaze, served over fragrant rice",
        price: 15.0,
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",
      },
      {
        name: "Teriyaki Pork Tenderloin",
        description:
          "Tender pork loin with caramelized teriyaki, sesame seeds, and vegetables",
        price: 14.75,
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",
      },
      {
        name: "Vietnamese Beef Pho Bowl",
        description:
          "Sliced beef, rice noodles, aromatic broth, and fresh vegetables",
        price: 13.5,
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",
      },
      {
        name: "Garlic Shrimp Delight",
        description:
          "Fresh shrimp in garlic butter sauce with jasmine rice and seasonal vegetables",
        price: 15.5,
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",
      },
      {
        name: "Pan-Seared Fish with Miso",
        description:
          "Grilled fish fillet with miso glaze, served with steamed rice and bok choy",
        price: 16.0,
        image:
          "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=400&fit=crop",
      },
    ],
  },
  {
    id: "flavored-chicken",
    name: "Flavored Chicken",
    items: [
      {
        name: "Tandoori Spiced Chicken",
        description:
          "Marinated in yogurt and Indian spices, charred to perfection",
        price: 13.0,
        image:
          "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=400&fit=crop",
      },
      {
        name: "Thai Green Curry Chicken",
        description:
          "Coconut green curry with chicken, basil, and Thai eggplant",
        price: 13.5,
        image:
          "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=400&fit=crop",
      },
      {
        name: "Honey Garlic Chicken",
        description:
          "Glazed with honey and garlic, crispy outside, tender inside",
        price: 12.5,
        image:
          "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=400&fit=crop",
      },
      {
        name: "Lemongrass Grilled Chicken",
        description:
          "Marinated in lemongrass and lime, charbroiled and fragrant",
        price: 13.75,
        image:
          "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=400&fit=crop",
      },
      {
        name: "Cajun Spiced Chicken Breast",
        description: "Bold Cajun spices with a smoky char",
        price: 12.75,
        image:
          "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=400&fit=crop",
      },
    ],
  },
  {
    id: "pasta",
    name: "Pasta",
    items: [
      {
        name: "Truffle Carbonara",
        description:
          "Classic carbonara elevated with black truffle and aged Parmesan",
        price: 16.0,
        image:
          "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop",
      },
      {
        name: "Mushroom Tagliatelle",
        description: "Wild mushrooms, garlic, cream sauce, and fresh thyme",
        price: 14.5,
        image:
          "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop",
      },
      {
        name: "Arrabbiata Fusilli",
        description: "Spicy tomato and chili sauce with al dente pasta",
        price: 12.5,
        image:
          "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop",
      },
      {
        name: "Seafood Linguine",
        description: "Fresh shrimp, mussels, and scallops in white wine sauce",
        price: 18.0,
        image:
          "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop",
      },
      {
        name: "Bolognese Pappardelle",
        description:
          "Rich meat sauce with wide ribbon pasta and Parmigiano-Reggiano",
        price: 15.5,
        image:
          "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop",
      },
      {
        name: "Spinach Ricotta Ravioli",
        description: "Homemade ravioli with sage brown butter sauce",
        price: 14.0,
        image:
          "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&h=400&fit=crop",
      },
    ],
  },
  {
    id: "pastries-desserts",
    name: "Pastries & Desserts",
    items: [
      {
        name: "Chocolate Lava Cake",
        description:
          "Warm chocolate cake with molten center, served with vanilla ice cream",
        price: 8.5,
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
      },
      {
        name: "Espresso Tiramisu",
        description:
          "Classic Italian dessert with layers of mascarpone and espresso",
        price: 7.5,
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
      },
      {
        name: "Croissant Butter",
        description: "Authentic French butter croissant, flaky and golden",
        price: 5.0,
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
      },
      {
        name: "Almond Croissant",
        description:
          "Buttery croissant filled with almond cream and sliced almonds",
        price: 6.0,
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
      },
      {
        name: "Lemon Tart",
        description:
          "Crispy tart shell with tangy lemon curd and whipped cream",
        price: 6.5,
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
      },
      {
        name: "Lavender Cheesecake",
        description:
          "Silky cheesecake infused with lavender, topped with berry compote",
        price: 8.0,
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
      },
      {
        name: "Matcha Panna Cotta",
        description: "Delicate green tea panna cotta with sesame brittle",
        price: 7.0,
        image:
          "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
      },
    ],
  },
  {
    id: "extras",
    name: "Extras & Sides",
    items: [
      {
        name: "Roasted Vegetables",
        description: "Seasonal vegetables roasted with olive oil and herbs",
        price: 5.5,
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop",
      },
      {
        name: "Truffle Fries",
        description: "Crispy fries with truffle oil, sea salt, and Parmesan",
        price: 6.5,
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop",
      },
      {
        name: "Garlic Naan Bread",
        description:
          "Soft Indian flatbread brushed with garlic and cilantro butter",
        price: 4.5,
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop",
      },
      {
        name: "Grilled Asparagus",
        description:
          "Fresh asparagus with lemon butter and toasted breadcrumbs",
        price: 5.0,
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop",
      },
      {
        name: "House-Made Hummus",
        description:
          "Creamy hummus served with fresh vegetables and pita chips",
        price: 6.0,
        image:
          "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&h=400&fit=crop",
      },
    ],
  },
];
