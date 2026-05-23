const video =
document.getElementById("video");

/* HIDE INITIALLY */

video.style.display =
"none";

/* ASK MIC */

navigator.mediaDevices
.getUserMedia({audio:true})

.then(stream=>{

/* AUDIO */

const audioContext =
new AudioContext();

audioContext.resume();

const mic =
audioContext
.createMediaStreamSource(stream);

const analyser =
audioContext
.createAnalyser();

analyser.fftSize = 512;

mic.connect(analyser);

const data =
new Uint8Array(
analyser.frequencyBinCount
);

/* SHOW VIDEO */

video.style.display =
"block";

/* LOAD VIDEO */

video.load();

/* PLAY VIDEO */

setTimeout(()=>{

video.play();

},300);

let paused = false;

let resumed = false;

/* EXACT PAUSE */

video.addEventListener(
"timeupdate",

()=>{

if(
video.currentTime >= 0.5
&& !paused
){

paused = true;

video.pause();

console.log(
"Paused at:",
video.currentTime
);

}

});

/* DETECT BLOW */

function detect(){

/* ONLY AFTER PAUSE */

if(paused && !resumed){

analyser
.getByteTimeDomainData(data);

let volume = 0;

for(
let i=0;
i<data.length;
i++
){

volume +=
Math.abs(data[i]-128);

}

volume /= data.length;

/* DEBUG */

console.log(volume);

/* BLOW DETECTED */

if(volume > 25){

resumed = true;

video.play();

console.log(
"Blow detected"
);

}

}

/* LOOP */

setTimeout(
detect,
40
);

}

detect();

});