import { action, makeObservable, observable } from "mobx";
import { deleteMeter, fetchMeters } from "../../shared/api/meters";
import { fetchAreas } from "../../shared/api/area";
import type { Meter, MeterType } from "../../entities/meters/model";
import type { IAreaApiResponse, IMeterApiResponse } from "../../shared/api/types";
import type { Area } from "../../entities/areas/model";

class CounterStore {
  count: number = 0;
  meters: Meter[] = [];
  areasMap = new Map<string, Area>();
  loading: boolean = false;
  currentPage: number = 1;
  limit: number = 20;
  totalPages: number = 0;

  private initialized = false;

  increment = (value: number) => {
    this.count += value;
  }

  getMeters = async (page: number) => {
    if (this.initialized && page === this.currentPage) return;

    this.loading = true;

    try {

      this.currentPage = page;
      this.initialized = true;
      const offset = (page - 1) * this.limit;
      
      const metersResponse = await fetchMeters(this.limit, offset);
      this.meters = this.normalizeMeters(metersResponse.data?.results ?? []);
      
      this.totalPages = Math.ceil(metersResponse.data?.count / this.limit);

      const ids = this.extractAreaIds(this.meters);
      const areasResponse = await fetchAreas(ids);
      const areas = this.normalizeAreas(areasResponse.data?.results);

      this.areasMap.clear();
      areas.forEach((a: Area) => {
        this.areasMap.set(a.id, a);
      });


    } finally {
      this.loading = false;
    }
  }

  removeMeter = async (id: string) => {
    this.loading = true;

    try {
      
      await deleteMeter(id);
      await this.getMeters(this.currentPage);

    } finally {
      this.loading = false;
    }
  }


  //вычисляемое computed-свойство для кэщирования
  get rows() {
    return this.meters.map(m => {
      const area = this.areasMap.get(m.areaId);

      return {
        ...m,
        address: this.formatArea(area),
      };
    });
  }

  //========================== helpers =======================

  private extractAreaIds(meters: Meter[]) {
    return [...new Set(meters.map(m => m.areaId))];
  }

  private normalizeMeters(rawMeters: IMeterApiResponse[]): Meter[] {
    return rawMeters.map((m: IMeterApiResponse) => ({
      id: m.id,
      type: m._type[0] as MeterType,
      areaId: m.area.id,
      isAutomatic: m.is_automatic,
      description: m.description,
      installationDate: m.installation_date,
      initialValues: m.initial_values,
      serialNumber: m.serial_number,
    }));
  }

  private normalizeAreas(raw: IAreaApiResponse[]): Area[] {
    return raw.map(a => ({
      id: a.id,
      number: a.number,
      flatNumber: a.str_number_full,
      fullAddress: a.house.address,
      houseId: a.house.id,
    }));
  }

  private formatArea(area?: Area) {
    if (!area) return '';

    return `${area.fullAddress}, ${area.flatNumber}`;
  }

  //==========================================================

  constructor() {
    makeObservable(this, {
      count: observable,
      meters: observable,
      loading: observable,
      
      increment: action,
      getMeters: action
    })
  }

} 

export default new CounterStore();