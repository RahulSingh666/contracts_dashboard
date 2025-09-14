import React, { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import ContractTable from '../components/ContractTable';
import UploadModal from '../components/UploadModal';

export default function Dashboard() {
  const [contracts, setContracts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    setLoading(true);
    fetch('/contracts.json')
      .then(res=> {
        if (!res.ok) throw new Error('Network response not ok');
        return res.json();
      })
      .then(data=>{
        setContracts(data);
        setLoading(false);
      })
      .catch(err=>{
        setError(err.message || 'Failed to load');
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="p-6">
          <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="col-span-2">
              <h1 className="text-xl font-semibold mb-2">Contracts</h1>
              {loading ? <div className="p-6 bg-white border">Loading...</div> :
                error ? <div className="p-6 bg-white border text-red-600">{error}</div> :
                <ContractTable contracts={contracts} />
              }
            </div>
            <div>
              <h2 className="text-lg font-semibold mb-2">Upload</h2>
              <UploadModal />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
