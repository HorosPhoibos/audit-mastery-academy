import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  BookOpenCheck,
  BookMarked,
  Scale,
  FolderKanban,
  ShieldAlert,
  Compass,
  CornerDownLeft,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { ACCOUNTS_PLAYBOOK } from '../../data/accountsData';
import { GLOSSARY_TERMS } from '../../data/glossaryData';
import { SA_GROUPS, PSAK_KEY_AUDIT } from '../../data/standardsData';
import { SAMPLE_WORKPAPERS } from '../../data/workpaperData';
import { SYLLABUS_MODULES } from '../../data/syllabusData';
import { FINANCIAL_SHENANIGANS, AUDIT_SCANDALS_LESSAMBO } from '../../data/forensicsData';
import { INDUSTRY_PLAYBOOKS } from '../../data/industryData';
import { KAP_SERVICES_MATRIX, OCI_MASTER_MATRIX } from '../../data/otherServicesData';

export default function CommandPalette() {
  const { searchOpen, setSearchOpen, navigate } = useApp();
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const index = useMemo(() => {
    const items = [];

    ACCOUNTS_PLAYBOOK.forEach((a) => {
      items.push({
        id: `acc-${a.id}`,
        type: 'Akun & Prosedur',
        code: a.kkpIndex,
        title: `${a.name} (${a.english})`,
        sub: `${a.category} · ${a.standards.join(', ')}`,
        keywords: `${a.kkpIndex} ${a.name} ${a.english} ${a.standards.join(' ')} ${a.assertions.join(' ')} ${a.quickSteps.join(' ')}`,
        icon: BookOpenCheck,
        action: () => navigate('accounts', { accountId: a.id }),
      });
    });

    Object.values(SAMPLE_WORKPAPERS).forEach((wp) => {
      items.push({
        id: `wp-${wp.index}`,
        type: 'KKP Lead Schedule',
        code: wp.index,
        title: wp.title,
        sub: wp.saRef,
        keywords: `${wp.index} ${wp.title} ${wp.saRef} ${wp.conclusion}`,
        icon: FolderKanban,
        action: () => navigate('workpapers', { workpaperId: wp.index }),
      });
    });

    GLOSSARY_TERMS.forEach((g) => {
      items.push({
        id: `gloss-${g.id}`,
        type: 'Glosarium',
        code: g.standard,
        title: `${g.term} — ${g.indo}`,
        sub: g.short,
        keywords: `${g.term} ${g.indo} ${g.standard} ${g.short} ${g.deep}`,
        icon: BookMarked,
        action: () => navigate('glossary', { glossaryId: g.id }),
      });
    });

    SA_GROUPS.forEach((grp) => {
      grp.items.forEach((sa) => {
        items.push({
          id: `sa-${sa.code}`,
          type: 'Standar Audit (SA)',
          code: sa.code,
          title: sa.title,
          sub: sa.focus,
          keywords: `${sa.code} ${sa.title} ${sa.focus}`,
          icon: Scale,
          action: () => navigate('standards'),
        });
      });
    });

    PSAK_KEY_AUDIT.forEach((p) => {
      items.push({
        id: `psak-${p.psak}`,
        type: 'SAK Online (PSAK 2024+)',
        code: `${p.psak} (${p.old})`,
        title: p.title,
        sub: p.auditFocus,
        keywords: `${p.psak} ${p.old} ${p.ifrs} ${p.title} ${p.auditFocus}`,
        icon: Scale,
        action: () => navigate('standards'),
      });
    });

    [
      ...FINANCIAL_SHENANIGANS.earnings,
      ...FINANCIAL_SHENANIGANS.cashFlow,
      ...FINANCIAL_SHENANIGANS.keyMetrics,
      ...FINANCIAL_SHENANIGANS.acquisition,
    ].forEach((s) => {
      items.push({
        id: `shen-${s.code}`,
        type: 'Financial Shenanigans',
        code: s.code,
        title: s.title,
        sub: s.caughtBy,
        keywords: `${s.code} ${s.title} ${s.gimmick} ${s.caughtBy}`,
        icon: ShieldAlert,
        action: () => navigate('forensics'),
      });
    });

    AUDIT_SCANDALS_LESSAMBO.forEach((sc, i) => {
      items.push({
        id: `scandal-${i}`,
        type: 'Studi Kasus Skandal',
        code: 'Forensik',
        title: sc.company,
        sub: sc.scheme,
        keywords: `${sc.company} ${sc.scheme} ${sc.auditFailure} ${sc.lessonForTA}`,
        icon: ShieldAlert,
        action: () => navigate('forensics'),
      });
    });

    INDUSTRY_PLAYBOOKS.forEach((ind) => {
      items.push({
        id: `ind-${ind.id}`,
        type: 'Panduan Industri',
        code: ind.badge,
        title: ind.name,
        sub: `${ind.category} · ${ind.specialStandards.join(', ')}`,
        keywords: `${ind.name} ${ind.badge} ${ind.notApplicableAccounts.join(' ')} ${ind.specialStandards.join(' ')} ${ind.topRisks.join(' ')}`,
        icon: Compass,
        action: () => navigate('industries'),
      });
    });

    KAP_SERVICES_MATRIX.forEach((srv) => {
      items.push({
        id: `srv-${srv.id}`,
        type: 'Jasa Lain KAP & Big 4',
        code: srv.code,
        title: srv.name,
        sub: `${srv.assurance} · ${srv.output}`,
        keywords: `${srv.code} ${srv.name} ${srv.assurance} ${srv.procedures} ${srv.bestFor} ${srv.trap} Big 4 PwC Deloitte EY KPMG`,
        icon: Compass,
        action: () => navigate('other-services'),
      });
    });

    OCI_MASTER_MATRIX.forEach((o, idx) => {
      items.push({
        id: `oci-${idx}`,
        type: 'Matriks OCI',
        code: o.psak,
        title: `OCI · ${o.item}`,
        sub: o.recycle,
        keywords: `OCI ${o.item} ${o.psak} ${o.recycle} ${o.kkp} ${o.taxRule}`,
        icon: Scale,
        action: () => navigate('other-services'),
      });
    });

    SYLLABUS_MODULES.forEach((m) => {
      items.push({
        id: `mod-${m.id}`,
        type: 'Silabus CPA',
        code: `Modul ${m.number}`,
        title: m.title,
        sub: m.quickSummary,
        keywords: `${m.title} ${m.standards.join(' ')} ${m.kkp.join(' ')} ${m.quickSummary}`,
        icon: Compass,
        action: () => navigate('syllabus'),
      });
    });

    return items;
  }, [navigate]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 12);
    const tokens = q.split(/\s+/);
    const scored = [];
    for (const item of index) {
      const codeLower = item.code.toLowerCase();
      const titleLower = item.title.toLowerCase();
      const hay = `${codeLower} ${titleLower} ${item.sub} ${item.keywords}`.toLowerCase();
      if (!tokens.every((t) => hay.includes(t))) continue;
      let score = 0;
      if (codeLower === q) score += 100;
      else if (codeLower.startsWith(q)) score += 70;
      else if (codeLower.includes(q)) score += 45;
      if (titleLower.includes(q)) score += 30;
      scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 18).map((s) => s.item);
  }, [index, query]);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [searchOpen]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  if (!searchOpen) return null;

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((prev) => Math.min(results.length - 1, prev + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((prev) => Math.max(0, prev - 1));
    } else if (e.key === 'Enter' && results[activeIdx]) {
      e.preventDefault();
      results[activeIdx].action();
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSearchOpen(false);
      }}
    >
      <div className="command-modal" role="dialog" aria-modal="true" aria-label="Pencarian Global AuditMastery">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '14px 18px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Search size={18} style={{ color: 'var(--accent-cobalt)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ketik indeks KKP (D1.Q, D1.N), SA 315, PSAK 115, Kiting, SURL, WorldCom..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              color: 'var(--text-primary)',
              fontSize: 14.5,
              fontFamily: 'inherit',
            }}
          />
          <button
            type="button"
            className="icon-btn"
            style={{ width: 28, height: 28 }}
            onClick={() => setSearchOpen(false)}
            aria-label="Tutup pencarian"
          >
            <X size={15} />
          </button>
        </div>

        <div style={{ maxHeight: '58vh', overflowY: 'auto', padding: 8 }}>
          {results.length === 0 ? (
            <div style={{ padding: '32px 16px', textAlign: 'center', color: 'var(--text-muted)', fontSize: 13.5 }}>
              Tidak ditemukan hasil untuk <strong>"{query}"</strong>. Coba kata kunci seperti <code>D1.Q</code>, <code>SURL</code>, <code>PSAK 201</code>, atau <code>Kiting</code>.
            </div>
          ) : (
            results.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={item.action}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 12,
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    cursor: 'pointer',
                    background: isSelected ? 'var(--accent-cobalt-soft)' : 'transparent',
                    color: 'var(--text-primary)',
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      background: isSelected ? 'var(--accent-cobalt)' : 'var(--bg-surface)',
                      color: isSelected ? '#fff' : 'var(--text-secondary)',
                      display: 'grid',
                      placeItems: 'center',
                      flexShrink: 0,
                      marginTop: 2,
                    }}
                  >
                    <Icon size={15} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '1px 6px',
                          borderRadius: 4,
                          background: 'var(--bg-surface)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--accent-cobalt)',
                        }}
                      >
                        {item.code}
                      </span>
                      <span style={{ fontSize: 13.5, fontWeight: 700 }}>{item.title}</span>
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--text-muted)',
                        marginTop: 2,
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {item.type} · {item.sub}
                    </div>
                  </div>
                  {isSelected && <CornerDownLeft size={14} style={{ color: 'var(--accent-cobalt)', marginTop: 6 }} />}
                </button>
              );
            })
          )}
        </div>

        <div
          style={{
            padding: '9px 16px',
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--bg-surface)',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 6,
            fontSize: 11.5,
            color: 'var(--text-muted)',
          }}
        >
          <span>↑↓ Navigasi · Enter Buka · Esc Tutup</span>
          <span>{index.length} item terindeks (Akun · KKP · SA · PSAK · Glosarium · Forensik)</span>
        </div>
      </div>
    </div>
  );
}
