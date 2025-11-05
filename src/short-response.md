# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

Encapsulation is the process of combining a program’s data and behavior within a single **object**. It allows both elements to coexist in a structured and organized way. This is implemented through **key–value pairs** for data and **methods** defined as functions for behavior. It also enforces separation of concerns by keeping data and functionality self-contained within the object.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

A **closure** is when an inner function holds reference to a variable in its outer function. In this example the outer function `multiplyNumsBy` takes in two parameters, `nums` and `multiplier`. The inner function (the callback inside of `nums.map`) then refrences the `multiplier` parameter inside of `multiplyNumsBy`, using it to multiply each number and add it to the returned array.

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () => {
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

The `this` keyword refers to the context (object) that the method is a part of. In this example, `this` would refer to the animal object in which the `makeNoise` method is held. The reason `this.name` and `this.species` are returning `undefined` is because of the methods declaration. In javascript arrow functions inherit the value of `this` from their parent's scope. In this case with `makeNoise`, the parent scope is the global scope and since the global scope doesn't have a name or species property, `this.name` and `this.species` return `undefined` 

How to fix this code: 
```js
const makeAnimal = (name, species, sound) => {
    const animal = {
        name: name,
        species: species,
        makeNoise() {
            console.log(`${this.name} the ${this.species} says ${sound}`)
        }
    }
    return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // betty the cat says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // bugs the bunny says whatsup doc

```
By using a function declaration instead of an arrow function. `this` can now access the animal object instead of the global scope.