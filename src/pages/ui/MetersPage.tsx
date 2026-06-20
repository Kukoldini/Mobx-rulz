import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import counterStore from '../../app/store/MeterStore'
import { MetersTable } from '../../widgets/meters-table/ui/MetersTable';

export const MetersPage = observer(() => {

  const { 
    rows, 
    loading,
    currentPage,
    totalPages,

    removeMeter, 
    getMeters
  } = counterStore;

  useEffect(() => {
    counterStore.getMeters(1);
  }, []);

  return (
    <div>
      <MetersTable 
        rows={rows} 
        loading={loading} 
        currentPage={currentPage}
        totalPages={totalPages}

        removeMeter={removeMeter}
        getMeters={ getMeters }
      />
    </div>
  );
});