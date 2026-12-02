import { useState, useMemo } from "react";

function CommentSystem() {
    const [comments, setComments] = useState([
        {
        id: 1,
        author: "John Doe",
        content: "This is a great post!",
        timestamp: new Date('2024-01-15T10:30:00'),
        likes: 5,
        replies: [
            {
                id: 2,
                author: 'Jane Smith',
                content: 'I totally agree!',
                timestamp: new Date('2024-01-15T11:00:00'),
                likes: 2,
                replies: []
            }
        ]
    },
    {
        id: 3,
        author: "John Doe",
        content: "This is a great post!",
        timestamp: new Date('2024-01-15T10:30:00'),
        likes: 5,
        replies: []
    },
    ]);

    const [newComment, setNewComment] = useState('');
    const [replyingTo, setReplyingTo] = useState(null);
    const [replyContent, setReplyContent] = useState('');

    const addComment = () => {
        if (newComment.trim()) {
            const comment = {
                id: Date.now(),
                author: 'Current User'
            }
        }
    }
    const [filters, setFilters] = useState({
        category: "all",
        inStock: false,
        minPrice: 0,
        maxPrice: 1000,
        searchTerm: "",
    });

    const [sortBy, setSortBy] = useState("name");
    const [sortOrder, setSortOrder] = useState("asc");

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = products.filter((product) => {
        const matchesCategory =
            filters.category === "all" || products.category === filters.category;
        const matchesStock = !filters.inStock || product.inStock;
        const matchesPrice =
            product.price >= filters.minPrice && product.price <= filters.maxPrice;
        const matchesSearch = product.name
            .toLowerCase()
            .includes(filters.searchTerm.toLowerCase());

        return matchesCategory && matchesStock && matchesPrice && matchesSearch;
        });

        //
        filtered.sort((a, b) => {
        let comparison = 0;

        if (sortBy === "price" || sortBy === "rating") {
            comparison = a[sortBy] - b[sortBy];
        } else {
            comparison = a[sortBy].localeCompare(b[sortBy]);
        }

        return sortOrder === "asc" ? comparison : -comparison;
        });

        return filtered;
    }, [products, filters, sortBy, sortOrder]);

    const updateFilter = (key, value) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const clearFilters = () => {
        setFilters({
        category: "all",
        inStock: false,
        minPrice: 0,
        maxPrice: 1000,
        searchTerm: "",
        });
    };

    const categories = ["all", ...new Set(products.map((p) => p.category))];

    return (
        <div className="product-catalog">
        <div className="filters">
            <h3>Filters</h3>

            <input
            type="text"
            placeholder="Search products..."
            value={filters.searchTerm}
            onChange={(e) => updateFilter("searchTerm", e.target.value)}
            />
            <select
                value={filters.category}
                onChange={(e) => updateFilter("category", e.target.value)}
            >
                {categories.map((category) => (
                <option key={category} value={category}>
                    {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
                ))}
            </select>

            <label>
                <input
                type="checkbox"
                checked={filters.inStock}
                onChange={(e) => updateFilter("inStock", e.target.checked)}
                />
                In Stock Only
            </label>

            <div className="price-range">
                <label>
                    Min Price: $
                    <input
                    type="number"
                    value={filters.minPrice}
                    onChange={(e) => updateFilter('minPrice', Number(e.target.value))}
                    />
                </label>
                <label>
                    Max Price: $
                    <input
                    type="number"
                    value={filters.maxPrice}
                    onChange={(e) => updateFilter('maxPrice', Number(e.target.value))}
                    />
                </label>
        </div>

        <button onClick={clearFilters}>Clear Filters</button>

        </div>

        <div className="sort-controls">
            <select value={sortBy} onChange={(e)=>setSortBy(e.target.value)}>
                <option value="name">Name</option>
                <option value="price">Name</option>
                <option value="rating">Name</option>
            </select>

            <select value={sortOrder} onChange={(e)=>setSortBy(e.target.value)}>
                <option value="asc">Name</option>
                <option value="desc">Name</option>
            </select>
        </div>

        <div className="results-info">
        <p>Showing: {filteredAndSortedProducts.length} of {products.length} products</p>
        </div>

        <div className="product-grid">
            {filteredAndSortedProducts.length > 0 ? (
                filteredAndSortedProducts.map(product => (
                    <div key={product.id} className="product-card">
                        <h4>{product.name}</h4>
                        <p className="price">${product.price}</p>
                        <p className="category">{product.category}</p>
                        <p className="rating">{product.rating}</p>

                    <div className="stock-status">
                        {product.inStock ? (
                            <span className="in-stock">
                                In Stock
                            </span> ) : (
                            <span className="out-of-stock">Out of stock</span>
                        )}
                    </div>
                    <button disabled={!product.inStock}>
                        {product.inStock ? 'Add to Cart' : 'Notify When Available'}
                    </button>

                    </div>


                ))
            ):(
                <div className="no-results">
                    <h3>No products found</h3>
                    <p>Try adjusting your filters or search terms</p>
                    <button onClick={clearFilters}>Clear Filters</button>
                </div>
            )}
        </div>
        </div>

    );
}

export default ProductCatalog