import Avatar from './Avatar'
import Pill from './Pill'
import StatusBadge from './StatusBadge'

export default function ProjectCard({ project, isActive, onSelect, currentUser }) {
  const isOwner = project.owner.id === currentUser.id

  return (
    <button type="button" className={`project-card ${isActive ? 'active' : ''}`} onClick={() => onSelect(project.id)}>
      <div className="project-card-top">
        <div>
          <p className="eyebrow">{isOwner ? 'Your post' : 'Open collaboration'}</p>
          <h3>{project.title}</h3>
        </div>
        <StatusBadge status={project.status} />
      </div>
      <p className="project-description">{project.description}</p>
      <div className="pill-row">
        {project.skills.map((skill) => (
          <Pill key={skill} label={skill} />
        ))}
      </div>
      <div className="project-meta">
        <div className="meta-owner">
          <Avatar name={project.owner.name} initials={project.owner.initials} size={32} />
          <div>
            <strong>{project.owner.name}</strong>
            <p>{project.owner.role}</p>
          </div>
        </div>
        <span>{project.members} members</span>
      </div>
      <div className="meta-footer">
        <span>Updated {project.updatedAt}</span>
        <span>{project.applicants.length} requests</span>
      </div>
    </button>
  )
}
