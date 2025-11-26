import React, { useState } from 'react';

function Practices() {
  const [practices, setPractices] = useState([
    {
      id: 1,
      title: "Практика 1: Основы HTML",
      description: "Изучение базовой структуры HTML-документа, семантических тегов и основных элементов разметки.",
      deadline: "25 января 2077 года",
      status: "completed",
      points: "10/10"
    },
    {
      id: 2,
      title: "Практика 2: Стилизация CSS",
      description: "Позиционирование: flexbox, grid. Работа с CSS переменными и современными подходами к верстке.",
      deadline: "1 февраля 2027",
      status: "in-progress",
      points: "-/-"
    },
    {
      id: 3,
      title: "Практика 3: JavaScript основы",
      description: "Изучение JavaScript: переменные, функции, события. Создание интерактивных элементов на странице.",
      deadline: "8 февраля 2077",
      status: "upcoming",
      points: "-/-"
    }
  ]);

  const updatePracticeStatus = (id, newStatus) => {
    setPractices(prev => prev.map(practice => 
      practice.id === id ? { ...practice, status: newStatus } : practice
    ));
  };

  const getStatusLabel = (status) => {
    switch(status) {
      case 'completed': return 'Завершено';
      case 'in-progress': return 'В процессе';
      case 'upcoming': return 'Предстоит';
      default: return status;
    }
  };

  return (
    <div>
      <h1 className="page-title">Практические задания</h1>
      
      <div className="practices-container">
        {practices.map(practice => (
          <article key={practice.id} className={`practice-card practice-card--${practice.status}`}>
            <div className="practice-card-header">
              <h2 className="practice-card-title">{practice.title}</h2>
              <span className={`practice-status practice-status--${practice.status}`}>
                {getStatusLabel(practice.status)}
              </span>
            </div>
            <p className="practice-card-desc">{practice.description}</p>
            <div className="practice-card-meta">
              <span className="practice-deadline">Срок сдачи: {practice.deadline}</span>
              <span className="practice-points">Баллы: {practice.points}</span>
            </div>
            <div className="practice-card-footer">
              <button 
                className="practice-view-details"
                onClick={() => {
                  const nextStatus = practice.status === 'completed' ? 'upcoming' : 
                                   practice.status === 'in-progress' ? 'completed' : 'in-progress';
                  updatePracticeStatus(practice.id, nextStatus);
                }}
                disabled={practice.status === 'upcoming'}
              >
                {practice.status === 'completed' ? 'Отметить невыполненным' :
                 practice.status === 'in-progress' ? 'Завершить' : 'Начать позже'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Practices;