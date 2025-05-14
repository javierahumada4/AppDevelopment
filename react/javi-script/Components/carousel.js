"use client";
import React, { useState, useEffect, useRef } from "react";
import styles from "../Components/carousel.module.css";
import AuctionCardItem from "./auctionCardItem"; // adjust path if needed

const Carousel = ({ auctions, visibleSlides }) => {
  // Ensure products is an array
  const productsArray = Array.isArray(auctions) ? auctions : [];
  
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const carouselRef = useRef(null);

  // Required minimum distance for swipe
  const minSwipeDistance = 200;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % productsArray.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? productsArray.length - 1 : prevIndex - 1
    );
  };

  // Handle wheel events (for trackpad swipes)
  const handleWheel = (e) => {
    // Prevent default to avoid page scrolling
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      
      // Determine direction
      if (e.deltaX > 10) {
        nextSlide();
      } else if (e.deltaX < -10) {
        prevSlide();
      }
    }
  };

  // Handle touch events for mobile/touch devices
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    
    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
    
    // Reset values
    setTouchStart(0);
    setTouchEnd(0);
  };

  // Function to get visible products with circular logic
  const getVisibleProducts = () => {
    const visibleProducts = [];
    const totalProducts = productsArray.length;
    
    if (totalProducts === 0) return [];
    
    for (let i = 0; i < visibleSlides; i++) {
      // Calculate the index with wrapping
      const index = (currentIndex + i) % totalProducts;
      visibleProducts.push(productsArray[index]);
    }
    
    return visibleProducts;
  };

  // Add event listener for wheel events
  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.addEventListener('wheel', handleWheel, { passive: false });
    }
    
    return () => {
      if (carousel) {
        carousel.removeEventListener('wheel', handleWheel);
      }
    };
  }, [productsArray.length]);

  return (
    <div 
      className={styles.carousel} 
      ref={carouselRef}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <button onClick={prevSlide} className={styles.carouselButton}>‹</button>
      <div className={styles.carouselSlider}>
        {getVisibleProducts().map((auction) => (
          <AuctionCardItem key={auction.id} auction={auction} visibleSlides={visibleSlides} />
        ))}
      </div>
      <button onClick={nextSlide} className={styles.carouselButton}>›</button>
    </div>
  );
};

export default Carousel;