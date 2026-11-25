const chaiFlavours: string[] = ['Masala', 'Adrak']
const chaiPrice: number[] = [10, 20]

const rating: Array<number> = [4.5, 5.0]

type Chai = {
    name: string;
    price: number
}

const menu: Chai[] = [
    {name:"Masala", price:15},
    {name:"Adrak", price:25},
]


const cities: readonly string[] = ['delhi', 'jaipur']

//cities.push("pune")

const table:number[][] = [
    [1,2,3],
    [4,5,6],
]

let chaiTuple: [string, number];
chaiTuple = ["Masala", 20]
//chaiTuple = [20, "Masala"]

let userInfo: [string, number, boolean?];
userInfo = ["abc", 100]

//named tuples
const chaiItems: [name: string, price:number] = ["masala", 25];

//enum

enum cupSize {
    SMALL,
    MEDIUM,
    LARGE
}

const size = cupSize.LARGE

enum Status {
    PENDING = 100,
    SERVED, //101
    CANCELLED //102
}

enum ChaiType {
    MASALA = "MASALA",
    GINGER = 'ginger'
}

function makeChai(type: ChaiType) {
    console.log(`Making: ${type}`)
}

makeChai(ChaiType.MASALA)


