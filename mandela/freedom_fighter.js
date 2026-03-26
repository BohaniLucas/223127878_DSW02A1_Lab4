
const picsContainer = document.getElementById("pics");

const pics = document.querySelectorAll("img");

const picsToManipulate = picsContainer.querySelectorAll("img");

let lengthOfImages = 0;

const dispayElement = document.createElement("p");

let images = lengthOfImages;

let firstImage = 0;

dispayElement.innerHTML = "Remining images: " + picsToManipulate.length;

console.log(picsToManipulate);

const picsInAnArray = [];

  //Will controll images clicked!!

for(let i = 0 ; i < pics.length ; i ++){

    let eachPic = pics[i];

    picsInAnArray.push(eachPic);

    eachPic.style.width = "200px";

    eachPic.style.height = "300px";

    eachPic.addEventListener("mouseover" , ()=>{

        eachPic.title = eachPic.alt;

    })
    
}

document.body.insertBefore(dispayElement , picsContainer);

const remainingImages = (count)=>{
    dispayElement.innerHTML = `Remining images:${ picsToManipulate.length + count} `;
}

//Maybe if I can get the pictures to their position when they have been reverted all of the to main list


//this fuctio  works but it does lot of damage like removing the actions but I understand why I'm reloading the page.
/*let revertedImages = 6;

const originalPosition = (count)=>{

    if(count === 6){
        location.reload(true);
    }

}*/

//Ey yah neh

// for(let i = 0 ; i <picsInAnArray.length ; i ++){

//     console.log(picsInAnArray[i]); //If I can use this array to make sure that I put back the picture in it's won position

// }

//How Can I match the Pic with their Position?

// const insertBeforeFunction = (target)=>{

//     for(let i = 0 ; i < pics.length ; i ++){
        
//         if(target !== picsInAnArray[i]){
//             picsContainer.insertBefore(picsInAnArray[i], target);
//         }
//     }

// }

const ul = document.getElementById("actions");

const fav = document.getElementById("favorites");

const li = document.createElement("li")

const actions = (action)=>{

    const ul = document.getElementById("actions");

    const li = document.createElement("li")

    li.innerHTML = action;

    ul.appendChild(li);
}

// const feedBackMessage = (target)=>{

// }

document.addEventListener("click" , (events)=>{

    console.log(events);

    if(events.target.tagName !== "IMG"){
        return;
    }

    const target = events.target;
    
    console.log(target);  

    if(target.parentElement.id === "pics"){

        firstImage++;

        if(firstImage === 1){
            alert(`Image ${target.src} is selected as favorite number 1`)
        }
        else if(firstImage === 6){
            alert(`All images have been selected!`);
        }

        target.style.width = "200px";
        target.style.height = "300px";

        target.style.border = "solid 2px green";

        let action = `Moved ${target.src} to favorites`;

        actions(action);

        fav.appendChild(target);

        lengthOfImages--;

        remainingImages(lengthOfImages);

        revertedImages--;

    }else if(target.parentElement.id === "favorites"){

        target.style.width = "200px";
        target.style.height = "300px";

        target.style.border = "none";

        let action = `Reverted ${target.src} back to the main list`;

        images--;

        firstImage--;

        lengthOfImages++;

        remainingImages(lengthOfImages);

        actions(action);

       // revertedImages++;

        picsContainer.appendChild(target);

        //console.log(revertedImages);

        /*
        if(revertedImages >= 6){

            originalPosition(revertedImages);

        }*/
       
    }

})







