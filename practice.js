class sharpshooter extends Hero {
    constructor(name, gender, hp, multiverse, attack, longRange) {
        super(name, gender, multiverse, hp, attack);
        this.longRange = longRange;
    }

    longRangeAttack() {

        console.log(`${this.name}'s aiming from ${this.range} meters...`);

        const isCritical = Math.random();
        let damage = 50;

        if (isCritical) {
            console.log(`${this.name}, Target Hit! Damage dealt: ${damage}. ${this.hp} hp left.`);
        } else {
            console.log(`Fail to hit the target.`)
        }
    }
}

const sniper = new sharpshooter("มือสไนเปอร์", "Female", "Earth-199999", 80, 500);

sniper.status();
sniper.longRangeAttack();

























// --- 1. ENCAPSULATION & INHERITANCE ---
class Product {
    #basePrice; // Private property: cannot be accessed outside the class

    constructor(name, price) {
        this.name = name;
        this.#basePrice = price;
    }

    // Getter for price (Encapsulation)
    getPrice() {
        return this.#basePrice;
    }

    // A generic method to be overridden (Polymorphism)
    getDescription() {
        return `${this.name} - ${this.getPrice()} Baht`;
    }
}

// --- 2. INHERITANCE ---
class Coffee extends Product {
    constructor(name, price, roastLevel) {
        super(name, price); // Call the parent (Product) constructor
        this.roastLevel = roastLevel;
    }

    // --- 3. POLYMORPHISM ---
    // Overriding the parent's method to add specific details
    getDescription() {
        return `[Coffee] ${this.name} (${this.roastLevel} Roast): ${this.getPrice()} Baht`;
    }
}

class Pastry extends Product {
    constructor(name, price, isGlutenFree) {
        super(name, price);
        this.isGlutenFree = isGlutenFree;
    }

    getDescription() {
        const gfTag = this.isGlutenFree ? " (GF)" : "";
        return `[Pastry] ${this.name}${gfTag}: ${this.getPrice()} Baht`;
    }
}

// --- 4. THE CAFE SYSTEM ---
class Cafe {
    constructor(cafeName) {
        this.cafeName = cafeName;
        this.menu = [];
    }

    addToMenu(product) {
        this.menu.push(product);
    }

    showMenu() {
        console.log(`--- Welcome to ${this.cafeName} ---`);
        // Polymorphism in action: calling the same method on different types
        this.menu.forEach(item => {
            console.log(item.getDescription());
        });
    }
}

// --- EXECUTION ---
const myCafe = new Cafe("Sarocha Digital Cafe");

// Adding different types of objects
myCafe.addToMenu(new Coffee("Americano", 60, "Dark"));
myCafe.addToMenu(new Coffee("Latte", 75, "Medium"));
myCafe.addToMenu(new Pastry("Croissant", 85, false));
myCafe.addToMenu(new Pastry("Almond Cake", 95, true));

myCafe.showMenu();





/*class ktMember {
    constructor(name, total_paid, price, memberLevel) {
        this.name = name;
        this.paid = total_paid;
        this.price = price;
        this.memberLevel = memberLevel;
    }


    getdiscountPrice() {
        return this.memberLevel === "Platinum" ? this.price * 0.8 : this.memberLevel === "Gold" ? this.price * 0.85 : this.price;
    }
}

const members = [
    new ktMember("Sarocha", 5000, 100, "Platinum"),
    new ktMember("Somchai", 1200, 100, "Silver"),
    new ktMember("Wichai", 4500, 100, "Gold"),
    new ktMember("Nana", 300, 100, "Basic"),
    new ktMember("Kitti", 2500, 100, "Gold"),
    new ktMember("Ploy", 100, 100, "Basic"),
    new ktMember("Manee", 6000, 100, "Platinum"),
    new ktMember("Suda", 1500, 100, "Silver"),
    new ktMember("Chai", 4200, 100, "Gold"),
    new ktMember("Ananda", 8000, 100, "Platinum"),
    new ktMember("Boon", 50, 100, "Basic"),
    new ktMember("Vipa", 1100, 100, "Silver"),
    new ktMember("Tana", 2200, 100, "Gold"),
    new ktMember("Sakda", 9500, 100, "Platinum"),
    new ktMember("Nisa", 200, 100, "Basic")
];

const platinumOnly = members.filter(m => m.memberLevel === "Platinum");

platinumOnly.forEach(m => {
    console.log(`Customer: ${m.name}, Member Level: ${m.memberLevel} | Final Price: ${m.getdiscountPrice()} baht`);
});

/*โจทย์: จงเขียนฟังก์ชันชื่อ checkDiscount ที่รับค่า price และ isMember (boolean)

ถ้าเป็นสมาชิก (true) ให้ลดราคา 10%

ถ้าไม่ใช่สมาชิก ให้คืนค่าราคาเต็ม

ท้าทาย: ให้ใช้ Template Literal คืนค่าเป็นประโยคว่า "The price is [เลขราคา]"

class cafeMember {
    constructor(name, price, isMember) {
        this.name = name;
        this.price = price;
        this.isMember = isMember;
    }
    getdiscountPrice() {
        return this.isMember ? this.price * 0.9 : this.price;
    }
}

const members = [
    new cafeMember("A", 100, true),
    new cafeMember("B", 150, false),
    new cafeMember("C", 200, true),
    new cafeMember("D", 250, false)
];

const memberOnly = members.filter(m => m.isMember);

memberOnly.forEach(m => {
    console.log('Customer:${m.name}, Final Price: ${m.getdiscountPrice} baht')
});*/

/*<div class="bg-white p-8 rounded-2xl shadow-sm border border-pink-100 max-w-md mx-auto">
        <h2 class="font-serif text-2xl mb-6 text-center text-[#1e1118]">Shoe Size Converter</h2>

        <div class="space-y-4">
            <div>
                <label class="block text-xs uppercase tracking-widest text-gray-400 mb-1">US Size (Men's)</label>
                <input type="number" id="input-us" oninput="convert('us')" step="0.5" placeholder="e.g. 9"
                    class="w-full p-3 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#c9607e] outline-none">
            </div>

            <div>
                <label class="block text-xs uppercase tracking-widest text-gray-400 mb-1">EU Size</label>
                <input type="number" id="input-eu" oninput="convert('eu')" step="0.5" placeholder="e.g. 42"
                    class="w-full p-3 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#c9607e] outline-none">
            </div>

            <div>
                <label class="block text-xs uppercase tracking-widest text-gray-400 mb-1">Foot Length (CM)</label>
                <input type="number" id="input-cm" oninput="convert('cm')" step="0.1" placeholder="e.g. 27"
                    class="w-full p-3 border border-gray-200 rounded-lg focus:ring-1 focus:ring-[#c9607e] outline-none">
            </div>
        </div>

        <p class="text-[10px] text-gray-400 mt-4 text-center italic">*Calculations are estimates based on standard
            charts.</p> 
    </div>
-->


<script>

    function convert(type) {

        const usInput = document.getElementById('Input-us');
        const euInput = document.getElementById('Input-eu');
        const cmInput = document.getElementById('input-cm');


        let cmValue;

        if (type === 'us') {
            const us = parseFloat(usInput.value);
            cmValue = (us + 18) * 0.8466;
        }

        else if (type === 'eu') {
            const eu = parseFloat(euInput.value);
            cmValue = (eu + 2) / 1.5;
        }

        else if (type === 'cm') {
            const cm = parseFloat(cmInput.value);
        }

        if (isNaN(cmValue) || cmValue <= 0) {
            if (type !== 'us') usInput.value = "";
            if (type !== 'eu') euInput.value = "";
            if (type !== 'cm') cmInput.value = "";
            return;
        }

        if (type !== 'us') {
            usInput.value = ((cmValue / 0.8466) - 18).toFixed(1);
        }
        if (type !== 'eu') {
            euInput.value = (cmValue * 1.5 - 2).toFixed(1);
        }
        if (type !== 'cm') {
            cmInput.value = cmValue.toFixed(1);
        }
    }

</script>*/