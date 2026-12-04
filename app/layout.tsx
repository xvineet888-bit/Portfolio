import type {Metadata} from 'next';
import './globals.css';
import Motion from '../components/motion';
export const metadata:Metadata={title:{default:'Vineet Yadav — Developer & Computer Vision',template:'%s | Vineet Yadav'},description:'Computer Science student building full-stack applications and computer vision systems.',openGraph:{title:'Vineet Yadav — Portfolio',description:'Selected work in software engineering and computer vision.',type:'website'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{__html:"try{document.documentElement.dataset.theme=localStorage.getItem('theme')||'dark'}catch(e){}"}}/><Motion/>{children}</body></html>}
