import { useEffect, useState } from "react";
import { educationAPI } from "@/services/api";
import { useLanguage } from "@/contexts/LanguageContext";
import MainLayout from "@/layouts/MainLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Search,
  Loader2,
  BookOpen,
  PlayCircle,
  FileText,
  ExternalLink,
  Filter,
} from "lucide-react";

interface EducationItem {
  id: number;
  title: string;
  type: string;
  disease: string | null;
  content_url: string;
  description: string;
  thumbnail?: string;
}

const EducationPage = () => {
  const { t } = useLanguage();
  const [content, setContent] = useState<EducationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [diseaseFilter, setDiseaseFilter] = useState("");

  useEffect(() => {
    fetchContent();
  }, [typeFilter, diseaseFilter]);

  const fetchContent = async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (typeFilter !== "all") params.type = typeFilter;
      if (diseaseFilter) params.disease = diseaseFilter;
      const res = await educationAPI.getAll(params);
      setContent(res.data);
    } catch {
      setContent([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = content.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
  );

  const diseases = [...new Set(content.filter((c) => c.disease).map((c) => c.disease as string))];

  return (
    <MainLayout>
      <div className="container py-8">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-medium mb-4">
            <BookOpen className="h-4 w-4" />
            Knowledge Hub
          </div>
          <h1 className="font-serif text-4xl mb-3 bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
            {t("education_title")}
          </h1>
          <p className="text-muted-foreground text-lg">{t("education_subtitle")}</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search articles & videos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex gap-2">
            {["all", "article", "video"].map((type) => (
              <Button
                key={type}
                variant={typeFilter === type ? "default" : "outline"}
                size="sm"
                onClick={() => setTypeFilter(type)}
                className="gap-1.5"
              >
                {type === "all" && <Filter className="h-3.5 w-3.5" />}
                {type === "article" && <FileText className="h-3.5 w-3.5" />}
                {type === "video" && <PlayCircle className="h-3.5 w-3.5" />}
                {type === "all"
                  ? t("education_all")
                  : type === "article"
                    ? t("education_articles")
                    : t("education_videos")}
              </Button>
            ))}
          </div>
        </div>

        {/* Disease Filter Tags */}
        {diseases.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            <Button
              variant={diseaseFilter === "" ? "default" : "ghost"}
              size="sm"
              onClick={() => setDiseaseFilter("")}
              className="text-xs h-7"
            >
              All Diseases
            </Button>
            {diseases.map((d) => (
              <Button
                key={d}
                variant={diseaseFilter === d ? "default" : "ghost"}
                size="sm"
                onClick={() => setDiseaseFilter(diseaseFilter === d ? "" : d)}
                className="text-xs h-7"
              >
                {d}
              </Button>
            ))}
          </div>
        )}

        {/* Content Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-blue-400" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground">
            <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>{t("common_no_results")}</p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, i) => (
              <a
                key={item.id}
                href={item.content_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group"
                style={{ animationDelay: `${i * 50}ms` }}
              >
                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 hover:border-blue-500/30 hover:-translate-y-1">
                  {/* Thumbnail */}
                  <div className="aspect-video bg-gradient-to-br from-blue-500/20 to-cyan-500/20 relative overflow-hidden">
                    {item.thumbnail ? (
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        {item.type === "video" ? (
                          <PlayCircle className="h-16 w-16 text-blue-400/50" />
                        ) : (
                          <FileText className="h-16 w-16 text-blue-400/50" />
                        )}
                      </div>
                    )}
                    <div className="absolute top-3 left-3">
                      <span
                        className={`text-xs font-bold px-2.5 py-1 rounded-full backdrop-blur-sm ${
                          item.type === "video"
                            ? "bg-red-500/80 text-white"
                            : "bg-blue-500/80 text-white"
                        }`}
                      >
                        {item.type === "video" ? "📹 Video" : "📄 Article"}
                      </span>
                    </div>
                    {item.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition">
                        <PlayCircle className="h-14 w-14 text-white" />
                      </div>
                    )}
                  </div>

                  <CardContent className="p-5">
                    {item.disease && (
                      <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 mb-2 inline-block">
                        🌿 {item.disease}
                      </span>
                    )}
                    <h3 className="font-semibold text-base mb-2 group-hover:text-blue-400 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center gap-1 mt-3 text-xs text-blue-400 font-medium">
                      <ExternalLink className="h-3 w-3" />
                      {item.type === "video" ? t("common_watch") : t("common_read")}
                    </div>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default EducationPage;
