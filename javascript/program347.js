////////////////////////////////////////////////////////////////////////////////////
//
//  File Name   :     program347.js 
//  Description :     check Perfect number
//                  
//  Input       :         
//  Output      :         
//  Author      :      Rutuja Bharat varal
//  Date        :      16/12/2025
//
//////////////////////////////////////////////////////////////////////////////////////
function  CheckPerfect(no)
{
    let iCnt = 0;
    let iSum=0;

    for(iCnt=1;iCnt <= no/2;iCnt++)
    {
        if(no % iCnt==0)
        {
            iSum= iSum+iCnt;
        }
        if(iSum==no)
        {
            return true;
        }
        else
        {
            return false;
        }
    }
   
  
}
 function main()
 {
    
     let iValue= 20;
     let bRet= false;

     bRet=CheckPerfect(iValue);

     if(bRet==true)
     {
         console.log(`${iValue} is Perfect`);
     }
     else
     {
         console.log(`${iValue} is not Perfect`);
     }      
 }   
  
main();