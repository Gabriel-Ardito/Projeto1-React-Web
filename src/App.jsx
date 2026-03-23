import {useEffect,useState } from 'react'
import Header from "./components/Header"
import Resultado from "./components/Resultado"
import './css/global.css'
import './css/estilo.css'
 
function App() {
 
  // Hooks - useState - Manipula o estado da variável
 
  const [peso,setPeso] = useState(0);
  const [altura,setAltura] = useState(0);
  const [resultado,setResultado] = useState(0);
  const [mostrarresultado, setMostrarResultado] = useState(false); //esse const ele é booleano
 
  // FUNÇÃO CALCULAR O IMC
 
  const calcularImc=()=>{
    if(peso > 0 && altura > 0){
      const imc = peso / (altura * altura);
      setResultado(imc)
    }else{
      alert("Insira valores válidos")
    }
  }
 
  //EFEITO COLATERAL PARA MOSTRAR O RESULTADO
  useEffect(()=>{
    //condicional ternaria, se o resultado for maior que 0, mostra na tela, se não, não mostra
    resultado > 0 ? setMostrarResultado(true):setMostrarResultado(false)
    // o efeito só executa quando a variável resultado for alterada
  },[resultado])
 
 
 
  return (
    <section className='container'>
      <div className='box'>
        <Header/>
        <form >
          <div>
            <label htmlFor="altura">Altura <span>(ex: 1.80)</span></label>
            <input
              id='altura' // usamos o ID para chamar a variável la em cima
              type='number'
              step="0.01" //permite o uso de pontos/virtuglas (casa decimais)
              placeholder='Digite sua altura'
              onChange={({target})=>setAltura(parseFloat(target.value ))}
              //resumo da linha, onchange pega tudo da linha, o setAltura altera, e o react subscreve o valor da altura na nosa variável de altura.
              //onCHange é uma porpriedade do react, passamos um parametro de target, o target é uma propriedade do JS que ele pega os valores das funções, o => ele passa o setAltura pra converter pa altura e dps passamos pra parsefloat para passar para float, e colocamos um parenteses pq é uma função e colocamos como parametro, o valor do target
            />
          </div>
          <div>
            <label htmlFor="peso">Peso <span>(ex: 70)</span></label>
            <input
              id='peso' // usamos o ID para chamar a variável la em cima
              type='number'
              step="0.01" //permite o uso de pontos/virtuglas (casa decimais)
              placeholder='Digite seu peso'
              onChange={({target})=>setPeso(parseFloat(target.value ))}
            />
          </div>
          <button type='button' onClick={calcularImc}>Calcular</button>
        </form>
      </div>
        {mostrarresultado && (
          // envia o valor fromatdo com 2 casas decimais via props
          <Resultado resultado={resultado.toFixed(2)}/>
        )}
    </section>
  )
}
 
export default App