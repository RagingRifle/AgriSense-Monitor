export type Farm = {
  id: string;
  name: string;
  location: string;
};

export type Field = {
  id: string;
  farmId: string;
  name: string;
  areaHa: number;
  cropId: string;
  soilType: string;
  irrigationType: "Drip" | "Sprinkler" | "Flood" | "Manual";
  lat: number;
  lon: number;
};

export type CropStage = {
  id: string;
  name: string;
  start: string; // ISO date
  end: string; // ISO date
};

export type CropProfile = {
  id: string;
  name: string;
  variety: string;
  plantedOn: string; // ISO date
  expectedHarvestOn: string; // ISO date
  stages: CropStage[];
  notes: string;
};

export type WeatherPoint = {
  time: string;
  tempC: number;
  rainMm: number;
  windKph: number;
  humidity: number;
};

export type SoilReading = {
  id: string;
  fieldId: string;
  time: string;
  moisturePct: number;
  ph: number;
  ec: number;
};

export type IrrigationEvent = {
  id: string;
  fieldId: string;
  date: string;
  method: "Drip" | "Sprinkler" | "Flood" | "Manual";
  liters: number;
  durationMin: number;
  note?: string;
};

export type PestDiseaseLog = {
  id: string;
  fieldId: string;
  date: string;
  type: "Pest" | "Disease";
  title: string;
  severity: "Low" | "Medium" | "High";
  description: string;
  photoName?: string;
};

export type YieldRecord = {
  id: string;
  fieldId: string;
  season: string;
  harvestedOn: string;
  yieldKg: number;
  grade?: "A" | "B" | "C";
  note?: string;
};

export type Notification = {
  id: string;
  createdAt: string;
  level: "info" | "warning" | "critical";
  title: string;
  description: string;
  related?: {
    farmId?: string;
    fieldId?: string;
  };
  read: boolean;
};

export const demo = {
  farms: [
    { id: "f1", name: "Kannan Tomato Orchards", location: "Coimbatore, TN" },
    { id: "f2", name: "Vikas Sugarcane Estate", location: "Mandya, KA" },
  ] satisfies Farm[],

  crops: [
    {
      id: "c1",
      name: "Tomato",
      variety: "Arka Rakshak",
      plantedOn: "2025-12-01",
      expectedHarvestOn: "2026-03-15",
      notes: "Requires consistent staking and pruning. Watch for early blight during high humidity.",
      stages: [
        { id: "s1", name: "Seedling", start: "2025-12-01", end: "2025-12-20" },
        { id: "s2", name: "Vegetative", start: "2025-12-21", end: "2026-01-15" },
        { id: "s3", name: "Flowering", start: "2026-01-16", end: "2026-02-10" },
        { id: "s4", name: "Fruit Set", start: "2026-02-11", end: "2026-03-01" },
        { id: "s5", name: "Harvesting", start: "2026-03-02", end: "2026-03-15" },
      ],
    },
    {
      id: "c2",
      name: "Sugarcane",
      variety: "Co 86032",
      plantedOn: "2025-05-10",
      expectedHarvestOn: "2026-05-10",
      notes: "Heavy water consumer. Monitor for internode borer and shoot borer.",
      stages: [
        { id: "s1", name: "Germination", start: "2025-05-10", end: "2025-06-15" },
        { id: "s2", name: "Tillering", start: "2025-06-16", end: "2025-09-30" },
        { id: "s3", name: "Grand Growth", start: "2025-10-01", end: "2026-03-15" },
        { id: "s4", name: "Maturity", start: "2026-03-16", end: "2026-05-10" },
      ],
    },
  ] satisfies CropProfile[],

  fields: [
    {
      id: "p1",
      farmId: "f1",
      name: "Tomato Block A",
      areaHa: 1.2,
      cropId: "c1",
      soilType: "Red Loam",
      irrigationType: "Drip",
      lat: 11.0168,
      lon: 76.9558,
    },
    {
      id: "p2",
      farmId: "f2",
      name: "Sugarcane Plot 1",
      areaHa: 4.5,
      cropId: "c2",
      soilType: "Black Cotton",
      irrigationType: "Flood",
      lat: 12.5218,
      lon: 76.8951,
    },
  ] satisfies Field[],

  weatherByField: {
    p1: [
      { time: "06:00", tempC: 22, rainMm: 0, windKph: 5, humidity: 75 },
      { time: "09:00", tempC: 26, rainMm: 0, windKph: 8, humidity: 60 },
      { time: "12:00", tempC: 31, rainMm: 0, windKph: 12, humidity: 45 },
      { time: "15:00", tempC: 33, rainMm: 0, windKph: 10, humidity: 40 },
      { time: "18:00", tempC: 28, rainMm: 0, windKph: 6, humidity: 55 },
      { time: "21:00", tempC: 24, rainMm: 0, windKph: 4, humidity: 70 },
    ],
    p2: [
      { time: "06:00", tempC: 20, rainMm: 0, windKph: 4, humidity: 80 },
      { time: "09:00", tempC: 24, rainMm: 0, windKph: 6, humidity: 65 },
      { time: "12:00", tempC: 29, rainMm: 0, windKph: 10, humidity: 50 },
      { time: "15:00", tempC: 31, rainMm: 0, windKph: 9, humidity: 45 },
      { time: "18:00", tempC: 26, rainMm: 0, windKph: 7, humidity: 60 },
      { time: "21:00", tempC: 22, rainMm: 0, windKph: 5, humidity: 75 },
    ],
  } as Record<string, WeatherPoint[]>,

  soilByField: {
    p1: [
      { id: "sr1", fieldId: "p1", time: "Mon", moisturePct: 22, ph: 6.2, ec: 0.8 },
      { id: "sr2", fieldId: "p1", time: "Tue", moisturePct: 25, ph: 6.2, ec: 0.8 },
      { id: "sr3", fieldId: "p1", time: "Wed", moisturePct: 24, ph: 6.3, ec: 0.9 },
      { id: "sr4", fieldId: "p1", time: "Thu", moisturePct: 28, ph: 6.2, ec: 0.8 },
      { id: "sr5", fieldId: "p1", time: "Fri", moisturePct: 30, ph: 6.3, ec: 0.8 },
      { id: "sr6", fieldId: "p1", time: "Sat", moisturePct: 27, ph: 6.2, ec: 0.9 },
      { id: "sr7", fieldId: "p1", time: "Sun", moisturePct: 29, ph: 6.3, ec: 0.8 },
    ],
    p2: [
      { id: "sr8", fieldId: "p2", time: "Mon", moisturePct: 45, ph: 7.8, ec: 1.5 },
      { id: "sr9", fieldId: "p2", time: "Tue", moisturePct: 42, ph: 7.8, ec: 1.5 },
      { id: "sr10", fieldId: "p2", time: "Wed", moisturePct: 40, ph: 7.9, ec: 1.6 },
      { id: "sr11", fieldId: "p2", time: "Thu", moisturePct: 55, ph: 7.8, ec: 1.5 },
      { id: "sr12", fieldId: "p2", time: "Fri", moisturePct: 52, ph: 7.8, ec: 1.4 },
      { id: "sr13", fieldId: "p2", time: "Sat", moisturePct: 48, ph: 7.9, ec: 1.5 },
      { id: "sr14", fieldId: "p2", time: "Sun", moisturePct: 46, ph: 7.8, ec: 1.5 },
    ],
  } as Record<string, SoilReading[]>,

  irrigation: [
    { id: "ir1", fieldId: "p1", date: "2026-01-25", method: "Drip", liters: 1200, durationMin: 60, note: "Scheduled fertigation" },
    { id: "ir2", fieldId: "p2", date: "2026-01-26", method: "Flood", liters: 15000, durationMin: 240, note: "Standard plot irrigation" },
  ] satisfies IrrigationEvent[],

  pestDisease: [
    {
      id: "pd1",
      fieldId: "p1",
      date: "2026-01-28",
      type: "Disease",
      title: "Leaf Curl Virus",
      severity: "Medium",
      description: "Observed in 5% of plants. Whitefly population increasing.",
      photoName: "tomato_leaf_curl.jpg",
    },
  ] satisfies PestDiseaseLog[],

  yields: [
    { id: "y1", fieldId: "p1", season: "Summer 2025", harvestedOn: "2025-05-10", yieldKg: 12500, grade: "A", note: "Excellent market value." },
    { id: "y2", fieldId: "p2", season: "Annual 2024-25", harvestedOn: "2025-04-15", yieldKg: 85000, grade: "A", note: "High sugar recovery." },
  ] satisfies YieldRecord[],

  notifications: [
    {
      id: "n1",
      createdAt: "2026-02-06T10:00:00.000Z",
      level: "warning",
      title: "Pest Alert: Tomato Whitefly",
      description: "Population threshold exceeded in Tomato Block A. Plan spray soon.",
      related: { fieldId: "p1", farmId: "f1" },
      read: false,
    },
    {
      id: "n2",
      createdAt: "2026-02-06T08:30:00.000Z",
      level: "info",
      title: "Sugarcane Irrigation Ready",
      description: "Soil moisture in Plot 1 dropped below 42%. Scheduled flood cycle recommended.",
      related: { fieldId: "p2", farmId: "f2" },
      read: false,
    },
  ] satisfies Notification[],
};
