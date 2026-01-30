////////////////////////////////////////////////////////////////////////////////////
//
//  File Name   :     program351.js 
//  Description :     problems on digits[count]
//                  
//  Input       :         
//  Output      :         
//  Author      :      Rutuja Bharat varal
//  Date        :      16/12/2025
//
//////////////////////////////////////////////////////////////////////////////////////
function SumDigit(no)
{
    let iSum = 0 ;
    let iDigit = 0 ;


    while(no != 0)
    {
       iDigit = no %10;
       iSum = iSum + iDigit;
       no = Math.floor( no/10);  
    }


    return iSum;
}
 function main()
 {
    let iValue = 721;
    let iRet=0;
    iRet=SumDigit(iValue);
    
    console.log(`Summation of Digits : ${iRet}`);
 }   
  
main();