let Display=document.getElementById("display");

function appendvalue(value){
    Display.value+=value;
}

function clearDisplay(){
    Display.value="";
}

function calculate(){
    try{
        Display.value=eval(Display.value)
    }
    catch{
        Display.value="error"
    }
}