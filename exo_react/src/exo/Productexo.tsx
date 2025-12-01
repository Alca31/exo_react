import { useState, useEffect } from "react";
interface Product {
    id: number | null;
    name: string;
    price: number;
}
export function productExo() {
    const [products, setProducts] = useState<Product[]>([]);
    useEffect(() => {
        const productsObj =
            [
                { id: 1, name: "produit A", price: 5 },
                { id: 2, name: "produit B", price: 10 },
                { id: 3, name: "produit C", price: 15 },
                { id: 4, name: "produit D", price: 20 },
                { id: 5, name: "produit E", price: 25 },
                { id: 6, name: "produit F", price: 30 },
                { id: 7, name: "produit G", price: 35 },
                { id: 8, name: "produit H", price: 40 },
                { id: 9, name: "produit I", price: 45 },
                { id: 10, name: "produit J", price: 50 }
            ]; //se remplace par la requête vers l'api

        setProducts(productsObj);
    }, []);

    const [min, setmin] = useState(0);
    const [max, setmax] = useState(50);

    const filteredProducts = products.filter(product => product.price >= min && product.price <= max);

    return (
        <div>
            <h2>Liste des produits</h2>
            <div>
                <label>Prix minimum :</label>
                <input
                    type="number"
                    value={min}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        setmin(Number(e.target.value))
                    }
                />
                <label>Prix maximum :</label>
                <input
                    type="number"
                    value={max}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                            setmax(Number(e.target.value))
                        }
                    }
                />
            </div>
            <ul>
                {filteredProducts.map(product => (
                    <li key={product.id}>{product.name} - {product.price} €</li>
                ))}
            </ul>
        </div>
    );
}