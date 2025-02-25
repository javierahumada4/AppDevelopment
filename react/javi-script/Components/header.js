import styles from "../Components/header.module.css"; 
import Link from "next/link";
import Image from "next/image";

function SearchBar() {
    return (
      <div className={styles.searchBarContainer}>
        <input
          type="text"
          id="search"
          className={styles.searchBar}
          placeholder="Buscar subastas..."
        />
        <button className={styles.searchButton}>Buscar</button>
      </div>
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