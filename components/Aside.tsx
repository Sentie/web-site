import * as React from 'react';

interface AsideProps {
    title: string;
    skills?: string[];
    children?: React.ReactNode;
}

const Aside: React.FC<AsideProps> = ({ title, skills, children }) => {
    const [filter, setFilter] = React.useState("");

    return (
        <aside>
            <h3>{title}</h3>

            {/* Додаємо поле введення, яке оновлює стан */}
            {skills && (
                <div style={{ marginBottom: '15px' }}>
                    <input
                        type="text"
                        placeholder="Пошук навички..."
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        style={{ width: '100%', padding: '5px' }}
                    />
                </div>
            )}

            {/* Фільтруємо список на льоту без querySelector */}
            {skills ? (
                <ul className="skills-list">
                    {skills
                        .filter(skill => skill.toLowerCase().includes(filter.toLowerCase()))
                        .map((skill, index) => (
                            <li key={index}>{skill}</li>
                        ))
                    }
                </ul>
            ) : (
                children
            )}
        </aside>
    );
};

export default Aside;
