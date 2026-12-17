"use client";

import { useMemo, useState } from "react";
import { calculateEstimate, type EstimatorInput, type PackageTierId } from "@/lib/pricing";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { PackageComparison } from "./PackageComparison";
import { RoiCalculator } from "./RoiCalculator";
import { CaseStudies } from "./CaseStudies";
import { WebhookContactForm } from "./WebhookContactForm";
import { Footer } from "./Footer";

const INITIAL_ESTIMATOR_INPUT: EstimatorInput = {
  tier: "growth",
  aiWorkflows: 2,
  integrations: 4,
  speed: "standard",
  hoursSavedPerWeek: 25,
  hourlyRate: 75,
  replacedToolSpendMonthly: 400,
};

export function ShowcaseApp() {
  const [estimatorInput, setEstimatorInput] = useState<EstimatorInput>(
    INITIAL_ESTIMATOR_INPUT
  );

  const estimatorResult = useMemo(
    () => calculateEstimate(estimatorInput),
    [estimatorInput]
  );

  const handleSelectTier = (tier: PackageTierId) => {
    setEstimatorInput((prev) => ({
      ...prev,
      tier,
      aiWorkflows: tier === "launchpad" ? 1 : tier === "growth" ? 2 : 4,
      integrations: tier === "launchpad" ? 2 : tier === "growth" ? 4 : 7,
    }));
  };

  return (
    <div className="bg-grid-pattern min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <PackageComparison
          selectedTier={estimatorInput.tier}
          onSelectTier={handleSelectTier}
        />
        <RoiCalculator
          input={estimatorInput}
          result={estimatorResult}
          onChange={setEstimatorInput}
        />
        <CaseStudies />
        <WebhookContactForm
          estimatorInput={estimatorInput}
          estimatorResult={estimatorResult}
        />
      </main>
      <Footer />
    </div>
  );
}
