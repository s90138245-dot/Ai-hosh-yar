var AC=null;
function ac(){if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==="suspended")AC.resume();return AC;}
function note(f,t,d){var c=ac();var o=c.createOscillator();var g=c.createGain();o.type="triangle";o.frequency.value=f;g.gain.setValueAtTime(0.001,c.currentTime+t);g.gain.exponentialRampToValueAtTime(0.5,c.currentTime+t+0.05);g.gain.exponentialRampToValueAtTime(0.001,c.currentTime+t+d);o.connect(g);g.connect(c.destination);o.start(c.currentTime+t);o.stop(c.currentTime+t+d+0.1);}
function musicFromText(){var t=document.getElementById("musicText").value||"هوش";var base=[261,294,329,349,392,440,493,523];for(var i=0;i<t.length;i++){note(base[t.charCodeAt(i)%base.length],i*0.32,0.3);}}
function playShour(){[293,308,329,349,392,349,329,308,293].forEach(function(f,i){note(f,i*0.38,0.36);});}
function playRhythm(){[261,261,392,392,440,440,392].forEach(function(f,i){note(f,i*0.22,0.18);});}
function stopMusic(){if(AC){try{AC.close();}catch(e){}AC=null;}}