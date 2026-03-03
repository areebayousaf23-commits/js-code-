// let bill = 0;

// let size = prompt("What size pizza do you want? S,M, or L");
// let peperoni = prompt("Do you want Peperoni? Y or N");
// let extercheese = prompt("Do you want exter cheese? Y or No");

// if(size ==="S") {
//     bill = 15;
// }
// else if (size ==="M") {
//     bill = 20;
// }
// else if (size ==="L")  {
//     bill = 25;
// }

// if (peperoni ==="Y") {
//     if (size === "S") {
//         bill += 2;
//     } 
//      else {
//         bill += 3;
//      }
//     }


// if (extercheese === "Y") {
//     bill += 1;
// }

// alert("Thank you for choosing python pizza Deliveries!\nYour final bill is: $" + bill + ".");



// let height = Number(prompt("Enter your height in inches:"));
// let weight = Number(prompt("Enter your weight in pounds:"));


// let bmi = (weight * 703) / (height * height);


// let category = "";

// if (bmi < 16.0) {
//   category = "Severely Underweight";
// } else if (bmi >= 16.0 && bmi <= 18.4) {
//   category = "Underweight";
// } else if (bmi >= 18.5 && bmi <= 24.9) {
//   category = "Normal";
// } else if (bmi >= 25.0 && bmi <= 29.9) {
//   category = "Overweight";
// } else if (bmi >= 30.0 && bmi <= 34.9) {
//   category = "Moderately Obese";
// } else if (bmi >= 35.0 && bmi <= 39.9) {
//   category = "Severely Obese";
// } else {
//   category = "Morbidly Obese";
// }


// alert("Your BMI is: " + bmi + "\nCategory: " + category);




// let subjects = ["Mathematics", "Physics", "Chemistry", "English", "Computer Science"];
// let marks = [];
// let totalMarks = 0;


// for (let i = 0; i < subjects.length; i++) {
//     let mark = Number(prompt(`Enter marks for ${subjects[i]} (out of 100):`));
//     marks.push(mark);
//     totalMarks += mark;
// }


// let percentage = (totalMarks / (subjects.length * 100)) * 100;


// let overallGrade = "";
// if (percentage >= 90) {
//     overallGrade = "A+";
// } else if (percentage >= 80) {
//     overallGrade = "A";
// } else if (percentage >= 70) {
//     overallGrade = "B";
// } else if (percentage >= 60) {
//     overallGrade = "C";
// } else {
//     overallGrade = "F";
// }


// let result = " Second Year Result Card  \n\n";
// for (let i = 0; i < subjects.length; i++) {
//     let grade = "";
//     if (marks[i] >= 90) grade = "A+";
//     else if (marks[i] >= 80) grade = "A";
//     else if (marks[i] >= 70) grade = "B";
//     else if (marks[i] >= 60) grade = "C";
//     else grade = "F";

//     result += `${subjects[i]}: ${marks[i]} / 100 → Grade: ${grade}\n`;
// }

// result += `\nTotal Marks: ${totalMarks} / 500\nPercentage: ${percentage.toFixed(2)}%\nOverall Grade: ${overallGrade}`;

// alert(result);





// let age = prompt("Please enter your age:");


// age = Number(age);


// if (age < 18) {
//     alert("Sorry, you are too young to drive this car. Powering off");
// }


// else if (age === 18) {
//     alert("Congratulations on your first year of driving. Enjoy the ride!");
// }


// else if (age > 18) {
//     alert("Powering On. Enjoy the ride!");
// }


// else {
//     alert("Invalid input. Please enter a valid age.");
// }




// let a = Number(prompt("Enter first side:"));
// let b = Number(prompt("Enter second side:"));
// let c = Number(prompt("Enter third side:"));

// if (a <= 0 || b <= 0 || c <= 0) {
//     alert("Triangle is NOT Valid");
// }
// else if (a + b <= c){
//     alert("Triangle is NOT Valid");
// }
// else if (a + c <= b){
//     alert("Triangle is NOT Valid");
// }
// else if (b + c <= b){
//     alert("Triangle is NOT Valid");
// }
// else {
//     alert("Triangle is VALID");
// }



// let alphabet = prompt("Enter a single alphabet:");

// alphabet = alphabet.toLowerCase();

// if (alphabet === 'a' || alphabet === 'e' || alphabet === 'i' || alphabet === 'o' || alphabet === 'u'){
//     alert(alphabet + " is a VOWEL.");
// }
// else if (alphabet >= 'a' && alphabet <= 'z'){
//     alert(alphabet + " is a CONSONANT.");
// }
// else {
//     alert("Invalid input! please enter a single alphabet.");
    
// }



// let n = Number(prompt("Enter a number:"));

// if (n > 0) {
     
//     let nn = n * 11; 
//     let nnn = n * 21;

//     let result = n + nn + nnn;

//     alert("Result is:" + result);
// }
// else {
//     alert("Invalid input! please enter a postive number.");
// }



// let side1 = Number(prompt("Enter side 1:"));
// let side2 = Number(prompt("Enter side 2:"));
// let side3 = Number(prompt("Enter side 3:"));

// if (side1 === side2 && side2 === side3) {
//     alert("The triangle is EQUILATERAL.");
// }
// else if (side1 === side2 || side1 === side3 || side2 === side3) {
//     alert("The triangle is IOSCELLES.");
// }
// else {
//     alert("The triangle is SCALENE.");
//}


// let name = prompt("Enter your name:");
// let age = Number(prompt("Enter your age:"));

// let currentyear = new Date().getFullYear();

// if (age > 0) {
//     let year100 = currentyear + (100 - age);
//     alert("Hello " + Name + "! you will turn 100 year old in the year " + year100 + ".");
// }
// else {
//     alert("please enter a Valid age.");
// }




