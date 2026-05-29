import * as React from 'react';

interface ProjectProps {
    title: string;
    description: string;
    link: string;
    image?: string;
}

const ProjectCard: React.FC<ProjectProps> = ({ title, description, link, image }) => {
    return (
        <article className="project-card" style={{ marginBottom: '20px' }}>
            <h3>{title}</h3>
            <p>{description} <a href={link}>Посилання на код</a>.</p>

            {/* Якщо image передано, показуємо картинку */}
            {image && (
                <img
                    src={image}
                    alt={`Прев'ю проєкту ${title}`}
                    style={{ width: '300px', display: 'block', marginTop: '10px', borderRadius: '5px' }}
                />
            )}
        </article>
    );
};

export default ProjectCard;
