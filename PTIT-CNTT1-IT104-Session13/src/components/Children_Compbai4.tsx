import React from 'react'

type Props = {
    fullname: string;
}


const Children_Compbai4: React.FC<Props> = ({fullname}) => {
  return (
    <div> 
        <h2>Họ và tên bên component con: {fullname}</h2>
    </div>
  )
}

export default Children_Compbai4