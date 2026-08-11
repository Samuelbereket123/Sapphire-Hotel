import type { RoomType } from '~/types/room'

// NOTE: Mock content for the frontend-first milestone. Photography is
// placeholder editorial stock (Unsplash) standing in for real hotel
// photography until Supabase Storage is wired up. Pricing/copy is illustrative.
export const rooms: RoomType[] = [
  {
    id: 'r1',
    slug: 'deluxe-room',
    name: 'Deluxe Room',
    tagline: 'Warm, quiet, and generously proportioned',
    description: 'A calm retreat with a king bed, garden views, and considered detail throughout.',
    longDescription:
      'The Deluxe Room sets the tone for a stay at Sapphire — warm timber tones, a deep soaking tub, and a private balcony overlooking the garden courtyard. Designed for travelers who want quiet comfort without compromise.',
    capacity: 2,
    bed: '1 King Bed',
    sizeSqm: 32,
    pricePerNight: 180,
    images: [
      { url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?q=80&w=2400', alt: 'Deluxe Room bed and window light' },
      { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2400', alt: 'Deluxe Room seating area' },
      { url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=2400', alt: 'Deluxe Room detail' }
    ],
    amenities: ['wifi', 'ac', 'minibar', 'safe', 'room-service'],
    featured: true
  },
  {
    id: 'r2',
    slug: 'deluxe-twin',
    name: 'Deluxe Twin',
    tagline: 'Two beds, one exceptional stay',
    description: 'Twin queen beds in a light-filled room, ideal for colleagues or friends traveling together.',
    longDescription:
      'The Deluxe Twin mirrors the comfort of our Deluxe Room with two queen beds, a dedicated work nook, and floor-to-ceiling windows that fill the space with soft morning light.',
    capacity: 2,
    bed: '2 Queen Beds',
    sizeSqm: 34,
    pricePerNight: 195,
    images: [
      { url: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=2400', alt: 'Deluxe Twin room' },
      { url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=2400', alt: 'Deluxe Twin beds' },
      { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2400', alt: 'Deluxe Twin window seat' }
    ],
    amenities: ['wifi', 'ac', 'minibar', 'safe', 'desk'],
    featured: true
  },
  {
    id: 'r3',
    slug: 'executive-room',
    name: 'Executive Room',
    tagline: 'Elevated comfort for the discerning traveler',
    description: 'A refined room with lounge seating, premium linens, and skyline views.',
    longDescription:
      'The Executive Room adds a private lounge corner, upgraded linens, and access to the Executive Lounge — a quiet space for morning coffee or an evening drink before dinner.',
    capacity: 2,
    bed: '1 King Bed',
    sizeSqm: 38,
    pricePerNight: 240,
    images: [
      { url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2400', alt: 'Executive Room bathroom' },
      { url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=2400', alt: 'Executive Room bed detail' },
      { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2400', alt: 'Executive Room view' }
    ],
    amenities: ['wifi', 'ac', 'minibar', 'safe', 'lounge-access', 'room-service'],
    featured: true
  },
  {
    id: 'r4',
    slug: 'junior-suite',
    name: 'Junior Suite',
    tagline: 'A separate living space, all to yourself',
    description: 'An open-plan suite with a distinct lounge area, perfect for longer stays.',
    longDescription:
      'The Junior Suite offers a true separation between rest and relaxation — a lounge area with a daybed, a generous work surface, and a bathroom finished in warm stone.',
    capacity: 3,
    bed: '1 King Bed + Daybed',
    sizeSqm: 48,
    pricePerNight: 310,
    images: [
      { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?q=80&w=2400', alt: 'Junior Suite living area' },
      { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2400', alt: 'Junior Suite bedroom' },
      { url: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2400', alt: 'Junior Suite detail' }
    ],
    amenities: ['wifi', 'ac', 'minibar', 'safe', 'lounge-access', 'bathtub'],
    featured: true
  },
  {
    id: 'r5',
    slug: 'executive-suite',
    name: 'Executive Suite',
    tagline: 'Space, light, and effortless service',
    description: 'A full suite with separate living and dining areas, and dedicated butler service.',
    longDescription:
      'The Executive Suite is built for guests who need room to think, meet, or simply unwind — a full living and dining area, a marble bathroom, and dedicated butler service throughout the stay.',
    capacity: 4,
    bed: '1 King Bed + Sofa Bed',
    sizeSqm: 62,
    pricePerNight: 420,
    images: [
      { url: 'https://images.unsplash.com/photo-1591088398332-8a7791972843?q=80&w=2400', alt: 'Executive Suite living room' },
      { url: 'https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?q=80&w=2400', alt: 'Executive Suite bedroom' },
      { url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2400', alt: 'Executive Suite dining area' }
    ],
    amenities: ['wifi', 'ac', 'minibar', 'safe', 'butler', 'bathtub', 'lounge-access'],
    featured: false
  },
  {
    id: 'r6',
    slug: 'presidential-suite',
    name: 'Presidential Suite',
    tagline: 'The Sapphire signature stay',
    description: 'Our most exclusive address — a private terrace, dedicated service, and uninterrupted views.',
    longDescription:
      'The Presidential Suite is the pinnacle of the Sapphire experience: a private terrace, a dedicated service team, an in-suite dining room, and interiors finished with the same care as the hotel\'s public rooms.',
    capacity: 4,
    bed: '1 King Bed + 2 Sofa Beds',
    sizeSqm: 95,
    pricePerNight: 780,
    images: [
      { url: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=2400', alt: 'Presidential Suite terrace' },
      { url: 'https://images.unsplash.com/photo-1611048267451-e6ed903d4a38?q=80&w=2400', alt: 'Presidential Suite living area' },
      { url: 'https://images.unsplash.com/photo-1544124499-58912cbddaad?q=80&w=2400', alt: 'Presidential Suite entrance' }
    ],
    amenities: ['wifi', 'ac', 'minibar', 'safe', 'butler', 'bathtub', 'lounge-access', 'terrace'],
    featured: false
  }
]

export function getRoomBySlug(slug: string): RoomType | undefined {
  return rooms.find((room) => room.slug === slug)
}
