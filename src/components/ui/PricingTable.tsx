/**
 * PricingTable — Generic 4-tier SaaS pricing display
 */

const tiers = [
  {
    name: 'Starter',
    price: 'Free',
    sub: 'Forever',
    color: '#6B7280',
    bg: '#F9FAFB',
    border: 'rgba(107,114,128,0.2)',
    features: ['3 active jobs', '50 candidates', 'Basic pipeline', 'Email support'],
    cta: 'Get Started',
  },
  {
    name: 'Growth',
    price: '$99',
    sub: 'per month',
    color: '#0087F8',
    bg: '#EFF6FF',
    border: 'rgba(0,135,248,0.2)',
    features: ['20 active jobs', '500 candidates', 'Analytics', 'Email notifications', 'Priority support'],
    cta: 'Start Trial',
  },
  {
    name: 'Scale',
    price: '$249',
    sub: 'per month',
    color: '#00B8B3',
    bg: '#E6FAF9',
    border: 'rgba(0,184,179,0.25)',
    features: ['Unlimited jobs', 'Unlimited candidates', 'AI Scoring + Copilot', 'Talent pools', 'Advanced analytics', 'API access'],
    cta: 'Start Trial',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    sub: 'tailored pricing',
    color: '#001027',
    bg: '#F0F4F8',
    border: 'rgba(0,16,39,0.12)',
    features: ['All Scale features', 'Multi-location', 'SSO + SCIM', 'Custom integrations', 'Dedicated SLA', 'Onboarding'],
    cta: 'Contact Us',
  },
]

export default function PricingTable({ compact = false }: { compact?: boolean }) {
  const f = compact ? { title: 11, price: 20, sub: 8, feature: 9, cta: 9 }
                    : { title: 12, price: 24, sub: 9, feature: 10, cta: 10 }
  return (
    <div className="grid grid-cols-4 gap-2">
      {tiers.map((tier) => (
        <div
          key={tier.name}
          className="flex flex-col rounded-xl overflow-hidden border"
          style={{ background: tier.bg, borderColor: tier.border, position: 'relative' }}
        >
          {tier.popular && (
            <div
              className="absolute top-0 left-0 right-0 text-center py-0.5 text-white font-bold"
              style={{ background: tier.color, fontSize: 8 }}
            >
              Most Popular
            </div>
          )}

          <div className="p-3 flex flex-col gap-2" style={{ paddingTop: tier.popular ? '20px' : undefined }}>
            {/* Name */}
            <div className="font-bold text-[#001027]" style={{ fontSize: f.title }}>{tier.name}</div>

            {/* Price */}
            <div>
              <div className="font-extrabold leading-none" style={{ fontSize: f.price, color: tier.color }}>
                {tier.price}
              </div>
              <div style={{ fontSize: f.sub, color: '#6B7280' }}>{tier.sub}</div>
            </div>

            {/* Features */}
            <div className="flex flex-col gap-1">
              {tier.features.map(feat => (
                <div key={feat} className="flex items-start gap-1">
                  <span style={{ fontSize: 9, color: tier.color, lineHeight: 1.2, flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: f.feature, color: '#374151' }}>{feat}</span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div
              className="mt-auto text-center rounded-lg py-1.5 font-semibold"
              style={{
                background: tier.popular ? `linear-gradient(135deg, ${tier.color}, #44C4F6)` : 'white',
                color: tier.popular ? 'white' : tier.color,
                border: `1px solid ${tier.border}`,
                fontSize: f.cta,
              }}
            >
              {tier.cta}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
