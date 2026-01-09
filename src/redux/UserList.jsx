import { useSelector } from 'react-redux'

function UserList() {
  const user = useSelector((state) => state.users.list)
  return (
    <div>
      <h2>Users</h2>
      <ul>
        {user.map((user) => (
          <li key={user.id}>
            <b>{user.name}</b> - {user.email}, {user.age} years
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserList
