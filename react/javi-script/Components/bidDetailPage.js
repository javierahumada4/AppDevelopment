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
      .then((user) => setCurrentUser(user.username));

    fetch(`https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/bids/${bidId}/`)
      .then((res) => res.json())
      .then((data) => {
        setBid(data);
        setNewPrice(data.price);

        // Fetch related auction to check if it's open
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
          "Authorization": `Bearer ${Cookies.get("token")}`,
        },
        body: JSON.stringify({ price: parseFloat(newPrice) }),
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
        headers: { "Authorization": `Bearer ${Cookies.get("token")}` },
      }
    );

    if (res.ok) {
      router.push(`/auctions/${bid.auction_id}`);
    }
  };

  if (!bid) return <p className={styles.text}>Loading bid...</p>;

  const isOwner = currentUser === bid.bidder_name;
  const canEditOrDelete = isOwner && isAuctionOpen;

  return (
    <div className={styles.container}>
      <h2 className={styles.text}>Bid Detail</h2>
      <p className={styles.text}><strong>Price:</strong> ${bid.price}</p>
      <p className={styles.text}><strong>Bidder:</strong> {bid.bidder_name}</p>
      <p className={styles.text}><strong>Created:</strong> {bid.creation_date}</p>
      <p className={styles.text}><strong>Auction ID:</strong> {bid.auction_id}</p>

      {canEditOrDelete && !isEditing && !deleteStage && (
        <>
          <button className={styles.button} onClick={() => setIsEditing(true)}>Edit Bid</button>
          <button className={styles.button} onClick={startDeleteConfirmation}>Delete Bid</button>
        </>
      )}

      {isEditing && (
        <form onSubmit={handleEditSubmit} className={styles.editForm}>
          <input
            type="number"
            value={newPrice}
            onChange={(e) => setNewPrice(e.target.value)}
            className={styles.input}
          />
          <button type="submit" className={styles.button}>Submit</button>
          <button type="button" onClick={() => setIsEditing(false)} className={styles.button}>
            Cancel
          </button>
        </form>
      )}

      {deleteStage && canEditOrDelete && (
        <div className={styles.deleteBox}>
          <p className={`${styles.text} ${styles.bold}`}>
            Press confirm to erase {N - confirmButtons.length}/{N}
          </p>
          <div className={styles.buttonArea}>
            {confirmButtons.map((btn) => (
              <button
                key={btn.id}
                onClick={() => handleConfirmClick(btn.id)}
                className={styles.confirmButton}
                style={{ top: btn.top, left: btn.left }}
              >
                Confirm
              </button>
            ))}
          </div>

          {confirmButtons.length === 0 && (
            <div>
              <button onClick={handleFinalDelete} className={styles.button}>
                Delete for real
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
