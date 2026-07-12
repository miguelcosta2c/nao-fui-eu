(() => {
  const modal = document.getElementById("config-modal");
  const btnSettings = document.getElementById("settings");
  const btnClose = document.getElementById("fechar-config");

  btnSettings.addEventListener("click", () => {
    modal.showModal();
  });

  btnClose.addEventListener("click", () => {
    modal.close();
  });

  const funcoesPadrao = ["Vitima", "Assasino", "Detetive"];

  const defaultValues = {
    jogadoresCount: 5,
    assasinosCount: 1,
    detetivesCount: 1,
  };

  const minMaxValues = {
    jogadoresCount: { min: 5, max: 20 },
    assasinosCount: { min: 1, max: 20 },
    detetivesCount: { min: 1, max: 20 },
  };

  const totalValues = {
    jogadoresCount: 5,
    assasinosCount: 1,
    detetivesCount: 1,
    vitimasCount: 3,
  };

  const counters = document.querySelectorAll(".counter-value").forEach((e) => {
    e.innerHTML = defaultValues[e.id];
    return e;
  });

  function atualizarCounter(counterId, value) {
    const counter = document.getElementById(counterId);
    if (value < minMaxValues[counterId].min) {
      value = minMaxValues[counterId].min;
    } else if (value > minMaxValues[counterId].max) {
      value = minMaxValues[counterId].max;
    }
    counter.innerHTML = value;
    totalValues[counterId] = value;

    totalValues.vitimasCount =
      totalValues.jogadoresCount -
      totalValues.assasinosCount -
      totalValues.detetivesCount;

    const [totalPlayers, totalAssassins, totalDetectives, totalVictims] = [
      ...Object.values(totalValues),
    ];

    const maxAssassins = totalPlayers - totalDetectives - 1;
    const maxDetectives = totalPlayers - totalAssassins - 1;

    minMaxValues.assasinosCount.max = maxAssassins;
    minMaxValues.detetivesCount.max = maxDetectives;

    if (totalAssassins > maxAssassins) {
      atualizarCounter("assasinosCount", maxAssassins);
    }

    if (totalDetectives > maxDetectives) {
      atualizarCounter("detetivesCount", maxDetectives);
    }
  }

  function incrementarCounter(counterId) {
    const counter = document.getElementById(counterId);
    let value = parseInt(counter.innerHTML);
    if (value < minMaxValues[counterId].max) {
      atualizarCounter(counterId, value + 1);
    }
  }

  function decrementarCounter(counterId) {
    const counter = document.getElementById(counterId);
    const value = parseInt(counter.innerHTML);
    if (value > minMaxValues[counterId].min) {
      atualizarCounter(counterId, value - 1);
    }
  }

  const buttons = document.querySelectorAll(".button-action").forEach((e) => {
    e.addEventListener("click", () => {
      const counter = document.getElementById(e.dataset.counter);
      const value = parseInt(counter.innerHTML);
      const action = e.dataset.action;

      if (action === "increment") {
        incrementarCounter(e.dataset.counter);
      } else if (action === "decrement" && value > 0) {
        decrementarCounter(e.dataset.counter);
      }
    });
  });
})();
