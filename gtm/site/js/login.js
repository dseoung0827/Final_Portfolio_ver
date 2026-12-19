(() => {
  const dialog = document.querySelector("#login");
  const form = dialog.querySelector("form");
  const eye = form.querySelector(".eye");
  const password = form.querySelector(".password input");
  const status = form.querySelector("output");
  function reveal(visible) {
    password.type = visible ? "text" : "password";
    eye.querySelector("img").src = visible ? "images/아이콘-비밀번호-보기.png" : "images/아이콘-비밀번호-숨기기.png";
    eye.setAttribute("aria-label", visible ? "비밀번호 숨기기" : "비밀번호 표시");
  }
  document.querySelectorAll("[data-login]").forEach((button) => {
    button.addEventListener("click", () => {
      show(false);
      if (motion) motion.finish();
      dialog.showModal();
    });
  });
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
  dialog.onclick = (e) => {
    const rect = dialog.getBoundingClientRect();
    if (
      e.target === dialog &&
      (e.clientX < rect.left || e.clientX >= rect.right || e.clientY < rect.top || e.clientY >= rect.bottom)
    )
      dialog.close();
  };
  dialog.onclose = () => {
    form.reset();
    reveal(false);
    status.value = "";
  };
  eye.onclick = () => reveal(password.type === "password");
  form.oninput = () => (status.value = "");
  form.onsubmit = (e) => {
    e.preventDefault();
    status.value = "포트폴리오 시연용 화면입니다. 실제 로그인은 진행되지 않습니다.";
    password.value = "";
    reveal(false);
  };
  form.querySelectorAll(".social button,.recover").forEach((button) => {
    button.onclick = () =>
      (status.value =
        (button.getAttribute("aria-label") || "비밀번호 찾기") + " 기능은 시연 화면에서 지원하지 않습니다.");
  });
})();
