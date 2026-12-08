/* Write the code, one line for each action:
1. create an empty object user.
2. Add the property name with the value John.
3. Add the property surname with the value Smith.
4. Change the value of the name to Pete.
5. Remove the property name from the object*/

let user = {}; // Create an empty object user
user.name = "John"; // Add the property name with the value John
user.surname = "Smith"; // Add the property surname with the value Smith
user.name = "Pete"; // Change the value of the name to Pete
delete user.name; // Remove the property name from the object

console.log(user); // Output the final state of the user object

console.log("==== NEW EXERCISE ====");

/*Write the function isEmpty(obj) which returns true if the object has no properties, false otherwise.
Should work like that  */

let schedule = {};

console.log( isEmpty(schedule) ); // true

schedule["8:30"] = "get up";

console.log(isEmpty(schedule) ); // false

// Jawaban

function isEmpty(obj) {
    for (let key in obj) {
        return false; // kalau ada properti, return false
    }
    return true; // kalau nggak ada properti, return true
}

console.log("==== NEW EXERCISE ====");

// We have an object storing salaries of our team:

let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
}

/*Write the code to sum all salaries and store in the variable sum. Should be 390 in the example above.
If salaries is empty, then the result must be 0. */

let sum = 0;
for (let key in salaries) { //fungsi for...in digunakan untuk mengulang properti dari sebuah objek. Dalam hal ini, kita mengulang setiap properti (nama karyawan) dalam objek salaries.
  sum += salaries[key];
}
console.log("Total Salary:", sum); //output sumnya

console.log("==== NEW EXERCISE ====");
// Create a function multiplyNumeric(obj) that multiplies all numeric property values of obj by 2.
// For instance:

// before the call
let menu = {
  width: 200,
  height: 300,
  title: "My menu"
};

multiplyNumeric(menu);

// after the call
menu = {
  width: 400,
  height: 600,
  title: "My menu"
};

//jawaban 1

function multiplyNumeric(obj) {
  for (let key in obj) {
    if (typeof obj[key] === "number") { // mengecek apakah nilai properti adalah angka
      obj[key] *= 2; // mengubah nilai properti menjadi 2
    }
  }
}

console.log("Updated Menu:", menu); // Output the updated menu object

// Alternatif jawaban 2 menggunakan Object.keys() dan Object.entries()

function getMultipliedNumeric(obj) {
  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [
      key,
      typeof value === "number" ? value * 2 : value,
    ])
  );
}

const updatedMenu = getMultipliedNumeric(menu);
console.log("Updated Menu:", updatedMenu);
console.log("Original Menu:", menu);