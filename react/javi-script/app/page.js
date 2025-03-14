"use client";
import { useState, useEffect } from "react";
import styles from "../app/page.module.css";
import Cookies from "js-cookie";
import Carousel from "@/Components/carousel.js";

export default function Main() {
    const [randomProducts, setRandomProducts] = useState([]);
    const [watchProducts, setWatchProducts] = useState([]);
    const [hotDealsProducts, setHotDealsProducts] = useState([]);

    useEffect(() => {
        // Fetch products when component mounts
        fetch("https://dummyjson.com/products")
            .then((response) => response.json())
            .then((data) => {
                const randomProducts = data.products
                    .sort(() => Math.random() - 0.5)
                    .slice(0, 10);
                
                const randomProductsList = randomProducts.map((product) => ({
                    id: product.id,
                    title: product.title,
                    description: product.description,
                    price: product.price,
                    thumbnail: product.thumbnail,
                }));
                
                setRandomProducts(randomProductsList);
            })
    }, []); // Empty dependency array means this runs once on mount

    useEffect(() => {
        fetch("https://dummyjson.com/products/search?q=rolex")
            .then((response) => response.json())
            .then((data) => {
                const watchProducts = data.products
                
                const watchProductsList = watchProducts.map((product) => ({
                    id: product.id,
                    title: product.title,
                    description: product.description,
                    price: product.price,
                    thumbnail: product.thumbnail,
                }));
                
                setWatchProducts(watchProductsList);
            });
    }
    , []); // Empty dependency array means this runs once on mount

    useEffect(() => {
        // Get random items with price over 100
        fetch("https://dummyjson.com/products?100")
            .then((response) => response.json())
            .then((data) => {
                const filteredProducts = data.products
                    .filter((product) => product.price > 100)
                    .sort(() => Math.random() - 0.5)
                    .slice(0, 10);
                const filteredProductsList = filteredProducts.map((product) => ({
                    id: product.id,
                    title: product.title,
                    description: product.description,
                    price: product.price,
                    thumbnail: product.thumbnail,
                }));
                setHotDealsProducts(filteredProductsList);
            });
    }
    , []); // Empty dependency array means this runs once on mount


    return (
        <>
            <div className={styles.mainContainer}>
                <h1 className={styles.title}>Welcome to J A B I D S</h1>
                <p className={styles.description}>Scroll Down to find the best opportunities!</p>
                <div className={`${styles.bannerContainer} ${styles.firstBanner}`}> 
                    <h2 className={styles.subtitle}>Featured <br></br>Products</h2>
                    <div className={styles.carouselContainer}>
                        <Carousel visibleSlides={3} products={randomProducts}/>
                    </div>
                </div>
                <div className={`${styles.bannerContainer} ${styles.secondBanner}`}>
                    <h2 className={styles.subtitle}>Featured <br></br>Watches</h2>
                    <div className={styles.carouselContainer}>
                        <Carousel visibleSlides={3} products={watchProducts}/>
                    </div>

                </div>
                <div className={`${styles.bannerContainer} ${styles.thirdBanner}`}>
                    <h2 className={styles.subtitle}>
                        Hot <br></br>Deals
                    </h2>
                    <div className={styles.carouselContainer}>
                        <Carousel visibleSlides={4} products={hotDealsProducts}/>
                    </div>
                </div>
            </div>
        </>
    );
}