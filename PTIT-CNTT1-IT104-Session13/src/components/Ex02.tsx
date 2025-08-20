import React, {Component} from 'react'

type User = {
    id: number;
    name: string;
    date: string;
    address: string;
}

export default class Ex02 extends Component<object, User> {
    constructor(props: object) {
        super(props);
        this.state = {
            id: 1,
            name: "Trần Hữu Nhật",
            date: "20/05/2006",
            address: "Nghệ An"
        }; 
    }
     render() {
        return (
            <div>
                <h2>Thông tin cá nhân</h2>
                <h4>ID: {this.state.id}</h4>
                <h4>Họ và tên: {this.state.name}</h4>
                <h4>Ngày sinh: {this.state.date}</h4>
                <h4>Địa chỉ: {this.state.address}</h4>
            </div>
        );
    }
}