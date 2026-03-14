import priceData from '../../data/coffee-prices.json'

interface ChangeBadgeProps {
  change: number
}

function ChangeBadge({ change }: ChangeBadgeProps) {
  let bg: string
  let text: string
  let label: string

  if (change > 0) {
    bg = '#15803d'
    text = '#fff'
    label = `+${change.toFixed(1)}%`
  } else if (change < 0) {
    bg = '#dc2626'
    text = '#fff'
    label = `${change.toFixed(1)}%`
  } else {
    bg = '#9ca3af'
    text = '#fff'
    label = '0.0%'
  }

  return (
    <span
      style={{
        display: 'inline-block',
        backgroundColor: bg,
        color: text,
        fontSize: '11px',
        fontWeight: 700,
        letterSpacing: '0.04em',
        padding: '2px 8px',
        borderRadius: '9999px',
        fontFamily: 'var(--font-inter)',
        whiteSpace: 'nowrap',
        minWidth: '52px',
        textAlign: 'center',
      }}
    >
      {label}
    </span>
  )
}

interface PriceRowProps {
  label: string
  price: number
  unit: string
  change: number
}

function PriceRow({ label, price, unit, change }: PriceRowProps) {
  const isRupee = unit.startsWith('₹')
  const formattedPrice = isRupee
    ? `₹${price.toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}/kg`
    : unit === 'USD/tonne'
    ? `$${price.toLocaleString('en-US')}/tonne`
    : `$${price.toFixed(2)}/lb`

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px 0',
        borderBottom: '1px solid rgba(107,58,42,0.15)',
        gap: '8px',
      }}
    >
      {/* Label */}
      <span
        style={{
          color: '#1B4332',
          fontSize: '0.88rem',
          fontWeight: 600,
          fontFamily: 'var(--font-inter)',
          flex: '1 1 0',
          minWidth: 0,
        }}
      >
        {label}
      </span>

      {/* Price */}
      <span
        style={{
          color: '#6B3A2A',
          fontFamily: 'var(--font-playfair)',
          fontWeight: 700,
          fontSize: '1.05rem',
          whiteSpace: 'nowrap',
          flex: '0 0 auto',
          textAlign: 'right',
          minWidth: '100px',
        }}
      >
        {formattedPrice}
      </span>

      {/* Change badge */}
      <div style={{ flex: '0 0 auto', textAlign: 'right' }}>
        <ChangeBadge change={change} />
      </div>
    </div>
  )
}

function SectionDivider() {
  return (
    <div
      style={{
        width: '1px',
        backgroundColor: 'rgba(107,58,42,0.2)',
        alignSelf: 'stretch',
        flexShrink: 0,
      }}
      className="ct-price-divider"
    />
  )
}

export default function CoffeePriceDashboard() {
  const { india, international, lastUpdated } = priceData

  // Format "14 Mar 2026" from ISO date string
  const formattedDate = new Date(lastUpdated).toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })

  return (
    <div
      style={{
        backgroundColor: '#FDF6EC',
        border: '1.5px solid rgba(107,58,42,0.35)',
        borderRadius: '10px',
        maxWidth: '760px',
        margin: '0 auto',
        overflow: 'hidden',
        boxShadow: '0 2px 12px rgba(27,67,50,0.07)',
      }}
    >
      {/* Header bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '14px 22px 13px 22px',
          borderBottom: '1.5px solid rgba(107,58,42,0.2)',
          backgroundColor: 'rgba(27,67,50,0.04)',
          gap: '12px',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>☕</span>
          <span
            style={{
              fontFamily: 'var(--font-playfair)',
              fontWeight: 700,
              fontSize: '1.1rem',
              color: '#1B4332',
              letterSpacing: '0.01em',
            }}
          >
            Coffee Market
          </span>
        </div>
        <span
          style={{
            fontFamily: 'var(--font-inter)',
            fontSize: '11px',
            color: '#9c7558',
            letterSpacing: '0.03em',
          }}
        >
          Updated: {formattedDate}
        </span>
      </div>

      {/* Two-panel body */}
      <div
        style={{
          display: 'flex',
          gap: 0,
        }}
        className="ct-price-panels"
      >
        {/* India panel */}
        <div style={{ flex: 1, padding: '18px 22px 14px 22px', minWidth: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '10px',
            }}
          >
            <span style={{ fontSize: '1rem', lineHeight: 1 }}>🇮🇳</span>
            <span
              style={{
                fontFamily: 'var(--font-inter)',
                fontSize: '11px',
                fontWeight: 700,
                color: '#1B4332',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              India (Coffee Board)
            </span>
          </div>
          <PriceRow
            label="Arabica Plantation"
            price={india.arabicaPlantation.price}
            unit={india.arabicaPlantation.unit}
            change={india.arabicaPlantation.change}
          />
          <PriceRow
            label="Robusta Cherry"
            price={india.robusta.price}
            unit={india.robusta.unit}
            change={india.robusta.change}
          />
        </div>

        <SectionDivider />

        {/* International panel */}
        <div style={{ flex: 1, padding: '18px 22px 14px 22px', minWidth: 0 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginBottom: '10px',
            }}
          >
            <span style={{ fontSize: '1rem', lineHeight: 1 }}>🌍</span>
            <span
              style={{
                fontFamily: 'var(--font-inter)',
                fontSize: '11px',
                fontWeight: 700,
                color: '#1B4332',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              International (ICE / London)
            </span>
          </div>
          <PriceRow
            label="Arabica (ICE NYC)"
            price={international.arabicaICE.price}
            unit={international.arabicaICE.unit}
            change={international.arabicaICE.change}
          />
          <PriceRow
            label="Robusta (London)"
            price={international.robustaLondon.price}
            unit={international.robustaLondon.unit}
            change={international.robustaLondon.change}
          />
        </div>
      </div>

      {/* Footer note */}
      <div
        style={{
          padding: '8px 22px 10px 22px',
          borderTop: '1px solid rgba(107,58,42,0.12)',
          backgroundColor: 'rgba(107,58,42,0.03)',
        }}
      >
        <p
          style={{
            margin: 0,
            color: '#a08060',
            fontSize: '11px',
            fontFamily: 'var(--font-inter)',
            fontStyle: 'italic',
            lineHeight: 1.5,
          }}
        >
          Prices indicative. Source: Coffee Board of India &amp; international commodity markets. Updated at build time.
        </p>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .ct-price-panels {
            flex-direction: column !important;
          }
          .ct-price-divider {
            width: auto !important;
            height: 1px !important;
            align-self: auto !important;
          }
        }
      `}</style>
    </div>
  )
}
