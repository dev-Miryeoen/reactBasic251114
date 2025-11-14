import './App.css';
import Counter from './components/Counter';
import Hello from './components/Hello';
import HelloProps from './components/HelloProps';
import InputSample from './components/InputSample';
import InputSample2 from './components/InputSample2';
import Start from './components/Start';
import UserList from './components/user/UserList';
import UserList2 from './components/user/UserList2';

function App() {
  return (
    <div className="App">
      <h1>Hello React World~!!</h1>
      <Start />
      <Hello />
      <Hello />
      <HelloProps name="react" color="red"/>
      <hr />
      <Counter />
      <hr />
      <InputSample />
      <InputSample2 />
      <hr />
      {/* <UserList /> */}
      <hr />
      <UserList2 />
      <hr />
      <hr />
      <hr />
      <hr />
      <hr />
      <br />
      <br />
      <br />
    </div>
  );
}

export default App;
