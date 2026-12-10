// Edit this single file to update business details, services, and imagery.
export const site = {
  brand: '3B CAR Wash',
  tagline: 'Clean on the outside. Fresh on the inside.',
  description:
    'Welcome to our professional car washing and detailing service, where we transform every vehicle into a masterpiece of cleanliness and care. From thorough exterior washing to meticulous interior cleaning, we bring a fresh, polished look to every surface.',
  phone: '+91 7871948013',
  phoneHref: 'tel:+917871948013',
  email: '3brothersgoal@gmail.com',
  location: 'Doorstep car wash and detailing service — contact us for your area',
  hours: [
    { days: 'Monday – Friday', time: '8:00 AM – 7:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 6:00 PM' },
    { days: 'Sunday', time: '10:00 AM – 4:00 PM' },
  ],
  // Replace with the business WhatsApp number in full international format, digits only.
  whatsapp: '7871948013',
  social: {
    instagram: 'https://www.instagram.com/3_brothers_carwash/',
    facebook: 'https://www.facebook.com/profile.php?id=61558542802398',
    youtube: 'https://www.youtube.com/@Talkwithsuryas/featured',
  },
};

export const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Products', href: '/products' },
  { label: 'Why Choose Us', href: '/#why-choose-us' },
  { label: 'Contact', href: '/#contact' },
];

export type Service = {
  title: string;
  description: string;
  image: string;
  icon: string;
};

export const services: Service[] = [
  {
    title: 'Exterior Car Wash',
    description:
      'Get your car looking brand new with our thorough exterior washing service. We remove dirt, grime, and road residue to reveal a brilliant shine.',
    image:
      'https://images.pexels.com/photos/6873079/pexels-photo-6873079.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    icon: 'car',
  },
  {
    title: 'Interior Car Wash',
    description:
      'Revitalize your vehicle’s cabin with deep cleaning for seats, carpets, and surfaces. We remove dust, stains, and allergens for a fresh, comfortable ride.',
    image:
      'https://images.pexels.com/photos/6873185/pexels-photo-6873185.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    icon: 'armchair',
  },
  {
    title: 'Shampoo Car Wash',
    description:
      'Our shampoo car washing service gives your vehicle a deep, luxurious clean that goes beyond the surface, leaving it gleaming and refreshed.',
    image:
      'https://images.pexels.com/photos/6873174/pexels-photo-6873174.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    icon: 'droplets',
  },
  {
    title: 'Foam Car Wash',
    description:
      'Our foam car washing service coats your vehicle in thick, gentle foam that lifts away dirt without scratching for a spotless, smooth finish.',
    image:
      'https://images.pexels.com/photos/6873103/pexels-photo-6873103.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    icon: 'sparkles',
  },
  {
    title: 'Car Polishing',
    description:
      'Bring back the brilliant finish of your vehicle with careful polishing and a professional eye for every panel.',
    image:
      'https://images.pexels.com/photos/14615269/pexels-photo-14615269.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    icon: 'circleDot',
  },
  {
    title: 'Full Car Detailing',
    description:
      'Complete interior and exterior care that transforms every surface into a clean, polished, and comfortable finish.',
    image:
      'https://images.pexels.com/photos/29566864/pexels-photo-29566864.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    icon: 'crown',
  },
];

export const galleryImages = [
  {
    src: 'https://images.pexels.com/photos/6872595/pexels-photo-6872595.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    alt: 'Sleek black car with headlights on in a bright detailing studio',
    caption: 'Studio Finish',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/20856507/pexels-photo-20856507.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    alt: 'Car covered in soapy foam during an outdoor wash',
    caption: 'Foam Bath',
    span: 'short',
  },
  {
    src: 'https://images.pexels.com/photos/6873100/pexels-photo-6873100.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    alt: 'Detailer cleaning the interior of a car at night',
    caption: 'Interior Care',
    span: 'short',
  },
  {
    src: 'https://images.pexels.com/photos/6870296/pexels-photo-6870296.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    alt: 'Hands using a polishing machine on a car surface in a garage',
    caption: 'Machine Polishing',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/37495458/pexels-photo-37495458.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    alt: 'Close-up of a luxury car wheel with a mirror finish',
    caption: 'Wheel Detail',
    span: 'short',
  },
  {
    src: 'https://images.pexels.com/photos/6872573/pexels-photo-6872573.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    alt: 'Close-up of a luxury black car tail light',
    caption: 'Perfect Curves',
    span: 'short',
  },
  {
    src: 'https://images.pexels.com/photos/5213023/pexels-photo-5213023.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    alt: 'Elegant white leather interior of a luxury car',
    caption: 'Leather Revival',
    span: 'short',
  },
  {
    src: 'https://images.pexels.com/photos/4870737/pexels-photo-4870737.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    alt: 'Car side mirror covered in soap suds',
    caption: 'Hand Wash',
    span: 'tall',
  },
  {
    src: 'https://images.pexels.com/photos/6873190/pexels-photo-6873190.jpeg?auto=compress&cs=tinysrgb&w=940&h=650&fit=crop',
    alt: 'Polished luxury car headlight close-up',
    caption: 'Crystal Optics',
    span: 'short',
  },
];

// Hero + About imagery
export const heroImage =
  'https://images.pexels.com/photos/6872595/pexels-photo-6872595.jpeg?auto=compress&cs=tinysrgb&w=1600';
export const aboutImage =
  'https://images.pexels.com/photos/4876639/pexels-photo-4876639.jpeg?auto=compress&cs=tinysrgb&w=940&h=1100&fit=crop';
