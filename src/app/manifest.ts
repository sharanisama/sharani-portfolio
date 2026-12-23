import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function manifest():MetadataRoute.Manifest { return {name:"Sama Sharani Reddy Portfolio",short_name:"Sharani Reddy",description:"Software developer portfolio",start_url:"/sharani-portfolio/",display:"standalone",background_color:"#ffffff",theme_color:"#0b1533",icons:[{src:"/sharani-portfolio/icon.svg",sizes:"any",type:"image/svg+xml"}]}; }
