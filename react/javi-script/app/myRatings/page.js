"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "../myRatings/page.module.css";

export default function myRatings() {

    const token = Cookies.get("token");
    const router = useRouter();

    const [user, setUser] = useState(null);
    const [ratings, setRatings] = useState([]);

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

                const ratingsResponse = await fetch(
                    `https://jabids-backend-2.onrender.com/api/auctions/user/ratings/?user_id=${userData.id}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (!ratingsResponse.ok) {
                    throw new Error(`Error al obtener las subastas: ${ratingsResponse}`);
                }

                const ratingsData = await ratingsResponse.json();
                setRatings(ratingsData.results);

                console.log(ratingsData.results)
            } catch (error) {
                console.error("Error obteniendo datos:", error);
                router.push("/login_page");
            }
        };

        fetchData();
    }, [token, router]);

    return (
        <main className={styles.myRatingsMain}>
            <div className={styles.ratingsList}>
                <h2>Mis Valoraciones</h2>
                {ratings.length === 0 ? (
                    <p>No has publicado ninguna valoración.</p>
                ) : (
                    ratings.map((rating) => (
                        <div key={rating.id} className={styles.ratingsCard}>
                            <h3>Valoración {rating.id}</h3>
                            <p><strong>Valor:</strong> {rating.value}</p>
                            <button className={styles.detailsButton}  onClick={() => router.push(`/auctions/${rating.auction}`)}>
                                Ver Subasta
                            </button>
                        </div>
                    ))
                )}
            </div>
        </main>
    );
}