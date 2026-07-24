export default function RequestBox({ selectedProject, onSubmit }) {
  return (
    <section className="request-panel">
      <div className="panel-header">
        <div>
          <p className="eyebrow">Why you fit</p>
          <h3>{selectedProject?.title ?? 'Select a project'}</h3>
        </div>
      </div>
      <textarea
        rows="6"
        placeholder="Share what makes you a strong fit for this collaboration..."
        defaultValue="I’d love to contribute with research, design thinking, and thoughtful execution."
      />
      <button type="button" className="primary-btn" onClick={onSubmit}>
        Send request
      </button>
    </section>
  )
}
