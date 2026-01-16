"use client";
import React, { useState, useEffect } from "react";
import { User, Users, Building2 } from "lucide-react";

const INTEGRATIONS = [
  { name: "Claude", logo: "/integrations/claude.svg" },
  { name: "n8n", logo: "/integrations/n8n.svg" },
  { name: "Make", logo: "/integrations/make.svg" },
  { name: "Slack", logo: "/integrations/slack.svg" },
  { name: "Gemini", logo: "/integrations/gemini.svg" },
  { name: "Supabase", logo: "/integrations/supabase.svg" },
  { name: "Mastra", logo: "/integrations/mastra.svg" },
  { name: "Perplexity", logo: "/integrations/perplexity.svg" },
  { name: "Airtable", logo: "/integrations/airtable.svg" },
  { name: "Tally", logo: "/integrations/tally.svg" },
  { name: "GoHighLevel", logo: "/integrations/highlevel.png" },
  { name: "ChatGPT", logo: "/integrations/chatgpt.svg" },
  { name: "Zapier", logo: "https://www.vectorlogo.zone/logos/zapier/zapier-icon.svg" },
  { name: "Notion", logo: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png" },
  { name: "HubSpot", logo: "https://www.vectorlogo.zone/logos/hubspot/hubspot-icon.svg" },
  { name: "Salesforce", logo: "https://www.vectorlogo.zone/logos/salesforce/salesforce-icon.svg" },
  { name: "GitHub", logo: "https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg" },
  { name: "Discord", logo: "/integrations/discord.svg" },
  { name: "Vapi", logo: "/integrations/vapi.svg" },
  { name: "LiveKit", logo: "/integrations/livekit.svg" },
  { name: "Pipecat", logo: "/integrations/pipecat.svg" },
  { name: "Retell", logo: "/integrations/retell.png" },
  { name: "Hume", logo: "/integrations/hume.png" },
  { name: "Stripe", logo: "https://www.vectorlogo.zone/logos/stripe/stripe-icon.svg" },
  { name: "Shopify", logo: "https://vectorlogo.zone/logos/shopify/shopify-icon.svg" },
  { name: "Anthropic", logo: "/integrations/anthropic.svg" },
  { name: "OpenAI", logo: "/integrations/openai.svg" },
  { name: "Facebook", logo: "/integrations/facebook.svg" },
  { name: "Instagram", logo: "/integrations/instagram.svg" },
  { name: "TikTok", logo: "/integrations/tiktok.svg" },
  { name: "WhatsApp", logo: "/integrations/whatsapp.svg" },
];

interface IntegrationItem {
  name: string;
  logo: string;
}

interface OrbitPathProps {
  radius: number;
  iconSize: number;
  items: IntegrationItem[];
  duration: number;
  reverse?: boolean;
}

function OrbitPath({ radius, iconSize, items, duration, reverse = false }: OrbitPathProps) {
  const containerAnim = reverse ? "orbit-ccw" : "orbit-cw";
  const childAnim = reverse ? "orbit-cw" : "orbit-ccw";

  return (
    <div
      className="absolute inset-0 rounded-full border border-primary/20 pointer-events-none"
      style={{
        width: radius * 2,
        height: radius * 2,
        left: '50%',
        top: '50%',
        transform: 'translate(-50%, -50%)' }}
    >
      <div 
        className="relative w-full h-full"
        style={{
          animation: `${containerAnim} ${duration}s linear infinite`
        }}
      >
        {items.map((item, index) => {
          const angle = (index / items.length) * 360;
          // Round to 2 decimal places to avoid hydration mismatch from floating point precision differences
          const x = Math.round(radius * Math.cos((angle * Math.PI) / 180) * 100) / 100;
          const y = Math.round(radius * Math.sin((angle * Math.PI) / 180) * 100) / 100;

          return (
            <div
              key={item.name}
              className="absolute flex flex-col items-center group pointer-events-auto"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)',
                zIndex: 10 }}
            >
              {/* Counter-rotating wrapper to keep icons upright */}
              <div 
                style={{
                  animation: `${childAnim} ${duration}s linear infinite`
                }}
              >
                <div className="relative p-2.5 rounded-xl bg-white/95 backdrop-blur-md border border-border/50 hover:border-primary/50 transition-all duration-300 hover:scale-110 cursor-pointer shadow-xl">
                  <img
                    src={item.logo}
                    alt={item.name}
                    width={iconSize}
                    height={iconSize}
                    className="object-contain"
                    style={{ minWidth: iconSize, minHeight: iconSize }}
                  />
                </div>

                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 hidden group-hover:block w-32 rounded-lg bg-surface dark:bg-black px-2 py-1.5 text-[10px] font-mono text-text-primary shadow-2xl text-center border border-border z-50 pointer-events-none">
                  {item.name.toUpperCase()}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-2 h-2 rotate-45 bg-surface dark:bg-black border-r border-b border-border -mt-1"></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function MultiOrbitSemiCircle() {
  const [size, setSize] = useState({ width: 800, height: 600 });
  const [_mounted, setMounted] = useState(false);
  const [iconIndex, setIconIndex] = useState(0);

  const centerIcons = [
    { Icon: User, label: "INDIVIDUAL" },
    { Icon: Users, label: "COMPANY" },
    { Icon: Building2, label: "ENTERPRISE" },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIconIndex((prev) => (prev + 1) % centerIcons.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [centerIcons.length]);

  useEffect(() => {
    setMounted(true);
    const updateSize = () => setSize({ width: Math.min(window.innerWidth, 1200), height: window.innerHeight });
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const baseWidth = Math.min(size.width * 0.9, 800);
  
  const iconSize =
    size.width < 480
      ? Math.max(18, baseWidth * 0.04)
      : size.width < 768
      ? Math.max(22, baseWidth * 0.05)
      : Math.max(26, baseWidth * 0.06);

  // Divide integrations among orbits based on screen size
  // Mobile (< 480px): 6 items in 1 orbit
  // Tablet (480-768px): 20 items in 2 orbits
  // Desktop (> 768px): 37 items in 3 orbits
  const mobileOrbit = INTEGRATIONS.slice(0, 6); // Key integrations for mobile
  const orbit1 = INTEGRATIONS.slice(0, 8);
  const orbit2 = INTEGRATIONS.slice(8, 20);
  const orbit3 = INTEGRATIONS.slice(20);

  const isMobile = size.width < 480;
  const isTablet = size.width >= 480 && size.width < 768;

  return (
    <div className="relative flex flex-col items-center justify-center w-full min-h-[500px] lg:min-h-[600px] py-12">
      {/* Background glow */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div
        className="relative"
        style={{ width: baseWidth, height: baseWidth }}
      >
        {/* Central Hub - Animated Tier Icons */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-3xl bg-surface border-2 border-primary/40 backdrop-blur-2xl flex items-center justify-center z-20 shadow-[0_0_50px_rgba(99,102,241,0.3)] group cursor-pointer hover:border-primary transition-all duration-500">
          <div className="relative w-10 h-10 flex items-center justify-center">
            {centerIcons.map(({ Icon }, idx) => (
              <Icon
                key={idx}
                className={`absolute w-10 h-10 text-primary transition-all duration-700 ease-in-out ${
                  idx === iconIndex 
                    ? "opacity-100 scale-100 rotate-0" 
                    : "opacity-0 scale-75 rotate-12"
                }`}
              />
            ))}
          </div>
          
          {/* Label Tooltip */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-mono text-primary tracking-widest transition-all duration-500 opacity-80 group-hover:opacity-100">
            {centerIcons[iconIndex].label}
          </div>

          <div className="absolute inset-0 rounded-3xl bg-primary/5 animate-pulse -z-10" />
        </div>

        {/* Mobile: Single orbit with 6 items */}
        {isMobile ? (
          <OrbitPath radius={baseWidth * 0.28} iconSize={iconSize} items={mobileOrbit} duration={40} />
        ) : (
          <>
            {/* Tablet & Desktop: Inner orbit with 8 items */}
            <OrbitPath radius={baseWidth * 0.18} iconSize={iconSize} items={orbit1} duration={40} />
            {/* Tablet & Desktop: Middle orbit with 12 items */}
            <OrbitPath radius={baseWidth * 0.32} iconSize={iconSize} items={orbit2} duration={60} reverse={true} />
            {/* Desktop only: Outer orbit with 17 items */}
            {!isTablet && (
              <OrbitPath radius={baseWidth * 0.46} iconSize={iconSize} items={orbit3} duration={80} />
            )}
          </>
        )}
      </div>

      <style jsx global>{`
        @keyframes orbit-cw {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-ccw {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
      `}</style>
    </div>
  );
}
