import React, { useState } from 'react';
import ProjectCard from '../components/ProjectCard';

const ProjectIdea = () => {
    const features = [
        "Curated film collections based on themes, directors, and cinematic movements",
        "Personalized watchlists with progress tracking",
        "Detailed film information including cast, crew, and critical reception",
        "Social features to share recommendations with friends",
        "Advanced filtering by genre, year, rating, and other criteria",
        "Integration with streaming availability across platforms"
    ];

    const description = "FilmList is designed for cinephiles, casual movie watchers, and film students who want a more intentional approach to discovering and tracking films. Our platform bridges the gap between comprehensive databases and personalized recommendation engines.";

    const [activeFAQ, setActiveFAQ] = useState(null);

    const toggleFAQ = (index) => {
        setActiveFAQ(activeFAQ === index ? null : index);
    };

    return (
        <div>
            <ProjectCard 
                title="FilmList: Curated Cinema Experience"
                description={description}
                features={features}
            />
            
            {/* FAQ Section */}
            <section className="faq-section">
                <h2>Frequently Asked Questions</h2>
                <div className="faq-item">
                    <button 
                        className={`faq-question ${activeFAQ === 0 ? 'active' : ''}`}
                        onClick={() => toggleFAQ(0)}
                    >
                        How is FilmList different from other movie apps?
                    </button>
                    <div className={`faq-answer ${activeFAQ === 0 ? 'active' : ''}`}>
                        <p>FilmList focuses on curated content and intentional discovery rather than algorithm-driven recommendations. We prioritize quality over popularity and help users explore cinema based on artistic merit, directorial styles, and thematic collections.</p>
                    </div>
                </div>
                
                <div className="faq-item">
                    <button 
                        className={`faq-question ${activeFAQ === 1 ? 'active' : ''}`}
                        onClick={() => toggleFAQ(1)}
                    >
                        Is FilmList free to use?
                    </button>
                    <div className={`faq-answer ${activeFAQ === 1 ? 'active' : ''}`}>
                        <p>Yes, FilmList is completely free for basic features. We believe everyone should have access to quality film discovery tools. Premium features may be introduced in the future for power users.</p>
                    </div>
                </div>
                
                <div className="faq-item">
                    <button 
                        className={`faq-question ${activeFAQ === 2 ? 'active' : ''}`}
                        onClick={() => toggleFAQ(2)}
                    >
                        Can I contribute to the film database?
                    </button>
                    <div className={`faq-answer ${activeFAQ === 2 ? 'active' : ''}`}>
                        <p>Currently, our film data comes from TMDb's extensive database. However, we're developing community features that will allow users to create and share their own curated collections and reviews.</p>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ProjectIdea;