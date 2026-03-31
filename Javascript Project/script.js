// 1. Even or Odd Checker

/*const number = Number(prompt("Enter a number:"));
function checkEvenOdd(num) {
  if (isNaN(num)) {
    return "That's not a valid number!";
  } else if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

const result = checkEvenOdd(number);
alert(result);
*/

//2. Grade Calculator

/*const score = Number(prompt("Enter your score"));
function grade_Calculation(grade) {
  if (grade > 100) {
    return "Out of range";
  } else if (grade >= 70) {
    return "Your Grade is A";
  } else if (grade >= 60) {
    return "Your Grade is B";
  } else if (grade >= 50) {
    return "Your Grade is C";
  } else if (grade >= 45) {
    return "Your Grade is D";
  } else if (grade >= 40) {
    return "Your Grade is E";
  } else if (grade >= 0 ) {
    return "Your Grade is F";
  } else if (grade < 0 ) {
    return "Invalid Score";
  } else {
    return "Enter a number";
  }
}

const result = grade_Calculation(score);
alert(result);*/

//3. Simple Calculator

/*const num1 = Number(prompt("Enter your first number"));
const operator = prompt("Enter Operator");
const num2 = Number(prompt("Enter your second number"));

function calculator(a,b,c) {
  if (isNaN(a) || isNaN(c)) {
    return "Make sure you correctly enter both number";
  }

  switch (b) {
    case '+' :
      return a + c;
      break;
    case '-':
      return a - c;
      break;
    case '*':
      return a * c;
      break;
    case '/':
      return a / c;
      break;
    default:
      return "Type a valid Operator";
  }
}

const result = calculator(num1,operator,num2);
alert(result);*/

//4. Student Result Evaluator

const yourScore = prompt("Enter your Score:");
