"use client";
import { useState, useEffect } from "react";
import styles from "../app/page.module.css";
import Carousel from "@/Components/carousel.js";

/**
 * Homepage that displays auction carousels.
 */
export default function Main() {
  const [featuredAuctions, setFeaturedAuctions] = useState([]);
  const [watchAuctions, setWatchAuctions] = useState([]);
  const [premiumAuctions, setPremiumAuctions] = useState([]);

  useEffect(() => {
    // Featured: get any random 10 auctions
    fetch("https://jabids-backend-2.onrender.com/api/auctions/")
      .then((res) => res.json())
      .then((data) => {
        const shuffled = data.results.sort(() => Math.random() - 0.5).slice(0, 10);
        setFeaturedAuctions(shuffled);
      });
  }, []);

  useEffect(() => {
    // Watches: query "rolex" auctions
    fetch("https://jabids-backend-2.onrender.com/api/auctions?category=Watches")
      .then((res) => res.json())
      .then((data) => setWatchAuctions(data.results));
  }, []);

  useEffect(() => {
    // Hot deals: filter by price > 100
    fetch("https://jabids-backend-2.onrender.com/api/auctions?min_price=100")
      .then((res) => res.json())
      .then((data) => {
        const shuffled = data.results.sort(() => Math.random() - 0.5).slice(0, 10);
        setPremiumAuctions(shuffled);
      });
  }, []);

  return (
    <div className={styles.mainContainer}>
      <h1 className={styles.title}>Welcome to J A B I D S</h1>
      <p className={styles.description}>Scroll Down to find the best opportunities!</p>

      <div className={`${styles.bannerContainer} ${styles.firstBanner}`}>
        <h2 className={styles.subtitle}>Featured <br />Auctions</h2>
        <div className={styles.carouselContainer}>
          <Carousel visibleSlides={2} auctions={featuredAuctions} />
        </div>
      </div>

      <div className={`${styles.bannerContainer} ${styles.secondBanner}`}>
        <h2 className={styles.subtitle}>Featured <br />Watches</h2>
        <div className={styles.carouselContainer}>
          <Carousel visibleSlides={3} auctions={watchAuctions} />
        </div>
      </div>

      <div className={`${styles.bannerContainer} ${styles.thirdBanner}`}>
        <h2 className={styles.subtitle}>Hot <br />Deals</h2>
        <div className={styles.carouselContainer}>
          <Carousel visibleSlides={4} auctions={premiumAuctions} />
        </div>
      </div>
    </div>
  );
}
