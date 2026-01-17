import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import MyFirstComponent from './CreateComponet.jsx';
// import ConditionalRenderingExample from './Conditional-rendering.jsx';
// import RenderingLists from './Rendering_lists.jsx';
// import MyButton from './Event-handler.jsx';
// import CounterButton from './Usestate';
// import MyApp from './SharingData-btw-Components';
import Board from './Tic-Tac-Toe_Game.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <MyFirstComponent /> */}
    {/* <ConditionalRenderingExample isLoggedIn={true} /> */}
    {/* <RenderingLists /> */}
    {/* <MyButton /> */}
    {/* <CounterButton /> */}
    {/* <CounterButton /> */}
    {/* <MyApp /> */}
    <Board />
    
  </StrictMode>,
)
