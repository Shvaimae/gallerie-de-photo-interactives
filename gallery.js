/*Name this external file gallery.js*/

function upDate(previewPic){
 console.log("Evénement déclenché ");
 console.log("Alt :",previewPic.alt);
 console.log("Src :",previewPic.src);
 document.getElementById("image").style.backgroundImage = "url('" + previewPic.src +"')";
 document.getElementById("image").innerHTML = previewPic.alt;
  
	}

	function unDo(){
document.getElementById("image").style.backgroundImage = "url('')";
document.getElementById("image").innerHTML = " Hover over an image below to display here.";
		
	}

    function addTabIndex(){
        console.log("La page est chargée : ajout des attibuts tabindex");
        let images = document.querySelectorAll(".preview");
        for(let i =0;i<images.length;i++){
            images[i].setAttribute("tabindex", "0");
            console.log("tabindex ajouté à l'image " + (i+1));
        }
    }