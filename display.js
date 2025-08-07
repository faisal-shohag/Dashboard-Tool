const displayButtons = (items) => {
  const btnsContainer = document.getElementById("toolsId");
  btnsContainer.innerHTML = "";
  div.innerHTML = `
  <div class="animate__animated animate__backInRight">
<div  style=" 
        position: fixed;
        right: 0.3%; 
        top:1%;
        z-index: 99999; 
        height: 96vh; 
        border-radius: 10px 10px 10px 10px;
        display:flex; 
        flex-direction: column;
        justify-content: center;
        align-items: center;
        pointer-events: none;
        font-family: 'Inter', sans-serif !important;
    " 
>  
<div style="display:flex !important; pointer-events: auto !important; flex-direction: column !important; gap: 2px important!; font-family: 'Inter', sans-serif !important;" class="d-flex  flex-column flex flex-col p-2 rounded bg-blur  border" id='my-btns' style='display:flex;flex-direction:column'>
${items + cross}
</div>
</div>
</div>
`;

  const reloadBtn = document.getElementById("reload");
  if (reloadBtn) {
    reloadBtn.addEventListener("click", function () {
      window.location.reload();
    });
  }

  const closeBtn = document.getElementById("close-tab");
  if (closeBtn) {
    closeBtn.addEventListener("click", function () {
      window.close();
    });
  }

  const crossBtn = getElement(true, "cross");
  crossBtn.addEventListener("click", function () {
    getElement(true, "toolsId").innerHTML = "";
    localStorage.setItem("tools", JSON.stringify(false));
  });
};
