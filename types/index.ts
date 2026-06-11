export type Ticket = {
  name: string;
  price: number;
};

export type EventStatus = "Available" | "Sold Out" | "Limited";

export type Event = {
  id: number;
  title: string;
  slug: string;
  category: string;
  image: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  organizer: string;
  description: string;
  highlights: string[];
  rules: string[];
  tickets: Ticket[];
  featured: boolean;
  trending: boolean;
  status: EventStatus;
};

export type BookingDetails = {
  eventTitle: string;
  category: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  ticketType: string;
  ticketPrice: number;
  quantity: number;
  totalPrice: number;
  name: string;
  phone: string;
  note?: string;
};

export type Category = {
  name: string;
  slug: string;
  icon: string;
  eventCount: number;
};

export type Testimonial = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
};

export type FAQ = {
  id: number;
  question: string;
  answer: string;
};
