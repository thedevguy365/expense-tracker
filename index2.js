const editbtn = document.getElementById("editbtn");
const firstcard = document.getElementById("first-card");
const secondcard = document.getElementById("second-card");
const editdiv = document.getElementById("edit-box");
const savebtn = document.getElementById("sav-btn");
const actualbudget = document.getElementById("actual-budget");
const cancelbtn = document.getElementById("cncl-btn");
const budgetInput = document.getElementById("budget-input");
const srplsamount = document.getElementById("srpls-amount");
const trxamount = document.getElementById("trx-amount");
const surplusarrow = document.getElementById("surplusarrow");
const deficitarrow = document.getElementById("deficitarrow");
const surpluscard = document.getElementById("surpluscard");
const deficitcard = document.getElementById("deficitcard");
const surpdef = document.getElementById("surpdef");
const attainment = document.getElementById("attainment");
const ledgerlist1 = document.getElementById("ledgerlist1");
const addexpensebtn = document.getElementById("addexpense-btn");
const expnsamount = document.getElementById("expns-amount");
const expnsdesc = document.getElementById("expns-desc");
const catglist = document.getElementById("catg-list");
const categorybox = document.getElementById("categorybox");
const movinglist = document.getElementById("movinglist");


expnsamount.addEventListener('wheel', function (e) {
  e.preventDefault();
}, { passive: false });


editbtn.addEventListener('click', function(){
  firstcard.style.display = 'none';
  secondcard.style.display = 'none';
  editdiv.style.display = 'flex';
});

let totalexp = 0;
let numbers = [];

addexpensebtn.addEventListener('click', function(){
  descriptionval = expnsdesc.value;
  price = Number(expnsamount.value);
  listval = catglist.value;

  const newDiv = document.createElement('div');

  newDiv.classList.add('ledgerlist');
  newDiv.id = 'ledgerlist1';
  newDiv.style.display = 'flex'

  movinglist.prepend(newDiv);

  const firstbox = document.createElement('div');
  const secondbox = document.createElement('div');
  
  firstbox.classList.add('firstbox');
  secondbox.classList.add('secondbox');

  newDiv.prepend(firstbox);
  newDiv.append(secondbox);

  const category = document.createElement('div');
  const comments = document.createElement('p');

  category.classList.add('categorybox');
  category.id = 'categorybox';
  comments.classList.add('commentsbox');
  comments.id = 'commentsbox';

  firstbox.append(category);
  firstbox.append(comments);

  const expenseamount = document.createElement('p');
  const discardbtn = document.createElement('button');
  const image = document.createElement('img');
  expenseamount.classList.add('expenseamount');
  expenseamount.id = 'expenseamount';
  discardbtn.classList.add('discard-btn');
  image.src = 'https://raw.githubusercontent.com/thedevguy365/expense-tracker/0e7cd319f33a7a07c610a2abf8b72d79c2034cdd/trash-svgrepo-com.svg';
  image.style.height = '20px';

  discardbtn.append(image);
  secondbox.append(expenseamount, discardbtn);
  

  category.innerHTML = `${listval}`;
  comments.innerHTML = `${descriptionval}`;
  expenseamount.innerHTML = `$${price.toFixed(2)}`
  discardbtn.style.display = 'flex';

  inputvalue = Number(expnsamount.value);

  numbers.push(inputvalue);

  let totalexp = numbers.reduce((sum, value) => sum + value, 0);
  trxamount.innerHTML = `${totalexp}`;
  console.log("Array:", numbers);
  console.log("total:", totalexp);

  discardbtn.addEventListener('click', function(){
    newDiv.remove();
  });

  amount = Math.floor(budgetInput.value);
  balanceamt = amount-totalexp;

  if(totalexp>amount){
    srplsamount.innerHTML = `$${(balanceamt).toFixed(2)} Deficit`;
    deficitarrow.style.display = 'flex';
    deficitcard.style.display = 'flex';
    surpluscard.style.display = 'none';
    surplusarrow.style.display = 'none';
    surpdef.style.display = 'none';
    attainment.style.display = 'block';
    attainment.innerHTML = `${((balanceamt/totalexp)*100).toFixed(2)}% running in monthly deficit`;
    attainment.style.color = '#F4B6AF';
    srplsamount.style.color = '#EF4444';
  }else if(amount > totalexp){
    srplsamount.innerHTML = `$${(balanceamt).toFixed(2)} Surplus`;
    surplusarrow.style.display = 'flex';
    surpluscard.style.display = 'flex';
    deficitcard.style.display = 'none';
    deficitarrow.style.display = 'none';
    surpdef.style.display = 'none';
    attainment.style.display = 'block';
    attainment.innerHTML = `${((balanceamt/amount)*100).toFixed(2)}% of budget amount remaining`;
    attainment.style.color = '#AFF4DD';
    srplsamount.style.color = '#10B981';
  }else if (amount === 0 || amount === totalexp){
    srplsamount.innerHTML = `$0.0`;
    surplusarrow.style.display = 'none';
    surpluscard.style.display = 'none';
    deficitcard.style.display = 'none';
    deficitarrow.style.display = 'none';
    surpdef.style.display = 'block';
    attainment.style.display = 'block';
    attainment.innerHTML = ``;
  }return;
});

console.log('This is total expense:', totalexp);
console.log(trxamount);



// when save button is clicked
// input value should be embeded in the actual budget text line

savebtn.addEventListener('click', function(){
  firstcard.style.display = 'flex';
  secondcard.style.display = 'flex';
  editdiv.style.display = 'none';
  amount = Math.floor(budgetInput.value);
  balanceamt = amount-totalexp;

  actualbudget.innerHTML = `$${amount}.00`;
  console.log(typeof amount);
  console.log(typeof totalexp);  
});


// when cancel button is clicked
//  revert the changes
cancelbtn.addEventListener('click', function(){
  actualbudget.innerHTML = `$0.0`;
  srplsamount.innerHTML = `$0.0`;
  budgetInput.value = '';
  firstcard.style.display = 'flex';
  secondcard.style.display = 'flex';
  editdiv.style.display = 'none';
  surplusarrow.style.display = 'none';
  surpluscard.style.display = 'none';
  deficitcard.style.display = 'none';
  deficitarrow.style.display = 'none';
  surpdef.style.display = 'block';
  attainment.style.display = 'none';
  srplsamount.style.color = '#F3f4F6';
});


