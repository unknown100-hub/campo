export default function Avatar({ name, initials, size = 40 }) {
  return (
    <div className="avatar" style={{ width: size, height: size, fontSize: Math.max(12, size / 2.8) }}>
      {initials ?? name?.slice(0, 2).toUpperCase()}
    </div>
  )
}
