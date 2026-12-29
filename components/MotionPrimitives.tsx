'use client';
import {motion,useReducedMotion,useScroll,useTransform} from 'framer-motion';
import {useRef} from 'react';
import type {ReactNode} from 'react';

export function Reveal({children,className='',delay=0}:{children:ReactNode;className?:string;delay?:number}){
 const reduce=useReducedMotion();
 return <motion.div className={className} initial={reduce?false:{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.18}} transition={{duration:reduce?0:.75,delay:reduce?0:delay,ease:[.22,.7,.2,1]}}>{children}</motion.div>;
}
export function Stagger({children,className=''}:{children:ReactNode;className?:string}){
 const reduce=useReducedMotion();
 return <motion.div className={className} initial="hidden" whileInView="show" viewport={{once:true,amount:.12}} variants={{hidden:{},show:{transition:{staggerChildren:reduce?0:.11}}}}>{children}</motion.div>;
}
export function StaggerItem({children,className=''}:{children:ReactNode;className?:string}){
 const reduce=useReducedMotion();
 return <motion.div className={className} variants={{hidden:{opacity:reduce?1:0,y:reduce?0:22},show:{opacity:1,y:0,transition:{duration:reduce?0:.65,ease:[.22,.7,.2,1]}}}}>{children}</motion.div>;
}
export function TextReveal({children,className=''}:{children:ReactNode;className?:string}){
 const reduce=useReducedMotion();
 return <span className={'motion-line '+className}><motion.span className="motion-line-inner" initial={reduce?false:{y:'110%'}} whileInView={{y:0}} viewport={{once:true,amount:.65}} transition={{duration:reduce?0:1,ease:[.76,0,.24,1]}}>{children}</motion.span></span>;
}
export function MaskReveal({children,className=''}:{children:ReactNode;className?:string}){
 const reduce=useReducedMotion();
 const ref=useRef<HTMLDivElement>(null);
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
 const y=useTransform(scrollYProgress,[0,1],[reduce?0:9,reduce?0:-9]);
 return <motion.div ref={ref} className={'motion-mask '+className} initial={reduce?false:{clipPath:'inset(0 0 100% 0)'}} whileInView={{clipPath:'inset(0 0 0% 0)'}} viewport={{once:true,amount:.15}} transition={{duration:reduce?0:1.05,ease:[.76,0,.24,1]}}><motion.div className="motion-parallax-inner" style={{y}}>{children}</motion.div></motion.div>;
}
export function Parallax({children,className='',distance=34}:{children:ReactNode;className?:string;distance?:number}){
 const reduce=useReducedMotion();
 const ref=useRef<HTMLDivElement>(null);
 const {scrollYProgress}=useScroll({target:ref,offset:['start end','end start']});
 const y=useTransform(scrollYProgress,[0,1],[reduce?0:distance,reduce?0:-distance]);
 return <motion.div ref={ref} className={'motion-parallax '+className} style={{y}}>{children}</motion.div>;
}
