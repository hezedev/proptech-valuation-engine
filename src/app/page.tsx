"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function Home() {
  // 1. Upgraded Memory Engine
  const [step, setStep] = useState(1);
  const [zipcode, setZipcode] = useState("");
  const [size, setSize] = useState("");
  const [email, setEmail] = useState("");
  const [estimate, setEstimate] = useState<number | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);

  // 2. Step 1 -> Step 2 (Calculate and hide the result)
  const handleCalculate = () => {
    if (!size) return; 
    
    setIsCalculating(true);

    setTimeout(() => {
      const squareMeters = Number(size);
      const calculatedValue = squareMeters * 4800; 
      
      setEstimate(calculatedValue);
      setIsCalculating(false);
      setStep(2); // Move to the Email Capture step instead of showing the price
    }, 1500);
  };

// 3. Step 2 -> Step 3 (Send Email and Reveal Result)
  const handleReveal = async () => {
    if (!email || !email.includes("@")) return;
    
    // Smooth transition to step 3 immediately so the user doesn't wait
    setStep(3);

    try {
      // Secretly ping our new backend API in the background
      await fetch('/api/valuation', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email,
          zipcode: zipcode,
          size: size,
          estimate: Number(size) * 4800, 
        }),
      });
      // (Normally we would handle success/error states here, but we'll keep the MVP clean)
    } catch (error) {
      console.error("Failed to ping API", error);
    }
  };

  return (
    <main className="min-h-screen bg-zinc-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 mb-2">
            Kladensky Valuation
          </h1>
          <p className="text-zinc-500 text-sm">
            Instant, transparent estimates for properties in Linz, Vienna, and Innsbruck.
          </p>
        </div>

        <Card className="shadow-lg border-zinc-200 overflow-hidden">
          <CardHeader>
            <CardTitle>
              {/* Dynamic Titles based on the step */}
              {step === 1 && "Property Details"}
              {step === 2 && "Estimate Ready"}
              {step === 3 && "Your Valuation"}
            </CardTitle>
            <CardDescription>
              {step === 1 && "Tell us a bit about the property you are looking to value."}
              {step === 2 && "Enter your email address to reveal your instant valuation."}
              {step === 3 && "Here is the estimated baseline value for your property."}
            </CardDescription>
          </CardHeader>
          <CardContent>
            
            {/* STEP 1: The Initial Form */}
            {step === 1 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-2">
                  <Label htmlFor="zipcode">Postal Code</Label>
                  <Input 
                    id="zipcode" 
                    placeholder="e.g., 4020 for Linz" 
                    value={zipcode}
                    onChange={(e) => setZipcode(e.target.value)} 
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="size">Living Space (m²)</Label>
                  <Input 
                    id="size" 
                    placeholder="e.g., 120" 
                    type="number" 
                    value={size}
                    onChange={(e) => setSize(e.target.value)} 
                  />
                </div>

                <Button 
                  className="w-full mt-2 font-medium" 
                  onClick={handleCalculate}
                  disabled={isCalculating || !size} 
                >
                  {isCalculating ? "Calculating..." : "Calculate Estimate"}
                </Button>
              </div>
            )}

            {/* STEP 2: The Lead Trap (Email Capture) */}
            {step === 2 && (
              <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    placeholder="you@example.com" 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)} 
                  />
                </div>

                <Button 
                  className="w-full mt-2 font-medium" 
                  onClick={handleReveal}
                  disabled={!email || !email.includes("@")} // Safety lock: Requires an "@" symbol
                >
                  Reveal Estimate
                </Button>
              </div>
            )}

            {/* STEP 3: The Big Reveal */}
            {step === 3 && estimate !== null && (
              <div className="animate-in fade-in zoom-in duration-500">
                <div className="p-6 bg-zinc-100 rounded-lg border border-zinc-200 text-center mb-4">
                  <p className="text-sm text-zinc-500 mb-1">Estimated Value</p>
                  <p className="text-4xl font-bold text-zinc-900">
                    €{estimate.toLocaleString()}
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    // Reset everything to start over
                    setStep(1);
                    setSize("");
                    setZipcode("");
                    setEmail("");
                  }}
                >
                  Start Over
                </Button>
              </div>
            )}

          </CardContent>
        </Card>

      </div>
    </main>
  );
}