import {InvestigationResponsibilities} from '../components/InvestigationResponsibilities';
import {FileUploader} from '../components/FileUploader';

export const AssignResponsibilities = () => {
  return (
    <div className="p-6 min-h-screen bg-[#eef6f0]">
      <h4 className="text-xl font-semibold mb-2">Welcome back, John</h4>
      <h5 className="text-lg font-medium mb-4">Assign Responsibilities & Upload Docs</h5>

      <div className="mb-6">
        <InvestigationResponsibilities />
      </div>

      <div>
        <FileUploader />
      </div>

      <div className="flex justify-between mt-6">
        <button className="border border-green-600 text-green-600 px-4 py-2 rounded hover:bg-green-50">Back</button>
        <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Continue</button>
      </div>
    </div>
  );
};