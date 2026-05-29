import "./globals.css";
import { Suspense } from "react";
import TabNav from "@/src/components/TabNav";
import NeuralNetworkViz from "@/src/components/NeuralNetworkViz";

export const metadata = {
  title: "Denslin Valerian Nunes Portfolio",
  description: "Portfolio of Denslin Valerian Nunes, AI Cloud Engineer specializing in AI applications, agentic chatbots, RAG pipelines, and cloud-native data engineering.",
};

export default function PortfolioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">

      <body className=" w-auto bg-obsidian-950 text-zinc-100 antialiased min-h-screen relative bg-grid-pattern selection:bg-indigo-500/30 selection:text-white">
        {/* Glow Effects */}
        {/* <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none animate-glow"></div> */}
        {/* <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none"></div> */}
        {/* <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div> */}

        <main className="w-full min-h-screen relative z-10 flex flex-col">
          {/* Main Card with Glassmorphism - Full Screen */}
          <div className="glass-panel border-0 rounded-none shadow-2xl flex flex-col flex-1 backdrop-blur-md animate-fade-in">



            {/* Elegant Header Banner */}
            <div className="min-h-[15vh] sm:min-h-[90vh] w-full bg-gradient-to-r from-emerald-950 via-zinc-900 to-indigo-950 relative overflow-hidden">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:14px_24px]"></div>
              {/* <div className="absolute -bottom-1 left-0 right-0 h-8 bg-gradient-to-t from-obsidian-900/80 to-transparent"></div> */}
              {/* intetactive neural network animation */}
              <div className="mx-auto w-full min-h-[15vh] sm:min-h-[90vh] px-6 sm:px-8 pb-6 pt-0 -mt-10 ">
                <Suspense fallback={<div className="h-screen" />}>
                  <NeuralNetworkViz />
                </Suspense>
              </div>
            </div>

            {/* Renders the tab navigation links */}
            <div className="border-t border-zinc-800/40 bg-zinc-900/20 w-full">
              <div className=" mx-auto w-full px-6 sm:px-8">
                <Suspense fallback={<div className="h-[50px]" />}>
                  <TabNav />
                </Suspense>
              </div>
            </div>

            {/* Renders the active sub-page view (profile or projects) */}
            <div className="p-6 sm:p-8 bg-zinc-900/10 border-t border-zinc-800/30 min-h-[350px] flex-1 w-full">
              <div className=" mx-auto w-full">
                {children}
              </div>
            </div>

            {/* Footer */}
            <footer className="py-6 border-t border-zinc-850/40 text-center text-xs text-zinc-650 tracking-wide font-medium mt-auto bg-zinc-950/20">
              <div className="max-w-5xl mx-auto w-full px-6 sm:px-8">
                <p>&copy; 2026 Denslin Nunes. All rights reserved.</p>
              </div>
            </footer>
          </div>
        </main>
      </body>
    </html>
  );
}