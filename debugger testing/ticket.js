let list = ["apple", "banana", "orange", "strawberry"];
let list2 = ["kiwi"];
function addFruit(x) {
    list.push(x);
    console.log(list);
}
while (list.length < 10) {
    let userInput = prompt("What fruit?");
    for(let i =0; i<list.length; i++){
        if (userInput === list[i]){
            let userInput = prompt("That is already on the list, choose another: ");
        }else{
            addFruit(userInput);
        }
    }
}