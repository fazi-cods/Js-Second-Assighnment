var students = [];

var StudentRecord = {

    Names: []

};

var StringArray = ["Faizan", "Arham", "Ahmed"];

var numbers = ["10", "20", "30", "40"];

var BoolArray = [true, false, true, false];

var MixedArray = ["Faizan", "10", true, "SSC"];

var Qualification = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PHD"]

document.write("Qualifications: " + "<br><br>")

for (var i = 0; i < Qualification.length; i++) {

    document.write((i + 1) + ") " + Qualification[i] + "<br>");
}

// Question 2

var StudentNames = ["Michael", "Jhon", "Tony"];

var StudentScore = [320, 230, 480];

// for (var i = 0; i < StudentNames.length; i++) {
//     // var percentage = (scores[i] / totalMarks) * 100;
//     document.write("Score of " + StudentNames[i] + " is " + scores[i] + ". Percentage: " + percentage + "%<br>");
// }


// Question 3
var scores = [320, 230, 480, 120];

// document.getElementById("original").textContent = scores.join(",");

scores.sort(function (a, b) {

    return a - b;

});

// document.getElementById("sorted").textContent = scores.join(",");

// Question 4

var CitiesName = ["Karachi" , "Lahore" , "Islamabad" , "Quetta" , "Peshawar"];

CitiesName.slice(1,3)

console.log(CitiesName)

// Question 4

var singleString = ["This" , "is" , "my" , "cat"];

var string = ("This is my cat")

console.log(singleString + string)

// Question 5


var queue = [];

queue.push("First");

queue.push("Second");

queue.push("Third");

var firstValue = queue.shift(); 

var secondValue = queue.shift(); 

var thirdValue = queue.shift();

console.log(firstValue);

console.log(secondValue);

console.log(thirdValue);