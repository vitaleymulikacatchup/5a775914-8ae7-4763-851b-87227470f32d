"use client"
import { ThemeProvider } from "@/providers/ThemeProvider";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div className="min-h-screen">
        <div id="hero" data-section="hero">
          {/* Hero section - Component not available in registry */}
          <div className="flex items-center justify-center min-h-screen px-4">
            <div className="text-center max-w-4xl mx-auto">
              <h1 className="text-6xl font-bold mb-6 text-foreground">
                Welcome to Your Website
              </h1>
              <p className="text-xl text-foreground/80 mb-8">
                Discover amazing features and experiences
              </p>
              <button className="px-8 py-4 bg-primary-cta text-white rounded-lg hover:bg-primary-cta/90 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}