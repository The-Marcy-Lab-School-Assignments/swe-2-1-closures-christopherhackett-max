const makeIdFunc = () => {
  let id = 0
  return nextId = () => {
    id++
    return id
  }
};

const makePasswordChecker = (correctPassword) => {
  let guesses = 0;
  return enterPassword = (guess) => {
    if (guesses === 3) {
      return 'Account locked'
    }
    guesses++;
    if (guess === correctPassword) {
      return true
    } else {
      return false
    }
  }
};

const makeMultiplier = (multiplier) => {
  return multiply = (numbers) => {
    return numbers.map(num => num * multiplier)
  }
};

const makeFilterByLength = (length) => {
  return filtered = (strings) => {
    return strings.filter(string => string.length <= length)
  }

};

const makeGradeTracker = () => {
  const grades = [];
  return {
    addGrade(grade) {
      if (grade >= 0 && grade <= 100) {
        grades.push(grade)
        return true
      } else {
        return false
      }
    },
    getAverage() {
      if (grades.length === 0) {
        return 0
      }
      return grades.reduce((acc, currVal) => acc + currVal) / grades.length
    }
  }
};

const makeShoppingList = () => {
  const items = [];
  return {
    getItems() {
      return itemsCopy = [...items]
    },
    addItem(item) {
      items.push(item)
      console.log(`${item} successfully added! Now you have ${items.length} item(s).`)
      return items.length
    },
    removeItem(item) {
      const itemIndex = items.indexOf(item)
      if (itemIndex === -1) {
        console.log(`${item} not found.`)
        return false
      } else {
        items.splice(itemIndex, 1)
        console.log(`${item} successfully removed. You now have ${items.length} item(s).`)
        return true
      }
    }
  }
};

module.exports = {
  makeIdFunc,
  makePasswordChecker,
  makeMultiplier,
  makeFilterByLength,
  makeGradeTracker,
  makeShoppingList,
};
