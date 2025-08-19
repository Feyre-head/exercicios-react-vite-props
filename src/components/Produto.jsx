function Produto({nome, preco}){
    return(
        <p>
            {/* toFixed para formatar o valor para 2 casas decimais */}
            {nome} - Valor R$: {preco.toFixed(1)}
        </p>
    )
}

export default Produto;