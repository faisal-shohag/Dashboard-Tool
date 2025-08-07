const assignmentHistory = () => {
  const history_btn = getElement(true, "historyBtn");

  const historyEngine = () => {
    createHistoryModal();
    let historyData = getHistory();
    historyData.sort((a, b) => new Date(a.submissionDate) - new Date(b.submissionDate) )
    const modalContent = document.getElementById("modal-body");

    if(!historyData.length) {
        modalContent.innerHTML = `<div style="text-align: center; font-weight: bold; font-size: 17px; margin-top: 20px; margin-bottom: 20px;">No history found!</div>`
        return;
    }

    modalContent.innerHTML = `
        <table style="width: 100%; border-collapse: collapse; background-color: #2a2a2a; font-family: 'Inter'; color: #e0e0e0; margin-top: 10px;">
            <thead>
                <tr>
                <th style="padding: 12px; text-align: left; border-bottom: 2px solid #444; font-weight: 600;">No.</th>
                    <th style="padding: 12px; text-align: left; border-bottom: 2px solid #444; font-weight: 600;">Name</th>
                    <th style="padding: 12px; text-align: left; border-bottom: 2px solid #444; font-weight: 600;">Roll</th>
                    <th style="padding: 12px; text-align: left; border-bottom: 2px solid #444; font-weight: 600;">Phone</th>
                    <th style="padding: 12px; text-align: left; border-bottom: 2px solid #444; font-weight: 600;">Email</th>
                    <th style="padding: 12px; text-align: left; border-bottom: 2px solid #444; font-weight: 600;">Submission Date</th>
                    <th style="padding: 12px; text-align: left; border-bottom: 2px solid #444; font-weight: 600;">Opened at</th>
                </tr>
            </thead>
            <tbody>
                ${historyData
                  .map(
                    (data, index) => `
                    <tr style="border-bottom: 1px solid #444;" onmouseover="this.style.backgroundColor='#3a3a3a'" onmouseout="this.style.backgroundColor='transparent'">
                        <td style="padding: 12px;">${index+1}</td>
                        <td style="padding: 12px;">${data.name}</td>
                        <td style="padding: 12px;">${data.roll}</td>
                        <td style="padding: 12px;">${data.phone}</td>
                        <td style="padding: 12px;">${data.email}</td>
                        <td style="padding: 12px;">${
                          data.submissionDate || "N/A"
                        }</td>
                        <td style="padding: 12px;">${new Date(
                          data.historyCreatedAt
                        ).toLocaleString()}</td>
                    </tr>
                `
                  )
                  .join("")}
            </tbody>
        </table>
    `;
  };

  history_btn.addEventListener("click", historyEngine);
};

const historySaver = (elements) => {
  const name = elements[0].innerText;
  const roll = elements[1].innerText;
  const phone = elements[2].innerText;
  const email = elements[3].innerText;
  const submissionDate = elements[4].innerText;
  const historyData = getHistory();

  if(historyData.find(data => data.email === email)) return;

  if (historyData.length >= 15) {
    historyData.shift();
  }
  historyData.push({
    name,
    roll,
    phone,
    email,
    submissionDate,
    historyCreatedAt: new Date(),
  });
  localStorage.setItem("history", JSON.stringify(historyData));
  console.log(historyData);
};

const getHistory = () => {
  return localStorage.getItem("history")
    ? JSON.parse(localStorage.getItem("history"))
    : [];
};

function createHistoryModal() {
  // Create overlay
  const modal = document.createElement("div");
  modal.id = "historyModal";
  Object.assign(modal.style, {
    position: "fixed",
    top: "0",
    left: "0",
    fontFamily: 'Inter',
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: "999999",
  });

  // Create modal content container
  const modalContent = document.createElement("div");
  Object.assign(modalContent.style, {
    background: "#222",
    color: "#ffff",
    padding: "20px",
    minWidth: "500px",
     fontFamily: 'Inter',
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.3)",
    position: "relative",
  });

  // Close button
  const closeBtn = document.createElement("span");
  closeBtn.innerHTML = "&times;";
  Object.assign(closeBtn.style, {
    position: "absolute",
    top: "10px",
    right: "15px",
    fontSize: "24px",
    cursor: "pointer",
  });

  // Title
  const title = document.createElement("h4");
  title.innerText = "Assignment History";

  // Body content
  const body = document.createElement("div");
  body.id = "modal-body";

  // Append elements
  modalContent.appendChild(closeBtn);
  modalContent.appendChild(title);
  modalContent.appendChild(body);
  modal.appendChild(modalContent);
  document.body.appendChild(modal);

  // Close handlers
  closeBtn.addEventListener("click", () => {
    document.body.removeChild(modal);
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      document.body.removeChild(modal);
    }
  });
}
