import { useItineraries } from "@/hooks/use-itineraries";
import { NeuCard, NeuButton } from "@/components/ui/neu-components";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { MapPin, Calendar, Wallet, Compass } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Discovery() {
  const { t } = useTranslation();
  const { data: itineraries, isLoading, error } = useItineraries("true");

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300 } }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-4">{t("discovery")}</h1>
          <p className="text-lg text-slate-500 max-w-2xl">
            {t("discovery_subtitle")}
          </p>
        </div>
        <Link href="/">
          <NeuButton className="px-6 py-3">
            <Compass className="w-5 h-5 mr-2" />
            {t("create_own")}
          </NeuButton>
        </Link>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <NeuCard key={i} className="h-64 animate-pulse bg-background flex flex-col justify-between">
              <div className="space-y-4">
                <div className="h-6 bg-slate-300/50 rounded-lg w-2/3"></div>
                <div className="h-4 bg-slate-300/50 rounded-lg w-1/2"></div>
              </div>
              <div className="h-12 bg-slate-300/50 rounded-xl w-full"></div>
            </NeuCard>
          ))}
        </div>
      ) : error ? (
        <NeuCard className="text-center py-20">
          <p className="text-destructive font-bold text-xl">Failed to load itineraries.</p>
          <p className="text-slate-500 mt-2">Please try again later.</p>
        </NeuCard>
      ) : itineraries?.length === 0 ? (
        <NeuCard className="text-center py-20">
          <Compass className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <p className="text-slate-600 font-bold text-xl">{t("no_itineraries")}</p>
          <p className="text-slate-500 mt-2">{t("be_first")}</p>
          <Link href="/">
            <NeuButton variant="primary" className="mt-6">{t("generate_now")}</NeuButton>
          </Link>
        </NeuCard>
      ) : (
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {itineraries?.map((itinerary) => (
            <motion.div variants={itemVariants} key={itinerary.id}>
              <NeuCard className="h-full flex flex-col hover:scale-[1.02] transition-transform duration-300 cursor-default">
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="p-2 neu-pressed rounded-full text-primary">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="font-bold text-slate-500 uppercase tracking-wider text-sm">
                      {itinerary.destination}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-800 mb-6 line-clamp-2">
                    {itinerary.title || `${itinerary.days} Days in ${itinerary.destination}`}
                  </h3>

                  <div className="flex flex-wrap gap-3 mb-6">
                    <div className="flex items-center text-sm font-semibold text-slate-600 neu-sm px-3 py-1.5 rounded-lg">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      {t("days_count", { count: itinerary.days })}
                    </div>
                    <div className="flex items-center text-sm font-semibold text-slate-600 neu-sm px-3 py-1.5 rounded-lg">
                      <Wallet className="w-4 h-4 mr-2 text-accent" />
                      {itinerary.budget}
                    </div>
                  </div>
                </div>

                <Link href={`/itinerary/${itinerary.id}`}>
                  <NeuButton className="w-full mt-4 bg-slate-50/50">
                    {t("view_itinerary")}
                  </NeuButton>
                </Link>
              </NeuCard>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
}
