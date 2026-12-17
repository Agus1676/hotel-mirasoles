/**
 * CENTRALIZED MEDIA REGISTRY - HOTEL LOS MIRASOLES (NECOCHEA)
 * Para reemplazar por fotos reales del hotel, simplemente cambiá las URLs
 * en este único archivo (o apuntalas a /media/archivo.jpg dentro de public/).
 */
export const HOTEL_MEDIA = {
  hero: {
    main: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1920&q=85',
    alt: 'Habitación luminosa con luz natural de mañana en Hotel Los Mirasoles, Necochea',
  },
  essence: {
    primary: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
    primaryAlt: 'Interior cálido y luminoso de Hotel Los Mirasoles en Necochea',
    detail: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85',
    detailAlt: 'Detalle de ropa blanca de algodón y confort en habitaciones',
  },
  breakfast: {
    main: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1400&q=85',
    alt: 'Desayuno buffet continental artesanal con cafetería y pastelería en Hotel Los Mirasoles',
  },
  services: {
    'desayuno-buffet': {
      src: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1200&q=85',
      alt: 'Desayuno Buffet Continental artesanal con cafetería y medialunas',
    },
    ubicacion: {
      src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
      alt: 'Playas de Necochea a 250 metros de Hotel Los Mirasoles',
    },
    cocheras: {
      src: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&w=1200&q=85',
      alt: 'Cocheras cubiertas y semicubiertas dentro del predio del hotel',
    },
    wifi: {
      src: 'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1200&q=85',
      alt: 'Espacio de descanso y escritorio con Wi-Fi de fibra óptica',
    },
    recepcion: {
      src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=85',
      alt: 'Recepción cálida con atención las 24 horas en Hotel Los Mirasoles',
    },
    mucama: {
      src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=85',
      alt: 'Servicio diario de mucama y ropa blanca de algodón de percal',
    },
  } as Record<string, { src: string; alt: string }>,
  rooms: {
    dobleMatrimonial: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=85',
    ],
    dobleTwin: [
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85',
    ],
    tripleSuperior: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1400&q=85',
    ],
    tripleFamiliar: [
      '/media/triple-familiar-1.jpg',
      '/media/triple-familiar-2.jpg',
      '/media/triple-familiar-3.jpg',
      '/media/triple-familiar-4.jpg',
    ],
    tripleFamiliarOp2: [
      '/media/triple-familiar-op2-1.jpg',
      '/media/triple-familiar-op2-2.jpg',
    ],
    tripleFamiliarOp3: [
      '/media/triple-familiar-op3-1.jpg',
      '/media/triple-familiar-op3-2.jpg',
    ],
    departamentoFamiliar: [
      'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1400&q=85',
      'https://images.unsplash.com/photo-1595576508898-0ad5c879a061?auto=format&fit=crop&w=1400&q=85',
    ],
  },
} as const;
