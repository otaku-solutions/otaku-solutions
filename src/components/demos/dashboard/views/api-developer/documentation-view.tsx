"use client";

import { Book, ChevronDown, Copy } from "lucide-react";
import { useState } from "react";

const apiDocs = [
  {
    category: "Authentication",
    endpoints: [
      {
        method: "POST",
        path: "/api/auth/login",
        description: "Authenticate user and get access token",
        example: `curl -X POST https://api.example.com/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{"email": "user@example.com", "password": "secret"}'`,
      },
    ],
  },
  {
    category: "Users",
    endpoints: [
      {
        method: "GET",
        path: "/api/users",
        description: "List all users (paginated)",
        example: `curl https://api.example.com/users \\
  -H "Authorization: Bearer YOUR_TOKEN"`,
      },
      {
        method: "GET",
        path: "/api/users/:id",
        description: "Get user by ID",
        example: `curl https://api.example.com/users/123 \\
  -H "Authorization: Bearer YOUR_TOKEN"`,
      },
    ],
  },
  {
    category: "Data",
    endpoints: [
      {
        method: "POST",
        path: "/api/data/import",
        description: "Import data from file",
        example: `curl -X POST https://api.example.com/data/import \\
  -H "Authorization: Bearer YOUR_TOKEN" \\
  -F "file=@data.csv"`,
      },
    ],
  },
];

const methodColors: Record<string, string> = {
  GET: "bg-blue-500/10 text-blue-500",
  POST: "bg-green-500/10 text-green-500",
  PUT: "bg-yellow-500/10 text-yellow-500",
  DELETE: "bg-red-500/10 text-red-500",
};

export function DocumentationView() {
  const [expandedCategories, setExpandedCategories] = useState<string[]>(["Authentication"]);

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div className="p-3 space-y-3">
      <div className="animate-item opacity-0 flex items-center gap-2">
        <Book className="w-5 h-5 text-amber-500" />
        <h3 className="text-sm font-semibold text-text-primary">API Documentation</h3>
      </div>

      {/* API Reference */}
      <div className="space-y-2">
        {apiDocs.map((section) => (
          <div
            key={section.category}
            className="animate-item opacity-0 rounded-xl bg-surface border border-border overflow-hidden"
          >
            <button
              onClick={() => toggleCategory(section.category)}
              className="w-full flex items-center justify-between p-4 hover:bg-surface-light/50 transition-colors"
            >
              <span className="text-sm font-semibold text-text-primary">{section.category}</span>
              <ChevronDown
                className={`w-4 h-4 text-text-muted transition-transform ${
                  expandedCategories.includes(section.category) ? "rotate-180" : ""
                }`}
              />
            </button>

            {expandedCategories.includes(section.category) && (
              <div className="border-t border-border p-4 space-y-4">
                {section.endpoints.map((endpoint) => (
                  <div key={endpoint.path} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${methodColors[endpoint.method]}`}>
                        {endpoint.method}
                      </span>
                      <code className="text-sm font-mono text-amber-500">{endpoint.path}</code>
                    </div>
                    <p className="text-sm text-text-muted">{endpoint.description}</p>
                    <div className="relative">
                      <pre className="p-3 rounded-lg bg-surface-light text-xs font-mono text-text-secondary overflow-x-auto">
                        {endpoint.example}
                      </pre>
                      <button className="absolute top-2 right-2 p-1.5 rounded hover:bg-surface transition-colors">
                        <Copy className="w-3.5 h-3.5 text-text-muted" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Quick Start */}
      <div className="animate-item opacity-0 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
        <h4 className="text-sm font-semibold text-amber-500 mb-2">Quick Start</h4>
        <p className="text-sm text-text-secondary mb-2">
          All API requests require authentication. Include your API key in the Authorization header:
        </p>
        <code className="block p-2 rounded bg-surface text-xs font-mono text-text-secondary">
          Authorization: Bearer YOUR_API_KEY
        </code>
      </div>
    </div>
  );
}
