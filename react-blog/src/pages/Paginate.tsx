import React from 'react'
interface Props{
    currentPage:number;
    totalPages:number;
    onPageChange:(page:number)=>void
}
export default function Paginate({currentPage,totalPages,onPageChange}:Props) {
    const pageNumbers=[]
    for (let i =1; i <=totalPages; i++) {
        pageNumbers.push(i);
        
    }
    return (
        <>
        {/* <div className="flex"> */}
        <div className="product__pagination blog__pagination">
            <button 
            className="px-3"  
            disabled={currentPage===1}
            onClick={()=>onPageChange(currentPage-1)}
            ><i className="fa fa-long-arrow-left"></i></button>
            {
                pageNumbers.map(num=>(
                    <button className="px-3" 
                    key={num}
                    onClick={()=>onPageChange(num)}
                    >{num}</button>
                ))
            }
            <button 
            className="px-3" 
            disabled={currentPage===totalPages}
            onClick={()=>onPageChange(currentPage+1)}
            ><i className="fa fa-long-arrow-right"></i></button>
        </div>
            
        </>
    )
}
