// class Chai {
//     flavour: string;
//     price: number

//     constructor(flavour: string, price: number) {
//         this.flavour = flavour
//         this.price = price
//     }
// }

// const masalaChai = new Chai("Gonger", 20);
// masalaChai.flavour = "masala"

class Chai {
    public flavour: string = 'masala'
    private secretIngredients = 'Cardamom'

    reveal() {
        return this.secretIngredients
    }

    // protected shopName = 'Chai corner'
}

class Shop {
    protected shopName = 'Chai corner'
}

class Branch extends Shop {
    getName() {
        return this.shopName
    }
}

class Cup {
    readonly capacity: number = 250

    constructor(capacity: number) {
        this.capacity = capacity
    }
}

class ModerChai {
    private _sugar = 2

    get sugar() {
        return this._sugar
    }

    set sugar(value:number) {
        if(value > 5) throw new Error('Too Sweat');
        this._sugar = value
    }
}

const c = new ModerChai();
c.sugar = 3;

class EkChai {
    static shopName = 'Chaicode caffe'

    constructor(public flavour: string){}
}

console.log(EkChai.shopName);

abstract class Drink {
    abstract make(): void
}

class MyChai extends Drink {
    make(){
        console.log("xyz");
    }
}

// class Heater{
//     heat() {}
// }

// class ChaiMaker{
//     constructor(private heater: Heater) {
//         make() {
//             this.heater.heat
//         }
//     }
// }