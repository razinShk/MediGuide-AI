import { Pill, History, Trash2, ChevronRight } from "lucide-react";
import { ImageUploader } from "@/components/MedicineScanner/ImageUploader";
import { MedicineResults } from "@/components/MedicineScanner/MedicineResults";
import { LoadingState } from "@/components/MedicineScanner/LoadingState";
import { QuickTips } from "@/components/MedicineScanner/QuickTips";
import { LanguageSelector } from "@/components/MedicineScanner/LanguageSelector";
import { useMedicineAnalysis } from "@/hooks/useMedicineAnalysis";
import { useState } from "react";

const Index = () => {
  const {
    isAnalyzing,
    medicineInfo,
    recentAnalyses,
    analyzeMedicine,
    selectRecentAnalysis,
    clearRecentAnalyses,
    reset,
  } = useMedicineAnalysis();
  const [selectedLanguage, setSelectedLanguage] = useState("English");

  const handleImageCapture = (base64Image: string) => {
    analyzeMedicine(base64Image, selectedLanguage);
  };

  const handleScanAnother = () => {
    reset();
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-sm border-b border-border">
        <div className="container max-w-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary/10 p-2.5">
              <Pill className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">MediGuide AI</h1>
              <p className="text-xs text-muted-foreground">AI Medicine Scanner</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container max-w-lg mx-auto px-4 pt-6 pb-20">
        {medicineInfo ? (
          <MedicineResults
            medicineInfo={medicineInfo}
            onScanAnother={handleScanAnother}
          />
        ) : isAnalyzing ? (
          <LoadingState />
        ) : (
          <div className="space-y-6">
            {/* Welcome Section */}
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-foreground">
                Scan Your Medicine
              </h2>
              <p className="text-muted-foreground">
                Take a photo or upload an image of your medicine to get detailed information
              </p>
            </div>

            {/* Virtual Pharmacy Team */}
            <div className="flex flex-col gap-3">
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <img
                  src="/sana.jpg"
                  alt="Sana - Pharmacist"
                  className="h-32 w-full object-cover object-top"
                />
                <div className="px-3 py-2 text-center">
                  <p className="text-sm font-semibold text-foreground">Sana</p>
                  <p className="text-xs text-muted-foreground">Medicine Guide</p>
                </div>
              </div>
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <img
                  src="/sohail.jpg"
                  alt="Sohail - Pharmacist"
                  className="h-32 w-full object-cover object-top"
                />
                <div className="px-3 py-2 text-center">
                  <p className="text-sm font-semibold text-foreground">Sohail</p>
                  <p className="text-xs text-muted-foreground">Rx Specialist</p>
                </div>
              </div>
            </div>

            {/* Language Selection & Image Uploader */}
            <div className="space-y-4">
              <LanguageSelector
                selectedLanguage={selectedLanguage}
                onLanguageChange={setSelectedLanguage}
                disabled={isAnalyzing}
              />
              <ImageUploader
                onImageCapture={handleImageCapture}
                isAnalyzing={isAnalyzing}
              />
            </div>

            {/* Quick Tips */}
            <QuickTips />

            {/* Recent Analyses */}
            {recentAnalyses.length > 0 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <History className="h-4 w-4 text-primary" />
                    <span>Recent Analyses</span>
                  </div>
                  <button
                    type="button"
                    onClick={clearRecentAnalyses}
                    className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                </div>
                <div className="space-y-2">
                  {recentAnalyses.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => selectRecentAnalysis(entry)}
                      className="w-full flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-3 text-left shadow-sm hover:border-primary/40 hover:bg-accent/30 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-foreground">
                          {entry.medicineInfo.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {entry.medicineInfo.type} • {entry.language} •{" "}
                          {new Date(entry.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-card/80 backdrop-blur-sm border-t border-border py-3">
        <p className="text-center text-xs text-muted-foreground font-semibold">
          Built by sana and sohail
        </p>
      </footer>
    </div>
  );
};

export default Index;
