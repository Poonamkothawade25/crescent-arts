"use client";
import {useState} from 'react';
import Image from 'next/image';
import {Menu, X} from 'lucide-react';
const links = [['Home','#home'],['Collections','#collections'],['Featured','#featured'],['Our Story','#story'],['Stay in touch','#newsletter']];
export default function Header(){const [open,setOpen]=useState(false);return <header className="header"><div className="container nav"><a href="#home" className="brand"><Image src="/images/brand/logo.jpg" alt="Crescent Arts" width={76} height={76}/><span>Crescent Arts</span></a><button className="menu" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button><nav aria-label="Main navigation" className={open?'links open':'links'}>{links.map(([name,url])=><a key={url} href={url} onClick={()=>setOpen(false)}>{name}</a>)}</nav></div></header>}
