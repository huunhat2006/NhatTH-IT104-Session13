import React from 'react'

type Props = {
    id: number;
    name: string;
    price: number;
    quantity: number;
}

const Children_Compbai5: React.FC<Props> = ({id, name, price, quantity}) => {
  return (
    <div>
        <h2>Dữ liệu trong component con</h2>
        <h3>id: {id}</h3>
        <h3>Product name: {name}</h3>
        <h3>Price: {price} đ</h3>
        <h3>Quantity: {quantity}</h3>
    </div>
  )
}

export default Children_Compbai5