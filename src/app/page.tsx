import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BarChart3, Search, Shield, Zap } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">GEO Optimize</span>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="container mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            <BarChart3 className="h-4 w-4" />
            Generative Engine Optimization
          </div>
          <h1 className="text-5xl font-bold tracking-tight mb-6 max-w-3xl mx-auto">
            Is Your Brand Visible in AI Search?
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            GEO Optimize analyzes how your brand appears in AI-generated answers from ChatGPT, Gemini, Perplexity, and more — then tells you exactly how to improve.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg">Start Free Analysis</Button>
            </Link>
            <Link href="#how-it-works">
              <Button size="lg" variant="outline">
                See How It Works
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section id="how-it-works" className="container mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Search className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">1. Enter Your Brand</h3>
              <p className="text-muted-foreground">
                Provide your website URL, brand name, and the AI search queries your customers use.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">2. Get Your GEO Score</h3>
              <p className="text-muted-foreground">
                We analyze visibility, content quality, and citations to generate a comprehensive GEO score.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">3. Fix What Matters</h3>
              <p className="text-muted-foreground">
                Prioritized recommendations tell you exactly what to improve for maximum AI search visibility.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="container mx-auto px-6 py-16">
          <div className="bg-primary/5 rounded-2xl p-12 text-center">
            <h2 className="text-3xl font-bold mb-4">
              Ready to Optimize for AI Search?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Join businesses optimizing their presence in the fastest-growing search channel.
            </p>
            <Link href="/signup">
              <Button size="lg">Create Free Account</Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t">
        <div className="container mx-auto px-6 py-8 flex items-center justify-between text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} GEO Optimize</p>
          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-foreground">Sign In</Link>
            <Link href="/signup" className="hover:text-foreground">Sign Up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}