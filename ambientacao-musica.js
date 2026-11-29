/* Ambientação única "Começo" e trilhas independentes.
   O áudio só inicia após interação explícita, conforme as regras dos navegadores. */
(() => {
    const iniciar = () => {
        const header = document.querySelector("header");
        if (!header || document.getElementById("painel-ambientacao")) return;

        const painel = document.createElement("section");
        painel.id = "painel-ambientacao";
        painel.className = "painel-controles";
        painel.innerHTML = `
          <div class="controle-grupo">
            <h2>AMBIENTAÇÃO</h2>
            <p class="ambiente-atual"><span aria-hidden="true">◉</span> COMEÇO</p>
          </div>
          <div class="controle-grupo">
            <h2>TRILHA SONORA</h2>
            <div class="controle-botoes" role="group" aria-label="Selecionar música">
              <button type="button" data-musica="oeste" aria-pressed="false">O DIA QUE OESTE MORREU</button>
              <button type="button" data-musica="caatinga" aria-pressed="false">Caatinga</button>
              <button type="button" data-musica="coracao" aria-pressed="false">Coração Congelado</button>
              <button type="button" data-musica="soleios" aria-pressed="false">Soléios</button>
              <button type="button" data-musica="mudo" class="secundario">Parar música</button>
            </div>
            <p id="estado-musica" aria-live="polite">Nenhuma música tocando</p>
          </div>`;
        header.appendChild(painel);

        const faixas = {
            oeste: document.getElementById("musica-oeste"),
            caatinga: document.getElementById("musica-caatinga"),
            coracao: document.getElementById("musica-coracao"),
            soleios: document.getElementById("musica-soleios")
        };
        const nomes = {
            oeste: "O DIA QUE OESTE MORREU",
            caatinga: "Caatinga",
            coracao: "Coração Congelado",
            soleios: "Soléios"
        };
        const estado = painel.querySelector("#estado-musica");
        const botoes = [...painel.querySelectorAll("[data-musica]")];

        const pararMusicas = () => Object.values(faixas).forEach(audio => {
            if (!audio) return;
            audio.pause();
            audio.currentTime = 0;
        });

        const atualizarBotoes = (ativa) => botoes.forEach(botao => {
            if (botao.dataset.musica !== "mudo") {
                botao.setAttribute("aria-pressed", String(botao.dataset.musica === ativa));
            }
        });

        const tocar = async (qual) => {
            const audio = faixas[qual];
            if (!audio) {
                estado.textContent = "Não foi possível localizar esta faixa.";
                return;
            }
            pararMusicas();
            audio.loop = true;
            audio.volume = 0.4;
            try {
                await audio.play();
                estado.textContent = `Tocando: ${nomes[qual]}`;
                atualizarBotoes(qual);
            } catch (erro) {
                estado.textContent = "A reprodução foi bloqueada. Clique novamente para tentar.";
                atualizarBotoes(null);
            }
        };

        botoes.forEach(botao => botao.addEventListener("click", () => {
            const qual = botao.dataset.musica;
            if (qual === "mudo") {
                pararMusicas();
                atualizarBotoes(null);
                estado.textContent = "Nenhuma música tocando";
            } else {
                tocar(qual);
            }
        }));

        try { localStorage.setItem("rpg-ambientacao", "comeco"); } catch (_) {}
        document.body.dataset.ambiente = "comeco";
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", iniciar, { once: true });
    } else {
        iniciar();
    }
})();
