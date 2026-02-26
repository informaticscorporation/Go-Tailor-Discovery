import { useRoute, Link } from "wouter";
import { useItinerary } from "@/hooks/use-itineraries";
import { NeuCard, NeuButton } from "@/components/ui/neu-components";
import { MapPin, Calendar, Wallet, ChevronLeft, Sun, Coffee, Moon, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

// Helper to gracefully render whatever JSON format the AI spat out
const RenderContent = ({ content }: { content: any }) => {
  const { t } = useTranslation();
  if (!content) return null;

  // If it's structured as an array of days directly
  const daysArray = Array.isArray(content) ? content : content.days || content.itinerary;
  
  if (Array.isArray(daysArray)) {
    return (
      <div className="space-y-8">
        {daysArray.map((day: any, idx: number) => (
          <NeuCard key={idx} className="relative overflow-hidden group">
            {/* Soft decorative background element */}
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl group-hover:bg-primary/10 transition-colors"></div>
            
            <div className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 neu-pressed rounded-2xl flex items-center justify-center font-display font-black text-2xl text-primary">
                  {day.day || idx + 1}
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">{t("day")} {day.day || idx + 1}</p>
                  <h3 className="text-2xl font-bold text-slate-800">{day.theme || day.title || t("daily_activities")}</h3>
                </div>
              </div>

              {day.activities && Array.isArray(day.activities) ? (
                <ul className="space-y-4 ml-2 border-l-2 border-slate-200/50 pl-6 py-2">
                  {day.activities.map((activity: any, aIdx: number) => {
                    const text = typeof activity === 'string' ? activity : activity.description || activity.name || JSON.stringify(activity);
                    // Try to guess time of day for nice icons
                    const lower = text.toLowerCase();
                    let Icon = CheckCircle2;
                    let iconColor = "text-slate-400";
                    if (lower.includes("morning") || lower.includes("breakfast")) { Icon = Sun; iconColor = "text-amber-500"; }
                    else if (lower.includes("afternoon") || lower.includes("lunch")) { Icon = Coffee; iconColor = "text-orange-600"; }
                    else if (lower.includes("evening") || lower.includes("dinner") || lower.includes("night")) { Icon = Moon; iconColor = "text-indigo-500"; }

                    return (
                      <li key={aIdx} className="relative">
                        <span className="absolute -left-[35px] top-1 bg-background p-1 rounded-full">
                          <Icon className={`w-4 h-4 ${iconColor}`} />
                        </span>
                        <span className="text-slate-600 leading-relaxed block bg-white/30 px-4 py-3 rounded-xl border border-white/50">
                          {text}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="text-slate-600 leading-relaxed prose prose-slate">
                  {typeof day === 'string' ? day : JSON.stringify(day, null, 2)}
                </div>
              )}
            </div>
          </NeuCard>
        ))}
      </div>
    );
  }

  // Fallback for totally unknown JSON structures
  return (
    <NeuCard inset className="bg-white/20">
      <pre className="text-sm text-slate-600 whitespace-pre-wrap overflow-auto">
        {JSON.stringify(content, null, 2)}
      </pre>
    </NeuCard>
  );
};

export default function ItineraryDetails() {
  const { t } = useTranslation();
  const [, params] = useRoute("/itinerary/:id");
  const id = params?.id ? parseInt(params.id) : 0;
  
  const { data: itinerary, isLoading, error } = useItinerary(id);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 flex justify-center items-center min-h-[60vh]">
        <div className="neu-flat p-8 rounded-full">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (error || !itinerary) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-center">
        <NeuCard>
          <h2 className="text-2xl font-bold text-destructive mb-4">{t("not_found")}</h2>
          <p className="text-slate-500 mb-8">{t("not_found_desc")}</p>
          <Link href="/discovery">
            <NeuButton>{t("back_to_discovery")}</NeuButton>
          </Link>
        </NeuCard>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Link href="/discovery">
          <NeuButton variant="icon" className="mb-8 hover:-translate-x-1 transition-transform">
            <ChevronLeft className="w-6 h-6" />
          </NeuButton>
        </Link>

        {/* Hero Meta Card */}
        <NeuCard className="mb-12 border-t border-white/50 relative overflow-hidden bg-gradient-to-br from-background to-background/50">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>
          
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="neu-sm px-4 py-2 rounded-xl text-sm font-bold text-primary flex items-center gap-2">
                <MapPin className="w-4 h-4" /> {itinerary.destination}
              </span>
              <span className="neu-sm px-4 py-2 rounded-xl text-sm font-bold text-slate-600 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-400" /> {t("days_count", { count: itinerary.days })}
              </span>
              <span className="neu-sm px-4 py-2 rounded-xl text-sm font-bold text-slate-600 flex items-center gap-2">
                <Wallet className="w-4 h-4 text-slate-400" /> {itinerary.budget}
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4 leading-tight">
              {itinerary.title || `The Ultimate ${itinerary.days}-Day Adventure in ${itinerary.destination}`}
            </h1>
            
            {itinerary.preferences && (
              <p className="text-slate-500 font-medium italic mt-4 border-l-4 border-primary/30 pl-4 py-1">
                {t("tailored_for", { preferences: itinerary.preferences })}
              </p>
            )}
          </div>
        </NeuCard>

        {/* Dynamic Content Renderer */}
        <RenderContent content={itinerary.content} />
        
      </motion.div>
    </div>
  );
}
