"use client";

import Header from "@/components/Header";
import TariffSection from "@/components/TariffSection";
import { TimerProvider } from "@/context/TimerContext";

export default function Home() {
  return (
    <TimerProvider>
      <div className="min-h-screen bg-dark-bg">
        <Header />
        <TariffSection />
      </div>
    </TimerProvider>
  );
}
