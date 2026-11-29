import React, { useState, useMemo, useEffect } from 'react';
import { Search, BookMarked, Youtube, MessageSquare, FileText, ExternalLink } from 'lucide-react';
import { GLOSSARY_CATEGORIES, GLOSSARY_TERMS } from '../data/glossaryData';
import { CURATED_RESOURCES } from '../data/syllabusData';
import { useApp } from '../context/AppContext';
import DepthBlock from '../components/ui/DepthBlock';

export default function GlossaryPage() {
  const { selectedGlossaryId, setSelectedGlossaryId } = useApp();
  const [tab, setTab] = useState('glossary'); // 'glossary' | 'resources'
  const [cat, setCat] = useState('Semua');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (selectedGlossaryId) {
      setTab('glossary');
      setCat('Semua');
      const el = document.getElementById(`gloss-card-${selectedGlossaryId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [selectedGlossaryId]);

  const filteredTerms = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((g) => {
      if (cat !== 'Semua' && g.category !== cat) return false;
      if (!q) return true;
      return `${g.term} ${g.indo} ${g.standard} ${g.short} ${g.deep} ${g.example}`.toLowerCase().includes(q);
    });
  }, [cat, query]);

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="page-header">
        <span className="eyebrow" style={{ color: 'var(--accent-cobalt)' }}>
          48+ Istilah Audit Wajib + Kurasi YouTube, Reddit, Quora & PDF Standar Resmi
        </span>
        <h1 className="page-title">Glosarium Audit Lengkap & Pustaka Sumber Belajar Global</h1>
        <p className="page-lead">
          Setiap istilah teknis yang diucapkan Senior/Manager di ruang meeting ada di sini — lengkap dengan padanan bahasa Indonesia, rujukan SA/ISA, penjelasan mendalam, dan contoh nyata di klien!
        </p>
      </div>

      {/* Mode Tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn ${tab === 'glossary' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('glossary')}
          >
            <BookMarked size={15} /> Glosarium Audit ({GLOSSARY_TERMS.length} Istilah)
          </button>
          <button
            type="button"
            className={`btn ${tab === 'resources' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setTab('resources')}
          >
            <Youtube size={15} /> YouTube, Reddit, Quora & PDF Resmi
          </button>
        </div>

        {tab === 'glossary' && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 12px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-elevated)',
              minWidth: 0,
              width: '100%',
              maxWidth: 340,
              flex: '1 1 220px',
            }}
          >
            <Search size={15} style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedGlossaryId(null);
              }}
              placeholder="Cari Kiting, SURL, IPE, Vouching, KAM..."
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                color: 'var(--text-primary)',
                fontSize: 13,
                width: '100%',
              }}
            />
          </div>
        )}
      </div>

      {/* TAB 1: GLOSSARY */}
      {tab === 'glossary' && (
        <div style={{ display: 'grid', gap: 16 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {GLOSSARY_CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={`chip ${cat === c ? 'active' : ''}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid-2" style={{ gap: 14 }}>
            {filteredTerms.map((g) => {
              const highlighted = selectedGlossaryId === g.id;
              return (
                <div
                  key={g.id}
                  id={`gloss-card-${g.id}`}
                  className="card"
                  style={{
                    padding: 18,
                    borderColor: highlighted ? 'var(--accent-cobalt)' : undefined,
                    boxShadow: highlighted ? '0 0 0 3px var(--accent-cobalt-soft)' : undefined,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                    <div>
                      <h3 style={{ fontSize: 15.5, fontWeight: 800 }}>{g.term}</h3>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{g.indo}</div>
                    </div>
                    <span className="badge badge-cobalt" style={{ fontFamily: 'var(--font-mono)', flexShrink: 0 }}>
                      {g.standard}
                    </span>
                  </div>

                  <p style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.6, marginBottom: 10 }}>
                    {g.short}
                  </p>

                  <div
                    style={{
                      fontSize: 12,
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface)',
                      color: 'var(--text-secondary)',
                      marginBottom: 8,
                    }}
                  >
                    <strong>Contoh Lapangan:</strong> {g.example}
                  </div>

                  <DepthBlock label="Penjelasan Standar & CPA (Deep Mode)">
                    <p style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{g.deep}</p>
                  </DepthBlock>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: CURATED RESOURCES */}
      {tab === 'resources' && (
        <div style={{ display: 'grid', gap: 20 }}>
          {/* YouTube */}
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 17, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <Youtube size={18} style={{ color: 'var(--accent-crimson)' }} /> Channel YouTube Audit & CPA Terbaik
            </h2>
            <div className="grid-2" style={{ gap: 12 }}>
              {CURATED_RESOURCES.youtube.map((yt) => (
                <a
                  key={yt.name}
                  href={yt.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    textDecoration: 'none',
                    color: 'inherit',
                    padding: 14,
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                    display: 'grid',
                    gap: 5,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                    <strong style={{ fontSize: 14.5 }}>{yt.name}</strong>
                    <span className="badge badge-cobalt">{yt.level}</span>
                  </div>
                  <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--accent-cobalt)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    {yt.handle} <ExternalLink size={12} />
                  </div>
                  <div style={{ fontSize: 12.5, fontWeight: 600 }}>{yt.focus}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{yt.why}</div>
                </a>
              ))}
            </div>
          </div>

          {/* Reddit & Quora */}
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 17, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <MessageSquare size={18} style={{ color: 'var(--accent-gold)' }} /> Komunitas Praktisi (Reddit & Quora)
            </h2>
            <div className="grid-2" style={{ gap: 12 }}>
              {CURATED_RESOURCES.communities.map((cm) => (
                <a
                  key={cm.name}
                  href={cm.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    textDecoration: 'none',
                    color: 'inherit',
                    padding: 14,
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                    display: 'grid',
                    gap: 5,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                    <strong style={{ fontSize: 14.5, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      {cm.name} <ExternalLink size={12} />
                    </strong>
                    <span className="badge badge-gold">{cm.platform}</span>
                  </div>
                  <div style={{ fontSize: 12, fontFamily: 'var(--font-mono)', color: 'var(--accent-cobalt)' }}>{cm.searchTips}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{cm.value}</div>
                </a>
              ))}
            </div>
          </div>

          {/* Free Official PDFs & Standards */}
          <div className="card" style={{ padding: 20 }}>
            <h2 style={{ fontSize: 17, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <FileText size={18} style={{ color: 'var(--accent-emerald)' }} /> PDF Standar Resmi & Panduan Teknis Gratis (IAASB, IAPI, IAI, AICPA, Big 4)
            </h2>
            <div style={{ display: 'grid', gap: 10 }}>
              {CURATED_RESOURCES.pdfs.map((pdf) => (
                <a
                  key={pdf.title}
                  href={pdf.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    textDecoration: 'none',
                    color: 'inherit',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border-subtle)',
                    background: 'var(--bg-surface)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 12,
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: '1 1 220px', minWidth: 0 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      {pdf.title} <ExternalLink size={13} style={{ color: 'var(--accent-cobalt)' }} />
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>{pdf.desc}</div>
                  </div>
                  <span className="badge badge-emerald">{pdf.org}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
