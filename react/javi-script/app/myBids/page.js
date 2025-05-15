"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "../myBids/page.module.css";

export default function myBids() {

    const token = Cookies.get("token");
    const router = useRouter();

    const [user, setUser] = useState(null);
    const [bids, setBids] = useState([]);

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

                const bidsResponse = await fetch(
                    `https://jabids-backend-2.onrender.com/api/auctions/user/bids/?user_id=${userData.id}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (!bidsResponse.ok) {
                    throw new Error(`Error al obtener las subastas: ${bidsResponse}`);
                }

                const bidsData = await bidsResponse.json();
                setBids(bidsData.results);

                console.log(bidsData.results)
            } catch (error) {
                console.error("Error obteniendo datos:", error);
                router.push("/login_page");
            }
        };

        fetchData();
    }, [token, router]);

    return (
        <main className={styles.myBidsMain}>
            <div className={styles.bidsList}>
                <h2>Mis Pujas</h2>
                {bids.length === 0 ? (
                    <p>No tienes pujas activas.</p>
                ) : (
                    bids.map((bid) => (
                        <div key={bid.id} className={styles.bidsCard}>
                            <h3>Subasta {bid.id}</h3>
                            <p><strong>Importe:</strong> ${bid.price}</p>
                            <p><strong>Fecha de creación:</strong> {bid.creation_date}</p>
                            <button className={styles.detailsButton}  onClick={() => router.push(`/auctions/${bid.auction_id}`)}>
                                Ver Subasta
                            </button>
                        </div>
                    ))
                )}
            </div>
        </main>
    );
}