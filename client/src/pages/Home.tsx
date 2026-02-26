import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Plane, Calendar, Wallet, Sparkles, MapPin, Loader2 } from "lucide-react";
import { NeuButton, NeuInput, NeuTextArea, NeuCard } from "@/components/ui/neu-components";
import { useGenerateItinerary } from "@/hooks/use-itineraries";
import { useToast } from "@/hooks/use-toast";
import { useTranslation } from "react-i18next";

const BUDGET_OPTIONS = ["Low", "Medium", "High", "Luxury"];

export default function Home() {
  const { t } = useTranslation();
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState<number | "">("");
  const [budget, setBudget] = useState("Medium");
  const [preferences, setPreferences] = useState("");
  
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const generateMutation = useGenerateItinerary();

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination || !days || !budget) {
      toast({
        title: t("missing_fields"),
        description: t("fill_fields"),
        variant: "destructive"
      });
      return;
    }

    generateMutation.mutate({
      destination,
      days: Number(days),
      budget,
      preferences,
    }, {
      onSuccess: (data) => {
        toast({
          title: t("success"),
          description: t("itinerary_ready"),
        });
        setLocation(`/itinerary/${data.id}`);
      },
      onError: (error) => {
        toast({
          title: t("oops"),
          description: error.message,
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-24 grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-100px)]">
      
      {/* Left Column: Hero Copy */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full neu-sm text-sm font-semibold text-primary">
          <Sparkles className="w-4 h-4" />
          <span>{t("tagline")}</span>
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] text-slate-800">
          {t("hero_title").split("perfect")[0]} <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
             perfect {t("hero_title").split("perfect")[1]}
          </span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-500 max-w-lg leading-relaxed">
          {t("hero_subtitle")}
        </p>
        
        <div className="flex gap-6 items-center pt-4">
          <div className="flex -space-x-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-12 h-12 rounded-full neu-flat flex items-center justify-center border-2 border-background z-10 relative bg-slate-200 overflow-hidden">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}&backgroundColor=e0e5ec`} alt="avatar" />
              </div>
            ))}
          </div>
          <p className="text-sm font-semibold text-slate-600">
            {t("happy_travelers")}
          </p>
        </div>
      </motion.div>

      {/* Right Column: Generator Form */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <NeuCard className="relative overflow-hidden">
          {generateMutation.isPending && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center rounded-3xl"
            >
              <div className="w-24 h-24 neu-flat rounded-full flex items-center justify-center mb-6">
                <Plane className="w-10 h-10 text-primary animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-2">{t("tailoring_trip")}</h3>
              <p className="text-slate-500">{t("searching_spots", { destination })}</p>
            </motion.div>
          )}

          <form onSubmit={handleGenerate} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600 pl-2">{t("destination")}</label>
              <NeuInput 
                icon={<MapPin className="w-5 h-5" />}
                placeholder={t("destination_placeholder")} 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
                disabled={generateMutation.isPending}
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 pl-2">{t("duration")}</label>
                <NeuInput 
                  type="number"
                  min="1"
                  max="30"
                  icon={<Calendar className="w-5 h-5" />}
                  placeholder={t("duration_placeholder")} 
                  value={days}
                  onChange={(e) => setDays(Number(e.target.value) || "")}
                  required
                  disabled={generateMutation.isPending}
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-600 pl-2">{t("budget")}</label>
                <div className="relative">
                  <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 z-10" />
                  <select
                    className="w-full neu-pressed rounded-2xl pl-12 pr-6 py-4 text-slate-700 bg-transparent outline-none focus:ring-2 focus:ring-primary/30 appearance-none cursor-pointer"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    disabled={generateMutation.isPending}
                  >
                    {BUDGET_OPTIONS.map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600 pl-2">{t("preferences")}</label>
              <NeuTextArea 
                placeholder={t("preferences_placeholder")} 
                value={preferences}
                onChange={(e) => setPreferences(e.target.value)}
                disabled={generateMutation.isPending}
              />
            </div>

            <NeuButton 
              type="submit" 
              variant="primary" 
              className="w-full mt-4"
              disabled={generateMutation.isPending}
            >
              {generateMutation.isPending ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin mr-2" />
                  {t("generating")}
                </>
              ) : (
                t("generate_btn")
              )}
            </NeuButton>
          </form>
        </NeuCard>
      </motion.div>

    </div>
  );
}
