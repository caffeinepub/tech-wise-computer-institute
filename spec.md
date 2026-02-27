# Specification

## Summary
**Goal:** Build a complete multi-page website for Tech Wise Computer Institute with a blue and white theme, a Motoko backend for contact form submissions, and all key pages for a computer training institute.

**Planned changes:**
- Create a responsive React frontend with a consistent blue (#1E40AF) and white color theme, clean modern typography, and a site-wide navbar (with hamburger menu on mobile) and footer
- Build a **Home page** with a hero section (institute name, tagline, "Admission Open" banner), highlights bar (100% Practical Training, Experienced Faculty, Affordable Fees), "Enroll Now" and "Contact Us" CTA buttons, a student testimonials section (4+ cards with name, course, star rating, and quote), and an FAQ accordion section (6+ questions covering admission, fees, duration, certification)
- Build an **About Us page** with an institute introduction, Mission & Vision statements, and an ISO Government Registered credibility badge section
- Build a **Courses Offered page** displaying 7 course cards (DCA, ADCA, Tally Prime with GST, Advance Excel, Data Entry, Hindi & English Typing, AI Tools Course), each with an icon, name, and short description in a responsive grid
- Build an **Admissions page** with an "Admission Open 2026" banner, a 20% discount offer highlight, and a 4-step admission process in an ordered visual format
- Build a **Gallery page** with a responsive image grid showing classroom and student learning photos (using static assets), labeled by category, adapting to 2 columns on mobile and 3–4 on desktop
- Build a **Contact page** with the institute address (Urdu Mohalla, Sherghati), clickable phone number (6200084758 as a tel: link), an embedded Google Map iframe for Sherghati, and a contact form (Name, Phone, Email, Course Interested In, Message)
- Add a floating WhatsApp chat button (fixed bottom-right, green, links to wa.me/916200084758) visible on all pages
- Implement a **Motoko backend actor** with a `submitContact` update function and an admin query function to store and retrieve contact form submissions (name, phone, email, course, message, timestamp) in stable memory
- Wire the contact form to the backend canister

**User-visible outcome:** Visitors can browse all pages of the Tech Wise Computer Institute website — learn about the institute, explore courses, view the gallery, read FAQs and testimonials, get admission details, and submit a contact inquiry. A floating WhatsApp button is always accessible, and all submitted contact forms are stored in the backend.
