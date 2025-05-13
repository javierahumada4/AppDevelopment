"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "./comentDetailPage.module.css";

export default function ComentDetailPage({ auctionId, commentId }) {
    const router = useRouter();
    
    const [comment, setComment] = useState(null);
    const [currentUser, setCurrentUser] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [commentText, setNewContent] = useState("");
    const [deleteStage, setDeleteStage] = useState(false);
    const [confirmButtons, setConfirmButtons] = useState([]);
    const N = 4;
    
    useEffect(() => {
        const token = Cookies.get("token");
    
        fetch("https://jabids-backend-2.onrender.com/api/users/profile", {
        headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => res.json())
        .then((user) => setCurrentUser(user.username));
    
        fetch(
        `https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/comments/${commentId}/`
        )
        .then((res) => res.json())
        .then((data) => {
            setComment(data);
            setNewContent(data.content);
        });
    }, [commentId]);

    const handleEditSubmit = async (e) => {
        e.preventDefault();
    
        const res = await fetch(
        `https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/comments/${commentId}/`,
        {
            method: "PUT",
            headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Cookies.get("token")}`,
            },
            body: JSON.stringify({ text: commentText }),
        }
        );
    
        if (res.ok) {
        const updatedComment = await res.json();
        setComment(updatedComment);
        setIsEditing(false);
        }
    }
    const handleDelete = async () => {
        const res = await fetch(
        `https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/comments/${commentId}/`,
        {
            method: "DELETE",
            headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${Cookies.get("token")}`,
            },
        }
        );
    
        if (res.ok) {
        router.push(`/auctions/${auctionId}`);
        }
    };
    const startDeleteConfirmation = () => {
        setDeleteStage(true);
        const btns = Array.from({ length: N }, (_, i) => ({
        id: i + 1,
        top: `${Math.random() * 80}%`,
        left: `${Math.random() * 80}%`,
        }));
        setConfirmButtons(btns);
    };
    const handleConfirmClick = (id) => {
        setConfirmButtons((btns) => btns.filter((b) => b.id !== id));
    };
    const handleFinalDelete = async () => {
        const res = await fetch(
        `https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/comments/${commentId}/`,
        {
            method: "DELETE",
            headers: { Authorization: `Bearer ${Cookies.get("token")}` },
        }
        );
    
        if (res.ok) {
        router.push(`/auctions/${auctionId}`);
        }
    };
    const handleCancelDelete = () => {
        setDeleteStage(false);
        setConfirmButtons([]);
    };
    const handleLoginRedirect = () => {
        router.push("/login");
    };
    const handleBack = () => {
        router.back();
    };

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Comment Details</h1>
            {comment && (
                <div className={styles.commentDetails}>
                    <p><strong>Comment ID:</strong> {comment.id}</p>
                    <p><strong>Content:</strong> {comment.text}</p>
                    <p><strong>Created At:</strong> {new Date(comment.creation_date).toLocaleString()}</p>
                    <p><strong>Updated At:</strong> {new Date(comment.last_updated).toLocaleString()}</p>
                    <p><strong>Creator:</strong> {comment.user.username}</p>
                </div>
            )}
            {currentUser === comment?.creator.username ? (
                <>
                    {isEditing ? (
                        <form onSubmit={handleEditSubmit} className={styles.editForm}>
                            <textarea
                                value={commentText}
                                onChange={(e) => setNewContent(e.target.value)}
                                required
                            />
                            <button type="submit" className={styles.saveButton}>Save</button>
                        </form>
                    ) : (
                        <>
                            <button onClick={() => setIsEditing(true)} className={styles.editButton}>Edit</button>
                            <button onClick={startDeleteConfirmation} className={styles.deleteButton}>Delete</button>
                        </>
                    )}
                </>
            ) : null}
            {deleteStage && (
                <>
                    <div className={styles.confirmationButtons}>
                        {confirmButtons.map((btn) => (
                            <button
                                key={btn.id}
                                style={{ top: btn.top, left: btn.left }}
                                onClick={() => handleConfirmClick(btn.id)}
                                className={`${styles.confirmButton} ${deleteStage ? styles.show : ""}`}
                            >
                                Confirm
                            </button>
                        ))}
                    </div>
                    <button onClick={handleFinalDelete} className={styles.finalDeleteButton}>Final Delete</button>
                    <button onClick={handleCancelDelete} className={styles.cancelButton}>Cancel</button>
                </>
            )}
            {!deleteStage && (
                <>
                    <button onClick={handleBack} className={styles.backButton}>Back</button>
                    {!Cookies.get("token") ? (
                        <>
                            <p>You must be logged in to edit or delete comments.</p>
                            <button onClick={handleLoginRedirect}
                                className={styles.loginButton}>Login</button>
                        </>
                    ) : null}
                </>
            )}
        </div>
    );
}
