export interface Product {
  id: string;
  name: string;
  subName: string;
  price: string;
  description: string;
  folderPath: string;
  themeColor: string;
  gradient: string;
  features: string[];
  stats: { label: string; val: string }[];
  section1: { title: string; subtitle: string };
  section2: { title: string; subtitle: string };
  section3: { title: string; subtitle: string };
  section4: { title: string; subtitle: string };
  detailsSection: { title: string; description: string; imageAlt: string };
  freshnessSection: { title: string; description: string };
  buyNowSection: {
    price: string;
    unit: string;
    processingParams: string[];
    deliveryPromise: string;
    returnPolicy: string;
  };
}

export const products: Product[] = [
  {
    id: "blue",
    name: "Ocean Blue",
    subName: "Blend anywhere, anytime.",
    price: "$39.99",
    description: "Compact - Cordless - USB Magnetic Charging",
    folderPath: "/images/mango",
    themeColor: "#4FC3F7",
    gradient: "linear-gradient(135deg, #4FC3F7 0%, #0288D1 100%)",
    features: ["380ml Capacity", "BPA-Free", "Magnetic Auto-Shutoff"],
    stats: [
      { label: "Blades", val: "6" },
      { label: "Battery", val: "2000mAh" },
      { label: "Uses/Charge", val: "10-12" },
    ],
    section1: { title: "Ocean Blue.", subtitle: "Power in your palm." },
    section2: {
      title: "Smoothies on the go.",
      subtitle:
        "Cup-style blender for travel, gym, or office.",
    },
    section3: {
      title: "Six-blade precision.",
      subtitle:
        "304-grade steel blades blend in under 60 seconds.",
    },
    section4: { title: "Drop. Blend. Go.", subtitle: "" },
    detailsSection: {
      title: "Smart Safety",
      description:
        "Magnetic sensor stops blades instantly when cup detaches. Waterproof design rinses clean in seconds.",
      imageAlt: "Blender Safety Details",
    },
    freshnessSection: {
      title: "Ready in Seconds",
      description:
        "Copper motor with dual cooling. Add ingredients, tilt 45°, press. Done.",
    },
    buyNowSection: {
      price: "$39.99",
      unit: "was $50.00 (20% off)",
      processingParams: ["Magnetic Charge", "3hr Full Charge", "Cordless"],
      deliveryPromise:
        "Fast shipping. Fits any bag or cup holder.",
      returnPolicy:
        "100% guarantee. Perfect for travel or outdoors.",
    },
  },
  {
    id: "pink",
    name: "Rose Pink",
    subName: "Blend anywhere, anytime.",
    price: "$39.99",
    description: "Compact - Cordless - USB Magnetic Charging",
    folderPath: "/images/chocolate",
    themeColor: "#F48FB1",
    gradient: "linear-gradient(135deg, #F48FB1 0%, #C2185B 100%)",
    features: ["380ml Capacity", "BPA-Free", "Magnetic Auto-Shutoff"],
    stats: [
      { label: "Blades", val: "6" },
      { label: "Battery", val: "2000mAh" },
      { label: "Uses/Charge", val: "10-12" },
    ],
    section1: { title: "Rose Pink.", subtitle: "Power in your palm." },
    section2: {
      title: "Smoothies on the go.",
      subtitle:
        "Cup-style blender for travel, gym, or office.",
    },
    section3: {
      title: "Six-blade precision.",
      subtitle:
        "304-grade steel blades blend in under 60 seconds.",
    },
    section4: { title: "Drop. Blend. Go.", subtitle: "" },
    detailsSection: {
      title: "Smart Safety",
      description:
        "Magnetic sensor stops blades instantly when cup detaches. Waterproof design rinses clean in seconds.",
      imageAlt: "Blender Safety Details",
    },
    freshnessSection: {
      title: "Ready in Seconds",
      description:
        "Copper motor with dual cooling. Add ingredients, tilt 45°, press. Done.",
    },
    buyNowSection: {
      price: "$39.99",
      unit: "was $50.00 (20% off)",
      processingParams: ["Magnetic Charge", "3hr Full Charge", "Cordless"],
      deliveryPromise:
        "Fast shipping. Fits any bag or cup holder.",
      returnPolicy:
        "100% guarantee. Perfect for travel or outdoors.",
    },
  },
  {
    id: "white",
    name: "Pearl White",
    subName: "Blend anywhere, anytime.",
    price: "$39.99",
    description: "Compact - Cordless - USB Magnetic Charging",
    folderPath: "/images/pomegranate",
    themeColor: "#E0E0E0",
    gradient: "linear-gradient(135deg, #E0E0E0 0%, #9E9E9E 100%)",
    features: ["380ml Capacity", "BPA-Free", "Magnetic Auto-Shutoff"],
    stats: [
      { label: "Blades", val: "6" },
      { label: "Battery", val: "2000mAh" },
      { label: "Uses/Charge", val: "10-12" },
    ],
    section1: { title: "Pearl White.", subtitle: "Power in your palm." },
    section2: {
      title: "Smoothies on the go.",
      subtitle:
        "Cup-style blender for travel, gym, or office.",
    },
    section3: {
      title: "Six-blade precision.",
      subtitle:
        "304-grade steel blades blend in under 60 seconds.",
    },
    section4: { title: "Drop. Blend. Go.", subtitle: "" },
    detailsSection: {
      title: "Smart Safety",
      description:
        "Magnetic sensor stops blades instantly when cup detaches. Waterproof design rinses clean in seconds.",
      imageAlt: "Blender Safety Details",
    },
    freshnessSection: {
      title: "Ready in Seconds",
      description:
        "Copper motor with dual cooling. Add ingredients, tilt 45°, press. Done.",
    },
    buyNowSection: {
      price: "$39.99",
      unit: "was $50.00 (20% off)",
      processingParams: ["Magnetic Charge", "3hr Full Charge", "Cordless"],
      deliveryPromise:
        "Fast shipping. Fits any bag or cup holder.",
      returnPolicy:
        "100% guarantee. Perfect for travel or outdoors.",
    },
  },
];
