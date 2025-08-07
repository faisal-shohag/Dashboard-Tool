const darkTheme = () => {
  const theme_btn = getElement(true, "themeBtn");
  const isDark = localStorage.getItem("isDark");

  const sessionController = () => {
    const joinButton = document.querySelector(".py-2 a button");
    if (joinButton) {
      if (joinButton.innerText.includes("Join now")) {
        const supportTime =
          joinButton.parentElement.parentElement.parentElement.childNodes[1]
            .innerText;
        console.log(supportTime);
        const time_container = document.querySelector(".btn.p-0.d-flex");
        console.log(time_container);
      }
    }
  };

  const themeChange = () => {
    localStorage.setItem("isDark", isDark === "true" ? false : true);
    window.location.reload();
  };

  async function fetchRandomHadith() {
    try {
      const response = await fetch(
        "https://random-hadith-generator.vercel.app/bukhari/"
      );
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error("Error fetching Hadith:", error);
      return null;
    }
  }

  const sect = async () => {
    const qt = document.querySelector(".pr-md-5");
    const hadith = await fetchRandomHadith();
    if (qt) {
      let content = "";

      if (hadith) {
        content += `
            <div style="margin-bottom: 20px; border-radius: 5px; text-align: left;">
              <p style="font-size: 15px; margin: 10px 0; animation: waveIn 1s ease-in-out 0.2s both;">${
                hadith.hadith_english
              }</p>
              <div style="font-size: 12px; color: #efefef; animation: waveIn 1s ease-in-out 0.4s both;">Narrator: ${
                hadith.header || "Unknown"
              }</div>
              <div style="font-size: 12px; color: #efefef;animation: waveIn 1s ease-in-out 0.6s both;">Reference: ${
                hadith.bookName
              } - ${hadith.refno}</div>
            </div>
          `;
      }

      qt.innerHTML += content;
    }

    const footer = document.querySelector("footer");
    if (footer) {
      footer.innerHTML += `
    <div style="margin-left: 5px;">(Dark theme by Abu Nayim Faisal)</div>
    `;
    }
  };

  const addSubmitButton = () => {
    const btnContainer = document.querySelector('.d-flex.col-md-12')
    if(btnContainer) {
      console.log(btnContainer)
      btnContainer.innerHTML = `
      <button class="btn px-4 btn-success ml-3">Copy Detected </button>
      `

      const submitButtonPrimary = getElement(false, "btn px-4 btn-primary")[0];
      console.log(submitButtonPrimary)
    }

  }

  function applyDarkTheme() {
    sect();
    sessionController();
    addSubmitButton()

    const darkCSS = `
/* Instructor panels */
#my-btns {
    background-color: #121212 !important;
    border: 1px solid #222 !important;
    flex-direction: column !important;
}


.pt-0.pb-0.border.border-dark.dropdown-menu.show {
    background: rgb(34, 34, 34) !important;
}

a.dropdown-item {
    border-bottom: 1px solid #111 !important;
}

a.dropdown-item:hover {
    background-color: #111 !important;
}


td svg {
    fill: #eac2c2!important;
    stroke: #111;
}


#openModal {
  background-color: #4a90e2 !important; /* Blue for opening action */
  box-shadow: 0 0 10px #4a90e2, 0 0 20px #4a90e2 !important; /* Glowing effect */
  transition: box-shadow 0.3s ease-in-out !important;
}

#openModal:hover {
  box-shadow: 0 0 20px #4a90e2, 0 0 30px #4a90e2 !important; /* Enhanced glow on hover */
}

#focus {
  background-color: #f39c12 !important; /* Orange for attention/focus */
}

#submitMark {
  background-color: #27ae60 !important; /* Green for submission */
}

#closeModal {
  background-color: #e74c3c !important; /* Red for closing action */
}

#pressE {
  background-color: #8e44ad !important; /* Purple for key press action */
}

#addAssignment {
  background-color: #2ecc71 !important; /* Bright green for adding */
}

#unassign {
  background-color: #c0392b !important; /* Dark red for removal */
}

#fullMark {
  background-color: #16a085 !important; /* Teal for completion */
}




#reload {
  background-color: #3498db !important; /* Blue for refresh */
}

#cross {
  background-color: #e74c3c !important; /* Red for close/cancel */
}

#close-tab {
  background-color: #e74c3c !important; /* Red for tab closing */
}


  body, html {
    background-color: #121212 !important;
    color: #e0e0e0 !important;
  }

    .c-body {
    background-color: #121212 !important;
    color: #e0e0e0 !important;
  }

  .session-switch {
    border: 1px solid #312e2e !important;
}

table {
    border-radius: 10px !important;
    overflow: hidden !important;
}
  table,  button {
    background-color: rgb(58 56 61) !important;
  color: #e2e2e2 !important;
  }

  html:not([dir=rtl]) .nav {
    padding-left: 5px !important;
}

input[type=radio],
input[type=checkbox] {
  box-sizing: border-box;
  padding: 0;

  background-color: #1f2937 !important;
  border: 1px solid #4b5563 !important; 
  accent-color: #10b981 !important;
}

  
  .card, header {
  border: 1px solid #333 !important;
background: #222 !important;
color: #e2e2e2 !important;
  }


 .col-md-4 .card img, button img {
   filter: invert(1) !important;
  border-radius: 50% !important;
 }

 select, input, textarea {
 background-color: #222 !important;
  border: 1px solid #3a3838 !important;
  color: #e2e2e2 !important;
 }

 .optionContainer {
 background: #111 !important;
 }

 .multiSelectContainer ul {
  border: 0px solid #ccc !important;
  }

 thead {
  background: #373636 !important;
 }

 th {
 color: #e2e2e2 !important;
 }

 td {
  color: #e2e2e2 !important;
  background-color: rgb(58 56 61) !important;

 }

 td .form-control {

  background: #222 !important;
  border: 1px solid #3a3838 !important;
  width: 45px;
  color: #e2e2e2 !important;
 }


 .MuiPagination-ul li{
 border-color: #514c4c !important;

 }

 .c-app.ph-admin-template .custom-pagination button, .instructor-analytics-details .custom-pagination button {
 border-color: #514c4c !important;
 color: #e2e2e2 !important;

 
 }

  .MuiPagination-ul li .Mui-selected {
   background: #111 !important;
  }

 .nav-item .active  {
  font-weight: bold !important;
  background-color: #373636 !important;
  border-color: #464747 #4e4f51 #373636  !important;
 }

 .nav-link {
 color: #cdd0d3 !important;
  border-color: #222 #222 #222 !important;
 }


 tr:nth-child(2n) {
   background: #373636 !important;
 }

 footer {
 background: #222 !important;
 border-top: 1px solid #3a3838 !important;
 }

 td button {
  background: #ce17173d !important;
  color: #ce1717d8;
 }

 .nav-tabs {
 border: 0 solid !important;
 }

 .ReactModal__Content.ReactModal__Content--after-open {
  background-color: #222 !important;
    border: 1px solid #222 !important;
 }

.btn-primary {
background-color: #111 !important;
border: 1px solid #222 !important;
}

.d-flex button{
   background-color: none !important;
   background: none !important;
}


.card-body label {
 color: #e2e2e2 !important;
}

.feedback-box label {
color: #e2e2e2 !important;
}

.assignment-evaluation-form .btn-copy-detection {
background-color: crimson !important;
}

.feedback-box {
background: #111;

}

.feedback-box .container .row h4 {
  padding-left: 5px !important;
  padding-top: 3px !important;
  padding-bottom: 3px !important;
  border-radius: 5px !important;
}

.card-body.border {
  border-radius: 5px !important;
  border: 1px solid #222 !important;
}

.quill {
      background: #222 !important;
  border-radius: 10px !important;
}


.ql-snow .ql-picker {
 color: #939393 !important;
}

.ql-toolbar.ql-snow {
   border-top-right-radius: 10px !important;
  background: #333 !important;
  border-top-left-radius: 10px !important;
  border: 1px solid #3c3939 !important;
}

.ql-snow {
  color: #939393 !important;
}

.ql-snow .ql-stroke {
  stroke: #969696 !important;
}


.ql-container.ql-snow {
  border: 0 solid !important;
}

.btn-info {
background-color: #22c55e6b !important;
border: 1px solid #22C55E !important;
}

.bg-dark {
  background: #222 !important;

}

.instructor__dashboard .right-sidebar {
   background: #222 !important;
  
}

.instructor__dashboard .data-wrapper p {
 color: #e2e2e2 !important;
}

.instructor__dashboard .data-wrapper h6 {
 color: #e2e2e2 !important;
 font-size: 30px !important;
}


/* Applies to all scrollable elements */
::-webkit-scrollbar {
width: 10px;
}

::-webkit-scrollbar-track {
background: #1e1e1e; /* Dark background for the track */
}

::-webkit-scrollbar-thumb {
background-color: #555;  /* Thumb color */
border-radius: 10px;
border: 2px solid #1e1e1e; /* Border to match track */
}

::-webkit-scrollbar-thumb:hover {
background-color: #888;
}


/* Applies dark mode styles */
input[type="number"],
input[type="date"] {
background-color: #1e1e1e;
color: #ffffff;
border: 1px solid #333;
border-radius: 6px;
padding: 8px 10px;
}




input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
-webkit-appearance: none;
margin: 0;
}

/* Firefox */
input[type="number"] {
-moz-appearance: textfield;
}





`;

    const styleTag = document.createElement("style");
    styleTag.textContent = darkCSS;
    styleTag.id = "dark-theme-style";
    document.head.appendChild(styleTag);
  }

  // Observe SPA route/data changes
  function observeDOMChanges() {
    const observer = new MutationObserver(() => {
      if (!document.getElementById("dark-theme-style")) {
        applyDarkTheme();
        themeChange();
      }
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  if (isDark === "true") {
    applyDarkTheme();
    observeDOMChanges();
  }

  // Apply theme on theme button click
  theme_btn.addEventListener("click", themeChange);
};
