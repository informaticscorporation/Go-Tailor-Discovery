import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      "app_name": "Go Tailor",
      "tagline": "AI-Powered Travel",
      "hero_title": "Craft your perfect journey",
      "hero_subtitle": "Tell us where you want to go, for how long, and your vibe. Go Tailor instantly designs a bespoke day-by-day itinerary just for you.",
      "happy_travelers": "Join 10,000+ happy travelers",
      "destination": "Destination",
      "destination_placeholder": "Country, Region, or City...",
      "duration": "Duration (Days)",
      "duration_placeholder": "e.g. 5",
      "budget": "Budget",
      "preferences": "Preferences (Optional)",
      "preferences_placeholder": "Family friendly, vegan food, love museums, fast paced...",
      "generate_btn": "Generate My Itinerary",
      "generating": "Generating...",
      "tailoring_trip": "Tailoring your trip...",
      "searching_spots": "Searching the best spots in {{destination}}",
      "discovery": "Discovery",
      "discovery_subtitle": "Explore beautiful, AI-generated itineraries created by other travelers. Get inspired for your next adventure.",
      "create_own": "Create Your Own",
      "no_itineraries": "No itineraries found.",
      "be_first": "Be the first to create one!",
      "generate_now": "Generate Now",
      "view_itinerary": "View Itinerary",
      "days_count": "{{count}} Days",
      "missing_fields": "Missing fields",
      "fill_fields": "Please fill in destination, days, and budget.",
      "success": "Success!",
      "itinerary_ready": "Your dream itinerary is ready.",
      "oops": "Oops!",
      "loading": "Loading...",
      "not_found": "Itinerary not found",
      "not_found_desc": "The itinerary you are looking for doesn't exist or an error occurred.",
      "back_to_discovery": "Back to Discovery",
      "tailored_for": "Tailored for: {{preferences}}",
      "day": "Day",
      "daily_activities": "Daily Activities",
      "location_permission_title": "Location Access",
      "location_permission_desc": "We use your location to suggest nearby destinations and itineraries.",
      "allow": "Allow",
      "deny": "Deny"
    }
  },
  it: {
    translation: {
      "app_name": "Go Tailor",
      "tagline": "Viaggi guidati dall'IA",
      "hero_title": "Crea il tuo viaggio perfetto",
      "hero_subtitle": "Dicci dove vuoi andare, per quanto tempo e il tuo stile. Go Tailor progetta istantaneamente un itinerario personalizzato giorno per giorno solo per te.",
      "happy_travelers": "Unisciti a oltre 10.000 viaggiatori felici",
      "destination": "Destinazione",
      "destination_placeholder": "Paese, Regione o Città...",
      "duration": "Durata (Giorni)",
      "duration_placeholder": "es. 5",
      "budget": "Budget",
      "preferences": "Preferenze (Opzionale)",
      "preferences_placeholder": "Adatto alle famiglie, cibo vegano, amore per i musei...",
      "generate_btn": "Genera il mio itinerario",
      "generating": "Generazione in corso...",
      "tailoring_trip": "Personalizzazione del tuo viaggio...",
      "searching_spots": "Ricerca dei posti migliori a {{destination}}",
      "discovery": "Scopri",
      "discovery_subtitle": "Esplora bellissimi itinerari generati dall'IA creati da altri viaggiatori. Lasciati ispirare per la tua prossima avventura.",
      "create_own": "Crea il tuo",
      "no_itineraries": "Nessun itinerario trovato.",
      "be_first": "Sii il primo a crearne uno!",
      "generate_now": "Genera ora",
      "view_itinerary": "Visualizza itinerario",
      "days_count": "{{count}} Giorni",
      "missing_fields": "Campi mancanti",
      "fill_fields": "Per favore compila destinazione, giorni e budget.",
      "success": "Successo!",
      "itinerary_ready": "Il tuo itinerario da sogno è pronto.",
      "oops": "Oops!",
      "loading": "Caricamento...",
      "not_found": "Itinerario non trovato",
      "not_found_desc": "L'itinerario che stai cercando non esiste o si è verificato un errore.",
      "back_to_discovery": "Torna a Scopri",
      "tailored_for": "Personalizzato per: {{preferences}}",
      "day": "Giorno",
      "daily_activities": "Attività giornaliere",
      "location_permission_title": "Accesso alla posizione",
      "location_permission_desc": "Usiamo la tua posizione per suggerire destinazioni e itinerari nelle vicinanze.",
      "allow": "Consenti",
      "deny": "Nega"
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
