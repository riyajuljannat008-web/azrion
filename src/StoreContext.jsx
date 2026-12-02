import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
const StoreContext = createContext(null);
export function StoreProvider({children}) {
  const [cart,setCart] = useState(()=>{try{return JSON.parse(localStorage.getItem('azrion-cart')||'[]')}catch{return[]}});
  const [wishlist,setWishlist] = useState(()=>{try{return JSON.parse(localStorage.getItem('azrion-wishlist')||'[]')}catch{return[]}});
  useEffect(()=>localStorage.setItem('azrion-cart',JSON.stringify(cart)),[cart]);
  useEffect(()=>localStorage.setItem('azrion-wishlist',JSON.stringify(wishlist)),[wishlist]);
  const addToCart=(product,variant,size,qty=1)=>{
    const key=`${product.id}-${variant}-${size}`;
    setCart(old=>{const found=old.find(x=>x.key===key);return found?old.map(x=>x.key===key?{...x,qty:x.qty+qty}:x):[...old,{key,productId:product.id,name:product.name,price:product.price,image:variant?.images?.[0]||product.images[0],color:variant?.name||'',size,qty}]});
  };
  const updateQty=(key,qty)=>setCart(old=>old.map(x=>x.key===key?{...x,qty}:x).filter(x=>x.qty>0));
  const removeFromCart=key=>setCart(old=>old.filter(x=>x.key!==key));
  const toggleWishlist=id=>setWishlist(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);
  const clearCart=()=>setCart([]);
  const count=cart.reduce((n,x)=>n+x.qty,0);
  const subtotal=cart.reduce((n,x)=>n+x.price*x.qty,0);
  const value=useMemo(()=>({cart,wishlist,addToCart,updateQty,removeFromCart,toggleWishlist,clearCart,count,subtotal}),[cart,wishlist,count,subtotal]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
export const useStore=()=>useContext(StoreContext);
