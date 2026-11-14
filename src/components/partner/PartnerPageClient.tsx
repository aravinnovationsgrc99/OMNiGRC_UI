"use client";

import React, { useState } from "react";
import { PartnerHero } from "./PartnerHero";
import { PartnerOpportunities } from "./PartnerOpportunities";
import { PartnerWhy } from "./PartnerWhy";
import { PartnerProcess } from "./PartnerProcess";
import { PartnerForm } from "./PartnerForm";

export const PartnerPageClient: React.FC = () => {
  const [selectedTrack, setSelectedTrack] = useState<string>("Consulting & Advisory Partner");

  const handleSelectTrack = (trackCategory: string) => {
    setSelectedTrack(trackCategory);
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <PartnerHero />

      {/* 2. Partnership Opportunities (4 Tracks) */}
      <PartnerOpportunities onSelectTrack={handleSelectTrack} />

      {/* 3. Why Partner With OMNiGRC (4 Benefits) */}
      <PartnerWhy />

      {/* 4. How the Partnership Works (4 Steps) */}
      <PartnerProcess />

      {/* 5. Partnership Enquiry Form */}
      <PartnerForm initialType={selectedTrack} />
    </div>
  );
};

