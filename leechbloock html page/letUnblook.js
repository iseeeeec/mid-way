const num_wiki_input  = document.querySelector(".wiki-cal");//5 pages or more
const time_par_page   = 15;//min
const yb_time_par_pg  = 10;//for youtube 
const btt_cal_yb      = document.querySelector(".btt-cal");//5 pages or more
const btt_toget_artical      = document.querySelector(".get-artical");//5 pages or more
const result1          = document.querySelector(".output-cal1");//5 pages or more
const result2          = document.querySelector(".output-cal2");//5 pages or more
const wiki_deu  = document.querySelector(".wiki-deu");//5 pages or more
const wiki_fr  = document.querySelector(".wiki-fr");//5 pages or more
const wiki_esp  = document.querySelector(".wiki-esp");//5 pages or more
let   time_got_gained ;
// let 


function calculate_thewiki_time(){
    
     const wiki_pages      = Number(num_wiki_input.value);  //5 or more

        console.log(time_got_gained);
       time_got_gained= wiki_pages*time_par_page;
       let yb_time_ttl= wiki_pages*yb_time_par_pg;

         result1.textContent = `you will gain: ${time_got_gained} min` ;
         result2.textContent = `you will spin: ${yb_time_ttl} min` ;
        console.log(time_got_gained);


} 
function get_random_wiki() {

const pool = [];

    if (wiki_deu.checked) pool.push("https://de.wikipedia.org/wiki/Spezial:Zufällige_Seite");
    if (wiki_fr.checked)  pool.push("https://fr.wikipedia.org/wiki/Spécial:Page_au_hasard");
    if (wiki_esp.checked) pool.push("https://es.wikipedia.org/wiki/Especial:Página_aleatoria");

    if (pool.length === 0) {
        console.log("pick at least one language");
        return;
    }

    const index = Math.floor(Math.random() * pool.length);
    window.open(pool[index], "_blank");

}
btt_cal_yb.addEventListener("click",calculate_thewiki_time);
btt_toget_artical.addEventListener("click",get_random_wiki);
