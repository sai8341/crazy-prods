import React, { createContext, useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { ReactNode } from 'react';
import type { Room } from '../data/mockData';

export type VerticalType = 'home' | 'dance' | 'fitness' | 'events' | 'resort';

export interface Booking {
  id: string;
  type: 'room' | 'dance' | 'fitness' | 'event';
  title: string;
  details: string;
  date: string;
}

interface BookingContextType {
  activeVertical: VerticalType;
  setActiveVertical: (vertical: VerticalType) => void;
  checkInDate: string;
  setCheckInDate: (date: string) => void;
  checkOutDate: string;
  setCheckOutDate: (date: string) => void;
  guestsCount: number;
  setGuestsCount: (count: number) => void;
  selectedRoom: Room | null;
  setSelectedRoom: (room: Room | null) => void;
  bookingsList: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'date'>) => void;
  showInquiryToast: string | null;
  setShowInquiryToast: (message: string | null) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const pathToVertical = (path: string): VerticalType => {
    if (path === '/dance') return 'dance';
    if (path === '/fitness') return 'fitness';
    if (path === '/events') return 'events';
    if (path === '/resort') return 'resort';
    return 'home';
  };

  const verticalToPath = (vertical: VerticalType): string => {
    if (vertical === 'home') return '/';
    return `/${vertical}`;
  };

  const activeVertical = pathToVertical(location.pathname);

  const setActiveVertical = (vertical: VerticalType) => {
    navigate(verticalToPath(vertical));
  };

  // Scroll restoration on path change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const [checkInDate, setCheckInDate] = useState<string>('2026-07-20');
  const [checkOutDate, setCheckOutDate] = useState<string>('2026-07-22');
  const [guestsCount, setGuestsCount] = useState<number>(4);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [bookingsList, setBookingsList] = useState<Booking[]>([]);
  const [showInquiryToast, setShowInquiryToast] = useState<string | null>(null);

  const addBooking = (newBooking: Omit<Booking, 'id' | 'date'>) => {
    const booking: Booking = {
      ...newBooking,
      id: Math.random().toString(36).substring(2, 9),
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };
    setBookingsList((prev) => [booking, ...prev]);
    setShowInquiryToast(`Sending Request to WhatsApp...`);

    let waMessage = '';
    const phone = '918978792053';

    switch (newBooking.type) {
      case 'room':
        waMessage = `Hi CRAZY, I'm interested in booking a stay for ${newBooking.title}.`;
        break;
      case 'dance':
        waMessage = `Hi CRAZY, I'm interested in the ${newBooking.title} dance program.`;
        break;
      case 'fitness':
        waMessage = `Hi CRAZY, I'm interested in the ${newBooking.title} fitness program.`;
        break;
      case 'event':
        waMessage = `Hi CRAZY, I'm interested in your event services for ${newBooking.title}.`;
        break;
      default:
        waMessage = `Hi CRAZY, I'm interested in your services: ${newBooking.title}.`;
    }

    setTimeout(() => {
      const url = `https://wa.me/${phone}?text=${encodeURIComponent(waMessage)}`;
      window.open(url, '_blank');
      setShowInquiryToast(`Redirected to WhatsApp!`);
      setTimeout(() => setShowInquiryToast(null), 3000);
    }, 1200);
  };

  return (
    <BookingContext.Provider
      value={{
        activeVertical,
        setActiveVertical,
        checkInDate,
        setCheckInDate,
        checkOutDate,
        setCheckOutDate,
        guestsCount,
        setGuestsCount,
        selectedRoom,
        setSelectedRoom,
        bookingsList,
        addBooking,
        showInquiryToast,
        setShowInquiryToast,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};
