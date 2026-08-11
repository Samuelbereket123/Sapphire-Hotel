export interface RoomImage {
  url: string
  alt: string
}

export interface Amenity {
  id: string
  label: string
  icon: string
}

export interface RoomType {
  id: string
  slug: string
  name: string
  tagline: string
  description: string
  longDescription: string
  capacity: number
  bed: string
  sizeSqm: number
  pricePerNight: number
  images: RoomImage[]
  amenities: string[]
  featured: boolean
}
