let start = document.querySelector("#start");
let reset = document.querySelector("#reset");
let progress = document.querySelector("#progress");
let percentage = document.querySelector("#percentage");
let sta = document.querySelector("#status");

let count = 0;
let timer;


start.addEventListener("click", function (delts) {
    start.disabled =true;
    start.textContent = "Downloading.....";
    sta.textContent = "Downloading.....";
    timer= setInterval(function () {
            count++;
            progress.style.width = `${count}%`;
            percentage.textContent=`${count}%`;

            if(count===100){
                clearInterval(timer);
                start.textContent="Completeed!";
                sta.textContent="Completed!";
            }
    }, 30)
})


reset.addEventListener("click", function (delts) {
    clearInterval(timer);
    count=0;
    progress.style.width="0%";
    percentage.textContent="0%";
    sta.textContent = "Ready to download";
    start.textContent = "Start Download";
    start.disabled=false;
});