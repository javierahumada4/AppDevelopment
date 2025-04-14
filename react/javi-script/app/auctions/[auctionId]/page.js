"use client";
import React from "react";
import { useParams } from "next/navigation";
import styles from "./page.module.css";
import { AuctionDetails } from "@/Components/auctionDetails";

/**
 * Auction detail page wrapper.
 * Extracts auction ID from the URL and passes it to the details component.
 */
function DetailPage() {
  const { auctionId } = useParams(); // Get auction ID from URL

  if (!auctionId) {
    return <p className={styles.detailMain}>Auction ID not found in URL.</p>;
  }

  return (
    <main className={styles.detailMain}>
      <div className={styles.detailContainer}>
        <AuctionDetails auctionId={auctionId} />
      </div>
    </main>
  );
}

export default DetailPage;
