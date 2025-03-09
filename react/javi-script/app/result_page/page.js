// Page for the query results from the search bar
"use client";

import React, { Suspense } from "react";
import Products from "@/Components/products";
import { useSearchParams } from "next/navigation";
import styles from "./page.module.css";
import Cookies from "js-cookie";                                        

export default function ResultPage() {
    // Get the search query from the URL
    const searchParams = new useSearchParams();
    // Get the search query from the URL
    const searchQuery = searchParams.get("query") || "";

    return (
        <main className={styles.resultMain}>
            <h1>Search Results for "{searchQuery}"</h1>
            <Suspense fallback={<div>Loading...</div>}>
                <Products searchQuery={searchQuery} />
            </Suspense>
        </main>
    );
}
