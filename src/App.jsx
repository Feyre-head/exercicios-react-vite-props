import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import Produto from "./components/Produto";
import CartaoPessoa from "./components/CartãoPessoa";

import "./App.css";

function App() {
  return (
    <div>

      <div>
        <h1>Exercícios com React</h1>
        <h2>Produtos</h2>
        <Produto nome={"SSD 500GB"} preco={400} />
        <Produto nome={"SDD 1TB"} preco={600} />
      </div>

      <div>
      <h2>Cartão Pessoa</h2>
      <CartaoPessoa nome={"Maria"}/>
      <CartaoPessoa idade={22}/>
      <CartaoPessoa profissao={"Designer"}/>

      </div>

    </div>
  );
}

export default App;
