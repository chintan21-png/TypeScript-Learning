const chai = {
    name:"Masla chai",
    price:20,
    isHot: true
}

let tea : {
    name:string;
    price:number;
    isHot:boolean
}

tea = {
    name:"ginger",
    price:25,
    isHot:true
}

type Tea = {
    name: string;
    price:number;
    ingredients: string[]
}

const adrakChai:Tea = {
    name:'Adrak chai',
    price: 25,
    ingredients:['ginger', 'tealeaves']
}

type Cup = {size: string};
let smallCup: Cup = {size:'200ml'}

let bigCup = {size: '500ml', material:'steel'}

smallCup = bigCup


type Brew = {brewTime: number}
const coffee = {brewTime:5, beans:'Arabics'}

const chaibrew:Brew = coffee

type User = {
    username: string;
    password:string
}

const u: User = {
    username:'code',
    password:'123'
}

type Item = {name: string, quantity:number}
type Address = {street:string, pin:number}

type Order = {
    id: string;
    items: Item[];
    address: Address
}

type Chai = {
    name: string;
    price: number;
    isHot: boolean
}

const updateChai = (updates: Partial<Chai>) => {
    console.log("updating chai with", updates);
}

updateChai({
    price:25
})