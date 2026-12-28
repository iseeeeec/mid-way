 console.log('whatch out👀...the master of all extensions is here sprite you leges and fly 🪽 free or stay and have my babey -> ');
  console.log('1)the hotkey is here');
let save_butten = false;         

function the_hotkey(event) {
    //   console.log("you press "+ event.key );// to see what key is it 
    //   console.log( event.code);//to see the key that you need to write
    //   console.log (event.Key);// to see the key are it false or true
          let video = document.querySelector("video");

            //>the hot key for pausing by cliking 
                    if(event.key === "p"||event.key === "P") {
                               console.log("good you clicking "+ event.key);
                        //to do list :make the click butten work
                                if (video.paused) {

                                                console.log("the video is played master");
                                                save_butten=true;
                                                
                                        } 
                                 else {        
                                                if(save_butten){
                                                console.log("the video is pause master");
                                                  video.pause();                                
                                                save_butten=false;


                                                }
                                        } }
            // >the hot key for pausing by cliking 
                    if(event.key === "x"||event.key === "X"){
                           console.log("good you holding "+ event.key);

                    
                            if (event.type==="keyup") {

                                            console.log("master holed it");
                                        if(!(event.repeat))video.play();

                                    } 
                            if (event.type==="keydown") {
                                            console.log("master is done >-<");
                                                video.pause();
                                    }

                        }
}             
document.addEventListener("keydown",the_hotkey)
document.addEventListener("keyup",the_hotkey)
