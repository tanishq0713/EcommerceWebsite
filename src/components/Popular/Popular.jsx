import React from 'react';
import './Popular.css';
import data_product from '../Assets/Frontend_Assets/data';
import Item from '../items/Item';


const Popular = () => {
    return (
        <div className='popular'>
            <h1>POPULAR IN WOMENS</h1>
            <hr />
            <div className="popular-item">
                {data_product.map((product, i) => (
                    <Item
                        key={i}
                        id={product.id}
                        name={product.name}
                        image={product.image}
                        new_price={product.new_price}
                        old_price={product.old_price}
                    />
                ))}
            </div>
        </div>
    );
}

export default Popular;
