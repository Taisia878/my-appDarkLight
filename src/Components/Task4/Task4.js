import './Task4.css';
import React from 'react';

export function Task4(props) {
  const [text, setText] = React.useState('Light')
  const [theme, setTheme] = React.useState('Dark')
  
  function Click()
  {
    const value = (text =='Dark'? 'Light':'Dark');
    const them = (theme =='Dark'? 'Light':'Dark');
    setText(value); 
    setTheme(them);
  }
  
  return <div className = {theme}>

  <button onClick={Click}><img src ={theme=='Dark'? 's.jpg':'m.png'}  width="40"
    height="40"/></button>
  <p>{props.text}</p>
  </div>
}