import React from 'react'
import axios from 'axios'

export default function Component({ image, name, price, pid }) {

    const stl = {
        backgroundColor: '#ffffff',
        color: '#1e293b',
        minHeight: '360px',
        width: '240px',
        border: '1px solid #e2e8f0',
        borderRadius: '15px',
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.08)',
        textAlign: 'center',
        transition: '0.3s',
        fontFamily: 'Arial, sans-serif'
    }

    const handleDelete = async (idd) => {
        try {
            const del = await axios.delete(
                `http://localhost:5000/api/delete/${idd}`
            )
            console.log(del)
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <div style={stl}>

            {/* Product Image */}
            <img
                src={image}
                alt={name}
                style={{
                    height: '220px',
                    width: '100%',
                    objectFit: 'cover',
                    backgroundColor: '#f1f5f9'
                }}
            />

            {/* Product Details */}
            <div style={{ padding: '12px' }}>

                <h2 style={{
                    fontSize: '20px',
                    color: '#1e293b',
                    margin: '8px 0',
                    textTransform: 'capitalize'
                }}>
                    {name}
                </h2>

                <h3 style={{
                    color: '#16a34a',
                    fontSize: '22px',
                    margin: '10px 0',
                    fontWeight: 'bold'
                }}>
                    ₹{price}
                </h3>

                {/* Delete Button */}
                <button
                    onClick={() => handleDelete(pid)}
                    style={{
                        backgroundColor: '#dc2626',
                        color: 'white',
                        border: 'none',
                        padding: '10px 25px',
                        borderRadius: '8px',
                        fontSize: '14px',
                        fontWeight: 'bold',
                        cursor: 'pointer',
                        marginTop: '5px',
                        width: '100%'
                    }}
                >
                    Delete Product
                </button>

            </div>

        </div>
    )
}
