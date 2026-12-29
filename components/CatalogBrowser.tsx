'use client';
import {useMemo,useState} from 'react';
import ReleaseCard from './ReleaseCard';
import {motion} from 'framer-motion';
type Item={id:string;release_type:string;[key:string]:any};
const categories=['ALL','ALBUM','EP','SINGLE','FEATURE'];
export default function CatalogBrowser({releases}:{releases:Item[]}){
 const [active,setActive]=useState('ALL');
 const filtered=useMemo(()=>active==='ALL'?releases:releases.filter(x=>String(x.release_type||'').toUpperCase()===active),[active,releases]);
 return <div>
  <div className="catalog-toolbar" role="tablist" aria-label="Filter releases">
   {categories.map((category,index)=><button key={category} type="button" role="tab" aria-selected={active===category} className={'catalog-tab '+(active===category?'is-active':'')} onClick={()=>setActive(category)}>
    <span className="catalog-tab-index">{String(index+1).padStart(2,'0')}</span>{category}
   </button>)}
   <span className="catalog-count">{String(filtered.length).padStart(2,'0')} / {String(releases.length).padStart(2,'0')}</span>
  </div>
  {filtered.length?<motion.div layout className="release-grid">{filtered.map(item=><motion.div layout key={item.id} initial={{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.38}}><ReleaseCard item={item as any}/></motion.div>)}</motion.div>:<p className="catalog-empty">No releases in this category.</p>}
 </div>;
}
