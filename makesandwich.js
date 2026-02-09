let bread1 = prompt("whihc bread fo you want:-");
let veggies1 = prompt("what r yor favourite veggies");
let sauce1 = prompt("which sauce would you like to have:-");

function makesandwich(bread, veggies,sauce){
    let sandwich = bread + " bread " +  veggies  + " " + sauce + " sadwich ";
    return sandwich;
}
let vegsandwich = makesandwich(bread1, veggies1 , sauce1);
console.log(vegsandwich);


