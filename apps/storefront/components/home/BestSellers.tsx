import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import ProductCard from '../product/ProductCard';
import {products} from '../../data/products';
export default function BestSellers(){return <section id="featured" className="section featured"><Container><SectionHeading title="Featured creations" subtitle="Discover our floral pieces."/><div className="collection-grid">{products.map(product=><ProductCard key={product.id} product={product}/>)}</div></Container></section>}
