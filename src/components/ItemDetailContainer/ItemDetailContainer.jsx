import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../../firebase/config'; 
import ItemDetail from '../ItemDetail/ItemDetail';
import Loader from '../Loader/Loader';

const ItemDetailContainer = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const { itemId } = useParams();

    useEffect(() => {
        setLoading(true);
        const docRef = doc(db, 'productos', itemId);
        getDoc(docRef)
            .then(response => {
                if (response.exists()) {
                    setProduct({ id: response.id, ...response.data() });
                } else {
                    console.log("El producto no existe en la base de datos");
                    setProduct(null);
                }
            })
            .catch(error => {
                console.error("Error al buscar el producto:", error);
            })
            .finally(() => {
                setLoading(false);
            });

    }, [itemId]);

    if(loading) {
        return <Loader /> 
    }

    if(!product) {
        return <h2 style={{textAlign: 'center', marginTop: '50px'}}>El producto no existe</h2>
    }

    return (
        <div className='ItemDetailContainer'>
            <ItemDetail {...product} />
        </div>
    )
}

export default ItemDetailContainer;