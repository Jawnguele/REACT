import useUsersStore from '../Store/usersStore';
import UserItem from './UserItem'

export default function UserList() {
  // Only select what you actually use in THIS component
  const users = useUsersStore((state) => state.users);

  // Guard clause: If users is null or undefined, show a loading state or empty div
  if (!users) return <p>Loading students...</p>;

  return (
    <div className='bg-gray-200 p-10 mt-32'>
      <h1 className='bg-pink-700 text-white border p-10 my-6 font-extrabold block'>
        List of Students in the Class
      </h1>
      <div className='bg-gray-500'>
        {users.length > 0 ? (
          users.map((user) => (
            <UserItem key={user.id} userId={user.id} />  
          ))
        ) : (
          <p className="p-4 text-white text-center">No students found.</p>
        )}
      </div>
    </div>
  )
}