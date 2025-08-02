import { useState } from 'react';
import { handleFileChange, handleDrop, removeFile } from '../Handlers';

export const FileUploader = () => {
  const [files, setFiles] = useState<File[]>([]);

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="font-semibold mb-1">File Upload</h3>
      <p className="text-sm text-gray-500 mb-2">Only support .jpg, .png and .zip file types</p>

      <div
        onDrop={(event) => handleDrop(event, setFiles)}
        onDragOver={(event) => event.preventDefault()}
        className="border border-dashed border-green-600 rounded-lg p-6 text-center bg-green-50 cursor-pointer mb-4">
        <div>📁 Drag your file(s) here to start uploading</div>
        <div className="my-2 text-gray-500">OR</div>
        <label
          className="inline-block px-4 py-2 bg-green-600 text-white text-sm font-medium rounded cursor-pointer hover:bg-green-700 transition">
          Browse files
          <input
            type="file"
            multiple
            onChange={(event) => handleFileChange(event, setFiles)}
            className="hidden"
          />
        </label>
      </div>

      <ul className="space-y-2">
        {files.map((file, idx) => (
          <li
            key={idx}
            className="flex justify-between items-center px-4 py-2 bg-gray-100 rounded">
            {file.name}
            <button
              onClick={() => removeFile(idx, setFiles)}
              className="text-red-600 hover:text-red-800">
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};
