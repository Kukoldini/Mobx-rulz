import coldWaterIcon from '../../assets/ColdWaterAreaMeter.svg';
import hotWaterIcon from '../../assets/HotWaterAreaMeter.svg';
import electricityIcon from '../../assets/ElectricityAreaMeter.svg';
import heatIcon from '../../assets/HeatAreaMeter.svg';

export const METER_TYPE_CONFIG = {
  ColdWaterAreaMeter: {
    label: 'ХВС',
    icon: coldWaterIcon,
  },
  HotWaterAreaMeter: {
    label: 'ГВС',
    icon: hotWaterIcon,
  },
  ElectricityAreaMeter: {
    label: 'ЭЛДТ',
    icon: electricityIcon,
  },
  HeatAreaMeter: {
    label: 'ТПЛ',
    icon: heatIcon,
  },
} as const;