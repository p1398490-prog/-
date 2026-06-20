const { useState } = React;

const modules = [
    { id: 1, name: 'Математика', emoji: '🔢', tasks: 12 },
    { id: 2, name: 'Русский язык', emoji: '📝', tasks: 15 },
    { id: 3, name: 'История', emoji: '🏛️', tasks: 10 },
    { id: 4, name: 'Физика', emoji: '⚡', tasks: 14 },
];

function App() {
    const [page, setPage] = useState('home');
    const [completed, setCompleted] = useState(() => {
        try {
            const saved = localStorage.getItem('learningProgress');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            return [];
        }
    });

    const persist = (items) => {
        localStorage.setItem('learningProgress', JSON.stringify(items));
    };

    const toggleModule = (moduleId) => {
        setCompleted((current) => {
            const next = current.includes(moduleId)
                ? current.filter((id) => id !== moduleId)
                : [...current, moduleId];
            persist(next);
            return next;
        });
    };

    const clearProgress = () => {
        setCompleted([]);
        persist([]);
    };

    return (
        <div>
            <Navbar page={page} setPage={setPage} />
            {page === 'home' && <HomePage onStart={() => setPage('courses')} />}
            {page === 'courses' && (
                <CoursesPage modules={modules} completed={completed} toggleModule={toggleModule} />
            )}
            {page === 'tips' && <TipsPage />}
            {page === 'progress' && (
                <ProgressPage modules={modules} completed={completed} clearProgress={clearProgress} />
            )}
        </div>
    );
}

function Navbar({ page, setPage }) {
    const items = [
        { key: 'home', label: 'Главная' },
        { key: 'courses', label: 'Курсы' },
        { key: 'tips', label: 'Советы' },
        { key: 'progress', label: 'Прогресс' },
    ];

    return (
        <nav className="navbar">
            <div className="nav-container">
                <h1 className="nav-logo">📚 Учебный Помощник</h1>
                <ul className="nav-menu">
                    {items.map((item) => (
                        <li key={item.key}>
                            <button
                                className={page === item.key ? 'active' : ''}
                                onClick={() => setPage(item.key)}
                            >
                                {item.label}
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}

function HomePage({ onStart }) {
    return (
        <div className="container">
            <div className="header">
                <h1>📚 Добро пожаловать!</h1>
                <p>Организуй свою учебу эффективно</p>
            </div>
            <div className="main-content">
                <div className="hero">
                    <h2>Начни учиться прямо сейчас</h2>
                    <p>Выбери интересующий тебя курс и начни подготовку</p>
                    <button className="btn-primary btn-large" onClick={onStart}>
                        Перейти к курсам →
                    </button>
                </div>
                <div className="features">
                    <div className="feature-card">
                        <span className="feature-icon">📖</span>
                        <h3>4 Курса</h3>
                        <p>Математика, Русский язык, История и Физика</p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">💡</span>
                        <h3>Полезные советы</h3>
                        <p>Рекомендации для эффективной учебы</p>
                    </div>
                    <div className="feature-card">
                        <span className="feature-icon">📊</span>
                        <h3>Отслеживание</h3>
                        <p>Следи за своим прогрессом в реальном времени</p>
                    </div>
                </div>
            </div>
            <div className="quote">
                "Образование - это самое мощное оружие, которое можно использовать, чтобы изменить мир." - Нельсон Мандела
            </div>
        </div>
    );
}

function CoursesPage({ modules, completed, toggleModule }) {
    return (
        <div className="container">
            <div className="header">
                <h1>📖 Наши Курсы</h1>
                <p>Выбери предмет для изучения</p>
            </div>
            <div className="courses-grid">
                {modules.map((module) => {
                    const isDone = completed.includes(module.id);
                    return (
                        <button
                            key={module.id}
                            className="course-card"
                            onClick={() => toggleModule(module.id)}
                            style={{
                                background: isDone ? '#e3f2fd' : 'white',
                                borderLeft: isDone ? '4px solid #4caf50' : 'none',
                            }}
                        >
                            <div className="course-emoji">{module.emoji}</div>
                            <h3>{module.name}</h3>
                            <p>Подготовка по предмету "{module.name}" для учебы.</p>
                            <div className="course-tasks">
                                {isDone ? '✓ Завершено' : `✓ ${module.tasks} задач в курсе`}
                            </div>
                        </button>
                    );
                })}
            </div>
            <div className="quote">
                "Каждый эксперт когда-то был новичком." - Нельсон Мандела
            </div>
        </div>
    );
}

function TipsPage() {
    const tips = [
        { icon: '⏱️', title: 'Техника Помидора', desc: 'Учитесь 25 минут, затем делайте 5-минутный перерыв. После 4 циклов - 15-минутный перерыв.' },
        { icon: '📚', title: 'Активное Чтение', desc: 'Не просто читайте. Задавайте вопросы, составляйте конспекты и схемы по материалу.' },
        { icon: '🔄', title: 'Повторение', desc: 'Повторяйте материал через день. Это укрепит долгосрочную память.' },
        { icon: '✍️', title: 'Практика', desc: 'Решайте как можно больше практических задач. Практика - ключ к мастерству.' },
        { icon: '😴', title: 'Хороший Сон', desc: 'Спите 7-8 часов в сутки. Мозг закрепляет знания во время сна.' },
        { icon: '🎯', title: 'Цель и План', desc: 'Ставьте четкие цели и планируйте свою учебу. Это повышает мотивацию.' },
    ];
    return (
        <div className="container">
            <div className="header">
                <h1>💡 Советы для Учебы</h1>
                <p>Проверенные методы эффективного обучения</p>
            </div>
            <div className="tips-section">
                {tips.map((tip, index) => (
                    <div key={index} className="tip-card">
                        <span className="tip-icon">{tip.icon}</span>
                        <h3>{tip.title}</h3>
                        <p>{tip.desc}</p>
                    </div>
                ))}
            </div>
            <div className="quote">
                "Успех - это 1% вдохновения и 99% упорной работы." - Томас Эдисон
            </div>
        </div>
    );
}

function ProgressPage({ modules, completed, clearProgress }) {
    const percent = Math.round((completed.length / modules.length) * 100);
    return (
        <div className="container">
            <div className="header">
                <h1>📊 Твой Прогресс</h1>
                <p>Отслеживай свои достижения</p>
            </div>
            <div className="progress-section">
                <div className="progress-card">
                    <h2>Общий прогресс</h2>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${percent}%` }}></div>
                    </div>
                    <p className="progress-text">{completed.length} из {modules.length} модулей ({percent}%)</p>
                </div>
                <div className="modules-progress">
                    {modules.map((module) => {
                        const isDone = completed.includes(module.id);
                        return (
                            <div key={module.id} className="module-progress">
                                <h4>{module.emoji} {module.name}</h4>
                                <div className="progress-bar">
                                    <div className="progress-fill" style={{ width: isDone ? '100%' : '0%' }}></div>
                                </div>
                                <p style={{ fontSize: '0.85em', color: '#666' }}>
                                    {isDone ? '100% завершено' : '0% завершено'}
                                </p>
                            </div>
                        );
                    })}
                </div>
                <div className="action-buttons">
                    <button className="btn-primary" onClick={clearProgress}>Сбросить прогресс</button>
                    <button className="btn-secondary" onClick={() => {
                        const text = `Результаты обучения:\n\nЗавершено: ${completed.length} из ${modules.length} модулей\nПрогресс: ${percent}%\n\nМодули:\n${modules.map((m) => `${m.emoji} ${m.name} - ${completed.includes(m.id) ? '✓ Завершено' : '○ В процессе'}`).join('\n')}`;
                        navigator.clipboard.writeText(text).then(() => alert('✓ Результаты скопированы в буфер обмена!'));
                    }}>Экспортировать результаты</button>
                </div>
            </div>
            <div className="quote">
                "Маленькие шаги приводят к больших достижениям." - Конфуций
            </div>
        </div>
    );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
