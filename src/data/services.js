// Placeholder image URLs — swap with real photography later.
const placeholder = (seed, w = 800, h = 600) =>
  `https://picsum.photos/seed/${seed}/${w}/${h}`

export const services = [
  {
    slug: 'skin-treatment',
    title: 'Skin Treatment',
    icon: 'sparkles',
    tagline: 'Reveal clear, radiant, healthy skin',
    heroImage: placeholder('nirvana-skin-hero', 1600, 900),
    summary:
      'Advanced, dermatologist-led skin care for acne, pigmentation, ageing and overall skin health — tailored to your skin type.',
    fullDescription:
      "Our Skin Treatment programs are built around your skin's unique needs. Dr Pratik and our clinical team assess your skin type, concerns and lifestyle before recommending a personalised plan — from acne and scar management to pigmentation correction, anti-ageing therapy and medical-grade facials. Every treatment uses clinically proven techniques in a calm, hygienic, spa-like environment.",
    benefits: [
      'Clearer, more even-toned complexion',
      'Reduced acne, scarring & breakouts',
      'Visible reduction in fine lines & pigmentation',
      'Personalised skincare routine & guidance',
      'Safe, dermatologist-supervised procedures',
    ],
    process: [
      { title: 'Consultation', desc: 'Detailed skin analysis with Dr Pratik to understand your concerns and goals.' },
      { title: 'Custom Plan', desc: 'A treatment roadmap tailored to your skin type, concern and timeline.' },
      { title: 'Treatment Sessions', desc: 'Comfortable, in-clinic sessions using advanced dermatological techniques.' },
      { title: 'Aftercare & Follow-up', desc: 'Ongoing guidance and reviews to maintain and enhance your results.' },
    ],
    beforeAfter: [
      { before: placeholder('skin-before-1', 500, 500), after: placeholder('skin-after-1', 500, 500) },
      { before: placeholder('skin-before-2', 500, 500), after: placeholder('skin-after-2', 500, 500) },
    ],
  },
  {
    slug: 'hair-treatment',
    title: 'Hair Treatment',
    icon: 'leaf',
    tagline: 'Restore strength, volume & confidence',
    heroImage: placeholder('nirvana-hair-hero', 1600, 900),
    summary:
      'Comprehensive hair fall, dandruff and scalp treatments along with advanced hair restoration solutions.',
    fullDescription:
      'From hair fall and thinning to dandruff and scalp infections, our Hair Treatment programs combine trichology expertise with advanced restoration therapies. We diagnose the root cause — hormonal, nutritional, genetic or lifestyle — and build a plan that restores scalp health and encourages natural regrowth.',
    benefits: [
      'Reduced hair fall within weeks',
      'Improved scalp health & reduced dandruff',
      'Thicker, fuller-looking hair over time',
      'Root-cause diagnosis, not just symptom relief',
      'Non-surgical & surgical options available',
    ],
    process: [
      { title: 'Scalp Analysis', desc: 'Microscopic scalp & hair examination to identify the underlying cause.' },
      { title: 'Diagnosis', desc: 'Blood work or trichoscopy where needed, to rule out medical causes.' },
      { title: 'Therapy Sessions', desc: 'Customised in-clinic sessions — PRP, GFC, mesotherapy or medical therapy.' },
      { title: 'Home-care Plan', desc: 'A daily routine and product guidance to sustain long-term results.' },
    ],
    beforeAfter: [
      { before: placeholder('hair-before-1', 500, 500), after: placeholder('hair-after-1', 500, 500) },
      { before: placeholder('hair-before-2', 500, 500), after: placeholder('hair-after-2', 500, 500) },
    ],
  },
  {
    slug: 'laser-treatment',
    title: 'Laser Treatment',
    icon: 'zap',
    tagline: 'Precision care with advanced laser technology',
    heroImage: placeholder('nirvana-laser-hero', 1600, 900),
    summary:
      'Safe, effective laser solutions for hair removal, pigmentation, scars and skin resurfacing.',
    fullDescription:
      'Our clinic uses advanced, calibrated laser technology for a range of concerns — permanent hair reduction, pigmentation and tan removal, scar resurfacing and skin tightening. Every session is performed by trained professionals under Dr Pratik’s supervision, prioritising both safety and visible results.',
    benefits: [
      'Long-lasting hair reduction',
      'Smoother, more even skin texture',
      'Reduced scars & pigmentation',
      'Minimal downtime, quick sessions',
      'Suitable for most skin types',
    ],
    process: [
      { title: 'Skin Assessment', desc: 'Checking skin type & tolerance to determine the right laser settings.' },
      { title: 'Patch Test', desc: 'A small test session to confirm safety and comfort before full treatment.' },
      { title: 'Laser Sessions', desc: 'Scheduled sessions spaced for optimal, progressive results.' },
      { title: 'Post-care Guidance', desc: 'Sun protection and skincare advice to protect and prolong results.' },
    ],
    beforeAfter: [
      { before: placeholder('laser-before-1', 500, 500), after: placeholder('laser-after-1', 500, 500) },
      { before: placeholder('laser-before-2', 500, 500), after: placeholder('laser-after-2', 500, 500) },
    ],
  },
  {
    slug: 'cosmetic-procedures',
    title: 'Cosmetic Procedures',
    icon: 'gem',
    tagline: 'Refined, natural-looking enhancements',
    heroImage: placeholder('nirvana-cosmetic-hero', 1600, 900),
    summary:
      'Botox, fillers, thread lifts and other non-surgical cosmetic procedures for natural, refreshed results.',
    fullDescription:
      'For those seeking subtle, natural-looking enhancement, our Cosmetic Procedures cover a full range of non-surgical treatments — anti-wrinkle injections, dermal fillers, thread lifts and skin-tightening therapies. Dr Pratik takes a conservative, precision-first approach so results enhance your features rather than change them.',
    benefits: [
      'Natural, refreshed appearance',
      'Minimally invasive with quick recovery',
      'Customised to facial structure & goals',
      'Performed by an experienced medical team',
      'Long-lasting, gradual results',
    ],
    process: [
      { title: 'Facial Assessment', desc: 'A detailed consultation to understand your aesthetic goals.' },
      { title: 'Procedure Planning', desc: 'Selecting the right combination of procedures for a natural outcome.' },
      { title: 'In-clinic Procedure', desc: 'Performed under medical supervision with comfort-focused technique.' },
      { title: 'Review & Touch-up', desc: 'Follow-up review to fine-tune and maintain your results.' },
    ],
    beforeAfter: [
      { before: placeholder('cosmetic-before-1', 500, 500), after: placeholder('cosmetic-after-1', 500, 500) },
      { before: placeholder('cosmetic-before-2', 500, 500), after: placeholder('cosmetic-after-2', 500, 500) },
    ],
  },
]

export const getServiceBySlug = (slug) => services.find((s) => s.slug === slug)
