import React, { useReducer, useEffect } from 'react';
import './App.css';
import BookingForm from './components/BookingForm';
import { fetchAPI, submitAPI } from './utils/mockAPI';

// Reducer function to handle variable time changes asynchronously 
export function timesReducer(state, action) {
    switch (action.type) {
        case 'UPDATE_TIMES':
            return fetchAPI(action.payload);
        default:
            return state;
    }
}

export function initializeTimes() {
    const today = new Date().toISOString().split('T')[0];
    return fetchAPI(today);
}

function App() {
    const [availableTimes, dispatch] = useReducer(timesReducer, [], initializeTimes);

    const updateTimes = (selectedDate) => {
        dispatch({ type: 'UPDATE_TIMES', payload: selectedDate });
    };

    const submitForm = (formData) => {
        const success = submitAPI(formData);
        if (success) {
            alert('Reservation confirmed successfully! Look forward to seeing you.');
        } else {
            alert('Something went wrong. Please try again.');
        }
    };

    return (
        <div className="app-container">
            <header className="app-header">
                <nav aria-label="Main Navigation">
                    <div className="logo-placeholder">Little Lemon</div>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#menu">Menu</a></li>
                        <li><a href="#reservations" className="active">Reservations</a></li>
                    </ul>
                </nav>
            </header>

            <main id="reservations">
                <section className="hero-section">
                    <h1>Little Lemon</h1>
                    <h2>Chicago</h2>
                    <p>We are a family-owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.</p>
                </section>
                
                <section className="form-section">
                    <BookingForm 
                        availableTimes={availableTimes} 
                        updateTimes={updateTimes} 
                        submitForm={submitForm} 
                    />
                </section>
            </main>

            <footer className="app-footer">
                <p>&copy; 2026 Little Lemon Restaurant. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;
