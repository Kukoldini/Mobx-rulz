export type MeterType = 'ColdWaterAreaMeter' | 'HotWaterAreaMeter' | 'ElectricityAreaMeter' | 'HeatAreaMeter';

export interface Meter {
  id: string;
  type: MeterType;
  areaId: string;
  isAutomatic: boolean | null;
  description: string;
  installationDate: string;
  initialValues: number[];
  serialNumber: string;
}