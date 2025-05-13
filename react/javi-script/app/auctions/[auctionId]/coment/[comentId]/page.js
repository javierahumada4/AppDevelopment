import ComentDetailPage from "@/Components/comentDetailPage";

/**
 * Renders the detail page for a specific bid inside a specific auction.
 *
 * @param {Object} props
 * @param {Object} props.params
 * @param {string} props.params.auctionId - Auction ID from the URL.
 * @param {string} props.params.bidId - Bid ID from the URL.
 * @returns {JSX.Element}
 */
export default function Page({ params }) {
  const { auctionId, bidId } = params;

  return <ComentDetailPage auctionId={auctionId} bidId={bidId} />;
}
