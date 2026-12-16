//Print all object keys and values using for-in

let classroom = {
    teacher: "Mr. Smith",
    subject: "Math",
    students: 30
};

for (let key in classroom) {
    console.log(key + ": " + classroom[key]);
}