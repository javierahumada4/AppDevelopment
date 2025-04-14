"use client";
import React, { useState } from "react";
import styles from "../Components/auctions.module.css";
import handleRedirect from "@/Components/router";
import SearchFilters from "./searchFilters";
import Cookies from "js-cookie";


/**
 * Component to display auction search results.
 *
 * @param {Object} props
 * @param {string} props.searchQuery - Search term used for auction filtering.
 */
export default function AuctionsSearchResults({ searchQuery }) {
  const [auctions, setAuctions] = useState([]);
  const redirect = handleRedirect()

  const handleClick = (e) => {
    e.preventDefault();
    redirect("/auctions/new");
  };

  return (
    <div className={styles.productsContainer}>
      <SearchFilters searchQuery={searchQuery} setAuctions={setAuctions} />
    {Cookies.get("token") && (
      <button
        onClick={handleClick}
        className={styles.createAuctionButton}
      >
        Create New Auction
      </button>
    )}
      <AuctionList auctions={auctions} />
    </div>
  );
}

/**
 * Renders a list of auction items.
 *
 * @param {Object} props
 * @param {Array} props.auctions - Array of auction objects to render.
 */
function AuctionList({ auctions }) {
  return (
    <ul className={styles.productList}>
      {auctions.map((auction) => (
        <AuctionListItem key={auction.id} auction={auction} />
      ))}
    </ul>
  );
}

/**
 * Individual auction card in the list.
 *
 * @param {Object} props
 * @param {Object} props.auction - Auction object to display.
 */
function AuctionListItem({ auction }) {
  const redirect = handleRedirect();

  const handleClick = (e) => {
    e.preventDefault();
    redirect(`/auctions/${auction.id}`);
  };

  return (
    <li className={styles.productItem}>
      <img src={auction.thumbnail} alt={auction.title} className={styles.productImage} />
      <h2 className={styles.productTitle}>{auction.title}</h2>
      <p className={styles.productDescription}>{auction.description}</p>
      <p className={styles.productPrice}>Price: ${auction.price}</p>
      <button className={styles.productButton} onClick={handleClick}>
        View Details
      </button>
    </li>
  );
}


