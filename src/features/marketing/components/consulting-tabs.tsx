"use client";

import { useState } from "react";
import type { ConsultingTab } from "@/features/marketing/content";

export function ConsultingTabs({ tabs }: { tabs: ConsultingTab[] }) {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Consulting pathways">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={tab.id === activeId}
            aria-controls={`panel-${tab.id}`}
            className="tab"
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="card">
        <div
          key={active.id}
          className="panel"
          role="tabpanel"
          id={`panel-${active.id}`}
          aria-labelledby={`tab-${active.id}`}
        >
          <h3>{active.title}</h3>
          <p>{active.description}</p>
          <div className="chips">
            {active.chips.map((chip) => (
              <span key={chip} className="chip">
                {chip}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}