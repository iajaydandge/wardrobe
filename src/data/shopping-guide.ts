export interface ShoppingGuideTerm {
  id: string
  term: string
  category: 'Fabric & Weight' | 'Weather & Performance' | 'Fit & Sizing' | 'Construction'
  shortAnswer: string
  explanation: string
  practicalTip: string
  relatedLinks: Array<{ label: string; to: string }>
}

export const SHOPPING_GUIDE_TERMS: ShoppingGuideTerm[] = [
  {
    id: 'gsm',
    term: 'GSM (Grams per Square Meter)',
    category: 'Fabric & Weight',
    shortAnswer: 'A measurement of fabric weight, not fabric quality.',
    explanation:
      'GSM tells you how heavy one square meter of a fabric is. A 150 GSM cotton T-shirt feels light and airy for summer; a 240–280 GSM tee feels structured and substantial; a 400+ GSM fleece hoodie is thick and warm.',
    practicalTip:
      'Higher GSM does not automatically mean better quality. Long-staple combed cotton at 180 GSM can outlast a coarse, loosely spun 260 GSM tee that pills and loses shape.',
    relatedLinks: [
      { label: 'Crew Neck', to: '/glossary/crew-neck' },
      { label: 'French Terry', to: '/fabrics/french-terry' },
    ],
  },
  {
    id: 'dwr',
    term: 'DWR (Durable Water Repellent)',
    category: 'Weather & Performance',
    shortAnswer: 'A surface finish that makes light water bead up and roll off.',
    explanation:
      'DWR is a chemical coating applied to the outer face of nylon or polyester shells (like windbreakers and rain jackets). It prevents the outer fabric from soaking up water ("wetting out"), which would otherwise block breathability.',
    practicalTip:
      'DWR wears off over time with dirt, abrasion, and washing. If water stops beading on your jacket, it can often be restored with a wash-in or spray-on DWR treatment.',
    relatedLinks: [
      { label: 'Windbreaker', to: '/glossary/windbreaker' },
      { label: 'Rain Jacket', to: '/glossary/rain-jacket' },
    ],
  },
  {
    id: 'water-resistant-vs-waterproof',
    term: 'Water-resistant vs Waterproof',
    category: 'Weather & Performance',
    shortAnswer: 'Water-resistant handles mist and brief drizzle; waterproof blocks sustained rain.',
    explanation:
      'Water-resistant garments rely on tight weaves and a DWR finish. Under steady rain or pressure (like backpack straps), water eventually pushes through. Waterproof garments use a laminated membrane (such as PU or ePTFE) and sealed/taped seams so water cannot penetrate even in a downpour.',
    practicalTip:
      'Check the seams. If a product listing calls a jacket "waterproof" but does not mention taped or welded seams, water will seep through the needle holes in heavy rain.',
    relatedLinks: [
      { label: 'Windbreaker vs Rain Jacket', to: '/compare/windbreaker-vs-rain-jacket' },
      { label: 'Rain Jacket', to: '/glossary/rain-jacket' },
    ],
  },
  {
    id: 'breathable',
    term: 'Breathable',
    category: 'Weather & Performance',
    shortAnswer: 'Allows heat and water vapour (sweat) to escape from inside the garment.',
    explanation:
      'Breathability can come from natural air permeability (open weaves like linen or cotton jersey) or from microscopic pores in technical membranes that let vapour molecules out while blocking liquid droplets.',
    practicalTip:
      'A 100% waterproof rubberised coat is not breathable—you will stay dry from rain but sweat inside. For commuting or walking, look for pit zips, back vents, or a breathable membrane.',
    relatedLinks: [
      { label: 'Linen', to: '/fabrics/linen' },
      { label: 'Windbreaker', to: '/glossary/windbreaker' },
    ],
  },
  {
    id: 'stretch',
    term: 'Stretch (2-way vs 4-way)',
    category: 'Fabric & Weight',
    shortAnswer: 'Elasticity added via elastane/spandex or mechanical weave structure.',
    explanation:
      '2-way stretch gives across the width of the fabric (useful in chinos and jeans for sitting comfortably). 4-way stretch expands both horizontally and vertically (common in activewear and softshells).',
    practicalTip:
      '1–2% elastane in denim or chinos adds comfort without changing the look. Above 4–5% elastane, trousers can start to feel synthetic and bag out at the knees over time.',
    relatedLinks: [
      { label: 'Denim', to: '/fabrics/denim' },
      { label: 'Chinos', to: '/glossary/chinos' },
    ],
  },
  {
    id: 'garment-vs-body-measurements',
    term: 'Garment measurements vs Body measurements',
    category: 'Fit & Sizing',
    shortAnswer: 'Body measurements describe you; garment measurements describe the flat piece of clothing.',
    explanation:
      'A "size M" chest measurement of 100 cm on a size chart might mean the garment fits a 100 cm body (body measurement) OR that the shirt itself measures 100 cm around the chest when laid flat (garment measurement, which would be tight on a 100 cm chest).',
    practicalTip:
      'Always measure a shirt or pair of trousers you already own and love, laid flat. Compare pit-to-pit (chest width), shoulder width, and back length against flat garment charts.',
    relatedLinks: [
      { label: 'Regular Fit vs Relaxed Fit', to: '/compare/regular-fit-vs-relaxed-fit' },
      { label: 'Shoulder Seam', to: '/glossary/shoulder-seam' },
    ],
  },
  {
    id: 'fit-spectrum',
    term: 'Slim, Regular, Relaxed, and Oversized Fit',
    category: 'Fit & Sizing',
    shortAnswer: 'Describes how much room ("ease") is built between your body and the fabric.',
    explanation:
      'Slim fit follows the body closely with minimal excess fabric. Regular fit leaves comfortable room through the chest, waist, and legs without looking loose. Relaxed fit adds noticeable ease and a softer drape. Oversized fit intentionally drops the shoulder seam and widens the body for a boxy, voluminous silhouette.',
    practicalTip:
      'Sizing up in a slim-fit shirt does not make it a relaxed fit—the shoulders and sleeves will simply be too long while the proportions stay narrow.',
    relatedLinks: [
      { label: 'Regular Fit vs Relaxed Fit', to: '/compare/regular-fit-vs-relaxed-fit' },
      { label: 'Straight Fit vs Tapered Fit', to: '/compare/straight-fit-vs-tapered-fit' },
    ],
  },
  {
    id: 'ribbed-cuffs',
    term: 'Ribbed Cuffs',
    category: 'Construction',
    shortAnswer: 'Stretchy, textured knit bands at sleeve ends and hems that hold their shape.',
    explanation:
      'Rib knitting alternates knit and purl stitches to create natural horizontal elasticity. Used on crewneck sweatshirts, bomber jackets, and hoodies, ribbed cuffs keep sleeves from sliding over your hands and trap warm air inside.',
    practicalTip:
      'Look for cotton-elastane blends (like 95% cotton / 5% elastane) in ribbed cuffs—100% cotton ribbing tends to stretch out permanently after repeated pushing up of sleeves.',
    relatedLinks: [
      { label: 'Crewneck Sweatshirt', to: '/glossary/crewneck-sweatshirt' },
      { label: 'Bomber Jacket', to: '/glossary/bomber-jacket' },
    ],
  },
  {
    id: 'lined-vs-unlined',
    term: 'Lined vs Unlined',
    category: 'Construction',
    shortAnswer: 'Whether a garment has a separate inner layer of fabric stitched inside.',
    explanation:
      'A lining (often smooth viscose, polyester, or cupro in jackets, or cotton flannel in work coats) helps the garment glide easily over shirts, hides interior seams, and adds structure and wind resistance. Unlined garments are lighter, more breathable, and packable.',
    practicalTip:
      'For summer blazers or chore coats, an unlined or "half-lined" construction keeps you much cooler than a fully lined polyester interior.',
    relatedLinks: [
      { label: 'Harrington Jacket', to: '/glossary/harrington-jacket' },
      { label: 'Denim Jacket', to: '/glossary/denim-jacket' },
    ],
  },
  {
    id: 'padded-vs-insulated',
    term: 'Padded vs Insulated',
    category: 'Weather & Performance',
    shortAnswer: 'Both add warmth, but "insulated" usually specifies engineered thermal fill.',
    explanation:
      'In everyday retail listings, "padded" often refers to basic quilted polyester batting that gives a puffy look and moderate warmth. "Insulated" typically refers to down feathers or branded synthetic fills (such as PrimaLoft or Thinsulate) rated for colder temperatures.',
    practicalTip:
      'Check fill power (e.g., 650–800 for down) or insulation weight (e.g., 100g/m² synthetic) rather than relying on how thick the jacket looks.',
    relatedLinks: [
      { label: 'Puffer Jacket', to: '/glossary/puffer-jacket' },
      { label: 'Parka', to: '/glossary/parka' },
    ],
  },
  {
    id: 'french-terry-guide',
    term: 'French Terry',
    category: 'Fabric & Weight',
    shortAnswer: 'A knit sweatshirt fabric with a smooth outside and soft loops on the inside.',
    explanation:
      'Unlike brushed fleece, the interior loops of French terry are left intact. This makes it breathable, moisture-absorbent, and suitable for year-round layering without overheating.',
    practicalTip:
      'If you run warm indoors or want a sweatshirt you can wear in spring and autumn, choose French terry over brushed fleece.',
    relatedLinks: [
      { label: 'French Terry', to: '/fabrics/french-terry' },
      { label: 'Fleece vs Sherpa', to: '/compare/fleece-vs-sherpa' },
    ],
  },
  {
    id: 'fleece-guide',
    term: 'Fleece',
    category: 'Fabric & Weight',
    shortAnswer: 'Brushed, lofted fabric (either cotton-blend sweatshirt fleece or synthetic polar fleece).',
    explanation:
      'The term "fleece" is used in two ways: brushed cotton sweatshirt fleece (soft, fuzzy inside of winter hoodies) and 100% polyester polar fleece (lightweight, quick-drying mid-layer jackets). Both trap warm air in raised fibres.',
    practicalTip:
      'Synthetic polar fleece is great for wet or cold outdoor layering because it dries fast; cotton fleece is heavier and cozier for casual wear.',
    relatedLinks: [
      { label: 'Fleece', to: '/fabrics/fleece' },
      { label: 'Fleece vs Sherpa', to: '/compare/fleece-vs-sherpa' },
    ],
  },
  {
    id: 'twill-guide',
    term: 'Twill',
    category: 'Fabric & Weight',
    shortAnswer: 'A weave pattern with diagonal lines—not a specific fibre or garment fit.',
    explanation:
      'Twill is defined by its diagonal rib structure (such as 2x1 or 3x1 weave). Denim, chino cloth, and many flannel shirts are all twills. The diagonal weave makes fabric more durable, opaque, and supple than plain weave.',
    practicalTip:
      'Because "twill" only describes the weave, always check the fibre content too—100% cotton twill breathes well, while poly-cotton twill resists wrinkles.',
    relatedLinks: [
      { label: 'Twill', to: '/fabrics/twill' },
      { label: 'Chinos', to: '/glossary/chinos' },
    ],
  },
  {
    id: 'tapered-guide',
    term: 'Tapered',
    category: 'Fit & Sizing',
    shortAnswer: 'The leg narrows gradually from the knee down to the ankle.',
    explanation:
      'Tapered describes the lower-leg shape, not the thigh width. You can have a "relaxed tapered" trouser (roomy thighs, narrow ankle) or a "slim tapered" jean (close thighs, narrow ankle).',
    practicalTip:
      'If you have athletic thighs but dislike wide cuffs pooling over your sneakers, look for "athletic tapered" or "relaxed tapered" rather than "slim fit".',
    relatedLinks: [
      { label: 'Straight Fit vs Tapered Fit', to: '/compare/straight-fit-vs-tapered-fit' },
      { label: 'Tapered Fit', to: '/glossary/tapered-fit' },
    ],
  },
  {
    id: 'raglan-sleeves-guide',
    term: 'Raglan Sleeves',
    category: 'Construction',
    shortAnswer: 'Sleeves that extend in one continuous piece all the way to the collar.',
    explanation:
      'Instead of a vertical shoulder seam at the edge of your shoulder, a raglan sleeve has a diagonal seam running from the armpit to the neckline. Originally designed for mobility in sportswear and coats, it removes the hard shoulder point.',
    practicalTip:
      'Raglan sleeves are forgiving if your shoulder width falls between sizes, because there is no fixed shoulder seam that can look too wide or too narrow.',
    relatedLinks: [
      { label: 'Raglan T-Shirt', to: '/glossary/raglan' },
      { label: 'Shoulder Seam', to: '/glossary/shoulder-seam' },
    ],
  },
]
