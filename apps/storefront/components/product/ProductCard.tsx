import Image from 'next/image';
import type {Product} from '../../types/product';
export default function ProductCard({product}: {product:Product}){return <article id={product.id} className="product"><div className="product-image"><Image src={product.image} alt={product.name} fill sizes="(max-width: 760px) 100vw, 50vw"/></div><h3>{product.name}</h3><p>{product.description}</p></article>}
