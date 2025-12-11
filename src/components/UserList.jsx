function UserList() {
  const users = ["Alice", "Bob", "Charlie"];

  return (
    <>
      {users.map((user, index) => (
        <p key={index}>{user}</p>
      ))}
    </>
  );
}
export default UserList;