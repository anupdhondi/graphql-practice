export const resolvers = {
    Query: {
        authors : () => {
            return [{
                id: 1,
                name: "Anup Dhondi"
            }]
        },
        books: () => {
            return [{
                id: 1,
                title: "Anup's Rules",
                publishedYear: 2025
            }]
        }
    }
}