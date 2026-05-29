import * as React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ProjectCard from './components/ProjectCard';
import './style.css';

function App() {
    const [showSkills, setShowSkills] = React.useState(true);

    return (
        <Router>
            <Header />
            <div className="container">
                <main>
                    <Routes>
                        <Route path="/" element={
                            <section>
                                {/* Фото тепер всередині головної сторінки */}
                                <div className="profile-photo">
                                    <img
                                        src="/images/photo.jpg"
                                        alt="Моє фото"
                                        style={{ width: '200px', borderRadius: '10px', marginTop: '10px' }}
                                    />
                                </div>

                                <h2>Про мене</h2>
                                <p>Я почав вивчати веб-розробку у 2024 році.</p>

                                <h2>Проєкти</h2>
                                <ProjectCard
                                    title="Сайт-візитка"
                                    description="Мій перший проєкт на HTML."
                                    link="#"
                                    image="/images/photo.jpg"
                                />
                            </section>
                        } />
                        <Route path="/contacts" element={
                            <section>
                                <h2>Контакти</h2>
                                <p>Email: j.hrytsjuk.zk41.fbmi28@lll.kpi.ua</p>
                                <p>Телефон: +380 98 511 47 86</p>
                            </section>
                        } />
                    </Routes>
                </main>

                <aside>
                    <h3>Навички</h3>
                    <button onClick={() => setShowSkills(!showSkills)}>
                        {showSkills ? "Сховати" : "Показати"}
                    </button>
                    {showSkills && (
                        <ul className="skills-list">
                            <li>HTML5 & CSS3</li>
                            <li>TypeScript</li>
                            <li>React</li>
                        </ul>
                    )}
                </aside>
            </div>
        </Router>
    );
}

export default App;
