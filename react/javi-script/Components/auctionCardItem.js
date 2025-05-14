"use client";
import React from "react";
import styles from "../Components/carousel.module.css";
import handleRedirect from "@/Components/router";

/**
 * Displays a single auction card for carousel or list usage.
 *
 * @component
 * @param {Object} props
 * @param {Object} props.auction - The auction object to display.
 */
export default function AuctionCardItem({ auction }) {
  const redirect = handleRedirect();

  const handleClick = () => {
    redirect(`/auctions/${auction.id}`);
  };

  return (
    <div className={styles.carouselItem} onClick={handleClick}>
      <div className={styles.carouselImageContainer}>
        <img
          src={auction.thumbnail}
          alt={auction.title}
          className={styles.carouselImage}
        />
      </div>
      <h3 className={styles.carouselTitle}>{auction.title}</h3>
      <p className={styles.carouselPrice}>${auction.price}</p>
    </div>
  );
}
