import React, { useState } from 'react';
import { Archive, Download, Search } from 'lucide-react';
import { ARCHIVE_RECORDS } from '../../data/mockData';

const statusColor = { ARCHIVED: 'var(--text-dim)', INDEXED: 'var(--accent-cyan)' };

export default function ArchivePanel() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const records = ARCHIVE_RECORDS.filter(r =>
    r.op.toLowerCase().includes(query.toLowerCase()) || r.id.includes(query.toUpperCase())
  );

  return (
    <div className="panel" style={{ width: '100%' }}>
      <div className="panel-hdr">
        <Archive size={13} style={{ color: 'var(--accent-cyan)' }} />
        DATA ARCHIVE
        <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'var(--text-dim)' }}>
          {ARCHIVE_RECORDS.length} RECORDS
        </span>
      </div>

      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 10 }}>
        <Search size={11} style={{ position: 'absolute', left: 8, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)', pointerEvents: 'none' }} />
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="SEARCH ARCHIVES..."
          style={{
            width: '100%', padding: '6px 10px 6px 26px',
            background: 'rgba(0,229,255,0.04)',
            border: '1px solid rgba(0,229,255,0.12)',
            color: 'var(--text-main)', fontSize: 11,
            outline: 'none', borderRadius: 2,
          }}
        />
      </div>

      {/* Table */}
      <div style={{ overflow: 'auto', maxHeight: 220 }}>
        <table className="archive-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>DATE</th>
              <th>OPERATION</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r.id} onClick={() => setSelected(r)} style={{ cursor: 'pointer' }}>
                <td style={{ color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>{r.id}</td>
                <td style={{ color: 'var(--text-dim)' }}>{r.date}</td>
                <td style={{ color: selected?.id === r.id ? 'white' : 'var(--text-main)' }}>{r.op}</td>
                <td><span style={{ color: statusColor[r.status], fontSize: 9 }}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Selected detail */}
      {selected && (
        <div style={{ marginTop: 10, padding: 10, background: 'rgba(0,229,255,0.04)', border: '1px solid rgba(0,229,255,0.15)', borderRadius: 2 }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent-cyan)', marginBottom: 6 }}>{selected.id} — {selected.op}</div>
          <div className="stat-row"><span className="lbl">DATE</span><span className="val">{selected.date}</span></div>
          <div className="stat-row"><span className="lbl">SIZE</span><span className="val">{selected.size}</span></div>
          <div className="stat-row"><span className="lbl">STATUS</span><span className="val" style={{ color: statusColor[selected.status] }}>{selected.status}</span></div>
          <button className="btn btn-cyan" style={{ marginTop: 10, width: '100%', justifyContent: 'center' }}>
            <Download size={11} /> DECRYPT & DOWNLOAD
          </button>
        </div>
      )}
    </div>
  );
}
