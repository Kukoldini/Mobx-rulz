import { formatDate, formatNumber } from "../../../shared/lib";
import { DeleteButton } from "../../../shared/ui/delete-button/DeleteButton";
import type { MeterRow } from "../model/types";
import "./MetersTable.css";
import { Pagination } from "./MetersTablePagination";
import { MeterTypeCell } from "./MeterTypeCell";

type Props = {
  rows: MeterRow[];
  loading: boolean;
  currentPage: number;
  totalPages: number;
  removeMeter: (id: string) => void;
  getMeters: (page: number) => void;
};

export function MetersTable({ rows, loading, currentPage, totalPages, removeMeter, getMeters }: Props) {

  return (
    <div className={`table-wrapper ${loading ? 'loading' : ''}`}>
      
      {loading && (
        <div className="table-overlay">
          <div className="spinner" />
        </div>
      )}

      <table className="meters-table">

        <colgroup>
          <col style={{ width: '48px' }} />
          <col style={{ width: '120px' }} />
          <col style={{ width: '160px' }} />
          <col style={{ width: '128px' }} />
          <col style={{ width: '146px' }} />
          <col />
          <col />
          <col style={{ width: '64px' }} />
        </colgroup>

        <thead>
          <tr>
            <th>№</th>
            <th>Тип</th>
            <th>Дата установки</th>
            <th>Автоматический</th>
            <th>Текущие показания</th>
            <th>Адрес</th>
            <th>Примечание</th>
            <th></th>
          </tr>
        </thead>

        <tbody>
          {rows.map((m, i) => (
            <tr key={m.id}>
              <td>{i + 1}</td>
              <td>
                <MeterTypeCell type={m.type} />
              </td>
              <td>{formatDate(m.installationDate)}</td>
              <td>{m.isAutomatic ? 'Да' : 'Нет'}</td>
              <td>{formatNumber(m.initialValues[0])}</td>
              <td>{m.address}</td>
              <td>{m.description}</td>
              <td className="actions">
                <DeleteButton onClick={() => removeMeter(m.id)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination
        current={currentPage}
        total={totalPages}
        onChange={getMeters}
      />
    </div>
  );
}