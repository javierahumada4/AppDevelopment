"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "../myAuctions/page.module.css";

export default function myAuctions() {

    const token = Cookies.get("token");
    const router = useRouter();

    const [user, setUser] = useState(null);
    const [auctions, setAuctions] = useState([]);

    useEffect(() => {
        if (!token) {
            router.push("/login_page");
            return;
        }

        const fetchData = async () => {
            try {
                const userResponse = await fetch(
                    "https://jabids-backend-2.onrender.com/api/users/profile/",
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (!userResponse.ok) {
                    router.push("/login_page");
                    return;
                }

                const userData = await userResponse.json();
                setUser(userData);

                console.log(userData)

                const auctionsResponse = await fetch(
                    `https://jabids-backend-2.onrender.com/api/auctions/user/auctions/?user_id=${userData.id}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (!auctionsResponse.ok) {
                    throw new Error(`Error al obtener las subastas: ${auctionsResponse}`);
                }

                const auctionsData = await auctionsResponse.json();
                setAuctions(auctionsData.results);

                console.log(auctionsData.results)
            } catch (error) {
                console.error("Error obteniendo datos:", error);
                router.push("/login_page");
            }
        };

        fetchData();
    }, [token, router]);

    return (
        <main className={styles.myAuctionsMain}>
            <div className={styles.auctionsList}>
                <h2>Mis Subastas</h2>
                {auctions.length === 0 ? (
                    <p>No tienes subastas activas.</p>
                ) : (
                    auctions.map((auction) => (
                        <div key={auction.id} className={styles.auctionCard}>
                            <h3>{auction.title}</h3>
                            <p>{auction.description}</p>
                            <p><strong>Categoría:</strong> ${auction.category}</p>
                            <p><strong>Marca:</strong> ${auction.brand}</p>
                            <p><strong>Precio inicial:</strong> ${auction.starting_price}</p>
                            <p><strong>Precio actual:</strong> ${auction.price}</p>
                            <p><strong>Valoración:</strong> ${auction.rating}</p>
                            <p><strong>Stock:</strong> ${auction.stock}</p>
                            <p><strong>Fecha de creación:</strong> ${auction.creation_date}</p>
                            <p><strong>Fecha de cierre:</strong> ${auction.closing_date}</p>
                            <p><strong>¿Abierta?:</strong> {auction.is_open ? "Sí" : "No"}</p>
                            <button className={styles.detailsButton}  onClick={() => router.push(`/auctions/${auction.id}`)}>
                                Ver Detalles
                            </button>
                        </div>
                    ))
                )}
            </div>
        </main>
    );
}