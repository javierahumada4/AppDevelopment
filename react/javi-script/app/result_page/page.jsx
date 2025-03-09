// Page for the query results from the search bar
"use client";

import React from "react";
import Products from "@/Components/products";
import { useSearchParams } from "next/navigation";

export default function ResultPage() {
    // Get the search query from the URL
    const searchParams = new useSearchParams();
    // Get the search query from the URL
    const searchQuery = searchParams.get("query") || "";

    return (
        <>
            <h1>Search Results for "{searchQuery}"</h1>
            <Products searchQuery={searchQuery} />
        </>
    );
}
