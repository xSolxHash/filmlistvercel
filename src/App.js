import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectIdea from './pages/ProjectIdea';
import Team from './pages/Team';

const App = () => {
    const [currentPage, setCurrentPage] = useState('home');

    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return <Home />;
            case 'idea':
                return <ProjectIdea />;
            case 'team':
                return <Team />;
            default:
                return <Home />;
        }
    };

    return (
        <div className="App">
            <Header 
                title="FilmList"
                currentPage={currentPage}
                onPageChange={setCurrentPage}
            />
            <main>
                {renderPage()}
            </main>
            <Footer />
        </div>
    );
};

export default App;