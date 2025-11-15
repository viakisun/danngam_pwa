// Australian Agricultural Work Platform - Job Categories and Data

export interface Job {
  id: string;
  title: string;
  sub_category: string;
  crop: string | null;
  field_type: string;
  area_ha?: number | null;
  area_acres?: number | null;
  location_example: string;
  preferred_window: string;
  details: string;
  price_aud?: number;
  estimated_weight_kg?: number;
  capacity_type?: string;
}

export interface SubCategory {
  code: string;
  label: string;
}

export interface Category {
  category_key: string;
  category_label: string;
  sub_categories: SubCategory[];
  jobs: Job[];
}

export const jobCategories: Category[] = [
  {
    category_key: "tillage_leveling",
    category_label: "Tillage & Leveling",
    sub_categories: [
      { code: "paddy_tillage", label: "Paddy Tillage" },
      { code: "field_tillage", label: "Field Tillage" },
      { code: "field_leveling", label: "Leveling & Grading" },
      { code: "deep_tillage", label: "Deep Plowing" }
    ],
    jobs: [
      {
        id: "TL-001",
        title: "Spring Plowing - Rice Paddies",
        sub_category: "paddy_tillage",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 1.5,
        area_acres: 3.7,
        location_example: "Mildura, VIC",
        preferred_window: "Late March - Early April",
        price_aud: 550,
        details: "Post-harvest stubble incorporation. Require 90HP+ tractor with rotary hoe."
      },
      {
        id: "TL-002",
        title: "Primary Tillage - Corn Field",
        sub_category: "field_tillage",
        crop: "Corn",
        field_type: "Cropland",
        area_ha: 0.8,
        area_acres: 2.0,
        location_example: "Bendigo, VIC",
        preferred_window: "Early April",
        price_aud: 320,
        details: "Heavy weed infestation. Deep plowing required for first pass."
      },
      {
        id: "TL-003",
        title: "Orchard Floor Management",
        sub_category: "field_tillage",
        crop: "Apples",
        field_type: "Orchard",
        area_ha: 0.6,
        area_acres: 1.5,
        location_example: "Shepparton, VIC",
        preferred_window: "Second week of May",
        price_aud: 280,
        details: "Shallow tillage between tree rows. Root protection essential."
      },
      {
        id: "TL-004",
        title: "Greenhouse Bed Preparation",
        sub_category: "field_leveling",
        crop: "Capsicum",
        field_type: "Greenhouse",
        area_ha: 0.3,
        area_acres: 0.7,
        location_example: "Werribee, VIC",
        preferred_window: "Late February",
        price_aud: 200,
        details: "Internal bed reshaping. Small tractor or walk-behind capable."
      },
      {
        id: "TL-005",
        title: "New Land Development - Deep Ripping",
        sub_category: "deep_tillage",
        crop: "Fodder Crops (planned)",
        field_type: "Cropland",
        area_ha: 2.0,
        area_acres: 5.0,
        location_example: "Horsham, VIC",
        preferred_window: "ASAP",
        price_aud: 850,
        details: "Stones and roots present. Require deep ripper. Site inspection requested."
      },
      {
        id: "TL-006",
        title: "Rice Seedbed Leveling",
        sub_category: "field_leveling",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 0.4,
        area_acres: 1.0,
        location_example: "Swan Hill, VIC",
        preferred_window: "First week of April",
        price_aud: 280,
        details: "Pre-flooding precision leveling required."
      },
      {
        id: "TL-007",
        title: "Potato Field - Autumn Plowing",
        sub_category: "field_tillage",
        crop: "Potatoes",
        field_type: "Cropland",
        area_ha: 0.5,
        area_acres: 1.2,
        location_example: "Ballarat, VIC",
        preferred_window: "Mid-October",
        price_aud: 260,
        details: "Post-harvest residue incorporation. Steep slope - 4WD tractor required."
      },
      {
        id: "TL-008",
        title: "Tomato Greenhouse - Bed Reshaping",
        sub_category: "field_leveling",
        crop: "Tomatoes",
        field_type: "Greenhouse",
        area_ha: 0.25,
        area_acres: 0.6,
        location_example: "Echuca, VIC",
        preferred_window: "Late July",
        price_aud: 180,
        details: "Maintain existing bed height, adjust width only. Walk-behind rotary capable."
      },
      {
        id: "TL-009",
        title: "Silage Corn - Subsoiling",
        sub_category: "deep_tillage",
        crop: "Silage Corn",
        field_type: "Cropland",
        area_ha: 1.2,
        area_acres: 3.0,
        location_example: "Colac, VIC",
        preferred_window: "November - December",
        price_aud: 520,
        details: "Drainage improvement objective. Subsoiler operator preferred."
      },
      {
        id: "TL-010",
        title: "Rice District - Continuous Tillage",
        sub_category: "paddy_tillage",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 3.0,
        area_acres: 7.4,
        location_example: "Deniliquin, NSW",
        preferred_window: "Mid-April within 2 days",
        price_aud: 1350,
        details: "Five adjacent paddocks. Require 1-2 tractors 90HP+."
      }
    ]
  },
  {
    category_key: "seeding_transplanting",
    category_label: "Seeding & Transplanting",
    sub_categories: [
      { code: "direct_seeding", label: "Direct Seeding" },
      { code: "transplanting", label: "Transplanting" },
      { code: "mulching_bed", label: "Mulch Bed Planting" }
    ],
    jobs: [
      {
        id: "ST-001",
        title: "Rice - Water Seeding",
        sub_category: "direct_seeding",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 1.0,
        area_acres: 2.5,
        location_example: "Griffith, NSW",
        preferred_window: "Early May",
        price_aud: 450,
        details: "Water seeding specialist required. No seedling nursery."
      },
      {
        id: "ST-002",
        title: "Capsicum - 4,000 Seedlings",
        sub_category: "mulching_bed",
        crop: "Capsicum",
        field_type: "Mulched Field",
        area_ha: 0.4,
        area_acres: 1.0,
        location_example: "Mildura, VIC",
        preferred_window: "Late April",
        price_aud: 380,
        details: "Mulch and drip irrigation installed. Manual crew or transplanter both acceptable."
      },
      {
        id: "ST-003",
        title: "Rice Transplanting - 2.2ha",
        sub_category: "transplanting",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 2.2,
        area_acres: 5.4,
        location_example: "Coleambally, NSW",
        preferred_window: "Second week of May",
        price_aud: 920,
        details: "8-row transplanter preferred. Seedling tray count to be coordinated."
      },
      {
        id: "ST-004",
        title: "Corn Direct Seeding - Precision Planter",
        sub_category: "direct_seeding",
        crop: "Corn",
        field_type: "Cropland",
        area_ha: 1.5,
        area_acres: 3.7,
        location_example: "Kerang, VIC",
        preferred_window: "Mid-April",
        price_aud: 580,
        details: "70cm row spacing, 20cm plant spacing. Precision planter setup required."
      },
      {
        id: "ST-005",
        title: "Onion Seedling Transplanting",
        sub_category: "transplanting",
        crop: "Onions",
        field_type: "Cropland",
        area_ha: 0.6,
        area_acres: 1.5,
        location_example: "Werribee, VIC",
        preferred_window: "Mid-October",
        price_aud: 420,
        details: "Onion transplanter operator preferred. Manual crew also acceptable."
      },
      {
        id: "ST-006",
        title: "Lettuce Greenhouse - Plug Transplanting",
        sub_category: "mulching_bed",
        crop: "Lettuce",
        field_type: "Greenhouse",
        area_ha: 0.2,
        area_acres: 0.5,
        location_example: "Cranbourne, VIC",
        preferred_window: "Ongoing (this round: March)",
        price_aud: 220,
        details: "Small recurring task. Seeking regular contractor."
      },
      {
        id: "ST-007",
        title: "Soybean Precision Seeding",
        sub_category: "direct_seeding",
        crop: "Soybeans",
        field_type: "Cropland",
        area_ha: 1.0,
        area_acres: 2.5,
        location_example: "Wangaratta, VIC",
        preferred_window: "Early June",
        price_aud: 420,
        details: "Tractor-mounted soybean planter required. Depth control critical."
      },
      {
        id: "ST-008",
        title: "Zucchini Greenhouse Transplanting",
        sub_category: "mulching_bed",
        crop: "Zucchini",
        field_type: "Greenhouse",
        area_ha: 0.18,
        area_acres: 0.4,
        location_example: "Tatura, VIC",
        preferred_window: "Late February",
        price_aud: 200,
        details: "Cold season work - flexible timing needed. Experience preferred."
      },
      {
        id: "ST-009",
        title: "Rice - Aerial Drone Seeding",
        sub_category: "direct_seeding",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 0.7,
        area_acres: 1.7,
        location_example: "Deniliquin, NSW",
        preferred_window: "Early May",
        price_aud: 380,
        details: "Drone seeding capable aircraft and operator required. Pre-work (leveling/flooding) completed."
      },
      {
        id: "ST-010",
        title: "Cabbage - 8,000 Seedlings",
        sub_category: "mulching_bed",
        crop: "Cabbage",
        field_type: "Mulched Field",
        area_ha: 0.5,
        area_acres: 1.2,
        location_example: "Bacchus Marsh, VIC",
        preferred_window: "Late August",
        price_aud: 450,
        details: "Transplanter or manual crew acceptable. Complete within one day."
      }
    ]
  },
  {
    category_key: "pest_fertilizing",
    category_label: "Spraying & Fertilizing",
    sub_categories: [
      { code: "drone_spraying", label: "Drone Spraying" },
      { code: "ground_spraying", label: "Boom/Ground Spraying" },
      { code: "base_fertilizing", label: "Base Fertilizing" },
      { code: "top_dressing", label: "Top Dressing" }
    ],
    jobs: [
      {
        id: "PF-001",
        title: "Rice Blast Disease - Drone Treatment",
        sub_category: "drone_spraying",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 3.0,
        area_acres: 7.4,
        location_example: "Griffith, NSW",
        preferred_window: "Urgent - Mid-June",
        price_aud: 450,
        details: "Chemical provided by grower. Continuous coverage operator for minimal overlap."
      },
      {
        id: "PF-002",
        title: "Persimmon Orchard - Fungal Treatment",
        sub_category: "drone_spraying",
        crop: "Persimmons",
        field_type: "Orchard",
        area_ha: 0.8,
        area_acres: 2.0,
        location_example: "Shepparton, VIC",
        preferred_window: "Late May",
        price_aud: 380,
        details: "Tree height 3-4m. Experienced drone operator required."
      },
      {
        id: "PF-003",
        title: "Capsicum - Phytophthora Spraying",
        sub_category: "ground_spraying",
        crop: "Capsicum",
        field_type: "Cropland",
        area_ha: 0.4,
        area_acres: 1.0,
        location_example: "Werribee, VIC",
        preferred_window: "Within 1 week pre-monsoon",
        price_aud: 220,
        details: "Tractor-mounted boom spray acceptable. Narrow field access."
      },
      {
        id: "PF-004",
        title: "Apple Orchard - Calcium Spray",
        sub_category: "ground_spraying",
        crop: "Apples",
        field_type: "Orchard",
        area_ha: 1.0,
        area_acres: 2.5,
        location_example: "Harcourt, VIC",
        preferred_window: "Once during June-July",
        price_aud: 380,
        details: "High-pressure sprayer or boom spray both acceptable. Water tank vehicle if needed."
      },
      {
        id: "PF-005",
        title: "Rice Base Fertilizer Application",
        sub_category: "base_fertilizing",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 2.0,
        area_acres: 5.0,
        location_example: "Coleambally, NSW",
        preferred_window: "One week pre-transplanting",
        price_aud: 420,
        details: "Fertilizer spreader (tractor-mounted) required. Bags on-site."
      },
      {
        id: "PF-006",
        title: "Cabbage Top Dressing",
        sub_category: "top_dressing",
        crop: "Cabbage",
        field_type: "Cropland",
        area_ha: 0.7,
        area_acres: 1.7,
        location_example: "Bacchus Marsh, VIC",
        preferred_window: "20 days post-transplanting",
        price_aud: 280,
        details: "Manual granular broadcast acceptable, but spreader operator preferred."
      },
      {
        id: "PF-007",
        title: "Onion Herbicide - Drone Application",
        sub_category: "drone_spraying",
        crop: "Onions",
        field_type: "Cropland",
        area_ha: 1.0,
        area_acres: 2.5,
        location_example: "Werribee, VIC",
        preferred_window: "November - December",
        price_aud: 360,
        details: "Approved chemical use essential. Safe flight near residences critical."
      },
      {
        id: "PF-008",
        title: "Silage Corn - Side Dressing",
        sub_category: "top_dressing",
        crop: "Silage Corn",
        field_type: "Cropland",
        area_ha: 2.0,
        area_acres: 5.0,
        location_example: "Colac, VIC",
        preferred_window: "At 40cm height",
        price_aud: 460,
        details: "Granular fertilizer via tractor spreader for uniform distribution."
      },
      {
        id: "PF-009",
        title: "Capsicum - Combined Fertilizer/Pesticide",
        sub_category: "ground_spraying",
        crop: "Capsicum",
        field_type: "Cropland",
        area_ha: 0.3,
        area_acres: 0.7,
        location_example: "Mildura, VIC",
        preferred_window: "Early June",
        price_aud: 180,
        details: "Power sprayer operator also acceptable. Evening work preferred."
      },
      {
        id: "PF-010",
        title: "Rice Heading Stage - Drone Treatment",
        sub_category: "drone_spraying",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 4.0,
        area_acres: 10.0,
        location_example: "Deniliquin, NSW",
        preferred_window: "Within 3 days early August",
        price_aud: 580,
        details: "Joint operation with neighboring farms possible. Team for continuous work preferred."
      }
    ]
  },
  {
    category_key: "cultivation_management",
    category_label: "Crop Management",
    sub_categories: [
      { code: "weeding", label: "Weeding & Mowing" },
      { code: "pruning_training", label: "Pruning & Training" },
      { code: "thinning", label: "Thinning & Fruit Removal" },
      { code: "facility_maintenance", label: "Facility Maintenance" }
    ],
    jobs: [
      {
        id: "CM-001",
        title: "Persimmon Orchard Mowing",
        sub_category: "weeding",
        crop: "Persimmons",
        field_type: "Orchard",
        area_ha: 1.0,
        area_acres: 2.5,
        location_example: "Shepparton, VIC",
        preferred_window: "Mid-June",
        price_aud: 280,
        details: "Tree protection around trunks. Non-sensitive noise area."
      },
      {
        id: "CM-002",
        title: "Apple Winter Pruning",
        sub_category: "pruning_training",
        crop: "Apples",
        field_type: "Orchard",
        area_ha: 0.5,
        area_acres: 1.2,
        location_example: "Harcourt, VIC",
        preferred_window: "Winter pruning (Jan-Feb)",
        price_aud: 420,
        details: "Varieties: Fuji, Pink Lady. Professional pruning technician required."
      },
      {
        id: "CM-003",
        title: "Grape Greenhouse - Shoot/Leaf Removal",
        sub_category: "pruning_training",
        crop: "Grapes",
        field_type: "Greenhouse",
        area_ha: 0.3,
        area_acres: 0.7,
        location_example: "Mildura, VIC",
        preferred_window: "June - July",
        price_aud: 320,
        details: "Shine Muscat variety. Experienced crew preferred."
      },
      {
        id: "CM-004",
        title: "Pear Orchard Fruit Thinning",
        sub_category: "thinning",
        crop: "Pears",
        field_type: "Orchard",
        area_ha: 0.7,
        area_acres: 1.7,
        location_example: "Shepparton, VIC",
        preferred_window: "Mid-May",
        price_aud: 380,
        details: "Annual recurring task preferred. Crew of 3-4 people."
      },
      {
        id: "CM-005",
        title: "Rice Paddy Bund & Channel Mowing",
        sub_category: "weeding",
        crop: "Rice",
        field_type: "Paddy bunds/channels",
        area_ha: null,
        area_acres: null,
        location_example: "Deniliquin, NSW",
        preferred_window: "Twice: June/August",
        price_aud: 320,
        details: "2km mowing work. Pre-monsoon priority."
      },
      {
        id: "CM-006",
        title: "Capsicum Greenhouse - Training String Setup",
        sub_category: "pruning_training",
        crop: "Capsicum",
        field_type: "Greenhouse",
        area_ha: 0.25,
        area_acres: 0.6,
        location_example: "Werribee, VIC",
        preferred_window: "Mid-May",
        price_aud: 220,
        details: "Training string installation, stake organization. Experience preferred."
      },
      {
        id: "CM-007",
        title: "Hydroponic Lettuce - Bed Cleaning",
        sub_category: "facility_maintenance",
        crop: "Lettuce",
        field_type: "Smart Farm",
        area_ha: 0.1,
        area_acres: 0.2,
        location_example: "Cranbourne, VIC",
        preferred_window: "Per cycle (this round: 3 days estimated)",
        price_aud: 280,
        details: "Recirculating hydroponic pipe/bed washing. Safety gear required."
      },
      {
        id: "CM-008",
        title: "Strawberry Greenhouse - Plastic Replacement",
        sub_category: "facility_maintenance",
        crop: "Strawberries",
        field_type: "Greenhouse",
        area_ha: 0.35,
        area_acres: 0.9,
        location_example: "Warragul, VIC",
        preferred_window: "Autumn",
        price_aud: 520,
        details: "Elevated work included. Greenhouse repair experience required."
      },
      {
        id: "CM-009",
        title: "Organic Rice - Manual Weeding Support",
        sub_category: "weeding",
        crop: "Rice (Organic)",
        field_type: "Paddy",
        area_ha: 1.0,
        area_acres: 2.5,
        location_example: "Griffith, NSW",
        preferred_window: "Twice during June-July",
        price_aud: 450,
        details: "No mechanical weeding. Labor-intensive. Boots/gloves provided."
      },
      {
        id: "CM-010",
        title: "Apple/Pear Mixed Orchard - Post/Wire Repair",
        sub_category: "facility_maintenance",
        crop: "Apples/Pears",
        field_type: "Orchard",
        area_ha: 0.9,
        area_acres: 2.2,
        location_example: "Harcourt, VIC",
        preferred_window: "Winter",
        price_aud: 380,
        details: "Old post replacement, wire tension adjustment. Small carpentry skills helpful."
      }
    ]
  },
  {
    category_key: "harvest_transport",
    category_label: "Harvesting & Transport",
    sub_categories: [
      { code: "combine_harvest", label: "Combine Harvesting" },
      { code: "manual_harvest", label: "Manual Harvest Crew" },
      { code: "transport_local", label: "On-Farm Transport" },
      { code: "transport_to_center", label: "Packing Shed Transport" }
    ],
    jobs: [
      {
        id: "HT-001",
        title: "Rice Combine Harvesting - 2.5ha",
        sub_category: "combine_harvest",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 2.5,
        area_acres: 6.2,
        location_example: "Deniliquin, NSW",
        preferred_window: "Early October",
        price_aud: 1250,
        details: "Square baling not required. Leave straw in field post-harvest."
      },
      {
        id: "HT-002",
        title: "Wheat Harvesting - Bulk Bag Loading",
        sub_category: "combine_harvest",
        crop: "Wheat",
        field_type: "Cropland",
        area_ha: 1.2,
        area_acres: 3.0,
        location_example: "Horsham, VIC",
        preferred_window: "Mid-June",
        price_aud: 720,
        details: "10 bulk bags prepared. Narrow field entrance."
      },
      {
        id: "HT-003",
        title: "Potato Harvest - Manual Crew",
        sub_category: "manual_harvest",
        crop: "Potatoes",
        field_type: "Cropland",
        area_ha: 0.5,
        area_acres: 1.2,
        location_example: "Ballarat, VIC",
        preferred_window: "2 days in early July",
        price_aud: 520,
        details: "Harvest, grade, bag. 4+ person crew preferred."
      },
      {
        id: "HT-004",
        title: "Persimmon Harvest & Packing Shed Delivery",
        sub_category: "transport_to_center",
        crop: "Persimmons",
        field_type: "Orchard",
        area_ha: 0.8,
        area_acres: 2.0,
        location_example: "Shepparton, VIC",
        preferred_window: "Mid-October",
        price_aud: 680,
        details: "3.5-ton truck minimum. Box loading and unloading included."
      },
      {
        id: "HT-005",
        title: "Cabbage Harvest - Packing Crew",
        sub_category: "manual_harvest",
        crop: "Cabbage",
        field_type: "Cropland",
        area_ha: 1.0,
        area_acres: 2.5,
        location_example: "Bacchus Marsh, VIC",
        preferred_window: "Early November",
        price_aud: 680,
        details: "Plastic wrap, pallet loading. 6+ person crew required."
      },
      {
        id: "HT-006",
        title: "Silage Corn Harvesting - 3ha",
        sub_category: "combine_harvest",
        crop: "Silage Corn",
        field_type: "Cropland",
        area_ha: 3.0,
        area_acres: 7.4,
        location_example: "Colac, VIC",
        preferred_window: "Mid-September",
        price_aud: 1680,
        details: "Silage-specific combine and baler operator required."
      },
      {
        id: "HT-007",
        title: "Greenhouse Capsicum - Harvest Crew",
        sub_category: "manual_harvest",
        crop: "Capsicum",
        field_type: "Greenhouse",
        area_ha: 0.25,
        area_acres: 0.6,
        location_example: "Werribee, VIC",
        preferred_window: "Recurring August-September",
        price_aud: 320,
        details: "Twice daily harvest. Long-term contract with same crew preferred."
      },
      {
        id: "HT-008",
        title: "Rice Post-Harvest Dryer Delivery",
        sub_category: "transport_to_center",
        crop: "Rice",
        field_type: "Paddy",
        area_ha: 1.8,
        area_acres: 4.4,
        location_example: "Coleambally, NSW",
        preferred_window: "Early October",
        price_aud: 420,
        details: "Bulk bags or sacks. 5-ton truck + tipper preferred."
      },
      {
        id: "HT-009",
        title: "Citrus Orchard - On-Farm Cart Transport",
        sub_category: "transport_local",
        crop: "Citrus",
        field_type: "Orchard",
        area_ha: 0.6,
        area_acres: 1.5,
        location_example: "Mildura, VIC",
        preferred_window: "December",
        price_aud: 280,
        details: "Cart boxes from sloped terrain to packing area."
      },
      {
        id: "HT-010",
        title: "Garlic Harvest & Curing Rack Loading",
        sub_category: "manual_harvest",
        crop: "Garlic",
        field_type: "Cropland",
        area_ha: 0.4,
        area_acres: 1.0,
        location_example: "Swan Hill, VIC",
        preferred_window: "3 days in early June",
        price_aud: 420,
        details: "Pull, shake soil, load drying racks."
      }
    ]
  },
  {
    category_key: "support_misc",
    category_label: "Support Services",
    sub_categories: [
      { code: "machine_check", label: "Equipment Maintenance" },
      { code: "transport_support", label: "Transport Support" },
      { code: "labor_short_term", label: "Short-term Labor" },
      { code: "consulting", label: "Agricultural Consulting" }
    ],
    jobs: [
      {
        id: "SP-001",
        title: "Tractor Service - Oil Change (2 units)",
        sub_category: "machine_check",
        crop: null,
        field_type: "Equipment Shed",
        area_ha: null,
        area_acres: null,
        location_example: "Horsham, VIC",
        preferred_window: "March",
        price_aud: 320,
        details: "70HP & 90HP tractors. Oil and filters supplied by owner."
      },
      {
        id: "SP-002",
        title: "Drone Sprayer - Service & Test Flight",
        sub_category: "machine_check",
        crop: null,
        field_type: "Open field/test site",
        area_ha: null,
        area_acres: null,
        location_example: "Bendigo, VIC",
        preferred_window: "April - May",
        price_aud: 280,
        details: "2 aircraft. Pump, nozzle, battery inspection."
      },
      {
        id: "SP-003",
        title: "Harvest Season - 2-Day Labor Support",
        sub_category: "labor_short_term",
        crop: "Mixed (Cabbage/Daikon)",
        field_type: "Cropland",
        area_ha: 0.9,
        area_acres: 2.2,
        location_example: "Bacchus Marsh, VIC",
        preferred_window: "2 days in early November",
        price_aud: 520,
        details: "3+ person crew. Accommodation provided."
      },
      {
        id: "SP-004",
        title: "Distribution Center - Warehouse Organization",
        sub_category: "labor_short_term",
        crop: null,
        field_type: "Logistics Warehouse",
        area_ha: null,
        area_acres: null,
        location_example: "Melbourne, VIC",
        preferred_window: "1 week pre-holidays",
        price_aud: 680,
        details: "Unloading, pallet sorting. Forklift license preferred."
      },
      {
        id: "SP-005",
        title: "Grading Machine Installation Support",
        sub_category: "transport_support",
        crop: null,
        field_type: "Packing Shed",
        area_ha: null,
        area_acres: null,
        location_example: "Shepparton, VIC",
        preferred_window: "1 day late May",
        price_aud: 380,
        details: "1-ton truck and 2-person crew required."
      },
      {
        id: "SP-006",
        title: "Crop Conversion Consulting (Rice→Orchard)",
        sub_category: "consulting",
        crop: "Persimmons",
        field_type: "Paddy/planned orchard",
        area_ha: 1.2,
        area_acres: 3.0,
        location_example: "Shepparton, VIC",
        preferred_window: "First half year, 1-2 visits",
        price_aud: 520,
        details: "Variety selection, planting spacing, drainage/irrigation design advice."
      },
      {
        id: "SP-007",
        title: "Smart Irrigation System - Pre-Installation Review",
        sub_category: "consulting",
        crop: "Vegetables",
        field_type: "Greenhouse Complex",
        area_ha: 0.5,
        area_acres: 1.2,
        location_example: "Cranbourne, VIC",
        preferred_window: "Anytime",
        price_aud: 420,
        details: "Pipe layout, valve positions, sensor placement review."
      },
      {
        id: "SP-008",
        title: "Combine Winter Storage - Clean & Lubricate",
        sub_category: "machine_check",
        crop: null,
        field_type: "Equipment Shed",
        area_ha: null,
        area_acres: null,
        location_example: "Coleambally, NSW",
        preferred_window: "Late November",
        price_aud: 380,
        details: "2 combines. Pressure wash, chain lubrication."
      },
      {
        id: "SP-009",
        title: "Farm Machinery Transport (40km)",
        sub_category: "transport_support",
        crop: null,
        field_type: "Road transport",
        area_ha: null,
        area_acres: null,
        location_example: "Horsham to Swan Hill",
        preferred_window: "Weekend",
        price_aud: 520,
        details: "Tractor - 1 unit. Car carrier or cargo truck. Load/unload support."
      },
      {
        id: "SP-010",
        title: "Smart Farm Data Management - Basic Training",
        sub_category: "consulting",
        crop: "Leafy Greens",
        field_type: "Smart Greenhouse",
        area_ha: 0.2,
        area_acres: 0.5,
        location_example: "Werribee, VIC",
        preferred_window: "Off-season (Jan-Feb)",
        price_aud: 420,
        details: "How to read environmental/growth data, basic analysis methods."
      }
    ]
  },
  {
    category_key: "drying",
    category_label: "Drying Services",
    sub_categories: [
      { code: "small_batch", label: "Small Batch (<100kg)" },
      { code: "medium_batch", label: "Medium Batch (100-500kg)" },
      { code: "container_batch", label: "Container Unit (500kg-2t)" },
      { code: "bulk_industrial", label: "Industrial Bulk (2t+)" }
    ],
    jobs: [
      {
        id: "DR-001",
        title: "Dried Chili - Small Batch 80kg",
        sub_category: "small_batch",
        crop: "Chili",
        field_type: "Drying Facility",
        area_ha: null,
        area_acres: null,
        location_example: "Mildura, VIC",
        preferred_window: "Mid-September",
        capacity_type: "≤100kg",
        estimated_weight_kg: 80,
        price_aud: 180,
        details: "Washed and stringed. Low-temperature air drying preferred."
      },
      {
        id: "DR-002",
        title: "Rice Drying - 400kg (2 bulk bags)",
        sub_category: "medium_batch",
        crop: "Rice",
        field_type: "Grain Dryer",
        area_ha: null,
        area_acres: null,
        location_example: "Coleambally, NSW",
        preferred_window: "Early October",
        capacity_type: "100-500kg",
        estimated_weight_kg: 400,
        price_aud: 220,
        details: "Moisture 24% → 15%. Grain dryer required."
      },
      {
        id: "DR-003",
        title: "Semi-Dried Persimmons - 300kg",
        sub_category: "medium_batch",
        crop: "Persimmons",
        field_type: "Drying Room",
        area_ha: null,
        area_acres: null,
        location_example: "Shepparton, VIC",
        preferred_window: "Mid-November",
        capacity_type: "100-500kg",
        estimated_weight_kg: 300,
        price_aud: 280,
        details: "Pre-peeled on delivery. Temperature/time control capable facility preferred."
      },
      {
        id: "DR-004",
        title: "Frozen Chili Container - Thaw & Dry (1t)",
        sub_category: "container_batch",
        crop: "Chili (frozen)",
        field_type: "Large Drying Facility",
        area_ha: null,
        area_acres: null,
        location_example: "Horsham, VIC",
        preferred_window: "Anytime (this round: October)",
        capacity_type: "500kg-2t",
        estimated_weight_kg: 1000,
        price_aud: 680,
        details: "Frozen delivery → thaw then low-temp dry. Food-safe certified facility preferred."
      },
      {
        id: "DR-005",
        title: "Rice Industrial Drying - 3 Tons",
        sub_category: "bulk_industrial",
        crop: "Rice",
        field_type: "Grain Storage Facility",
        area_ha: null,
        area_acres: null,
        location_example: "Deniliquin, NSW",
        preferred_window: "Immediate post-harvest October",
        capacity_type: "≥2t",
        estimated_weight_kg: 3000,
        price_aud: 1350,
        details: "Truck delivery. Partial milling available if negotiable."
      },
      {
        id: "DR-006",
        title: "Sweet Potato Slices - 50kg Small Batch",
        sub_category: "small_batch",
        crop: "Sweet Potatoes",
        field_type: "Tray Dryer",
        area_ha: null,
        area_acres: null,
        location_example: "Bacchus Marsh, VIC",
        preferred_window: "Mid-November",
        capacity_type: "≤100kg",
        estimated_weight_kg: 50,
        price_aud: 140,
        details: "Pre-cut and blanched. Food-safe drying focus."
      },
      {
        id: "DR-007",
        title: "Apple Chips - Fresh Fruit 150kg",
        sub_category: "medium_batch",
        crop: "Apples",
        field_type: "Air Dryer",
        area_ha: null,
        area_acres: null,
        location_example: "Harcourt, VIC",
        preferred_window: "October - November",
        capacity_type: "100-500kg",
        estimated_weight_kg: 150,
        price_aud: 260,
        details: "Sliced and anti-browning treated on delivery."
      },
      {
        id: "DR-008",
        title: "Straw Silage - Low Moisture 1.5t",
        sub_category: "container_batch",
        crop: "Straw",
        field_type: "Large Air Dryer",
        area_ha: null,
        area_acres: null,
        location_example: "Bendigo, VIC",
        preferred_window: "Mid-October",
        capacity_type: "500kg-2t",
        estimated_weight_kg: 1500,
        price_aud: 520,
        details: "Moisture 30% → 15%. Bag unit in/out."
      },
      {
        id: "DR-009",
        title: "Mixed Grains - 200kg (Sorghum/Millet/Proso)",
        sub_category: "medium_batch",
        crop: "Mixed Grains",
        field_type: "Grain Dryer",
        area_ha: null,
        area_acres: null,
        location_example: "Werribee, VIC",
        preferred_window: "November",
        capacity_type: "100-500kg",
        estimated_weight_kg: 200,
        price_aud: 220,
        details: "Moisture measurement per crop type preferred."
      },
      {
        id: "DR-010",
        title: "Export Dried Chili - 5 Tons Industrial",
        sub_category: "bulk_industrial",
        crop: "Chili",
        field_type: "Industrial Drying Line",
        area_ha: null,
        area_acres: null,
        location_example: "Horsham Agricultural Park",
        preferred_window: "September-October staged delivery",
        capacity_type: "≥2t",
        estimated_weight_kg: 5000,
        price_aud: 2800,
        details: "HACCP-level facility required. Quality standards (moisture, color) to specification."
      }
    ]
  }
];
