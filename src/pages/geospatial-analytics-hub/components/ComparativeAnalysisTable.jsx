import React, { useState, useMemo, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ComparativeAnalysisTable = ({ onDistrictSelect, stressData = [] }) => {
  const [sortConfig, setSortConfig] = useState({
    key: 'stress_index',
    direction: 'desc'
  });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // 🔁 RESET PAGE WHEN DATA CHANGES
  useEffect(() => {
    setCurrentPage(1);
  }, [stressData]);

  // 🔥 LIVE + DUMMY MERGED DATA
  const tableData = useMemo(() => {
    if (!stressData || stressData.length === 0) return [];

    return stressData.map((d, index) => ({
      id: `${d.state}-${d.district}-${index}`,
      district: d.district,
      state: d.state,
       

       lat: d.lat,
       lng: d.lng,
      // 🔥 LIVE
      stress_index: Number(d.stress_index),
      risk_level: d.risk_level,

      // 🟡 TEMP DUMMY (future API)
      enrollmentRate: Number((88 + Math.random() * 8).toFixed(1)),
      updateFrequency: Math.floor(12000 + Math.random() * 3000),
      biometricUpdates: Math.floor(7000 + Math.random() * 2000),
      performance: Number((85 + Math.random() * 10).toFixed(1)),
      centers: Math.floor(30 + Math.random() * 15),
    }));
  }, [stressData]);

  const handleSort = (key) => {
    setSortConfig({
      key,
      direction:
        sortConfig.key === key && sortConfig.direction === 'asc'
          ? 'desc'
          : 'asc'
    });
  };

  const sortedData = useMemo(() => {
    return [...tableData].sort((a, b) => {
      if (sortConfig.direction === 'asc') {
        return a[sortConfig.key] > b[sortConfig.key] ? 1 : -1;
      }
      return a[sortConfig.key] < b[sortConfig.key] ? 1 : -1;
    });
  }, [tableData, sortConfig]);

  const paginatedData = sortedData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) {
      return <Icon name="ChevronsUpDown" size={14} />;
    }
    return sortConfig.direction === 'asc'
      ? <Icon name="ChevronUp" size={14} />
      : <Icon name="ChevronDown" size={14} />;
  };

  const stressColor = (value) => {
    if (value >= 70) return 'text-red-600';
    if (value >= 40) return 'text-orange-500';
    return 'text-green-600';
  };

  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-base">
          Cross-District Benchmarking (Stress Index)
        </h3>
      </div>

      {/* ❗ EMPTY STATE */}
      {tableData.length === 0 ? (
        <div className="p-8 text-center text-muted-foreground">
          No Stress Index data available
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted">
                <tr>
                  <th className="px-4 py-3 text-left">
                    <button onClick={() => handleSort('district')} className="flex items-center gap-2">
                      District <SortIcon columnKey="district" />
                    </button>
                  </th>
                  <th className="px-4 py-3 text-left">
                    <button onClick={() => handleSort('state')} className="flex items-center gap-2">
                      State <SortIcon columnKey="state" />
                    </button>
                  </th>
                  <th className="px-4 py-3 text-right">
                    <button onClick={() => handleSort('stress_index')} className="flex items-center gap-2 ml-auto">
                      Stress Index <SortIcon columnKey="stress_index" />
                    </button>
                  </th>
                  <th className="px-4 py-3 text-right">Enrollment %</th>
                  <th className="px-4 py-3 text-right">Biometric</th>
                  <th className="px-4 py-3 text-right">Performance</th>
                  <th className="px-4 py-3 text-center">Action</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border">
                {paginatedData.map((row) => (
                  <tr key={row.id} className="hover:bg-muted/50">
                    <td className="px-4 py-3 font-medium">{row.district}</td>
                    <td className="px-4 py-3 text-muted-foreground">{row.state}</td>

                    <td className="px-4 py-3 text-right">
                      <div className={`font-bold ${stressColor(row.stress_index)}`}>
                        {row.stress_index.toFixed(1)}
                      </div>
                      <div className="text-xs">{row.risk_level}</div>
                    </td>

                    <td className="px-4 py-3 text-right">{row.enrollmentRate}%</td>
                    <td className="px-4 py-3 text-right">{row.biometricUpdates}</td>
                    <td className="px-4 py-3 text-right">{row.performance}%</td>

                    <td className="px-4 py-3 text-center">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onDistrictSelect(row)}
                      >
                        <Icon name="MapPin" size={16} />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* ✅ PAGINATION */}
          <div className="p-4 border-t border-border flex justify-between items-center text-sm">
            <span>
              Showing {(currentPage - 1) * itemsPerPage + 1}–
              {Math.min(currentPage * itemsPerPage, sortedData.length)} of {sortedData.length}
            </span>

            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                Prev
              </Button>
              <Button
                size="sm"
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default ComparativeAnalysisTable;
