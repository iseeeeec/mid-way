    console.log('whatch out👀...the master of all extensions is here sprite you leges and fly 🪽 free or stay and have my babey -> ');




    const Days          =    document.querySelector("#Days");
    const games         =    document.querySelector("#games");
    const Losses        =    document.querySelector("#Losses");
    const Draws         =    document.querySelector("#Draws");
    const Wins          =    document.querySelector("#Wins");
    const btt_add       =    document.querySelector("#button-add");
    const btt_change    =    document.querySelector("#button-change");
    const btt_remove    =    document.querySelector("#button-remove");
    const btt_removeall =    document.querySelector("#button-remove-all")
    const btt_backup    =    document.querySelector("#btt-backup");
    const btt_restore   =    document.querySelector("#btt-restore");
    const piked_file    =    document.querySelector("#restore-file");
    const rows1          =    document.querySelector("#rows1");



    const L_rateofpp    = 20;
    const D_rateofpp    = 10;
    const W_rateofpp    = 5;
    const week          = [];  

    let todayNumber;



    function add_to_sheet(){

                    const today = buildDay(); 
                    if (week.some(b => b.Days === today.Days)) return;
                       week.push(today);
                        chrome.storage.local.set({ week });
                                showday(today);  
    }

    function showday(day){
        const row = rows1.insertRow();
            row.insertCell().textContent = day.Days;  // first cell
            row.insertCell().textContent = `${day.games}/5`;
            row.insertCell().textContent = day.Losses;
            row.insertCell().textContent = day.Draws;
            row.insertCell().textContent = day.Wins; 
            row.insertCell().textContent = day.PPs;
            row.insertCell().textContent = day.lichess_Ps;

        }
    function clear_sheet(){

        chrome.storage.local.remove("week"); // forget the saved list
        week.length = 0;                     // empty the array
        rows1.textContent = "";            // empty the table body
    }
function calculate(day) {
    day.lichess_Ps = 0;   // start fresh
    day.PPs = (day.Losses * L_rateofpp) + (day.Draws * D_rateofpp) - (day.Wins * W_rateofpp);

    while (day.PPs > 100) {
        day.PPs -= 10;
        day.lichess_Ps += 1;
    }
}

function buildDay() {
    const highest = Math.max(0, ...week.map(t => t.Days));
   const next = Math.max(todayNumber, highest + 1);
    const today = {
        Days: Days.value === "" ?  next : Number(Days.value),
        games: Number(games.value),
        Losses: Number(Losses.value),
        Draws: Number(Draws.value),
        Wins: Number(Wins.value)
    };
    calculate(today);
    return today;
}

function pick_one_row_tochange() {
    const day_index = Number(document.querySelector("#pick-day").value);

    for (let i = 0; i < week.length; i++) {
        if (week[i].Days === day_index) {
            const day = week[i];

            // only filled boxes change the day
            if (games.value !== "")  day.games  = Number(games.value);
            if (Losses.value !== "") day.Losses = Number(Losses.value);
            if (Draws.value !== "")  day.Draws  = Number(Draws.value);
            if (Wins.value !== "")   day.Wins   = Number(Wins.value);

            calculate(day);
            chrome.storage.local.set({ week });

            rows1.textContent = "";
            for (const savedDay of week) showday(savedDay);
            break;
        }
    }
}

 
function pick_one_row_toremove(){
            const picked_day =document.querySelector("#pick-day")  ;
            const day_index =Number(picked_day.value) ; 

        for (let i = 0; i < week.length; i++) {
                
                if(week[i].Days===day_index){
                        week.splice(i, 1);   // remove 1 item at position i
                        chrome.storage.local.set({ week });         
                            rows1.textContent = "";            // empty the table body
                            for (const rewrite of week) {               // 4. draw what's left
                                        showday(rewrite);
                                    }
                        break;                // stop looking
                }

        }
    }
    chrome.storage.local.get(["week"], (data) => {
            for (const savedDay of data.week ?? []) {
                    week.push(savedDay);

                    showday(savedDay); 

    }
            
    });
    chrome.storage.local.get(["startNumber", "startDate"], (data) => {
                const now = new Date();
                now.setHours(0, 0, 0, 0);

                const startNumber = data.startNumber ?? 1;   // your first day number
                const startDate   = data.startDate ?? now.getTime();  
                chrome.storage.local.set({ startNumber, startDate });        // remember both
                const msPerDay    = 1000 * 60 * 60 * 24;
                const passed      = Math.round((now.getTime() - startDate) / msPerDay);

                todayNumber       = startNumber + passed;
                Days.placeholder  = todayNumber;
});
                function buildJson(){
                     
    const backup  = JSON.stringify(week); 

    const blob    = new Blob([backup], { type: "application/json" });
    const link    = document.createElement("a");
    link.href     = URL.createObjectURL(blob);
    link.download = "data-chess.json";   // file name
    link.click();                   // starts the download
    URL.revokeObjectURL(link.href); // cleans up

       }

 async function restoreData(){
    const file = piked_file.files[0];
    if (!file)   return;                  // nothing picked

    const text = await file.text();     // file → text
    const list = JSON.parse(text);      // text → list
              
       
                            rows1.textContent = "";            // empty the table body
                                      week.length = 0;                  // empty the old list
                              week.push(...list);               // fill it with the new one
                     for (const savedDay of week)    showday(savedDay);                         
     

    chrome.storage.local.set({ week });
    piked_file.value = "";                  // lets you pick the same file again
 }


    btt_add.addEventListener("click", add_to_sheet);
    btt_removeall.addEventListener("click", clear_sheet);
    btt_change.addEventListener("click",pick_one_row_tochange );
    btt_remove.addEventListener("click", pick_one_row_toremove);
    btt_backup.addEventListener("click", buildJson);
    piked_file.addEventListener("change", restoreData);

  
