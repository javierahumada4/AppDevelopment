"use client";
import React, { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "./comentDetailPage.module.css";

export default function ComentDetailPage({ auctionId, commentId }) {
    const router = useRouter();
    
    const [comment, setComment] = useState(null);
    const [currentUser, setCurrentUser] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [commentTitle, setCommentTitle] = useState("");
    const [commentText, setCommentText] = useState("");
    const [deleteStage, setDeleteStage] = useState(false);
    const [confirmButtons, setConfirmButtons] = useState([]);
    const N = 4;
    
    useEffect(() => {
        const token = Cookies.get("token");
    
        fetch("https://jabids-backend-2.onrender.com/api/users/profile", {
        headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => res.json())
        .then((user) => setCurrentUser(user.id));
    
        fetch(
        `https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/comments/${commentId}/`,
        {
            headers: { Authorization: `Bearer ${token}` },
        }
        )
        .then((res) => res.json())
        .then((data) => {
            setComment(data);
            setCommentText(data.text);
            setCommentTitle(data.title);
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
            body: JSON.stringify({ text: commentText, title: commentTitle, auction: auctionId, user: currentUser }),
        }
        );
    
        if (res.ok) {
        const updatedComment = await res.json();
        setComment(updatedComment);
        setIsEditing(false);
        }
    }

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
            {comment? (
                <div className={styles.commentDetails}>
                    <p><strong>Comment ID:</strong> {comment.id}</p>
                    <p><strong>Comment Title:</strong> {comment.title}</p>
                    <p><strong>Content:</strong> {comment.text}</p>
                    <p><strong>Created At:</strong> {comment.creation_date}</p>
                    <p><strong>Last Updated:</strong> {comment.last_update}</p>
                    <p><strong>Creator:</strong> {comment.user}</p>
                </div>
            ):(
                <p className={styles.loading}>Loading comment details...</p>
            )}
            {comment || currentUser === comment?.creator.id ? (
                <>
                    {isEditing && (
                        <form onSubmit={handleEditSubmit} className={styles.editForm}>
                            <label htmlFor="commentTitle" className={styles.commentTitleLabel}>New comment Title</label>
                            <input
                                type="text"
                                id="commentTitle"
                                className={styles.commentTitle}
                                value={commentTitle}
                                onChange={(e) => setCommentTitle(e.target.value)}
                                placeholder="Comment Title" 
                                required
                            />
                            <label htmlFor="commentText" className={styles.commentTextLabel}>New comment Text</label>
                            <textarea
                                id="commentText"
                                rows="4"
                                className={styles.commentText} 
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                placeholder="Comment Text"
                                required
                            />
                            <button type="submit" className={styles.saveButton}>Save</button>
                        </form>
                    )}
                    {!deleteStage && !isEditing && (
                        <>
                            <button className={styles.editButton} onClick={() => setIsEditing(true)}>Edit</button>
                            <button className={styles.deleteButton} onClick={startDeleteConfirmation}>Delete</button>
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
                    {confirmButtons.length === 0 && (
                        <button onClick={handleFinalDelete} className={styles.finalDeleteButton}>Final Delete</button>
                    )}
                    <button onClick={handleCancelDelete} className={styles.cancelButton}>Cancel</button>
                </>
            )}
            {!deleteStage && !isEditing && (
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
