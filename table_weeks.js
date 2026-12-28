    
    
    const rows2          =    document.querySelector("#rows2");
    const reset          =    document.querySelector("#reset");




chrome.storage.local.get(["week"], (data) => {
    const days = data.week ?? [];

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
        let PPs = Losses * 20 + Draws * 10 - Wins * 5;
        let lichessGames = 0;
        while (PPs > 100) {
            PPs -= 10;
            lichessGames += 1;
        }

        const row = rows2.insertRow();
        const values = [i / 7 + 1, games, Losses, Draws, Wins, PPs, lichessGames, "-"];
        for (const value of values) {
            row.insertCell().textContent = value;
        }
    }
});