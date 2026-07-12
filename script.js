(() => {
  const funcoesPadrao = ["Vitima", "Assasino", "Detetive"];
  const modal = document.getElementById("config-modal");
  const btnSettings = document.getElementById("settings");
  const btnClose = document.getElementById("fechar-config");

  // Abrir o modal de forma nativa e acessível
  btnSettings.addEventListener("click", () => {
    modal.showModal();
  });

  // Fechar o modal
  btnClose.addEventListener("click", () => {
    modal.close();
  });
})();
