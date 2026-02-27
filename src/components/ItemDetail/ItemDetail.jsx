import { useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import ItemCount from '../ItemCount/ItemCount';
import { CartContext } from '../../context/CartContext';
import './ItemDetail.css';
import Swal from 'sweetalert2';

const ItemDetail = ({ id, name, img, category, description, price, stock }) => {
    const [quantityAdded, setQuantityAdded] = useState(0);
    const { addItem } = useContext(CartContext);

    const handleOnAdd = (quantity) => {
        setQuantityAdded(quantity);
        const item = { id, name, price, img };
        addItem(item, quantity);
        Swal.fire({
            title: `¡Agregaste ${name}!`,
            text: `Se sumaron ${quantity} al carrito 🐾`,
            icon: 'success',
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true, 
            background: '#fcfaf0',
            color: '#2e7d32',
            iconColor: '#ff9800'
        });
    }

    return (
        <div className="ItemDetailContainer">
            <article className="ItemDetailCard">
                <picture className="ItemDetailImg">
                    <img src={img} alt={name} />
                </picture>

                <section className="ItemDetailInfo">
                    <h2 className="ItemTitle">{name}</h2>
                    <span className="CategoryTag">{category}</span>
                    <p className="Description">{description}</p>
                    <p className="Price">${price}</p>
                    
                    {quantityAdded > 0 ? (
                        <Link to='/cart' className="FinishButton">Terminar compra</Link>
                    ) : (
                        <ItemCount initial={1} stock={stock} onAdd={handleOnAdd} />
                    )}
                </section>
            </article>
        </div>
    )
}
export default ItemDetail;