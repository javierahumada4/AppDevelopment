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
            // Obtener datos del usuario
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

            // Obtener subastas solo si tenemos el usuario
            const auctionsResponse = await fetch(
            `https://jabids-backend-2.onrender.com/api/user/auctions/?user_id=${userData.id}`,
            {
                method: "GET",
                headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
                },
            }
            );

            if (!auctionsResponse.ok) {
            throw new Error("Error al obtener las subastas");
            }

            const auctionsData = await auctionsResponse.json();
            setAuctions(auctionsData);
        } catch (error) {
            console.error("Error obteniendo datos:", error);
            router.push("/login_page");
        }
        };

        fetchData();
    }, [token, router]);

    useEffect(() => {
        const fetchUserAuctions = async () => {
            try {
                const response = await fetch(`https://jabids-backend-2.onrender.com/api/user/auctions/?user_id=${user.id}`, {
                    method: "GET",
                    headers: {
                        "Authorization": `Bearer ${token}`,
                        "Content-Type": "application/json",
                    },
                });

                if (!response.ok) {
                    throw new Error("Error al obtener las subastas");
                }

                const data = await response.json();
                setAuctions(data);
            } catch (error) {
                console.error("Error obteniendo subastas:", error);
            }
        };
        fetchUserAuctions();
    }, [user, token]);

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
                            <p><strong>Precio inicial:</strong> ${auction.starting_price}</p>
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