/*
   5  4  3  2  1 
   	  4  3  2  1 
         3  2  1 
            2  1 
               1
*/              
#include<stdio.h>

void main()
{
	int i,j,k,n;
	
	for(i=5;i>=1;i--)
	{
		for(k=1;k<=5-i;k++)
		{
			printf("  ");
	
		}
		
		for(j=i;j>=1;j--)
		{
			printf("%d ",j);
			
		}
		printf("\n");
	}
}
