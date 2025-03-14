"use client";

import React, { Suspense } from "react";
import Products from "@/Components/products";
import { useSearchParams } from "next/navigation";
import styles from "./page.module.css";

function ResultContent() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("query") || "";

  return (
    <>
      <h1 className={styles.title}>Search Results for: {searchQuery ? searchQuery : 'All'}</h1>
      <Products searchQuery={searchQuery} />
    </>
  );
}

export default function ResultPage() {
  return (
    <main className={styles.resultMain}>
      <Suspense fallback={<div>Loading...</div>}>
        <ResultContent />
      </Suspense>
    </main>
  );
}
