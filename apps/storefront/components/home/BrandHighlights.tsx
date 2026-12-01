import {Flower2,Heart,Leaf} from 'lucide-react';
const items=[{Icon:Flower2,title:'Botanical details',text:'Inspired by delicate blooms'},{Icon:Heart,title:'Handcrafted',text:'Made with care'},{Icon:Leaf,title:'Nature inspired',text:'Little pieces of everyday beauty'}];
export default function BrandHighlights(){return <section className="highlights" aria-label="Our values">{items.map(({Icon,title,text})=><div key={title}><Icon size={27} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></div>)}</section>}
