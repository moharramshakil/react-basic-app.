import {useState} from 'react';
import CoreConcept from './components/CoreConcept.jsx';
import Header from './components/Header/Header.jsx';
import TabButton from './components/TabButton.jsx';
import {CORE_CONCEPTS} from'./data.js';
import {EXAMPLES} from'./data.js';


function App() {
  const [onSelectTopic, onSetTopic] = useState();
  function handleOnClick(clickButton){
    
    onSetTopic(clickButton)
  }
  return (
    <div>
     <Header/>
      <main>
        <section id="core-concepts">
          <h2>Core Conceptes</h2>
          <ul>
             <CoreConcept
              title= {CORE_CONCEPTS[0].title}
              image ={CORE_CONCEPTS[0].image}
              description = {CORE_CONCEPTS[0].description}
             />

             <CoreConcept {...CORE_CONCEPTS[1]}/>
              <CoreConcept {...CORE_CONCEPTS[2]}/>
               <CoreConcept {...CORE_CONCEPTS[3]}/>
            
            
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton isSet={onSelectTopic === 'components'} onSelect={()=>handleOnClick('components')}>Component</TabButton>
            <TabButton isSet={onSelectTopic === 'jsx'} onSelect={()=>handleOnClick('jsx')}>JSX</TabButton>
            <TabButton isSet={onSelectTopic === 'props'} onSelect={()=>handleOnClick('props')}>Props</TabButton>
            <TabButton isSet={onSelectTopic === 'state'} onSelect={()=>handleOnClick('state')}>State</TabButton>
          </menu>
          {!onSelectTopic? <p>Please Select a Topic</p>:null}
          {onSelectTopic?<div id='tab-content'>
            <h3>{EXAMPLES[onSelectTopic].title}</h3>
            <p>{EXAMPLES[onSelectTopic].description}</p>
            <pre>
              <code>
                {EXAMPLES[onSelectTopic].code}
              </code>
            </pre>
         </div>: null}
         
        </section>
        
      </main>
    </div>
  );
}

export default App;
