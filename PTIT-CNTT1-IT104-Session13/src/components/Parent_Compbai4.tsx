import React, {useState} from 'react'
import Children_Compbai4 from './Children_Compbai4';

const Parent_Compbai4: React.FC = () => {
    const [fullname] = useState<string>(`Trần Hữu Nhật`);
  return (
    <div>
      <h2>Họ và tên bên component cha: {fullname}</h2>
      <Children_Compbai4 fullname={fullname} />
    </div>
  )
}

export default Parent_Compbai4;