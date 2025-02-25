import styles from "../app/page.module.css";

export default function Home() {
  return (
    <>
    <SideBar/>
    <Carousel/>
    </>
  );
}

function Carousel() {
    return (
        <main className={styles.indexMain}>
            <p>Hola</p>
        </main>
    )
}

function SideBar() {
    return(
      <div class="sidenav">
        <div class="element">
            {/* <img src="Images/Heart-icon.png" alt="Logo"> */}
            <a href="#">Favorites</a>
        </div>
        <div class="element">
            {/* <img src="Images/Recents-icon.png" alt="Logo"> */}
            <a href="#">Recents</a>
        </div>
        <div class="element">
            {/* <img src="Images/Checkout-icon.png" alt="Logo"> */}
            <a href="#">Checkout</a>
        </div>
        <div class="element">
            {/* <img src="Images/Settings-icon.png" alt="Logo"> */}
            <a href="#">Settings</a>
        </div>
      </div>
    )
}