let mood = "";
let pacing = "";
let audioContext;
let masterGain;

function selectOption(type, value){
if(type === "mood") mood = value;
if(type === "pacing") pacing = value;

document.querySelectorAll(".card").forEach(c=>c.classList.remove("selected"));
event.target.classList.add("selected");
}

function generateScore(){

if(!mood || !pacing){
alert("Please select mood and pacing.");
return;
}

audioContext = new (window.AudioContext || window.webkitAudioContext)();
masterGain = audioContext.createGain();
masterGain.connect(audioContext.destination);

let intensity = document.getElementById("intensity").value;
masterGain.gain.value = intensity;

let config = getConfig(mood, pacing);

playPad(config);
playPulse(config);
playMelody(config);

startVisualizer();

document.getElementById("status").innerText =
"Generating " + mood + " cinematic score...";
}

function stopScore(){
if(audioContext){
audioContext.close();
document.getElementById("status").innerText = "Stopped.";
}
}

function getConfig(mood, pacing){

let bpm = 80;
if(pacing === "slow") bpm = 70;
if(pacing === "medium") bpm = 90;
if(pacing === "fast") bpm = 120;

let scale = [261,293,329,349,392,440];

if(mood === "dark" || mood === "suspense"){
scale = [261,311,349,392,415];
}

return { bpm, scale };
}

function playPad(config){

let osc = audioContext.createOscillator();
let gain = audioContext.createGain();

osc.type = "sawtooth";
osc.frequency.value = config.scale[0];

osc.connect(gain);
gain.connect(masterGain);

gain.gain.setValueAtTime(0.2, audioContext.currentTime);

osc.start();
}

function playPulse(config){

let beatDuration = 60 / config.bpm;

for(let i=0;i<32;i++){
let osc = audioContext.createOscillator();
let gain = audioContext.createGain();

osc.frequency.value = config.scale[0] / 2;
osc.type = "square";

osc.connect(gain);
gain.connect(masterGain);

let time = audioContext.currentTime + i*beatDuration;

gain.gain.setValueAtTime(0.4, time);
gain.gain.exponentialRampToValueAtTime(0.001, time + beatDuration);

osc.start(time);
osc.stop(time + beatDuration);
}
}

function playMelody(config){

let beatDuration = 60 / config.bpm;

for(let i=0;i<16;i++){
let osc = audioContext.createOscillator();
let gain = audioContext.createGain();

osc.frequency.value =
config.scale[Math.floor(Math.random()*config.scale.length)];

osc.type = "sine";

osc.connect(gain);
gain.connect(masterGain);

let time = audioContext.currentTime + i*beatDuration*2;

gain.gain.setValueAtTime(0.3, time);
gain.gain.exponentialRampToValueAtTime(0.001, time + beatDuration*2);

osc.start(time);
osc.stop(time + beatDuration*2);
}
}

function startVisualizer(){

let barsContainer = document.getElementById("bars");
barsContainer.innerHTML = "";

for(let i=0;i<40;i++){
let bar = document.createElement("div");
bar.style.height = Math.random()*100 + "px";
barsContainer.appendChild(bar);
}
}