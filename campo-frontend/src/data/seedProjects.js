export const initialProjects = [
  {
    id: 'p1',
    title: 'Campus Community App',
    description:
      'A shared space for campus clubs to post events, recruit volunteers, and keep everyone in the loop.',
    skills: ['Design', 'Product', 'Engineering'],
    owner: {
      id: 'u2',
      name: 'Riley Carter',
      role: 'Product Manager',
      initials: 'RC',
    },
    members: 6,
    updatedAt: '2h ago',
    status: 'pending',
    applicants: [
      { id: 'a1', name: 'Jules Kim', role: 'Frontend Developer', status: 'pending' },
      { id: 'a2', name: 'Nia Brooks', role: 'UX Researcher', status: 'accepted' },
    ],
  },
  {
    id: 'p2',
    title: 'Peer Mentorship Circle',
    description:
      'A mentorship experience that connects first-years with upperclassmen for weekly office hours and support.',
    skills: ['Research', 'Marketing', 'Design'],
    owner: {
      id: 'u1',
      name: 'Maya Chen',
      role: 'Product Designer',
      initials: 'MC',
    },
    members: 4,
    updatedAt: '5h ago',
    status: 'accepted',
    applicants: [
      { id: 'a3', name: 'Omar Singh', role: 'Community Lead', status: 'pending' },
    ],
  },
  {
    id: 'p3',
    title: 'Startup Studio Sprint',
    description:
      'A fast-moving studio sprint focused on validating ideas and shipping a lightweight prototype in one week.',
    skills: ['Engineering', 'Data', 'Product'],
    owner: {
      id: 'u3',
      name: 'Devon Price',
      role: 'Founder',
      initials: 'DP',
    },
    members: 8,
    updatedAt: 'Yesterday',
    status: 'rejected',
    applicants: [
      { id: 'a4', name: 'Lena Ortiz', role: 'Data Analyst', status: 'rejected' },
    ],
  },
]
