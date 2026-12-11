let text = '{"name":"biscuit","age":4}';
let pet = JSON.parse(text);
console.log(pet.name);
console.log(pet.age);

let pet2 = { name: "biscuit", age: 4 };
let text2 = JSON.stringify(pet);
console.log(text);

let text3 = '{"name": "maya", "grade": 12, "classses": ["web"]}';
let student = JSON.parse(text3);
console.log(student.name);
console.log(student.grade);
console.log(student.classes[0]);
console.log(student.classes.length);

let xhr = new XMLHttpRequest();
xhr.open("get", "data.json");
xhr.onload = function () {
	let data = JSON.parse(this.responseText);
	console.log(data);
	console.log(data[0].address.city);
	console.log(data[1].email);
	console.log(`$data[4].firstname},${data[4].address.city}`);
        console.log(`${data[4].firstname} ${data[4].lastName} ${data[4]}
);
}