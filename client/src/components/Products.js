import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Products() {

    const [products, setProducts] = useState([]);
    const [newProduct, setNewProduct] = useState({
        Name: '',
        Description: '',
        sellerId: '',
        Ratings: '',
        Reviews: '',
        Price: '',
        Quantity: '',
        Picture: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewProduct({ ...newProduct, [name]: value });
    };

    const handleCreateProduct = () => {
        axios.post('http://localhost:3002/createProduct', newProduct)
            .then(response => {
                setProducts([...products, response.data]);
                setNewProduct({
                    Name: '',
                    Description: '',
                    sellerId: '',
                    Ratings: '',
                    Reviews: '',
                    Price: '',
                    Quantity: '',
                    Picture: ''
                });
            })
            .catch(error => {
                console.error('There was an error creating the product!', error);
            });
    };


return (
    <div className='container'>
            <div className='row'>
                    <div className='col-12'>
                            <div className='card mt-3 p-3'>
                                    <h2>Create New Product</h2>
                                    <form onSubmit={(e) => { e.preventDefault(); handleCreateProduct(); }}>
                                            <div className='form-group'>
                                                    <label htmlFor='Name'>Name</label>
                                                    <input
                                                            type='text'
                                                            className='form-control'
                                                            id='Name'
                                                            name='Name'
                                                            placeholder='Enter product name'
                                                            value={newProduct.Name}
                                                            onChange={handleInputChange}
                                                            required
                                                    />
                                            </div>
                                            <div className='form-group'>
                                                    <label htmlFor='Description'>Description</label>
                                                    <input
                                                            type='text'
                                                            className='form-control'
                                                            id='Description'
                                                            name='Description'
                                                            placeholder='Enter product description'
                                                            value={newProduct.Description}
                                                            onChange={handleInputChange}
                                                            required
                                                    />
                                            </div>
                                            <div className='form-group'>
                                                    <label htmlFor='sellerId'>Seller ID</label>
                                                    <input
                                                            type='text'
                                                            className='form-control'
                                                            id='sellerId'
                                                            name='sellerId'
                                                            placeholder='Enter seller ID'
                                                            value={newProduct.sellerId}
                                                            onChange={handleInputChange}
                                                            required
                                                    />
                                            </div>
                                            <div className='form-group'>
                                                    <label htmlFor='Ratings'>Ratings</label>
                                                    <input
                                                            type='text'
                                                            className='form-control'
                                                            id='Ratings'
                                                            name='Ratings'
                                                            placeholder='Enter product ratings'
                                                            value={newProduct.Ratings}
                                                            onChange={handleInputChange}
                                                            required
                                                    />
                                            </div>
                                            <div className='form-group'>
                                                    <label htmlFor='Reviews'>Reviews</label>
                                                    <input
                                                            type='text'
                                                            className='form-control'
                                                            id='Reviews'
                                                            name='Reviews'
                                                            placeholder='Enter product reviews'
                                                            value={newProduct.Reviews}
                                                            onChange={handleInputChange}
                                                            required
                                                    />
                                            </div>
                                            <div className='form-group'>
                                                    <label htmlFor='Price'>Price</label>
                                                    <input
                                                            type='number'
                                                            className='form-control'
                                                            id='Price'
                                                            name='Price'
                                                            placeholder='Enter product price'
                                                            value={newProduct.Price}
                                                            onChange={handleInputChange}
                                                            required
                                                    />
                                            </div>
                                            <div className='form-group'>
                                                    <label htmlFor='Quantity'>Quantity</label>
                                                    <input
                                                            type='number'
                                                            className='form-control'
                                                            id='Quantity'
                                                            name='Quantity'
                                                            placeholder='Enter product quantity'
                                                            value={newProduct.Quantity}
                                                            onChange={handleInputChange}
                                                            required
                                                    />
                                            </div>
                                            <div className='form-group'>
                                                    <label htmlFor='Picture'>Picture URL</label>
                                                    <input
                                                            type='text'
                                                            className='form-control'
                                                            id='Picture'
                                                            name='Picture'
                                                            placeholder='Enter picture URL'
                                                            value={newProduct.Picture}
                                                            onChange={handleInputChange}
                                                            required
                                                    />
                                            </div>
                                            <button type='submit' className='btn btn-success mt-3'>
                                                    Create Product
                                            </button>
                                    </form>
                            </div>
                    </div>
            </div>
    </div>
);
}
export default Products;