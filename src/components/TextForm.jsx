import React, {useState} from 'react';

function TextForm(props) {
  const handleUpClick = () => {
    console.log("Uppercase was clicked + text " );
    let newText = text.toUpperCase();
    setText(newText)
    props.showAlert("Converted to Uppercase!","success");
  }

  const handleLoClick = () => {
    console.log("Lowercase was clicked + text " );
    let newText = text.toLowerCase();
    setText(newText)
    props.showAlert("Converted to Lowercase!","success");
  }

  const handleOnChange = (event)=> {
    console.log("On change");
    setText(event.target.value);
    props.showAlert("Text updated!","success");
  }

  const handleClearClick = () => {
    console.log("Clear was clicked");
    setText("");
    props.showAlert("Text cleared!","success");
  }

  const handleCopy = () => {
    var text = document.getElementById("myBox");
    text.select();
    navigator.clipboard.writeText(text.value);
    props.showAlert("Copied to clipboard!","success");
  }

  const handleExtraSpaces = () => {
    let newText = text.split(/\s+/);
    setText(newText.join(" "))
    props.showAlert("Extra spaces removed!","success");
  }


  const [text,setText] = useState('Enter text here');
  return (
    <>
    <div className="container my-3" style={{backgroundColor: props.mode === 'light' ? 'white' : '#0008fc'}}>
      <h1 style={{color: props.mode === 'light' ? 'black' : 'white'}}> {props.heading} </h1>
     
      <textarea className="form-control" style={{backgroundColor: props.mode === 'light' ? 'white' : '#0008fc'}} id="myBox" rows="8" value={text} onChange={handleOnChange}></textarea>
      <button className="btn btn-primary mx-3" onClick={handleUpClick}>Convert to Uppercase</button>
      <button className="btn btn-primary mx-3" onClick={handleLoClick}>Convert to Lowercase</button>
      <button className="btn btn-primary mx-3" onClick={handleClearClick}>Clear Text</button>
      <button className="btn btn-primary mx-3" onClick={handleCopy}>Copy Text</button>
      <button className="btn btn-primary mx-3" onClick={handleExtraSpaces}>Remove Extra Spaces</button>
    </div>
    <div className="container" style={{backgroundColor: props.mode === 'light' ? 'white' : '#0008fc'}}>
      <h1 style={{color: props.mode === 'light' ? 'black' : 'white'}}>Your text summary</h1>
      <p>{text.split(" ").length} words,{text.length} characters</p>
      <p>{0.008 * text.split(" ").length} Minutes read</p>
      <h2 style={{color: props.mode === 'light' ? 'black' : 'white'}}>Preview</h2>
      <p style={{color: props.mode === 'light' ? 'black' : 'white'}}>{text.length > 0 ? text : "Enter text to preview"}</p>
    </div>
    </>
  );
}

export default TextForm;