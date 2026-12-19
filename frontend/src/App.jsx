import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const styles = {
  // ... 他のスタイル ...
  sidebar: {
    width: '200px',
    maxHeight: '300px',    // ★ 100% ではなく具体的な高さを指定する
    overflowY: 'scroll',   // ★ auto ではなく scroll にすると常にバーが見える
    borderRight: '1px solid #e5e7eb',
    paddingRight: '10px',
  },
};

  return (
    <>
     <div style={styles.sidebar}>
  <p>1行目</p>
  <p>2行目</p>
  <p>3行目</p>
  <p>4行目</p>
  <p>5行目</p>
  <p>6行目</p>
  <p>7行目</p>
  <p>8行目</p>
  <p>1行目</p>
  <p>2行目</p>
  <p>3行目</p>
  <p>4行目</p>
  <p>5行目</p>
  <p>6行目</p>
  <p>7行目</p>
  <p>8行目</p>
</div>

    </>
  )
}

export default App
