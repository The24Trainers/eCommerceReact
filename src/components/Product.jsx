import { products } from "../products"


function ProductCard() {
    return (
        <section>
            <div className="container">
                <div className="row">
                    {
                        products.map((prod) => {
                            return (
                                <div className="col-md-4">
                                    <div className="innerBoxCard">
                                        <img src={prod.image} alt="" />
                                        <h2> {prod.title} </h2>
                                        <p> {prod.description} </p>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </section>
    )
}

export default ProductCard