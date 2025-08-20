import Ex01 from './components/Ex01'
import Ex02 from './components/Ex02'
import Ex03 from './components/Ex03'
import Parent_Compbai4 from './components/Parent_Compbai4'
import Parent_Compbai5 from './components/Parent_Compbai5'
import ListPostbai6 from './components/ListPostbai6'
import AppStateThemeLang from './components/AppThemebai7'
import './App.css'

function App() {
  
  return (
    <div className='baitap'>
      <div className='bai1'>
        <h2>Bài 1</h2>
        <Ex01></Ex01>
      </div>
      <div className='bai2'>
        <h2>Bài 2</h2>
        <Ex02></Ex02>
      </div>
      <div className='bai3'>
        <h2>Bài 3</h2>
        <Ex03></Ex03>
      </div>
      <div className='bai4'>
        <h2>Bài 4</h2>
        <Parent_Compbai4></Parent_Compbai4>
      </div>
      <div className='bai5'>
        <h2>Bài 5</h2>
        <Parent_Compbai5></Parent_Compbai5>
      </div>
      <div className='bai6'>
        <h2>Bài 6</h2>
        <ListPostbai6></ListPostbai6>
      </div>
      <div className='bai7'>
        <h2>Bài 7</h2>
        <AppStateThemeLang></AppStateThemeLang>
      </div>
    </div>
    
  )
}

export default App
