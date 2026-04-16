function wait(ms) {
    return new Promise(r => setTimeout(r, ms));
}

function checkStock(shoe) {
    return new Promise(async (resolve, reject) => {
        await wait(500);
        shoe.stock > 0 ? resolve(shoe) : reject("Out of stock!");
    });
}

function processPayment(shoe) {
    return new Promise(async (resolve, reject) => {
        console.log(`Charging ฿${shoe.price}...`);
        await wait(1500);
        resolve({ ...shoe, paid: true }); // spread: copy shoe + add paid:true
    });
}

function sendReceipt(order) {
    return new Promise(async (resolve) => {
        console.log("Sending receipt email...");
        await wait(800);
        resolve(`Receipt sent for ${order.name}!`);
    });
}

// The full checkout — steps happen IN ORDER
async function fullCheckout(shoe) {
    console.log("=== Checkout started ===");
    try {
        const inStock = await checkStock(shoe);    // step 1
        const paid = await processPayment(inStock); // step 2
        const receipt = await sendReceipt(paid);    // step 3
        console.log("=== Done! ===", receipt);
    } catch (err) {
        console.log("=== Failed at some step ===", err);
        // if ANY step rejects, we jump here immediately
    }
}

const airMax = { name: "Nike Air Max", price: 4500, stock: 3 };
fullCheckout(airMax);




/*function wait(ms) {
    return new Promise(r => setTimeout(r, ms));
}

// Custom async function: buy a shoe from the shop
// Has its own rules — checks stock, processes payment
function buyShoe(shoeName, stock, price) {
    return new Promise(async (resolve, reject) => {

        // Rule 1: check if we have it in stock
        if (stock <= 0) {
            reject(`Sorry! ${shoeName} is out of stock.`);
            return; // stop here — don't run anything below
        }

        // Rule 2: simulate payment processing delay
        console.log(`Processing payment of ฿${price}...`);
        await wait(2000); // pretend this takes 2 seconds

        // Rule 3: random 10% chance the payment fails
        const paymentOk = Math.random() > 0.1;
        if (!paymentOk) {
            reject("Payment declined. Try again.");
            return;
        }

        // All checks passed — resolve with order details
        resolve({
            shoe: shoeName,
            price: price,
            orderId: Math.floor(Math.random() * 9000) + 1000
        });
    });
}

// Use it with async/await
async function checkout() {
    console.log("Starting checkout...");
    try {
        const order = await buyShoe("Nike Air Max", 5, 4500);
        console.log("Order confirmed!", order);
    } catch (err) {
        console.log("Checkout failed:", err);
    }
}

checkout();




/*function wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// "async" before function = this function returns a Promise
// and we're allowed to use "await" inside it
async function dinnerRoutine() {
    console.log("Placing order...");

    // "await" = pause here until wait(2000) finishes
    // the function doesn't freeze the whole app, just pauses itself
    await wait(2000);
    console.log("2 seconds later: pizza is here!");

    await wait(1000);
    console.log("1 more second: done eating!");
}

// try/catch is how we handle errors with async/await
// instead of .catch() — same idea, different look
async function safeOrder() {
    try {
        const result = await orderPizzaDelayed(); // from step 4
        console.log("Success:", result);
    } catch (error) {
        console.log("Failed:", error);
    } finally {
        console.log("Dinner over!");
    }
}

dinnerRoutine();
//safeOrder();





// A reusable "wait" function — returns a Promise
// that resolves after `ms` milliseconds
function wait(ms) {
    return new Promise((resolve) => {
        setTimeout(resolve, ms);
        // after ms milliseconds, resolve() is called
        // which fulfills the promise
    });
}

// Simulating a pizza delivery with real delay
function orderPizzaDelayed() {
    return new Promise((resolve, reject) => {
        console.log("Order placed! Kitchen is cooking...");

        setTimeout(() => {
            // this runs 3 seconds later
            const luckyDay = Math.random() > 0.3; // 70% success
            if (luckyDay) {
                resolve("Hot pizza delivered!");
            } else {
                reject("Driver got lost :(");
            }
        }, 3000); // 3000ms = 3 seconds
    });
}

console.log("I'm going to watch TV now"); // runs immediately!

orderPizzaDelayed()
    .then(msg => console.log("3 sec later:", msg))
    .catch(err => console.log("3 sec later:", err));



/*const orderPizza = new Promise((resolve, reject) => {
    const success = false; // try changing to false!
    if (success) {
        resolve("Pepperoni pizza is ready!");
    } else {
        reject("Oven broke down, so sorry!");
    }
});

// .then() runs if the promise was FULFILLED
// "result" = whatever you passed to resolve()
orderPizza
    .then((result) => {
        console.log("FULFILLED:", result);
        console.log("Eating the pizza!");
    })
    .catch((error) => {
        // .catch() runs if the promise was REJECTED
        // "error" = whatever you passed to reject()
        console.log("REJECTED:", error);
        console.log("Ordering salad instead...");
    })
    .finally(() => {
        // .finally() ALWAYS runs — success or fail
        console.log("Dinner is over either way!");
    });*/
