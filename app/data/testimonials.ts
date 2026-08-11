export interface Testimonial {
  id: string
  quote: string
  name: string
  context: string
  rating: number
}

export const testimonials: Testimonial[] = [
  {
    id: 't1',
    quote: 'Every detail felt considered — the room, the light, the quiet. I left already planning the next visit.',
    name: 'Amara Tesfaye',
    context: 'Anniversary stay, Executive Suite',
    rating: 5
  },
  {
    id: 't2',
    quote: 'The kind of hospitality you remember. Nothing felt like a transaction, everything felt like care.',
    name: 'James Whitfield',
    context: 'Business stay, Executive Room',
    rating: 5
  },
  {
    id: 't3',
    quote: 'Understated luxury done right. Beautiful without ever being loud about it.',
    name: 'Liya Bekele',
    context: 'Weekend stay, Junior Suite',
    rating: 5
  }
]
