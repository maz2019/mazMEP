import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router-dom";

import {
  FileText,
  Zap,
  Package,
  CheckCircle,
  TrendingUp,
  Users,
  Brain,
  Shield,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Landing() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description:
        "Automatically analyze MEP drawings, detect clashes, and extract material quantities with advanced AI technology.",
    },
    {
      icon: FileText,
      title: "Drawing Management",
      description:
        "Centralized repository for all project drawings with version control, revision tracking, and automated conflict detection.",
    },
    {
      icon: Package,
      title: "Material Take-Off",
      description:
        "AI-assisted material extraction from drawings with instant requisition generation and supplier management.",
    },
    {
      icon: CheckCircle,
      title: "Workflow Automation",
      description:
        "Multi-level approval workflows for material requisitions with real-time status tracking and notifications.",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description:
        "Role-based access control for Document Controllers, Engineers, Project Managers, and Administrators.",
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description:
        "Secure data management with comprehensive audit logs and activity tracking for compliance.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
        <div className="mx-auto w-full max-w-7xl px-4 flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">SmartMEP AI</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <a href="/auth">
              <Button variant="default" data-testid="button-get-started">
                Log In
              </Button>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="w-full max-w-6xl mx-auto px-4 py-24 md:py-32">
        <div className="flex flex-col items-center text-center gap-6 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm">
            <Zap className="h-4 w-4 text-primary" />
            <span>AI-Powered MEP Project Management</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Streamline Your MEP Projects with{" "}
            <span className="text-primary">Intelligent Automation</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            SmartMEP AI empowers technical office teams to manage drawings,
            materials, and coordination tasks with AI-assisted workflows and
            real-time collaboration.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <a href="/api/login">
              <Button
                size="lg"
                className="text-lg px-8"
                data-testid="button-hero-cta"
              >
                Launch Platform
              </Button>
            </a>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8"
              data-testid="button-learn-more"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full px-4 bg-muted/50 py-16 md:py-24 ">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Everything You Need to Manage MEP Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive tools designed specifically for Mechanical,
            Electrical, and Plumbing technical offices.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="hover-elevate"
              data-testid={`card-feature-${index}`}
            >
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-bold text-primary">
              95%
            </div>
            <div className="text-muted-foreground">
              Faster Material Take-Off
            </div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-bold text-primary">
              70%
            </div>
            <div className="text-muted-foreground">Reduction in Clashes</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl md:text-5xl font-bold text-primary">
              100+
            </div>
            <div className="text-muted-foreground">Projects Managed</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-4 py-16 md:py-24 bg-muted/50">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">
            Ready to Transform Your MEP Workflow?
          </h2>
          <p className="text-lg text-muted-foreground">
            Join leading technical offices using AI to streamline project
            delivery and reduce errors.
          </p>
          <a href="/api/login">
            <Button
              size="lg"
              className="text-lg px-8"
              data-testid="button-footer-cta"
            >
              Start Managing Projects
            </Button>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="w-full max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" />
            <span className="font-semibold">SmartMEP AI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2025 SmartMEP AI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
