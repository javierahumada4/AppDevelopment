import styles from "../app/page.module.css";
import Cookies from "js-cookie";

export default function Main(){
    const token = Cookies.get("token");
    return (
        <>
         <p>SIN HACER</p>
        </>
    )
}