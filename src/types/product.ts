export interface Product {
    id: number,
    title: number,
    images: string[],
    price: number,
    rating: number,
    description: string,
    dimensions: {
        depth: number,
        height: number,
        width: number
    },
    reviews: {
        comment: string,
        date: string,
        rating: number,
        reviewerEmail: string,
        reviewerName: string
    }[]
}