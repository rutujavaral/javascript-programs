////////////////////////////////////////////////////////////////////////////////////
//
//  File Name   :     program346.js 
//  Description :     Accept no from user and find Factorial
//                  
//  Input       :         
//  Output      :         
//  Author      :      Rutuja Bharat varal
//  Date        :      16/12/2025
//
//////////////////////////////////////////////////////////////////////////////////////
function Factorial(no)
{
   let iFact=1;

   while(no != 0)
   {
      iFact = iFact *no;
      no--;
   }

   return iFact;
  
}
 function main()
 {
    
     let iValue= 20;
     let iRet= 0;

     
     iRet=Factorial(iValue);

     console.log(`Factorial is of ${iValue}is ${iRet}`);//imp
    
 }   
  
main();