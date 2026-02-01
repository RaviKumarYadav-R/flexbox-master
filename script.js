const flexContainer = document.querySelector(".flex-container");
const selectElement = document.querySelectorAll("select");

const flexStyles = {
  "flexDirection": "row",
  "justifyContent": "flex-start",
  "alignItems": "stretch",
  "flexWrap": "nowrap",
  gap: "0",
};

function generatedCss() {
  const dummyCss = `.container {
  display: flex;
  flex-direction: ${flexStyles["flexDirection"]};
  justify-content: ${flexStyles["justifyContent"]};
  align-items: ${flexStyles["alignItems"]};
  flex-wrap: ${flexStyles["flexWrap"]};
  gap: ${flexStyles["gap"]};
}`;

  document.querySelector(".output").textContent = dummyCss;
}

selectElement.forEach((select) => {
  select.addEventListener("change", (e) => {
    const { name, value } = e.target;
    flexContainer.style[name] = value;
    flexStyles[name] = value;
    generatedCss();
  });
});


generatedCss()