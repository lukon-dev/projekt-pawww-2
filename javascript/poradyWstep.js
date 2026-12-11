function startPorady(){
    if(!document.getElementById("poradyWstep")) return;
    const xhr = new XMLHttpRequest();
    xhr.onreadystatechange = function(){
        if(xhr.readyState === 4 && xhr.status === 200){
            document.getElementById("poradyWstep").innerHTML = xhr.responseText;
        }
    };
    xhr.open("GET", "dane/dane.txt", true);
    xhr.send();
}