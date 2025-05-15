'use client';
import ComentDetailPage from "@/Components/comentDetailPage";
import { useParams } from "next/navigation";
import styles from "./page.module.css";

/**
 * Renders the detail page for a specific bid inside a specific auction.
 *
 * @param {Object} props
 * @param {Object} props.params
 * @param {string} props.params.auctionId - Auction ID from the URL.
 * @param {string} props.params.bidId - Bid ID from the URL.
 * @returns {JSX.Element}
 */
export default function Page() {
  const { auctionId, comentId } = useParams(); // Get auction ID and comment ID from URL

  return (
    <main className={styles.detailMain}>
      <div className={styles.detailContainer}>
        <ComentDetailPage auctionId={auctionId} commentId={comentId} />
      </div>
    </main>
  );
}
