import React from "react";

const UserTable = () => {
    const users = [
        { id: 1, name: "Uma", age: 28 },
        { id: 2, name: "Mahes", age: 25 }
    ];

    return (
        <table border="1" >
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Age</th>
                </tr>
            </thead>

            <tbody>
                {users.map((user) => (
                    <React.Fragment key={user.id}>
                        <tr>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                        </tr>
                    </React.Fragment>
                ))}
            </tbody>
        </table >
    );
}

export default UserTable;