"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "../myBids/page.module.css";

export default function myBids() {

    const token = Cookies.get("token");
    const router = useRouter();

    const [user, setUser] = useState(null);
    const [comments, setComments] = useState([]);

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

                const commentsResponse = await fetch(
                    `https://jabids-backend-2.onrender.com/api/auctions/user/comments/?user_id=${userData.id}`,
                    {
                        method: "GET",
                        headers: {
                            Authorization: `Bearer ${token}`,
                            "Content-Type": "application/json",
                        },
                    }
                );

                if (!commentsResponse.ok) {
                    throw new Error(`Error al obtener las subastas: ${commentsResponse}`);
                }

                const commentsData = await commentsResponse.json();
                setBids(commentsData.results);

                console.log(commentsData.results)
            } catch (error) {
                console.error("Error obteniendo datos:", error);
                router.push("/login_page");
            }
        };

        fetchData();
    }, [token, router]);

    return (
        <main className={styles.myCommentsMain}>
            <div className={styles.commentsList}>
                <h2>Mis Comentarios</h2>
                {comments.length === 0 ? (
                    <p>No tienes pujas activas.</p>
                ) : (
                    comments.map((comment) => (
                        <div key={comment.id} className={styles.commentCard}>
                            <h3>{comment.title}</h3>
                            <p>{comment.text}</p>
                            <p><strong>Fecha de creación:</strong> {comment.creation_date}</p>
                            <p><strong>Fecha de última edición:</strong> {comment.last_update}</p>
                            <button className={styles.detailsButton}  onClick={() => router.push(`/auctions/${comment.auction}`)}>
                                Ver Subasta
                            </button>
                        </div>
                    ))
                )}
            </div>
        </main>
    );
}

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
                        <div key={bid.id} className={styles.bidCard}>
                            <h3>Subasta {bid.id}</h3>
                            <p>{comment.text}</p>
                            <p><strong>Fecha de creación:</strong> {comment.creation_date}</p>
                            <p><strong>Fecha de última edición:</strong> {comment.last_update}</p>
                            <button className={styles.detailsButton}  onClick={() => router.push(`/auctions/${comment.auction}`)}>
                                Ver Subasta
                            </button>
                        </div>
                    ))
                )}
            </div>
        </main>
    );
}