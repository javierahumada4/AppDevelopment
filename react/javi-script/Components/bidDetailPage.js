"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import styles from "./bidDetailPage.module.css";

export default function BidDetailPage({ auctionId, bidId }) {
  const router = useRouter();

  const [bid, setBid] = useState(null);
  const [currentUser, setCurrentUser] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [newPrice, setNewPrice] = useState("");
  const [deleteStage, setDeleteStage] = useState(false);
  const [confirmButtons, setConfirmButtons] = useState([]);
  const [isAuctionOpen, setIsAuctionOpen] = useState(false);
  const N = 4;

  useEffect(() => {
    const token = Cookies.get("token");

    fetch("https://jabids-backend-2.onrender.com/api/users/profile", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((user) => setCurrentUser(user.id));

    fetch(`https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/bids/${bidId}/`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setBid(data);
        setNewPrice(data.price);

        return fetch(`https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/`);
      })
      .then((res) => res.json())
      .then((auctionData) => setIsAuctionOpen(auctionData.is_open));
  }, [bidId]);

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(
      `https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/bids/${bidId}/`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${Cookies.get("token")}`,
        },
        body: JSON.stringify({ price: parseFloat(newPrice), auction_id: auctionId, bidder_name: currentUser }),
      }
    );
    if (res.ok) {
      const updatedBid = await res.json();
      setBid(updatedBid);
      setIsEditing(false);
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
      `https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/bids/${bidId}/`,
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

  const handleBack = () => {
    router.back();
  };

  if (!bid) return <p className={styles.text}>Loading bid...</p>;

  return (
    <div className={styles.container}>

      <h1 className={styles.title}>Bid Details</h1>
      <div className={styles.bidDetails}>
        <p className={styles.text}><strong>Price:</strong> {bid.price}</p>
        <p className={styles.text}><strong>Bidder:</strong> {bid.bidder_name}</p>
        <p className={styles.text}><strong>Created:</strong> {bid.creation_date}</p>
        <p className={styles.text}><strong>Auction ID:</strong> {bid.auction_id}</p>
      </div>
      {currentUser === bid.bidder_name && isAuctionOpen && !isEditing && !deleteStage && (
        <>
          <button className={styles.editButton} onClick={() => setIsEditing(true)}>Edit</button>
          <button className={styles.deleteButton} onClick={startDeleteConfirmation}>Delete</button>
        </>
      )}

      {isEditing && (
        <form onSubmit={handleEditSubmit} className={styles.editForm}>
          <label className={styles.label}>New Price</label>
          <input
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            className={styles.input}
            required
          />
          <button type="submit" className={styles.saveButton}>Save</button>
          <button type="button" onClick={() => setIsEditing(false)} className={styles.cancelButton}>Cancel</button>
        </form>
      )}

      {deleteStage && (
        <>
          <div className={styles.confirmationButtons}>
            {confirmButtons.map((btn) => (
              <button
                key={btn.id}
                style={{ top: btn.top, left: btn.left }}
                onClick={() => handleConfirmClick(btn.id)}
                className={styles.confirmButton}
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

      <button onClick={handleBack} className={styles.backButton}>Back</button>
    </div>
  );
}
