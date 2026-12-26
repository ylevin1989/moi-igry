const r=new Proxy({},{get(){throw new Error("в сборнике этого нет")}});export{r as default};
