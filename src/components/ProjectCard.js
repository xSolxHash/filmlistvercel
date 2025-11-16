import React, { useState } from 'react';

const ProjectCard = ({ title, description, features }) => {
    const [activeTab, setActiveTab] = useState('features');
    const [contentView, setContentView] = useState('problem');

    const problemContent = "With the overwhelming number of films available across multiple streaming platforms, film enthusiasts struggle to discover quality content that matches their specific tastes. Existing platforms often prioritize popular or algorithmically recommended content, making it difficult for users to find hidden gems or films that align with their unique cinematic preferences.";
    
    const solutionContent = "FilmList solves this by providing a curated cinema experience that combines comprehensive film data with intelligent discovery tools. Our platform uses thematic collections, director spotlights, and user-centric filtering to help film lovers discover movies that truly resonate with their tastes, moving beyond generic algorithms to meaningful cinematic exploration.";

    return (
        <section className="project-details">
            <h1>{title}</h1>
            
            {/* Content Switcher - Lab Requirement A */}
            <section className="content-switcher">
                <h2>Project Overview</h2>
                <div className="switch-buttons">
                    <button 
                        className={contentView === 'problem' ? 'switch-btn active' : 'switch-btn'}
                        onClick={() => setContentView('problem')}
                    >
                        View Problem
                    </button>
                    <button 
                        className={contentView === 'solution' ? 'switch-btn active' : 'switch-btn'}
                        onClick={() => setContentView('solution')}
                    >
                        View Solution
                    </button>
                </div>
                <div className="content-display">
                    <p>{contentView === 'problem' ? problemContent : solutionContent}</p>
                </div>
            </section>

            {/* Tabbed Interface - Lab Requirement B */}
            <section className="tabbed-interface">
                <h2>Project Details</h2>
                <div className="tabs">
                    <button 
                        className={activeTab === 'features' ? 'tab-btn active' : 'tab-btn'}
                        onClick={() => setActiveTab('features')}
                    >
                        Key Features
                    </button>
                    <button 
                        className={activeTab === 'audience' ? 'tab-btn active' : 'tab-btn'}
                        onClick={() => setActiveTab('audience')}
                    >
                        Target Audience
                    </button>
                    <button 
                        className={activeTab === 'technology' ? 'tab-btn active' : 'tab-btn'}
                        onClick={() => setActiveTab('technology')}
                    >
                        Technology Stack
                    </button>
                </div>
                
                <div className="tab-content">
                    <div className={activeTab === 'features' ? 'tab-pane active' : 'tab-pane'}>
                        {activeTab === 'features' && (
                            <ol>
                                {features.map((feature, index) => (
                                    <li key={index}>{feature}</li>
                                ))}
                            </ol>
                        )}
                    </div>
                    
                    <div className={activeTab === 'audience' ? 'tab-pane active' : 'tab-pane'}>
                        {activeTab === 'audience' && (
                            <>
                                <p>{description}</p>
                                <ul>
                                    <li><strong>Film Students:</strong> Academic researchers and cinema studies enthusiasts</li>
                                    <li><strong>Casual Viewers:</strong> People who want better recommendations than typical algorithms</li>
                                    <li><strong>Cinephiles:</strong> Hardcore film fans looking for hidden gems and classic cinema</li>
                                </ul>
                            </>
                        )}
                    </div>
                    
                    <div className={activeTab === 'technology' ? 'tab-pane active' : 'tab-pane'}>
                        {activeTab === 'technology' && (
                            <>
                                <p>The FilmList platform utilizes modern web technologies to deliver a seamless user experience:</p>
                                <ul>
                                    <li><strong>Frontend:</strong> HTML5, CSS3, Vanilla JavaScript</li>
                                    <li><strong>Data Source:</strong> The Movie Database (TMDb) API</li>
                                    <li><strong>Design:</strong> Responsive CSS Grid and Flexbox layouts</li>
                                    <li><strong>Interactivity:</strong> DOM manipulation and event handling</li>
                                </ul>
                            </>
                        )}
                    </div>
                </div>
            </section>
        </section>
    );
};

export default ProjectCard;