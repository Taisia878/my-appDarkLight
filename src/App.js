import logo from './logo.svg';
import './App.css';
import { User } from './Components/task1';
import { UserData } from './Components/task2';
import { UserData2 } from './Components/task3';
import { UserEf } from './Components/task4Ef';
import { MyTimer } from './Components/Timer';
import { CardList } from './Components/Card';
import { Quote } from './Components/Card2';
import { Book,Book2} from './Components/Book';
import { Task4 } from './Components/Task4/Task4';
const obj = {name:'Irina', age:20};
const str = "Телевизор отупляет и убивает много времени. Выключите его, и вы сохраните несколько клеток вашего мозга. Однако будьте осторожны — отупеть можно и за компьютером Apple"
function App() {
  return (
    <div className="App">
      <header className="App-header">

      <Task4 text={str}></Task4>

      </header>
    </div>
  );
}

export default App;
