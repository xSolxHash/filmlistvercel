import React from 'react';
import TeamMember from '../components/TeamMember';

const Team = () => {
    const teamSkills = [
        "Frontend Development (HTML, CSS, JavaScript)",
        "The Movie Database (TMDb) API Integration",
        "Responsive Web Design",
        "DOM Manipulation and Event Handling",
        "Version Control with Git"
    ];

    return (
        <div>
            <section className="team-intro">
                <h1>Meet Our Team</h1>
                <p>Passionate about creating the ultimate film discovery platform.</p>
            </section>

            <section className="team-members">
                <TeamMember 
                    name="Andrei Nikolai Sialana"
                    role="Programmer"
                    description="Hello, I made this website as part of my web development coursework. I'm passionate about both cinema and technology, and FilmList represents the perfect intersection of these interests."
                    skills={teamSkills}
                />
            </section>
        </div>
    );
};

export default Team;