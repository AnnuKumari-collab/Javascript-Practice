const arr =[2,3,4,5,6,7,8];
let largest = arr[0];
let smallest = arr[0];  
for(const m of arr){
    if(m > largest){
        largest = m;
    }
    if(m < smallest){
        smallest = m;
    }
}
confirm("the largest element in array is "+largest);
confirm("the smallest element in array is "+smallest);  