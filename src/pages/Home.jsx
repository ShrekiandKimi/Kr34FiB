import React from 'react';

function Home() {
  return (
    <div>
      <article className="profile-header">
        <h1 className="profile-title">Информация об авторе</h1>
        <img 
          className="profile-photo" 
          src="/profile.png" 
          alt="Фото автора"
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
        <h2 className="profile-name">Иванов Виктор Сергеевич</h2>
        <p className="profile-group">ЭФБО-16-24</p>
      </article>
      
      <section className="about-me">
        <h2>Обо мне</h2>
        <p>Родился в Казани, люблю эчпочмаки. Студент, увлекаюсь веб-разработкой. Изучаю HTML, CSS и JavaScript. Люблю создавать красивые и функциональные сайты.</p>
      </section>
      
      <section className="skills-container">
        <h2>Мои навыки</h2>
        <div className="skills-grid">
          <div className="skill-tag skill-tag--primary">Быстро решать задачи</div>
          <div className="skill-tag skill-tag--secondary">Спокойно реагирую на сложные условия</div>
          <div className="skill-tag skill-tag--accent">Запоминаю всю структуру кода</div>
          <div className="skill-tag skill-tag--primary">Коммуникабелен</div>
        </div>
      </section>
      
      <section className="experience-section">
        <h2 className="section-title">Мой опыт работы</h2>
        <div className="experience-grid">
          <article className="experience-card">
            <h3 className="experience-title">Опыта не было</h3>
            <p className="experience-desc">Начинающий разработчик, готовый к новым вызовам и обучению.</p>
          </article>
          <article className="experience-card">
            <h3 className="experience-title">Учебные проекты</h3>
            <p className="experience-desc">Разработка веб-сайтов в рамках учебной программы.</p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default Home;