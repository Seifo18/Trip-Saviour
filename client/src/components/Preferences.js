import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaTrash, FaEdit } from 'react-icons/fa';

const Preferences = () => {
    const [preferences, setPreferences] = useState([]);
    const [filteredPreferences, setFilteredPreferences] = useState([]); // For storing filtered results
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');
    const [editIndex, setEditIndex] = useState(-1);
    const [updatedPreferenceName, setUpdatedPreferenceName] = useState('');
    const [searchTerm, setSearchTerm] = useState(''); // For handling search input

    // Fetch preferences from the server
    const fetchPreferences = async () => {
        axios.get('http://localhost:3002/managePreference')
            .then(response => {
                setPreferences(response.data);
                setFilteredPreferences(response.data); // Initially, all preferences are shown
                setLoading(false);
            })
            .catch(error => {
                console.error('There was an error fetching the preferences!', error);
                setLoading(false);
                setMessage('Error fetching preferences.');
            });
    };

    // Handle delete preference
    const handleDelete = (id) => {
        const confirmDelete = window.confirm('Are you sure you want to delete this preference?');
        if (confirmDelete) {
            axios.delete('http://localhost:3002/managePreference', { data: { _id: id } })
                .then(() => {
                    setPreferences(preferences.filter(preference => preference._id !== id));
                    setFilteredPreferences(filteredPreferences.filter(preference => preference._id !== id)); // Remove from filtered list too
                    setMessage('Preference deleted successfully!');
                })
                .catch(error => {
                    console.error('There was an error deleting the preference!', error);
                    setMessage('Error deleting preference.');
                });
        }
    };

    // Handle update preference
    const handleUpdate = (id) => {
        axios.put('http://localhost:3002/managePreference', { _id: id, Name: updatedPreferenceName })
            .then(() => {
                setPreferences(preferences.map(preference =>
                    preference._id === id ? { ...preference, Name: updatedPreferenceName } : preference
                ));
                setFilteredPreferences(filteredPreferences.map(preference =>
                    preference._id === id ? { ...preference, Name: updatedPreferenceName } : preference
                )); // Update in filtered list as well
                setMessage('Preference updated successfully!');
                setEditIndex(-1);
            })
            .catch(error => {
                console.error('There was an error updating the preference!', error);
                setMessage('Error updating preference.');
            });
    };

    // Handle editing preference
    const handleEditClick = (index, currentName) => {
        setEditIndex(index);
        setUpdatedPreferenceName(currentName);
    };

    // Handle creating a new preference
    const handleCreate = () => {
        const newPreference = prompt('Enter new preference name:');
        if (newPreference) {
            axios.post('http://localhost:3002/managePreference', { Name: newPreference })
                .then(response => {
                    setPreferences([...preferences, response.data]);
                    setFilteredPreferences([...filteredPreferences, response.data]); // Add to both lists
                    setMessage('Preference created successfully!');
                })
                .catch(error => {
                    console.error('There was an error creating the preference!', error);
                    setMessage('Error creating preference.');
                });
        }
    };

    // Handle search functionality
    const handleSearch = () => {
        if (!searchTerm.trim()) {
            setFilteredPreferences(preferences); // If no search term, show all preferences
        } else {
            const filtered = preferences.filter(preference =>
                preference.Name.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredPreferences(filtered);
        }
    };

    useEffect(() => {
        fetchPreferences(); // Fetch preferences on component mount
    }, []);

    return (
        <div style={styles.container}>
            <h2 style={styles.header}>Manage Preferences</h2>
            <button onClick={handleCreate} style={styles.createButton}>Create Preference</button>

            {/* Search bar */}
            <div style={styles.searchContainer}>
                <input
                    type="text"
                    placeholder="Search preferences by name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={styles.searchInput}
                />
                <button onClick={handleSearch} style={styles.searchButton}>Search</button>
            </div>

            {loading ? (
                <p style={styles.loading}>Loading preferences...</p>
            ) : (
                <>
                    {filteredPreferences.length > 0 ? (
                        <ul style={styles.preferenceList}>
                            {filteredPreferences.map((preference, index) => (
                                <li key={preference._id} style={styles.preferenceItem}>
                                    {editIndex === index ? (
                                        <div style={styles.editContainer}>
                                            <input
                                                type="text"
                                                value={updatedPreferenceName}
                                                onChange={(e) => setUpdatedPreferenceName(e.target.value)}
                                                style={styles.editInput}
                                            />
                                            <button onClick={() => handleUpdate(preference._id)} style={styles.updateButton}>Update</button>
                                            <button onClick={() => setEditIndex(-1)} style={styles.cancelButton}>Cancel</button>
                                        </div>
                                    ) : (
                                        <>
                                            <span style={styles.preferenceText}>{preference.Name}</span>
                                            <div style={styles.actions}>
                                                <FaEdit
                                                    style={styles.icon}
                                                    onClick={() => handleEditClick(index, preference.Name)}
                                                />
                                                <FaTrash
                                                    style={styles.icon}
                                                    onClick={() => handleDelete(preference._id)}
                                                />
                                            </div>
                                        </>
                                    )}
                                </li>
                            ))}
                        </ul>
                    ) : (
                        <p style={styles.noPreferences}>No preferences found</p>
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
    searchContainer: {
        display: 'flex',
        justifyContent: 'center',
        gap: '10px',
        marginBottom: '20px',
    },
    searchInput: {
        padding: '10px',
        width: '60%',
        borderRadius: '4px',
        border: '1px solid #ccc',
    },
    searchButton: {
        padding: '10px 20px',
        backgroundColor: '#2c3e50',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    preferenceList: {
        listStyle: 'none',
        padding: '0',
    },
    preferenceItem: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px',
        borderBottom: '1px solid #bdc3c7',
        backgroundColor: '#ecf0f1',
    },
    preferenceText: {
        color: '#2c3e50',
        fontWeight: '500',
    },
    actions: {
        display: 'flex',
        gap: '10px',
    },
    icon: {
        cursor: 'pointer',
        color: '#007bff',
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
        backgroundColor: '#dc3545',
        color: '#fff',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
    },
    loading: {
        textAlign: 'center',
        color: '#7f8c8d',
    },
    noPreferences: {
        textAlign: 'center',
        color: '#e74c3c',
    },
    message: {
        marginTop: '20px',
        color: '#28a745',
        textAlign: 'center',
    },
};

export default Preferences;