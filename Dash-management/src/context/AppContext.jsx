import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [currentUser] = useState({ name: 'Guest User', id: 'user_001' });

  const addBooking = (booking) => {
    const newBooking = {
      ...booking,
      id: `BK${Date.now()}`,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [...prev, newBooking]);
    return newBooking;
  };

  return (
    <AppContext.Provider value={{ bookings, addBooking, currentUser }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
