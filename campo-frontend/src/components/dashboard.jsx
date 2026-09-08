import { useEffect, useMemo, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import {
  Pin,
  Search,
  Plus,
  BookOpen,
  Sparkles,
  Clock,
  X,
  ChevronRight,
  Inbox,
  MessageSquare,
  ThumbsUp,
  ThumbsDown,
  Check,
} from 'lucide-react'

const SKILL_COLORS = {
  'Data Analysis': '#7C9473',
  'UI Design': '#C97B63',
  Writing: '#5B6B82',
  Python: '#E8A33D',
  Research: '#7C9473',
  'Video Editing': '#C97B63',
  'Public Speaking': '#5B6B82',
  Excel: '#E8A33D',
  Marketing: '#7C9473',
  Statistics: '#C97B63',
  Scheduling: '#7C9473',
}

const skillColor = (skill) => SKILL_COLORS[skill] || '#5B6B82'

const ME = {
  id: 'me',
  name: 'Jordan A.',
  initials: 'JA',
  bio: 'Junior, Computer Science. Into data viz and bad puns.',
  skills: ['Python', 'Data Analysis', 'UI Design'],
}

const SEED_PROJECTS = [
  {
    id: 1,
    course: 'MKT 301',
    kind: 'Assignment',
    title: 'Consumer behavior survey needs analysis',
    body: 'Ran a 200-response survey on Gen Z spending habits. Need someone comfortable in Excel or Python to help pull out the patterns before Thursday.',
    skills: ['Data Analysis', 'Excel'],
    spotsTotal: 3,
    due: 'Due in 3 days',
    owner: { id: 'amara', name: 'Amara O.', initials: 'AO' },
    accepted: [{ id: 'amara', initials: 'AO' }],
    requests: [],
  },
  {
    id: 2,
    course: 'CS 240',
    kind: 'Project',
    title: 'Building a campus food-truck locator app',
    body: 'Weekend project — react native app that tracks where the food trucks park each day. Have the backend half done, need someone who likes UI work.',
    skills: ['UI Design', 'Python'],
    spotsTotal: 3,
    due: 'Ongoing',
    owner: { id: 'devon', name: 'Devon K.', initials: 'DK' },
    accepted: [{ id: 'devon', initials: 'DK' }, { id: 'rs', initials: 'RS' }],
    requests: [],
  },
  {
    id: 3,
    course: 'ENG 110',
    kind: 'Assignment',
    title: 'Peer review partner for argumentative essay',
    body: 'Looking to trade drafts on our persuasive essays before the Friday deadline. Prefer someone also taking a writing-heavy course this term.',
    skills: ['Writing'],
    spotsTotal: 1,
    due: 'Due in 2 days',
    owner: { id: 'priya', name: 'Priya N.', initials: 'PN' },
    accepted: [],
    requests: [],
  },
  {
    id: 7,
    course: 'CS 305',
    kind: 'Project',
    title: 'Peer-tutoring scheduler for the CS department',
    body: 'Building a small scheduling tool so tutors and students can book drop-in slots without a spreadsheet. Backend\'s mine, need help on the calendar UI and someone to test with real students.',
    skills: ['UI Design', 'Scheduling'],
    spotsTotal: 2,
    due: 'Ongoing',
    owner: ME,
    accepted: [],
    requests: [
      { id: 'r1', name: 'Sam R.', initials: 'SR', message: 'I built a booking calendar for a hackathon last spring, happy to share the repo.', status: 'pending' },
      { id: 'r2', name: 'Tolu B.', initials: 'TB', message: 'I\'m a tutor myself so I can help test it with real use cases.', status: 'pending' },
      { id: 'r3', name: 'Wei C.', initials: 'WC', message: '', status: 'pending' },
    ],
  },
  {
    id: 4,
    course: 'STAT 210',
    kind: 'Assignment',
    title: 'Group problem set — regression unit',
    body: 'Our group of three is one short. Problem set 6 covers multiple regression, due Monday. Bring a calculator and patience.',
    skills: ['Statistics'],
    spotsTotal: 4,
    due: 'Due in 5 days',
    owner: { id: 'marcus', name: 'Marcus T.', initials: 'MT' },
    accepted: [{ id: 'marcus', initials: 'MT' }, { id: 'jl', initials: 'JL' }, { id: 'sw', initials: 'SW' }],
    requests: [],
  },
  {
    id: 5,
    course: 'COMM 220',
    kind: 'Project',
    title: 'Short documentary on campus sustainability',
    body: 'Filming interviews around the dining halls next week. Need a co-editor who knows Premiere or DaVinci and can turn footage around fast.',
    skills: ['Video Editing'],
    spotsTotal: 1,
    due: 'Ongoing',
    owner: { id: 'lena', name: 'Lena F.', initials: 'LF' },
    accepted: [],
    requests: [],
  },
]

function Avatar({ initials, size = 28 }) {
  return (
    <div style={{
      width: size,
      height: size,
      borderRadius: '50%',
      background: '#1B2A4A',
      color: '#F7F5F0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: size * 0.38,
      fontWeight: 600,
      fontFamily: 'Fraunces, serif',
      border: '2px solid #F7F5F0',
      flexShrink: 0,
    }}>
      {initials}
    </div>
  )
}

function Pill({ children, color }) {
  return (
    <span style={{
      fontFamily: 'JetBrains Mono, monospace',
      fontSize: 11,
      letterSpacing: '0.02em',
      padding: '3px 9px',
      borderRadius: 999,
      background: color + '20',
      color,
      border: `1px solid ${color}55`,
      whiteSpace: 'nowrap',
    }}>
      {children}
    </span>
  )
}

function StatusBadge({ status }) {
  const map = {
    pending: { bg: '#E8A33D22', fg: '#B87A1E', label: 'Request pending' },
    accepted: { bg: '#7C947322', fg: '#5E7357', label: "You're in" },
    rejected: { bg: '#8B95A622', fg: '#5B6B82', label: 'Not selected' },
  }
  const s = map[status]
  return (
    <span style={{
      fontSize: 12,
      fontWeight: 700,
      padding: '6px 13px',
      borderRadius: 999,
      background: s.bg,
      color: s.fg,
      fontFamily: 'Inter, sans-serif',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
    }}>
      {status === 'accepted' && <Check size={13} />}
      {s.label}
    </span>
  )
}

function RequestBox({ onCancel, onSend }) {
  const [message, setMessage] = useState('')
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: '100%' }}>
      <textarea
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Optional: say why you'd be a good fit..."
        rows={2}
        style={{
          width: '100%',
          boxSizing: 'border-box',
          padding: '8px 10px',
          borderRadius: 4,
          border: '1px solid #E4DFD1',
          fontSize: 13,
          fontFamily: 'Inter, sans-serif',
          resize: 'vertical',
          outline: 'none',
          background: '#FFFDF8',
        }}
      />
      <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
        <button onClick={onCancel} style={{
          fontSize: 12,
          padding: '6px 12px',
          borderRadius: 999,
          border: '1px solid #E4DFD1',
          background: 'transparent',
          color: '#5B6B82',
          cursor: 'pointer',
          fontWeight: 600,
        }}>
          Cancel
        </button>
        <button onClick={() => onSend(message)} style={{
          fontSize: 12,
          padding: '6px 14px',
          borderRadius: 999,
          border: 'none',
          background: '#1B2A4A',
          color: '#F7F5F0',
          cursor: 'pointer',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: 5,
        }}>
          Send request <ChevronRight size={12} />
        </button>
      </div>
    </div>
  )
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000'

function ChatPanel({ user }) {
  const roomId = 'general'
  const socketRef = useRef(null)
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const [status, setStatus] = useState('Connecting…')

  useEffect(() => {
    let active = true
    fetch(`${API_URL}/messages/${roomId}`, { headers: { Authorization: `Bearer ${user.token}` } })
      .then(async (response) => {
        const data = await response.json()
        if (!response.ok) throw new Error(data.message || 'Unable to load messages.')
        if (active) setMessages(data.messages || [])
      })
      .catch((error) => active && setStatus(error.message))

    const socket = io(SOCKET_URL, { auth: { token: user.token } })
    socketRef.current = socket
    socket.on('connect', () => {
      socket.emit('chat:join', { roomId }, (result) => {
        if (active) setStatus(result.ok ? 'Connected' : result.message)
      })
    })
    socket.on('connect_error', () => active && setStatus('Chat server is unavailable.'))
    socket.on('chat:message', (message) => {
      if (message.roomId === roomId && active) {
        setMessages((current) => current.some((item) => item._id === message._id) ? current : [...current, message])
      }
    })

    return () => {
      active = false
      socket.disconnect()
    }
  }, [roomId, user.token])

  function sendMessage(event) {
    event.preventDefault()
    const trimmed = text.trim()
    if (!trimmed || !socketRef.current?.connected) return

    socketRef.current.emit('chat:send', { roomId, text: trimmed }, (result) => {
      if (!result.ok) setStatus(result.message)
    })
    setText('')
  }

  return (
    <section style={{ maxWidth: 720, margin: '0 auto', background: '#FFFDF8', border: '1px solid #E4DFD1', borderRadius: 8, overflow: 'hidden', boxShadow: '0 12px 30px -18px rgba(27,42,74,0.3)' }}>
      <header style={{ padding: '18px 20px', background: '#1B2A4A', color: '#F7F5F0', display: 'flex', justifyContent: 'space-between', gap: 12 }}>
        <div><h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 22, margin: 0 }}>Community chat</h1><span style={{ fontSize: 12, color: '#B8C0D0' }}>General room</span></div>
        <span style={{ alignSelf: 'center', fontSize: 12, color: status === 'Connected' ? '#A9C59E' : '#E8A33D' }}>{status}</span>
      </header>
      <div style={{ height: 360, overflowY: 'auto', padding: 18, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {messages.length === 0 && <p style={{ color: '#8B95A6', textAlign: 'center', margin: 'auto' }}>No messages yet. Start the conversation.</p>}
        {messages.map((message) => {
          const mine = String(message.sender?._id || message.sender) === String(user.id)
          return <div key={message._id} style={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: '75%' }}>
            <div style={{ fontSize: 11, color: '#8B95A6', marginBottom: 3 }}>{mine ? 'You' : message.sender?.name || 'Campus member'}</div>
            <div style={{ background: mine ? '#1B2A4A' : '#F0EDE5', color: mine ? '#FFFDF8' : '#1B2A4A', padding: '9px 12px', borderRadius: 12, lineHeight: 1.4 }}>{message.text}</div>
          </div>
        })}
      </div>
      <form onSubmit={sendMessage} style={{ display: 'flex', gap: 8, padding: 14, borderTop: '1px solid #E4DFD1' }}>
        <input value={text} onChange={(event) => setText(event.target.value)} maxLength={2000} placeholder="Write a message…" style={{ flex: 1, border: '1px solid #E4DFD1', borderRadius: 999, padding: '10px 14px', fontSize: 14, outline: 'none' }} />
        <button type="submit" disabled={!text.trim() || status !== 'Connected'} style={{ border: 'none', borderRadius: 999, padding: '10px 16px', background: '#E8A33D', color: '#1B2A4A', fontWeight: 700, cursor: 'pointer' }}>Send</button>
      </form>
    </section>
  )
}

function ProjectCard({ project, myStatus, onSendRequest, onManage }) {
  const [requesting, setRequesting] = useState(false)
  const isOwner = project.owner.id === ME.id
  const acceptedCount = project.accepted.length
  const spotsLeft = project.spotsTotal - acceptedCount
  const full = spotsLeft <= 0
  const pendingCount = project.requests.filter((request) => request.status === 'pending').length

  return (
    <div style={{
      background: '#FFFDF8',
      border: '1px solid #E4DFD1',
      borderRadius: 4,
      padding: '20px 20px 16px',
      position: 'relative',
      boxShadow: '0 1px 0 rgba(27,42,74,0.03), 0 8px 20px -14px rgba(27,42,74,0.25)',
      transform: project.id % 2 === 0 ? 'rotate(-0.3deg)' : 'rotate(0.3deg)',
    }}>
      <div style={{ position: 'absolute', top: -9, left: '50%', transform: 'translateX(-50%)' }}>
        <Pin size={18} color="#C97B63" fill="#C97B63" style={{ transform: 'rotate(15deg)' }} />
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#1B2A4A', fontWeight: 700, letterSpacing: '0.03em' }}>
          {project.course}
        </span>
        <span style={{
          fontSize: 10,
          fontFamily: 'JetBrains Mono, monospace',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
          color: project.kind === 'Assignment' ? '#C97B63' : '#7C9473',
          fontWeight: 700,
        }}>
          {project.kind}
        </span>
      </div>

      <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 19, fontWeight: 600, color: '#1B2A4A', margin: '0 0 8px', lineHeight: 1.25 }}>
        {project.title}
      </h3>
      <p style={{ fontSize: 14, color: '#4A5568', lineHeight: 1.5, margin: '0 0 14px' }}>{project.body}</p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
        {project.skills.map((skill) => <Pill key={skill} color={skillColor(skill)}>{skill}</Pill>)}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <div style={{ display: 'flex' }}>
            <Avatar initials={project.owner.initials} size={26} />
            {project.accepted.filter((member) => member.id !== project.owner.id).slice(0, 2).map((member, index) => (
              <div key={index} style={{ marginLeft: -8 }}><Avatar initials={member.initials} size={26} /></div>
            ))}
          </div>
          <span style={{ fontSize: 12, color: '#8B95A6', fontFamily: 'JetBrains Mono, monospace' }}>
            {full ? 'full' : `${spotsLeft} spot${spotsLeft === 1 ? '' : 's'} left`}
          </span>
        </div>

        {isOwner ? (
          <button onClick={() => onManage(project.id)} style={{
            display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600,
            padding: '6px 14px', borderRadius: 999, border: '1px solid #1B2A4A', cursor: 'pointer',
            background: pendingCount > 0 ? '#E8A33D' : 'transparent',
            color: '#1B2A4A',
          }}>
            <Inbox size={13} />
            Manage {pendingCount > 0 && `(${pendingCount})`}
          </button>
        ) : myStatus ? (
          <StatusBadge status={myStatus} />
        ) : requesting ? (
          <div style={{ width: '100%', marginTop: 4 }}>
            <RequestBox onCancel={() => setRequesting(false)} onSend={(message) => { onSendRequest(project.id, message); setRequesting(false) }} />
          </div>
        ) : full ? (
          <span style={{ fontSize: 12, color: '#8B95A6', fontWeight: 600, padding: '6px 12px' }}>Full</span>
        ) : (
          <button onClick={() => setRequesting(true)} style={{
            display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontWeight: 600,
            padding: '6px 14px', borderRadius: 999, border: 'none', cursor: 'pointer',
            background: '#1B2A4A', color: '#F7F5F0',
          }}>
            Request to join <ChevronRight size={13} />
          </button>
        )}
      </div>

      <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px dashed #E4DFD1', display: 'flex', alignItems: 'center', gap: 5 }}>
        <Clock size={12} color="#8B95A6" />
        <span style={{ fontSize: 11, color: '#8B95A6', fontFamily: 'JetBrains Mono, monospace' }}>{project.due}</span>
        <span style={{ fontSize: 11, color: '#8B95A6', marginLeft: 'auto' }}>posted by {isOwner ? 'you' : project.owner.name}</span>
      </div>
    </div>
  )
}

function ManagePanel({ project, onDecide, onClose }) {
  const pending = project.requests.filter((request) => request.status === 'pending')
  const decided = project.requests.filter((request) => request.status !== 'pending')
  const spotsLeft = project.spotsTotal - project.accepted.length
  const full = spotsLeft <= 0

  return (
    <div style={{
      background: '#FFFDF8',
      border: '1px solid #E4DFD1',
      borderRadius: 4,
      padding: 24,
      maxWidth: 620,
      margin: '0 auto',
      boxShadow: '0 12px 30px -18px rgba(27,42,74,0.3)',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
        <div>
          <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: '#8B95A6', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Managing requests for
          </span>
          <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 21, color: '#1B2A4A', margin: '2px 0 0' }}>{project.title}</h2>
        </div>
        <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8B95A6' }}>
          <X size={20} />
        </button>
      </div>

      <p style={{ fontSize: 12, color: '#8B95A6', margin: '10px 0 20px', fontFamily: 'JetBrains Mono, monospace' }}>
        {full ? 'All spots filled' : `${spotsLeft} spot${spotsLeft === 1 ? '' : 's'} left`} · {project.accepted.length}/{project.spotsTotal} accepted
      </p>

      <h4 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#5B6B82', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>
        Pending ({pending.length})
      </h4>
      {pending.length === 0 && <p style={{ fontSize: 13, color: '#8B95A6', fontStyle: 'italic', marginBottom: 20 }}>No open requests right now.</p>}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
        {pending.map((request) => (
          <div key={request.id} style={{
            display: 'flex', gap: 12, alignItems: 'flex-start', padding: '12px 14px',
            border: '1px solid #E4DFD1', borderRadius: 4, background: '#FFFFFF',
          }}>
            <Avatar initials={request.initials} size={32} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: '#1B2A4A' }}>{request.name}</div>
              {request.message ? (
                <p style={{ fontSize: 13, color: '#5B6B82', margin: '4px 0 0', display: 'flex', gap: 5, alignItems: 'flex-start' }}>
                  <MessageSquare size={12} style={{ marginTop: 3, flexShrink: 0 }} color="#8B95A6" />
                  {request.message}
                </p>
              ) : (
                <p style={{ fontSize: 12, color: '#8B95A6', fontStyle: 'italic', margin: '4px 0 0' }}>No message included</p>
              )}
            </div>
            <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
              <button
                onClick={() => onDecide(project.id, request.id, 'accepted')}
                disabled={full}
                title={full ? 'No spots left' : 'Accept'}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600,
                  padding: '6px 11px', borderRadius: 999, border: 'none', cursor: full ? 'default' : 'pointer',
                  background: full ? '#E4DFD1' : '#7C9473', color: full ? '#8B95A6' : '#FFFDF8',
                }}
              >
                <ThumbsUp size={12} /> Accept
              </button>
              <button
                onClick={() => onDecide(project.id, request.id, 'rejected')}
                style={{
                  display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600,
                  padding: '6px 11px', borderRadius: 999, border: '1px solid #E4DFD1', cursor: 'pointer',
                  background: 'transparent', color: '#5B6B82',
                }}
              >
                <ThumbsDown size={12} /> Reject
              </button>
            </div>
          </div>
        ))}
      </div>

      {decided.length > 0 && (
        <>
          <h4 style={{ fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#5B6B82', fontFamily: 'JetBrains Mono, monospace', marginBottom: 10 }}>
            Decided
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {decided.map((request) => (
              <div key={request.id} style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '8px 14px', border: '1px solid #E4DFD1', borderRadius: 4, background: '#FFFFFF',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar initials={request.initials} size={26} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: '#1B2A4A' }}>{request.name}</span>
                </div>
                <StatusBadge status={request.status} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default function CampusConnectPrototype({ user }) {
  const [projects, setProjects] = useState(SEED_PROJECTS)
  const [myRequestStatus, setMyRequestStatus] = useState({})
  const [tab, setTab] = useState('feed')
  const [query, setQuery] = useState('')
  const [filterKind, setFilterKind] = useState('All')
  const [managingId, setManagingId] = useState(null)
  const [postForm, setPostForm] = useState({
    course: '',
    kind: 'Project',
    title: '',
    body: '',
    skills: '',
    due: '',
    spotsTotal: '2',
  })

  const sendRequest = (projectId, message) => {
    setMyRequestStatus((prev) => ({ ...prev, [projectId]: 'pending' }))
    setProjects((prev) => prev.map((project) => project.id === projectId
      ? { ...project, requests: [...project.requests, { id: `me-${Date.now()}`, name: ME.name, initials: ME.initials, message, status: 'pending' }] }
      : project))
  }

  const decide = (projectId, requestId, status) => {
    setProjects((prev) => prev.map((project) => {
      if (project.id !== projectId) return project
      const updatedRequests = project.requests.map((request) => request.id === requestId ? { ...request, status } : request)
      const request = project.requests.find((item) => item.id === requestId)
      const accepted = status === 'accepted' && request
        ? [...project.accepted, { id: request.id, initials: request.initials }]
        : project.accepted
      return { ...project, requests: updatedRequests, accepted }
    }))
  }

  const handleCreatePost = (event) => {
    event.preventDefault()

    const course = postForm.course.trim()
    const title = postForm.title.trim()
    const body = postForm.body.trim()

    if (!course || !title || !body) return

    const newProject = {
      id: Date.now(),
      course,
      kind: postForm.kind,
      title,
      body,
      skills: postForm.skills
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean),
      spotsTotal: Number(postForm.spotsTotal) || 1,
      due: postForm.due.trim() || 'Open',
      owner: ME,
      accepted: [{ id: ME.id, initials: ME.initials }],
      requests: [],
    }

    setProjects((prev) => [newProject, ...prev])
    setPostForm({
      course: '',
      kind: 'Project',
      title: '',
      body: '',
      skills: '',
      due: '',
      spotsTotal: '2',
    })
    setTab('feed')
  }

  const managingProject = projects.find((project) => project.id === managingId)

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesQuery = query.trim() === '' ||
        project.title.toLowerCase().includes(query.toLowerCase()) ||
        project.skills.some((skill) => skill.toLowerCase().includes(query.toLowerCase())) ||
        project.course.toLowerCase().includes(query.toLowerCase())
      const matchesKind = filterKind === 'All' || project.kind === filterKind
      return matchesQuery && matchesKind
    })
  }, [projects, query, filterKind])

  return (
    <div style={{
      fontFamily: 'Inter, sans-serif',
      background: '#F7F5F0',
      minHeight: '100vh',
      backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(27,42,74,0.06) 1px, transparent 0)',
      backgroundSize: '22px 22px',
    }}>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet" />

      <div style={{ background: '#1B2A4A', padding: '0 24px', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', alignItems: 'center', gap: 24, height: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ background: '#E8A33D', borderRadius: 5, width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <BookOpen size={17} color="#1B2A4A" />
            </div>
            <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: 19, color: '#F7F5F0' }}>Campus Connect</span>
          </div>
          <nav style={{ display: 'flex', gap: 4, marginLeft: 12 }}>
            {[{ id: 'feed', label: 'Board' }, { id: 'post', label: 'Post' }, { id: 'chat', label: 'Chat' }].map((tabOption) => (
              <button key={tabOption.id} onClick={() => setTab(tabOption.id)} style={{
                background: tab === tabOption.id ? 'rgba(232,163,61,0.18)' : 'transparent',
                color: tab === tabOption.id ? '#E8A33D' : '#B8C0D0', border: 'none', padding: '7px 14px',
                borderRadius: 999, fontSize: 13, fontWeight: 600, cursor: 'pointer',
              }}>
                {tabOption.label}
              </button>
            ))}
          </nav>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 14 }}>
            <Avatar initials={ME.initials} size={30} />
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: '0 auto', padding: '28px 24px 60px' }}>
        {managingProject ? (
          <ManagePanel project={managingProject} onDecide={decide} onClose={() => setManagingId(null)} />
        ) : tab === 'feed' ? (
          <>
            <div style={{ marginBottom: 22 }}>
              <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 30, color: '#1B2A4A', margin: '0 0 4px', fontWeight: 600 }}>The board</h1>
              <p style={{ fontSize: 14, color: '#5B6B82', margin: '0 0 18px' }}>
                Requests to join now need the poster\'s approval — try requesting to join someone else\'s post, or manage requests on your own (the CS 305 tutoring post).
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <div style={{ position: 'relative', flex: '1 1 260px' }}>
                  <Search size={15} color="#8B95A6" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)' }} />
                  <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by skill, course, or keyword..." style={{
                    width: '100%', padding: '9px 12px 9px 34px', borderRadius: 999, border: '1px solid #E4DFD1',
                    background: '#FFFDF8', fontSize: 13, outline: 'none', boxSizing: 'border-box',
                  }} />
                </div>
                {['All', 'Assignment', 'Project'].map((kind) => (
                  <button key={kind} onClick={() => setFilterKind(kind)} style={{
                    padding: '9px 16px', borderRadius: 999, border: `1px solid ${filterKind === kind ? '#1B2A4A' : '#E4DFD1'}`,
                    background: filterKind === kind ? '#1B2A4A' : '#FFFDF8', color: filterKind === kind ? '#F7F5F0' : '#5B6B82',
                    fontSize: 13, fontWeight: 600, cursor: 'pointer',
                  }}>
                    {kind}
                  </button>
                ))}
                <button onClick={() => setTab('post')} style={{
                  display: 'flex', alignItems: 'center', gap: 6, padding: '9px 16px', borderRadius: 999,
                  border: 'none', background: '#E8A33D', color: '#1B2A4A', fontSize: 13, fontWeight: 700, cursor: 'pointer',
                }}>
                  <Plus size={14} /> New post
                </button>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '60px 0', color: '#8B95A6' }}>
                <Sparkles size={24} style={{ marginBottom: 10 }} />
                <p style={{ fontSize: 14 }}>Nothing matches that search. Try a different skill or course code.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 22, paddingTop: 6 }}>
                {filtered.map((project) => (
                  <ProjectCard key={project.id} project={project} myStatus={myRequestStatus[project.id]} onSendRequest={sendRequest} onManage={setManagingId} />
                ))}
              </div>
            )}
          </>
        ) : tab === 'chat' ? (
          <ChatPanel user={user} />
        ) : (
          <form onSubmit={handleCreatePost} style={{ background: '#FFFDF8', border: '1px solid #E4DFD1', borderRadius: 8, padding: 24, maxWidth: 640, margin: '0 auto', boxShadow: '0 12px 30px -18px rgba(27,42,74,0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12, marginBottom: 18 }}>
              <div>
                <span style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', color: '#8B95A6', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Create a new post</span>
                <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 24, color: '#1B2A4A', margin: '4px 0 0' }}>What do you need help with?</h2>
              </div>
              <button type="button" onClick={() => setTab('feed')} style={{ border: '1px solid #E4DFD1', background: 'transparent', color: '#5B6B82', borderRadius: 999, padding: '7px 12px', cursor: 'pointer', fontWeight: 600 }}>
                Cancel
              </button>
            </div>

            <div style={{ display: 'grid', gap: 14 }}>
              <div style={{ display: 'grid', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#1B2A4A' }} htmlFor="course">Course</label>
                <input id="course" required value={postForm.course} onChange={(event) => setPostForm((prev) => ({ ...prev, course: event.target.value }))} placeholder="e.g. CS 305" style={{ padding: '9px 12px', borderRadius: 6, border: '1px solid #E4DFD1', fontSize: 14, outline: 'none' }} />
              </div>

              <div style={{ display: 'grid', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#1B2A4A' }} htmlFor="kind">Type</label>
                <select id="kind" value={postForm.kind} onChange={(event) => setPostForm((prev) => ({ ...prev, kind: event.target.value }))} style={{ padding: '9px 12px', borderRadius: 6, border: '1px solid #E4DFD1', fontSize: 14, outline: 'none' }}>
                  <option value="Project">Project</option>
                  <option value="Assignment">Assignment</option>
                </select>
              </div>

              <div style={{ display: 'grid', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#1B2A4A' }} htmlFor="title">Title</label>
                <input id="title" required value={postForm.title} onChange={(event) => setPostForm((prev) => ({ ...prev, title: event.target.value }))} placeholder="What are you working on?" style={{ padding: '9px 12px', borderRadius: 6, border: '1px solid #E4DFD1', fontSize: 14, outline: 'none' }} />
              </div>

              <div style={{ display: 'grid', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#1B2A4A' }} htmlFor="body">Details</label>
                <textarea id="body" required rows={4} value={postForm.body} onChange={(event) => setPostForm((prev) => ({ ...prev, body: event.target.value }))} placeholder="Describe the help you need, the timeline, and who would be a great fit." style={{ padding: '9px 12px', borderRadius: 6, border: '1px solid #E4DFD1', fontSize: 14, outline: 'none', resize: 'vertical' }} />
              </div>

              <div style={{ display: 'grid', gap: 6 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: '#1B2A4A' }} htmlFor="skills">Skills needed (comma separated)</label>
                <input id="skills" value={postForm.skills} onChange={(event) => setPostForm((prev) => ({ ...prev, skills: event.target.value }))} placeholder="Python, UI Design, Research" style={{ padding: '9px 12px', borderRadius: 6, border: '1px solid #E4DFD1', fontSize: 14, outline: 'none' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                <div style={{ display: 'grid', gap: 6 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#1B2A4A' }} htmlFor="due">Deadline</label>
                  <input id="due" value={postForm.due} onChange={(event) => setPostForm((prev) => ({ ...prev, due: event.target.value }))} placeholder="Due in 3 days" style={{ padding: '9px 12px', borderRadius: 6, border: '1px solid #E4DFD1', fontSize: 14, outline: 'none' }} />
                </div>
                <div style={{ display: 'grid', gap: 6 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: '#1B2A4A' }} htmlFor="spots">Spots</label>
                  <input id="spots" type="number" min="1" value={postForm.spotsTotal} onChange={(event) => setPostForm((prev) => ({ ...prev, spotsTotal: event.target.value }))} style={{ padding: '9px 12px', borderRadius: 6, border: '1px solid #E4DFD1', fontSize: 14, outline: 'none' }} />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 20 }}>
              <button type="submit" style={{ border: 'none', background: '#1B2A4A', color: '#F7F5F0', borderRadius: 999, padding: '10px 16px', cursor: 'pointer', fontWeight: 700 }}>
                Publish post
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
