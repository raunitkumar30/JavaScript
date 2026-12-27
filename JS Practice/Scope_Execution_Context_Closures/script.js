function createToaster(config) {
    let posX = config.positionX === "right" ? "right-5 items-end" : "left-5 items-start";
    let posY = config.positionY === "top" ? "top-5" : "bottom-5";

    let container = document.createElement("div");
    container.className = `fixed ${posY} ${posX} flex flex-col gap-3 pointer-events-none z-50`;
    document.body.appendChild(container);

    return function (notify) {
        let div = document.createElement("div");

        let themeClasses = config.theme === "dark"
            ? "bg-gray-800 text-white"
            : "bg-white text-gray-900";

        div.className = `${themeClasses} px-6 py-3 rounded shadow-lg transition-opacity duration-300`;
        div.textContent = notify;

        container.appendChild(div);

        let durationMs = (Number(config.duration) || 3) * 1000;
        setTimeout(function () {
            div.classList.add("opacity-0");
            setTimeout(function () {
                div.remove();
            }, 300);
        }, durationMs);
    };
}

let toaster1 = createToaster({
    positionX: "right",
    positionY: "top",
    theme: "dark",
    duration: "3",
});

toaster1("This is dummy notification!");
toaster1("This is dummy notification!");

let toaster2 = createToaster({
    positionX: "left",
    positionY: "top",
    theme: "dark",
    duration: "3",
});

toaster2("This is dummy notification 2!");
toaster2("This is dummy notification 2!");
