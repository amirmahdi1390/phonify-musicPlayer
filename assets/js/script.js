let songsCover = document.querySelector(".img-cover");
let audioElemnt = document.querySelector(".audio-element");
let musicName = document.querySelector(".musicName");
let songsArtist = document.querySelector(".artist");
let playBtn = document.querySelector(".play");
let nextBtn = document.querySelector(".next");
let progressFiller = document.querySelector(".range-fill")
let prevBtn = document.querySelector(".prev");
let progressBar  = document.querySelector(".range")
let musicListUl = document.querySelector(".music-list");
let songsCurrentTime = document.querySelector(".currentTime")
let songsDurationTime = document.querySelector(".durationTime")

let items = '';
let songsState = "pause";
let songsIndex = 0;


songs.forEach((item,index)=>{
  console.log(item);
  
items += ` <li>
            <button class="music-item" data-playlist-toggler="" data-playlist-item="0" data-index="${index}">
              <img src="./assets/image/${item.songsName}.jpg" width="800" height="800" class="img-cover">
        
              <div class="item-icon">
                <span class="material-symbols-rounded">equalizer</span>
              </div>
            </button>
          </li>` 
          console.log(items);
          
});
musicListUl.innerHTML = items;
let musicItem = document.querySelectorAll(".music-item");
musicItem.forEach((i)=>{
 i.addEventListener("click",()=>{
  musicItem.forEach((e)=>{
    e.classList.remove("playing")
  })
  i.classList.add("playing")
  let musicItemIndex = i.dataset.index;
  songsInfoChanger(musicItemIndex)
  songsIndex = musicItemIndex;
  })
})

//---------------------------------------------------functions
function playSong(){
if(songsState =="pause"){
  audioElemnt.play();
  songsState = "play"
  playBtn.innerHTML ="||"
}else{
  audioElemnt.pause();
  songsState = "pause";
  playBtn.innerHTML ="▶"
}
};
function songsInfoChanger(index) {
  audioElemnt.setAttribute("src",`./assets/audio/${songs[index].songsName}.mp3`);
songsCover.setAttribute("src",`./assets/image/${songs[index].songsName}.jpg`);
musicName.innerHTML =`${songs[index].songsName}`;
songsArtist.innerHTML = `${songs[index].artistName}`;
audioElemnt.addEventListener("loadedmetadata", () => {
  songsDurationTime.innerHTML = formatTime(audioElemnt.duration);
});

audioElemnt.play();
songsState = "play"
playBtn.innerHTML ="||"

}
function nextSong (){
  musicItem[songsIndex].classList ="music-item";
  songsIndex++;
 
  
  if (songsIndex >= songs.length) {
    songsIndex = 0;
  
    
  }
 
  songsInfoChanger(songsIndex);
  musicItem[songsIndex].classList ="music-item playing";
};
function prevSong (){
  musicItem[songsIndex].classList ="music-item";

  songsIndex--;
  
  if (songsIndex < 0) {
  
    songsIndex = songs.length-1;
    
   
    
  }
 
  musicItem[songsIndex].classList ="music-item playing";
  
  songsInfoChanger(songsIndex);
};
function formatTime(time) {
  let min = Math.floor(time / 60);
  let sec = Math.floor(time % 60);
  if (sec < 10) {
    sec = `0${sec}`;
  }
  return `${min}:${sec}`;
}

//-----------------------------------------------------------------eventsListeners
playBtn.addEventListener("click", ()=>{
  
  
  playSong();
});
nextBtn.addEventListener("click",()=>{
  nextSong();
});
prevBtn.addEventListener("click",()=>{
  prevSong();
})
audioElemnt.addEventListener("timeupdate",()=>{
  let progressPercent = (audioElemnt.currentTime / audioElemnt.duration) *100;
   progressFiller.style.width = `${progressPercent+0.8}%`
   songsCurrentTime.innerHTML = formatTime(audioElemnt.currentTime);
 if(isNaN(progressPercent)){
  progressPercent = 0;
 }else{
 progressBar.value = `${progressPercent}`;
 }
})
progressBar.addEventListener("click",(e)=>{
let width = progressBar.clientWidth;
let clickX = e.offsetX;
let duration = audioElemnt.duration;
audioElemnt.currentTime = (clickX / width)* duration;
})
//-----------------------------------------------------------------------------------
