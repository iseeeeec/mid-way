console.log('2) the words checker is here');

function caption_checker() {
  document.querySelectorAll(".ytp-caption-segment").forEach(function (line) {
    console.log(line.textContent);
  });
}

function start_watching() {
  const container = document.querySelector(".ytp-caption-window-container");

  if (container) {
    console.log("container found");

    const observer = new MutationObserver(function () {
      caption_checker();
    });

    observer.observe(container, {
      childList: true,
      subtree: true,
      characterData: true
    });

    clearInterval(refined);
  }
}

let refined = setInterval(start_watching, 1000);