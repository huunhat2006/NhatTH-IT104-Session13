import React, { Component } from 'react'

type Props = object

type User = {
    name: string;
}

class Ex01 extends Component<Props, User> {
    constructor(props: Props) {
        super(props);
        this.state = {
            name: "Trần Hữu Nhật"
        };
    }

    render() {
        return (
            <div>
                <h2>Họ và tên: {this.state.name}</h2>
            </div>
        )
    }
}

export default Ex01