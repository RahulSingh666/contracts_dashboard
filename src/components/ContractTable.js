import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';

export default function ContractTable({ contracts }) {
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [riskFilter, setRiskFilter] = useState('All');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = useMemo(()=> {
    let res = contracts;
    if (query) res = res.filter(c=> c.name.toLowerCase().includes(query.toLowerCase()) || c.parties.toLowerCase().includes(query.toLowerCase()));
    if (statusFilter !== 'All') res = res.filter(c=> c.status === statusFilter);
    if (riskFilter !== 'All') res = res.filter(c=> c.risk === riskFilter);
    return res;
  }, [contracts, query, statusFilter, riskFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paged = filtered.slice((page-1)*perPage, page*perPage);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <input placeholder="Search by name or parties" value={query} onChange={e=>setQuery(e.target.value)} className="border px-3 py-2 rounded" />
          <select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)} className="border px-2 py-2 rounded">
            <option>All</option>
            <option>Active</option>
            <option>Expired</option>
            <option>Renewal Due</option>
          </select>
          <select value={riskFilter} onChange={e=>setRiskFilter(e.target.value)} className="border px-2 py-2 rounded">
            <option>All</option>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
        <Link to="#upload" className="bg-green-600 text-white px-3 py-2 rounded">Upload Contract</Link>
      </div>

      <div className="bg-white border rounded">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3">Contract Name</th>
              <th className="px-4 py-3">Parties</th>
              <th className="px-4 py-3">Expiry</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Risk</th>
            </tr>
          </thead>
          <tbody>
            {paged.map(c=>(
              <tr key={c.id} className="border-t">
                <td className="px-4 py-3"><Link to={`/contracts/${c.id}`} className="text-blue-600">{c.name}</Link></td>
                <td className="px-4 py-3">{c.parties}</td>
                <td className="px-4 py-3">{c.expiry}</td>
                <td className="px-4 py-3">{c.status}</td>
                <td className="px-4 py-3">{c.risk}</td>
              </tr>
            ))}
            {paged.length===0 && <tr><td colSpan="5" className="p-6 text-center">No contracts found</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div>Showing {Math.min(filtered.length, (page)*perPage)} of {filtered.length}</div>
        <div className="space-x-2">
          <button onClick={()=>setPage(p=>Math.max(1,p-1))} className="px-3 py-1 border rounded">Prev</button>
          <span>Page {page} / {totalPages}</span>
          <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} className="px-3 py-1 border rounded">Next</button>
        </div>
      </div>
    </div>
  );
}
