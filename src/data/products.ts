import tomatoesImg from "@/assets/products/tomatoes.jpg";
import plantainsImg from "@/assets/products/plantains.jpg";
import riceImg from "@/assets/products/rice.jpg";
import cassavaImg from "@/assets/products/cassava.jpg";
import maizeImg from "@/assets/products/maize.jpg";
import yamImg from "@/assets/products/yam.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: string;
  farmer: string;
  farmerSince: string;
  farmerRating: number;
  farmerProducts: number;
  location: string;
  rating: number;
  inStock: boolean;
  description: string;
  minOrder: number;
  deliveryEstimate: string;
};

export const categories = [
  "All",
  "Vegetables",
  "Fruits",
  "Grains",
  "Tubers",
  "Legumes",
  "Seeds & Inputs",
] as const;

export const products: Product[] = [
  {
    id: "1",
    name: "Fresh Tomatoes",
    price: 15000,
    unit: "basket",
    image: tomatoesImg,
    category: "Vegetables",
    farmer: "Adamu Farms",
    farmerSince: "2019",
    farmerRating: 4.8,
    farmerProducts: 12,
    location: "Kaduna",
    rating: 4.8,
    inStock: true,
    description: "Premium vine-ripened tomatoes grown organically in the fertile soils of Kaduna. Perfect for cooking, salads, and sauces. Harvested fresh daily and available in large baskets for bulk purchase.",
    minOrder: 1,
    deliveryEstimate: "2-3 days",
  },
  {
    id: "2",
    name: "Ripe Plantains",
    price: 8000,
    unit: "bunch",
    image: plantainsImg,
    category: "Fruits",
    farmer: "Okonkwo Agriculture",
    farmerSince: "2017",
    farmerRating: 4.6,
    farmerProducts: 8,
    location: "Anambra",
    rating: 4.6,
    inStock: true,
    description: "Sweet, perfectly ripe plantains from our family-owned farms in Anambra. Ideal for frying, roasting, or boiling. Each bunch contains 8–12 fingers of premium quality produce.",
    minOrder: 2,
    deliveryEstimate: "1-2 days",
  },
  {
    id: "3",
    name: "Local Rice (50kg)",
    price: 42000,
    unit: "bag",
    image: riceImg,
    category: "Grains",
    farmer: "Kebbi Rice Mills",
    farmerSince: "2015",
    farmerRating: 4.9,
    farmerProducts: 5,
    location: "Kebbi",
    rating: 4.9,
    inStock: true,
    description: "Premium locally grown and milled rice from the rice belt of Kebbi State. Stone-free, well-polished, and known for its excellent taste and aroma when cooked. 50kg bags available.",
    minOrder: 1,
    deliveryEstimate: "3-5 days",
  },
  {
    id: "4",
    name: "Fresh Cassava",
    price: 12000,
    unit: "bag",
    image: cassavaImg,
    category: "Tubers",
    farmer: "Benue Harvest Co.",
    farmerSince: "2020",
    farmerRating: 4.5,
    farmerProducts: 6,
    location: "Benue",
    rating: 4.5,
    inStock: true,
    description: "Freshly harvested cassava tubers from the food basket of Nigeria. Perfect for garri processing, fufu, or industrial starch production. Sold in large bags for wholesale buyers.",
    minOrder: 3,
    deliveryEstimate: "2-4 days",
  },
  {
    id: "5",
    name: "Yellow Maize",
    price: 25000,
    unit: "bag",
    image: maizeImg,
    category: "Grains",
    farmer: "Northern Grains Ltd",
    farmerSince: "2016",
    farmerRating: 4.7,
    farmerProducts: 10,
    location: "Kano",
    rating: 4.7,
    inStock: false,
    description: "High-quality dried yellow maize ideal for animal feed, corn flour production, and industrial use. Sourced from the vast farmlands of Kano State. Currently out of stock — next harvest expected soon.",
    minOrder: 5,
    deliveryEstimate: "4-6 days",
  },
  {
    id: "6",
    name: "White Yam",
    price: 18000,
    unit: "tuber (10pcs)",
    image: yamImg,
    category: "Tubers",
    farmer: "Ondo Yam Farms",
    farmerSince: "2018",
    farmerRating: 4.4,
    farmerProducts: 4,
    location: "Ondo",
    rating: 4.4,
    inStock: true,
    description: "Large, premium white yam tubers grown in the rich soils of Ondo State. Excellent for pounded yam, boiling, and frying. Sold in sets of 10 tubers per order.",
    minOrder: 1,
    deliveryEstimate: "2-3 days",
  },
];
