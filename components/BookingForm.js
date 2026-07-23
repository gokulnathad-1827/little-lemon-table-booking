import React, { useState } from 'react';

function BookingForm({ availableTimes, updateTimes, submitForm }) {
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [guests, setGuests] = useState(1);
    const [occasion, setOccasion] = useState('Birthday');
    const [formError, setFormError] = useState('');

    const handleDateChange = (e) => {
        const selectedDate = e.target.value;
        setDate(selectedDate);
        updateTimes(selectedDate); // Triggers useReducer to fetch new times
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!date || !time || guests < 1) {
            setFormError('Please fill out all fields correctly.');
            return;
        }
        setFormError('');
        submitForm({ date, time, guests, occasion });
    };

    return (
        <form 
            onSubmit={handleSubmit} 
            className="booking-form"
            aria-label="Table booking details submission form"
        >
            <h2>Book a Table</h2>
            
            {formError && <p className="error-message" role="alert">{formError}</p>}

            <label htmlFor="res-date">Choose date</label>
            <input 
                type="date" 
                id="res-date" 
                value={date} 
                onChange={handleDateChange} 
                required 
                aria-required="true"
            />

            <label htmlFor="res-time">Choose time</label>
            <select 
                id="res-time" 
                value={time} 
                onChange={(e) => setTime(e.target.value)} 
                required
                aria-required="true"
                aria-label="Select booking time slot"
            >
                <option value="">-- Select a Time --</option>
                {availableTimes.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                ))}
            </select>

            <label htmlFor="guests">Number of guests</label>
            <input 
                type="number" 
                placeholder="1" 
                min="1" 
                max="10" 
                id="guests" 
                value={guests} 
                onChange={(e) => setGuests(parseInt(e.target.value) || 1)} 
                required
                aria-required="true"
            />

            <label htmlFor="occasion">Occasion</label>
            <select 
                id="occasion" 
                value={occasion} 
                onChange={(e) => setOccasion(e.target.value)}
                aria-label="Select occasion type"
            >
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
            </select>

            <button 
                type="submit" 
                disabled={!date || !time}
                aria-label="Click to reserve your table"
            >
                Make Your Reservation
            </button>
        </form>
    );
}

export default BookingForm;
