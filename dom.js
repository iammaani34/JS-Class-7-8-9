// const toggletheme = (color) => {
//     document.body.style.backgroundColor = color;
// }


// document.getElementById("myButton").addEventListener("click", () => {
//     toggletheme("orange");

//     if (document.body.style.backgroundColor === "orange") {
//         toggletheme("Black");
//     } else {
//         toggletheme("orange");
//     }
// });

// document.getElementById("myHeader").addEventListener("click", () => {
//     color = "blue";
//     document.getElementById("myHeader").style.color = color;
//     // document.body.style.backgroundColor = "lightblue";

// });




// const toggleTheme = (color) => {
//     document.body.style.backgroundColor = color;
// };

// const myButton = document.getElementById("myButton");
// const myHeader = document.getElementById("myHeader");

// myButton.addEventListener("click", function () {
//     // console.log(document.body.style);
//     // toggleTheme("orange");
//     const currentColor = document.body.style.backgroundColor;
//     if (currentColor === "orange") {
//         toggleTheme("black");
//         myHeader.style.color = "grey";
//     } else {
//         toggleTheme("orange");
//         myHeader.style.color = "blue";
//     }
//     console.log(currentColor);
// });

const toggleTheme = (color) => {
    document.body.style.backgroundColor = color;
};

document.body.addEventListener("click", function (event) {
    const clickedElement = event.target;
    const currentColor = document.body.style.backgroundColor;

    if (clickedElement.id === "myButton") {
        if (currentColor === "orange") {
            toggleTheme("black");
            document.getElementById("myHeader").style.color = "grey";
        } else {
            toggleTheme("orange");
            document.getElementById("myHeader").style.color = "blue";
        }
    }
});

const htmltag = document.documentElement;

console.log(htmltag.classList.contains("myclass"));










