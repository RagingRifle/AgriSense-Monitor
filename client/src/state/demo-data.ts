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
    { id: "f1", name: "Green Valley Farm", location: "Nakuru County" },
    { id: "f2", name: "Riverbend Co-op", location: "Kisumu County" },
  ] satisfies Farm[],

  crops: [
    {
      id: "c1",
      name: "Maize",
      variety: "DK-8031",
      plantedOn: "2025-11-12",
      expectedHarvestOn: "2026-03-20",
      notes: "Scout after rainfall; keep nitrogen top-dress on schedule.",
      stages: [
        { id: "s1", name: "Emergence", start: "2025-11-12", end: "2025-11-25" },
        { id: "s2", name: "Vegetative", start: "2025-11-26", end: "2026-01-10" },
        { id: "s3", name: "Tasseling", start: "2026-01-11", end: "2026-02-08" },
        { id: "s4", name: "Grain fill", start: "2026-02-09", end: "2026-03-05" },
        { id: "s5", name: "Maturity", start: "2026-03-06", end: "2026-03-20" },
      ],
    },
    {
      id: "c2",
      name: "Tomato",
      variety: "Roma VF",
      plantedOn: "2025-12-03",
      expectedHarvestOn: "2026-02-28",
      notes: "Ventilate mid-day; watch humidity spikes and early blight.",
      stages: [
        { id: "s1", name: "Transplant", start: "2025-12-03", end: "2025-12-10" },
        { id: "s2", name: "Vegetative", start: "2025-12-11", end: "2026-01-05" },
        { id: "s3", name: "Flowering", start: "2026-01-06", end: "2026-01-25" },
        { id: "s4", name: "Fruit set", start: "2026-01-26", end: "2026-02-10" },
        { id: "s5", name: "Harvest", start: "2026-02-11", end: "2026-02-28" },
      ],
    },
    {
      id: "c3",
      name: "Wheat",
      variety: "KSL-19",
      plantedOn: "2025-10-20",
      expectedHarvestOn: "2026-02-15",
      notes: "Irrigate lightly during tillering; track rust risk on wet weeks.",
      stages: [
        { id: "s1", name: "Germination", start: "2025-10-20", end: "2025-10-30" },
        { id: "s2", name: "Tillering", start: "2025-10-31", end: "2025-12-15" },
        { id: "s3", name: "Stem elongation", start: "2025-12-16", end: "2026-01-10" },
        { id: "s4", name: "Heading", start: "2026-01-11", end: "2026-01-28" },
        { id: "s5", name: "Ripening", start: "2026-01-29", end: "2026-02-15" },
      ],
    },
  ] satisfies CropProfile[],

  fields: [
    {
      id: "p1",
      farmId: "f1",
      name: "North Field",
      areaHa: 2.4,
      cropId: "c1",
      soilType: "Loam",
      irrigationType: "Manual",
      lat: -0.303,
      lon: 36.069,
    },
    {
      id: "p2",
      farmId: "f1",
      name: "East Plot",
      areaHa: 1.6,
      cropId: "c3",
      soilType: "Clay loam",
      irrigationType: "Sprinkler",
      lat: -0.297,
      lon: 36.081,
    },
    {
      id: "p3",
      farmId: "f2",
      name: "Greenhouse 2",
      areaHa: 0.3,
      cropId: "c2",
      soilType: "Sandy loam",
      irrigationType: "Drip",
      lat: -0.298,
      lon: 36.074,
    },
  ] satisfies Field[],

  weatherByField: {
    p1: [
      { time: "06:00", tempC: 17, rainMm: 0, windKph: 6, humidity: 62 },
      { time: "09:00", tempC: 20, rainMm: 0, windKph: 9, humidity: 54 },
      { time: "12:00", tempC: 26, rainMm: 1, windKph: 11, humidity: 47 },
      { time: "15:00", tempC: 28, rainMm: 2, windKph: 10, humidity: 44 },
      { time: "18:00", tempC: 23, rainMm: 0, windKph: 8, humidity: 52 },
      { time: "21:00", tempC: 19, rainMm: 0, windKph: 7, humidity: 58 },
    ],
    p2: [
      { time: "06:00", tempC: 16, rainMm: 0, windKph: 5, humidity: 66 },
      { time: "09:00", tempC: 19, rainMm: 0, windKph: 7, humidity: 58 },
      { time: "12:00", tempC: 24, rainMm: 3, windKph: 12, humidity: 52 },
      { time: "15:00", tempC: 26, rainMm: 4, windKph: 13, humidity: 49 },
      { time: "18:00", tempC: 22, rainMm: 1, windKph: 9, humidity: 57 },
      { time: "21:00", tempC: 18, rainMm: 0, windKph: 6, humidity: 61 },
    ],
    p3: [
      { time: "06:00", tempC: 18, rainMm: 0, windKph: 2, humidity: 74 },
      { time: "09:00", tempC: 22, rainMm: 0, windKph: 3, humidity: 68 },
      { time: "12:00", tempC: 27, rainMm: 0, windKph: 4, humidity: 63 },
      { time: "15:00", tempC: 29, rainMm: 0, windKph: 4, humidity: 60 },
      { time: "18:00", tempC: 25, rainMm: 0, windKph: 3, humidity: 64 },
      { time: "21:00", tempC: 21, rainMm: 0, windKph: 2, humidity: 70 },
    ],
  } as Record<string, WeatherPoint[]>,

  soilByField: {
    p1: [
      { id: "sr1", fieldId: "p1", time: "Mon", moisturePct: 24, ph: 6.4, ec: 1.1 },
      { id: "sr2", fieldId: "p1", time: "Tue", moisturePct: 28, ph: 6.6, ec: 1.2 },
      { id: "sr3", fieldId: "p1", time: "Wed", moisturePct: 26, ph: 6.5, ec: 1.1 },
      { id: "sr4", fieldId: "p1", time: "Thu", moisturePct: 30, ph: 6.7, ec: 1.3 },
      { id: "sr5", fieldId: "p1", time: "Fri", moisturePct: 33, ph: 6.6, ec: 1.2 },
      { id: "sr6", fieldId: "p1", time: "Sat", moisturePct: 29, ph: 6.5, ec: 1.2 },
      { id: "sr7", fieldId: "p1", time: "Sun", moisturePct: 31, ph: 6.6, ec: 1.2 },
    ],
  } as Record<string, SoilReading[]>,

  irrigation: [
    { id: "ir1", fieldId: "p1", date: "2026-01-24", method: "Manual", liters: 850, durationMin: 55, note: "Evening irrigation" },
    { id: "ir2", fieldId: "p1", date: "2026-01-27", method: "Manual", liters: 780, durationMin: 50, note: "Pre-heatwave top-up" },
    { id: "ir3", fieldId: "p2", date: "2026-01-26", method: "Sprinkler", liters: 1320, durationMin: 70 },
    { id: "ir4", fieldId: "p3", date: "2026-01-28", method: "Drip", liters: 420, durationMin: 35, note: "Morning cycle" },
  ] satisfies IrrigationEvent[],

  pestDisease: [
    {
      id: "pd1",
      fieldId: "p1",
      date: "2026-01-23",
      type: "Pest",
      title: "Fall armyworm scouting",
      severity: "Medium",
      description: "Spotted leaf damage on ~6% of plants near the western edge. Consider targeted control after rain window.",
      photoName: "armyworm.jpg",
    },
    {
      id: "pd2",
      fieldId: "p3",
      date: "2026-01-26",
      type: "Disease",
      title: "Early blight risk",
      severity: "Low",
      description: "Humidity remained above 70% overnight. No lesions observed yet. Increase ventilation and monitor lower leaves.",
      photoName: "blight.jpg",
    },
  ] satisfies PestDiseaseLog[],

  yields: [
    { id: "y1", fieldId: "p2", season: "2025 Short Rains", harvestedOn: "2025-12-18", yieldKg: 1850, grade: "A", note: "Good grain weight." },
    { id: "y2", fieldId: "p1", season: "2025 Long Rains", harvestedOn: "2025-08-30", yieldKg: 2470, grade: "B", note: "Late rain reduced drying window." },
  ] satisfies YieldRecord[],

  notifications: [
    {
      id: "n1",
      createdAt: "2026-01-30T06:00:00.000Z",
      level: "warning",
      title: "Rain window incoming",
      description: "East Plot shows 4mm forecast at 15:00. Delay foliar spray and plan irrigation accordingly.",
      related: { fieldId: "p2", farmId: "f1" },
      read: false,
    },
    {
      id: "n2",
      createdAt: "2026-01-30T05:20:00.000Z",
      level: "info",
      title: "Irrigation reminder",
      description: "North Field moisture trending low. Consider a top-up tonight to stay within target range.",
      related: { fieldId: "p1", farmId: "f1" },
      read: false,
    },
    {
      id: "n3",
      createdAt: "2026-01-29T18:40:00.000Z",
      level: "critical",
      title: "Greenhouse sensor attention",
      description: "Greenhouse 2 battery at 41%. Recharge within 48 hours to prevent data gaps.",
      related: { fieldId: "p3", farmId: "f2" },
      read: true,
    },
  ] satisfies Notification[],
};
