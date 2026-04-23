import { useState, useEffect } from "react";
import { cropAPI } from "@/services/api";
import { useLanguage } from "@/contexts/LanguageContext";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sprout,
  Loader2,
  Thermometer,
  Droplets,
  MapPin,
  Layers,
  Sun,
  Search,
} from "lucide-react";

interface CropResult {
  id: number;
  crop: string;
  soil_type: string;
  season: string;
  region: string;
  min_temp: number;
  max_temp: number;
  rainfall_mm: number;
  description: string;
}

interface Options {
  soilTypes: string[];
  seasons: string[];
  regions: string[];
}

const CropRecommendationPage = () => {
  const { language, t } = useLanguage();
  const [options, setOptions] = useState<Options>({
    soilTypes: [],
    seasons: [],
    regions: [],
  });
  const [soilType, setSoilType] = useState("");
  const [season, setSeason] = useState("");
  const [region, setRegion] = useState("");
  const [results, setResults] = useState<CropResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    cropAPI.getOptions().then((res) => setOptions(res.data)).catch(() => {});
  }, []);

  const handleSearch = async () => {
    setLoading(true);
    setSearched(true);
    try {
      const res = await cropAPI.recommend({
        soil_type: soilType || undefined,
        season: season || undefined,
        region: region || undefined,
        lang: language,
      });
      setResults(res.data.recommendations || []);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const seasonEmoji: Record<string, string> = {
    Kharif: "🌧️",
    Rabi: "❄️",
    Zaid: "☀️",
  };

  return (
    <MainLayout>
      <div className="container py-8 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-400 text-sm font-medium mb-4">
            <Sprout className="h-4 w-4" />
            Smart Farming
          </div>
          <h1 className="font-serif text-4xl mb-3 bg-gradient-to-r from-amber-400 to-orange-300 bg-clip-text text-transparent">
            {t("crop_title")}
          </h1>
          <p className="text-muted-foreground text-lg">{t("crop_subtitle")}</p>
        </div>

        {/* Filters */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Layers className="h-4 w-4 text-amber-400" />
                  {t("crop_soil")}
                </label>
                <Select value={soilType} onValueChange={setSoilType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select soil type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    {options.soilTypes.map((s) => (
                      <SelectItem key={s} value={s}>
                        {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Sun className="h-4 w-4 text-amber-400" />
                  {t("crop_season")}
                </label>
                <Select value={season} onValueChange={setSeason}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select season" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Seasons</SelectItem>
                    {options.seasons.map((s) => (
                      <SelectItem key={s} value={s}>
                        {seasonEmoji[s] || ""} {s}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-amber-400" />
                  {t("crop_region")}
                </label>
                <Select value={region} onValueChange={setRegion}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select region" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Regions</SelectItem>
                    {options.regions.map((r) => (
                      <SelectItem key={r} value={r}>
                        {r}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button
              className="w-full mt-6 bg-amber-600 hover:bg-amber-700 gap-2"
              onClick={handleSearch}
              disabled={loading}
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              {t("crop_find")}
            </Button>
          </CardContent>
        </Card>

        {/* Results */}
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-amber-400" />
          </div>
        ) : searched && results.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <Sprout className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No crops found for these conditions. Try changing filters.</p>
          </div>
        ) : (
          results.length > 0 && (
            <div>
              <h2 className="font-serif text-2xl mb-6 flex items-center gap-2">
                <Sprout className="h-5 w-5 text-amber-400" />
                {t("crop_results")}
                <span className="text-sm text-muted-foreground font-normal">
                  ({results.length} found)
                </span>
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {results.map((crop, i) => (
                  <Card
                    key={crop.id}
                    className="overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                    style={{ animationDelay: `${i * 60}ms` }}
                  >
                    <div className="h-2 bg-gradient-to-r from-amber-500 to-orange-500" />
                    <CardHeader className="pb-3">
                      <CardTitle className="flex items-center justify-between">
                        <span className="font-serif text-xl">{crop.crop}</span>
                        <span className="text-lg">
                          {seasonEmoji[crop.season] || "🌾"}
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {crop.description}
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-xs">
                        <div className="flex items-center gap-1.5 bg-muted/50 rounded-lg p-2">
                          <Layers className="h-3.5 w-3.5 text-amber-400" />
                          <span>{crop.soil_type}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-muted/50 rounded-lg p-2">
                          <Sun className="h-3.5 w-3.5 text-orange-400" />
                          <span>{crop.season}</span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-muted/50 rounded-lg p-2">
                          <Thermometer className="h-3.5 w-3.5 text-red-400" />
                          <span>
                            {crop.min_temp}°- {crop.max_temp}°C
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5 bg-muted/50 rounded-lg p-2">
                          <Droplets className="h-3.5 w-3.5 text-blue-400" />
                          <span>{crop.rainfall_mm}mm</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs bg-muted/50 rounded-lg p-2">
                        <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                        <span>{crop.region}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )
        )}
      </div>
    </MainLayout>
  );
};

export default CropRecommendationPage;
