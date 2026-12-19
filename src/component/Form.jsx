import React, { useState, useEffect } from 'react'
import Component from './Component'
import axios from "axios"

export default function Form() {

    const [data, setData] = useState({
        pname: '',
        pprice: 0,
        pimage: ''
    })

    const [products, setProducts] = useState([])

    // Inline styles
    const styles = {
        container: {
            minHeight: '100vh',
            backgroundColor: '#f1f5f9',
            padding: '40px 20px',
            fontFamily: 'Arial, sans-serif'
        },
        heading: {
            textAlign: 'center',
            color: '#1e293b',
            fontSize: '32px',
            marginBottom: '30px'
        },
        form: {
            maxWidth: '450px',
            margin: 'auto',
            backgroundColor: '#ffffff',
            padding: '30px',
            borderRadius: '15px',
            boxShadow: '0 5px 20px rgba(0,0,0,0.08)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
        },
        label: {
            fontSize: '15px',
            fontWeight: 'bold',
            color: '#334155'
        },
        input: {
            padding: '12px',
            border: '1px solid #cbd5e1',
            borderRadius: '8px',
            fontSize: '15px',
            outline: 'none',
            width: '100%',
            boxSizing: 'border-box'
        },
        button: {
            backgroundColor: '#2563eb',
            color: 'white',
            padding: '13px',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            cursor: 'pointer',
            marginTop: '10px'
        },
        productHeading: {
            textAlign: 'center',
            marginTop: '50px',
            marginBottom: '25px',
            color: '#1e293b',
            fontSize: '26px'
        },
        productContainer: {
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '20px',
            marginTop: '20px'
        }
    }

    // Handle input changes
    const handleChange = (e) => {
        setData({
            ...data,
            [e.target.name]: e.target.value
        })
    }

    // Submit product
    const handleSubmit = async () => {
        try {

            const res = await axios.post(
                "http://localhost:5000/api/add",
                data
            )

            console.log(res)

            if (res) {
                alert("Data added successfully")
            }

        } catch (error) {
            console.log(error)
            alert(error)
        }
    }

    // Fetch products
    const fetchData = async () => {
        try {
            const dt = await axios.get(
                "http://localhost:5000/api/ret"
            )

            setProducts(dt.data.data)
            console.log(dt)

        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (

        <div style={styles.container}>

            <h1 style={styles.heading}>
                Product Management
            </h1>

            {/* Product Form */}
            <div style={styles.form}>

                <h2 style={{ textAlign: 'center', color: '#2563eb' }}>
                    Add New Product
                </h2>

                <label style={styles.label}>Product Name</label>

                <input
                    style={styles.input}
                    type="text"
                    placeholder="Enter product name"
                    name="pname"
                    onChange={handleChange}
                    value={data.pname}
                />

                <label style={styles.label}>Product Price</label>

                <input
                    style={styles.input}
                    type="number"
                    placeholder="Enter product price"
                    name="pprice"
                    onChange={handleChange}
                    value={data.pprice}
                />

                <label style={styles.label}>Product Image URL</label>

                <input
                    style={styles.input}
                    type="text"
                    placeholder="Paste image URL"
                    name="pimage"
                    onChange={handleChange}
                    value={data.pimage}
                />

                <button
                    style={styles.button}
                    onClick={handleSubmit}
                >
                    + Add Product
                </button>

            </div>

            {/* Product List */}
            <h2 style={styles.productHeading}>
                Our Products ({products.length})
            </h2>

            <div style={styles.productContainer}>

                {products.map((prod, idx) => (

                    <Component
                        key={prod._id || idx}
                        image={prod.pimage}
                        name={prod.pname}
                        price={prod.pprice}
                        pid={prod._id}
                    />

                ))}

            </div>

        </div>
    )
}
