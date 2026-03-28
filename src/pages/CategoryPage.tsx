import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Dna, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const categoryNames: Record<string, string> = {
  "genetic-vulnerability": "Genetic Vulnerability to Health Conditions",
  "pharmacology": "Pharmacology",
  "hereditary-conditions": "Hereditary Conditions",
  "ancestry": "Ancestry",
};

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const title = categoryNames[category || ""] || "Unknown Category";

  const handleLogout = () => {
    sessionStorage.removeItem("authenticated");
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <Dna className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold text-foreground tracking-tight">GenoHealth</span>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground">
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      <main className="container py-10">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")} className="mb-6 text-muted-foreground">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl font-bold text-foreground mb-2">{title}</h1>
          <p className="text-muted-foreground">Detailed content for this category will be added here.</p>
        </motion.div>
      </main>
    </div>
  );
};

export default CategoryPage;
