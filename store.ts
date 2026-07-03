
function showStudent(name: string):string {
    return name;
}

console.log(showStudent("Abenezer"));


function multiply(a:number, b:number):number{
 return a*b;
};

console.log(multiply(5,4));

function calculateAge(age: number = 18): number{
 return age;
}

console.log(calculateAge());

interface Students{
    name: String;
    department: String;
    cgpa: number;
};

let stud: Students[] = [
    {
        name:"Abenezer",
        department: "Software",
        cgpa: 3.38
    },
    {
        name: "john",
        department: "Electrical",
        cgpa:3.23

    }
];
console.log(stud);
// interface Course {
//     id: number;
//     title: string;
//     creditHour: number;
// }

// interface Student {
//     id:number;
//     name: string;
//     department: string;
//     courses: Course[];
// }

// let unv: Student = {
//     id: 200,
//     name: "Abenezer",
//     department: "Software",
//     courses: [
//         {
//         id: 34,
//         title: "ap",
//         creditHour: 3,
//     },
//     {
//         id: 35,
//         title: "fundamental",
//         creditHour: 4,
//     }
// ]

// }

// console.log(unv);

class MyTeam {
    name: string;

    constructor(name: string){
        this.name = name;
    }

    greet(){
        console.log(`Hello  ${this.name}`);
    }

}

const stu = new MyTeam("serdish");
stu.greet();

//ineritance

class Animal{

    constructor(
        public name: string,
        public age:number
    ){}

    makeSound() {
        console.log("Animal makes a sound.");
    }


}

class Dog extends Animal{

    constructor(name: string,
        age: number,
        public breed: string
    ){
        super(name, age);
    }

    makeSound(): void {
        console.log("Dog barks")
    }
    
}

const dog = new Dog("Buchi", 3 , "German shepered");
console.log(dog);
dog.makeSound();

// Generics]

class Strorage<T> {
    constructor(
        public item: T
    ){}

showItem() {
    console.log(this.item);
}

}

const str = new Strorage<string>("myiphone");
const str1 = new Strorage<number>("34");


str.showItem();