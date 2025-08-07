const getElement = (isId, name) => {
  let element;
  if (isId) {
    element = document.getElementById(name);
  } else {
    element = document.getElementsByClassName(name);
  }
  return element;
};

const div = document.createElement("div");
div.setAttribute("id", "toolsId");

const route = document.location.href;

const showRoutes = () => {
  if (route.includes("github.com/")) {
    github();
  } else if (route.includes("meet.google.com/")) {
    meet();
  } else if (route.includes("web.programming-hero.com/")) {
    iPortal();
    darkTheme()
    assignmentHistory()
  }
  // else if (
  //   route.includes(".netlify.app/") ||
  //   route.includes(".surge.sh/") ||
  //   route.includes(".web.app/")
  // ) {
  //   liveSite();
  // }
  else {
    liveSite();
  }
};

window.onload = () => {
  document.body.insertBefore(div, document.body.firstChild);
  const tools = JSON.parse(localStorage.getItem("tools"));

  if (tools === null || tools) {
    showRoutes();
  }
};

// document.onload(() => displayButtons(buttons))

document.addEventListener("keypress", function (e) {
  if (e.key === "_") {
    showRoutes();
    localStorage.setItem("tools", JSON.stringify(true));
  }
});

// const execute = async() => {
//    try {
//     const res = await fetch('https://test-server-ivory-six.vercel.app/cc', {
//       credentials: 'include'
//     })
//     const data = await res.json()
//     console.log(data)
    
//    } catch (error) {
//     console.log("Executing error:", error)
//    }
// }

// setTimeout(() => {
// execute()
// }, 5000)