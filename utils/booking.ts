import { BookingDetails } from "@/types";
import { formatCurrency } from "./formatCurrency";

const WHATSAPP_NUMBER = "14642825051"; // Replace with actual WhatsApp number
const BOOKING_EMAIL = "support@tick4all.com";

export function generateWhatsAppLink(bookingDetails: BookingDetails) {
  const message = `
Hello Tick4All,

I want to book a ticket.

Event: ${bookingDetails.eventTitle}
Category: ${bookingDetails.category}
Date: ${bookingDetails.date}
Time: ${bookingDetails.time}
Venue: ${bookingDetails.venue}
Location: ${bookingDetails.location}

Ticket Type: ${bookingDetails.ticketType}
Ticket Price: ${formatCurrency(bookingDetails.ticketPrice)}
Quantity: ${bookingDetails.quantity}
Total Price: ${formatCurrency(bookingDetails.totalPrice)}

Name: ${bookingDetails.name}
Phone: ${bookingDetails.phone}
Note: ${bookingDetails.note || "No extra note"}

Please confirm ticket availability.

Thank you.
`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function generateEmailLink(bookingDetails: BookingDetails) {
  const subject = `Ticket Booking Request - ${bookingDetails.eventTitle}`;

  const body = `
Hello Tick4All,

I want to book a ticket for the event below:

Event: ${bookingDetails.eventTitle}
Category: ${bookingDetails.category}
Date: ${bookingDetails.date}
Time: ${bookingDetails.time}
Venue: ${bookingDetails.venue}
Location: ${bookingDetails.location}

Ticket Type: ${bookingDetails.ticketType}
Ticket Price: ${formatCurrency(bookingDetails.ticketPrice)}
Quantity: ${bookingDetails.quantity}
Total Price: ${formatCurrency(bookingDetails.totalPrice)}

Name: ${bookingDetails.name}
Phone: ${bookingDetails.phone}
Note: ${bookingDetails.note || "No extra note"}

Please confirm ticket availability.

Thank you.
`;

  return `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}
