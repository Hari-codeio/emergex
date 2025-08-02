import { useState } from 'react';

export const InvestigationResponsibilities = () => {
  const [rcaChecked, setRcaChecked] = useState(true);
  const [capaChecked, setCapaChecked] = useState(true);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h6 className="font-semibold mb-1">Investigation Responsibilities</h6>
      <p className="text-sm text-gray-500 mb-3">Only support .jpg, .png and .zip file types</p>

      <div className="flex items-center mb-2">
        <input
          type="checkbox"
          checked={rcaChecked}
          onChange={() => setRcaChecked(!rcaChecked)}
          className="mr-3"/>
        <span className="font-medium">Root Cause Analysis (RCA)</span>
      </div>

      <div className="flex items-center mb-2">
        <input
          type="checkbox"
          checked={capaChecked}
          onChange={() => setCapaChecked(!capaChecked)}
          className="mr-3"/>
        <span className="font-medium">Corrective & Preventive Actions (CAPA)</span>
      </div>
    </div>
  );
};

