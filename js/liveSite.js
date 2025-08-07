const liveSite = () => {
  displayButtons(light + scrollTop + reload + scrollBottom + closeTab);

  const top = getElement(true, "scrollTop");
  const down = getElement(true, "scrollBottom");
  const lightBtn = getElement(true, "lightBtn");

  top.addEventListener("click", function () {
    window.scrollTo(0, 0);
  });

  down.addEventListener("click", function () {
    window.scrollTo(0, 9999999999);
  });

  lightBtn.addEventListener('click', ()=> {
    document.querySelector('html').setAttribute("data-theme", "light")
  })

  document.addEventListener("keydown", function (e) {
    if (e.key == "ArrowLeft") {
      window.close();
    }
  });
};
