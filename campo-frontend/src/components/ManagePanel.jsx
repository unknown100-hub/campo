import StatusBadge from './StatusBadge'

export default function ManagePanel({ selectedProject, onDecision }) {
  const applicants = selectedProject?.applicants ?? []

  return (
    <section className="manage-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Owner review</p>
          <h3>{selectedProject?.title ?? 'No project selected'}</h3>
        </div>
      </div>
      {applicants.length === 0 ? (
        <p className="empty-state">No requests yet.</p>
      ) : (
        applicants.map((applicant) => (
          <div key={applicant.id} className="applicant-row">
            <div>
              <strong>{applicant.name}</strong>
              <p>{applicant.role}</p>
            </div>
            <div className="applicant-actions">
              <StatusBadge status={applicant.status} />
              <button type="button" onClick={() => onDecision(selectedProject.id, applicant.id, 'accepted')}>
                Accept
              </button>
              <button type="button" onClick={() => onDecision(selectedProject.id, applicant.id, 'rejected')}>
                Reject
              </button>
            </div>
          </div>
        ))
      )}
    </section>
  )
}
