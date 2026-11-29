
"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";
import {
  Phone,
  MessageCircle,
  MapPin,
  CalendarDays,
  Clock,
  ShieldCheck,
  Plane,
  Car,
  Users,
  Route,
  BriefcaseBusiness,
  Trees,
  ArrowRight,
  CheckCircle2,
  Headphones,
  CreditCard,
  Navigation,
  ChevronDown,
  Luggage,
  Wallet,
  Menu,
  Star,
  Send,
  BadgeCheck,
  CarFront,
  CalendarCheck,
} from "lucide-react";

const PHONE = "+919172271464";
const WHATSAPP = "919172271464";

const whatsappLink = (message: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

function trackEvent(eventName: string) {
  if (typeof window === "undefined") return;

  const w = window as Window & {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  };

  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({
    event: eventName,
    page_location: window.location.href,
  });

  if (typeof w.gtag === "function") {
    w.gtag("event", eventName);
  }
}

const fleet = [
  {
    name: "Maruti Suzuki Dzire",
    type: "SEDAN",
    seats: "4+1 Seater",
    description: "Comfortable sedan for local and outstation travel.",
    image: "/swift-dzire.webp",
    rate: "₹12",
    features: ["Ideal for small families", "AC travel", "Budget-friendly"],
  },
  {
    name: "Maruti Suzuki Ertiga",
    type: "FAMILY MUV",
    seats: "6+1 Seater",
    description: "Spacious family car for comfortable journeys.",
    image: "/ertiga.webp",
    rate: "₹14",
    features: ["Family seating", "AC travel", "Luggage space"],
  },
  {
    name: "Toyota Rumion",
    type: "FAMILY MUV",
    seats: "6+1 Seater",
    description: "Comfortable vehicle for family and outstation trips.",
    image: "/rumion.webp",
    rate: "₹15",
    features: ["Family travel", "Spacious cabin", "AC travel"],
  },
  {
    name: "Toyota Innova Crysta",
    type: "PREMIUM MUV",
    seats: "7+1 Seater",
    description: "Premium comfort for family holidays and long journeys.",
    image: "/innova-crysta.webp",
    rate: "₹18",
    features: ["Premium comfort", "Spacious interiors", "Long journeys"],
  },
];

const services = [
  {
    icon: Plane,
    title: "Airport Pickup & Drop",
    description: "Nagpur Airport transfers for families, individuals and business travellers.",
  },
  {
    icon: CarFront,
    title: "Local Car Rental",
    description: "Hourly and package-based taxi rental for city travel, meetings and appointments.",
  },
  {
    icon: Route,
    title: "Outstation Taxi",
    description: "One-way and round-trip journeys from Nagpur to destinations across India.",
  },
  {
    icon: Users,
    title: "Family Tours",
    description: "Comfortable vehicles for family holidays, sightseeing and weekend getaways.",
  },
  {
    icon: Trees,
    title: "Jungle Safari Trips",
    description: "Travel enquiries for Tadoba, Pench, Kanha and nearby wildlife destinations.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Corporate Travel",
    description: "Vehicle arrangements for business meetings, office visits and guest travel.",
  },
];

const localPackages = [
  { duration: "4 Hours", distance: "40 KM", fare: "₹1,400" },
  { duration: "6 Hours", distance: "60 KM", fare: "₹1,800" },
  { duration: "8 Hours", distance: "80 KM", fare: "₹2,200" },
  { duration: "12 Hours", distance: "120 KM", fare: "₹2,800" },
];

const destinations = [
  "Tadoba",
  "Pench",
  "Kanha",
  "Chikhaldara",
  "Shirdi",
  "Ujjain",
  "Omkareshwar",
  "Jaipur",
  "Hyderabad",
  "Pune",
  "Mumbai",
  "Bhopal",
  "Indore",
  "Raipur",
  "Jabalpur",
  "All India",
];

const faqs = [
  {
    q: "How can I book a taxi?",
    a: "Share your pickup, destination, travel date, passenger count and preferred vehicle by phone or WhatsApp. Our team will confirm availability and share the quotation.",
  },
  {
    q: "Are your rental cars chauffeur-driven?",
    a: "Yes. Our car rental service is chauffeur-driven. Self-drive rental is not offered.",
  },
  {
    q: "How is outstation fare calculated?",
    a: "Outstation fare depends on the vehicle rate, chargeable kilometres and trip duration. One-way trips may be calculated on a return-distance basis. Confirm the final chargeable distance with our team.",
  },
  {
    q: "What are the extra charges?",
    a: "Toll, parking, state permits, entry fees and other applicable route expenses are additional unless specifically included in your written quotation.",
  },
  {
    q: "Is driver allowance included?",
    a: "The standard outstation driver allowance is ₹300 per day. Confirm the number of days and applicable charges in your quotation.",
  },
  {
    q: "Can I book a local rental taxi?",
    a: "Yes. Dzire local packages are available for 4, 6, 8 and 12 hours. For other vehicles, contact us for the applicable local rental quotation.",
  },
  {
    q: "Can I book an airport pickup?",
    a: "Yes. Share your flight number, arrival time, pickup details and destination so we can coordinate your airport transfer.",
  },
];

type BookingForm = {
  name: string;
  phone: string;
  pickup: string;
  drop: string;
  date: string;
  returnDate: string;
  passengers: string;
  vehicle: string;
  trip: string;
  details: string;
};

const initialForm: BookingForm = {
  name: "",
  phone: "",
  pickup: "Nagpur",
  drop: "",
  date: "",
  returnDate: "",
  passengers: "4",
  vehicle: "Maruti Dzire",
  trip: "Local Rental",
  details: "",
};

export default function GoogleAdsPage() {
  const [form, setForm] = useState<BookingForm>(initialForm);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const today = new Date().toISOString().split("T")[0];

  const isLocal = form.trip === "Local Rental";
  const isAirport = form.trip === "Airport Transfer";
  const needsReturnDate =
    form.trip === "Round Trip" || form.trip === "Multi-Day Tour";

  const callNow = () => {
    trackEvent("phone_call_click");
    window.location.href = `tel:${PHONE}`;
  };

  const openWhatsApp = (message?: string) => {
    trackEvent("whatsapp_click");
    window.open(
      whatsappLink(
        message ||
          "Hello RC Tours & Travels! I want to enquire about taxi booking in Nagpur. Please share vehicle availability and fare."
      ),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((old) => ({ ...old, [name]: value }));
  };

  const handleTripChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setForm((old) => ({
      ...old,
      trip: value,
      returnDate: "",
      drop: value === "Local Rental" ? "Nagpur City" : old.drop,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.phone)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (needsReturnDate && form.returnDate && form.returnDate < form.date) {
      alert("Return date cannot be earlier than journey date.");
      return;
    }

    trackEvent("generate_lead");

    const message = `Hello RC Tours & Travels!

I want to enquire about a taxi booking.

Name: ${form.name}
Mobile: ${form.phone}
Service: ${form.trip}
Pickup: ${form.pickup}
Destination: ${form.drop}
Travel Date: ${form.date}
Return Date: ${form.returnDate || "Not applicable"}
Passengers: ${form.passengers}
Vehicle: ${form.vehicle}
Additional Details: ${form.details || "Not provided"}

Please share vehicle availability and the complete fare quotation, including applicable extra charges.

Thank you.`;

    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  };

  const enquireVehicle = (vehicleName: string) => {
    trackEvent("fleet_enquiry");
    openWhatsApp(
      `Hello RC Tours & Travels!

I want to enquire about ${vehicleName} rental from Nagpur.

Please share:
- Vehicle availability
- Applicable per kilometre rate
- Local rental package
- One-way and round-trip fare
- Extra charges and booking terms

Thank you.`
    );
  };

  return (
    <main className="min-h-screen bg-white pb-20 text-slate-800">
      {/* HERO - NO SECOND NAVBAR */}
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#081a3b]"
      >
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1800&q=90')",
          }}
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#06142e]/95 via-[#081a3b]/90 to-[#081a3b]/70" />

        <div className="mx-auto grid max-w-7xl items-center gap-7 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:py-14">
          <div className="text-white">
            {/* LOGO PLACEHOLDER: Replace this RC block with your uploaded logo later */}
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/20 bg-white text-xl font-black text-blue-950 shadow-lg">
                RC
              </div>
              <div>
                <p className="text-sm font-black tracking-wide sm:text-base">
                  RC TOURS & TRAVELS
                </p>
                <p className="text-[9px] font-bold tracking-[0.2em] text-blue-200">
                  YOUR JOURNEY, OUR PRIORITY
                </p>
              </div>
            </div>

            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-2 text-[10px] font-bold tracking-wider text-blue-100">
              <span className="h-2 w-2 rounded-full bg-green-400" />
              NAGPUR TAXI & CAR RENTAL SERVICE
            </div>

            <p className="text-xs font-black uppercase tracking-[0.2em] text-amber-400">
              Serving Since 2023
            </p>

            <h1 className="mt-3 max-w-2xl text-3xl font-black leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.45rem]">
              Car Rental in Nagpur.
              <span className="mt-1 block text-amber-400">
                Travel Comfortably.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-slate-200 sm:text-base sm:leading-7">
              Book Dzire, Ertiga, Toyota Rumion and Innova Crysta for local
              rental, airport transfers, one-way taxi, round trips and
              outstation journeys.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                onClick={() => {
                  trackEvent("hero_booking_click");
                  document.getElementById("booking")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className="flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3.5 text-sm font-black text-blue-950 shadow-lg transition hover:bg-amber-300"
              >
                BOOK YOUR TAXI <ArrowRight size={17} />
              </button>
              <button
                onClick={callNow}
                className="flex items-center justify-center gap-2 rounded-lg border border-white/40 bg-white/10 px-5 py-3.5 text-sm font-black text-white transition hover:bg-white/20"
              >
                <Phone size={17} /> CALL NOW
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 text-xs font-semibold text-slate-200 sm:grid-cols-3">
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} className="text-amber-400" />
                Driver Service
              </div>
              <div className="flex items-center gap-2">
                <Car size={16} className="text-amber-400" />
                Multiple Cars
              </div>
              <div className="flex items-center gap-2">
                <Navigation size={16} className="text-amber-400" />
                Local & Outstation
              </div>
            </div>
          </div>

          {/* BOOKING FORM */}
          <div
            id="booking"
            className="scroll-mt-24 rounded-2xl border border-white/30 bg-white p-4 shadow-2xl sm:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black tracking-[0.18em] text-blue-700">
                  QUICK BOOKING ENQUIRY
                </p>
                <h2 className="mt-1 text-2xl font-black text-blue-950">
                  Get Your Best Fare
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Fill details and send your enquiry directly on WhatsApp.
                </p>
              </div>
              <div className="rounded-xl bg-blue-50 p-3 text-blue-900">
                <CalendarCheck size={24} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  required
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your Name"
                  aria-label="Your name"
                  className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-700 focus:bg-white"
                />
                <input
                  required
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  pattern="[0-9]{10}"
                  maxLength={10}
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Mobile Number"
                  aria-label="10 digit mobile number"
                  className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-700 focus:bg-white"
                />
              </div>

              <label className="block">
                <span className="mb-1 block text-[11px] font-bold text-slate-600">
                  Select Service
                </span>
                <select
                  name="trip"
                  value={form.trip}
                  onChange={handleTripChange}
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold outline-none focus:border-blue-700"
                >
                  <option>Local Rental</option>
                  <option>Airport Transfer</option>
                  <option>One Way</option>
                  <option>Round Trip</option>
                  <option>Multi-Day Tour</option>
                </select>
              </label>

              <div className="grid grid-cols-2 gap-2.5">
                <input
                  required
                  name="pickup"
                  value={form.pickup}
                  onChange={handleChange}
                  placeholder="Pickup Location"
                  aria-label="Pickup location"
                  className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-700"
                />
                <input
                  required
                  name="drop"
                  value={form.drop}
                  onChange={handleChange}
                  placeholder={isLocal ? "Area / Destination" : "Drop Location"}
                  aria-label="Drop location"
                  className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <label className="min-w-0">
                  <span className="mb-1 block text-[11px] font-bold text-slate-600">
                    Travel Date
                  </span>
                  <input
                    required
                    type="date"
                    name="date"
                    min={today}
                    value={form.date}
                    onChange={handleChange}
                    className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-3 text-sm outline-none focus:border-blue-700"
                  />
                </label>

                <label className="min-w-0">
                  <span className="mb-1 block text-[11px] font-bold text-slate-600">
                    {needsReturnDate ? "Return Date" : "Passengers"}
                  </span>
                  {needsReturnDate ? (
                    <input
                      type="date"
                      name="returnDate"
                      min={form.date || today}
                      value={form.returnDate}
                      onChange={handleChange}
                      className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-3 text-sm outline-none focus:border-blue-700"
                    />
                  ) : (
                    <select
                      name="passengers"
                      value={form.passengers}
                      onChange={handleChange}
                      className="w-full min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-3 text-sm outline-none focus:border-blue-700"
                    >
                      {["1", "2", "3", "4", "5", "6", "7", "8", "More than 8"].map((n) => (
                        <option key={n} value={n}>{n} Passengers</option>
                      ))}
                    </select>
                  )}
                </label>
              </div>

              {needsReturnDate && (
                <label className="block">
                  <span className="mb-1 block text-[11px] font-bold text-slate-600">
                    Passengers
                  </span>
                  <select
                    name="passengers"
                    value={form.passengers}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-700"
                  >
                    {["1", "2", "3", "4", "5", "6", "7", "8", "More than 8"].map((n) => (
                      <option key={n} value={n}>{n} Passengers</option>
                    ))}
                  </select>
                </label>
              )}

              <div className="grid grid-cols-2 gap-2.5">
                <select
                  name="vehicle"
                  value={form.vehicle}
                  onChange={handleChange}
                  className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-700"
                >
                  <option>Maruti Dzire</option>
                  <option>Maruti Ertiga</option>
                  <option>Toyota Rumion</option>
                  <option>Toyota Innova Crysta</option>
                  <option>Tempo Traveller</option>
                  <option>Any Suitable Vehicle</option>
                </select>

                <input
                  name="details"
                  value={form.details}
                  onChange={handleChange}
                  placeholder="Extra Requirement"
                  className="min-w-0 rounded-lg border border-slate-200 bg-slate-50 px-3 py-3 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-4 text-sm font-black text-white shadow-md transition hover:bg-green-700"
              >
                <MessageCircle size={19} />
                SEND ENQUIRY ON WHATSAPP
                <ArrowRight size={17} />
              </button>

              <p className="text-center text-[10px] leading-4 text-slate-400">
                Enquiry only. Booking is confirmed after fare and availability confirmation.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* QUICK TRUST BAR */}
      <section className="border-b border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-3 px-4 py-4 text-center sm:grid-cols-4 sm:px-6">
          {[
            ["Since 2023", "Travel Experience"],
            ["4–7+1", "Seating Options"],
            ["Nagpur", "Local Taxi Service"],
            ["All India", "Outstation Enquiries"],
          ].map(([title, desc]) => (
            <div key={title}>
              <p className="text-lg font-black text-blue-950 sm:text-xl">{title}</p>
              <p className="text-[11px] text-slate-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>


{/* SERVICES */}
<section
  id="services"
  className="scroll-mt-20 bg-slate-50 px-3 py-6 sm:px-6 sm:py-9"
>
  <div className="mx-auto max-w-7xl">

    {/* SECTION HEADING */}
    <div className="mb-4 flex items-end justify-between gap-2">
      <div>
        <p className="text-[10px] font-black tracking-[0.18em] text-blue-700">
          OUR SERVICES
        </p>
        <h2 className="mt-1 text-xl font-black leading-tight text-blue-950 sm:text-3xl">
          Travel Services We Offer
        </h2>
        <p className="mt-1 text-[11px] text-slate-500 sm:text-sm">
          Complete travel solutions from Nagpur.
        </p>
      </div>
    </div>

    {/* COMPACT IMAGE SERVICE CARDS */}
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">

      {services.map((service) => {
        const serviceImages: Record<string, string> = {
        "Airport Taxi": "/services/airport-taxi.webp",
        "Local Car Rental": "/services/cab-local.webp",
        "Outstation Taxi": "/services/outstation-taxi.webp",
        "Family Tours": "/services/tempo-traveller.webp",
        "Jungle Safari Trips": "/services/tour-packages.webp",
        "Corporate Travel": "/services/corporate-travel.webp",
        };

        const Icon = service.icon;

        return (
          <div
            key={service.title}
            className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            {/* SERVICE IMAGE */}
            <div className="relative h-[100px] overflow-hidden bg-slate-200 sm:h-36">
              <img
                src={serviceImages[service.title]}
                alt={service.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent" />

              <div className="absolute bottom-2 left-2 flex h-8 w-8 items-center justify-center rounded-lg bg-white text-blue-950 shadow">
                <Icon size={17} />
              </div>
            </div>

            {/* SERVICE DETAILS */}
            <div className="p-2.5 sm:p-4">
              <h3 className="text-[12px] font-black leading-snug text-blue-950 sm:text-base">
                {service.title}
              </h3>

              <p className="mt-1 line-clamp-2 min-h-[30px] text-[10px] leading-[15px] text-slate-500 sm:min-h-[40px] sm:text-xs sm:leading-5">
                {service.description}
              </p>

              <button
                onClick={() =>
                  openWhatsApp(
                    `Hello RC Tours & Travels! I want to enquire about ${service.title}. Please share details and fare.`
                  )
                }
                className="mt-2 inline-flex items-center gap-1 text-[11px] font-extrabold text-blue-800 hover:text-green-700 sm:text-xs"
              >
                Enquire Now
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        );
      })}

    </div>
  </div>
</section>


{/* FLEET */}
<section
  id="fleet"
  className="scroll-mt-20 bg-slate-50 px-3 py-6 sm:px-6 sm:py-10"
>
  <div className="mx-auto max-w-7xl">

    {/* SECTION HEADING */}
    <div className="mb-5 text-center">
      <p className="text-[10px] font-black tracking-[0.2em] text-blue-700">
        OUR PREMIUM CAR FLEET
      </p>

      <h2 className="mt-1 text-xl font-black leading-tight text-blue-950 sm:text-3xl">
        Choose Your Perfect Car
      </h2>

      <p className="mx-auto mt-1 max-w-xl text-[11px] leading-5 text-slate-500 sm:text-sm">
        Comfortable chauffeur-driven cars for local rental,
        airport transfers and outstation journeys.
      </p>
    </div>

    {/* FOUR CAR GRID */}
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">

      {fleet.map((car) => (
        <article
          key={car.name}
          className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
        >

          {/* CAR IMAGE */}
          <div className="relative h-[112px] overflow-hidden bg-slate-100 sm:h-40">
            <img
              src={car.image}
              alt={`${car.name} taxi rental in Nagpur`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />

            {/* CATEGORY */}
            <span className="absolute left-2 top-2 rounded-full bg-blue-950 px-2.5 py-1 text-[8px] font-black tracking-wider text-white sm:text-[9px]">
              {car.type}
            </span>

            {/* SEATING */}
            <span className="absolute bottom-2 right-2 rounded-md bg-white px-2 py-1 text-[10px] font-black text-blue-950 shadow">
              {car.seats}
            </span>
          </div>

          {/* CAR DETAILS */}
          <div className="p-2.5 sm:p-4">

            <h3 className="text-[12px] font-black leading-snug text-blue-950 sm:text-base">
              {car.name}
            </h3>

            <p className="mt-1 line-clamp-2 min-h-[30px] text-[10px] leading-[15px] text-slate-500 sm:min-h-[38px] sm:text-xs sm:leading-5">
              {car.description}
            </p>

            {/* OUTSTATION RATE */}
            <div className="mt-2 rounded-lg bg-blue-50 px-2.5 py-2 sm:px-3 sm:py-2.5">
              <p className="text-[8px] font-bold uppercase tracking-wider text-slate-500 sm:text-[9px]">
                Outstation Starting Rate
              </p>

              <div className="mt-0.5 flex items-baseline gap-1">
                <span className="text-lg font-black leading-tight text-blue-950 sm:text-2xl">
                  {car.rate}
                </span>
                <span className="text-[10px] font-bold text-blue-950">
                  /km
                </span>
              </div>
            </div>

            {/* FEATURES */}
            <ul className="mt-2 space-y-1">
              {car.features.slice(0, 3).map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-1.5 text-[9px] leading-4 text-slate-600 sm:text-[11px]"
                >
                  <CheckCircle2
                    size={12}
                    className="mt-0.5 shrink-0 text-green-600"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* ENQUIRY BUTTON */}
            <button
              onClick={() => enquireVehicle(car.name)}
              className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-blue-950 px-2 py-2.5 text-[10px] font-black text-white transition hover:bg-blue-800 sm:py-3 sm:text-xs"
            >
              Enquire This Car
              <ArrowRight size={13} />
            </button>

          </div>
        </article>
      ))}

    </div>

    {/* RATE NOTE */}
    <div className="mt-4 rounded-lg border border-blue-100 bg-white px-3 py-2.5">
      <p className="text-center text-[9px] leading-4 text-slate-500 sm:text-xs sm:leading-5">
        Outstation rates are indicative per kilometre. Final fare,
        minimum running, driver allowance, tolls, parking and applicable
        charges will be confirmed at booking.
      </p>
    </div>

    {/* LOCAL RENTAL ENQUIRY */}
    <div className="mt-3 flex flex-col items-center justify-between gap-2 rounded-xl bg-blue-950 px-4 py-3 text-center sm:flex-row sm:text-left">
      <div>
        <h3 className="text-sm font-black text-white">
          Looking for Local Car Rental?
        </h3>
        <p className="mt-0.5 text-[10px] text-blue-100">
          Ask us about 4, 6, 8 and 12 hour rental packages.
        </p>
      </div>

      <button
        onClick={() =>
          openWhatsApp(
            "Hello RC Tours & Travels! I want to know your local car rental packages for Dzire, Ertiga, Rumion and Innova Crysta. Please share package rates."
          )
        }
        className="shrink-0 rounded-lg bg-amber-400 px-4 py-2.5 text-[10px] font-black text-blue-950 transition hover:bg-amber-300"
      >
        GET LOCAL RENTAL FARE →
      </button>
    </div>

  </div>
</section>

      {/* LOCAL RENTAL PRICING */}
      <section id="pricing" className="scroll-mt-20 bg-slate-50 px-4 py-9 sm:px-6 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6">
            <p className="text-[10px] font-black tracking-[0.2em] text-blue-700">
              RENTAL FARE DETAILS
            </p>
            <h2 className="mt-1 text-2xl font-black text-blue-950 sm:text-3xl">
              Local & Outstation Rental Rates
            </h2>
            <p className="mt-2 text-xs leading-5 text-slate-500">
              Understand the package and fare structure before confirming your ride.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {/* LOCAL */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-50 p-2.5 text-blue-900">
                  <Clock size={22} />
                </div>
                <div>
                  <p className="text-[10px] font-black tracking-wider text-blue-700">NAGPUR CITY</p>
                  <h3 className="text-lg font-black text-blue-950">Dzire Local Packages</h3>
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-500">
                Choose a time and kilometre package for your local city travel.
              </p>

              <div className="mt-4 overflow-hidden rounded-lg border border-slate-200">
                <div className="grid grid-cols-3 bg-blue-950 px-3 py-2.5 text-[10px] font-black text-white">
                  <span>PACKAGE</span>
                  <span>DISTANCE</span>
                  <span className="text-right">FARE</span>
                </div>
                {localPackages.map((item) => (
                  <div
                    key={item.duration}
                    className="grid grid-cols-3 items-center border-t border-slate-100 px-3 py-3"
                  >
                    <span className="text-xs font-bold text-slate-700">{item.duration}</span>
                    <span className="text-xs text-slate-500">{item.distance}</span>
                    <span className="text-right text-sm font-black text-blue-950">{item.fare}</span>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-lg bg-amber-50 p-3 text-[11px] leading-5 text-amber-950">
                Extra hours, extra kilometres, parking and other applicable
                charges are additional. Confirm the package inclusions before booking.
              </div>

              <button
                onClick={() => {
                  setForm((old) => ({ ...old, trip: "Local Rental" }));
                  document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-950 px-4 py-3 text-xs font-black text-white hover:bg-blue-800"
              >
                Select Local Rental <ArrowRight size={15} />
              </button>
            </div>

            {/* OUTSTATION */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-amber-50 p-2.5 text-amber-700">
                  <Route size={22} />
                </div>
                <div>
                  <p className="text-[10px] font-black tracking-wider text-blue-700">OUTSTATION TRAVEL</p>
                  <h3 className="text-lg font-black text-blue-950">Per KM Vehicle Rates</h3>
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-slate-500">
                Indicative vehicle rates for outstation enquiries from Nagpur.
              </p>

              <div className="mt-4 space-y-2">
                {[
                  ["Maruti Dzire", "4+1", "₹12/km"],
                  ["Maruti Ertiga", "6+1", "₹14/km"],
                  ["Toyota Rumion", "6+1", "₹15/km"],
                  ["Innova Crysta", "7+1", "₹18/km"],
                ].map(([name, seats, rate]) => (
                  <div key={name} className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50 px-3 py-3">
                    <div>
                      <p className="text-xs font-black text-blue-950">{name}</p>
                      <p className="text-[10px] text-slate-500">{seats} Seater</p>
                    </div>
                    <p className="text-base font-black text-blue-950">{rate}</p>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-lg bg-amber-50 p-3 text-[11px] leading-5 text-amber-950">
                Final chargeable kilometres, minimum running, driver allowance
                and route expenses must be confirmed in your quotation.
              </div>

              <button
                onClick={() => openWhatsApp("Hello RC Tours & Travels! Please share an outstation taxi quotation from Nagpur. Confirm the vehicle rate, chargeable kilometres, driver allowance and extra charges.")}
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-950 px-4 py-3 text-xs font-black text-white hover:bg-blue-800"
              >
                Get Outstation Quotation <ArrowRight size={15} />
              </button>
            </div>
          </div>

          {/* CHARGE DETAILS */}
          <div className="mt-4 rounded-xl bg-[#081a3b] p-4 text-white sm:p-5">
            <h3 className="text-base font-black">How is your outstation fare calculated?</h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [Car, "Vehicle Rate", "Applicable per kilometre rate"],
                [CalendarDays, "Driver Allowance", "₹300 per outstation day"],
                [Wallet, "Extra Expenses", "Toll, parking and permits"],
                [Route, "Trip Distance", "Chargeable route kilometres"],
              ].map(([Icon, title, description]) => {
                const DetailIcon = Icon as typeof Car;
                return (
                  <div key={String(title)} className="flex gap-2 rounded-lg border border-white/10 bg-white/[0.07] p-3">
                    <DetailIcon size={19} className="shrink-0 text-amber-400" />
                    <div>
                      <p className="text-xs font-black">{String(title)}</p>
                      <p className="mt-1 text-[10px] leading-4 text-slate-300">{String(description)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 border-t border-white/15 pt-3 text-[11px] leading-5 text-slate-300">
              <p>• One-way trips may be billed on a return-distance basis.</p>
              <p>• Toll, parking, state permits, entry fees and other applicable charges are extra.</p>
              <p>• Night halt or route-specific charges may apply where relevant.</p>
              <p>• Confirm the complete quotation and trip conditions before booking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AIRPORT SERVICE */}
      <section className="bg-white px-4 py-9 sm:px-6 sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-5 md:grid-cols-2">
          <div className="overflow-hidden rounded-xl">
            <img
              src="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1000&q=85"
              alt="Airport transfer service"
              loading="lazy"
              className="h-52 w-full object-cover sm:h-64"
            />
          </div>

          <div>
            <p className="text-[10px] font-black tracking-[0.2em] text-blue-700">
              NAGPUR AIRPORT TAXI
            </p>
            <h2 className="mt-2 text-2xl font-black text-blue-950 sm:text-3xl">
              Airport Pickup & Drop
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              Book a suitable car for arrivals, departures, family travel
              and business visits at Dr. Babasaheb Ambedkar International Airport, Nagpur.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {[
                "Pickup & drop",
                "Advance booking",
                "Family car options",
                "Flight detail coordination",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <CheckCircle2 size={15} className="shrink-0 text-green-600" />
                  {item}
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                setForm((old) => ({ ...old, trip: "Airport Transfer" }));
                document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="mt-5 flex items-center gap-2 rounded-lg bg-blue-950 px-5 py-3 text-xs font-black text-white hover:bg-blue-800"
            >
              Enquire Airport Taxi <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>


{/* WHY CHOOSE RC */}
<section
  id="about"
  className="scroll-mt-20 bg-[#081a3b] px-3 py-7 text-white sm:px-6 sm:py-10"
>
  <div className="mx-auto max-w-7xl">

    {/* HEADING */}
    <div className="mb-5 text-center sm:mb-7">
      <p className="text-[10px] font-black tracking-[0.2em] text-amber-400">
        WHY RC TOURS & TRAVELS
      </p>

      <h2 className="mt-1 text-xl font-black leading-tight sm:text-3xl">
        Your Journey. Our Priority.
      </h2>

      <p className="mx-auto mt-2 max-w-xl text-[11px] leading-5 text-slate-300 sm:text-sm">
        Reliable chauffeur-driven travel solutions from Nagpur
        for local journeys, airport transfers and outstation trips.
      </p>
    </div>

    {/* BENEFITS GRID */}
    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">

      {[
        {
          icon: ShieldCheck,
          title: "Chauffeur-Driven Travel",
          description: "Driver included with your booked vehicle.",
        },
        {
          icon: Car,
          title: "Multiple Car Options",
          description: "Dzire, Ertiga, Rumion and Innova Crysta.",
        },
        {
          icon: MapPin,
          title: "Nagpur-Based Service",
          description: "Pickup and drop support across Nagpur.",
        },
        {
          icon: Headphones,
          title: "Booking Assistance",
          description: "Discuss your travel plan by call or WhatsApp.",
        },
        {
          icon: Wallet,
          title: "Fare Transparency",
          description: "Understand applicable charges before booking.",
        },
        {
          icon: Luggage,
          title: "Right Vehicle Selection",
          description: "Choose according to passengers and luggage.",
        },
      ].map((benefit) => {
        const BenefitIcon = benefit.icon;

        return (
          <div
            key={benefit.title}
            className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.07] p-3 transition hover:border-amber-400/40 hover:bg-white/10 sm:gap-4 sm:p-4"
          >
            {/* ICON */}
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-400/10 text-amber-400 sm:h-11 sm:w-11">
              <BenefitIcon size={19} strokeWidth={2.2} />
            </div>

            {/* TEXT */}
            <div className="min-w-0">
              <h3 className="text-[11px] font-black leading-snug text-white sm:text-sm">
                {benefit.title}
              </h3>

              <p className="mt-1 text-[9px] leading-[15px] text-slate-300 sm:text-xs sm:leading-5">
                {benefit.description}
              </p>
            </div>
          </div>
        );
      })}

    </div>

    {/* BOTTOM TRUST MESSAGE */}
    <div className="mt-4 flex flex-col items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-3 sm:flex-row sm:px-5">
      <div className="text-center sm:text-left">
        <p className="text-xs font-black text-white sm:text-sm">
          Planning your next journey?
        </p>
        <p className="mt-1 text-[10px] text-slate-300 sm:text-xs">
          Contact RC Tours & Travels for vehicle availability and fare.
        </p>
      </div>

      <button
        onClick={() =>
          openWhatsApp(
            "Hello RC Tours & Travels! I want to plan a journey from Nagpur. Please help me with vehicle availability and fare."
          )
        }
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-4 py-2.5 text-[11px] font-black text-blue-950 transition hover:bg-amber-300 sm:w-auto"
      >
        PLAN YOUR JOURNEY
        <ArrowRight size={14} />
      </button>
    </div>

  </div>
</section>


      {/* DESTINATIONS */}
      <section className="bg-slate-50 px-4 py-7 sm:px-6 sm:py-9">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4">
            <p className="text-[10px] font-black tracking-[0.2em] text-blue-700">
              TRAVEL FROM NAGPUR
            </p>
            <h2 className="mt-1 text-xl font-black text-blue-950 sm:text-3xl">
              Popular Travel Destinations
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Explore popular destinations with RC Tours & Travels.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {destinations.map((place) => (
              <button
                key={place}
                type="button"
                onClick={() =>
                  openWhatsApp(
                    `Hello RC Tours & Travels! I want to plan a trip from Nagpur to ${place}. Please share vehicle options, availability and complete fare details.`
                  )
                }
                className="flex min-h-[52px] items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-3 text-left transition hover:border-blue-300 hover:shadow-sm"
              >
                <span className="text-xs font-bold text-blue-950">
                  {place}
                </span>
                <ArrowRight size={14} className="shrink-0 text-blue-700" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* BOOKING STEPS */}
      <section className="bg-white px-4 py-7 sm:px-6 sm:py-9">
        <div className="mx-auto max-w-7xl">
          <div className="mb-4">
            <p className="text-[10px] font-black tracking-[0.2em] text-blue-700">
              EASY BOOKING
            </p>
            <h2 className="mt-1 text-xl font-black text-blue-950 sm:text-3xl">
              Book in 4 Simple Steps
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {[
              ["01", "Share Your Trip", "Pickup, destination and travel date."],
              ["02", "Choose Your Car", "Dzire, Ertiga, Rumion or Crysta."],
              ["03", "Get Your Fare", "Receive availability and fare quotation."],
              ["04", "Confirm Booking", "Confirm after agreeing to the terms."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 sm:p-4"
              >
                <span className="text-xl font-black text-amber-500">
                  {number}
                </span>
                <h3 className="mt-1 text-xs font-black text-blue-950 sm:text-sm">
                  {title}
                </h3>
                <p className="mt-1 text-[10px] leading-4 text-slate-500 sm:text-xs sm:leading-5">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="scroll-mt-20 bg-slate-50 px-4 py-7 sm:px-6 sm:py-9"
      >
        <div className="mx-auto max-w-3xl">
          <div className="mb-4">
            <p className="text-[10px] font-black tracking-[0.2em] text-blue-700">
              CUSTOMER HELP
            </p>
            <h2 className="mt-1 text-xl font-black text-blue-950 sm:text-3xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-2">
            {faqs.map((faq, index) => (
              <div
                key={faq.q}
                className="overflow-hidden rounded-xl border border-slate-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenFaq(openFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-3 px-3.5 py-3.5 text-left sm:px-4"
                  aria-expanded={openFaq === index}
                >
                  <span className="text-xs font-bold leading-5 text-blue-950 sm:text-sm">
                    {faq.q}
                  </span>

                  <ChevronDown
                    size={17}
                    className={`shrink-0 text-blue-800 transition-transform ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="border-t border-slate-100 px-3.5 py-3 text-xs leading-5 text-slate-600 sm:px-4 sm:text-sm">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL LEAD CTA */}
      <section className="bg-amber-400 px-4 py-7 text-center sm:px-6 sm:py-10">
        <div className="mx-auto max-w-3xl">
          <p className="text-[10px] font-black tracking-[0.2em] text-blue-950">
            READY TO BOOK YOUR RIDE?
          </p>

          <h2 className="mt-2 text-2xl font-black leading-tight text-blue-950 sm:text-4xl">
            Need a Taxi in Nagpur?
            <span className="block">Talk to RC Tours & Travels.</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs leading-5 text-blue-950/80 sm:text-sm">
            Share your travel plan and get vehicle availability and a
            complete fare quotation from our team.
          </p>

          <div className="mt-4 flex flex-col justify-center gap-2 sm:flex-row">
            <button
              type="button"
              onClick={callNow}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-950 px-6 py-3.5 text-xs font-black text-white transition hover:bg-blue-900"
            >
              <Phone size={17} />
              CALL NOW
            </button>

            <button
              type="button"
              onClick={() =>
                openWhatsApp(
                  "Hello RC Tours & Travels! I want to book a taxi in Nagpur. Please help me with vehicle availability and fare details."
                )
              }
              className="flex items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-3.5 text-xs font-black text-white transition hover:bg-green-800"
            >
              <MessageCircle size={17} />
              WHATSAPP NOW
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#061329] px-4 pb-24 pt-7 text-white sm:px-6 sm:pb-7 sm:pt-9">
        <div className="mx-auto grid max-w-7xl gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {/* BRAND AND LOGO */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5">
                <img
                  src="/logo.webp"
                  alt="RC Tours & Travels"
                  className="h-full w-full object-contain"
                />
              </div>

              <div>
                <h2 className="text-sm font-black tracking-wide">
                  RC TOURS & TRAVELS
                </h2>
                <p className="mt-1 text-[9px] font-bold tracking-wider text-cyan-300">
                  YOUR JOURNEY, OUR RESPONSIBILITY
                </p>
              </div>
            </div>

            <p className="mt-3 max-w-sm text-xs leading-5 text-slate-300">
              Your trusted taxi and travel partner in Nagpur since 2018.
              Chauffeur-driven car rental, local taxi, airport transfers,
              outstation journeys and family tours.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-xs font-black tracking-wider text-amber-400">
              QUICK LINKS
            </h3>

            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-slate-300">
              <a href="#services" className="transition hover:text-amber-400">
                Services
              </a>
              <a href="#fleet" className="transition hover:text-amber-400">
                Our Fleet
              </a>
              <a href="#pricing" className="transition hover:text-amber-400">
                Rental Rates
              </a>
              <a href="#booking" className="transition hover:text-amber-400">
                Book Taxi
              </a>
              <a href="#about" className="transition hover:text-amber-400">
                Why Choose Us
              </a>
              <a href="#faq" className="transition hover:text-amber-400">
                FAQs
              </a>
            </div>
          </div>

          {/* CONTACT DETAILS */}
          <div>
            <h3 className="text-xs font-black tracking-wider text-amber-400">
              CONTACT DETAILS
            </h3>

            <div className="mt-3 space-y-3 text-xs leading-5 text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin
                  size={16}
                  className="mt-0.5 shrink-0 text-amber-400"
                />
                <span>
                  No. 171, Umred Road, Near Maruti Mandir, Dighori,
                  Nagpur, Maharashtra 440034
                </span>
              </div>

              <a
                href="tel:+919172271464"
                className="flex items-center gap-2 transition hover:text-white"
              >
                <Phone size={15} className="shrink-0 text-amber-400" />
                +91 91722 71464
              </a>

              <a
                href="https://wa.me/919172271464"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition hover:text-white"
              >
                <MessageCircle
                  size={15}
                  className="shrink-0 text-amber-400"
                />
                WhatsApp Booking
              </a>

              <a
                href="mailto:rupesh.rctoursandtravels@gmail.com"
                className="flex items-start gap-2 break-all transition hover:text-white"
              >
                <MessageCircle
                  size={15}
                  className="mt-0.5 shrink-0 text-amber-400"
                />
                rupesh.rctoursandtravels@gmail.com
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-6 max-w-7xl border-t border-white/10 pt-4 text-center text-[10px] leading-5 text-slate-500">
          © {new Date().getFullYear()} RC Tours & Travels. All Rights Reserved.
          <p>
            Vehicle availability and rental fares are subject to confirmation.
          </p>
        </div>
      </footer>

      {/* MOBILE STICKY CALL & WHATSAPP */}
      <div className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-2 gap-2 border-t border-slate-200 bg-white p-2 shadow-[0_-4px_18px_rgba(0,0,0,0.12)] sm:hidden">
        <button
          type="button"
          onClick={callNow}
          className="flex items-center justify-center gap-2 rounded-lg bg-blue-950 py-3 text-xs font-black text-white active:scale-[0.98]"
        >
          <Phone size={17} />
          CALL NOW
        </button>

        <button
          type="button"
          onClick={() =>
            openWhatsApp(
              "Hello RC Tours & Travels! I want to enquire about taxi booking in Nagpur."
            )
          }
          className="flex items-center justify-center gap-2 rounded-lg bg-green-600 py-3 text-xs font-black text-white active:scale-[0.98]"
        >
          <MessageCircle size={17} />
          WHATSAPP
        </button>
      </div>
    </main>
  );
}
