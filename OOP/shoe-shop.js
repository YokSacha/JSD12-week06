//Practice - Creating basic system for group project "Shoes Shop"

class Shoes {
    constructor(name, brand, price, descp, stock, sold) {
        this.name = name;
        this.brand = brand;
        this.price = price;
        this.descp = descp;
        this.stock = stock;
        this.sold = sold;
    }

    checkStatus() {
        console.log(`${this.name} from ${this.brand} is ${this.price} thb. The shoe is ${this.descp} and has ${this.stock} pairs in stock. It was sold for ${this.sold} pairs.`);
    }

    addStock(buy) {
        this.stock += buy;
        console.log(`${this.name} has ${this.stock} pairs in stock`);
    }

    sellStock(sellAmount) {
        if (sellAmount < this.stock) {
            this.stock -= sellAmount;
            this.sold += sellAmount;
            console.log(`${this.name} has sold ${this.sold} and now left ${this.stock} pairs in stock`);
        } else {
            console.log("Not enough stock!");
        }
    }

    isLowStock() {
        if (this.stock <= 2) {
            console.log(`ALERT: ${this.name} is nearly out of stock! (${this.stock} left)`);
        }
    }

}

const testShoe = new Shoes("testNike", "testAdidas", 1000, "test test test");
testShoe.checkStatus();
testShoe.addStock(2);
testShoe.addStock(1);
testShoe.sellStock(3);
testShoe.isLowStock();
testShoe.checkStatus();


class MenShoe extends Shoes {
    constructor(name, brand, price, descp, stock, sold) {
        super(name, brand, price, descp, stock, sold);
        this.menSize = [7, 8, 9, 10, 11];
    }

    sizeGuide(size) {
        const available = this.menSize.includes(size);
        console.log(`Men's Size : ${available ?
            "Available" : "Not Available"}`);

    }
}


class WomenShoe extends Shoes {
    constructor(name, brand, price, descp, stock, sold) {
        super(name, brand, price, descp, stock, sold);
        this.WomenSize = [5, 6, 7, 8, 9];
    }

    sizeGuide(size) {
        if (this.WomenSize.includes(size)) {
            console.log(`Size ${size} is available!`);
        } else {
            console.log(`Size ${size} not available`);
        }
    }
}

const testMshoe = new MenShoe("testMshoe", "Mshoe", 1500, "test test test2");
const testWshoe = new WomenShoe("testWshoe", "Wshoe", 2500, "test test test2");
testMshoe.sizeGuide(5);
testMshoe.sizeGuide(10);
testWshoe.sizeGuide(5);
testWshoe.sizeGuide(10);
testMshoe.checkStatus();
testWshoe.checkStatus();
testMshoe.addStock(3);
testWshoe.addStock(2);
testMshoe.checkStatus();
testWshoe.checkStatus();




class Shoeshop {
    constructor(shopname) {
        this.shopname = shopname;
        this.shoes = [];
    }

    addShoe(shoeName) {
        this.shoes.push(shoeName);
        console.log(`${Shoes.name} (${Shoes.brand}) added to the stock!`);
    }

    removeShoe(shoeName) {
        const originalCount = this.shoes.length;
        this.shoes = this.shoes.filter(s => s.name !== shoeName);
        if (this.shoes.length < originalCount) {
            console.log(`Removed ${shoeName} from shop.`);
        }
    }

    findbyBrand(shoeBrand) {
        const result = this.shoes.filter(s => s.brand.toLowerCase() === shoeBrand.toLowerCase());
        result.length > 0 ? result.forEach(s => s.checkStatus()) : console.log(`${shoeBrand} No shoes found.`);
    }


    lowStockReport() {
        return shoes.filter(s => s.stock < 2) ? this.stock.forEach(S => console.log(`LOW STOCK: ${this.name} has ${this.stock} pairs in stock.`)) : console.log(`ERROR`);
    }

    calculateTotalRevenue() {
        const totalRevenue = this.shoes.reduce((sum, shoe) => sum + (shoe.sold * shoe.price), 0);
        console.log(`\nTotal Revenue for ${this.shoeName}: ${total.toLocaleString()} THB`);
        return total;
    }

    Inventory() {
        this.shoes.forEach(shoe => shoe.checkStatus());
    }

}

const sarochaShop = new Shoeshop("Sarocha Premium");

const jordan = new MenShoe("Jordan 1", "Nike", 5000, "Red/Black", 10, 5);
const boost = new MenShoe("Boost", "Adidas", 9000, "Grey", 1, 2);