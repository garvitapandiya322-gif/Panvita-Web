import type { BlogDTO, SubsidyDTO, VehicleDTO } from '@/types/dto'

export const CATALOG_VEHICLES: VehicleDTO[] = [
  {
    slug: 'ola-s1-pro',
    name: 'S1 Pro Gen 2',
    brand: 'Ola Electric',
    category: 'scooter',
    year: 2026,
    status: 'available',
    isFeatured: true,
    isActive: true,
    price: { exShowroom: 147499, onRoad: 159000, emi: 3650 },
    specs: {
      battery: { capacity: 4.0, type: 'NMC', removable: false, warrantyYears: 8 },
      motor: { type: 'PMSM Mid-Drive', power: 5500, peakPower: 11000, torque: 58 },
      range: { claimed: 195, realWorld: 135, realWorldCity: 125, realWorldHighway: 148 },
      charging: { homeTime: 6.5, fastTime: 1.5, fastChargeSupported: true, portType: 'Hypercharger' },
      performance: { topSpeed: 120, acceleration: '0-40 in 2.6s' },
      dimensions: { weight: 116, seatHeight: 805, groundClearance: 165, bootSpace: 34 },
      features: {
        display: '7-inch touchscreen',
        connectivity: ['Bluetooth', 'WiFi', '4G LTE', 'OTA Updates'],
        ridingModes: ['Eco', 'Normal', 'Sports', 'Hyper'],
        reverseMode: true,
        cruiseControl: true,
        geoFencing: true,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: true,
      },
    },
    images: {
      thumbnail: '/images/vehicles/ola-s1-pro.jpg',
      gallery: [],
      colors: [
        { name: 'Jet Black', hex: '#1E293B' },
        { name: 'Stellar Blue', hex: '#38BDF8' },
        { name: 'Amethyst', hex: '#8B5CF6' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [
        { state: 'DL', amount: 5000, conditions: 'Delhi EV Policy registration benefit' },
        { state: 'UP', amount: 5000, conditions: 'Road tax + registration waiver' },
      ],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.2, range: 4.3, build: 3.9, service: 3.3, app: 4.5, valueForMoney: 4.4, reviewCount: 284 },
    seo: {
      metaTitle: 'Ola S1 Pro Gen 2 (2026) Price, Real Range, Specs | EVPedia',
      metaDescription: 'Ola S1 Pro Gen 2: 135km verified real-world range, 120 km/h top speed, 4 kWh battery. Check city on-road price, subsidies & TCO savings.',
      keywords: ['ola s1 pro', 'ola s1 pro real range', 'ola electric scooter price'],
    },
    tags: ['best-range', 'top-pick', 'fast-acceleration'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    slug: 'ather-450x-gen4',
    name: '450X (3.7 kWh)',
    brand: 'Ather Energy',
    category: 'scooter',
    year: 2026,
    status: 'available',
    isFeatured: true,
    isActive: true,
    price: { exShowroom: 154999, onRoad: 168000, emi: 3890 },
    specs: {
      battery: { capacity: 3.7, type: 'NMC', removable: false, warrantyYears: 8 },
      motor: { type: 'PMSM Belt Drive', power: 6400, peakPower: 6400, torque: 26 },
      range: { claimed: 150, realWorld: 110, realWorldCity: 102, realWorldHighway: 118 },
      charging: { homeTime: 5.45, fastTime: 0.85, fastChargeSupported: true, portType: 'Ather Grid (LECCS)' },
      performance: { topSpeed: 90, acceleration: '0-40 in 3.3s' },
      dimensions: { weight: 111.6, seatHeight: 780, groundClearance: 170, bootSpace: 22 },
      features: {
        display: '7-inch DeepView TFT',
        connectivity: ['Bluetooth', 'WiFi', '4G LTE', 'Google Maps'],
        ridingModes: ['SmartEco', 'Eco', 'Ride', 'Sport', 'Warp'],
        reverseMode: true,
        cruiseControl: false,
        geoFencing: true,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: true,
      },
    },
    images: {
      thumbnail: '/images/vehicles/ather-450x.jpg',
      gallery: [],
      colors: [
        { name: 'Cosmic Black', hex: '#0F172A' },
        { name: 'True Red', hex: '#EF4444' },
        { name: 'Lunar Grey', hex: '#94A3B8' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [
        { state: 'KA', amount: 5000, conditions: 'Karnataka EV registration waiver' },
        { state: 'DL', amount: 5000 },
      ],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.6, range: 4.1, build: 4.8, service: 4.4, app: 4.6, valueForMoney: 4.1, reviewCount: 312 },
    seo: {
      metaTitle: 'Ather 450X (2026) On-Road Price, Real Range & Review | EVPedia',
      metaDescription: 'Ather 450X 3.7 kWh delivers 110km verified range, benchmark chassis handling, and Ather Grid fast charging. Compare specs and ownership cost.',
      keywords: ['ather 450x', 'ather 450x real range', 'ather 450x on road price'],
    },
    tags: ['editors-choice', 'best-build', 'fast-charge'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    slug: 'tvs-iqube-st',
    name: 'iQube ST (3.4 kWh)',
    brand: 'TVS',
    category: 'scooter',
    year: 2026,
    status: 'available',
    isFeatured: true,
    isActive: true,
    price: { exShowroom: 138555, onRoad: 148000, emi: 3420 },
    specs: {
      battery: { capacity: 3.4, type: 'NMC', removable: false, warrantyYears: 5 },
      motor: { type: 'BLDC Hub Motor', power: 3000, peakPower: 4400, torque: 33 },
      range: { claimed: 100, realWorld: 98, realWorldCity: 95, realWorldHighway: 102 },
      charging: { homeTime: 4.5, fastChargeSupported: false, portType: '5A Portable 950W' },
      performance: { topSpeed: 78, acceleration: '0-40 in 4.2s' },
      dimensions: { weight: 118, seatHeight: 770, groundClearance: 157, bootSpace: 32 },
      features: {
        display: '7-inch TFT Touchscreen',
        connectivity: ['Bluetooth', 'Alexa', 'Turn-by-Turn Navigation'],
        ridingModes: ['Eco', 'Power'],
        reverseMode: true,
        cruiseControl: false,
        geoFencing: true,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: true,
      },
    },
    images: {
      thumbnail: '/images/vehicles/tvs-iqube.jpg',
      gallery: [],
      colors: [
        { name: 'Copper Bronze', hex: '#B45309' },
        { name: 'Titanium Grey', hex: '#64748B' },
        { name: 'Starlight Blue', hex: '#2563EB' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [
        { state: 'DL', amount: 5000 },
        { state: 'UP', amount: 5000 },
      ],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.5, range: 4.4, build: 4.5, service: 4.6, app: 4.1, valueForMoney: 4.5, reviewCount: 245 },
    seo: {
      metaTitle: 'TVS iQube ST (2026) Price, Honest Range & Service Review | EVPedia',
      metaDescription: 'TVS iQube ST 3.4 kWh gives an honest ~98km real-world range, plush suspension, and TVS dealer service across India.',
      keywords: ['tvs iqube', 'tvs iqube st price', 'tvs electric scooter range'],
    },
    tags: ['family-favorite', 'reliable-service', 'honest-range'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    slug: 'bajaj-chetak-premium',
    name: 'Chetak 3201 Premium',
    brand: 'Bajaj',
    category: 'scooter',
    year: 2026,
    status: 'available',
    isFeatured: true,
    isActive: true,
    price: { exShowroom: 129999, onRoad: 141000, emi: 3250 },
    specs: {
      battery: { capacity: 3.2, type: 'NMC', removable: false, warrantyYears: 5 },
      motor: { type: 'PMSM Side-Drive', power: 4000, peakPower: 4200, torque: 20 },
      range: { claimed: 136, realWorld: 102, realWorldCity: 96, realWorldHighway: 110 },
      charging: { homeTime: 5.0, fastChargeSupported: false, portType: 'On-board 650W' },
      performance: { topSpeed: 73, acceleration: '0-40 in 4.3s' },
      dimensions: { weight: 134, seatHeight: 760, groundClearance: 160, bootSpace: 21 },
      features: {
        display: '5-inch Color TFT',
        connectivity: ['Bluetooth', 'Hill Hold', 'Follow-Me-Home Lights'],
        ridingModes: ['Eco', 'Sport'],
        reverseMode: true,
        cruiseControl: false,
        geoFencing: true,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: true,
      },
    },
    images: {
      thumbnail: '/images/vehicles/bajaj-chetak.jpg',
      gallery: [],
      colors: [
        { name: 'Brooklyn Black', hex: '#18181B' },
        { name: 'Hazel Nut', hex: '#92400E' },
        { name: 'Indigo Metallic', hex: '#3730A3' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [
        { state: 'GJ', amount: 15000, conditions: 'Ex-showroom under ₹1.5L' },
        { state: 'RJ', amount: 10000 },
      ],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.3, range: 4.0, build: 4.7, service: 4.4, app: 3.8, valueForMoney: 4.3, reviewCount: 186 },
    seo: {
      metaTitle: 'Bajaj Chetak Premium (2026) Price, Metal Body & Range | EVPedia',
      metaDescription: 'Bajaj Chetak 3201 Premium features a steel body, IP67 waterproofing, 102km real-world range, and Bajaj service support.',
      keywords: ['bajaj chetak', 'chetak premium price', 'bajaj electric scooter'],
    },
    tags: ['metal-body', 'reliable-brand', 'city-commuter'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    slug: 'ather-rizta-z',
    name: 'Rizta Z (3.7 kWh)',
    brand: 'Ather Energy',
    category: 'scooter',
    year: 2026,
    status: 'available',
    isFeatured: false,
    isActive: true,
    price: { exShowroom: 144999, onRoad: 156000, emi: 3580 },
    specs: {
      battery: { capacity: 3.7, type: 'NMC', removable: false, warrantyYears: 8 },
      motor: { type: 'PMSM Belt Drive', power: 4300, peakPower: 4300, torque: 22 },
      range: { claimed: 159, realWorld: 122, realWorldCity: 115, realWorldHighway: 130 },
      charging: { homeTime: 5.45, fastTime: 1.0, fastChargeSupported: true, portType: 'Ather Grid (LECCS)' },
      performance: { topSpeed: 80, acceleration: '0-40 in 3.7s' },
      dimensions: { weight: 119, seatHeight: 780, groundClearance: 165, bootSpace: 34 },
      features: {
        display: '7-inch DeepView LCD + SkidControl',
        connectivity: ['Bluetooth', 'WhatsApp Alerts', 'Live Location'],
        ridingModes: ['SmartEco', 'Zip'],
        reverseMode: true,
        cruiseControl: false,
        geoFencing: true,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: true,
      },
    },
    images: {
      thumbnail: '/images/vehicles/ather-rizta.jpg',
      gallery: [],
      colors: [
        { name: 'Pangong Blue', hex: '#0284C7' },
        { name: 'Deccan Grey', hex: '#475569' },
        { name: 'Siachen White', hex: '#E2E8F0' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [
        { state: 'KA', amount: 5000 },
        { state: 'GJ', amount: 15000, conditions: 'Ex-showroom under ₹1.5L' },
      ],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.5, range: 4.4, build: 4.6, service: 4.4, app: 4.4, valueForMoney: 4.4, reviewCount: 142 },
    seo: {
      metaTitle: 'Ather Rizta Z (2026) Price, Family Seat & Real Range | EVPedia',
      metaDescription: 'Ather Rizta Z brings a huge family seat, 34L boot + 22L frunk, SkidControl traction, and 122km real range.',
      keywords: ['ather rizta', 'ather rizta z price', 'best family electric scooter'],
    },
    tags: ['family-scooter', 'big-storage', 'skid-control'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    slug: 'ola-s1-x-plus',
    name: 'S1 X+ (3 kWh)',
    brand: 'Ola Electric',
    category: 'scooter',
    year: 2026,
    status: 'available',
    isFeatured: false,
    isActive: true,
    price: { exShowroom: 89999, onRoad: 98500, emi: 2290 },
    specs: {
      battery: { capacity: 3.0, type: 'NMC', removable: false, warrantyYears: 8 },
      motor: { type: 'Hub Motor', power: 2700, peakPower: 6000, torque: 36 },
      range: { claimed: 151, realWorld: 105, realWorldCity: 98, realWorldHighway: 112 },
      charging: { homeTime: 5.0, fastChargeSupported: false, portType: '750W Portable' },
      performance: { topSpeed: 90, acceleration: '0-40 in 3.3s' },
      dimensions: { weight: 108, seatHeight: 805, groundClearance: 165, bootSpace: 34 },
      features: {
        display: '5-inch Segmented LCD',
        connectivity: ['Bluetooth', 'Physical Key + App'],
        ridingModes: ['Eco', 'Normal', 'Sports'],
        reverseMode: true,
        cruiseControl: true,
        geoFencing: false,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: true,
      },
    },
    images: {
      thumbnail: '/images/vehicles/ola-s1-pro.jpg',
      gallery: [],
      colors: [
        { name: 'Vogue', hex: '#F59E0B' },
        { name: 'Red Velocity', hex: '#DC2626' },
        { name: 'Midnight', hex: '#1E293B' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [
        { state: 'DL', amount: 5000 },
        { state: 'GJ', amount: 15000 },
      ],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.0, range: 4.1, build: 3.7, service: 3.3, app: 3.9, valueForMoney: 4.7, reviewCount: 175 },
    seo: {
      metaTitle: 'Ola S1 X+ (3 kWh) Under ₹1 Lakh — Price, Range & Specs | EVPedia',
      metaDescription: 'Ola S1 X+ is India’s highest-range scooter under ₹1 Lakh with 105km real-world range and 34L underseat storage.',
      keywords: ['electric scooter under 1 lakh', 'ola s1 x', 'budget electric scooter'],
    },
    tags: ['under-1-lakh', 'great-value', 'budget-pick'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    slug: 'vida-v2-pro',
    name: 'Vida V2 Pro (3.94 kWh)',
    brand: 'Hero Vida',
    category: 'scooter',
    year: 2026,
    status: 'available',
    isFeatured: false,
    isActive: true,
    price: { exShowroom: 135300, onRoad: 144000, emi: 3320 },
    specs: {
      battery: { capacity: 3.94, type: 'NMC Dual Removable', removable: true, warrantyYears: 5 },
      motor: { type: 'PMSM Swingarm', power: 3900, peakPower: 6000, torque: 25 },
      range: { claimed: 165, realWorld: 112, realWorldCity: 105, realWorldHighway: 120 },
      charging: { homeTime: 5.9, fastTime: 1.1, fastChargeSupported: true, portType: 'Ather Grid Compatible' },
      performance: { topSpeed: 90, acceleration: '0-40 in 2.9s' },
      dimensions: { weight: 125, seatHeight: 780, groundClearance: 155, bootSpace: 26 },
      features: {
        display: '7-inch Touchscreen TFT',
        connectivity: ['Bluetooth', 'WiFi', '4G', 'Turn-by-Turn Nav'],
        ridingModes: ['Eco', 'Ride', 'Sport', 'Custom'],
        reverseMode: true,
        cruiseControl: true,
        geoFencing: true,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: true,
      },
    },
    images: {
      thumbnail: '/images/vehicles/ather-450x.jpg',
      gallery: [],
      colors: [
        { name: 'Matte Abrax Orange', hex: '#F97316' },
        { name: 'Matte Cyan', hex: '#06B6D4' },
        { name: 'Matte Black', hex: '#1E293B' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [
        { state: 'DL', amount: 5000 },
        { state: 'RJ', amount: 10000 },
      ],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.3, range: 4.2, build: 4.2, service: 4.3, app: 4.2, valueForMoney: 4.4, reviewCount: 94 },
    seo: {
      metaTitle: 'Hero Vida V2 Pro (2026) Price, Removable Battery & Range | EVPedia',
      metaDescription: 'Hero Vida V2 Pro solves apartment charging with dual removable batteries, 112km real range, and Ather Grid fast-charge access.',
      keywords: ['vida v2 pro', 'removable battery electric scooter', 'hero electric scooter'],
    },
    tags: ['removable-battery', 'apartment-friendly', 'fast-charge'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    slug: 'river-indie',
    name: 'Indie (4.0 kWh)',
    brand: 'River',
    category: 'scooter',
    year: 2026,
    status: 'available',
    isFeatured: false,
    isActive: true,
    price: { exShowroom: 138000, onRoad: 149000, emi: 3440 },
    specs: {
      battery: { capacity: 4.0, type: 'NMC', removable: false, warrantyYears: 5 },
      motor: { type: 'Mid-Drive Chain', power: 4500, peakPower: 6700, torque: 26 },
      range: { claimed: 161, realWorld: 120, realWorldCity: 112, realWorldHighway: 128 },
      charging: { homeTime: 5.0, fastTime: 1.2, fastChargeSupported: true, portType: 'Type-6 Fast Charge' },
      performance: { topSpeed: 90, acceleration: '0-40 in 3.7s' },
      dimensions: { weight: 140, seatHeight: 770, groundClearance: 165, bootSpace: 43 },
      features: {
        display: '6-inch Color LCD',
        connectivity: ['USB-C Dual Ports', 'Crash Guards'],
        ridingModes: ['Eco', 'Ride', 'Rush'],
        reverseMode: true,
        cruiseControl: false,
        geoFencing: false,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: false,
      },
    },
    images: {
      thumbnail: '/images/vehicles/tvs-iqube.jpg',
      gallery: [],
      colors: [
        { name: 'Monsoon Blue', hex: '#0EA5E9' },
        { name: 'Summer Red', hex: '#EF4444' },
        { name: 'Spring Yellow', hex: '#EAB308' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [{ state: 'KA', amount: 5000 }],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.5, range: 4.4, build: 4.7, service: 4.0, app: 3.5, valueForMoney: 4.5, reviewCount: 78 },
    seo: {
      metaTitle: 'River Indie (2026) Price, 55L Storage & Real Range | EVPedia',
      metaDescription: 'River Indie is India’s SUV of scooters: 43L boot + 12L glovebox, 14-inch wheels, and 120km real-world range.',
      keywords: ['river indie', 'river electric scooter', 'utility electric scooter'],
    },
    tags: ['utility-king', 'big-storage', 'heavy-duty'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    slug: 'revolt-rv400',
    name: 'RV400 (3.24 kWh)',
    brand: 'Revolt',
    category: 'motorcycle',
    year: 2026,
    status: 'available',
    isFeatured: false,
    isActive: true,
    price: { exShowroom: 139950, onRoad: 151000, emi: 3480 },
    specs: {
      battery: { capacity: 3.24, type: 'NMC Removable', removable: true, warrantyYears: 5 },
      motor: { type: 'Mid-Drive Belt', power: 3000, peakPower: 4100, torque: 50 },
      range: { claimed: 150, realWorld: 105, realWorldCity: 98, realWorldHighway: 112 },
      charging: { homeTime: 4.5, fastTime: 1.5, fastChargeSupported: true, portType: 'Standard 15A + Portable' },
      performance: { topSpeed: 85, acceleration: '0-40 in 4.0s' },
      dimensions: { weight: 108, seatHeight: 814, groundClearance: 215, bootSpace: 0 },
      features: {
        display: 'Negative LCD Cluster',
        connectivity: ['4G App', 'Exhaust Sound Profiles'],
        ridingModes: ['Eco', 'Normal', 'Sport'],
        reverseMode: true,
        cruiseControl: false,
        geoFencing: true,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: true,
      },
    },
    images: {
      thumbnail: '/images/vehicles/revolt-rv400.jpg',
      gallery: [],
      colors: [
        { name: 'Stealth Black', hex: '#0F172A' },
        { name: 'India Blue', hex: '#2563EB' },
        { name: 'Cosmic Red', hex: '#DC2626' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [
        { state: 'DL', amount: 5000 },
        { state: 'GJ', amount: 15000 },
      ],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.1, range: 4.0, build: 3.9, service: 3.7, app: 4.0, valueForMoney: 4.2, reviewCount: 162 },
    seo: {
      metaTitle: 'Revolt RV400 (2026) Electric Bike Price, Range & Specs | EVPedia',
      metaDescription: 'Revolt RV400 electric motorcycle: 105km real range, removable 3.24 kWh battery, 215mm ground clearance, ₹0.25/km running cost.',
      keywords: ['revolt rv400', 'electric bike india', 'revolt rv400 real range'],
    },
    tags: ['electric-bike', 'removable-battery', 'high-clearance'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
  {
    slug: 'ampere-nexus-st',
    name: 'Nexus ST (3.0 kWh LFP)',
    brand: 'Ampere',
    category: 'scooter',
    year: 2026,
    status: 'available',
    isFeatured: false,
    isActive: true,
    price: { exShowroom: 119900, onRoad: 129500, emi: 2980 },
    specs: {
      battery: { capacity: 3.0, type: 'LFP (Long Life)', removable: false, warrantyYears: 5 },
      motor: { type: 'Mid-Mounted PMSM', power: 3300, peakPower: 4000, torque: 24 },
      range: { claimed: 136, realWorld: 102, realWorldCity: 96, realWorldHighway: 110 },
      charging: { homeTime: 3.3, fastChargeSupported: false, portType: '15A Fast Home Charger' },
      performance: { topSpeed: 93, acceleration: '0-40 in 4.1s' },
      dimensions: { weight: 114, seatHeight: 765, groundClearance: 170, bootSpace: 26 },
      features: {
        display: '7-inch TFT Touchscreen',
        connectivity: ['Bluetooth', 'Hill Hold', 'Turn-by-Turn Nav'],
        ridingModes: ['Eco', 'City', 'Power', 'Limp Home'],
        reverseMode: true,
        cruiseControl: false,
        geoFencing: false,
        ipRating: 'IP67',
        antiTheft: true,
        appControl: true,
      },
    },
    images: {
      thumbnail: '/images/vehicles/ather-rizta.jpg',
      gallery: [],
      colors: [
        { name: 'Zanskar Aqua', hex: '#14B8A6' },
        { name: 'Indian Red', hex: '#DC2626' },
        { name: 'Lunar White', hex: '#F1F5F9' },
      ],
    },
    subsidies: {
      fameII: 5000,
      stateSubsidies: [
        { state: 'TN', amount: 5000 },
        { state: 'GJ', amount: 15000 },
      ],
      updatedAt: '2026-04-01T00:00:00.000Z',
    },
    ratings: { overall: 4.2, range: 4.1, build: 4.2, service: 4.0, app: 3.9, valueForMoney: 4.5, reviewCount: 64 },
    seo: {
      metaTitle: 'Ampere Nexus ST (2026) LFP Battery Scooter Price & Range | EVPedia',
      metaDescription: 'Ampere Nexus ST packs a thermally stable LFP battery, 3.3-hour home charging, and 102km verified range under ₹1.3L.',
      keywords: ['ampere nexus', 'lfp battery electric scooter', 'ampere electric scooter'],
    },
    tags: ['lfp-battery', 'fast-home-charge', 'great-value'],
    updatedAt: '2026-04-01T00:00:00.000Z',
  },
]

export const CATALOG_BLOGS: BlogDTO[] = [
  {
    slug: 'ola-s1-pro-vs-ather-450x-2026',
    title: 'Ola S1 Pro vs Ather 450X (2026): Real-World Range, Service & TCO Verdict',
    excerpt:
      'India’s two flagship electric scooters go head-to-head on verified city range, fast charging access, build quality, and 5-year ownership savings.',
    content: `## Claimed Range vs. Real-World Reality

Marketing brochures promise 150–195 km, but Indian traffic, summer heat, and pillion riding tell a different story. Across 590+ combined rider logs on EVPedia, the **Ola S1 Pro Gen 2** averages **135 km** in mixed city riding, while the **Ather 450X (3.7 kWh)** delivers **110 km** consistently without sudden battery drops.

[vehicle:ola-s1-pro]

[vehicle:ather-450x-gen4]

## Where Each Scooter Wins

### Choose the Ola S1 Pro Gen 2 if:
- You ride **35+ km daily** and want fewer weekly charges.
- Underseat boot space (**34L**) and top speed (**120 km/h**) matter for flyovers and ring roads.
- You want the lowest ₹/km energy cost per rupee spent upfront.

### Choose the Ather 450X if:
- You value **chassis rigidity, braking confidence, and fit-and-finish** over raw straight-line speed.
- You live in Bengaluru, Mumbai, Pune, Delhi NCR, or Hyderabad where **Ather Grid** fast chargers are dense.
- You prioritize predictable after-sales service and higher resale confidence.

## 5-Year Ownership Math

At **30 km/day** (900 km/month) and ₹8/kWh home electricity, both scooters cost roughly **₹0.28–₹0.31/km** to run—compared to **₹2.29/km** on a 45 km/L petrol scooter. Even after factoring in the higher purchase price, switching saves roughly **₹1,800–₹2,100 every month**.`,
    category: 'comparison',
    tags: ['ola-s1-pro', 'ather-450x', 'comparison', 'real-world-range'],
    author: { name: 'EVPedia Editorial' },
    featuredImage: '',
    seo: {
      metaTitle: 'Ola S1 Pro vs Ather 450X (2026) — Real Range & TCO Comparison | EVPedia',
      metaDescription:
        'Ola S1 Pro Gen 2 or Ather 450X? Compare real-world range, Ather Grid charging, service reliability, and 5-year TCO savings.',
    },
    status: 'published',
    publishedAt: '2026-04-18T00:00:00.000Z',
    views: 4210,
    readTime: 6,
  },
  {
    slug: 'best-electric-scooters-under-1-lakh-india-2026',
    title: 'Best Electric Scooters Under ₹1 Lakh in India (2026): What Actually Works',
    excerpt:
      'Skip low-speed lead-acid traps. Here is how to buy a high-speed, highway-legal EV scooter under ₹1 Lakh with real range above 90 km.',
    content: `## Watch Out for Low-Speed (25 km/h) Scooters

Many sub-₹75,000 scooters look tempting online, but 25 km/h top speeds feel unsafe on main city roads and often use cheaper lead-acid packs that degrade within 18 months. Always look for **NMC or LFP lithium-ion packs**, **IP67 sealing**, and at least a **3–5 year battery warranty**.

[vehicle:ola-s1-x-plus]

## Why Budget Buyers Are Upgrading to ₹1.2L–₹1.4L Models

If your state offers an EV incentive or you ride more than 25 km/day, stretching slightly from ₹98,500 to the **Ampere Nexus ST (LFP)** or **Bajaj Chetak 3201** pays back within 8–12 months via lower battery replacement anxiety and stronger resale value.

[vehicle:ampere-nexus-st]

## Checklist Before Paying Your Booking Amount

1. Verify **on-road price** (insurance + RTO + charger cost—some brands sell fast chargers separately).
2. Confirm **real-world range is at least 2× your daily commute** so you only charge 2–3 times a week.
3. Check whether your apartment parking has a **5A/15A socket**—otherwise pick a removable-battery EV.`,
    category: 'guide',
    tags: ['under-1-lakh', 'budget-ev', 'buying-guide'],
    author: { name: 'EVPedia Editorial' },
    featuredImage: '',
    seo: {
      metaTitle: 'Best Electric Scooters Under ₹1 Lakh in India (2026) | EVPedia',
      metaDescription:
        'Honest guide to buying an electric scooter under ₹1 Lakh in India. Real range checks, battery warranty rules, and hidden charger costs.',
    },
    status: 'published',
    publishedAt: '2026-04-12T00:00:00.000Z',
    views: 3180,
    readTime: 5,
  },
  {
    slug: 'apartment-ev-charging-india-removable-battery-guide',
    title: 'Living in an Apartment Without Parking Plug? 3 Ways to Own an EV Anyway',
    excerpt:
      'No basement 15A socket? Removable-battery EVs, Ather Grid/LECCS networks, and RWA permission templates make apartment EV ownership practical.',
    content: `## The Biggest EV Blocker in Indian Metros

Around 40% of urban Indian buyers live in high-rises or rented flats without a dedicated meter near their parking bay. If that is you, **avoid fixed-battery scooters that lack public fast charging**.

[vehicle:vida-v2-pro]

## Option 1: Dual Removable Batteries

Both the **Hero Vida V2 Pro** and **Revolt RV400** let you carry the battery pack indoors like a laptop charger and top up from any regular 5A bedroom/balcony socket.

[vehicle:revolt-rv400]

## Option 2: Public Fast-Charging Compatibility

With India standardizing around **LECCS (Light Electric Combined Charging System)** used by Ather Grid and Hero Vida, a 20-minute coffee stop adds 25–30 km—enough for two days of typical city commuting.`,
    category: 'guide',
    tags: ['charging', 'apartment', 'removable-battery'],
    author: { name: 'EVPedia Editorial' },
    featuredImage: '',
    seo: {
      metaTitle: 'Apartment EV Charging Guide India (2026) — Removable Batteries & Tips',
      metaDescription:
        'How to charge an electric scooter or bike in an Indian apartment without a parking socket. Compare removable battery EVs and fast charging.',
    },
    status: 'published',
    publishedAt: '2026-04-05T00:00:00.000Z',
    views: 2040,
    readTime: 4,
  },
  {
    slug: 'india-ev-subsidy-2026-pm-edrive-state-policies',
    title: 'EV Subsidies in India (2026): PM E-DRIVE + State Incentives Explained',
    excerpt:
      'FAME-II is over, PM E-DRIVE is live, and state policies vary wildly by ex-showroom cap. Here is what you actually save in your state.',
    content: `## Central Incentive: PM E-DRIVE vs. FAME-II

Many dealers still quote outdated FAME-II figures. In 2026, central support for electric two-wheelers runs under **PM E-DRIVE**, capping central rebates around ₹5,000 per vehicle (linked to battery kWh) and applied directly at dealer billing.

## State Road Tax & Registration Waivers

The hidden saving most buyers miss is **100% road tax and registration exemption** in states like Delhi, Maharashtra, Karnataka, Gujarat, and Uttar Pradesh—which cuts ₹8,000–₹14,000 off your on-road bill even where cash subsidies have expired.

[vehicle:tvs-iqube-st]

## Check Price Caps Before Upgrading Variants

States such as **Gujarat** enforce strict ex-showroom price caps (₹1.50 Lakh). Choosing a mid-tier variant at ₹1.38L instead of a top trim at ₹1.55L can unlock an extra ₹15,000 state rebate.`,
    category: 'policy',
    tags: ['subsidy', 'pm-edrive', 'policy', 'on-road-price'],
    author: { name: 'EVPedia Policy Desk' },
    featuredImage: '',
    seo: {
      metaTitle: 'EV Two-Wheeler Subsidies in India 2026 — PM E-DRIVE & State Guide',
      metaDescription:
        'State-by-state guide to 2026 EV two-wheeler subsidies, PM E-DRIVE incentives, ex-showroom price caps, and road tax waivers in India.',
    },
    status: 'published',
    publishedAt: '2026-03-28T00:00:00.000Z',
    views: 2890,
    readTime: 5,
  },
]

export const CATALOG_SUBSIDIES: SubsidyDTO[] = [
  {
    state: 'DL',
    stateName: 'Delhi',
    subsidyAmount: 5000,
    maxVehiclePrice: 200000,
    conditions: 'Delhi EV Policy + 100% road tax & registration waiver',
    sourceUrl: 'https://ev.delhi.gov.in',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2027-03-31T00:00:00.000Z',
    isActive: true,
  },
  {
    state: 'GJ',
    stateName: 'Gujarat',
    subsidyAmount: 15000,
    maxVehiclePrice: 150000,
    conditions: 'Applicable on ex-showroom price up to ₹1.50L; DBT to buyer account',
    sourceUrl: 'https://geda.gujarat.gov.in',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2027-03-31T00:00:00.000Z',
    isActive: true,
  },
  {
    state: 'KA',
    stateName: 'Karnataka',
    subsidyAmount: 5000,
    maxVehiclePrice: 200000,
    conditions: '100% road tax exemption for EVs registered in Karnataka',
    sourceUrl: 'https://kredl.karnataka.gov.in',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2027-03-31T00:00:00.000Z',
    isActive: true,
  },
  {
    state: 'MH',
    stateName: 'Maharashtra',
    subsidyAmount: 10000,
    maxVehiclePrice: 150000,
    conditions: 'Road tax & registration fee waiver active; early-bird cash cap expired Dec 2024',
    sourceUrl: 'https://evdrive.maharashtra.gov.in',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2024-12-31T00:00:00.000Z',
    isActive: true,
  },
  {
    state: 'RJ',
    stateName: 'Rajasthan',
    subsidyAmount: 10000,
    maxVehiclePrice: 180000,
    conditions: 'SGST reimbursement + battery capacity linked incentive',
    sourceUrl: 'https://energy.rajasthan.gov.in',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2027-03-31T00:00:00.000Z',
    isActive: true,
  },
  {
    state: 'TN',
    stateName: 'Tamil Nadu',
    subsidyAmount: 5000,
    maxVehiclePrice: 200000,
    conditions: '100% Motor Vehicle Tax exemption until Dec 2026',
    sourceUrl: 'https://investingintamilnadu.com',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2026-12-31T00:00:00.000Z',
    isActive: true,
  },
  {
    state: 'UP',
    stateName: 'Uttar Pradesh',
    subsidyAmount: 5000,
    maxVehiclePrice: 200000,
    conditions: 'UP EV Policy: 100% road tax + registration waiver plus ₹5,000 cash subsidy',
    sourceUrl: 'https://upev.in',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2027-10-13T00:00:00.000Z',
    isActive: true,
  },
  {
    state: 'HR',
    stateName: 'Haryana',
    subsidyAmount: 5000,
    maxVehiclePrice: 175000,
    conditions: '100% registration & road tax waiver for two-wheeler EVs',
    sourceUrl: 'https://haryanaindustries.gov.in',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2027-03-31T00:00:00.000Z',
    isActive: true,
  },
  {
    state: 'KL',
    stateName: 'Kerala',
    subsidyAmount: 5000,
    maxVehiclePrice: 200000,
    conditions: '50% road tax concession for 5 years on EV two-wheelers',
    sourceUrl: 'https://kerala.gov.in',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2027-03-31T00:00:00.000Z',
    isActive: true,
  },
  {
    state: 'WB',
    stateName: 'West Bengal',
    subsidyAmount: 5000,
    maxVehiclePrice: 200000,
    conditions: '100% road tax & registration fee exemption',
    sourceUrl: 'https://wb.gov.in',
    validFrom: '2024-01-01T00:00:00.000Z',
    validUntil: '2027-03-31T00:00:00.000Z',
    isActive: true,
  },
]
