import React from 'react';
//   , [searchQuery, selectedCategory, priceRange]);
import styles from "./searchFilters.module.css";

function PriceInputs({ priceRange, setPriceRange }) {
    return ( 
        <>
        <p className={styles.label}>Price Range:</p>
        <div className={styles.priceInputs}>
            <input
                className={styles.priceInput}
                type="number"
                id="minPrice"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
            />
            <input
                className={styles.priceInput}
                type="number"
                id="maxPrice"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            />
        </div>
        </>

    );
}

export default PriceInputs;