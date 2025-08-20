import React, {useState} from 'react'
import DetailPostbai6 from './DetailPostbai6'

type Article = {
  id: number;
  title: string;
  content: string;
  author: string;
} 

const ListPostbai6: React.FC = () => {
    const [posts] = useState<Article[]>([
    {
      id: 1,
      title: 'Tại sao nên học ReactJS',
      content: 'Học ReactJS để đi làm',
      author: 'David',
    },
    {
      id: 2,
      title: 'Props trong ReactJS',
      content: 'Props giúp truyền dữ liệu từ component con xuống component cha',
      author: 'Linda',
    },
    {
      id: 3,
      title: 'State trong ReactJS là gì?',
      content: 'State giúp trữ trạng thái dữ liệu bên trong một component',
      author: 'David',
    }
    ])
  return (
    <div>
        <h2>Danh sách bài viết</h2>
        {posts.map(post => (
            <DetailPostbai6
            key={post.id}
            id={post.id}
            title={post.title}
            content={post.content}
            author={post.author}
            />
        ))}
    </div>
  )
}

export default ListPostbai6