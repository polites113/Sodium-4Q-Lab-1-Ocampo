const QUERY = window.location.search
const PARAMS = new URLSearchParams(QUERY);

function processData() {
    let buyerName = PARAMS.get("buyer");
    document.getElementById("greetings").innerText = `Hello, ${buyerName}`

    let apple = PARAMS.get("order1");
    document.getElementById("apple").innerText = `You bought ${apple} apple`
    let pear = PARAMS.get("order2");
    document.getElementById("pear").innerText = `You bought ${pear} pear`
     let money = PARAMS.get("money");
    document.getElementById("money").innerText = `You have ${money}`


    let appleP = PARAMS.get("order1");
    let pearP = PARAMS.get("order2");

    let Cost = (appleP * 50 ) + (pearP * 50);
    


    let change = (money) - (Cost);
    if (money > Cost) {
    document.getElementById("change").innerText = `Your change is ${change}`
    }
    else {
        document.getElementById("change").innerText = `Your money is not enough!`
    }

    document.getElementById("totalCost").innerText = `The total cost is ${Cost}`

}
