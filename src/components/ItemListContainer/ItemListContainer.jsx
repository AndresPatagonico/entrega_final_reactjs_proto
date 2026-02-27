import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase/config';
import ItemList from '../ItemList/ItemList';

const ItemListContainer = ({ greeting }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { categoryId } = useParams();
    const formatTitle = (id) => {
        if (!id) return '';
        
        const dictionary = {
            'alimentos-secos': 'Alimentos Secos',
            'alimentos-humedos': 'Alimentos Húmedos',
            'antipulgas': 'Antipulgas',
            'camas': 'Camas',
            'pretales': 'Pretales',
            'juguetes': 'Juguetes'
        };

        return dictionary[id] || id;
    };

    useEffect(() => {
        setLoading(true);

        const productsRef = collection(db, 'productos');

        const q = categoryId 
            ? query(productsRef, where('category', '==', categoryId))
            : productsRef;

        getDocs(q)
            .then(response => {
                const productsAdapted = response.docs.map(doc => {
                    const data = doc.data();
                    return { id: doc.id, ...data };
                });
                setProducts(productsAdapted);
            })
            .catch(error => {
                console.error("Error al obtener productos:", error);
            })
            .finally(() => {
                setLoading(false);
            });

    }, [categoryId]);

    if (loading) return <h2 style={{textAlign: 'center', marginTop: '50px'}}>Cargando mascotas... 🐾</h2>;

    return (
        <div>
            <h1 style={{ textAlign: 'center', color: '#2e7d32', marginTop: '20px' }}>
                {categoryId ? formatTitle(categoryId) : greeting}
            </h1>
            <ItemList products={products} />
        </div>
    );
};

export default ItemListContainer;