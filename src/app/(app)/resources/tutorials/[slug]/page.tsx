"use client";

import { useEffect, useRef } from "react";
import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import anime from "animejs";
import { ArrowLeft, Clock, ThumbsUp, ThumbsDown, ChevronRight, Lightbulb } from "lucide-react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TutorialContent } from "@/components/tutorials/tutorial-content";
import { TutorialCard } from "@/components/tutorials/tutorial-card";
import { IdeasList } from "@/components/tutorials/ideas-list";
import { IdeaDialog } from "@/components/tutorials/idea-dialog";
import {
  getTutorialBySlug,
  getRelatedTutorials,
  tutorialCategories,
  type TutorialCategory,
} from "@/lib/content/tutorials-content";
import { cn } from "@/lib/utils";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../../../../convex/_generated/api";
import { useVisitorId } from "@/hooks/useVisitorId";

// Category color mapping
const categoryColors: Record<TutorialCategory, string> = {
  "automation-basics": "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  "ai-agents": "bg-purple-500/10 text-purple-400 border-purple-500/20",
  make: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  "ai-api": "bg-blue-500/10 text-blue-400 border-blue-500/20",
  zapier: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  n8n: "bg-red-500/10 text-red-400 border-red-500/20",
  airtable: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  notion: "bg-neutral-500/10 text-neutral-300 border-neutral-500/20",
  youtube: "bg-red-500/10 text-red-400 border-red-500/20",
  linkedin: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  "google-sheets": "bg-green-500/10 text-green-400 border-green-500/20",
  perplexity: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  chatgpt: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
};

function formatNumber(num: number): string {
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}k`;
  }
  return num.toString();
}

function getCategoryLabel(categoryId: TutorialCategory): string {
  const category = tutorialCategories.find((c) => c.id === categoryId);
  return category?.label || categoryId;
}

export default function TutorialDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const headerRef = useRef<HTMLDivElement>(null);

  const tutorial = getTutorialBySlug(slug);

  // Voting hooks
  const visitorId = useVisitorId();
  const metrics = useQuery(
    api.tutorialVotes.getMetrics,
    tutorial ? { slug: tutorial.slug } : "skip"
  );
  const visitorVote = useQuery(
    api.tutorialVotes.getVisitorVote,
    visitorId && tutorial ? { slug: tutorial.slug, visitorId } : "skip"
  );
  const voteMutation = useMutation(api.tutorialVotes.vote);

  const handleVote = async (voteType: "like" | "dislike") => {
    if (!visitorId || !tutorial) return;

    await voteMutation({
      slug: tutorial.slug,
      visitorId,
      voteType,
    });
  };

  useEffect(() => {
    if (!headerRef.current) return;

    const elements = headerRef.current.querySelectorAll(".animate-item");
    anime({
      targets: elements,
      opacity: [0, 1],
      translateY: [15, 0],
      delay: anime.stagger(80),
      duration: 400,
      easing: "easeOutCubic",
    });
  }, []);

  if (!tutorial) {
    notFound();
  }

  const relatedTutorials = getRelatedTutorials(tutorial);
  const likes = metrics?.likes ?? 0;
  const dislikes = metrics?.dislikes ?? 0;

  return (
    <>
      <Navigation />
      <main className="min-h-screen bg-background">
        {/* Header */}
        <section className="pt-24 pb-8 sm:pt-28 sm:pb-12 border-b border-border/50">
          <Container size="lg">
            <div ref={headerRef}>
              {/* Breadcrumb */}
              <nav className="animate-item flex items-center gap-2 text-sm text-text-muted mb-6">
                <Link
                  href="/resources/tutorials"
                  className="hover:text-text-primary transition-colors"
                >
                  Tutorials
                </Link>
                <ChevronRight className="w-4 h-4" />
                <span className="text-text-secondary truncate max-w-[300px]">
                  {tutorial.title}
                </span>
              </nav>

              {/* Back button + Category badge row */}
              <div className="animate-item flex items-center gap-4 mb-6">
                <Link
                  href="/resources/tutorials"
                  className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to tutorials
                </Link>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-xs",
                    categoryColors[tutorial.category]
                  )}
                >
                  {getCategoryLabel(tutorial.category)}
                </Badge>
              </div>

              {/* Title */}
              <h1 className="animate-item text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary leading-tight mb-4">
                {tutorial.title}
              </h1>

              {/* Description */}
              <p className="animate-item text-base sm:text-lg text-text-secondary max-w-3xl mb-6">
                {tutorial.description}
              </p>

              {/* Meta */}
              <div className="animate-item flex flex-wrap items-center gap-4 text-sm text-text-muted">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {tutorial.duration}
                </span>
                <button
                  onClick={() => handleVote("like")}
                  className={cn(
                    "flex items-center gap-1.5 transition-colors hover:text-emerald-400",
                    visitorVote === "like" && "text-emerald-400"
                  )}
                >
                  <ThumbsUp
                    className={cn(
                      "w-4 h-4",
                      visitorVote === "like" && "fill-current"
                    )}
                  />
                  {formatNumber(likes)}
                </button>
                <button
                  onClick={() => handleVote("dislike")}
                  className={cn(
                    "flex items-center gap-1.5 transition-colors hover:text-red-400",
                    visitorVote === "dislike" && "text-red-400"
                  )}
                >
                  <ThumbsDown
                    className={cn(
                      "w-4 h-4",
                      visitorVote === "dislike" && "fill-current"
                    )}
                  />
                  {formatNumber(dislikes)}
                </button>
              </div>

              {/* Tags */}
              {tutorial.tags.length > 0 && (
                <div className="animate-item flex flex-wrap gap-2 mt-6">
                  {tutorial.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="secondary"
                      className="text-xs font-normal"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </Container>
        </section>

        {/* Content */}
        <section className="py-16 sm:py-20">
          <Container size="md">
            <TutorialContent
              intro={tutorial.content.intro}
              sections={tutorial.content.sections}
              conclusion={tutorial.content.conclusion}
            />
          </Container>
        </section>

        {/* Related Tutorials */}
        {relatedTutorials.length > 0 && (
          <section className="py-16 sm:py-20 border-t border-border/50 bg-surface/30">
            <Container size="lg">
              <h2 className="text-xl sm:text-2xl font-semibold text-text-primary mb-8">
                Related Tutorials
              </h2>
              <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {relatedTutorials.slice(0, 3).map((related) => (
                  <TutorialCard key={related.id} tutorial={related} />
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* Ideas Section */}
        <section className="py-16 sm:py-20 border-t border-border/50">
          <Container size="lg">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-text-primary mb-2 flex items-center gap-3">
                  <Lightbulb
                    className="w-6 h-6 text-primary"
                    style={{
                      animation: 'pulse-glow 2s ease-in-out infinite'
                    }}
                  />
                  Want us to build something?
                </h2>
                <p className="text-text-secondary">
                  Submit your idea or vote on existing ones
                </p>
              </div>
              <IdeaDialog />
            </div>

            <IdeasList limit={3} />
          </Container>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-20 border-t border-border/50">
          <Container size="md">
            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl font-bold text-text-primary mb-4">
                Ready to put this into practice?
              </h2>
              <p className="text-text-secondary mb-8 max-w-lg mx-auto">
                Try our AI Playground to experiment with automation workflows,
                or book a call to discuss your specific needs.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button asChild size="lg">
                  <Link href="/playground">Try the Playground</Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/book">Book a Call</Link>
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
