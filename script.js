const chat=document.getElementById("chat");

function addMessage(sender,text){
chat.innerHTML+=`<p><b>${sender}:</b> ${text}</p>`;
}

async function sendText(){
const input=document.getElementById("textInput");
const msg=input.value;
input.value="";
addMessage("You",msg);

const res=await fetch("http://localhost:3000/chat",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify({message:msg})
});
const data=await res.json();
addMessage("Ayshaa",data.reply);
speak(data.reply);
}

function startVoice(){
const rec=new webkitSpeechRecognition();
rec.lang="en-US";
rec.onresult=e=>{
document.getElementById("textInput").value=e.results[0][0].transcript;
sendText();
};
rec.start();
}

function speak(text){
const u=new SpeechSynthesisUtterance(text);
speechSynthesis.speak(u);
}