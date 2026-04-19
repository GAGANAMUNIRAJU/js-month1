//  1. Convert to arrow function
//  x=10,y=10;
// const add=(x,y)=> x+y;
// console.log(add)


// 2. Array destructuring
// const colors=['red','green','blue']
// const [first , second,third]=colors;
// console.log(first);


// / 3. Object destructuring
// const user={name:"Arjun", age:21,city:'Mumbai'}
// const{name,age,city:location}=user;
// console.log(name);
// console.log(age);
// console.log(location);


// 4. Default params // → write greet(name = 'stranger') as an arrow fn

// const name1='chinna'

const greet = (name1 = 'stranger') => {
    return `Hello, ${name1}!`;
};
console.log(greet());

// 5. Nested destructuring
// const profile = { user: { name: "SAm", scores: [90, 85, 92] } };
// const {
//   user: {
//     name,scores:[first],
//   },
// } = profile;
// console.log(name)
// console.log(first)


// object destructuring
// renameing name as firstname
const user = { name: 'Arjun', age: 21, city: 'Mumbai' }
const {name:firstname}=user
console.log(firstname)

// storing default values
const {state='undefined'}=user
console.log(state)

// skiping elements
const {name,city}=user
console.log(city)
console.log(name)


// array destructuring
// renaming
const colors = ['red', 'green', 'blue']
const [first,second,third]=colors
console.log(first)
console.log(second)

