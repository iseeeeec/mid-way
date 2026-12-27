 console.log('whatch out👀...the master of all extensions is here sprite you leges and fly 🪽 free or stay and have my babey -> ');
let losses = 0;
let wins   = 0;
 function cheacker() {
     let win_pp= document.querySelectorAll(".result-true");
     let lose_pp= document.querySelectorAll(".result-false");

if (win_pp.length !==wins || lose_pp.length !== losses){
        wins  = win_pp.length;
        losses= lose_pp.length;
        chrome.storage.local.set({ wins,losses });
       console.log(wins);
       console.log(losses);
  
  }
}
const watcher = new MutationObserver(cheacker); // 1. create it
watcher.observe(document.body, { childList: true, subtree: true }); // 2. start it
