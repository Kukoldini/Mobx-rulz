import { METER_TYPE_CONFIG } from "../../../entities/meters/MeterTypeConfig";
import type { MeterType } from "../../../entities/meters/model";

type Props = {
  type: MeterType;
};

export function MeterTypeCell({ type }: Props) {
  const config = METER_TYPE_CONFIG[type];

  return (
    <div className="meter-type">
      <img className="meter-img" src={config.icon} alt="" />
      <span className="meter-label">{config.label}</span>
    </div>
  );
}