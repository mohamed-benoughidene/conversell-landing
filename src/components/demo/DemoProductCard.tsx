import { useState, useRef, useEffect, useCallback } from 'react';

export interface ProductCard {
  productId: string;
  name: string;
  price: string;
  salePrice?: string;
  image: string;
  permalink: string;
  stockStatus: string;
  averageRating?: number;
  ratingCount?: number;
  variants: { label: string; options: string[] }[];
  attributes: Record<string, string>;
}

const PLACEHOLDER_ICON = 'data:image/svg+xml,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="#f0f0f0"/><path d="M20 28h24l-3 16H23l-3-16z" fill="#ccc"/><circle cx="26" cy="44" r="3" fill="#999"/><circle cx="38" cy="44" r="3" fill="#999"/><path d="M28 24c0 2.2-1.8 4-4 4s-4-1.8-4-4" fill="none" stroke="#ccc" stroke-width="2"/><path d="M36 24c0 2.2 1.8 4 4 4s4-1.8 4-4" fill="none" stroke="#ccc" stroke-width="2"/></svg>'
);

interface DemoProductCardProps {
  card: ProductCard;
  onAskAbout?: (productId: string, productName: string) => void;
}

function useImageFallback(initialSrc: string) {
  const [src, setSrc] = useState(initialSrc);
  const fallbackIndex = useRef(0);
  const fallbackChain = [initialSrc, PLACEHOLDER_ICON];

  const handleError = useCallback(() => {
    fallbackIndex.current += 1;
    if (fallbackIndex.current < fallbackChain.length) {
      setSrc(fallbackChain[fallbackIndex.current]);
    }
  }, []);

  useEffect(() => {
    setSrc(initialSrc);
    fallbackIndex.current = 0;
  }, [initialSrc]);

  return { src, handleError };
}

export default function DemoProductCard({ card, onAskAbout }: DemoProductCardProps) {
  const { src, handleError } = useImageFallback(card.image);
  const [isHovered, setIsHovered] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const isOutOfStock = card.stockStatus === 'outofstock';

  const handleVariantChange = (label: string, value: string) => {
    setSelectedVariants(prev => ({ ...prev, [label]: value }));
  };

  const handleViewProduct = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(card.permalink, '_blank', 'noopener,noreferrer');
  };

  const handleAskAbout = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAskAbout?.(card.productId, card.name);
  };

  const cardStyle: React.CSSProperties = {
    background: '#ffffff',
    border: '1px solid #e8e8e8',
    borderRadius: 8,
    boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    transition: 'box-shadow 0.2s ease',
  };

  const imageWrapStyle: React.CSSProperties = {
    position: 'relative',
    width: '100%',
    aspectRatio: '1',
    overflow: 'hidden',
    background: '#f5f5f5',
  };

  const imageStyle: React.CSSProperties = {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  };

  const imageFallbackStyle: React.CSSProperties = {
    ...imageStyle,
    padding: '20%',
    objectFit: 'contain',
    opacity: 0.4,
  };

  const bodyStyle: React.CSSProperties = {
    padding: 12,
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  };

  const nameStyle: React.CSSProperties = {
    fontSize: 14,
    fontWeight: 600,
    color: '#000000',
    margin: '0 0 4px',
    lineHeight: 1.3,
  };

  const priceRowStyle: React.CSSProperties = {
    fontSize: 15,
    fontWeight: 600,
    color: '#000000',
    margin: '0 0 8px',
  };

  const originalPriceStyle: React.CSSProperties = {
    fontSize: 13,
    fontWeight: 400,
    color: '#505050',
    textDecoration: 'line-through',
    marginRight: 6,
  };

  const salePriceStyle: React.CSSProperties = {
    color: '#0a42c3',
    fontWeight: 600,
  };

  const actionsStyle: React.CSSProperties = {
    display: 'flex',
    gap: 8,
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 'auto',
  };

  const ctaStyle: React.CSSProperties = {
    flex: 1,
    minWidth: 0,
    padding: '10px 16px',
    minHeight: 44,
    fontSize: 14,
    fontWeight: 600,
    border: 'none',
    borderRadius: 4,
    cursor: 'pointer',
    textAlign: 'center',
    textDecoration: 'none',
    color: '#fff',
    background: '#0a42c3',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.2s ease',
  };

  const linkCtaStyle: React.CSSProperties = {
    ...ctaStyle,
    background: 'transparent',
    color: '#1976d2',
    border: '1px solid #1976d2',
  };

  const disabledStyle: React.CSSProperties = {
    ...ctaStyle,
    opacity: 0.5,
    cursor: 'not-allowed',
  };

  const variantSectionStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    marginBottom: 8,
  };

  const variantLabelStyle: React.CSSProperties = {
    fontSize: 12,
    fontWeight: 600,
    color: '#505050',
    marginBottom: 2,
  };

  const variantSelectStyle: React.CSSProperties = {
    width: '100%',
    padding: '6px 8px',
    fontSize: 13,
    border: '1px solid #e8e8e8',
    borderRadius: 4,
    background: '#ffffff',
    color: '#000000',
  };

  return (
    <article
      style={{ ...cardStyle, boxShadow: isHovered ? '0 2px 8px rgba(0,0,0,0.12)' : cardStyle.boxShadow }}
      role="group"
      data-product-id={card.productId}
      tabIndex={0}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div style={imageWrapStyle}>
        <img
          src={src}
          alt={card.name}
          style={src === PLACEHOLDER_ICON ? imageFallbackStyle : imageStyle}
          onError={handleError}
          loading="lazy"
        />
      </div>
      <div style={bodyStyle}>
        <h3 style={nameStyle}>{card.name}</h3>
        <div style={priceRowStyle}>
          {card.salePrice ? (
            <>
              <span style={originalPriceStyle}>{card.price}</span>
              <span style={salePriceStyle}>{card.salePrice}</span>
            </>
          ) : (
            card.price
          )}
        </div>

        {card.variants.length > 0 && (
          <div style={variantSectionStyle}>
            {card.variants.map(v => (
              <div key={v.label}>
                <div style={variantLabelStyle}>{v.label}</div>
                <select
                  style={variantSelectStyle}
                  value={selectedVariants[v.label] ?? ''}
                  onChange={(e) => handleVariantChange(v.label, e.target.value)}
                  aria-label={`${v.label} selector`}
                >
                  <option value="">Choose {v.label.toLowerCase()}...</option>
                  {v.options.map(opt => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        )}

        <div style={actionsStyle}>
          {isOutOfStock ? (
            <button style={disabledStyle} disabled>Out of Stock</button>
          ) : (
            <>
              <button style={ctaStyle} onClick={handleViewProduct}>View Product</button>
              <button style={linkCtaStyle} onClick={handleAskAbout}>Discuss</button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
