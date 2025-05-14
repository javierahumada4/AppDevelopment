// app/auctions/new/page.js
"use client";
import React from "react";
import AuctionForm from "@/Components/auctionForm";

/**
 
Page for creating a new auction.*
Renders the AuctionForm with no auction ID, triggering creation mode.*/
export default function NewAuctionPage() {
  return <AuctionForm />;
} 
