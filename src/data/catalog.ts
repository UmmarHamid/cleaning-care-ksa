/**
 * Product Catalog Schema & Master Data for Cleaning Care Trading Co. (Riyadh, KSA)
 * Reference: Official Client Product Range Audit & docs/tech-spec.md
 */

export type CategoryId =
  | 'cleaning-materials'
  | 'hygiene-disposables'
  | 'cleaning-equipment-tools'
  | 'safety-products'
  | 'furniture';

export interface CategoryInfo {
  id: CategoryId;
  title: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  itemCountLabel?: string;
}

export interface SubCategoryItem {
  id: string;
  name: string;
  category: CategoryId;
  image: string;
  imageAlt: string;
  description: string;
  specifications: string[];
  packagingNote?: string;
  popular?: boolean;
}

export interface DivisionCategory {
  id: CategoryId;
  title: string;
  subtitle: string;
  shortDescription: string;
  itemCountLabel?: string;
  wholesaleHighlights: string[];
  subCategories: SubCategoryItem[];
}

export interface ProductItem {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  specifications: string[];
  packagingNote?: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
}

/**
 * Official Client Product Range — 5 website categories with expanded product families.
 * Source of Truth: Client-Approved Official Product Families
 */
export const DIVISIONS: DivisionCategory[] = [
  {
    id: 'cleaning-materials',
    title: 'Cleaning Materials',
    subtitle: 'Industrial & Commercial Chemical Formulations',
    shortDescription:
      'Multi-purpose cleaners, disinfectants, degreasers, floor care, washroom solutions, and commercial detergents.',
    wholesaleHighlights: [
      'High-concentration commercial blending',
      'Available for commercial and facility maintenance',
      'Direct warehouse dispatch in Riyadh',
    ],
    subCategories: [
      {
        id: 'multi-purpose-cleaners',
        name: 'Multi-Purpose Cleaners',
        category: 'cleaning-materials',
        image: '/assets/images/products/multi-purpose-cleaners.webp',
        imageAlt:
          'Commercial multi-purpose surface cleaner bottle for institutional facility maintenance',
        description:
          'Cleaning formulations designed for daily washing and routine surface care in residential, office, and commercial environments. Developed for maintenance of washable floors, counters, tiles, and standard work surfaces.',
        specifications: [],
        popular: true,
      },
      {
        id: 'disinfectants-sanitizers',
        name: 'Disinfectants & Sanitizers',
        category: 'cleaning-materials',
        image: '/assets/images/products/hand-sanitizer.webp',
        imageAlt:
          'Commercial disinfectant and sanitizing solutions for workplace hygiene',
        description:
          'Sanitizing and disinfection solutions formulated for surface hygiene and routine cleanliness in commercial premises. Intended for regular surface wiping and sanitation protocols across workplaces, schools, and business facilities.',
        specifications: [],
        popular: true,
      },
      {
        id: 'glass-cleaners',
        name: 'Glass Cleaners',
        category: 'cleaning-materials',
        image: '/assets/images/products/glass-cleaners.webp',
        imageAlt:
          'Commercial glass cleaner spray bottles for streak-free surface cleaning',
        description:
          'Liquid cleaning formulations developed for streak-free wiping of commercial glass, storefront display cases, architectural partitions, and mirrors. Leaves surfaces clear of fingerprints and routine dust marks.',
        specifications: [],
      },
      {
        id: 'floor-cleaners',
        name: 'Floor Cleaners',
        category: 'cleaning-materials',
        image: '/assets/images/products/floor-cleaner.webp',
        imageAlt:
          'Commercial floor cleaner liquid containers for facility maintenance',
        description:
          'Concentrated liquid floor cleaners suitable for manual mopping and standard floor scrubber machines. Formulated for daily cleaning of tiled, polished concrete, and commercial floor surfaces across facilities.',
        specifications: [],
      },
      {
        id: 'degreasers',
        name: 'Degreasers',
        category: 'cleaning-materials',
        image: '/assets/images/products/degreasers.webp',
        imageAlt:
          'Heavy-duty industrial degreaser chemical containers for commercial facilities',
        description:
          'Heavy-duty cleaning formulations intended to assist with breaking down and lifting grease, grime, and oil deposits. Suitable for commercial kitchens, workshop floors, industrial equipment, and maintenance environments.',
        specifications: [],
      },
      {
        id: 'washroom-cleaners',
        name: 'Washroom Cleaners',
        category: 'cleaning-materials',
        image: '/assets/images/products/washroom-cleaners.webp',
        imageAlt:
          'Commercial washroom and restroom cleaner bottles for sanitary fixtures',
        description:
          'Targeted hygiene cleaners formulated for everyday washing of sanitary basins, ceramic wall and floor tiles, urinals, and restroom surfaces in public and corporate facilities.',
        specifications: [],
      },
      {
        id: 'carpet-shampoos',
        name: 'Carpet Shampoos',
        category: 'cleaning-materials',
        image: '/assets/images/products/carpet-cleaning.webp',
        imageAlt:
          'Commercial carpet shampoo and upholstery cleaning solution containers',
        description:
          'Carpet cleaning solutions designed for use in extraction cleaning machines and manual spot cleaning. Lifts embedded dirt and refreshes high-traffic carpets and textile floor coverings in commercial buildings.',
        specifications: [],
      },
      {
        id: 'detergents',
        name: 'Detergents',
        category: 'cleaning-materials',
        image: '/assets/images/products/detergents.webp',
        imageAlt:
          'Commercial laundry detergent and washing solution packaging for institutional facilities',
        description:
          'Washing detergent formulations engineered for routine linen care, workwear laundering, and commercial washing operations across hospitality, healthcare, and industrial laundry setups.',
        specifications: [],
      },
      {
        id: 'detergent-powder',
        name: 'Detergent Powder',
        category: 'cleaning-materials',
        image: '/assets/images/products/detergent-powder.webp',
        imageAlt:
          'Commercial laundry detergent powder bags for institutional and industrial washing',
        description:
          'Concentrated commercial detergent powder formulated for heavy-duty laundry, stain removal, and bulk institutional washing in hotels, hospitals, and labor camps.',
        specifications: [],
      },
      {
        id: 'room-fresheners',
        name: 'Room Fresheners',
        category: 'cleaning-materials',
        image: '/assets/images/products/fragrance.webp',
        imageAlt:
          'Commercial room freshener and air deodorizing spray containers',
        description:
          'Air deodorizers and fragrance solutions formulated to neutralize ambient odors and maintain pleasant indoor air quality in corporate offices, hotel corridors, restrooms, and reception lounges.',
        specifications: [],
      },
    ],
  },
  {
    id: 'hygiene-disposables',
    title: 'Hygiene, Disposables & Packaging',
    subtitle: 'Commercial Paper, Packaging, PPE Disposables & Containment',
    shortDescription:
      'Paper towels, garbage bags, packaging rolls, bubble wrap, disposable tableware, PPE disposables, hand soaps, plastic drums, and barrels.',
    wholesaleHighlights: [
      'High-volume institutional packaging',
      'Hygienic disposables for commercial dining and facility restrooms',
      'Direct warehouse dispatch in Riyadh',
    ],
    subCategories: [
      {
        id: 'paper-towels-tissue-rolls',
        name: 'Paper Towels & Tissue Rolls',
        category: 'hygiene-disposables',
        image: '/assets/images/products/toilet-tissue-rolls.webp',
        imageAlt:
          'Commercial paper towel rolls and institutional toilet tissue supplies',
        description:
          'Absorbent paper rolls and commercial restroom tissues designed for routine hand drying and washroom hygiene. Engineered for standard dispensers in corporate restrooms, medical clinics, and public facilities.',
        specifications: [],
        popular: true,
      },
      {
        id: 'garbage-bags',
        name: 'Garbage Bags',
        category: 'hygiene-disposables',
        image: '/assets/images/products/heavy-duty-garbage-bags.webp',
        imageAlt:
          'Heavy-duty commercial garbage bags in rolls ranging from 10G to 100G',
        description:
          'Heavy-duty refuse liners engineered for reliable waste containment in commercial waste receptacles. Supplied in bulk rolls for facility maintenance, hospitality, and warehouse disposal requirements.',
        specifications: [
          '10G',
          '20G',
          '30G',
          '50G',
          '55G',
          '70G',
          '90G',
          '100G',
        ],
        popular: true,
      },
      {
        id: 'shopping-bags',
        name: 'Shopping Bags',
        category: 'hygiene-disposables',
        image: '/assets/images/products/plastic-carry-bags.webp',
        imageAlt:
          'Commercial plastic shopping and carry bags for retail distribution',
        description:
          'Durable plastic carry bags designed for retail merchandise packaging, takeaway packaging, and general commercial transport of goods.',
        specifications: ['All Sizes'],
      },
      {
        id: 'disposable-gloves-tableware',
        name: 'Disposable Plates, Bowls, Cups, Spoons & Forks',
        category: 'hygiene-disposables',
        image: '/assets/images/products/disposable-plates.webp',
        imageAlt:
          'Disposable dining tableware including plates, bowls, cups, and cutlery',
        description:
          'Single-use dining supplies suited for event catering, corporate cafeterias, and institutional meal services. Includes plates, bowls, drinking cups, and disposable utensils.',
        specifications: [],
      },
      {
        id: 'vinyl-gloves',
        name: 'Vinyl Gloves',
        category: 'hygiene-disposables',
        image: '/assets/images/products/vinyl-gloves.webp',
        imageAlt:
          'Powder-free disposable vinyl gloves for food handling and hygiene maintenance',
        description:
          'Disposable powder-free vinyl gloves engineered for food service, catering, cleaning, and general-purpose hygienic handling.',
        specifications: [],
      },
      {
        id: 'hair-net',
        name: 'Hair Net',
        category: 'hygiene-disposables',
        image: '/assets/images/products/hair-net.webp',
        imageAlt:
          'Disposable non-woven bouffant hair nets for kitchens and cleanrooms',
        description:
          'Breathable disposable bouffant hair nets designed for food processing units, commercial kitchens, healthcare, and hygiene-controlled environments.',
        specifications: [],
      },
      {
        id: 'shoe-cover',
        name: 'Shoe Cover',
        category: 'hygiene-disposables',
        image: '/assets/images/products/shoe-covers.webp',
        imageAlt:
          'Disposable non-slip protective shoe covers for clean facility access',
        description:
          'Disposable protective shoe covers designed to maintain floor cleanliness and prevent cross-contamination in clinics, labs, kitchens, and cleanrooms.',
        specifications: [],
      },
      {
        id: 'hand-soaps-sanitizers',
        name: 'Hand Soaps & Sanitizers',
        category: 'hygiene-disposables',
        image: '/assets/images/products/hand-soap.webp',
        imageAlt:
          'Commercial liquid hand soap and hand sanitizer dispensers for workplace washrooms',
        description:
          'Liquid hand wash soaps and rinse-free hand sanitizers formulated for daily employee and visitor hygiene. Suitable for refillable dispensers across commercial restrooms, kitchens, and entrance foyers.',
        specifications: [],
      },
      {
        id: 'plastic-drums',
        name: 'Plastic Drums',
        category: 'hygiene-disposables',
        image: '/assets/images/products/hdpe-plastic-drums.webp',
        imageAlt:
          'Industrial HDPE plastic drums available from 10G to 1100G capacity',
        description:
          'Industrial-grade molded plastic drums and bulk containers designed for secure storage and liquid containment across commercial facilities, processing units, and logistics yards.',
        specifications: [
          '10G',
          '20G',
          '30G',
          '50G',
          '55G',
          '70G',
          '90G',
          '100G',
          '120G',
          '240G',
          '660G',
          '1100G',
        ],
        popular: true,
      },
      {
        id: 'aluminium-cling-foils',
        name: 'Aluminium & Cling Foils',
        category: 'hygiene-disposables',
        image: '/assets/images/products/aluminium-foil.webp',
        imageAlt:
          'Commercial grade aluminium foil and food wrap packaging rolls',
        description:
          'Commercial aluminium foil rolls and stretch cling film wraps for preserving, wrapping, and covering food items in commercial kitchens, bakeries, and catering operations.',
        specifications: [],
      },
      {
        id: 'bubble-wrap',
        name: 'Bubble Wrap',
        category: 'hygiene-disposables',
        image: '/assets/images/products/bubble-wrap-roll.webp',
        imageAlt:
          'Protective cushioning bubble wrap rolls for commercial packaging and shipping',
        description:
          'Air-cushioned protective bubble wrap rolls engineered for safeguarding fragile goods, equipment, and commercial inventory during transit and warehousing.',
        specifications: [],
      },
      {
        id: 'packing-roll',
        name: 'Packing Roll',
        category: 'hygiene-disposables',
        image: '/assets/images/products/packing-roll.webp',
        imageAlt:
          'Industrial stretch film and commercial packing rolls for pallet wrapping',
        description:
          'Heavy-duty stretch film and commercial packing rolls designed for securing palletized loads, bundling cartons, and protecting warehouse stock.',
        specifications: [],
      },
      {
        id: 'barrel',
        name: 'Barrel',
        category: 'hygiene-disposables',
        image: '/assets/images/products/barrel.webp',
        imageAlt:
          'Heavy-duty industrial plastic barrels for bulk liquid and material containment',
        description:
          'Durable molded industrial barrels designed for bulk storage, chemical handling, and secure liquid or dry-material containment across commercial facilities.',
        specifications: [],
      },
    ],
  },
  {
    id: 'cleaning-equipment-tools',
    title: 'Cleaning Equipment & Tools',
    subtitle: 'Commercial Janitorial Tools & Facility Maintenance Systems',
    shortDescription:
      'Janitorial carts, microfiber mops, scrubbing pads, manual brooms, and routine maintenance tools.',
    wholesaleHighlights: [
      'Commercial-grade maintenance equipment',
      'Janitorial trolleys and specialized tool accessories',
      'Direct warehouse dispatch in Riyadh',
    ],
    subCategories: [
      {
        id: 'mops-buckets',
        name: 'Mops & Buckets',
        category: 'cleaning-equipment-tools',
        image: '/assets/images/products/mop-bucket.webp',
        imageAlt:
          'Commercial mop and wringer bucket combination for janitorial floor maintenance',
        description:
          'Commercial wet mopping systems and wheeled bucket units equipped with downpress wringers. Designed for efficient floor washing and maintenance across large commercial floor areas.',
        specifications: [],
        popular: true,
      },
      {
        id: 'microfiber-cloths',
        name: 'Microfiber Cloths',
        category: 'cleaning-equipment-tools',
        image: '/assets/images/products/fibre-cloths.webp',
        imageAlt:
          'Commercial microfiber cleaning cloths for surface wiping and polishing',
        description:
          'Lint-free microfiber cloths suitable for dry dusting, wet wiping, and surface polishing on desks, glass partitions, electronics, and delicate finishes without scratching.',
        specifications: [],
      },
      {
        id: 'brooms-brushes-wipers',
        name: 'Brooms, Brushes & Wipers',
        category: 'cleaning-equipment-tools',
        image: '/assets/images/products/cleaning-broom.webp',
        imageAlt:
          'Commercial sweeping brooms, scrub brushes and rubber floor squeegees',
        description:
          'Manual floor maintenance tools designed for routine sweeping, floor scrubbing, and surface water removal in walkways, warehouse floors, and facility corridors.',
        specifications: [],
      },
      {
        id: 'cleaning-carts',
        name: 'Cleaning Carts',
        category: 'cleaning-equipment-tools',
        image: '/assets/images/products/cleaning-cart.webp',
        imageAlt:
          'Janitorial service cart trolley with shelves and waste collection bag',
        description:
          'Mobile housekeeping service trolleys designed for carrying cleaning supplies, replacement consumables, and waste bags during routine janitorial operations in commercial buildings.',
        specifications: [],
      },
      {
        id: 'floor-pads-accessories',
        name: 'Floor Pads & Accessories',
        category: 'cleaning-equipment-tools',
        image: '/assets/images/products/cleaning-pads-and-accessories.webp',
        imageAlt:
          'Commercial floor scrubber machine pads and polishing accessories',
        description:
          'Circular floor machine pads designed for scrubbing, stripping, and buffing operations on commercial floor surfaces with rotary floor machines.',
        specifications: [],
      },
      {
        id: 'washing-tub',
        name: 'Washing Tub',
        category: 'cleaning-equipment-tools',
        image: '/assets/images/products/washing-tub.webp',
        imageAlt:
          'Heavy-duty plastic washing tubs for commercial cleaning and utility tasks',
        description:
          'Heavy-duty molded plastic washing tubs built for soaking, manual washing, janitorial utility, and commercial facility maintenance.',
        specifications: [],
      },
      {
        id: 'door-mat',
        name: 'Door Mat',
        category: 'cleaning-equipment-tools',
        image: '/assets/images/products/rubber-doormat.webp',
        imageAlt:
          'Commercial entrance door mats for dirt trapping and floor protection',
        description:
          'Durable commercial entrance and utility door mats designed to trap dust, sand, and moisture at building entryways and high-traffic corridors.',
        specifications: [],
      },
    ],
  },
  {
    id: 'safety-products',
    title: 'Safety Products',
    subtitle: 'Road Safety, Traffic Guidance & Waste Management Solutions',
    shortDescription:
      'Plastic safety barricades, reflective traffic cones, flexible delineator posts, waste containers, and pallets.',
    wholesaleHighlights: [
      'High-visibility reflective safety materials',
      'Roadway and facility traffic safety products',
      'Direct warehouse dispatch in Riyadh',
    ],
    subCategories: [
      {
        id: 'plastic-safety-barricades',
        name: 'Plastic Safety Barricades',
        category: 'safety-products',
        image: '/assets/images/products/plastic-safety-barricades.webp',
        imageAlt:
          'Modular interlocking plastic safety barricades for perimeter control',
        description:
          'Interlocking plastic barricades engineered for crowd guidance, temporary maintenance perimeters, pedestrian channelization, and safety zoning across commercial facilities.',
        specifications: [],
        popular: true,
      },
      {
        id: 'safety-cones',
        name: 'Safety Cones',
        category: 'safety-products',
        image: '/assets/images/products/safety-cone.webp',
        imageAlt:
          'High-visibility traffic safety cones for work zone and hazard demarcation',
        description:
          'Cone markers designed for delineating temporary work zones, wet floor areas, parking bays, and maintenance points in commercial and outdoor premises.',
        specifications: [],
      },
      {
        id: 'flexible-cylinders-cones',
        name: 'Flexible Cylinders & Cones',
        category: 'safety-products',
        image: '/assets/images/products/safety-cylinder.webp',
        imageAlt:
          'Flexible delineator posts and rebound safety cylinders for traffic guidance',
        description:
          'Flexible delineators and safety guide posts designed for vehicle route channelization, lane separation, and boundary marking in parking garages and commercial premises.',
        specifications: [],
      },
      {
        id: 'waste-containers',
        name: 'Waste Containers',
        category: 'safety-products',
        image: '/assets/images/products/waste-bins.webp',
        imageAlt:
          'Heavy-duty wheeled commercial mobile waste containers and refuse bins',
        description:
          'Mobile refuse containers and wheeled bins designed for central waste collection and disposal in commercial properties, residential compounds, and business facilities.',
        specifications: [],
      },
      {
        id: 'plastic-palettes',
        name: 'Plastic Palettes',
        category: 'safety-products',
        image: '/assets/images/products/plastic-pallets.webp',
        imageAlt:
          'Heavy-duty industrial molded plastic pallets for warehouse material handling',
        description:
          'Molded plastic pallets designed for storing, stacking, and transporting packaged inventory with forklifts and pallet jacks in warehouse and logistics environments.',
        specifications: [],
      },
      {
        id: 'dustbins',
        name: 'Dustbins',
        category: 'safety-products',
        image: '/assets/images/products/dustbin.webp',
        imageAlt:
          'Commercial indoor and outdoor plastic dustbins for facility waste disposal',
        description:
          'Durable plastic dustbins with swing, pedal, or open-top lids designed for offices, washrooms, corridors, and commercial premises.',
        specifications: [],
      },
      {
        id: 'gloves',
        name: 'Gloves',
        category: 'safety-products',
        image: '/assets/images/products/protective-gloves.webp',
        imageAlt:
          'Protective work and safety gloves for industrial and facility handling',
        description:
          'General-purpose protective work gloves engineered for warehouse handling, maintenance tasks, and workplace hand safety.',
        specifications: [],
      },
      {
        id: 'rubber-gloves',
        name: 'Rubber Gloves',
        category: 'safety-products',
        image: '/assets/images/products/cleaning-gloves.webp',
        imageAlt:
          'Heavy-duty chemical-resistant rubber gloves for janitorial and industrial cleaning',
        description:
          'Heavy-duty waterproof rubber gloves providing grip and hand protection when handling commercial cleaning chemicals, detergents, and wet surfaces.',
        specifications: [],
      },
    ],
  },
  {
    id: 'furniture',
    title: 'Furniture & Plastic Utility',
    subtitle: 'Molded Plastic Chairs, Tables, Storage & Utility Containers',
    shortDescription:
      'Durable plastic chairs, tables, stools, storage boxes, insulated coolers, water containers, and utility mugs for commercial and everyday use.',
    wholesaleHighlights: [
      'Assorted indoor and outdoor seating and table options',
      'Chairs, compact stools, and dining or utility tables',
      'Direct warehouse dispatch in Riyadh',
    ],
    subCategories: [
      {
        id: 'starr-chair-without-arm',
        name: 'Star Chair Without Arm',
        category: 'furniture',
        image: '/assets/images/furniture-images/star-chair-without-arm.webp',
        imageAlt:
          'Star Chair Without Arm — Cleaning Care Trading Co. Wholesale KSA',
        description:
          'A plastic chair with a simple backrest and an armless design, suitable for everyday seating.',
        specifications: [],
      },
      {
        id: 'star-bead-chair',
        name: 'Star Bead Chair',
        category: 'furniture',
        image: '/assets/images/furniture-images/star-bead-chair.webp',
        imageAlt: 'Star Bead Chair — Cleaning Care Trading Co. Wholesale KSA',
        description:
          'A plastic chair featuring a decorative slatted backrest and integrated armrests.',
        specifications: [],
      },
      {
        id: 'small-puffed-square-chair',
        name: 'Small Puffed Square Chair',
        category: 'furniture',
        image: '/assets/images/furniture-images/small-puffed-square-chair.webp',
        imageAlt:
          'Small Puffed Square Chair — Cleaning Care Trading Co. Wholesale KSA',
        description:
          'A compact square plastic stool-style seating option designed for everyday use.',
        specifications: [],
      },
      {
        id: 'square-central-chair',
        name: 'Square Central Chair',
        category: 'furniture',
        image: '/assets/images/furniture-images/square-central-chair.webp',
        imageAlt:
          'Square Central Chair — Cleaning Care Trading Co. Wholesale KSA',
        description:
          'A square-profile plastic seating stool designed for practical everyday use.',
        specifications: [],
      },
      {
        id: 'round-table',
        name: 'Round Table',
        category: 'furniture',
        image: '/assets/images/furniture-images/round-table.webp',
        imageAlt: 'Round Table — Cleaning Care Trading Co. Wholesale KSA',
        description:
          'A round table suitable for everyday indoor or outdoor use.',
        specifications: [],
      },
      {
        id: 'square-table',
        name: 'Square Table',
        category: 'furniture',
        image: '/assets/images/furniture-images/square-table.webp',
        imageAlt: 'Square Table — Cleaning Care Trading Co. Wholesale KSA',
        description: 'A practical square table for general-purpose use.',
        specifications: [],
      },
      {
        id: 'storage-box',
        name: 'Storage Box',
        category: 'furniture',
        image: '/assets/images/products/storage-box.webp',
        imageAlt: 'Stackable heavy-duty plastic storage boxes with secure lids',
        description:
          'Stackable molded plastic storage boxes with secure lids for organizing supplies, tools, and inventory across offices, warehouses, and homes.',
        specifications: [],
      },
      {
        id: 'cooler',
        name: 'Cooler',
        category: 'furniture',
        image: '/assets/images/products/water-cooler.webp',
        imageAlt:
          'Insulated heavy-duty plastic coolers for outdoor, site, and catering use',
        description:
          'Insulated plastic coolers built to keep water and beverages cold for outdoor work sites, catering events, and facility break areas.',
        specifications: [],
      },
      {
        id: 'water-container',
        name: 'Water Container',
        category: 'furniture',
        image: '/assets/images/products/water-container.webp',
        imageAlt:
          'Food-grade plastic water containers and jerrycans for facility supply',
        description:
          'Food-grade molded plastic water containers and dispensers designed for safe drinking water storage and transport in camps, offices, and sites.',
        specifications: [],
      },
      {
        id: 'mugs',
        name: 'Mugs',
        category: 'furniture',
        image: '/assets/images/products/mugs.webp',
        imageAlt:
          'Durable molded plastic utility mugs for washrooms and everyday use',
        description:
          'Lightweight, unbreakable molded plastic utility mugs suited for washrooms, hospitality facilities, and everyday commercial use.',
        specifications: [],
      },
    ],
  },
];

/**
 * Official division showcase hero images for homepage cards.
 */
const DIVISION_HERO_IMAGES: Record<
  CategoryId,
  { image: string; imageAlt: string }
> = {
  'cleaning-materials': {
    image: '/assets/images/product-section-product-1.webp',
    imageAlt:
      'Commercial cleaning chemical containers and industrial solutions',
  },
  'hygiene-disposables': {
    image: '/assets/images/product-section-product-2.webp',
    imageAlt:
      'Paper tissue rolls, commercial trash liners, plastic drums and hygiene supplies',
  },
  'cleaning-equipment-tools': {
    image: '/assets/images/product-section-product-4.webp',
    imageAlt:
      'Janitorial cleaning equipment, microfiber cloths and commercial tools',
  },
  'safety-products': {
    image: '/assets/images/product-section-product-3.webp',
    imageAlt:
      'Roadway safety barricades, traffic cones and commercial waste containers',
  },
  furniture: {
    image: '/assets/images/product-section-product-5.webp',
    imageAlt: 'Plastic chairs, stools and tables for indoor and outdoor use',
  },
};

/**
 * Flat CATEGORIES list with dynamically computed product counts.
 * Used for Header, Footer, Inquiry dropdown, and Homepage showcase.
 */
export const CATEGORIES: CategoryInfo[] = DIVISIONS.map((div) => {
  const count = div.subCategories.length;
  const countLabel = count === 1 ? '1 Product Family' : `${count} Products`;
  return {
    id: div.id,
    title: div.title,
    shortDescription: div.shortDescription,
    image: DIVISION_HERO_IMAGES[div.id].image,
    imageAlt: DIVISION_HERO_IMAGES[div.id].imageAlt,
    itemCountLabel: countLabel,
  };
});

/**
 * Official client-approved displayed products list across all 5 categories.
 */
export const PRODUCTS: ProductItem[] = DIVISIONS.flatMap((div) =>
  div.subCategories.map((sub) => ({
    id: sub.id,
    name: sub.name,
    category: sub.category,
    description: sub.description,
    specifications: sub.specifications,
    packagingNote: sub.packagingNote,
    image: sub.image,
    imageAlt: sub.imageAlt,
    featured: sub.popular,
  })),
);

/**
 * Archived / historical records preserved for data safety per Section 9.
 * Kept recoverable; not rendered in active catalogue display.
 */
export const ARCHIVED_PRODUCTS: readonly ProductItem[] = [
  {
    id: 'chemical-open-top-barrels',
    name: 'Chemical Storage Barrels with Galvanized Clamp Rings',
    category: 'hygiene-disposables',
    description:
      'Wide-mouth open-top HDPE barrels with heavy-duty locking rings for solids, powders, and liquids.',
    specifications: [
      '30L Open-Top',
      '60L Clamp-Ring',
      '120L Barrel',
      '220L Full-Open',
    ],
    packagingNote: 'Airtight EPDM gasket with galvanized steel locking ring',
    image: '/assets/images/products/hdpe-plastic-drums.webp',
    imageAlt: 'Chemical storage barrels with galvanized clamp rings',
  },
  {
    id: 'indoor-recycling-bins',
    name: 'Commercial Indoor Recycling & Waste Separation Stations',
    category: 'safety-products',
    description:
      'Color-coded multi-stream sorting bins for corporate office lobbies, schools, and hospitals.',
    specifications: [
      '3-Compartment Station',
      '4-Stream Center',
      '60L Slim Bin',
    ],
    packagingNote: 'Supplied with Arabic/English categorization labels',
    image: '/assets/images/products/waste-bins.webp',
    imageAlt: 'Colour-coded indoor waste and recycling stations',
  },
] as const;
