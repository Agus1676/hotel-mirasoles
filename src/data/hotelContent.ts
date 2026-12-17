import { HOTEL_MEDIA } from './media';

export interface RoomItem {
  id: string;
  name: string;
  category: string;
  capacity: number;
  capacityText: string;
  bedConfig: string;
  area: string;
  description: string;
  priceFrom: string;
  featured: boolean;
  images: string[];
  amenities: string[];
  variants?: {
    label: string;
    description?: string;
    images: string[];
  }[];
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  badge: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  author: string;
  origin: string;
  stayType: string;
  rating: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface HotelContent {
  version: string;
  hotel: {
    name: string;
    tagline: string;
    description: string;
    city: string;
    province: string;
    country: string;
    address: string;
    mapQuery: string;
    mapEmbedUrl: string;
    checkIn: string;
    checkOut: string;
    breakfastHours: string;
    breakfastSummary: string;
  };
  contact: {
    phone: string;
    whatsappNumber: string;
    whatsappDisplay: string;
    email: string;
    receptionHours: string;
  };
  promo: {
    active: boolean;
    text: string;
    btnText: string;
  };
  hero: {
    badge: string;
    titlePrefix: string;
    titleItalic: string;
    titleSuffix: string;
    subtitle: string;
    imageUrl: string;
  };
  essence: {
    eyebrow: string;
    titlePrefix: string;
    titleItalic: string;
    body: string;
    secondaryBody: string;
    primaryImage: string;
    detailImage: string;
  };
  rooms: RoomItem[];
  services: ServiceItem[];
  reviews: ReviewItem[];
  faqs: FaqItem[];
  security?: {
    adminPassword?: string;
  };
}

export const STORAGE_KEY = 'mirasoles_hotel_content_v4';

export const DEFAULT_HOTEL_CONTENT: HotelContent = {
  version: '4.0',
  hotel: {
    name: 'Hotel Los Mirasoles',
    tagline: 'Hospitalidad costera, luz natural y descanso en Necochea',
    description:
      'A pasos del mar y del Parque Miguel Lillo, Hotel Los Mirasoles combina la calidez de una atención familiar con habitaciones luminosas, sommiers de alta densidad y desayuno buffet artesanal incluido.',
    city: 'Necochea',
    province: 'Buenos Aires',
    country: 'Argentina',
    address: 'Calle 83 Nº 342, Necochea, Prov. de Buenos Aires',
    mapQuery: 'Calle 83 342, Necochea, Buenos Aires',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3106.666750393247!2d-58.7185!3d-38.5794!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9589d81d2e1b10a9%3A0x67c5147ff0f215d2!2sNecochea%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar',
    checkIn: '14:00 hs',
    checkOut: '10:00 hs',
    breakfastHours: '07:30 a 10:30 hs',
    breakfastSummary: 'Desayuno Buffet continental incluido todos los días (con opciones sin TACC)',
  },
  contact: {
    phone: '+54 9 2262 32-4248',
    whatsappNumber: '5492262324248',
    whatsappDisplay: '+54 9 2262 32-4248',
    email: 'Mirasoles.necochea@gmail.com',
    receptionHours: 'Atención 24 Horas',
  },
  promo: {
    active: true,
    text: 'Temporada en Necochea · Reservá directo por WhatsApp con 15% OFF en estadías de 5+ noches y Desayuno Buffet incluido.',
    btnText: 'Consultar tarifa directa',
  },
  hero: {
    badge: 'NECOCHEA · A 250 METROS DEL MAR',
    titlePrefix: 'Calidez, ',
    titleItalic: 'descanso',
    titleSuffix: ' y hospitalidad frente al mar',
    subtitle:
      'Habitaciones luminosas, desayuno buffet continental artesanal y la tranquilidad de sentirse bien recibido a pasos de la playa y el Parque Miguel Lillo.',
    imageUrl: HOTEL_MEDIA.hero.main,
  },
  essence: {
    eyebrow: 'La Esencia',
    titlePrefix: 'Un refugio sereno pensado para ',
    titleItalic: 'desconectar',
    body: 'En Hotel Los Mirasoles creemos que un buen viaje empieza con una habitación silenciosa, sábanas frescas de algodón y una mañana sin apuros frente a un buen café.',
    secondaryBody:
      'Ubicados sobre Calle 83, combinamos la cercanía real al mar y al centro comercial con la calidez de una atención directa las 24 horas.',
    primaryImage: HOTEL_MEDIA.essence.primary,
    detailImage: HOTEL_MEDIA.essence.detail,
  },
  rooms: [
    {
      id: 'doble-matrimonial',
      name: 'Habitación Doble Matrimonial',
      category: 'Parejas · 2 Huéspedes',
      capacity: 2,
      capacityText: 'Hasta 2 personas',
      bedConfig: '1 Sommier Matrimonial 1.80m',
      area: '22 m²',
      description:
        'Espaciosa y bañada por luz natural de mañana. Pensada para descansar sin interrupciones, con ropa blanca de percal, climatización silenciosa y vista abierta.',
      priceFrom: '$ 58.000',
      featured: true,
      images: [...HOTEL_MEDIA.rooms.dobleMatrimonial],
      amenities: [
        'Sommier King Size de resortes pocket',
        'TV pantalla plana con cable',
        'Climatización split frío/calor individual',
        'Frigobar silencioso',
        'Baño privado con secador de pelo',
        'Wi-Fi de fibra óptica dedicado',
      ],
    },
    {
      id: 'doble-twin',
      name: 'Habitación Doble Twin',
      category: 'Amigos & Trabajo · 2 Huéspedes',
      capacity: 2,
      capacityText: 'Hasta 2 personas',
      bedConfig: '2 Sommiers Individuales 0.90m',
      area: '22 m²',
      description:
        'Distribución práctica y luminosa con dos sommiers individuales independientes, escritorio de apoyo y excelente circulación para escapadas compartidas o viajes de trabajo.',
      priceFrom: '$ 55.000',
      featured: true,
      images: [...HOTEL_MEDIA.rooms.dobleTwin],
      amenities: [
        '2 Sommiers individuales de alta densidad',
        'Escritorio de trabajo y luz de lectura',
        'TV pantalla plana con cable',
        'Aire acondicionado frío/calor',
        'Wi-Fi libre de alta velocidad',
        'Servicio diario de mucama',
      ],
    },
    {
      id: 'triple-superior',
      name: 'Habitación Triple Superior',
      category: 'Grupos & Familias · 3 Huéspedes',
      capacity: 3,
      capacityText: 'Hasta 3 personas',
      bedConfig: '1 Matrimonial + 1 Individual',
      area: '28 m²',
      description:
        'Amplitud real para tres huéspedes sin resignar comodidad. Placard generoso, pava eléctrica para el mate de la tarde y baño completo con ventilación natural.',
      priceFrom: '$ 78.000',
      featured: true,
      images: [...HOTEL_MEDIA.rooms.tripleSuperior],
      amenities: [
        'Configuración versátil de camas sommier',
        'Frigobar y pava eléctrica',
        'TV pantalla plana con cable',
        'Climatización split frío/calor',
        'Baño privado amplio',
        'Caja de seguridad digital',
      ],
    },
    {
      id: 'triple-familiar',
      name: 'Habitación Triple Familiar',
      category: 'Familias & Grupos · 3 Huéspedes',
      capacity: 3,
      capacityText: 'Hasta 3 personas',
      bedConfig: '1 Matrimonial + 1 Individual',
      area: '30 m²',
      description:
        'Amplia habitación con sector matrimonial y sector individual integrados, escritorio de apoyo, placares amplios, ventilador de techo y calefacción central para una estadía cómoda en familia.',
      priceFrom: '$ 82.000',
      featured: true,
      images: [...HOTEL_MEDIA.rooms.tripleFamiliar],
      variants: [
        {
          label: 'Opción 1',
          images: [...HOTEL_MEDIA.rooms.tripleFamiliar],
        },
        {
          label: 'Opción 2 (N° 2)',
          description:
            'Segunda alternativa de Habitación Triple Familiar con gran ventanal y luz natural, cama matrimonial + cama individual, escritorio de apoyo y placard integrado.',
          images: [...HOTEL_MEDIA.rooms.tripleFamiliarOp2],
        },
        {
          label: 'Opción 3 (N° 3)',
          description:
            'Tercera alternativa de Habitación Triple Familiar con amplia circulación, cama matrimonial + cama individual en madera, cortinados luminosos, escritorio, TV pantalla plana y calefacción por radiador.',
          images: [...HOTEL_MEDIA.rooms.tripleFamiliarOp3],
        },
      ],
      amenities: [
        '1 Cama matrimonial + 1 cama individual',
        'TV pantalla plana con cable',
        'Ventilador de techo y calefacción',
        'Escritorio de apoyo y amplios placares',
        'Baño privado completo',
        'Wi-Fi de fibra óptica',
      ],
    },
    {
      id: 'departamento-familiar',
      name: 'Suite Familiar (2 Ambientes)',
      category: 'Familias · 4 a 5 Huéspedes',
      capacity: 5,
      capacityText: 'Hasta 4 o 5 personas',
      bedConfig: 'Dormitorio Matrimonial + Dormitorio Triple',
      area: '40 m²',
      description:
        'Amplia suite de dos ambientes comunicados con balcón privado y luminosa vista al frente sobre la calle 4. Brinda privacidad para los adultos y total comodidad para toda la familia en Necochea.',
      priceFrom: '$ 98.000',
      featured: true,
      images: [...HOTEL_MEDIA.rooms.departamentoFamiliar],
      amenities: [
        '2 Dormitorios comunicados independientes',
        'Balcón privado con vista a la calle 4',
        '2 TVs pantalla plana con cable (uno por ambiente)',
        'Climatización individual en ambos sectores',
        'Frigobar y microondas',
        'Baño completo con antebaño',
      ],
    },
  ],
  services: [
    {
      id: 'desayuno-buffet',
      number: '01',
      title: 'Desayuno Buffet Continental',
      subtitle: '07:30 a 10:30 hs · Incluido',
      description:
        'Café de grano recién molido, medialunas y facturas artesanales, pan de campo tostado, mermeladas regionales, frutas frescas, fiambres y sector seguro sin TACC para celíacos.',
      badge: 'Incluido',
    },
    {
      id: 'ubicacion',
      number: '02',
      title: 'Ubicación Costera Estratégica',
      subtitle: 'Calle 83 Nº 342 · A 250m del mar',
      description:
        'A dos cuadras y media de las playas principales, a pasos de la peatonal gastronómica y a 600 metros de los senderos del Parque Miguel Lillo.',
      badge: 'Centro & Playa',
    },
    {
      id: 'cocheras',
      number: '03',
      title: 'Cocheras Propias en el Predio',
      subtitle: 'Cubiertas & semicubiertas',
      description:
        'Estacionamiento protegido dentro del predio del hotel con acceso cómodo para viajar tranquilo durante toda la temporada (sujeto a reserva previa).',
      badge: 'Seguridad',
    },
    {
      id: 'wifi',
      number: '04',
      title: 'Wi-Fi Fibra Óptica',
      subtitle: 'Cobertura simétrica sin cargo',
      description:
        'Conexión estable de alta velocidad en todas las habitaciones, salón desayunador y áreas comunes, apta para videollamadas o streaming.',
      badge: 'Alta velocidad',
    },
    {
      id: 'recepcion',
      number: '05',
      title: 'Recepción & Asistencia 24 hs',
      subtitle: 'Check-in 14:00 hs · Check-out 10:00 hs',
      description:
        'Atención presencial las 24 horas, custodia gratuita de equipaje antes del ingreso o después del egreso y asesoramiento turístico local.',
      badge: '24 Horas',
    },
    {
      id: 'mucama',
      number: '06',
      title: 'Servicio Diario de Mucama',
      subtitle: 'Ropa blanca de percal',
      description:
        'Limpieza y desinfección diaria de habitaciones, reposición de toallas de alto gramaje y cuidado minucioso de cada detalle.',
      badge: 'Diario',
    },
  ],
  reviews: [
    {
      id: 'rev-1',
      quote:
        'La calidez de la atención y la limpieza de las habitaciones hacen la diferencia. El desayuno con medialunas calentitas y opciones sin TACC nos resolvió todas las mañanas.',
      author: 'Carolina & Martín Rossi',
      origin: 'Tandil, Buenos Aires',
      stayType: 'Suite Familiar · Enero',
      rating: '4.9 / 5',
    },
    {
      id: 'rev-2',
      quote:
        'Excelente ubicación en Calle 83: dejás el auto en la cochera y caminás a la playa y a cenar. Súper silencioso para descansar bien.',
      author: 'Federico Ledesma',
      origin: 'Ciudad de Buenos Aires',
      stayType: 'Doble Matrimonial · Febrero',
      rating: '4.8 / 5',
    },
    {
      id: 'rev-3',
      quote:
        'Nos recibieron antes del check-in y nos guardaron las valijas el último día para aprovechar la playa hasta tarde. Un hotel 3 estrellas sumamente prolijo.',
      author: 'Luciana Méndez',
      origin: 'La Plata, Buenos Aires',
      stayType: 'Triple Superior · Marzo',
      rating: '4.9 / 5',
    },
    {
      id: 'rev-4',
      quote:
        'Habitaciones amplias, aire acondicionado silencioso y camas muy cómodas. Volveremos la próxima temporada sin dudarlo.',
      author: 'Gustavo & Valeria Pereyra',
      origin: 'Bahía Blanca, Buenos Aires',
      stayType: 'Doble Twin · Enero',
      rating: '4.9 / 5',
    },
  ],
  faqs: [
    {
      q: '¿Cuáles son los horarios oficiales de Check-in y Check-out?',
      a: 'El Check-in es a partir de las 14:00 hs y el Check-out es hasta las 10:00 hs. Disponemos de custodia gratuita de equipaje antes del ingreso o luego de dejar la habitación.',
    },
    {
      q: '¿El desayuno buffet está incluido en todas las tarifas?',
      a: 'Sí. Todas nuestras tarifas incluyen Desayuno Buffet continental artesanal de 07:30 a 10:30 hs, con sector exclusivo libre de gluten (sin TACC).',
    },
    {
      q: '¿Cómo reservo con tarifa directa sin comisiones?',
      a: 'Escribiéndonos directamente por WhatsApp al +54 9 2262 32-4248 o usando el cotizador online accedés a nuestra tarifa directa garantizada y 15% OFF en estadías de 5+ noches.',
    },
    {
      q: '¿Cuentan con cocheras?',
      a: 'Sí, disponemos de cocheras cubiertas y semicubiertas en el predio. Indicanos al consultar si viajás con vehículo para reservar tu lugar.',
    },
  ],
};

export function mergeWithDefaults(parsed: Partial<HotelContent>): HotelContent {
  const mergedHotel = { ...DEFAULT_HOTEL_CONTENT.hotel, ...(parsed.hotel || {}) };
  if (!mergedHotel.name || mergedHotel.name.trim() === 'Hotel Mirasoles') {
    mergedHotel.name = 'Hotel Los Mirasoles';
  }
  if (mergedHotel.description?.includes('Hotel Mirasoles')) {
    mergedHotel.description = mergedHotel.description.replace(/Hotel Mirasoles/g, 'Hotel Los Mirasoles');
  }

  const mergedEssence = { ...DEFAULT_HOTEL_CONTENT.essence, ...(parsed.essence || {}) };
  if (mergedEssence.body?.includes('Hotel Mirasoles')) {
    mergedEssence.body = mergedEssence.body.replace(/Hotel Mirasoles/g, 'Hotel Los Mirasoles');
  }

  const rawRooms =
    Array.isArray(parsed.rooms) && parsed.rooms.length ? parsed.rooms : DEFAULT_HOTEL_CONTENT.rooms;
  const migratedRooms: RoomItem[] = rawRooms.map((room): RoomItem => {
    const isSuite = room.id === 'departamento-familiar';
    const updatedAmenities = (room.amenities || []).map((item) => {
      if (/smart\s*tv|tv\s*lcd/i.test(item)) {
        return isSuite
          ? '2 TVs pantalla plana con cable (uno por ambiente)'
          : 'TV pantalla plana con cable';
      }
      if (isSuite && /balc[oó]n privado/i.test(item) && !/calle\s*4/i.test(item)) {
        return 'Balcón privado con vista a la calle 4';
      }
      return item;
    });

    if (isSuite && !updatedAmenities.some((item) => /calle\s*4/i.test(item))) {
      updatedAmenities.splice(1, 0, 'Balcón privado con vista a la calle 4');
    }

    const updatedDescription =
      isSuite && room.description && !/calle\s*4/i.test(room.description)
        ? DEFAULT_HOTEL_CONTENT.rooms.find((r) => r.id === 'departamento-familiar')?.description ||
          room.description
        : room.description;

    const updatedImages =
      room.id === 'doble-matrimonial' &&
      room.images?.some((img) => img.includes('images.unsplash.com'))
        ? [...HOTEL_MEDIA.rooms.dobleMatrimonial]
        : room.images;

    return {
      ...room,
      images: updatedImages,
      description: updatedDescription,
      amenities: updatedAmenities,
      variants:
        room.id === 'triple-familiar' && (!room.variants || room.variants.length < 3)
          ? DEFAULT_HOTEL_CONTENT.rooms.find((r) => r.id === 'triple-familiar')?.variants
          : room.variants,
    };
  });

  if (!migratedRooms.some((r) => r.id === 'triple-familiar')) {
    const tripleFamiliarDefault = DEFAULT_HOTEL_CONTENT.rooms.find(
      (r) => r.id === 'triple-familiar'
    );
    if (tripleFamiliarDefault) {
      migratedRooms.push(tripleFamiliarDefault);
    }
  }

  return {
    ...DEFAULT_HOTEL_CONTENT,
    ...parsed,
    hotel: mergedHotel,
    contact: { ...DEFAULT_HOTEL_CONTENT.contact, ...(parsed.contact || {}) },
    promo: { ...DEFAULT_HOTEL_CONTENT.promo, ...(parsed.promo || {}) },
    hero: { ...DEFAULT_HOTEL_CONTENT.hero, ...(parsed.hero || {}) },
    essence: mergedEssence,
    rooms: migratedRooms,
    services:
      Array.isArray(parsed.services) && parsed.services.length
        ? parsed.services
        : DEFAULT_HOTEL_CONTENT.services,
    reviews:
      Array.isArray(parsed.reviews) && parsed.reviews.length
        ? parsed.reviews
        : DEFAULT_HOTEL_CONTENT.reviews,
    faqs:
      Array.isArray(parsed.faqs) && parsed.faqs.length ? parsed.faqs : DEFAULT_HOTEL_CONTENT.faqs,
  };
}

export function getHotelContent(): HotelContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_HOTEL_CONTENT;
    return mergeWithDefaults(JSON.parse(raw));
  } catch {
    return DEFAULT_HOTEL_CONTENT;
  }
}

export function saveHotelContent(data: HotelContent): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('hotelContentUpdated', { detail: data }));
    return true;
  } catch (err) {
    console.error('Error guardando contenido en localStorage:', err);
    return false;
  }
}

export async function fetchHotelContentFromServer(): Promise<HotelContent | null> {
  try {
    const res = await fetch('/api/content', { cache: 'no-store' });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json?.content) return null;
    const merged = mergeWithDefaults(json.content);
    saveHotelContent(merged);
    return merged;
  } catch {
    return null;
  }
}

export async function saveHotelContentToServer(
  data: HotelContent,
  adminPassword: string
): Promise<{ ok: boolean; error?: string; offline?: boolean }> {
  saveHotelContent(data);
  try {
    const res = await fetch('/api/content', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-admin-password': adminPassword,
      },
      body: JSON.stringify({ content: data }),
    });
    if (res.status === 401) {
      return { ok: false, error: 'Contraseña incorrecta para guardar en SQL.' };
    }
    if (res.status === 413) {
      return {
        ok: false,
        error: 'Las fotos pesan demasiado juntas (límite 4.5 MB). Eliminá alguna foto o subí menos a la vez.',
      };
    }
    if (!res.ok) {
      return {
        ok: false,
        offline: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1',
        error: `Error del servidor SQL (HTTP ${res.status}).`,
      };
    }
    return { ok: true };
  } catch {
    return { ok: false, offline: true, error: 'Guardado local; sin conexión a API SQL.' };
  }
}

export interface BookingInquiry {
  id: number;
  guestName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  roomName: string;
  adults: number;
  children: number;
  parking: boolean;
  comments: string;
  source: string;
  createdAt: string;
}

export function submitBookingInquiry(payload: Omit<BookingInquiry, 'id' | 'createdAt'>): void {
  try {
    fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Non-blocking
  }
}

export async function fetchInquiriesFromServer(adminPassword: string): Promise<BookingInquiry[]> {
  try {
    const res = await fetch('/api/inquiries', {
      headers: { 'x-admin-password': adminPassword },
      cache: 'no-store',
    });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json?.inquiries) ? json.inquiries : [];
  } catch {
    return [];
  }
}

export async function deleteInquiryFromServer(
  id: number,
  adminPassword: string
): Promise<boolean> {
  try {
    const res = await fetch(`/api/inquiries?id=${id}`, {
      method: 'DELETE',
      headers: { 'x-admin-password': adminPassword },
    });
    return res.ok;
  } catch {
    return false;
  }
}

export function resetHotelContent(): HotelContent {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_HOTEL_CONTENT));
  window.dispatchEvent(new CustomEvent('hotelContentUpdated', { detail: DEFAULT_HOTEL_CONTENT }));
  return DEFAULT_HOTEL_CONTENT;
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const cleanNumber = (whatsappNumber || '5492262324248').replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
