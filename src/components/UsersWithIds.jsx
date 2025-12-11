function UsersWithIds() {
  const users = [
    { id: 101, name: "John" },
    { id: 102, name: "Mary" },
    { id: 103, name: "David" }
  ];

  return (
    <>
      {users.map((u) => (
        <p key={u.id}>{u.name}</p>
      ))}
    </>
  );
}
export default UsersWithIds;