import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainPage } from '@/pages/MainPage';
import { OrderPage } from '@/pages/OrderPage';
import { PaymentPage } from '@/pages/PaymentPage';
import { PaymentProcessPage } from '@/pages/PaymentProcessPage';
import { CompletePage } from '@/pages/CompletePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/order" element={<OrderPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/payment/process" element={<PaymentProcessPage />} />
        <Route path="/complete" element={<CompletePage />} />
      </Routes>
    </Router>
  );
}

export default App;
