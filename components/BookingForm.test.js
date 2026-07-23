import { render, screen } from '@testing-library/react';
import BookingForm from './BookingForm';
import { initializeTimes, timesReducer } from '../App';

test('Renders the BookingForm heading structural text element', () => {
    render(<BookingForm availableTimes={[]} updateTimes={() => {}} />);
    const headingElement = screen.getByText("Book a Table");
    expect(headingElement).toBeInTheDocument();
});

test('initializeTimes helper logic returns non-empty array data elements', () => {
    const defaultTimes = initializeTimes();
    expect(defaultTimes.length).toBeGreaterThan(0);
});

test('timesReducer state handler returns state parameters given invalid action handles', () => {
    const initialState = ['17:00', '18:00'];
    const resultState = timesReducer(initialState, { type: 'UNKNOWN' });
    expect(resultState).toEqual(initialState);
});
