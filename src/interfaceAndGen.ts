interface Chai {
    flavour: string
    price: number
    milk?: boolean
}

const masala: Chai = {
    flavour: "masala",
    price: 30
};

interface Discount {
    (price: number) : number
}

const apply50: Discount = (p) => p * 0.5

interface TeaMachine {
    start() : void
    stop(): void
}

const machine: TeaMachine = {
    start() {
        console.log("start");
    },

    stop() {
        console.log("stop");
    },
}

interface ChaiRating {
    [flavour: string]: number
}

const ratings: ChaiRating = {
    masala: 4.5,
    ginger: 4.5,
}

//merging two interfaces

interface User{
    name: string
}

interface User{
    age:number
}

const u: User = {
    name:"etyur",
    age:23
};



