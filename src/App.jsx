import { useState } from 'react';
import Header from './components/Header';
import Promos from './components/Promos';
import Contacts from './components/Contacts';
import Vacancy from './components/Vacancy';
import Quote from './components/Quote';
import CloseSection from './components/CloseSection';
import Footer from './components/Footer';
import './App.css';

function App() {
  const [selectedProduct, setSelectedProduct] = useState('');

  function handleOrder(title) {
    setSelectedProduct(title);
    document.getElementById('order-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <>
      <Header />
      <hr className="rule" />
      <Promos onOrder={handleOrder} />
      <hr className="rule" />
      <Contacts />
      <hr className="rule" />
      <Vacancy />
      <Quote />
      <hr className="rule" />
      <CloseSection presetProduct={selectedProduct} />
      <Footer />
    </>
  );
}

export default App;
