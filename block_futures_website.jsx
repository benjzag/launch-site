import React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SEAWebsite() {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      
      {/* HERO */}
      <section className="px-6 py-24 max-w-6xl mx-auto">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-semibold leading-tight"
        >
          Strategic Estate Advisory
          <br className="hidden md:block" />
          For Ambitious Residential Sites
        </motion.h1>
        
        <p className="mt-8 text-lg md:text-xl text-neutral-600 max-w-2xl">
          An intellectual, research-driven advisory practice translating planning controls, market behaviour and design precedent into clear site strategies.
        </p>

        <div className="mt-10 flex gap-4">
          <Button className="rounded-2xl px-6 py-5 text-base">Book Advisory Session</Button>
          <a href="/Site-Potential-Brief-Sample.pdf" download>
            <Button variant="outline" className="rounded-2xl px-6 py-5 text-base">
              Download Sample Site Potential Brief
            </Button>
          </a>
        </div>
      </section>

      {/* 3 STEP FRAMEWORK */}
      <section className="px-6 py-20 bg-neutral-50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold">The SEA 3-Step Advisory Framework</h2>
          <p className="mt-6 text-neutral-600 max-w-3xl">
            A structured process balancing regulatory feasibility, financial prudence and architectural imagination.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-medium">01 — Decode</h3>
                <p className="mt-3 text-neutral-600 text-sm">
                  Interrogate zoning, overlays, constraints and hidden leverage points. Identify what the site truly allows — not what assumptions suggest.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-medium">02 — Reframe</h3>
                <p className="mt-3 text-neutral-600 text-sm">
                  Introduce global precedents and alternate development sequences to expand perceived options.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-2xl shadow-sm">
              <CardContent className="p-6">
                <h3 className="text-lg font-medium">03 — Position</h3>
                <p className="mt-3 text-neutral-600 text-sm">
                  Align strategy with life stage, capital constraints and market timing — producing a staged, defensible roadmap.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Simple Diagram */}
          <div className="mt-16 flex justify-center">
            <svg width="600" height="120" viewBox="0 0 600 120">
              <circle cx="80" cy="60" r="40" stroke="black" fill="none" />
              <circle cx="300" cy="60" r="40" stroke="black" fill="none" />
              <circle cx="520" cy="60" r="40" stroke="black" fill="none" />
              <line x1="120" y1="60" x2="260" y2="60" stroke="black" />
              <line x1="340" y1="60" x2="480" y2="60" stroke="black" />
              <text x="55" y="65" fontSize="14">Decode</text>
              <text x="275" y="65" fontSize="14">Reframe</text>
              <text x="495" y="65" fontSize="14">Position</text>
            </svg>
          </div>
        </div>
      </section>

      {/* SAMPLE DELIVERABLE EXPLANATION */}
      <section className="px-6 py-20">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-semibold">The Site Potential Brief</h2>
            <p className="mt-6 text-neutral-600">
              A concise but rigorous document outlining:
            </p>
            <ul className="mt-6 space-y-3 text-neutral-600">
              <li>— Regulatory envelope analysis</li>
              <li>— Risk mapping and staging options</li>
              <li>— Market positioning logic</li>
              <li>— Precedent references and alternate futures</li>
            </ul>
          </div>
          <div className="bg-neutral-100 rounded-2xl p-8">
            <p className="text-sm text-neutral-600">
              Designed for buyers and owners who want clarity before committing significant capital.
            </p>
          </div>
        </div>
      </section>

      {/* ESSAY */}
      <section className="px-6 py-24 bg-neutral-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-semibold">Why Most Renovations Quietly Destroy Long-Term Value</h2>

          <div className="mt-10 space-y-6 text-neutral-700 leading-relaxed">
            <p>
              Most residential renovations are reactive. They respond to discomfort rather than strategy. A kitchen feels dated. A bedroom feels small. Storage feels inadequate. The instinct is to build immediately.
            </p>
            <p>
              What is rarely interrogated is whether the capital deployed is aligned with the site’s highest long-term potential. Cosmetic upgrades often entrench suboptimal layouts. Extensions lock in structural decisions that constrain future redevelopment. Borrowing capacity is consumed on improvements that may not compound.
            </p>
            <p>
              The deeper issue is sequencing. Without a staged roadmap, owners conflate lifestyle upgrades with structural positioning. They optimise the present at the expense of optionality.
            </p>
            <p>
              Strategic estate thinking reverses this. It asks first: what could this land become over 10–20 years? What constraints are permanent? Which decisions reduce flexibility? Only then does it consider short-term improvements.
            </p>
            <p>
              Renovation is not inherently flawed. But unsequenced renovation — divorced from regulatory analysis and market positioning — often trades long-term leverage for short-term comfort.
            </p>
            <p>
              The goal is not to build more. It is to build deliberately.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-12 border-t text-sm text-neutral-500">
        <div className="max-w-6xl mx-auto flex justify-between">
          <p>© {new Date().getFullYear()} Strategic Estate Advisory</p>
          <p>Research-driven. Site-specific. Strategically staged.</p>
        </div>
      </footer>

    </div>
  );
}
