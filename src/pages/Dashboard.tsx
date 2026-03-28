import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Dna, LogOut, ShieldAlert, Pill, HeartPulse, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

const categories = [
  {
    slug: "genetic-vulnerability",
    title: "Genetic Vulnerability to Health Conditions",
    description: "Explore your genetic predispositions to various health conditions and disease risks.",
    icon: ShieldAlert,
    color: "from-red-500/20 to-orange-500/20",
    iconColor: "text-red-400",
  },
  {
    slug: "pharmacology",
    title: "Pharmacology",
    description: "Understand how your genetics influence drug metabolism and medication responses.",
    icon: Pill,
    color: "from-blue-500/20 to-cyan-500/20",
    iconColor: "text-blue-400",
  },
  {
    slug: "hereditary-conditions",
    title: "Hereditary Conditions",
    description: "Review inherited conditions and carrier status passed through generations.",
    icon: HeartPulse,
    color: "from-purple-500/20 to-pink-500/20",
    iconColor: "text-purple-400",
  },
  {
    slug: "ancestry",
    title: "Ancestry",
    description: "Discover your genetic heritage, ethnic composition, and ancestral origins.",
    icon: Globe,
    color: "from-emerald-500/20 to-teal-500/20",
    iconColor: "text-emerald-400",
  },
];

const Dashboard = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (sessionStorage.getItem("authenticated") !== "true") {
      navigate("/", { replace: true });
    }
  }, [navigate]);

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

      <main className="container py-12">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h1 className="text-3xl font-bold text-foreground mb-2">Your Genetic Health Report</h1>
          <p className="text-muted-foreground mb-10">Select a category to explore your personalized genetic insights.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.button
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate(`/dashboard/${cat.slug}`)}
                className={`relative group rounded-2xl border border-border bg-card p-8 text-left cursor-pointer transition-shadow hover:shadow-xl hover:shadow-primary/5 aspect-square flex flex-col justify-between overflow-hidden`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-4 ${cat.iconColor}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-lg font-semibold text-foreground leading-snug">{cat.title}</h2>
                </div>
                <p className="relative z-10 text-sm text-muted-foreground leading-relaxed">{cat.description}</p>
              </motion.button>
            );
          })}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
