import React from "react";
import { PROFILE } from "@/data/portfolio";

export default function SideRails() {
  return (
    <>
      <div className="rail-left" aria-hidden="true">
        <span className="rail-text">
          {PROFILE.firstName.toUpperCase()} S. · UI/UX DESIGNER · 2026 · PORTFOLIO
        </span>
      </div>
      <div className="rail-right" aria-hidden="true">
        <span className="rail-text">
          CHENNAI · IND · SCROLL TO EXPLORE · SCROLL TO EXPLORE
        </span>
      </div>
    </>
  );
}
