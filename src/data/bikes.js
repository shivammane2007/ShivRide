// Bikes Data for SHIV BikeRide
// Premium Sports Motorcycles Collection

export const bikes = [
    {
        id: 1,
        name: "Phantom X1000",
        tagline: "The Ultimate Predator",
        category: "Superbike",
        origin: "Germany",
        price: 2850000,
        image: "/assets/images/bike-1.jpg",
        specs: {
            engine: "998cc Inline-4",
            power: "214 HP",
            torque: "113 Nm",
            topSpeed: "299 km/h",
            weight: "175 kg",
            mileage: "14 kmpl",
            fuelCapacity: "17 L",
            seatHeight: "830 mm"
        },
        features: [
            "Race-derived aerodynamics",
            "Titanium exhaust system",
            "Öhlins smart suspension",
            "Brembo Stylema calipers",
            "6-Axis IMU"
        ],
        colors: ["Midnight Black", "Racing Red", "Arctic White"],
        emi: 48500,
        featured: true
    },
    {
        id: 2,
        name: "Thunder RS 750",
        tagline: "Born to Dominate",
        category: "Sport",
        origin: "Japan",
        price: 1450000,
        image: "/assets/images/bike-2.jpg",
        specs: {
            engine: "749cc Inline-4",
            power: "152 HP",
            torque: "87 Nm",
            topSpeed: "278 km/h",
            weight: "188 kg",
            mileage: "18 kmpl",
            fuelCapacity: "16 L",
            seatHeight: "820 mm"
        },
        features: [
            "Quick shifter up/down",
            "Traction control",
            "Wheelie control",
            "LED matrix headlight",
            "TFT dashboard"
        ],
        colors: ["Stealth Grey", "Electric Blue", "Pure White"],
        emi: 24800,
        featured: true
    },
    {
        id: 3,
        name: "Viper GT 600",
        tagline: "Precision Unleashed",
        category: "Sport",
        origin: "Italy",
        price: 1180000,
        image: "/assets/images/bike-3.jpg",
        specs: {
            engine: "599cc Triple",
            power: "130 HP",
            torque: "66 Nm",
            topSpeed: "255 km/h",
            weight: "168 kg",
            mileage: "22 kmpl",
            fuelCapacity: "15 L",
            seatHeight: "810 mm"
        },
        features: [
            "Lightweight chassis",
            "Ride-by-wire throttle",
            "Adjustable suspension",
            "ABS cornering",
            "Slip assist clutch"
        ],
        colors: ["Carbon Black", "Racing Yellow", "Nardo Grey"],
        emi: 20200,
        featured: false
    },
    {
        id: 4,
        name: "Apex R1X",
        tagline: "Track Weapon",
        category: "Superbike",
        origin: "Japan",
        price: 2280000,
        image: "/assets/images/bike-4.jpg",
        specs: {
            engine: "998cc Crossplane",
            power: "200 HP",
            torque: "112 Nm",
            topSpeed: "295 km/h",
            weight: "182 kg",
            mileage: "15 kmpl",
            fuelCapacity: "17 L",
            seatHeight: "855 mm"
        },
        features: [
            "MotoGP technology",
            "Carbon fiber bodywork",
            "ERS electronic suspension",
            "Launch control",
            "Pit-lane limiter"
        ],
        colors: ["Icon Blue", "Tech Black", "Anniversary Edition"],
        emi: 39000,
        featured: true
    },
    {
        id: 5,
        name: "Brutale 900",
        tagline: "Raw Power",
        category: "Naked",
        origin: "Italy",
        price: 1820000,
        image: "/assets/images/bike-5.jpg",
        specs: {
            engine: "899cc Triple",
            power: "153 HP",
            torque: "102 Nm",
            topSpeed: "268 km/h",
            weight: "176 kg",
            mileage: "16 kmpl",
            fuelCapacity: "16.5 L",
            seatHeight: "830 mm"
        },
        features: [
            "Aggressive styling",
            "Full LED lighting",
            "8 riding modes",
            "cruise control",
            "Heated grips"
        ],
        colors: ["Ago Silver", "Brutal Red", "Pearl White"],
        emi: 31200,
        featured: false
    },
    {
        id: 6,
        name: "Streetfighter V4",
        tagline: "Fight Your Limits",
        category: "Naked",
        origin: "Italy",
        price: 2990000,
        image: "/assets/images/bike-6.jpg",
        specs: {
            engine: "1103cc V4",
            power: "208 HP",
            torque: "123 Nm",
            topSpeed: "290 km/h",
            weight: "178 kg",
            mileage: "12 kmpl",
            fuelCapacity: "16 L",
            seatHeight: "845 mm"
        },
        features: [
            "Biplane wings",
            "Desmosedici Stradale engine",
            "Öhlins Smart EC 2.0",
            "Electronic steering damper",
            "Full titanium exhaust"
        ],
        colors: ["Dark Stealth", "Ducati Red", "Arctic White Silk"],
        emi: 51200,
        featured: true
    },
    {
        id: 7,
        name: "Adventure X 1250",
        tagline: "Conquer Everything",
        category: "Adventure",
        origin: "Germany",
        price: 2450000,
        image: "/assets/images/bike-7.jpg",
        specs: {
            engine: "1254cc Boxer Twin",
            power: "136 HP",
            torque: "143 Nm",
            topSpeed: "230 km/h",
            weight: "249 kg",
            mileage: "18 kmpl",
            fuelCapacity: "30 L",
            seatHeight: "850 mm"
        },
        features: [
            "Dynamic ESA suspension",
            "Hill start control",
            "Keyless ride",
            "Navigation prep",
            "Panniers included"
        ],
        colors: ["GS Trophy", "Triple Black", "Ice Grey"],
        emi: 42000,
        featured: false
    },
    {
        id: 8,
        name: "Cruiser 1800",
        tagline: "Rule the Highway",
        category: "Cruiser",
        origin: "USA",
        price: 3250000,
        image: "/assets/images/bike-8.jpg",
        specs: {
            engine: "1868cc V-Twin",
            power: "93 HP",
            torque: "160 Nm",
            topSpeed: "185 km/h",
            weight: "304 kg",
            mileage: "16 kmpl",
            fuelCapacity: "22.7 L",
            seatHeight: "740 mm"
        },
        features: [
            "Milwaukee-Eight engine",
            "Boom! Audio system",
            "Reflex defensive rider",
            "Daymaker LED",
            "Cruise control"
        ],
        colors: ["Vivid Black", "River Rock Gray", "Billiard Burgundy"],
        emi: 55800,
        featured: false
    }
];

export const categories = [
    { id: "all", name: "All Bikes" },
    { id: "superbike", name: "Superbike" },
    { id: "sport", name: "Sport" },
    { id: "naked", name: "Naked" },
    { id: "adventure", name: "Adventure" },
    { id: "cruiser", name: "Cruiser" }
];

export const priceRanges = [
    { id: "all", name: "All Prices", min: 0, max: Infinity },
    { id: "under15", name: "Under ₹15 Lakh", min: 0, max: 1500000 },
    { id: "15to25", name: "₹15-25 Lakh", min: 1500000, max: 2500000 },
    { id: "above25", name: "Above ₹25 Lakh", min: 2500000, max: Infinity }
];

export const experiences = [
    {
        id: 1,
        title: "Night Ride Experience",
        description: "Feel the thrill of empty highways under city lights. Premium superbikes, professional guides, and unforgettable memories.",
        image: "/assets/images/exp-night.jpg",
        duration: "4 hours",
        groupSize: "10 riders max"
    },
    {
        id: 2,
        title: "Track Racing",
        description: "Push your limits on professional racing circuits. Expert coaching, safety gear provided, timed lap sessions.",
        image: "/assets/images/exp-track.jpg",
        duration: "Full day",
        groupSize: "15 riders max"
    },
    {
        id: 3,
        title: "Adventure Rides",
        description: "Explore off-road trails and mountain passes. Adventure bikes ready, all gear included, multi-day options available.",
        image: "/assets/images/exp-adventure.jpg",
        duration: "1-5 days",
        groupSize: "8 riders max"
    },
    {
        id: 4,
        title: "Long Distance Tours",
        description: "Epic journeys across breathtaking landscapes. Premium touring bikes, accommodations included, support vehicle.",
        image: "/assets/images/exp-tour.jpg",
        duration: "3-14 days",
        groupSize: "12 riders max"
    }
];

export const testimonials = [
    {
        id: 1,
        name: "Arjun Sharma",
        role: "Professional Racer",
        content: "SHIV BikeRide exceeded all my expectations. The Phantom X1000 is an absolute beast on the track. Their service is unmatched.",
        avatar: "/assets/images/avatar-1.jpg",
        rating: 5
    },
    {
        id: 2,
        name: "Priya Patel",
        role: "Adventure Enthusiast",
        content: "The adventure ride experience was life-changing. Professional guides, stunning routes, and the best bikes I've ever ridden.",
        avatar: "/assets/images/avatar-2.jpg",
        rating: 5
    },
    {
        id: 3,
        name: "Vikram Reddy",
        role: "Business Owner",
        content: "Bought my dream bike from SHIV. The entire process was seamless, and the after-sales support is exceptional.",
        avatar: "/assets/images/avatar-3.jpg",
        rating: 5
    }
];

export const stats = [
    { value: "500+", label: "Premium Bikes" },
    { value: "10K+", label: "Happy Riders" },
    { value: "50+", label: "Track Days" },
    { value: "99%", label: "Satisfaction" }
];

export const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(price);
};
