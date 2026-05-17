<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>Temporizador Regressivo</title>

  <style>
    body {
      font-family: Arial, sans-serif;
      background: #f4f4f4;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }

    .temporizador {
      background: white;
      padding: 30px;
      border-radius: 10px;
      box-shadow: 0 0 10px rgba(0,0,0,0.1);
      text-align: center;
    }

    #contador {
      font-size: 2rem;
      margin-top: 15px;
      color: #333;
    }
  </style>
</head>
<body>

  <div class="temporizador">
    <h1>Contagem Regressiva</h1>
    <div id="contador"></div>
  </div>

  <script>
    // Data futura do temporizador
    const dataFutura = new Date("2026-12-31T23:59:59");

    // Função para calcular o tempo restante
    function calcularTempoRestante(dataFutura) {
      const agora = new Date();

      // Diferença em milissegundos
      const diferenca = dataFutura - agora;

      // Conversões de tempo
      const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));

      const horas = Math.floor(
        (diferenca % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
      );

      const minutos = Math.floor(
        (diferenca % (1000 * 60 * 60)) /
        (1000 * 60)
      );

      const segundos = Math.floor(
        (diferenca % (1000 * 60)) / 1000
      );

      return {
        diferenca,
        dias,
        horas,
        minutos,
        segundos
      };
    }

    // Função para atualizar o temporizador
    function atualizarTemporizador() {
      const tempo = calcularTempoRestante(dataFutura);

      const contador = document.getElementById("contador");

      // Verifica se o tempo acabou
      if (tempo.diferenca <= 0) {
        contador.innerHTML = "Tempo encerrado!";
        clearInterval(intervalo);
        return;
      }

      contador.innerHTML =
        `${tempo.dias}d ${tempo.horas}h ` +
        `${tempo.minutos}m ${tempo.segundos}s`;
    }

    // Atualiza imediatamente
    atualizarTemporizador();

    // Atualiza a cada segundo
    const intervalo = setInterval(atualizarTemporizador, 1000);
  </script>

</body>
</html>