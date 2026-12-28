
const box = document.createElement("div");

const text = document.createElement("div");
const totalText = document.createElement("div");
const btn = document.createElement("button");
let PPs=0;
let lichessGames=0;

function updatePanel(){
    chrome.storage.local.get(["week"], (data) => {
    const days = data.week ?? [];

        let ttl_PPs=0;
        let ttl_lichessGames=0;
    for (let i = 0; i < days.length; i += 7) {
        const group = days.slice(i, i + 7);

        // totals start at 0 for every week
        let games = 0;
        let Losses = 0;
        let Draws = 0;
        let Wins = 0;

        for (const day of group) {
            games += day.games;
            Losses += day.Losses;
            Draws += day.Draws;
            Wins += day.Wins;
        }

        // the 100 limit applies to the whole week
         PPs = Losses * 20 + Draws * 10 - Wins * 5;
         lichessGames = 0;
        while (PPs > 100) {
            PPs -= 10;
            lichessGames += 1;
               
               
            
        }
                ttl_PPs+=PPs;
                ttl_lichessGames+=lichessGames;
      }
      totalText.textContent = `Total PPs: ${ttl_PPs} | Total games: ${ttl_lichessGames}`;
      text.textContent = `This week PPs: ${PPs} | This week games: ${lichessGames}`;
    btn.textContent = "Reset";

});


}
     updatePanel();

box.style.position = "fixed";   // stays while you scroll
box.style.top = "10px";
box.style.right = "10px";
box.style.zIndex = "999999";    // above the page
box.style.background = "black";
box.style.color = "white";
box.style.padding = "8px";


btn.addEventListener("click", updatePanel);
box.append(text,totalText,btn);
document.body.append(box);

chrome.storage.onChanged.addListener(updatePanel);