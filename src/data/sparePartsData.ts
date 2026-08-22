import { privateCarsDatabase, CarBrandItem } from "./privateCarsData";
import { heavyTrucksDatabase } from "./heavyTrucksData";
import { motorcyclesDatabase } from "./motorcyclesData";

// ملف قطع الغيار يجمع كافة الفئات (السيارات، الشاحنات، والدراجات) في قاعدة بيانات واحدة
export const sparePartsDatabase: Record<string, CarBrandItem> = {
  ...privateCarsDatabase,
  ...heavyTrucksDatabase,
  ...motorcyclesDatabase,
};