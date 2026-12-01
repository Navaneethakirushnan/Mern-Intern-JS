const buttonList = document.querySelector("#buttonList");

buttonList.addEventListener("click", (event) => {

    const button = event.target.closest("button");

    if (!button) return;

    console.log("You clicked:", button.dataset.name);

});