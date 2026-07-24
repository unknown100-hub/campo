import Avatar from './Avatar'
import { currentUser } from '../data/constants'

export default function Header({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'discover', label: 'Discover' },
    { id: 'applied', label: 'Applied' },
    { id: 'manage', label: 'Manage' },
  ]

  return (
    <header className="dashboard-header">
      <div>
        <p className="eyebrow">Campus Connect</p>
        <h1>Project feed</h1>
        <p className="subtle">Find the right collaboration, pitch your fit, and keep momentum moving.</p>
      </div>
      <div className="header-actions">
        <nav className="tab-row" aria-label="Dashboard sections">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>
        <div className="header-user">
          <div>
            <strong>{currentUser.name}</strong>
            <p>{currentUser.role}</p>
          </div>
          <Avatar name={currentUser.name} initials={currentUser.initials} />
        </div>
      </div>
    </header>
  )
}
