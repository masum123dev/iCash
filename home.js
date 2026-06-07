
// Add Money Features
const validPin = 1234
const couponCode = 45678
const transactionData = []

// Add Money Functionality ----------------------
document.getElementById("add-money-btn").addEventListener("click", function(e){
  e.preventDefault()
// console.log("add money btn clicked")
const bank = document.getElementById("select-bank").value 
const accountNumber = document.getElementById("enter-account-number").value 
const amount = parseInt(document.getElementById("add-amount").value)
if(amount <= 9){
  alert("Amount must be at least 10 tk")
  return;
} 
const pin = parseInt(document.getElementById("add-pin").value)
// console.log(bank, accountNumber, amount, pin)
const availableBalance = parseInt(document.getElementById("available-balance").innerText) 
// console.log(availableBalance)
if(accountNumber.length < 11){
  alert("Please Enter a Valid Account Number")
  return ;
}
if (pin != validPin){
  alert("Pls Enter a Valid Pin")
  return;
}
const totalNewAvailableBalance = amount+availableBalance
// console.log(totalNewAvailableBalance)
document.getElementById("available-balance").innerText = totalNewAvailableBalance
// console.log(totalNewAvailableBalance) 
const data = {
  name : "Add Money",
  date: new Date().toLocaleTimeString
}
transactionData.push(data)
// console.log(transactionData)
})

// Transaction Card Feature ------------
document.getElementById("transaction-card").addEventListener("click", function(e){
  e.preventDefault()
  // console.log("Transaction Btn is ok")
})

document.getElementById("transaction-card").addEventListener("click", function(e){
  const transactionContainer = document.getElementById("transaction-container")
  transactionContainer.innerText = ""
   
  for(const data of transactionData){
    const div = document.createElement("div")
    div.innerHTML = `
     <div class="border-2 border-green-200 mt-3 bg-white rounded-xl pl-8 flex justify-between items-center">
          <div class="flex items-center gap-2">
            <div class="border-2 p-3 rounded-full bg-[#f4f5f7]">
              <img src="./assets/addmoney.png" alt="">
            </div>
            <div class="ml-3">
              <h1>${data.name}</h1>
              <p>${data.date}</p>
            </div>
          </div>
          <i class="fa-solid fa-ellipsis rotate-90 p-8"></i>
        </div>    
  `
  transactionContainer.appendChild(div)
  }
})

// Toggling features------------------------
document.getElementById("add-money-card").addEventListener("click", function(){
  document.getElementById("add-money-div").style.display = "block"
  document.getElementById("cashout-div").style.display = "none"
  document.getElementById("transfer-money-div").style.display = "none"
  document.getElementById("get-bonus-div").style.display = "none"
  document.getElementById("pay-bill-div").style.display = "none" 
  document.getElementById("transaction-div").style.display = "none"
})

document.getElementById("cashout-card").addEventListener("click", function(){
  document.getElementById("cashout-div").style.display = "block"
  document.getElementById("add-money-div").style.display = "none"
  document.getElementById("transfer-money-div").style.display = "none"
  document.getElementById("get-bonus-div").style.display = "none"  
  document.getElementById("pay-bill-div").style.display = "none"
  document.getElementById("transaction-div").style.display = "none"
})

document.getElementById("transfer-money-card").addEventListener("click", function(){
  document.getElementById("transfer-money-div").style.display = "block"
  document.getElementById("cashout-div").style.display = "none"
  document.getElementById("add-money-div").style.display = "none"
  document.getElementById("get-bonus-div").style.display = "none"
  document.getElementById("pay-bill-div").style.display = "none"
  document.getElementById("transaction-div").style.display = "none"
})
document.getElementById("get-bonus-card").addEventListener("click", function(){
  document.getElementById("get-bonus-div").style.display = "block"
  document.getElementById("transfer-money-div").style.display = "none"
  document.getElementById("cashout-div").style.display = "none"
  document.getElementById("add-money-div").style.display = "none"
  document.getElementById("pay-bill-div").style.display = "none"
  document.getElementById("transaction-div").style.display = "none"
})
document.getElementById("pay-bill-card").addEventListener("click", function(){
  document.getElementById("pay-bill-div").style.display = "block"
  document.getElementById("transfer-money-div").style.display = "none"
  document.getElementById("cashout-div").style.display = "none"
  document.getElementById("add-money-div").style.display = "none"  
  document.getElementById("get-bonus-div").style.display = "none"
  document.getElementById("transaction-div").style.display = "none"
})
document.getElementById("transaction-card").addEventListener("click", function(){
  document.getElementById("transaction-div").style.display = "block"
  document.getElementById("transfer-money-div").style.display = "none"
  document.getElementById("cashout-div").style.display = "none"
  document.getElementById("add-money-div").style.display = "none"  
  document.getElementById("get-bonus-div").style.display = "none"
  document.getElementById("pay-bill-div").style.display = "none"
})


// Cash Out Functionality -----------------
document.getElementById("withdraw-money-btn").addEventListener("click", function(e){
  e.preventDefault()
  // console.log("cash out btn clicked")
  const agentNumber = parseInt(document.getElementById("enter-agent-number").value)
  const withdrawAmount = parseInt(document.getElementById("withdraw-amount-101").value)
  const pin = parseInt(document.getElementById("withdraw-pin").value)
  // console.log(pin)
  const availableBalance = parseInt(document.getElementById("available-balance").innerText)
  // console.log("available balance")
  if(agentNumber.length < 11){
    alert("Pls, Enter a Valid Agent Number")
    return;
  }
  if(pin != validPin){
    alert("Pls, Enter a Valid Pin Numbr")
    return;
  }
  if(withdrawAmount <10){
    alert("Amount have to be at least 10 tk")
    return;
  }

  if(withdrawAmount >= availableBalance){
    alert("You have to withdraw less than Available Balance")
    return;
  }
  const totalNewAvailableBalance = availableBalance - withdrawAmount
  // console.log(totalNewAvailableBalance)
  document.getElementById("available-balance").innerText = totalNewAvailableBalance
  // console.log(totalNewAvailableBalance)  
  const data = {
  name: "Cash Out",
  date: new Date().toLocaleTimeString()
}
transactionData.push(data)
// console.log(transactionData)
})

// transfer money section--------------------------
document.getElementById("transfer-money-btn").addEventListener("click", function(e){
  e.preventDefault()
  // console.log("transfer money button cclicked")
  const receiverNumber = parseInt(document.getElementById("receiver-number").value)
  const transferAmount = parseInt(document.getElementById("transfer-amount").value)
  const pin = parseInt(document.getElementById("transfer-pin").value)
  const availableBalance = parseInt(document.getElementById("available-balance").innerText)

  if(receiverNumber.length < 11){
    alert("Please, Enter a Valid A/C Number")
    return;
    // console.log("receiverNumber verified")
  }  
  if(pin != validPin){
    alert("Please, Enter a Valie Pin")
    return;
  }
  const totalNewAvailableBalance = availableBalance - transferAmount
  document.getElementById("available-balance").innerText = totalNewAvailableBalance

const data = {
  name: "Transfer Money",
  date: new Date().toLocaleTimeString()
}
transactionData.push(data)
// console.log(transactionData)
})

// Get Bonus Functionality/ Get bonus functionality ------
document.getElementById("get-bonus-btn").addEventListener("click", function(e){
  e.preventDefault()
  // console.log("get bonus button ok")
  const coupon = document.getElementById("get-bonus").value
  if(coupon != couponCode){
    alert("Coupon Code Wrong")
    return;
    // console.log("Coupon Code OK")
  }
  const availableBalance = parseInt(document.getElementById("available-balance").innerText)
  const totalNewAvailableBalance = availableBalance + 1000
  document.getElementById("available-balance").innerText = totalNewAvailableBalance 
  
  const data = {
  name: "Get Bonus",
  date: new Date().toLocaleTimeString()
}
transactionData.push(data)
// console.log(transactionData)
})

// Pay Bill Functionality ------------------------------------
document.getElementById("pay-bill-btn").addEventListener("click", function(e){
  e.preventDefault()
  // console.log("pay bill button ok")

  const data= {
    name: "Pay Bill",
    date: new Date().toLocaleTimeString
  }
  // transactionData.push(data)
})

// transactions functionality ---------------------

document.getElementById("transaction-card").addEventListener("click", function(e){
  e.preventDefault()
  // console.log("Transaction btn ok")
 
})


