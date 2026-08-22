import { privateCarsDatabase, CarBrandItem, CarModelItem } from "./privateCarsData";
import { heavyTrucksDatabase } from "./heavyTrucksData";
import { motorcyclesDatabase } from "./motorcyclesData";
import { sparePartsDatabase } from "./sparePartsData";

export type { CarBrandItem, CarModelItem };

export const defaultEngineSizes = [
  "1.0L", "1.2L", "1.4L", "1.5L", "1.6L", "1.8L", 
  "2.0L", "2.4L", "2.5L", "3.0L", "3.5L", "4.0L+", "تيربو / كهرباء"
];

export { privateCarsDatabase, heavyTrucksDatabase, motorcyclesDatabase, sparePartsDatabase };

// قاعدة البيانات العامة
export const carDatabase: Record<string, CarBrandItem> = {
  ...sparePartsDatabase,
};