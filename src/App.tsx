import './App.css'
import { Button } from './components/ui/button'

function App() {
  const sayHello: React.MouseEventHandler<HTMLButtonElement> = () => {
    console.log('hello');
  }
  
  return (
    <div>
      <Button onClick={sayHello}>Click me</Button>
    </div>
  )
}

export default App