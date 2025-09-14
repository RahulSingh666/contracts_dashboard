import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Topbar from '../components/Topbar';
import Sidebar from '../components/Sidebar';

export default function ContractDetail() {
  const { id } = useParams();
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    setLoading(true);
    fetch('/contracts.json')
      .then(res => res.json())
      .then(data => {
        const found = data.find(c=> c.id === id);
        if (!found) {
          setError('Contract not found');
        } else {
          // add detail fields for demo if not present
          const detail = {...found,
            start: found.start || '2023-01-01',
            clauses: found.clauses || [
              { title: 'Termination', summary: '90 days notice period.', confidence: 0.82 },
              { title: 'Liability Cap', summary: '12 months fees limit.', confidence: 0.87 }
            ],
            insights: found.insights || [
              { risk: 'High', message: 'Liability cap excludes data breach costs.' }
            ],
            evidence: found.evidence || [
              { source: 'Section 12.2', snippet: 'Total liability limited to 12 months fees.', relevance: 0.91 }
            ]
          };
          setContract(detail);
        }
        setLoading(false);
      })
      .catch(err=>{
        setError('Failed to load');
        setLoading(false);
      });
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="p-6 text-red-600">{error}</div>;
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1">
        <Topbar />
        <main className="p-6">
          <h1 className="text-2xl font-semibold mb-4">{contract.name}</h1>
          <div className="bg-white p-4 rounded border mb-4">
            <div><strong>Parties:</strong> {contract.parties}</div>
            <div><strong>Start:</strong> {contract.start}</div>
            <div><strong>Expiry:</strong> {contract.expiry}</div>
            <div><strong>Status:</strong> {contract.status}</div>
            <div><strong>Risk:</strong> {contract.risk}</div>
          </div>

          <h2 className="text-xl font-semibold mb-2">Clauses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            {contract.clauses.map((c, idx)=>(
              <div key={idx} className="p-4 bg-white border rounded">
                <div className="font-semibold">{c.title}</div>
                <div className="text-sm text-gray-600">{c.summary}</div>
                <div className="text-xs mt-2">Confidence: {(c.confidence*100).toFixed(0)}%</div>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-semibold mb-2">AI Insights</h2>
          <div className="space-y-2 mb-4">
            {contract.insights.map((i, idx)=>(
              <div key={idx} className="p-3 bg-white border rounded flex justify-between">
                <div>{i.message}</div>
                <div className="font-semibold">{i.risk}</div>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-semibold mb-2">Evidence</h2>
          <div className="space-y-2">
            {contract.evidence.map((e, idx)=>(
              <div key={idx} className="p-3 bg-white border rounded">
                <div className="text-sm font-semibold">{e.source} — Relevance: {(e.relevance*100).toFixed(0)}%</div>
                <div className="text-sm text-gray-700">{e.snippet}</div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
