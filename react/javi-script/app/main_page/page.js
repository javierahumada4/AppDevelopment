"use client";
import React from "react";
import styles from "../main_page/page.module.css";
import Cookies from "js-cookie";

export default function Main(){
    const token = Cookies.get("token");
    return (
        <>
         <p>SIN HACER</p>
        </>
    )
}