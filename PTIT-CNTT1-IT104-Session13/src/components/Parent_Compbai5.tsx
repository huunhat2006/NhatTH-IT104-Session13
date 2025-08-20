import React, {useState} from 'react'
import Children_Compbai5 from './Children_Compbai5'

const Parent_Compbai5: React.FC = () => {
    const [id] = useState<number>(1);
    const [name] = useState<string>(`Bưởi ba roi`);
    const [price] = useState<number>(12000);
    const [quantity] = useState<number>(6);
  return (
    <div>
        <Children_Compbai5 id ={id} name = {name} price={price} quantity={quantity}/>
    </div>
  )
}

export default Parent_Compbai5