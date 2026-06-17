// template literals string ke beech  me another string ya fir variable ko jodne ke lea use 
// kea jaat hai 
// esse code small aur clean dikhta hai 

// Exp 1:- 
    const name = "Anurag";
    const age = 20;

    const about = `hello my name is ${name} and age ${age}`
    console.log(about)  

    // another example
    const a = 10,b=20;
    const result = `${a} + ${b} = ${a+b}`;
    console.log("Output : "+ result)

    // -----------------------------------Intermediate level question--------------------------------
    // make a invoice using template literals 
    const product = "Asus laptop";
    const model_name = "RMX2026";
    const price = 85000;
    const qty = 3;

    const invoice = `
  -------------Invoice-----------
    Product name : ${product}
    Model name   : ${model_name}
    Price        : ${price}
    Quantity     : ${qty}
    
    Total        : ${price+"," * qty}
  -------------------------------`
  console.log(invoice);