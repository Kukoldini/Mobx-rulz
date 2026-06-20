import type { MeterType } from "../../../entities/meters/model";

export interface MeterRow {
  id: string;
  type: MeterType;
  installationDate: string;
  isAutomatic: boolean | null;
  initialValues: number[];
  address: string;
  description: string;
}