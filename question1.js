const expected = document.getElementById("expected");

const actual = document.getElementById("actual");

const results = document.getElementById("result");  //The unorderd list meaning I have to create the li then append

const li = document.createElement("li");

const ol = document.createElement("ol");

const compareBtn = document.getElementById("compare-btn"); //compare button

const clearBtn = document.getElementById("clear-btn"); //clear button

const message = document.createElement("p");

let count = 0;

// console.log(actual);
// console.log(expected);

document.addEventListener("click" , (events) =>{

    console.log(events);

})

//This function will display the No differences found!!!
const noDifferences = ()=>{ 

    const li = document.createElement("li");

    li.innerHTML = "No differences found";

    li.classList.add("nochange");

    results.appendChild(li);

}

//This function will display differences found!!! and it will take 4 parameters

const differencesFound = ( /*li*/theExpected , theActual ,line)=>{

    const li = document.createElement("li");

    // const ol = document.createElement("ol")

    li.innerHTML = `Line ${line}:<br> ${theExpected} <br> ${theActual}`;

    // li.classList.add("change");

    ol.classList.add("change");

    // results.insertBefore(message , ol);

    message.innerHTML = "Texts are different";

    li.id = "differences";

    ol.appendChild(li);

    console.log(li);


    // li.id.add("differences"); gives me an erro

    results.appendChild(ol);

    results.insertBefore(message , ol);

}



//I think I will need a length function in case the length differs and I will call it after  it is done looping

const checkLength = (theExpected , theActual)=>{

    // const results = document.getElementById("result"); 

    // const li = document.createElement("li");

    li.innerHTML = `Length differ:<br> ${theExpected} , ${theActual}`;

    ol.classList.add("change");

    ol.appendChild(li);

    results.appendChild(ol);

}

compareBtn.addEventListener("click" , ()=>{

    results.innerHTML = "";
    count = 0;

    const expected = document.getElementById("expected").value;

    const actual = document.getElementById("actual").value;

    if(!expected || !actual){
        alert("Please enter the texts in both text areas!!");
        return;
    }


    //I can see the values
    console.log(actual);
    console.log(expected); 

    
    //this will ensure that the results always go back to zero  everytime the compare button is clicked!
    

    //Now I will get the sentence line by line using split "\n"
    const theExpected = expected.split("\n");

    const theActual = actual.split("\n")

    //I will store the arrays results from both theExpected and theActual to another array  maybe I do not have to do that but To be save and trust my logic let me do it!

    const expectedArray = [];
    const actualArray = [];

    for(let i = 0 ; i < theExpected.length ; i ++){
        expectedArray.push(theExpected[i]);
        console.log(theExpected[i]);
    }

    for(let i = 0 ; i < theActual.length ; i ++){
       actualArray.push(theActual[i]);
       console.log(theActual[i]);
    }

    //then create a loop to compare them 
    //I will take the actualArray for the length
    //I think I will need a boolean to make sure that I did everything mathing

    let alltheyMAtch = true;
    

    for(let i = 0 ; i < actualArray.length ; i++){

        //check each index id they match and I think I will need like a function to ensure I correct the user!!!
        if(expectedArray[i] !== actualArray[i]){

            count++;
            differencesFound(expectedArray[i] , theActual[i], i + 1); 

            console.log(expectedArray[i]);

            //  li.innerHTML = `${count} Line ${i}:<br> ${expectedArray[i]} <br> ${actualArray[i]}`;

            //  differencesFound(li);
            
        }else if(expectedArray[i] === actualArray[i]){
            continue;
            
        }
        else{
            alltheyMAtch = false;

        }

    }
    
    //The count helped 
    if(actualArray.length !== expectedArray.length){
        checkLength(expectedArray.length , actualArray.length , count)
    }

    //But why the count is zero?

    // if they all match I will display the no differences I will make a function for that!!

    if(alltheyMAtch){
        noDifferences();
        return;
    }

})

clearBtn.addEventListener("click" , ()=>{

    const expected = document.getElementById("expected");

    const actual = document.getElementById("actual");
    
    const results = document.getElementById("result");

    expected.value ="";

    actual.value ="";

    count = 0;

    results.innerHTML = "";

})

