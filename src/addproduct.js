
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

function AddProduct({ addProduct }) {

    const [productName, setProductName] = useState("");
    const [category, setCategory] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [image, setImage] = useState("");

    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();

        const newProduct = {
            productName: productName,
            category: category,
            price: Number(price),
            description: description,
            image: image
        };

        addProduct(newProduct);

        navigate("/");
    };

    return (
        <div>
            <h1>E-Commerce App</h1>

            <h2>Add Product</h2>

            <form className="basic-form" onSubmit={handleSubmit}>

                <label>Product Name</label>
                <input
                    type="text"
                    value={productName}
                    onChange={(event) =>
                        setProductName(event.target.value)
                    }
                    required
                />
                <br />

                <label>Product Category</label>
                <select
                    value={category}
                    onChange={(event) =>
                        setCategory(event.target.value)
                    }
                    required
                >
                    <option value="" disabled>
                        -- Select Category --
                    </option>
                    <option>Electronics</option>
                    <option>Fashion</option>
                    <option>Home Appliances</option>
                    <option>Books</option>
                    <option>Accessories</option>
                </select>
                <br />

                <label>Product Price</label>
                <input
                    type="number"
                    value={price}
                    onChange={(event) =>
                        setPrice(event.target.value)
                    }
                    required
                />
                <br />

                <label>Product Description</label>
                <input
                    type="text"
                    value={description}
                    onChange={(event) =>
                        setDescription(event.target.value)
                    }
                    required
                />
                <br />

                <label>Product Image URL</label>
                <input
                    type="text"
                    value={image}
                    onChange={(event) =>
                        setImage(event.target.value)
                    }
                />
                <br />

                <button type="submit">Add Product</button>

            </form>
        </div>
    );
}

export default AddProduct;
