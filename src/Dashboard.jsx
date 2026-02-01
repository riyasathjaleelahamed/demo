import React, { useState } from 'react'

function Dashboard() {
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [age, setAge] = useState("");

    const addUser = () => {
        if (!name || !age) {
            return alert('Enter Name')
        }
        const newUser = {
            id: Date.now(),
            name,
            age,
        };
        setUsers([...users, newUser]);
        setName("");
        setAge("");
    };

    const deleteUser = (id) => {
        setUsers(users.filter((u) => u.id !== id));
    };

    const styles = {
        containers: {
            display: "flex",
        },
        sidebar: {
            widtth: "150px",
            borderRight: "1px solid gray",
            padding: "20px",
            height: "100vh",
        },
        content: {
            flex: 1,
            padding: "20px"
        },
        form: {
            display: "flex",
            gap: "10px",
            marginbottom: "20px"
        }
    }
    return (
        <div style={styles.containers}>
            <div style={styles.sidebar}>
                <h3>Menu</h3>
                <h3>Dashboard</h3>
                <h3>Users</h3>
            </div>
            <div style={styles.content}>
                <h2>User Crud Table</h2>
                <div style={styles.form}>

                    <input placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    ></input>

                    <input placeholder="Age"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                    ></input>

                    <button onClick={addUser}>Add</button>
                </div>

                <table border={1} style={{ width: "80%" }}>
                    <thead>
                        <tr>
                            <td>Name</td>
                            <td>Age</td>
                            <td>Delete</td>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((u) => (
                            <tr key={u.id}>
                                <td>{u.name}</td>
                                <td>{u.Age}</td>
                                <td>
                                    <button onClick={()=>deleteUser}>Delete</button>
                                </td>
                            </tr>
                        ))}

                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Dashboard