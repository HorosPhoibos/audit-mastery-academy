import React, { useState, useEffect, useRef } from 'react';
import { Scale, ArrowUpRight, X } from 'lucide-react';
import { extractStandardsFromText } from '../../data/standardsData';
import { useApp } from '../../context/AppContext';

const CARD_WIDTH = 360;

function getTokenNearPoint(clientX, clientY) {
  let node = null;
  let offset = 0;

  if (document.caretPositionFromPoint) {
    const pos = document.caretPositionFromPoint(clientX, clientY);
    if (pos) {
      node = pos.offsetNode;
      offset = pos.offset;
    }
  } else if (document.caretRangeFromPoint) {
    const range = document.caretRangeFromPoint(clientX, clientY);
    if (range) {
      node = range.startContainer;
      offset = range.startOffset;
    }
  }

  if (!node || node.nodeType !== Node.TEXT_NODE) return [];
  const text = node.textContent || '';
  if (!text) return [];

  // Check a narrow window right around the cursor so we only trigger when cursor is actually on the standard code
  const start = Math.max(0, offset - 12);
  const end = Math.min(text.length, offset + 14);
  const slice = text.slice(start, end);
  const relOffset = offset - start;

  // Verify the match overlaps the cursor position
  const regex =
    /\b(SA\s*\d{3}|PSAK\s*\d{3}|ISAK\s*\d{3}|SPR\s*\d{4}|SJT\s*\d{4}|SPA\s*\d{4}|ISSA\s*\d{4}|SPM\s*[12]|KEPAP|PMK\s*\d+\/\d{4}|PP\s*\d+\/\d{4}|UU\s*HPP|UU\s*HKPD|SOX\s*404|COSO|IFRS\s*\d+|IAS\s*\d+)\b/gi;
  let m;
  while ((m = regex.exec(slice)) !== null) {
    const mStart = m.index;
    const mEnd = mStart + m[0].length;
    if (relOffset >= mStart - 1 && relOffset <= mEnd + 1) {
      return extractStandardsFromText(m[0]);
    }
  }
  return [];
}

function getStandardsFromCompactElement(target) {
  if (!target || !(target instanceof Element)) return null;
  const compactEl = target.closest('.badge, code, svg text, [data-std-code]');
  if (!compactEl) return null;
  const text = compactEl.getAttribute('data-std-code') || compactEl.textContent || '';
  if (text.length > 72) return null;
  const found = extractStandardsFromText(text);
  if (found.length === 0) return null;
  return { el: compactEl, items: found };
}

function computeCoords(anchorRect, fallbackX, fallbackY) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const width = Math.min(CARD_WIDTH, vw - 24);
  const estHeight = 190;

  let left = anchorRect ? anchorRect.left : fallbackX - 24;
  if (left + width > vw - 12) left = vw - width - 12;
  if (left < 12) left = 12;

  let top = anchorRect ? anchorRect.bottom + 10 : fallbackY + 18;
  let placedAbove = false;
  if (top + estHeight > vh - 12) {
    top = (anchorRect ? anchorRect.top : fallbackY) - estHeight - 10;
    placedAbove = true;
    if (top < 12) top = 12;
  }

  return { left, top, width, placedAbove };
}

export default function GlobalStandardHovercard() {
  const { navigate, activePage } = useApp();
  const [card, setCard] = useState(null); // { items, left, top, width }
  const showTimerRef = useRef(null);
  const hideTimerRef = useRef(null);
  const hoveringCardRef = useRef(false);
  const lastKeyRef = useRef('');

  const clearTimers = () => {
    if (showTimerRef.current) clearTimeout(showTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
  };

  const scheduleHide = () => {
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      if (!hoveringCardRef.current) {
        setCard(null);
        lastKeyRef.current = '';
      }
    }, 200);
  };

  // Clear card on route change
  useEffect(() => {
    setCard(null);
    lastKeyRef.current = '';
  }, [activePage]);

  // Tag compact standard badges with subtle help cursor on page updates
  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main) return;
    const tagBadges = () => {
      main.querySelectorAll('.badge, code, svg text').forEach((el) => {
        if (el.getAttribute('data-std-ready')) return;
        const txt = el.textContent || '';
        if (txt.length <= 72 && extractStandardsFromText(txt).length > 0) {
          el.setAttribute('data-std-ready', 'true');
        }
      });
    };
    tagBadges();
    const obs = new MutationObserver(tagBadges);
    obs.observe(main, { childList: true, subtree: true });
    return () => obs.disconnect();
  }, [activePage]);

  useEffect(() => {
    const onMouseOver = (e) => {
      const main = document.getElementById('main-content');
      if (!main || !main.contains(e.target)) return;
      if (e.target.closest?.('.std-hovercard')) return;

      const compact = getStandardsFromCompactElement(e.target);
      if (compact) {
        clearTimers();
        const key = compact.items.map((i) => i.code).join('|');
        const rect = compact.el.getBoundingClientRect();
        showTimerRef.current = setTimeout(() => {
          lastKeyRef.current = key;
          setCard({
            items: compact.items,
            ...computeCoords(rect, e.clientX, e.clientY),
          });
        }, 120);
      }
    };

    const onMouseOut = (e) => {
      const compact = getStandardsFromCompactElement(e.target);
      if (compact) {
        if (showTimerRef.current) clearTimeout(showTimerRef.current);
        scheduleHide();
      }
    };

    // Also detect hovering standard codes directly inside prose paragraphs!
    let proseTimer = null;
    const onMouseMove = (e) => {
      const main = document.getElementById('main-content');
      if (!main || !main.contains(e.target)) return;
      if (e.target.closest?.('.std-hovercard') || getStandardsFromCompactElement(e.target)) return;

      if (proseTimer) clearTimeout(proseTimer);
      const { clientX, clientY } = e;
      proseTimer = setTimeout(() => {
        const items = getTokenNearPoint(clientX, clientY);
        if (items.length > 0) {
          clearTimers();
          const key = items.map((i) => i.code).join('|');
          if (key !== lastKeyRef.current) {
            lastKeyRef.current = key;
            setCard({
              items,
              ...computeCoords(null, clientX, clientY),
            });
          }
        } else if (!hoveringCardRef.current && lastKeyRef.current) {
          scheduleHide();
        }
      }, 170);
    };

    const onClick = (e) => {
      const main = document.getElementById('main-content');
      if (e.target.closest?.('.std-hovercard')) return;
      if (!main || !main.contains(e.target)) {
        setCard(null);
        return;
      }
      const compact = getStandardsFromCompactElement(e.target);
      if (compact) {
        clearTimers();
        const rect = compact.el.getBoundingClientRect();
        lastKeyRef.current = compact.items.map((i) => i.code).join('|');
        setCard({
          items: compact.items,
          ...computeCoords(rect, e.clientX, e.clientY),
        });
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setCard(null);
        lastKeyRef.current = '';
      }
    };

    const onScroll = () => {
      if (!hoveringCardRef.current) {
        setCard(null);
        lastKeyRef.current = '';
      }
    };

    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    document.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      clearTimers();
      if (proseTimer) clearTimeout(proseTimer);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  if (!card) return null;

  const firstItem = card.items[0];

  return (
    <div
      className="std-hovercard"
      role="tooltip"
      style={{
        position: 'fixed',
        left: card.left,
        top: card.top,
        width: card.width,
        zIndex: 250,
      }}
      onMouseEnter={() => {
        hoveringCardRef.current = true;
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      }}
      onMouseLeave={() => {
        hoveringCardRef.current = false;
        scheduleHide();
      }}
    >
      <div className="std-hovercard-header">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, fontWeight: 800, color: 'var(--accent-cobalt)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
          <Scale size={13} /> Info Standar Instan
        </span>
        <button
          type="button"
          onClick={() => {
            setCard(null);
            lastKeyRef.current = '';
          }}
          aria-label="Tutup info standar"
          style={{
            all: 'unset',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            display: 'inline-flex',
            padding: 2,
          }}
        >
          <X size={13} />
        </button>
      </div>

      <div style={{ display: 'grid', gap: 10, maxHeight: 290, overflowY: 'auto' }}>
        {card.items.map((item) => (
          <div
            key={item.code}
            style={{
              paddingBottom: card.items.length > 1 ? 8 : 0,
              borderBottom: card.items.length > 1 ? '1px solid var(--border-subtle)' : 'none',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 11.5,
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: 5,
                  background: 'var(--accent-cobalt-soft)',
                  color: 'var(--accent-cobalt)',
                }}
              >
                {item.code}
              </span>
              {item.meta && (
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--text-muted)' }}>
                  {item.meta}
                </span>
              )}
            </div>
            <div style={{ fontSize: 13.5, fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.35, marginBottom: 4 }}>
              {item.title}
            </div>
            <div style={{ fontSize: 12.2, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              {item.focus}
            </div>
          </div>
        ))}
      </div>

      <div className="std-hovercard-footer">
        <span style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
          {firstItem.group}
        </span>
        <button
          type="button"
          onClick={() => {
            const q = firstItem.code.split('(')[0].trim();
            setCard(null);
            navigate('standards', {
              standardsTab: firstItem.tab || 'sa',
              standardsQuery: q,
            });
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 3,
            fontSize: 11.5,
            fontWeight: 800,
            color: 'var(--accent-cobalt)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            flexShrink: 0,
          }}
        >
          Indeks Standar <ArrowUpRight size={12} />
        </button>
      </div>
    </div>
  );
}
