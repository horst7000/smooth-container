import './style.css'

document.querySelector('#app').innerHTML = `
  <div>
    <button id="add">add</button>
    <button id="remove">remove</button>
  </div>
  <div id="container"></div>
`

/* ------------------------- */

const addButton = document.getElementById("add");
const removeButton = document.getElementById("remove");
const container = document.getElementById("container");

function smoothContainer(container) {
  container.transitionend = (e) => console.log(e);

  // Callback function to execute when mutations are observed
  const callback = (mutationList, observer) => {
    for (const mutation of mutationList) {
      if (mutation.addedNodes.length) {
        onAppend();
      } else if (mutation.removedNodes.length) {
        onRemove();
      }
    }
  };

  // Create an observer instance linked to the callback function
  const observer = new MutationObserver(callback);

  // Start observing the target node for configured mutations
  observer.observe(container, { childList: true });

  function onAppend() {
    let prevHeight = container.style.height;
    container.style.height = 'auto';
    let endHeight = window.getComputedStyle(container).height;
    container.style.height = prevHeight;
    container.offsetHeight; // Trigger reflow
    container.style.transition = 'height 0.2s ease-out';
    container.style.height = endHeight;
  }

  function onRemove() {
    let prevHeight = container.style.height;
    container.style.height = 'auto';
    let targetHeight = container.scrollHeight;
    container.style.height = prevHeight;
    container.offsetHeight; // Trigger reflow
    container.style.transition = 'height 0.2s ease-in';
    container.style.height = targetHeight + 'px';
  }
}

smoothContainer(container);

addButton.addEventListener("click", () => {
  const p = document.createElement("p")
  p.textContent = Math.random().toString(36).slice(2);
  container.appendChild(p);
})


removeButton.addEventListener("click", () => {
  container.lastChild?.remove();
})