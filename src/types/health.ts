import type { z } from "zod";
import type { healthSheetSchema, healthStaffItemSchema } from "@/lib/healthSchemas";
export type HealthSheet = z.infer<typeof healthSheetSchema>;
export type HealthStaffItem = z.infer<typeof healthStaffItemSchema>;
export type { HealthFormValues } from "@/lib/healthSchemas";
