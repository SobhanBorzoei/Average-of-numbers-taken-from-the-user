const firstNumber = +prompt('Enter The First Number:')
const secondNumber = +prompt('Enter The Second Number:')
const thiredNumber = +prompt('Enter The Thired Number:')

if (isNaN(firstNumber && secondNumber && thiredNumber)) {
    console.log('The Number Is Not Correct!!');
} else {
    const avrage = ((firstNumber + secondNumber + thiredNumber) / 3)
    console.log(avrage);
}