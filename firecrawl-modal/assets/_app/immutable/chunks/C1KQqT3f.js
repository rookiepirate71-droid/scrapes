import{a as e}from"./B-IF4Ybc.js";var t=`
%c            #############        #############
%c           ####         ##      ####         ##
%c          ##  ##         ##    ##  ##         ##
%c         ##    ##         ##  ##    ##         ##
%c        ##      ##         ####      ##         ##
%c       ##        #############        ##         ##
%c      ##        ##         ####        ##         ##
%c     ##        ##         ##  ##        ##         ##
%c    ##        ##         ##    ##        ##         ##
%c   ##        ##         ##      ##        ##         ##
%c  ##        ##         ##        ##        ##         ##
%c ##        ##         ##          ##        #############
%c  ##      ##         ##            ##      ##         ##
%c   ##    ##         ##              ##    ##         ##
%c    ##  ##         ##                ##  ##         ##
%c     ####         ##                  ####         ##
%c      #############                    #############
%c
%c                        modal.jobs
`,n=[`#004d00`,`#0a5a00`,`#136600`,`#1c7300`,`#268000`,`#2f8c00`,`#399900`,`#42a600`,`#4cb200`,`#55bf00`,`#5fcb00`,`#68d800`,`#7FEE64`,`#7FEE64`,`#7FEE64`,`#7FEE64`,`#7FEE64`,`#7FEE64`,`#7FEE64`],r=Array(19).fill(`#000000`);function i(){e(()=>{let e=(t.match(/%c/g)||[]).length;if(e!==n.length||e!==r.length)return;let i=(window.matchMedia(`(prefers-color-scheme: dark)`).matches?n:r).map(e=>`color:${e}; font-family: monospace;`);console.log(t,...i)})}export{i as t};