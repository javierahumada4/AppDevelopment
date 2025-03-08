// Page for importing all the products from DummyJson API

import React, { useState } from "react";

export default function Products({ searchQuery }) {
    const [products, setProducts] = useState([]);

    const URL = "https://dummyjson.com/products/"+ (searchQuery ? "search?q=" + searchQuery : "products");

    fetch(URL)
        .then((response) => response.json())
        .then((data) => {
            setProducts(data.products);
        });

    return (
        <div>
            <h1>Products for "{searchQuery}"</h1>
            <ProductList products={products} />
        </div>
    );

}

function Product({ product }) {
    return (
        <li>
            <img src={product.image} alt={product.name} />
            <h2>{product.name}</h2>
            <p>{product.description}</p>
        </li>        
    );
}

function ProductList({ products }) {
    return (
        <ul>
            {products.map((product) => (
                <Product key={product.id} product={product} />
            ))}
        </ul>
    );
}