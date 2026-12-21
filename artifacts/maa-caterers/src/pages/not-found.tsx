import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export default function NotFound() {
  const { language } = useLanguage();
  const isHi = language === "hi";
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center px-4">
      <Card className="w-full max-w-md border-primary/20">
        <CardContent className="pt-6 space-y-4">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-serif font-bold text-foreground">
              {isHi ? "404 — पेज नहीं मिला" : "404 — Page Not Found"}
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            {isHi
              ? "क्षमा करें, आप जो पेज ढूंढ रहे हैं वह उपलब्ध नहीं है।"
              : "Sorry, the page you are looking for does not exist."}
          </p>
          <Link href="/">
            <Button className="gold-shimmer">
              {isHi ? "होम पेज पर जाएं" : "Go to Home"}
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
