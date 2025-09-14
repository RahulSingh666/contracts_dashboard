import React, { useState } from 'react';

export default function UploadModal() {
  const [files, setFiles] = useState([]);
  const [statusMap, setStatusMap] = useState({});

  const handleFiles = (e) => {
    const list = Array.from(e.target.files || []);
    const newFiles = list.map(f=>f.name);
    setFiles(prev=>[...prev, ...newFiles]);
    newFiles.forEach((name, idx)=> simulateUpload(name));
  };

  const simulateUpload = (name) => {
    setStatusMap(s=> ({...s, [name]: 'Uploading'}));
    setTimeout(()=>{
      // random success or error
      const ok = Math.random() > 0.1;
      setStatusMap(s=> ({...s, [name]: ok ? 'Success' : 'Error'}));
    }, 1000 + Math.random()*2000);
  };

  return (
    <div className="p-4 bg-white border rounded">
      <label className="block p-6 border-dashed border-2 rounded text-center cursor-pointer">
        <input type="file" multiple className="hidden" onChange={handleFiles} />
        Drag & drop or click to browse files
      </label>
      <div className="mt-4">
        {files.map(f=>(
          <div key={f} className="flex items-center justify-between border-b py-2">
            <div>{f}</div>
            <div>{statusMap[f] || 'Queued'}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
