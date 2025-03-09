import React from 'react';
import ReactDOM from 'react-dom';
import styles from './page.module.css';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useEffect } from 'react';
import RootLayout from '../layout';


// La página de detalles de la aplicación
// Esta página contiene La imagen del atículo, el nombre y la descripción del artículo

function DetailPage({ id }) {
    const [product, setProduct] = useState(null);

    // Efecto para obtener los detalles del artículo
    useEffect(() => {
        fetch(`http://dummyjson.com/products/${id}`)
            .then((response) => response.json())
            .then((data) => {
                setProduct(data);
            })
            .catch((error) => {
                console.error('Error fetching article:', error);
            });
    }
    , [id]);

    // Si no hay artículo, muestra un mensaje de carga
    if (!product) {
        return <div>Cargando...</div>;
    }

    // Renderiza la página de detalles del artículo

    return (
        <main className={styles.detailMain}>
            <div className={styles.detailContainer}>
                <h1 className={styles.detailTitle}>{product.title}</h1>
                <img src={product.image} alt={product.title} className={styles.detailImage} />
                <p className={styles.detailDescription}>{product.description}</p>
            </div>
        </main>
    );
}

// Exporta la función DetailPage como el componente predeterminado
export default function Main({ params }) {
    const { id } = params;

    return (
        <RootLayout>
            <DetailPage id={id} />
        </RootLayout>
    );
}

