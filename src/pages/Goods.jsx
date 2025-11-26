import React, { useState } from 'react';

function Goods() {
  const [cart, setCart] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      name: "Веб-разработка",
      description: "Создание современных адаптивных сайтов с использованием HTML5, CSS3 и JavaScript",
      price: "от 10 000 000 руб.",
      features: ["Адаптивный дизайн", "SEO оптимизация", "Техподдержка"],
      emoji: "💻"
    },
    {
      id: 2,
      name: "Консультации",
      description: "Помощь в изучении программирования и веб-разработки для начинающих",
      price: "1 500 000 руб./час",
      features: ["Индивидуальный подход", "Практические задания", "Поддержка 24/7"],
      emoji: "🎓",
      featured: true
    },
    {
      id: 3,
      name: "Дизайн макетов",
      description: "Разработка UI/UX дизайна для веб-сайтов и мобильных приложений",
      price: "от 5 000 000 руб.",
      features: ["User Experience", "Прототипирование", "Адаптивный дизайн"],
      emoji: "🎨"
    }
  ];

  const addToCart = (product) => {
    setCart(prev => [...prev, product]);
    setSelectedProduct(product);
    setShowModal(true);
  };

  const getCartCount = () => cart.length;

  return (
    <div>
      <h1 className="page-title">Товары и услуги</h1>
      
      <div className="cart-indicator">
        🛒 Корзина: {getCartCount()} товаров
      </div>
      
      <div className="products-grid">
        {products.map(product => (
          <article 
            key={product.id} 
            className={`product-card ${product.featured ? 'product-card--featured' : ''}`}
          >
            <div className="product-image-container">
              <div className="product-image-placeholder">{product.emoji}</div>
            </div>
            <h3 className="product-card-title">{product.name}</h3>
            <p className="product-card-desc">{product.description}</p>
            <div className="product-features">
              {product.features.map((feature, index) => (
                <span key={index} className="product-feature-tag">{feature}</span>
              ))}
            </div>
            <span className="product-price">{product.price}</span>
            <button 
              className="product-button"
              onClick={() => addToCart(product)}
            >
              Заказать
            </button>
          </article>
        ))}
      </div>

      {/* Модальное окно */}
      {showModal && selectedProduct && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Заказ услуги</h2>
              <button className="close-button" onClick={() => setShowModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <p>Вы выбрали: <strong>{selectedProduct.name}</strong></p>
              <p>Цена: {selectedProduct.price}</p>
              <p>Для оформления заказа перейдите на страницу "Контакты" и заполните форму обратной связи.</p>
            </div>
            <div className="modal-footer">
              <button 
                className="btn-primary"
                onClick={() => {
                  setShowModal(false);
                  // В реальном приложении здесь была бы навигация на страницу контактов
                  alert('Перейдите на страницу "Контакты" для оформления заказа');
                }}
              >
                Перейти к оформлению
              </button>
              <button 
                className="btn-secondary"
                onClick={() => setShowModal(false)}
              >
                Закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Goods;