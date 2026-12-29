'use client';

import {useEffect,useState} from 'react';
import {usePathname} from 'next/navigation';
import {AnimatePresence,motion,useReducedMotion} from 'framer-motion';
import type {ReactNode} from 'react';

export default function RouteMotion({children}:{children:ReactNode}){
  const pathname=usePathname();
  const reduce=useReducedMotion();
  const [loading,setLoading]=useState(true);

  useEffect(()=>{
    const timeout=window.setTimeout(()=>setLoading(false),reduce?120:1050);
    return ()=>window.clearTimeout(timeout);
  },[reduce]);

  return <>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={reduce?false:{opacity:0,y:12}}
        animate={{opacity:1,y:0}}
        exit={reduce?{}:{opacity:0,y:-8}}
        transition={{duration:reduce?0:.42,ease:[.22,.7,.2,1]}}
        className="min-h-screen"
      >
        {children}
      </motion.div>
    </AnimatePresence>
    <AnimatePresence>
      {loading&&(
        <motion.div
          className="site-preloader"
          initial={{opacity:1}}
          exit={{opacity:0,transition:{duration:reduce?.12:.55,ease:'easeInOut'}}}
          aria-label="Loading RED HOOD"
          role="status"
        >
          <motion.div
            className="site-preloader-wordmark"
            initial={reduce?false:{y:'110%',opacity:0}}
            animate={{y:0,opacity:1}}
            transition={{duration:reduce?0:.85,ease:[.76,0,.24,1]}}
          >RED HOOD</motion.div>
          <div className="site-preloader-track">
            <motion.span
              initial={{scaleX:0}}
              animate={{scaleX:1}}
              transition={{duration:reduce?.1:.9,ease:[.76,0,.24,1]}}
            />
          </div>
          <span className="site-preloader-caption">INDEPENDENT BY DESIGN</span>
        </motion.div>
      )}
    </AnimatePresence>
  </>;
}
