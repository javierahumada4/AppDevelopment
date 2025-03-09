"use client";
import React from "react";
import styles from "../main_page/page.module.css";

import RootLayout from "../layout";

export default function Home() {
  return (
    <RootLayout>
      <Main/>
    </RootLayout>
  );
}

function Main(){
    return (
        <>
        <SideBar/>
        <Carousel/>
        </>
    )
}

function Carousel() {
    return (
        <main className={styles.indexMain}>
            <div className={styles.title}>
                {/* <img src="Images/logo.gif" alt="Logo"> */}
                <h1>Inicio</h1>
            </div>
            <h2 className={styles.carouselTitle}>Última Oportunidad</h2>
            <div className={styles.carousel}>
                <button id="prevBtn">&#10094;</button>
                <div className={styles.carouselContainer}>
                    <div className={styles.carouselSlide}>
                    </div>
                </div>
                <button id="nextBtn">&#10095;</button>
            </div>
        </main>
    )
}

function SideBar() {
    <div className="sidenav">
        <div className="element">
            {/* <img src="Images/Heart-icon.png" alt="Logo"> */}
            <a href="#">Favorites</a>
        </div>
        <div className="element">
            {/* <img src="Images/Recents-icon.png" alt="Logo"> */}
            <a href="#">Recents</a>
        </div>
        <div className="element">
            {/* <img src="Images/Checkout-icon.png" alt="Logo"> */}
            <a href="#">Checkout</a>
        </div>
        <div className="element">
            {/* <img src="Images/Settings-icon.png" alt="Logo"> */}
            <a href="#">Settings</a>
        </div>
    </div>
}