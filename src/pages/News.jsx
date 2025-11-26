import React, { useState } from 'react';

function News() {
  const [news] = useState([
    {
      id: 1,
      title: "Начало семестра",
      date: "1 сентября 2025",
      category: "Учеба",
      content: "Начало учебного года! Пары до 19:30!!!! Урааа. Готовимся к новым вызовам и интересным проектам в области веб-разработки."
    },
    {
      id: 2,
      title: "Работа над контрольной",
      date: "22 сентября 2025",
      category: "Проекты",
      content: "Делаем контрошу по фронтенд разработке. Изучаем современные подходы к верстке, CSS Grid, Flexbox и семантическую разметку."
    },
    {
      id: 3,
      title: "Новые технологии в веб-разработке",
      date: "15 сентября 2025",
      category: "Технологии",
      content: "Изучаем современные фреймворки и инструменты для создания интерактивных пользовательских интерфейсов."
    }
  ]);

  const [expandedNews, setExpandedNews] = useState(null);

  const toggleNews = (id) => {
    setExpandedNews(expandedNews === id ? null : id);
  };

  return (
    <div>
      <h1 className="page-title">Новости</h1>
      
      <div className="news-container">
        {news.map(item => (
          <article key={item.id} className="news-card">
            <h2 className="news-card-title">{item.title}</h2>
            <div className="news-card-meta">
              <span className="news-date">Опубликовано: {item.date}</span>
              <span className="news-category">{item.category}</span>
            </div>
            <p className="news-card-text">
              {expandedNews === item.id ? item.content : `${item.content.substring(0, 100)}...`}
            </p>
            <div className="news-card-footer">
              <button 
                className="news-read-more"
                onClick={() => toggleNews(item.id)}
              >
                {expandedNews === item.id ? 'Свернуть' : 'Читать далее'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default News;