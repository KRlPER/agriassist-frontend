import { useState, useCallback } from "react";
import { diseaseAPI } from "@/services/api";
import { useLanguage } from "@/contexts/LanguageContext";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Upload,
  Loader2,
  AlertTriangle,
  CheckCircle2,
  Bug,
  ShieldCheck,
  Pill,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  BookOpen,
  Leaf,
} from "lucide-react";

interface PredictionResult {
  prediction: {
    step_1_leaf_type: { plant: string; confidence: number };
    step_2_disease_type: {
      prediction: string;
      confidence: number;
      is_healthy: boolean;
      status: string;
    };
    step_3_alternatives: { class: string; confidence: number }[];
    is_valid_plant: boolean;
  };
  disease: {
    name: string;
    plant: string;
    symptoms: string;
    causes: string;
    treatment: string;
    prevention: string;
  } | null;
  products: {
    id: number;
    name: string;
    price: number;
    usage: string;
    image: string;
  }[];
  education: {
    id: number;
    title: string;
    type: string;
    description: string;
    content_url: string;
  }[];
}

const DiseaseDetectionPage = () => {
  const { language, t } = useLanguage();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    symptoms: true,
    causes: false,
    treatment: true,
    prevention: false,
  });

  const handleFile = useCallback((f: File) => {
    setFile(f);
    setResult(null);
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(f);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragActive(false);
      const f = e.dataTransfer.files[0];
      if (f && f.type.startsWith("image/")) handleFile(f);
    },
    [handleFile]
  );

  const handleSubmit = async () => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await diseaseAPI.predict(formData, language);
      setResult(res.data);
    } catch (err: any) {
      const msg =
        err.response?.data?.error ||
        err.response?.data?.message ||
        "Failed to analyze image. Make sure the disease model server is running.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetUpload = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  };

  return (
    <MainLayout>
      <div className="container py-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-4">
            <Bug className="h-4 w-4" />
            AI-Powered Analysis
          </div>
          <h1 className="font-serif text-4xl mb-3 bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">
            {t("disease_title")}
          </h1>
          <p className="text-muted-foreground text-lg">{t("disease_subtitle")}</p>
        </div>

        {/* Upload Area */}
        <Card className="mb-8 border-dashed border-2 hover:border-emerald-500/50 transition-colors overflow-hidden">
          <CardContent className="p-0">
            {!preview ? (
              <label
                className={`flex flex-col items-center justify-center py-20 px-6 cursor-pointer transition-all ${
                  dragActive
                    ? "bg-emerald-500/10 border-emerald-500"
                    : "hover:bg-muted/50"
                }`}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
              >
                <div className="rounded-full bg-emerald-500/10 p-6 mb-6 animate-pulse">
                  <Upload className="h-10 w-10 text-emerald-400" />
                </div>
                <p className="text-lg font-semibold mb-2">{t("disease_drag")}</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Supports PNG, JPG, JPEG, BMP, WebP (max 16MB)
                </p>
                <Button variant="outline" size="lg" className="gap-2 pointer-events-none">
                  <Upload className="h-4 w-4" />
                  {t("disease_upload")}
                </Button>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                  }}
                />
              </label>
            ) : (
              <div className="relative">
                <img
                  src={preview}
                  alt="Uploaded plant"
                  className="w-full max-h-[400px] object-contain bg-black/5"
                />
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent flex items-center justify-between">
                  <span className="text-white text-sm font-medium truncate mr-4">
                    {file?.name}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={resetUpload}
                    >
                      Change
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleSubmit}
                      disabled={loading}
                      className="bg-emerald-600 hover:bg-emerald-700 gap-2"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          {t("disease_analyzing")}
                        </>
                      ) : (
                        <>
                          <Bug className="h-4 w-4" />
                          Analyze Plant
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Error */}
        {error && (
          <Card className="mb-8 border-red-500/30 bg-red-500/5">
            <CardContent className="flex items-start gap-3 p-6">
              <AlertTriangle className="h-5 w-5 text-red-400 mt-0.5 shrink-0" />
              <div>
                <p className="font-semibold text-red-400">Analysis Failed</p>
                <p className="text-sm text-muted-foreground mt-1">{error}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Loading Animation */}
        {loading && (
          <Card className="mb-8">
            <CardContent className="flex flex-col items-center py-16">
              <div className="relative mb-6">
                <div className="h-20 w-20 rounded-full border-4 border-emerald-500/20 animate-ping absolute" />
                <div className="h-20 w-20 rounded-full border-4 border-t-emerald-500 border-r-emerald-500/30 border-b-emerald-500/10 border-l-emerald-500/50 animate-spin" />
              </div>
              <p className="text-lg font-semibold">{t("disease_analyzing")}</p>
              <p className="text-sm text-muted-foreground mt-2">
                Identifying plant type and detecting diseases...
              </p>
            </CardContent>
          </Card>
        )}

        {/* Results */}
        {result && (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Main Result Card */}
            <Card
              className={`border-2 ${
                result.prediction.step_2_disease_type.is_healthy
                  ? "border-emerald-500/50 bg-emerald-500/5"
                  : "border-amber-500/50 bg-amber-500/5"
              }`}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`rounded-full p-3 ${
                      result.prediction.step_2_disease_type.is_healthy
                        ? "bg-emerald-500/20"
                        : "bg-amber-500/20"
                    }`}
                  >
                    {result.prediction.step_2_disease_type.is_healthy ? (
                      <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                    ) : (
                      <AlertTriangle className="h-8 w-8 text-amber-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                          result.prediction.step_2_disease_type.is_healthy
                            ? "bg-emerald-500/20 text-emerald-400"
                            : "bg-amber-500/20 text-amber-400"
                        }`}
                      >
                        {result.prediction.step_2_disease_type.status}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {t("disease_confidence")}:{" "}
                        {result.prediction.step_2_disease_type.confidence}%
                      </span>
                    </div>
                    <h2 className="text-2xl font-serif font-bold">
                      {result.prediction.step_2_disease_type.prediction}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                      Plant: {result.prediction.step_1_leaf_type.plant} (
                      {result.prediction.step_1_leaf_type.confidence}% confidence)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Disease Info Sections */}
            {result.disease && (
              <div className="grid gap-4">
                {[
                  {
                    key: "symptoms",
                    icon: Bug,
                    title: t("disease_symptoms"),
                    content: result.disease.symptoms,
                    color: "text-red-400",
                    bg: "bg-red-500/10",
                  },
                  {
                    key: "causes",
                    icon: AlertTriangle,
                    title: t("disease_causes"),
                    content: result.disease.causes,
                    color: "text-orange-400",
                    bg: "bg-orange-500/10",
                  },
                  {
                    key: "treatment",
                    icon: Pill,
                    title: t("disease_treatment"),
                    content: result.disease.treatment,
                    color: "text-blue-400",
                    bg: "bg-blue-500/10",
                  },
                  {
                    key: "prevention",
                    icon: ShieldCheck,
                    title: t("disease_prevention"),
                    content: result.disease.prevention,
                    color: "text-emerald-400",
                    bg: "bg-emerald-500/10",
                  },
                ].map((section) => (
                  <Card key={section.key} className="overflow-hidden">
                    <button
                      className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
                      onClick={() => toggleSection(section.key)}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`rounded-full p-2 ${section.bg}`}>
                          <section.icon className={`h-4 w-4 ${section.color}`} />
                        </div>
                        <span className="font-semibold">{section.title}</span>
                      </div>
                      {expandedSections[section.key] ? (
                        <ChevronUp className="h-4 w-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-muted-foreground" />
                      )}
                    </button>
                    {expandedSections[section.key] && (
                      <CardContent className="pt-0 pb-4 px-4">
                        <div className="pl-11">
                          <p className="text-muted-foreground leading-relaxed">
                            {section.content}
                          </p>
                        </div>
                      </CardContent>
                    )}
                  </Card>
                ))}
              </div>
            )}

            {/* Related Products */}
            {result.products && result.products.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif">
                    <ShoppingBag className="h-5 w-5 text-emerald-400" />
                    {t("disease_products")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {result.products.map((p) => (
                      <div
                        key={p.id}
                        className="rounded-xl border bg-card p-4 hover:shadow-lg transition-shadow"
                      >
                        <h4 className="font-semibold mb-1">{p.name}</h4>
                        <p className="text-lg font-bold text-emerald-400 mb-2">
                          ₹{p.price}
                        </p>
                        <p className="text-xs text-muted-foreground line-clamp-2">
                          {p.usage}
                        </p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Related Education */}
            {result.education && result.education.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-serif">
                    <BookOpen className="h-5 w-5 text-blue-400" />
                    {t("disease_education")}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {result.education.map((e) => (
                      <a
                        key={e.id}
                        href={e.content_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-xl border bg-card p-4 hover:shadow-lg transition-all hover:border-blue-500/30 group"
                      >
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                              e.type === "video"
                                ? "bg-red-500/20 text-red-400"
                                : "bg-blue-500/20 text-blue-400"
                            }`}
                          >
                            {e.type === "video" ? "📹 Video" : "📄 Article"}
                          </span>
                        </div>
                        <h4 className="font-semibold group-hover:text-blue-400 transition-colors">
                          {e.title}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                          {e.description}
                        </p>
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default DiseaseDetectionPage;
