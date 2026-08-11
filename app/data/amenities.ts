import type { Amenity } from '~/types/room'

export const amenityCatalog: Amenity[] = [
  { id: 'wifi', label: 'Free Wi-Fi', icon: 'lucide:wifi' },
  { id: 'ac', label: 'Air Conditioning', icon: 'lucide:snowflake' },
  { id: 'minibar', label: 'Minibar', icon: 'lucide:wine' },
  { id: 'safe', label: 'In-Room Safe', icon: 'lucide:lock' },
  { id: 'room-service', label: 'Room Service', icon: 'lucide:concierge-bell' },
  { id: 'desk', label: 'Work Desk', icon: 'lucide:laptop' },
  { id: 'lounge-access', label: 'Executive Lounge Access', icon: 'lucide:sofa' },
  { id: 'bathtub', label: 'Soaking Tub', icon: 'lucide:bath' },
  { id: 'butler', label: 'Butler Service', icon: 'lucide:bell' },
  { id: 'terrace', label: 'Private Terrace', icon: 'lucide:trees' }
]

export const hotelAmenities: Amenity[] = [
  { id: 'wifi', label: 'Free Wi-Fi', icon: 'lucide:wifi' },
  { id: 'restaurant', label: 'Restaurant', icon: 'lucide:utensils' },
  { id: 'bar', label: 'Bar', icon: 'lucide:martini' },
  { id: 'room-service', label: 'Room Service', icon: 'lucide:concierge-bell' },
  { id: 'transfer', label: 'Airport Transfer', icon: 'lucide:car' },
  { id: 'gym', label: 'Fitness Center', icon: 'lucide:dumbbell' },
  { id: 'spa', label: 'Spa', icon: 'lucide:flower-2' },
  { id: 'pool', label: 'Swimming Pool', icon: 'lucide:waves' },
  { id: 'conference', label: 'Conference Facilities', icon: 'lucide:presentation' },
  { id: 'parking', label: 'Parking', icon: 'lucide:square-parking' }
]

export function amenityLabel(id: string): Amenity | undefined {
  return amenityCatalog.find((a) => a.id === id)
}
