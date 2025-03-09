"use client";

import styles from "../Components/header.module.css"; 
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import handleRedirect from "@/Components/router";

function SearchBar() {
   const [searchQuery, setSearchQuery] = useState("");
   const redirect = handleRedirect();

    const handleSearch = (event) => {
      setSearchQuery(event.target.value);
    };

    const handleSubmit = (event) => {
      event.preventDefault();
      // Redirect to the result page with the search query
        redirect(`/result_page?query=${encodeURIComponent(searchQuery)}` );
    }

    return (
      <form className={styles.searchBarContainer} onSubmit={handleSubmit}>
        <input
          type="text"
          id="search"
          className={styles.searchBar}
          placeholder="Buscar subastas..."
          value={searchQuery}
          onChange={handleSearch}
          onKeyDown={(event => {
            if (event.key === "Enter") {
              handleSubmit(event);
            }
          })}
          onSubmit={handleSubmit}

        />
        <button type="submit" className={styles.searchButton}>Buscar</button>
      </form>
    );
  }

function User() {
    return (
      <div className={styles.userContainer}>
        <Image
          src="/Images/user.png"
          alt="User"
          width={30}
          height={30}
          ></Image>
        <p className={styles.userName}>Usuario</p>
      </div>
    );
  }

function TopNav() {
    return (
      <nav className={styles.topNav}>
          <p className={styles.logo}>J A B I D S</p>
          <Link href="/main_page">
            <p className={styles.headerLink}>Home</p>
          </Link>
          <Link href="/login_page">
            <p className={styles.headerLink}>Iniciar Sesión</p>
          </Link>
          <User />

          <SearchBar />
      </nav>
    );
  }
  
export default function Header() {
    return (
      <header className={styles.header}>
        <TopNav/>
      </header>
    );
  }