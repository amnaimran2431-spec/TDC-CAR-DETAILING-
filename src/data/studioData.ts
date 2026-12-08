import heroPorscheStudio from '../assets/images/hero_porsche_studio_1796728156093.jpg';
import introDetailingCraft from '../assets/images/intro_detailing_craft_1796728156651.jpg';
import serviceFoamExterior from '../assets/images/service_foam_exterior_1796728157150.jpg';
import serviceInteriorLeather from '../assets/images/service_interior_leather_1796728158327.jpg';
import serviceCeramicGloss from '../assets/images/service_ceramic_gloss_1796728158087.jpg';
import bannerDarkGt from '../assets/images/banner_dark_gt_1796728158099.jpg';

export const STUDIO_INFO = {
  brand: 'TDC DETAILING STUDIO',
  shortBrand: 'TDC',
  tagline: 'Precision. Protection. Perfection.',
  phoneDisplay: '0327 6966966',
  phoneHref: 'tel:+923276966966',
  whatsappHref: 'https://wa.me/923276966966',
  address: 'Total Parco Petrol Pump, SA Gardens, Phase 2, Kala Shah Kaku, 39020, Pakistan.',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Total+Parco+Petrol+Pump+SA+Gardens+Phase+2+Kala+Shah+Kaku+39020+Pakistan',
  hours: 'Monday – Sunday · 10:00 AM – 9:00 PM',
} as const;

export const STUDIO_MEDIA = {
  heroPorscheStudio,
  introDetailingCraft,
  serviceFoamExterior,
  serviceInteriorLeather,
  serviceCeramicGloss,
  bannerDarkGt,
} as const;

export interface ServiceItem {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  duration: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
}

export const SIGNATURE_SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'exterior-detailing',
    title: 'Exterior Detailing',
    subtitle: 'Decontamination · Clay Bar · Gloss Sealant',
    description:
      'A comprehensive exterior restoration engineered to strip embedded iron fallout, road tar, and mineral residue while revitalizing paintwork clarity, wheel barrels, brake calipers, and glass.',
    deliverables: [
      'Two-stage pH-neutral foam & chemical iron decontamination',
      'Fine-grade clay treatment for glass-smooth clearcoat',
      'Wheel arch, barrel, caliper & hydrophobic tire dressing',
    ],
    duration: '4 – 6 Hours',
    image: heroPorscheStudio,
    imageAlt: 'Jet-black Porsche 911 GT3 freshly detailed inside TDC studio lighting',
    imagePosition: 'object-center',
  },
  {
    number: '02',
    id: 'interior-detailing',
    title: 'Interior Detailing',
    subtitle: 'Nappa Leather · Alcantara · Cabin Sanitization',
    description:
      'White-glove cabin preservation tailored for stitched leather, Alcantara steering surfaces, carbon inlays, and piano-black consoles using gentle steam extraction and matte conditioning.',
    deliverables: [
      'Deep horsehair brush agitation across vents, seams & switchgear',
      'pH-balanced Nappa leather cleaning & OEM matte UV nourishment',
      'Dry-vapor thermal sanitization & odor neutralization',
    ],
    duration: '4 – 5 Hours',
    image: serviceInteriorLeather,
    imageAlt: 'Porsche 911 luxury stitched leather and Alcantara cockpit with detailing brush',
    imagePosition: 'object-center',
  },
  {
    number: '03',
    id: 'ceramic-coating',
    title: 'Ceramic Coating',
    subtitle: 'SiO2 Armor · Extreme Hydrophobicity · UV Shield',
    description:
      'Crystalline nano-ceramic protection chemically bonded to corrected paintwork, delivering deep liquid reflection, intense water beading, and lasting resistance against UV oxidation and road grime.',
    deliverables: [
      'Multi-layer 9H SiO2 clearcoat & wheel face ceramic bonding',
      'High-contact angle hydrophobic water & dirt repellency',
      'Infrared-assisted curing in our climate-controlled studio bay',
    ],
    duration: '1 – 2 Days',
    image: serviceCeramicGloss,
    imageAlt: 'Tightly beaded water droplets on mirror-black ceramic-coated Porsche fender',
    imagePosition: 'object-center',
  },
  {
    number: '04',
    id: 'paint-correction',
    title: 'Paint Correction',
    subtitle: 'Swirl Removal · Haze Elimination · Mirror Depth',
    description:
      'Precision multi-stage machine polishing calibrated to your clearcoat thickness, systematically removing wash swirls, sanding marks, oxidation, and holograms for true optical clarity.',
    deliverables: [
      'Ultrasonic paint depth gauge mapping across every panel',
      'Multi-step rotary & dual-action cutting and jeweling polish',
      'CRI swirl-finder inspection under dark studio bay illumination',
    ],
    duration: '1 – 3 Days',
    image: introDetailingCraft,
    imageAlt: 'Master technician inspecting black Porsche paintwork with precision LED swirl light',
    imagePosition: 'object-center',
  },
  {
    number: '05',
    id: 'paint-protection',
    title: 'Paint Protection',
    subtitle: 'Self-Healing PPF · Stone Chip Defense · Edge Wrapped',
    description:
      'Optically invisible polyurethane Paint Protection Film precision-installed over high-impact zones or full body panels to absorb rock chips, highway debris, and light abrasions effortlessly.',
    deliverables: [
      'Heat-activated self-healing elastomeric topcoat',
      'Seamless wrapped edges for an undetectable factory finish',
      'Non-yellowing UV stability backed by hydrophobic top layer',
    ],
    duration: '2 – 4 Days',
    image: bannerDarkGt,
    imageAlt: 'Black luxury grand tourer protected with invisible gloss paint protection film',
    imagePosition: 'object-center',
  },
  {
    number: '06',
    id: 'premium-car-wash',
    title: 'Premium Car Wash',
    subtitle: 'Snow Foam · Deionized Rinse · Touchless Air Dry',
    description:
      'A swirl-safe maintenance ritual engineered to preserve ceramic coatings and delicate dark finishes using thick lubricating snow foam, plush wash mitts, and filtered warm air drying.',
    deliverables: [
      'Pre-wash snow foam dwell to safely lift abrasive grit',
      'Grit-guard two-bucket contact wash with ultra-plush microfiber',
      'Filtered touchless air blower drying & quick-detailer gloss boost',
    ],
    duration: '60 – 90 Mins',
    image: serviceFoamExterior,
    imageAlt: 'Luxury black Porsche coupe bathed in dense snow foam inside dark wash bay',
    imagePosition: 'object-center',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  vehicle: string;
  treatment: string;
  image: string;
  alt: string;
  spanClass: string;
  aspectClass: string;
}

export const WORK_GALLERY: GalleryItem[] = [
  {
    id: 'work-gt3',
    title: 'Obsidian GT3 Concours Preparation',
    vehicle: 'Porsche 911 GT3',
    treatment: '3-Stage Paint Correction · 9H Ceramic Armor',
    image: heroPorscheStudio,
    alt: 'Black Porsche 911 GT3 with gold wheels inside TDC Detailing Studio',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'work-cockpit',
    title: 'Bespoke Alcantara & Leather Preservation',
    vehicle: 'Porsche 911 Carrera',
    treatment: 'Interior Detailing · Matte Leather Conditioning',
    image: serviceInteriorLeather,
    alt: 'Black leather and Alcantara sports car interior detailed to factory finish',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'work-hydro',
    title: 'Liquid Glass Hydrophobic Finish',
    vehicle: 'Jet Black Metallic',
    treatment: 'Dual-Layer SiO2 Ceramic · Infrared Cured',
    image: serviceCeramicGloss,
    alt: 'Close-up hydrophobic water beads on freshly ceramic coated black paint',
    spanClass: 'md:col-span-5',
    aspectClass: 'aspect-[4/3] md:aspect-auto md:h-full',
  },
  {
    id: 'work-silhouette',
    title: 'Full-Body Satin & Gloss PPF Shield',
    vehicle: 'Grand Tourer Coupe',
    treatment: 'Full Front & Rocker PPF · Optical Sealant',
    image: bannerDarkGt,
    alt: 'Side silhouette of black grand tourer under architectural light beams',
    spanClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
];

export const WHY_TDC_PILLARS = [
  {
    index: '01',
    title: 'Attention to Detail',
    description:
      'Every emblem recess, caliper barrel, and clearcoat contour is inspected under calibrated CRI studio lighting before handover.',
    iconName: 'eye' as const,
  },
  {
    index: '02',
    title: 'Professional Care',
    description:
      'Strict two-bucket filtration, single-use plush microfibers, and pH-balanced formulas engineered for delicate factory finishes.',
    iconName: 'shield' as const,
  },
  {
    index: '03',
    title: 'Quality-Focused Work',
    description:
      'We never rush a cure time or skip a polishing pass. Our standards are measured in microns removed and gloss units gained.',
    iconName: 'sparkles' as const,
  },
  {
    index: '04',
    title: 'Premium Experience',
    description:
      'Private appointment bays at SA Gardens, transparent pre-work paint assessments, and effortless WhatsApp concierge scheduling.',
    iconName: 'award' as const,
  },
];
