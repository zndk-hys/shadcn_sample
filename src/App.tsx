import { AlertCircleIcon, Terminal } from 'lucide-react';
import './App.css'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
import { Alert, AlertDescription, AlertTitle } from './components/ui/alert';
import { Button } from './components/ui/button'

function App() {
  const sayHello: React.MouseEventHandler<HTMLButtonElement> = () => {
    console.log('hello');
  }
  
  return (
    <div className="p-10 space-y-10">
      <section>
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

      <section>
        <h2 className="text-3xl font-bold mb-4">Alert</h2>
        <Alert variant="default" className="mb-3">
          <Terminal />
          <AlertTitle>Alert 1</AlertTitle>
          <AlertDescription>
            Information message.
          </AlertDescription>
        </Alert>
        <Alert variant="destructive">
          <AlertCircleIcon />
          <AlertTitle>Alert 2</AlertTitle>
          <AlertDescription>
            Error message.
          </AlertDescription>
        </Alert>
      </section>
    </div>
  )
}

export default App