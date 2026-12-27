
let puzzels_games=0;
let rateofpp=20;//pp is the rate of the pyzzel punechement
const L_games= document.querySelector(".the-lost-game");
const button = document.querySelector(".c_done");
const result = document.querySelector(".result");
const leftpuzzel = document.querySelector(".left");


let Target ;
function puzzel_claculation() {
  chrome.storage.local.get(["wins", "losses"], (data) => {
          puzzels_games=L_games.value*rateofpp;// how many puzzzel you would solve
    const startTotal =( data.wins??0) + (data.losses ??0 )// wins + losses right now (keep ?? 0)
    chrome.storage.local.set({ puzzels_games, startTotal });  // your two new names
    result.textContent = `your pp: ${puzzels_games}`;

        });}


chrome.storage.local.get(["wins", "losses", "puzzels_games", "startTotal",], (data) => {
  const Done = (data.wins??0) + (data.losses??0)-(data.startTotal??0);//the total of the puzzel you reach;  // current total − saved startTotal
  const Left = data.puzzels_games -  Done;//what is say from puzzel to play;  // saved goal − done
         if(Left<=0){
                        leftpuzzel.textContent = "No pp left!";
                    }else {
                    leftpuzzel.textContent = `${Left} pp left`;
                    }
});



button.addEventListener("click", puzzel_claculation);