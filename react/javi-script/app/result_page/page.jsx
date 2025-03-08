// Page for the query results from the search bar

import React from "react";
import RootLayout from "../layout";
import Products from "@/Components/products";

export default function ResultPage({ searchParams }) {
    // Get the search query from the URL
    const searchQuery = searchParams.query || "";

    return (
        <RootLayout>
            <h1>Search Results</h1>
            <Products searchQuery={searchQuery} />
        </RootLayout>
    );
}
