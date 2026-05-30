// finction is just like a package of code which can reuse again and again
//  like  :-
        //   console.log("Hello");
        //   console.log("My");
        //   console.log("Name");
        //   console.log("is");
        //   console.log("Anurag");
        //   console.log("kuamr");


        // this type of data we cant use gain and again so we can use function like this⬇️

        // function myName(){
        //     console.log("Hello");
        //     console.log("My");
        //     console.log("Name");
        //     console.log("is");
        //     console.log("Anurag");
        //     console.log("kuamr");
        // }

        // myName()

// =======================================================================================================
// return type in function:-
    // function addTwoNum(num1,num2){
    //     let result = num1 + num2;
    //     return result
    //     // return num1 +num2  //another way
    // }

    // const result = addTwoNum(5,10)
    // console.log("Result =",result);

// =======================================================================================================
// send login message 
    function loginMessage(userName){
        return `${userName} welcome you are logged in`
    }
    console.log(loginMessage("Anurag"))