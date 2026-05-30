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
    // function loginMessage(userName){
    //     return `${userName} welcome you are logged in`
    // }
    // console.log(loginMessage("Anurag"))

      //    ================================================
// agar user koe value pass hi naa kare matlab user login karte samay koe naam hi na enter kare
    function userLoginMessage(userName = "User"){
        if(!userName){
            console.log("Please enter user name")
            return
        }
        return `${userName} are logged in`
        
    }
    // console.log(userLoginMessage()) //if user not enter any name then it will print "User are logged in"
    console.log(userLoginMessage("Anurag"))  //if user enter name then it will print "Anurag are logged in"
    // 
// ===========================================================================================================
