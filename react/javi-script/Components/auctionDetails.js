import React, { useEffect, useState } from "react";
import styles from "../Components/auctionDetails.module.css";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

/**
 * Displays detailed information of a specific auction.
 *
 * @component
 * @param {Object} props
 * @param {string} props.auctionId - The ID of the auction.
 * @returns {JSX.Element}
 */
export function AuctionDetails({ auctionId }) {
  const [auction, setAuction] = useState(null);
  const [bids, setBids] = useState([]);
  const [comments, setComments] = useState([]);
  const [timeLeft, setTimeLeft] = useState("");

  const token = Cookies.get("token");
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    if (!token) {
        return;
    }

    const getUser = async () => {
        console.log("Token almacenado:", Cookies.get("token"));
        try {
            const response = await fetch("https://jabids-backend-2.onrender.com/api/users/profile/", {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${token}`,
                    "Content-Type": "application/json",
                },
            });

            if (!response.ok) {
                router.push("/login_page");
                return;
            }

            const userData = await response.json();
            console.log("Datos de usuario:", userData);
            setUser(userData);
        } catch (error) {
            console.error("Error obteniendo los datos del usuario:", error);
            router.push("/login_page");
        }
    }

    getUser();
  }, [token, router]);

  const calculateTimeLeft = (closingDate) => {
    const end = new Date(closingDate);
    const now = new Date();
    const diff = end - now;

    if (diff <= 0) return "Auction closed";

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return `${hours}h ${minutes}m ${seconds}s`;
  };

  useEffect(() => {
    fetch(`https://jabids-backend-2.onrender.com/api/auctions/${auctionId}`)
      .then((res) => res.json())
      .then((data) => {
        setAuction(data);
        setTimeLeft(calculateTimeLeft(data.closing_date));
      });

    fetch(`https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/bids/?auction_id=${auctionId}`)
      .then((res) => res.json())
      .then((data) => setBids(data.results));

    fetch(`https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/comments/?auction_id=${auctionId}`)
      .then((res) => res.json())
      .then((data) => setComments(data.results));

    const interval = setInterval(() => {
      if (auction?.closing_date) {
        setTimeLeft(calculateTimeLeft(auction.closing_date));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [auctionId, auction?.closing_date]);

  if (!auction) return <p>Loading...</p>;

  return (
    <div className={styles.productDetails}>
      <img src={auction.thumbnail} alt={auction.title} className={styles.productImage} />
      <h2 className={styles.productTitle}>{auction.title}</h2>
      <p className={styles.productDescription}>{auction.description}</p>
      <p className={styles.productPrice}>Price: ${auction.price}</p>
      <p className={styles.timer}>Time left: {timeLeft}</p>
      <p className={styles.productRating}>Rating: {auction.rating.toFixed(2)}</p>
      {auction.is_open && user ? (
        <RatingForm auctionId={auctionId} user={user} />
      ) : (
        <p className={styles.closedMessage}>You must be logged in and the auction must be open to rate.</p>
      )}
      <BidsList bids={bids} auctionId={auctionId} auction={auction} user={user}/>
      <ComentsList comments={comments} auctionId={auctionId} auction={auction} user={user}/>
      <p className={styles.auctionStatus}>Auction Status: {auction.is_open ? "Open" : "Closed"}</p>
    </div>
  );
}

/**
 * Component to display a list of comments and handle new comments.
 * The component fetches comments from an API and allows users to submit new comments.
 * The comments are displayed in a list format.
 * If the user is not logged in and clicks on the button to place a bid, they will be redirected to the login page.
 * @component
 * @param {Object} props
 * @param {Array} props.comments - List of comments for the auction.
 * @param {string} props.auctionId - ID of the auction to place comments for.
 * @param {Object} props.auction - Auction object containing auction details.
 * @param {Object} props.user - User object containing user details.
 * 
 */
function ComentsList({ comments, auctionId, auction, user }) {
  const [showCommentForm, setShowCommentForm] = useState(false);
  const [commentTitle, setCommentTitle] = useState("");
  const [commentText, setCommentText] = useState("");
  const router = useRouter();

  const handleSubmitComment = async (e) => {
    e.preventDefault();

    const token = Cookies.get("token");
    const res = await fetch(`https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/comments/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({ text: commentText,
        title: commentTitle,
        auction: auctionId,
        user: user.id,
      }),
    });

    if (!res.ok) {
      console.error("Failed to submit comment.");
      return;
    }

    setCommentText("");
    setCommentTitle("");
    setShowCommentForm(false);
    window.location.reload();
  };

  const handleCommenterClick = (commentId) => {
    router.push(`/auctions/${auctionId}/coment/${commentId}`);
  };
  const token = Cookies.get("token");
  const handleLoginRedirect = () => {
    router.push("/login");
  };

  return (
    <>
      <h3 className={styles.commentsTitle}>Comments</h3>
      <ul className={styles.commentsList}>
        {comments.map((comment) => (
          <li key={comment.id} className={styles.commentItem}>
            <p className={styles.commentTitle} onClick={() => handleCommenterClick(comment.id)}>{comment.title}</p>
            <p className={styles.commentText}>{comment.text}</p>
            <p className={styles.commenter}>Bidder id:{comment.user}</p>
            <p className={styles.commentDate}>
              Commented on: {new Date(comment.creation_date >= comment.last_update ? comment.creation_date : comment.last_update).toLocaleString()}
            </p>
          </li>
        ))}
      </ul>
      {!auction.is_open ? (
        <p className={styles.closedMessage}>This auction is closed. You can no longer place or modify comments.</p>
      ) : token ? (
        showCommentForm ? (
          <form onSubmit={handleSubmitComment} className={styles.commentForm}>
            <input
              type="text"
              placeholder="Comment title"
              value={commentTitle}
              onChange={(e) => setCommentTitle(e.target.value)} 
              className={styles.commentInput}
            />
            <textarea
              placeholder="Your comment"
              value={commentText} 
              onChange={(e) => setCommentText(e.target.value)} 
              className={styles.commentInput}
            />
            <button type="submit" className={styles.submitCommentButton}>
              Submit Comment
            </button>
          </form>
        ) : (
          <button onClick={() => setShowCommentForm(true)} className={styles.commentButton}>
            Add a Comment
          </button>
        )
      ) : (
        <>
        <p className={styles.loginToBidMessage}>You must be logged in to add a comment.</p>
        <button onClick={handleLoginRedirect} className={styles.loginButton}>
          Login
        </button>
        </>
      )}
    </>
  );
}

/**
 * Displays a list of bids and handles placing new bids.
 *
 * @param {Object} props
 * @param {Array} props.bids - List of bids for the auction.
 * @param {string} props.auctionId - ID of the auction to place bids for.
 */
function BidsList({ bids, auctionId, auction, user }) {
  const [showBidForm, setShowBidForm] = useState(false);
  const [bidAmount, setBidAmount] = useState("");
  const router = useRouter();

  const handleSubmitBid = async (e) => {
    e.preventDefault();
    
    const res = await fetch(`https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/bids/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({ price: parseFloat(bidAmount), auction_id: auctionId, bidder_name: user.id}),
    });

    if (!res.ok) {
      console.error("Failed to submit bid.");
      return;
    }

    setBidAmount("");
    setShowBidForm(false);
    window.location.reload();
  };

  const handleBidderClick = (bidId) => {
    router.push(`/auctions/${auctionId}/bids/${bidId}`);
  };
  const token = Cookies.get("token");

  const handleLoginRedirect = () => {
    router.push("/login");
  };

  return (
    
    <>
      {console.log(bids[0])};

      <ul className={styles.bidsList}>
        {bids.map((bid) => (
          <li key={bid.id} className={styles.bidItem}>
            <p className={styles.bidAmount} onClick={() => handleBidderClick(bid.id)}>Bid: ${bid.price}</p>
            <p className={styles.bidDate}>
              Placed on: {new Date(bid.creation_date).toLocaleString()}
            </p>
            <p className={styles.bidder}>
              Bidder id :{bid.bidder_name}
            </p>
          </li>
        ))}
      </ul>

      {!auction.is_open ? (
        <p className={styles.closedMessage}>This auction is closed. You can no longer place or modify bids.</p>
      ) : token ? (
        showBidForm ? (
          <form onSubmit={handleSubmitBid} className={styles.bidForm}>
            <input
              type="number"
              placeholder="Your bid amount"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              className={styles.bidInput}
            />
            <button type="submit" className={styles.submitBidButton}>
              Submit Bid
            </button>
          </form>
        ) : (
          <button onClick={() => setShowBidForm(true)} className={styles.bidButton}>
            Place a Bid
          </button>
        )
      ) : (
        <>
        <p className={styles.loginToBidMessage}>You must be logged in to place a bid.</p>
        <button onClick={handleLoginRedirect} className={styles.loginButton}>
          Login
        </button>
        </>
      )}
    </>
  );
  
}

function RatingForm({ auctionId, user }) {
  const [ratingValue, setRatingValue] = useState(1);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = Cookies.get("token");
    if (!token) return;

    const response = await fetch(
      `https://jabids-backend-2.onrender.com/api/auctions/${auctionId}/ratings/`,
      {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ value: parseFloat(ratingValue), auction: auctionId, user: user.id }),
      }
    );

    if (response.ok) {
      alert("Rating submitted successfully!");
    } else {
      alert("You already rated this auction.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.ratingForm}>
      <label htmlFor="rating">Rate this auction:</label>
      <select
        id="rating"
        value={ratingValue}
        onChange={(e) => setRatingValue(Number(e.target.value))}
      >
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
      </select>
      <button type="submit" className={styles.submitRatingButton}>
        Submit Rating
      </button>
    </form>
  );
}
