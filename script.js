// main();
let currentSongs = new Audio();
let songs;
let currfolder;

function secondsToMinutes(seconds) {
  // Ensure the seconds value is an integer
  if (isNaN(seconds) || seconds < 0) {
    return "00:00";
  }
  seconds = Math.floor(seconds);

  // Calculate minutes and seconds
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  // Format minutes and seconds as two digits
  const formattedMinutes = String(minutes).padStart(2, "0");
  const formattedSeconds = String(remainingSeconds).padStart(2, "0");

  // Return formatted time
  return `${formattedMinutes}:${formattedSeconds}`;
}

async function getSongs(folder) {
  currFolder = folder;
  try {
    let response = await fetch(`/${folder}`);
    let textResponse = await response.text();
    let div = document.createElement("div");
    div.innerHTML = textResponse;
    let as = div.getElementsByTagName("a");
    let songs = [];
    for (let index = 0; index < as.length; index++) {
      const element = as[index];
      if (element.href.endsWith(".mp3")) {
        // Extract the song name and decode it
        //change
        let songName = decodeURIComponent(
          element.href
            .split(`/${folder}`)[1]
            .replace(".mp3", "")
            .replace(/[^a-zA-Z0-9\s]/g, " ")
            .replace("256k", "")
            .trim()
        );
        songs.push(songName);
      }
    }
    return songs;
  } catch (error) {
    console.error("Error fetching songs:", error);
  }
}

async function main() {
  // Load a default playlist

  songs = await getSongs("songs");
  playMusic(songs[0], true);
  console.log(songs);
  let songsUl = document.querySelector(".songlist ul");

  for (const song of songs) {
    songsUl.innerHTML += `
            <li>
                <div class="info">
                    <img src="music.svg" class="invert" alt="">
                    <div id="songname">${song.replaceAll("_", " ")}</div>
                </div>
                <div class="playnow">
                    <img src="play.svg" alt="">
                </div>
            </li>`;
  }

  // Attach click event listeners after rendering the list
  Array.from(document.querySelectorAll(".songlist li")).forEach((e) => {
    e.addEventListener("click", (element) => {
      let songName = e.querySelector(".info #songname").textContent.trim();
      playMusic(songName);
    });
  });

  await loadPlaylist("defaultPlaylist");

  //listen for timeupdate event
  currentSongs.addEventListener("timeupdate", () => {
    console.log(currentSongs.currentTime, currentSongs.duration);
    document.querySelector(".songtime").innerHTML = `
    ${secondsToMinutes(currentSongs.currentTime)} / ${secondsToMinutes(
      currentSongs.duration
    )}
     `;
    document.querySelector(".circle").style.left =
      (currentSongs.currentTime / currentSongs.duration) * 100 + "%";
  });

  //add an eventlistner on seekbar
  document.querySelector(".seekbar").addEventListener("click", (e) => {
    let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
    document.querySelector(".circle").style.left = percent + "%";
    currentSongs.currentTime = (currentSongs.duration * percent) / 100;
  });
  //Add an event listner for humburger
  document.querySelector(".humburge").addEventListener("click", (e) => {
    document.querySelector(".left").style.left = "0";
  });
  //Add an event listner for close
  document.querySelector(".closel").addEventListener("click", (e) => {
    document.querySelector(".left").style.left = "-100%";
  });
  // add an Event listner to prev
  previous.addEventListener("click", () => {
    console.log("previsus click");

    let index = songs.indexOf(
      currentSongs.src
        .split("/songs/")[1]
        .replace(".mp3", "")
        .replace(/[^a-zA-Z0-9\s]/g, " ")
        .replace("256k", "")
        .trim()
    );

    if (index - 1 >= 0) {
      playMusic(songs[index - 1]);
    }
  });
  // add an Event listner to next

  next.addEventListener("click", () => {
    console.log("previsus click");

    let index = songs.indexOf(
      currentSongs.src
        .split("/songs/")[1]
        .replace(".mp3", "")
        .replace(/[^a-zA-Z0-9\s]/g, " ")
        .replace("256k", "")
        .trim()
    );

    if (index + 1 > length) {
      playMusic(songs[index + 1]);
    }
  });

  //add an event to volume
  document
    .querySelector(".range")
    .getElementsByTagName("input")[0]
    .addEventListener("change", (e) => {
      console.log("settingh valume to", e.target.value);
      currentSongs.volume = parseFloat(e.target.value) / 100;
    });
}
main();

const playMusic = (track, pause = false) => {
  // Format the song name to be consistent with other names in the list
  let formattedTrack = track
    .replace(/_/g, " ")
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .replace("256k", "")
    .trim();

  // Replace spaces with underscores in the song file name
  let songFileName = track.replace(/\s/g, "_") + ".mp3";

  // Update the audio source
  currentSongs.src = `songs/${songFileName}`; //cg

  console.log(formattedTrack + " is playing....");

  if (!pause) {
    play.src = "pause.svg";
    currentSongs
      .play()
      .catch((error) => console.error("Playback error:", error));
  }

  // Update the song info display with the formatted track name
  document.querySelector(".songinfo").innerHTML = formattedTrack;
  document.querySelector(".songtime").innerHTML = "00 / 00:00";
};

//attach an event listner to play ,next and previous

play.addEventListener("click", () => {
  if (currentSongs.paused) {
    currentSongs.play();
    play.src = "pause.svg";
  } else {
    currentSongs.pause();
    play.src = "play2.svg";
  }
});
//single song play
document.getElementById("ashiqui").addEventListener("click", () => {
  playMusic("Aasan_Nahin_Yahan", false);
});
document.getElementById("sajni").addEventListener("click", () => {
  playMusic("O_Sajani_Re", false);
});
document.getElementById("banikhule").addEventListener("click", () => {
  playMusic("Beni_Khuley", false);
});

document.getElementById("afreen").addEventListener("click", () => {
  playMusic("Afreen_Afreen", false);
});

document.getElementById("vekamleya").addEventListener("click", () => {
  playMusic("Ve_kamleya", false);
});

document.getElementById("mainu_lenga").addEventListener("click", () => {
  playMusic("Lehanga___Jass_Manak", false);
});

// testing
async function loadPlaylist(folder) {
  songs = await getSongs(folder);
  if (songs && songs.length > 0) {
    playMusic(songs[0], true);
    console.log(songs);
    let songsUl = document.querySelector(".songlist ul");
    songsUl.innerHTML = ""; // Clear existing list

    for (const song of songs) {
      songsUl.innerHTML += `
          <li>
              <div class="info">
                  <img src="music.svg" class="invert" alt="">
                  <div id="songname">${song.replaceAll("_", " ")}</div>
              </div>
              <div class="playnow">
                  <img src="play.svg" alt="">
              </div>
          </li>`;
    }

    // Attach click event listeners after rendering the list
    Array.from(document.querySelectorAll(".songlist li")).forEach((e) => {
      e.addEventListener("click", (element) => {
        let songName = e.querySelector(".info #songname").textContent.trim();
        playMusic(songName);
      });
    });
  } else {
    console.error("No songs found in the playlist");
  }
}

document.getElementById("playlist1").addEventListener("click", () => {
  loadPlaylist("playlist1");
});

document.getElementById("playlist2").addEventListener("click", () => {
  loadPlaylist("playlist2");
});

// Add more for each playlist card

window.onload = () => {
  loadPlaylist("songs2");
};
