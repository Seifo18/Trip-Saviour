import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrash, FaEdit, FaSearch } from 'react-icons/fa'; // Add FaSearch for the search icon
import { FaCheck, FaTimes } from 'react-icons/fa';
const Categories = () => {
    const [categories, setCategories] = useState([]);
    const [filteredCategories, setFilteredCategories] = useState([]); // For storing filtered results
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [editIndex, setEditIndex] = useState(-1);
    const [updatedCategoryName, setUpdatedCategoryName] = useState('');
    const [searchTerm, setSearchTerm] = useState(''); // For handling search input

    // Fetch categories from the server
    const fetchCategory = async () => {
        axios.get('http://localhost:3002/manageCategory')
            .then(response => {
                setCategories(response.data);
                setFilteredCategories(response.data); // Initially, all categories are shown
                setLoading(false);
            })
            .catch(error => {
                console.error('There was an error fetching the categories!', error);
                setLoading(false);
                setMessage('Error fetching preferences.');
            });
    };

    // Handle delete category
    const handleDelete = (id) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this category?');
        if (confirmDelete) {
            axios.delete('http://localhost:3002/manageCategory', { data: { _id: id } })
                .then(() => {
                    setCategories(categories.filter(category => category._id !== id));
                    setFilteredCategories(filteredCategories.filter(category => category._id !== id)); // Remove from filtered list too
                    setMessage('Category deleted successfully!');
                })
                .catch(error => {
                    console.error('There was an error deleting the category!', error);
                    setMessage('Error deleting category.');
                });
        }
    };

    // Handle update category
    const handleUpdate = (id) => {
        axios.put('http://localhost:3002/manageCategory', { _id: id, Name: updatedCategoryName })
            .then(() => {
                setCategories(categories.map(category =>
                    category._id === id ? { ...category, Name: updatedCategoryName } : category
                ));
                setFilteredCategories(filteredCategories.map(category =>
                    category._id === id ? { ...category, Name: updatedCategoryName } : category
                )); // Update in filtered list as well
                setMessage('Category updated successfully!');
                setEditIndex(-1);
            })
            .catch(error => {
                console.error('There was an error updating the category!', error);
                setMessage('Error updating category.');
            });
    };

    // Handle editing category
    const handleEditClick = (index, currentName) => {
        setEditIndex(index);
        setUpdatedCategoryName(currentName);
    };

    // Handle creating a new category
    const handleCreate = () => {
        const newCategory = prompt('Enter new category name:');
        if (newCategory) {
            axios.post('http://localhost:3002/manageCategory', { Name: newCategory })
                .then(response => {
                    setCategories([...categories, response.data]);
                    setFilteredCategories([...filteredCategories, response.data]); // Add to both lists
                    setMessage('Category created successfully!');
                })
                .catch(error => {
                    console.error('There was an error creating the category!', error);
                    setMessage('Error creating category.');
                });
        }
    };

    // Handle search functionality
    const handleSearch = () => {
        if (!searchTerm.trim()) {
            setFilteredCategories(categories); // If no search term, show all categories
        } else {
            const filtered = categories.filter(category =>
                category.Name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredCategories(filtered);
        }
    };

    useEffect(() => {
        fetchCategory(); // Fetch categories on component mount
    }, []);

    return (
        <div style={styles.container}>
            <h2 style={styles.header}>Manage Categories</h2>
            <div className='d-flex justify-content-center mb-4'>
                <button onClick={handleCreate} className="icon-btn add-complaint-btn">
                    <div className="add-complaint-icon"></div>
                    <div className="btn-txt">Create Category</div>
                </button>
            </div>

            {/* Search bar */}
            
<div className=" rounded mb-4" style={{ display: 'flex', justifyContent: 'center' }}>
    <input
        type="search"
        className="form-control rounded"
        placeholder="Search category by its name"
        aria-label="Search"
        aria-describedby="search-addon"
        value={searchTerm}
        onClick={handleSearch}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
            borderColor: '#5ddec2',
            borderWidth: '1px',
            width: '50%',  // Adjust the width here to make it smaller
            margin: '0 auto'  // Centers the search bar horizontally
        }} // Inline style to set border color
    />
</div>

            {loading ? (
                <p style={styles.loading}>Loading categories...</p>
            ) : (
                <>
                    {filteredCategories.length > 0 ? (
                        <ul style={styles.categoryList}>
                            {filteredCategories.map((category, index) => (
                                <li key={category._id} style={styles.categoryItem}>
                                    {editIndex === index ? (
                                        <div style={styles.editContainer}>
                                        <input
                                            type="text"
                                            value={updatedCategoryName}
                                            onChange={(e) => setUpdatedCategoryName(e.target.value)}
                                            style={styles.editInput}
                                        />
                                        {/* Tick Icon for Update */}
                                        <FaCheck
                                            style={{ ...styles.icon, color: '#28a745' }}
                                            onClick={() => handleUpdate(category._id)}
                                        />
                                        {/* Cross Icon for Cancel */}
                                        <FaTimes
                                            style={{ ...styles.icon, color: '#e74c3c' }}
                                            onClick={() => setEditIndex(-1)}
                                        />
                                    </div>
                                    
                                    ) : (
                                        <>
                                            <span style={styles.categoryText}>{category.Name}</span>
                                            <div style={styles.actions}>
                                                <FaEdit
                                                    style={styles.icon}
                                                    onClick={() => handleEditClick(index, category.Name)}
                                                />
                                                <div style={styles.actions}>
   
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20" // Adjust size as needed
        height="20" // Adjust size as needed
        fill="red" // Set color to red
        viewBox="0 0 16 16"
        style={{ cursor: 'pointer', transition: 'color 0.3s' }} // Add pointer and transition styling
        onClick={() => handleDelete(category._id)}
    >
        <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5"/>
    </svg>
</div>

                                            </div>
                                        </>
                                    )}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p style={styles.noCategories}>No categories found</p>
                    )}
                </>
            )}
            {message && <p style={styles.message}>{message}</p>}
        </div>
    );
};

const styles = {
    container: {
        maxWidth: '600px',
        margin: '20px auto',
        padding: '20px',
        borderRadius: '8px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        backgroundColor: '#ffffff',
    },
    header: {
        textAlign: 'center',
        marginBottom: '20px',
        color: '#2c3e50',
        fontSize: '24px',
        fontWeight: 'bold',
    },
    createButton: {
        padding: '10px 20px',
        backgroundColor: '#3498db',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        display: 'block',
        margin: '0 auto 20px auto',
    },
   
    categoryList: {
        listStyle: 'none',
        padding: '0',
    },
    categoryItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px',
        borderBottom: '1px solid #bdc3c7',
        backgroundColor: 'white',
        
    },
    categoryText: {
        color: '#2c3e50',
        fontWeight: '500',
    },
    actions: {
        display: 'flex',
        gap: '10px',
    },
    icon: {
        cursor: 'pointer',
        color: '#5ddec2',
        fontSize: '20px',
        transition: 'color 0.3s',
        
    },
    editContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    editInput: {
        padding: '8px',
        border: '1px solid #2980b9',
        borderRadius: '4px',
    },
    updateButton: {
        padding: '8px 12px',
        backgroundColor: '#28a745',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    cancelButton: {
        padding: '8px 12px',
        backgroundColor: '#e74c3c',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    loading: {
        textAlign: 'center',
        color: '#7f8c8d',
    },
    noCategories: {
        textAlign: 'center',
        color: '#7f8c8d',
    },
    message: {
        color: '#27ae60',
        fontWeight: 'bold',
        textAlign: 'center',
    },
};

export default Categories;
