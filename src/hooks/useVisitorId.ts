"use client";

import { useState, useEffect } from "react";

const VISITOR_ID_KEY = "otaku_visitor_id";

/**
 * Generate a random visitor ID
 */
function generateVisitorId(): string {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 15);
  return `v_${timestamp}_${randomPart}`;
}

/**
 * Hook to get/create a persistent visitor ID for anonymous users
 * Stored in localStorage for persistence across sessions
 */
export function useVisitorId(): string | null {
  const [visitorId, setVisitorId] = useState<string | null>(null);

  useEffect(() => {
    // Check localStorage for existing ID
    let id = localStorage.getItem(VISITOR_ID_KEY);

    if (!id) {
      // Generate new ID if none exists
      id = generateVisitorId();
      localStorage.setItem(VISITOR_ID_KEY, id);
    }

    setVisitorId(id);
  }, []);

  return visitorId;
}

/**
 * Get visitor ID synchronously (for use outside React components)
 * Creates one if it doesn't exist
 */
export function getVisitorId(): string {
  if (typeof window === "undefined") {
    return "server";
  }

  let id = localStorage.getItem(VISITOR_ID_KEY);

  if (!id) {
    id = generateVisitorId();
    localStorage.setItem(VISITOR_ID_KEY, id);
  }

  return id;
}
