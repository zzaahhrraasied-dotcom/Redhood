'use client';
import {motion, useReducedMotion} from 'framer-motion';
export default function Template({children}:{children:React.ReactNode}){
 const reduce=useReducedMotion();
 return <motion.div initial={reduce?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:reduce?0:.42,ease:[.22,.7,.2,1]}}>{children}</motion.div>;
}