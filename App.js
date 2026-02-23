import logo from './logo.svg';
import './App.css';
import FunctionComp1 from './AllMyComponent/FunctionComp1';
import FunctionComp2 from './AllMyComponent/FunctionComp2';
import FunctionComp3 from './AllMyComponent/FunctionComp3.js';
import FunctionComp4 from './AllMyComponent/FunctionDemo4.js';
import FunctionComp5 from './AllMyComponent/FunctionComp5.js';
import FunctionComp6 from './AllMyComponent/FunctionComp6.js';
import Demo1 from './AllMyComponent/Demo.js';
import ClassComp1 from './AllClassComponent/ClassComp1.js';

function App() {
  return (
    <div className="App">
      <h1>Component Application</h1>
      {/*
      <FunctionComp1></FunctionComp1>
      <FunctionComp2></FunctionComp2>
      <FunctionComp3></FunctionComp3>
      <FunctionComp4></FunctionComp4>
      <FunctionComp5></FunctionComp5>
      <FunctionComp6></FunctionComp6>
      <Demo1></Demo1> */}

      <ClassComp1></ClassComp1>
      <ClassComp2></ClassComp2>
    </div>
  );
}

export default App;
