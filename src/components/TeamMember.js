import React from 'react';

const TeamMember = ({ name, role, description, skills }) => {
    return (
        <article className="team-member">
            <div className="member-image">
                <img src="/pfp.jpg" alt={name} />
            </div>
            <h3>{name}</h3>
            <p className="role">{role}</p>
            <p>{description}</p>
            <div className="skills">
                <h4>Tools & Technologies Used:</h4>
                <ul>
                    {skills.map((skill, index) => (
                        <li key={index}>{skill}</li>
                    ))}
                </ul>
            </div>
        </article>
    );
};

export default TeamMember;