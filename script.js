(() => {
  const modal = document.getElementById("config-modal");
  const btnSettings = document.getElementById("settings");
  const btnClose = document.getElementById("fechar-config");

  btnSettings.addEventListener("click", () => modal.showModal());
  btnClose.addEventListener("click", () => modal.close());

  const minMax = {
    jogadoresCount: { min: 5, max: 20 },
    assasinosCount: { min: 1, max: 20 },
    detetivesCount: { min: 1, max: 20 },
  };

  const salvo = JSON.parse(localStorage.getItem("detetive-config"));
  const total = salvo ?? {
    jogadoresCount: 5,
    assasinosCount: 1,
    detetivesCount: 1,
    vitimasCount: 3,
  };

  document.querySelectorAll(".counter-value").forEach((el) => {
    el.textContent = total[el.id];
  });

  function atualizar(id, value) {
    const bounds = minMax[id];
    value = Math.max(bounds.min, Math.min(bounds.max, value));
    document.getElementById(id).textContent = value;
    total[id] = value;

    total.vitimasCount = total.jogadoresCount - total.assasinosCount - total.detetivesCount;
    localStorage.setItem("detetive-config", JSON.stringify(total));

    const maxAssassins = total.jogadoresCount - total.detetivesCount - 1;
    const maxDetectives = total.jogadoresCount - total.assasinosCount - 1;

    minMax.assasinosCount.max = maxAssassins;
    minMax.detetivesCount.max = maxDetectives;

    if (total.assasinosCount > maxAssassins) atualizar("assasinosCount", maxAssassins);
    if (total.detetivesCount > maxDetectives) atualizar("detetivesCount", maxDetectives);
  }

  document.querySelectorAll(".button-action").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.counter;
      const val = Number(document.getElementById(id).textContent);
      if (btn.dataset.action === "increment" && val < minMax[id].max) {
        atualizar(id, val + 1);
      } else if (btn.dataset.action === "decrement" && val > minMax[id].min) {
        atualizar(id, val - 1);
      }
    });
  });

  // --- Investigação ---
  const investigationModal = document.getElementById("investigation-modal");
  const btnInvestigation = document.getElementById("open-investigation");
  const btnCloseInvestigation = document.getElementById("fechar-investigacao");
  const participantLabel = document.getElementById("participant-label");
  const participantName = document.getElementById("participant-name");
  const participantRole = document.getElementById("participant-role");
  const revealBtn = document.getElementById("reveal-btn");
  const nextBtn = document.getElementById("next-btn");
  const investigationEnd = document.getElementById("investigation-end");
  const participantDisplay = document.getElementById("participant-display");

  let shuffledRoles = [];
  let currentIndex = 0;

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showParticipant() {
    if (currentIndex >= shuffledRoles.length) {
      participantDisplay.hidden = true;
      investigationEnd.hidden = false;
      return;
    }
    participantLabel.textContent = `Participante ${currentIndex + 1} de ${shuffledRoles.length}`;
    participantName.textContent = `Participante ${currentIndex + 1}`;
    participantRole.hidden = true;
    participantRole.className = "participant-role";
    revealBtn.disabled = false;
    nextBtn.disabled = true;
  }

  btnInvestigation.addEventListener("click", () => {
    shuffledRoles = shuffle([
      ...Array(total.assasinosCount).fill("Assassino"),
      ...Array(total.detetivesCount).fill("Detetive"),
      ...Array(total.vitimasCount).fill("Vítima"),
    ]);
    currentIndex = 0;
    investigationEnd.hidden = true;
    participantDisplay.hidden = false;
    showParticipant();
    investigationModal.showModal();
  });

  btnCloseInvestigation.addEventListener("click", () => {
    investigationModal.close();
  });

  revealBtn.addEventListener("click", () => {
    const role = shuffledRoles[currentIndex];
    participantRole.textContent = role;
    participantRole.className = `participant-role role-${role.toLowerCase()}`;
    participantRole.hidden = false;
    revealBtn.disabled = true;
    nextBtn.disabled = false;
  });

  nextBtn.addEventListener("click", () => {
    currentIndex++;
    showParticipant();
  });

  document.getElementById("fechar-investigacao-end").addEventListener("click", () => {
    investigationModal.close();
  });

  // --- Ajuda ---
  const helpModal = document.getElementById("help-modal");
  const btnHelp = document.getElementById("help");
  const btnCloseHelp = document.getElementById("fechar-ajuda");

  btnHelp.addEventListener("click", () => helpModal.showModal());
  btnCloseHelp.addEventListener("click", () => helpModal.close());
})();
