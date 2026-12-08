interface ChaiCardProps {
    name: string;
    price: number;
    isSpecial?: boolean;
}

export function ChaiCard({name, price, isSpecial = false}: ChaiCardProps) {
    return (
        <article>
            <h2>
                {name} {isSpecial && <span>Special!</span>}
            </h2>

            <p>Price: ${price}</p>
        </article>
    )

}