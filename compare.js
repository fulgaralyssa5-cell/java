function compute() {
     let Talent = parseFloat(document.getElementById('Talent').value);
     let Production = parseFloat(document.getElementById('Production').value);
     let Gown = parseFloat(document.getElementById('Gown').value);
     let Total = (Talent * 0.3) + (Production * 0.2) + (Gown * 0.5);
     alert("No.1:  " + Total)
     console.log("Total");
     let Talent2 = parseFloat(document.getElementById('Talent2').value);
     let Production2 = parseFloat(document.getElementById('Production2').value);
     let Gown2 = parseFloat(document.getElementById('Gown2').value);
     let Total2 = (Talent2 * 0.3) + (Production2 * 0.2) + (Gown2 * 0.5);
     alert("No.2:  " + Total2)
     console.log("Total2");
     let Talent3 = parseFloat(document.getElementById('Talent3').value);
     let Production3 = parseFloat(document.getElementById('Production3').value);
     let Gown3 = parseFloat(document.getElementById('Gown3').value);
     let Total3 = (Talent3 * 0.3) + (Production3 * 0.2) + (Gown3 * 0.5);
     alert("No.3:  " + Total3)
     console.log("Total3");
     if (Total > Total2 && Total2 > Total3) {
        console.log("1st Place Contestant No.1 Grade:  ",Total)
        alert("1st Place Contestant No.1 Grade:  ",Total)
        if (Total2 > Total3) {
        console.log("2nd Place Contestant No.2 Grade:  ",Total2)
        alert("2nd Place Contestant No.2 Grade:  ",Total2)
        console.log("3rd Place Contestant No.3 Grade:  ",Total3)
        alert("3rd Place Contestant No.3 Grade:  ",Total3)
        } else {
        console.log("2nd Place Contestant No.3 Grade:  ",Total3)
        alert("2nd Contestant No.3 Grade:  ",Total3)
        console.log("3rd Place Contestant No.2 Grade:  ",Total2)
        alert("3rd Place Contestant No.2 Grade:  ",Total2)
        }
      } 
      else if (Total2 > Total && Total2 > Total3) {
        console.log("Fisrt Place Contestant No.2 Grade:  ",Total2)
        alert("1st Place Contestant No.2 Grade:  ",Total2)
        if (Total > Total3) {
        console.log("2nd Place Contestant No.1 Grade:  ",Total) 
        alert("2nd Place Contestant No.1 Grade:  ",Total) 
        console.log("3rd Place Contestant No.3 Grade:  ",Total3)
        alert("3rd Place Contestant No.3 - Score:  ",Total3)
        } else {
        console.log("2nd Place Contestant No.3 Grade:  ", Total3)
        alert("2nd Place Contestant No.3 Grade:  ", Total3)
        console.log("3rd Place Contestant No.1 Grade:  ",Total)
        alert("3rd Place Contestant No.1 Grade:  ",Total)       
       }
      } 
      else {
        console.log("1st Place Contestant No.3 Grade:  ", Total3)
        alert("1st Place Contestant No.3 Grade:  ",Total3)
        
        if (Total > Total2) {
        console.log("2nd Place Contestant No.1 Grade:  ",Total)
        alert("Second Place Contestant No.1 Grade:  ",Total)
        
        console.log("3rd Place Contestant No.2 Grade:  ",Total2)
        alert("3rd Contestant No.2 Grade:  ",Total2)
        } else {
        console.log("2nd Place Contestant No.2 Grade:  ",Total2)
        alert("2nd Place Contestant No.2 Grade:  ",Total2)
        console.log("3rd Place Contestant No.1 Grade:  ",Total)
        alert("3rd Place Contestant No.1 Grade:  ",Total)
        
        }

      }
    
     }



