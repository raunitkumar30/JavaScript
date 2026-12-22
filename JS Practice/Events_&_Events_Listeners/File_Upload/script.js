let fileInput = document.querySelector('#fileInput');
let btn = document.querySelector('#btn');

btn.addEventListener('click', function() {
    fileInput.click();
});

fileInput.addEventListener('change',function(event){
    const file=event.target.files[0];

    if(file){
        btn.textContent=file.name;
    }
});