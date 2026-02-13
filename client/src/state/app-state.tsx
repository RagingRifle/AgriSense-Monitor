import * as React from "react";
import { demo, type Farm, type Field, type CropProfile, type IrrigationEvent, type PestDiseaseLog, type YieldRecord, type Notification } from "@/state/demo-data";

export type AppState = {
  farms: Farm[];
  fields: Field[];
  crops: CropProfile[];
  irrigation: IrrigationEvent[];
  pestDisease: PestDiseaseLog[];
  yields: YieldRecord[];
  notifications: Notification[];

  activeFarmId: string;
  activeFieldId: string;

  setActiveFarm: (farmId: string) => void;
  setActiveField: (fieldId: string) => void;

  addFarm: (farm: Omit<Farm, "id">) => void;
  updateFarm: (id: string, farm: Partial<Farm>) => void;
  addField: (field: Omit<Field, "id">) => void;
  updateField: (id: string, field: Partial<Field>) => void;
  addIrrigation: (event: Omit<IrrigationEvent, "id">) => void;
  addPestDisease: (log: Omit<PestDiseaseLog, "id">) => void;
  addYield: (record: Omit<YieldRecord, "id">) => void;
  markNotificationRead: (id: string) => void;
};

const AppStateContext = React.createContext<AppState | null>(null);

function uid(prefix: string) {
  return `${prefix}_${Math.random().toString(16).slice(2)}_${Date.now().toString(16)}`;
}

export function AppStateProvider(props: { children: React.ReactNode }) {
  const [farms, setFarms] = React.useState<Farm[]>(demo.farms);
  const [fields, setFields] = React.useState<Field[]>(demo.fields);
  const [crops] = React.useState<CropProfile[]>(demo.crops);

  const [irrigation, setIrrigation] = React.useState<IrrigationEvent[]>(demo.irrigation);
  const [pestDisease, setPestDisease] = React.useState<PestDiseaseLog[]>(demo.pestDisease);
  const [yields, setYields] = React.useState<YieldRecord[]>(demo.yields);
  const [notifications, setNotifications] = React.useState<Notification[]>(demo.notifications);

  const [activeFarmId, setActiveFarmId] = React.useState(farms[0]?.id ?? "");
  const initialField = React.useMemo(() => fields.find((f) => f.farmId === (farms[0]?.id ?? "")) ?? fields[0], [fields, farms]);
  const [activeFieldId, setActiveFieldId] = React.useState(initialField?.id ?? "");

  const setActiveFarm = React.useCallback(
    (farmId: string) => {
      setActiveFarmId(farmId);
      const firstField = fields.find((f) => f.farmId === farmId) ?? fields[0];
      if (firstField) setActiveFieldId(firstField.id);
    },
    [fields],
  );

  const setActiveField = React.useCallback((fieldId: string) => setActiveFieldId(fieldId), []);

  const addFarm = React.useCallback((farm: Omit<Farm, "id">) => {
    const newFarm = { ...farm, id: uid("f") };
    setFarms(prev => [...prev, newFarm]);
  }, []);

  const updateFarm = React.useCallback((id: string, updates: Partial<Farm>) => {
    setFarms(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  }, []);

  const addField = React.useCallback((field: Omit<Field, "id">) => {
    const newField = { ...field, id: uid("p") };
    setFields(prev => [...prev, newField]);
  }, []);

  const updateField = React.useCallback((id: string, updates: Partial<Field>) => {
    setFields(prev => prev.map(f => f.id === id ? { ...f, ...updates } : f));
  }, []);

  const addIrrigation = React.useCallback((event: Omit<IrrigationEvent, "id">) => {
    setIrrigation((prev) => [{ ...event, id: uid("ir") }, ...prev]);
    setNotifications((prev) => [
      {
        id: uid("n"),
        createdAt: new Date().toISOString(),
        level: "info",
        title: "Irrigation logged",
        description: `${event.liters.toLocaleString()} L (${event.method}) recorded for ${event.date}.`,
        related: { fieldId: event.fieldId },
        read: false,
      },
      ...prev,
    ]);
  }, []);

  const addPestDisease = React.useCallback((log: Omit<PestDiseaseLog, "id">) => {
    setPestDisease((prev) => [{ ...log, id: uid("pd") }, ...prev]);
    setNotifications((prev) => [
      {
        id: uid("n"),
        createdAt: new Date().toISOString(),
        level: log.severity === "High" ? "critical" : log.severity === "Medium" ? "warning" : "info",
        title: `${log.type} logged: ${log.title}`,
        description: log.description,
        related: { fieldId: log.fieldId },
        read: false,
      },
      ...prev,
    ]);
  }, []);

  const addYield = React.useCallback((record: Omit<YieldRecord, "id">) => {
    setYields((prev) => [{ ...record, id: uid("y") }, ...prev]);
    setNotifications((prev) => [
      {
        id: uid("n"),
        createdAt: new Date().toISOString(),
        level: "info",
        title: "Yield recorded",
        description: `${record.yieldKg.toLocaleString()} kg recorded for season ${record.season}.`,
        related: { fieldId: record.fieldId },
        read: false,
      },
      ...prev,
    ]);
  }, []);

  const markNotificationRead = React.useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const value = React.useMemo<AppState>(
    () => ({
      farms,
      fields,
      crops,
      irrigation,
      pestDisease,
      yields,
      notifications,
      activeFarmId,
      activeFieldId,
      setActiveFarm,
      setActiveField,
      addFarm,
      updateFarm,
      addField,
      updateField,
      addIrrigation,
      addPestDisease,
      addYield,
      markNotificationRead,
    }),
    [
      farms,
      fields,
      crops,
      irrigation,
      pestDisease,
      yields,
      notifications,
      activeFarmId,
      activeFieldId,
      setActiveFarm,
      setActiveField,
      addFarm,
      updateFarm,
      addField,
      updateField,
      addIrrigation,
      addPestDisease,
      addYield,
      markNotificationRead,
    ],
  );

  return <AppStateContext.Provider value={value}>{props.children}</AppStateContext.Provider>;
}

export function useAppState() {
  const ctx = React.useContext(AppStateContext);
  if (!ctx) throw new Error("useAppState must be used within AppStateProvider");
  return ctx;
}

export function useActiveFarm() {
  const { farms, activeFarmId } = useAppState();
  return farms.find((f) => f.id === activeFarmId) ?? farms[0];
}

export function useActiveField() {
  const { fields, activeFieldId } = useAppState();
  return fields.find((f) => f.id === activeFieldId) ?? fields[0];
}

export function useCropById(id: string) {
  const { crops } = useAppState();
  return crops.find((c) => c.id === id);
}
