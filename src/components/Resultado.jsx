import '../css/global.css'
import '../css/resultado.css'
//Desestruturando o resultado para pegar o valor
const Tabela=({resultado})=>{
   const valor=parseFloat(resultado);
   
   console.log(valor);

   if(resultado <18.5){
    return(
        <>
            <td>Abaixo Do Peso</td>
            <td>Abaixo de 18.5</td>
        </>
    )
    }else if(resultado >=18.5 && resultado < 25){
        return(
            <>
            <td>Peso Normal</td>
            <td>P18.5 - 24.9</td>
            </>
        )
    }else if(resultado>= 25 && resultado <300){
        return(
            <>
            <td>Sobrepeso</td>
            <td>25 - 29.9</td>
            </>
        )
    }else{
        return(
            <>
                <td>Obesidade Grau - 1</td>
                <td>Maior ou igual 40</td>
            </>
        )
    }
   
}
    


const Resultado = ({resultado}) => {


  return (
    <div>
        <div className="resultado">
            <h2>
                Seu IMC é de <spanc classNAme="img-span">{resultado}</spanc>
            </h2>
        </div>
        <table className="tabela">
            <thead className="tabelaHeader">
                <tr>
                    <th>Classificação</th>
                    <th>IMC</th>
                </tr>
            </thead>
            <tbody className="tabelaBody">
                <tr>
                    {/*Chamando a tabela com resultados*/}
                    <Tabela resultado={resultado}/>
                </tr>
            </tbody>
        </table>
    </div>
  )
}

export default Resultado