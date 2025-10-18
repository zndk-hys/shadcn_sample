import './App.css'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
import { Button } from './components/ui/button'

function App() {
  const sayHello: React.MouseEventHandler<HTMLButtonElement> = () => {
    console.log('hello');
  }
  
  return (
    <div className="p-10">
      <section className="mb-10">
        <h2 className="text-3xl font-bold mb-4">Button</h2>
        <Button onClick={sayHello}>Click me</Button>
      </section>
      <section>
        <h2 className="text-3xl font-bold mb-4">Accordion</h2>
        <Accordion type="single" collapsible>
          <AccordionItem value="item-1">
            <AccordionTrigger>Item 1</AccordionTrigger>
            <AccordionContent>
              Item 1 Content
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Item 2</AccordionTrigger>
            <AccordionContent>
              Item 2 Content
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  )
}

export default App