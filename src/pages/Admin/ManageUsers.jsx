import "./ManagerUser.css";

function ManageUsers() {

  const users = [
    {
      id: 1,
      name: "Rahul",
      role: "Buyer",
      email: "rahul@gmail.com"
    },
    {
      id: 2,
      name: "Ramesh",
      role: "Seller",
      email: "ramesh@gmail.com"
    },
    {
      id: 3,
      name: "Priya",
      role: "Buyer",
      email: "priya@gmail.com"
    }
  ];

  return (
    <div className="manage-users">

      <h1>Manage Users</h1>

      <div className="users-container">

        {users.map((user) => (

          <div
            key={user.id}
            className="user-card"
          >

            <h2>{user.name}</h2>

            <p>Email: {user.email}</p>

            <p>Role: {user.role}</p>

            <div className="user-actions">

              <button className="view-btn">
                View
              </button>

              <button className="delete-btn">
                Delete
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default ManageUsers;