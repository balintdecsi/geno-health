import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Dna, LogOut, AlertTriangle, ShieldCheck, ShieldAlert, BookOpen, Microscope, Heart, ShieldX, Activity, Stethoscope, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { diseases } from "@/data/diseases";

const riskConfig = {
  High: { color: "bg-destructive text-destructive-foreground", barColor: "bg-destructive", icon: AlertTriangle },
  Medium: { color: "bg-amber-500 text-white", barColor: "bg-amber-500", icon: ShieldAlert },
  Low: { color: "bg-emerald-500 text-white", barColor: "bg-emerald-500", icon: ShieldCheck },
};

const DiseaseDetailPage = () => {
  const { diseaseId } = useParams();
  const navigate = useNavigate();
  const disease = diseases.find((d) => d.id === diseaseId);

  const handleLogout = () => {
    sessionStorage.removeItem("authenticated");
    navigate("/");
  };

  if (!disease) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-2">Disease not found</h1>
          <Button onClick={() => navigate("/dashboard/genetic-vulnerability")}>Go Back</Button>
        </div>
      </div>
    );
  }

  const config = riskConfig[disease.riskLevel];
  const RiskIcon = config.icon;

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

      <main className="container py-10 max-w-4xl">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate("/dashboard/genetic-vulnerability")}
            className="mb-6 text-muted-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Conditions
          </Button>

          {/* Header Card */}
          <Card className="mb-6 overflow-hidden">
            <CardContent className="p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1">{disease.name}</h1>
                  <p className="text-muted-foreground text-sm">Genetic Risk Assessment</p>
                </div>
                <Badge className={`${config.color} text-sm px-4 py-1.5 shrink-0`}>
                  <RiskIcon className="w-4 h-4 mr-1.5" />
                  {disease.riskLevel} Risk
                </Badge>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Risk Percentile</span>
                  <span className="font-semibold text-foreground">{disease.percentile}%</span>
                </div>
                <div className="relative">
                  <Progress value={disease.percentile} className="h-3" />
                </div>
                <p className="text-xs text-muted-foreground">
                  You have more genetic risk than <strong>{disease.percentile}%</strong> of our users
                </p>
              </div>

              <Separator className="my-6" />

              <div className="flex items-center gap-3 p-4 rounded-lg bg-accent/50">
                <Microscope className="w-5 h-5 text-accent-foreground shrink-0" />
                <div>
                  <p className="font-semibold text-foreground text-sm">{disease.riskLoci} Risk Loci Analyzed</p>
                  <p className="text-xs text-muted-foreground">Genetic markers evaluated for this condition</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Description */}
          <Card className="mb-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Heart className="w-5 h-5 text-primary" />
                Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground leading-relaxed">{disease.description}</p>
            </CardContent>
          </Card>

          {/* Accordion Sections */}
          <Accordion type="multiple" defaultValue={["genes", "causes"]} className="space-y-3">
            {/* Genes Analyzed */}
            <AccordionItem value="genes" className="border rounded-lg bg-card px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2">
                  <Dna className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Genes Analyzed ({disease.genes.length})</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 mb-4">
                  {disease.genes.map((gene) => (
                    <div
                      key={gene}
                      className="text-xs font-mono px-3 py-1.5 rounded-md bg-secondary text-secondary-foreground text-center"
                    >
                      {gene}
                    </div>
                  ))}
                </div>
                <Separator className="mb-4" />
                <p className="text-xs text-muted-foreground leading-relaxed">{disease.prsMethodology}</p>
              </AccordionContent>
            </AccordionItem>

            {/* Causes */}
            <AccordionItem value="causes" className="border rounded-lg bg-card px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2">
                  <ShieldX className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Causes & Non-Genetic Risk Factors</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{disease.causesIntro}</p>
                {disease.causesDetail.map((text, i) => (
                  <p key={i} className="text-sm text-muted-foreground leading-relaxed mb-3">
                    {text}
                  </p>
                ))}
                {disease.nonGeneticRiskFactors.length > 0 && (
                  <ul className="space-y-2 mt-2">
                    {disease.nonGeneticRiskFactors.map((factor, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        {factor}
                      </li>
                    ))}
                  </ul>
                )}
              </AccordionContent>
            </AccordionItem>

            {/* Symptoms */}
            <AccordionItem value="symptoms" className="border rounded-lg bg-card px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Symptoms</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{disease.symptomsIntro}</p>
                <ul className="space-y-3 mb-4">
                  {disease.symptoms.map((symptom, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-destructive mt-2 shrink-0" />
                      {symptom}
                    </li>
                  ))}
                </ul>
                {disease.symptomsNote && (
                  <p className="text-xs text-muted-foreground italic bg-muted p-3 rounded-md">
                    {disease.symptomsNote}
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>

            {/* Prevention */}
            <AccordionItem value="prevention" className="border rounded-lg bg-card px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2">
                  <Stethoscope className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Prevention</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{disease.preventionIntro}</p>
                <ul className="space-y-2">
                  {disease.prevention.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>

            {/* Technical Report */}
            <AccordionItem value="technical" className="border rounded-lg bg-card px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Technical Report</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{disease.technicalReport}</p>
              </AccordionContent>
            </AccordionItem>

            {/* Bibliography */}
            <AccordionItem value="bibliography" className="border rounded-lg bg-card px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <span className="font-semibold">Bibliography</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <ol className="space-y-3 list-decimal list-inside">
                  {disease.bibliography.map((ref, i) => (
                    <li key={i} className="text-sm text-muted-foreground leading-relaxed">
                      {ref}
                    </li>
                  ))}
                </ol>
              </AccordionContent>
            </AccordionItem>

            {/* Study Limitations */}
            <AccordionItem value="limitations" className="border rounded-lg bg-card px-4">
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-500" />
                  <span className="font-semibold">Study Limitations</span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 p-4 rounded-lg bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800">
                  {disease.studyLimitations.map((text, i) => (
                    <p key={i} className="text-sm text-muted-foreground leading-relaxed">
                      {text}
                    </p>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </motion.div>
      </main>
    </div>
  );
};

export default DiseaseDetailPage;
