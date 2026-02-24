import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Zap,
  Share2,
  Rocket,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Twitter,
  Linkedin,
  Mail,
  FileText,
  Video,
  HelpCircle
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">Content Butterfly</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              FAQ
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/api/auth/signin">
              <Button variant="ghost" size="sm">Log in</Button>
            </Link>
            <Link href="/api/auth/signin">
              <Button size="sm" className="bg-primary hover:bg-primary/90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        </div>

        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary">AI-Powered Content Repurposing</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
            Transform Your Content Into{" "}
            <span className="gradient-text">Infinite Formats</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10">
            One click. Unlimited reach. The AI-powered tool that turns one piece of content into blogs, tweets, emails, and more.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/api/auth/signin">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 h-14">
                Start for Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="text-lg px-8 h-14">
              See How It Works
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            ✨ No credit card required • 5 free transformations
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Everything you need to <span className="gradient-text">amplify your content</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="glass p-8 rounded-2xl hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">One-Click Magic</h3>
              <p className="text-muted-foreground">
                Paste your content, choose your output format, and done. Transform blog posts into tweets, emails, videos, and more in seconds.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass p-8 rounded-2xl hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-6">
                <Share2 className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Platform-Native</h3>
              <p className="text-muted-foreground">
                Every output is optimized for its destination. Twitter threads, LinkedIn posts, newsletters - all formatted perfectly.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass p-8 rounded-2xl hover:border-primary/50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-6">
                <Rocket className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Built to Go Viral</h3>
              <p className="text-muted-foreground">
                Every transformation comes with shareable assets. Your content spreads automatically through social sharing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Supported Formats */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            Transform to <span className="gradient-text">Any Format</span>
          </h2>
          <p className="text-center text-muted-foreground mb-12">
            Choose from 7 different output formats
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {[
              { icon: Twitter, label: "Twitter Thread", color: "text-[#1DA1F2]" },
              { icon: Linkedin, label: "LinkedIn Post", color: "text-[#0A66C2]" },
              { icon: Mail, label: "Newsletter", color: "text-primary" },
              { icon: FileText, label: "Blog Post", color: "text-secondary" },
              { icon: Video, label: "Video Script", color: "text-red-500" },
              { icon: Mail, label: "Email Sequence", color: "text-amber-500" },
              { icon: HelpCircle, label: "FAQ", color: "text-cyan-500" },
            ].map((format, index) => (
              <div key={index} className="flex flex-col items-center gap-3 p-6 rounded-xl border border-border hover:border-primary/50 transition-colors">
                <format.icon className={`w-8 h-8 ${format.color}`} />
                <span className="text-sm font-medium text-center">{format.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Simple, <span className="gradient-text">affordable pricing</span>
          </h2>

          <div className="max-w-md mx-auto">
            <div className="glass rounded-2xl p-8 border-2 border-primary/50 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-sm font-medium rounded-full">
                Most Popular
              </div>

              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-2">Pro</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold">$9</span>
                  <span className="text-muted-foreground">/month</span>
                </div>
                <p className="text-muted-foreground mt-2">Everything you need to go viral</p>
              </div>

              <ul className="space-y-4 mb-8">
                {[
                  "Unlimited transformations",
                  "No watermark on outputs",
                  "Priority processing",
                  "Analytics dashboard",
                  "Custom branding",
                  "Priority support",
                ].map((feature, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-secondary" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button className="w-full h-12 bg-primary hover:bg-primary/90 text-lg">
                Get Started
              </Button>
            </div>

            <div className="mt-8 text-center">
              <p className="text-muted-foreground mb-4">Free forever plan available</p>
              <div className="flex items-center justify-center gap-4 text-sm">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary" />
                  5 transformations/month
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-secondary" />
                  Basic features
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Loved by <span className="gradient-text">1,000+ creators</span>
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah Chen",
                role: "Content Creator",
                avatar: "SC",
                content: "Doubled my Twitter following in a month! The Twitter thread feature is incredible."
              },
              {
                name: "Mike Johnson",
                role: "Blogger",
                avatar: "MJ",
                content: "I used to spend hours repurposing content. Now it takes seconds. Game changer!"
              },
              {
                name: "Emily Davis",
                role: "Marketing Manager",
                avatar: "ED",
                content: "Our content team's productivity increased 10x. Every piece of content now reaches all platforms."
              }
            ].map((testimonial, index) => (
              <div key={index} className="glass p-6 rounded-xl">
                <p className="text-muted-foreground mb-6">"{testimonial.content}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-semibold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>

          <div className="space-y-4">
            {[
              {
                q: "How does the free plan work?",
                a: "You get 5 free transformations every month. Perfect for trying out the tool and seeing how it works for your content."
              },
              {
                q: "Can I cancel anytime?",
                a: "Yes! You can cancel your subscription at any time. You'll continue to have access until your billing period ends."
              },
              {
                q: "What types of content can I transform?",
                a: "You can transform blog posts, articles, YouTube video transcripts, and any text content into multiple formats."
              },
              {
                q: "Is my content secure?",
                a: "Absolutely. We don't store your content longer than necessary, and we never share it with third parties."
              },
              {
                q: "Do you offer team plans?",
                a: "Team plans are coming soon! Sign up for early access to get notified when we launch."
              }
            ].map((faq, index) => (
              <div key={index} className="glass rounded-xl p-6">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="gradient-text">amplify your content</span>?
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-xl mx-auto">
            Join 1,000+ creators who are already transforming their content strategy.
          </p>
          <Link href="/api/auth/signin">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 h-14">
              Get Started for Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold">Content Butterfly</span>
            </div>

            <nav className="flex items-center gap-6 text-sm text-muted-foreground">
              <Link href="/privacy" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">Terms</Link>
              <Link href="/contact" className="hover:text-foreground transition-colors">Contact</Link>
            </nav>

            <div className="flex items-center gap-4">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            © 2026 Content Butterfly. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
