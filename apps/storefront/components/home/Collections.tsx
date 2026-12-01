import Image from 'next/image';
import {ArrowRight} from 'lucide-react';
import {collections} from '../../data/collections';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
export default function Collections(){return <section id="collections" className="section"><Container><SectionHeading title="Shop by collection" subtitle="Find a little piece of nature to make your own."/><div className="collection-grid">{collections.map(c=><a className="collection" href={`#${c.id}`} key={c.id}><div className="collection-image"><Image src={c.image} alt={c.name} fill sizes="(max-width: 760px) 100vw, 50vw"/></div><div className="collection-label">{c.name}<ArrowRight size={20}/></div></a>)}</div></Container></section>}
