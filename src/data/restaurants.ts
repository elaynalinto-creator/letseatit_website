import heroFeastSpread from '../assets/images/hero_feast_spread_1798704827471.jpg';
import restCedarSumac from '../assets/images/rest_cedar_sumac_1798704829479.jpg';
import restMalabarTide from '../assets/images/rest_malabar_tide_1798704829388.jpg';
import restNoriCoal from '../assets/images/rest_nori_coal_1798704828381.jpg';
import restSaffronHearth from '../assets/images/rest_saffron_hearth_1798704828631.jpg';
import restViaNapoli from '../assets/images/rest_via_napoli_1798704829415.jpg';
import type { Coupon, CuisineCategory, Restaurant } from '../types';

export const HERO_IMAGE = heroFeastSpread;

export const CUISINE_CATEGORIES: CuisineCategory[] = [
  'All',
  'North Indian',
  'South Indian',
  'Japanese',
  'Italian',
  'Pan-Asian',
  'Mediterranean',
  'Bakery',
  'Healthy Bowls',
];

export const COUPONS: Coupon[] = [
  {
    code: 'WELCOME15',
    label: '15% off up to ₹150',
    description: 'Valid on orders of ₹249 or more.',
    minSubtotal: 249,
    type: 'percent',
    value: 15,
    maxDiscount: 150,
  },
  {
    code: 'FEAST100',
    label: 'Flat ₹100 off',
    description: 'Valid on orders of ₹499 or more.',
    minSubtotal: 499,
    type: 'flat',
    value: 100,
  },
  {
    code: 'FREEDEL',
    label: 'Free delivery',
    description: 'Removes the ₹39 delivery fee on orders above ₹199.',
    minSubtotal: 199,
    type: 'free_delivery',
    value: 39,
  },
];

/**
 * Single source of truth for all 8 fictional restaurants and 64 dishes.
 * Edit prices, descriptions, or availability directly in this file.
 */
export const RESTAURANTS: Restaurant[] = [
  {
    id: 'rest-saffron-hearth',
    slug: 'saffron-hearth',
    name: 'Saffron Hearth',
    tagline: 'Slow-simmered gravies & clay-oven breads',
    description:
      'A neighbourhood North Indian kitchen built around a brick tandoor, hand-pounded whole spices, and slow-cooked copper-pot curries finished with Kashmiri saffron.',
    cuisine: 'North Indian',
    tags: ['Tandoor', 'Mughlai', 'Biryani'],
    rating: 4.8,
    reviewCount: 412,
    deliveryTimeMin: 25,
    deliveryTimeMax: 35,
    costForTwo: 750,
    distanceKm: 2.1,
    isPureVeg: false,
    isFeatured: true,
    neighborhood: 'Indiranagar',
    hours: '11:30 AM – 11:00 PM',
    image: restSaffronHearth,
    dishes: [
      {
        id: 'sh-1',
        name: 'Smoked Butter Chicken',
        description:
          'Char-grilled chicken thighs folded into a velvety tomato-cashew gravy finished with kasuri methi and cultured butter.',
        price: 385,
        category: 'Mains',
        isVeg: false,
        isBestseller: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'sh-2',
        name: 'Dal Saffron Makhani',
        description:
          'Whole black urad lentils simmered overnight over dying embers with plum tomatoes, ginger, and white butter.',
        price: 295,
        category: 'Mains',
        isVeg: true,
        isBestseller: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'sh-3',
        name: 'Tandoori Paneer Lababdar',
        description:
          'House-churned cottage cheese charred with bell peppers in a spiced onion-tomato reduction.',
        price: 315,
        category: 'Mains',
        isVeg: true,
        spiceLevel: 'Medium',
      },
      {
        id: 'sh-4',
        name: 'Awadhi Mutton Dum Biryani',
        description:
          'Aged basmati layered with braised goat, caramelised onions, mint, and saffron milk; served with burhani raita.',
        price: 465,
        category: 'Rice & Biryani',
        isVeg: false,
        isBestseller: true,
        spiceLevel: 'Medium',
      },
      {
        id: 'sh-5',
        name: 'Subz Zafrani Pulao',
        description:
          'Long-grain basmati steamed with seasonal vegetables, toasted almonds, whole cardamom, and rose water.',
        price: 265,
        category: 'Rice & Biryani',
        isVeg: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'sh-6',
        name: 'Blistered Garlic Naan',
        description:
          'Hand-stretched leavened flatbread baked in the clay oven and brushed with roasted garlic ghee and coriander.',
        price: 85,
        category: 'Breads',
        isVeg: true,
      },
      {
        id: 'sh-7',
        name: 'Charcoal Malai Broccoli',
        description:
          'Tender florets marinated in hung curd, green cardamom, and aged cheddar, roasted until smoky.',
        price: 275,
        category: 'Starters',
        isVeg: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'sh-8',
        name: 'Cardamom Rose Phirni',
        description:
          'Chilled ground rice pudding set in earthen cups with crushed pistachios and dried rose petals.',
        price: 165,
        category: 'Desserts',
        isVeg: true,
      },
    ],
  },
  {
    id: 'rest-malabar-tide',
    slug: 'malabar-tide',
    name: 'Malabar Tide',
    tagline: 'Heirloom coastal curries & lacy appams',
    description:
      'Inspired by the spice ports of Kerala and Mangalore, cooking with freshly pressed coconut milk, kokum, roasted shallots, and Tellicherry pepper.',
    cuisine: 'South Indian',
    tags: ['Coastal', 'Kerala', 'Appam'],
    rating: 4.7,
    reviewCount: 289,
    deliveryTimeMin: 22,
    deliveryTimeMax: 32,
    costForTwo: 680,
    distanceKm: 1.8,
    isPureVeg: false,
    isFeatured: true,
    neighborhood: 'Koramangala',
    hours: '12:00 PM – 10:30 PM',
    image: restMalabarTide,
    dishes: [
      {
        id: 'mt-1',
        name: 'Alleppey Fish Curry',
        description:
          'Kingfish steaks gently poached in raw mango, green chilli, and thick coconut milk tempered with curry leaves.',
        price: 420,
        category: 'Curries',
        isVeg: false,
        isBestseller: true,
        spiceLevel: 'Medium',
      },
      {
        id: 'mt-2',
        name: 'Vegetable Ishtu',
        description:
          'Heirloom potatoes, beans, and carrots simmered in fragrant first-press coconut milk with crushed pepper and cinnamon.',
        price: 270,
        category: 'Curries',
        isVeg: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'mt-3',
        name: 'Nadan Chicken Roast',
        description:
          'Pan-roasted free-range chicken tossed with golden shallots, cracked black pepper, and crispy curry leaves.',
        price: 360,
        category: 'Starters',
        isVeg: false,
        isBestseller: true,
        spiceLevel: 'Hot',
      },
      {
        id: 'mt-4',
        name: 'Lacy Palappam (Set of 2)',
        description:
          'Fermented rice-and-coconut pancakes with soft pillows in the centre and crisp caramelised rims.',
        price: 110,
        category: 'Breads',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'mt-5',
        name: 'Flaky Malabar Parotta (Set of 2)',
        description:
          'Multi-layered hand-tossed flatbread griddled golden until light, crisp, and tender.',
        price: 120,
        category: 'Breads',
        isVeg: true,
      },
      {
        id: 'mt-6',
        name: 'Kundapur Ghee Roast Mushroom',
        description:
          'Button mushrooms seared in Byadgi red chilli paste, tamarind, fenugreek, and clarified butter.',
        price: 295,
        category: 'Starters',
        isVeg: true,
        spiceLevel: 'Hot',
      },
      {
        id: 'mt-7',
        name: 'Thalassery Prawn Biryani',
        description:
          'Short-grain jeerakasala rice cooked with tiger prawns, fried raisins, cashews, and fennel.',
        price: 445,
        category: 'Rice & Biryani',
        isVeg: false,
        spiceLevel: 'Medium',
      },
      {
        id: 'mt-8',
        name: 'Warm Jaggery Ada Pradhaman',
        description:
          'Traditional Kerala dessert of rice flakes simmered with dark palm jaggery, coconut milk, and dry ginger.',
        price: 175,
        category: 'Desserts',
        isVeg: true,
      },
    ],
  },
  {
    id: 'rest-nori-coal',
    slug: 'nori-coal',
    name: 'Nori & Coal',
    tagline: 'Precision sushi rolls & binchotan skewers',
    description:
      'Clean seasonal Japanese fare balancing seasoned short-grain sushi rice, house-fermented tare glazes, and charcoal-kissed robatayaki plates.',
    cuisine: 'Japanese',
    tags: ['Sushi', 'Ramen', 'Robata'],
    rating: 4.9,
    reviewCount: 348,
    deliveryTimeMin: 30,
    deliveryTimeMax: 40,
    costForTwo: 1100,
    distanceKm: 3.4,
    isPureVeg: false,
    isFeatured: true,
    neighborhood: 'Lavelle Road',
    hours: '12:30 PM – 11:00 PM',
    image: restNoriCoal,
    dishes: [
      {
        id: 'nc-1',
        name: 'Torched Salmon Aburi Nigiri (6 pcs)',
        description:
          'Fresh Atlantic salmon lightly flame-seared with yuzu kosho, tare glaze, and spring onion.',
        price: 540,
        category: 'Sushi',
        isVeg: false,
        isBestseller: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'nc-2',
        name: 'Crispy Avocado & Cucumber Uramaki (8 pcs)',
        description:
          'Toasted sesame reverse roll layered with ripe avocado, crisp cucumber, tanuki crunch, and wasabi mayo.',
        price: 390,
        category: 'Sushi',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'nc-3',
        name: 'Ebi Tempura Dragon Roll (8 pcs)',
        description:
          'Lightly battered prawn wrapped with avocado ribbons, sweet eel-style glaze, and spicy togarashi.',
        price: 495,
        category: 'Sushi',
        isVeg: false,
        spiceLevel: 'Medium',
      },
      {
        id: 'nc-4',
        name: 'Charred Chicken Negima Skewers',
        description:
          'Two skewers of juicy chicken thigh and leek grilled over white charcoal with mirin-soy tare.',
        price: 310,
        category: 'Robata',
        isVeg: false,
      },
      {
        id: 'nc-5',
        name: 'Shiitake & Asparagus Robata',
        description:
          'Smoky forest mushrooms and young asparagus spears brushed with miso butter and toasted sesame.',
        price: 275,
        category: 'Robata',
        isVeg: true,
      },
      {
        id: 'nc-6',
        name: 'Roasted Garlic Shoyu Ramen',
        description:
          'Rich aromatic broth with springy wheat noodles, soy-cured egg, bamboo shoots, nori, and bok choy.',
        price: 430,
        category: 'Ramen',
        isVeg: false,
        isBestseller: true,
      },
      {
        id: 'nc-7',
        name: 'Creamy Sesame Tantanmen (Veg)',
        description:
          'Nutty white-sesame chilli broth poured over ramen noodles, seared tofu crumble, and charred corn.',
        price: 395,
        category: 'Ramen',
        isVeg: true,
        spiceLevel: 'Medium',
      },
      {
        id: 'nc-8',
        name: 'Yuzu Matcha Cheesecake',
        description:
          'Silky baked cheesecake layered with ceremonial Uji matcha and a bright candied yuzu curd.',
        price: 245,
        category: 'Desserts',
        isVeg: true,
      },
    ],
  },
  {
    id: 'rest-via-napoli',
    slug: 'via-napoli-oven',
    name: 'Via Napoli Oven',
    tagline: '72-hour fermented sourdough & wood-fired pies',
    description:
      'Hand-pulled mozzarella, crushed San Marzano tomatoes, and naturally leavened dough blistered at 450°C in a brick dome oven.',
    cuisine: 'Italian',
    tags: ['Pizza', 'Pasta', 'Sourdough'],
    rating: 4.6,
    reviewCount: 520,
    deliveryTimeMin: 24,
    deliveryTimeMax: 34,
    costForTwo: 850,
    distanceKm: 2.6,
    isPureVeg: false,
    isFeatured: true,
    neighborhood: 'Church Street',
    hours: '11:30 AM – 11:30 PM',
    image: restViaNapoli,
    dishes: [
      {
        id: 'vn-1',
        name: 'Margherita Classica',
        description:
          'San Marzano tomato base, fresh fior di latte mozzarella, sweet basil leaves, and cold-pressed olive oil.',
        price: 365,
        category: 'Wood-Fired Pizza',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'vn-2',
        name: 'Diavola & Wildflower Honey',
        description:
          'Crispy smoked pepperoni cups, pickled Calabrian chillies, fior di latte, and a drizzle of warm chilli honey.',
        price: 465,
        category: 'Wood-Fired Pizza',
        isVeg: false,
        isBestseller: true,
        spiceLevel: 'Medium',
      },
      {
        id: 'vn-3',
        name: 'Truffle Mushroom Bianco',
        description:
          'Roasted cremini and oyster mushrooms, caramelised onion, thyme, aged parmesan, and white truffle oil.',
        price: 440,
        category: 'Wood-Fired Pizza',
        isVeg: true,
      },
      {
        id: 'vn-4',
        name: 'Burrata & Heirloom Pesto',
        description:
          'Whole creamy burrata set over toasted pine-nut basil pesto, confit cherry tomatoes, and sea salt.',
        price: 485,
        category: 'Wood-Fired Pizza',
        isVeg: true,
      },
      {
        id: 'vn-5',
        name: 'Rigatoni Alla Vodka',
        description:
          'Bronze-die rigatoni tossed in a silky tomato-cream emulsion with roasted garlic, basil, and chilli flakes.',
        price: 380,
        category: 'Pasta',
        isVeg: true,
        isBestseller: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'vn-6',
        name: 'Slow-Braised Chicken Ragu Pappardelle',
        description:
          'Wide egg ribbons folded into a six-hour rosemary tomato ragu finished with shaved pecorino.',
        price: 435,
        category: 'Pasta',
        isVeg: false,
      },
      {
        id: 'vn-7',
        name: 'Rosemary Focaccia & Whipped Ricotta',
        description:
          'Airy olive-oil flatbread baked golden alongside lemon-zest whipped ricotta and cracked black pepper.',
        price: 225,
        category: 'Starters',
        isVeg: true,
      },
      {
        id: 'vn-8',
        name: 'Classic Espresso Tiramisu',
        description:
          'Savoiardi biscuits soaked in single-origin espresso layered with whipped mascarpone and dark cocoa.',
        price: 255,
        category: 'Desserts',
        isVeg: true,
      },
    ],
  },
  {
    id: 'rest-cedar-sumac',
    slug: 'cedar-and-sumac',
    name: 'Cedar & Sumac',
    tagline: 'Bright Levantine mezze & wood-grilled platters',
    description:
      'Sun-warmed Mediterranean cooking celebrating tahini, pomegranate molasses, charred vegetables, crispy halloumi, and freshly baked pita.',
    cuisine: 'Mediterranean',
    tags: ['Mezze', 'Grill', 'Healthy'],
    rating: 4.8,
    reviewCount: 241,
    deliveryTimeMin: 20,
    deliveryTimeMax: 30,
    costForTwo: 720,
    distanceKm: 1.5,
    isPureVeg: false,
    isFeatured: true,
    neighborhood: 'Sadashivanagar',
    hours: '11:00 AM – 10:30 PM',
    image: restCedarSumac,
    dishes: [
      {
        id: 'cs-1',
        name: 'Velvety Sumac Hummus & Warm Pita',
        description:
          'Whipped chickpea and roasted sesame puree topped with olive oil, whole chickpeas, crimson sumac, and two pitas.',
        price: 265,
        category: 'Mezze',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'cs-2',
        name: 'Seared Halloumi & Fig Glaze',
        description:
          'Golden griddled Cypriot cheese finished with pomegranate molasses, fresh mint, and toasted pistachios.',
        price: 345,
        category: 'Mezze',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'cs-3',
        name: 'Charred Chicken Shawarma Plate',
        description:
          'Warm-spiced roasted chicken served over saffron rice with toum garlic sauce, pickled turnips, and flatbread.',
        price: 395,
        category: 'Platters',
        isVeg: false,
        isBestseller: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'cs-4',
        name: 'Crispy Herb Falafel Wrap',
        description:
          'Freshly fried fava-and-chickpea patties rolled with crunchy slaw, pickled cucumber, and lemon tahini.',
        price: 255,
        category: 'Wraps',
        isVeg: true,
      },
      {
        id: 'cs-5',
        name: 'Smoky Baba Ghanoush',
        description:
          'Open-flame roasted eggplant mashed with lemon, garlic, pomegranate arils, and extra virgin olive oil.',
        price: 245,
        category: 'Mezze',
        isVeg: true,
      },
      {
        id: 'cs-6',
        name: 'Honey-Roasted Carrots & Labneh',
        description:
          'Caramelised heirloom carrots resting on cool strained yogurt with dukkah crunch and green herb oil.',
        price: 285,
        category: 'Small Plates',
        isVeg: true,
      },
      {
        id: 'cs-7',
        name: 'Pomegranate & Herbed Couscous Salad',
        description:
          'Pearl couscous tossed with parsley, mint, cucumber, feta crumbles, toasted almonds, and citrus dressing.',
        price: 270,
        category: 'Small Plates',
        isVeg: true,
      },
      {
        id: 'cs-8',
        name: 'Pistachio Orange Blossom Baklava',
        description:
          'Crisp hand-layered filo pastry soaked in delicate orange blossom syrup and packed with green pistachios.',
        price: 215,
        category: 'Desserts',
        isVeg: true,
      },
    ],
  },
  {
    id: 'rest-spice-guild',
    slug: 'the-spice-guild',
    name: 'The Spice Guild',
    tagline: 'High-flame wok noodles & fragrant broths',
    description:
      'A brisk, aroma-driven Pan-Asian kitchen uniting Sichuan peppercorns, Thai holy basil, hand-folded dumplings, and smoky wok hei noodles.',
    cuisine: 'Pan-Asian',
    tags: ['Dim Sum', 'Thai', 'Wok'],
    rating: 4.6,
    reviewCount: 374,
    deliveryTimeMin: 26,
    deliveryTimeMax: 36,
    costForTwo: 690,
    distanceKm: 2.9,
    isPureVeg: false,
    isFeatured: true,
    neighborhood: 'HSR Layout',
    hours: '12:00 PM – 11:15 PM',
    posterMotif: 'wok',
    dishes: [
      {
        id: 'sg-1',
        name: 'Chilli Oil Crystal Dumplings (6 pcs)',
        description:
          'Translucent steamed dumplings filled with water chestnut and shiitake in aromatic black-vinegar chilli oil.',
        price: 285,
        category: 'Dim Sum',
        isVeg: true,
        isBestseller: true,
        spiceLevel: 'Medium',
      },
      {
        id: 'sg-2',
        name: 'Thai Basil Chicken Bowl',
        description:
          'Minced chicken stir-fried with garlic, bird-eye chilli, and holy basil; topped with a crisp fried egg and jasmine rice.',
        price: 345,
        category: 'Rice & Bowls',
        isVeg: false,
        isBestseller: true,
        spiceLevel: 'Hot',
      },
      {
        id: 'sg-3',
        name: 'Burnt Garlic Hakka Noodles',
        description:
          'Wok-tossed eggless noodles with charred cabbage, spring onions, golden garlic chips, and dark soy.',
        price: 255,
        category: 'Noodles',
        isVeg: true,
      },
      {
        id: 'sg-4',
        name: 'Malaysian Coconut Laksa',
        description:
          'Velvety spiced coconut noodle soup garnished with crispy tofu puffs, bean sprouts, lime, and coriander.',
        price: 365,
        category: 'Soups',
        isVeg: true,
        isBestseller: true,
        spiceLevel: 'Medium',
      },
      {
        id: 'sg-5',
        name: 'Crispy Lotus Stem in Honey Chilli',
        description:
          'Paper-thin lotus roots tossed in a glossy ginger, toasted sesame, and sweet chilli lacquer.',
        price: 295,
        category: 'Starters',
        isVeg: true,
        spiceLevel: 'Medium',
      },
      {
        id: 'sg-6',
        name: 'Sichuan Peppercorn Prawns',
        description:
          'Flash-fried tiger prawns tumbled with dried red chillies, cashews, and tingling Sichuan peppercorns.',
        price: 435,
        category: 'Mains',
        isVeg: false,
        spiceLevel: 'Hot',
      },
      {
        id: 'sg-7',
        name: 'Green Curry & Jasmine Rice',
        description:
          'Fragrant Thai green curry simmered with bamboo shoots, Thai eggplant, kaffir lime leaves, and sweet basil.',
        price: 340,
        category: 'Mains',
        isVeg: true,
        spiceLevel: 'Medium',
      },
      {
        id: 'sg-8',
        name: 'Mango Sticky Rice Cup',
        description:
          'Sweet warm coconut-glazed glutinous rice paired with ripe Alphonso mango slices and sesame crunch.',
        price: 210,
        category: 'Desserts',
        isVeg: true,
      },
    ],
  },
  {
    id: 'rest-bakers-verbena',
    slug: 'bakers-of-verbena',
    name: 'Bakers of Verbena',
    tagline: 'Laminated pastries, sourdough & small-batch tarts',
    description:
      'An early-morning bakehouse churning out French-butter viennoiserie, country loaves, savoury tartines, and single-estate chocolate desserts.',
    cuisine: 'Bakery',
    tags: ['Desserts', 'Sourdough', 'Coffee'],
    rating: 4.9,
    reviewCount: 468,
    deliveryTimeMin: 18,
    deliveryTimeMax: 28,
    costForTwo: 540,
    distanceKm: 1.2,
    isPureVeg: true,
    isFeatured: false,
    neighborhood: 'Ulsoor',
    hours: '8:00 AM – 9:30 PM',
    posterMotif: 'bakery',
    dishes: [
      {
        id: 'bv-1',
        name: 'Pain au Chocolat (Box of 2)',
        description:
          'Shatteringly crisp laminated butter pastry wrapped around dual batons of 70% dark couverture chocolate.',
        price: 240,
        category: 'Viennoiserie',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'bv-2',
        name: 'Toasted Almond Bostock',
        description:
          'Thick brioche slice soaked in orange-flower syrup, baked with nutty frangipane and flaked almonds.',
        price: 195,
        category: 'Viennoiserie',
        isVeg: true,
      },
      {
        id: 'bv-3',
        name: 'Burnt Basque Cheesecake Slice',
        description:
          'Deeply caramelised exterior hiding a custard-soft vanilla bean centre.',
        price: 275,
        category: 'Cakes & Tarts',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'bv-4',
        name: 'Salted Dark Chocolate Tart',
        description:
          'Crisp cocoa sablé shell filled with bittersweet ganache and dusted with flaky sea salt.',
        price: 245,
        category: 'Cakes & Tarts',
        isVeg: true,
      },
      {
        id: 'bv-5',
        name: 'Country Seeded Sourdough Loaf',
        description:
          'Whole-wheat and stoneground boule naturally fermented for 36 hours and coated in toasted flax and sesame.',
        price: 220,
        category: 'Loaves',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'bv-6',
        name: 'Caramelised Onion & Gruyère Galette',
        description:
          'Rustic flaky butter pastry folded around jammy balsamic onions, fresh thyme, and nutty melted cheese.',
        price: 260,
        category: 'Savoury',
        isVeg: true,
      },
      {
        id: 'bv-7',
        name: 'Brown Butter Cardamom Cookies (4 pcs)',
        description:
          'Chewy golden-edged cookies perfumed with nutty browned butter, jaggery sugar, and green cardamom.',
        price: 180,
        category: 'Cookies',
        isVeg: true,
      },
      {
        id: 'bv-8',
        name: 'Cold-Brew Vanilla Oat Latte',
        description:
          'Slow-steeped Chikmagalur cold brew shaken over velvety oat milk and real Madagascar vanilla.',
        price: 185,
        category: 'Beverages',
        isVeg: true,
      },
    ],
  },
  {
    id: 'rest-greenhouse-bowl',
    slug: 'greenhouse-bowl-co',
    name: 'Greenhouse Bowl Co.',
    tagline: 'Harvest grain bowls & vibrant seasonal salads',
    description:
      'Pure vegetarian kitchen crafting hearty, texture-rich salads, warm roasted vegetable grain bowls, and cold-pressed botanical tonics.',
    cuisine: 'Healthy Bowls',
    tags: ['Pure Veg', 'Salads', 'Grain Bowls'],
    rating: 4.7,
    reviewCount: 196,
    deliveryTimeMin: 18,
    deliveryTimeMax: 26,
    costForTwo: 580,
    distanceKm: 1.4,
    isPureVeg: true,
    isFeatured: false,
    neighborhood: 'JP Nagar',
    hours: '9:00 AM – 10:00 PM',
    posterMotif: 'bowl',
    dishes: [
      {
        id: 'gb-1',
        name: 'Roasted Sweet Potato & Quinoa Bowl',
        description:
          'Tri-colour quinoa, harissa sweet potatoes, crispy chickpeas, baby kale, avocado, and lime-tahini dressing.',
        price: 295,
        category: 'Warm Bowls',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'gb-2',
        name: 'Charred Broccoli & Peanut Sobas',
        description:
          'Chilled buckwheat noodles with roasted broccoli, edamame, shredded carrot, mint, and sesame-peanut glaze.',
        price: 315,
        category: 'Warm Bowls',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'gb-3',
        name: 'Heirloom Tomato & Burrata Salad',
        description:
          'Sweet vine tomatoes, creamy burrata, basil oil, toasted sourdough croutons, and aged balsamic.',
        price: 345,
        category: 'Salads',
        isVeg: true,
      },
      {
        id: 'gb-4',
        name: 'Tandoori Cauliflower Millet Bowl',
        description:
          'Foxtail millet tossed with roasted spiced cauliflower, cucumber kachumber, pomegranate, and mint yogurt.',
        price: 275,
        category: 'Warm Bowls',
        isVeg: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'gb-5',
        name: 'Crisp Orchard Apple & Walnut Salad',
        description:
          'Shaved green apple, crisp romaine, candied walnuts, crumbled feta, and honey-mustard vinaigrette.',
        price: 285,
        category: 'Salads',
        isVeg: true,
        isBestseller: true,
      },
      {
        id: 'gb-6',
        name: 'Smoky Black Bean Harvest Burrito',
        description:
          'Whole-wheat wrap packed with seasoned black beans, lime brown rice, charred corn salsa, and guacamole.',
        price: 265,
        category: 'Wraps',
        isVeg: true,
        spiceLevel: 'Mild',
      },
      {
        id: 'gb-7',
        name: 'Golden Turmeric & Carrot Soup',
        description:
          'Silky roasted carrot soup blended with fresh ginger, coconut cream, and toasted pumpkin seeds.',
        price: 195,
        category: 'Soups',
        isVeg: true,
      },
      {
        id: 'gb-8',
        name: 'Citrus Ginger Pressed Tonic',
        description:
          'Cold-pressed Nagpur orange, fresh turmeric root, lemon, and crushed mint with zero refined sugar.',
        price: 155,
        category: 'Beverages',
        isVeg: true,
      },
    ],
  },
];

export function getRestaurantBySlug(slug: string): Restaurant | undefined {
  return RESTAURANTS.find((restaurant) => restaurant.slug === slug);
}

export function getCouponByCode(code: string): Coupon | undefined {
  const normalized = code.trim().toUpperCase();
  return COUPONS.find((coupon) => coupon.code === normalized);
}
