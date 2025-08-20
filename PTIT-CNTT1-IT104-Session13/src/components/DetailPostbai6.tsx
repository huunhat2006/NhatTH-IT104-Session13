import React from 'react'

type Article = {
    id: number;
    title: string;
    content: string;
    author: string;
}
const DetailPostbai6: React.FC<Article> = ({id, title, content, author}) => {
  return (
    <div>
        <h3>Id: {id}</h3>
        <h3>Title: {title}</h3>
        <h3>Content: {content}</h3>
        <h3>Author: {author}</h3>
        <hr />
    </div>
  )
}

export default DetailPostbai6