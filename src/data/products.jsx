const Products = [
    {
        "albumId": 1,
        "id": 40,
        "title": "est quas voluptates dignissimos sint praesentium nisi recusandae",
        "url": "https://placehold.co/600x600/3a0b95/white",
        "thumbnailUrl": "https://placehold.co/150x150/3a0b95/white"
    },
    {
        "albumId": 1,
        "id": 41,
        "title": "in voluptatem doloremque cum atque architecto deleniti",
        "url": "https://placehold.co/600x600/659403/white",
        "thumbnailUrl": "https://placehold.co/150x150/659403/white"
    },
    {
        "albumId": 1,
        "id": 42,
        "title": "voluptatibus a autem molestias voluptas architecto culpa",
        "url": "https://placehold.co/600x600/ca50ac/white",
        "thumbnailUrl": "https://placehold.co/150x150/ca50ac/white"
    },
    {
        "albumId": 1,
        "id": 43,
        "title": "eius hic autem ad beatae voluptas",
        "url": "https://placehold.co/600x600/6ad437/white",
        "thumbnailUrl": "https://placehold.co/150x150/6ad437/white"
    },
    {
        "albumId": 1,
        "id": 44,
        "title": "neque eum provident et inventore sed ipsam dignissimos quo",
        "url": "https://placehold.co/600x600/29fe9f/white",
        "thumbnailUrl": "https://placehold.co/150x150/29fe9f/white"
    },
    {
        "albumId": 1,
        "id": 45,
        "title": "praesentium fugit quis aut voluptatum commodi dolore corrupti",
        "url": "https://placehold.co/600x600/c4084a/white",
        "thumbnailUrl": "https://placehold.co/150x150/c4084a/white"
    },
    {
        "albumId": 1,
        "id": 46,
        "title": "quidem maiores in quia fugit dolore explicabo occaecati",
        "url": "https://placehold.co/600x600/e9b68/white",
        "thumbnailUrl": "https://placehold.co/150x150/e9b68/white"
    },
    {
        "albumId": 1,
        "id": 47,
        "title": "et soluta est",
        "url": "https://placehold.co/600x600/b4412f/white",
        "thumbnailUrl": "https://placehold.co/150x150/b4412f/white"
    },
    {
        "albumId": 1,
        "id": 48,
        "title": "ut esse id",
        "url": "https://placehold.co/600x600/68e0a8/white",
        "thumbnailUrl": "https://placehold.co/150x150/68e0a8/white"
    },
    {
        "albumId": 1,
        "id": 49,
        "title": "quasi quae est modi quis quam in impedit",
        "url": "https://placehold.co/600x600/2cd88b/white",
        "thumbnailUrl": "https://placehold.co/150x150/2cd88b/white"
    },
    {
        "albumId": 1,
        "id": 50,
        "title": "et inventore quae ut tempore eius voluptatum",
        "url": "https://placehold.co/600x600/9e59da/white",
        "thumbnailUrl": "https://placehold.co/150x150/9e59da/white"
    },
]

let productsWithPrice = []

export function fetchProducts() {
    if (productsWithPrice.length === 0) {
        productsWithPrice = Products.map((product) => {
            delete product.albumId
            delete product.url
            product.price = Math.round(Math.random() * 9000) / 100 + 10 
            return product
        })
    }
    return productsWithPrice
}