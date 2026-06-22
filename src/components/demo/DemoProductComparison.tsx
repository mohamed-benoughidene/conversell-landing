import { useMemo } from 'react';
import type { ProductCard } from './DemoProductCard';

interface DemoProductComparisonProps {
  cards: ProductCard[];
}

const PLACEHOLDER_ICON = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#f0f0f0"/><path d="M20 28h24l-3 16H23l-3-16z" fill="#ccc"/><circle cx="26" cy="44" r="3" fill="#999"/><circle cx="38" cy="44" r="3" fill="#999"/><path d="M28 24c0 2.2-1.8 4-4 4s-4-1.8-4-4" fill="none" stroke="#ccc" strokeWidth="2"/><path d="M36 24c0 2.2 1.8 4 4 4s4-1.8 4-4" fill="none" stroke="#ccc" strokeWidth="2"/></svg>'
);

function formatAttrValue(card: ProductCard, attr: string): string {
  if (attr === 'Price') return card.salePrice || card.price;
  if (attr === 'Rating') return card.averageRating != null ? String(card.averageRating) : 'N/A';
  if (attr === 'Stock') {
    const labels: Record<string, string> = { instock: 'In Stock', outofstock: 'Out of Stock', onbackorder: 'Backorder' };
    return labels[card.stockStatus] ?? card.stockStatus;
  }
  return card.attributes[attr] || 'N/A';
}

const GROUP_MAP: Record<string, string> = {
  Price: 'Pricing',
  Rating: 'Performance',
  Stock: 'Availability',
};

function compareStock(a: string, b: string): number {
  const rank: Record<string, number> = { instock: 2, onbackorder: 1, outofstock: 0 };
  return (rank[a] ?? 0) - (rank[b] ?? 0);
}

export default function DemoProductComparison({ cards }: DemoProductComparisonProps) {
  const [a, b] = cards.slice(0, 2);
  if (!a || !b) return null;

  const sharedAttrs = useMemo(() => {
    const aKeys = Object.keys(a.attributes);
    const bKeys = Object.keys(b.attributes);
    const keySet = new Set([...aKeys, ...bKeys]);
    return Array.from(keySet).filter(k => k !== 'Price' && k !== 'Rating');
  }, [a, b]);

  const supersetAttrs = ['Price', 'Rating', 'Stock', ...sharedAttrs];

  const grouped = useMemo(() => {
    const groups: { name: string; attrs: string[] }[] = [];
    let currentGroup = '';
    let currentAttrs: string[] = [];
    for (const attr of supersetAttrs) {
      const group = GROUP_MAP[attr] || 'Details';
      if (group !== currentGroup) {
        if (currentAttrs.length) groups.push({ name: currentGroup, attrs: currentAttrs });
        currentGroup = group;
        currentAttrs = [attr];
      } else {
        currentAttrs.push(attr);
      }
    }
    if (currentAttrs.length) groups.push({ name: currentGroup, attrs: currentAttrs });
    return groups;
  }, [supersetAttrs]);

  const winnerAttrs = useMemo(() => {
    const result: Record<string, boolean> = {};
    for (const attr of supersetAttrs) {
      const va = formatAttrValue(a, attr);
      const vb = formatAttrValue(b, attr);
      if (va === vb || va === 'N/A' || vb === 'N/A') {
        result[`a:${attr}`] = false;
        result[`b:${attr}`] = false;
        continue;
      }
      if (attr === 'Price') {
        const v = parseFloat(va.replace(/[^0-9.]/g, ''));
        const ov = parseFloat(vb.replace(/[^0-9.]/g, ''));
        if (!isNaN(v) && !isNaN(ov)) {
          result[`a:${attr}`] = v < ov;
          result[`b:${attr}`] = ov < v;
        }
      } else if (attr === 'Rating') {
        const v = parseFloat(va);
        const ov = parseFloat(vb);
        if (!isNaN(v) && !isNaN(ov)) {
          result[`a:${attr}`] = v > ov;
          result[`b:${attr}`] = ov > v;
        }
      } else if (attr === 'Stock') {
        const cmp = compareStock(a.stockStatus, b.stockStatus);
        result[`a:${attr}`] = cmp > 0;
        result[`b:${attr}`] = cmp < 0;
      } else {
        result[`a:${attr}`] = false;
        result[`b:${attr}`] = false;
      }
    }
    return result;
  }, [a, b, supersetAttrs]);

  const aWins = useMemo(() => supersetAttrs.filter(attr => winnerAttrs[`a:${attr}`]).length, [winnerAttrs, supersetAttrs]);
  const bWins = useMemo(() => supersetAttrs.filter(attr => winnerAttrs[`b:${attr}`]).length, [winnerAttrs, supersetAttrs]);

  function renderCard(card: ProductCard, wins: number) {
    const isOutOfStock = card.stockStatus === 'outofstock';
    const isOverallWinner = wins > 0 && wins > (card === a ? bWins : aWins);

    return (
      <div style={{ flex: 1, minWidth: 0, background: '#ffffff', borderRadius: 8, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        <div style={{ position: 'relative', width: '100%', aspectRatio: '1', maxHeight: 110, overflow: 'hidden', background: '#f5f5f5' }}>
          <img
            src={card.image}
            alt={card.name}
            style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => { e.currentTarget.src = PLACEHOLDER_ICON; e.currentTarget.style.objectFit = 'contain'; e.currentTarget.style.opacity = '0.4'; e.currentTarget.style.padding = '16%'; }}
            loading="lazy"
          />
        </div>
        <div style={{ padding: '8px 10px 10px', display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#000000', margin: 0, lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {card.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 4 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: '#000000' }}>
              {card.salePrice ? (
                <>
                  <span style={{ fontSize: 12, fontWeight: 400, color: '#505050', textDecoration: 'line-through', marginRight: 4 }}>{card.price}</span>
                  <span style={{ color: '#0a42c3' }}>{card.salePrice}</span>
                </>
              ) : card.price}
            </span>
            {card.averageRating != null && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 11, fontWeight: 600, color: '#0a42c3', background: 'rgba(10,66,195,0.1)', padding: '1px 6px', borderRadius: 10 }}>
                ★ {card.averageRating}
              </span>
            )}
            {isOverallWinner && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10, fontWeight: 700, color: '#fff', background: '#0a42c3', padding: '2px 7px', borderRadius: 10, textTransform: 'uppercase', letterSpacing: '0.3px' }}>
                Winner
              </span>
            )}
          </div>
          <div style={{ marginTop: 6 }}>
            <button
              style={{ display: 'block', width: '100%', padding: '7px 12px', fontSize: 12, fontWeight: 600, textAlign: 'center', border: '1px solid #e8e8e8', borderRadius: 6, background: 'transparent', color: '#000000', cursor: isOutOfStock ? 'not-allowed' : 'pointer', minHeight: 32, opacity: isOutOfStock ? 0.4 : 1 }}
              onClick={(e) => {
                e.stopPropagation();
                if (!isOutOfStock) window.open(card.permalink, '_blank', 'noopener,noreferrer');
              }}
              disabled={isOutOfStock}
            >
              {isOutOfStock ? 'Out of Stock' : 'View Product'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ marginTop: 12 }}>
      <div style={{ display: 'flex', gap: 12, alignItems: 'stretch' }}>
        {renderCard(a, aWins)}
        {renderCard(b, bWins)}
      </div>
      <div style={{ marginTop: 8, overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12, minWidth: 280 }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '2px solid #e8e8e8', fontWeight: 600, color: '#000000', fontSize: 12, width: 90 }}>Attribute</th>
              <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '2px solid #e8e8e8', fontWeight: 600, color: '#000000', fontSize: 12 }}>{a.name}</th>
              <th style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '2px solid #e8e8e8', fontWeight: 600, color: '#000000', fontSize: 12 }}>{b.name}</th>
            </tr>
          </thead>
          <tbody>
            {grouped.map(g => [
              <tr key={g.name} style={{ borderBottom: 0 }}>
                <th colSpan={3} style={{ borderBottom: 0, padding: '10px 10px 4px' }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#505050', textTransform: 'uppercase', letterSpacing: '0.6px' }}>{g.name}</span>
                </th>
              </tr>,
              ...g.attrs.map(attr => {
                const wa = winnerAttrs[`a:${attr}`] || false;
                const wb = winnerAttrs[`b:${attr}`] || false;
                const va = formatAttrValue(a, attr);
                const vb = formatAttrValue(b, attr);
                return (
                  <tr key={attr}>
                    <td style={{ color: '#505050', padding: '7px 10px', borderBottom: '1px solid #e8e8e8', whiteSpace: 'nowrap', fontSize: 12 }}>{attr}</td>
                    <td style={{ padding: '7px 10px', borderBottom: '1px solid #e8e8e8', color: '#000000', verticalAlign: 'middle', fontWeight: wa ? 600 : 400 }} aria-label={wa ? `Best value: ${va}` : undefined}>
                      {attr === 'Stock' ? (
                        <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 600, padding: '1px 7px', borderRadius: 10, color: a.stockStatus === 'instock' ? '#16a34a' : a.stockStatus === 'outofstock' ? '#dc2626' : '#ca8a04', background: `color-mix(in srgb, ${a.stockStatus === 'instock' ? '#16a34a' : a.stockStatus === 'outofstock' ? '#dc2626' : '#ca8a04'} 10%, transparent)` }}>{va}</span>
                      ) : (
                        <>{va} {attr === 'Rating' && va !== 'N/A' && ' ★'}</>
                      )}
                      {wa && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10, fontWeight: 700, color: '#0a42c3', verticalAlign: 'middle', marginLeft: 4 }}>✓ Best</span>}
                    </td>
                    <td style={{ padding: '7px 10px', borderBottom: '1px solid #e8e8e8', color: '#000000', verticalAlign: 'middle', fontWeight: wb ? 600 : 400 }} aria-label={wb ? `Best value: ${vb}` : undefined}>
                      {attr === 'Stock' ? (
                        <span style={{ display: 'inline-block', fontSize: 11, fontWeight: 600, padding: '1px 7px', borderRadius: 10, color: b.stockStatus === 'instock' ? '#16a34a' : b.stockStatus === 'outofstock' ? '#dc2626' : '#ca8a04', background: `color-mix(in srgb, ${b.stockStatus === 'instock' ? '#16a34a' : b.stockStatus === 'outofstock' ? '#dc2626' : '#ca8a04'} 10%, transparent)` }}>{vb}</span>
                      ) : (
                        <>{vb} {attr === 'Rating' && vb !== 'N/A' && ' ★'}</>
                      )}
                      {wb && <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 10, fontWeight: 700, color: '#0a42c3', verticalAlign: 'middle', marginLeft: 4 }}>✓ Best</span>}
                    </td>
                  </tr>
                );
              }),
            ])}
          </tbody>
        </table>
      </div>
    </div>
  );
}
