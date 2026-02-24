"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import {
  Wand2,
  Copy,
  RefreshCw,
  Twitter,
  Linkedin,
  Share2,
  History,
  Gift,
  Settings,
  LogOut,
  Sparkles,
  CheckCircle2,
  Loader2
} from "lucide-react";
import { toast } from "@/components/ui/use-toast";
import { TransformationType, TRANSFORMATION_LABELS } from "@/types";

const transformationTypes: TransformationType[] = [
  "twitter-thread",
  "linkedin-post",
  "newsletter-summary",
  "video-script",
  "blog-post",
  "email-sequence",
  "faq"
];

export default function Dashboard() {
  const { data: session, status } = useSession();
  const [inputContent, setInputContent] = useState("");
  const [selectedType, setSelectedType] = useState<TransformationType>("twitter-thread");
  const [output, setOutput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (status === "unauthenticated") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Please log in to access the dashboard.</p>
      </div>
    );
  }

  const handleTransform = async () => {
    if (!inputContent.trim()) {
      toast({
        title: "Error",
        description: "Please enter some content to transform",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setOutput("");

    try {
      const response = await fetch("/api/transformations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          inputType: "text",
          inputContent,
          transformationType: selectedType,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to transform content");
      }

      setOutput(data.outputContent);
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied!",
      description: "Content copied to clipboard",
    });
  };

  const handleShare = (platform: "twitter" | "linkedin") => {
    const text = encodeURIComponent(`${output.slice(0, 200)}...\n\nCreated with @ContentButterfly`);
    const url = platform === "twitter"
      ? `https://twitter.com/intent/tweet?text=${text}`
      : `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent("https://contentbutterfly.com")}`;

    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-purple-400 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">Content Butterfly</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {session.user?.name || session.user?.email}
            </span>
            <Button variant="ghost" size="sm">
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Transform Your Content</h2>

            <div className="flex flex-wrap gap-2">
              {transformationTypes.map((type) => (
                <Button
                  key={type}
                  variant={selectedType === type ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedType(type)}
                  className="text-xs"
                >
                  {TRANSFORMATION_LABELS[type]}
                </Button>
              ))}
            </div>

            <textarea
              value={inputContent}
              onChange={(e) => setInputContent(e.target.value)}
              placeholder="Paste your content here (blog post, article, notes, etc.)"
              className="w-full h-64 p-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            />

            <Button
              onClick={handleTransform}
              disabled={isLoading}
              className="w-full h-12 bg-primary hover:bg-primary/90"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Transforming...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5 mr-2" />
                  Transform Content
                </>
              )}
            </Button>
          </div>

          {/* Output Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Output</h2>
              {output && (
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopy(output)}
                  >
                    <Copy className="w-4 h-4 mr-1" />
                    Copy
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShare("twitter")}
                  >
                    <Twitter className="w-4 h-4 mr-1" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleShare("linkedin")}
                  >
                    <Linkedin className="w-4 h-4 mr-1" />
                  </Button>
                </div>
              )}
            </div>

            <div className="w-full h-96 p-4 rounded-xl border bg-muted/30 overflow-auto">
              {isLoading ? (
                <div className="h-full flex flex-col items-center justify-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                    <Sparkles className="w-8 h-8 text-primary animate-pulse" />
                  </div>
                  <p className="text-muted-foreground">Transforming your content...</p>
                </div>
              ) : output ? (
                <pre className="whitespace-pre-wrap font-sans text-sm">
                  {output}
                </pre>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                  <Wand2 className="w-12 h-12 mb-4 opacity-50" />
                  <p>Your transformed content will appear here</p>
                </div>
              )}
            </div>

            {/* Share Prompt */}
            {output && (
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                <div className="flex items-center gap-3">
                  <Share2 className="w-5 h-5 text-primary" />
                  <p className="text-sm">
                    Love the result? Share it with the world and help others discover Content Butterfly!
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
