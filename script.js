    let fruits=["mango", "apple", "watermelon", "apple", "grape", "Apple"];
    count=0;
    for (let i=0; i<=5; i++){
        if(fruits[i]==="apple" || fruits[i]==="Apple"){
            count++;
        }
    }
    alert("Total Apples is: "+count)