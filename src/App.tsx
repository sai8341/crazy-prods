import { BrowserRouter } from 'react-router-dom';
import { BookingProvider } from './contexts/BookingContext';
import { ServicePortal } from './components/ServicePortal';

function App() {
  return (
    <BrowserRouter>
      <BookingProvider>
        <ServicePortal />
      </BookingProvider>
    </BrowserRouter>
  );
}

export default App;
