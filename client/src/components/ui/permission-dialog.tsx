import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { NeuButton } from "./neu-components";
import { useTranslation } from "react-i18next";
import { MapPin } from "lucide-react";

export function PermissionDialog() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hasAsked = localStorage.getItem("location_permission_asked");
    if (!hasAsked) {
      setOpen(true);
    }
  }, []);

  const handlePermission = (granted: boolean) => {
    localStorage.setItem("location_permission_asked", "true");
    if (granted) {
      navigator.geolocation.getCurrentPosition(
        () => {
          console.log("Location granted");
        },
        () => {
          console.log("Location denied");
        }
      );
    }
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-md rounded-3xl border-none p-0 overflow-hidden">
        <div className="bg-background p-8">
          <div className="w-16 h-16 neu-flat rounded-2xl flex items-center justify-center text-primary mb-6 mx-auto">
            <MapPin className="w-8 h-8" />
          </div>
          <DialogHeader className="text-center space-y-3">
            <DialogTitle className="text-2xl font-black text-slate-800">
              {t("location_permission_title")}
            </DialogTitle>
            <DialogDescription className="text-slate-500 text-lg leading-relaxed">
              {t("location_permission_desc")}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex flex-col sm:flex-row gap-4 mt-8">
            <NeuButton
              variant="primary"
              className="w-full py-4 text-lg"
              onClick={() => handlePermission(true)}
            >
              {t("allow")}
            </NeuButton>
            <NeuButton
              className="w-full py-4 text-lg bg-slate-50"
              onClick={() => handlePermission(false)}
            >
              {t("deny")}
            </NeuButton>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
