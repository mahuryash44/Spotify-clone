console.log("lets write javascript");

let songs;
let currfolder;

function formatTime(seconds) {
    seconds = Math.floor(seconds);

    let minutes = Math.floor(seconds / 60);
    let remainingSeconds = seconds % 60;

    minutes = String(minutes).padStart(2, '0');
    remainingSeconds = String(remainingSeconds).padStart(2, '0');

    return `${minutes}:${remainingSeconds}`;
}







let currentsong = new Audio();
async function getsongs(folder) {



currfolder = folder
    let a = await fetch(`http://192.168.1.8:3000//${folder}/`)
    let response = await a.text()

    let div = document.createElement("div")
    div.innerHTML = response
    let as = div.getElementsByTagName("a")

   songs = []
    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3"))
            songs.push(element.href.split(`/${folder}/`)[1])
    }
    

    let songul = document.querySelector(".songlist").getElementsByTagName("ul")[0]
    songul.innerHTML = ""
    for (const song of songs) {
        songul.innerHTML = songul.innerHTML + `<li> 
    
    <img class="invert" src="music.svg" alt="">
                        <div class="info">
                            <div>${song.replaceAll("%20", " ")}</div>
                            <div>Yash</div>
                        </div>

                        <div class="playnow">
                            <span>PLay now</span>
                           <img class="invert" src="play.svg" alt="">
                        </div>
     </li>`
    }

    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playmusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })

return songs;
}

const playmusic = (track, pause = false) => {
    currentsong.src = `/${currfolder}/` + track
    if (!pause) {

        currentsong.play()
        play.src = "pause.svg"
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00 / 00:00"

}


async function displayalbums() {
  let a = await fetch(`http://127.0.0.1:3000/songs/`)
    let response = await a.text()
    let div = document.createElement("div")
    div.innerHTML = response
    let anchors = div.getElementsByTagName("a")
    Array.from(anchors).forEach(e=>{
      if(e.href.includes("/songs")){
        console.log(e.href.split("/").slice(-2)[0]);
        
      }
    })
   
    
}


async function main() {


  await getsongs("songs/ncs")
    playmusic(songs[0], true)
    // console.log(songs);


    //display all albums
    displayalbums()



    play.addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play()
            play.src = "pause.svg"
        }
        else {
            currentsong.pause()
            play.src = "play.svg"
        }
    })


    currentsong.addEventListener("timeupdate", () => {
       
        document.querySelector(".songtime").innerHTML = `${formatTime(currentsong.currentTime)}/${formatTime(currentsong.duration)}`
        document.querySelector(".circle").style.left = (currentsong.currentTime / currentsong.duration)*100 + "%"

    })

//add event listner to seekbar
    document.querySelector(".seekbar").addEventListener("click" , (e) => {
      let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100
      document.querySelector(".circle").style.left = percent + "%"
      currentsong.currentTime = ((currentsong.duration)* percent) / 100
    }
    )

//add event listner for hamburger
document.querySelector(".hamburger").addEventListener("click" , () => {
  document.querySelector(".left").style.left = "0"
})

//add event listner for close hamburger

document.querySelector(".close").addEventListener("click" , () => {
  document.querySelector(".left").style.left = "-120%"
})

// add an event listner to previous
previous.addEventListener("click" , () => {
  console.log("previous clicked");
  console.log(currentsong);
  let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
  if((index-1) >= 0){
    playmusic(songs[index-1])
  }
})


// add an event listner to next
next.addEventListener("click" , () => {
  console.log("next clicked");
  currentsong.pause()
  let index = songs.indexOf(currentsong.src.split("/").slice(-1)[0])
  if((index+1) < songs.length){
    playmusic(songs[index+1])
  }
  
})

//add event listner to volume

document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change" , (e) => {
  console.log("setting volume to" , e.target.value)
  currentsong.volume = parseInt(e.target.value)/100
})

// load the playlist when card is clicked
Array.from(document.getElementsByClassName("card")).forEach(e=> {
  e.addEventListener("click" , async item=>{
    songs = await getsongs(`songs/${item.currentTarget.dataset.folder}`)
  })
})

}
main()