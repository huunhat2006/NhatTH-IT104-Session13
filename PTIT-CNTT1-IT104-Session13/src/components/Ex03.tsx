import React, { Component } from 'react';

type User = {
    id: number;
    name: string;
    age: number;
}

export default class Ex03 extends Component<object, {users: User[]}> {
    constructor(props: object) {
        super(props);
        this.state = {
            users: [
                {id: 1, name: "John", age: 30},
                {id: 2, name: "Mary", age: 25},
                {id: 3, name: "Jane", age: 20}
            ]
        }
    }

    render() {
        return (
            <div>
                <table border={1} cellPadding={10}>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                    </tr>
                    {this.state.users.map((user) => (
                        <tr key={user.id}>
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                </table>
            </div>
        )
    }
}