import React, { useState, useMemo } from "react";
import type { CartItem, Product } from "../types/cart";
import { products } from "../config/products";
import "./ShoppingCart.css"


export const ShoppingCart: React.FC = () => {
    const [cart, setCart] = useState<CartItem[]>([]);
    const addToCart = (product: Product) => {

        setCart(prev => {
            const existing = prev.find(i => i.id === product.id)

            if (existing) {
                return prev.map(i =>
                    i.id === product.id ?
                        { ...i, quantity: i.quantity + 1 } : i
                )
            }

            return [...prev, { ...product, quantity: 1 }]
        })
    }

    const updateQuantity = (id: number, change: number) => {
        setCart(prev =>
            prev.map(i =>
                i.id === id ? { ...i, quantity: i.quantity + change } : i
            ).filter(i => i.quantity > 0)
        )
    }

    const removeItem = (id: number) => {
        setCart(prev => prev.filter(i => i.id !== id))
    }

    const total = useMemo(() => {
        return cart.reduce((sum, item) =>
            sum + item.price * item.quantity, 0)
    }, [cart]);


        return (
            <div className="container">
                <section aria-labelledby="cart-heading">
                    <h2 id="cart-heading">All products</h2>

                    <ul className="product-list">
                        {
                            products.map(p => (
                                <li key={p.id} className="product-item">
                                    <span className="product-name">{p.name} - ${p.price}</span>

                                    <button
                                        className="add-btn"
                                        aria-label={`Add ${p.name} to the cart`}
                                        onClick={() => addToCart(p)}
                                    >
                                        Add To Cart
                                    </button>
                                </li>
                            ))
                        }
                    </ul>

                    <h2 className="cart-title">Shopping Cart</h2>

                    {cart.length === 0 && <p> Your cart is empty</p>}

                    <ul className="cart-list" aria-live="polite">
                        {
                            cart.map(item => (
                                <li key={item.id} className="cart-item">
                                    <span className="item-name">
                                        {item.name} - ${item.price}
                                    </span>

                                    <button
                                        className="qty-btn"
                                        aria-label="Decrease quantity"
                                        onClick={() => updateQuantity(item.id, -1)}
                                    >
                                        -
                                    </button>

                                    <span className="quantity">{item.quantity}</span>

                                    <button
                                        className="qty-btn"
                                        aria-label="Increase quantity"
                                        onClick={() => updateQuantity(item.id, 1)}
                                    >
                                        +
                                    </button>
                                    <button
                                        className="remove-btn"
                                        aria-label={`Remove ${item.name}`}
                                        onClick={() => removeItem(item.id)}>
                                        Remove
                                    </button>
                                </li>
                            ))
                        }
                    </ul>

                    <h3 className="total">Total Amount: ${total}</h3>
                </section>
            </div>

        )
    }