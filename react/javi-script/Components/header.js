"use client";

import styles from "../Components/header.module.css"; 
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import handleRedirect from "@/Components/router";
import Cookies from "js-cookie";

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

function User({token}) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const getUser = async () => {
        console.log("Token almacenado:", Cookies.get("token"));
        try {
            const response = await fetch("https://jabids-backend-2.onrender.com/api/users/profile", {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });

            const userData = await response.json();
            console.log("Datos de usuario:", userData);
            setUser(userData);
        } catch (error) {
            console.error("Error obteniendo los datos del usuario:", error);
        }
    }

    getUser();
  }, [token]);

  return (
    <div className={styles.userContainer}>
      <Image
        src="/Images/user.png"
        alt="User"
        width={30}
        height={30}
        ></Image>
      <Link href="/user_page">
        <p className={styles.userName}>{user ? user.username : "Usuario"}</p>
      </Link>
    </div>
  );
}

function TopNav() {
  const [token, setToken] = useState(Cookies.get("token"));

  useEffect(() => {
    const handleStorageChange = () => {
      setToken(Cookies.get("token"));
    };

    window.addEventListener("storage", handleStorageChange);
  }, []);

    return (
      <nav className={styles.topNav}>
          <p className={styles.logo}>J A B I D S</p>
          <Link href="/">
            <p className={styles.headerLink}>Home</p>
          </Link>
          {!token ? (
          <Link href="/login_page">
            <p className={styles.headerLink}>Iniciar Sesión</p>
          </Link>
          ) : (
          <User token={token}/>
          )}
          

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