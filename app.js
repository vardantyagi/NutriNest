/* NutriNest — Interactive Menu, Healthy Habits, Mobility, Order Bag & WhatsApp Integration */
(() => {
  'use strict';

  const STORE = {
    name: 'NutriNest',
    phoneDisplay: '08810234235',
    whatsappNumber: '918810234235',
    address: 'Kiosk 8, near Club 2, Uninav Heights, Raj Nagar Extension, Ghaziabad',
    storageKey: 'nutrinest_bag_v1'
  };

  const CATEGORY_META = {
    'fruit-bowls': {
      label: 'Fruit Bowls',
      image: 'assets/fruit-bowls.jpg'
    },
    'fruit-juices': {
      label: 'Fruit Juices',
      image: 'assets/fruit-juices.jpg'
    },
    'vegetable-juices': {
      label: 'Vegetable Juices',
      image: 'assets/vegetable-juices.jpg'
    },
    'healthy-snacks': {
      label: 'Healthy Snacks',
      image: 'assets/healthy-snacks.jpg'
    },
    'tea-coffee': {
      label: 'Tea & Coffee',
      image: 'assets/tea-coffee.jpg'
    },
    pantry: {
      label: 'Flour, Rice, Pulses & Daal',
      image: 'assets/pantry-staples.jpg'
    }
  };

  const MENU_ITEMS = [
    // Fruit Bowls
    {
      id: 'fb-berry-kiwi',
      category: 'fruit-bowls',
      name: 'Berry & Kiwi Garden Bowl',
      portion: '320 g bowl',
      price: 160,
      desc: 'Ripe strawberries, blueberries, kiwi slices, banana rounds, and fresh mint leaves tossed lightly with lime.',
      nutrition: '165 kcal · Vitamin C rich',
      tags: ['No Added Sugar', 'High Fiber'],
      featured: true
    },
    {
      id: 'fb-seasonal-classic',
      category: 'fruit-bowls',
      name: 'Classic Seasonal Fruit Bowl',
      portion: '350 g bowl',
      price: 110,
      desc: 'Chilled daily mix of papaya, apple, banana, pomegranate, and seasonal melon finished with mild chaat masala.',
      nutrition: '140 kcal · Hydrating mix',
      tags: ['No Added Sugar', 'High Fiber'],
      featured: true
    },
    {
      id: 'fb-protein-chia',
      category: 'fruit-bowls',
      name: 'Protein Yogurt & Fruit Bowl',
      portion: '360 g bowl',
      price: 185,
      desc: 'Thick curd topped with berries, apple, soaked chia seeds, toasted almonds, and roasted pumpkin seeds.',
      nutrition: '290 kcal · 12 g protein',
      tags: ['High Protein', 'High Fiber'],
      featured: true
    },
    {
      id: 'fb-papaya-anaar',
      category: 'fruit-bowls',
      name: 'Papaya & Pomegranate Bowl',
      portion: '300 g bowl',
      price: 120,
      desc: 'Gut-friendly ripe papaya cubes crowned with ruby pomegranate arils and a squeeze of fresh lemon.',
      nutrition: '125 kcal · Light & easy digest',
      tags: ['No Added Sugar', 'High Fiber'],
      featured: false
    },

    // Fruit Juices
    {
      id: 'fj-orange-fresh',
      category: 'fruit-juices',
      name: 'Fresh Valencia Orange Juice',
      portion: '300 ml glass',
      price: 90,
      desc: 'Squeezed fresh to order with bright sweet-tangy citrus notes and zero water dilution or sugar.',
      nutrition: '115 kcal · 100% pure fruit',
      tags: ['Freshly Pressed', 'No Added Sugar'],
      featured: true
    },
    {
      id: 'fj-mosambi',
      category: 'fruit-juices',
      name: 'Sweet Lime (Mosambi) Juice',
      portion: '300 ml glass',
      price: 80,
      desc: 'Refreshing cooling mosambi pressed gently for smooth natural sweetness and instant hydration.',
      nutrition: '105 kcal · Electrolyte rich',
      tags: ['Freshly Pressed', 'No Added Sugar'],
      featured: true
    },
    {
      id: 'fj-pomegranate',
      category: 'fruit-juices',
      name: 'Pure Pomegranate (Anaar) Juice',
      portion: '300 ml glass',
      price: 130,
      desc: 'Rich ruby pomegranate juice rich in antioxidants, lightly strained and served chilled.',
      nutrition: '145 kcal · Iron & folate',
      tags: ['Freshly Pressed', 'No Added Sugar'],
      featured: false
    },
    {
      id: 'fj-pineapple-mint',
      category: 'fruit-juices',
      name: 'Pineapple Mint Cooler',
      portion: '300 ml glass',
      price: 95,
      desc: 'Golden pineapple pressed with crushed garden mint leaves for a crisp afternoon pick-me-up.',
      nutrition: '120 kcal · Natural enzymes',
      tags: ['Freshly Pressed', 'No Added Sugar'],
      featured: false
    },

    // Vegetable Juices
    {
      id: 'vj-green-glow',
      category: 'vegetable-juices',
      name: 'Cucumber Spinach Green Glow',
      portion: '300 ml glass',
      price: 85,
      desc: 'Crisp cucumber, tender spinach, bottle gourd, coriander, ginger, and lemon for a clean daily reset.',
      nutrition: '58 kcal · Low calorie detox',
      tags: ['Freshly Pressed', 'No Added Sugar'],
      featured: true
    },
    {
      id: 'vj-abc-elixir',
      category: 'vegetable-juices',
      name: 'ABC Carrot Beetroot Elixir',
      portion: '300 ml glass',
      price: 95,
      desc: 'Fresh apple, beetroot, and sweet carrot pressed with a gentle zing of ginger and fresh lime.',
      nutrition: '96 kcal · Skin & stamina',
      tags: ['Freshly Pressed', 'No Added Sugar'],
      featured: true
    },
    {
      id: 'vj-lauki-amla',
      category: 'vegetable-juices',
      name: 'Lauki, Amla & Mint Tonic',
      portion: '300 ml glass',
      price: 75,
      desc: 'Traditional morning bottle gourd and Indian gooseberry blend brightened with mint and rock salt.',
      nutrition: '45 kcal · Morning wellness',
      tags: ['Freshly Pressed', 'No Added Sugar'],
      featured: false
    },
    {
      id: 'vj-carrot-ginger',
      category: 'vegetable-juices',
      name: 'Carrot Ginger Zing',
      portion: '300 ml glass',
      price: 80,
      desc: 'Vibrant sweet carrots pressed with fresh ginger root and black pepper for warm immunity support.',
      nutrition: '82 kcal · Beta-carotene rich',
      tags: ['Freshly Pressed', 'No Added Sugar'],
      featured: false
    },

    // Healthy Snacks
    {
      id: 'hs-nut-seed-mix',
      category: 'healthy-snacks',
      name: 'Dry-Roasted Almond & Cashew Mix',
      portion: '150 g pouch',
      price: 175,
      desc: 'Crunchy almonds, cashews, pistachios, and pumpkin seeds lightly roasted without palm oil.',
      nutrition: '185 kcal / 30 g · Good fats',
      tags: ['High Protein', 'No Added Sugar'],
      featured: true
    },
    {
      id: 'hs-granola-bars',
      category: 'healthy-snacks',
      name: 'Oat, Honey & Seed Energy Bars',
      portion: 'Pack of 2 (90 g)',
      price: 110,
      desc: 'Wholesome rolled oats, flaxseeds, sunflower seeds, dates, and almonds bound lightly with honey.',
      nutrition: '210 kcal / bar · Slow energy',
      tags: ['High Fiber', 'High Protein'],
      featured: true
    },
    {
      id: 'hs-roasted-makhana',
      category: 'healthy-snacks',
      name: 'Pudina Roasted Makhana',
      portion: '80 g jar',
      price: 95,
      desc: 'Crispy fox nuts slow-roasted in a light touch of ghee and dusted with mint and pink salt.',
      nutrition: '105 kcal / serving · Guilt-free',
      tags: ['High Fiber', 'No Added Sugar'],
      featured: false
    },
    {
      id: 'hs-sprouts-chaat',
      category: 'healthy-snacks',
      name: 'Moong Sprouts Chaat Cup',
      portion: '220 g cup',
      price: 60,
      desc: 'Steamed green moong sprouts tossed with diced cucumber, tomato, coriander, lemon, and roasted cumin.',
      nutrition: '150 kcal · 9 g protein',
      tags: ['High Protein', 'High Fiber'],
      featured: false
    },

    // Tea & Coffee
    {
      id: 'tc-tulsi-ginger',
      category: 'tea-coffee',
      name: 'Tulsi Ginger Herbal Tea',
      portion: '200 ml cup',
      price: 40,
      desc: 'Soothing caffeine-free brew of fresh tulsi leaves, crushed ginger, and warm cardamom.',
      nutrition: '15 kcal · Light & calming',
      tags: ['Caffeine Free', 'No Added Sugar'],
      featured: true
    },
    {
      id: 'tc-masala-chai',
      category: 'tea-coffee',
      name: 'Home-Style Masala Chai',
      portion: '180 ml cup',
      price: 35,
      desc: 'Comforting Assam tea simmered with crushed ginger, elaichi, and toned milk — sugar optional.',
      nutrition: '68 kcal · Warm classic',
      tags: [],
      featured: true
    },
    {
      id: 'tc-black-coffee',
      category: 'tea-coffee',
      name: 'Freshly Brewed Black Coffee',
      portion: '220 ml cup',
      price: 55,
      desc: 'Smooth medium-dark roasted coffee brewed clean for a crisp pre-workout or desk focus boost.',
      nutrition: '5 kcal · Zero sugar',
      tags: ['No Added Sugar'],
      featured: false
    },
    {
      id: 'tc-green-tea',
      category: 'tea-coffee',
      name: 'Lemon Honey Green Tea',
      portion: '200 ml cup',
      price: 45,
      desc: 'Delicate whole-leaf green tea steeped gently and paired with fresh lemon zest and optional honey.',
      nutrition: '25 kcal · Antioxidant rich',
      tags: ['No Added Sugar'],
      featured: false
    },
    {
      id: 'tc-cinnamon-milk',
      category: 'tea-coffee',
      name: 'Turmeric & Cinnamon Haldi Latte',
      portion: '200 ml cup',
      price: 60,
      desc: 'Golden spiced milk with turmeric, black pepper, and cinnamon — naturally soothing for evenings.',
      nutrition: '95 kcal · Evening comfort',
      tags: ['Caffeine Free'],
      featured: false
    },

    // Flour, Rice, Pulses & Daal
    {
      id: 'pt-chakki-atta',
      category: 'pantry',
      name: 'Whole Wheat Chakki Atta',
      portion: '5 kg bag',
      price: 245,
      desc: 'Stone-milled MP wheat flour retaining natural bran for soft rotis and steady daily nutrition.',
      nutrition: 'Whole grain · High dietary fiber',
      tags: ['Whole Grain', 'High Fiber'],
      featured: true
    },
    {
      id: 'pt-multigrain-atta',
      category: 'pantry',
      name: '7-Grain Multigrain Flour',
      portion: '2 kg pack',
      price: 155,
      desc: 'Balanced blend of whole wheat, oats, jowar, bajra, ragi, chana, and flaxseed for wholesome rotis.',
      nutrition: 'Low GI blend · Extra fiber',
      tags: ['Whole Grain', 'High Fiber'],
      featured: true
    },
    {
      id: 'pt-basmati-rice',
      category: 'pantry',
      name: 'Aged Long-Grain Basmati Rice',
      portion: '1 kg pack',
      price: 135,
      desc: 'Aromatic slender grains aged naturally for fluffy non-sticky pulao, jeera rice, and daily meals.',
      nutrition: 'Naturally gluten free',
      tags: ['Whole Grain'],
      featured: false
    },
    {
      id: 'pt-brown-rice',
      category: 'pantry',
      name: 'Unpolished Brown Rice',
      portion: '1 kg pack',
      price: 115,
      desc: 'Nutty whole-grain brown rice keeping its nutritious bran layer intact for lasting fullness.',
      nutrition: 'Rich in magnesium & fiber',
      tags: ['Whole Grain', 'High Fiber'],
      featured: false
    },
    {
      id: 'pt-yellow-moong',
      category: 'pantry',
      name: 'Unpolished Yellow Moong Daal',
      portion: '1 kg pack',
      price: 145,
      desc: 'Clean, light-digesting yellow split moong lentils with no artificial polish or color coating.',
      nutrition: '24 g protein / 100 g dry',
      tags: ['High Protein', 'High Fiber'],
      featured: true
    },
    {
      id: 'pt-red-masoor',
      category: 'pantry',
      name: 'Red Masoor Daal (Split)',
      portion: '1 kg pack',
      price: 115,
      desc: 'Fast-cooking orange-red lentils prized for everyday comfort soups, tadka daal, and khichdi.',
      nutrition: '25 g protein / 100 g dry',
      tags: ['High Protein', 'High Fiber'],
      featured: false
    },
    {
      id: 'pt-toor-daal',
      category: 'pantry',
      name: 'Farm-Grade Toor (Arhar) Daal',
      portion: '1 kg pack',
      price: 175,
      desc: 'Naturally sweet, unpolished split pigeon peas that cook creamy for classic homestyle daal.',
      nutrition: '22 g protein / 100 g dry',
      tags: ['High Protein', 'High Fiber'],
      featured: false
    },
    {
      id: 'pt-rajma-chana',
      category: 'pantry',
      name: 'Chitra Rajma / Desi Chana Pack',
      portion: '500 g pack',
      price: 85,
      desc: 'Hand-sorted whole pulses ideal for hearty Sunday curries, protein bowls, and boiled salads.',
      nutrition: '21 g protein / 100 g dry',
      tags: ['High Protein', 'High Fiber'],
      featured: false
    }
  ];

  const HEALTHY_HABITS = [
    {
      id: 'hh-gym',
      title: 'Gym & Strength',
      duration: '45–60 min',
      timing: 'Morning or evening',
      desc: 'Progressive strength training to build muscle, support bone density, and keep metabolism active.',
      tipLabel: 'Fuel pairing',
      tip: 'Protein Yogurt & Fruit Bowl or Moong Sprouts Chaat',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5h11"/><path d="M6.5 17.5h11"/><path d="M3 10v4"/><path d="M21 10v4"/><path d="M6.5 5v14"/><path d="M17.5 5v14"/></svg>'
    },
    {
      id: 'hh-yoga',
      title: 'Yoga',
      duration: '30–45 min',
      timing: 'Early morning',
      desc: 'Mindful postures paired with calm breathing to improve balance, posture, flexibility, and focus.',
      tipLabel: 'Fuel pairing',
      tip: 'Lauki, Amla & Mint Tonic',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2"/><path d="M12 9v5"/><path d="M5 12c2.5 0 4.5-2 7-2s4.5 2 7 2"/><path d="M8 20c0-2.5 1.8-4.5 4-4.5s4 2 4 4.5"/></svg>'
    },
    {
      id: 'hh-hot-yoga',
      title: 'Hot Yoga',
      duration: '45–60 min',
      timing: 'Heated studio flow',
      desc: 'Dynamic sequences practiced in a warm room for deeper stretching, endurance, and sweat detox.',
      tipLabel: 'Rehydrate with',
      tip: 'Sweet Lime (Mosambi) Juice — no added sugar',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>'
    },
    {
      id: 'hh-walking',
      title: 'Walking',
      duration: '30–45 min',
      timing: 'Club 2 loop · Daily',
      desc: 'Brisk low-impact steps that support heart health, smooth digestion, joint comfort, and clear mood.',
      tipLabel: 'Fuel pairing',
      tip: 'Fresh Valencia Orange Juice or Seasonal Fruit Bowl',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13" cy="4.5" r="2"/><path d="m11 9 2.5 4 3.5 1.5"/><path d="m13.5 13-2 7"/><path d="m11 9-3.5 4"/><path d="m9 15-2 5"/></svg>'
    },
    {
      id: 'hh-cardio',
      title: 'Jogging & Cycling',
      duration: '25–40 min',
      timing: 'Morning tracks',
      desc: 'Rhythmic aerobic movement that builds stamina, lung capacity, and steady all-day energy.',
      tipLabel: 'Fuel pairing',
      tip: 'ABC Carrot Beetroot Elixir',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>'
    },
    {
      id: 'hh-hydration',
      title: 'Daily Hydration',
      duration: 'All day',
      timing: 'Between meals',
      desc: 'Consistent water, herbal brews, and fresh vegetable juices to keep skin glowing and energy steady.',
      tipLabel: 'Sip on',
      tip: 'Cucumber Spinach Green Glow',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>'
    },
    {
      id: 'hh-whole-foods',
      title: 'Whole-Food Meals',
      duration: '3 balanced plates',
      timing: 'Home kitchen habit',
      desc: 'Anchoring daily meals with stone-milled flour, unpolished daal, brown rice, and seasonal fruits.',
      tipLabel: 'Pantry pick',
      tip: 'Chakki Atta & Unpolished Yellow Moong Daal',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>'
    },
    {
      id: 'hh-sleep',
      title: 'Restful Sleep',
      duration: '7–8 hrs',
      timing: 'Evening wind-down',
      desc: 'Dimming lights early and skipping late caffeine so your body recovers deeply overnight.',
      tipLabel: 'Night cup',
      tip: 'Turmeric Haldi Latte or Tulsi Ginger Tea',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
    }
  ];

  const MOBILITY_ROUTINES = [
    {
      id: 'mb-neck-shoulders',
      title: 'Neck & Shoulder Rolls',
      duration: '3–5 min',
      timing: 'Midday desk break',
      desc: 'Slow controlled circles easing upper-trap tightness and neck tension caused by laptop or phone posture.',
      tipLabel: 'Focus area',
      tip: 'Cervical spine & shoulder blades',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/></svg>'
    },
    {
      id: 'mb-hip-openers',
      title: 'Hip Openers (90/90 Flow)',
      duration: '5–8 min',
      timing: 'Pre- or post-walk',
      desc: 'Seated internal and external hip rotation restoring smooth stride length and relieving lower-back stiffness.',
      tipLabel: 'Focus area',
      tip: 'Hip capsules & glute flexibility',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>'
    },
    {
      id: 'mb-thoracic',
      title: 'Thoracic Spine Twists',
      duration: '4–6 min',
      timing: 'Morning wakeup',
      desc: 'Gentle open-book rotations unlocking mid-back stiffness for upright posture and fuller breathing.',
      tipLabel: 'Focus area',
      tip: 'Upper/mid-back & rib cage',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>'
    },
    {
      id: 'mb-cat-cow',
      title: 'Cat-Cow Spine Flow',
      duration: '3–5 min',
      timing: 'Anytime reset',
      desc: 'Smooth arching and rounding of the back in sync with your breath to lubricate every vertebra.',
      tipLabel: 'Focus area',
      tip: 'Full spine warm-up & core control',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16c3-8 15-8 18 0"/><path d="M3 12c4 6 14 6 18 0"/></svg>'
    },
    {
      id: 'mb-ankle',
      title: 'Ankle Mobility Circles',
      duration: '3–4 min',
      timing: 'Before gym or walk',
      desc: 'Controlled ankle rolls and gentle knee-to-wall glides improving balance and comfortable squatting.',
      tipLabel: 'Focus area',
      tip: 'Ankle dorsiflexion & calf prep',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="m4.93 4.93 2.83 2.83"/><path d="m16.24 16.24 2.83 2.83"/><path d="M2 12h4"/><path d="M18 12h4"/></svg>'
    },
    {
      id: 'mb-wrist',
      title: 'Wrist & Forearm Stretch',
      duration: '2–4 min',
      timing: 'Typing & gym breaks',
      desc: 'Soft palm presses and wrist circles that release tension after working at a desk or holding weights.',
      tipLabel: 'Focus area',
      tip: 'Wrists, grip & forearm flexors',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-4 0v4"/><path d="M14 10V4a2 2 0 0 0-4 0v6"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>'
    },
    {
      id: 'mb-hamstring',
      title: 'Hamstring & Calf Lengthening',
      duration: '5–6 min',
      timing: 'Post-workout cool down',
      desc: 'Easy towel or wall stretches easing back-of-leg tightness so walking and climbing stairs feel light.',
      tipLabel: 'Focus area',
      tip: 'Hamstrings, calves & Achilles',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m7 11 5-5 5 5"/><path d="m7 17 5-5 5 5"/></svg>'
    },
    {
      id: 'mb-squat',
      title: 'Deep Squat Hold',
      duration: '3–5 min',
      timing: 'Evening unwind',
      desc: 'Holding a relaxed resting squat near support opens the hips, groin, ankles, and lower back naturally.',
      tipLabel: 'Focus area',
      tip: 'Full lower-body joint range',
      icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'
    }
  ];

  const state = {
    category: 'all',
    tag: 'all',
    search: '',
    sort: 'featured',
    mode: 'Pickup at Kiosk 8',
    bag: loadBag()
  };

  function loadBag() {
    try {
      const saved = localStorage.getItem(STORE.storageKey);
      if (!saved) return {};
      const parsed = JSON.parse(saved);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveBag() {
    try {
      localStorage.setItem(STORE.storageKey, JSON.stringify(state.bag));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }

  function getItemById(id) {
    return MENU_ITEMS.find((item) => item.id === id);
  }

  function formatINR(amount) {
    return `₹${amount.toLocaleString('en-IN')}`;
  }

  function getBagStats() {
    let count = 0;
    let total = 0;
    const lines = [];
    for (const [id, qty] of Object.entries(state.bag)) {
      if (qty <= 0) continue;
      const item = getItemById(id);
      if (!item) continue;
      count += qty;
      total += item.price * qty;
      lines.push({ item, qty, lineTotal: item.price * qty });
    }
    return { count, total, lines };
  }

  // DOM References
  const menuGrid = document.getElementById('menu-grid');
  const menuEmpty = document.getElementById('menu-empty');
  const menuCount = document.getElementById('menu-count');
  const resetFiltersBtn = document.getElementById('reset-filters-btn');
  const emptyResetBtn = document.getElementById('empty-reset-btn');
  const searchInput = document.getElementById('menu-search');
  const sortSelect = document.getElementById('menu-sort');
  const categoryTabs = document.getElementById('category-tabs');
  const categoryGrid = document.getElementById('category-grid');
  const tagFilters = document.getElementById('tag-filters');
  const habitsGrid = document.getElementById('habits-grid');
  const mobilityGrid = document.getElementById('mobility-grid');
  const habitsDropdown = document.getElementById('dropdown-healthy-habits');
  const mobilityDropdown = document.getElementById('dropdown-mobility');
  const habitsShell = document.getElementById('habits-shell');
  const mobilityShell = document.getElementById('mobility-shell');
  const habitsTrigger = document.getElementById('habits-trigger');
  const mobilityTrigger = document.getElementById('mobility-trigger');

  const headerBagCount = document.getElementById('header-bag-count');
  const floatingBagBar = document.getElementById('floating-bag-bar');
  const floatingBagCount = document.getElementById('floating-bag-count');
  const floatingBagTotal = document.getElementById('floating-bag-total');

  const bagDrawer = document.getElementById('bag-drawer');
  const bagBackdrop = document.getElementById('bag-backdrop');
  const openBagBtn = document.getElementById('open-bag-btn');
  const closeBagBtn = document.getElementById('close-bag-btn');
  const bagItemsContainer = document.getElementById('bag-items-container');
  const bagFooter = document.getElementById('bag-footer');
  const bagSubtotal = document.getElementById('bag-subtotal');
  const bagCustomerName = document.getElementById('bag-customer-name');
  const bagCustomerNote = document.getElementById('bag-customer-note');
  const bagWhatsappBtn = document.getElementById('bag-whatsapp-btn');
  const bagCopyBtn = document.getElementById('bag-copy-btn');
  const bagClearBtn = document.getElementById('bag-clear-btn');

  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#39;');
  }

  function filterAndSortItems() {
    const q = state.search.trim().toLowerCase();
    let list = MENU_ITEMS.filter((item) => {
      if (state.category !== 'all' && item.category !== state.category) return false;
      if (state.tag !== 'all' && !item.tags.includes(state.tag)) return false;
      if (q) {
        const hay = `${item.name} ${item.desc} ${CATEGORY_META[item.category].label} ${item.tags.join(' ')} ${item.nutrition}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (state.sort === 'name') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }

  function renderMenu() {
    const items = filterAndSortItems();
    const hasActiveFilter = state.category !== 'all' || state.tag !== 'all' || state.search.trim() !== '';

    resetFiltersBtn.hidden = !hasActiveFilter;

    if (items.length === 0) {
      menuGrid.innerHTML = '';
      menuEmpty.hidden = false;
      menuCount.textContent = '0 items match your filters';
      return;
    }

    menuEmpty.hidden = true;
    const catLabel = state.category === 'all' ? 'all categories' : CATEGORY_META[state.category].label;
    menuCount.textContent = `Showing ${items.length} ${items.length === 1 ? 'item' : 'items'} in ${catLabel}`;

    menuGrid.innerHTML = items.map((item) => {
      const meta = CATEGORY_META[item.category];
      const qty = state.bag[item.id] || 0;
      const tagsHtml = item.tags.map((t, i) =>
        `<span class="badge${i === 0 && t === 'High Protein' ? ' badge-highlight' : ''}">${escapeHtml(t)}</span>`
      ).join('');

      const actionHtml = qty > 0
        ? `<div class="qty-stepper" aria-label="Quantity for ${escapeHtml(item.name)}">
             <button type="button" data-action="dec" data-id="${item.id}" aria-label="Remove one ${escapeHtml(item.name)}">−</button>
             <span>${qty}</span>
             <button type="button" data-action="inc" data-id="${item.id}" aria-label="Add one more ${escapeHtml(item.name)}">+</button>
           </div>`
        : `<button type="button" class="add-btn" data-action="inc" data-id="${item.id}" aria-label="Add ${escapeHtml(item.name)} to bag">
             <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14"/><path d="M5 12h14"/></svg>
             Add
           </button>`;

      return `
        <article class="menu-card">
          <div class="menu-card-top">
            <div class="menu-thumb">
              <img src="${meta.image}" alt="" loading="lazy">
            </div>
            <div class="menu-card-titles">
              <span class="menu-cat-eyebrow">${escapeHtml(meta.label)}</span>
              <h3>${escapeHtml(item.name)}</h3>
              <span class="menu-portion">${escapeHtml(item.portion)}</span>
            </div>
          </div>

          <p class="menu-desc">${escapeHtml(item.desc)}</p>

          ${tagsHtml ? `<div class="menu-badges">${tagsHtml}</div>` : ''}

          <div class="menu-nutrition">${escapeHtml(item.nutrition)}</div>

          <div class="menu-card-footer">
            <span class="menu-price">${formatINR(item.price)}</span>
            ${actionHtml}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderWellnessCards(gridEl, dropdownEl, items, sectionId, shellEl, triggerEl) {
    if (gridEl) {
      gridEl.innerHTML = items.map((entry) => `
        <article class="wellness-card" id="card-${entry.id}">
          <div class="wellness-card-top">
            <span class="wellness-card-icon" aria-hidden="true">${entry.icon}</span>
            <span class="wellness-duration">${escapeHtml(entry.duration)}</span>
          </div>
          <h3>${escapeHtml(entry.title)}</h3>
          <span class="wellness-timing">${escapeHtml(entry.timing)}</span>
          <p>${escapeHtml(entry.desc)}</p>
          <div class="wellness-pairing-tip">
            <strong>${escapeHtml(entry.tipLabel)}:</strong> ${escapeHtml(entry.tip)}
          </div>
        </article>
      `).join('');
    }

    if (dropdownEl) {
      dropdownEl.innerHTML = items.map((entry) => `
        <button type="button" class="dropdown-item" role="menuitem" data-target-section="${sectionId}" data-target-card="card-${entry.id}">
          <strong>${escapeHtml(entry.title)}</strong>
          <span>${escapeHtml(entry.duration)} · ${escapeHtml(entry.timing)}</span>
        </button>
      `).join('');

      dropdownEl.addEventListener('click', (event) => {
        const btn = event.target.closest('.dropdown-item');
        if (!btn) return;
        const sectionEl = document.getElementById(btn.dataset.targetSection);
        const cardId = btn.dataset.targetCard;
        if (shellEl && triggerEl) {
          shellEl.classList.add('is-open');
          triggerEl.setAttribute('aria-expanded', 'true');
        }
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        setTimeout(() => {
          document.querySelectorAll('.wellness-card.is-highlighted').forEach((c) => c.classList.remove('is-highlighted'));
          const cardEl = document.getElementById(cardId);
          if (cardEl) {
            cardEl.classList.add('is-highlighted');
            setTimeout(() => cardEl.classList.remove('is-highlighted'), 2200);
          }
        }, 380);
        btn.blur();
      });
    }

    if (triggerEl && shellEl) {
      triggerEl.addEventListener('click', () => {
        const isOpen = shellEl.classList.toggle('is-open');
        triggerEl.setAttribute('aria-expanded', String(isOpen));
      });
    }
  }

  function syncCategorySelectionUI() {
    categoryTabs.querySelectorAll('.tab-pill').forEach((btn) => {
      const active = btn.dataset.category === state.category;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    categoryGrid.querySelectorAll('.category-card').forEach((card) => {
      card.classList.toggle('selected', card.dataset.selectCategory === state.category);
    });
  }

  function updateBagUI(bump = false) {
    const { count, total, lines } = getBagStats();
    headerBagCount.textContent = String(count);
    if (bump) {
      headerBagCount.classList.remove('bump');
      void headerBagCount.offsetWidth;
      headerBagCount.classList.add('bump');
    }

    floatingBagBar.hidden = count === 0;
    document.body.classList.toggle('has-bag-items', count > 0);
    floatingBagCount.textContent = `${count} ${count === 1 ? 'item' : 'items'}`;
    floatingBagTotal.textContent = formatINR(total);
    bagSubtotal.textContent = formatINR(total);

    if (lines.length === 0) {
      bagItemsContainer.innerHTML = `
        <div class="bag-empty">
          <svg viewBox="0 0 120 90" width="76" height="58" aria-hidden="true"><use href="#icon-nest"/></svg>
          <h3>Your bag is empty</h3>
          <p>Add fresh fruit bowls, juices, snacks, tea, or pantry staples from the menu to prepare your Kiosk 8 pickup list.</p>
          <button type="button" class="btn btn-outline btn-sm" id="bag-browse-btn">Browse Menu</button>
        </div>
      `;
      bagFooter.hidden = true;
      const browseBtn = document.getElementById('bag-browse-btn');
      if (browseBtn) {
        browseBtn.addEventListener('click', () => {
          closeBag();
          document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
        });
      }
      return;
    }

    bagFooter.hidden = false;
    bagItemsContainer.innerHTML = lines.map(({ item, qty, lineTotal }) => `
      <div class="bag-item">
        <div class="bag-item-info">
          <h4>${escapeHtml(item.name)}</h4>
          <span class="bag-item-meta">${escapeHtml(item.portion)} · ${formatINR(item.price)} each</span>
        </div>
        <div class="bag-item-controls">
          <div class="qty-stepper">
            <button type="button" data-bag-action="dec" data-id="${item.id}" aria-label="Decrease quantity of ${escapeHtml(item.name)}">−</button>
            <span>${qty}</span>
            <button type="button" data-bag-action="inc" data-id="${item.id}" aria-label="Increase quantity of ${escapeHtml(item.name)}">+</button>
          </div>
          <span class="bag-item-meta"><strong>${formatINR(lineTotal)}</strong> · <button type="button" class="bag-remove-btn" data-bag-action="remove" data-id="${item.id}">Remove</button></span>
        </div>
      </div>
    `).join('');
  }

  function mutateBag(id, delta) {
    const current = state.bag[id] || 0;
    const next = Math.max(0, current + delta);
    if (next === 0) {
      delete state.bag[id];
    } else {
      state.bag[id] = next;
    }
    saveBag();
    renderMenu();
    updateBagUI(delta > 0);
  }

  function buildOrderSummaryText() {
    const { total, lines } = getBagStats();
    const name = bagCustomerName.value.trim();
    const note = bagCustomerNote.value.trim();

    const rows = [
      `Hello ${STORE.name}! I'd like to place an order:`,
      '',
      ...lines.map(({ item, qty, lineTotal }) => `• ${qty} × ${item.name} (${item.portion}) — ${formatINR(lineTotal)}`),
      '',
      `Estimated Total: ${formatINR(total)}`,
      `Preference: ${state.mode}`
    ];

    if (name) rows.push(`Name: ${name}`);
    if (note) rows.push(`Note / Flat: ${note}`);
    rows.push('', `Store: ${STORE.address}`);
    return rows.join('\n');
  }

  function openBag() {
    bagBackdrop.hidden = false;
    bagDrawer.hidden = false;
    openBagBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBagBtn.focus();
  }

  function closeBag() {
    bagBackdrop.hidden = true;
    bagDrawer.hidden = true;
    openBagBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(successMsg);
    }
  }

  // Event Wiring
  categoryGrid.addEventListener('click', (event) => {
    const card = event.target.closest('.category-card');
    if (!card) return;
    state.category = card.dataset.selectCategory;
    state.tag = 'all';
    tagFilters.querySelectorAll('.chip-filter').forEach((c) => {
      c.classList.toggle('active', c.dataset.tag === 'all');
    });
    syncCategorySelectionUI();
    renderMenu();
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
  });

  categoryTabs.addEventListener('click', (event) => {
    const btn = event.target.closest('.tab-pill');
    if (!btn) return;
    state.category = btn.dataset.category;
    syncCategorySelectionUI();
    renderMenu();
  });

  tagFilters.addEventListener('click', (event) => {
    const btn = event.target.closest('.chip-filter');
    if (!btn) return;
    state.tag = btn.dataset.tag;
    tagFilters.querySelectorAll('.chip-filter').forEach((c) => {
      c.classList.toggle('active', c === btn);
    });
    renderMenu();
  });

  searchInput.addEventListener('input', () => {
    state.search = searchInput.value;
    renderMenu();
  });

  sortSelect.addEventListener('change', () => {
    state.sort = sortSelect.value;
    renderMenu();
  });

  function resetAllFilters() {
    state.category = 'all';
    state.tag = 'all';
    state.search = '';
    state.sort = 'featured';
    searchInput.value = '';
    sortSelect.value = 'featured';
    tagFilters.querySelectorAll('.chip-filter').forEach((c) => {
      c.classList.toggle('active', c.dataset.tag === 'all');
    });
    syncCategorySelectionUI();
    renderMenu();
  }

  resetFiltersBtn.addEventListener('click', resetAllFilters);
  emptyResetBtn.addEventListener('click', resetAllFilters);

  menuGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const item = getItemById(id);
    if (!item) return;
    if (action === 'inc') {
      const wasZero = (state.bag[id] || 0) === 0;
      mutateBag(id, 1);
      if (wasZero) showToast(`Added ${item.name} to bag`);
    } else if (action === 'dec') {
      mutateBag(id, -1);
    }
  });

  bagItemsContainer.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-bag-action]');
    if (!btn) return;
    const { bagAction, id } = btn.dataset;
    if (bagAction === 'inc') mutateBag(id, 1);
    if (bagAction === 'dec') mutateBag(id, -1);
    if (bagAction === 'remove') {
      delete state.bag[id];
      saveBag();
      renderMenu();
      updateBagUI(false);
    }
  });

  document.querySelectorAll('.toggle-btn[data-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.mode = btn.dataset.mode;
      document.querySelectorAll('.toggle-btn[data-mode]').forEach((b) => {
        b.classList.toggle('active', b === btn);
      });
    });
  });

  openBagBtn.addEventListener('click', openBag);
  floatingBagBar.addEventListener('click', openBag);
  closeBagBtn.addEventListener('click', closeBag);
  bagBackdrop.addEventListener('click', closeBag);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !bagDrawer.hidden) {
      closeBag();
    }
  });

  bagWhatsappBtn.addEventListener('click', () => {
    const text = buildOrderSummaryText();
    const url = `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  bagCopyBtn.addEventListener('click', () => {
    copyText(buildOrderSummaryText(), 'Order summary copied — ready to share!');
  });

  bagClearBtn.addEventListener('click', () => {
    state.bag = {};
    saveBag();
    renderMenu();
    updateBagUI(false);
    showToast('Bag cleared');
  });

  document.getElementById('copy-address-btn').addEventListener('click', () => {
    copyText(`${STORE.name} — ${STORE.address} (Ph: ${STORE.phoneDisplay})`, 'Address copied to clipboard');
  });

  // Quick Enquiry Form -> WhatsApp handoff
  const enquiryForm = document.getElementById('enquiry-form');
  const enquiryFeedback = document.getElementById('enquiry-feedback');
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('inq-name').value.trim();
    const flat = document.getElementById('inq-flat').value.trim();
    const topic = document.getElementById('inq-topic').value;
    const msg = document.getElementById('inq-message').value.trim();

    if (!name || !msg) {
      enquiryFeedback.textContent = 'Please add your name and a short note before sending.';
      enquiryFeedback.classList.add('error');
      return;
    }

    enquiryFeedback.classList.remove('error');
    const summary = [
      `Hello ${STORE.name}!`,
      `Name: ${name}`,
      flat ? `Tower / Flat: ${flat}` : null,
      `Enquiry Topic: ${topic}`,
      `Message: ${msg}`
    ].filter(Boolean).join('\n');

    const url = `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(summary)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    enquiryFeedback.textContent = 'WhatsApp message prepared! You can also call 08810234235 directly.';
    showToast('WhatsApp enquiry ready');
  });

  // Mobile nav toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  mobileMenuBtn.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    mobileMenuBtn.setAttribute('aria-expanded', String(!isOpen));
  });
  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.hidden = true;
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Header scroll shadow
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  // Scroll reveal
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }

  // Keep dropdown aria-expanded in sync on hover/focus
  document.querySelectorAll('.nav-dropdown').forEach((dd) => {
    const trig = dd.querySelector('.nav-dropdown-trigger');
    if (!trig) return;
    const setOpen = (open) => trig.setAttribute('aria-expanded', String(open));
    dd.addEventListener('mouseenter', () => setOpen(true));
    dd.addEventListener('mouseleave', () => setOpen(false));
    dd.addEventListener('focusin', () => setOpen(true));
    dd.addEventListener('focusout', (e) => {
      if (!dd.contains(e.relatedTarget)) setOpen(false);
    });
  });

  // Initial render
  renderWellnessCards(habitsGrid, habitsDropdown, HEALTHY_HABITS, 'healthy-habits', habitsShell, habitsTrigger);
  renderWellnessCards(mobilityGrid, mobilityDropdown, MOBILITY_ROUTINES, 'mobility', mobilityShell, mobilityTrigger);
  syncCategorySelectionUI();
  renderMenu();
  updateBagUI(false);
  initReveal();
})();
