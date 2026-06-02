import './App.css';
import Boton from './componentes/Boton';
import Contador from './componentes/Contador';
import reactLogo from './imagenes/react-logo.png';
import {useState} from 'react';

function App() {

  const [numClics, setNumClics] = useState([]);

  const restarContador = () => {
    setNumClics(numClics.slice(0, -1));
  } 
  
  const manejarClic = () => {
    setNumClics([...numClics, 'Andres']);
  }

  const reiniciarContador = () => {
    setNumClics([]);
  }

  return (
    <div className='App'>
      <div className='react-logo-contenedor'>
        <img className='react-logo' src={reactLogo} alt='Logo de React' />
      </div>  
      <div className='contenedor-principal'>
        <Contador numClics={numClics}/>
        <Boton texto='clic' esBotonDeClic={true} manejarClic={manejarClic}/>
        <Boton texto='reiniciar' esBotonDeClic={false} manejarClic={reiniciarContador}/>
        <Boton texto='Restar' esBotonDeClic={true} manejarClic={restarContador}/>
      </div>    
    </div>
  );
}

export default App;